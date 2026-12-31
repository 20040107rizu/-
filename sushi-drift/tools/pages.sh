#!/bin/bash
# pages.sh : builds the game and copies it to docs/sushi, the folder the public site serves.
# SITE=https://name.pages.dev pages.sh : also writes the public address, so that shared links show a picture.
set -e; cd "$(dirname "$0")/.."
node tools/build.mjs; rm -rf ../docs/sushi; mkdir -p ../docs; cp -r dist ../docs/sushi
if [ -n "$SITE" ]; then U="${SITE%/}/sushi/"; sed -i "s#property=\"og:image\" content=\"icons/#property=\"og:url\" content=\"$U\"><meta property=\"og:image\" content=\"${U}icons/#" ../docs/sushi/index.html; fi
