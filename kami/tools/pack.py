# pack.py <pickles> <out>: god.bin (all still parts) and head.bin with its expressions
import sys,pickle,gzip,os; sys.path.insert(0,'/home/user/-/kami/tools'); from kit import *
d,o=sys.argv[1:3]; L=[]
for n in 'nose brow stache beard hair halo hand body angel'.split(): q=pickle.load(open(f'{d}/{n}.pkl','rb')); m=Mod(n); m.meta=q['meta']; m.out=q['out']; L.append(m)
save(L,o+'/god')
for n in ('god','head'):
    b=open((o if n=='god' else d)+f'/{n}.bin','rb').read(); open(f'{o}/{n}.bin.gz','wb').write(gzip.compress(b,9,mtime=0)); n=='god' and os.remove(o+'/god.bin'); n=='head' and open(o+'/head.json','w').write(open(d+'/head.json').read()); print(n,len(b)>>10,os.path.getsize(f'{o}/{n}.bin.gz')>>10)
