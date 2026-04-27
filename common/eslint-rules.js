export default {
  'no-console':
    process.env.NODE_ENV === 'production'
      ? [
          'error',
          {
            allow: ['warn', 'error'],
          },
        ]
      : 'off',
  'quotes': ['error', 'single'],
  'no-debugger': process.env.NODE_ENV === 'production' ? 'error' : 'off',
  'no-unused-vars': 'off',
  'no-redeclare': 'off',
  'comma-dangle': ['error', 'always-multiline'],
  'vue/no-unused-properties': 'error',
  'vue/require-name-property': 'error',
  'vue/multi-word-component-names': ['error', { ignores: ['index'] }],
  'vue/component-options-name-casing': ['error', 'PascalCase'],
  'vue/padding-line-between-blocks': ['error', 'always'],
  'vue/prop-name-casing': ['error', 'camelCase'],
  'vue/custom-event-name-casing': ['error', 'camelCase'],
  'vue/component-name-in-template-casing': ['error', 'PascalCase'],
  'vue/define-props-declaration': ['error', 'type-based'],
  'vue/define-emits-declaration': ['error', 'type-based'],
  'vue/no-required-prop-with-default': 'error',
  'vue/attribute-hyphenation': 'error',
  '@typescript-eslint/no-unused-vars': [
    'error',
    { argsIgnorePattern: '^_', destructuredArrayIgnorePattern: '^_' },
  ],
  '@typescript-eslint/no-redeclare': 'error',
  '@typescript-eslint/no-floating-promises': 'error',
  '@typescript-eslint/no-unsafe-argument': 'off',
  'import/named': 'off',
  '@stylistic/padding-line-between-statements': [
    'error',
    {
      blankLine: 'always',
      prev: ['const', 'let', 'var'],
      next: ['*'],
    },
    {
      blankLine: 'any',
      prev: ['const', 'let', 'var'],
      next: ['const', 'let', 'var'],
    },
    {
      blankLine: 'always',
      prev: ['expression'],
      next: ['*'],
    },
    {
      blankLine: 'any',
      prev: ['expression'],
      next: ['expression'],
    },
    {
      blankLine: 'always',
      prev: ['const', 'let', 'var'],
      next: [
        'block',
        'if',
        'function',
        'multiline-const',
        'multiline-let',
        'multiline-var',
      ],
    },
    {
      blankLine: 'always',
      prev: [
        'if',
        'block',
        'function',
        'multiline-const',
        'multiline-let',
        'multiline-var',
      ],
      next: ['*'],
    },
  ],
}
