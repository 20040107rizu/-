# The god: a big soft old face, a nose that has a life of its own, and hair made of weather. Every expression is the same mesh, moved.
# god.py <part> <out dir>   part: head nose brow stache beard hair hand body angel
import sys; sys.path.insert(0,'/home/user/-/ka/tools'); sys.path.insert(0,sys.path[1] if 0 else '/home/user/-/kami/tools')
import json
import heads as H
from heads import *
G=dict(skin='#f6bfa0',lip='#cf6a62',hair='#f7f4f2',w=1.12,jaw=1.10,chin=1.0,cheek=1.16,nose=.9,nosew=1.,eyeb=1.15,mouthw=.040,blush=1.15,fat=.55,tall=1.04,ear=1.15)
S={**SP,**G}
GE=dict(
 itch=dict(eh=.42,brow=.008,furrow=.5,mw=-.010,mh=.006,cheek=.3),       # mujumuju
 inhale=dict(eh=.20,brow=.020,mh=.050,mw=.0,jaw=.026,ecurve=.004),
 full=dict(eh=.0,ecurve=.006,brow=.026,mh=.074,mw=.014,jaw=.046,furrow=.6),
 sneeze=dict(ecurve=-.004,ew=.86,furrow=1.,brow=-.014,squ=1.,mh=.066,mw=.030,jaw=.040,cheek=.7),
 open=dict(eh=1.,brow=.004), happy=dict(ecurve=.014,brow=.006,mw=.020,mcurve=.020,cheek=1.,mh=.012), sad=dict(eh=.55,brow=.012,mcurve=-.018,mw=-.004,ecurve=-.004),
 surp=dict(eh=1.3,brow=.022,mh=.026,mw=-.014,jaw=.016), grit=dict(mw=.016,mh=.014,mcurve=-.004,cheek=.5,ecurve=-.003,ew=.9,furrow=.8,brow=-.006), half=dict(eh=.38))
def smooth_(P,F,n=1): return P
def put(blob,a):
    while len(blob)%4: blob.append(0)
    o=len(blob); blob.extend(a.tobytes()); return o
H.scalp=lambda s,P: np.zeros(len(P))
def faceonly(x):
    m=build(S,x); return m
def head(out):
    H.hexc; b=faceonly({}); 
    L=surf(S,BASE)
    for q in (-1,1):                                  # ears with long lobes, as on statues
        m=b; t=hexc(S['skin']); m.clay([E((q*.172,.010,-.018),(.016,.042,.030),c=t,m=mt('skin',.5)),E((q*.180,.014,-.010),(.010,.026,.016),c='#e79c80',m=mt('skin',.5),k=.01,op=0) if 0 else E((q*.176,-.048,-.012),(.013,.032,.016),c=t,m=mt('skin',.5),k=.02),E((q*.179,-.072,-.010),(.014,.018,.015),c='#f0a98c',m=mt('skin',.5),k=.02)],.006)
        m.ball(.011,'#f2c14a',mt('metal',.3),Tm(q*.181,-.094,-.008),seg=14)
    k0=faceonly({}); k0.done(None); K=len(k0.out['P']); b.done(.18,rays=28); b.name='head'; m0=b.out; D={}
    for e,x in GE.items(): q=faceonly(x).done(None).out; assert len(q['P'])==K,(e,len(q['P']),K); D[e]=(q['P']-k0.out['P'],q['N']-k0.out['N'])
    mv=np.nonzero(np.max([np.abs(d[0]).max(1) for d in D.values()],0)>4e-5)[0]
    save([b],out+'/head'); J=json.load(open(out+'/head.json')); blob=bytearray(open(out+'/head.bin','rb').read()); J['idx']=[put(blob,mv.astype('<u2')),len(mv)]; J['exp']={}
    for e,(p,nn) in D.items(): sc=float(np.abs(p[mv]).max())+1e-9; J['exp'][e]=[put(blob,np.round(p[mv]/sc*32767).astype('<i2')),round(sc,6),put(blob,np.round(np.clip(nn[mv]/2,-1,1)*127).astype('i1'))]
    open(out+'/head.bin','wb').write(blob); json.dump(J,open(out+'/head.json','w'),separators=(',',':')); print('head',len(m0['P']),len(mv),len(blob)>>10,'KB'); return [b]
