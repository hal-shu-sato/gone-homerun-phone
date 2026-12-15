/** @type {import('prettier').Config} */
module.exports = {
  singleQuote: true,
  plugins: [
    '@ianvs/prettier-plugin-sort-imports',
    'prettier-plugin-packagejson',
  ],
  importOrder: [
    '^(react|react-dom(/.*)?|react-router-dom)$',
    '',
    '<BUILTIN_MODULES>',
    '',
    '<THIRD_PARTY_MODULES>',
    '',
    '^@/(.*)$',
    '',
    '^\\.\\./(.*)$',
    '',
    '^\\./(.*)$',
  ],
};
