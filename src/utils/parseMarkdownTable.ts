export type ParsedTable = {
  headers: string[];
  dataRows: string[][];
  parseError: string | null;
};

const emptyParsedTable = (parseError: string | null): ParsedTable => {
  return {
    headers: [],
    dataRows: [],
    parseError,
  };
};

const normalizeRow = (line: string): string[] => {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());
};

const isSeparatorRow = (line: string): boolean => {
  const cells = line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|");

  return cells.every((cell) => /^:?-{3,}:?$/.test(cell.trim()));
};

export const parseMarkdownTable = (text: string): ParsedTable => {
  if (!text) {
    return emptyParsedTable(null);
  }

  const lines = text.split(/\r?\n/);

  for (let index = 0; index < lines.length - 1; index += 1) {
    const headerLine = lines[index].trim();
    const separatorLine = lines[index + 1].trim();

    if (!headerLine.includes("|") || !isSeparatorRow(separatorLine)) {
      continue;
    }

    const headers = normalizeRow(headerLine);
    const dataRows: string[][] = [];

    for (let rowIndex = index + 2; rowIndex < lines.length; rowIndex += 1) {
      const rowLine = lines[rowIndex].trim();

      if (!rowLine) {
        continue;
      }

      if (!rowLine.includes("|")) {
        break;
      }

      dataRows.push(normalizeRow(rowLine));
    }

    return {
      headers,
      dataRows,
      parseError: null,
    };
  }

  return emptyParsedTable("Markdown tableパース失敗");
};
