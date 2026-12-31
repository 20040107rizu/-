import json,sys
# Which take, which bars. Numbers are eighth notes from `ph`, found with the beat and chord maps (see tools/music.py).
P=[0,3,5,7,10]; J=[0,2,4,7,9]
C=dict(
 title=dict(src='mus/title_11.flac',bpm=90,ph=.2696,root=9,scale=P,parts=dict(A=[[39,128]]),lufs=-17),
 p1=dict(src='mus/p1_21.flac',bpm=111.98,ph=.0865,root=2,scale=P,parts=dict(A=[[16,128]]),lufs=-17.5),
 p2=dict(src='mus/p2_32.flac',bpm=126.08,ph=.0266,root=2,scale=P,parts=dict(A=[[63,160]]),lufs=-16.5),
 p3=dict(src='mus/p3_42.flac',bpm=119.98,ph=.1030,root=0,scale=P,parts=dict(A=[[96,128]]),lufs=-16),
 final=dict(src='mus/final_101.flac',bpm=83.98,ph=.0269,root=0,scale=J,parts=dict(A=[[1,96]]),lufs=-16),
 result=dict(src='mus/result_71.flac',bpm=72.10,ph=.0885,root=9,scale=P,parts=dict(A=[[10,96]]),lufs=-19),
 record=dict(src='mus/record_81.flac',bpm=108.46,ph=.2547,root=10,scale=J,parts=dict(A=[[15,128]]),lufs=-16.5),
 over=dict(src='mus/over_91.flac',bpm=60,once=1,root=0,scale=P,parts=dict(A=[11.35,10.2]),lufs=-17))
json.dump(C,open('mcfg.json','w'))
