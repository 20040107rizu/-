# The sleepers' heads. One mesh plan for every face and every expression, so that faces can melt from one into another.
from kit import *
import bmesh
RNG=np.random.default_rng(5)
def ico(n):
    bm=bmesh.new(); bmesh.ops.create_icosphere(bm,subdivisions=n,radius=1); bm.verts.ensure_lookup_table(); V=np.array([v.co[:] for v in bm.verts]); F=np.array([[v.index for v in f.verts] for f in bm.faces]); bm.free(); return V,F
D0,F0=ico(5)
def warp_dirs(D):                                      # crowd the vertices towards the face
    f=np.array([0,-.16,1.]); f/=np.linalg.norm(f); a=np.arccos(np.clip(D@f,-1,1)); b=a-.30*np.sin(a)*(1+.35*np.cos(a)); ax=D-(D@f)[:,None]*f; ax/=np.linalg.norm(ax,axis=1,keepdims=True)+1e-9; return f*np.cos(b)[:,None]+ax*np.sin(b)[:,None]
PATS=[(0,-.072,.044,.028)]+[(q*.052,.024,.034,.022) for q in (-1,1)]
def refine(V,F,near):                                 # finer triangles around the eyes and the mouth
    bm=bmesh.new(); vs=[bm.verts.new(v) for v in V]; [bm.faces.new([vs[i] for i in f]) for f in F]; bm.verts.ensure_lookup_table()
    for r in near:
        bm.verts.index_update(); W=warp_dirs(np.array([v.co[:] for v in bm.verts])); X=W[:,0]*.158/np.maximum(W[:,2],.2)*1.0; Y=-.01+W[:,1]*.158/np.maximum(W[:,2],.2); ok=np.zeros(len(W),bool)
        for cx,cy,a,b in PATS: ok|=(np.hypot((X-cx)/a,(Y-cy)/b)<r)&(W[:,2]>.3)
        e=[e for e in bm.edges if ok[e.verts[0].index] and ok[e.verts[1].index]]; bmesh.ops.subdivide_edges(bm,edges=e,cuts=1,use_grid_fill=True); bmesh.ops.triangulate(bm,faces=[f for f in bm.faces if len(f.verts)>3])
        for v in bm.verts: v.co.normalize()
    bm.verts.index_update(); V=np.array([v.co[:] for v in bm.verts]); F=np.array([[v.index for v in f.verts] for f in bm.faces]); bm.free(); return V,F
D0,F0=refine(D0,F0,(2.0,1.45))
EDG=np.unique(np.sort(np.concatenate([F0[:,[0,1]],F0[:,[1,2]],F0[:,[2,0]]]),1),axis=0)
def lap(P,mask,n=6,k=.5):
    d=np.zeros(len(P)); np.add.at(d,EDG[:,0],1); np.add.at(d,EDG[:,1],1)
    for _ in range(n): s=np.zeros_like(P); np.add.at(s,EDG[:,0],P[EDG[:,1]]); np.add.at(s,EDG[:,1],P[EDG[:,0]]); P=P+(s/d[:,None]-P)*(k*mask)[:,None]
    return P
EXP=dict(open=dict(eh=1.,brow=.006),happy=dict(ecurve=.012,brow=.004),squeeze=dict(ecurve=-.003,ew=.86,furrow=1.,brow=-.010,squ=1.),brow=dict(brow=.016),furrow=dict(furrow=1.,brow=-.004),
 O=dict(mh=.030,mw=-.006,jaw=.014),wide=dict(mh=.052,mw=.008,jaw=.030),smile=dict(mw=.014,mcurve=.016,cheek=1.),grit=dict(mw=.016,mh=.012,mcurve=-.002,cheek=.4),pucker=dict(mw=-.020,mh=.004,lip=1.),puff=dict(puff=1.),half=dict(eh=.34))
