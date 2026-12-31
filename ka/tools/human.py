# The giants. Lying on the back: head end = -z, feet = +z, y up. Bones: 0 chest 1 hips 2/3 upper arm L/R 4/5 fore arm 6/7 thigh 8/9 shin 10/11 hand 12/13 foot.
from kit import *
UV={}
SK=lambda r=.5,p=0.: mt('skin',r,p)
CL=lambda r=.85,p=0.: mt('cloth',r,p)
ME=lambda r=.3: mt('metal',r)
PL=lambda r=.6: mt('plain',r)
GL=lambda r=.2: mt('gloss',r)
S0,S1='#ffffff','#f3c4b4'     # skin is painted white here and tinted by its owner; S1 is a flushed joint
WR=[(-.345,.080,.165),(.345,.080,.165)]; JT=[[0,.11,-.02],[0,.12,.08],[-.165,.115,-.200],[.165,.115,-.200],[-.290,.090,-.010],[.290,.090,-.010],[-.080,.110,.27],[.080,.110,.27],[-.100,.100,.54],[.100,.100,.54],[-.330,.082,.195],[.330,.082,.195],[-.110,.085,.80],[.110,.085,.80]]
def hand(m,q,a,sk=S0,mk=None,big=1.):                 # palm down, fingers towards the feet, a little curled
    mk=mk or SK(.46); wx,wy,wz=JT[10+a]; b=10+a; g=big
    P=lambda x,y,z:(wx+q*x*g,wy+y*g,wz+z*g); L=[Cp((wx-q*.004,wy+.001,wz-.030),P(0,0,.020),.0235*g,.0225*g,c=sk,m=mk,b=b),E(P(-.002,.0,.056),(.038*g,.0165*g,.044*g),c=sk,m=mk,b=b,k=.018),E(P(-.022,-.006,.046),(.018*g,.016*g,.030*g),c=sk,m=mk,b=b,k=.014),E(P(.022,-.006,.044),(.014*g,.014*g,.028*g),c=sk,m=mk,b=b,k=.012)]
    N=[]
    for i,(x,z,ln,r,sp) in enumerate([(-.0275,.092,.066,.0094,-.20),(-.0088,.098,.075,.0097,-.05),(.0103,.095,.070,.0094,.11),(.0278,.086,.055,.0083,.30)]):
        x0,y0,z0=x,.002,z-.010; d=[math.sin(sp),math.cos(sp)]; pit=.10+.03*i; p=(x0,y0,z0); seg=[ln*.44,ln*.32,ln*.27]
        for s,l in enumerate(seg):
            e=(p[0]+d[0]*l*math.cos(pit),p[1]-l*math.sin(pit),p[2]+d[1]*l*math.cos(pit)); L.append(Cp(P(*p),P(*e),r*(1-.05*s)*g,r*(1-.05*s-.04)*g,c=sk,m=mk,b=b,k=.0030 if s else .0055)); L.append(E(P(p[0],p[1]+.0015,p[2]),(r*1.05*g,r*1.05*g,r*.8*g),c=S1 if sk==S0 else sk,m=mk,b=b,k=.0025)); p0=p; p=e; pit+=.20+.05*i
        N.append((P(*(p0[0]+(p[0]-p0[0])*.62,p0[1]+(p[1]-p0[1])*.62+r*.80,p0[2]+(p[2]-p0[2])*.62)),r*g,sp,pit-.2))
    t0,t1,t2,t3=(-.026,-.004,.026),(-.050,-.008,.052),(-.063,-.010,.076),(-.068,-.010,.097); L+=[Cp(P(*t0),P(*t1),.0150*g,.0125*g,c=sk,m=mk,b=b,k=.014),Cp(P(*t1),P(*t2),.0125*g,.0112*g,c=sk,m=mk,b=b,k=.006),Cp(P(*t2),P(*t3),.0115*g,.0095*g,c=sk,m=mk,b=b,k=.004)]; N.append((P(-.0665,-.0015,.091),.0112*g,-.25,.1))
    m.clay(L,.0039*max(.85,g),soft=.006,colk=700)
    if sk==S0:
        for p,r,sp,pit in N: m.ball(1.,'#ffd9cf',GL(.22),X(Tm(*p),Rm('y',math.degrees(q*sp)),Rm('x',math.degrees(pit)),Sm(r*.74,r*.34,r*1.02)),b=b,seg=12)
