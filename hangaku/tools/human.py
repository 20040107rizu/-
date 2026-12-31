# Builds every person in the game from the CC0 MakeHuman base mesh, targets, clothes, hair and skins.
# usage: human.py <mpfb data dir> <system assets dir> <out dir>    -> people.json (geometry, bones, faces) and tex/*.webp
import sys,os,json,gzip,base64,math; import numpy as np; from PIL import Image,ImageFilter
D,A,O=sys.argv[1:4]; os.makedirs(O+'/tex',exist_ok=True)
def obj(f):
    V=[];T=[];F=[];g=''
    for l in open(f,encoding='utf8',errors='ignore'):
        if l[:2]=='v ': V.append([float(x) for x in l.split()[1:4]])
        elif l[:3]=='vt ': T.append([float(x) for x in l.split()[1:3]])
        elif l[:2]=='f ': F.append([tuple(int(y or 1)-1 for y in (x.split('/')+['1'])[:2]) for x in l.split()[1:]])
    return np.array(V),np.array(T or [[0,0]]),F
BV,BT,BF=obj(D+'/3dobjs/base.obj'); N=len(BV)
VG=json.load(open(D+'/mesh_metadata/basemesh_vertex_groups.json')); body=np.zeros(N,bool)
for a,b in VG['body']: body[a:b+1]=True
RIG=json.load(open(D+'/rigs/standard/rig.game_engine.json')); RIG=RIG.get('bones',RIG); WT=json.load(open(D+'/rigs/standard/weights.game_engine.json'))['weights']
order=[]
def add(n):
    if n in order: return
    p=RIG[n]['parent']; p and add(p); order.append(n)
for n in RIG: add(n)
BONES=order+['eye_l','eye_r']; BI={n:i for i,n in enumerate(BONES)}; W=np.zeros((N,len(BONES)),'f4')
for n,L in WT.items():
    for v,w in L: W[v,BI[n]]=w
W[W.sum(1)==0,BI['head']]=1; W/=W.sum(1,keepdims=True)
_c={}
def tgt(p):
    if p not in _c:
        d=np.zeros((N,3)); f=f'{D}/targets/{p}.target.gz'
        for l in gzip.open(f,'rt'):
            if l[0]!='#' and l.strip(): q=l.split(); d[int(q[0])]=[float(x) for x in q[1:4]]
        _c[p]=d
    return _c[p]
def shape(g,old,mus,wt,extra):
    v=BV.copy()
    for age,wa in (('young',1-old),('old',old)):
        if wa<=0: continue
        v+=wa*tgt(f'macrodetails/asian-{g}-{age}')
        for m,wm in ((('maxmuscle',mus) if mus>=0 else ('minmuscle',-mus)),('averagemuscle',1-abs(mus))):
            for f,wf in ((('maxweight',wt) if wt>=0 else ('minweight',-wt)),('averageweight',1-abs(wt))):
                if wm*wf>0: v+=wa*wm*wf*tgt(f'macrodetails/universal-{g}-{age}-{m}-{f}')
    for k,w in extra.items():
        for s in (('l-','r-') if '/*' in k else ('',)): v+=w*tgt(k.replace('*',s) if s else k)
    return v
cube=lambda v,n:np.concatenate([v[a:b+1] for a,b in VG[n]]).mean(0)
def scale_part(v,bones,c,s,soft=1):
    w=np.clip(W[:,[BI[b] for b in bones]].sum(1),0,1)[:,None]; return v+w*(v-c)*(np.array(s)-1)
EX={ # face muscles, grouped into what an actor would call them
 'browUp':{'eyebrows-left-inner-up':1,'eyebrows-right-inner-up':1},'browDown':{'eyebrows-left-down':1,'eyebrows-right-down':1},'browArch':{'eyebrows-left-extern-up':1,'eyebrows-right-extern-up':1,'eyebrows-left-up':.7,'eyebrows-right-up':.7},
 'close':{'eye-left-closure':1,'eye-right-closure':1},'wide':{'eye-left-opened-up':1,'eye-right-opened-up':1},'slit':{'eye-left-slit':1,'eye-right-slit':1},
 'open':{'mouth-open':1},'smile':{'mouth-corner-puller':1},'frown':{'mouth-depression':1},'grit':{'mouth-retraction':.8,'mouth-part-later':.6},'purse':{'mouth-pursing':1},'press':{'mouth-compression':1},'sneer':{'nose-left-elevation':1,'nose-right-elevation':1,'mouth-elevation':.5},'neck':{'neck-platysma':1} }
