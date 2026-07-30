import HtmlTable from "./HtmlTable.vue";
import type { Meta, StoryObj } from "@storybook/vue3-vite";

const meta = {
  title: "Components/HtmlTable",
  component: HtmlTable,
  tags: ["autodocs"],
} satisfies Meta<typeof HtmlTable>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    src: "/data/materials.csv",
  },
};
