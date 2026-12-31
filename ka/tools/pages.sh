#!/bin/bash
# pages.sh : builds the game and copies it to docs/neru, the folder the public site serves.
# SITE is the public address, written into the page so that shared links show a picture (SITE= leaves it out).
SITE="${SITE-https://maikeru.kusoge.workers.dev}"; set -e; cd "$(dirname "$0")/.."
node tools/build.mjs; rm -rf ../docs/neru; mkdir -p ../docs; cp -r dist ../docs/neru
if [ -n "$SITE" ]; then U="${SITE%/}/neru/"; sed -i "s#property=\"og:image\" content=\"icons/#property=\"og:url\" content=\"$U\"><meta property=\"og:image\" content=\"${U}icons/#" ../docs/neru/index.html; fi
