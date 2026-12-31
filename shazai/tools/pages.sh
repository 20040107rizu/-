#!/bin/bash
# pages.sh : builds the game and copies it to docs/shazai, which GitHub Pages serves to everyone
set -e; cd "$(dirname "$0")/.."; U=https://20040107rizu.github.io/-/shazai/
node tools/build.mjs; rm -rf ../docs/shazai; mkdir -p ../docs; cp -r dist ../docs/shazai
sed -i "s#property=\"og:image\" content=\"icons/#property=\"og:url\" content=\"$U\"><meta property=\"og:image\" content=\"${U}icons/#" ../docs/shazai/index.html
