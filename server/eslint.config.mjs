import { defineConfig } from 'eslint/config';
import eslintConfigPrettier from 'eslint-config-prettier';

const eslintConfig = defineConfig([
  eslintConfigPrettier,
  {
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
    },
    rules: {
      'no-unused-vars': 'warn',
      'no-console': 'off',
    },
  },
  {
    ignores: ['node_modules/**'],
  },
]);

export default eslintConfig;
