import tseslint from "@typescript-eslint/eslint-plugin";
// the actual TS rules — no-explicit-any, no-unused-vars etc.

import tsparser from "@typescript-eslint/parser";
// teaches ESLint to read TypeScript syntax
// ESLint by default only understands plain JS

import prettier from "eslint-config-prettier";
// turns off all ESLint rules that would conflict with Prettier

export default [
  {
    files: ["**/*.ts", "**/*.tsx"],
    languageOptions: {
      parser: tsparser,
      parserOptions: {
        project: "./tsconfig.json"
      }
    },
    plugins: { "@typescript-eslint": tseslint },
    rules: {
      ...tseslint.configs.recommended.rules,
      "@typescript-eslint/no-explicit-any": "error",
      "@typescript-eslint/no-unused-vars": "error",
      "@typescript-eslint/explicit-function-return-type": "warn",
    }
  },
  prettier
]