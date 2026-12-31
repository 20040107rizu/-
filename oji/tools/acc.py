# Things ojisan wear, hold and stand on. slot = where the origin sits (see S), every one is small and bold enough to read at 40 pixels.
from oji import *
WD=mt('wood',.6); GL=mt('glow',.3,.7); GS=mt('glow',.3,.35)
S={} ; A=[]
def acc(slot,bone=None):
    def f(fn): S[fn.__name__]=(slot,bone); A.append(fn.__name__); return fn
    return f
def star(r,n=5,k=.45): return [(r*(1 if i%2==0 else k)*math.sin(pi*i/n),r*(1 if i%2==0 else k)*math.cos(pi*i/n)) for i in range(2*n)]
# ---- on the head (radius of the head = 1)
@acc('hat')
def nightcap(m): m.lathe([(1.02,-.42),(1.07,-.30),(1.02,-.20)],'#fdf6e4',HR,26,crease=80); m.clay([Cp((0,-.28,-.05),(.18,.42,-.08),.90,.42,c='#4f79c9',m=CL),Cp((.18,.42,-.08),(.95,.30,.12),.36,.12,c='#4f79c9',m=CL,k=.2),Bx((0,-1.42,0),(2,1.05,2),.02,op='cut',k=.02),E((1.02,.24,.14),(.21,.21,.21),c='#ffe27a',m=HR,k=.01,pri=.0)],.075); [m.ball(.10,'#ffe9a0',CL,Tm(.95*math.sin(a),-.02+.12*math.cos(a*3),.78*math.cos(a))) for a in np.linspace(-1.1,1.1,5)]
@acc('hat')
def kabuto(m): # folded newspaper helmet
    c='#eee8d8'; P=[(-1.25,-.35),(1.25,-.35),(0,.85)]; m.plate(P,.22,c,PA,Tm(0,0,.12)); m.plate([(-1.25,-.35),(1.25,-.35),(.92,-.02),(-.92,-.02)],.10,'#d9d2c0',PA,Tm(0,0,.30))
    for i in range(3): m.box(.9-.2*i,.035,.02,'#8a8478',PA,.005,Tm(0,.16+.14*i,.245))
    m.plate([(-.30,.05),(.30,.05),(0,.42)],.03,'#d8433a',PA,Tm(0,-.02,.245))
@acc('hat')
def visor(m): m.lathe([(1.03,-.38),(1.08,-.28),(1.03,-.16)],'#ffffff',CL,26,crease=80); m.clay([E((0,-.30,.95),(.78,.07,.62),c='#e8483a',m=CL),Bx((0,-.3,.1),(1.5,.5,.72),.02,op='cut',k=.02)],.06)
@acc('hat')
def green(m): # a golf hole that lives on his head
    m.clay([E((0,-.22,-.02),(1.12,.42,1.08),c='#58b84a',m=HR),E((.35,.10,.2),(.5,.20,.5),c='#66c855',m=HR,k=.2),Bx((0,-1.0,0),(2,.62,2),.02,op='cut',k=.02),E((-.4,.12,.45),(.24,.12,.18),c='#f0dca0',m=PA,k=.02)],.075); m.cyl(.13,.05,INK,PA,T=Tm(.35,.30,.2),seg=14); m.cyl(.035,1.15,'#ffffff',V,T=Tm(.35,.85,.2),seg=8); m.plate([(0,0),(.62,-.18),(0,-.36)],.04,'#e8382e',CL,Tm(.37,1.42,.2)); m.ball(.10,'#ffffff',V,Tm(-.12,.26,.55))
@acc('hat')
def silk(m): m.cyl(1.25,.09,'#1f1d28',V,T=Tm(0,-.28,0),seg=30); m.lathe([(.80,-.26),(.76,.4),(.86,1.05),(.80,1.10),(0,1.10)],'#1f1d28',V,30,crease=40); m.lathe([(.81,-.20),(.80,.02)],'#d8285a',CL,30)
@acc('hat')
def rabbit(m): m.clay([E((0,1.28,.05),(.34,.34,.32),c='#ffffff',m=HR)]+[Cp((q*.14,1.5,0),(q*.24,2.0,0),.10,.09,c='#ffffff',m=HR,k=.04) for q in(-1,1)],.06); [m.ball(.045,INK,G,Tm(q*.13,1.33,.35),seg=8) for q in(-1,1)]; m.ball(.05,'#f08a9a',G,Tm(0,1.23,.37),seg=8)
@acc('hat')
def ninja(m): m.clay([E((0,-.92,-.02),(1.10,1.13,1.08),c='#2f3350',m=CL),Bx((0,-.98,1.0),(.92,.26,.62),.10,op='cut',k=.05),Bx((0,-2.55,0),(2,.6,2),.02,op='cut',k=.02),E((0,-.92,-.02),(1.03,1.06,1.01),op='cut',k=.0)],.075); m.box(.72,.26,.06,'#cfd6de',ME,.03,Tm(0,-.36,.99)); [m.clay([Cp((0,-.55,-1.0),(q*.35,-.35-.3*(q>0),-1.35),.10,.16,c='#d8433a',m=CL)],.06) for q in(-1,1)]
@acc('hat')
def mage(m): m.clay([Cp((0,.02,-.40),(0,.16,.26),.15,.13,c='#1f1a1c',m=HR),E((0,-.10,-.42),(.36,.20,.32),c='#1f1a1c',m=HR,k=.08)],.055); m.torus(.15,.045,'#f4f0e6',CL,12,6,X(Tm(0,.05,-.26),Rm('x',80)))
@acc('hat')
def dragon(m):
    a=np.linspace(0,1,15); p=[(1.05*math.sin(2.6+t*6.6)*(1-.12*t),-.25+.95*t,1.02*math.cos(2.6+t*6.6)*(1-.12*t)) for t in a]; m.tube(p,[.04+.20*math.sin(pi*min(1,t*.9+.08))**.7 for t in a],'#3fae6a',V,10); h=p[-1]; m.clay([E((h[0],h[1]+.05,h[2]),(.27,.22,.30),c='#4cc07a',m=V),E((h[0]+.04,h[1]-.02,h[2]+.28),(.17,.13,.22),c='#4cc07a',m=V,k=.08)],.05)
    for q in(-1,1): m.tube([(h[0]+q*.12,h[1]+.18,h[2]-.02),(h[0]+q*.24,h[1]+.42,h[2]-.12),(h[0]+q*.36,h[1]+.50,h[2]-.10)],[.045,.04,.015],'#ffd45a',GO,7); m.ball(.06,'#ffffff',G,Tm(h[0]+q*.13,h[1]+.14,h[2]+.17),seg=10); m.ball(.035,INK,G,Tm(h[0]+q*.135,h[1]+.145,h[2]+.215),seg=8); m.tube([(h[0]+q*.1,h[1]-.02,h[2]+.45),(h[0]+q*.32,h[1]+.06,h[2]+.55),(h[0]+q*.45,h[1]-.05,h[2]+.5)],[.025,.02,.008],'#fff2c0',HR,6)
    for t in a[2:-1:2]: i=int(t*14); m.ball(.075,'#ffd45a',HR,Tm(p[i][0]*1.0,p[i][1]+.17,p[i][2]*1.0),seg=8)
@acc('hat')
def bancho(m): m.lathe([(.98,-.40),(1.02,-.10),(1.12,.16),(.98,.26),(0,.24)],'#1c1c28',CL,28,crease=50); m.clay([E((0,-.36,.86),(.66,.06,.42),c='#1c1c28',m=V),Bx((0,-.3,.1),(1.5,.5,.62),.02,op='cut',k=.02)],.055); m.plate(star(.24),.06,'#ffd45a',GO,Tm(0,-.06,1.06))
@acc('hat')
def seacrown(m):
    for i in range(7): a=2*pi*i/7; m.tube([(.92*math.sin(a),-.35,.92*math.cos(a)),(1.05*math.sin(a+.1),.12,1.05*math.cos(a+.1)),(.98*math.sin(a),.55+.15*(i%2),.98*math.cos(a))],[.10,.08,.03],'#f07a6a' if i%2 else '#ff9a7a',V,7)
    m.torus(.95,.09,'#3a9a8a',V,26,7,Tm(0,-.34,0)); m.plate(star(.24),.10,'#ffd27a',PA,Tm(0,-.20,1.03)); m.ball(.11,'#fff6ea',mt('gloss',.1),Tm(.5,-.28,.88))