def mhclo(f):
    S={};R=[];on=False;dl=[]
    for l in open(f,encoding='utf8',errors='ignore'):
        q=l.split()
        if not q or q[0][0]=='#': continue
        if q[0] in('x_scale','y_scale','z_scale'): S[q[0][0]]=(int(q[1]),int(q[2]),float(q[3]))
        elif q[0]=='verts': on=True
        elif q[0]=='delete_verts': on=False
        elif on and q[0].lstrip('-').isdigit():
            if len(q)==1: R.append((int(q[0]),)*3+(1,0,0,0,0,0))
            elif len(q)>=9: R.append(tuple(int(x) for x in q[:3])+tuple(float(x) for x in q[3:9]))
    r=np.array(R); return S,r[:,:3].astype(int),r[:,3:6],r[:,6:9]
def fit(v,c):
    S,i,w,d=c; s=np.array([abs(v[S[a][0]][k]-v[S[a][1]][k])/S[a][2] if a in S else 1 for k,a in enumerate('xyz')]); return (v[i]*w[:,:,None]).sum(1)+d*s
def normals(V,F):
    n=np.zeros_like(V)
    for f in F:
        p=[x[0] for x in f]; c=np.cross(V[p[1]]-V[p[0]],V[p[2]]-V[p[0]])+(np.cross(V[p[2]]-V[p[0]],V[p[3]]-V[p[0]]) if len(p)>3 else 0)
        for i in p: n[i]+=c
    return n/(np.linalg.norm(n,axis=1,keepdims=True)+1e-9)
buf=bytearray()
def put(a):
    while len(buf)%4: buf.append(0)
    o=len(buf); buf.extend(a.tobytes()); return [o,a.size]
def mesh(name,mat,V,T,F,w,morph,origin,keep=None,rigid=False):
    if keep is not None: F=[f for f in F if all(keep[x[0]] for x in f)]
    nr=normals(V,F); mg={k:np.abs(d).max(1) for k,d in morph.items()} if morph else {}; moved=np.max(list(mg.values()),0)>1e-4 if mg else np.zeros(len(V),bool)
    key={}; idx=[]
    ks=sorted({x for f in F for x in f},key=lambda k:(not moved[k[0]],k))          # verts that the face moves come first
    for i,k in enumerate(ks): key[k]=i
    for f in F:
        i=[key[x] for x in f]; idx+= [i[0],i[1],i[2]]+([i[0],i[2],i[3]] if len(i)>3 else [])
    vi=np.array([k[0] for k in ks]); P=(V[vi]-origin); lo=P.min(0); sc=(P.max(0)-lo).max()/65535 or 1e-9; nm=int(moved[vi].sum())
    m=dict(name=name,mat=mat,nv=len(ks),lo=(lo).round(6).tolist(),sc=float(sc),pos=put(np.round((P-lo)/sc).astype('<u2')),nrm=put(np.round(nr[vi]*127).astype('i1')),uv=put(np.round(np.clip(T[[k[1] for k in ks]],0,1)*65535).astype('<u2')),idx=put(np.array(idx).astype('<u2' if len(ks)<65536 else '<u4')))
    if not rigid:
        q=w[vi]; j=np.argsort(-q,1)[:,:4]; g=np.take_along_axis(q,j,1); g/=g.sum(1,keepdims=True); m.update(ji=put(j.astype('u1')),jw=put(np.round(g*255).astype('u1')))
    if morph and nm:
        m['nm']=nm; m['morph']={}
        for k,d in morph.items():
            e=d[vi[:nm]]; s=np.abs(e).max()/127
            if s>1e-6: m['morph'][k]=[float(s)]+put(np.round(e/s).astype('i1'))
    return m
CL={}
def cloth(p):
    if p not in CL: f=next(f for f in os.listdir(f'{A}/{p}') if f.endswith('.obj')); c=next(f for f in os.listdir(f'{A}/{p}') if f.endswith('.mhclo')); CL[p]=(obj(f'{A}/{p}/{f}'),mhclo(f'{A}/{p}/{c}'))
    return CL[p]
