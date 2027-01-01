# Everyone in the hall: five performers, the hero, and the fans. MakeHuman (CC0) bodies, hair and clothes; stage costumes are cut from the body itself.
# venv-bpy/bin/python cast.py <mpfb data> <system assets> <out public dir> [only,names]
import sys,os,json,math; import bpy,bmesh; import numpy as np; from PIL import Image,ImageFilter,ImageDraw
HERE=os.path.dirname(os.path.abspath(__file__)); OUT=sys.argv[3]; ONLY=sys.argv[4].split(',') if len(sys.argv)>4 else None
exec(compile(open(HERE+'/mh.py').read(),'mh.py','exec'))
RAW=[]
def mesh(name,mat,V,T,F,w,morph,origin,keep=None,rigid=False):
    RAW.append(dict(mat=mat,V=np.asarray(V)-origin,T=np.asarray(T),F=F,w=w,mo=morph,org=origin)); return dict(mat=mat,nv=0,name=name,idx=[0,0])
RB=['root','pelvis','spine_01','spine_02','spine_03','neck_01','head']+[f'{b}_{s}' for s in 'lr' for b in('clavicle','upperarm','lowerarm','hand','thigh','calf','foot','ball')]+['hair','skirt']; RI={n:i for i,n in enumerate(RB)}; NB=len(RB)
def to_rb(w):
    r=np.zeros((len(w),NB),'f4')
    for i,n in enumerate(BONES):
        m=n
        while m not in RI: m=RIG[m]['parent'] if m in RIG else 'head'
        r[:,RI[m]]+=w[:,i]
    return r/(r.sum(1,keepdims=True)+1e-9)
# zones: what the shader should do with a vertex. 0 skin 1 texture 2 texture*tint 3 hair(cut out) 4..11 plain palette slots (costume colours are uniforms) 12 glowing trim 13 eye 14 lash/brow (cut out) 15 back print
Z=dict(skin=0,tex=1,tint=2,hair=3,main=4,sub=5,dark=6,trim=7,boot=8,white=9,metal=10,mouth=11,glow=12,eye=13,lash=14,back=15,face=16,ahair=17)
# ---- atlases: crowd (4x4 tiles of 512) and idol (left: 1024 skin, right + bottom: 512 tiles)
ATL={}
class Atlas:
    def __init__(s,n): s.im=np.zeros((2048,2048,4),'u1'); s.n=n; s.free=[(x,y,512) for y in range(0,2048,512) for x in range(0,2048,512)]; s.k={}; ATL[n]=s
    def big(s,im): s.free=[t for t in s.free if not(t[0]<1024 and t[1]<1024)]; s.im[:1024,:1024]=np.asarray(im.convert('RGBA').resize((1024,1024),Image.LANCZOS)); return (0,0,1024)
    def add(s,key,im=None,mask=None):
        if key in s.k: return s.k[key]
        t=s.free.pop(0); a=np.asarray(im.convert('RGBA').resize((512,512),Image.LANCZOS)).copy()
        if mask is not None: a[...,3]=np.asarray(mask.convert('L').resize((512,512)))
        s.im[t[1]:t[1]+512,t[0]:t[0]+512]=a; s.k[key]=t; return t
def uvt(t,T): x,y,n=t; T=np.clip(T,.002,.998); return np.stack([(x+T[:,0]*n)/2048,(y+(1-T[:,1])*n)/2048],1)
def box(a,r):
    for ax in (0,1): n=a.shape[ax]; c=np.concatenate([np.zeros_like(np.take(a,[0],ax)),np.cumsum(a,ax,dtype='f8')],ax); i=np.arange(n); h=np.minimum(i+r+1,n); l=np.maximum(i-r,0); q=(h-l).reshape([-1 if k==ax else 1 for k in range(a.ndim)]); a=((np.take(c,h,ax)-np.take(c,l,ax))/q).astype('f4')
    return a
def bleed(im): # colour under the transparent parts of a hair card, so mip levels do not turn white
    a=np.asarray(im.convert('RGBA').resize((1024,1024),Image.LANCZOS),'f4').copy(); w=a[...,3:]/255; c=a[...,:3]*w
    for r in (2,6,18,50): bc,bw=box(c,r),box(w,r); m=w<.02; c=np.where(m,bc,c); w=np.where(m,bw,w)
    a[...,:3]=np.clip(c/(w+1e-5),0,255); return Image.fromarray(a.astype('u1'))
def atex(d): return Image.open(next(f'{A}/{d}/{f}' for f in sorted(os.listdir(f'{A}/{d}')) if f.endswith('.png') and 'normal' not in f and '_ao' not in f)).convert('RGBA')
def lum(a): return (a[...,:3]@np.array([.3,.59,.11],'f4'))[...,None]
def hairtex(n): # neutral strands: the colour comes from the wearer
    im=bleed(atex('hair/'+n)); a=np.asarray(im.resize((512,512),Image.LANCZOS),'f4')/255; l=lum(a); o=a[...,3]>.5; m,s=l[...,0][o].mean(),l[...,0][o].std()+1e-3; l=np.clip(.5+(l-m)/s*.17,0.05,1); return Image.fromarray((np.concatenate([l,l,l,a[...,3:]],-1)*255).astype('u1'))
# ---- bpy helpers
def decim(V,F,UV,w,n,smooth=0,mo=None,off=0):
    me=bpy.data.meshes.new('m'); used=sorted({x[0] for f in F for x in f}); mp={v:i for i,v in enumerate(used)}
    me.from_pydata([tuple(V[v]) for v in used],[],[[mp[x[0]] for x in f] for f in F]); uv=me.uv_layers.new(name='u'); k=0
    for f in F:
        for x in f: uv.data[k].uv=UV[x[1]]; k+=1
    ob=bpy.data.objects.new('o',me); bpy.context.scene.collection.objects.link(ob); W2=w[used]
    for b in np.nonzero(W2.max(0)>.02)[0]:
        g=ob.vertex_groups.new(name=str(b))
        for i in np.nonzero(W2[:,b]>.02)[0]: g.add([int(i)],float(W2[i,b]),'REPLACE')
    t=sum(len(f)-2 for f in F); ob.modifiers.new('t','TRIANGULATE')
    if smooth: s=ob.modifiers.new('s','SMOOTH'); s.iterations=smooth; s.factor=.5
    if n and n<t: d=ob.modifiers.new('d','DECIMATE'); d.ratio=n/t; d.use_collapse_triangulate=True
    e=ob.evaluated_get(bpy.context.evaluated_depsgraph_get()); m=e.to_mesh(); m.calc_loop_triangles(); P=np.array([v.co[:] for v in m.vertices]); Nn=np.array([v.normal[:] for v in m.vertices]); ww=np.zeros((len(P),NB),'f4'); names=[g.name for g in ob.vertex_groups]
    for v in m.vertices:
        for g in v.groups: ww[v.index,int(names[g.group])]=g.weight
    ul=m.uv_layers[0].data; key={}; o=[]; idx=[]
    for tr in m.loop_triangles:
        for vi,li in zip(tr.vertices,tr.loops):
            u=tuple(np.round(ul[li].uv,4)); kk=(vi,u)
            if kk not in key: key[kk]=len(o); o.append(kk)
            idx.append(key[kk])
    vi=[a for a,_ in o]; mm={}
    if mo: # morphs follow by nearest original vertex (inverse distance over 3)
        from mathutils import kdtree; kd=kdtree.KDTree(len(used)); [kd.insert(V[v],i) for i,v in enumerate(used)]; kd.balance(); NN=[kd.find_n(p,3) for p in P]
        for k,d in mo.items(): d=d[used]; mm[k]=np.array([sum(d[i]*(1/(r+1e-4)) for _,i,r in q)/sum(1/(r+1e-4) for _,i,r in q) for q in NN])[vi]
    r=dict(P=P[vi]+(Nn[vi]*off),N=Nn[vi],U=np.array([b for _,b in o]),w=ww[vi],I=np.array(idx),mo=mm); e.to_mesh_clear(); bpy.data.objects.remove(ob); bpy.data.meshes.remove(me); return r
def z(r,zone): r['z']=np.full(len(r['P']),Z[zone] if isinstance(zone,str) else zone,'u1'); return r
def rot(x=0,y=0,zz=0):
    cx,sx,cy,sy,cz,sz=math.cos(x),math.sin(x),math.cos(y),math.sin(y),math.cos(zz),math.sin(zz); return np.array([[cy,0,sy],[0,1,0],[-sy,0,cy]])@np.array([[1,0,0],[0,cx,-sx],[0,sx,cx]])@np.array([[cz,-sz,0],[sz,cz,0],[0,0,1]])
