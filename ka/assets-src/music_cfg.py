import json,sys
# Which bars of which take. Numbers are eighth notes from `ph` (a downbeat); flat=1 pulls every eighth onto the grid (see tools/music.py).
C=dict(
 title=dict(src='mus/title_12.flac',bpm=100.08,ph=.547,parts=dict(A=[[80,88],[16,64]]),lufs=-16),   # the chorus first, then the verse
 ending=dict(src='mus/ending_111.flac',bpm=124.0,ph=.443,parts=dict(A=[[0,224]]),lufs=-15.5),
 g1=dict(src='mus/g1_21.flac',bpm=118.95,ph=.540,parts=dict(A=[[0,224]]),lufs=-18),
 g2=dict(src='mus/g2_31.flac',bpm=138.00,ph=1.600,parts=dict(A=[[32,192]]),lufs=-17.5),
 g3=dict(src='mus/g3_41.flac',bpm=108.18,ph=1.100,parts=dict(A=[[0,224]]),lufs=-17.5),
 g4=dict(src='mus/g4_51.flac',bpm=125.98,ph=1.872,parts=dict(A=[[0,200]]),lufs=-17.5),
 g5=dict(src='mus/g5_61.flac',bpm=130.96,ph=1.468,parts=dict(A=[[56,192]]),lufs=-16.5),
 rage=dict(src='mus/rage_71.flac',bpm=170.05,ph=1.347,parts=dict(A=[[88,160]]),lufs=-15.5),
 evo=dict(src='mus/evo_81.flac',bpm=94.99,ph=.016,parts=dict(A=[[32,80]]),lufs=-19),
 dead=dict(src='mus/dead_91.flac',bpm=71.60,ph=.163,parts=dict(A=[[0,64]]),lufs=-18),
 dawn=dict(src='mus/dawn_101.flac',bpm=100.04,ph=.080,parts=dict(A=[[64,64]]),lufs=-16))
for k in C: C[k]={'root':0,'scale':[0,2,4,7,9],'flat':1,**C[k]}; C[k]['src']='ka/'+C[k]['src']
if __name__=='__main__':
    n,m=int(sys.argv[1]),int(sys.argv[2]); json.dump({k:v for i,(k,v) in enumerate(C.items()) if i%m==n},open(f'ka/mcfg{n}.json','w'))
