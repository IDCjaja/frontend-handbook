import js from "@eslint/js";
import { readFileSync } from "fs";

import { defineConfigWithVueTs, vueTsConfigs } from "@vue/eslint-config-typescript";
import stylistic from "@stylistic/eslint-plugin";
import pluginVue from "eslint-plugin-vue";
import pluginOxlint from "eslint-plugin-oxlint";
import prettierConfig from "eslint-config-prettier/flat";

import commonRules from "./eslint-rules.js";

// @if auto-import
const autoImportGlobals = JSON.parse(readFileSync(".typings/.eslintrc-auto-import.json"));
// @endif

const loadConfig = async () => {
  const { globalIgnores } = await import("eslint/config");
  return defineConfigWithVueTs(
    {
      files: ["**/*.{vue,ts,tsx}"],
      plugins: { "@stylistic": stylistic },
      languageOptions: {
        // @if auto-import
        globals: autoImportGlobals.globals,
        // @endif
        parser: "@typescript-eslint/parser",
      },
      rules: {
        ...js.configs.recommended.rules,
        ...commonRules,
      },
    },
    globalIgnores([
      "dist",
      "node_modules",
      "*.config.js",
      "*.config.mjs",
      "*.config.cjs",
      "*.config.ts",
      ".typings",
      "**/*.d.ts",
    ]),
    ...pluginVue.configs["flat/essential"],
    vueTsConfigs.recommendedTypeChecked,
    ...pluginOxlint.buildFromOxlintConfigFile(".oxlintrc.json"),
    prettierConfig,
  );
};

export default await loadConfig();