def solid(kind,bone,zone,s=(1,1,1),p=(0,0,0),R3=None,seg=10,**k):
    bm=bmesh.new()
    if kind=='box': bmesh.ops.create_cube(bm,size=1); k.get('bevel') and bmesh.ops.bevel(bm,geom=bm.edges[:],offset=k['bevel'],segments=2,affect='EDGES')
    elif kind=='ball': bmesh.ops.create_icosphere(bm,subdivisions=k.get('sub',2),radius=.5)
    elif kind=='cyl': bmesh.ops.create_cone(bm,cap_ends=True,segments=seg,radius1=.5,radius2=k.get('r2',.5),depth=1)
    elif kind=='torus':
        R,r=k['R'],k['r']; n,m=seg,k.get('m',6); arc=k.get('arc'); A0=np.linspace(0,arc or 2*np.pi,n+(1 if arc else 0),endpoint=bool(arc)); vs=[[bm.verts.new(((R+r*math.cos(b))*math.cos(a),(R+r*math.cos(b))*math.sin(a),r*math.sin(b))) for b in np.linspace(0,2*np.pi,m,endpoint=False)] for a in A0]; L=len(vs)
        for i in range(L-(1 if arc else 0)):
            for j in range(m): bm.faces.new((vs[i][j],vs[(i+1)%L][j],vs[(i+1)%L][(j+1)%m],vs[i][(j+1)%m]))
    bmesh.ops.triangulate(bm,faces=bm.faces[:]); bm.normal_update(); S=np.array(s,float); R=np.eye(3) if R3 is None else np.array(R3); P=[];Q=[];I=[]
    if kind in('ball','torus') or k.get('smooth'): P=[v.co[:] for v in bm.verts]; Q=[v.normal[:] for v in bm.verts]; I=[v.index for f in bm.faces for v in f.verts]
    else:
        for f in bm.faces:
            for v in f.verts: I.append(len(P)); P.append(v.co[:]); Q.append(f.normal[:])
    bm.free(); P=np.array(P)*S; Q=np.array(Q)/S; Q/=np.linalg.norm(Q,axis=1,keepdims=True)+1e-9; w=np.zeros((len(P),NB),'f4')
    for b,a in (bone.items() if isinstance(bone,dict) else [(bone,1)]): w[:,RI[b]]=a
    return z(dict(P=P@R.T+np.array(p,float),N=Q@R.T,U=np.full((len(P),2),.5),w=w,I=np.array(I),mo={}),zone)
def along(a,b,t,bone,zone,seg=8,**k):
    a,b=np.array(a,float),np.array(b,float); d=b-a; L=np.linalg.norm(d); d/=L; x=np.cross([0,1,0] if abs(d[1])<.9 else [1,0,0],d); x/=np.linalg.norm(x); return solid('cyl',bone,zone,s=(t,t,L),R3=np.stack([x,np.cross(d,x),d],1),p=(a+b)/2,seg=seg,smooth=1,**k)