def foot(m,q,a,mk=None,sk=S0):                           # toes up
    mk=mk or SK(.5); x,y,z=JT[12+a]; b=12+a; P=lambda u,v,w:(x+q*u,y+v,z+w)
    L=[Cp((x,y+.002,z-.05),P(0,.0,.0),.034,.036,c=sk,m=mk,b=b),E(P(0,-.018,.038),(.030,.034,.032),c=sk,m=mk,b=b,k=.02),Cp(P(-.002,.010,.034),P(-.004,.110,.050),.031,.025,c=sk,m=mk,b=b,k=.022),E(P(-.006,.112,.046),(.043,.030,.020),c=sk,m=mk,b=b,k=.016),E(P(.020,.050,.040),(.016,.050,.022),c=sk,m=mk,b=b,k=.018)]
    for u in (-1,1): L.append(E(P(u*.030,.006,.002),(.010,.013,.013),c=S1,m=mk,b=b,k=.010))
    N=[]
    for i,(u,v,r) in enumerate([(-.036,.148,.0155),(-.0135,.154,.0108),(.004,.150,.0100),(.0200,.142,.0092),(.0350,.130,.0084)]):
        L+=[Cp(P(u*.92,v-.026,.046),P(u,v,.044),r*.86,r*.96,c=sk,m=mk,b=b,k=.006),E(P(u,v+.004,.050),(r,r*1.02,r*.98),c=S1,m=mk,b=b,k=.004)]; N.append((P(u,v+.006,.044-r*.62),r))
    m.clay(L,.0052,soft=.008,colk=700)
    for p,r in N: m.ball(1.,'#ffd9cf',GL(.22),X(Tm(*p),Rm('x',-20),Sm(r*.72,r*.92,r*.34)),b=b,seg=10)
