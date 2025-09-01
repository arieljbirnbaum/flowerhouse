import { type BaseAction } from "document-model";
import type {
  InsertContentBlockInput,
  DeleteContentBlockInput,
  UpdateContentBlockInput,
  MoveContentBlockInput,
} from "../types.js";

export type InsertContentBlockAction = BaseAction<
  "INSERT_CONTENT_BLOCK",
  InsertContentBlockInput,
  "global"
>;
export type DeleteContentBlockAction = BaseAction<
  "DELETE_CONTENT_BLOCK",
  DeleteContentBlockInput,
  "global"
>;
export type UpdateContentBlockAction = BaseAction<
  "UPDATE_CONTENT_BLOCK",
  UpdateContentBlockInput,
  "global"
>;
export type MoveContentBlockAction = BaseAction<
  "MOVE_CONTENT_BLOCK",
  MoveContentBlockInput,
  "global"
>;

export type FlowDocFlowDocAction =
  | InsertContentBlockAction
  | DeleteContentBlockAction
  | UpdateContentBlockAction
  | MoveContentBlockAction;
