import { defineConfig } from "vite-plus"
import solid from "vite-plugin-solid"

// https://vite.dev/config/
export default defineConfig({
  base: "./",
  plugins: [solid()],
  fmt: { semi: false, printWidth: 80 },
  lint: {
    ignorePatterns: [
      "dist/**",
      "vendor/**",
      "public/json_formatter.js",
      "public/json_formatter.d.ts",
    ],
    options: { typeAware: true, typeCheck: true },
  },
  test: { include: ["src/**/*.test.ts"] },
  staged: { "*": "vp check --no-error-on-unmatched-pattern" },
})
