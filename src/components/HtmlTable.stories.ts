import { useFetch } from "@vueuse/core";
import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { computed, defineComponent } from "vue";
import HtmlTable from "./HtmlTable.vue";

const meta = {
  title: "Components/HtmlTable",
  component: HtmlTable,
  tags: ["autodocs"],
} satisfies Meta<typeof HtmlTable>;

export default meta;

type Story = StoryObj<typeof meta>;

const HtmlTableWithRaw = defineComponent({
  name: "HtmlTableWithRaw",
  components: {
    HtmlTable,
  },
  props: {
    src: {
      type: String,
      required: true,
    },
    noHeader: {
      type: Boolean,
      default: false,
    },
  },
  setup(props) {
    const { data: rawText } = useFetch<string>(props.src).get().text();

    const rawTextDisplay = computed(() => rawText.value ?? "");

    return {
      rawTextDisplay,
    };
  },
  template: `
    <div>
      <h2>テーブル</h2>
      <HtmlTable :src="src" :no-header="noHeader" />
      <h2>ソース</h2>
      <pre v-if="rawTextDisplay"><code>{{ rawTextDisplay }}</code></pre>
    </div>
  `,
});

export const LoadCsv: Story = {
  args: {
    src: "/data/materials.csv",
  },
  render: (args) => ({
    components: {
      HtmlTableWithRaw,
    },
    setup() {
      return {
        args,
      };
    },
    template: `<HtmlTableWithRaw v-bind="args" />`,
  }),
};

export const LoadCsvWithoutHeader: Story = {
  args: {
    src: "/data/materials.csv",
    noHeader: true,
  },
  render: (args) => ({
    components: {
      HtmlTableWithRaw,
    },
    setup() {
      return {
        args,
      };
    },
    template: `<HtmlTableWithRaw v-bind="args" />`,
  }),
};

export const LoadMarkdown: Story = {
  args: {
    src: "/data/materials.md",
  },
  render: (args) => ({
    components: {
      HtmlTableWithRaw,
    },
    setup() {
      return {
        args,
      };
    },
    template: `<HtmlTableWithRaw v-bind="args" />`,
  }),
};

export const LoadError: Story = {
  args: {
    src: "/data/not-found.csv",
  },
  render: (args) => ({
    components: {
      HtmlTableWithRaw,
    },
    setup() {
      return {
        args,
      };
    },
    template: `<HtmlTableWithRaw v-bind="args" />`,
  }),
};
