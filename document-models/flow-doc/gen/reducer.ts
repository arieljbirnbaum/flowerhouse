import {
  type StateReducer,
  isDocumentAction,
  createReducer,
} from "document-model";
import { type FlowDocDocument, z } from "./types.js";

import { reducer as FlowDocReducer } from "../src/reducers/flow-doc.js";

const stateReducer: StateReducer<FlowDocDocument> = (
  state,
  action,
  dispatch,
) => {
  if (isDocumentAction(action)) {
    return state;
  }

  switch (action.type) {
    case "INSERT_CONTENT_BLOCK":
      z.InsertContentBlockInputSchema().parse(action.input);
      FlowDocReducer.insertContentBlockOperation(
        state[action.scope],
        action,
        dispatch,
      );
      break;

    case "DELETE_CONTENT_BLOCK":
      z.DeleteContentBlockInputSchema().parse(action.input);
      FlowDocReducer.deleteContentBlockOperation(
        state[action.scope],
        action,
        dispatch,
      );
      break;

    case "UPDATE_CONTENT_BLOCK":
      z.UpdateContentBlockInputSchema().parse(action.input);
      FlowDocReducer.updateContentBlockOperation(
        state[action.scope],
        action,
        dispatch,
      );
      break;

    case "MOVE_CONTENT_BLOCK":
      z.MoveContentBlockInputSchema().parse(action.input);
      FlowDocReducer.moveContentBlockOperation(
        state[action.scope],
        action,
        dispatch,
      );
      break;

    default:
      return state;
  }
};

export const reducer = createReducer<FlowDocDocument>(stateReducer);
