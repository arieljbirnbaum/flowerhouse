import type { DocumentModelState } from "document-model";

export const documentModel: DocumentModelState = {
  id: "powerhouse/flowdoc",
  name: "FlowDoc",
  extension: ".phdm",
  description: "Flow Document",
  author: {
    name: "",
    website: "",
  },
  specifications: [
    {
      version: 1,
      changeLog: [],
      state: {
        global: {
          schema:
            "type FlowDocState {\n  content: [PositionedContentBlock!]!\n}\n\ntype ContentBlock {\n  id: OID!\n  content: Content!\n}\n\nunion Content = Heading | Paragraph\n\nenum HeadingTag {\n  HEADING\n}\n\ntype Heading {\n  tag: HeadingTag!\n  text: String!\n}\n\nenum ParagraphTag {\n  PARAGRAPH\n}\n\ntype Paragraph {\n  tag: ParagraphTag!\n  text: String!\n}\n\ntype PositionedContentBlock {\n  contentBlock: ContentBlock!\n  position: Position!\n}\n\ntype Position {\n  encoded: String!\n}\n",
          initialValue: '"{\\n  \\"content\\": []\\n}"',
          examples: [],
        },
        local: {
          schema: "",
          initialValue: '""',
          examples: [],
        },
      },
      modules: [
        {
          id: "dafa97ea-c7ce-415d-8c69-c0bc102e2ec9",
          name: "flow_doc",
          description: "",
          operations: [
            {
              id: "ae6ff367-b0cd-4cb8-bb6a-7d1baefc94d6",
              name: "INSERT_CONTENT_BLOCK",
              description: "",
              schema:
                "input InsertContentBlockInput {\n  contentBlock: ContentBlock!\n  after: Position!  \n}\n\ntype ContentBlock {\n  id: OID\n  content: Content!\n}\n\nunion Content = Heading | Paragraph\n\nenum HeadingTag {\n  HEADING\n}\n\ntype Heading {\n  tag: HeadingTag!\n  text: String!\n}\n\nenum ParagraphTag {\n  PARAGRAPH\n}\n\ntype Paragraph {\n  tag: ParagraphTag!\n  text: String!\n}\n\ntype Position {\n  encoded: String!\n}\n",
              template: "",
              reducer: "",
              errors: [],
              examples: [],
              scope: "global",
            },
            {
              id: "4b06ec91-b6e0-476b-aedc-f154177d29d2",
              name: "DELETE_CONTENT_BLOCK",
              description: "",
              schema: "input DeleteContentBlockInput {\n  id: OID!\n}",
              template: "",
              reducer: "",
              errors: [],
              examples: [],
              scope: "global",
            },
            {
              id: "9a957cbe-5d4d-46d1-8c24-7dd416d9f740",
              name: "UPDATE_CONTENT_BLOCK",
              description: "",
              schema:
                "input UpdateContentBlockInput {\n  id: OID!\n  newContent: Content!\n}\n\nunion Content = Heading | Paragraph\n\nenum HeadingTag {\n  HEADING\n}\n\ntype Heading {\n  tag: HeadingTag!\n  text: String!\n}\n\nenum ParagraphTag {\n  PARAGRAPH\n}\n\ntype Paragraph {\n  tag: ParagraphTag!\n  text: String!\n}\n",
              template: "",
              reducer: "",
              errors: [],
              examples: [],
              scope: "global",
            },
            {
              id: "4b6194a0-18c8-4fe2-bb5b-d8fc47dfe66c",
              name: "MOVE_CONTENT_BLOCK",
              description: "",
              schema:
                "input MoveContentBlockInput {\n  id: OID!\n  after: Position!\n}\n\ntype Position {\n  encoded: String!\n}",
              template: "",
              reducer: "",
              errors: [],
              examples: [],
              scope: "global",
            },
          ],
        },
      ],
    },
  ],
};
