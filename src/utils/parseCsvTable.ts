import Papa from "papaparse";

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

export const parseCsvTable = (text: string): ParsedTable => {
  if (!text) {
    return emptyParsedTable(null);
  }

  try {
    const result = Papa.parse<string[]>(text, { skipEmptyLines: true });
    const hasParseErrors = (result.errors?.length ?? 0) > 0;

    if (hasParseErrors) {
      console.error(result.errors);
    }

    const data = (result.data ?? []) as unknown as string[][];
    return {
      headers: (data[0] ?? []) as string[],
      dataRows: data.slice(1),
      parseError: hasParseErrors ? "CSVパース失敗" : null,
    };
  } catch (error) {
    console.error(error);
    return emptyParsedTable("CSVパース失敗");
  }
};