def body(name,sleeve='short',leg='short',top='shirt',fat=0.,mus=0.,h=.0140):
    m=Mod('body_'+name); f=CL(.85,0.); fp=CL(.85,1.); c='#ffffff'; sk=SK(.5); bare=top=='none'; tf,tk=(sk,S0) if bare else (f,c); F=fat; u=mus
    L=[E((0,.120+F*.02,-.115),(.180+F*.045+u*.01,.112+F*.04,.165),c=tk,m=tf,b=0),E((0,.122+F*.045,.060),(.145+F*.085-u*.012,.100+F*.095,.150+F*.02),c=tk,m=tf,b=1,k=.09)]
    for q in (-1,1):
        if bare or u: L.append(E((q*.078,.196+F*.045+u*.004,-.155),(.078+F*.02,.040+u*.012,.066),c=tk,m=tf,b=0,k=.030))
        L.append(E((q*.135,.120+F*.02,-.215),(.062+u*.014,.056+u*.012,.056),c=tk,m=tf,b=0,k=.05))
    L+=[E((0,.112+F*.02,.215),(.150+F*.05,.098+F*.045,.110),c=c,m=fp,b=1,k=.04)]
    m.clay(L,h,soft=.03,colk=500)
    if bare: m.clay([E((0,.105+F*.03,.200),(.166+F*.080,.110+F*.066,.052),c=c,m=fp,b=1),Bx((0,.12+F*.07,.255),(.07,.09+F*.02,.05),.03,c=c,m=fp,b=1,k=.03)],.0085)
    else:
        for z in (-.17,-.08,.01,.10): 
            if top=='shirt': m.lathe([(.013,.0),(.011,.004),(.0,.004)],'#fffaf0',GL(.2),12,Tm(.0,.232+F*.05-(.012 if z>-.05 else 0)-abs(z+.1)*.08,z),b=0 if z<0 else 1)
    # neck, collar bones
    N=[Cp((0,.110,-.225),(0,.128,-.375),.066+F*.02+u*.010,.060+F*.022+u*.006,c=S0,m=sk,b=0),E((0,.122,-.250),(.105+F*.03,.070+F*.02,.050),c=S0,m=sk,b=0,k=.04)]
    for q in (-1,1): N.append(Cp((q*.018,.176+F*.03,-.262),(q*.105,.166+F*.03,-.262),.012,.010,c=S0,m=sk,b=0,k=.014))
    m.clay(N,.0100,soft=.01)
    if top in('shirt','jin'):
        for q in (-1,1): m.clay([Cp((q*.012,.224+F*.05,-.215),(q*.080,.200+F*.04,-.262),.017,.015,c='#ffffff',m=CL(.85,.6)),Cp((q*.080,.200+F*.04,-.262),(q*.118,.115,-.292),.015,.014,c='#ffffff',m=CL(.85,.6)),*([Cp((q*.012,.224+F*.05,-.215),(-q*.045,.225+F*.05,-.10),.013,.012,c='#ffffff',m=CL(.85,.6))] if top=='jin' else [])],.007,b=None) if 0 else m.clay([Cp((q*.012,.224+F*.05,-.215),(q*.080,.200+F*.04,-.262),.017,.015,c='#ffffff',m=CL(.85,.6),b=0),Cp((q*.080,.200+F*.04,-.262),(q*.118,.115,-.292),.015,.014,c='#ffffff',m=CL(.85,.6),b=0)]+([Cp((q*.012,.224+F*.05,-.215),(-q*.045,.225+F*.05,-.10),.013,.012,c='#ffffff',m=CL(.85,.6),b=0)] if top=='jin' else []),.007)
    for q,a in ((-1,0),(1,1)):
        sh,el,wr=(np.array(JT[i+a]) for i in (2,4,10)); w=wr-np.array([-q*.002,0,.022]); k=F*.016+u*.008; mid=sh*.45+el*.55
        A=[Cp(sh,el,.054+k,.043+k*.8,c=S0,m=sk,b=2+a),E(sh*.55+el*.45+np.array([0,.012+u*.012,0]),(.044+k+u*.010,.044+k+u*.012,.074),c=S0,m=sk,b=2+a,k=.03),Cp(el,el*.55+w*.45,.043+k*.8,.044+k*.9,c=S0,m=sk,b=4+a,k=.02),Cp(el*.55+w*.45,w,.043+k*.8,.0245+k*.3,c=S0,m=sk,b=4+a,k=.02),E(el+np.array([q*.010,-.030,0]),(.022,.018,.024),c=S1,m=sk,b=4+a,k=.02)]
        m.clay(A,.0102,soft=.030,colk=500)
        if sleeve!='none':
            e=el if sleeve=='long' else sh*.42+el*.58; r0,r1=.071+k,.064+k; Lz=[E(sh,(r0*1.02,r0*.98,r0),c=c,m=f,b=2+a if sleeve=='long' else 2+a),Cp(sh,e,r0,r1,c=c,m=f,b=2+a,k=.02)]
            if sleeve=='long': Lz+=[Cp(el,w*.82+el*.18,.061+k,.047+k*.6,c=c,m=f,b=4+a,k=.02),E(w*.80+el*.20,(.050+k*.6,.048+k*.6,.018),c=c,m=fp,b=4+a,k=.006)]
            else: Lz.append(E(e,(r1*1.02,r1,.020),c=c,m=fp,b=2+a,k=.008))
            m.clay(Lz,h*.95,soft=.03,colk=500)
        hp,kn,an=(np.array(JT[i+a]) for i in (6,8,12)); g=F*.028+u*.008
        B=[Cp(hp,kn,.080+g,.058+g*.7,c=S0,m=sk,b=6+a),Cp(kn,kn*.68+an*.32,.057+g*.6,.058+g*.7,c=S0,m=sk,b=8+a,k=.03),Cp(kn*.68+an*.32,an-np.array([0,0,.03]),.057+g*.7,.033+g*.3,c=S0,m=sk,b=8+a,k=.03),E(kn+np.array([0,.034+g*.4,-.005]),(.034,.026,.036),c=S1,m=sk,b=8+a,k=.03),E(kn*.70+an*.30+np.array([q*.010,-.018,0]),(.046+u*.008+g*.5,.046+u*.006+g*.5,.082),c=S0,m=sk,b=8+a,k=.03)]
        m.clay(B,.0118,soft=.035,colk=500)
        if leg!='none':
            e=kn if leg=='long' else hp*.35+kn*.65; Lz=[Cp(hp-np.array([0,0,.03]),e,.098+g,.080+g*.8,c=c,m=fp,b=6+a)]
            if leg=='long': Lz+=[Cp(kn,an-np.array([0,0,.07]),.079+g*.7,.060+g*.4,c=c,m=fp,b=8+a,k=.03),E(an-np.array([0,0,.07]),(.062+g*.4,.060+g*.4,.018),c=c,m=fp,b=8+a,k=.006)]
            else: Lz.append(E(e,(.082+g*.8,.080+g*.8,.018),c=c,m=fp,b=6+a,k=.008))
            m.clay(Lz,h,soft=.03,colk=500)
        hand(m,q,a,big=1.12+F*.10); foot(m,q,a)
    m.meta['joint']=JT; return m
