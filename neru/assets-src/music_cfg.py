import json,os
# Which take, which bars. Numbers are eighth notes from `ph`; flat=1 first pulls every eighth onto the grid (see tools/music.py).
P=[0,3,5,7,10]; J=[0,2,4,7,9]
C=dict(
 title=dict(src='mus/title_12.flac',bpm=120.1,ph=.410,root=5,scale=J,flat=1,parts=dict(A=[[122,80],[10,112]]),lufs=-16),   # the chorus first, then the intro and the verse
 p1=dict(src='mus/p1_21.flac',bpm=125.86,ph=.166,root=7,scale=J,flat=1,parts=dict(A=[[2,192]]),lufs=-17),
 p2=dict(src='mus/p2_31.flac',bpm=124.26,ph=.392,root=10,scale=J,flat=1,parts=dict(A=[[6,192]]),lufs=-17),
 p3=dict(src='mus/p3_41.flac',bpm=128,ph=.410,root=2,scale=J,flat=1,parts=dict(A=[[4,192]]),lufs=-17),
 p4=dict(src='mus/p4_51.flac',bpm=122.04,ph=.277,root=2,scale=P,flat=1,parts=dict(A=[[4,192]]),lufs=-17),
 p5=dict(src='mus/p5_61.flac',bpm=120,ph=.071,root=4,scale=P,flat=1,parts=dict(A=[[0,192]]),lufs=-17),
 last=dict(src='mus/last_71.flac',bpm=160,ph=.079,root=0,scale=J,flat=1,parts=dict(A=[[64,128]]),lufs=-15.5),
 wake=dict(src='mus/wake_81.flac',bpm=120,ph=.05,root=0,scale=J,flat=1,parts=dict(A=[[0,64]]),lufs=-15),
 fail=dict(src='mus/fail_91.flac',bpm=84.02,ph=.695,root=0,scale=J,flat=1,parts=dict(A=[[30,64]]),lufs=-18),
 result=dict(src='mus/result_95.flac',bpm=111.88,ph=.095,root=0,scale=J,flat=1,parts=dict(A=[[0,128]]),lufs=-19))
for k in C: C[k]['src']='neru/'+C[k]['src']
import sys
n,m=int(sys.argv[1]),int(sys.argv[2]); json.dump({k:v for i,(k,v) in enumerate(C.items()) if i%m==n},open(f'neru/mcfg{n}.json','w'))
