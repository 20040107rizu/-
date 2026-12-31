import json,sys,os
# Which take, which bars. Numbers are eighth notes from `ph`, found with the beat and chord maps (see tools/music.py).
P=[0,3,5,7,10]; J=[0,2,4,7,9]
C=dict(
 title=dict(src='mus/title_11.flac',bpm=115.98,ph=.435,root=9,scale=P,parts=dict(A=[[144,64],[80,64]]),lufs=-16.5),
 p1=dict(src='mus/p1_21.flac',bpm=132.21,ph=.408,root=0,scale=P,parts=dict(A=[[70,128]]),lufs=-17),
 p1b=dict(src='mus/p1_22.flac',bpm=126.02,ph=.046,root=7,scale=P,parts=dict(A=[[116,128]]),lufs=-17),
 p2=dict(src='mus/p2_32.flac',bpm=159.98,ph=.069,root=9,scale=P,parts=dict(A=[[64,128]]),lufs=-16.5),
 p2b=dict(src='mus/p2_31.flac',bpm=166.13,ph=.013,root=4,scale=P,parts=dict(A=[[74,96]]),lufs=-16.5),
 p3=dict(src='mus/p3_41.flac',bpm=174.03,ph=.323,root=2,scale=P,parts=dict(A=[[160,128]]),lufs=-16),
 dino=dict(src='mus/dino_51.flac',bpm=140.0,ph=.058,root=0,scale=P,parts=dict(A=[[68,128]]),lufs=-15.5),
 dinob=dict(src='mus/dino_52.flac',bpm=129.99,ph=.281,root=4,scale=P,parts=dict(A=[[130,96]]),lufs=-15.5),
 clear=dict(src='mus/clear_61.flac',bpm=112.23,ph=.113,root=5,scale=J,parts=dict(A=[[16,96]]),lufs=-17.5),
 result=dict(src='mus/result_71.flac',bpm=90.03,ph=.454,root=3,scale=J,parts=dict(A=[[14,96]]),lufs=-19),
 record=dict(src='mus/record_81.flac',bpm=129.98,ph=.031,root=10,scale=J,parts=dict(A=[[4,128]]),lufs=-16.5))
for k in C: C[k]['src']='kasa/'+C[k]['src']
json.dump({k:v for k,v in C.items() if os.path.exists(v['src'])},open('kasa/mcfg.json','w'))
