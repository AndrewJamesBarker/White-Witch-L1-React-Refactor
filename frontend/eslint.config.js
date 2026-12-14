import js from '@eslint/js'
import { FlatCompat } from '@eslint/eslintrc'
import legacyConfig from './.eslintrc.cjs'

const compat = new FlatCompat({
  baseDirectory: import.meta.dirname,
  recommendedConfig: js.configs.recommended,
})

export default [
  { ignores: ['eslint.config.js'] },
  ...compat.config({
    ...legacyConfig,
    rules: {
      ...legacyConfig.rules,
      'no-extra-semi': 'error',
      'no-unused-vars': ['error', { caughtErrors: 'none' }],
    },
  }),
]
