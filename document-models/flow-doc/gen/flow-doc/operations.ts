import { type SignalDispatch } from "document-model";
import {
  type InsertContentBlockAction,
  type DeleteContentBlockAction,
  type UpdateContentBlockAction,
  type MoveContentBlockAction,
} from "./actions.js";
import { type FlowDocState } from "../types.js";

export interface FlowDocFlowDocOperations {
  insertContentBlockOperation: (
    state: FlowDocState,
    action: InsertContentBlockAction,
    dispatch?: SignalDispatch,
  ) => void;
  deleteContentBlockOperation: (
    state: FlowDocState,
    action: DeleteContentBlockAction,
    dispatch?: SignalDispatch,
  ) => void;
  updateContentBlockOperation: (
    state: FlowDocState,
    action: UpdateContentBlockAction,
    dispatch?: SignalDispatch,
  ) => void;
  moveContentBlockOperation: (
    state: FlowDocState,
    action: MoveContentBlockAction,
    dispatch?: SignalDispatch,
  ) => void;
}
