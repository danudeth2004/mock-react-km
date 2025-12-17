/**
 * @type {import('lint-staged').Configuration}
 */
export default {
  '**/*.{js,jsx,ts,tsx,json,css,md}': 'prettier --list-different',
  '**/*.{ts,tsx,js,jsx}': ['eslint', 'pnpm test'],
};
