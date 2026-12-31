# Beds, water, traps, trophies and one enormous robot. Built around the giant: x across the bed, z towards his feet.
from rooms import *
import human
from human import JT
CO,ST,DK='#c96a3a','#c9ced6','#2b2f38'
def bed(n,w=.80,l=1.42,top=.50,wood='#8a5530',head=.62,sheet='#e9edf2',low=False):
    m=Mod(n)
    if low: m.clay([Bx((0,top/2,.05),(w,top/2-.02,l),.05,c=sheet,m=CL(.9))]+[Cp((-w+.08,top-.028+.012*math.sin(i*2.),-l+.2+i*.27),(w-.08,top-.028+.012*math.cos(i*3.),-l+.24+i*.27),.022,.020,c=sheet,m=CL(.9),k=.05) for i in range(10)],.030)
    else:
        m.clay([Bx((0,top-.10,.05),(w-.03,.085,l-.03),.06,c=sheet,m=CL(.9))]+[Cp((-w+.05,top-.03+.02*math.sin(i*2.),-l+.2+i*.22),(w-.05,top-.03+.02*math.cos(i*3.),-l+.26+i*.22),.022,.020,c=sheet,m=CL(.9),k=.05) for i in range(12)],.034)
        m.box(w*2+.06,.16,l*2+.08,wood,WO(.4),.03,Tm(0,top-.26,.05),seg=2)
        for x in (-1,1):
            for z in (-1,1): m.box(.09,top-.30,.09,wood,WO(.4),.02,Tm(x*(w-.05),(top-.30)/2,.05+z*(l-.05)))
        if head: m.box(w*2+.14,head,.075,wood,WO(.35),.035,Tm(0,top-.12+head/2,-l-.02),seg=3); m.box(w*2+.20,.07,.12,wood,WO(.3),.03,Tm(0,top-.10+head,-l-.02),seg=2); [m.box(.05,head-.14,.02,wood,WO(.4),.01,Tm((i-3)*.22,top-.10+head/2,-l+.026)) for i in range(7)]
    return m
def bed_a(): return bed('bed_a')
def bed_b(): return bed('bed_b',wood='#4a5866',head=.44,sheet='#dfe4ea')
def bed_t(): return bed('bed_t',.78,1.40,.24,sheet='#efe9db',low=True)
def bed_l():
    m=bed('bed_l',wood='#dfe5ea',head=0,sheet='#d7e6ea'); [m.tube([(x*.86,.30,-1.36),(x*.90,.86,-1.30),(x*.90,.90,-.95),(x*.90,.88,-.40),(x*.86,.40,-.34)],.018,ST,ME(.25),8) for x in(-1,1)]; m.box(1.7,.50,.06,'#e8eef2',PL(.4),.03,Tm(0,.62,-1.44),seg=2); return m
def bed_r():
    m=Mod('bed_r'); m.box(1.90,.20,3.0,'#59616d',ME(.45),.04,Tm(0,.30,.05),seg=2); m.box(1.6,.10,2.7,'#22262e',PL(.7),.04,Tm(0,.44,.05),seg=2)
    for x in(-1,1):
        for z in(-1.2,-.4,.4,1.2): m.box(.16,.42,.20,'#e0a526',ME(.4),.02,Tm(x*.92,.28,z+.05)); m.cyl(.035,.18,ST,ME(.2),T=Tm(x*.92,.56,z+.05)); 
        m.tube([(x*.80,.22,-1.5),(x*1.10,.20,-1.9),(x*1.3,.05,-2.2)],.05,DK,PL(.5),10)
    for i in range(12): m.box(.10,.012,.05,'#e0a526' if i%2 else DK,PL(.6),.002,Tm(-.66+i*.12,.405,1.535))
    return m
def pillow2():
    m=Mod('pillow2'); m.clay([Bx((0,.10,0),(.31,.070,.18),.068,c='#ffffff',m=CL(.9,1.))]+[Cp((x*.22,.10,z*.10),(x*.345,.095,z*.205),.042,.012,c='#ffffff',m=CL(.9,1.),k=.07) for x in(-1,1) for z in (-1,1)]+[E((0,.225,.02),(.17,.055,.13),op='cut',k=.08)]+[Cp((x*.30,.16,-.05),(x*.10,.165,.03),.006,.004,op='cut',k=.02) for x in(-1,1)],.0135); return m
