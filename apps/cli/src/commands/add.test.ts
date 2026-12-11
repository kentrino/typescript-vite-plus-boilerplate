import { runTestCommand } from "hacksh/testing";
import { describe, expect, it } from "vite-plus/test";

import { main } from "../main.ts";

describe("add command", () => {
  it("prints the sum of two numbers", async () => {
    const result = await runTestCommand(main, ["add", "2", "3"]);
    expect(result.exitCode).toBe(0);
    expect(result.events).toContainEqual({ type: "output", kind: "text", text: "5\n" });
  });

  it("returns exit code 2 on invalid numeric input", async () => {
    const result = await runTestCommand(main, ["add", "foo", "3"]);
    expect(result.exitCode).toBe(2);
    expect(result.error).toBeDefined();
  });
});
