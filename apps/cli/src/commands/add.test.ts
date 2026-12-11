import { runCommand } from "citty";
import { describe, expect, it, vi } from "vite-plus/test";

import addCommand from "./add.ts";

describe("add command", () => {
  it("prints the sum of two numbers", async () => {
    const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});
    try {
      await runCommand(addCommand, { rawArgs: ["2", "3"] });
      expect(logSpy).toHaveBeenCalledWith(5);
    } finally {
      logSpy.mockRestore();
    }
  });

  it("throws on invalid numeric input", async () => {
    await expect(runCommand(addCommand, { rawArgs: ["foo", "3"] })).rejects.toThrow(
      "Invalid number for a: foo",
    );
  });
});