# ---- where the eggs go. the water surface is drawn by the game at radius/height kept in meta
def wat(m,r,y): m.meta['water']=[r,y]; return m
def w_saucer():
    m=Mod('w_saucer'); m.lathe([(0,.0),(.19,.0),(.215,.012),(.235,.055),(.228,.060),(.205,.022),(0,.018)],CO,PL(.7),44); m.lathe([(0,.018),(.085,.018),(.095,.03),(.120,.17),(.134,.172),(.134,.205),(.118,.205),(.110,.18),(0,.175)],CO,PL(.7),36,Tm(-.055,0,-.05))
    R=np.random.default_rng(2)
    for i in range(13):
        a=i*2.4; r=.02+.05*R.random(); h_=.16+.22*R.random(); b=np.array([-.055+math.sin(a)*r,.18,-.05+math.cos(a)*r]); t=b+np.array([math.sin(a)*(.10+.10*R.random()),h_,math.cos(a)*(.08+.08*R.random())]); m.tube([b,(b+t)/2+np.array([0,.03,0]),t],[.005,.004,.003],'#4d7a3a',LF() if 'LF' in globals() else mt('leaf',.5,.3),5)
        m.clay([E((0,0,.055),(.036,.005,.060),c='#4f9a4a',m=mt('leaf',.45,.3)),Cp((0,.004,.0),(0,.006,.10),.003,.002,c='#8fcf7a',m=mt('leaf',.45,.3),k=.004)],.0075,T=X(Tm(*t),Rm('y',math.degrees(a)),Rm('x',18+30*R.random())))
    return wat(m,.205,.046)
def w_cup():
    m=Mod('w_cup'); m.lathe([(0,0),(.125,0),(.135,.01),(.150,.235),(.144,.24),(.139,.232),(.125,.026),(0,.022)],'#bfe0ea',GL(.03),44); m.lathe([(.120,.0),(.17,.0),(.175,.006),(.12,.008)],'#7a4a2c',WO(),40); return wat(m,.139,.205)
def w_bowl():
    m=Mod('w_bowl'); m.lathe([(0,0),(.10,0),(.155,.035),(.205,.12),(.195,.205),(.162,.245),(.170,.262),(.158,.262),(.152,.245),(.188,.20),(.196,.12),(.150,.045),(0,.02)],'#bfe0ea',GL(.03),48)
    for i in range(22): a=i*2.4; r=.11*math.sqrt(i/22); m.ball(.018,['#e9e2cf','#8fb7c9','#c9d6da'][i%3],PL(.4),Tm(math.sin(a)*r,.034,math.cos(a)*r)@Sm(1,.7,1),seg=8)
    for i in range(3): m.tube([(-.08+.02*i,.03,-.05),(-.085+.03*i,.10,-.06),(-.07+.025*i,.18,-.05)],[.007,.006,.002],'#3f8f5a',mt('leaf',.4,.4),6)
    return wat(m,.166,.222)
def w_tsuku():
    m=Mod('w_tsuku'); m.clay([E((0,.13,0),(.25,.15,.235),c='#7f857f',m=PL(.95)),Bx((0,.02,0),(.20,.04,.19),.03,c='#6d736d',m=PL(.95)),E((0,.27,0),(.185,.085,.175),op='cut',k=.02),E((.15,.16,.12),(.10,.05,.08),c='#58794a',m=mt('fur',.9),k=.03)],.0145); m.tube([(-.34,.40,-.12),(-.20,.37,-.07),(-.06,.33,-.02)],.026,'#7c9a45',PL(.4),12); return wat(m,.176,.235)
def w_beaker():
    m=Mod('w_beaker'); m.lathe([(0,0),(.140,0),(.150,.012),(.150,.25),(.160,.262),(.150,.262),(.143,.25),(.143,.02),(0,.016)],'#bfe8ea',GL(.03),44); [m.tube([(.151*math.sin(a),y,.151*math.cos(a)) for a in np.linspace(-.35,.12 if k%2 else .35,7)],.0018,'#ffffff',PL(.5),4) for k,y in enumerate((.05,.085,.12,.155,.19))]; return wat(m,.142,.21)
