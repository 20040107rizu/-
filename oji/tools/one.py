# builds one model and pickles it, optionally with a picture: one.py <module> <fn|index> <atlas json> <out dir> [yaw,pitch]
import sys,json,pickle,importlib; sys.path.insert(0,sys.path[0]); mod,fn,at,out=sys.argv[1:5]; M=importlib.import_module(mod); at!='-' and M.UV.update(json.load(open(at)))
import peek, numpy as np
r=getattr(M,fn)(); r=r if isinstance(r,list) else [r]
for m in r:
    q=getattr(M,'AOF',{}).get(m.name,.18); m.done(q,rays=24) if q else m.done(None); pickle.dump(dict(name=m.name,meta=m.meta,out={k:v.astype('f4') if v.dtype.kind=='f' else v for k,v in m.out.items()}),open(f'{out}/{m.name}.pkl','wb'))
    if len(sys.argv)>5:
        y,p=map(float,sys.argv[5].split(',')); P=m.out['P']; c=(P.max(0)+P.min(0))/2; R=np.linalg.norm(P-c,axis=1).max(); peek.shot(m,300,300,y,p,24,c,R*2.55/np.tan(np.radians(12))*.42).save(f'{out}/{m.name}.png')
    print(m.name,len(m.out['P']),len(m.out['F']))
