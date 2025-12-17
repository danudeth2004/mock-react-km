/**
 * @filename: lint-staged.config.js
 * @type {import('lint-staged').Configuration}
 */
export default {
    '*': 'prettier',
    '*.{ts,tsx}': 'eslint',
};