def w_tank():
    m=Mod('w_tank'); m.lathe([(0,0),(.17,0),(.175,.01),(.175,.10),(.15,.115),(.15,.24),(.175,.255),(.175,.285),(.155,.288),(.142,.27),(.142,.13),(0,.12)],'#66707c',ME(.35),40); [m.box(.02,.05,.03,'#e0a526',PL(.5),.004,X(Rm('y',i*45),Tm(0,.055,.178))) for i in range(8)]; return wat(m,.143,.235)
def table(): m=Mod('table'); m.lathe([(0,.0),(.17,.0),(.18,.015),(.05,.05),(.036,.10),(.034,.60),(.06,.66),(0,.66)],'#7a4a2c',WO(.4),30); m.lathe([(0,.655),(.33,.655),(.345,.67),(.345,.69),(.33,.70),(0,.70)],'#8f5a34',WO(.3),48); return m
def table_l(): m=Mod('table_l'); [m.cyl(.018,.66,ST,ME(.3),T=Tm(x*.26,.33,z*.26)) for x in(-1,1) for z in(-1,1)]; m.box(.62,.035,.62,'#dfe5ea',ME(.3),.012,Tm(0,.68,0),seg=2); m.box(.56,.02,.56,'#aeb7c2',ME(.4),.01,Tm(0,.25,0)); return m
def table_t(): m=Mod('table_t'); m.box(.66,.06,.54,'#5a3422',WO(.3),.02,Tm(0,.36,0),seg=2); [m.box(.06,.34,.06,'#4a2a1c',WO(.4),.012,Tm(x*.27,.17,z*.21)) for x in(-1,1) for z in(-1,1)]; return m
# ---- traps
def coil():
    m=Mod('coil'); m.lathe([(0,.0),(.17,.0),(.185,.02),(.175,.025),(0,.010)],'#3a4149',ME(.4),36); p=[]
    for i in range(120): a=i*.157; r=.150-.0011*i; p.append((math.sin(a)*r,.055,math.cos(a)*r))
    m.tube(p,.0085,'#3f7a3c',PL(.95),6); m.ball(.0105,'#ff7a30',mt('glow',.4,1.),Tm(*p[0]),seg=8); m.tube([(0,.01,0),(0,.045,0)],.004,ST,ME(),5); return m
def zapper():
    m=Mod('zapper'); m.cyl(.15,.05,DK,PL(.4),T=Tm(0,.03,0),seg=30); m.cyl(.15,.06,DK,PL(.4),r2=.10,T=Tm(0,.57,0),seg=30); m.torus(.05,.010,DK,PL(.4),18,8,X(Tm(0,.63,0),Rm('x',90)))
    for i in range(18): a=i*20; m.box(.006,.46,.012,'#59616d',ME(.4),.001,X(Rm('y',a),Tm(0,.30,.135)))
    for x in(-1,1): m.cyl(.022,.42,'#8f7bff',mt('glow',.3,1.),T=Tm(x*.045,.30,0),seg=14)
    return m
def spray():
    m=Mod('spray'); m.cyl(.055,.22,'#e8ecef',GL(.2),T=Tm(0,.11,0),seg=26); m.lathe([(.055,.22),(.050,.235),(.025,.25),(.02,.27),(0,.27)],ST,ME(.25),24); m.cyl(.0565,.09,'#d8322e',GL(.25),T=Tm(0,.12,0),seg=26); m.clay([E((0,.122,.056),(.030,.030,.006),c='#ffffff',m=PL(.5))],.004); m.box(.028,.022,.040,'#d8322e',PL(.4),.006,Tm(0,.283,.004)); return m
def flypaper():
    m=Mod('flypaper'); n=60; P=[];N=[];F=[]
    for i in range(n+1):
        k=i/n; a=k*9; c,s=math.cos(a),math.sin(a)
        for u in(-1,1): P.append((c*u*.035,-k*1.05,s*u*.035)); N.append((-s,0,c))
    for i in range(n): a=i*2; F+=[(a,a+1,a+3),(a,a+3,a+2),(a,a+3,a+1),(a,a+2,a+3)]
    m.add(P,N,F,'#d9a736',mt('leaf',.2,.5),ao=False); m.cyl(.022,.09,'#b8402e',PL(),T=Tm(0,-1.08,0),seg=14); m.tube([(0,0,0),(0,.4,0)],.003,'#efe6d2',CL(),4); return m