BASE=dict(eh=.0,ew=1.,ecurve=-.0085,brow=0.,furrow=0.,squ=0.,mh=.0040,mw=0.,mcurve=.0075,jaw=0.,lip=0.,cheek=0.,puff=0.)
SP=dict(skin='#f2bd98',lip='#d9826f',hair='#2a1d18',w=1.,jaw=1.,chin=1.,cheek=1.,nose=1.,nosew=1.,brow=1.,browc=None,eyeb=1.,mouthw=.034,stub=0.,old=0.,blush=.5,fat=0.,style='bed',ear=1.,tall=1.)
def surf(s,x):                                         # the head without its eyes and mouth
    w=s['w']; f=s['fat']; pf=x['puff']*.012; ck=x['cheek']*.010
    L=[E((0,.062,-.022),(.149*w,.150*s['tall'],.158),k=.05),E((0,-.050,.012),(.121*w*s['jaw']+f*.02,.118,.122),k=.09)]
    for q in (-1,1): L+=[E((q*(.072+f*.012)*w,-.052+ck,.076),(.056*s['cheek']+pf+f*.012,.050*s['cheek']+pf,.046*s['cheek']+pf),k=.07),E((q*.052*w,.026,.108),(.040,.030*s['eyeb'],.030),k=.028),E((q*.045*w,.062,.112),(.046,.016,.028),k=.03)]
    L+=[E((0,-.128*s['chin']-x['jaw']*.9,.072),(.043*w,.034,.036),k=.07),Cp((0,.030,.126),(0,-.004,.158),.012,.017,k=.03),E((0,-.012,.166),(.025*s['nosew']*s['nose'],.021*s['nose'],.024*s['nose']),k=.018)]
    for q in (-1,1): L.append(E((q*.019*s['nosew']*s['nose'],-.017,.150),(.013*s['nose'],.012*s['nose'],.016),k=.012))
    if f: L.append(E((0,-.150,.045),(.080+f*.03,.040+f*.012,.070),k=.06))
    return L
def cast(L,o,d,t0,t1):                                 # nearest hit marching from o+d*t0
    t=np.full(len(o),t0,float)
    for _ in range(26): t+=np.clip(total(L,o+d*t[:,None]),-.02,.09)*.9
    return np.clip(t,min(t0,t1),max(t0,t1))
