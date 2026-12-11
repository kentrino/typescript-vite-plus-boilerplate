import { add } from "@org/add";
import { defineCommand } from "hacksh";
import { z } from "zod";

export const addCommand = defineCommand({
  description: "Add two numbers",
  args: z.object({
    positionals: z.tuple([
      z.coerce.number().meta({ title: "A", description: "First number" }),
      z.coerce.number().meta({ title: "B", description: "Second number" }),
    ]),
  }),
  run({ args, output }) {
    const [a, b] = args.positionals;
    output.println(String(add(a, b)));
  },
});