def nose(out):
    a=Mod('nose'); r='#f08a72'; m=mt('skin',.34); sk=hexc(S['skin'])
    a.clay([Cp((0,.050,-.018),(0,.012,.016),.015,.022,c=sk,m=m),E((0,-.010,.022),(.040,.036,.038),c=r,m=m,k=.022)]+[E((q*.036,-.020,.006),(.022,.020,.024),c='#ee9278',m=m,k=.016) for q in (-1,1)]+[E((q*.019,-.044,.016),(.0115,.016,.013),c='#5a1a1c',m=mt('skin',.5),k=.006,op='cut') for q in (-1,1)],.0042); a.done(None)
    return [a]
def puffs(a,L,c1='#ffffff',c2='#e6d8ee',h=.008,k=.55,mm=None):
    mm=mm or mt('fur',.9); a.clay([E(p,(r,r*.94,r) if np.isscalar(r) else r,c=c1,m=mm,k=(r if np.isscalar(r) else min(r))*k) for p,r in L],h)
def brow(out):
    a=Mod('brow'); R=np.random.default_rng(2); puffs(a,[((-.034,-.004,0),.014),((-.018,.004,.004),.018),((.002,.008,.006),.020),((.022,.006,.004),.019),((.040,-.002,0),.016),((.054,-.012,-.006),.011),((.010,-.004,.008),.015)],h=.0042); a.done(None); return [a]
def stache(out):
    a=Mod('stache'); puffs(a,[((.014,.0,.010),.018),((.032,-.003,.010),.021),((.052,-.008,.006),.021),((.071,-.010,.0),.019),((.088,-.004,-.008),.016),((.101,.008,-.014),.012),((.108,.020,-.016),.008),((.042,.008,.010),.015),((.024,.010,.010),.013)],h=.0045); a.done(None); return [a]
def beard(out):
    a=Mod('beard'); R=np.random.default_rng(4); L=[]
    for i in range(13):                               # along the jaw
        t=(i-6)/6; an=t*1.55; L.append(((math.sin(an)*.150,-.085-.050*math.cos(an)+.040*abs(t)**3,.020+.100*math.cos(an)),.032+.006*R.uniform()))
    for j,(y,w,n,r) in enumerate([(-.165,.125,7,.038),(-.205,.105,6,.040),(-.245,.080,5,.040),(-.285,.050,3,.038),(-.322,.022,2,.032),(-.350,0,1,.024)]):
        for i in range(n): t=0 if n==1 else (i/(n-1))*2-1; L.append(((t*w+R.uniform(-.008,.008),y+.012*math.cos(t*3)+R.uniform(-.008,.008),.088-.045*t*t+R.uniform(-.01,.012)),r*R.uniform(.88,1.15)))
    puffs(a,L,h=.0078,k=.30); a.done(.09,rays=22); return [a]
def hair(out):
    a=Mod('hair'); R=np.random.default_rng(7); T=surf(S,BASE); L=[]
    for el,cnt,r,lf in [(1.45,1,.070,.03),(1.10,8,.060,.030),(.78,12,.056,.028),(.48,14,.050,.024),(.18,14,.046,.018),(-.12,13,.044,.012),(-.42,11,.042,.008)]:
        for i in range(cnt):
            az=2*pi*(i+.5*(cnt%2))/cnt+R.uniform(-.08,.08); f=math.cos(az)
            if f>.58 and el<.80: continue
            if f>.30 and el<-.2: continue
            q,d=onhead(T,az,el,lf); L.append((tuple(q),r*R.uniform(.85,1.18)))
    for p,r in [((0,.235,.045),.060),((.050,.262,.030),.052),((-.045,.268,.020),.056),((.0,.302,.000),.050),((.035,.322,-.02),.040),((.010,.350,-.03),.032),((-.075,.222,.050),.046),((.085,.220,.045),.046),((.115,.180,.055),.036),((-.112,.182,.056),.037)]: L.append((p,r))
    for q in (-1,1): L+=[((q*.190,.085,.010),.048),((q*.215,.035,-.02),.052),((q*.225,-.03,-.03),.050),((q*.215,-.095,-.03),.046),((q*.195,-.150,-.02),.040)]
    puffs(a,L,h=.0098,k=.26); a.done(.12,rays=22)
    c=Mod('halo'); g='#f4c24c'; M=mt('metal',.28)        # light standing behind him, as on old altars
    c.lathe([(.300,-.008),(.322,-.010),(.330,0),(.322,.010),(.300,.008),(.296,0),(.300,-.008)],g,M,72,Rm('x',90)); c.lathe([(.346,-.004),(.352,0),(.346,.004),(.342,0),(.346,-.004)],g,M,72,Rm('x',90))
    for i in range(24):
        t=2*pi*i/24; l=.155 if i%4==0 else .10 if i%2==0 else .060; w=.0145 if i%2==0 else .009; d=np.array([math.sin(t),math.cos(t),0]); c.clay([Cp(tuple(d*.345),tuple(d*(.345+l)),w,.0025,c=g,m=M)],.0050)
        if i%4==0: c.ball(.0125,'#ff6a4a',mt('gloss',.08),Tm(d[0]*.311,d[1]*.311,.008),seg=12)
    c.done(None); return [a,c]