CM=np.array([0,-.072]); 
def build(s,x):
    x={**BASE,**x}; L=surf(s,x); L0=surf(s,BASE); D=warp_dirs(D0); c=np.array([0,-.01,0.]); r=cast(L0,np.tile(c,(len(D),1)),-D,-.42,0); B0=c-D*r[:,None]
    r=cast(L,np.tile(c,(len(D),1)),-D,-.42,0); P=c-D*r[:,None]; n=len(P); skin=hexc(s['skin']); C=np.tile(skin,(n,1)); K=np.tile(np.array(mt('skin',.52)),(n,1)); mw=s['mouthw']; ex=.052*s['w']
    # the planar patches: base ellipse -> this expression's ellipse
    X0=B0[:,0].copy(); Y0=B0[:,1].copy(); front=B0[:,2]>.055; X1=P[:,0].copy(); Y1=P[:,1].copy(); inner=np.zeros(n); smo=np.zeros(n); mv=np.zeros(n,bool); lipb=np.zeros(n); lidb=np.zeros(n)
    pats=[('m',0,CM[1],mw,.020)]+[(q,q*ex,.024,.030,.016) for q in (-1,1)]
    for k,cx,cy,W0,H0 in pats:
        u,v=(X0-cx)/W0,(Y0-cy)/H0; rho=np.hypot(u,v); 
        g=.17 if k!='m' else .13; sn=front&(np.abs(rho-1)<g); rr=np.where(sn,1.,rho); u,v=u*rr/(rho+1e-9),v*rr/(rho+1e-9); rho=rr; fr=smst(rho,3.4 if k=='m' else 2.3,1.)*front
        if k=='m': W,H,cv=mw+x['mw'],max(x['mh'],.0022),x['mcurve']; dy=-x['mh']*.35
        else: W,H,cv=.030*x['ew'],max(.0165*x['eh'],.0009),x['ecurve']*(1-x['eh']); dy=0 if x['eh'] else -.004
        curve=(cv*(1-np.clip(np.abs(u),0,1.6)**2)*(-1)) if k=='m' else cv*(1-np.clip(np.abs(u),0,1.5)**2)
        ux,vy=cx+u*W0,cy+v*H0; tx=cx+u*W*(1 if 1 else 0); inn=np.clip(rho,0,1); ho=H0+(H-H0)*fr; ty=cy+dy*fr+v*ho+curve*fr
        tx=cx+u*(W0+(W-W0)*fr); X1=np.where(fr>0,X1+(tx-X0)*1.0,X1); Y1=np.where(fr>0,Y1+(ty-Y0),Y1); mv|=fr>0; smo=np.where(front&(rho>1.001)&(rho<2.6),1.,smo) if k=='m' or 1 else smo
        if k=='m':
            ins=front&(rho<.999); inner=np.where(ins,(1-rho**2),inner); C[ins]=hexc('#7a1f26')*(.35+.65*rho[ins,None]**2); K[ins]=mt('skin',.35); lp=np.exp(-((rho-1.16)/.20)**2)*front*(rho>.99); lipb=lp; C=C*(1-lp[:,None]*.85)+hexc(s['lip'])*lp[:,None]*.85; K[:,1]=np.where(lp>.4,.36,K[:,1])
        else:
            ins=front&(rho<.999); inner=np.where(ins,(1-rho**2)*.9+.12,inner); C[ins]=hexc('#2c1712'); lp=np.exp(-((rho-1.25)/.30)**2)*front*(rho>.99); lidb=np.maximum(lidb,lp); C=C*(1-lp[:,None]*.30)+hexc('#c98468')*lp[:,None]*.30*np.ones(3)
    i=np.nonzero(mv)[0]; o=np.stack([X1[i],Y1[i],np.zeros(len(i))],1); z=-cast(L,o,np.tile([0,0,-1.],(len(i),1)),-.30,-.02); Q=np.stack([X1[i],Y1[i],z],1); P[i]=Q
    P=lap(P,smo,5); P[:,2]+=lipb*(.0055+x['lip']*.010)+lidb*.0028; P[:,2]-=np.clip(inner,0,1.2)*.052
    # paint: rosy cheeks, nose, stubble, age
    for q in (-1,1): g=np.exp(-(((X0-q*.078*s['w'])/.034)**2+((Y0+.034)/.026)**2))*front*s['blush']; C=C*(1-g[:,None]*.42)+hexc('#ee7f70')*g[:,None]*.42
    g=np.exp(-((X0/.022)**2+((Y0+.012)/.020)**2))*front*(.30+.3*s['blush']); C=C*(1-g[:,None]*.45)+hexc('#ea8a74')*g[:,None]*.45
    for q in (-1,1): g=np.exp(-(((X0-q*.0105*s['nose'])/.0058)**2+((Y0+.0325*s['nose'])/.0042)**2))*front; C=C*(1-g[:,None]*.75)+hexc('#6b2f28')*g[:,None]*.75
    if s['stub']:
        g=smst(Y0,-.045,-.085)*smst(B0[:,2],-.01,.04)*s['stub']*(1-np.exp(-((X0/.036)**2+((Y0+.072)/.020)**2))); C=C*(1-g[:,None]*.34)+hexc('#6d6f7d')*g[:,None]*.34
    if s['old']:
        g=np.zeros(n)
        for j,yy in enumerate((.088,.102,.116)): g=np.maximum(g,np.exp(-((Y0-yy-.006*np.cos(X0*60+j))/.0016)**2)*smst(.070-np.abs(X0),0,.03))
        for q in (-1,1):
            for j in range(3): ax=X0*q-.092*s['w']; g=np.maximum(g,np.exp(-((Y0-.024-(j-1)*(.006+ax*.5))/.0014)**2)*smst(ax,0,.006)*smst(.030-ax,0,.012))
            g=np.maximum(g,np.exp(-((X0*q-(.036-(Y0+.02)*.55))/.0022)**2)*smst(Y0,-.075,-.055)*smst(-.012-Y0,0,.012))
        g=g*front*s['old']; C=C*(1-g[:,None]*.40)+hexc('#7a3f2c')*g[:,None]*.40; P=P-(P-c)/np.linalg.norm(P-c,axis=1,keepdims=True)*(g*.0016)[:,None]
    # hairline: the scalp is painted, hair sits on top
    hl=scalp(s,B0); C=C*(1-hl[:,None])+hexc(s['hair'])*hl[:,None]*.85
    V=[P];N=None; F=F0
    nn=np.zeros_like(P); f=np.cross(P[F[:,1]]-P[F[:,0]],P[F[:,2]]-P[F[:,0]]); 
    for j in range(3): np.add.at(nn,F[:,j],f)
    nn/=np.linalg.norm(nn,axis=1,keepdims=True)+1e-12
    m=Mod('head'); m.add(P,nn,F,C,K)
    zat=lambda p: np.stack([p[:,0],p[:,1],-cast(L,np.stack([p[:,0],p[:,1],0*p[:,0]],1),np.tile([0,0,-1.],(len(p),1)),-.30,-.02)],1)
    # lashes, eyeballs, brows
    bc=s['browc'] or s['hair']
    for q in (-1,1):
        t=np.linspace(-1.10,1.12,15)*q; W=.030*x['ew']; H=.0165*x['eh']; cv=x['ecurve']*(1-x['eh']); up=np.sqrt(np.clip(1-np.clip(np.abs(t),0,1)**2,0,1)); p=np.stack([q*ex+t*W,.024+(0 if x['eh'] else -.004)*1.+H*up+cv*(1-t**2),0*t],1); p=zat(p); p[:,2]+=.0045+.002*up; w=.0040*np.clip(1.25-np.abs(np.linspace(-1,1,15)*.9+.12)**3,.25,1); m.tube(p,w,'#2b1a16',mt('plain',.5),6)
        e=Tm(q*ex,.023,.094); m.ball(.0345,'#fbfaf6',mt('gloss',.12),e,seg=18); 
        ro=e@Rm('y',0); m.lathe([(.0148,.0314),(.0135,.0320),(.0078,.0338),(.0065,.0341),(0,.0347)],'#1c1210',mt('gloss',.1),20,ro@Rm('x',90)@Tm(0,.0009,0),cols=['#25140d','#4a2916','#6b3f22','#0b0808','#0b0808'],crease=170); m.ball(.0030,'#ffffff',mt('glow',.3,.9),e@Tm(.0055,.0085,.0338),seg=8)
        a=np.linspace(-1,1,13); br=x['brow']; fu=x['furrow']; by=.071+br+.010*(1-a**2)-.004*a*0; inn=(1-a*q*1)/2; by=by-fu*.013*inn**1.5+x['squ']*-.004; bx=q*ex*(1.04-fu*.10*1)+a*.034; p=zat(np.stack([bx,by,0*a],1)); p[:,2]+=.0035; th=.0075*s['brow']*np.clip(1.18-np.abs(a)**2.6,.22,1)*(.75+.35*inn); m.tube(p,th,bc,mt('fur',.7),8)
    # mouth: teeth and tongue
    mh,dw=x['mh'],x['mw']; W=mw+dw; a=np.linspace(-1,1,13); zc=float(zat(np.array([[0,CM[1],0]]))[0,2])
    tp=np.stack([a*W*.86,CM[1]+max(mh,.003)*.62*np.ones(13)+.004*0-x['mcurve']*(1-a**2)*.8-mh*.35,zc-.014-.016*a**2],1); m.tube(tp,np.full(13,.0058),'#fffaf0',mt('gloss',.2),8)
    lt=np.stack([a*W*.74,CM[1]-max(mh,.003)*1.25*np.ones(13)-x['mcurve']*(1-a**2)*.8-.004,zc-.018-.018*a**2],1); m.tube(lt,np.full(13,.0048),'#f7f0e2',mt('gloss',.2),8)
    m.ball(1.,'#e0726e',mt('skin',.3),Tm(0,CM[1]-mh*1.0-.005,zc-.030)@Sm(W*.62,.0085,.024),seg=14)
    t=np.linspace(-1.04,1.04,15); lp=zat(np.stack([t*(mw+dw),CM[1]-mh*.35-mh*np.sqrt(np.clip(1-t**2,0,1))-x['mcurve']*(1-t**2),0*t],1)); op=float(smst(mh,.006,.014)); lp[:,2]+=.0030-.02*op; m.tube(lp,.0019*(1-op*.9)*np.clip(1.2-np.abs(t)**4,.3,1),'#8c3f38',mt('skin',.5),6)
    for q in (-1,1):                                    # ears
        o=X(Tm(q*.146*s['w'],-.004,-.012),Rm('y',q*62),Sm(s['ear'])); m.clay([E((0,0,0),(.026,.036,.011),c=s['skin'],m=mt('skin',.5)),E((0,.002,.008),(.015,.023,.009),op='cut',k=.012),E((0,-.026,.002),(.013,.013,.009),k=.012,c=s['skin'],m=mt('skin',.5))],.0055,T=o)
    m.head_n=n; return m
