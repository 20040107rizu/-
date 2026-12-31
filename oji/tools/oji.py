# The ojisan themselves. Each one is modelled in a circle of radius 1 (the circle the physics uses), feet at y = -1, facing +z.
from kit import *
from scipy.spatial import Delaunay
# bones: 0 body 1 head 2 armL 3 foreL 4 armR 5 foreR 6 legL 7 legR 8 eyes 9 lids 10 browL 11 browR 12 mouth 13 mouthOpen 14 mouthO 15 hat 16 handR 17 handL 18 back
G=mt('gloss',.16); V=mt('gloss',.34,.3); SK=mt('skin',.46); CL=mt('cloth',.8); HR=mt('fur',.62); ME=mt('metal',.28); GO=mt('metal',.22,1.); PA=mt('plain',.7); INK='#241a18'
H=.050
import os
K=float(os.environ.get('K','1'))   # coarser copies for the small ones
if K!=1:
    _c,_l,_t,_b=Mod.clay,Mod.lathe,Mod.tube,Mod.ball
    Mod.clay=lambda m,parts,h=.02,**k: _c(m,parts,h*K,**k); Mod.lathe=lambda m,pts,c,mat=mt(),seg=24,*a,**k: _l(m,pts,c,mat,max(6,round(seg/K**.8)),*a,**k); Mod.tube=lambda m,path,r,c,mat=mt(),ms=8,*a,**k: _t(m,path,r,c,mat,max(4,round(ms/K**.7)),*a,**k); Mod.ball=lambda m,r,c,mat=mt(),T=None,b=None,seg=20,**k: _b(m,r,c,mat,T,b,max(6,round(seg/K**.7)),**k)
def surfz(parts,x,y,z0=1.6):
    z=np.full(np.shape(x),z0); P=np.stack([np.asarray(x,float),np.asarray(y,float),z],-1)
    for _ in range(46): P[...,2]-=np.clip(total(parts,P),-.05,.2)*.92
    return P[...,2]
def grad(parts,P,e=.012): N=np.stack([total(parts,P+np.eye(3)[i]*e)-total(parts,P-np.eye(3)[i]*e) for i in range(3)],-1); return N/(np.linalg.norm(N,axis=-1,keepdims=True)+1e-9)
def inside(poly,p):
    r=np.zeros(len(p),bool); n=len(poly)
    for i in range(n):
        a,b=poly[i],poly[(i+1)%n]; c=((a[1]>p[:,1])!=(b[1]>p[:,1])); r^=c&(p[:,0]<(b[0]-a[0])*(p[:,1]-a[1])/((b[1]-a[1]) if abs(b[1]-a[1])>1e-9 else 1e-9)+a[0])
    return r
def wrap(m,parts,poly,c,mat=CL,lift=.014,b=0,st=.055*K**.8,back=False):   # a piece of cloth laid on the front of the clay
    q=np.array(poly,float); B=[]
    for i in range(len(q)):
        a,e=q[i],q[(i+1)%len(q)]; k=max(1,int(np.linalg.norm(e-a)/st)); B+=[a+(e-a)*t/k for t in range(k)]
    B=np.array(B); lo,hi=q.min(0),q.max(0); gx,gy=np.meshgrid(np.arange(lo[0]+st/2,hi[0],st),np.arange(lo[1]+st/2,hi[1],st)); I=np.stack([gx.ravel(),gy.ravel()],1); I=I[inside(q,I)] if len(I) else I
    if len(I): I=I[np.min(np.linalg.norm(I[:,None]-B[None],axis=2),1)>st*.45]
    A=np.concatenate([B,I]) if len(I) else B; F=Delaunay(A).simplices; F=F[inside(q,A[F].mean(1))]; e1=A[F[:,1]]-A[F[:,0]]; e2=A[F[:,2]]-A[F[:,0]]; bad=e1[:,0]*e2[:,1]-e1[:,1]*e2[:,0]<0; F[bad]=F[bad][:,::-1]
    z=surfz(parts,A[:,0],A[:,1]); P=np.concatenate([A,z[:,None]],1); N=grad(parts,P); n=len(B); P=P+N*lift; R=P[:n]-N[:n]*lift*2.2; c0=q.mean(0); o=np.concatenate([B-c0,np.zeros((n,1))],1); o/=np.linalg.norm(o,axis=1,keepdims=True)+1e-9
    PP=np.concatenate([P,P[:n],R]); NN=np.concatenate([N,o*.7+N[:n]*.7,o]); k=len(P); F2=[]
    for i in range(n): j=(i+1)%n; F2+=[(k+i,k+n+i,k+n+j),(k+i,k+n+j,k+j)]
    a2=.5*np.sum(q[:,0]*np.roll(q[:,1],-1)-np.roll(q[:,0],-1)*q[:,1]); F2=np.array(F2); F2=F2 if a2>0 else F2[:,::-1]
    return m.add(PP,NN,np.concatenate([F,F2]),c,mat,None,b)
def on(parts,x,y,lift=0.):
    z=float(surfz(parts,np.array([x]),np.array([y]))[0]); p=np.array([[x,y,z]]); n=grad(parts,p)[0]; return p[0]+n*lift,n
