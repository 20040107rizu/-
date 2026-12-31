#!/bin/bash
# fonts.sh <dir with the OFL ttf files> <python with fonttools> : cuts the three fonts down to what the entrance page shows
cd "$(dirname "$0")/../../docs"; for p in "YujiBoku yuji" "ZenKakuGothicNew zen" "DelaGothicOne dela"; do set -- $1 $2 $p; "$2" -m fontTools.subset "$(ls "$1"/*$3*.ttf | head -1)" --text-file=index.html --flavor=woff2 --layout-features='*' --output-file=fonts/$4.woff2; done
