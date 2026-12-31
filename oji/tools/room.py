# The science room: a brass-bound tank on an old desk, a green board, and a pair of very large tweezers.
from kit import *
WD=mt('wood',.5); BR=mt('metal',.24,1.); ST=mt('metal',.2); PL=mt('plain',.7); GS=mt('gloss',.15); CL=mt('cloth',.9)
W1,W2,W3='#9a6236','#7c4a28','#b97f4a'; GB='#d9a441'
def m_tank():
    m=Mod('tank'); m.box(11.7,.50,5.6,W1,WD,.10,Tm(0,-.42,0)); m.box(12.1,.36,6.0,W2,WD,.10,Tm(0,-.80,0)); m.box(10.1,.16,4.5,'#e9e0c4',CL,.03,Tm(0,-.08,0))
    for x in(-1,1):
        for z in(-1,1): m.cyl(.105,13.2,GB,BR,e=.03,seg=14,T=Tm(x*5.14,6.55,z*2.32)); m.ball(.20,GB,BR,Tm(x*5.14,13.28,z*2.32),seg=14); m.cyl(.20,.16,GB,BR,T=Tm(x*5.14,.0,z*2.32),seg=14)
        m.tube([(x*5.14,13.15,-2.32),(x*5.14,13.15,2.32)],.075,GB,BR,8); m.tube([(x*5.14,.02,-2.32),(x*5.14,.02,2.32)],.075,GB,BR,8)
    for z in(-1,1): m.tube([(-5.14,13.15,z*2.32),(5.14,13.15,z*2.32)],.075,GB,BR,8); m.tube([(-5.14,.02,z*2.32),(5.14,.02,z*2.32)],.075,GB,BR,8)
    m.box(3.7,.42,.05,GB,BR,.03,Tm(0,-.42,2.83)); m.box(3.5,.32,.03,'#f6ecd2',PL,.02,Tm(0,-.42,2.855)); [m.cyl(.035,.04,'#7a5a20',BR,T=X(Tm(q*1.72,-.42,2.87),Rm('x',90)),seg=8) for q in(-1,1)]
    m.quad(3.3,.26,(.02,.90,.62,.985),mt('print',.7),Tm(0,-.42,2.875)); return m
def m_desk():
    m=Mod('desk'); 
    for i in range(6): m.box(46,.5,2.9,[W3,'#ad7440','#c0884f'][i%3],WD,.05,Tm(0,-1.23,-9.5+2.95*i))
    m.box(46,7,.5,W2,WD,.08,Tm(0,-4.9,8.0)); m.box(46,.35,.7,W1,WD,.10,Tm(0,-1.55,8.1))
    for x in range(-3,4): m.box(5.6,2.6,.16,W1,WD,.08,Tm(x*6.2,-3.6,8.26)); m.ball(.22,GB,BR,Tm(x*6.2,-3.6,8.50),seg=16); return m
def m_board():
    m=Mod('board'); m.quad(26,24,(0,0,1,.88),mt('print',.9),Tm(0,11.2,-9.6)); 
    for x in(-1,1): m.box(.8,25.4,.5,W1,WD,.08,Tm(x*13.3,11.2,-9.5))
    m.box(27.4,.8,.5,W1,WD,.08,Tm(0,23.5,-9.5)); m.box(27.4,.6,1.1,W1,WD,.08,Tm(0,-.95,-9.2)); m.box(60,34,.3,'#e6d9b8',PL,.02,Tm(0,13,-10)); return m
