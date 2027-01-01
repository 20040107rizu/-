import json,sys
# Which bars of which take. Numbers are eighth notes from `ph` (a downbeat); flat=1 pulls every eighth onto the grid (see tools/music.py).
C=dict(
 title=dict(src='title_21',bpm=120.82,ph=1.79,parts=dict(A=[[32,192]]),lufs=-16.5),
 inaka=dict(src='inaka_41',bpm=108.12,ph=.40,parts=dict(A=[[0,192]]),lufs=-18),
 city=dict(src='city_51',bpm=124.0,ph=1.25,parts=dict(A=[[0,192]]),lufs=-17.5),
 park=dict(src='park_61',bpm=137.69,ph=.02,parts=dict(A=[[64,192]]),lufs=-17.5),
 dino=dict(src='dino_71',bpm=96.02,ph=1.30,parts=dict(A=[[0,160]]),lufs=-17.5),
 sky=dict(src='sky_81',bpm=126.12,ph=.93,parts=dict(A=[[56,192]]),lufs=-17.5),
 moon=dict(src='moon_91',bpm=104.02,ph=1.25,parts=dict(A=[[0,160]]),lufs=-18),
 solar=dict(src='solar_101',bpm=129.94,ph=1.50,parts=dict(A=[[32,192]]),lufs=-17.5),
 galaxy=dict(src='galaxy_111',bpm=120.0,ph=.018,parts=dict(A=[[64,160]]),lufs=-17.5),
 map=dict(src='map_31',bpm=87.07,ph=2.56,parts=dict(A=[[0,128]]),lufs=-19),
 clear=dict(src='clear_121',bpm=115.92,ph=1.24,parts=dict(A=[[0,128]]),lufs=-17),
 calm=dict(src='calm_131',bpm=76.25,ph=1.60,parts=dict(A=[[0,64]]),lufs=-20))
R=dict(title=2,inaka=2,city=0,park=0,dino=9,sky=4,moon=9,solar=6,galaxy=6,map=6,clear=7,calm=2)      # the key of each song: chain chimes are played in it
MI={'dino','moon','solar','galaxy'}
for k in C: C[k]={'root':R[k],'scale':[0,3,5,7,10] if k in MI else [0,2,4,7,9],'flat':1,**C[k]}; C[k]['src']='mus/'+C[k]['src']+'.flac'
if __name__=='__main__':
    n,m=int(sys.argv[1]),int(sys.argv[2]); json.dump({k:v for i,(k,v) in enumerate(C.items()) if i%m==n},open(f'mcfg{n}.json','w'))
