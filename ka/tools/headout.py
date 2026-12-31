# headout.py <name> <outdir>: one sleeper: resting head + the way every expression moves it
from heads import *
n,out=sys.argv[1:3] if 0 else __import__('sys').argv[1:3]
b=full(n,{},ao=True); m0=b.out; B=len(m0['P']); s={**SP,**SLEEP[n]}; k0=build(s,{}); k0.done(None); K=len(k0.out['P']); D={}
for e,x in EXP.items(): q=build(s,x).done(None).out; assert len(q['P'])==K; D[e]=(q['P']-k0.out['P'],q['N']-k0.out['N'])
mv=np.nonzero(np.max([np.abs(d[0]).max(1) for d in D.values()],0)>4e-5)[0]
save([b],out+'/head_'+n); J=json.load(open(out+'/head_'+n+'.json')); blob=bytearray(open(out+'/head_'+n+'.bin','rb').read())
def put(a):
    while len(blob)%4: blob.append(0)
    o=len(blob); blob.extend(a.tobytes()); return o
J['idx']=[put(mv.astype('<u2')),len(mv)]; J['exp']={}
for e,(p,nn) in D.items(): sc=float(np.abs(p[mv]).max())+1e-9; J['exp'][e]=[put(np.round(p[mv]/sc*32767).astype('<i2')),round(sc,6),put(np.round(np.clip(nn[mv]/2,-1,1)*127).astype('i1'))]
J['skin']=s['skin']; open(out+'/head_'+n+'.bin','wb').write(blob); json.dump(J,open(out+'/head_'+n+'.json','w'),separators=(',',':')); print(n,B,K,len(mv),len(blob)>>10,'KB')
