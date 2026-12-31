import json,sys,os
# Which take, which bars. Numbers are eighth notes from `ph`, found with the beat and chord maps (see tools/music.py).
P=[0,3,5,7,10]; J=[0,2,4,7,9]
C=dict(
 title=dict(src='mus/title_11.flac',bpm=104.11,ph=.345,root=6,scale=P,parts=dict(A=[[66,128]]),lufs=-17),
 p1=dict(src='mus/p1_22.flac',bpm=159.98,ph=.078,root=4,scale=P,parts=dict(A=[[60,128],[212,96]]),lufs=-16),
 p1b=dict(src='mus/p1_21.flac',bpm=160.03,ph=.238,root=4,scale=P,parts=dict(A=[[78,224]]),lufs=-16),
 p2=dict(src='mus/p2_31.flac',bpm=170.01,ph=.015,root=9,scale=P,parts=dict(A=[[54,192]]),lufs=-16),
 p3=dict(src='mus/p3_41.flac',bpm=140.0,ph=.213,root=2,scale=P,parts=dict(A=[[80,160]]),lufs=-16),
 chase=dict(src='mus/chase_51.flac',bpm=160.05,ph=.343,root=0,scale=P,parts=dict(A=[[6,192]]),lufs=-15.5),
 result=dict(src='mus/result_71.flac',bpm=82.13,ph=.699,root=5,scale=J,parts=dict(A=[[2,96]]),lufs=-19),
 record=dict(src='mus/record_81.flac',bpm=132.08,ph=.023,root=10,scale=J,parts=dict(A=[[6,128]]),lufs=-16.5),
 over=dict(src='mus/over_61.flac',bpm=60,once=1,root=9,scale=P,parts=dict(A=[15.5,13.5]),lufs=-17))
json.dump({k:v for k,v in C.items() if os.path.exists(v['src'])},open('mcfg.json','w'))
