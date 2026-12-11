import { defineConfig } from "vite-plus";

export default defineConfig({
  test: {
    // Root `vp test` must load each package config so resolution
    // happens against that package's tsconfig, not the workspace root.
    projects: ["apps/*", "packages/*"],
    passWithNoTests: true,
  },
  staged: {
    "*": "vp check --fix",
  },
  fmt: {
    ignorePatterns: ["**/dist/**", "**/coverage/**", "pnpm-lock.yaml", "**/CHANGELOG.md"],
    printWidth: 100,
    semi: true,
    singleQuote: false,
    trailingComma: "all",
    experimentalSortImports: {},
    experimentalSortPackageJson: true,
  },
  lint: {
    ignorePatterns: ["**/dist/**", "**/coverage/**"],
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    rules: { "vite-plus/prefer-vite-plus-imports": "error" },
    options: { typeAware: true, typeCheck: true },
  },
  run: {
    cache: true,
  },
});
