#!/bin/bash
cd "$(dirname "$0")"; $S/venv-bpy/bin/python -W ignore pack.py $S/oji/m1 $S/oji/m2 $S/oji/a1 $S/oji/a2 $S/oji/r1 ../public/data 2>&1 | tail -1
