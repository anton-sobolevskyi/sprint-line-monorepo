export default {
  '*.{ts,tsx,js,html}': ['eslint --fix --max-warnings=0', 'prettier --write'],
  '*.{json,md,css,yml,yaml}': ['prettier --write'],
};
