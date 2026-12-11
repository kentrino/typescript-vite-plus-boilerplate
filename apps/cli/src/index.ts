#!/usr/bin/env node
import { runMain } from "citty";

import { main } from "./main.ts";

// pnpm run forwards args after a literal `--`; drop it so citty sees the command.
if (process.argv[2] === "--") {
  process.argv.splice(2, 1);
}

await runMain(main);