def specimen():
    m=Mod('specimen'); m.box(.62,.46,.05,'#5a3422',WO(.3),.012,Tm(0,0,0),seg=2); m.box(.54,.38,.012,'#efe9db',PL(.9),.002,Tm(0,0,.022)); R=np.random.default_rng(1)
    for i in range(5):
        for j in range(3):
            x,y=(i-2)*.10,(j-1)*.115
            if i==2 and j==1: m.box(.07,.030,.004,'#ffffff',PL(.9),.001,Tm(x,y-.03,.030)); m.tube([(x-.03,y+.0,.031),(x-.03,y+.045,.031),(x+.03,y+.045,.031),(x+.03,y+.0,.031),(x-.03,y,.031)],.0015,'#d8322e',PL(),4); continue
            m.ball(.010,DK,PL(.5),Tm(x,y,.032)@Sm(.8,1.6,.6),seg=8)
            for q in(-1,1):
                m.tube([(x,y+.004,.034),(x+q*.030,y+.018,.033)],[.004,.0015],'#8d949c',PL(.4),4)
                for k in range(3): m.tube([(x,y,.031),(x+q*.020,y+.012-.012*k,.033),(x+q*.032,y+.004-.016*k,.030)],.0012,DK,PL(),3)
    return m
def labtank():
    m=Mod('labtank'); m.cyl(.24,.16,'#59616d',ME(.4),T=Tm(0,.08,0),seg=36); m.cyl(.24,.14,'#59616d',ME(.4),T=Tm(0,1.43,0),seg=36); m.cyl(.20,1.20,'#3fe0a0',mt('glow',.2,.10),T=Tm(0,.76,0),seg=36); [m.box(.022,1.22,.03,ST,ME(.3),.004,X(Rm('y',i*60),Tm(0,.76,.215))) for i in range(6)]
    m.clay([E((0,.80,.02),(.07,.10,.07),c='#1d5a44',m=PL(.6)),E((0,.94,.03),(.05,.05,.05),c='#1d5a44',m=PL(.6),k=.03),Cp((0,.93,.07),(0,.86,.17),.010,.004,c='#1d5a44',m=PL(.6)),E((0,.65,-.01),(.06,.14,.06),c='#1d5a44',m=PL(.6),k=.03)],.013) if 0 else None
    for i in range(3): m.tube([(.10,1.48,0),(.2+.1*i,1.75,-.1),(.35+.2*i,1.9,-.2)],.022,DK,PL(.5),8)
    return m
def monitors():
    m=Mod('monitors'); m.box(1.10,.05,.46,'#3b4149',PL(.5),.015,Tm(0,.70,0),seg=2); [m.box(.05,.70,.40,'#3b4149',PL(.5),.01,Tm(x*.50,.35,0)) for x in(-1,1)]
    for i,(x,y,w,h_,c,a) in enumerate([(-.28,.98,.46,.32,'#3fd0ff',8),(.26,1.00,.50,.36,'#5dffa0',-8),(0,1.38,.52,.32,'#ffb84a',0)]):
        T=X(Tm(x,y,-.06),Rm('y',a)); m.box(w,h_,.035,DK,PL(.4),.012,T); m.box(w-.04,h_-.04,.004,'#0b1620',mt('screen',.3,.0),.001,T@Tm(0,0,.018)); R=np.random.default_rng(i)
        for k in range(7): l=(w-.12)*R.uniform(.3,1); m.box(l,.010,.003,c,mt('glow',.3,.42),.0005,T@Tm(-(w-.12-l)/2,h_/2-.05-k*(h_-.08)/7,.021))
        if i==1: p=[(-.2+.4*t,.05*math.sin(t*20)*math.exp(-((t-.5)/.25)**2)-.08,.023) for t in np.linspace(0,1,40)]; m.tube(p,.004,'#ffffff',mt('glow',.3,.6),4,T)
    m.box(.44,.02,.15,'#22262e',PL(.5),.006,Tm(0,.735,.12)); return m
