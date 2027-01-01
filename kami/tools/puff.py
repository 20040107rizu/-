# Eight little clouds, marched through once with real light, kept as a sheet: r = sun from the upper left, g = sun from the right, b = shade from the sky, a = how thick.
import numpy as np, sys
from PIL import Image
n=160; R=np.random.default_rng(int(sys.argv[2]) if len(sys.argv)>2 else 3)
def noise(f):
    g=R.uniform(-1,1,(f+2,)*3); t=np.linspace(0,f,n,endpoint=False); i=t.astype(int); u=t-i; u=u*u*(3-2*u); 
    for ax in range(3): g=np.take(g,i,ax)*(1-u.reshape([-1 if k==ax else 1 for k in range(3)]))+np.take(g,i+1,ax)*u.reshape([-1 if k==ax else 1 for k in range(3)])
    return g
x=np.linspace(-1,1,n); Y,X,Z=np.meshgrid(-x,x,x,indexing='ij'); O=np.zeros((n*2,n*4,4))
for k in range(8):
    d=np.full((n,)*3,9.); m=R.integers(7,11)
    for j in range(m):
        a=R.uniform(0,6.28); r=R.uniform(.0,.50); c=(np.cos(a)*r*1.1,np.sin(a)*r*.8,R.uniform(-.3,.3)); s=R.uniform(.30,.50)*(1.15-r*.5); e=np.sqrt((X-c[0])**2+(Y-c[1])**2+(Z-c[2])**2)-s; h=np.clip(.16-np.abs(d-e),0,None)/.16; d=np.minimum(d,e)-h*h*.04
    f=noise(5)*.5+noise(11)*.30+noise(23)*.17+noise(41)*.09; D=np.clip((-(d)+f*.17)*9,0,1)*np.clip((1-np.sqrt(X**2+Y**2+Z**2))*6,0,1)
    def sh(v,K):                                           # how much light still gets through, walking towards it
        t=np.ones_like(D); acc=np.zeros_like(D); v=np.array(v,float); v/=np.linalg.norm(v)
        for s in range(1,13): q=(v*s*3.2).round().astype(int); acc+=np.roll(D,(-(-q[1])*-1*-1 if 0 else q[1],-q[0],-q[2]),(0,1,2))
        return np.exp(-acc*K)*.85+np.exp(-acc*K*.22)*.30
    A,B_,S=sh((-.6,.75,.45),.34),sh((.75,.15,-.1),.34),sh((0,1,.1),.16); T=np.ones((n,n)); C=np.zeros((n,n,3))
    for z in range(n-1,-1,-1): a=1-np.exp(-D[:,:,z]*.42); w=T*a; C+=np.stack([A[:,:,z],B_[:,:,z],S[:,:,z]],-1)*w[...,None]; T=T*(1-a)
    al=1-T; C/=np.maximum(al,1e-4)[...,None]; r,c=divmod(k,4); O[r*n:r*n+n,c*n:c*n+n]=np.concatenate([np.clip(C*.92,0,1),al[...,None]],-1)
Image.fromarray((O*255).astype('u1')).save(sys.argv[1]); print('ok',O[...,0].max(),O[...,3].max())