@acc('hat')
def crown(m,c='#ffc93a'):
    m.lathe([(.78,-.20),(.82,-.12),(.80,.16),(.86,.18)],c,GO,30,crease=60); m.lathe([(.80,.18),(.76,.14),(.74,-.18)],'#d9962a',GO,30)
    for i in range(6): a=2*pi*(i+.5)/6; T=X(Rm('y',math.degrees(a)),Tm(0,.16,.82)); m.plate([(-.36,0),(.36,0),(0,.52)],.06,c,GO,T); m.ball(.085,'#fff3c4',GO,X(T,Tm(0,.55,0)),seg=10)
    for i in range(6): a=2*pi*i/6; m.ball(.10,['#e8384a','#3a8ae8','#3ac07a'][i%3],mt('gloss',.05,.3),X(Rm('y',math.degrees(a)),Tm(0,.0,.84),Sm(1,1.2,.5)),seg=10)
    m.clay([E((0,-.02,0),(.70,.42,.70),c='#c8303e',m=CL),Bx((0,-.75,0),(1,.55,1),.02,op='cut',k=.02)],.08); m.torus(.80,.10,'#fffaf0',HR,28,8,Tm(0,-.20,0))
@acc('hat')
def tallcrown(m): crown(m); m.lathe([(.55,.30),(.60,.9),(.50,1.5),(.62,1.55),(.0,1.75)],'#ffc93a',GO,24,crease=50); m.ball(.17,'#e8384a',mt('gloss',.05,.3),Tm(0,1.86,0)); [m.torus(.60,.05,'#fff3c4',GO,22,6,Tm(0,y,0)) for y in(.6,1.1)]
@acc('hat')
def antenna(m):
    for q in(-1,1): m.tube([(q*.30,-.10,0),(q*.40,.35,.02),(q*.62,.62,.06)],[.05,.04,.035],'#5ab89a',V,7); m.ball(.15,'#ffe27a',GL,Tm(q*.65,.70,.07),seg=14)
@acc('hat')
def halo(m): m.torus(.86,.085,'#ffd45a',mt('glow',.25,.35),36,9,X(Tm(0,.52,-.05),Rm('x',14)))
@acc('hat',16)
def planets(m):
    for i,(c,r) in enumerate((('#e8785a',.17),('#5aa8e8',.21),('#f0d27a',.19),('#a07ae0',.15))): a=2*pi*i/4; T=Tm(1.45*math.sin(a),.05+.12*(i%2),1.45*math.cos(a)); m.ball(r,c,V,T,seg=16); i==2 and m.torus(r*1.6,.028,'#fff2c8',V,24,5,X(T,Rm('x',24)))
@acc('hat')
def dish(m): m.cyl(.10,.5,'#8a94a4',ME,T=Tm(0,.10,0),seg=12); m.lathe([(0,0),(.30,.05),(.55,.20),(.66,.36),(.63,.38),(.5,.24),(0,.06)],'#eef2f6',V,24,X(Tm(0,.36,0),Rm('x',42),Rm('z',-12)),crease=60); T=X(Tm(0,.36,0),Rm('x',42),Rm('z',-12)); m.tube([(0,.05,0),(0,.44,0)],.03,'#8a94a4',ME,6,T); m.ball(.08,'#ff5a4a',GL,X(T,Tm(0,.46,0)),seg=10)
@acc('hat')
def mush(m): # a very small big bang
    m.clay([E((0,.62,0),(.72,.42,.66),c='#ffb03a',m=GS),E((.45,.50,.2),(.34,.28,.34),c='#ff8a3a',m=GS,k=.08),E((-.46,.52,.15),(.34,.28,.34),c='#ff8a3a',m=GS,k=.08),E((0,.95,0),(.44,.32,.44),c='#ffd86a',m=GS,k=.1),Cp((0,-.25,0),(0,.4,0),.36,.24,c='#ffe9b0',m=GS,k=.1)],.07)
@acc('hat')
def tower(m): # he keeps going up
    for i,(r,y) in enumerate(((.62,-.12),(.48,.42),(.34,.88))): m.cyl(r,.42,'#fffaf0',V,r2=r*.88,T=Tm(0,y,0),seg=20); m.cyl(r*1.18,.07,'#ffc83a',GO,T=Tm(0,y+.24,0),seg=20); [m.box(.09,.16,.05,'#5aa8e8',GS,.02,X(Rm('y',a),Tm(0,y,r*.95))) for a in range(-60,61,30)]
    m.lathe([(.30,1.10),(.20,1.35),(0,1.75)],'#ffc83a',GO,16)
@acc('hat')
def minisun(m): m.ball(.34,'#ffb83a',GS,Tm(0,.55,0),seg=18); [m.tube([(math.cos(a)*.42,.55+math.sin(a)*.42,0),(math.cos(a)*.68,.55+math.sin(a)*.68,0)],[.06,.015],'#ff9a3a',GS,6) for a in np.linspace(0,2*pi,10,endpoint=False)]
@acc('hat')
def straw(m): m.lathe([(1.55,-.40),(1.5,-.32),(.92,-.22),(.86,.22),(.60,.40),(0,.44)],'#e2b45e',mt('wood',.8),32,crease=50); m.lathe([(1.55,-.40),(.8,-.30)],'#c8963e',mt('wood',.8),32,flip=True); m.lathe([(.95,-.22),(.93,-.02)],'#c8433a',CL,32)
@acc('hat')
def hachimaki(m): m.lathe([(1.03,-.46),(1.09,-.34),(1.04,-.22)],'#fffdf6',CL,28,crease=80); m.clay([E((0,-.33,1.08),(.12,.12,.09),c='#fffdf6',m=CL)]+[Cp((q*.05,-.30,1.08),(q*.30,-.10,1.12),.07,.10,c='#fffdf6',m=CL,k=.04) for q in(-1,1)],.05)
@acc('hat')
def cap(m,c='#3f7a4a',b='#ffcf4a'): m.lathe([(1.02,-.42),(1.04,-.18),(1.14,.10),(1.0,.22),(0,.26)],c,CL,28,crease=50); m.lathe([(1.05,-.42),(1.06,-.24)],np.clip(hexc(c)*.6,0,1),CL,28); m.clay([E((0,-.38,.90),(.64,.06,.42),c='#16161c',m=G),Bx((0,-.3,.12),(1.5,.5,.60),.02,op='cut',k=.02)],.055); m.plate(star(.18),.05,b,GO,Tm(0,-.02,1.09))
@acc('hat')
def ekicap(m): cap(m,'#26304e','#ffcf4a'); m.lathe([(1.06,-.30),(1.07,-.20)],'#d8433a',CL,28)
@acc('hat')
def taxicap(m): cap(m,'#23232a','#f2b52a'); m.box(.80,.30,.34,'#ffe06a',GS,.08,Tm(0,.42,0)); m.box(.60,.05,.02,'#23232a',V,.01,Tm(0,.42,.17))
@acc('hat')
def deer(m): m.clay([E((0,-.24,0),(1.10,.62,1.08),c='#a8814e',m=CL),Bx((0,-1.0,0),(2,.62,2),.02,op='cut',k=.02),E((0,-.36,.92),(.52,.07,.40),c='#8f6a3c',m=CL,k=.02),E((0,-.36,-.92),(.52,.07,.40),c='#8f6a3c',m=CL,k=.02)],.075); m.ball(.11,'#7a2f2a',CL,Tm(0,.40,0)); [m.tube([(.0,.38,0),(q*.62,.22,0),(q*1.08,-.30,0)],.035,'#7a5a30',CL,6) for q in(-1,1)]
@acc('hat')
def pirate(m): m.clay([E((0,-.12,0),(.92,.42,.80),c='#231f2c',m=CL),Bx((0,-.85,0),(2,.6,2),.02,op='cut',k=.02)],.075); m.plate([(-1.55,-.30),(1.55,-.30),(1.2,.20),(.6,.62),(0,.74),(-.6,.62),(-1.2,.20)],.16,'#231f2c',CL,X(Tm(0,-.02,.62),Rm('x',-12))); m.tube([(-1.55,-.30,.72),(-1.2,.20,.66),(-.6,.62,.57),(0,.74,.55),(.6,.62,.57),(1.2,.20,.66),(1.55,-.30,.72)],.05,'#ffcf4a',GO,6); m.ball(.20,'#fffdf4',V,Tm(0,.24,.74)); m.box(.20,.12,.14,'#fffdf4',V,.04,Tm(0,.06,.78)); [m.ball(.055,INK,G,Tm(q*.075,.25,.92),seg=8) for q in(-1,1)]
@acc('hat')
def nemes(m):
    m.clay([E((0,-.72,-.06),(1.12,.98,1.02),c='#f0c040',m=GO),Bx((0,-1.25,.85),(.80,.92,.62),.12,op='cut',k=.06),Bx((0,-2.2,0),(2,.55,2),.02,op='cut',k=.02)]+[Cp((q*.98,-.7,.15),(q*1.12,-1.75,.30),.24,.30,c='#f0c040',m=GO,k=.12) for q in(-1,1)],.075)
    for i in range(5): y=-.15-.32*i; [m.tube([(q*(1.02+.05*i),y,.42),(q*(1.24+.03*i),y,.12),(q*(1.10+.03*i),y,-.3)],.045,'#2a4fa0',V,6) for q in(-1,1)]
    m.tube([(0,-.05,.98),(0,.16,1.12),(0,.34,1.02),(0,.36,1.18)],[.07,.10,.07,.05],'#2a9a8a',GO,8)
