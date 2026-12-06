import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist', 'src/legacy']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
    },
    rules: {
      // All backend calls go through the SDK (src/config/sso.config.ts).
      'no-restricted-globals': ['error', { name: 'fetch', message: 'Use the SSO SDK instead.' }],
      'no-restricted-properties': ['error', { object: 'window', property: 'fetch', message: 'Use the SSO SDK instead.' }],
      'no-restricted-imports': ['error', { paths: [{ name: 'axios', message: 'Use the SSO SDK instead.' }] }],
      'no-restricted-syntax': ['error', { selector: "NewExpression[callee.name='XMLHttpRequest']", message: 'Use the SSO SDK instead.' }],
    },
  },
  {
    files: ['src/components/ui/**'],
    rules: { 'react-refresh/only-export-components': 'off' },
  },
])
