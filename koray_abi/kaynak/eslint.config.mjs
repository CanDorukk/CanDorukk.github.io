import { defineConfig, globalIgnores } from "eslint/config";
import js from "@eslint/js";
import nextPlugin from "@next/eslint-plugin-next";
import reactHooks from "eslint-plugin-react-hooks";
import tseslint from "typescript-eslint";

// Yalnızca ESLint 10'u resmi olarak destekleyen paketler kullanılır (bkz. docs/DEPENDENCIES.md).
export default defineConfig([
  globalIgnores([
    ".next/**",
    "out/**",
    "next-env.d.ts",
    "Demo 4.html",
    "Demo 6.html",
    "lighthouse/**",
    "test-results/**",
    "playwright-report/**",
    ".release-test/**",
  ]),
  js.configs.recommended,
  ...tseslint.configs.recommended,
  reactHooks.configs.flat.recommended,
  nextPlugin.configs["core-web-vitals"],
  {
    // Node betikleri
    files: ["scripts/**/*.mjs"],
    languageOptions: {
      globals: { console: "readonly", setTimeout: "readonly", fetch: "readonly" },
    },
  },
]);
