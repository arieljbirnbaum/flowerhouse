import {
  BaseDocumentClass,
  type ExtendedState,
  type PartialState,
  applyMixins,
  type SignalDispatch,
} from "document-model";
import { type FlowDocState, type FlowDocLocalState } from "./types.js";
import { type FlowDocAction } from "./actions.js";
import { reducer } from "./reducer.js";
import utils from "./utils.js";
import FlowDoc_FlowDoc from "./flow-doc/object.js";

export * from "./flow-doc/object.js";

// eslint-disable-next-line @typescript-eslint/no-unsafe-declaration-merging
interface FlowDoc extends FlowDoc_FlowDoc {}

// eslint-disable-next-line @typescript-eslint/no-unsafe-declaration-merging
class FlowDoc extends BaseDocumentClass<
  FlowDocState,
  FlowDocLocalState,
  FlowDocAction
> {
  static fileExtension = ".phdm";

  constructor(
    initialState?: Partial<
      ExtendedState<PartialState<FlowDocState>, PartialState<FlowDocLocalState>>
    >,
    dispatch?: SignalDispatch,
  ) {
    super(reducer, utils.createDocument(initialState), dispatch);
  }

  public saveToFile(path: string, name?: string) {
    return super.saveToFile(path, FlowDoc.fileExtension, name);
  }

  public loadFromFile(path: string) {
    return super.loadFromFile(path);
  }

  static async fromFile(path: string) {
    const document = new this();
    await document.loadFromFile(path);
    return document;
  }
}

applyMixins(FlowDoc, [FlowDoc_FlowDoc]);

export { FlowDoc };
