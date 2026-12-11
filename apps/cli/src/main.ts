import { defineCommand } from "citty";

export const main = defineCommand({
  meta: {
    name: "cli",
    version: "0.0.0",
    description: "@org/cli",
  },
  subCommands: {
    add: () => import("./commands/add.ts").then((m) => m.default),
  },
});
