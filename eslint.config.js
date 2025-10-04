import path, { dirname } from "path";
import { fileURLToPath } from "url";

import parser from "@typescript-eslint/parser";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import importPlugin from "eslint-plugin-import";
import simpleImportSort from "eslint-plugin-simple-import-sort";
import globals from "globals";

const __dirname = dirname(fileURLToPath(import.meta.url));

export default [
  {
    ignores: [
      "dist",
      "**/*.d.ts",
      "eslint.config.js", // ✅ Ignore ESLint's own config
      "vite.config.ts", // (optional)
      "tsconfig.*.json", // (optional)
    ],
  },
  {
    files: ["**/*.{js,jsx,ts,tsx}"],
    languageOptions: {
      parser,
      parserOptions: {
        ecmaVersion: "latest",
        sourceType: "module",
        project: "./tsconfig.eslint.json",
        tsconfigRootDir: path.dirname(fileURLToPath(import.meta.url)),
      },
      globals: {
        ...globals.browser,
        React: "writable",
      },
    },
    plugins: {
      import: importPlugin,
      "simple-import-sort": simpleImportSort,
      "react-hooks": reactHooks,
      "react-refresh": reactRefresh,
    },
    rules: {
      // TypeScript
      "@typescript-eslint/explicit-function-return-type": "off",
      "@typescript-eslint/no-explicit-any": "off",
      "@typescript-eslint/no-var-requires": "off",

      // JavaScript
      quotes: "off", // ✅ This allows both single and double quotes
      camelcase: ["warn", { properties: "never" }],

      // Imports
      "import/no-cycle": "warn",
      "simple-import-sort/imports": [
        "warn",
        {
          groups: [
            ["^\\u0000"], // side effect imports
            ["^react"], // react
            ["^@?\\w"], // npm packages
            ["^[a-z]"], // other packages
            ["^\\."], // relative
          ],
        },
      ],

      // React Hooks
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": [
        "warn",
        {
          additionalHooks: "(useWarnBeforeWindowClose)",
        },
      ],

      // React Refresh
      "react-refresh/only-export-components": "off",
    },
    settings: {
      "import/resolver": {
        typescript: {
          project: "./tsconfig.json",
        },
      },
    },
  },
  {
    // Override for i18n
    files: ["**/i18n/**/*.ts"],
    rules: {
      camelcase: ["warn", { properties: "never" }],
    },
  },
];