def person(name,g,old,mus,wt,extra,head=1.28,hand=1.12,suit='clothes/male_elegantsuit01',shoes='clothes/shoes04',brow='eyebrows/eyebrow001',hairs=(),pose=None,tweak=None,morphs=True,parts=None):
    v=shape(g,old,mus,wt,extra); nk=cube(v,'joint-neck'); v=scale_part(v,['head'],cube(v,'joint-head')*.6+nk*.4,(head,head,head))
    for s in 'lr': v=scale_part(v,[n for n in BONES if n.endswith('_'+s) and any(n.startswith(x) for x in('hand','thumb','index','middle','ring','pinky'))],cube(v,f'joint-{s}-hand'),(hand,)*3)
    if tweak: v=tweak(v)
    J={}
    for n in order:
        h=RIG[n]['head']; J[n]=cube(v,h['cube_name']) if h.get('strategy')=='CUBE' else np.mean([v[i] for i in h.get('vertex_indices',[h.get('vertex_index',0)])],0)
    J['eye_l'],J['eye_r']=cube(v,'joint-l-eye'),cube(v,'joint-r-eye'); w=W.copy()
    ground=v[body][:,1].min(); org=np.array([0,ground-.0,J['pelvis'][2]])
    mo={}
    if morphs:
        for k,U in EX.items():
            d=sum(a*tgt('expression/units/asian/'+u) for u,a in U.items()); hw=np.clip(W[:,BI['head']],0,1)[:,None]; mo[k]=d*(1+hw*(head-1))
    M=[]
    wh=W[:,[BI['head'],BI['neck_01']]].sum(1); hd=np.zeros(N,bool)
    for n in BONES:
        if any(n.startswith(x) for x in('hand','thumb','index','middle','ring','pinky')): hd|=W[:,BI[n]]>.3
    sp=W[:,BI['spine_03']]+W[:,BI['clavicle_l']]+W[:,BI['clavicle_r']]; keep=body&((wh>.05)|hd|((sp>.4)&(v[:,1]>nk[1]-1.0)&(np.abs(v[:,0])<.85))|((W[:,BI['lowerarm_l']]+W[:,BI['lowerarm_r']]>.6)&(W[:,BI['hand_l']]+W[:,BI['hand_r']]>.02)))
    if suit.startswith('clothes/female') or 'casual' in suit or 'work' in suit: ua=W[:,BI['upperarm_l']]+W[:,BI['upperarm_r']]; fr=np.maximum(np.clip((np.linalg.norm(v-J['upperarm_l'],axis=1))/np.linalg.norm(J['lowerarm_l']-J['upperarm_l']),0,1)*(v[:,0]>0),np.clip((np.linalg.norm(v-J['upperarm_r'],axis=1))/np.linalg.norm(J['lowerarm_r']-J['upperarm_r']),0,1)*(v[:,0]<0)); keep=body&((wh>.02)|hd|(W[:,BI['lowerarm_l']]+W[:,BI['lowerarm_r']]>.05)|((ua>.5)&(fr>.42))|((sp>.4)&(v[:,1]>nk[1]-.75)&(np.abs(v[:,0])<.7))|((W[:,BI['calf_l']]+W[:,BI['calf_r']]>.3)&(g=='female')))
    M.append(mesh('skin','skin',v,BT,BF,w,mo,org,keep))
    def prop(c,x): return {k:(x_[c[1]]*c[2][:,:,None]).sum(1) for k,x_ in x.items()}
    for p,mat in [('eyes/high-poly','eye'),(brow,'brow'),('eyelashes/eyelashes01','lash'),('teeth/teeth_base','teeth'),('tongue/tongue01','teeth'),(suit,'suit'),(shoes,'shoe')]:
        if (parts and mat not in parts): continue
        (V,T,F),c=cloth(p); f=fit(v,c); cw=np.clip((W[c[1]]*c[2][:,:,None]).sum(1),0,None); cw/=cw.sum(1,keepdims=True)+1e-9
        if mat=='eye': cw[:]=0; cw[f[:,0]>0,BI['eye_l']]=1; cw[f[:,0]<=0,BI['eye_r']]=1
        if mat=='eye': F=[q for q in F if not all(T[x[1]][0]>.85 and T[x[1]][1]<.15 for x in q)]   # the clear outer shell
        M.append(mesh(mat,mat,f,T,F,cw,prop(c,mo) if morphs and mat in('brow','lash','teeth') else None,org))
    for h in hairs:
        (V,T,F),c=cloth('hair/'+h); f=fit(v,c); cw=np.zeros((len(f),len(BONES))); cw[:,BI['head']]=1; M.append(mesh(h,'hair_'+h,f,T,F,cw,None,org))
    out=dict(name=name,h=float(v[body][:,1].max()-ground),bones=[[n,(BI[RIG[n]['parent']] if n in RIG and RIG[n]['parent'] else (BI['head'] if n[:3]=='eye' else -1)),(J[n]-org).round(4).tolist()] for n in BONES],meshes=M); print(name,'h',round(out['h'],2),{m['name']:m['nv'] for m in M},flush=True); return out
