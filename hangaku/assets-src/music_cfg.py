import json,sys,os
# Which take, which bars. Numbers are eighth notes from `ph`, found with the beat and chord maps (see tools/music.py).
P=[0,3,5,7,10]; J=[0,2,4,7,9]
C=dict(
 title=dict(src='mus/title_12.flac',bpm=112.95,ph=.472,root=4,scale=P,parts=dict(A=[[32,128]]),lufs=-17),
 p1=dict(src='mus/p1_22.flac',bpm=128.0,ph=.077,root=2,scale=P,parts=dict(A=[[46,128]]),lufs=-17),
 p1b=dict(src='mus/p1_21.flac',bpm=128.04,ph=.211,root=2,scale=P,parts=dict(A=[[96,128]]),lufs=-17),
 p2=dict(src='mus/p2_31.flac',bpm=140.0,ph=.013,root=4,scale=P,parts=dict(A=[[70,192]]),lufs=-16.5),
 p2b=dict(src='mus/p2_32.flac',bpm=140.06,ph=.045,root=4,scale=P,parts=dict(A=[[70,192]]),lufs=-16.5),
 fever=dict(src='mus/fever_41.flac',bpm=159.98,ph=.145,root=9,scale=J,parts=dict(A=[[34,128]]),lufs=-15.5),
 rush=dict(src='mus/rush_52.flac',bpm=169.96,ph=.234,root=4,scale=P,parts=dict(A=[[60,64]]),lufs=-15.5),
 wagyu=dict(src='mus/wagyu_61.flac',bpm=95.96,ph=.047,root=2,scale=P,parts=dict(A=[[4,64]]),lufs=-16.5),
 result=dict(src='mus/result_71.flac',bpm=108.17,ph=.013,root=0,scale=J,parts=dict(A=[[16,128]]),lufs=-19),
 record=dict(src='mus/record_81.flac',bpm=126.77,ph=.052,root=10,scale=J,parts=dict(A=[[0,128]]),lufs=-17))
json.dump({k:v for k,v in C.items() if os.path.exists(v['src'])},open('mcfg.json','w'))
