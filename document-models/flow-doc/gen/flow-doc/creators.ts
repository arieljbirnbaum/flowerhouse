import { createAction } from "document-model";
import {
  z,
  type InsertContentBlockInput,
  type DeleteContentBlockInput,
  type UpdateContentBlockInput,
  type MoveContentBlockInput,
} from "../types.js";
import {
  type InsertContentBlockAction,
  type DeleteContentBlockAction,
  type UpdateContentBlockAction,
  type MoveContentBlockAction,
} from "./actions.js";

export const insertContentBlock = (input: InsertContentBlockInput) =>
  createAction<InsertContentBlockAction>(
    "INSERT_CONTENT_BLOCK",
    { ...input },
    undefined,
    z.InsertContentBlockInputSchema,
    "global",
  );

export const deleteContentBlock = (input: DeleteContentBlockInput) =>
  createAction<DeleteContentBlockAction>(
    "DELETE_CONTENT_BLOCK",
    { ...input },
    undefined,
    z.DeleteContentBlockInputSchema,
    "global",
  );

export const updateContentBlock = (input: UpdateContentBlockInput) =>
  createAction<UpdateContentBlockAction>(
    "UPDATE_CONTENT_BLOCK",
    { ...input },
    undefined,
    z.UpdateContentBlockInputSchema,
    "global",
  );

export const moveContentBlock = (input: MoveContentBlockInput) =>
  createAction<MoveContentBlockAction>(
    "MOVE_CONTENT_BLOCK",
    { ...input },
    undefined,
    z.MoveContentBlockInputSchema,
    "global",
  );
