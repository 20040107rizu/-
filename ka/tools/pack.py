# pack.py <pickles> <out>: the shared models in one file, every body in its own
import sys,glob,pickle; from kit import *
import gzip,os
G={}
for f in sorted(glob.glob(sys.argv[1]+'/*.pkl')):
    d=pickle.load(open(f,'rb')); m=Mod(d['name']); m.meta=d['meta']; m.out=d['out']; n=d['name']; G.setdefault(n if n[:5]=='body_' or n=='head_robo' else 'core',[]).append(m)
only=sys.argv[3:]
for k,M in G.items():
    if not only or k in only: save(M,sys.argv[2]+'/'+k)
for f in glob.glob(sys.argv[2]+'/*.bin'): open(f+'.gz','wb').write(gzip.compress(open(f,'rb').read(),9,mtime=0)); print(os.path.basename(f),os.path.getsize(f)>>10,'->',os.path.getsize(f+'.gz')>>10); os.remove(f)
