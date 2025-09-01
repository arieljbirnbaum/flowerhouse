import { gql } from "graphql-tag";
import type { DocumentNode } from "graphql";

export const schema: DocumentNode = gql`
  """
  Subgraph definition for FlowDoc (powerhouse/flowdoc)
  """
  type FlowDocState {
    content: [PositionedContentBlock!]!
  }

  type ContentBlock {
    id: OID!
    content: Content!
  }

  union Content = Heading | Paragraph

  enum HeadingTag {
    HEADING
  }

  type Heading {
    tag: HeadingTag!
    text: String!
  }

  enum ParagraphTag {
    PARAGRAPH
  }

  type Paragraph {
    tag: ParagraphTag!
    text: String!
  }

  type PositionedContentBlock {
    contentBlock: ContentBlock!
    position: Position!
  }

  type Position {
    encoded: String!
  }

  """
  Queries: FlowDoc
  """
  type FlowDocQueries {
    getDocument(driveId: String, docId: PHID): FlowDoc
    getDocuments: [FlowDoc!]
  }

  type Query {
    FlowDoc: FlowDocQueries
  }

  """
  Mutations: FlowDoc
  """
  type Mutation {
    FlowDoc_createDocument(driveId: String, name: String): String

    FlowDoc_insertContentBlock(
      driveId: String
      docId: PHID
      input: FlowDoc_InsertContentBlockInput
    ): Int
    FlowDoc_deleteContentBlock(
      driveId: String
      docId: PHID
      input: FlowDoc_DeleteContentBlockInput
    ): Int
    FlowDoc_updateContentBlock(
      driveId: String
      docId: PHID
      input: FlowDoc_UpdateContentBlockInput
    ): Int
    FlowDoc_moveContentBlock(
      driveId: String
      docId: PHID
      input: FlowDoc_MoveContentBlockInput
    ): Int
  }

  """
  Module: FlowDoc
  """
  input FlowDoc_InsertContentBlockInput {
    contentBlock: ContentBlock!
    after: Position!
  }

  type FlowDoc_ContentBlock {
    id: OID
    content: Content!
  }

  union Content = Heading | Paragraph

  enum HeadingTag {
    HEADING
  }

  type Heading {
    tag: HeadingTag!
    text: String!
  }

  enum ParagraphTag {
    PARAGRAPH
  }

  type Paragraph {
    tag: ParagraphTag!
    text: String!
  }

  type Position {
    encoded: String!
  }

  input FlowDoc_DeleteContentBlockInput {
    id: OID!
  }
  input FlowDoc_UpdateContentBlockInput {
    id: OID!
    newContent: Content!
  }

  union Content = Heading | Paragraph

  enum HeadingTag {
    HEADING
  }

  type FlowDoc_Heading {
    tag: HeadingTag!
    text: String!
  }

  enum ParagraphTag {
    PARAGRAPH
  }

  type Paragraph {
    tag: ParagraphTag!
    text: String!
  }

  input FlowDoc_MoveContentBlockInput {
    id: OID!
    after: Position!
  }

  type FlowDoc_Position {
    encoded: String!
  }
`;
