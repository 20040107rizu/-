# The running crowd: MakeHuman (CC0) bodies turned into big-headed figurines, about a thousand triangles each, all painted from one atlas.
# usage: venv-bpy python crowd.py <mpfb data> <system assets> <out dir>   -> crowd.json (+ base64 geometry) and crowd.webp (alpha = where the clothes may be tinted)
import sys,os,json,base64,math; import numpy as np; from PIL import Image,ImageFilter,ImageDraw; import bpy
HERE=os.path.dirname(os.path.abspath(__file__)); OUT=sys.argv[3]; ONLY=sys.argv[4].split(',') if len(sys.argv)>4 else None
src=open(HERE+'/mh.py').read(); exec(compile(src,'mh.py','exec'))
RAW=[]
def mesh(name,mat,V,T,F,w,morph,origin,keep=None,rigid=False):
    if keep is not None: F=[f for f in F if all(keep[x[0]] for x in f)]
    RAW.append(dict(mat=mat,V=np.asarray(V)-origin,T=np.asarray(T),F=F,w=w)); return dict(mat=mat,nv=0,name=name,idx=[0,0])
RB=['root','pelvis','spine_01','spine_02','spine_03','neck_01','head']+[f'{b}_{s}' for s in 'lr' for b in('clavicle','upperarm','lowerarm','hand','thigh','calf','foot','ball')]+['wheel_f','wheel_b','crank']; RI={n:i for i,n in enumerate(RB)}
def to_rb(w):
    r=np.zeros((len(w),len(RB)),'f4')
    for i,n in enumerate(BONES):
        m=n
        while m not in RI: m=RIG[m]['parent'] if m in RIG else 'head'
        r[:,RI[m]]+=w[:,i]
    return r/(r.sum(1,keepdims=True)+1e-9)
# ---- atlas: 8x8 tiles of 256; the last tile is a palette of flat colours
AT=2048; TS=256; atlas=np.zeros((AT,AT,4),'u1'); tiles=0; PAL={}
def tile(im,mask=None):
    global tiles
    i=tiles; tiles+=1; im=im.convert('RGB').resize((TS,TS),Image.LANCZOS); m=np.zeros((TS,TS),'u1') if mask is None else np.asarray(mask.convert('L').resize((TS,TS)),'u1'); y,x=divmod(i,8); atlas[y*TS:(y+1)*TS,x*TS:(x+1)*TS,:3]=np.asarray(im); atlas[y*TS:(y+1)*TS,x*TS:(x+1)*TS,3]=m; return i
def uvt(i,T): y,x=divmod(i,8); T=np.clip(T,.004,.996); return np.stack([(x+T[:,0])/8,(y+1-T[:,1])/8],1)
def flat(c,tint=0):
    k=(tuple(c),tint)
    if k not in PAL: PAL[k]=len(PAL)
    j=PAL[k]; yy,xx=divmod(j,16); X,Y=7*TS+xx*16,7*TS+yy*16; atlas[Y:Y+16,X:X+16,:3]=[int(v*255) for v in c]; atlas[Y:Y+16,X:X+16,3]=255*tint; return ((X+8)/AT,(Y+8)/AT)
# ---- bpy helpers
def decim(V,F,UV,w,n,smooth=0):
    """V verts, F faces as lists of (vert,uv), n triangles wanted -> V,N,UV,W,idx"""
    me=bpy.data.meshes.new('m'); used=sorted({x[0] for f in F for x in f}); mp={v:i for i,v in enumerate(used)}
    me.from_pydata([tuple(V[v]) for v in used],[],[[mp[x[0]] for x in f] for f in F]); uv=me.uv_layers.new(name='u'); k=0
    for f in F:
        for x in f: uv.data[k].uv=UV[x[1]]; k+=1
    ob=bpy.data.objects.new('o',me); bpy.context.scene.collection.objects.link(ob); W2=w[used]
    for b in np.nonzero(W2.max(0)>.02)[0]:
        g=ob.vertex_groups.new(name=str(b))
        for i in np.nonzero(W2[:,b]>.02)[0]: g.add([int(i)],float(W2[i,b]),'REPLACE')
    t=sum(len(f)-2 for f in F); md=ob.modifiers.new('t','TRIANGULATE')
    if smooth: s=ob.modifiers.new('s','SMOOTH'); s.iterations=smooth; s.factor=.5
    if n<t: d=ob.modifiers.new('d','DECIMATE'); d.ratio=n/t; d.use_collapse_triangulate=True
    e=ob.evaluated_get(bpy.context.evaluated_depsgraph_get()); m=e.to_mesh(); m.calc_loop_triangles(); P=np.array([v.co[:] for v in m.vertices]); Nn=np.array([v.normal[:] for v in m.vertices]); ww=np.zeros((len(P),len(RB)),'f4'); names=[g.name for g in ob.vertex_groups]
    for v in m.vertices:
        for g in v.groups: ww[v.index,int(names[g.group])]=g.weight
    ul=m.uv_layers[0].data; key={}; o=[]; idx=[]
    for tr in m.loop_triangles:
        for vi,li in zip(tr.vertices,tr.loops):
            u=tuple(np.round(ul[li].uv,4)); kk=(vi,u)
            if kk not in key: key[kk]=len(o); o.append(kk)
            idx.append(key[kk])
    vi=[a for a,_ in o]; r=(P[vi],Nn[vi],np.array([b for _,b in o]),ww[vi],np.array(idx)); e.to_mesh_clear(); bpy.data.objects.remove(ob); bpy.data.meshes.remove(me); return r
