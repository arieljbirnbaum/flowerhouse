import Fraction from "fraction.js";

export type Position = Fraction;

export type Cell<T> = { position: Position; value: T };

type Cursor<Item> =
  | {
      atItem: false;
    }
  | {
      atItem: true;
      item: Item;
    };

/**
 * Represents a list of items, each indexed by an ascending `Position`, with a cursor
 * that can either be at an item or between items.
 */
export type CursorList<Item> = {
  before: Cell<Item>[];
  cursor: Cell<Cursor<Item>>;
  after: Cell<Item>[];
};

/**
 * Create a CursorList from a list of cells and a cursor position.
 * The cursor will be at an item if the cursor position matches the position of an item.
 * The input list of cells must be sorted in ascending order by position.
 */
export function fromList<Item>(
  cells: Cell<Item>[],
  cursorPosition: Position
): CursorList<Item> {
  const before: Cell<Item>[] = [];
  const after: Cell<Item>[] = [];
  let cursor: Cell<Cursor<Item>> = {
    position: cursorPosition,
    value: { atItem: false },
  };
  for (const cell of cells) {
    if (cell.position.lt(cursorPosition)) {
      before.push(cell);
    } else if (cell.position.gt(cursorPosition)) {
      after.push(cell);
    } else {
      cursor = {
        position: cell.position,
        value: { atItem: true, item: cell.value },
      };
    }
  }
  return { before, cursor, after };
}

/**
 * Convert a CursorList back to a list of cells.
 * The cursor item is included in the list if the cursor is at an item.
 * The resulting list of cells is sorted in ascending order by position.
 */
function toList<Item>(cursorList: CursorList<Item>): Cell<Item>[] {
  const { before, cursor, after } = cursorList;
  return [
    ...before,
    ...(cursor.value.atItem
      ? [{ position: cursor.position, value: cursor.value.item }]
      : []),
    ...after,
  ];
}

/**
 * If cursor is at an item, the new item will be inserted after it.
 * Otherwise, the new item will be inserted at the cursor position and the cursor
 * will be set to be at the new item.
 */
function insertAtCursor<Item>(
  cursorList: CursorList<Item>,
  item: Item
): CursorList<Item> {
  const { before, cursor, after } = cursorList;
  if (!cursor.value.atItem) {
    return {
      before,
      cursor: {
        position: cursor.position,
        value: { atItem: true, item },
      },
      after,
    };
  } else {
    const nextPosition =
      after.length > 0
        ? cursor.position.add(after[0].position).div(2)
        : cursor.position.add(1);
    return {
      before,
      cursor,
      after: [{ position: nextPosition, value: item }, ...after],
    };
  }
}

/**
 * Removes the item at the given position, if it exists.
 * If the cursor is at the given position, it will remain at the same position but will no longer be at an item.
 */
function removeFromPosition<Item>(
  cursorList: CursorList<Item>,
  position: Position
): CursorList<Item> {
  const { before, cursor, after } = cursorList;
  return {
    before: before.filter((c) => !c.position.equals(position)),
    cursor: cursor.position.equals(position)
      ? { position: cursor.position, value: { atItem: false } }
      : cursor,
    after: after.filter((c) => !c.position.equals(position)),
  };
}

/**
 * If the cursor is at an item, applies the edit function to that item.
 * Otherwise, the cursor list is returned unchanged.
 */
function editAtCursor<Item>(
  cursorList: CursorList<Item>,
  edit: (item: Item) => Item
): CursorList<Item> {
  const { before, cursor, after } = cursorList;
  if (!cursor.value.atItem) {
    return cursorList;
  } else {
    return {
      before,
      cursor: {
        position: cursor.position,
        value: { atItem: true, item: edit(cursor.value.item) },
      },
      after,
    };
  }
}

/**
 * Moves the cursor one step back.
 * If the cursor is at an item, it will move to be between that item and the previous item (if any).
 * If the cursor is between items, it will move to be at the previous item (if any).
 * If there is no previous item, the cursor list is returned unchanged.
 */
export function shiftBack<Item>(
  cursorList: CursorList<Item>
): CursorList<Item> {
  const { before, cursor, after } = cursorList;
  if (!cursor.value.atItem) {
    return before.length === 0
      ? cursorList
      : shiftTo(cursorList, before[before.length - 1].position);
  }
  const newPosition =
    before.length === 0
      ? cursor.position.add(-1)
      : cursor.position.add(before[before.length - 1].position).div(2);
  return shiftTo(cursorList, newPosition);
}

/**
 * Moves the cursor one step forward.
 * If the cursor is at an item, it will move to be between that item and the next item (if any).
 * If the cursor is between items, it will move to be at the next item (if any).
 * If there is no next item, the cursor list is returned unchanged.
 */
export function shiftForward<Item>(
  cursorList: CursorList<Item>
): CursorList<Item> {
  const { before, cursor, after } = cursorList;
  if (!cursor.value.atItem) {
    return after.length === 0
      ? cursorList
      : shiftTo(cursorList, after[0].position);
  }
  const nextPosition =
    after.length === 0
      ? cursor.position.add(1)
      : cursor.position.add(after[0].position).div(2);
  return shiftTo(cursorList, nextPosition);
}

/**
 * Moves the cursor to the given position.
 * The cursor will be at an item if the position matches the position of an item.
 */
function shiftTo<Item>(
  cursorList: CursorList<Item>,
  position: Position
): CursorList<Item> {
  return fromList(toList(cursorList), position);
}
