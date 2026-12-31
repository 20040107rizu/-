# Modelling kit: rounded boxes, turned shapes, tubes, and soft clay (signed distance fields) - with colour, material, bones and baked shade per vertex.
import bpy, numpy as np, math, json, struct
from skimage import measure
from mathutils.bvhtree import BVHTree
pi=math.pi; rad=math.radians
def hexc(c):
    if isinstance(c,str) and len(c)==4: c='#'+''.join(k*2 for k in c[1:])
    return np.array([int(c[i:i+2],16)/255 for i in (1,3,5)]) if isinstance(c,str) else np.array(c,float)
KIND=dict(plain=0,skin=1,cloth=2,fur=3,metal=4,glow=5,gloss=6,wood=7,plaster=8,print=9,leaf=10,screen=11)
def mt(kind='plain',ro=.6,p=0.): return (KIND[kind],ro,p)
# ---- transforms: column vectors, 4x4
def Tm(x=0,y=0,z=0): m=np.eye(4); m[:3,3]=(x,y,z); return m
def Sm(x=1,y=None,z=None): y=x if y is None else y; z=x if z is None else z; return np.diag([x,y,z,1.])
def Rm(ax,deg):
    a=rad(deg); c,s=math.cos(a),math.sin(a); m=np.eye(4); i,j={'x':(1,2),'y':(2,0),'z':(0,1)}[ax]; m[i,i]=c; m[j,j]=c; m[i,j]=-s; m[j,i]=s; return m
def X(*ms):
    r=np.eye(4)
    for m in ms: r=r@m
    return r
def look(a,b):                                       # y axis runs from a to b
    a=np.array(a,float); b=np.array(b,float); y=b-a; L=np.linalg.norm(y); y/=L+1e-12; t=np.array([0,0,1.]) if abs(y[2])<.9 else np.array([1.,0,0]); x=np.cross(y,t); x/=np.linalg.norm(x); z=np.cross(x,y); m=np.eye(4); m[:3,0]=x; m[:3,1]=y; m[:3,2]=z; m[:3,3]=a; return m,L
