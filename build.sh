#!/bin/sh
cd "$(dirname "$0")"
cat src/1-head.html src/2-game.js src/3-draw.js src/4-ui.js src/5-meta.js src/6-shop.js src/7-style.js src/8-achv.js src/9-boot.js > index.html
wc -l index.html