@acc('hat')
def bucket(m): m.lathe([(.86,-.34),(.98,.52),(1.02,.55),(.94,.55),(.80,-.30)],'#4a90d8',V,28,X(Tm(.08,-.02,0),Rm('z',-10)),crease=50); m.lathe([(0,-.30),(.82,-.30)],'#4a90d8',V,28,X(Tm(.08,-.02,0),Rm('z',-10)),flip=True); m.tube([(math.cos(a)*1.0+.08,.45+.75*math.sin(a),0) for a in np.linspace(.0,pi,12)],.035,'#c8ccd4',ME,6,Rm('z',-10))
@acc('hat')
def santa(m): m.lathe([(1.02,-.44),(1.12,-.28),(1.02,-.12)],'#ffffff',HR,26,crease=80); m.clay([Cp((0,-.25,-.02),(.12,.48,-.06),.92,.40,c='#d42f33',m=CL),Cp((.12,.48,-.06),(.92,.14,.22),.36,.13,c='#d42f33',m=CL,k=.2),Bx((0,-1.38,0),(2,1.05,2),.02,op='cut',k=.02)],.075); m.ball(.22,'#ffffff',HR,Tm(1.02,.02,.26))
@acc('hat')
def sara(m): m.lathe([(0,.12),(.42,.10),(.56,.02),(.62,-.10),(.40,-.10)],'#fff6d8',G,24,crease=60); m.cyl(.46,.02,'#8fd8f0',G,T=Tm(0,.11,0),seg=24); [m.plate([(-.17,0),(.17,0),(0,-.36)],.05,'#3f7a34',mt('leaf',.6),X(Rm('y',a),Tm(0,-.06,.62),Rm('x',-52))) for a in range(0,360,36)]
@acc('hat')
def horns(m): [m.lathe([(.22,-.12),(.17,.18),(.08,.44),(0,.60)],'#ffe27a',V,14,X(Tm(q*.42,-.04,.28),Rm('z',-q*16),Rm('x',12)),cols=None) for q in(-1,1)]
@acc('hat')
def tokin(m): m.lathe([(.30,0),(.34,.12),(.20,.34),(0,.38)],'#1c1a22',V,8,X(Tm(0,-.18,.78),Rm('x',26)),crease=20); [m.tube([(q*.18,-.12,.92),(q*.9,-.35,.62),(q*1.06,-.5,0)],.04,'#e8b23a',CL,6) for q in(-1,1)]
@acc('hat')
def goggles(m): m.torus(1.04,.07,'#5a3f2a',CL,28,6,Tm(0,-.34,0)); [m.cyl(.30,.20,'#c89a4a',GO,T=X(Tm(q*.34,-.16,.92),Rm('x',66)),seg=18) or m.cyl(.23,.05,'#7af0e0',GS,T=X(Tm(q*.34,-.12,1.02),Rm('x',66)),seg=18) for q in(-1,1)]
@acc('hat')
def tenugui(m): m.box(.95,.16,.70,'#fffdf6',CL,.07,Tm(.05,.04,.05)); m.box(.95,.03,.72,'#4a90d8',CL,.012,Tm(.05,.04,.05))
@acc('hat')
def sushihat(m): m.lathe([(1.0,-.42),(1.03,.18),(.96,.24),(0,.22)],'#fffdf6',CL,28,crease=50); m.lathe([(1.035,-.36),(1.035,-.26)],'#2a5fb0',CL,28)
@acc('hat')
def straps(m): m.tube([(0,1.7,0),(0,.95,0)],.07,'#fffaf0',CL,7); m.torus(.42,.075,'#fffdf4',V,22,8,X(Tm(0,.52,0),Rm('x',90)))
@acc('hat')
def pillowtop(m): m.clay([Bx((0,.10,-.02),(.98,.22,.62),.20,c='#fff6f0',m=CL)]+[E((q*1.0,.10+.18*u,.0),(.14,.10,.5),c='#ffb8c4',m=CL,k=.06) for q in(-1,1) for u in(-1,1)],.075)
@acc('hat')
def phone_top(m): m.box(.95,.26,.52,'#22252e',V,.09,Tm(0,.02,0)); m.clay([Cp((-.62,.30,0),(.62,.30,0),.12,.12,c='#22252e',m=V),E((-.68,.24,0),(.24,.17,.24),c='#22252e',m=V,k=.05),E((.68,.24,0),(.24,.17,.24),c='#22252e',m=V,k=.05)],.055); m.cyl(.20,.06,'#fffaf0',V,T=X(Tm(0,.02,.27),Rm('x',90)),seg=18)
@acc('hat')
def lightning(m): m.plate([(-.10,.95),(.28,.95),(.10,.45),(.34,.45),(-.22,-.20),(-.02,.28),(-.28,.28)],.16,'#ffe04a',GL,Tm(0,.10,0))
@acc('hat')
def cloudhat(m): m.clay([E((x,.55+y,z),(r,r*.8,r*.85),c='#ffffff',m=PA,k=.07) for x,y,z,r in((-.55,0,0,.36),(0,.14,0,.48),(.55,.0,.0,.38),(.2,-.06,.3,.34),(-.25,-.04,.28,.34))],.075)
# ---- over the face
@acc('head')
def helmet(m): m.torus(1.12,.075,'#c4ccd8',ME,36,8,X(Tm(0,-.62,0),Sm(1,1,.96))); m.quad(.20,.55,(0,0,0,0),mt('glow',.2,.28),X(Tm(-.62,.38,.98),Rm('y',-30),Rm('z',-24)),1,'#ffffff'); m.quad(.09,.16,(0,0,0,0),mt('glow',.2,.28),X(Tm(-.76,.0,.86),Rm('y',-38),Rm('z',-10)),1,'#ffffff')
@acc('eye')
def sleepmask(m): m.clay([E((q*.40,0,0),(.42,.27,.11),c='#7a5ad0',m=CL,k=.05) for q in(-1,1)],.055); [m.tube([(q*.7,0,-.02),(q*1.0,.04,-.35),(q*1.04,.04,-.8)],.05,'#4a3490',CL,6) for q in(-1,1)]; [m.tube([(q*.40+x,yy-.02,.115) for x,yy,_ in arc(.42,-.10)],taper(9,.035,.5),'#fff6e0',CL,6) for q in(-1,1)]
@acc('eye')
def roshi(m): [m.torus(.20,.04,'#ffcf4a',GO,18,6,X(Tm(q*.27,-.20,.16),Rm('x',90),Sm(1.2,1,.8))) for q in(-1,1)]; m.tube([(-.05,-.18,.17),(.05,-.18,.17)],.035,'#ffcf4a',GO,6)
@acc('eye')
def eyepatch(m): m.clay([E((-.40,-.02,.05),(.26,.24,.07),c='#1c1a22',m=CL)],.045); m.tube([(-1.0,.40,-.45),(-.4,.12,.10),(.4,.42,.02),(.98,.62,-.5)],.035,'#1c1a22',CL,6)
@acc('eye')
def cyber(m): m.box(.72,.34,.10,'#b8c2ce',ME,.05,Tm(.42,0,.05)); m.cyl(.13,.06,'#ff3a3a',GL,T=X(Tm(.40,0,.11),Rm('x',90)),seg=16); [m.cyl(.03,.03,'#5a6472',ME,T=X(Tm(.42+x,y,.105),Rm('x',90)),seg=8) for x in(-.29,.29) for y in(-.11,.11)]; m.box(.24,.62,.08,'#b8c2ce',ME,.03,Tm(.78,-.30,-.18))
@acc('eye')
def domino(m): m.clay([E((q*.40,0,.0),(.42,.24,.10),c='#fffdf6',m=V,k=.05) for q in(-1,1)]+[E((q*.40,0,.10),(.20,.12,.14),op='cut',k=.02) for q in(-1,1)],.05)
@acc('nose')
def boogie(m): m.ball(1,'#bfe8f6',mt('gloss',.05,.25),X(Tm(.12,-.03,.10),Sm(.17,.17,.17)),17,seg=18); m.ball(1,'#ffffff',mt('glow',.3,.5),X(Tm(.06,.03,.245),Sm(.03,.045,.015)),17,seg=8)
@acc('nose')
def drip(m): m.clay([Cp((.045,-.05,-.02),(.05,-.16,0),.018,.034,c='#bfe8f6',m=mt('gloss',.05,.25))],.018)
@acc('nose')
def carrot(m): m.lathe([(.075,-.04),(.07,.05),(.03,.26),(0,.31)],'#f0812a',V,12,Rm('x',90))
@acc('mouth')
def mask(m): m.clay([E((0,.03,-.02),(.27,.17,.13),c='#fdfdfa',m=CL),E((0,.03,-.10),(.26,.16,.13),op='cut',k=.01)],.03); [m.tube([(-.2,y,.075),(0,y-.01,.115),(.2,y,.075)],.007,'#cfd6da',CL,4) for y in(.07,.02,-.03)]; [m.tube([(q*.25,.08,.0),(q*.44,.12,-.16),(q*.56,.18,-.40)],.012,'#ffffff',CL,5) for q in(-1,1)]
@acc('mouth')
def flute(m): m.tube([(-.12,-.02,.08),(.5,-.10,.14)],.028,'#c89a5a',WD,8)
# ---- in the right hand
@acc('handR')
def sheet(m): # folded paper
    m.box(.30,.40,.05,'#eee9da',PA,.015,X(Tm(.02,.10,.04),Rm('z',-12))); [m.box(.22 if i else .24,.022 if i else .05,.012,'#5a564e' if i else INK,PA,.004,X(Tm(.02,.10,.07),Rm('z',-12),Tm(0,.13-.06*i,0))) for i in range(5)]
