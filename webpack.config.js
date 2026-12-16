const path = require('path');

// https://medium.com/@robinviktorsson/setting-up-a-modern-typescript-project-with-webpack-no-framework-541cc007c46f

module.exports = {
  entry: './src/index.ts',
  output: {
    filename: 'bundle.js',
    path: path.resolve(__dirname, '_site'),
    clean: true,
  },
  resolve: {
    extensions: ['.tsx', '.ts', '.js'],
  },
  module: {
    rules: [
      {
        test: /\.tsx?$/,
        use: 'ts-loader',
        exclude: /node_modules/,
      },
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader'],
      }
    ],
  },
  mode: 'production',
  devServer: {
    static: path.resolve(__dirname, '_site'),
    port: 8080,
    open: true,
  },
};