class Mod:
    def __init__(s,name): s.name=name; s.P=[];s.N=[];s.C=[];s.M=[];s.B=[];s.U=[];s.F=[];s.n=0; s.meta={}; s.T=np.eye(4); s.bone=0; s.noao=[]
    def add(s,P,N,F,c,m,T=None,b=None,uv=None,ao=True):
        T=s.T if T is None else s.T@T; P=np.asarray(P,float); N=np.asarray(N,float); A=T[:3,:3]; IT=np.linalg.inv(A).T; P=P@A.T+T[:3,3]; N=N@IT.T; N/=np.linalg.norm(N,axis=1,keepdims=True)+1e-12; F=np.asarray(F,int).reshape(-1,3)
        if np.linalg.det(A)<0: F=F[:,::-1]
        k=len(P); C=np.broadcast_to(hexc(c),(k,3)) if not (isinstance(c,np.ndarray) and c.ndim==2) else c; b=s.bone if b is None else b
        B=np.zeros((k,3)); 
        if isinstance(b,np.ndarray): B=b
        else: B[:,0]=b; B[:,1]=b
        s.P.append(P); s.N.append(N); s.C.append(C); s.M.append(np.tile(np.array(m,float),(k,1)) if not isinstance(m,np.ndarray) else m); s.B.append(B); s.U.append(np.zeros((k,2)) if uv is None else np.asarray(uv,float)); s.F.append(F+s.n); s.noao.append(np.full(k,not ao)); s.n+=k; return s
    # -- hard shapes, centred at the origin unless told otherwise
    def box(s,w,h,d,c,m=mt(),r=.02,T=None,b=None,seg=1,base=False,div=0,uvface=None):
        r=min(r,w/2*.98,h/2*.98,d/2*.98); a=[math.tan(rad(45*k/seg)) for k in range(seg,0,-1)]; A=[(-v,-1) for v in a]+[(0,-1)]+[(0,0) if 0 else None]*0
        mid=[(0,-1+2*(k+1)/(div+1)) for k in range(div)]; A=A+mid+[(0,1)]+[(v,1) for v in reversed(a)]; H=np.array([w,h,d])/2-r; P=[];N=[];F=[];U=[]
        for ax in range(3):
            for sg in (-1,1):
                u,v=(ax+1)%3,(ax+2)%3; o=len(P); k=len(A)
                for (au,su) in A:
                    for (av,sv) in A:
                        q=np.zeros(3); q[ax]=sg; q[u]=au; q[v]=av; q/=np.linalg.norm(q); p=np.zeros(3); p[ax]=sg*H[ax]; p[u]=su*H[u]; p[v]=sv*H[v]; p+=q*r; P.append(p); N.append(q)
                        U.append((.5+p[0]/w,.5+p[1]/h) if uvface and ax==2 and sg==1 else (.5+p[0]/w,.5-p[2]/d) if uvface=='top' and ax==1 and sg==1 else (-1,-1))
                for i in range(k-1):
                    for j in range(k-1):
                        q=[o+i*k+j,o+(i+1)*k+j,o+(i+1)*k+j+1,o+i*k+j+1]; q=q if sg>0 else q[::-1]; F+=[(q[0],q[1],q[2]),(q[0],q[2],q[3])]
        T=(T if T is not None else np.eye(4))@(Tm(0,h/2,0) if base else np.eye(4)); return s.add(P,N,F,c,m,T,b,np.array(U))
    def lathe(s,pts,c,m=mt(),seg=24,T=None,b=None,arc=360,crease=38,cols=None,flip=False):
        if flip: pts=pts[::-1]; cols=cols[::-1] if cols else None
        pts=np.array(pts,float); n=len(pts); d=np.diff(pts,axis=0); nn=np.stack([d[:,1],-d[:,0]],1); nn/=np.linalg.norm(nn,axis=1,keepdims=True)+1e-12; R=[];Q=[];K=[]; idx=[]
        for i in range(n):
            a=nn[i-1] if i>0 else None; e=nn[i] if i<n-1 else None
            if a is None: R.append(pts[i]);Q.append(e);K.append(i)
            elif e is None: R.append(pts[i]);Q.append(a);K.append(i)
            elif a@e<math.cos(rad(crease)): R+=[pts[i],pts[i]]; Q+=[a,e]; K+=[i,i]
            else: q=a+e; R.append(pts[i]);Q.append(q/np.linalg.norm(q));K.append(i)
        R=np.array(R);Q=np.array(Q); full=arc>=360; cs=[rad(arc)*k/seg for k in range(seg+1)]; P=[];N=[];F=[];m_=len(R); C=[]
        for a in cs:
            for (x,y),(nx,ny),k in zip(R,Q,K): P.append((x*math.sin(a),y,x*math.cos(a))); N.append((nx*math.sin(a),ny,nx*math.cos(a))); C.append(hexc(cols[k]) if cols else hexc(c))
        for i in range(seg):
            for j in range(m_-1):
                if K[j]==K[j+1]: continue
                A,B_=i*m_+j,(i+1)*m_+j
                if R[j][0]>1e-6: F.append((A,B_,B_+1) if 1 else 0)
                if R[j+1][0]>1e-6: F.append((A,B_+1,A+1))
        return s.add(P,N,F,np.array(C),m,T,b)
    def cyl(s,r,h,c,m=mt(),r2=None,e=.01,seg=20,T=None,b=None,base=False):
        r2=r if r2 is None else r2; e=min(e,h*.45,max(r,1e-3)*.6); q=.3*e; p=[(0,-h/2),(max(r-e,0),-h/2),(r-q,-h/2+q),(r,-h/2+e),(r2,h/2-e),(max(r2-q,0),h/2-q),(max(r2-e,0),h/2),(0,h/2)]; return s.lathe(p,c,m,seg,(T if T is not None else np.eye(4))@(Tm(0,h/2,0) if base else np.eye(4)),b,crease=60)
    def ball(s,r,c,m=mt(),T=None,b=None,seg=20,a0=-90,a1=90): return s.lathe([(max(0,r*math.cos(rad(a))),r*math.sin(rad(a))) for a in np.linspace(a0,a1,max(5,int(seg*.6)))],c,m,seg,T,b,crease=80)
    def torus(s,R,r,c,m=mt(),seg=28,ms=10,T=None,b=None,arc=360): return s.tube([(R*math.sin(rad(a)),0,R*math.cos(rad(a))) for a in np.linspace(0,arc,seg+1)],r,c,m,ms,T,b,closed=arc>=360)
    def tube(s,path,r,c,m=mt(),ms=8,T=None,b=None,closed=False,cap=True):
        p=np.array(path,float); n=len(p); r=np.broadcast_to(np.asarray(r,float),(n,)); t=np.gradient(p,axis=0); 
        if closed: t[0]=t[-1]=p[1]-p[-2]
        t/=np.linalg.norm(t,axis=1,keepdims=True)+1e-12; u=np.cross(t[0],[0,1,0]) if abs(t[0][1])<.9 else np.cross(t[0],[1,0,0]); u/=np.linalg.norm(u); P=[];N=[];F=[]
        for i in range(n):
            u=u-t[i]*(u@t[i]); u/=np.linalg.norm(u)+1e-12; v=np.cross(t[i],u)
            for k in range(ms): a=2*pi*k/ms; q=u*math.cos(a)+v*math.sin(a); P.append(p[i]+q*r[i]); N.append(q)
        for i in range(n-1):
            for k in range(ms): a,b_=i*ms+k,i*ms+(k+1)%ms; F+=[(a,b_,b_+ms),(a,b_+ms,a+ms)]
        if cap and not closed:
            for i,sg in ((0,-1),(n-1,1)):
                o=len(P); P.append(p[i]+t[i]*sg*r[i]*.45); N.append(t[i]*sg)
                for k in range(ms): a,b_=i*ms+k,i*ms+(k+1)%ms; F.append((a,b_,o)[::sg])
        return s.add(P,N,F,c,m,T,b)
    def plate(s,poly,th,c,m=mt(),T=None,b=None):        # flat outline in xy, pulled th along z
        import itertools
        from mathutils.geometry import tessellate_polygon
        from mathutils import Vector
        q=np.array(poly,float); n=len(q); area=.5*np.sum(q[:,0]*np.roll(q[:,1],-1)-np.roll(q[:,0],-1)*q[:,1]); q=q if area>0 else q[::-1]; tr=tessellate_polygon([[Vector((x,y,0)) for x,y in q]]); P=[];N=[];F=[]
        for z,sg in ((th/2,1),(-th/2,-1)):
            o=len(P); P+=[(x,y,z) for x,y in q]; N+=[(0,0,sg)]*n
            for t in tr:
                a=q[list(t)]; e1,e2=a[1]-a[0],a[2]-a[0]; cc=e1[0]*e2[1]-e1[1]*e2[0]; t=t if (cc>0)==(sg>0) else t[::-1]; F.append(tuple(o+i for i in t))
        for i in range(n):
            a,b_=q[i],q[(i+1)%n]; d=b_-a; nn=np.array([d[1],-d[0],0])/(np.linalg.norm(d)+1e-9); o=len(P); P+=[(*a,th/2),(*b_,th/2),(*b_,-th/2),(*a,-th/2)]; N+=[nn]*4; F+=[(o,o+3,o+2),(o,o+2,o+1)]
        return s.add(P,N,F,c,m,T,b)
    def quad(s,w,h,uv,m=None,T=None,b=None,c='#ffffff',n=1):   # a printed sheet facing +z, uv = atlas box
        u0,v0,u1,v1=uv; P=[];U=[];F=[]
        for j in range(n+1):
            for i in range(n+1): x,y=i/n,j/n; P.append(((x-.5)*w,(y-.5)*h,0)); U.append((u0+(u1-u0)*x,v1+(v0-v1)*y))
        for j in range(n):
            for i in range(n): a=j*(n+1)+i; F+=[(a,a+1,a+n+2),(a,a+n+2,a+n+1)]
        return s.add(P,[(0,0,1)]*len(P),F,c,m or mt('print',.6),T,b,U)
    # -- clay: parts = dicts(t='ell'|'cap'|'box', ..., c colour, m material, b bone, k blend, op)
    def clay(s,parts,h=.02,pad=.06,T=None,bones=None,soft=.05,colk=90.,noise=None):
        lo=np.full(3,1e9);hi=-lo
        for q in parts:
            if q.get('op')=='cut': continue
            if q['t']=='cap': a,b_=np.array(q['a'],float),np.array(q['e'],float); r=max(q['r'],q.get('r2',q['r'])); lo=np.minimum(lo,np.minimum(a,b_)-r); hi=np.maximum(hi,np.maximum(a,b_)+r)
            else: c=np.array(q['p'],float); r=np.max(q['s'] if np.ndim(q['s']) else [q['s']])*(1.45 if q['t']=='box' else 1); lo=np.minimum(lo,c-r); hi=np.maximum(hi,c+r)
        lo-=pad; hi+=pad; dim=np.ceil((hi-lo)/h).astype(int)+1; g=[lo[i]+h*np.arange(dim[i]) for i in range(3)]; G=np.stack(np.meshgrid(*g,indexing='ij'),-1).astype('f4')
        D=None
        for q in parts:
            d=sdf(q,G)
            if D is None: D=d
            else:
                k=q.get('k',.03)
                if q.get('op')=='cut': D=-smin(-D,d,k)
                else: D=smin(D,d,k)
        V,F,Nn,_=measure.marching_cubes(D,0.,spacing=(h,)*3); V=V+lo
        ev=lambda P: total(parts,P)
        e=h*.4; N=np.stack([ev(V+np.eye(3)[i]*e)-ev(V-np.eye(3)[i]*e) for i in range(3)],1); N/=np.linalg.norm(N,axis=1,keepdims=True)+1e-9; V=V-N*ev(V)[:,None]*.9
        f=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]); 
        if (np.einsum('ij,ij->i',f,N[F[:,0]])<0).mean()>.5: F=F[:,::-1]
        S=[q for q in parts if q.get('op')!='cut']; DD=np.stack([sdf(q,V)-q.get('pri',0.) for q in S],1); w=np.exp(-np.clip((DD-DD.min(1,keepdims=True))*colk,0,60)); w/=w.sum(1,keepdims=True); C=w@np.array([hexc(q.get('c','#ffffff')) for q in S]); Mx=np.array([q.get('m',mt()) for q in S])[DD.argmin(1)].astype(float)
        nb=max([q.get('b',0) for q in S])+1; wb=np.exp(-np.clip((DD-DD.min(1,keepdims=True))/soft,0,60)); BW=np.zeros((len(V),nb)); 
        for i,q in enumerate(S): BW[:,q.get('b',0)]+=wb[:,i]
        o=np.argsort(-BW,1); i0=o[:,0]; i1=o[:,1] if nb>1 else i0; r=np.arange(len(V)); w1=BW[r,i1]/(BW[r,i0]+BW[r,i1]+1e-12) if nb>1 else np.zeros(len(V)); B=np.stack([i0,i1,w1],1).astype(float)
        if s.bone and nb==1: B[:,:2]=s.bone
        return s.add(V,N,F,C,Mx,T,B)
    def done(s,ao=None,floor=False,rays=28,power=1.):
        P=np.concatenate(s.P);N=np.concatenate(s.N);C=np.concatenate(s.C);M=np.concatenate(s.M);B=np.concatenate(s.B);U=np.concatenate(s.U);F=np.concatenate(s.F); sk=np.concatenate(s.noao); A=np.ones(len(P))
        if ao:
            t=BVHTree.FromPolygons(P.tolist(),F.tolist(),epsilon=0.); i=np.arange(rays)+.5; ph=np.arccos(np.sqrt(1-i/rays)); th=pi*(1+5**.5)*i; L=np.stack([np.cos(th)*np.sin(ph),np.sin(th)*np.sin(ph),np.cos(ph)],1); key={}
            for v in range(len(P)):
                if sk[v]: continue
                k=(*np.round(P[v],3),*np.round(N[v],1)); 
                if k in key: A[v]=key[k]; continue
                n=N[v]; a=np.array([0,1.,0]) if abs(n[1])<.9 else np.array([1.,0,0]); x=np.cross(a,n); x/=np.linalg.norm(x); y=np.cross(n,x); D=L@np.stack([x,y,n]); o=P[v]+n*.004; hit=0.
                for d in D:
                    r=t.ray_cast(o,d,ao); z=r[3]
                    if floor and d[1]<0: q=-o[1]/d[1]; z=q if (z is None or q<z) and q<ao and q>0 else z
                    if z is not None: hit+=1-(z/ao)
                A[v]=max(.06,1-hit/rays)**power; key[k]=A[v]
        s.out=dict(P=P,N=N,C=C,M=M,B=B,U=U,F=F,A=A); return s
