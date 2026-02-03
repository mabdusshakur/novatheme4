const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const CssMinimizerPlugin = require("css-minimizer-webpack-plugin");
const ThemeWatcher = require('@salla.sa/twilight/watcher.js');
const CopyPlugin = require('copy-webpack-plugin');
const path = require('path');

const asset = file => path.resolve('src/assets', file || '');
const public = file => path.resolve("public", file || '');

module.exports = {
    entry  : {
        app     : [asset('styles/app.scss'), asset('js/wishlist.js'), asset('js/app.js'), asset('js/blog.js')],
        home    : asset('js/home.js'),
        'product-card' : asset('js/partials/product-card.js'),
        'main-menu' : asset('js/partials/main-menu.js'),
        'wishlist-card': asset('js/partials/wishlist-card.js'),
        'add-product-toast': asset('js/partials/add-product-toast.js'),
        'digital-files': asset('js/partials/digital-files.js'),
        checkout: [asset('js/cart.js'), asset('js/thankyou.js')],
        pages   : [asset('js/loyalty.js'), asset('js/brands.js'),],
        product : [asset('js/product.js'), asset('js/products.js')],
        order   : asset('js/order.js'),
        testimonials   : asset('js/testimonials.js')
    },
    output : {
        path: public(),
        clean: true,
        chunkFilename: "[name].[contenthash].js"
    },
    stats  : {modules: false, assetsSort: "size", assetsSpace: 50},
    module : {
        rules: [
            {
                test   : /\.js$/,
                exclude: [
                    /(node_modules)/,
                    asset('js/twilight.js')
                ],
                use    : {
                    loader : 'babel-loader',
                    options: {
                        presets: ['@babel/preset-env'],
                        plugins: [
                          ["@babel/plugin-transform-runtime",
                           {
                               "regenerator": true
                           }
                          ]
                        ],
                    }
                }
            },
            {
                test: /\.(s(a|c)ss)$/,
                use : [
                    MiniCssExtractPlugin.loader,
                    {loader: "css-loader", options: {url: false}},
                    "postcss-loader",
                    "sass-loader",
                ]
            },
        ],
    },
    plugins: [
        new ThemeWatcher(),
        new MiniCssExtractPlugin(),
        new CopyPlugin({patterns: [
            {from: asset('images'), to: public('images')},
            // Molla CSS files (essential)
            {from: path.resolve('molla-eCommerce-html-template/assets/css/bootstrap.min.css'), to: public('molla-assets/css')},
            {from: path.resolve('molla-eCommerce-html-template/assets/css/style.css'), to: public('molla-assets/css')},
            {from: path.resolve('molla-eCommerce-html-template/assets/css/plugins'), to: public('molla-assets/css/plugins')},
            {from: path.resolve('molla-eCommerce-html-template/assets/css/skins/skin-demo-21.css'), to: public('molla-assets/css/skins')},
            {from: path.resolve('molla-eCommerce-html-template/assets/css/demos/demo-21.css'), to: public('molla-assets/css/demos')},
            // Molla JS files (essential)
            {from: path.resolve('molla-eCommerce-html-template/assets/js/jquery.min.js'), to: public('molla-assets/js')},
            {from: path.resolve('molla-eCommerce-html-template/assets/js/bootstrap.bundle.min.js'), to: public('molla-assets/js')},
            {from: path.resolve('molla-eCommerce-html-template/assets/js/jquery.hoverIntent.min.js'), to: public('molla-assets/js')},
            {from: path.resolve('molla-eCommerce-html-template/assets/js/jquery.waypoints.min.js'), to: public('molla-assets/js')},
            {from: path.resolve('molla-eCommerce-html-template/assets/js/superfish.min.js'), to: public('molla-assets/js')},
            {from: path.resolve('molla-eCommerce-html-template/assets/js/owl.carousel.min.js'), to: public('molla-assets/js')},
            {from: path.resolve('molla-eCommerce-html-template/assets/js/imagesloaded.pkgd.min.js'), to: public('molla-assets/js')},
            {from: path.resolve('molla-eCommerce-html-template/assets/js/isotope.pkgd.min.js'), to: public('molla-assets/js')},
            {from: path.resolve('molla-eCommerce-html-template/assets/js/wNumb.js'), to: public('molla-assets/js')},
            {from: path.resolve('molla-eCommerce-html-template/assets/js/nouislider.min.js'), to: public('molla-assets/js')},
            {from: path.resolve('molla-eCommerce-html-template/assets/js/bootstrap-input-spinner.js'), to: public('molla-assets/js')},
            {from: path.resolve('molla-eCommerce-html-template/assets/js/jquery.magnific-popup.min.js'), to: public('molla-assets/js')},
            {from: path.resolve('molla-eCommerce-html-template/assets/js/main.js'), to: public('molla-assets/js')},
            {from: path.resolve('molla-eCommerce-html-template/assets/js/demos/demo-21.js'), to: public('molla-assets/js/demos')},
            // Molla Fonts (essential for icons)
            {from: path.resolve('molla-eCommerce-html-template/assets/fonts'), to: public('molla-assets/fonts')},
            // Molla Vendor (Line Awesome icons)
            {from: path.resolve('molla-eCommerce-html-template/assets/vendor'), to: public('molla-assets/vendor')},
        ]}),
    ],
    optimization: {
        minimizer: [
            `...`,
            new CssMinimizerPlugin(),
        ],
    },
}
;
