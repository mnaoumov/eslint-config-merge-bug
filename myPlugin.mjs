import json from '@eslint/json';

export const myPlugin = {
  configs: {
    recommended: {
      files: ['package.json'],
      language: 'json/json',
      plugins: {
        json
      },
      rules: {
        'json/no-duplicate-keys': 'error'
      }
    }
  }
};
