#!/bin/bash
# pages.sh : builds the game and copies it to docs/sushi, which GitHub Pages serves to everyone
set -e; cd "$(dirname "$0")/.."; U=https://20040107rizu.github.io/-/sushi/
node tools/build.mjs; rm -rf ../docs/sushi; mkdir -p ../docs; cp -r dist ../docs/sushi
sed -i "s#property=\"og:image\" content=\"icons/#property=\"og:url\" content=\"$U\"><meta property=\"og:image\" content=\"${U}icons/#" ../docs/sushi/index.html