def rack():
    m=Mod('rack'); m.box(.62,1.9,.50,'#2b2f38',ME(.5),.02,Tm(0,.95,0),seg=2); R=np.random.default_rng(4)
    for i in range(11):
        y=.16+i*.155; m.box(.54,.12,.02,'#3b4149',ME(.4),.006,Tm(0,y,.255))
        for k in range(8): m.box(.012,.012,.006,['#5dffa0','#ffb84a','#ff4a3a','#3fd0ff'][int(R.integers(0,4))],mt('glow',.3,.8),.001,Tm(-.23+k*.035,y+.02,.267))
        m.tube([(.05,y-.02,.268),(.24,y-.02,.268)],.006,'#1b1e24',PL(),4)
    return m
def pipes():
    m=Mod('pipes'); 
    for i,(x,r,c) in enumerate([(-.5,.07,'#8a939f'),(-.25,.05,'#b8573a'),(0,.09,'#8a939f'),(.32,.06,'#e0a526')]):
        m.tube([(x,0,0),(x,3.4,0)],r,c,ME(.4),16); [m.torus(r*1.12,.018,'#59616d',ME(.4),20,6,Tm(x,y+i*.21,0)) for y in(.4,1.5,2.6)]
    m.torus(.11,.014,'#d8322e',PL(.4),24,8,X(Tm(0,1.2,.13),Rm('x',90))); [m.tube([(math.sin(a)*.11,1.2+math.cos(a)*.11,.13),(0,1.2,.13)],.009,'#d8322e',PL(.4),6) for a in np.linspace(0,2*pi,6)[:-1]]; return m
def siren(): m=Mod('siren'); m.cyl(.10,.05,DK,PL(),T=Tm(0,.025,0),seg=24); m.lathe([(.082,.05),(.085,.10),(.070,.155),(.03,.180),(0,.182)],'#ff4a3a',mt('glow',.2,.7),28); return m
# ---- trophies and gym
def trophy():
    m=Mod('trophy'); G='#e8b53a'; m.box(.18,.09,.18,'#2a1d18',WO(.3),.012,Tm(0,.045,0)); m.lathe([(0,.09),(.06,.09),(.062,.10),(.018,.13),(.016,.18),(.04,.20),(.095,.27),(.115,.38),(.120,.42),(.112,.42),(.10,.36),(0,.24)],G,ME(.16),36); [m.tube([(q*.108,.39,0),(q*.175,.385,0),(q*.180,.31,0),(q*.09,.265,0)],.011,G,ME(.16),8) for q in(-1,1)]; return m
def dumb(): m=Mod('dumb'); m.cyl(.02,.34,ST,ME(.25),T=X(Tm(0,.10,0),Rm('z',90)),seg=14); [m.cyl(r,.05,'#2a2d33',PL(.5),T=X(Tm(q*x,.10,0),Rm('z',90)),seg=22) for q in(-1,1) for r,x in((.10,.12),(.085,.175))]; return m
def shoe():
    m=Mod('shoe'); m.clay([E((0,.055,.06),(.052,.045,.12),c='#e23b2e',m=CL(.7)),E((0,.075,-.055),(.050,.060,.060),c='#e23b2e',m=CL(.7),k=.05),E((0,.125,-.045),(.030,.050,.045),op='cut',k=.02),Bx((0,.018,.02),(.050,.016,.15),.014,c='#f6f3ea',m=PL(.6),k=.006)],.0085); [m.tube([(-.030,.092-.012*i,.01+.032*i),(.030,.092-.012*i,.022+.032*i)],.0045,'#ffffff',CL(),5) for i in range(4)]; return m
def rice(): # a champion's bowl
    m=Mod('rice'); m.lathe([(0,0),(.08,0),(.09,.02),(.17,.08),(.21,.17),(.20,.175),(0,.12)],'#b8402e',GL(.15),40); m.clay([E((0,.17,0),(.185,.13,.185),c='#fbfaf4',m=PL(.7))]+[E((math.sin(i*2.4)*.165*math.sin(i*.5+.2),.17+.128*abs(math.cos(i*.5+.2)),math.cos(i*2.4)*.165*math.sin(i*.5+.2)),(.012,.012,.02),c='#ffffff',m=PL(.6),k=.006) for i in range(40)],.0115); m.ball(.03,'#d8322e',PL(.4),Tm(0,.295,0),seg=14); return m
