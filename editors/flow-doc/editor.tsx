import { EditorDispatch, type EditorProps } from "document-model";
import { useState } from "react";
import {
  type ContentBlock,
  type Heading,
  type Paragraph,
  type FlowDocDocument,
  actions,
} from "../../document-models/flow-doc/index.js";
import Fraction from "fraction.js";
import { Textarea, TextInput } from "@powerhousedao/document-engineering/ui";
import { FlowDocFlowDocAction } from "document-models/flow-doc/gen/actions.js";
import {
  CursorList,
  fromList,
  Position,
  shiftBack,
  shiftForward,
  type Cell,
} from "./cursorlist.js";

export type IProps = EditorProps<FlowDocDocument>;

function Heading({
  content,
  id,
  editingContext,
}: { content: { tag: "HEADING" } } & ContentBlock & {
    editingContext?: EditingContext;
  }) {
  return editingContext ? (
    <TextInput />
  ) : (
    <h2 className="text-2xl font-bold my-4">{content.text}</h2>
  );
}

function Paragraph({
  content,
  id,
  editingContext,
}: { content: { tag: "PARAGRAPH" } } & ContentBlock & {
    editingContext?: EditingContext;
  }) {
  return editingContext !== undefined ? (
    <Textarea
      value={content.text}
      autoFocus={true}
      onChange={(e) => {
        editingContext.dispatch(
          actions.updateContentBlock({
            id,
            newContent: { tag: "PARAGRAPH", text: e.target.value },
          })
        );
      }}
      onKeyUp={(e) => {
        if (
          e.key === "ArrowDown" &&
          e.currentTarget.selectionStart === e.currentTarget.value.length &&
          e.currentTarget.selectionEnd === e.currentTarget.value.length
        ) {
          // Only shift cursor if caret is at the end
          editingContext.setCursorPosition(
            shiftForward(editingContext.editorState).cursor.position
          );
          e.preventDefault();
        }
        if (
          e.key === "ArrowUp" &&
          e.currentTarget.selectionStart === 0 &&
          e.currentTarget.selectionEnd === 0
        ) {
          // Only shift cursor if caret is at the start
          editingContext.setCursorPosition(
            shiftBack(editingContext.editorState).cursor.position
          );
          e.preventDefault();
        }
      }}
    />
  ) : (
    <p className="my-2">{content.text}</p>
  );
}

function ContentBlock({
  content,
  id,
  editingContext,
}: ContentBlock & { editingContext?: EditingContext }) {
  return content.tag === "HEADING" ? (
    <Heading {...{ content, id, editingContext }} />
  ) : (
    <Paragraph {...{ content, id, editingContext }} />
  );
}

function Cursor({ dispatch, editorState, setCursorPosition }: EditingContext) {
  return (
    <span
      ref={(element) => element?.focus()}
      key="cursor"
      className="mr-1 animate-blink"
      tabIndex={0}
      autoFocus={true}
      onKeyUp={(e: React.KeyboardEvent) => {
        if (e.key === "Enter") {
          const id = crypto.randomUUID();
          dispatch(
            actions.insertContentBlock({
              contentBlock: {
                id,
                content: { tag: "PARAGRAPH", text: "" },
              },
              after: {
                encoded: editorState.cursor.position.toString(undefined),
              },
            })
          );
          return;
        }
        if (e.key === "ArrowDown") {
          setCursorPosition(shiftForward(editorState).cursor.position);
          return;
        }
        if (e.key === "ArrowUp") {
          setCursorPosition(shiftBack(editorState).cursor.position);
          return;
        }
      }}
    >
      |
    </span>
  );
}

type EditorState = CursorList<ContentBlock>;

type EditingContext = {
  editorState: EditorState;
  dispatch: EditorDispatch<FlowDocFlowDocAction>;
  setCursorPosition: React.Dispatch<React.SetStateAction<Position>>;
};

export default function Editor(props: IProps) {
  const { document, dispatch } = props;
  const {
    state: { global: state },
  } = document;

  const contentBlocks: Cell<ContentBlock>[] = state.content
    .map((positionedContentBlock) => ({
      position: new Fraction(positionedContentBlock.position.encoded),
      value: positionedContentBlock.contentBlock,
    }))
    .toSorted((a, b) => a.position.compare(b.position));

  // Cursor starts by default at the beginning of the document.
  const [cursorPosition, setCursorPosition] = useState(
    contentBlocks.length === 0 ? new Fraction(0) : contentBlocks[0].position
  );

  const editorState = fromList(contentBlocks, cursorPosition);

  return (
    <div className="p-4 font-sans max-w-lg mx-auto align-left">
      {editorState.before.map(({ position, value }) => (
        <ContentBlock key={value.id} {...value} />
      ))}
      {editorState.cursor.value.atItem ? (
        <ContentBlock
          {...editorState.cursor.value.item}
          editingContext={{ dispatch, setCursorPosition, editorState }}
        />
      ) : (
        <Cursor {...{ dispatch, setCursorPosition, editorState }} />
      )}
      {editorState.after.map(({ position, value }) => (
        <ContentBlock key={value.id} {...value} />
      ))}
    </div>
  );
}
