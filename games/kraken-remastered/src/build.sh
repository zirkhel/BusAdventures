#!/bin/sh
# Bundles src/*.js + three.js into game.js. Needs: npm i three esbuild (anywhere; set NODE_MODULES to it).
cd "$(dirname "$0")" && NODE_PATH="${NODE_MODULES:-node_modules}" "${NODE_MODULES:-node_modules}/.bin/esbuild" main.js --bundle --minify --target=es2021,safari15 --legal-comments=inline --outfile=../game.js
