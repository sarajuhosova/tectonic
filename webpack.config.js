const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const CopyPlugin = require('copy-webpack-plugin');

const dir = 'dist'

module.exports = {
  entry: [
    './src/index.ts',
    './_sass/styles.scss'
  ],
  output: {
    filename: 'bundle.js',
    path: path.resolve(__dirname, dir),
    clean: true,
  },
  resolve: {
    extensions: ['.ts', '.js'],
  },
  module: {
    rules: [
      { 
        test: /\.ts$/,
        use: 'ts-loader',
        exclude: /node_modules/
      },
      {
        test: /\.scss$/,
        use: [MiniCssExtractPlugin.loader, 'css-loader', 'sass-loader'],
      },
    ],
  },
  plugins: [
    new HtmlWebpackPlugin({ template: './public/index.html' }),
    new MiniCssExtractPlugin({ filename: 'css/styles.css' }),
    new CopyPlugin({
      patterns: [{
        from: 'public',
        globOptions: { ignore: ['**/index.html'] },
        noErrorOnMissing: true,
      }],
    }),
  ],
  devServer: {
    static: path.resolve(__dirname, dir),
    port: 8080,
    watchFiles: ['public/**/*'],
    open: true,
  },
};
