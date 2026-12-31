# The dog and the dinosaur, sculpted from overlapping muscles (ellipsoids along bones), fused by voxel remeshing, painted per vertex and boned.
# usage: venv-bpy python beasts.py <out dir>
import sys,json,base64,math; import numpy as np,bpy,bmesh; from mathutils import Vector,noise
OUT=sys.argv[1]; buf=bytearray(); L=[]
def put(a):
    while len(buf)%4: buf.append(0)
    o=len(buf); buf.extend(a.tobytes()); return [o,a.size]
def ell(p,s,R=np.eye(3),sub=2):
    bm=bmesh.new(); bmesh.ops.create_icosphere(bm,subdivisions=sub,radius=1); V=np.array([v.co[:] for v in bm.verts])*s@R.T+p; F=[[v.index for v in f.verts] for f in bm.faces]; bm.free(); return V,F
def limb(P,R,n=6): # tapered chain of balls through points
    out=[]
    for a,b,ra,rb in zip(P[:-1],P[1:],R[:-1],R[1:]):
        a,b=np.array(a,float),np.array(b,float); k=max(2,int(np.linalg.norm(b-a)/(min(ra,rb)*.45)))
        for t in np.linspace(0,1,k): out.append(ell(a+(b-a)*t,np.ones(3)*(ra+(rb-ra)*t),sub=2))
    return out
def fuse(parts,vox,smooth,tris):
    V=[];F=[]
    for v,f in parts: n=sum(len(x) for x in V); V.append(v); F+=[[i+n for i in q] for q in f]
    me=bpy.data.meshes.new('m'); me.from_pydata(np.concatenate(V).tolist(),[],F); o=bpy.data.objects.new('o',me); bpy.context.scene.collection.objects.link(o)
    r=o.modifiers.new('r','REMESH'); r.mode='VOXEL'; r.voxel_size=vox; s=o.modifiers.new('s','SMOOTH'); s.iterations=smooth; s.factor=.5
    e=o.evaluated_get(bpy.context.evaluated_depsgraph_get()); t=sum(len(p.vertices)-2 for p in e.data.polygons); d=o.modifiers.new('d','DECIMATE'); d.ratio=min(1,tris/t); d.use_collapse_triangulate=True
    e=o.evaluated_get(bpy.context.evaluated_depsgraph_get()); m=e.to_mesh(); m.calc_loop_triangles(); P=np.array([v.co[:] for v in m.vertices]); I=np.array([t.vertices[:] for t in m.loop_triangles]).ravel(); e.to_mesh_clear(); bpy.data.objects.remove(o); return P,I
def nrm(P,I):
    T=I.reshape(-1,3); c=np.cross(P[T[:,1]]-P[T[:,0]],P[T[:,2]]-P[T[:,0]]); n=np.zeros_like(P)
    for k in range(3): np.add.at(n,T[:,k],c)
    return n/(np.linalg.norm(n,axis=1,keepdims=True)+1e-12)
def segd(P,a,b): a,b=np.array(a),np.array(b); d=b-a; t=np.clip(((P-a)@d)/(d@d+1e-9),0,1); return np.linalg.norm(P-a-t[:,None]*d,axis=1)
def weights(P,bones,J,tail,fall,R=None):
    D=np.stack([segd(P,J[b],tail[b])-(R or {}).get(b,0) for b in bones],1); w=np.exp(-(D-D.min(1,keepdims=True))/fall); return w
