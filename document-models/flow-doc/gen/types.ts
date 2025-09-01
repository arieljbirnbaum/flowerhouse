import type { PHDocument, ExtendedState } from "document-model";
import type { FlowDocState } from "./schema/types.js";
import type { FlowDocAction } from "./actions.js";

export { z } from "./schema/index.js";
export type * from "./schema/types.js";
type FlowDocLocalState = Record<PropertyKey, never>;
export type ExtendedFlowDocState = ExtendedState<
  FlowDocState,
  FlowDocLocalState
>;
export type FlowDocDocument = PHDocument<
  FlowDocState,
  FlowDocLocalState,
  FlowDocAction
>;
export type { FlowDocState, FlowDocLocalState, FlowDocAction };
