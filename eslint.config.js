import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import jsdoc from 'eslint-plugin-jsdoc' // Pastikan sudah install: npm install eslint-plugin-jsdoc -D
import { defineConfig, globalIgnores } from 'eslint/config'

// tambahan untuk pretier
import eslintConfigPrettier from 'eslint-config-prettier'


export default defineConfig([
  globalIgnores(['dist', 'vite.config.ts']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      ...tseslint.configs.recommendedTypeChecked, // Menggunakan TypeChecked agar 'no-floating-promises' bekerja
      ...tseslint.configs.stylisticTypeChecked,
    ],
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
      'jsdoc': jsdoc,
    },
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      'react-refresh/only-export-components': [
        'warn',
        { allowConstantExport: true },
      ],

      // --- Aturan JSDoc Anda ---
      "jsdoc/check-access": 1,
      "jsdoc/check-alignment": 1,
      "jsdoc/check-param-names": 1,
      "jsdoc/check-property-names": 1,
      "jsdoc/check-tag-names": 1,
      "jsdoc/check-values": 1,
      "jsdoc/empty-tags": 1,
      "jsdoc/implements-on-classes": 1,
      "jsdoc/multiline-blocks": 1,
      "jsdoc/no-multi-asterisks": 1,
      "jsdoc/require-jsdoc": [
        "warn",
        {
          contexts: [
            "FunctionDeclaration",
            "MethodDefinition",
            "VariableDeclaration > VariableDeclarator > ArrowFunctionExpression"
          ]
        }
      ],
      "jsdoc/require-param": 1,
      "jsdoc/require-param-description": 1,
      "jsdoc/require-param-name": 1,
      "jsdoc/require-property": 1,
      "jsdoc/require-property-description": 1,
      "jsdoc/require-property-name": 1,
      "jsdoc/require-returns": 1,
      "jsdoc/require-returns-check": 1,
      "jsdoc/require-returns-description": 1,
      "jsdoc/require-yields": 1,
      "jsdoc/require-yields-check": 1,

      // --- Aturan TS Anda ---
      "@typescript-eslint/no-unused-vars": "warn",
      "@typescript-eslint/no-explicit-any": "warn",
      "@typescript-eslint/no-floating-promises": "error",
      "@typescript-eslint/ban-ts-comment": "warn",
      "@typescript-eslint/no-inferrable-types": "off",

      // --- Aturan Umum ---
      "max-lines": [
        "warn",
        { max: 500, skipBlankLines: true, skipComments: true }
      ]
    },
  },
  eslintConfigPrettier,
])