@acc('handR')
def umbrella(m): m.tube([(0,-.22,.02),(0,.50,.02)],.018,'#3a2a22',WD,7); m.clay([Cp((0,-.02,.02),(0,.42,.02),.035,.075,c='#2f6a5a',m=CL)],.03); m.tube([(0,-.22,.02),(.0,-.29,.05),(.0,-.27,.10)],.022,'#3a2a22',WD,7)
@acc('handR')
def scepterclub(m): m.tube([(0,-.30,.02),(0,.58,.02)],.024,'#ffc93a',GO,8); m.clay([E((.06,.64,.03),(.15,.09,.08),c='#ffc93a',m=GO)],.035); m.ball(.05,'#e8384a',mt('gloss',.05,.3),Tm(.02,.74,.03),seg=10)
@acc('handR')
def cane(m): m.tube([(0,-.44,.03),(0,.10,.03),(0,.17,.05),(0,.18,.11)],.024,'#7a3f22',WD,8); m.ball(.045,'#ffcf4a',GO,Tm(0,.18,.12),seg=10)
@acc('handR')
def staff(m): m.tube([(0,-.50,.02),(.02,.1,.02),(-.02,.45,.02),(.06,.62,.02),(.14,.56,.02),(.10,.46,.02)],[.026,.028,.03,.034,.03,.02],'#8a5a30',WD,8); m.clay([E((.13,.33,.05),(.055,.055,.055),c='#e8a23a',m=V),E((.13,.24,.05),(.08,.085,.08),c='#e8a23a',m=V,k=.03)],.028)
@acc('handR')
def trident(m): m.tube([(0,-.48,.02),(0,.45,.02)],.024,'#ffc93a',GO,8); m.tube([(-.13,.66,.02),(-.12,.46,.02),(0,.40,.02),(.12,.46,.02),(.13,.66,.02)],[.012,.024,.026,.024,.012],'#ffc93a',GO,7); m.tube([(0,.42,.02),(0,.74,.02)],[.024,.008],'#ffc93a',GO,7)
@acc('handR')
def meishi(m): m.box(.25,.155,.014,'#fffef8',V,.005,X(Tm(-.02,.07,.13),Rm('x',-14))); m.box(.11,.02,.008,INK,PA,.002,X(Tm(-.02,.07,.13),Rm('x',-14),Tm(0,.0,.010))); m.box(.15,.012,.008,'#8a8478',PA,.002,X(Tm(-.02,.07,.13),Rm('x',-14),Tm(0,-.035,.010)))
@acc('handR')
def handset(m): m.clay([Cp((-.02,-.02,.05),(.02,.24,.05),.034,.034,c='#22252e',m=V),E((-.05,-.04,.02),(.06,.05,.07),c='#22252e',m=V,k=.03),E((-.01,.27,.02),(.06,.05,.07),c='#22252e',m=V,k=.03)],.028); m.tube([(-.03+.03*math.sin(t*9),-.08-.10*t,.05+.03*math.cos(t*9)) for t in np.linspace(0,3,24)],.010,'#22252e',V,5)
@acc('handR')
def mic(m): m.cyl(.030,.20,'#22252e',V,r2=.042,T=X(Tm(0,.05,.05),Rm('x',18)),seg=12); m.ball(.065,'#b8c2cc',ME,Tm(0,.19,.095),seg=14)
@acc('handR')
def goldmic(m): m.cyl(.034,.24,'#ffc93a',GO,r2=.048,T=X(Tm(0,.05,.05),Rm('x',18)),seg=12); m.ball(.078,'#ffe48a',GO,Tm(0,.21,.10),seg=14)
@acc('handR')
def megaphone(m): T=X(Tm(.0,.10,.06),Rm('z',-38)); m.lathe([(.035,-.16),(.045,-.08),(.18,.20),(.20,.21),(.16,.18),(.03,-.10)],'#fff6e0',V,20,T,crease=50); m.lathe([(.188,.195),(.205,.215)],'#e8382e',V,20,T)
@acc('handR')
def bell(m): m.lathe([(0,.13),(.05,.12),(.075,.04),(.12,-.04),(.10,-.045),(0,-.02)],'#ffc93a',GO,18,Tm(0,.16,.05),crease=50); m.ball(.03,'#c8962a',GO,Tm(0,.10,.05),seg=8); m.cyl(.025,.10,'#8a5a30',WD,T=Tm(0,.32,.05),seg=8)
@acc('handR')
def tissue(m): m.box(.28,.16,.19,'#f08aa8',V,.03,Tm(0,.07,.08)); m.clay([Cp((0,.12,.08),(.03,.26,.08),.05,.075,c='#ffffff',m=CL),Cp((0,.14,.08),(-.07,.25,.09),.04,.05,c='#ffffff',m=CL,k=.02)],.026)
@acc('handR')
def ticket(m): m.box(.36,.17,.014,'#ffe27a',V,.005,X(Tm(.04,.12,.07),Rm('z',14))); m.plate(star(.055),.012,'#e8382e',V,X(Tm(.04,.12,.07),Rm('z',14),Tm(-.10,0,.012))); m.box(.14,.03,.01,'#e8382e',PA,.003,X(Tm(.04,.12,.07),Rm('z',14),Tm(.07,.0,.012)))
@acc('handR')
def shuriken(m): m.plate(star(.17,4,.36),.03,'#aab4c0',ME,X(Tm(.02,.12,.10),Rm('z',18))); m.cyl(.03,.04,INK,PA,T=X(Tm(.02,.12,.10),Rm('x',90)),seg=10)
@acc('handR')
def wand(m): m.tube([(0,-.10,.04),(.10,.36,.08)],.018,'#1c1a22',V,7); m.tube([(.085,.30,.075),(.10,.37,.08)],.021,'#ffffff',V,7); m.plate(star(.10),.03,'#ffe04a',GL,Tm(.12,.47,.09))
@acc('handR')
def katana(m): m.tube([(0,-.12,.03),(0,.10,.03)],.030,'#2a2440',CL,8); m.cyl(.065,.022,'#ffc93a',GO,T=Tm(0,.12,.03),seg=16); m.tube([(0,.13,.03),(.012,.40,.03),(.055,.68,.03)],[.026,.026,.006],'#e4ebf2',mt('metal',.12),6)
@acc('handR')
def pencil(m): m.cyl(.032,.42,'#f0b52a',V,T=Tm(0,.12,.05),seg=6); m.lathe([(.032,0),(0,.09)],'#f3dcb0',WD,8,Tm(0,.33,.05)); m.cyl(.034,.05,'#f08a9a',PA,T=Tm(0,-.10,.05),seg=10)
@acc('handR')
def balloonspk(m): m.clay([E((.14,.40,.06),(.24,.17,.07),c='#ffffff',m=V),Cp((.05,.30,.06),(.0,.15,.06),.05,.012,c='#ffffff',m=V,k=.04)],.038); [m.ball(.030,INK,G,Tm(.14+x,.40,.13),seg=8) for x in(-.10,0,.10)]
@acc('handR')
def crystal(m): m.ball(.16,'#b8a0ff',mt('gloss',.03,.45),Tm(-.02,.17,.10),seg=20); m.lathe([(.13,-.05),(.09,.03),(.11,.06)],'#ffc93a',GO,16,Tm(-.02,.0,.10)); m.ball(1,'#ffffff',mt('glow',.3,.5),X(Tm(-.07,.24,.225),Sm(.03,.04,.015)),seg=8)
@acc('handR')
def paddle(m): m.box(.13,.34,.03,'#c89a5a',WD,.012,Tm(0,.24,.05)); m.tube([(0,-.12,.05),(0,.08,.05)],.022,'#a87a44',WD,7)
@acc('handR')
def minioji(m): # he made another one, by hand
    m.clay([E((0,.24,.07),(.105,.10,.095),c='#f3bd92',m=SK),E((0,.10,.07),(.095,.085,.08),c='#2c4a86',m=CL,k=.02)],.03); [m.ball(.013,INK,G,Tm(q*.038,.25,.162),seg=6) for q in(-1,1)]; m.ball(1,'#e8957a',SK,X(Tm(0,.225,.165),Sm(.024,.02,.02)),seg=8); m.clay([E((0,.315,.05),(.10,.045,.09),c='#2c2422',m=HR)],.026)
