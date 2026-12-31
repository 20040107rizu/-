#!/bin/bash
# batch.sh <module> <K> <out> <procs> [names…]: models everything that is missing
cd "$(dirname "$0")"; PY=$S/venv-bpy/bin/python; mkdir -p $3; M=$1; K=$2; O=$3; J=$4; shift 4
[ $# = 0 ] && set -- $($PY -W ignore -c "import $M as m; print(*(k[2:] for k in dir(m) if k[:2]=='m_'))" 2>/dev/null | tail -1)
export K S PY M O OMP_NUM_THREADS=1; printf '%s\n' "$@" | xargs -P $J -I{} bash -c 'timeout 200 $PY -W ignore one.py $M m_{} - $O 14,4 > $O/{}.log 2>&1 || { echo FAIL {}; tail -2 $O/{}.log; }'
