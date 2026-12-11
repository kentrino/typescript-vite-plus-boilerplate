import { add } from "@org/add";
import { defineCommand } from "citty";

function parseFiniteNumber(raw: string, label: string): number {
  const value = Number(raw);
  if (!Number.isFinite(value)) {
    throw new Error(`Invalid number for ${label}: ${raw}`);
  }
  return value;
}

export default defineCommand({
  meta: {
    name: "add",
    description: "Add two numbers",
  },
  args: {
    a: {
      type: "positional",
      description: "First number",
      required: true,
    },
    b: {
      type: "positional",
      description: "Second number",
      required: true,
    },
  },
  run({ args }) {
    const a = parseFiniteNumber(args.a, "a");
    const b = parseFiniteNumber(args.b, "b");
    console.log(add(a, b));
  },
});
