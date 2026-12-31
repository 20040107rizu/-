# quick look at a model without the game: peek.py out.png  (used by the other tools)
import numpy as np
from PIL import Image
import ctypes, os, subprocess, tempfile
_l=[]
def lib():
    if not _l:
        so=os.path.join(tempfile.gettempdir(),'peek_ras.so'); src=os.path.join(os.path.dirname(os.path.abspath(__file__)),'ras.c')
        if not os.path.exists(so) or os.path.getmtime(so)<os.path.getmtime(src): subprocess.check_call(['gcc','-O3','-ffast-math','-shared','-fPIC',src,'-o',so,'-lm'])
        _l.append(ctypes.CDLL(so))
    return _l[0]
def shot(m,W=420,H=420,yaw=20,pitch=8,fov=24,at=(0,0,0),dist=1.1,ss=2,sun=(-.5,.7,.6)):
    o=m.out; P,N,C,A,F=o['P'],o['N'],o['C'],o['A'],o['F']; a,b=np.radians(yaw),np.radians(pitch); f=-np.array([np.sin(a)*np.cos(b),np.sin(b),np.cos(a)*np.cos(b)]); r=np.cross(f,[0,1,0]); r/=np.linalg.norm(r); u=np.cross(r,f); e=np.array(at)-f*dist; Q=P-e; z=Q@f; k=H*ss/2/np.tan(np.radians(fov/2)); x=W*ss/2+(Q@r)/z*k; y=H*ss/2-(Q@u)/z*k; s=np.array(sun)/np.linalg.norm(sun); w,h=W*ss,H*ss; Z=np.full((h,w),1e9); I=np.zeros((h,w,3))+.86
    lin=C**2.2; nl=np.clip(N@s,0,1); h2=np.einsum('ij,j->i',N,(s-f)/np.linalg.norm(s-f)).clip(0,1); L=lin*((.34+.20*N[:,1:2])*A[:,None]+nl[:,None]*np.array([1.05,.98,.88]))+(h2[:,None]**30)*.10
    I=I.astype('f4').copy(); Z=Z.astype('f4').copy(); T=np.ascontiguousarray(F,'i4'); f4=lambda q: np.ascontiguousarray(q,'f4'); P_=lambda q: q.ctypes.data_as(ctypes.c_void_p); q=[f4(x),f4(y),f4(z),f4(L)]; lib().ras(len(T),P_(T),*[P_(v) for v in q],w,h,P_(Z),P_(I))
    I=np.clip(I,0,1)**(1/2.2); return Image.fromarray((I*255).astype('u1')).resize((W,H),Image.LANCZOS)
def sheet(L,path,n=4):
    W,H=L[0].size; r=(len(L)+n-1)//n; o=Image.new('RGB',(W*n,H*r),'white')
    for i,x in enumerate(L): o.paste(x,(i%n*W,i//n*H))
    o.save(path)