def solid(kind,bone,col,M=None,seg=8,tint=0,**k):
    """small rigid props: box / cyl / ball / cone / tube in body space, welded to one bone"""
    import bmesh; bm=bmesh.new()
    if kind=='box': bmesh.ops.create_cube(bm,size=1); 
    elif kind=='ball': bmesh.ops.create_icosphere(bm,subdivisions=k.get('sub',2),radius=.5)
    elif kind=='cyl': bmesh.ops.create_cone(bm,cap_ends=True,segments=seg,radius1=.5,radius2=k.get('r2',.5),depth=1)
    elif kind=='torus':
        R,r=k['R'],k['r']; n,m=seg,k.get('m',6); vs=[[bm.verts.new(((R+r*math.cos(b))*math.cos(a),(R+r*math.cos(b))*math.sin(a),r*math.sin(b))) for b in np.linspace(0,2*np.pi,m,endpoint=False)] for a in np.linspace(0,k.get('arc',2*np.pi),n+(1 if 'arc' in k else 0),endpoint='arc' in k)]
        L=len(vs)
        for i in range(L-(1 if 'arc' in k else 0)):
            for j in range(m): bm.faces.new((vs[i][j],vs[(i+1)%L][j],vs[(i+1)%L][(j+1)%m],vs[i][(j+1)%m]))
    if k.get('bevel'): bmesh.ops.bevel(bm,geom=bm.edges[:],offset=k['bevel'],segments=1,affect='EDGES')
    bmesh.ops.triangulate(bm,faces=bm.faces[:]); bm.normal_update(); S=np.array(k.get('s',(1,1,1)),float); R=np.array(k.get('R3',np.eye(3))); p=np.array(k.get('p',(0,0,0)),float); smooth=kind in('ball','torus') or k.get('smooth')
    P=[];Q=[];I=[]
    if smooth: P=[v.co[:] for v in bm.verts]; Q=[v.normal[:] for v in bm.verts]; I=[v.index for f in bm.faces for v in f.verts]
    else:
        for f in bm.faces:
            for v in f.verts: I.append(len(P)); P.append(v.co[:]); Q.append(f.normal[:])
    bm.free(); P=np.array(P)*S; Q=np.array(Q)/S; Q/=np.linalg.norm(Q,axis=1,keepdims=True)+1e-9; P=P@R.T+p; Q=Q@R.T; w=np.zeros((len(P),len(RB)),'f4'); w[:,RI[bone]]=1; u=np.tile(np.array(flat(col,tint)),(len(P),1)); return [P,Q,u,w,np.array(I)]
def rot(x=0,y=0,z=0):
    cx,sx,cy,sy,cz,sz=math.cos(x),math.sin(x),math.cos(y),math.sin(y),math.cos(z),math.sin(z); return np.array([[cy,0,sy],[0,1,0],[-sy,0,cy]])@np.array([[1,0,0],[0,cx,-sx],[0,sx,cx]])@np.array([[cz,-sz,0],[sz,cz,0],[0,0,1]])