def stick(p,n,roll=0):     # local z along the surface normal
    n=n/np.linalg.norm(n); x=np.cross([0,1,0],n); x/=np.linalg.norm(x); y=np.cross(n,x); M=np.eye(4); M[:3,0]=x; M[:3,1]=y; M[:3,2]=n; M[:3,3]=p; return M@Rm('z',roll)
def arc(w,h,n=9,sag=1): return [((t-.5)*w,(1-(2*t-1)**2)*h*sag,0) for t in np.linspace(0,1,n)]
def onarc(parts,cx,cy,w,h,lift=.01,n=9,tilt=0.):
    r=[]
    for x,y,_ in arc(w,h,n): X_=cx+x*math.cos(tilt)-y*math.sin(tilt); Y_=cy+x*math.sin(tilt)+y*math.cos(tilt); r.append(on(parts,X_,Y_,lift)[0])
    return r
def ring(m,parts,y0,y1,c,mat=CL,lift=.02,b=0,seg=40,ny=5):   # a band that really follows the belly
    seg=max(18,round(seg/K**.8)); a=np.linspace(0,2*pi,seg,endpoint=False); ys=np.linspace(y0,y1,ny); A,Y=np.meshgrid(a,ys); D=np.stack([np.sin(A),0*A,np.cos(A)],-1); P=D*1.35; P[...,1]=Y
    for _ in range(40): P-=D*np.clip(total(parts,P),-.05,.25)[...,None]*.92
    N=grad(parts,P); e=np.sin(np.linspace(0,pi,ny))[:,None,None]; Q=P+N*(lift*(.15+.85*e**.5)); F=[]
    for j in range(ny-1):
        for i in range(seg): p,q=j*seg+i,j*seg+(i+1)%seg; F+=[(p,q,q+seg),(p,q+seg,p+seg)]
    up=np.zeros_like(N); up[0,:,1]=-1; up[-1,:,1]=1; return m.add(Q.reshape(-1,3),(N+up*.8).reshape(-1,3),F,c,mat,None,b)
