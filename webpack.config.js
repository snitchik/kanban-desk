import path from 'path';
import { fileURLToPath } from 'url';
import HtmlWebpackPlugin from 'html-webpack-plugin';
import ImageMinimizerPlugin from 'image-minimizer-webpack-plugin';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default (env, argv) => {
  const isDev = argv.mode === 'development';

  return {
    entry: './src/index.tsx',
    output: {
      path: path.resolve(__dirname, 'dist'),
      filename: 'bundle.[contenthash].js',
      clean: true,
    },
    resolve: {
      extensions: ['.tsx', '.ts', '.js'],
      alias: {
        '@': path.resolve(__dirname, 'src'),
        '@icons': path.resolve(__dirname, 'src/libs/icons'),
      },
    },
    module: {
      rules: [
        {
          test: /\.(ts|tsx)$/,
          exclude: /node_modules/,
          use: 'ts-loader',
        },
        {
          test: /\.module\.css$/,
          use: [
            'style-loader',
            {
              loader: 'css-loader',
              options: {
                modules: {
                  localIdentName: '[name]__[local]--[hash:base64:5]',
                },
              },
            },
          ],
        },
        {
          test: /\.css$/,
          exclude: /\.module\.css$/,
          use: ['style-loader', 'css-loader'],
        },
        {
          test: /\.svg$/i,
          oneOf: [
            {
              resourceQuery: /react/,
              use: [
                {
                  loader: '@svgr/webpack',
                  options: { icon: true },
                },
              ],
            },
            {
              type: 'asset/resource',
            },
          ],
        },
        // Нативный модуль Webpack 5 для всех растровых картинок (работает и в TSX, и в CSS)
        {
          test: /\.(jpe?g|png|webp|avif)$/i,
          type: 'asset/resource',
          generator: {
            filename: 'images/[name].[hash:8][ext]',
          },
        },
      ],
    },
    optimization: {
      minimize: !isDev, // в dev не тратим время на сжатие
      minimizer: [
        '...', // сохраняем стандартный TerserPlugin для JS
        new ImageMinimizerPlugin({
          // 1. Базовое сжатие оригиналов
          minimizer: {
            implementation: ImageMinimizerPlugin.sharpMinify,
            options: {
              encodeOptions: {
                jpeg: { quality: 80 },
                png: { quality: 80 },
                webp: { quality: 80 },
                avif: { quality: 65 },
              },
            },
          },
          // 2. Генераторы форматов и ретина-размеров через ?as=
          generator: [
            {
              preset: 'webp',
              implementation: ImageMinimizerPlugin.sharpGenerate,
              options: {
                encodeOptions: { webp: { quality: 80 } },
              },
            },
            {
              preset: 'avif',
              implementation: ImageMinimizerPlugin.sharpGenerate,
              options: {
                encodeOptions: { avif: { quality: 65 } },
              },
            },
            // Генерация размеров под разные экраны и Retina
            {
              preset: 'webp-1280',
              implementation: ImageMinimizerPlugin.sharpGenerate,
              options: {
                resize: { width: 1280 },
                encodeOptions: { webp: { quality: 80 } },
              },
            },
            {
              preset: 'webp-1920',
              implementation: ImageMinimizerPlugin.sharpGenerate,
              options: {
                resize: { width: 1920 },
                encodeOptions: { webp: { quality: 80 } },
              },
            },
            {
              preset: 'avif-1280',
              implementation: ImageMinimizerPlugin.sharpGenerate,
              options: {
                resize: { width: 1280 },
                encodeOptions: { avif: { quality: 65 } },
              },
            },
            {
              preset: 'avif-1920',
              implementation: ImageMinimizerPlugin.sharpGenerate,
              options: {
                resize: { width: 1920 },
                encodeOptions: { avif: { quality: 65 } },
              },
            },
          ],
        }),
      ],
    },
    plugins: [
      new HtmlWebpackPlugin({
        template: './public/index.html',
      }),
    ],
    devServer: {
      static: [
        { directory: path.join(__dirname, 'dist') },
        { directory: path.join(__dirname, 'public') },
      ],
      port: 3000,
      hot: true,
      open: true,
    },
  };
};
