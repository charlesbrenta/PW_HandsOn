const tseslint = require('typescript-eslint');

module.exports = tseslint.config(
  {
    ignores: ['dist/**', 'playwright-report/**', 'test-results/**', 'allure-report/**', 'allure-results/**', 'node_modules/**', 'eslint.config.js'],
  },
  ...tseslint.configs.recommended,
);
