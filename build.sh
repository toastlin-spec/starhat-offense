#!/bin/sh
cd "$(dirname "$0")"
cat src/1-head.html src/2-game.js src/3-draw.js src/4-ui.js > index.html
wc -l index.html
