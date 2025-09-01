/**
 * This is a scaffold file meant for customization:
 * - change it by adding new tests or modifying the existing ones
 */

import { describe, it, expect, beforeEach } from "vitest";
import { generateMock } from "@powerhousedao/codegen";
import utils from "../../gen/utils.js";
import {
  z,
  type InsertContentBlockInput,
  type DeleteContentBlockInput,
  type UpdateContentBlockInput,
  type MoveContentBlockInput,
} from "../../gen/schema/index.js";
import { reducer } from "../../gen/reducer.js";
import * as creators from "../../gen/flow-doc/creators.js";
import type { FlowDocDocument } from "../../gen/types.js";

describe("FlowDoc Operations", () => {
  let document: FlowDocDocument;

  beforeEach(() => {
    document = utils.createDocument();
  });

  it("should handle insertContentBlock operation", () => {
    const input: InsertContentBlockInput = generateMock(
      z.InsertContentBlockInputSchema(),
    );

    const updatedDocument = reducer(
      document,
      creators.insertContentBlock(input),
    );

    expect(updatedDocument.operations.global).toHaveLength(1);
    expect(updatedDocument.operations.global[0].type).toBe(
      "INSERT_CONTENT_BLOCK",
    );
    expect(updatedDocument.operations.global[0].input).toStrictEqual(input);
    expect(updatedDocument.operations.global[0].index).toEqual(0);
  });
  it("should handle deleteContentBlock operation", () => {
    const input: DeleteContentBlockInput = generateMock(
      z.DeleteContentBlockInputSchema(),
    );

    const updatedDocument = reducer(
      document,
      creators.deleteContentBlock(input),
    );

    expect(updatedDocument.operations.global).toHaveLength(1);
    expect(updatedDocument.operations.global[0].type).toBe(
      "DELETE_CONTENT_BLOCK",
    );
    expect(updatedDocument.operations.global[0].input).toStrictEqual(input);
    expect(updatedDocument.operations.global[0].index).toEqual(0);
  });
  it("should handle updateContentBlock operation", () => {
    const input: UpdateContentBlockInput = generateMock(
      z.UpdateContentBlockInputSchema(),
    );

    const updatedDocument = reducer(
      document,
      creators.updateContentBlock(input),
    );

    expect(updatedDocument.operations.global).toHaveLength(1);
    expect(updatedDocument.operations.global[0].type).toBe(
      "UPDATE_CONTENT_BLOCK",
    );
    expect(updatedDocument.operations.global[0].input).toStrictEqual(input);
    expect(updatedDocument.operations.global[0].index).toEqual(0);
  });
  it("should handle moveContentBlock operation", () => {
    const input: MoveContentBlockInput = generateMock(
      z.MoveContentBlockInputSchema(),
    );

    const updatedDocument = reducer(document, creators.moveContentBlock(input));

    expect(updatedDocument.operations.global).toHaveLength(1);
    expect(updatedDocument.operations.global[0].type).toBe(
      "MOVE_CONTENT_BLOCK",
    );
    expect(updatedDocument.operations.global[0].input).toStrictEqual(input);
    expect(updatedDocument.operations.global[0].index).toEqual(0);
  });
});
