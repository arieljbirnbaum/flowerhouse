import {
  Position,
  PositionedContentBlock,
} from "document-models/flow-doc/gen/types.js";
import type { FlowDocFlowDocOperations } from "../../gen/flow-doc/operations.js";
import Fraction from "fraction.js";

type Placement = {
  index: number;
  decodedNewPosition: Fraction;
};

function placeAt(
  position: Position,
  content: PositionedContentBlock[]
): Placement {
  const decodedTargetPosition = new Fraction(position.encoded);
  if (content.length === 0) {
    return { index: 0, decodedNewPosition: decodedTargetPosition };
  }
  const index = content
    .map(({ position }) => new Fraction(position.encoded))
    .findIndex((value) => value.gt(decodedTargetPosition));
  if (index === 0) {
    return {
      index,
      decodedNewPosition: decodedTargetPosition,
    };
  }
  const before =
    index === -1
      ? new Fraction(content[content.length - 1].position.encoded)
      : new Fraction(content[index - 1].position.encoded);
  const after =
    index === -1
      ? before.add(1)
      : new Fraction(content[index].position.encoded);
  return {
    index: index === -1 ? content.length : index,
    decodedNewPosition: before.lt(decodedTargetPosition)
      ? decodedTargetPosition
      : decodedTargetPosition.add(after).div(2),
  };
}

export const reducer: FlowDocFlowDocOperations = {
  insertContentBlockOperation(state, action, dispatch) {
    const { content } = state;
    const { contentBlock, after } = action.input;
    const { index, decodedNewPosition } = placeAt(after, content);
    content.splice(index, 0, {
      contentBlock,
      position: { encoded: decodedNewPosition.toString(undefined) },
    });
  },
  deleteContentBlockOperation(state, action, dispatch) {
    const { id: targetId } = action.input;
    state.content = state.content.filter(
      ({ contentBlock: { id } }) => id !== targetId
    );
  },
  updateContentBlockOperation(state, action, dispatch) {
    const { id: targetId, newContent } = action.input;
    state.content = state.content.map((positionedContentBlock) => {
      if (positionedContentBlock.contentBlock.id !== targetId) {
        return positionedContentBlock;
      }
      return {
        ...positionedContentBlock,
        contentBlock: {
          ...positionedContentBlock.contentBlock,
          content: newContent,
        },
      };
    });
  },
  moveContentBlockOperation(state, action, dispatch) {
    const { content } = state;
    const { id: targetId, after } = action.input;
    const oldIndex = content.findIndex(
      ({ contentBlock: { id } }) => id === targetId
    );
    if (oldIndex === -1) {
      return; // Target ID not found, do nothing
    }
    const oldPositionedContentBlock = content[oldIndex];
    content.splice(oldIndex, 1);
    const { index, decodedNewPosition } = placeAt(after, content);
    content.splice(index, 0, {
      ...oldPositionedContentBlock,
      position: { encoded: decodedNewPosition.toString(undefined) },
    });
  },
};
