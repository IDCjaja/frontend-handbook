import { readFileSync } from 'fs'

import js from '@eslint/js'
import stylistic from '@stylistic/eslint-plugin'
import {
  defineConfigWithVueTs,
  vueTsConfigs
} from '@vue/eslint-config-typescript'
import prettierConfig from 'eslint-config-prettier/flat'
import pluginOxlint from 'eslint-plugin-oxlint'
import pluginVue from 'eslint-plugin-vue'
import { globalIgnores } from 'eslint/config'

import commonRules from './eslint-rules.js'

// @if auto-import
const autoImportGlobals = JSON.parse(
  readFileSync('.typings/.eslintrc-auto-import.json')
)
// @endif

export default defineConfigWithVueTs(
  {
    files: ['**/*.{vue,ts}'],
    languageOptions: {
      globals: {
        // @if auto-import
        ...autoImportGlobals.globals,
        // @endif
        uni: 'readonly',
        wx: 'readonly',
        App: 'readonly',
        Page: 'readonly',
        Component: 'readonly',
        UniHelper: 'readonly'
      },
      parser: '@typescript-eslint/parser'
    },
    plugins: {
      '@stylistic': stylistic
    },
    rules: {
      ...js.configs.recommended.rules,
      ...commonRules
    }
  },
  globalIgnores([
    'dist',
    'node_modules',
    '*.config.js',
    '*.config.mjs',
    '*.config.cjs',
    '*.config.ts',
    '.typings',
    '**/*.d.ts'
  ]),
  ...pluginVue.configs['flat/essential'],
  vueTsConfigs.recommendedTypeChecked,
  ...pluginOxlint.buildFromOxlintConfigFile('.oxlintrc.json').flat(),
  prettierConfig
)
