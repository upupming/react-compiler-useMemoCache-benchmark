// babel.config.js
const ReactCompilerConfig = {
  // make sure `react-compiler-runtime` is used
  target: '17'
};

module.exports = {
  plugins: [
    ['babel-plugin-react-compiler', ReactCompilerConfig], // must run first!
    '@babel/plugin-syntax-jsx',
    ['@babel/plugin-syntax-typescript', { isTSX: true }],
  ],
};
