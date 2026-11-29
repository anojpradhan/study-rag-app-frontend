import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import tseslint from "typescript-eslint";
import { defineConfig, globalIgnores } from "eslint/config";

export default defineConfig([
  globalIgnores(["dist"]),

  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
    },
  },

  // shadcn components intentionally export variant utilities.
  {
    files: ["src/components/ui/*.tsx"],
    rules: {
      "react-refresh/only-export-components": "off",
    },
  },

  // Context modules can export hooks alongside providers.
  {
    files: ["src/context/*.tsx"],
    rules: {
      "react-refresh/only-export-components": "off",
    },
  },
]);
