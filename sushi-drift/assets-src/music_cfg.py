import json,sys
H='stems/htdemucs/'; st=lambda n:dict(drums=[f'{H}{n}/drums.wav',f'{H}{n}/bass.wav'],other=[f'{H}{n}/other.wav'],vocals=[f'{H}{n}/vocals.wav']); P=[0,3,5,7,10]
C=dict(
 s1=dict(src='mus/s1_12.flac',bpm=157,downbeat=2,stems=st('s1_12'),root=9,scale=P,parts=dict(A=[3,24],B=[35,8]),lufs=-15),
 s2=dict(src='mus/s2_23.flac',bpm=171,downbeat=1,stems=st('s2_23'),root=2,scale=P,parts=dict(A=[5,20],B=[33,8]),lufs=-15),
 s3=dict(src='mus/s3_33.flac',bpm=152,downbeat=1,stems=st('s3_33'),root=4,scale=P,parts=dict(A=[8,20],B=[35,8]),lufs=-15),
 title=dict(src='mus/title_41.flac',bpm=96,downbeat=3,root=9,scale=P,parts=dict(A=[0,12]),lufs=-17),
 result=dict(src='mus/result_51.flac',bpm=85,downbeat=0,root=9,scale=P,parts=dict(A=[0,12]),lufs=-19),
 record=dict(src='mus/record_62.flac',bpm=158,downbeat=2,root=9,scale=P,parts=dict(A=[1,16]),lufs=-16),
 rare=dict(src='mus/rare_71.flac',bpm=150,downbeat=1,root=2,scale=P,parts=dict(A=[0,16]),lufs=-14.5),
 over=dict(src='mus/over_81.flac',bpm=72,once=1,root=9,scale=P,parts=dict(A=[3.9,9.6]),lufs=-17))
only=sys.argv[1:]; json.dump({k:v for k,v in C.items() if not only or k in only},open('mcfg.json','w'))
