import js from '@eslint/js';
export default [
  js.configs.recommended,
  { files:['**/*.cjs'],languageOptions:{sourceType:'commonjs'},
    rules:{'no-unused-vars':'error','eqeqeq':'error'} }
];