def hand(out):
    # palm down on an edge: fingers run along -y over the front (+z). The right hand; the left is its mirror.
    a=Mod('hand'); t=hexc(S['skin']); m=mt('skin',.5); L=[E((0,.030,-.050),(.060,.030,.062),c=t,m=m),Cp((0,.040,-.10),(0,.075,-.24),.040,.050,c=t,m=m,k=.03)]
    for i,x in enumerate((-.046,-.016,.015,.045)):
        l=(.9,1.05,1.,.82)[i]; p=[(x*.8,.040,-.02),(x,.046,.020),(x*1.03,.022,.050*l+.004),(x*1.04,-.030*l,.056*l+.002)]
        for j in range(3): L.append(Cp(p[j],p[j+1],.0205-.0015*j,.0195-.0018*j,c=t if j<2 else '#f2a98c',m=m,k=.010 if j else .02))
    L+=[Cp((-.050,.030,-.055),(-.082,.020,-.010),.023,.021,c=t,m=m,k=.022),Cp((-.082,.020,-.010),(-.078,.002,.028),.020,.017,c='#f2a98c',m=m,k=.008)]
    a.clay(L,.0052)
    for i,x in enumerate((-.046,-.016,.015,.045)): l=(.9,1.05,1.,.82)[i]; a.ball(1.,'#ffd9cc',mt('gloss',.25),X(Tm(x*1.04,-.030*l-.002,.056*l+.0165),Rm('x',-4),Sm(.0105,.0125,.0045)),seg=12)
    a.lathe([(.046,0),(.056,.0),(.060,.012),(.060,.030),(.056,.042),(.046,.042)],'#f4c24c',mt('metal',.3),26,X(Tm(0,.060,-.175),Rm('x',-68),Tm(0,-.02,0)))
    a.done(.08,rays=20); return [a]
def body(out):
    a=Mod('body'); w='#f4efe6'; cl=mt('cloth',.85); L=[E((0,-.33,-.03),(.235,.120,.140),c=w,m=cl)]
    for q in (-1,1): L+=[E((q*.235,-.385,-.02),(.115,.110,.115),c=w,m=cl,k=.07),Cp((q*.30,-.44,.0),(q*.36,-.56,.10),.092,.082,c=w,m=cl,k=.05)]
    L+=[E((0,-.52,0),(.26,.16,.17),c=w,m=cl,k=.08)]
    for i in range(7): x=-.17+i*.056; L.append(Cp((x*.9,-.34-.1*abs(x),.108-abs(x)*.16),(x*.55,-.60,.155),.010,.016,c='#e3dacd',m=cl,k=.016))
    for q in (-1,1):                                  # a broad sky-blue stole
        for j in range(5): t=j/5; L.append(Cp((q*(.215-.15*t*t-.01),-.265-.30*t,.060+.125*t),(q*(.215-.15*(t+.2)**2-.01),-.265-.30*(t+.2),.060+.125*(t+.2)),.036-.004*t,.036-.004*t,c='#5b8fd0' if j%2 else '#6fa4de',m=cl,k=.010))
    a.clay(L,.012); a.ball(1.,'#f4c24c',mt('metal',.3),X(Tm(.01,-.43,.185),Sm(.030,.030,.014)),seg=22); a.ball(1.,'#ff7a52',mt('gloss',.08),X(Tm(.01,-.43,.197),Sm(.014,.014,.008)),seg=14); a.done(.16,rays=20); return [a]