def smst(x,a,b): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def scalp(s,P):
    if s['style'] in('monk',): return np.zeros(len(P))
    if s['style']=='old': return smst(P[:,1],-.03,.0)*smst(.135-P[:,1]+.03*np.sin(P[:,0]*70),0,.02)*smst(-P[:,2],.005,.035)
    y,z=P[:,1],P[:,2]; line=.105-1.05*np.clip(.085-z,0,.2)+(.030*np.exp(-(P[:,0]/.03)**2) if s['style'] in('bed','rock') else 0)+(.03 if s['style'] in ('ninja','bald') else 0); return smst(y,line-.006,line+.010)
# ---- hair: flat tapering locks laid over the skull
def lock(m,path,w,th,c,lift=None):
    p=np.array(path,float); n=len(p); t=np.gradient(p,axis=0); t/=np.linalg.norm(t,axis=1,keepdims=True)+1e-9; o=p-np.array([0,.03,-.01]); o/=np.linalg.norm(o,axis=1,keepdims=True); P=[];N=[];F=[];C=[]; ms=8; k=np.linspace(0,1,n); prof=np.clip(1.15*(1-k**2.2),.02,1)*(.55+.45*smst(k,0,.25))
    for i in range(n):
        s_=np.cross(t[i],o[i]); s_/=np.linalg.norm(s_)+1e-9; u=np.cross(s_,t[i])
        for j in range(ms): a=2*pi*j/ms; q=s_*math.cos(a)*w*prof[i]+u*math.sin(a)*th*prof[i]; P.append(p[i]+q); nn=s_*math.cos(a)/w+u*math.sin(a)/th; N.append(nn/np.linalg.norm(nn)); C.append(hexc(c)*(.78+.42*k[i]))
    for i in range(n-1):
        for j in range(ms): a,b=i*ms+j,i*ms+(j+1)%ms; F+=[(a,b,b+ms),(a,b+ms,a+ms)]
    m.add(P,N,F,np.clip(np.array(C),0,1),mt('fur',.45))