def armor(): # helmet on a box, watching
    m=Mod('armor'); m.box(.42,.30,.36,'#2a1d18',WO(.3),.015,Tm(0,.15,0)); m.clay([E((0,.52,0),(.15,.15,.17),c='#1c1f26',m=ME(.4)),E((0,.42,0),(.13,.14,.15),op='cut',k=.01),E((0,.48,.02),(.20,.05,.21),c='#1c1f26',m=ME(.4),k=.03),Cp((0,.34,.06),(0,.42,.12),.07,.06,c='#8b272d',m=GL(.3))],.0125)
    for q in(-1,1): m.tube([(q*.03,.58,.15),(q*.10,.68,.18),(q*.16,.86,.15)],[.018,.016,.004],'#e4b84a',ME(.2),8); [m.box(.02,.03,.22,'#8b272d',CL(),.004,X(Tm(q*(.15+.012*i),.44-.034*i,-.01),Rm('z',q*-22))) for i in range(4)]
    return m
def fanb(): # the fan: standing, cage and all; bone 1 spins, bone 2 is the head
    m=Mod('fanb'); c='#7fb7c9'; m.lathe([(0,0),(.20,0),(.21,.02),(.17,.045),(.03,.06),(0,.06)],'#e8eef2',GL(.3),36); m.cyl(.020,.86,'#e8eef2',GL(.3),T=Tm(0,.46,0),seg=14)
    m.cyl(.065,.16,'#e8eef2',GL(.3),T=X(Tm(0,.95,-.06),Rm('x',90)),seg=22,b=2); O=Tm(0,.95,.07)
    for z,s in((0,1),(.10,-1)): 
        m.torus(.255,.007,ST,ME(.3),44,6,X(O,Tm(0,0,z*.5+(-.01 if s>0 else .02)),Rm('x',90)),b=2)
        for i in range(26): a=i*2*pi/26; m.tube([(math.sin(a)*.045,math.cos(a)*.045,.0+(.075 if s<0 else -.04)),(math.sin(a)*.17,math.cos(a)*.17,(.085 if s<0 else -.045)),(math.sin(a)*.255,math.cos(a)*.255,.03)],.0023,ST,ME(.3),4,O,b=2)
    m.cyl(.045,.02,c,GL(.3),T=X(O,Tm(0,0,.085),Rm('x',90)),seg=20,b=2)
    for i in range(3): m.clay([E((.0,.135,0),(.075,.095,.007),c=c,m=mt('gloss',.15,.0)),E((0,.03,0),(.035,.035,.02),c=c,m=mt('gloss',.15),k=.02)],.009,T=X(O,Tm(0,0,.02),Rm('z',i*120),Rm('y',24)),bones=None) if 0 else m.lathe([(.0,0),(.0,0)],c) if 0 else blade(m,O,i,c)
    return m
def blade(m,O,i,c):
    P=[];U=[];F=[]; n=10
    for a in range(n+1):
        for r in range(6): t=(a/n-.5)*1.45+r*.10; R=.035+r*.040; P.append((math.sin(t)*R,math.cos(t)*R,.02+(a/n-.5)*.055))
    for a in range(n):
        for r in range(5): k=a*6+r; F+=[(k,k+1,k+7),(k,k+7,k+6)]
    T=X(O,Rm('z',i*120)); m.add(P,np.tile([0,0,1.],(len(P),1)),F,c,mt('leaf',.2,.3),T,1,ao=False)
