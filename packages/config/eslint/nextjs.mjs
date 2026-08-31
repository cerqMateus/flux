import nextConfig from 'eslint-config-next/core-web-vitals';

import baseConfig, { RESTRICTED_IMPORT_PATTERNS } from './base.mjs';

const nextjsConfig = [
  ...baseConfig,
  ...nextConfig,
  {
    files: ['**/*.{js,mjs,cjs,jsx,ts,mts,cts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          paths: [
            {
              name: '@flux/database',
              message:
                'The database package is server-only and cannot be imported by apps/web.',
            },
          ],
          patterns: [
            ...RESTRICTED_IMPORT_PATTERNS,
            {
              group: ['@flux/database/**'],
              message:
                'The database package is server-only and cannot be imported by apps/web.',
            },
          ],
        },
      ],
    },
  },
];

export default nextjsConfig;
