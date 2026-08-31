import eslint from '@eslint/js';
import importX from 'eslint-plugin-import-x';
import tseslint from 'typescript-eslint';

const RESTRICTED_IMPORT_PATTERNS = [
  {
    group: ['**/apps/**', '**/packages/**'],
    message: 'Import another workspace through its @flux/* package export.',
  },
  {
    group: ['@flux/*/src', '@flux/*/src/**'],
    message: 'Deep imports bypass the package public API.',
  },
];

const baseConfig = tseslint.config(
  {
    ignores: [
      '**/.next/**',
      '**/.turbo/**',
      '**/coverage/**',
      '**/dist/**',
      '**/node_modules/**',
    ],
  },
  eslint.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['**/*.{js,mjs,cjs,jsx,ts,mts,cts,tsx}'],
    plugins: {
      'import-x': importX,
    },
    rules: {
      'import-x/no-cycle': ['error', { ignoreExternal: true }],
      'no-restricted-imports': [
        'error',
        {
          patterns: RESTRICTED_IMPORT_PATTERNS,
        },
      ],
    },
  },
);

export { RESTRICTED_IMPORT_PATTERNS };
export default baseConfig;