def b_jun(): return body('jun','short','short','shirt',-.10)
def b_neda(): return body('neda','none','short','tank',.12)
def b_yama(): return body('yama','none','none','none',1.)
def b_haya(): return body('haya','none','short','tank',0.,1.)
def b_bou(): return body('bou','long','short','jin',.05)
def b_gen(): return body('gen','short','short','jin',-.25)
def b_haka(): return body('haka','long','long','shirt',-.15)

# ---- the last mosquito. nose = -z, about one unit long; the game shrinks her
DK,BR,CR='#2b2320','#6b5446','#e9dcc2'
def mq_body():
    m=Mod('mq_body'); sh=mt('gloss',.34)
    m.clay([E((0,.02,.02),(.115,.130,.150),c=BR,m=sh),E((0,.075,-.03),(.085,.080,.10),c=DK,m=sh,k=.05),E((0,-.055,.0),(.080,.070,.11),c='#7d6350',m=sh,k=.05),Cp((0,.0,-.10),(0,-.02,-.19),.034,.028,c=DK,m=sh,k=.03),E((0,-.025,-.235),(.062,.062,.060),c=DK,m=sh,k=.02)],.0115,soft=.03,colk=60)
    for u in (-1,0,1): m.tube([(u*.045,.118-.028*abs(u),-.105),(u*.052,.152-.034*abs(u),-.02),(u*.046,.128-.03*abs(u),.085),(u*.03,.075,.150)],[.004,.0085,.0085,.004],CR,mt('fur',.6),6)
    for q in (-1,1):
        m.ball(1.,'#3a1420',mt('gloss',.04),Tm(q*.043,-.018,-.254)@Rm('y',q*-24)@Sm(.047,.057,.046),seg=22); 
        for i in range(5): a=.5+i*.55; m.tube([(q*.075*math.cos(a)+q*.02,.03*math.sin(a),-.05+.045*i-.05),(q*(.10*math.cos(a)+.05),.06*math.sin(a)+.05,-.05+.045*i)],[.003,.0008],CR,mt('fur',.7),4)
        t=[(q*.020,.022,-.285),(q*.055,.060,-.350),(q*.110,.085,-.430),(q*.170,.085,-.500)]; m.tube(t,[.0085,.0055,.0040,.0020],DK,mt('plain',.6),6)
        for i in range(12):
            k=i/11; p=np.array(t[1])*(1-k)+np.array(t[3])*k+np.array([0,.014*math.sin(k*3.1),0]); l=.050*(1-k*.55)
            for a in (0,2.1,4.2): m.tube([p,p+np.array([math.cos(a+i)*l,math.sin(a+i)*l,-.018])],[.0020,.0006],'#5a473a',mt('fur',.7),4)
        m.tube([(q*.030,-.055,-.285),(q*.032,-.085,-.340),(q*.026,-.105,-.385)],[.009,.008,.006],DK,mt('fur',.6),6)
        m.tube([(q*.075,.045,.09),(q*.125,.055,.125)],[.004,.003],CR,PL(),5); m.ball(.012,CR,PL(.5),Tm(q*.13,.056,.128),seg=8)
    return m
def mq_nose(): # the needle, from its root at 0 along -z
    m=Mod('mq_nose'); m.tube([(0,0,0),(0,-.010,-.12),(0,-.022,-.27),(0,-.034,-.40)],[.013,.0095,.0085,.0095],DK,mt('gloss',.3),8); m.tube([(0,-.034,-.39),(0,-.042,-.475)],[.0045,.0015],'#d9c7a6',mt('metal',.2),6); return m
