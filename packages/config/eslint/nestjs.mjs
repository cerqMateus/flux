import baseConfig from './base.mjs';

const nestjsConfig = [
  ...baseConfig,
  {
    files: ['**/*.cjs'],
    languageOptions: {
      globals: {
        __dirname: 'readonly',
        module: 'readonly',
        require: 'readonly',
      },
      sourceType: 'commonjs',
    },
  },
];

export default nestjsConfig;
