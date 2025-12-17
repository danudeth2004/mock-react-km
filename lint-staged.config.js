/**
 * @type {import('lint-staged').Configuration}
 */
export default {
  '**/*.{js,jsx,ts,tsx,json,css,md}': 'prettier --write',
  '**/*.{ts,tsx,js,jsx}': ['eslint'],
  '**/*.{ts,tsx,js,jsx}': () => 'pnpm test',
};
