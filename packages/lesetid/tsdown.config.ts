import { defineConfig } from "tsdown";

export default defineConfig({
  entry: ["./src/index.ts", "./src/html.ts", "./src/stream.ts", "./src/utils.ts"],
  format: ["esm", "cjs"],
  target: "node22",
  clean: true,
  dts: true,
  treeshake: true,
  exports: {
    enabled: "local-only",
  },
  publint: true,
  tsconfig: "./tsconfig.build.json",
});
