export type Maybe<T> = T | null;
export type InputMaybe<T> = T | null | undefined;
export type Exact<T extends { [key: string]: unknown }> = {
  [K in keyof T]: T[K];
};
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & {
  [SubKey in K]?: Maybe<T[SubKey]>;
};
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & {
  [SubKey in K]: Maybe<T[SubKey]>;
};
export type MakeEmpty<
  T extends { [key: string]: unknown },
  K extends keyof T,
> = { [_ in K]?: never };
export type Incremental<T> =
  | T
  | {
      [P in keyof T]?: P extends " $fragmentName" | "__typename" ? T[P] : never;
    };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string };
  String: { input: string; output: string };
  Boolean: { input: boolean; output: boolean };
  Int: { input: number; output: number };
  Float: { input: number; output: number };
  Amount: {
    input: { unit?: string; value?: number };
    output: { unit?: string; value?: number };
  };
  Amount_Crypto: {
    input: { unit: string; value: string };
    output: { unit: string; value: string };
  };
  Amount_Currency: {
    input: { unit: string; value: string };
    output: { unit: string; value: string };
  };
  Amount_Fiat: {
    input: { unit: string; value: number };
    output: { unit: string; value: number };
  };
  Amount_Money: { input: number; output: number };
  Amount_Percentage: { input: number; output: number };
  Amount_Tokens: { input: number; output: number };
  Currency: { input: string; output: string };
  Date: { input: string; output: string };
  DateTime: { input: string; output: string };
  EmailAddress: { input: string; output: string };
  EthereumAddress: { input: string; output: string };
  OID: { input: string; output: string };
  OLabel: { input: string; output: string };
  PHID: { input: string; output: string };
  URL: { input: string; output: string };
  Upload: { input: File; output: File };
};

export type Content = Heading | Paragraph;

export type ContentBlock = {
  content: Content;
  id: Scalars["OID"]["output"];
};

export type DeleteContentBlockInput = {
  id: Scalars["OID"]["input"];
};

export type FlowDocState = {
  content: Array<PositionedContentBlock>;
};

export type Heading = {
  tag: HeadingTag | `${HeadingTag}`;
  text: Scalars["String"]["output"];
};

export type HeadingTag = "HEADING";

export type InsertContentBlockInput = {
  after: Position;
  contentBlock: ContentBlock;
};

export type MoveContentBlockInput = {
  after: Position;
  id: Scalars["OID"]["input"];
};

export type Paragraph = {
  tag: ParagraphTag | `${ParagraphTag}`;
  text: Scalars["String"]["output"];
};

export type ParagraphTag = "PARAGRAPH";

export type Position = {
  encoded: Scalars["String"]["output"];
};

export type PositionedContentBlock = {
  contentBlock: ContentBlock;
  position: Position;
};

export type UpdateContentBlockInput = {
  id: Scalars["OID"]["input"];
  newContent: Content;
};