OUTP=[]
def pack(name,parts,joints,h,scale=.1):
    parts=[p for p in parts if p and len(p['I'])]; n=0; I=[]
    for p in parts: I.append(p['I']+n); n+=len(p['P'])
    V=np.concatenate([p['P'] for p in parts])*scale; Nn=np.concatenate([p['N'] for p in parts]); U=np.concatenate([p['U'] for p in parts]); w=np.concatenate([p['w'] for p in parts]); zz=np.concatenate([p['z'] for p in parts]); I=np.concatenate(I); mk=sorted({k for p in parts for k in p['mo']})
    j=np.argsort(-w,1)[:,:4]; k=np.take_along_axis(w,j,1); k/=k.sum(1,keepdims=True)+1e-9; lo=V.min(0); sc=float((V.max(0)-lo).max()/65535)
    o=dict(name=name,nv=len(V),nt=len(I)//3,h=round(h*scale,4),lo=lo.round(5).tolist(),sc=sc,pos=put(np.round((V-lo)/sc).astype('<u2')),nrm=put(np.round(np.clip(Nn,-1,1)*127).astype('i1')),uv=put(np.round(np.clip(U,0,1)*65535).astype('<u2')),z=put(zz),ji=put(j.astype('u1')),jw=put(np.round(k*255).astype('u1')),idx=put(I.astype('<u2')),joints=[(np.array(joints.get(b,(0,0,0)))*scale).round(4).tolist() for b in RB])
    if mk:
        o['mo']={}
        for m in mk: d=np.concatenate([p['mo'].get(m,np.zeros((len(p['P']),3))) for p in parts])*scale; s=max(1e-6,float(np.abs(d).max())/127); o['mo'][m]=[s]+put(np.round(d/s).astype('i1'))
    OUTP.append(o); print(name,'tri',len(I)//3,'vert',len(V),'h',o['h'],flush=True)
def edges(F): # faces that touch the border of an open patch
    c={}
    for f in F:
        q=[x[0] for x in f]
        for a,b in zip(q,q[1:]+q[:1]): e=(min(a,b),max(a,b)); c[e]=c.get(e,0)+1
    b={v for e,n in c.items() if n==1 for v in e}; return b
def hairfit(h,v,w,J,hs,n,tile,drop=1.):
    (V,T,F),c=cloth('hair/'+h); f=fit(v,c); chin=J['head'][1]; r=np.zeros((len(f),NB),'f4'); k=np.clip((chin+.25-f[:,1])/1.6,0,1)*np.clip((J['eye_l'][2]-f[:,2]-.3)/.8,0,1); r[:,RI['hair']]=k; r[:,RI['head']]=1-k; return z(decim(f,F,uvt(tile,T),r,n),'hair')
def scalp(V,w,ec,hs,col='hair',d=.05,line=.62,back=-.95,n=160,tile=None):
    q=(V-ec)/hs; t=np.clip((.25-q[:,2])/1.5,0,1); hl=line+(back-line)*(t*t*(3-2*t)); hw=w[:,RI['head']]+w[:,RI['neck_01']]; F=[f for f in BF if all(body[x[0]] and q[x[0],1]>hl[x[0]] and hw[x[0]]>.4 for x in f)]; r=decim(V+normals(V,F)*d*hs,F,np.tile(np.array([[(tile[0]+256)/2048,(tile[1]+200)/2048]]),(len(BT),1)),w,n); return z(r,'hair')
face0={'eyes/*eye-scale-incr':.5}
def base(g,old,mus,wt,face,head,hand,**k):
    RAW.clear(); p=person('x',g,old,mus,wt,face,head=head,hand=hand,**k); J={n:np.array(q) for n,_,q in p['bones']}; R={}
    for r in RAW: R.setdefault(r['mat'],r)
    J['hair']=J['head']+np.array([0,.9*head,-.6*head]); J['skirt']=J['pelvis']+np.array([0,.5,0]); return p,J,R
def bodyparts(R): r=R['skin']; return r['V'],to_rb(r['w']),{k:d for k,d in (r['mo'] or {}).items()},r['org']
def cen(V,f): return V[[x[0] for x in f]].mean(0)
def eyes(J,hs,t,r=.155,sub=3,z0=.0):
    o=[]
    for s in 'lr':
        c=J['eye_'+s]; q=solid('ball','head','eye',s=(r*2*hs,)*3,p=c+[0,0,z0],sub=sub); d=(q['P']-c)/(r*hs); q['U']=np.stack([(t[0]+128+np.clip(d[:,0],-1,1)*126)/2048,(t[1]+128-np.clip(d[:,1],-1,1)*126)/2048],1); m=d[:,2]<-.2; q['U'][m]=[(t[0]+4)/2048,(t[1]+4)/2048]; o.append(q)
    return o
def eyetile(iris=(150,104,84)): # iris with a ring of catch lights; lower right: brow strokes, lashes
    im=Image.new('RGBA',(1024,1024),(250,246,244,255)); d=ImageDraw.Draw(im); c=256
    for r in range(198,0,-2): k=r/198; col=tuple(int(v*(.35+.95*(1-abs(k-.62))*(.8 if k>.9 else 1))) for v in iris) if k>.42 else (14,9,10); col=(28,16,16) if k>.93 else col; d.ellipse([c-r,c-r,c+r,c+r],fill=col+(255,))
    d.ellipse([c-84,c-124,c-6,c-46],fill=(255,255,255,255)); d.ellipse([c+34,c+40,c+74,c+80],fill=(255,240,235,255)); return im
# ================= performers
def zoneclip(V,w,J,F,pred,off,n,zone,trim=None,mo=None,smooth=0):
    f=[q for q in F if pred(cen(V,q),w[q[0][0]])]
    if not f: return []
    nr=normals(V,f); V2=V+nr*off; o=[]
    if trim: b=edges(f); e=[q for q in f if any(x[0] in b for x in q)]; r=[q for q in f if not any(x[0] in b for x in q)]; o.append(z(decim(V2+nr*.02,e,np.full((len(BT),2),.5),w,max(60,int(len(e)*1.4))),trim)); f=r
    o.append(z(decim(V2,f,np.full((len(BT),2),.5),w,n,smooth=smooth),zone)); return o
def skirt(J,V,w,zone='main',trim='trim',L=2.5,flare=1.35,pl=22,y0=.95,lay=0.):
    c=J['pelvis']; y=c[1]+y0; ring=V[(np.abs(V[:,1]-y)<.25)&(w[:,RI['spine_01']]+w[:,RI['pelvis']]>.4)]; cz=(ring[:,2].max()+ring[:,2].min())/2; rx=np.abs(ring[:,0]).max()+.10+lay; rz=(ring[:,2].max()-ring[:,2].min())/2+.10+lay; n=pl*4; rows=[(0,0),(.25,.42),(.6,.78),(.9,.97),(1,1.03)]; P=[];W2=[];Zs=[]
    for a,b in rows:
        for i in range(n+1):
            t=i/n*2*np.pi; ph=(i%4)/4; pleat=(abs(ph*2-1)-.5)*.30*a; e=1+flare*b*.62; hips=.55*np.exp(-((a-.45)/.35)**2)*abs(np.cos(t)); P.append([np.cos(t)*(rx*e+hips+pleat),y-L*a,cz+np.sin(t)*(rz*e+.35*a+pleat)]); q=np.zeros(NB); leg=np.clip(a*1.1-.1,0,.55)*abs(np.cos(t)); q[RI['skirt']]=np.clip(a*.8,0,.45); q[RI['thigh_l' if np.cos(t)>0 else 'thigh_r']]=leg; q[RI['pelvis']]=max(0,1-q.sum()); W2.append(q)
    P=np.array(P); I=[];m=n+1
    for r in range(len(rows)-1):
        for i in range(n): a=r*m+i; I+=[a,a+1,a+m,a+1,a+m+1,a+m]
    I=np.array(I); N0=np.zeros_like(P); T=P[I.reshape(-1,3)]; fn=np.cross(T[:,1]-T[:,0],T[:,2]-T[:,0]); np.add.at(N0,I.reshape(-1,3).ravel(),np.repeat(fn,3,0)); N0/=np.linalg.norm(N0,axis=1,keepdims=True)+1e-9; s=np.sign((N0*(P-[0,0,cz]))[:,[0,2]].sum(1).mean()); N0*=s; o=[]
    for rr,zn in (((0,3),zone),((3,4),trim)):
        k=[t for t in range(len(I)//3) if rr[0]<=t//(2*n)<rr[1]]; ii=I.reshape(-1,3)[k].ravel(); u,inv=np.unique(ii,return_inverse=True); o.append(z(dict(P=P[u],N=N0[u],U=np.full((len(u),2),.5),w=np.array(W2)[u],I=inv.ravel(),mo={}),zn))
    return o
# ---- tailoring: a garment is a smooth shell around the body, never the body itself
def nearw(V,w,P,k=10,drop=()):
    from mathutils import kdtree; ii=np.nonzero(body)[0]; kd=kdtree.KDTree(len(ii)); [kd.insert(V[i],int(i)) for i in ii]; kd.balance(); o=np.zeros((len(P),NB),'f4')
    for j,q in enumerate(P):
        for _,i,d in kd.find_n(q,k): o[j]+=w[i]/(d+.15)
    for n in drop: o[:,RI[n]]*=.0
    return o/(o.sum(1,keepdims=True)+1e-9)
def sheet(P,m,rows,U,W2,zn,out=None):
    I=[]
    for r in range(rows-1):
        for i in range(m-1): a=r*m+i; I+=[a,a+1,a+m,a+1,a+m+1,a+m]
    I=np.array(I); N0=np.zeros_like(P); T=P[I.reshape(-1,3)]; fn=np.cross(T[:,1]-T[:,0],T[:,2]-T[:,0]); np.add.at(N0,I.reshape(-1,3).ravel(),np.repeat(fn,3,0)); N0[::m]+=N0[m-1::m]; N0[m-1::m]=N0[::m]; N0/=np.linalg.norm(N0,axis=1,keepdims=True)+1e-9; c=P.mean(0) if out is None else out; sg=np.sign((N0*(P-c)).sum(1).mean()); N0*=sg; I=I if sg>0 else I.reshape(-1,3)[:,::-1].ravel(); return z(dict(P=P,N=N0,U=U,w=W2,I=I,mo={}),zn)
def hull(V,w,ys,cz,seg=56,off=.13,sy=1.3): # radius of the convex outline at every height, then ironed
    aw=w[:,[RI['upperarm_l'],RI['upperarm_r'],RI['lowerarm_l'],RI['lowerarm_r'],RI['hand_l'],RI['hand_r']]].sum(1); ph=np.linspace(0,2*np.pi,96,endpoint=False); th=np.linspace(-np.pi,np.pi,seg+1); R=[]
    for y in ys:
        q=V[body&(np.abs(V[:,1]-y)<.22)&(aw<.45)][:,[0,2]]-[0,cz]; hh=(q@np.stack([np.sin(ph),np.cos(ph)])).max(0); c=np.cos(th[:,None]-ph[None]); R.append(np.where(c>.05,hh[None]/np.maximum(c,.05),9e9).min(1))
    R=np.array(R); k=np.exp(-.5*((np.arange(len(ys))[:,None]-np.arange(len(ys))[None])/sy)**2); k/=k.sum(1,keepdims=True); R=k@R; R=(np.roll(R[:,:-1],1,1)+2*R[:,:-1]+np.roll(R[:,:-1],-1,1))/4; R=np.concatenate([R,R[:,:1]],1); return th,R+off
def bodice(J,V,w,tile,y0,y1,rows=18,seg=56):
    cz=J['spine_02'][2]; ys=np.linspace(y0,y1,rows); th,R=hull(V,w,ys,cz,seg); R*=(1-.05*np.clip((ys-y0)/(y1-y0),0,1))[:,None]; m=seg+1; nz=J['neck_01'][2]; yk=np.clip((ys-(y1-.95))/.95,0,1)**1.5; P=np.array([[np.sin(t)*(R[r,i]*(1-yk[r])+.60*yk[r]),ys[r],cz+(nz-cz+.02)*yk[r]+np.cos(t)*(R[r,i]*(1-yk[r])+.58*yk[r])] for r in range(rows) for i,t in enumerate(th)]); U=uvt(tile,np.array([[i/seg,r/(rows-1)] for r in range(rows) for i in range(m)])); W2=nearw(V,w,P,12,('upperarm_l','upperarm_r','lowerarm_l','lowerarm_r','head','hand_l','hand_r')); return [sheet(P,m,rows,U,W2,'tint',np.array([0,(y0+y1)/2,cz]))]
def skirt2(J,V,w,tile,L,flare,y0,pl=16,lay=0.,sw=1.):
    cz=J['pelvis'][2]; th,R=hull(V,w,np.array([y0-.1,y0,y0+.1]),cz,pl*4,off=.09+lay); R=R[1]; rows=[0,.12,.28,.48,.70,.88,1.]; P=[];W2=[];U=[]; c=J['pelvis']
    for a in rows:
        e=1+flare*(1-math.exp(-a*2.1))*1.05; 
        for i,t in enumerate(th):
            pleat=math.cos(i*np.pi/2)*.20*a**.8; rr=R[i]*e+pleat+.25*math.exp(-((a-.4)/.3)**2); P.append([math.sin(t)*rr,y0-L*a-.10*math.cos(t)*a,cz+math.cos(t)*rr*.96]); q=np.zeros(NB); sx=math.sin(t); leg=np.clip(a*1.1-.1,0,.5)*abs(sx); q[RI['skirt']]=np.clip(a*.85,0,.5)*sw; q[RI['thigh_l' if sx>0 else 'thigh_r']]=leg; q[RI['pelvis']]=max(0,1-q.sum()); W2.append(q); U.append([i/len(th)*1.0,1-a])
    return [sheet(np.array(P),len(th),len(rows),uvt(tile,np.array(U)),np.array(W2,'f4'),'tint',np.array([0,y0-L*.5,cz]))]
# ---- hair in locks: tapered, slightly flat, each with its own curl
def window(t): # a patch of the hair card that is solid
    a=ATL['idol'].im[t[1]:t[1]+512,t[0]:t[0]+512,3].astype('f4')/255; c=np.cumsum(np.cumsum(a,0),1); best=(0,0,0)
    for W_,H_ in ((110,240),(80,200),(60,140),(40,90)):
        q=(c[H_:,W_:]-c[:-H_,W_:]-c[H_:,:-W_]+c[:-H_,:-W_])/(W_*H_); i=np.unravel_index(q.argmax(),q.shape)
        if q[i]>.985: return (t[0]+i[1],t[1]+i[0],W_,H_)
    return (t[0]+i[1],t[1]+i[0],W_,H_)
def lock(C0,W0,out,win,wt,th=.42,sec=8,sd=0):
    C0=np.array(C0,float); n=len(C0); T=np.gradient(C0,axis=0); T/=np.linalg.norm(T,axis=1,keepdims=True)+1e-9; P=[];U=[];Ww=[]; r=np.random.RandomState(sd); u0=r.rand()*.5
    for k in range(n):
        o=np.array(out[k],float); o-=T[k]*(o@T[k]); o/=np.linalg.norm(o)+1e-9; x=np.cross(T[k],o)
        for j in range(sec+1): a=j/sec*2*np.pi; P.append(C0[k]+x*math.cos(a)*W0[k]+o*math.sin(a)*W0[k]*th); U.append([(win[0]+(u0+.5*abs(1-2*j/sec))*win[2])/2048,(win[1]+(.02+.96*k/(n-1))*win[3])/2048]); Ww.append(wt(k/(n-1)))
    return sheet(np.array(P),sec+1,n,np.array(U),np.array(Ww,'f4'),'hair')
def bw(**k): q=np.zeros(NB,'f4'); [q.__setitem__(RI[n],v) for n,v in k.items()]; return q
class Head: # polar map of the skull, to lay hair and hats on
    def __init__(s,V,w,ec,hs): s.c=ec+np.array([0,.25,-.78])*hs; s.hs=hs; q=V[body&(w[:,RI['head']]>.5)]-s.c; s.r=np.linalg.norm(q,axis=1); s.d=q/s.r[:,None]
    def dir(s,a,e): return np.array([math.sin(a)*math.cos(e),math.sin(e),math.cos(a)*math.cos(e)])
    def at(s,a,e,off=0.): d=s.dir(a,e); k=np.argsort(-(s.d@d))[:7]; return s.c+d*(np.median(s.r[k])+off*s.hs)
def fringe(H,win,style,sd):
    r=np.random.RandomState(sd); o=[]; hs=H.hs; n={'full':9,'part':8,'side':9,'see':8}[style]
    for k in range(n):
        u=k/(n-1)*2-1; a1=u*1.02+r.uniform(-.03,.03); a0=u*.55; e1=.06+r.uniform(-.03,.05)
        if style=='part': a0=(.06+.25*abs(u))*(1 if u>0 else -1); a1=(.42+.72*abs(u))*(1 if u>0 else -1); e1=.16-.55*(abs(u)**1.5)
        elif style=='side': a0=-.45+.35*u; a1=u*.95+.18; e1=.10+.10*u-.35*max(0,abs(u)-.6)
        elif style=='see': a1=u*.98; e1=.02+.10*(k%2)-.30*max(0,abs(u)-.7)
        if style!='part': e1-=.42*max(0,abs(u)-.72)/.28
        m=7; C0=[];O=[]
        for i in range(m): t=i/(m-1); a=a0+(a1-a0)*t**.8+.05*math.sin(t*3+k); e=1.12+(e1-1.12)*t; C0.append(H.at(a,e,.05+.10*math.sin(t*2.7)+.03*t)); O.append(H.dir(a,e))
        W0=[hs*q for q in (.16,.20,.215,.205,.175,.115,.012)]; o.append(lock(C0,W0,O,win,lambda t:bw(head=1),sd=sd*50+k))
    for s_ in (-1,1): # the two strands in front of the ears
        C0=[];O=[]
        for i in range(8): t=i/7; a=s_*(.98+.16*t); e=.75-1.75*t; q=H.at(a,max(e,-.55),.06+.05*t); q[1]-=max(0,-.55-e)*.9*hs; C0.append(q); O.append(H.dir(a,.0))
        o.append(lock(C0,[hs*q for q in (.15,.17,.165,.15,.14,.12,.08,.01)],O,win,lambda t:bw(head=1-.55*t,hair=.55*t),sd=sd*50+40+s_))
    return o
def mane(H,win,n,a0,a1,e0,e1,ln,sd,wv=.1,w_=.24,hk=.6): # back hair: locks from the crown downwards
    r=np.random.RandomState(sd); o=[]; hs=H.hs
    for k in range(n):
        u=k/(n-1); a=a0+(a1-a0)*u; C0=[];O=[]; l=ln*(1+r.uniform(-.06,.06)); m=9
        for i in range(m): t=i/(m-1); q=H.at(a+.06*math.sin(t*5+k),max(e0+(e1-e0)*min(1,t*2.0),e1),.08+.10*math.sin(min(1,t*2)*2.6)); d=max(0,t-.5)*2; q=q+np.array([math.sin(a)*wv*d,-l*d,math.cos(a)*wv*d+ -.10*d])*hs; q=q+np.array([math.cos(t*6+k),0,math.sin(t*6+k)])*.03*hs*d; C0.append(q); O.append(H.dir(a,.1))
        o.append(lock(C0,[hs*w_*q for q in (.5,.8,1,1.05,1,.95,.85,.6,.05)],O,win,lambda t:bw(head=1-hk*max(0,t-.3),hair=hk*max(0,t-.3)),sd=sd*50+k))
    return o
def tails(H,win,sd,az=1.95,el=.55,L=2.6): # two high bunches
    r=np.random.RandomState(sd); o=[]; hs=H.hs
    for s_ in (-1,1):
        b=H.at(s_*az,el,.10); d0=H.dir(s_*az,el)
        for k in range(8):
            f=k/8*6.283; C0=[];O=[]; l=L*r.uniform(.88,1.08)
            for i in range(9): t=i/8; rad=.30*math.sin(min(1,t*1.4)*2.6)+.04; q=b+d0*.55*hs*math.sin(min(t*2.2,1)*1.57)+np.array([math.cos(f)*rad+s_*.12*t+.06*math.sin(t*6+k),-l*max(0,t-.12)**1.15,math.sin(f)*rad*.9-.10*t])*hs; C0.append(q); O.append([math.cos(f),.1,math.sin(f)])
            o.append(lock(C0,[hs*q for q in (.10,.17,.21,.22,.21,.18,.14,.09,.01)],O,win,lambda t:bw(head=max(.15,1-t*1.1),hair=min(.85,t*1.1)),sd=sd*50+k+20*(s_+1)))
        o.append(solid('torus','head','sub',R=.22*hs,r=.07*hs,s=(1,1,1.3),R3=rot(0,s_*1.2),p=b+d0*.16*hs,seg=14))
    return o
def scalp2(V,w,ec,hs,win): # combed skull cap under the locks
    r=scalp(V,w,ec,hs,tile=AT0(),n=420,d=.045); q=r['P']-(ec+np.array([0,.9,-.8])*hs); a=np.arctan2(q[:,0],q[:,2]); rr=np.clip(-q[:,1]/hs*.45+.1+.3*np.hypot(q[:,0],q[:,2])/hs,0,1); u=np.abs(((a/np.pi*3)%2)-1); r['U']=np.stack([(win[0]+(.03+.94*u)*win[2])/2048,(win[1]+(.02+.9*rr)*win[3])/2048],1); return r
# ---- a drawn head: lofted from a front and a side profile, with the face painted on (tools/face.mjs)
def spl(xs,ys,x):
    xs,ys=np.array(xs,float),np.array(ys,float); h=np.diff(xs); d=np.diff(ys)/h; m=np.zeros(len(xs)); m[1:-1]=np.where(d[1:]*d[:-1]>0,2*d[1:]*d[:-1]/(d[1:]+d[:-1]+1e-9),0); m[0],m[-1]=d[0],d[-1]; i=np.clip(np.searchsorted(xs,x)-1,0,len(h)-1); t=(x-xs[i])/h[i]; return (2*t**3-3*t**2+1)*ys[i]+(t**3-2*t**2+t)*h[i]*m[i]+(-2*t**3+3*t**2)*ys[i+1]+(t**3-t**2)*h[i]*m[i+1]
YK=[-1.10,-1.06,-.97,-.82,-.62,-.40,-.15,.15,.45,.75,1.0,1.18,1.27]
WK=[.02,.14,.30,.47,.635,.745,.80,.83,.845,.79,.62,.36,.02]; FK=[-.09,-.02,.035,.045,.05,.075,.06,.075,.06,-.06,-.30,-.58,-.80]; BK=[-.16,-.30,-.48,-.74,-1.05,-1.33,-1.55,-1.70,-1.74,-1.64,-1.40,-1.10,-.82]
def skullpt(y,a): # y in head units from the eye line, a round the head (0 front)
    w,f,b=spl(YK,WK,y),spl(YK,FK,y),spl(YK,BK,y); cz=np.maximum(np.minimum(f-.02,-.62+.0*y),b+.02)*np.clip((y+1.15)/.5,0,1)+(f+b)/2*(1-np.clip((y+1.15)/.5,0,1)); S,C=np.sin(a),np.cos(a); e=2/2.35; x=w*np.sign(S)*np.abs(S)**e; z_=np.where(C>0,cz+(f-cz)*np.abs(C)**e,cz-(cz-b)*np.abs(C)**(2/2.1))
    fr=np.clip(C,0,1); g=lambda X,Y,sx,sy:np.exp(-((x-X)/sx)**2-((y-Y)/sy)**2)*fr; z_=z_+.105*g(0,-.43,.075,.115)+.035*g(0,-.25,.06,.16)-.035*(g(.35,-.02,.20,.17)+g(-.35,-.02,.20,.17))+.03*(g(.42,-.45,.22,.2)+g(-.42,-.45,.22,.2))+.018*g(0,-.70,.16,.06)-.02*g(0,-.83,.16,.05); return np.stack([x,y+0*x,z_],-1)
def sq(P): P=P.copy(); P[:,1]=np.where(P[:,1]<-.1,-.1+(P[:,1]+.1)*.84,P[:,1]); return P # a shorter chin
def ahead(ec,hs):
    ys=np.concatenate([np.linspace(-1.10,-.95,5)[:-1],np.linspace(-.95,.45,24)[:-1],np.linspace(.45,1.27,10)]); m=53; u=np.linspace(-1,1,m); th=np.pi*(np.sign(u)*(.62*np.abs(u)+.38*np.abs(u)**2.2)); P=np.concatenate([skullpt(np.full(m,y),th) for y in ys]); U=np.clip(np.stack([(P[:,0]+.9)/1.8,(.65-P[:,1])/1.8],1),.004,.996); P=sq(P)
    bk=np.tile(np.abs(th)>1.75,len(ys)); U[bk]=[.03,.45]; r=sheet(P*hs+ec,m,len(ys),U,np.tile(bw(head=1),(len(P),1)),'face'); c=P*hs+ec-(ec+np.array([0,-.1,-.75])*hs); c/=np.linalg.norm(c,axis=1,keepdims=True); N=r['N']*.45+c*.55; r['N']=N/np.linalg.norm(N,axis=1,keepdims=True); o=[r]
    for k in(-1,1):
        e=solid('ball','head','face',s=(.10*hs,.34*hs,.20*hs),R3=rot(.18,k*.35,-k*.10),p=ec+np.array([k*.80,-.14,-.70])*hs,sub=3); e['U'][:]=[.06,.45]; o.append(e)
    return o
def dense(ec,hs):
    H=Head.__new__(Head); H.hs=hs; H.c=ec+np.array([0,.20,-.80])*hs; P=sq(np.concatenate([skullpt(np.full(120,y),np.linspace(-np.pi,np.pi,120)) for y in np.linspace(-1.08,1.265,90)]))*hs+ec; q=P-H.c; H.r=np.linalg.norm(q,axis=1); H.d=q/H.r[:,None]; return H
def crv(C,n): # smooth curve through the points
    C=np.array(C,float); m=len(C)-1; o=[]
    for j in range(n): t=j/(n-1)*m; i=min(m-1,int(t)); f=t-i; A_,B_,C_,D_=[C[max(0,min(m,i+d))] for d in(-1,0,1,2)]; o.append(.5*(2*B_+(C_-A_)*f+(2*A_-5*B_+4*C_-D_)*f*f+(3*B_-A_-3*C_+D_)*f**3))
    return np.array(o)
def alock(C0,W0,out,wt,th=.40,n=13,sec=8,tw=0.): # one lock: a flat-backed blade that comes to a point
    C0,out=crv(C0,n),crv(out,n); W0=np.maximum(crv(np.array(W0,float)[:,None],n)[:,0],.004); T=np.gradient(C0,axis=0); T/=np.linalg.norm(T,axis=1,keepdims=True)+1e-9; P=[];U=[];Ww=[]
    for k in range(n):
        o=out[k]-T[k]*(out[k]@T[k]); o/=np.linalg.norm(o)+1e-9; x=np.cross(T[k],o); q=tw*k/(n-1); x,o=x*math.cos(q)+o*math.sin(q),o*math.cos(q)-x*math.sin(q)
        for j in range(sec+1): a=j/sec*2*np.pi; s_=math.sin(a); P.append(C0[k]+x*math.cos(a)*W0[k]+o*(s_*(1 if s_>0 else .45)*abs(s_)**.35)*W0[k]*th); U.append([j/sec,k/(n-1)]); Ww.append(wt(k/(n-1)))
    return sheet(np.array(P),sec+1,n,np.array(U),np.array(Ww,'f4'),'ahair')
def acap(H,front=.62,side=-.05,back=-.98,off=.055): # hair close to the skull, parted into soft ridges
    m=65; rows=12; P=[];U=[]
    for r in range(rows):
        for i in range(m): a=(i/(m-1)*2-1)*np.pi; c=math.cos(a); lo=front*max(0,c)**.8+side*(1-abs(c))+back*max(0,-c)**.7; e=1.57+(lo-1.57)*r/(rows-1); P.append(H.at(a,e,off+.02*math.cos(a*11)*math.sin(min(1,r/5)*1.57))); U.append([(i/(m-1)*6)%1,r/(rows-1)*.6])
    return sheet(np.array(P),m,rows,np.array(U),np.tile(bw(head=1),(m*rows,1)),'ahair',H.c)
def afringe(H,style,sd):
    r=np.random.RandomState(sd); hs=H.hs; o=[]; hw=lambda t:bw(head=1)
    L={'full':[(-.92,.02,.25),(-.66,.09,.27),(-.40,.03,.28),(-.13,.11,.27),(.14,.02,.29),(.41,.10,.27),(.67,.03,.27),(.93,.06,.25)],'part':[(-1.02,-.30,.27),(-.80,-.08,.28),(-.56,.10,.27),(-.34,.24,.22),(.30,.26,.20),(.55,.12,.27),(.80,-.06,.28),(1.02,-.28,.27)],
       'side':[(-.95,-.34,.28),(-.72,-.30,.30),(-.48,-.16,.31),(-.22,-.02,.30),(.08,.08,.28),(.38,.12,.27),(.68,.08,.26),(.94,.0,.25)],'see':[(-.95,-.02,.22),(-.70,.10,.22),(-.46,.03,.19),(-.18,.12,.16),(.10,.02,.18),(.40,.12,.19),(.68,.03,.22),(.95,.0,.22)]}[style]
    for k,(a1,e1,wd) in enumerate(L):
        a0={'full':a1*.35,'part':(.10 if a1>0 else -.06)+a1*.12,'side':.42+a1*.10,'see':a1*.35}[style]; C0=[];O=[]
        for i in range(8): t=i/7; a=a0+(a1-a0)*t**.72; e=1.18+(e1-1.18)*t; C0.append(H.at(a,e,.055+.14*math.sin(min(1,t*1.05)*2.75)+.035*(k%2)+.02*t)); O.append(H.dir(a,e))
        W0=[hs*wd*q for q in (.55,.80,.95,1.0,.95,.80,.52,.02)]; o.append(alock(C0,W0,O,hw,th=.34))
    for s_ in(-1,1): # the long pieces framing the face
        for a1,e2,wd,l in ((1.06,-.55,.24,.42),(1.34,-.50,.25,.20)):
            C0=[];O=[]
            for i in range(8): t=i/7; a=s_*(a1-.25*(1-t)); e=.95+(e2-.95)*min(1,t*1.25); q=H.at(a,e,.10+.07*math.sin(t*3)); q=q+np.array([s_*-.02,-max(0,t-.8)*5*l,.02])*hs*(t>.8); C0.append(q); O.append(H.dir(a,0))
            o.append(alock(C0,[hs*wd*q for q in(.6,.9,1,1,.95,.85,.6,.02)],O,lambda t:bw(head=1-.45*t,hair=.45*t),th=.36))
    return o
def amane(H,n,a0,a1,e0,e1,ln,sd,wv=.1,w_=.26,hk=.6,inw=0.,lay=2):
    r=np.random.RandomState(sd); o=[]; hs=H.hs
    for ly in range(lay):
        for k in range(n-ly):
            u=(k+.5*ly)/(n-1); a=a0+(a1-a0)*u; l=ln*(1+r.uniform(-.07,.07))*(1-.10*ly); C0=[];O=[]
            for i in range(9):
                t=i/8; d=max(0,t-.45)/.55; q=H.at(a+.05*math.sin(t*4+k),e0+(e1-e0)*min(1,t*2.1),.07+.05*ly+.10*math.sin(min(1,t*2)*2.6)); s_=math.sin(d*2.2+.2)*wv-inw*max(0,d-.45)**1.5; q=q+np.array([math.sin(a)*s_,-l*d,math.cos(a)*s_-.06*d])*hs+np.array([math.cos(d*5+k),0,math.sin(d*5+k)])*.035*hs*d; C0.append(q); O.append(H.dir(a,.1))
            o.append(alock(C0,[hs*w_*q for q in(.55,.85,1,1.05,1.05,1,.9,.62,.02)],O,lambda t:bw(head=1-hk*max(0,t-.3)/.7,hair=hk*max(0,t-.3)/.7),th=.36,n=17))
    return o
def atail(H,sd,az,el,L,n=9,rad=.34,tie='sub',back_=.5): # a gathered tail
    r=np.random.RandomState(sd); hs=H.hs; b=H.at(az,el,.10); d0=H.dir(az,el); o=[]
    for k in range(n):
        f=k/n*6.283; C0=[];O=[]; l=L*r.uniform(.86,1.08)
        for i in range(9): t=i/8; q_=rad*math.sin(min(1,t*1.35+.05)*2.7)+.05; q=b+d0*back_*hs*math.sin(min(t*2.3,1)*1.57)+np.array([math.cos(f)*q_+math.sin(az)*.16*t+.05*math.sin(t*6+k),.16*math.sin(min(1,t*4)*3.14)-l*max(0,t-.10)**1.2,math.sin(f)*q_-.10*t])*hs; C0.append(q); O.append([math.cos(f),.1,math.sin(f)])
        o.append(alock(C0,[hs*q for q in(.09,.18,.23,.25,.25,.22,.18,.11,.01)],O,lambda t:bw(head=max(.12,1-t*1.1),hair=min(.88,t*1.1)),th=.5,n=17,tw=.5*(k%3-1)))
    o.append(solid('torus','head',tie,R=.20*hs,r=.07*hs,s=(1,1,1.3),R3=np.stack([(lambda x:x/np.linalg.norm(x))(np.cross([0,1,0],d0)),np.cross(d0,(lambda x:x/np.linalg.norm(x))(np.cross([0,1,0],d0))),d0],1),p=b+d0*.14*hs,seg=14)); return o
AT0=lambda:(0,0,512)
def idol(name,hair,face,sleeve='long',sk=2.5,bow=1,leg='boot',hh=1.0,htri=2600,extra=None,fr='full',cloth_=0,back=None):
    if ONLY and name not in ONLY: return
    AT=ATL['idol']; p,J,R=base('female',.0,.05,-.32,{**FACE,**face},1.24,1.04,parts=('eye','brow','lash','teeth'),tweak=lambda v:tall(v,hh)); sd=sum(map(ord,name))
    V,w,mo,org=bodyparts(R); hs=1.24; px,ny=J['pelvis'][1],J['neck_01'][1]; BFb=[f for f in BF if all(body[x[0]] for x in f)]; ec=(J['eye_l']+J['eye_r'])/2+np.array([0,.02,.10]); P=[]; AH=hs*1.05; H=dense(ec,AH)
    armw=lambda q:q[[RI[f'{b}_{s}'] for s in 'lr' for b in('upperarm','lowerarm','hand')]].sum()
    def armfr(c): s='l' if c[0]>0 else 'r'; a,b,d=J['upperarm_'+s],J['lowerarm_'+s],J['hand_'+s]; e=(d-a)/np.linalg.norm(d-a); return (c-a)@e/np.linalg.norm(d-a)
    y1=ny+.20; y0=px+.85; end={'long':.95,'short':.10,'mid':.60}[sleeve]
    torso=lambda c,q:armw(q)<=.55 and px-1.5<c[1]<ny-.05 and q[RI['head']]<.3; arm=lambda c,q:armw(q)>.35 and .17<armfr(c)<end; boot=lambda c,q:c[1]<(J['calf_l'][1]+(.5 if leg=='long' else -1.0 if leg=='boot' else -2.5))
    hw=w[:,RI['head']]+w[:,RI['neck_01']]; vis=[f for f in BFb if not((lambda c,q:torso(c,q) or (armw(q)>.3 and armfr(c)<.16) or (arm(c,q) and sleeve!='short') or boot(c,q))(cen(V,f),w[f[0][0]]))]; hd=[f for f in vis if hw[f[0][0]]>.5]; bd=[f for f in vis if hw[f[0][0]]<=.5]; M={k:mo[s] for k,s in (('open','open'),('smile','smile'),('blink','close'),('brow','browUp'))}
    P+=ahead(ec,AH); P.append(z(decim(V,bd,uvt(SKIN1,BT),w,1500),'skin'))
    P+=bodice(J,V,w,AT.k['bod%d'%cloth_],y0,y1)
    if sleeve!='short': P+=zoneclip(V,w,J,BFb,arm,.17,620,'main',smooth=5)
    P+=zoneclip(V,w,J,BFb,boot,.13,560,'boot',smooth=2)
    P.append(solid('torus',{'neck_01':.5,'spine_03':.5},'sub' if cloth_ else 'white',R=.66,r=.10,s=(1,.90,2.6),R3=rot(1.57-.34),p=J['neck_01']+[0,.02,.06],seg=22)); P.append(solid('torus',{'neck_01':.5,'spine_03':.5},'trim',R=.68,r=.035,s=(1,.90,1.5),R3=rot(1.57-.34),p=J['neck_01']+[0,.26,.13],seg=22))
    P+=skirt2(J,V,w,AT.k['ski%d'%cloth_],sk,1.12,px+1.02); P+=skirt2(J,V,w,AT.k['ski1'],sk+.20,1.0,px+1.0,lay=-.05,sw=.9)
    for q in P[-1:]: q['z'][:]=Z['white']
    cz=J['pelvis'][2]; th,RR=hull(V,w,np.array([px+.9,px+1.0,px+1.1]),cz,40,off=.17); nb=[]
    for r in range(5): nb+=[[math.sin(t)*(RR[1,i]+(.0 if r in(0,4) else .05)),px+.86+r*.075,cz+math.cos(t)*(RR[1,i]+(.0 if r in(0,4) else .05))] for i,t in enumerate(th)]
    P.append(sheet(np.array(nb),len(th),5,np.full((len(nb),2),.5),np.tile(bw(pelvis=.6,spine_01=.4),(len(nb),1)),'sub',np.array([0,px+1,cz]))); P.append(solid('box',{'pelvis':.6,'spine_01':.4},'trim',s=(.34,.30,.10),p=[0,px+1.01,cz+RR[1,20]+.06],bevel=.04))
    for s in 'lr':
        k=1 if s=='l' else -1; a=J['upperarm_'+s]; h=J['hand_'+s]; lo=J['lowerarm_'+s]; f=J['foot_'+s]; d=(h-lo)/np.linalg.norm(h-lo); ua=(lo-a)/np.linalg.norm(lo-a)
        P.append(solid('ball',{'clavicle_'+s:.35,'upperarm_'+s:.65},'main',s=(1.32,1.42,1.38),R3=rot(0,0,-k*.3),p=a+ua*.34+[0,.14,0],sub=3)); cu=lo+(h-lo)*(.86 if sleeve!='mid' else .05)
        ax=rot(0,0,0); x=np.cross([0,0,1],d); x/=np.linalg.norm(x); ax=np.stack([x,np.cross(d,x),d],1); ax2=np.cross([0,0,1],ua); ax2/=np.linalg.norm(ax2); ax2=np.stack([ax2,np.cross(ua,ax2),ua],1)
        P.append(solid('torus','upperarm_'+s,'trim',R=.50,r=.06,s=(1,1,1.3),R3=ax2,p=a+ua*.95,seg=16)); b0='lowerarm_'+s
        P.append(solid('torus',b0,'white',R=.37 if sleeve!='mid' else .46,r=.11,s=(1,1,1.6),R3=ax,p=cu,seg=16)); P.append(solid('torus',b0,'trim',R=.39 if sleeve!='mid' else .48,r=.05,s=(1,1,1.3),R3=ax,p=cu-d*.20,seg=16))
        P.append(solid('box',{'foot_'+s:.5,'ball_'+s:.5},'white',s=(.84,.30,2.05),p=[f[0]*1.04,.06,f[2]+.52],bevel=.12)); P.append(solid('ball',{'foot_'+s:.4,'ball_'+s:.6},'boot',s=(.92,.74,1.7),p=[f[0]*1.05,.28,f[2]+.80])); P.append(solid('torus','calf_'+s,'trim',R=.50 if leg!='short' else .36,r=.05,s=(1,1,1.4),R3=rot(1.57),p=[J['calf_'+s][0]*(1 if leg!='short' else 1.0),J['calf_l'][1]+(.5 if leg=='long' else -1.0 if leg=='boot' else -2.5),J['calf_'+s][2]-(.05 if leg!='short' else .28)],seg=16))
    for c0,sz,bn in ((J['neck_01']+[0,-.46,1.10],.80,'spine_03'),(J['pelvis']+[0,1.02,-1.30],1.05,'pelvis')):
        for k in(-1,1): P.append(solid('ball',bn,'sub' if bn=='pelvis' else 'main',s=(1.0*sz,.66*sz,.34*sz),R3=rot(0,0,k*.28),p=c0+[k*.44*sz,0,0])); P.append(solid('box',{'skirt':1} if bn=='pelvis' else bn,'sub' if bn=='pelvis' else 'main',s=(.34*sz,(1.7 if bn=='pelvis' else 1.0)*sz,.05),R3=rot(.22 if bn=='pelvis' else -.05,0,k*.20),p=c0+[k*.22*sz,(-.95 if bn=='pelvis' else -.60)*sz,-.14*sz if bn=='pelvis' else -.02]))
        P.append(solid('ball',bn,'trim',s=(.28*sz,)*3,p=c0+[0,0,.10*sz]))
    P.append(acap(H)); P+=afringe(H,fr,sd)
    if back: P+=back(H,sd)
    nk=J['neck_01']; P.append(along(nk+[0,-.35,-.04],ec+np.array([0,-.55,-.86])*AH,.80,{'neck_01':.7,'head':.3},'face',16,r2=.44)); P[-1]['U'][:]=[.02,.50]
    # wireless microphone in the right hand
    h=J['hand_r']; d=J['lowerarm_r']-h; d/=np.linalg.norm(d); g=h-d*.72+np.array([0,-.05,.18]); P.append(along(g+[0,0,-.70],g+[0,0,.78],.26,'hand_r','metal',10,r2=.62)); P.append(solid('ball','hand_r','metal',s=(.42,.42,.46),p=g+[0,0,.90])); P.append(along(g+[0,0,.60],g+[0,0,.74],.37,'hand_r','trim',10))
    if extra: P+=extra(H,AH,ec)
    pack(name,P,J,p['h'])
def tall(v,k): # longer legs, as in every poster ever printed
    v=v.copy(); hip=cube(v,'joint-pelvis')[1]; lo=v[:,1]<hip; v[lo,1]=hip+(v[lo,1]-hip)*1.10*k; up=~lo; v[up,1]=hip+(v[up,1]-hip)*k; return v
# the hair assets are fitted on the final body, before the origin moves: keep that copy
_person=person
def person(*a,**k):
    r=_person(*a,**k); s=next(x for x in RAW if x['mat']=='skin'); s['V0']=s['V']; return r
def fit0(h): pass
ER=.182
FACE={'eyes/*eye-scale-incr':1.75,'eyes/*eye-height1-incr':.1,'eyes/*eye-height2-incr':.25,'eyes/*eye-height3-incr':.25,'eyes/*eye-trans-down':.35,'eyes/*eye-eyefold-up':.3,'head/head-age-decr':.45,'head/head-oval':.3,'head/head-scale-horiz-decr':.35,'chin/chin-triangle':1.0,'chin/chin-height-decr':.45,'chin/chin-width-decr':.8,'chin/chin-jaw-drop-decr':.4,'chin/chin-prominent-decr':.3,'cheek/*cheek-volume-incr':.25,'cheek/*cheek-bones-decr':.4,'nose/nose-scale-horiz-decr':.75,'nose/nose-scale-vert-decr':.35,'nose/nose-volume-decr':.5,'nose/nose-hump-decr':.5,'nose/nose-point-up':.35,'nose/nose-flaring-decr':.6,'nose/nose-scale-depth-decr':.3,'mouth/mouth-scale-horiz-decr':.35,'mouth/mouth-angles-up':.5,'mouth/mouth-upperlip-volume-incr':.3,'mouth/mouth-lowerlip-volume-incr':.35}
FACE={k:v for k,v in FACE.items() if all(os.path.exists(f'{D}/targets/{k.replace("*",s)}.target.gz') for s in (('l-','r-') if '/*' in k else ('',)))}; print('face targets',list(FACE))
def skinim(n,gain=(1.05,1.0,.97),makeup=0):
    d=f'{A}/skins/{n}'; f=next(f for f in sorted(os.listdir(d)) if f.endswith('.png') and 'normal' not in f); im=Image.open(f'{d}/{f}').convert('RGB').resize((1024,1024),Image.LANCZOS); a=np.asarray(im,'f4')/255; 
    if makeup: b=np.asarray(im.filter(ImageFilter.GaussianBlur(3)),'f4')/255; a=b*.65+a*.35; a=np.clip((a-.5)*.80+.68,0,1)
    return Image.fromarray((np.clip(a*np.array(gain),0,1)*255).astype('u1'))
def lace(im,y,c,n,r,fill): # scalloped edge
    d=ImageDraw.Draw(im); [d.ellipse([x*1024/n-r,y-r,x*1024/n+r,y+r],fill=fill) for x in range(n+1)]
GOLDC=(232,178,74)
def starp(d,x,y,r,fill,w=None): d.polygon([(x+math.sin(i*math.pi/5)*(r if i%2==0 else r*.44),y-math.cos(i*math.pi/5)*(r if i%2==0 else r*.44)) for i in range(10)],fill=fill)
def shade(im,am): a=np.asarray(im,'f4')/255; yy,xx=np.mgrid[0:1024,0:1024]/1024; f=.90+.10*np.sin(xx*2*np.pi*9+np.sin(yy*9)*.8)*(1-np.abs(yy-.4)); a[...,:3]*=(f**am)[...,None]; return Image.fromarray((np.clip(a,0,1)*255).astype('u1'))
def bodtile(v): # u: round the body, front in the middle; top of the picture = neck. alpha 255: main colour, 128: second colour, 0: as painted
    im=Image.new('RGBA',(1024,1024),(255,255,255,255)); d=ImageDraw.Draw(im); W_=(250,248,246,70); G=GOLDC+(70,); S2=(255,255,255,142)
    if v==0: # double-breasted stage jacket over a frilled blouse
        d.polygon([(430,0),(594,0),(566,620),(536,1024),(488,1024),(458,620)],fill=W_); [d.line([(512+k*18,60),(512+k*9,1000)],fill=(214,210,214,70),width=5) for k in range(-3,4)]
        for sx in(-1,1): d.polygon([(512+sx*78,0),(512+sx*190,0),(512+sx*176,300),(512+sx*120,470),(512+sx*58,600)],fill=S2); d.line([(512+sx*190,0),(512+sx*176,300),(512+sx*120,470),(512+sx*58,600),(512+sx*26,1024)],fill=G,width=13,joint='curve'); [d.ellipse([512+sx*(150-k*17)-19,560+k*112-19,512+sx*(150-k*17)+19,560+k*112+19],fill=G) for k in range(4)]; [d.line([(512+sx*(150-k*17),560+k*112),(512+sx*(66-k*10),548+k*112)],fill=G,width=8) for k in range(4)]; d.line([(512+sx*300,0),(512+sx*275,1024)],fill=(190,190,190,255),width=4)
    else: # halter front with a sash and stars
        d.polygon([(390,0),(634,0),(600,400),(512,540),(424,400)],fill=S2); d.line([(390,0),(424,400),(512,540),(600,400),(634,0)],fill=G,width=14,joint='curve'); d.polygon([(484,0),(540,0),(526,530),(498,530)],fill=W_); [d.ellipse([500,y-12,524,y+12],fill=G) for y in range(70,540,90)]
        d.polygon([(180,1024),(180,860),(512,650),(844,860),(844,1024)],fill=W_); d.line([(180,860),(512,650),(844,860)],fill=G,width=12); [starp(d,x,y,24,G) for x,y in((300,900),(400,850),(512,800),(624,850),(724,900))]
    for x in(0,1024): starp(d,x,330,120,S2); starp(d,x,330,86,G)
    d.rectangle([0,976,1024,1024],fill=G); d.rectangle([0,0,1024,14],fill=G); return shade(im,1)
def skitile(v): # top of the picture = waist
    im=Image.new('RGBA',(1024,1024),(255,255,255,255)); d=ImageDraw.Draw(im); G=GOLDC+(70,); S2=(255,255,255,142); W_=(250,248,246,70)
    if v==0: d.rectangle([0,800,1024,930],fill=S2); d.rectangle([0,782,1024,802],fill=G); d.rectangle([0,930,1024,948],fill=G); [starp(d,32+k*64,866,26,G) for k in range(16)]; d.rectangle([0,980,1024,1024],fill=W_)
    else: [d.polygon([(k*128,1024),(k*128+64,420),(k*128+128,1024)],fill=S2) for k in range(8)]; [d.line([(k*128,1024),(k*128+64,420),(k*128+128,1024)],fill=G,width=10) for k in range(8)]; d.rectangle([0,984,1024,1024],fill=G)
    a=np.asarray(im,'f4').copy(); xx=np.arange(1024)/1024; f=.84+.16*np.cos(xx*2*np.pi*16); yy=np.arange(1024)/1024; a[...,:3]*=(1-(1-f[None])*np.clip(yy[:,None]*1.4,0,1))[...,None]; return Image.fromarray(np.clip(a,0,255).astype('u1'))
I1=Atlas('idol')
def makeup(im): # blush, lips and a little shadow, put where this mesh has them
    p,J,R=base('female',.0,.05,-.32,FACE,1.24,1.04,parts=('eye',)); V=R['skin']['V']; hs=1.24; ec=(J['eye_l']+J['eye_r'])/2; vt={}; [vt.setdefault(x[0],x[1]) for f in BF for x in f if body[x[0]]]; ids=np.array(list(vt)); 
    def uvat(q): fr=ids[V[ids][:,2]>ec[2]-.6]; i=fr[np.argmin(((V[fr]-q)[:,:2]**2).sum(1))]; u=BT[vt[i]]; return u[0]*1024,(1-u[1])*1024
    a=np.asarray(im.convert('RGB'),'f4')/255; yy,xx=np.mgrid[0:1024,0:1024]; sc=abs(uvat(ec+np.array([.5,0,0]))[0]-uvat(ec-np.array([.5,0,0]))[0])
    def dab(q,rx,ry,c,k): x,y=uvat(ec+np.array(q)*hs); m=np.exp(-(((xx-x)/(rx*sc))**2+((yy-y)/(ry*sc))**2))*k; a[:]=a*(1-m[...,None]*(1-np.array(c)))
    for s_ in(-1,1): dab([s_*.50,-.46,0],.24,.16,(1.,.66,.68),.62); dab([s_*.32,.10,0],.26,.11,(.98,.74,.74),.5)
    dab([0,-.84,0],.20,.075,(.98,.52,.58),.85); return Image.fromarray((np.clip(a,0,1)*255).astype('u1'))
SKIN1=I1.big(makeup(skinim('young_asian_female',(1.03,.985,.955),1))); IDH=['ponytail01','long01','bob02','braid01']
for h in IDH: I1.add(h,hairtex(h))
for v in(0,1): I1.add('bod%d'%v,bodtile(v)); I1.add('ski%d'%v,skitile(v))
EYE=I1.add('eye',eyetile()); EYE=(EYE[0],EYE[1],512); LASH=I1.add('lash',bleed(atex('eyelashes/eyelashes01'))); BROW=I1.add('brow',bleed(atex('eyebrows/eyebrow001')))
def ribbon(H,hs,ec): c=H.at(3.14,.98,.30); return [solid('ball','head','sub',s=(.80,.56,.26),R3=rot(0,0,k*.42),p=c+[k*.40,.08,0]) for k in(-1,1)]+[solid('ball','head','trim',s=(.26,.26,.26),p=c+[0,.03,.08])]
def pin(H,hs,ec): c=H.at(-1.0,.55,.20); d=H.dir(-1.0,.35); x=np.cross([0,1,0],d); x/=np.linalg.norm(x); R3=np.stack([x,np.cross(d,x),d],1); return [solid('cyl','head','trim',s=(.46,.46,.10),R3=R3,p=c,seg=5),solid('ball','head','sub',s=(.22,.22,.18),p=c+d*.06)]
def flower(H,hs,ec): c=H.at(1.05,.62,.20); d=H.dir(1.05,.45); x=np.cross([0,1,0],d); x/=np.linalg.norm(x); y=np.cross(d,x); return [solid('ball','head','white',s=(.34,.34,.16),R3=np.stack([x,y,d],1),p=c+(x*math.cos(k*1.257)+y*math.sin(k*1.257))*.22) for k in range(5)]+[solid('ball','head','trim',s=(.18,.18,.18),p=c+d*.08)]
def phones(H,hs,ec): a=[H.at(k*1.62,.02,.14) for k in(-1,1)]; top=H.at(0,1.5,.16); c=(a[0]+a[1])/2; return [solid('torus','head','trim',R=1.,r=.055,s=(abs(a[1][0]-a[0][0])/2,top[1]-c[1],1.4),seg=20,arc=np.pi,p=c)]+[solid('cyl','head','sub',s=(.60*hs,.60*hs,.26*hs),R3=rot(0,1.57),p=q,seg=16) for q in a]
if 1:
    idol('akari','ponytail01',{},'long',2.25,extra=ribbon,fr='full',cloth_=0,back=lambda H,sd:amane(H,11,1.35,4.93,.9,-.55,.10,sd,w_=.26,hk=.15,lay=1)+atail(H,sd,3.14,.72,2.5,10,.36)); idol('mio','long01',{},'long',2.55,leg='long',hh=1.045,extra=pin,fr='part',cloth_=0,back=lambda H,sd:amane(H,15,1.25,5.03,1.15,-.5,3.0,sd,wv=.06,w_=.27,hk=.75))
    idol('kogane','ponytail01',{},'short',2.1,leg='boot',hh=.955,fr='see',cloth_=1,back=lambda H,sd:amane(H,11,1.35,4.93,.9,-.60,.05,sd,w_=.26,hk=.1,lay=1)+atail(H,sd,1.95,.58,2.7,8,.36)+atail(H,sd+1,-1.95,.58,2.7,8,.36)); idol('wakaba','bob02',{},'mid',2.5,leg='short',hh=.975,extra=flower,fr='full',cloth_=1,back=lambda H,sd:amane(H,15,1.20,5.08,1.15,-.42,.62,sd,wv=.16,w_=.27,hk=.25,inw=.5))
    idol('shion','braid01',{},'long',2.1,leg='long',hh=1.02,extra=phones,fr='side',cloth_=0,back=lambda H,sd:amane(H,15,1.20,5.08,1.15,-.45,1.15,sd,wv=.20,w_=.26,hk=.45,inw=.25))
# ================= the hero and the fans, seen mostly from behind
C=Atlas('crowd'); SKF=C.add('sf',skinim('young_asian_female')); SKM=C.add('sm',skinim('young_asian_male',(1.0,.96,.92)))
for h in ('long01','ponytail01','bob01','braid01','short01','short04','short03'): C.add(h,hairtex(h))
def tint(d,f=None): # keep the folds, drop the colour; alpha = where the wearer's colour goes
    a=np.asarray(atex('clothes/'+d).resize((512,512),Image.LANCZOS),'f4')/255; o,m=f(a); return C.add(d,Image.fromarray((np.clip(o[...,:3],0,1)*255).astype('u1')),Image.fromarray((np.clip(m,0,1)*255).astype('u1')))
yy,xx=np.mgrid[0:512,0:512]
def tee(a): b=(a[...,2]-a[...,0]>.16)&(lum(a)[...,0]>.14)&(yy<215); o=(a[...,0]>.55)&(a[...,2]<.5)&(yy<215); l=lum(a); m=b|o|(yy<205); return np.where(m[...,None],np.clip(np.where(o[...,None],.62,.42+l*1.1),0,1),a[...,:3]*np.array([.55,.60,.74])),m.astype('f4')
def allt(a): l=lum(a); return np.repeat(np.clip(.30+l*1.15,0,1),3,-1),np.ones(a.shape[:2])
def suitc(a): l=lum(a); s=a[...,:3].max(-1)-a[...,:3].min(-1); wh=l[...,0]>.62; tie=s>.25; m=(~wh)&(~tie); return np.where(m[...,None],np.clip(.34+l*1.5,0,1),a[...,:3]),m.astype('f4')
T={'male_casualsuit04':tint('male_casualsuit04',tee),'male_casualsuit05':tint('male_casualsuit05',allt),'male_elegantsuit01':tint('male_elegantsuit01',suitc),'female_casualsuit01':tint('female_casualsuit01',tee),'female_casualsuit02':tint('female_casualsuit02',tee),'male_casualsuit02':tint('male_casualsuit02',tee)}
def fan(name,g,old,mus,wt,suit,hair,bud,hh=1.,extra=None,hs=1.10,hand=1.10,shoes='clothes/shoes04',only=None):
    if ONLY and name not in ONLY: return
    p,J,R=base(g,old,mus,wt,dict(face0),hs,hand,suit='clothes/'+suit,shoes=shoes,parts=('suit','shoe'),morphs=False,tweak=lambda v:tall(v,hh)); V,w,_,_=bodyparts(R); ec=(J['eye_l']+J['eye_r'])/2; BFb=[f for f in BF if all(body[x[0]] for x in f)]; hw=w[:,RI['head']]+w[:,RI['neck_01']]; sk=SKF if g=='female' else SKM; P=[]
    hd=[f for f in BFb if hw[f[0][0]]>.5]; arm=[f for f in BFb if w[f[0][0]][[RI[f'{b}_{s}'] for s in 'lr' for b in('lowerarm','hand')]].sum()>.35 or (w[f[0][0]][[RI['upperarm_l'],RI['upperarm_r']]].sum()>.5 and 'elegant' not in suit)]; lg=[f for f in BFb if w[f[0][0]][[RI['calf_l'],RI['calf_r'],RI['thigh_l'],RI['thigh_r']]].sum()>.5] if suit=='female_casualsuit02' else []
    P.append(z(decim(V,hd,uvt(sk,BT),w,bud[0]),'skin')); P.append(z(decim(V,arm,uvt(sk,BT),w,bud[1]),'skin')); lg and P.append(z(decim(V,lg,uvt(sk,BT),w,bud[1]//2),'skin'))
    r=R['suit']; q=z(decim(r['V']+normals(r['V'],r['F'])*.03,r['F'],uvt(T[suit],r['T']),to_rb(r['w']),bud[2]),'tint'); P.append(q); r=R['shoe']; P.append(z(decim(r['V'],r['F'],np.full((len(r['T']),2),.5),to_rb(r['w']),bud[3]),'boot'))
    # the printed back of the tour shirt: a slightly raised copy of the shoulder-blade area with its own flat uv
    if suit!='male_elegantsuit01' and bud[4]:
        r=R['suit']; rw=to_rb(r['w']); y0,y1=J['pelvis'][1]+1.1,J['neck_01'][1]-.55; X=1.30*(1+.25*max(0,wt)); f=[q for q in r['F'] if (lambda c:c[2]<J['spine_02'][2]+.05 and y0<c[1]<y1 and abs(c[0])<X)(cen(r['V'],q))]; nr=normals(r['V'],f); u=np.stack([.5-r['V'][:,0]/(2*X),(r['V'][:,1]-y0)/(y1-y0)],1); U=np.zeros((len(r['T']),2))
        f2=[[(x[0],x[0]) for x in q] for q in f]; P.append(z(decim(r['V']+nr*.055,f2,np.clip(np.stack([u[:,0],1-u[:,1]],1),0,1),rw,bud[4]),'back'))
    P.append(scalp(V,w,ec,hs,tile=C.k[hair],n=max(60,bud[0]//4))); P.append(hairfit(hair,V,w,J,hs,bud[5],C.k[hair]))
    if extra: P+=extra(J,V,w,ec,hs)
    pack(name,P,J,p['h'])
def towel(J,V,w,ec,hs): # around the neck, ends hanging in front
    n=J['neck_01']; o=[solid('torus','spine_03','sub',R=.86,r=.20,s=(1.,.95,1.9),R3=rot(1.57-.30),p=n+[0,-.22,-.02],seg=18)]
    return o+[solid('box','spine_03','sub',s=(.62,2.6,.18),R3=rot(-.05,0,k*.05),p=n+[k*.66,-1.55,1.02],bevel=.07) for k in(-1,1)]
def band(J,V,w,ec,hs): return [solid('torus','head','sub',s=(1.*hs,1.2*hs,1.6*hs),R=.86,r=.10,seg=18,m=5,R3=rot(1.57-.12),p=ec+[0,.55*hs,-.62*hs])]+[solid('box','head','sub',s=(.24,1.0,.05),R3=rot(.35,0,k*.25),p=ec+[k*.16,.10*hs,-1.85*hs]) for k in(-1,1)]
def happi(J,V,w,ec,hs): px,ny=J['pelvis'][1],J['neck_01'][1]; BFb=[f for f in BF if all(body[x[0]] for x in f)]; return zoneclip(V,w,J,BFb,lambda c,q:px-1.9<c[1]<ny-.2 and not(c[2]>.3 and abs(c[0])<.5) or (q[[RI['upperarm_l'],RI['upperarm_r']]].sum()>.5),.34,420,'main','sub')+band(J,V,w,ec,hs)
def cap(J,V,w,ec,hs): return [solid('ball','head','sub',s=(1.98*hs,1.25*hs,2.3*hs),p=ec+[0,.72*hs,-.62*hs],sub=2),solid('ball','head','sub',s=(1.5*hs,.12*hs,1.1*hs),p=ec+[0,.68*hs,.62*hs],sub=2)]
HI=(900,1300,2000,420,260,2200); MI=(260,420,720,120,70,650); LO=(60,110,130,0,0,90)
fan('ore','male',.05,.05,-.1,'male_casualsuit04','short01',HI,1.0); fan('orek','female',.0,0,-.15,'female_casualsuit01','ponytail01',HI,.98)
fan('m1','male',.1,0,0,'male_casualsuit04','short04',MI,1.02); fan('m2','male',.15,.1,-.3,'male_casualsuit05','short01',MI,1.10); fan('m3','male',.3,0,.95,'male_casualsuit04','short03',MI,1.0,extra=towel); fan('m4','male',.4,0,.1,'male_elegantsuit01','short04',MI,1.0); fan('m5','male',.5,0,.5,'male_casualsuit02','short03',MI,.98,extra=happi)
fan('f1','female',.0,0,-.3,'female_casualsuit01','long01',MI,1.0,extra=towel); fan('f2','female',.1,0,0,'female_casualsuit02','bob01',MI,.97); fan('f3','female',.0,0,-.2,'female_casualsuit01','ponytail01',MI,1.02); fan('f4','female',.45,0,.4,'female_casualsuit01','braid01',MI,.95,extra=towel)
def ghost(name,g,wt,hh,hair): # far rows: a silhouette is all that is left
    if ONLY and name not in ONLY: return
    p,J,R=base(g,.1,0,wt,{},1.12,1.2,suit='clothes/male_casualsuit04' if g=='male' else 'clothes/female_casualsuit01',parts=('suit',),morphs=False,tweak=lambda v:tall(v,hh)); V,w,_,_=bodyparts(R); ec=(J['eye_l']+J['eye_r'])/2; F=[f for f in BF if all(body[x[0]] for x in f) and cen(V,f)[1]>J['pelvis'][1]-1.5]; V2=V+normals(V,F)*np.where(w[:,RI['head']]>.5,.02,.10)[:,None]; P=[z(decim(V2,F,np.full((len(BT),2),.5),w,230),'main'),hairfit(hair,V,w,J,1.12,60,C.k[hair])]; P[1]['z'][:]=Z['dark']; pack(name,P,J,p['h'])
ghost('g1','male',0,1.,'short04'); ghost('g2','female',-.1,.98,'long01')
suf='_part' if ONLY else ''
for n,a in ATL.items(): Image.fromarray(a.im).save(f'{OUT}/tex/{n}{suf}.png')
open(f'{OUT}/data/cast{suf}.bin','wb').write(bytes(buf)); json.dump(dict(bones=RB,list=OUTP),open(f'{OUT}/data/cast{suf}.json','w'),separators=(',',':')); print('KB',len(buf)//1024)
