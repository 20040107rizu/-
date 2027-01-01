#!/bin/bash
# audio.sh <work dir with sfx.wav/json voice.wav/json music/*.wav music.json> : encodes to MP3 (decodes in every browser) and writes public/audio/meta.json
set -e; shopt -s nullglob; W=$1; P=$(cd "$(dirname "$0")/.." && pwd)/public/audio; mkdir -p "$P"; rm -f "$P"/*
enc(){ ffmpeg -v error -y -i "$1" -c:a libmp3lame -b:a "$3" -compression_level 2 -map_metadata -1 "$P/$2.mp3"; }
enc "$W/sfx.wav" sfx 128k & for f in "$W"/voice*.wav; do enc "$f" "$(basename "$f" .wav)" 88k & done
for f in "$W"/music/*.wav "$W"/songs/*[0-9c].wav; do enc "$f" "$(basename "$f" .wav)" 144k & while [ "$(jobs -rp | wc -l)" -ge 4 ]; do wait -n; done; done; wait
python3 - "$W" "$P" <<'P'
import json,sys,glob,os; W,P=sys.argv[1:]; L={os.path.basename(f)[:-5]:json.load(open(f)) for f in sorted(glob.glob(W+'/songs/*.json'))}; s=json.load(open(W+'/sfx.json')); json.dump(dict(**s,songs=L,voice=json.load(open(W+'/voice.json')),music=json.load(open(W+'/music.json'))),open(P+'/meta.json','w'),ensure_ascii=False,separators=(',',':'))
P
du -ch "$P"/* | tail -25
