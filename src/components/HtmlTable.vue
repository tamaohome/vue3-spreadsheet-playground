<script setup lang="ts">
import { useFetch } from "@vueuse/core";
import Papa from "papaparse";
import { computed } from "vue";

const props = defineProps<{
  src: string;
}>();

const { data: csv } = useFetch(props.src).get().text();

const rows = computed(() => {
  if (!csv.value) return [];

  return Papa.parse<string[]>(csv.value, {
    skipEmptyLines: true,
  }).data;
});

const headers = computed(() => rows.value[0] ?? []);
const dataRows = computed(() => rows.value.slice(1));
</script>

<template>
  <div>
    <table v-if="rows.length">
      <thead>
        <tr>
          <th v-for="(header, index) in headers" :key="index">
            {{ header }}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(row, rowIndex) in dataRows" :key="rowIndex">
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