def smin(a,b,k):
    if k<=0: return np.minimum(a,b)
    h=np.clip(k-np.abs(a-b),0,None)/k; return np.minimum(a,b)-h*h*k*.25
def sdf(q,P):
    P=P.astype('f4')
    if q['t']=='cap':
        a,b=np.array(q['a'],'f4'),np.array(q['e'],'f4'); d=b-a; t=np.clip(((P-a)@d)/(d@d+1e-9),0,1); r=q['r']+(q.get('r2',q['r'])-q['r'])*t; return np.linalg.norm(P-a-t[...,None]*d,axis=-1)-r
    X_=P-np.array(q['p'],'f4')
    if 'R' in q: X_=X_@np.asarray(q['R'],'f4')[:3,:3]
    if q['t']=='ell':
        s=np.broadcast_to(np.array(q['s'],'f4'),(3,)); k0=np.linalg.norm(X_/s,axis=-1); k1=np.linalg.norm(X_/(s*s),axis=-1); return np.where(k0<1e-4,-s.min(),k0*(k0-1)/(k1+1e-6))
    s=np.array(q['s'],'f4'); r=q.get('r',.02); d=np.abs(X_)-s+r; return np.linalg.norm(np.maximum(d,0),axis=-1)+np.minimum(d.max(-1),0)-r
