import { describe, expect, it } from "vitest";
import { parseMarkdownTable } from "./parseMarkdownTable";

describe("parseMarkdownTable", () => {
  it("parses headers and rows", () => {
    const result = parseMarkdownTable(`| A | B |
| --- | ---: |
| 1 | 2 |
| 3 | 4 |`);

    expect(result).toEqual({
      headers: ["A", "B"],
      dataRows: [
        ["1", "2"],
        ["3", "4"],
      ],
      parseError: null,
    });
  });

  it("returns parse error when table is missing", () => {
    const result = parseMarkdownTable("A\nB");

    expect(result).toEqual({
      headers: [],
      dataRows: [],
      parseError: "Markdown tableパース失敗",
    });
  });
});
