import json,sys
# Which take, which bars. Numbers are eighth notes from `ph`, found with the drum and chord maps (see tools/music.py).
H='stems/htdemucs/'; st=lambda n:dict(drums=[f'{H}{n}/drums.wav',f'{H}{n}/bass.wav'],other=[f'{H}{n}/other.wav'],vocals=[f'{H}{n}/vocals.wav']); P=[0,3,5,7,10]
C=dict(
 s1=dict(bpm=155.02,ph=.1445,stems=st('s1_14'),root=9,scale=P,parts=dict(A=[[62,160]],B=[[222,64]]),lufs=-15),
 s2=dict(bpm=170.94,ph=.0885,stems=st('s2_23'),root=2,scale=P,parts=dict(A=[[82,128]],B=[[273,64]]),lufs=-15),
 s3=dict(bpm=152,ph=.011,stems=st('s3_33'),root=4,scale=P,parts=dict(A=[[100,160]],B=[[284,64]]),lufs=-15),
 title=dict(src='mus/title_41.flac',bpm=96.04,ph=.0745,root=9,scale=P,parts=dict(A=[[0,64],[65,64]]),lufs=-17),
 result=dict(src='mus/result_51.flac',bpm=85,ph=.226,root=9,scale=P,parts=dict(A=[[0,96]]),lufs=-19),
 record=dict(src='mus/record_62.flac',bpm=158.04,ph=.042,root=9,scale=P,parts=dict(A=[[5,56],[62,64],[127,8]]),lufs=-16),
 rare=dict(src='mus/rare_71.flac',bpm=149.96,ph=.141,root=2,scale=P,parts=dict(A=[[8,128]]),lufs=-14.5),
 over=dict(src='mus/over_81.flac',bpm=72,once=1,root=9,scale=P,parts=dict(A=[3.9,9.6]),lufs=-17))
only=sys.argv[1:]; json.dump({k:v for k,v in C.items() if not only or k in only},open('mcfg.json','w'))
