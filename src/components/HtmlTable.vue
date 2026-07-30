<script setup lang="ts">
import { useFetch } from "@vueuse/core";
import Papa from "papaparse";
import { computed } from "vue";

const props = defineProps<{
  src: string;
}>();

const { data: csv, error, isFetching, isFinished } = useFetch<string>(props.src).get().text();

const emptyParsed = (parseError: string | null) => {
  return {
    headers: [] as string[],
    dataRows: [] as string[][],
    parseError,
  };
};

const parsed = computed(() => {
  const text = csv.value;

  if (!text) {
    return emptyParsed(null);
  }

  try {
    const result = Papa.parse<string[]>(text, { skipEmptyLines: true });
    const hasParseErrors = (result.errors?.length ?? 0) > 0;

    if (hasParseErrors) {
      // eslint-disable-next-line no-console
      console.error(result.errors);
    }

    const data = (result.data ?? []) as unknown as string[][];
    return {
      headers: (data[0] ?? []) as string[],
      dataRows: data.slice(1),
      parseError: hasParseErrors ? "CSVパース失敗" : null,
    };
  } catch (e) {
    console.error(e);
    return emptyParsed("CSVパース失敗");
  }
});

const fetchErrorMessage = computed(() => {
  if (!isFinished.value) return null;
  if (error.value) return "CSV取得失敗";
  return null;
});
</script>

<template>
  <div>
    <div v-if="isFetching && !isFinished">読み込み中...</div>
    <div v-else-if="fetchErrorMessage">{{ fetchErrorMessage }}</div>
    <div v-else-if="parsed.parseError">{{ parsed.parseError }}</div>
    <table v-else-if="parsed.headers.length">
      <thead>
        <tr>
          <th v-for="(header, index) in parsed.headers" :key="index">
            {{ header }}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(row, rowIndex) in parsed.dataRows" :key="rowIndex">
          <td v-for="(cell, cellIndex) in row" :key="cellIndex">
            {{ cell }}
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
table {
  border-collapse: collapse;
  font-family: monospace;
  td,
  th {
    margin: 0;
    padding: 4px;
    border: 1px solid #ccc;
  }
}
</style>
