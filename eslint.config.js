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
      // La regla de APIs obsoletas necesita leer los tipos del proyecto.
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      // Sin tipos ni APIs marcados como @deprecated.
      "@typescript-eslint/no-deprecated": "error",
      // Regla del proyecto: sin funciones ni variables abreviadas.
      "id-length": ["error", { min: 2, properties: "never" }],
      "id-denylist": [
        "error",
        "app",
        "args",
        "arr",
        "btn",
        "cfg",
        "ctx",
        "doc",
        "el",
        "err",
        "evt",
        "fn",
        "gl",
        "id",
        "idx",
        "img",
        "msg",
        "nav",
        "num",
        "obj",
        "params",
        "props",
        "ref",
        "req",
        "res",
        "str",
        "tmp",
        "val",
      ],
    },
  },
]);
