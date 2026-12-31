# pack.py <pickles> <out>: all the shared models in one file
import sys,glob,pickle; from kit import *
import gzip,os
G={}
for f in sorted(glob.glob(sys.argv[1]+'/*.pkl')):
    d=pickle.load(open(f,'rb')); m=Mod(d['name']); m.meta=d['meta']; m.out=d['out']; n=d['name']; k=n[:2] if n[0]=='r' and n[1].isdigit() else 'r'+n[3] if n[:3]=='bed' else 'core'; G.setdefault(k,[]).append(m)
for k,M in G.items(): save(M,sys.argv[2]+'/'+k)
for f in glob.glob(sys.argv[2]+'/*.bin'): open(f+'.gz','wb').write(gzip.compress(open(f,'rb').read(),9,mtime=0)); print(os.path.basename(f),os.path.getsize(f)>>10,'->',os.path.getsize(f+'.gz')>>10); os.remove(f)
