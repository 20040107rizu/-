import json,os
# Which take, which bars. Numbers are eighth notes from `ph`; flat=1 first pulls every eighth onto the grid (see tools/music.py).
P=[0,3,5,7,10]; J=[0,2,4,7,9]
C=dict(
 title=dict(src='mus/title_11.flac',bpm=126.23,ph=.086,root=4,scale=P,flat=1,parts=dict(A=[[154,96],[26,128]]),lufs=-16),   # the chorus first, then round through the brass and the verse
 a1=dict(src='mus/a1_21.flac',bpm=117.5,ph=.124,root=4,scale=P,flat=1,parts=dict(A=[[32,128]]),lufs=-17),
 a2=dict(src='mus/a2_31.flac',bpm=112.1,ph=.478,root=7,scale=P,flat=1,parts=dict(A=[[68,128]]),lufs=-17),
 a3=dict(src='mus/a3_43.flac',bpm=108,ph=.058,root=0,scale=P,flat=1,parts=dict(A=[[34,128]]),lufs=-17),
 a4=dict(src='mus/a4_51.flac',bpm=115.96,ph=.289,root=2,scale=P,flat=1,parts=dict(A=[[32,128]]),lufs=-17),
 a5=dict(src='mus/a5_61.flac',bpm=135.97,ph=.028,root=0,scale=P,flat=1,parts=dict(A=[[114,128]]),lufs=-16.5),
 a6=dict(src='mus/a6_71.flac',bpm=115.93,ph=.132,root=9,scale=P,flat=1,parts=dict(A=[[64,128]]),lufs=-17),
 replay=dict(src='mus/replay_82.flac',bpm=76.02,ph=.782,root=3,scale=J,flat=1,parts=dict(A=[[32,64]]),lufs=-16),
 aria=dict(src='mus/replay_81.flac',bpm=70,ph=0,root=2,scale=J,once=1,parts=dict(A=[17.9,24]),lufs=-15.5),
 result=dict(src='mus/result_91.flac',bpm=108.3,ph=.145,root=5,scale=J,flat=1,parts=dict(A=[[36,96]]),lufs=-19),
 record=dict(src='mus/record_95.flac',bpm=123.96,ph=.131,root=10,scale=J,flat=1,parts=dict(A=[[0,128]]),lufs=-16.5))
for k in C: C[k]['src']='biru/'+C[k]['src']
json.dump({k:v for k,v in C.items() if os.path.exists(v['src'])},open('biru/mcfg.json','w'))
