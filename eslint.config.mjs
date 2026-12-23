import js from '@eslint/js';
import stylistic from '@stylistic/eslint-plugin';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  { ignores: ['dist/', 'coverage/'] },
  {
    files: ['**/*.ts'],
    extends: [js.configs.recommended, tseslint.configs.recommended],
    plugins: { '@stylistic': stylistic },
    rules: {
      'dot-notation': 'off',
      'eqeqeq': 'warn',
      'curly': ['warn', 'all'],
      'prefer-arrow-callback': 'warn',
      'no-console': 'warn', // use the provided Homebridge log method instead
      // Les messages reprennent déjà l'erreur d'origine ; un `cause` l'afficherait deux fois dans les logs Homebridge.
      'preserve-caught-error': 'off',

      '@stylistic/quotes': ['warn', 'single'],
      '@stylistic/indent': ['warn', 2, { SwitchCase: 1 }],
      '@stylistic/semi': 'warn',
      '@stylistic/member-delimiter-style': 'warn',
      '@stylistic/comma-dangle': ['warn', 'always-multiline'],
      '@stylistic/brace-style': 'warn',
      '@stylistic/max-len': ['warn', 140],
      '@stylistic/comma-spacing': 'error',
      '@stylistic/no-multi-spaces': ['warn', { ignoreEOLComments: true }],
      '@stylistic/no-trailing-spaces': 'warn',
      '@stylistic/lines-between-class-members': ['warn', 'always', { exceptAfterSingleLine: true }],
    },
  },
);