def cat2(): return cat()
def moth(): return None
# ---- the thing that was built to end her kind
Y,GY,HO='#e0a526','#7d8794','#ffffff'
def robo_body():
    m=Mod('body_robo'); a,b_,d=ME(.38),ME(.5),PL(.5); hs=mt('skin',.30,1.)
    m.clay([Bx((0,.125,-.13),(.165,.085,.135),.045,c=Y,m=a,b=0),Bx((0,.20,-.15),(.115,.035,.085),.02,c=GY,m=a,b=0,k=.004)],.0105); m.clay([Bx((0,.115,.06),(.115,.070,.085),.04,c=GY,m=a,b=1),Bx((0,.115,.20),(.145,.085,.070),.035,c=Y,m=a,b=1,k=.004)],.0105)
    m.cyl(.040,.02,'#3fd0ff',mt('glow',.3,.7),T=Tm(0,.245,-.15),b=0,seg=26); m.torus(.046,.008,DK,ME(.3),28,8,Tm(0,.240,-.15),b=0)
    for i in range(3): m.box(.10-.02*i,.006,.010,DK,d,.002,Tm(0,.192,.03+.022*i),b=1)
    for q in(-1,1):
        for i in range(5): m.box(.012,.012,.012,ST,ME(.2),.003,Tm(q*.140,.208,-.235+i*.045),b=0)
        m.tube([(q*.10,.17,-.03),(q*.135,.195,.03),(q*.125,.185,.12)],.021,HO,hs,12,b=1)   # soft hoses: the only skin it has
    m.clay([Cp((0,.115,-.24),(0,.125,-.36),.036,.036,c=HO,m=hs,b=0)],.0075); [m.torus(.041,.006,DK,ME(.4),24,6,X(Tm(0,.117+.003*i,-.275-.022*i),Rm('x',94)),b=0) for i in range(4)]
    for q,k in((-1,0),(1,1)):
        sh,el,wr=(np.array(JT[i+k]) for i in(2,4,10)); al=lambda p0,p1,t: p0*(1-t)+p1*t
        m.ball(.066,GY,a,Tm(*sh),b=2+k,seg=24); m.clay([Bx((sh[0]+q*.012,sh[1]+.045,sh[2]),(.058,.030,.060),.022,c=Y,m=a,b=2+k)],.0085); m.clay([Cp(al(sh,el,.15),al(sh,el,.9),.034,.032,c=HO,m=hs,b=2+k)],.0075); [m.torus(.036,.0055,DK,ME(.4),20,6,look(al(sh,el,t),el)[0],b=2+k) for t in(.3,.45,.6,.75)]
        m.ball(.048,GY,a,Tm(*el),b=4+k,seg=20); m.clay([Cp(al(el,wr,.22),al(el,wr,.86),.050,.056,c=Y,m=a,b=4+k),Cp(al(el,wr,.30),al(el,wr,.80),.044,.044,c=Y,m=a,b=4+k,op='cut') if 0 else E(al(el,wr,.5)+np.array([0,.04,0]),(.026,.026,.07),c=GY,m=a,b=4+k,k=.006)],.0085); m.torus(.052,.009,DK,ME(.4),26,8,look(al(el,wr,.90),wr+(wr-el))[0],b=4+k)
        rhand(m,q,k)
        hp,kn,an=(np.array(JT[i+k]) for i in(6,8,12)); m.ball(.075,GY,a,Tm(*hp),b=6+k,seg=22); m.clay([Bx(al(hp,kn,.52),(.062,.058,.085),.03,c=Y,m=a,b=6+k)],.0095); m.ball(.058,GY,a,Tm(*kn),b=8+k,seg=22); m.cyl(.034,.02,'#d8322e',PL(.4),T=Tm(kn[0],kn[1]+.055,kn[2]),b=8+k,seg=20)
        m.clay([Cp(al(kn,an,.20),al(kn,an,.42),.032,.032,c=HO,m=hs,b=8+k)],.0075); [m.torus(.035,.0055,DK,ME(.4),20,6,look(al(kn,an,t),an)[0],b=8+k) for t in(.24,.32,.40)]
        m.clay([Bx(al(kn,an,.68),(.058,.056,.075),.024,c=Y,m=a,b=8+k),Bx(al(kn,an,.68)+np.array([0,.045,0]),(.030,.024,.050),.012,c=GY,m=a,b=8+k,k=.004)],.0095)
        x,y,z=an; m.clay([Bx((x,y+.030,z+.03),(.056,.105,.040),.022,c=GY,m=a,b=12+k),Bx((x,y+.118,z+.045),(.060,.030,.050),.018,c=Y,m=a,b=12+k,k=.004)],.0095); m.box(.085,.17,.012,DK,d,.004,Tm(x,y+.03,z+.072),b=12+k)
    m.meta['joint']=JT; return m