OUTP=[]
def chibi(leg=.80,foot=1.35,wide=1.06,arm=1.0):
    def f(v):
        v=v.copy(); hip=cube(v,'joint-pelvis')[1]; g=v[body][:,1].min(); lo=v[:,1]<hip; v[lo,1]=hip+(v[lo,1]-hip)*leg; v[:,0]*=wide; v[:,2]*=wide
        for s in 'lr':
            c=cube(v,f'joint-{s}-ankle'); w=np.clip(W[:,[BI[f'foot_{s}'],BI[f'ball_{s}']]].sum(1),0,1)[:,None]; v=v+w*(v-c)*(np.array([foot,foot*.9,foot])-1)
        return v
    return f
def belly(f,k=.9):
    def g(v):
        v=f(v); c=(cube(v,'joint-spine-2')+cube(v,'joint-pelvis'))/2; d=v-c; m=np.exp(-(np.abs(d[:,1])/2.0)**2)*np.clip(W[:,[BI[b] for b in('pelvis','spine_01','spine_02','spine_03')]].sum(1),0,1); v[:,2]+=m*np.clip(d[:,2]+.6,0,2)*k; v[:,0]*=1+m*.22*k; return v
    return g
def make(name,g,old,mus,wt,face,head,hand,suit,tex,hair,budget=(300,430,60,180),tweak=None,props=None,bare=None,skin='young_asian_male',shoecol=(.08,.07,.07),eyes=1,scale=.1):
    if ONLY and name not in ONLY: return
    RAW.clear(); J={}
    p=person(name,g,old,mus,wt,face,head=head,hand=hand,suit=suit,morphs=False,parts=('eye','suit','shoe'),tweak=tweak or chibi())
    joints={n:np.array(q) for n,_,q in p['bones']}; P=[]
    for r in RAW:
        w=to_rb(r['w']); V,T,F=r['V'],r['T'],r['F']
        if r['mat']=='skin':
            if bare is not None: bv=body.copy(); F=[f for f in BF if all(bv[x[0]] for x in f)]; T=BT; V=r['V']
            sk=[f for f in F]; hs=head; ec=(joints['eye_l']+joints['eye_r'])/2; hw=w[:,RI['head']]+w[:,RI['neck_01']]
            U=uvt(skin_tile(skin),T); hd=[f for f in sk if hw[f[0][0]]>.5]; bd=[f for f in sk if hw[f[0][0]]<=.5]
            P.append(decim(V,hd,U,w,budget[0]))
            if bare: cols=[flat(c,t) for c,t in bare['cols']]; pk=[bare['f'](V[[x[0] for x in f]].mean(0),w[f[0][0]],joints) for f in bd]; P+=[decim(V,[[(x[0],k) for x in f] for f,q in zip(bd,pk) if q==k],np.array(cols),w,max(60,int(bare.get('n',560)*pk.count(k)/len(pk)))) for k in range(len(cols)) if k in pk]
            elif bd: P.append(decim(V,bd,U,w,budget[4] if len(budget)>4 else 150))
            if hair is not None: P.append(hairdo(V,w,hd,ec,head,budget[3],**hair))
        elif r['mat']=='suit' and bare is None: P.append(decim(V,F,uvt(tex,T),w,budget[1]))
        elif r['mat']=='shoe' and shoecol: P.append(decim(V,F,np.tile(np.array(flat(shoecol)),(len(T),1)),w,budget[2]))
    if eyes:
        for s in 'lr':
            c=joints['eye_'+s]; r=.17*head*eyes; n=np.array([0,0,1.]); P.append(solid('ball','head',(.97,.97,.95),s=(r*2,r*2.15,r*1.5),p=c+[0,0,r*.55],sub=1)); P.append(solid('ball','head',(.05,.03,.03),s=(r*1.0,r*1.15,r*.5),p=c+[0,-.0,r*1.12],sub=1))
    for q in (props(joints,head) if props else []): P.append(q)
    n=0;a=[[],[],[],[],[]]
    for q in P:
        for i in range(4): a[i].append(q[i])
        a[4].append(q[4]+n); n+=len(q[0])
    V,Nn,U,w=[np.concatenate(x) for x in a[:4]]; I=np.concatenate(a[4]); pack(name,V,Nn,U,w,I,{b:joints[b] for b in RB if b in joints},scale)
