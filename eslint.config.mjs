import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import { defineConfig, globalIgnores } from "eslint/config";
import love from "eslint-config-love";

export default defineConfig([
  {
    files: ["**/*.{js,mjs,cjs,ts,mts,cts}"],
    plugins: { js },
    extends: ["js/recommended"],
    languageOptions: { globals: globals.browser },
  },
  tseslint.configs.recommended,
  love,
  globalIgnores(["node_modules", "dist", "**/*.spec.{js,mjs,cjs,ts,mts,cts}"]),
  {
    rules: {
      "@typescript-eslint/no-magic-numbers": "off",
      "space-before-function-paren": "error",
      "no-magic-numbers": "off",
      "@typescript-eslint/class-methods-use-this": "off",
      "@typescript-eslint/no-explicit-any": "off",
      "no-unused-vars": "off",
      "@typescript-eslint/strict-boolean-expressions": "off",
      "@typescript-eslint/no-unsafe-member-access": "off",
      semi: "off",
    },
  },
]);
