import { BaseDocumentClass } from "document-model";
import {
  type InsertContentBlockInput,
  type DeleteContentBlockInput,
  type UpdateContentBlockInput,
  type MoveContentBlockInput,
  type FlowDocState,
  type FlowDocLocalState,
} from "../types.js";
import {
  insertContentBlock,
  deleteContentBlock,
  updateContentBlock,
  moveContentBlock,
} from "./creators.js";
import { type FlowDocAction } from "../actions.js";

export default class FlowDoc_FlowDoc extends BaseDocumentClass<
  FlowDocState,
  FlowDocLocalState,
  FlowDocAction
> {
  public insertContentBlock(input: InsertContentBlockInput) {
    return this.dispatch(insertContentBlock(input));
  }

  public deleteContentBlock(input: DeleteContentBlockInput) {
    return this.dispatch(deleteContentBlock(input));
  }

  public updateContentBlock(input: UpdateContentBlockInput) {
    return this.dispatch(updateContentBlock(input));
  }

  public moveContentBlock(input: MoveContentBlockInput) {
    return this.dispatch(moveContentBlock(input));
  }
}