@acc('handR')
def imo(m): m.clay([Cp((-.06,.04,.08),(.08,.18,.08),.075,.045,c='#8a3a5a',m=PA)],.032); m.ball(1,'#ffd45a',PA,X(Tm(.09,.20,.09),Sm(.05,.05,.05)),seg=10)
@acc('handR')
def ramenbowl(m): m.lathe([(.07,-.02),(.19,.10),(.215,.17),(.195,.17),(.0,.12)],'#e8382e',G,22,Tm(-.03,.04,.10),crease=50); m.cyl(.19,.02,'#e8b86a',V,T=Tm(-.03,.19,.10),seg=20); m.box(.09,.10,.012,'#22382a',PA,.004,X(Tm(.09,.25,.04),Rm('z',-12))); m.ball(1,'#fff6e0',V,X(Tm(-.08,.215,.14),Sm(.055,.03,.045)),seg=10); m.ball(1,'#f0a23a',GS,X(Tm(-.08,.236,.145),Sm(.025,.014,.022)),seg=8)
@acc('handR')
def lolly(m): m.cyl(.012,.30,'#fffaf0',V,T=Tm(0,.10,.06),seg=6); m.cyl(.12,.05,'#ff7a9a',G,T=X(Tm(0,.32,.06),Rm('x',90)),seg=22); m.tube([(.085*(t/10)*math.cos(t*1.1),.32+.085*(t/10)*math.sin(t*1.1),.09) for t in range(12)],.013,'#fffaf0',V,5)
@acc('handR')
def rod(m): m.tube([(0,-.18,.02),(.10,.42,.06),(.34,.82,.10)],[.028,.02,.008],'#8a5a30',WD,7); m.tube([(.34,.82,.10),(.46,.60,.16),(.46,.30,.18)],.006,'#ffffff',V,4); m.clay([E((.46,.20,.18),(.055,.10,.03),c='#5aa8d8',m=G),E((.46,.08,.18),(.055,.04,.012),c='#3a88b8',m=G,k=.02)],.024)
@acc('handR')
def koma(m): m.plate([(-.12,-.14),(.12,-.14),(.095,.08),(0,.15),(-.095,.08)],.07,'#e8bd72',WD,Tm(0,.15,.08)); [m.box(w_,.018,.012,INK,PA,.004,X(Tm(0,.15+y,.118),Rm('z',r))) for w_,y,r in((.12,.05,0),(.12,-.02,0),(.018,-.0,0),(.10,-.075,0))]; m.box(.018,.13,.012,INK,PA,.004,Tm(0,.135,.118))
@acc('handR')
def uchiwa(m): m.tube([(0,-.12,.05),(0,.12,.05)],.02,'#e8c88a',WD,7); m.cyl(.19,.02,'#fffaf0',PA,T=X(Tm(0,.28,.05),Rm('x',90)),seg=26); m.cyl(.11,.026,'#e8382e',PA,T=X(Tm(0,.28,.05),Rm('x',90)),seg=22)
@acc('handR')
def saw(m): m.plate([(0,0),(.10,-.02),(.17,.50),(.0,.46)],.018,'#d4dce4',ME,Tm(-.03,.08,.06)); m.tube([(.02,-.16,.06),(.02,.10,.06)],.034,'#c89a5a',WD,8); [m.plate([(0,0),(.035,.018),(0,.036)],.018,'#d4dce4',ME,Tm(.072+.013*i,.12+.065*i,.06)) for i in range(6)]
@acc('handR')
def fish(m): m.clay([E((.02,.20,.10),(.10,.26,.06),c='#e8604a',m=G),E((.02,-.10,.10),(.11,.07,.02),c='#e8604a',m=G,k=.05),E((-.09,.20,.10),(.05,.12,.02),c='#ff8a6a',m=G,k=.03),E((.05,.18,.12),(.07,.18,.045),c='#ffd8c4',m=G,k=.02)],.032); m.ball(.026,'#ffffff',G,Tm(.0,.36,.15),seg=10); m.ball(.014,INK,G,Tm(.0,.36,.172),seg=8)
@acc('handR')
def nigiri(m): m.box(.34,.05,.17,'#c89a5a',WD,.01,Tm(-.02,.07,.10)); m.clay([Bx((-.02,.13,.10),(.13,.035,.05),.03,c='#fffdf4',m=PA),Bx((-.02,.175,.10),(.15,.022,.055),.02,c='#ff7a5a',m=G,k=.0)],.026)
@acc('handR')
def letter(m): m.box(.32,.21,.02,'#fffdf4',PA,.006,X(Tm(.0,.13,.08),Rm('z',8))); m.plate([(-.16,.105),(.16,.105),(0,-.02)],.012,'#e8dcc4',PA,X(Tm(.0,.13,.08),Rm('z',8),Tm(0,0,.012))); m.ball(1,'#e8382e',V,X(Tm(.0,.13,.08),Rm('z',8),Tm(0,-.02,.020),Sm(.032,.032,.012)),seg=10)
@acc('handR')
def flagstick(m): m.tube([(0,-.14,.04),(0,.48,.04)],.016,'#fffaf0',V,6); m.plate([(0,0),(.30,0),(.30,-.20),(0,-.20)],.02,'#3ab86a',CL,Tm(.0,.47,.04))
@acc('handR')
def wheel(m): m.torus(.17,.028,'#23232a',V,24,7,X(Tm(-.08,.10,.12),Rm('x',74))); [m.tube([(-.08,.10,.12),(-.08+.16*math.cos(a),.10+.16*math.sin(a)*.28,.12-.16*math.sin(a)*.96)],.014,'#c8ccd4',ME,5) for a in(pi/2,pi*7/6,pi*11/6)]
@acc('handR')
def rose(m): m.tube([(0,-.12,.04),(.03,.24,.08)],.013,'#3a8a4a',mt('leaf',.6),6); m.clay([E((.03,.30,.09),(.075,.07,.075),c='#d8285a',m=CL),E((.03,.34,.09),(.035,.035,.04),op='cut',k=.02),E((.075,.28,.11),(.05,.055,.04),c='#f04a7a',m=CL,k=.012),E((-.02,.28,.12),(.05,.055,.04),c='#f04a7a',m=CL,k=.012)],.022)
@acc('handR')
def loupe(m): m.torus(.12,.022,'#c89a4a',GO,24,7,X(Tm(-.02,.25,.09),Rm('x',90))); m.ball(1,'#d8f0f8',mt('gloss',.03,.3),X(Tm(-.02,.25,.085),Sm(.11,.11,.02)),seg=20); m.tube([(-.01,.12,.08),(.0,-.10,.05)],.024,'#5a3a22',WD,8)
@acc('handR')
def saber(m): m.tube([(0,.05,.04),(.05,.32,.05),(.16,.56,.05)],[.030,.032,.006],'#dfe6ee',mt('metal',.12),6); m.tube([(-.07,.05,.04),(.08,.05,.04)],.022,'#ffc93a',GO,7); m.tube([(.075,.05,.04),(.085,-.06,.10),(0,-.12,.04)],.016,'#ffc93a',GO,6)
@acc('handR')
def crook(m): m.tube([(0,-.30,.03),(0,.36,.03),(.04,.48,.03),(.13,.46,.03),(.13,.36,.03)],.026,'#f0c040',GO,8); [m.torus(.028,.012,'#2a4fa0',V,12,5,Tm(0,y,.03)) for y in(-.2,-.05,.1,.25)]
@acc('handR')
def broom(m): m.tube([(0,-.36,.03),(0,.30,.03)],.020,'#a87a44',WD,7); m.clay([Cp((0,.32,.03),(0,.56,.03),.05,.13,c='#e2b45e',m=HR)],.034); m.torus(.055,.014,'#d8433a',CL,14,5,Tm(0,.33,.03))
@acc('handR')
def cucumber(m): m.clay([Cp((-.03,-.02,.08),(.06,.32,.08),.045,.05,c='#3f9a44',m=V)],.026); [m.ball(.012,'#8ad07a',V,Tm(x,y,.126),seg=5) for x,y in((-.01,.06),(.03,.14),(.0,.20),(.05,.26))]
@acc('handR')
def kanabo(m): m.tube([(0,-.20,.03),(0,.05,.03),(.03,.62,.03)],[.035,.045,.11],'#3a3a44',ME,10); [m.lathe([(.03,0),(0,.06)],'#ffcf4a',GO,6,X(Tm(.012+.0*i,.18+.12*(i%4),.03),Rm('y',i*77),Rm('x',90),Tm(0,.065+.012*(i%4),0))) for i in range(12)]
@acc('handR')
def hauchiwa(m): m.tube([(0,-.14,.03),(0,.14,.03)],.024,'#8a5a30',WD,7); [m.tube([(0,.14,.03),(math.sin(a)*.14,.14+math.cos(a)*.16,.05),(math.sin(a)*.27,.14+math.cos(a)*.30,.04)],[.03,.055,.012],'#3a9a4a',mt('leaf',.6),7) for a in np.linspace(-1.35,1.35,7)]
@acc('handR')
def pocketwatch(m): m.cyl(.13,.05,'#ffc93a',GO,T=X(Tm(0,.14,.09),Rm('x',90)),seg=24); m.cyl(.105,.054,'#fffdf4',V,T=X(Tm(0,.14,.09),Rm('x',90)),seg=22); m.box(.014,.075,.01,INK,PA,.003,Tm(0,.17,.12)); m.box(.055,.014,.01,INK,PA,.003,Tm(.022,.14,.12)); m.torus(.03,.010,'#ffc93a',GO,12,5,X(Tm(0,.30,.09),Rm('x',90)))
# ---- in the left hand
@acc('handL')
def briefcase(m): m.box(.36,.25,.12,'#7a4a2c',V,.03,Tm(0,-.13,.04)); m.tube([(-.07,-.01,.04),(-.06,.05,.04),(.06,.05,.04),(.07,-.01,.04)],.016,'#5a3420',V,6); m.box(.05,.045,.02,'#ffcf4a',GO,.008,Tm(0,-.10,.105))
@acc('handL')
def folder(m): m.box(.26,.33,.045,'#5aa06a',V,.012,X(Tm(.04,.06,.08),Rm('z',10))); m.box(.17,.07,.012,'#fffaf0',PA,.004,X(Tm(.04,.06,.08),Rm('z',10),Tm(0,.08,.026)))
@acc('handL')
def mug(m): m.lathe([(0,-.02),(.075,-.02),(.08,.14),(.068,.14),(.062,.02)],'#fffaf0',G,18,Tm(0,.03,.09),crease=50); m.cyl(.064,.01,'#5a3420',G,T=Tm(0,.155,.09),seg=16); m.torus(.045,.014,'#fffaf0',G,14,6,X(Tm(-.10,.09,.09),Rm('x',90)))
@acc('handL')
def orb(m): m.ball(.105,'#3a7ad8',mt('gloss',.06,.2),Tm(0,.10,.09),seg=18); m.torus(.107,.014,'#ffc93a',GO,22,6,Tm(0,.10,.09)); m.box(.024,.10,.024,'#ffc93a',GO,.006,Tm(0,.25,.09)); m.box(.075,.024,.024,'#ffc93a',GO,.006,Tm(0,.255,.09))
@acc('handL')
def bigscroll(m): m.box(.34,.42,.012,'#f7ecd0',PA,.004,Tm(.05,-.02,.12)); [m.cyl(.035,.42,'#c8433a',V,T=X(Tm(.05,y,.12),Rm('z',90)),seg=12) for y in(.20,-.24)]; [m.box(.018,.26-.04*(i%3),.006,INK,PA,.002,Tm(-.05+.05*i,.01-.02*(i%3)*.0,.128)) for i in range(5)]
@acc('handL')
def tablet(m): m.box(.30,.24,.03,'#2a3038',V,.012,X(Tm(.04,.10,.10),Rm('x',-10))); m.box(.26,.19,.008,'#3ae0c8',GS,.003,X(Tm(.04,.10,.10),Rm('x',-10),Tm(0,0,.017))); m.box(.18,.03,.008,'#ffffff',GL,.002,X(Tm(.04,.10,.10),Rm('x',-10),Tm(0,.04,.021)))
@acc('handL')
def beads(m): [m.ball(.028,'#5a3a6a',G,Tm(.06*math.cos(a)*1.4,.02+.10*math.sin(a)-.06,.10),seg=8) for a in np.linspace(0,2*pi,12,endpoint=False)]
@acc('handL')
def sack(m): m.clay([E((-.12,.10,-.10),(.27,.29,.24),c='#f5efe0',m=CL),Cp((-.06,.36,-.02),(.0,.46,.02),.08,.11,c='#f5efe0',m=CL,k=.05)],.045); m.torus(.085,.02,'#d42f33',CL,14,6,Tm(-.05,.385,-.01))
# ---- around the middle and the back
@acc('belly')
def kotatsu(m): m.clay([Bx((0,-.24,-.28),(.86,.17,.55),.12,c='#d8504a',m=CL),E((0,-.40,-.28),(.98,.16,.66),c='#d8504a',m=CL,k=.12)],.065); m.box(1.36,.07,.86,'#c08a50',WD,.02,Tm(0,-.03,-.24)); [m.ball(.075,'#ff9a2a',PA,Tm(x,.075,z),seg=12) for x,z in((-.42,-.02),(-.30,.08))]; m.ball(.072,'#ff9a2a',PA,Tm(-.37,.17,.02),seg=12); [m.box(.30,.012,.36,c,CL,.004,X(Tm(x,-.24,.27),Rm('x',90))) for x,c in((-.45,'#ffd27a'),(.45,'#ffd27a'))]
@acc('belly')
def futonwrap(m): m.clay([E((0,-.16,-.34),(.80,.42,.62),c='#fff2dc',m=CL),E((0,.16,-.34),(.66,.26,.40),op='cut',k=.08),Bx((0,-1.0,0),(2,.36,2),.02,op='cut',k=.02)],.06); [m.ball(1,'#e8708a',CL,X(Tm(x,y,z),Sm(.09,.09,.02)),seg=10) for x,y,z in((-.36,-.14,.18),(0,-.24,.27),(.36,-.14,.18))]
@acc('belly')
def bunker(m): m.clay([E((0,-.44,-.34),(1.0,.20,.74),c='#f0dca4',m=PA),E((.3,-.34,-.1),(.4,.12,.3),c='#f0dca4',m=PA,k=.1),Bx((0,-1.05,0),(2,.5,2),.02,op='cut',k=.02)],.065); m.ball(.075,'#ffffff',V,Tm(-.34,-.24,.16),seg=12)
@acc('belly')
def medal(m): m.tube([(-.20,.44,-.14),(-.10,.18,.0),(0,.02,.03),(.10,.18,.0),(.20,.44,-.14)],.024,'#d8433a',CL,6); m.cyl(.12,.035,'#ffcf4a',GO,T=X(Tm(0,-.06,.05),Rm('x',90)),seg=22); m.plate(star(.075),.02,'#fff3c4',GO,Tm(0,-.06,.072))
@acc('belly')
def sash(m): m.tube([(-.36,.36,-.18),(-.12,.18,.025),(.12,-.04,.035),(.38,-.26,-.10)],.052,'#d8433a',CL,8); m.plate(star(.11,8,.7),.03,'#ffcf4a',GO,Tm(.02,.06,.08))
@acc('belly')
def stopwatch(m): m.tube([(-.16,.44,-.14),(0,.06,.03),(.16,.44,-.14)],.016,'#ffffff',CL,5); m.cyl(.09,.04,'#ff7a2a',V,T=X(Tm(0,-.02,.05),Rm('x',90)),seg=18); m.cyl(.07,.044,'#ffffff',V,T=X(Tm(0,-.02,.05),Rm('x',90)),seg=16)
@acc('belly')
def stock(m): m.box(.56,.40,.03,'#1f2a3a',V,.015,Tm(0,-.02,.06)); m.tube([(-.22,-.12,.085),(-.12,-.04,.085),(-.05,-.10,.085),(.06,.04,.085),(.12,-.0,.085),(.22,.13,.085)],.018,'#ff5a4a',GL,6)
@acc('back')
def cape(m,c='#d23a3a'): m.clay([Cp((0,.02,-.10),(0,-.78,-.20),.50,.80,c=c,m=CL),Bx((0,0,.50),(2,2,.50),.02,op='cut',k=.03),Bx((0,-1.42,0),(2,.40,2),.02,op='cut',k=.02)],.07); m.tube([(q,.16-.05*abs(q)*3,.02) for q in np.linspace(-.44,.44,9)],.085,'#fffaf0',HR,8); [m.ball(.022,INK,HR,Tm(q,.20-.05*abs(q)*3,.09),seg=6) for q in(-.36,-.18,.0,.18,.36)]
@acc('back')
def bluecape(m): cape(m,'#3a3a9a')
@acc('back')
def galaxycoat(m): m.clay([Cp((0,.06,-.10),(0,-.72,-.18),.56,.78,c='#2a2050',m=CL),Bx((0,0,.50),(2,2,.50),.02,op='cut',k=.03),Bx((0,-1.42,0),(2,.40,2),.02,op='cut',k=.02)]+[Cp((q*.40,.14,-.06),(q*.52,.42,-.14),.12,.07,c='#2a2050',m=CL,k=.05) for q in(-1,1)],.07); r=np.random.default_rng(3); [m.ball(.02+.018*r.random(),['#ffe48a','#8ad8ff','#ff9ad0'][i%3],GL,Tm(q*(.50+.22*r.random()),.05-.75*r.random(),-.02),seg=6) for i in range(16) for q in([-1,1][i%2],)]
@acc('back')
def rocket(m):
    for q in(-1,1): m.lathe([(0,.52),(.10,.36),(.15,.12),(.15,-.44),(.11,-.50),(0,-.50)],'#f0f3f7',V,18,Tm(q*.62,-.10,-.14),crease=50); m.lathe([(.152,.0),(.152,-.10)],'#e8382e',V,18,Tm(q*.62,-.10,-.14)); m.lathe([(.10,0),(.13,-.12),(.0,-.36)],'#ffb03a',GL,14,Tm(q*.62,-.62,-.14)); m.plate([(0,0),(q*.16,-.16),(0,-.20)],.03,'#e8382e',V,Tm(q*.76,-.36,-.14))