def taper(n,r,e=.35): return [r*(e+(1-e)*math.sin(pi*t)**.6) for t in np.linspace(0,1,n)]
def ell(m,p,s,c,mat,b,T=None,seg=14): return m.ball(1,c,mat,X(T if T is not None else np.eye(4),Tm(*p),Sm(*s)),b,seg=seg)
# ---- heads
def head(m,s):
    sk=s.get('skin','#f0b98f'); w,h,d=s.get('hs',(.60,.54,.54)); y=s.get('hy',.27); jw,jy=s.get('jaw',(.46,-.24)); ck=s.get('cheek',.0); dark=np.clip(hexc(sk)*np.array([.93,.80,.76]),0,1)
    P=[E((0,y,0),(w,h,d),c=sk,m=SK,b=1),E((0,y+jy,.05),(jw,.30,.42),c=sk,m=SK,b=1,k=.20)]
    if ck: 
        for q in(-1,1): P.append(E((q*w*.62,y-.17,.20),(ck,ck*.86,ck*.8),c=sk,m=SK,b=1,k=.12))
    if s.get('dome'): P.append(E((0,y+h*.72,-.02),(w*.74,h*.74,d*.74),c=sk,m=SK,b=1,k=.14))
    core=list(P); pk=np.clip(hexc(sk)*np.array([1.04,.80,.76]),0,1); es=s.get('ear',.13)
    if es:
        for q in(-1,1): P+=[E((q*(w*.985),y-.02,-.02),(es*.62,es,es*.55),c=sk,m=SK,b=1,k=.05),E((q*(w*.985+es*.42),y-.02,.03),(es*.30,es*.55,es*.34),c=dark,m=SK,b=1,op='cut',k=.03)]
    ny=y+s.get('ny',-.085); nt=s.get('nose','ball'); nz=float(surfz(core,np.array([0.]),np.array([ny]))[0]); nr=s.get('nr',.115)
    if nt=='ball': P.append(E((0,ny,nz+nr*.45),(nr*1.08,nr*.94,nr),c=pk,m=SK,b=1,k=.03))
    elif nt=='long': P.append(Cp((0,ny+.10,nz-.02),(0,ny-.04,nz+nr*1.1),nr*.55,nr*.86,c=pk,m=SK,b=1,k=.04))
    elif nt=='wide': P+=[E((0,ny,nz+nr*.4),(nr*.95,nr*.85,nr*.9),c=pk,m=SK,b=1,k=.03)]+[E((q*nr*.95,ny-.02,nz+nr*.05),(nr*.55,nr*.5,nr*.55),c=pk,m=SK,b=1,k=.04) for q in(-1,1)]
    elif nt=='hook': P+=[Cp((0,ny+.13,nz-.05),(0,ny-.01,nz+nr*1.0),nr*.50,nr*.72,c=pk,m=SK,b=1,k=.03),E((0,ny-.045,nz+nr*.72),(nr*.62,nr*.5,nr*.5),c=pk,m=SK,b=1,k=.03)]
    elif nt=='tengu': P.append(Cp((0,ny,nz-.02),(0,ny+.03,nz+.52),nr*.72,nr*.56,c=pk,m=SK,b=1,k=.05))
    elif nt=='small': P.append(E((0,ny,nz+nr*.2),(nr*.6,nr*.5,nr*.5),c=pk,m=SK,b=1,k=.03))
    m.clay(P,H,colk=60); C=core
    # cheeks: a breath of red
    for q in(-1,1):
        if s.get('blush',1): p,n=on(C,q*w*.60,y-.13,.004); ell(m,(0,0,0),(.085,.055,.012),np.clip(hexc(sk)*np.array([1.05,.72,.68]),0,1),SK,1,stick(p,n),10)
    ey=y+s.get('ey',.055); ex=s.get('ex',.235); et=s.get('eye','dot'); er=s.get('er',.066); m.meta['piv']={8:[0,ey,.4],9:[0,ey,.4]}
    for q in(-1,1):
        p,n=on(C,q*ex,ey,.0); T=stick(p,n)
        if et=='dot': ell(m,(0,0,.005),(er*.86,er*1.12,er*.42),INK,G,8,T); ell(m,(-er*.26,er*.42,er*.40),(er*.27,er*.27,er*.14),'#fffdf6',mt('glow',.3,.25),8,T,8)
        elif et in('big','glare','sleepy'):
            ell(m,(0,0,0),(er*1.5,er*1.5,er*.5),'#fffaf0',G,8,T,16); g=0 if et=='big' else .1; ell(m,(-q*er*g*1.2,-er*.1,er*.36),(er*.80,er*.88,er*.26),INK,G,8,T); ell(m,(-er*.30,er*.34,er*.60),(er*.26,er*.26,er*.10),'#fffdf6',mt('glow',.3,.25),8,T,8)
            if et!='big': m.box(er*3.3,er*1.5,er*.9,sk,SK,er*.3,X(T,Tm(0,er*(1.18 if et=='glare' else .98),er*.25),Rm('z',q*(15 if et=='glare' else -6))),8)
        elif et=='smile': m.tube([(x,yy-er*.2,.012) for x,yy,_ in arc(er*2.6,er*1.1)],taper(9,er*.34,.5),INK,G,6,T,8)
        elif et=='line': m.tube([(x,yy,.012) for x,yy,_ in arc(er*2.5,-er*.35)],taper(9,er*.34,.5),INK,G,6,T,8)
        elif et=='alien': ell(m,(0,0,-.01),(er*1.45,er*1.9,er*.6),'#17181f',mt('gloss',.06),8,X(T,Rm('z',-q*20)),18); ell(m,(-er*.4,er*.75,er*.42),(er*.36,er*.42,er*.14),'#ffffff',mt('glow',.3,.4),8,T,8)
        elif et=='light': ell(m,(0,0,0),(er*1.55,er*.95,er*.5),'#fff7d2',mt('glow',.3,.9),8,T,16)
        m.tube([(x,yy,.014) for x,yy,_ in arc(er*2.7,-er*.95)],taper(9,er*.36,.45),INK,G,6,T,9)
    if s.get('eye3'): p,n=on(C,0,y+h*.62,0); T=stick(p,n); ell(m,(0,0,0),(.075,.105,.035),'#fffaf0',G,1,T); ell(m,(0,0,.026),(.038,.05,.016),'#c9761c',mt('glow',.3,.5),1,T)
    hc=s.get('hair','#2c2422'); bc=s.get('browc',hc); bw,bh,bt,br=s.get('brow',(.20,.05,0,.034)); by=ey+s.get('by',.155)
    for q in(-1,1):
        b=10 if q<0 else 11; pts=onarc(C,q*ex,by,bw,bh,.012,8,q*rad(bt)); m.tube(pts,taper(8,br,.55),bc,HR,7,None,b); m.meta['piv'][b]=[q*ex,by,float(pts[4][2])]
    my=y+s.get('my',-.255); mw=s.get('mw',.20); m.meta['piv'].update({12:[0,my,.4],13:[0,my,.4],14:[0,my,.4]}); mz,mn=on(C,0,my,0); lip=np.clip(hexc(sk)*np.array([.62,.36,.34]),0,1); ms=s.get('mouth',-.3)
    m.tube(onarc(C,0,my-.0,mw,mw*ms,.006),taper(9,.021,.45),lip,SK,6,None,12)
    T=stick(mz,mn); ell(m,(0,0,-.012),(mw*.52,.082,.035),'#5a1a1e',V,13,T,16); ell(m,(0,-.045,.006),(mw*.30,.034,.024),'#e0757a',V,13,T,10); m.box(mw*.66,.028,.02,'#fffaf0',G,.008,X(T,Tm(0,.052,.016)),13)
    ell(m,(0,0,-.01),(.046,.052,.03),'#5a1a1e',V,14,T,12); m.torus(.050,.017,lip,SK,14,6,X(T,Rm('x',90),Sm(1,1,1.1)),14)
    # whiskers
    mu=s.get('mus'); muc=s.get('musc',hc); uy=my+.085
    if mu=='thick':
        for q in(-1,1): m.tube([on(C,q*x,uy+dy,.03)[0] for x,dy in((.01,.02),(.07,.018),(.13,-.005),(.185,-.045))],[.045,.056,.046,.018],muc,HR,8,None,1)
    elif mu=='handle':
        for q in(-1,1): m.tube([on(C,q*x,uy+dy,.03)[0] for x,dy in((.01,.01),(.08,-.012),(.17,-.028),(.25,.012),(.285,.085),(.25,.12))],[.044,.052,.038,.026,.018,.012],muc,HR,8,None,1)
    elif mu=='chobi': m.box(.13,.062,.05,muc,HR,.024,stick(*on(C,0,uy+.012,.012)),1)
    elif mu=='thin':
        for q in(-1,1): m.tube([on(C,q*x,uy+dy,.014)[0] for x,dy in((.025,.018),(.10,.0),(.18,-.03))],[.017,.019,.009],muc,HR,6,None,1)
    elif mu=='walrus':
        for q in(-1,1): m.tube([on(C,q*x,uy+dy,.035)[0] for x,dy in((.005,.03),(.08,.005),(.15,-.06),(.18,-.15))],[.06,.075,.062,.028],muc,HR,8,None,1)
    elif mu=='catfish':
        for q in(-1,1): m.tube([on(C,q*.05,uy+.01,.012)[0],on(C,q*.16,uy-.02,.03)[0],np.array([q*.36,uy-.06,.46]),np.array([q*.46,uy-.24,.44]),np.array([q*.44,uy-.40,.44])],[.02,.024,.02,.015,.007],muc,HR,6,None,1)
    be=s.get('beard'); bdc=s.get('beardc',muc)
    if be=='long':
        B=[Cp((0,my-.10,mz[2]-.02),(0,my-.52,mz[2]+.06),.20,.11,c=bdc,m=HR,b=1),Cp((0,my-.5,mz[2]+.06),(.03,my-.74,mz[2]+.02),.10,.02,c=bdc,m=HR,b=1,k=.05)]+[Cp((q*w*.80,y-.10,.16),(q*.13,my-.18,mz[2]-.05),.075,.14,c=bdc,m=HR,b=1,k=.06) for q in(-1,1)]+[E((0,my+.0,mz[2]+.03),(.11,.055,.12),op='cut',k=.03)]; m.clay(B,H*.95)
    elif be=='full':
        B=[E((0,my-.10,mz[2]-.16),(.40,.23,.26),c=bdc,m=HR,b=1)]+[E((q*w*.74,y-.12,.10),(.14,.24,.24),c=bdc,m=HR,b=1,k=.08) for q in(-1,1)]+[E((x,my-.22+dy,mz[2]-.02),(.10,.10,.09),c=bdc,m=HR,b=1,k=.04) for x,dy in((-.22,.05),(0,-.05),(.22,.05),(-.11,-.02),(.11,-.02))]+[E((0,my+.005,mz[2]+.02),(.12,.06,.14),op='cut',k=.03)]; m.clay(B,H*.95)
    elif be=='goat': m.clay([Cp((0,my-.10,mz[2]-.03),(0,my-.25,mz[2]+.03),.07,.02,c=bdc,m=HR,b=1)],H*.7)
    elif be=='stub':
        for i in range(17):
            x=(i-8)*.045; yy=my-.10-.05*math.cos(x*4)+(.02 if i%2 else -.02); p,n=on(C,x,yy,.002); ell(m,(0,0,0),(.011,.013,.008),np.clip(hexc(sk)*.52,0,1),SK,1,stick(p,n),6)
    gl=s.get('glass')
    if gl:
        gc=s.get('glassc','#2a2522'); gr=s.get('gr',.135); z=max(on(C,ex,ey,0)[0][2],on(C,ex-.05,ey,0)[0][2])+.055
        for q in(-1,1):
            T=X(Tm(q*ex*1.0,ey,z),Rm('y',q*10))
            if gl=='round': m.torus(gr,.017,gc,V,22,7,X(T,Rm('x',90)),1)
            else: rr=.05; m.tube([(math.copysign(gr*1.12-rr,math.cos(a))+rr*math.cos(a),math.copysign(gr*.78-rr,math.sin(a))+rr*math.sin(a),0) for a in np.linspace(0,2*pi,25)+.01],.021,gc,V,6,T,1,closed=True)
            m.tube([(q*(ex+gr*1.05),ey+.02,z-.02),(q*(w*.98),ey+.02,.10),(q*(w*1.0),ey,-.04)],.014,gc,V,6,None,1); m.quad(gr*.34,gr*.95,(0,0,0,0),mt('glow',.2,.20),X(T,Tm(-gr*.32,gr*.12,.004),Rm('z',-24)),1,'#ffffff')
        m.tube([(-(ex-gr),ey+.02,z),(0,ey+.045,z+.02),(ex-gr,ey+.02,z)],.016,gc,V,6,None,1)
    m.meta.update(hat=[round(y+h*(1.0 if not s.get('dome') else 1.46),3),round(w if not s.get('dome') else w*.8,3)],eye=[ey,ex,round(float(on(C,ex,ey)[0][2]),3)],nose=[ny,round(nz+nr,3)],mouth=[my,round(float(mz[2]),3)],headc=[y,w,h]); s['_C']=C; return C
