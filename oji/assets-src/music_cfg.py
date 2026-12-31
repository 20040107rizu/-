import json,sys
# Which bars of which take. Numbers are eighth notes from `ph` (a downbeat); flat=1 pulls every eighth onto the grid (see tools/music.py).
C=dict(
 daily=dict(src='mus/daily_121.flac',bpm=118.99,ph=.007,parts=dict(A=[[8,160]]),lufs=-17.5),
 god=dict(src='mus/god_61.flac',bpm=120.02,ph=.336,parts=dict(A=[[96,128]]),lufs=-14.5),
 p1=dict(src='mus/p1_31.flac',bpm=103.90,ph=1.500,parts=dict(A=[[0,192]]),lufs=-18),
 p2=dict(src='mus/p2_41.flac',bpm=125.01,ph=1.500,parts=dict(A=[[0,192]]),lufs=-17.5),
 p3=dict(src='mus/p3_51.flac',bpm=132.21,ph=.617,parts=dict(A=[[48,192]]),lufs=-17.5),
 pinch=dict(src='mus/pinch_81.flac',bpm=167.94,ph=.408,parts=dict(A=[[32,128]]),lufs=-16),
 record=dict(src='mus/record_101.flac',bpm=127.98,ph=.990,parts=dict(A=[[0,128]]),lufs=-16),
 space=dict(src='mus/space_71.flac',bpm=114.09,ph=.354,parts=dict(A=[[24,160]]),lufs=-18),
 title=dict(src='mus/title_21.flac',bpm=116.87,ph=.955,parts=dict(A=[[0,192]]),lufs=-17),
 zukan=dict(src='mus/zukan_111.flac',bpm=90.96,ph=.070,parts=dict(A=[[0,160]]),lufs=-19),
 result=dict(src='mus/result_91.flac',bpm=84.04,ph=.501,parts=dict(A=[[0,96]]),lufs=-19))
R=dict(daily=0,god=2,p1=10,p2=7,p3=0,space=9,pinch=4,result=5,record=3,zukan=2,title=5)      # the key of each song: chain chimes are played in it
MI={'p3','space','pinch'}
for k in C: C[k]={'root':R[k],'scale':[0,3,5,7,10] if k in MI else [0,2,4,7,9],'flat':1,**C[k]}; C[k]['src']='oji/'+C[k]['src']
if __name__=='__main__':
    n,m=int(sys.argv[1]),int(sys.argv[2]); json.dump({k:v for i,(k,v) in enumerate(C.items()) if i%m==n},open(f'oji/mcfg{n}.json','w'))
