import tseslint from 'typescript-eslint';
import { myPlugin } from './myPlugin.mjs';

export default [
  {
    languageOptions: {
      parserOptions: {
        projectService: true
      }
    }
  },
  ...tseslint.configs.recommendedTypeChecked,
  myPlugin.configs.recommended,
];
