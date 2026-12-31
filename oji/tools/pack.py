# pack.py <hi> <lo> <acc hi> <acc lo> <room> <out>: the coarse cast in one file, every fine body in its own
import sys,glob,pickle,gzip,os,cast; from kit import *
def rd(d):
    L=[]
    for f in sorted(glob.glob(d+'/*.pkl')):
        q=pickle.load(open(f,'rb')); m=Mod(q['name']); m.meta=q['meta']; m.out=q['out']; n=q['name'][2:]
        if q['name'][:2]=='o_': m.meta['c1']={**cast.BASE,**cast.LEG}[n].get('c1')
        L.append(m)
    return L
hi,lo,ah,al,rm,o=sys.argv[1:7]; os.makedirs(o,exist_ok=True)
save(rd(lo),o+'/lo'); save(rd(al),o+'/accl'); save(rd(ah),o+'/acch'); save(rd(rm),o+'/room')
for m in rd(hi): save([m],o+'/h_'+m.name[2:])
T=0
for f in glob.glob(o+'/*.bin'): open(f+'.gz','wb').write(gzip.compress(open(f,'rb').read(),9,mtime=0)); T+=os.path.getsize(f+'.gz'); os.remove(f)
print('all',T>>10,'KB',[(k,os.path.getsize(f'{o}/{k}.bin.gz')>>10) for k in('lo','accl','acch','room','h_t2')])