def mq_abd():  # belly from its root at 0 along +z; p of the skin says how much it can stretch and show what is inside
    m=Mod('mq_abd'); n=8; pts=[]; 
    prof=lambda z:(.052+.040*math.sin(min(1,z/.52)*math.pi*.80))*(1-.72*max(0,(z-.36)/.16)**2.2)
    rows=[(0,0)]+[(prof(z)*(1-.085*(abs((z/.52*n)%1-.02)<.12)),z) for z in np.linspace(.005,.50,49)]+[(.022,.525),(0,.535)]
    cols=[]; 
    for r,z in rows: f=(z/.52*n)%1; cols.append(CR if f<.20 else '#5a3b30')
    m.lathe([(r,z) for r,z in rows],'#5a3b30',mt('leaf',.35,1.),26,X(Rm('x',90)),cols=cols,crease=80); 
    for q in (-1,1): m.tube([(q*.012,0,.515),(q*.018,0,.560)],[.007,.003],DK,PL(),5)
    return m
def mq_leg1(): m=Mod('mq_leg1'); m.tube([(0,0,0),(0,0,.5),(0,0,1.)],[.0135,.0125,.010],BR,mt('gloss',.4),7); m.ball(.017,CR,mt('fur',.6),Tm(0,0,1.),seg=8); return m
def mq_leg2(): # shin and toes, banded white like all the bold ones
    m=Mod('mq_leg2'); z=np.linspace(0,1,15); 
    for a,b,c in ((0,.30,DK),(.30,.36,CR),(.36,.55,DK),(.55,.61,CR),(.61,.76,DK),(.76,.80,CR),(.80,.93,DK),(.93,1.,CR)): m.tube([(0,-.10*a*a,a),(0,-.10*((a+b)/2)**2,(a+b)/2),(0,-.10*b*b,b)],[.0100-.0055*a,.0100-.0055*(a+b)/2,.0100-.0055*b],c,mt('gloss',.4),6)
    return m
def mq_wing(): # x out, z back; uv carries the veins
    m=Mod('mq_wing'); n=18; P=[];U=[];F=[]
    for i in range(n+1):
        k=i/n; w=.135*math.sin(math.pi*min(1,k**.62))**.72*(1-.10*k)+.010; c=.02+.045*k
        for j in range(5): v=j/4; P.append((k*.72,.018*math.sin(math.pi*v)*math.sin(math.pi*k),c+(v-.38)*2*w)); U.append((k,v))
    for i in range(n):
        for j in range(4): a=i*5+j; F+=[(a,a+1,a+6),(a,a+6,a+5)]
    P=np.array(P); m.add(P,np.tile([0,1.,0],(len(P),1)),F,'#ffffff',mt('gloss',.1),uv=np.array(U),ao=False); return m
# ---- what they hit her with
def tool_hashi():
    m=Mod('tool_hashi')
    for q in (-1,1): m.tube([(q*.012,.0,-.02),(q*.007,0,.16),(q*.0025,0,.34)],[.0068,.0055,.0022],'#7a1f1c',GL(.12),8); m.tube([(q*.0115,0,0),(q*.0100,0,.05)],[.0074,.0070],'#e4b84a',ME(.2),8)
    return m
def tool_racket():
    m=Mod('tool_racket'); m.torus(.105,.008,'#f0c21e',PL(.4),40,8,Tm(0,0,.285)); m.tube([(0,0,-.05),(0,0,.09),(0,0,.18)],[.017,.015,.010],'#2a2d33',PL(.5),10)
    for i in range(-6,7):
        x=i*.0155; r=math.sqrt(max(0,.102**2-x*x)); m.tube([(x,0,.285-r),(x,0,.285+r)],.0011,'#dfe6ee',ME(.2),4); m.tube([(-r,.002,.285+x),(r,.002,.285+x)],.0011,'#dfe6ee',ME(.2),4)
    m.box(.012,.006,.03,'#ff4a3a',mt('glow',.3,.6),.002,Tm(0,.016,.03)); return m