_tab={}
def table(L):                                          # skull radius over all directions, looked up afterwards
    k=repr(L)
    if k not in _tab:
        a=np.linspace(-pi,pi,97); e=np.linspace(-pi/2,pi/2,49); A,B=np.meshgrid(a,e,indexing='ij'); d=np.stack([np.sin(A)*np.cos(B),np.sin(B),np.cos(A)*np.cos(B)],-1).reshape(-1,3); _tab[k]=-cast(L,np.tile([0,.03,-.01],(len(d),1)),-d,-.42,0).reshape(97,49)
    return _tab[k]
def rad_at(L,d): 
    t=table(L); a=(math.atan2(d[0],d[2])+pi)/(2*pi)*96; e=(math.asin(max(-1,min(1,d[1])))+pi/2)/pi*48; i,j=min(int(a),95),min(int(e),47); u,v=a-i,e-j; return (t[i,j]*(1-u)+t[i+1,j]*u)*(1-v)+(t[i,j+1]*(1-u)+t[i+1,j+1]*u)*v
def onhead(L,az,el,r=.0):                               # a point on the skull seen from inside: az 0 = face, el up
    d=np.array([math.sin(az)*math.cos(el),math.sin(el),math.cos(az)*math.cos(el)]); c=np.array([0,.03,-.01]); return c+d*(rad_at(L,d)+r),d