def m_props():
    m=Mod('props')
    # globe
    T=Tm(-9.2,1.6,-3.5); m.cyl(1.3,.3,W2,WD,T=X(T,Tm(0,-2.4,0)),seg=26); m.cyl(.14,1.0,GB,BR,T=X(T,Tm(0,-1.9,0)),seg=12); m.ball(1.75,'#4a9ac0',GS,X(T,Tm(0,.35,0)),seg=36); m.torus(1.95,.08,GB,BR,40,8,X(T,Tm(0,.35,0),Rm('x',90),Rm('y',0)))
    m.clay([E((-9.2+1.66*x,1.95+1.66*y,-3.5+1.66*z),(a,b,.30),c='#7ab060',m=mt('plain',.6)) for x,y,z,a,b in((.35,.45,.82,.6,.42),(.52,-.25,.82,.35,.6),(-.45,.2,.87,.5,.55),(-.2,-.55,.81,.4,.25))],.11)
    # flasks
    for x,z,c,k in((8.4,-2.2,'#5ac0a0',1.),(10.2,-3.6,'#e8824a',1.3)): m.lathe([(0,0),(.95*k,.02),(1.05*k,.14),(.30*k,1.55*k),(.28*k,2.3*k),(.38*k,2.4*k),(.30*k,2.4*k)],c,mt('gloss',.05),26,Tm(x,-.98,z),crease=60); m.cyl(.24*k,.3,'#c89a5a',WD,T=Tm(x,-.98+2.5*k,z),seg=14)
    # books
    y=-.98
    for i,(w,h,c) in enumerate(((3.4,.55,'#a8382e'),(3.1,.42,'#2f5a7a'),(3.3,.62,'#d0a03a'),(2.7,.40,'#4a7a4a'))): m.box(w,h,2.2,c,CL,.08,X(Tm(8.9,y+h/2,1.0),Rm('y',-14+9*i))); m.box(w*.97,h*.72,2.12,'#f3ead2',PL,.03,X(Tm(8.93,y+h/2,1.06),Rm('y',-14+9*i))); y+=h
    # microscope
    T=X(Tm(-8.6,-.98,1.6),Rm('y',24)); k='#2a2c34'; m.box(1.7,.32,2.2,k,GS,.10,X(T,Tm(0,.16,0))); m.tube([(0,.3,-.8),(0,1.4,-1.05),(0,2.6,-.7),(0,3.1,-.1)],.22,k,GS,12,T); m.box(1.3,.12,1.2,k,GS,.04,X(T,Tm(0,1.25,.1))); m.cyl(.26,1.9,k,GS,T=X(T,Tm(0,2.75,.18),Rm('x',-14)),seg=18); m.cyl(.33,.35,GB,BR,T=X(T,Tm(0,3.7,-.06),Rm('x',-14)),seg=18); m.cyl(.15,.5,GB,BR,T=X(T,Tm(0,1.65,.46),Rm('x',-14)),seg=14); [m.cyl(.24,.22,GB,BR,T=X(T,Tm(q*.34,1.5,-.95),Rm('z',90)),seg=16) for q in(-1,1)]
    return m
def m_chalk():
    m=Mod('chalk')
    for i,(x,c) in enumerate(((-4,'#f4f0e4'),(-2.9,'#f0b0b0'),(3.,'#f4e08a'),(4.3,'#a8d0f0'))): m.cyl(.13,.9,c,PL,T=X(Tm(x,-.52,-8.9),Rm('z',90),Rm('x',20*i)),seg=10)
    m.box(1.7,.45,.7,'#4a5a8a',CL,.06,Tm(.4,-.42,-8.9)); m.box(1.7,.22,.66,W3,WD,.05,Tm(.4,-.10,-8.9)); return m
def m_arm(): # one half of the tweezers; tip at the origin, x>0 side
    m=Mod('arm'); P=[];n=26; ts=np.linspace(0,1,n); prof=[(.30*math.sin(pi*min(1,t*1.25))**1.0+.06+.10*t, 9.5*t) for t in ts]; Q=[]; w=[.10+.20*min(1,t*2.6) for t in ts]
    V=[];N=[];F=[]
    for i,((x,y),b) in enumerate(zip(prof,w)):
        for dx,dz in((-.10,-b),(.10,-b),(.10,b),(-.10,b)): V.append((x+dx,y,dz))
    V=np.array(V)
    for i in range(n-1):
        for k in range(4): a,b_=i*4+k,i*4+(k+1)%4; F+=[(a,b_,b_+4),(a,b_+4,a+4)]
    F=np.array(F); q=V[F.ravel()]; f=np.cross(q[1::3]-q[0::3],q[2::3]-q[0::3]); m.add(q,np.repeat(f,3,0),np.arange(len(q)),'#cdd6de',mt('metal',.16)); 
    for i in range(6): m.box(.03,.05,.20,'#8a949e',ST,.008,Tm(prof[0][0]-.115,.06+.11*i,0))
    for i in range(8): m.box(.05,.09,.44,'#9aa4ae',ST,.02,Tm(np.interp(3.4+.22*i,[p[1] for p in prof],[p[0] for p in prof])+.10,3.4+.22*i,0))
    return m
AOF={'tank':1.6,'desk':0,'board':0,'props':1.2,'chalk':.5,'arm':0}