def rhand(m,q,k):
    g=1.25; wx,wy,wz=JT[10+k]; b=10+k; a=ME(.38); P=lambda x,y,z:(wx+q*x*g,wy+y*g,wz+z*g); m.clay([Bx(P(0,.004,.050),(.042*g,.022*g,.040*g),.012,c=GY,m=a,b=b)],.0075); m.cyl(.022*g,.008,DK,PL(.5),T=Tm(*P(0,.028,.05)),b=b,seg=20); m.cyl(.026*g,.010,'#ff4a3a',mt('glow',.3,.8),T=Tm(*P(0,-.020,.05)),b=b,seg=20)
    for i,(x,ln) in enumerate([(-.030,.070),(-.010,.076),(.010,.074),(.030,.064)]):
        p=np.array([x,.004,.092]); pit=.12
        for s,l in enumerate((.40,.32,.28)): e=p+np.array([0,-math.sin(pit),math.cos(pit)])*ln*l; m.clay([Bx(P(*((p+e)/2)),(.0078*g,.0095*g,ln*l*.40*g),.004,c=Y if s!=1 else GY,m=a,b=b)],.0052,pad=.02); m.ball(.0088*g,DK,a,Tm(*P(*p)),b=b,seg=10); p=e; pit+=.25
    p=np.array([-.046,-.004,.040])
    for l,t in((.036,.7),(.034,.3)): e=p+np.array([-math.sin(t),-.10,math.cos(t)])*l; m.tube([P(*p),P(*e)],.0105*g,Y,a,10,b=b); m.ball(.0115*g,DK,a,Tm(*P(*p)),b=b,seg=10); p=e
def robo_head():
    m=Mod('head_robo'); a=ME(.36)
    m.clay([Bx((0,.03,-.02),(.128,.120,.118),.055,c=Y,m=a),Bx((0,-.085,.045),(.092,.050,.080),.03,c=GY,m=a,k=.006),Bx((0,.035,.115),(.106,.040,.030),.020,op='cut',k=.006),Bx((0,.105,.02),(.030,.055,.110),.014,c=GY,m=a,k=.004)],.0085)
    m.box(.205,.070,.010,'#0b1016',mt('gloss',.05),.004,Tm(0,.035,.092))
    for i in range(5): m.box(.110-.004*i,.0075,.012,DK,PL(.5),.002,Tm(0,-.060-.0145*i,.122))
    for q in(-1,1):
        m.cyl(.050,.030,GY,a,T=X(Tm(q*.138,.015,-.02),Rm('z',90)),seg=26); m.cyl(.030,.040,DK,PL(.5),T=X(Tm(q*.142,.015,-.02),Rm('z',90)),seg=22); m.tube([(q*.150,.03,-.02),(q*.165,.16,-.05),(q*.165,.24,-.06)],[.008,.005,.003],ST,ME(.2),8); m.ball(.013,'#ff4a3a',mt('glow',.3,.9),Tm(q*.165,.245,-.06),seg=12)
        m.tube([(q*.085,-.10,.0),(q*.10,-.16,-.03),(q*.055,-.19,-.05)],.017,HO,mt('skin',.3,1.),10)
        m.ball(.009,ST,ME(.2),Tm(q*.10,.105,.085),seg=8); m.ball(.009,ST,ME(.2),Tm(q*.10,-.030,.095),seg=8)
    return m
def robo_eye(): m=Mod('robo_eye'); m.box(1,1,.12,'#ffffff',mt('glow',.3,1.),.05); return m
def tool_fist(): # the flying fist: closed, jet behind. points along +z
    m=Mod('tool_fist'); a=ME(.36); m.clay([Bx((0,0,.02),(.060,.048,.055),.022,c='#7d8794',m=a),Cp((0,0,-.05),(0,0,-.13),.046,.054,c=Y,m=a,k=.006)],.0075)
    for i in range(4): x=-.042+.028*i; m.clay([Bx((x,.006,.082),(.0125,.026,.020),.008,c=Y,m=a),Bx((x,-.028,.070),(.0125,.014,.026),.008,c='#7d8794',m=a,k=.003)],.0055,pad=.02)
    m.clay([Cp((-.066,-.012,.02),(-.040,-.040,.075),.016,.013,c=Y,m=a)],.006); m.torus(.052,.010,'#2b2f38',ME(.4),26,8,X(Tm(0,0,-.135),Rm('x',90))); m.cyl(.040,.012,'#ff9a3a',mt('glow',.3,1.),T=X(Tm(0,0,-.140),Rm('x',90)),seg=22); return m
