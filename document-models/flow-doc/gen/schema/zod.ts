import { z } from "zod";
import type {
  ContentBlock,
  DeleteContentBlockInput,
  FlowDocState,
  Heading,
  HeadingTag,
  InsertContentBlockInput,
  MoveContentBlockInput,
  Paragraph,
  ParagraphTag,
  Position,
  PositionedContentBlock,
  UpdateContentBlockInput,
} from "./types.js";

type Properties<T> = Required<{
  [K in keyof T]: z.ZodType<T[K], any, T[K]>;
}>;

type definedNonNullAny = {};

export const isDefinedNonNullAny = (v: any): v is definedNonNullAny =>
  v !== undefined && v !== null;

export const definedNonNullAnySchema = z
  .any()
  .refine((v) => isDefinedNonNullAny(v));

export const HeadingTagSchema = z.enum(["HEADING"]);

export const ParagraphTagSchema = z.enum(["PARAGRAPH"]);

export function ContentSchema() {
  return z.union([HeadingSchema(), ParagraphSchema()]);
}

export function ContentBlockSchema(): z.ZodObject<Properties<ContentBlock>> {
  return z.object({
    __typename: z.literal("ContentBlock").optional(),
    content: ContentSchema(),
    id: z.string(),
  });
}

export function DeleteContentBlockInputSchema(): z.ZodObject<
  Properties<DeleteContentBlockInput>
> {
  return z.object({
    id: z.string(),
  });
}

export function FlowDocStateSchema(): z.ZodObject<Properties<FlowDocState>> {
  return z.object({
    __typename: z.literal("FlowDocState").optional(),
    content: z.array(PositionedContentBlockSchema()),
  });
}

export function HeadingSchema(): z.ZodObject<Properties<Heading>> {
  return z.object({
    __typename: z.literal("Heading").optional(),
    tag: HeadingTagSchema,
    text: z.string(),
  });
}

export function InsertContentBlockInputSchema(): z.ZodObject<
  Properties<InsertContentBlockInput>
> {
  return z.object({
    after: PositionSchema(),
    contentBlock: ContentBlockSchema(),
  });
}

export function MoveContentBlockInputSchema(): z.ZodObject<
  Properties<MoveContentBlockInput>
> {
  return z.object({
    after: PositionSchema(),
    id: z.string(),
  });
}

export function ParagraphSchema(): z.ZodObject<Properties<Paragraph>> {
  return z.object({
    __typename: z.literal("Paragraph").optional(),
    tag: ParagraphTagSchema,
    text: z.string(),
  });
}

export function PositionSchema(): z.ZodObject<Properties<Position>> {
  return z.object({
    __typename: z.literal("Position").optional(),
    encoded: z.string(),
  });
}

export function PositionedContentBlockSchema(): z.ZodObject<
  Properties<PositionedContentBlock>
> {
  return z.object({
    __typename: z.literal("PositionedContentBlock").optional(),
    contentBlock: ContentBlockSchema(),
    position: PositionSchema(),
  });
}

export function UpdateContentBlockInputSchema(): z.ZodObject<
  Properties<UpdateContentBlockInput>
> {
  return z.object({
    id: z.string(),
    newContent: ContentSchema(),
  });
}
