#!/bin/bash
# pages.sh : builds the game and copies it to docs/hangaku, the folder the public site serves.
# SITE is the public address, written into the page so that shared links show a picture (SITE= leaves it out).
SITE="${SITE-https://maikeru.kusoge.workers.dev}"; set -e; cd "$(dirname "$0")/.."
node tools/build.mjs; rm -rf ../docs/hangaku; mkdir -p ../docs; cp -r dist ../docs/hangaku
if [ -n "$SITE" ]; then U="${SITE%/}/hangaku/"; sed -i "s#property=\"og:image\" content=\"icons/#property=\"og:url\" content=\"$U\"><meta property=\"og:image\" content=\"${U}icons/#" ../docs/hangaku/index.html; fi
