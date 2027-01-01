# the whole god, put together, in several expressions: godsheet.py <god dir> <out.png>
import sys; sys.path.insert(0,'/home/user/-/kami/tools'); import json,pickle,numpy as np,peek
from PIL import Image
d,o=sys.argv[1:3]; EX=sys.argv[3].split(',') if len(sys.argv)>3 else ['','itch','inhale','full','sneeze','happy','sad','surp']
J=json.load(open(d+'/head.json')); B=open(d+'/head.bin','rb').read(); k=list(J['m'])[0]; j=J['m'][k]; p,n,c,m,s,u,f=j['o']; N=j['n']; g=lambda t,o,q: np.frombuffer(B,t,q,o)
P0=g('<i2',p,N*4).reshape(-1,4)[:,:3]*(j['s']/32767); C=g('u1',c,N*4).reshape(-1,4)/255.; F=g('<u4' if j.get('big') else '<u2',f,j['i']).reshape(-1,3).astype(int); ix=g('<u2',J['idx'][0],J['idx'][1])
def load(n): return pickle.load(open(f'{d}/{n}.pkl','rb'))['out']
class O_: pass
R=lambda a:(np.array([[1,0,0],[0,np.cos(a),-np.sin(a)],[0,np.sin(a),np.cos(a)]])); Rz=lambda a:np.array([[np.cos(a),-np.sin(a),0],[np.sin(a),np.cos(a),0],[0,0,1]])
L=[]
for e in EX:
    P=P0.copy(); jaw=0; br=0; fu=0
    if e: a=J['exp'][e]; P[ix]+=g('<i2',a[0],len(ix)*3).reshape(-1,3)*(a[1]/32767)
    jaw={'inhale':.026,'full':.046,'sneeze':.040,'surp':.016}.get(e,0); br={'itch':.008,'inhale':.016,'full':.024,'sneeze':-.014,'happy':.006,'sad':.010,'surp':.020}.get(e,0); rz={'sneeze':-.35,'sad':.35,'full':.25,'itch':.12}.get(e,0); ns={'itch':1.12,'inhale':1.22,'full':1.4,'sneeze':1.1}.get(e,1); up={'inhale':.006,'full':.010,'sneeze':.008}.get(e,0)
    V=[];NN=[];CC=[];AA=[];FF=[];n0=0
    def add(P,C,A,F):
        global n0
        nn=np.zeros_like(P); fn=np.cross(P[F[:,1]]-P[F[:,0]],P[F[:,2]]-P[F[:,0]])
        for q in range(3): np.add.at(nn,F[:,q],fn)
        nn/=np.linalg.norm(nn,axis=1,keepdims=True)+1e-12; V.append(P);NN.append(nn);CC.append(C);AA.append(A);FF.append(F+n0);n0+=len(P)
    add(P,C[:,:3],C[:,3],F)
    def part(n,M=np.eye(3),t=(0,0,0),mir=0):
        q=load(n); p=q['P'].astype(float)@M.T+np.array(t); f=q['F'].astype(int)
        if mir: p=p*[-1,1,1]; f=f[:,::-1]
        add(p,q['C'],q['A'],f)
    part('hair'); part('halo',np.eye(3),(0,.02,-.12)); part('beard',np.eye(3),(0,-jaw*.9,0)); part('nose',np.diag([ns*1.25,(ns+1)/2*1.2,ns*1.25]),(0,-.012,.152)); part('body')
    for q in (0,1): part('brow',Rz(rz),(.068,.088+br,.148),q); part('stache',Rz(up*14)*1.0,(.0,-.046+up,.160),q)
    w=O_(); w.out=dict(P=np.concatenate(V),N=np.concatenate(NN),C=np.concatenate(CC),A=np.concatenate(AA),F=np.concatenate(FF)); L.append(peek.shot(w,460,520,0 if e!='happy' else 20,12,24,(0,-.03,0),2.2,sun=(-.4,.8,.5)))
peek.sheet(L,o,4)
