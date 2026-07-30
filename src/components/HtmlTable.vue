<script setup lang="ts">
import { useFetch } from "@vueuse/core";
import { computed } from "vue";
import { parseCsvTable } from "../utils/parseCsvTable";
import { parseMarkdownTable } from "../utils/parseMarkdownTable";

const props = defineProps<{
  src: string;
  noHeader?: boolean;
}>();

const { data: rawText, error, isFetching, isFinished } = useFetch<string>(props.src).get().text();

const isMarkdownSource = computed(() => {
  const normalizedSrc = props.src.split("?")[0].toLowerCase();
  return normalizedSrc.endsWith(".md") || normalizedSrc.endsWith(".markdown");
});

const parsed = computed(() => {
  const text = rawText.value;

  if (!text) {
    return {
      headers: [] as string[],
      dataRows: [] as string[][],
      parseError: null,
    };
  }

  return isMarkdownSource.value ? parseMarkdownTable(text) : parseCsvTable(text);
});

const hasHeaderRow = computed(() => {
  return !props.noHeader && parsed.value.headers.length > 0;
});

const displayRows = computed(() => {
  if (props.noHeader && parsed.value.headers.length > 0) {
    return [parsed.value.headers, ...parsed.value.dataRows];
  }

  return parsed.value.dataRows;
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
    <table v-else-if="hasHeaderRow || displayRows.length">
      <thead v-if="hasHeaderRow">
        <tr>
          <th v-for="(header, index) in parsed.headers" :key="index">
            {{ header }}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(row, rowIndex) in displayRows" :key="rowIndex">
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
