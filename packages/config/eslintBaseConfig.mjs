// @ts-check

import eslint from '@eslint/js';
import { defineConfig } from 'eslint/config';
import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';
import { configs as tseslintConfigs } from 'typescript-eslint';

// eslint-config-next and eslint-plugin-react do not run on ESLint 10, so React gets the two core hook
// rules only; the TypeScript type-checked rules cover the rest.
export const eslintBaseConfig = defineConfig(
  {
    ignores: [
      'node_modules',
      '.turbo',
      'dist',
      // Next's build output and its generated type references.
      '.next',
      'out',
      'next-env.d.ts',
    ],
  },
  eslint.configs.recommended,
  eslintPluginPrettierRecommended,
  ...tseslintConfigs.strictTypeChecked,
  {
    rules: {
      // Prettier's options live here, not in a .prettierrc: formatting runs only as this rule.
      'prettier/prettier': [
        'error',
        { singleQuote: true, experimentalTernaries: true },
        { usePrettierrc: false },
      ],
      curly: ['error', 'all'],
      'no-useless-rename': 'error',
      'no-unused-vars': 'off',
      '@typescript-eslint/restrict-template-expressions': 'off',
      // verbatimModuleSyntax needs types imported as types; this rule writes them so.
      '@typescript-eslint/consistent-type-imports': [
        'error',
        { fixStyle: 'inline-type-imports' },
      ],
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          args: 'all',
          argsIgnorePattern: '^_',
          caughtErrors: 'all',
          caughtErrorsIgnorePattern: '^_',
          destructuredArrayIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          ignoreRestSiblings: true,
        },
      ],
    },
    languageOptions: {
      globals: { ...globals.browser, ...globals.node },
      parserOptions: {
        projectService: true,
      },
    },
  },
  {
    files: ['**/*.tsx'],
    plugins: reactHooks.configs.flat.recommended.plugins,
    rules: {
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'error',
    },
  },
);
