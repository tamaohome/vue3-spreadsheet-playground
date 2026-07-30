import { describe, expect, it } from "vitest";
import { parseCsvTable } from "./parseCsvTable";

describe("parseCsvTable", () => {
  it("parses headers and rows", () => {
    const result = parseCsvTable("A,B\n1,2\n3,4");

    expect(result).toEqual({
      headers: ["A", "B"],
      dataRows: [
        ["1", "2"],
        ["3", "4"],
      ],
      parseError: null,
    });
  });

  it("returns empty result for blank text", () => {
    const result = parseCsvTable("");

    expect(result).toEqual({
      headers: [],
      dataRows: [],
      parseError: null,
    });
  });
});