@acc('back')
def windbag(m): m.tube([(.95*math.cos(a),.10+.62*math.sin(a),-.10-.10*math.sin(a)) for a in np.linspace(-.35,pi+.35,18)],[.06+.13*math.sin(pi*t) for t in np.linspace(0,1,18)],'#e8f2ea',CL,10); [m.torus(.085,.02,'#ffcf4a',GO,12,5,X(Tm(q*.90,-.12,-.07),Rm('z',q*12))) for q in(-1,1)]
@acc('back')
def bigwings(m): [m.clay([E((q*(.62+.22*i),.12-.20*i,-.14),(.34-.03*i,.12,.06),R=Rm('z',q*(38-26*i)),c='#ffffff' if i%2 else '#fff4d8',m=HR,k=.03) for i in range(4)],.05) for q in(-1,1)]
@acc('back')
def crowwings(m): [m.clay([E((q*(.62+.20*i),.14-.20*i,-.14),(.32-.03*i,.11,.05),R=Rm('z',q*(38-26*i)),c='#26222e',m=HR,k=.03) for i in range(4)],.05) for q in(-1,1)]
@acc('back')
def shell(m): m.clay([E((0,-.36,-.10),(.66,.62,.30),c='#5a7a2a',m=V),E((0,-.36,-.02),(.74,.68,.10),c='#8a6a2a',m=V,k=.03)],.06)
@acc('back')
def speaker(m): m.box(.40,.62,.26,'#2a2a34',V,.04,Tm(-.72,-.10,-.10)); m.box(.40,.62,.26,'#2a2a34',V,.04,Tm(.72,-.10,-.10)); [m.cyl(r,.04,'#c8ccd4',ME,T=X(Tm(q*.72,y,.04),Rm('x',90)),seg=18) or m.cyl(r*.72,.05,'#ff5a3a',V,T=X(Tm(q*.72,y,.045),Rm('x',90)),seg=16) for q in(-1,1) for r,y in((.13,-.20),(.08,.08))]
@acc('back',16)
def comets(m): [m.tube([(1.05*math.sin(a+t*.7),.35+.25*math.sin(a*2),1.05*math.cos(a+t*.7)) for t in np.linspace(0,1,7)],[.075,.06,.05,.04,.03,.018,.006],['#8ae0ff','#ffe48a','#ff9ad0'][i],GL,8) for i,a in enumerate((0,2.1,4.2))]
@acc('back',16)
def whirl(m): [m.tube([((.55+.42*t)*math.sin(a+t*4.4),-.75+1.35*t,(.55+.42*t)*math.cos(a+t*4.4)) for t in np.linspace(0,1,16)],[.012+.05*math.sin(pi*t) for t in np.linspace(0,1,16)],'#dff3f0',GS,7) for a in(0,2.1,4.2)]
@acc('back')
def throne(m): m.box(1.16,1.50,.16,'#a8242e',CL,.10,Tm(0,.10,-.22)); m.tube([(-.62,-.66,-.18),(-.64,.70,-.18),(-.3,.92,-.18),(0,1.04,-.18),(.3,.92,-.18),(.64,.70,-.18),(.62,-.66,-.18)],.065,'#ffc93a',GO,8); [m.ball(.10,'#ffc93a',GO,Tm(x,y,-.18),seg=12) for x,y in((-.64,.74),(.64,.74),(0,1.08))]
@acc('back')
def flowery(m): m.lathe([(0,0),(.62,0),(.70,.05),(0,.06)],'#ffdf8a',mt('gloss',.4),40,X(Tm(0,.62,-.22),Rm('x',90)),crease=60); [m.tube([(math.cos(a)*.72,.62+math.sin(a)*.72,-.2),(math.cos(a)*.95,.62+math.sin(a)*.95,-.2)],[.05,.012],'#ffd45a',GO,6) for a in np.linspace(0,2*pi,20,endpoint=False)]
@acc('body')
def cloud(m): m.clay([E((x,-.93+y,z),(r,r*.62,r*.85),c='#ffffff',m=PA,k=.08) for x,y,z,r in((-.55,.0,.05,.30),(-.18,-.02,.22,.32),(.22,-.02,.22,.32),(.58,.0,.05,.30),(0,.03,-.2,.42))]+[Bx((0,-1.4,0),(2,.30,2),.02,op='cut',k=.04)],.06)
@acc('body')
def pedestal(m): m.box(1.10,.17,.66,'#b8b2a6',V,.02,Tm(0,-.98,.06)); m.box(.94,.08,.56,'#d0cabc',V,.015,Tm(0,-.87,.06)); m.box(.42,.09,.02,'#c8963a',GO,.01,Tm(0,-.98,.40))
@acc('body')
def stilts(m): [m.cyl(.055,1.55,'#58a04a',V,T=Tm(q*.62,-.28,.12),seg=12) or [m.torus(.058,.014,'#3f7a34',V,12,5,Tm(q*.62,y,.12)) for y in(-.8,-.4,0,.3)] or m.box(.22,.08,.18,'#c89a5a',WD,.02,Tm(q*.52,-.86,.12)) for q in(-1,1)]
@acc('body')
def moon(m): m.clay([E((0,-1.02,0),(.98,.26,.62),c='#e8e4d0',m=PA),E((-.45,-.80,.25),(.16,.06,.13),op='cut',k=.03),E((.5,-.80,.10),(.20,.06,.15),op='cut',k=.03),E((.10,-.80,.40),(.12,.05,.10),op='cut',k=.03),Bx((0,-1.4,0),(2,.36,2),.02,op='cut',k=.02)],.055)
@acc('body')
def capsule(m): [m.torus(1.0,.065,'#c4ccd8',ME,36,8,X(Tm(0,y,0),Sm(1,1,.72))) for y in(-.92,.98)]; [m.tube([(q*1.0,-.92,.0),(q*1.03,0,.0),(q*1.0,.98,0)],.045,'#c4ccd8',ME,8) for q in(-1,1)]; m.quad(.16,1.1,(0,0,0,0),mt('glow',.2,.25),X(Tm(-.70,.12,.60),Rm('y',-40),Rm('z',-6)),0,'#bff4ff'); m.box(.30,.12,.05,'#3ae0c8',GL,.02,Tm(0,-.95,.72))
@acc('body')
def mist(m): m.box(.56,.26,.40,'#f3f6f8',V,.10,Tm(.0,-.93,.30)); m.cyl(.07,.06,'#5ac0e0',V,T=Tm(0,-.79,.30),seg=14); m.clay([E((-.04,-.62,.34),(.09,.08,.08),c='#ffffff',m=GS),E((.06,-.48,.36),(.12,.10,.10),c='#ffffff',m=GS,k=.04),E((-.05,-.34,.40),(.09,.08,.07),c='#ffffff',m=GS,k=.04)],.034)
@acc('body')
def castle(m): m.box(.42,.30,.24,'#d8d2c4',PA,.02,X(Tm(-.62,-.86,.22),Rm('z',14))); [m.box(.10,.10,.24,'#d8d2c4',PA,.012,X(Tm(-.62,-.86,.22),Rm('z',14),Tm(x,.19,0))) for x in(-.15,0,.15)]; m.lathe([(.18,0),(0,.30)],'#3a7ad8',V,12,X(Tm(.64,-.98,.24),Rm('z',-70))); m.cyl(.13,.26,'#d8d2c4',PA,T=X(Tm(.80,-.92,.22),Rm('z',-70)),seg=14)
@acc('body')
def horse(m): m.clay([Cp((-.72,-.80,.30),(-.72,-.62,.32),.10,.12,c='#e8604a',m=V),E((-.72,-.46,.42),(.09,.10,.17),c='#e8604a',m=V,k=.05)],.04)
@acc('body')
def ufo(m): m.lathe([(0,-1.0),(.45,-.99),(.98,-.86),(1.02,-.82),(.98,-.78),(.62,-.70),(0,-.68)],'#b8c4d4',ME,40,crease=50); [m.ball(.055,['#ff7ab4','#ffe27a','#7af0c0'][i%3],GL,Tm(.90*math.sin(a),-.82,.90*math.cos(a)),seg=8) for i,a in enumerate(np.linspace(0,2*pi,12,endpoint=False))]
@acc('body')
def yatai(m): m.box(1.7,.09,.60,'#c8433a',CL,.03,X(Tm(0,1.02,.10),Rm('x',10))); [m.box(.22,.20,.02,'#fff6e0' if i%2 else '#c8433a',CL,.008,Tm(-.72+.24*i,.89,.40)) for i in range(7)]; [m.cyl(.035,1.95,'#8a5a30',WD,T=Tm(q*.86,.02,-.10),seg=8) for q in(-1,1)]; m.clay([E((.70,.62,.30),(.11,.14,.11),c='#ff5a3a',m=GS)],.035); m.box(.12,.03,.12,INK,V,.01,Tm(.70,.76,.30))
@acc('body')
def yukiarms(m): m.torus(.34,.075,'#d8433a',CL,26,8,X(Tm(0,-.10,.02),Sm(1.25,1,1.15))); m.clay([Cp((.20,-.14,.40),(.26,-.46,.46),.075,.085,c='#d8433a',m=CL)],.04); [m.ball(.042,INK,G,Tm(0,y,z),seg=10) for y,z in((-.34,.52),(-.52,.55),(-.70,.52))]
# ---- things used while acting: drawn on their own
@acc('own')
def newspaper(m): # one big open sheet, bends in the middle
    n=14; P=[];U=[];F=[]
    for j in range(5):
        for i in range(n+1): x=i/n*2-1; P.append((x,(j/4-.5)*.92,.10*abs(x)**1.5-.02+.015*math.sin(x*9+j)));U.append((.5+x/2,1-j/4))
    for j in range(4):
        for i in range(n): a=j*(n+1)+i; F+=[(a,a+1,a+n+2),(a,a+n+2,a+n+1)]
    m.add(P,[(0,0,1)]*len(P),F,'#ffffff',mt('print',.7),None,0,U); m.add([(x,y,z-.02) for x,y,z in P],[(0,0,-1)]*len(P),[f[::-1] for f in F],'#d8d2c2',PA)
