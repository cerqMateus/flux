import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const PACKAGE_JSON_URL = new URL('../package.json', import.meta.url);
const TSCONFIG_URL = new URL('../tsconfig.json', import.meta.url);

test('uses the supported Next.js commands', async () => {
  const packageJson = JSON.parse(await readFile(PACKAGE_JSON_URL, 'utf8'));

  assert.equal(packageJson.scripts.dev, 'next dev --port 3000');
  assert.equal(packageJson.scripts.lint, 'eslint .');
  assert.equal(packageJson.scripts.build, 'next build');
});

test('keeps the app alias local to the web source directory', async () => {
  const tsconfig = JSON.parse(await readFile(TSCONFIG_URL, 'utf8'));

  assert.deepEqual(tsconfig.compilerOptions.paths['@/*'], ['./src/*']);
});