class M:
    def __init__(s): s.V=[];s.N=[];s.C=[];s.W=[];s.I=[];s.n=0
    def add(s,V,N,C,W,I): s.V.append(V);s.N.append(N);s.C.append(np.broadcast_to(C,(len(V),3)));s.W.append(W);s.I.append(np.asarray(I)+s.n);s.n+=len(V)
    def rigid(s,V,F,C,bi,nb,flat=False):
        I=np.array([q for f in F for q in(f if len(f)==3 else [f[0],f[1],f[2],f[0],f[2],f[3]])])
        if flat: V=V[I]; I=np.arange(len(V))
        w=np.zeros((len(V),nb)); w[:,bi]=1; s.add(V,nrm(V,I),np.array(C,float),w,I)
    def pack(s,name,bones,par,J,**k):
        V,N,C,W,I=[np.concatenate(x) for x in(s.V,s.N,s.C,s.W,s.I)]; j=np.argsort(-W,1)[:,:4]; q=np.take_along_axis(W,j,1); q/=q.sum(1,keepdims=True); lo=V.min(0); sc=float((V.max(0)-lo).max()/65535); jw=np.round(q*255); jw[:,0]=255-jw[:,1:].sum(1)
        L.append(dict(name=name,nv=len(V),nt=len(I)//3,lo=lo.round(5).tolist(),sc=sc,pos=put(np.round((V-lo)/sc).astype('<u2')),nrm=put(np.round(N*127).astype('i1')),col=put(np.round(np.clip(C,0,1)*255).astype('u1')),ji=put(j.astype('u1')),jw=put(jw.astype('u1')),idx=put(I.astype('<u2')),bones=bones,par=par,joints=[np.array(J[b],float).round(4).tolist() for b in bones],**k)); print(name,len(I)//3,'tri',len(V),'vert',V.min(0).round(2),V.max(0).round(2))
def cone(a,b,r,n=6):
    a,b=np.array(a,float),np.array(b,float); d=b-a; d/=np.linalg.norm(d); x=np.cross(d,[0,1,0] if abs(d[1])<.9 else [1,0,0]); x/=np.linalg.norm(x); y=np.cross(d,x); V=[b]+[a+(x*math.cos(t)+y*math.sin(t))*r for t in np.linspace(0,2*np.pi,n,endpoint=False)]; return np.array(V),[[0,1+(i+1)%n,1+i] for i in range(n)]
mix=lambda a,b,t:np.array(a)*(1-t[:,None])+np.array(b)*t[:,None]; ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
# ---------------------------------------------------------------- dog: a wet shiba, y up, z forward, about 0.75 m at the ears
def dog():
    J={'root':(0,0,0),'body':(0,.46,-.22),'chest':(0,.48,.10),'neck':(0,.56,.28),'head':(0,.72,.36),'tail':(0,.56,-.36)}; T={'root':(0,.02,0),'body':(0,.48,.0),'chest':(0,.50,.24),'neck':(0,.70,.35),'head':(0,.72,.60),'tail':(0,.82,-.34)}; par={'body':'root','chest':'body','neck':'chest','head':'neck','tail':'body'}
    for s,x in(('l',.115),('r',-.115)):
        for f,z,y in(('f',.20,.42),('b',-.26,.44)):
            J[f'{f}u_{s}']=(x,y,z); T[f'{f}u_{s}']=J[f'{f}l_{s}']=(x*1.05,.24,z+(-.03 if f=='f' else .05)); J[f'{f}p_{s}']=T[f'{f}l_{s}']=(x*1.05,.07,z+(.0 if f=='f' else -.05)); T[f'{f}p_{s}']=(x*1.05,.03,z+.07); par[f'{f}u_{s}']='chest' if f=='f' else 'body'; par[f'{f}l_{s}']=f'{f}u_{s}'; par[f'{f}p_{s}']=f'{f}l_{s}'
    B=list(J); E=[ell((0,.47,-.20),(.145,.15,.20)),ell((0,.475,-.02),(.14,.15,.20)),ell((0,.47,.14),(.155,.175,.17)),ell((0,.56,.27),(.125,.15,.13)),ell((0,.66,.32),(.13,.14,.13)),ell((0,.755,.38),(.185,.165,.16)),ell((.09,.70,.43),(.085,.075,.08)),ell((-.09,.70,.43),(.085,.075,.08)),ell((0,.705,.53),(.072,.060,.10)),ell((0,.67,.50),(.060,.035,.09))]
    for s in(1,-1):
        for f,z in(('f',.20),('b',-.26)):
            k=f+'u_'+('l' if s>0 else 'r'); l=f+'l_'+k[-1]; p=f+'p_'+k[-1]; E+=limb([J[k],J[l],J[p]],[.085 if f=='f' else .115,.052,.042]); E.append(ell(np.array(J[p])+[0,-.035,.035],(.052,.038,.07)))
        E+=[ell((s*.115,.905,.355),(.050,.085,.028),sub=2),ell((s*.112,.865,.352),(.062,.06,.035))]
    a=np.linspace(0,4.6,16); E+=[ell((0,.70+.115*math.sin(t-1.5),-.375-.0+.10*math.cos(t-1.5)-.05),np.ones(3)*(.058-.006*abs(i-7)/7)) for i,t in enumerate(a)]
    P,I=fuse(E,.017,5,1500); N=nrm(P,I); y,z,x=P[:,1],P[:,2],np.abs(P[:,0]); tan=np.array((.80,.46,.20)); cream=np.array((.97,.92,.82)); t=np.clip(ss(.44,.34,y)*(y>.2)+ss(.16,.08,y)+ss(.45,.52,z)*ss(.78,.70,y)*(z>.4)+ss(.02,.12,z)*ss(.5,.42,y)+ss(.74,.66,y)*ss(.36,.46,z)*1.0+((z<-.33)&(y>.62)&(N[:,2]>.2)),0,1); C=mix(tan,cream,t)*(0.82+.18*ss(-.6,.7,N[:,1]))[:,None]
    w=weights(P,B,J,T,.022); w[:,0]=0; m=M(); m.add(P,N,C,w,I); h=B.index('head'); n=len(B)
    for s in(1,-1): m.rigid(*ell((s*.078,.775,.515),(.026,.030,.018)),(.04,.03,.03),h,n); m.rigid(*ell((s*.071,.786,.532),(.008,.008,.006),sub=1),(1,1,1),h,n); m.rigid(*ell((s*.075,.835,.50),(.026,.012,.014),sub=1),(.98,.94,.86),h,n)
    m.rigid(*ell((0,.735,.622),(.030,.023,.020)),(.05,.04,.04),h,n); m.rigid(*ell((0,.655,.575),(.028,.010,.055)),(.93,.42,.45),h,n)
    V,F=[],[]; k=16
    for i in range(k):
        q=2*np.pi*i/k
        for r,dy in((.128,-.022),(.132,.022)): V.append((math.cos(q)*r,.605+dy+math.sin(q)*.045,.295+math.sin(q)*r*1.02))
    for i in range(k): a0,b0=2*i,2*((i+1)%k); F.append([a0,a0+1,b0+1,b0])
    m.rigid(np.array(V),F,(.83,.10,.12),B.index('neck'),n); m.pack('inu',B,[B.index(par[b]) if b in par else -1 for b in B],J)
# ---------------------------------------------------------------- dinosaur: y up, z forward, about 7 m tall
def dino():
    J={'root':(0,0,0),'hip':(0,3.55,-.3),'spine':(0,3.85,.55),'chest':(0,4.35,1.45),'neck':(0,5.0,2.15),'neck2':(0,5.75,2.5),'head':(0,6.25,2.75),'jaw':(0,6.08,2.85)}; T={'root':(0,.1,0),'hip':(0,3.8,.4),'spine':(0,4.3,1.3),'chest':(0,4.9,2.1),'neck':(0,5.7,2.45),'neck2':(0,6.2,2.7),'head':(0,6.45,5.1),'jaw':(0,5.72,4.9)}; par={'hip':'root','spine':'hip','chest':'spine','neck':'chest','neck2':'neck','head':'neck2','jaw':'head'}
    pt=[(0,3.45,-1.0),(0,3.35,-2.2),(0,3.25,-3.4),(0,3.25,-4.6),(0,3.35,-5.7),(0,3.5,-6.8)]
    for i in range(5): b=f'tail{i+1}'; J[b]=pt[i]; T[b]=pt[i+1]; par[b]='hip' if i==0 else f'tail{i}'
    for s,q in(('l',1),('r',-1)):
        J['thigh_'+s]=(q*.95,3.35,-.15); T['thigh_'+s]=J['shin_'+s]=(q*1.12,2.0,.95); T['shin_'+s]=J['meta_'+s]=(q*1.10,.95,-.45); T['meta_'+s]=J['toe_'+s]=(q*1.15,.24,.35); T['toe_'+s]=(q*1.18,.15,1.35); par['thigh_'+s]='hip'; par['shin_'+s]='thigh_'+s; par['meta_'+s]='shin_'+s; par['toe_'+s]='meta_'+s
        J['arm_'+s]=(q*.72,4.05,2.05); T['arm_'+s]=J['fore_'+s]=(q*.88,3.45,2.25); T['fore_'+s]=(q*.80,3.32,2.95); par['arm_'+s]='chest'; par['fore_'+s]='arm_'+s
    B=list(J); E=[ell((0,3.55,-.35),(1.05,1.12,1.1)),ell((0,3.6,.45),(1.12,1.28,1.1)),ell((0,3.85,1.15),(1.12,1.22,1.0)),ell((0,4.35,1.75),(.92,1.02,.8)),ell((0,4.9,2.1),(.70,.80,.62)),ell((0,5.4,2.35),(.60,.72,.55)),ell((0,5.95,2.55),(.62,.62,.60))]
    E+=limb([(0,3.5,-1.0)]+pt[1:],[.92,.72,.52,.36,.22,.09]); 
    # skull: box-ish cranium, brow ridges, long snout, cheeks
    E+=[ell((0,6.40,2.95),(.72,.58,.72)),ell((.42,6.28,3.05),(.40,.48,.58)),ell((-.42,6.28,3.05),(.40,.48,.58)),ell((0,6.42,3.7),(.50,.42,.75)),ell((0,6.36,4.35),(.42,.36,.62)),ell((0,6.36,4.80),(.36,.30,.36))]
    for q in(1,-1): E+=[ell((q*.40,6.86,3.28),(.17,.15,.38),),ell((q*.24,6.70,4.2),(.12,.10,.62)),ell((q*.20,6.62,4.88),(.12,.10,.12))]
    for q in(1,-1):
        E+=limb([(q*.95,3.35,-.15),(q*1.12,2.0,.95)],[.86,.50])+[ell((q*1.02,2.85,.25),(.60,.85,.80))]+limb([(q*1.12,2.0,.95),(q*1.10,.95,-.45)],[.48,.25])+[ell((q*1.12,1.65,.35),(.36,.52,.42))]+limb([(q*1.10,.95,-.45),(q*1.15,.24,.35)],[.25,.25])
        for a in(-.42,0,.42): E+=limb([(q*1.15,.24,.30),(q*1.15+math.sin(a)*.85,.17,.35+math.cos(a)*.85)],[.24,.15])
        E+=limb([(q*.72,4.05,2.0),(q*.88,3.45,2.25)],[.26,.15])+limb([(q*.88,3.45,2.25),(q*.80,3.32,2.85)],[.14,.10])+limb([(q*.80,3.32,2.8),(q*.70,3.22,3.1)],[.07,.05])+limb([(q*.80,3.32,2.8),(q*.90,3.24,3.1)],[.07,.05])
    P,I=fuse(E,.085,5,6500)
    # wrinkles and hide
    N=nrm(P,I); ns=np.array([noise.fractal(Vector(p*2.6),1,2,4) for p in P]); wr=np.array([math.sin(p[2]*9+3*noise.noise(Vector(p*1.2))) for p in P])*ss(4.2,5.2,P[:,1])*ss(3.1,2.4,P[:,2]); P=P+N*(ns*.035+wr*.018)[:,None]; N=nrm(P,I)
    # lower jaw is its own piece so the mouth can open
    Q,K=fuse([ell((0,5.98,3.05),(.52,.30,.50)),ell((0,5.90,3.7),(.42,.20,.75)),ell((0,5.88,4.35),(.36,.17,.55)),ell((0,5.92,4.72),(.28,.17,.28))],.06,4,900); QN=nrm(Q,K)
    def paint(P,N):
        y,z=P[:,1],P[:,2]; x=P[:,0]; back=ss(-.15,.75,N[:,1]); st=ss(.25,.55,np.sin(z*3.1+np.array([noise.noise(Vector(p*.9)) for p in P])*4+np.abs(x)*1.0)*.5+.5); g=np.array((.30,.56,.33)); dk=np.array((.09,.25,.25)); be=np.array((.90,.80,.52)); C=mix(be,g,ss(-.75,-.05,N[:,1])); C=C*(1-(st*back*.75)[:,None])+dk*(st*back*.75)[:,None]; r=ss(6.55,7.0,y)*ss(2.7,3.1,z); C=C*(1-r[:,None]*.7)+np.array((.80,.22,.12))*r[:,None]*.7; return C*(.80+.22*np.array([noise.fractal(Vector(p*3.5),1,2,3) for p in P]))[:,None]
    m=M(); w=weights(P,B,J,T,.16,{'hip':.75,'spine':.8,'chest':.7,'neck':.45,'neck2':.45,'head':.35,'thigh_l':.35,'thigh_r':.35,'tail1':.5,'tail2':.4,'tail3':.25}); w[:,0]=0; w[:,B.index('jaw')]=0; hd=ss(2.9,3.2,P[:,2])*(P[:,1]>5.4); w=w*(1-hd[:,None]); w[:,B.index('head')]+=hd
    for s,q in(('l',1),('r',-1)):
        for b in('thigh','shin','meta','toe','arm','fore'): w[:,B.index(f'{b}_{s}')]*=(P[:,0]*q>-.02)
    m.add(P,N,paint(P,N),w,I); n=len(B); jw=np.zeros((len(Q),n)); jw[:,B.index('jaw')]=1; m.add(Q,QN,paint(Q,QN),jw,K); h,j=B.index('head'),B.index('jaw')
    m.rigid(*ell((0,6.10,3.75),(.36,.05,1.05)),(.35,.05,.07),h,n); m.rigid(*ell((0,6.03,3.75),(.33,.05,1.0)),(.42,.07,.09),j,n); m.rigid(*ell((0,6.08,3.95),(.17,.06,.62)),(.88,.36,.38),j,n)
    for q in(1,-1):
        m.rigid(*ell((q*.555,6.62,3.36),(.12,.135,.14)),(1.0,.80,.12),h,n); m.rigid(*ell((q*.655,6.62,3.38),(.03,.10,.045)),(.02,.02,.02),h,n)
        for i in range(9): t=i/8; z=3.35+t*1.62; x=q*(.42-.16*t**2.2); l=.30*(1-.35*abs(t-.55))*(.75 if i%2 else 1); m.rigid(*cone((x,6.16,z),(x*.97,6.16-l,z+.02),.062),(.96,.93,.82),h,n)
        for i in range(8): t=i/7; z=3.4+t*1.42; x=q*(.36-.12*t**2.2); l=.21*(.8 if i%2 else 1); m.rigid(*cone((x,6.0,z),(x*.98,6.0+l,z+.02),.055),(.96,.93,.82),j,n)
        for a in(-.42,0,.42): m.rigid(*cone((q*1.15+math.sin(a)*.92,.18,.35+math.cos(a)*.92),(q*1.15+math.sin(a)*1.22,.03,.35+math.cos(a)*1.24),.12),(.12,.10,.09),B.index('toe_'+('l' if q>0 else 'r')),n)
        for dx in(-.1,.1): m.rigid(*cone((q*.80+dx*1.0,3.24,3.08),(q*.80+dx*1.2,3.10,3.27),.05),(.12,.10,.09),B.index('fore_'+('l' if q>0 else 'r')),n)
    # back ridge
    R=[((0,7.0-.02*k,3.0-.2*k),'head') for k in range(1)]; path=[(6.55,2.35,'neck2'),(6.15,2.0,'neck2'),(5.75,1.72,'neck'),(5.42,1.4,'chest'),(5.15,.95,'chest'),(4.98,.45,'spine'),(4.82,-.05,'spine'),(4.62,-.55,'hip'),(4.36,-1.05,'tail1'),(4.12,-1.6,'tail1'),(3.93,-2.2,'tail2'),(3.75,-2.8,'tail2'),(3.62,-3.4,'tail3'),(3.52,-4.0,'tail3'),(3.48,-4.6,'tail4'),(3.48,-5.15,'tail4')]
    for i,(y,z,b) in enumerate(path): l=.42*math.sin(min(1,(i+2)/6)*1.57)*(1-.55*max(0,(i-7)/8)); V,F=cone((0,y-.08,z),(0,y+l,z-l*.45),.17,5); V[:,0]*=.55; m.rigid(V,F,(.84,.27,.13),B.index(b),n,True)
    m.pack('kyoryu',B,[B.index(par[b]) if b in par else -1 for b in B],J)
dog(); dino(); json.dump(dict(list=L,bin=base64.b64encode(bytes(buf)).decode()),open(OUT+'/beasts.json','w'),separators=(',',':'))