def angel(out):
    # 1 unit tall, big head, a box of tissues
    a=Mod('angel'); s='#f8cbb0'; sk=mt('skin',.5); w='#f8f6f0'; cl=mt('cloth',.85); h='#f2c86a'
    a.clay([E((0,.60,0),(.235,.215,.215),c=s,m=sk),E((0,.53,.06),(.175,.115,.14),c=s,m=sk,k=.06),E((0,.565,.215),(.026,.022,.022),c='#f2a088',m=sk,k=.02)]+[E((q*.235,.56,-.01),(.030,.045,.03),c=s,m=sk,k=.03) for q in (-1,1)],.021)
    a.clay([Cp((0,.40,0),(0,.14,0),.085,.175,c=w,m=cl),E((0,.07,0),(.19,.07,.18),c=w,m=cl,k=.06)]+[Cp((math.sin(t)*.10,.34,math.cos(t)*.10),(math.sin(t)*.19,.04,math.cos(t)*.18),.014,.020,c='#e9e2d4',m=cl,k=.02) for t in np.arange(0,6.2,.7)],.019)
    for q in (-1,1):
        a.clay([Cp((q*.09,.35,.03),(q*.20,.25,.11),.045,.040,c=w,m=cl),E((q*.17,.235,.165),(.036,.034,.036),c=s,m=sk,k=.02)],.010); a.clay([Cp((q*.06,.06,.02),(q*.07,-.03,.04),.035,.032,c=s,m=sk),E((q*.07,-.05,.07),(.036,.028,.055),c=s,m=sk,k=.02)],.010)
        a.clay([Cp((q*.06,.33,-.13),(q*.30,.46,-.20),.030,.050,c='#ffffff',m=mt('fur',.9)),Cp((q*.30,.46,-.20),(q*.44,.38,-.22),.060,.022,c='#ffffff',m=mt('fur',.9),k=.03),Cp((q*.18,.38,-.17),(q*.34,.28,-.20),.05,.022,c='#f3eefa',m=mt('fur',.9),k=.03),Cp((q*.12,.34,-.15),(q*.24,.20,-.18),.04,.018,c='#eae2f4',m=mt('fur',.9),k=.03)],.016)
        a.ball(1.,'#33201a',mt('gloss',.08),X(Tm(q*.085,.60,.193),Rm('y',q*20),Sm(.026,.038,.016)),seg=16); a.ball(.010,'#ffffff',mt('glow',.2,.2),Tm(q*.085+.008,.616,.208),seg=8); a.ball(1.,'#f29a8a',mt('skin',.6),X(Tm(q*.140,.535,.158),Rm('y',q*38),Sm(.036,.022,.008)),seg=14); a.tube([(q*.055,.682,.196),(q*.088,.688,.190),(q*.120,.672,.176)],.0085,'#c89440',mt('fur',.7),6)
    a.tube([(-.030,.522,.208),(-.012,.512,.214),(.012,.512,.214),(.030,.522,.208)],.0075,'#b04a42',mt('skin',.4),6); R=np.random.default_rng(3); L=[]
    for i in range(70):
        d=R.normal(size=3); d/=np.linalg.norm(d)
        if d[1]<-.50 or (d[2]>.45 and d[1]<.50): continue
        L.append(E((d[0]*.225,.62+d[1]*.205,-.012+d[2]*.20),(.062,.060,.062),c=h if R.uniform()<.7 else '#e8b650',m=mt('fur',.6),k=.012))
    a.clay(L,.018); a.lathe([(.145,0),(.158,.010),(.171,0),(.158,-.010),(.145,0)],'#ffe08a',mt('glow',.3,.16),30,X(Tm(0,.93,-.02),Rm('x',-12)))
    a.box(.34,.15,.17,'#6ab8d8',mt('plain',.5),.016,Tm(0,.235,.215)); a.box(.345,.04,.175,'#ffffff',mt('plain',.5),.006,Tm(0,.235,.215)); a.clay([E((0,.315,.215),(.085,.008,.030),c='#4a8aa8',m=mt('plain',.6))],.010); a.clay([Cp((-.03,.32,.215),(.01,.40,.222),.040,.016,c='#ffffff',m=cl),Cp((.03,.32,.21),(.05,.385,.20),.030,.010,c='#f6f3ee',m=cl,k=.02)],.010); a.done(.14,rays=22); return [a]
if __name__=='__main__':
    import pickle; n,out=sys.argv[1:3]; r=globals()[n](out); import peek
    for m in r:
        P=m.out['P']; c=(P.max(0)+P.min(0))/2; RR=np.linalg.norm(P-c,axis=1).max(); peek.shot(m,420,420,16,8,24,c,RR*2.55/np.tan(np.radians(12))*.45).save(f'{out}/{m.name}.png'); print(m.name,len(P),len(m.out['F'])); n!='head' and pickle.dump(dict(name=m.name,meta=m.meta,out={k:v.astype('f4') if v.dtype.kind=='f' else v for k,v in m.out.items()}),open(f'{out}/{m.name}.pkl','wb'))
