const { defineConfig } = require("eslint/config");

// eslint-plugin-formatjs is ESM-only since v6; require() returns the module namespace
const formatjs = require("eslint-plugin-formatjs").default;

/**
 * @fileoverview ESLint configuration for formatjs
 */
module.exports = defineConfig([
  {
    extends: [formatjs.configs.recommended],
    files: ["**/*.ts", "**/*.tsx", "**/*.d.ts"],
    ignores: ["**/*.test.ts", "**/*.test.tsx", "**/jest.setup.js", "**/jest.config.js"],
    rules: {
      "formatjs/enforce-description": "off",
      "formatjs/no-emoji": "off",
      "formatjs/no-literal-string-in-jsx": "off",
    },
  },
]);