def pack(name,V,Nn,U,w,I,joints,scale,bones=None,parents=None):
    B=bones or RB; j=np.argsort(-w,1)[:,:2]; k=np.take_along_axis(w,j,1); k/=k.sum(1,keepdims=True)+1e-9; V=V*scale; lo=V.min(0); sc=float((V.max(0)-lo).max()/65535)
    OUTP.append(dict(name=name,nv=len(V),nt=len(I)//3,lo=lo.round(5).tolist(),sc=sc,pos=put(np.round((V-lo)/sc).astype('<u2')),nrm=put(np.round(np.clip(Nn,-1,1)*127).astype('i1')),uv=put(np.round(U*65535).astype('<u2')),ji=put(j.astype('u1')),jw=put(np.round(k[:,:1]*255).astype('u1')),idx=put(I.astype('<u2')),bones=B,joints=[(np.array(joints.get(b,(0,0,0)))*scale).round(4).tolist() for b in B],par=parents)); print(name,'tri',len(I)//3,'vert',len(V),'h',round(float(V[:,1].max()),2),flush=True)
SKT={}
def skin_tile(n):
    if n not in SKT:
        d=f'{A}/skins/{n}'; f=next(f for f in sorted(os.listdir(d)) if f.endswith('.png') and 'normal' not in f); im=Image.open(f'{d}/{f}').convert('RGB').resize((512,512),Image.LANCZOS); a=np.asarray(im,'f4')/255; a=np.clip((a-.5)*1.12+.55,0,1)*np.array([1.06,1.0,.94]); SKT[n]=tile(Image.fromarray((np.clip(a,0,1)*255).astype('u1')))
    return SKT[n]
def hairdo(V,w,hd,ec,hs,n,col=(.06,.045,.04),line=.62,back=-.75,puff=.16,noise=0,top=0,tint=0,side=.25):
    """a sculpted cap grown from the scalp, the way a figurine maker would do it"""
    q=(V-ec)/hs; t=np.clip((.25-q[:,2])/1.5,0,1); hl=line+(back-line)*(t*t*(3-2*t)); ins=q[:,1]-hl; ok=ins>0; F=[f for f in hd if all(ok[x[0]] for x in f)]; nr=normals(V,hd); d=puff*hs*np.clip(ins/.35,0.15,1); 
    if noise: d=d+noise*hs*(np.sin(q[:,0]*9)*np.sin(q[:,1]*9+1)*np.sin(q[:,2]*9+2))
    V2=V+nr*d[:,None]; V2[:,1]+=top*hs*np.clip((q[:,1]-.7)/.5,0,1); return decim(V2,F,np.tile(np.array(flat(col,tint)),(len(BT),1)),w,n,smooth=2)
# ---- clothes textures
def ctex(d): return Image.open(next(f'{A}/{d}/{f}' for f in sorted(os.listdir(f'{A}/{d}')) if f.endswith('.png') and 'normal' not in f and '_ao' not in f)).convert('RGB').resize((512,512),Image.LANCZOS)
def lumi(a): return (a@np.array([.3,.59,.11],'f4'))[...,None]
def recol(d,f): a=np.asarray(ctex('clothes/'+d),'f4')/255; o,m=f(a); return tile(Image.fromarray((np.clip(o,0,1)*255).astype('u1')),Image.fromarray((np.clip(m,0,1)*255).astype('u1')))
def grey(a): # keep the folds, drop the colour, let the game tint it
    l=lumi(a); return l*0+np.clip(.30+l*1.1,0,1),(np.ones_like(l)*1.)[...,0]
def keepall(a): return a,np.zeros(a.shape[:2],'f4')
def suitf(a):
    l=lumi(a); sat=a.max(-1)-a.min(-1); white=(l[...,0]>.62); tie=(sat>.25); m=(~white)&(~tie); o=np.where(m[...,None],np.clip(.34+l*1.5,0,1),a); return o,m.astype('f4')

# ---- things people carry, in the body's own space (decimetres)
def briefcase(j,h,c=(.20,.11,.06),up=1):
    q=j['hand_r']; o=np.array([-.55,-.2,.1]); return [solid('box','hand_r',c,s=(3.2,2.3,.75),p=q+o+[-1.0,-.2,0],bevel=.06),solid('torus','hand_r',(.05,.04,.03),R=.42,r=.09,seg=8,m=4,p=q+o+[-1.0,1.05,0]),solid('box','hand_r',(.85,.68,.28),s=(.3,.25,.82),p=q+o+[-1.7,.45,0]),solid('box','hand_r',(.85,.68,.28),s=(.3,.25,.82),p=q+o+[-.3,.45,0])]
def glasses(j,h):
    r=[]
    for s in 'lr': c=j['eye_'+s]; r.append(solid('torus','head',(.04,.04,.05),R=.30*h,r=.045*h,seg=8,m=4,p=c+[0,0,.34*h]))
    c=(j['eye_l']+j['eye_r'])/2; r.append(solid('box','head',(.04,.04,.05),s=(.3*h,.07*h,.07*h),p=c+[0,0,.36*h])); return r
def brows(j,h,c=(.05,.04,.03),a=.35,t=.09,y=.36):
    return [solid('box','head',c,s=(.42*h,t*h,.12*h),R3=rot(0,0,a if s=='l' else -a),p=j['eye_'+s]+[0,y*h,.30*h]) for s in 'lr']
def mouth(j,h,w=.42,o=.30,y=-.74):
    c=(j['eye_l']+j['eye_r'])/2; return [solid('ball','head',(.22,.03,.04),s=(w*h,o*h,.22*h),p=c+[0,y*h,.36*h],sub=1),solid('box','head',(.96,.96,.92),s=(w*.62*h,.07*h,.1*h),p=c+[0,(y+o*.26)*h,.45*h])]
def bag(j,h):
    q=j['hand_l']+np.array([.3,-1.6,0]); r=[solid('box','hand_l',(.93,.93,.90),s=(1.9,2.0,1.0),p=q,bevel=.16),solid('box','hand_l',(.86,.16,.20),s=(1.0,.7,1.04),p=q),solid('torus','hand_l',(.9,.9,.88),R=.45,r=.07,seg=8,m=3,p=q+[0,1.2,0])]
    for k,(x,z) in enumerate([(-.3,.1),(.1,-.15)]): r+= [solid('cyl','hand_l',(.95,.97,.88),s=(.22,.22,1.6),R3=rot(-1.57+.15*k,0,.2),p=q+[x,1.4,z],seg=5,smooth=1),solid('cyl','hand_l',(.16,.55,.20),s=(.34,.34,1.5),R3=rot(-1.57+.15*k,0,.3),p=q+[x-.25,2.7,z],seg=5,r2=.8,smooth=1)]
    r.append(solid('ball','hand_l',(.95,.52,.10),s=(.7,.7,.7),p=q+[.5,1.05,.2],sub=1)); return r
def brolly(j,h,c=(.80,.16,.34),bone='hand_r'):
    import bmesh; q=j[bone]+np.array([-.2,0,.2]); r=[solid('cyl',bone,(.75,.77,.8),s=(.14,.14,8.4),R3=rot(1.57),p=q+[0,3.6,0],seg=5,smooth=1),solid('torus',bone,(.35,.2,.1),R=.34,r=.12,seg=6,m=5,arc=np.pi,R3=rot(3.14),p=q+[.34,-.7,0])]
    V=[];I=[];Q=[];U=[]; n=16; c0=q+[0,7.4,0]; a1=flat(c,1); a2=flat(tuple(x*.72 for x in c),1)
    ring=lambda f,rad,y:[c0+[math.cos(i/n*2*np.pi)*rad*(1 if i%2==0 else .95),y+(0 if i%2==0 else .16*rad/5),math.sin(i/n*2*np.pi)*rad*(1 if i%2==0 else .95)] for i in range(n)]
    P=[c0+[0,.35,0]]+ring(0,2.6,-.15)+ring(0,4.4,-1.15)+ring(0,5.4,-2.3)
    for i in range(n):
        k=(i+1)%n; tr=[(0,1+k,1+i)]+[t for L in(0,1) for t in((1+L*n+i,1+L*n+k,1+(L+1)*n+k),(1+L*n+i,1+(L+1)*n+k,1+(L+1)*n+i))]
        for t in tr:
            for flip in(0,1):
                T=[P[x] for x in(t if not flip else t[::-1])]; nn=np.cross(T[1]-T[0],T[2]-T[0]); nn/=np.linalg.norm(nn)+1e-9
                for x in T: I.append(len(V)); V.append(x); Q.append(nn); U.append(a1 if ((i//2)%2==0) else a2)
    w=np.zeros((len(V),len(RB)),'f4'); w[:,RI[bone]]=1; r.append([np.array(V),np.array(Q),np.array(U),w,np.array(I)]); return r
def bib(j,h): # race number on the chest and back
    c=(j['spine_02']+j['spine_03'])/2; return [solid('box','spine_03',(.96,.96,.94),s=(2.0,1.3,.06),p=c+[0,.3,1.42]),solid('box','spine_03',(.86,.12,.12),s=(1.3,.7,.08),p=c+[0,.3,1.44]),solid('box','spine_03',(.96,.96,.94),s=(2.0,1.3,.06),p=c+[0,.5,-1.15])]
def band(j,h,c=(.92,.92,.9)): e=(j['eye_l']+j['eye_r'])/2; return [solid('torus','head',c,s=(.98*h,1.18*h,1.3*h),R=.92,r=.10,seg=14,m=4,R3=rot(1.57-.12),p=e+[0,.72*h,-.62*h])]
def mawashi(j,h):
    c=j['pelvis']; r=[solid('torus','pelvis',(.10,.10,.32),s=(1.0,.88,1.7),R=2.28,r=.40,seg=16,m=6,R3=rot(1.57),p=c+[0,.35,.35],tint=1),solid('box','pelvis',(.10,.10,.32),s=(1.5,2.3,.3),R3=rot(-.12),p=c+[0,-.9,2.35],bevel=.08,tint=1),solid('box','pelvis',(.10,.10,.32),s=(1.0,2.2,.4),p=c+[0,-.8,-1.35],tint=1),solid('box','pelvis',(.10,.10,.32),s=(1.7,1.0,.6),p=c+[0,.5,-1.85],bevel=.15,tint=1)]
    for i in range(7): r.append(solid('box','pelvis',(.62,.10,.14),s=(.13,1.9,.13),R3=rot(-.1,0,(i-3)*.05),p=c+[(i-3)*.34,-1.35,2.62]))
    e=(j['eye_l']+j['eye_r'])/2; r+=[solid('ball','head',(.03,.025,.03),s=(.55*h,.42*h,1.15*h),p=e+[0,1.32*h,-.55*h],sub=1),solid('ball','head',(.03,.025,.03),s=(.62*h,.34*h,.5*h),p=e+[0,1.46*h,.02*h],sub=1),solid('torus','head',(.92,.92,.9),R=.24*h,r=.05*h,seg=8,m=4,p=e+[0,1.30*h,-.45*h])]; return r
def bike(j,h):
    r=[]; col=(.16,.52,.60); R=2.75; gy=R+.1; zb,zf=-4.6,4.9; hub={'wheel_b':np.array([0,gy,zb]),'wheel_f':np.array([0,gy,zf]),'crank':np.array([0,gy-.1,.0])}; j.update(hub)
    def bar(a,b,t=.26,c=col,bone='root',tint=1): a,b=np.array(a,float),np.array(b,float); d=b-a; L=np.linalg.norm(d); d/=L; x=np.cross([0,1,0] if abs(d[1])<.9 else [1,0,0],d); x/=np.linalg.norm(x); y=np.cross(d,x); r.append(solid('cyl',bone,c,s=(t,t,L),R3=np.stack([x,y,d],1),p=(a+b)/2,seg=6,smooth=1,tint=tint))
    for b,z in(('wheel_b',zb),('wheel_f',zf)):
        r.append(solid('torus',b,(.05,.05,.055),R=R-.14,r=.2,seg=20,m=5,R3=rot(0,1.5708),p=hub[b])); r.append(solid('torus',b,(.7,.72,.75),R=R-.42,r=.07,seg=20,m=3,R3=rot(0,1.5708),p=hub[b]))
        for k in range(5): a=k*np.pi/5; bar(hub[b]+[0,math.cos(a)*2.4,math.sin(a)*2.4],hub[b]-[0,math.cos(a)*2.4,math.sin(a)*2.4],.05,(.75,.77,.8),b,0)
        r.append(solid('torus','root',(.75,.77,.8),R=R+.22,r=.13,seg=9,m=4,arc=2.5,s=(1,1,3.4),R3=rot(0,1.5708,.35 if b=='wheel_b' else .5),p=hub[b]))
    seat=[0,9.0,-1.9]; head=[0,8.6,3.7]; bar(hub['crank'],seat); bar(hub['crank'],[0,7.6,3.9],.36); bar([0,6.3,-1.2],[0,8.0,3.8],.30); bar(hub['wheel_b']+[.25,0,0],hub['crank']+[.2,0,0],.18); bar(hub['wheel_b']-[.25,0,0],hub['crank']-[.2,0,0],.18); bar(hub['wheel_b'],[0,7.3,-1.5],.2)
    bar(hub['wheel_f']+[.35,0,0],[.2,7.2,4.1],.17); bar(hub['wheel_f']-[.35,0,0],[-.2,7.2,4.1],.17); bar([0,7.0,4.1],[0,10.4,3.3],.24); bar([-2.1,10.6,2.4],[2.1,10.6,2.4],.2,(.7,.72,.75),'root',0)
    for s in(-1,1): bar([s*2.1,10.6,2.4],[s*2.5,10.5,1.3],.34,(.06,.06,.06),'root',0)
    r.append(solid('ball','root',(.07,.06,.06),s=(1.5,.6,2.4),p=[0,9.35,-2.0],sub=1)); r.append(solid('box','root',(.55,.42,.24),s=(2.9,1.9,2.2),p=[0,9.1,5.9],bevel=.12)); r.append(solid('box','root',(.2,.14,.07),s=(2.5,.2,1.8),p=[0,10.0,5.9])); r.append(solid('ball','root',(1,.95,.7),s=(.8,.8,.6),p=[0,7.5,5.0],sub=1))
    bar([0,gy-.1,-.0],[.6,gy-1.6,.0],.18,(.6,.6,.62),'crank',0); bar([0,gy-.1,0],[-.6,gy+1.4,0],.18,(.6,.6,.62),'crank',0); return r
def helmet(j,h,c=(.95,.95,.93)): e=(j['eye_l']+j['eye_r'])/2; return [solid('ball','head',c,s=(1.95*h,1.35*h,2.35*h),p=e+[0,.82*h,-.62*h],sub=2,tint=1),solid('torus','head',(.2,.2,.22),R=.93*h,r=.09*h,s=(1,1.2,1),seg=14,m=4,R3=rot(1.57),p=e+[0,.55*h,-.62*h])]
def skinc(c): return (c,0)
def runner(v,w,j): # singlet and shorts painted on
    p=j['pelvis'][1]; y=v[1]; arm=w[[RI[f'{b}_{s}'] for s in 'lr' for b in('upperarm','lowerarm','hand')]].sum()
    if arm>.45: return 0
    if y>p+1.0: return 1 if not(y>j['neck_01'][1]-1.0 and abs(v[0])<1.0 and v[2]>0) else 0
    return 2 if y>p-2.2 else 0
face0={'expression/units/asian/mouth-open':.9,'expression/units/asian/eyebrows-left-inner-up':1,'expression/units/asian/eyebrows-right-inner-up':1}
bigeye={'eyes/*eye-scale-incr':.5}; bags={'eyes/*eye-bag-incr':.9,'cheek/*cheek-trans-down':.5}
T_suit=recol('male_elegantsuit01',suitf); H=1.95
def shirt(d): # tint the shirt, keep the jeans
    def f(a): b=(a[...,2]-a[...,0]>.22)&(lumi(a)[...,0]>.2)&(np.mgrid[0:512,0:512][0]<215); o=((a[...,0]>.7)&(a[...,2]<.45)); l=lumi(a); m=(b|o)|(np.mgrid[0:512,0:512][0]<205); return np.where(m[...,None],np.clip(.42+l*1.2,0,1),a*np.array([.62,.66,.78])),m.astype('f4')
    return recol(d,f)
def flowers(a):
    rs=np.random.RandomState(5); im=Image.new('RGB',(512,512),(120,50,130)); d=ImageDraw.Draw(im)
    for k in range(260):
        x,y,r=rs.randint(0,512),rs.randint(0,512),rs.randint(9,17); c=[(255,120,170),(255,190,80),(250,240,245)][rs.randint(3)]
        for t in range(5): a5=t*2*np.pi/5+k; d.ellipse([x+math.cos(a5)*r*.62-r*.5,y+math.sin(a5)*r*.62-r*.5,x+math.cos(a5)*r*.62+r*.5,y+math.sin(a5)*r*.62+r*.5],fill=c)
        d.ellipse([x-r*.3,y-r*.3,x+r*.3,y+r*.3],fill=(255,220,70))
    p=np.asarray(im,'f4')/255; m=np.mgrid[0:512,0:512][0]<215; m=m|((np.mgrid[0:512,0:512][1]>370)); l=lumi(a); return np.where(m[...,None],p*(.75+.7*l),np.array([.30,.24,.34])*(.6+1.2*l)),m*0.
def olf(a): l=lumi(a); y,x=np.mgrid[0:512,0:512]; sk=(y<275)&(x<400); return np.where(sk[...,None],np.clip(.36+l*1.3,0,1),np.array([.94,.93,.95])*(.75+.6*l)),sk.astype('f4')
SK=(.86,.62,.47)
make('kaisha','male',.35,0,.1,{**face0,**bags},H,1.7,'clothes/male_elegantsuit01',T_suit,dict(),props=lambda j,h:briefcase(j,h)+brows(j,h)+mouth(j,h),skin='middleage_asian_male')
make('bucho','male',.75,0,.75,{**face0,**bags,'neck/neck-double-incr':.7,'nose/nose-scale-horiz-incr':.6},H,1.7,'clothes/male_elegantsuit01',T_suit,dict(line=1.6,back=-.55,puff=.13,col=(.16,.15,.15)),props=lambda j,h:briefcase(j,h,(.07,.06,.06))+glasses(j,h)+mouth(j,h),skin='middleage_asian_male')
make('ol','female',.1,0,-.2,{**face0,**bigeye},H,1.6,'clothes/female_elegantsuit01',recol('female_elegantsuit01',olf),dict(line=.62,back=-1.55,puff=.24,col=(.20,.11,.07)),budget=(300,760,60,180),props=lambda j,h:brows(j,h,t=.06)+mouth(j,h,w=.32,o=.26)+[solid('box','lowerarm_l',(.80,.62,.40),s=(.8,1.7,2.0),p=j['hand_l']+[.2,-1.4,0],bevel=.12)],skin='young_asian_female',shoecol=(.12,.09,.10))
make('oba','female',.6,0,.9,{**face0,**bags,'cheek/*cheek-volume-incr':1,'neck/neck-double-incr':.6},H*1.04,1.8,'clothes/female_casualsuit01',recol('female_casualsuit01',flowers),dict(line=.55,back=-.7,puff=.44,noise=.13,col=(.34,.20,.36)),props=lambda j,h:bag(j,h)+brows(j,h,a=-.3)+mouth(j,h,w=.55,o=.40),skin='middleage_asian_female',shoecol=(.80,.78,.80))
make('riku','male',.05,.35,-.3,{**face0},H*.97,1.6,'clothes/male_casualsuit04',0,dict(line=.70,back=-.55,puff=.09),bare=dict(f=runner,cols=[(SK,0),((.92,.92,.92),1),((.10,.10,.14),0)],n=620),props=lambda j,h:bib(j,h)+band(j,h)+brows(j,h,a=-.35)+mouth(j,h),skin='young_asian_male',shoecol=(.95,.35,.12))
make('sumo','male',.35,.35,1,{**face0,'neck/neck-double-incr':1,'cheek/*cheek-volume-incr':1,'stomach/stomach-tone-decr':1},H*.92,1.9,'clothes/male_casualsuit04',0,dict(line=.68,back=-.75,puff=.12),bare=dict(f=lambda v,w,j:0,cols=[((.90,.67,.52),0)],n=900),tweak=belly(chibi(leg=.72,foot=1.5,wide=1.42),.75),props=lambda j,h:mawashi(j,h)+brows(j,h,a=-.4,t=.13)+mouth(j,h,w=.5,o=.2),skin='middleage_asian_male',shoecol=None,scale=.128)
make('kasao','male',.5,0,-.3,{**face0,'chin/chin-triangle':.5},H,1.7,'clothes/male_casualsuit04',shirt('male_casualsuit04'),dict(line=.72,back=-.8,puff=.17,col=(.10,.08,.07)),props=lambda j,h:brolly(j,h)+glasses(j,h)+mouth(j,h,w=.3,o=.16),skin='middleage_asian_male')
make('chari','male',.1,0,0,{**face0},H,1.7,'clothes/male_casualsuit04',shirt('male_casualsuit03'),dict(),props=lambda j,h:bike(j,h)+helmet(j,h)+brows(j,h)+mouth(j,h),skin='young_asian_male')
make('ore','male',.08,0,-.15,{**face0,**bigeye},H*1.02,1.75,'clothes/male_casualsuit06',shirt('male_casualsuit06'),dict(line=.66,back=-.75,puff=.20,noise=.05,col=(.13,.08,.05)),budget=(900,1500,220,520,300),props=lambda j,h:brows(j,h)+mouth(j,h),skin='young_asian_male',shoecol=(.96,.78,.10))
Image.fromarray(atlas).save(OUT+'/crowd.png'); json.dump(dict(list=OUTP,bin=base64.b64encode(bytes(buf)).decode()),open(OUT+'/crowd.json','w'),separators=(',',':')); print('KB',os.path.getsize(OUT+'/crowd.json')//1024)