def hair(m,s,seed=1):
    R=np.random.default_rng(seed); L=surf(s,BASE); st=s['style']; c=s['hair']
    def run(az,el,daz,length,lift,w,th,drop=1.,curl=0.,n=9):
        p=[]; a,e=az,el
        for i in range(n):
            k=i/(n-1); q,d=onhead(L,a,e,.006+lift*k**1.6); q=q+np.array([0,curl*k*k,0]); p.append(q); a+=daz/(n-1); e-=length*drop/(n-1)
        lock(m,p,w,th,c)
    if st in('bed','rock','short','exam'):
        k=1.7 if st=='rock' else 1.
        for ring,(el,cnt,ln,lf) in enumerate([(1.35,9,.75,.010),(1.02,15,.80,.016),(.70,18,.72,.018),(.42,16,.62,.016),(.15,12,.55,.012)]):
            for i in range(cnt):
                az=2*pi*(i+.5*(ring%2))/cnt+R.uniform(-.1,.1); f=math.cos(az)
                if el<.8 and f>.62: continue
                if el<.45 and f>.05: continue
                if st=='rock' and el<1.2 and f>.45: continue
                run(az,el+R.uniform(-.05,.05),R.uniform(-.5,.5),ln*k*R.uniform(.85,1.2),lf*R.uniform(.6,1.7),.034,.012)
        for i,az in enumerate(np.linspace(-.85,.85,8)): run(az+R.uniform(-.05,.05),1.02,R.uniform(-.25,.25)+.18,.40*R.uniform(.8,1.15)*(1.25 if st=='exam' else 1),.012,.026,.010)      # fringe
        # what the pillow did to it
        for az,el,h_,tw in ([(.5,1.25,.085,.6),(-.75,1.15,.105,-.5),(2.4,1.0,.11,.4),(-2.2,.8,.09,-.7),(3.1,1.3,.08,.3),(-.1,1.45,.095,.9),(1.5,.75,.07,.5)] if st!='short' else [(2.6,1.1,.06,.4),(-.6,1.2,.05,.4)]):
            p=[]; q,d=onhead(L,az,el,.004); side=np.cross(d,[0,1,0]); side/=np.linalg.norm(side)+1e-6
            for i in range(9): k_=i/8; p.append(q+d*h_*k*math.sin(k_*1.5)+side*tw*h_*k_*k_*k+np.array([0,-.35*h_*k_**3,0]))
            lock(m,p,.024,.011,c)
        if st=='rock':
            for i,az in enumerate(np.linspace(1.2,2*pi-1.2,15)): 
                q,d=onhead(L,az,.2,.012); p=[q+np.array([d[0]*.05*j/9+.01*math.sin(j+i),-.21*j/9,d[2]*.05*j/9]) for j in range(10)]; lock(m,p,.030,.012,c if i%3 else s.get('hair2','#c8324a'))
    if st=='sumo':
        for ring,(el,cnt) in enumerate([(1.2,12),(.85,18),(.5,18),(.2,14)]):
            for i in range(cnt):
                az=2*pi*(i+.5*(ring%2))/cnt
                if el<.45 and math.cos(az)>.25: continue
                q,d=onhead(L,az,el,.006); top=np.array([0,.222,-.045]); p=[]
                for j in range(8): k_=j/7; z=q*(1-k_)+top*k_; o=z-np.array([0,.03,-.01]); t=rad_at(L,o/np.linalg.norm(o)); z=np.array([0,.03,-.01])+o/np.linalg.norm(o)*max(t+.006,np.linalg.norm(o) if k_>.8 else 0); p.append(z)
                lock(m,p,.028,.010,c)
        m.tube([(0,.214,-.050),(0,.240,-.046)],[.020,.017],'#f4efe2',mt('cloth',.8),12); lock(m,[(0,.236,-.05),(0,.262,-.035),(0,.264,.005),(0,.250,.050),(0,.240,.085)],.030,.013,c); lock(m,[(0,.236,-.05),(0,.250,-.075),(0,.235,-.115),(0,.215,-.135)],.026,.012,c)
    if st=='old':
        for i in range(16): az=1.15+(2*pi-2.3)*i/15; run(az,.42,R.uniform(-.2,.2),.62,.014,.032,.012)
        for i in range(4): run(-.6+.4*i,1.1,.8,.5,.010,.010,.005)
    if st=='ninja' or st=='astro' or st=='monk' or st=='bald': pass
def lathe_on(m,*a,**k): m.lathe(*a,**k)
SLEEP=dict(
 jun=dict(skin='#f6c9a6',hair='#3a2618',w=.95,jaw=.94,nose=.86,stub=0,style='exam',brow=.85,cheek=.95,blush=.7),
 neda=dict(skin='#f0b994',stub=.65,style='bed',cheek=1.10,jaw=1.05,nose=1.08,nosew=1.08,brow=1.05,blush=.7),
 yama=dict(skin='#efb28a',hair='#17120f',w=1.10,jaw=1.16,cheek=1.24,nose=1.05,nosew=1.15,fat=1.,style='sumo',brow=1.35,blush=.8,ear=1.1),
 haya=dict(skin='#cf8f62',hair='#1a1210',w=.97,jaw=1.06,chin=1.10,cheek=.86,nose=1.02,nosew=.94,brow=1.25,stub=.15,style='short',blush=.25,tall=1.02),
 bou=dict(skin='#e9b48c',hair='#6b6b70',style='monk',old=.5,brow=1.5,browc='#4a4442',nose=1.12,cheek=1.05,ear=1.35,blush=.35),
 gen=dict(skin='#e2a981',hair='#efece4',style='old',old=1.,brow=2.1,browc='#f4f2ec',nose=1.22,nosew=1.08,w=.95,jaw=.90,chin=1.10,cheek=.90,ear=1.30,blush=.45,mouthw=.030),
 haka=dict(skin='#e6c3a6',hair='#8d949c',style='bed',old=.45,w=.92,jaw=.86,chin=1.14,cheek=.82,nose=1.16,nosew=.90,brow=1.3,browc='#6a6f76',stub=.35,blush=.15))