def alien(v):
    hw=np.clip(W[:,BI['head']],0,1)[:,None]; c=cube(v,'joint-head'); y=v[:,1:2]; up=np.clip((y-c[1])/1.2,0,1)*hw; v=v.copy(); v+=(v-c)*up*[.62,.45,.62]; low=np.clip((c[1]-y)/.7,0,1)*hw; v[:,0:1]*=1-.42*low; v[:,2:3]-=0
    for s in 'lr':
        e=cube(v,f'joint-{s}-eye'); r=np.linalg.norm(v-e,axis=1,keepdims=True); k=np.exp(-(r/.42)**4)*hw; v+=(v-e)*k*[.95,.8,.55]
    return v
B={'cheek/*cheek-volume-incr':0}
P=[]
eyebag={'eyes/*eye-bag-incr':.9,'cheek/*cheek-trans-down':.5}
P.append(person('tencho','male',.55,.0,.72,{**eyebag,'nose/nose-scale-horiz-incr':.8,'nose/nose-volume-incr':.8,'chin/chin-width-incr':.8,'head/head-square':.7,'cheek/*cheek-volume-incr':.8,'mouth/mouth-scale-horiz-incr':.6,'neck/neck-double-incr':.7,'eyebrows/eyebrows-angle-down':.8},head=1.42,hand=1.3,suit='clothes/male_worksuit01',brow='eyebrows/eyebrow009',hairs=('short02',)))
P.append(person('oba','female',.6,0,.85,{**eyebag,'cheek/*cheek-volume-incr':1,'head/head-round':.8,'nose/nose-scale-horiz-incr':.5,'mouth/mouth-scale-horiz-incr':.7,'neck/neck-double-incr':.5},head=1.42,hand=1.3,suit='clothes/female_casualsuit01',brow='eyebrows/eyebrow011',hairs=('afro01',)))
P.append(person('oji','male',.9,-.3,-.3,{**eyebag,'head/head-scale-vert-incr':.6,'nose/nose-scale-vert-incr':.6,'chin/chin-triangle':.6,'cheek/*cheek-volume-decr':.6},head=1.4,hand=1.3,suit='clothes/male_casualsuit02',brow='eyebrows/eyebrow004',hairs=('short04',)))
P.append(person('waka','male',.1,.0,-.4,{'eyes/*eye-scale-incr':.4,'chin/chin-triangle':.4},head=1.4,hand=1.3,suit='clothes/male_casualsuit04',brow='eyebrows/eyebrow008',hairs=('short01',)))
P.append(person('oba2','female',.75,-.2,-.5,{**eyebag,'head/head-scale-vert-incr':.4,'chin/chin-triangle':.7,'nose/nose-scale-vert-incr':.4},head=1.42,hand=1.3,suit='clothes/female_casualsuit01',brow='eyebrows/eyebrow010',hairs=('bob01',)))
json.dump(dict(people=P,bin=base64.b64encode(bytes(buf)).decode()),open(O+'/people.json','w'),separators=(',',':')); print('MB',os.path.getsize(O+'/people.json')/1e6)
# ---- textures
def sv(im,n,s,q=82,**k): im=im.resize((s,s),Image.LANCZOS) if isinstance(s,int) else im.resize(s,Image.LANCZOS); im.save(f'{O}/tex/{n}.webp',quality=q,method=6,**k); print(n,os.path.getsize(f'{O}/tex/{n}.webp')//1024,'KB',end='  ')
sk=lambda d,f:Image.open(f'{A}/skins/{d}/{f}').convert('RGB')
old=sk('old_asian_male','old_lightskinned_male_diffuse2.png'); mid=sk('middleage_asian_male','middleage_lightskinned_male_diffuse2.png').resize(old.size)
def one(d): return next(f for f in os.listdir(f'{A}/skins/{d}') if f.endswith('.png'))
def bump(im,n,s,k):
    g=np.asarray(im.convert('L').resize((s,s),Image.LANCZOS),'f4')/255; b=np.asarray(Image.fromarray((g*255).astype('u1')).filter(ImageFilter.GaussianBlur(s/90)),'f4')/255; h=g-b; gy,gx=np.gradient(h); v=np.stack([-gx*k,gy*k,np.ones_like(h)],-1); v/=np.linalg.norm(v,axis=-1,keepdims=True); sv(Image.fromarray(((v*.5+.5)*255).astype('u1')),n,s,80)
of=sk('old_asian_female',one('old_asian_female')).resize(old.size); mf=sk('middleage_asian_female',one('middleage_asian_female')).resize(old.size)
sv(Image.blend(mid,old,.35),'skin_tencho',1536); bump(old,'skin_n',1024,14); sv(old,'skin_oji',1024); sv(mf,'skin_oba',1024); sv(of,'skin_oba2',1024); sv(sk('young_asian_male',one('young_asian_male')),'skin_waka',1024)
png=lambda d:next(f'{A}/{d}/{f}' for f in sorted(os.listdir(f'{A}/{d}')) if f.endswith('.png') and 'normal' not in f and '_ao' not in f)
rs=np.random.RandomState(3)
def paint(src,n,f,sz=1024): im=np.asarray(Image.open(png('clothes/'+src)).convert('RGB').resize((sz,sz),Image.LANCZOS),'f4')/255; sv(Image.fromarray((np.clip(f(im),0,1)*255).astype('u1')),n,sz)
def lum(im): return im@np.array([.3,.59,.11],'f4')
def green(im): b=(im[...,2]-im[...,0]>.12)[...,None]; l=lum(im)[...,None]; return np.where(b,np.array([.05,.36,.20])*(.35+1.25*l),im*np.array([1,.99,.96]))
def blue(im): return (im[...,2]-im[...,0]>.18)|((im[...,0]>.7)&(im[...,2]<.4))
def flower(c0,cs):
    def f(im):
        H,W=im.shape[:2]; p=np.zeros((H,W,3),'f4')+np.array(c0); Y,X=np.mgrid[0:H,0:W]
        for k in range(420):
            x,y,r=rs.uniform(0,W),rs.uniform(0,H*.62),rs.uniform(12,24); c=np.array(cs[rs.randint(len(cs))]); x0,x1,y0,y1=[int(v) for v in(max(0,x-r*2),min(W,x+r*2),max(0,y-r*2),min(H,y+r*2))]; dx,dy=X[y0:y1,x0:x1]-x,Y[y0:y1,x0:x1]-y; a=np.arctan2(dy,dx); q=np.hypot(dx,dy)/(r*(.72+.28*np.cos(a*5+k))); m=(q<1)[...,None]; o=(q<.28)[...,None]; p[y0:y1,x0:x1]=np.where(o,np.array([1,.85,.25]),np.where(m,c*(1.05-.25*q[...,None]),p[y0:y1,x0:x1]))
        m=(np.mgrid[0:H,0:W][0]<H*.40)[...,None]; l=lum(im)[...,None]; b=((im[...,2]-im[...,0]>.30)|((im[...,0]>.7)&(im[...,2]<.45)))[...,None]; return np.where(m|(b&(np.mgrid[0:H,0:W][1]>W*.72)[...,None]),p*(.8+.5*l),im)
    return f
def stripe(c0,c1,k):
    def f(im): H,W=im.shape[:2]; X=np.mgrid[0:H,0:W][1]; l=np.asarray(Image.fromarray((lum(im)*255).astype('u1')).filter(ImageFilter.GaussianBlur(26)),'f4')[...,None]/255; t=((X//k)%2==0)[...,None]; m=((np.mgrid[0:H,0:W][0]<H*.40)|(X>W*.70))[...,None]; return np.where(m,np.where(t,np.array(c0),np.array(c1))*(.8+.5*l),im)
    return f
paint('male_worksuit01','cloth_tencho',green); paint('female_casualsuit01','cloth_oba',flower([.42,.10,.45],[[.95,.35,.6],[1,.6,.2],[.98,.9,.95]])); paint('female_casualsuit01','cloth_oba2',flower([.10,.30,.36],[[.6,.85,.9],[.95,.9,.7],[.4,.65,.8]])); paint('male_casualsuit02','cloth_oji',stripe([.45,.42,.34],[.40,.37,.30],9)); paint('male_casualsuit04','cloth_waka',stripe([.95,.62,.12],[.97,.95,.9],34))
for d,n,s in [('clothes/shoes04','shoe',512),('teeth/teeth_base','teeth',512)]: sv(Image.open(png(d)).convert('RGB'),n,s)
for h in('short02','short01','short03','short04','afro01','bob01','bob02','long01','ponytail01'): sv(Image.open(png('hair/'+h)).convert('RGBA'),'hair_'+h,512,80)
for b in('001','004','008','009','010','011'): sv(Image.open(png('eyebrows/eyebrow'+b)).convert('RGBA'),'brow_'+b,256,85)
sv(Image.open(png('eyelashes/eyelashes01')).convert('RGBA'),'lash',256,85); sv(Image.open(A+'/eyes/materials/brown_eye.png').convert('RGB'),'eye',512,88); print()