# ---- hair
def hair(m,s,C):
    t=s.get('style'); c=s.get('hair','#2c2422'); w,h,d=s.get('hs',(.60,.54,.54)); y=s.get('hy',.27); e=1.055; top=y+h
    def cap(front,side,extra=[],grow=e,back=-.28): # a cap of hair with the face cut out of it
        return [E((0,y+.012,-.015),(w*grow,h*grow,d*grow),c=c,m=HR,b=1)]+extra+[Bx((0,y+front-.6,.55),(side,.6,.62),.10,op='cut',k=.06),Bx((0,y+back-.6,0),(1.2,.6,1.2),.04,op='cut',k=.05)]
    def sides(): return [E((q*w*.90,y-.0,-.10),(.13,.20,.30),c=c,m=HR,b=1,k=.05) for q in(-1,1)]+[E((0,y-.02,-d*.80),(w*.84,.20,.16),c=c,m=HR,b=1,k=.06)]
    if t=='shichisan': m.clay(cap(.30,w*.90,[E((.22,top-.07,.30),(.36,.15,.26),c=c,m=HR,b=1,k=.05),E((-.34,top-.10,.22),(.20,.13,.24),c=c,m=HR,b=1,k=.03),Cp((-.16,top+.05,.36),(-.20,top+.03,-.20),.022,.022,op='cut',k=.02)]),H)
    elif t=='bald': m.clay(sides(),H)
    elif t=='tufts': m.clay([q for k in(-1,1) for q in(E((k*w*.98,y+.04,-.08),(.15,.15,.20),c=c,m=HR,b=1),E((k*w*1.05,y+.15,-.10),(.10,.10,.13),c=c,m=HR,b=1,k=.05),E((k*w*1.04,y-.08,-.10),(.10,.10,.13),c=c,m=HR,b=1,k=.05))],H)
    elif t=='barcode':
        m.clay(sides(),H); 
        for i in range(6): z=.34-i*.12; m.tube([on([E((0,y,0),(w,h,d))],0,0)[0]*0+np.array([x,y+h*math.sqrt(max(0,1-(x/w)**2-(z/d)**2))+.012,z]) for x in np.linspace(-w*.80,w*.80,9)*math.sqrt(max(.2,1-(z/d)**2))],taper(9,.026,.6),c,HR,6,None,1)
    elif t=='curly': r=np.random.default_rng(4); m.clay([E((math.cos(a)*w*.80*k,y+.12+.46*math.sqrt(max(0,1-k*k*.75)),math.sin(a)*d*.72*k-.08),(.155,.145,.155),c=c,m=HR,b=1,k=.035) for k,n in((0,1),(.55,6),(1.,11)) for a in np.linspace(0,2*pi,n,endpoint=False)+k if not(math.sin(a)*k>.72)],H)
    elif t=='allback': m.clay(cap(.31,w*.88,[Cp((x,top-.13,.40-abs(x)*.25),(x*1.15,top-.03-abs(x)*.16,-.12),.105,.13,c=c,m=HR,b=1,k=.10) for x in(-.36,-.18,0,.18,.36)],1.04),H)
    elif t=='slick': m.clay(cap(.30,w*.80,[Cp((q*w*.93,y+.05,.18),(q*w*.88,y-.16,.24),.05,.035,c=c,m=HR,b=1,k=.04) for q in(-1,1)],1.045),H)
    elif t=='crew': m.clay(cap(.31,w*.86,[Bx((0,top-.02,-.02),(.44,.12,.40),.09,c=c,m=HR,b=1,k=.06)],1.03),H)
    elif t=='punch': r=[(x,z) for x in np.linspace(-.44,.44,6) for z in np.linspace(-.42,.36,6)]; m.clay(cap(.32,w*.88,[E((x*1.0+(.04 if i%2 else 0),y+h*math.sqrt(max(.05,1-(x/w)**2-(z/d)**2))+.02,z),(.075,.075,.075),c=c,m=HR,b=1,k=.02) for i,(x,z) in enumerate(r)],1.02),H)
    elif t=='afro': m.clay([E((0,y+.24,-.08),(.80,.66,.62),c=c,m=HR,b=1),E((0,y-.16,.62),(w*.96,.44,.52),op='cut',k=.10)],H)
    elif t=='regent': m.clay(cap(.33,w*.88,[Cp((-.16,top-.02,.40),(.16,top-.02,.40),.17,.17,c=c,m=HR,b=1,k=.10),Cp((-.14,top+.0,.60),(.14,top+.0,.60),.14,.14,c=c,m=HR,b=1,k=.08)]),H)
    elif t=='long': m.clay(cap(.36,w*.82,[Cp((q*w*.95,y+.0,-.12),(q*w*1.05,y-.52,-.10),.15,.10,c=c,m=HR,b=1,k=.10) for q in(-1,1)]+[Cp((0,y,-.36),(0,y-.55,-.36),.36,.26,c=c,m=HR,b=1,k=.10)],back=-.9),H)
    elif t=='bun': m.clay(sides()+[E((0,top+.10,-.02),(.15,.14,.15),c=c,m=HR,b=1)],H); m.torus(.11,.03,s.get('band','#c8432f'),CL,14,6,Tm(0,top-.0,-.02),1)
    elif t=='mage': m.clay(sides()+[Cp((0,top+.05,-.24),(0,top+.12,.10),.085,.075,c=c,m=HR,b=1),E((0,top-.02,-.26),(.20,.10,.18),c=c,m=HR,b=1,k=.05)],H)
    elif t=='curls': # powdered curls of a king
        m.clay([E((q*w*1.0,y-.02-.18*i,-.08+.02*i),(.17,.12,.18),c=c,m=HR,b=1,k=.025) for q in(-1,1) for i in range(-1,3)]+[E((0,y,-.40),(.50,.52,.24),c=c,m=HR,b=1,k=.05)],H)
    elif t=='flow': m.clay([Cp((q*w*.96,y+.02,-.06),(q*(w+.18),y-.46,-.06),.12,.05,c=c,m=HR,b=1,k=.06) for q in(-1,1)]+[Cp((0,y+.0,-.44),(0,y-.6,-.42),.34,.18,c=c,m=HR,b=1,k=.10)],H)
    elif t=='rays': # the hair of the almighty: a sun
        for i in range(17): a=rad(-28+i*14.75); r0,r1=.60,(.98 if i%2 else .86); m.tube([(math.cos(a)*r0,y+.10+math.sin(a)*r0,-.12),(math.cos(a)*(r0+r1)/2+.02*math.sin(i),y+.10+math.sin(a)*(r0+r1)/2,-.13),(math.cos(a)*r1,y+.10+math.sin(a)*r1,-.12)],[.10,.075,.012],c,HR,8,None,1)
        m.clay(sides(),H)