def band(m,s,y0,tilt,w,th,c,mm,lift=.007,n=56):          # a strap round the skull
    L=surf(s,BASE); p=[]
    for i in range(n):
        a=2*pi*i/n; d=np.array([math.sin(a),0,math.cos(a)]); o=np.array([0,y0+tilt*math.cos(a),0.]); r=float(-cast(L,(o)[None],-d[None],-.42,0)[0]); p.append(o+d*(r+lift))
    p=np.array(p); P=[];N=[];F=[];ms=8
    for i in range(n):
        o=p[i]-np.array([0,p[i][1],0]); o/=np.linalg.norm(o)+1e-9
        for j in range(ms): t=2*pi*j/ms; P.append(p[i]+o*math.cos(t)*th+np.array([0,1,0])*math.sin(t)*w); q=o*math.cos(t)/th+np.array([0,1,0])*math.sin(t)/w; N.append(q/np.linalg.norm(q))
    for i in range(n):
        for j in range(ms): a,b,c_,d=i*ms+j,i*ms+(j+1)%ms,((i+1)%n)*ms+j,((i+1)%n)*ms+(j+1)%ms; F+=[(a,b,d),(a,d,c_)]
    m.add(P,N,F,c,mm); return p
def full(name,x={},ao=False):
    s={**SP,**SLEEP[name]}; m=build(s,x); k=m.n; hair(m,s); m.name='head_'+name; cl,fu,gl=mt('cloth',.85),mt('fur',.7),mt('gloss',.08); L=surf(s,BASE)
    if name=='neda':                                      # the tie went where ties go after the third bar
        p=band(m,s,.092,-.012,.016,.0045,'#a83238',cl,.019); q,d=onhead(L,.95,.42,.012); m.clay([E(q,(.018,.016,.012),c='#a83238',m=cl),Cp(q,q+np.array([.020,-.070,-.010]),.012,.017,c='#a83238',m=cl,k=.01),Cp(q+np.array([.020,-.070,-.010]),q+np.array([.026,-.135,-.030]),.017,.012,c='#c9a13c',m=cl,k=.01),Cp(q,q+np.array([.034,-.060,-.034]),.010,.014,c='#8b272d',m=cl,k=.01)],.0055)
    if name=='jun':
        band(m,s,.088,-.010,.017,.0045,'#f6f3ea',cl,.019); q,d=onhead(L,0,.43,.0245); m.ball(1.,'#d8322e',cl,X(Tm(*q),Sm(.0145,.0145,.0035)),seg=18)
    if name=='haya':
        band(m,s,.090,-.010,.021,.006,'#e23b2e',cl,.018); band(m,s,.090,-.010,.006,.0075,'#ffffff',cl,.0185)
    def on(pts,o=.007): e=np.array([(x,y,0.) for x,y in pts]); z=-cast(L,e,np.tile([0,0,-1.],(len(e),1)),-.30,-.0); return [(x,y,float(k)+o) for (x,y),k in zip(pts,z)]
    if name=='gen':
        R=np.random.default_rng(3)
        for i in range(26):                               # beard
            u=R.uniform(-1,1); v=R.uniform(0,1); q=np.array([u*.052*(1-.2*v),-.112-.030*v,.100-.03*abs(u)]); l=.16*(1-.45*abs(u))*R.uniform(.8,1.1); lock(m,[q+np.array([u*.010*t,-l*t,.020*math.sin(t*2.6)+.004*math.sin(i+t*6)]) for t in np.linspace(0,1,8)],.019,.008,'#f2efe8')
        for q in (-1,1):
            a=on([(q*.006,-.049),(q*.018,-.050),(q*.032,-.054),(q*.046,-.064),(q*.056,-.080),(q*.062,-.098)],.0085); lock(m,a+[(q*.066,-.125,a[-1][2]+.004),(q*.067,-.158,a[-1][2]+.002)],.0135,.009,'#f7f5ef')
            for j in range(3): lock(m,[(q*(.040+.014*j),.082,.128-.006*j),(q*(.056+.016*j),.080,.134-.010*j),(q*(.070+.018*j),.058,.132-.012*j),(q*(.076+.018*j),.030,.128-.014*j)],.010,.006,'#f7f5ef')
    if name=='bou':
        for i in range(6): q,d=onhead(L,(-.10 if i%2 else .10),.86+.13*(i//2),.0006); m.ball(1.,'#a8714f',mt('skin',.6),X(Tm(*q),Sm(.0062,.0040,.0062)),seg=10)
    if name=='haka':                                       # night-vision goggles, pushed up
        band(m,s,.100,-.012,.010,.0045,'#2a2d33',mt('plain',.6),.019)
        for q in (-1,1):
            o=X(Tm(q*.036,.118,.142),Rm('x',-68)); m.lathe([(0,0),(.029,0),(.031,.006),(.031,.030),(.027,.034),(.024,.034),(.023,.030)],'#3b4149',mt('metal',.35),24,o); m.ball(1.,'#5dffa0',mt('glow',.2,.55),o@Tm(0,.029,0)@Sm(.0235,.006,.0235),seg=16)
        m.box(.026,.012,.014,'#3b4149',mt('metal',.35),.003,Tm(0,.128,.160)); 
        for i in range(9): u=(i-4)/4; lock(m,[(u*.018,-.128-.004*abs(u),.106),(u*.016,-.150,.112),(u*.008,-.178+.01*abs(u),.112)],.007,.005,'#8d949c')
        for q in (-1,1): lock(m,on([(q*.005,-.047),(q*.016,-.049),(q*.028,-.050),(q*.039,-.047),(q*.046,-.040)],.006),.0065,.005,'#8d949c')
    if ao: m.done(.16,rays=26)
    else: m.done(None)
    m.face_n=k; return m
def hood(m,s):
    L=surf(s,BASE); D=warp_dirs(D0)[::1]; c=np.array([0,-.01,0.]); r=cast(L,np.tile(c,(len(D),1)),-D,-.42,0); B0=c-D*r[:,None]; o=B0-c; o/=np.linalg.norm(o,axis=1,keepdims=True); P=B0+o*(.010+.004*np.sin(B0[:,1]*90+B0[:,0]*20))[:,None]; face=(B0[:,2]>.02)&(((B0[:,0]/.098)**2+((B0[:,1]-.018)/.105)**2)<1); keep=~face; P[face]=B0[face]-o[face]*.02; F=F0[keep[F0].any(1)]; nn=np.zeros_like(P); f=np.cross(P[F[:,1]]-P[F[:,0]],P[F[:,2]]-P[F[:,0]])
    for j in range(3): np.add.at(nn,F[:,j],f)
    nn/=np.linalg.norm(nn,axis=1,keepdims=True)+1e-9; u=np.unique(F); mp=-np.ones(len(P),int); mp[u]=np.arange(len(u)); m.add(P[u],nn[u],mp[F],'#2b2f4a',mt('cloth',.85)); m.clay([E((0,.105,.118),(.060,.022,.012),c='#8d93a6',m=mt('metal',.35)),E((0,.105,.132),(.012,.012,.006),c='#5c6278',m=mt('metal',.4),k=.004)],.005); 
    t=np.linspace(0,2*pi,41); e=np.stack([.098*np.cos(t),.018+.105*np.sin(t),0*t],1); e[:,2]=-cast(L,e,np.tile([0,0,-1.],(41,1)),-.30,-.0); e[:,2]+=.004; m.tube(e,.0085,'#343a5c',mt('cloth',.85),8,closed=True)
    for q in (-1,1): m.tube([(q*.02,.02,-.185),(q*.06,.0,-.215),(q*.09,-.05,-.225),(q*.10,-.11,-.215)],[.016,.024,.022,.010],'#2b2f4a',mt('cloth',.85),8)
