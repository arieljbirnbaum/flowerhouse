import type { EditorModule } from "document-model";
import Editor from "./editor.js";
import type { FlowDocDocument } from "../../document-models/flow-doc/index.js";

export const module: EditorModule<FlowDocDocument> = {
  Component: Editor,
  documentTypes: ["powerhouse/flowdoc"],
  config: {
    id: "editor-id",
    disableExternalControls: true,
    documentToolbarEnabled: true,
    showSwitchboardLink: true,
  },
};

export default module;