# ---- bodies
def body(m,s):
    w,h,d=s.get('bs',(.54,.46,.46)); y=s.get('byy',-.44); a=s.get('c1','#2b3f66'); b=s.get('c2','#f4efe4'); c=s.get('c3','#c23b30'); sk=s.get('skin','#f0b98f'); sho=s.get('shoe','#2b2320'); pt=s.get('pants',a); o=s.get('fit','suit'); mat=s.get('mat',CL); sh=s.get('sh',.43)
    P=[E((0,y,0),(w,h,d),c=a,m=mat),E((0,y+h*.52,-.01),(sh*.86,.26,.32),c=a,m=mat,k=.14)]; robe=o in('robe','toga','kimono','king')
    if robe: P.append(Cp((0,y-.02,0),(0,-.80,0),w*.92,w*1.02,c=a,m=mat,k=.10)); P.append(Bx((0,-1.35,0),(1.2,.40,1.2),.02,op='cut',k=.04))
    elif o=='tank': P[0]=E((0,y,0),(w,h,d),c=b,m=mat); P[1]=E((0,y+h*.52,-.01),(sh*.86,.26,.32),c=b,m=mat,k=.14); P.append(E((0,y-h*.62,0),(w*.90,h*.50,d*.90),c=pt,m=mat,k=.05,pri=.0))
    else: P.append(E((0,y-h*.66,0),(w*.88,h*.46,d*.86),c=pt,m=mat,k=.06))
    m.clay(P,H,colk=130); C=P
    fy=lambda k: y+h*k
    if o in('suit','double','vest','tux'):
        vw=.17 if o!='double' else .135; vb=fy(.10) if o!='double' else fy(.30); wrap(m,C,[(-vw,fy(.99)),(vw,fy(.99)),(.015,vb),(-.015,vb)],b,CL,.012)
        if s.get('neck','tie')=='tie': tx=.042; tb=vb-.02 if o=='suit' else vb+.02; wrap(m,C,[(-tx*.6,fy(.92)),(tx*.6,fy(.92)),(tx*1.25,tb+.07),(0,tb-.0),(-tx*1.25,tb+.07)],c,CL,.030); ell(m,(0,0,0),(.052,.04,.035),c,CL,0,Tm(*on(C,0,fy(.90),.035)[0]),10)
        else:
            for q in(-1,1): p=on(C,0,fy(.44),.055)[0]; m.tube([p,p+np.array([q*.08,.0,0]),p+np.array([q*.17,.005,-.02])],[.025,.055,.085],c,CL,8)
            ell(m,on(C,0,fy(.44),.075)[0],(.038,.042,.034),np.clip(hexc(c)*.85,0,1),CL,0,None,8)
        lc=np.clip(hexc(a)*(.80 if np.mean(hexc(a))>.25 else 1.5),0,1)
        for q in(-1,1): wrap(m,C,[(q*vw*.92,fy(1.0)),(q*(vw+.10),fy(.86)),(q*(vw+.085),fy(.62)),(q*(vw+.125),fy(.60)),(q*.035,vb+.02),(q*.012,vb-.02)],lc,mat,.026)
        for i in range(2): 
            for q in((0,) if o!='double' else (-1,1)): p,n=on(C,q*.12,vb-.11-.15*i,.006); m.cyl(.026,.022,s.get('btn','#e9d9a8'),V,seg=10,T=X(stick(p,n),Rm('x',90)))
        if o!='vest': p=[(.20,fy(.52)),(.33,fy(.55)),(.325,fy(.45)),(.205,fy(.42))]; wrap(m,C,p,s.get('chief',b),CL,.018)
    elif o=='tank': 
        for q in(-1,1): wrap(m,C,[(q*.13,fy(1.02)),(q*.02,fy(.74)),(-q*.0,fy(.74)),(-q*.0,fy(1.04))],sk,SK,.014)
        if s.get('band'): ring(m,C,y+h*math.sin(rad(-26)),y+h*math.sin(rad(16)),s['band'],mt('cloth',.9))
    elif o in('kimono','happi'):
        for q in(1,-1): wrap(m,C,[(q*.20,fy(1.0)),(q*.10,fy(1.0)),(-q*.10,fy(.20)),(-q*.02,fy(.12)),(q*.16,fy(.70))],b if o=='kimono' else c,CL,.02+(.012 if q>0 else 0))
        wrap(m,C,[(-.09,fy(1.0)),(.09,fy(1.0)),(0,fy(.62))],sk if o=='happi' else b,SK if o=='happi' else CL,.010); ring(m,C,y+h*math.sin(rad(-22)),y+h*math.sin(rad(6)),s.get('obi',c),CL)
    elif o=='robe': wrap(m,C,[(-.15,fy(1.0)),(.15,fy(1.0)),(.02,fy(.05)),(-.02,fy(.05))],b,CL,.014); ring(m,C,y+h*math.sin(rad(-24)),y+h*math.sin(rad(-8)),c,CL); m.tube([on(C,.10,fy(-.28),.03)[0],on(C,.14,fy(-.6),.05)[0],on(C,.12,fy(-.95),.04)[0]],[.025,.03,.02],c,CL,6)
    elif o=='toga': 
        for i in range(5): t=i/4; m.tube([on(C,x,fy(.95-1.35*k)+t*.0-(.10+.13*i)*(1-k)*.0-.085*i*math.sin(k*pi),.016)[0] for k in np.linspace(.03,.97,9) for x in [(-.38+.80*k)]],taper(9,.034,.5),b if i%2 else a,CL,7)
        ring(m,C,y+h*math.sin(rad(-20)),y+h*math.sin(rad(-6)),c,GO)
    elif o=='king':
        wrap(m,C,[(-.16,fy(1.0)),(.16,fy(1.0)),(.22,-.92),(-.22,-.92)],b,CL,.014)
        for q in(-1,1): m.tube([on(C,q*(.17+.05*k),fy(.95)-(fy(.95)+.90)*k,.03)[0] for k in np.linspace(0,1,8)],.052,'#fffaf0',HR,8)
        for q in(-1,1):
            for k in(.15,.45,.75): p=on(C,q*(.17+.05*k),fy(.95)-(fy(.95)+.90)*k,.075)[0]; ell(m,p,(.014,.026,.012),INK,HR,0,None,6)
        for i in range(3): p,n=on(C,0,fy(.55)-.20*i,.02); ell(m,(0,0,0),(.035,.035,.02),'#ffcf4a',GO,0,stick(p,n),10)
    elif o=='space':
        for t in(-34,28): ring(m,C,y+h*math.sin(rad(t-5)),y+h*math.sin(rad(t+5)),c,V)
        p,n=on(C,0,fy(.22),.02); T=stick(p,n); m.box(.34,.20,.05,b,V,.03,T); [ell(m,(x,.02,.034),(.03,.03,.014),k,mt('glow',.3,.6),0,T,10) for x,k in((-.10,'#ff5a4a'),(0,'#ffd24a'),(.10,'#5ae08a'))]; m.box(.22,.022,.02,'#2a3038',V,.006,X(T,Tm(0,-.055,.028)))
    elif o=='apron': wrap(m,C,[(-.20,fy(.92)),(.20,fy(.92)),(.36,fy(.1)),(.34,fy(-.75)),(-.34,fy(-.75)),(-.36,fy(.1))],b,CL,.018); wrap(m,C,[(-.10,fy(-.12)),(.10,fy(-.12)),(.10,fy(-.42)),(-.10,fy(-.42))],c,CL,.034)
    elif o=='uniform':
        wrap(m,C,[(-.018,fy(.95)),(.018,fy(.95)),(.018,fy(-.55)),(-.018,fy(-.55))],np.clip(hexc(a)*.7,0,1),mat,.012)
        for i in range(4): p,n=on(C,.05,fy(.70)-.16*i,.012); ell(m,(0,0,0),(.026,.026,.016),s.get('btn','#ffcf4a'),GO,0,stick(p,n),8)
        ring(m,C,y+h*math.sin(rad(-32)),y+h*math.sin(rad(-20)),c,V)
    elif o=='stripe':
        for t in(-44,-22,2,26): ring(m,C,y+h*math.sin(rad(t-6)),y+h*math.sin(rad(t+6)),b,CL)
    if s.get('pin'): # chalk stripes
        for x in np.linspace(-.42,.42,7):
            if abs(x)>.19: m.tube([on(C,x*(1-.12*k*k),fy(.62-1.3*k),.006)[0] for k in np.linspace(0,1,8)],.0065,s['pin'],CL,4)
    # arms and legs
    sx=sh*1.02; sy=y+h*.62; ar=s.get('ar',.115); hr=s.get('hr',.105); sc=s.get('sleeve',a); bare=o=='tank' or s.get('bare'); m.meta.setdefault('piv',{})
    for q in(-1,1):
        i=2 if q<0 else 4; S=np.array([q*sx,sy,0.]); Ea=np.array([q*(sx+.17),sy-.19,.06]); W=np.array([q*(sx+.13),sy-.36,.26]); k=1.5 if robe or o in('happi','kimono') else 1.; cc=sk if bare else sc; mm=SK if bare else mat
        m.clay([Cp(S,Ea,ar*1.06,ar,c=cc,m=mm,b=i),Cp(Ea,W,ar,ar*.92*(1.25 if k>1 else 1),c=cc,m=mm,b=i+1,k=.05)]+([E(S,(ar*1.35,ar*1.2,ar*1.3),c=b,m=mat,b=i,k=.03)] if o=='tank' and not s.get('bare') else []),H*.95,soft=.06)
        if not bare and s.get('cuff',b): D=(W-Ea)/np.linalg.norm(W-Ea); T,_=look(W-D*.02,W+D*.05); m.cyl(ar*.97*(1.22 if k>1 else 1),.055,s.get('cuff',b),CL,seg=14,T=X(T,Tm(0,.03,0)),b=i+1)
        if s.get('cover'): T,L=look(Ea+(W-Ea)*.12,W); m.cyl(ar*1.12,L*.80,s['cover'],CL,seg=14,T=X(T,Tm(0,L*.42,0)),b=i+1)
        D=(W-Ea)/np.linalg.norm(W-Ea); hp=W+D*hr*.9; hc=s.get('glove',sk); hm=SK if hc==sk else CL; m.clay([E(hp,(hr,hr*.98,hr*.98),c=hc,m=hm,b=i+1),Cp(hp+np.array([-q*hr*.5,hr*.45,.02]),hp+np.array([-q*hr*.85,hr*1.0,.05]),hr*.36,hr*.30,c=hc,m=hm,b=i+1,k=.03)]+[Cp(hp+np.array([q*hr*(.5-.42*u),-hr*.45,hr*.45]),hp+np.array([q*hr*(.42-.40*u),-hr*.92,hr*.60]),hr*.33,hr*.28,c=hc,m=hm,b=i+1,k=.02) for u in range(3)],H*.78,soft=.05)
        m.meta['piv'].update({i:S.round(3).tolist(),i+1:Ea.round(3).tolist()}); m.meta['handR' if q>0 else 'handL']=hp.round(3).tolist()
        l=6 if q<0 else 7; hx=q*w*.40; F=np.array([hx*1.12,-.90,.10])
        if not robe: m.clay([Cp((hx,y-h*.62,0),(hx*1.06,-.83,.02),.165*(w/.54),.135,c=s.get('leg',pt),m=SK if s.get('leg')==sk else mat,b=l)],H)
        if sho=='geta': m.box(.20,.05,.34,'#b98452',mt('wood',.6),.012,Tm(F[0],-.915,.13),l); [m.box(.18,.06,.05,'#a06d40',mt('wood',.6),.008,Tm(F[0],-.965,z),l) for z in(.03,.21)]; m.clay([E((F[0],-.86,.14),(.105,.065,.16),c=sk,m=SK,b=l)],H*.9); m.tube([(F[0]-.08,-.84,.10),(F[0],-.785,.22),(F[0]+.08,-.84,.10)],.018,c,CL,6,None,l)
        elif sho=='sandal': m.clay([Bx((F[0],-.965,.12),(.125,.030,.205),.03,c=s.get('sole','#7a4a2c'),m=V,b=l)],H*.8); m.clay([E((F[0],-.905,.13),(.108,.066,.17),c=sk,m=SK,b=l)],H*.9); m.tube([(F[0]-.115,-.93,.12),(F[0]-.06,-.835,.14),(F[0]+.06,-.835,.14),(F[0]+.115,-.93,.12)],.03,s.get('sole','#7a4a2c'),V,7,None,l)
        else: m.clay([E((F[0],-.905,.12),(.125,.090,.19),c=sho,m=V,b=l),E((F[0],-.91,.0),(.110,.085,.12),c=sho,m=V,b=l,k=.05),Bx((0,-1.35,0),(2,.36,2),.01,op='cut',k=.01)],H*.9)
        m.meta['piv'][l]=[hx,y-h*.45,0]
    m.meta.update(belly=[y,round(float(on(C,0,y)[0][2]),3),w],body=[y,w,h,d]); s['_B']=C
def make(n,s):
    m=Mod('o_'+n); C=head(m,s); hair(m,s,C); body(m,s)
    if s.get('more'): s['more'](m,s,C)
    m.meta['piv'].update({1:[0,s.get('hy',.27)-.40,0],15:[0,m.meta['hat'][0]-.05,0]}); m.meta['piv']={str(k):[round(float(v),3) for v in x] for k,x in m.meta['piv'].items()}; return m