def total(parts,P):
    D=None
    for q in parts:
        d=sdf(q,P)
        if D is None: D=d
        elif q.get('op')=='cut': D=-smin(-D,d,q.get('k',.03))
        else: D=smin(D,d,q.get('k',.03))
    return D
def E(p,s,**k): return dict(t='ell',p=p,s=s,**k)
def Cp(a,e,r,r2=None,**k): return dict(t='cap',a=a,e=e,r=r,r2=r if r2 is None else r2,**k)
def Bx(p,s,r=.02,**k): return dict(t='box',p=p,s=s,r=r,**k)
# ---- file: one json index + one binary. pos i16x3+pad, nrm i8x4, col u8x4 (a = shade), mat u8x4, skin u8x4, uv u16x2, index u16/u32
def save(mods,path,extra=None):
    blob=bytearray(); J={}
    def put(a):
        while len(blob)%4: blob.append(0)
        o=len(blob); blob.extend(a.tobytes()); return o
    for m in mods:
        o=m.out; P=o['P']; lo,hi=P.min(0),P.max(0); s=float(np.abs(P).max())+1e-6; n=len(P); p=np.zeros((n,4),'<i2'); p[:,:3]=np.round(P/s*32767); nn=np.zeros((n,4),'i1'); nn[:,:3]=np.round(o['N']*127); c=np.zeros((n,4),'u1'); c[:,:3]=np.round(np.clip(o['C'],0,1)*255); c[:,3]=np.round(o['A']*255); ma=np.zeros((n,4),'u1'); ma[:,0]=o['M'][:,0]; ma[:,1]=np.round(np.clip(o['M'][:,1],0,1)*255); ma[:,2]=np.round(np.clip(o['M'][:,2],0,1)*255)
        b=np.zeros((n,4),'u1'); b[:,:2]=o['B'][:,:2]; b[:,2]=np.round(np.clip(o['B'][:,2],0,1)*255); u=np.round(np.clip(o['U'],0,1)*65535).astype('<u2'); u[o['U'][:,0]<0]=65535; big=n>65535
        J[m.name]=dict(n=n,i=o['F'].size,s=s,big=big,lo=np.round(lo,4).tolist(),hi=np.round(hi,4).tolist(),o=[put(p),put(nn),put(c),put(ma),put(b),put(u),put(o['F'].astype('<u4' if big else '<u2'))],**m.meta)
    open(path+'.bin','wb').write(blob); json.dump(dict(m=J,**(extra or {})),open(path+'.json','w'),separators=(',',':')); print(path,len(mods),'models',sum(j['n'] for j in J.values()),'verts',sum(j['i'] for j in J.values())//3,'tris',len(blob)>>10,'KB')