@acc('own')
def club(m): m.tube([(0,0,0),(0,-.26,0)],.034,'#2a2a34',CL,8); m.tube([(0,-.24,0),(0,-1.05,0)],.017,'#d4dce4',mt('metal',.15),7); m.clay([E((.09,-1.09,.0),(.16,.09,.085),c='#8a4a2a',m=G)],.04)
@acc('own')
def golfball(m): m.ball(.13,'#ffffff',V,seg=16)
@acc('own')
def bill(m): m.box(.40,.20,.012,'#e2e8c8',PA,.004); m.cyl(.055,.016,'#a8b888',PA,T=Rm('x',90),seg=16); m.box(.10,.04,.016,'#5a6a4a',PA,.003,Tm(-.11,.05,0))
@acc('own')
def coin(m): m.cyl(.16,.045,'#ffcf4a',GO,T=Rm('x',90),seg=24); m.torus(.13,.014,'#fff0b0',GO,24,5,X(Tm(0,0,.02),Rm('x',90)))
AOF={'a_helmet':0,'a_newspaper':0,'a_boogie':0,'a_capsule':0}
def mka(n):
    m=Mod('a_'+n); globals()[n](m); m.meta.update(slot=S[n][0],bone=S[n][1]); return m
for _n in A: globals()['m_'+_n]=(lambda n:(lambda: mka(n)))(_n)
