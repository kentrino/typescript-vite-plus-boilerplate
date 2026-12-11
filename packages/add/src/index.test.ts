import { describe, expect, it } from "vite-plus/test";

import { add } from "./index.ts";

describe("add", () => {
  it("adds two positive numbers", () => {
    expect(add(1, 2)).toBe(3);
  });

  it("handles negative numbers and zero", () => {
    expect(add(-5, 5)).toBe(0);
    expect(add(-3, -4)).toBe(-7);
    expect(add(0, 0)).toBe(0);
  });

  it("adds floating-point numbers", () => {
    expect(add(1.5, 2.25)).toBe(3.75);
  });
});
