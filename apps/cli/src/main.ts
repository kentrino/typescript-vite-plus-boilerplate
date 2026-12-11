import { defineCommand } from "hacksh";

import { addCommand } from "./commands/add.ts";

export const main = defineCommand({
  name: "cli",
  version: "0.0.0",
  description: "@org/cli",
  subCommands: {
    add: addCommand,
  },
});
