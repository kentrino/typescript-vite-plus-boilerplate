import { defineConfig } from "vite-plus";

export default defineConfig({
  pack: {
    entry: ["src/index.ts"],
    format: ["esm"],
    platform: "node",
    dts: false,
    sourcemap: true,
    fixedExtension: false,
  },
  test: {
    environment: "node",
    include: ["src/**/*.test.ts"],
  },
});
