# The sleeper's body, his bed, and the furniture of six bedrooms. Furniture names start with the room.
from items import *
import items; UV=items.UV
W1,W2,W3='#c98d52','#a86a38','#e3b77e'
def body():
    # lying on his back: head end = -z, feet = +z, y up. bones: 0 chest 1 hips 2/3 upper arm L/R 4/5 fore arm 6/7 thigh 8/9 shin
    m=Mod('body'); c='#ffffff'; f=CL(.85,1.); s='#ffffff'; sk=SK(.5,1.)
    L=[E((0,.115,-.10),(.170,.115,.190),c=c,m=f,b=0),E((0,.125,.10),(.155,.125,.165),c=c,m=f,b=1,k=.09),E((0,.105,.235),(.150,.105,.110),c=c,m=f,b=1,k=.08),Cp((0,.10,-.24),(0,.115,-.33),.066,.060,c='#ffe0c8',m=sk,b=0,k=.03)]
    for q,a in ((-1,0),(1,1)):
        L+=[Cp((q*.150,.115,-.195),(q*.285,.085,-.02),.066,.056,c=c,m=f,b=2+a,k=.05),Cp((q*.285,.085,-.02),(q*.335,.075,.165),.056,.050,c=c,m=f,b=4+a,k=.03),E((q*.342,.072,.215),(.044,.030,.052),c='#ffe0c8',m=sk,b=4+a,k=.014),Cp((q*.310,.080,.205),(q*.300,.090,.240),.016,.013,c='#ffe0c8',m=sk,b=4+a,k=.010)]
        for i in range(3): L.append(Cp((q*(.322+.020*i),.072,.245),(q*(.320+.024*i),.066,.285),.0155,.012,c='#ffe0c8',m=sk,b=4+a,k=.008))
        L+=[Cp((q*.080,.110,.27),(q*.110,.095,.52),.086,.066,c=c,m=f,b=6+a,k=.05),Cp((q*.110,.095,.52),(q*.120,.085,.76),.066,.056,c=c,m=f,b=8+a,k=.03),Cp((q*.120,.085,.79),(q*.120,.080,.83),.040,.040,c='#ffe0c8',m=sk,b=8+a,k=.01),E((q*.122,.125,.865),(.043,.085,.040),c='#ffe0c8',m=sk,b=8+a,k=.02)]+[E((q*(.102+.019*i),.212-.010*abs(i-1)*1,.868),.0165-.001*i,c='#ffe0c8',m=sk,b=8+a,k=.006) for i in range(3)]
    m.clay(L,.0145,soft=.022,colk=500)
    P=m.P[0]; M_=m.M[0]; r=(M_[:,0]==KIND['cloth']); g=np.clip(1-np.abs(np.abs(P[:,0])-0.)/.007,0,1)*(P[:,1]>.12)*(P[:,2]<.18)*r; m.C[0]=m.C[0]*(1-.25*g[:,None])
    for z in (-.17,-.08,.01,.10): m.lathe([(.013,.0),(.011,.004),(.0,.004)],'#fffaf0',GL(.2),12,Tm(.012,float(P[(np.abs(P[:,0]-.012)<.02)&(np.abs(P[:,2]-z)<.02)][:,1].max())-.001,z))
    for q in (-1,1): m.clay([Cp((q*.022,.205,-.255),(q*.095,.175,-.215),.020,.016,c='#ffffff',m=CL(.85,.6)),Cp((q*.095,.175,-.215),(q*.115,.10,-.285),.016,.014,c='#ffffff',m=CL(.85,.6))],.008)
    m.meta['joint']=[[0,.11,-.02],[0,.12,.08],[-.150,.115,-.195],[.150,.115,-.195],[-.285,.085,-.02],[.285,.085,-.02],[-.080,.110,.27],[.080,.110,.27],[-.110,.095,.52],[.110,.095,.52]]; return m
def pillowbig():
    m=Mod('pillow'); m.clay([Bx((0,.10,0),(.27,.075,.17),.072,c='#ffffff',m=CL(.9,1.))]+[Cp((x*.18,.10,z*.09),(x*.30,.095,z*.195),.045,.012,c='#ffffff',m=CL(.9,1.),k=.07) for x in(-1,1) for z in (-1,1)]+[E((0,.215,.02),(.15,.05,.11),op='cut',k=.08)],.016); return m
def snot(): m=Mod('bubble'); m.ball(1.,'#ffffff',GL(.02),seg=28); return m
def leg4(m,w,d,h,r,c,mm): 
    for x in (-1,1):
        for z in (-1,1): m.cyl(r,h,c,mm,r2=r*1.2,T=Tm(x*w,h/2,z*d),seg=14)
def bed_wood():
    m=Mod('bed0'); m.box(1.36,.12,2.10,W1,WO(.4),.03,Tm(0,.24,0),seg=2); m.box(1.24,.17,2.00,'#fffaf0',CL(.9),.06,Tm(0,.37,0),seg=3); leg4(m,.60,.96,.18,.035,W2,WO(.4)); m.box(1.44,.62,.07,W1,WO(.4),.05,Tm(0,.52,-1.06),seg=3)
    for i in range(5): m.box(.05,.40,.075,W2,WO(.4),.015,Tm(-.5+i*.25,.55,-1.056))
    m.box(1.36,.20,.06,W1,WO(.4),.03,Tm(0,.32,1.05),seg=2); return m
def bed_hotel():
    m=Mod('bed1'); g='#7b2232'; m.box(1.46,.22,2.16,g,CL(.8),.04,Tm(0,.16,0),seg=2); m.box(1.36,.19,2.06,'#fffaf0',CL(.9),.07,Tm(0,.36,0),seg=3); m.clay([Bx((0,.72,-1.08),(.74,.40,.06),.05,c=g,m=CL(.7)),E((0,1.10,-1.08),(.40,.16,.06),c=g,m=CL(.7),k=.10)],.025)
    for x in range(-3,4):
        for y in range(3): m.ball(.018,'#ffd98a',ME(.2),Tm(x*.19+(y%2)*.095-.04,.55+y*.18,-1.018),seg=8)
    m.torus(.0,.0,g) if 0 else None; m.tube([(-.76,.30,-1.04),(-.76,1.0,-1.04),(-.62,1.13,-1.04),(-.36,1.20,-1.04),(0,1.29,-1.04),(.36,1.20,-1.04),(.62,1.13,-1.04),(.76,1.0,-1.04),(.76,.30,-1.04)],.030,'#e9b64a',ME(.2),12); leg4(m,.66,1.0,.07,.045,'#e9b64a',ME(.2)); return m
def bed_plane():
    m=Mod('bed2'); m.box(1.36,.26,2.10,'#e8eaf0',PL(.4),.08,Tm(0,.17,0),seg=3); m.box(1.24,.15,1.98,'#33508f',CL(.8),.06,Tm(0,.36,0),seg=3); m.clay([Bx((0,.62,-1.05),(.68,.36,.09),.08,c='#e8eaf0',m=PL(.4)),Bx((-.72,.40,-.45),(.05,.22,.62),.05,c='#e8eaf0',m=PL(.4),k=.06),Bx((.72,.40,-.45),(.05,.22,.62),.05,c='#e8eaf0',m=PL(.4),k=.06)],.024); m.box(1.0,.22,.05,'#33508f',CL(.8),.03,Tm(0,.80,-.955),seg=2)
    for i in range(4): m.cyl(.016,.01,['#ffc23d','#fff','#fff','#ff5a3c'][i],mt('glow',.3,.4),T=Tm(-.66,.55,-.05+i*.05)@Rm('z',90),seg=10)
    return m
def bed_office():
    m=Mod('bed3'); m.box(1.60,.07,2.26,'#d8b48a',WO(.3),.025,Tm(0,.40,0),seg=2); m.box(.95,.36,.09,'#5b606b',ME(.4),.02,Tm(0,.18,-.70)); m.box(.95,.36,.09,'#5b606b',ME(.4),.02,Tm(0,.18,.70)); m.box(1.18,.05,.24,'#5b606b',ME(.4),.02,Tm(0,.025,-.70)); m.box(1.18,.05,.24,'#5b606b',ME(.4),.02,Tm(0,.025,.70)); m.box(1.0,.06,1.84,'#fffaf0',CL(.9),.03,Tm(0,.455,-.04),seg=2); return m
def bed_temple():
    m=Mod('bed4'); m.box(1.40,.05,2.16,'#e9e2cf',CL(.9),.025,Tm(0,.035,0),seg=2); m.box(1.26,.16,2.02,'#fffaf0',CL(.9),.07,Tm(0,.13,0),seg=3); m.box(1.30,.03,.30,'#c9d8c0',CL(.9),.012,Tm(0,.205,-.84)); return m
def bed_ship():
    m=Mod('bed5'); w='#eef2f6'; m.clay([Bx((0,.17,0),(.70,.16,1.08),.14,c=w,m=PL(.3)),Bx((0,.52,-1.02),(.66,.36,.12),.11,c=w,m=PL(.3),k=.10)],.026); m.box(1.20,.13,1.96,'#5a6bd8',CL(.7),.06,Tm(0,.36,.02),seg=3); m.tube([(-.70,.18,1.0),(-.72,.18,-.9)],.018,'#5ff0ff',mt('glow',.2,1.),8); m.tube([(.70,.18,1.0),(.72,.18,-.9)],.018,'#5ff0ff',mt('glow',.2,1.),8); m.quad(.62,.34,UV['console'],mt('screen',.3,.9),Tm(0,.66,-.895)); return m
# ---- room 0: a flat
def shelf():
    m=Mod('r0_shelf'); m.box(.80,.03,.28,W3,WO(),.008,Tm(0,1.265,0)); 
    for y in (.02,.44,.86): m.box(.78,.028,.27,W3,WO(),.006,Tm(0,y,0))
    for x in (-.385,.385): m.box(.03,1.27,.28,W3,WO(),.008,Tm(x,.635,0))
    m.box(.77,1.24,.012,W1,WO(),.003,Tm(0,.63,-.13)); R=np.random.default_rng(3); col=['#c94f3d','#2f6f8f','#e0a63a','#4b7f52','#7a4a7d','#f1e7d3','#33415c','#d9784f']
    for y in (.034,.454,.874):
        x=-.36
        while x<(.34 if y!=.874 else .05): w=R.uniform(.026,.050); h=R.uniform(.22,.33); m.box(w-.003,h,R.uniform(.16,.20),col[R.integers(8)],PL(.7),.004,Tm(x+w/2,y+h/2,.0)@Rm('z',R.uniform(-1.5,1.5))); x+=w
    m.ball(.07,'#4fa37a',GL(.2),Tm(.20,.95,.02),seg=16); m.ball(.035,'#4fa37a',GL(.2),Tm(.20,1.035,.03),seg=12); return m
def desk():
    m=Mod('r0_desk'); m.box(.92,.04,.46,W3,WO(),.012,Tm(0,.62,0)); m.box(.30,.50,.42,'#fbf7ec',PL(.5),.01,Tm(.28,.35,0)); 
    for i in range(3): m.box(.26,.13,.015,'#e9dfc8',PL(.5),.006,Tm(.28,.19+i*.155,.213)); m.cyl(.012,.02,W2,WO(),T=Tm(.28,.19+i*.155,.228)@R90,seg=10)
    for z in (-.18,.18): m.cyl(.02,.60,W2,WO(),T=Tm(-.41,.30,z),seg=12)
    return m
def laptop():
    m=Mod('r0_laptop'); m.box(.34,.018,.23,'#c9ced6',ME(.3),.007,Tm(0,.010,0)); m.box(.30,.004,.10,'#33363d',PL(.7),.002,Tm(0,.020,-.03)); T=Tm(0,.018,-.115)@Rm('x',-16); m.box(.34,.225,.012,'#c9ced6',ME(.3),.006,T@Tm(0,.112,0)); m.quad(.31,.19,UV['console'],mt('screen',.3,.7),T@Tm(0,.114,.0068)); return m
def ramen():
    m=Mod('r0_ramen'); m.lathe([(0,0),(.048,0),(.052,.006),(.072,.115),(.078,.118),(.074,.122),(.066,.112),(.050,.05),(0,.05)],'#fff4d8',GL(.3),28); m.lathe([(.0545,.02),(.0655,.075)],'#e23b2e',GL(.3),28); m.lathe([(0,.098),(.066,.098)],'#e8a24a',GL(.05),24,flip=True); m.tube([(.02,.09,.0),(.08,.20,.03)],.004,W1,WO(),6); m.tube([(.03,.09,.01),(.09,.195,.05)],.004,W1,WO(),6); return m
def tv():
    m=Mod('r0_tv'); m.box(.86,.52,.05,'#1d1f25',GL(.2),.018,Tm(0,.36,0)); m.quad(.80,.46,UV['tv'],mt('screen',.2,.8),Tm(0,.365,.0265)); m.box(.10,.12,.03,'#1d1f25',PL(),.008,Tm(0,.07,0)); m.box(.42,.02,.20,'#1d1f25',PL(),.008,Tm(0,.01,0)); return m
def plant(n='r0_plant',pot='#e8785a'):
    m=Mod(n); m.lathe([(0,0),(.085,0),(.095,.01),(.125,.20),(.135,.205),(.135,.235),(.118,.235),(.112,.20),(0,.19)],pot,PL(.6),28); R=np.random.default_rng(4)
    for i in range(15):
        a=i*2.4; t=25+i*3.4; h=.30+.018*(15-i); m.add(*leaf(.055,.34 if i%2 else .40,cup=.5),['#4d9a4a','#5fb055','#3f8446'][i%3],mt('leaf',.5),X(Tm(0,.21,0),Rm('y',math.degrees(a)),Rm('x',min(66,t))))
        
    return m
def lamp(n='r0_lamp',c='#ffe2a8'):
    m=Mod(n); m.lathe([(0,0),(.11,0),(.115,.01),(.10,.022),(.02,.035),(.014,.05),(.014,.30),(0,.30)],'#c9a15a',ME(.25),24); m.lathe([(.155,.24),(.095,.44)],c,mt('glow',.8,.55),30,crease=10); m.lathe([(.153,.24),(.093,.44)],c,mt('glow',.8,.8),30,flip=True); return m
def suit():
    m=Mod('r0_suit'); m.tube([(-.20,.0,0),(0,.075,0),(.20,.0,0)],.010,W2,WO(),8); m.tube([(0,.07,0),(0,.11,0),(.02,.135,0),(-.01,.15,0)],.005,'#c9ced6',ME(.2),6); m.clay([Bx((0,-.32,0),(.185,.32,.030),.03,c='#3d4c6b',m=CL()),Cp((-.18,-.05,0),(-.225,-.55,.01),.050,.042,c='#3d4c6b',m=CL(),k=.03),Cp((.18,-.05,0),(.225,-.55,.01),.050,.042,c='#3d4c6b',m=CL(),k=.03)],.017); m.plate([(-.055,-.005),(.055,-.005),(0,-.30)],.012,'#fff',CL(),Tm(0,0,.030)); m.plate([(-.018,-.02),(.018,-.02),(.028,-.24),(0,-.28),(-.028,-.24)],.012,'#e23b2e',CL(),Tm(0,0,.040))
    for y in (-.36,-.45): m.ball(.011,'#1f2638',GL(),Tm(.0,y,.033),seg=8)
    return m
def calendar(): m=Mod('r0_cal'); m.box(.27,.36,.014,'#fff',PL(.8),.003,Tm(0,0,0)); m.quad(.26,.35,UV['calendar'],T=Tm(0,0,.0078)); return m
def poster(): m=Mod('r0_poster'); m.box(.42,.56,.018,W2,WO(),.006); m.quad(.38,.52,UV['poster1'],T=Tm(0,0,.0098)); return m
def digital(): m=Mod('r0_dig'); m.box(.24,.12,.10,'#2a2d35',GL(.25),.02,Tm(0,.06,0),seg=2); m.quad(.20,.082,UV['digital'],mt('screen',.2,.95),Tm(0,.062,.0512)); return m
def nstand(n='r0_stand',c=W3): m=Mod(n); m.box(.40,.40,.36,c,WO(),.015,Tm(0,.24,0),seg=2); m.box(.35,.15,.012,W1 if c==W3 else c,WO(),.006,Tm(0,.33,.182)); m.box(.35,.15,.012,W1 if c==W3 else c,WO(),.006,Tm(0,.16,.182)); [m.ball(.016,'#c9a15a',ME(.2),Tm(0,y,.196),seg=10) for y in (.33,.16)]; leg4(m,.16,.14,.05,.018,W2,WO()); return m
# ---- room 1: hotel suite
def chandelier():
    m=Mod('r1_chand'); g='#e9b64a'; m.cyl(.012,.5,g,ME(.2),T=Tm(0,.25,0),seg=8); m.lathe([(0,-.22),(.03,-.20),(.02,-.15),(.07,-.10),(.05,-.04),(.02,0),(0,.01)],g,ME(.18),20)
    for i in range(8):
        a=2*pi*i/8; s,c=math.sin(a),math.cos(a); m.tube([(.04*s,-.08,.04*c),(.16*s,-.16,.16*c),(.30*s,-.12,.30*c),(.33*s,-.05,.33*c)],.011,g,ME(.18),8); m.lathe([(0,0),(.032,.0),(.040,.02),(0,.02)],g,ME(.2),14,Tm(.33*s,-.05,.33*c)); m.ball(.030,'#fff0c0',mt('glow',.2,1.),Tm(.33*s,.012,.33*c)@Sm(1,1.5,1),seg=12)
        for j in range(4): m.ball(.015,'#e9f6ff',GL(.02),Tm(s*(.10+.06*j),-.24+.02*j,c*(.10+.06*j))@Sm(.7,1.6,.7),seg=6)
    return m
def vase(): m=Mod('r1_vase'); m.lathe([(0,0),(.07,0),(.08,.01),(.13,.12),(.14,.20),(.10,.30),(.055,.36),(.06,.40),(.085,.43),(.075,.43),(.05,.40),(0,.38)],'#ffffff',GL(.08),36,crease=80); P=m.P[0]; a=np.arctan2(P[:,0],P[:,2]); k=(np.sin(a*4+np.sin(P[:,1]*30)*1.2)*np.sin(P[:,1]*28)>.25)&(P[:,1]>.03)&(P[:,1]<.33); m.C[0]=np.where(k[:,None],hexc('#2c58b8'),m.C[0]); return m
def paint(): 
    m=Mod('r1_paint'); m.box(.74,.56,.03,'#e9b64a',ME(.25),.012); m.quad(.62,.45,UV['paint'],T=Tm(0,0,.0165)); return m
def fridge(): m=Mod('r1_fridge'); m.box(.46,.62,.44,'#3a2a26',WO(.3),.02,Tm(0,.32,0),seg=2); m.box(.42,.56,.02,'#4c3831',WO(.3),.01,Tm(0,.32,.222)); m.tube([(-.16,.30,.245),(-.16,.46,.245)],.010,'#e9b64a',ME(.2),8); return m
def bottle(): m=Mod('r1_bottle'); m.lathe([(0,0),(.04,0),(.045,.01),(.045,.17),(.018,.24),(.016,.30),(0,.30)],'#2f5a36',GL(.05),22); m.lathe([(.0455,.05),(.0455,.13)],'#f1e3b8',PL(),22); m.cyl(.018,.07,'#e9b64a',ME(.2),T=Tm(0,.285,0),seg=14); return m
def sofa(): m=Mod('r1_sofa'); m.clay([Bx((0,.24,.02),(.36,.12,.32),.08,c='#2f6b6a',m=CL(.8)),Bx((0,.52,-.25),(.36,.30,.09),.08,c='#2f6b6a',m=CL(.8),k=.04),Bx((-.36,.34,.02),(.075,.20,.32),.07,c='#2f6b6a',m=CL(.8),k=.03),Bx((.36,.34,.02),(.075,.20,.32),.07,c='#2f6b6a',m=CL(.8),k=.03)],.02); leg4(m,.32,.26,.13,.022,'#e9b64a',ME(.2)); return m
# ---- room 2: aeroplane
def seat(): 
    m=Mod('r2_seat'); m.clay([Bx((0,.36,.04),(.21,.07,.22),.06,c='#33508f',m=CL(.8)),Bx((0,.70,-.18),(.21,.34,.065),.06,c='#33508f',m=CL(.8),k=.03),Bx((-.24,.46,.02),(.030,.035,.20),.025,c='#c9ced6',m=PL(.4)),Bx((.24,.46,.02),(.030,.035,.20),.025,c='#c9ced6',m=PL(.4))],.016); m.box(.26,.17,.02,'#fffaf0',CL(),.02,Tm(0,.93,-.108)); m.box(.36,.24,.06,'#8b919b',ME(.4),.02,Tm(0,.17,0)); m.box(.42,.04,.40,'#8b919b',ME(.4),.015,Tm(0,.03,0)); return m
def cart():
    m=Mod('r2_cart'); m.box(.34,.70,.52,'#c9ced6',ME(.3),.015,Tm(0,.42,0)); m.box(.30,.62,.01,'#aab0ba',ME(.35),.01,Tm(0,.42,.263)); m.box(.37,.04,.56,'#33508f',PL(),.015,Tm(0,.79,0)); [m.cyl(.04,.03,'#24262c',PL(),T=Tm(x*.13,.04,z*.2)@Rm('z',90),seg=14) for x in (-1,1) for z in(-1,1)]
    for i,(x,z,c) in enumerate(((-.09,.12,'#e23b2e'),(0,.14,'#ffb13d'),(.09,.10,'#4fa37a'),(-.05,0,'#fff'),(.07,-.04,'#6a8fd8'))): m.cyl(.034,.15,c,GL(.15),T=Tm(x,.885,z),seg=16)
    return m
def suitcase(): m=Mod('r2_case'); m.box(.42,.32,.18,'#ff9f43',GL(.3),.05,Tm(0,.17,0),seg=3); [m.box(.02,.33,.19,'#e07f22',GL(.3),.008,Tm(x,.17,0)) for x in (-.12,.12)]; m.tube([(-.06,.33,0),(-.05,.37,0),(.05,.37,0),(.06,.33,0)],.010,'#33363d',PL(),8); return m
def tray(): m=Mod('r2_tray'); m.box(.34,.02,.24,'#f4efe4',PL(.5),.01,Tm(0,.01,0)); m.box(.13,.035,.10,'#e9e2cf',PL(),.01,Tm(-.08,.035,-.03)); m.ball(.045,'#8a5a32',GL(.3),Tm(-.08,.05,-.03)@Sm(1.1,.5,.8),seg=12); m.cyl(.03,.06,'#7fd0d8',GL(.1),T=Tm(.09,.05,-.04),seg=14); m.ball(.03,'#ffd23f',PL(),Tm(.02,.04,.05)@Sm(1.5,.7,1),seg=10); return m
def exitsign(): m=Mod('r2_exit'); m.box(.36,.24,.05,'#fff',PL(),.012); m.quad(.32,.21,UV['safety'],mt('screen',.3,.7),Tm(0,0,.026)); return m
# ---- room 3: meeting room
def chair(): 
    m=Mod('r3_chair'); m.clay([Bx((0,.42,.0),(.22,.045,.21),.04,c='#e8593c',m=CL(.8)),Bx((0,.75,-.20),(.20,.22,.035),.03,c='#e8593c',m=CL(.8))],.016); m.tube([(0,.40,-.18),(0,.46,-.26),(0,.62,-.235)],.018,'#33363d',ME(.3),8); m.cyl(.024,.26,'#c9ced6',ME(.2),T=Tm(0,.26,0),seg=12)
    for i in range(5): a=2*pi*i/5; m.tube([(0,.13,0),(.22*math.sin(a),.075,.22*math.cos(a))],.016,'#33363d',PL(),8); m.ball(.03,'#24262c',PL(),Tm(.22*math.sin(a),.035,.22*math.cos(a)),seg=10)
    return m
def white(): m=Mod('r3_white'); m.box(1.46,.90,.03,'#c9ced6',ME(.3),.012); m.quad(1.38,.84,UV['white'],T=Tm(0,0,.0165)); m.box(1.0,.03,.07,'#c9ced6',ME(.3),.01,Tm(0,-.46,.03)); [m.cyl(.012,.12,c,PL(),T=Tm(-.2+i*.16,-.435,.045)@Rm('z',90),seg=8) for i,c in enumerate(['#e23b2e','#1f64c8','#222'])]; return m
def printer(): m=Mod('r3_copy'); m.box(.60,.64,.52,'#eef0f3',PL(.5),.03,Tm(0,.33,0),seg=2); m.box(.62,.10,.54,'#5b606b',PL(.5),.025,Tm(0,.71,0),seg=2); m.box(.52,.03,.44,'#33363d',GL(.2),.01,Tm(0,.775,-.02)); m.box(.16,.02,.10,'#8fd3ea',mt('glow',.3,.5),.008,Tm(.20,.772,.22)); [m.box(.50,.10,.02,'#d5d9df',PL(.5),.01,Tm(0,.12+i*.14,.262)) for i in range(3)]; return m
def bin_(): m=Mod('r3_papers'); [m.box(.21,.05,.30,'#fffdf5' if i%2 else '#f1ead8',PL(.9),.003,Tm(.01*math.sin(i*3),.026+i*.05,.0)@Rm('y',7*math.sin(i*5))) for i in range(6)]; return m
def phone3(): m=Mod('r3_tel'); m.box(.20,.05,.20,'#33363d',PL(),.02,Tm(0,.03,0)); m.tube([(-.07,.075,-.08),(-.075,.095,0),(-.07,.075,.08)],[.026,.018,.026],'#24262c',PL(),10); [m.box(.018,.008,.014,'#fff',PL(),.002,Tm(.0+(i%3)*.028,.058,-.03+(i//3)*.024)) for i in range(12)]; return m
def eva(): m=Mod('r3_alarm'); m.lathe([(0,.05),(.07,.045),(.09,.02),(.10,0)],'#e23b2e',mt('glow',.3,.4),26,R90,flip=True); return m
# ---- room 4: temple
def bell():
    m=Mod('r4_bell'); g='#6f8f78'; m.lathe([(0,.80),(.08,.79),(.20,.74),(.24,.62),(.25,.30),(.27,.12),(.30,.02),(.30,0),(.25,0),(.22,.20),(0,.70)],g,ME(.4),40,crease=30); [m.torus(.255,.010,g,ME(.35),36,6,Tm(0,y,0)) for y in (.14,.30,.46)]; m.torus(.05,.018,g,ME(.4),16,8,Tm(0,.84,0)@R90); m.lathe([(0,.01),(.05,.0)],'#c9b98f',ME(.3),20,Tm(0,.22,.258)@R90,flip=True)
    for i in range(3):
        for j in range(6): a=2*pi*(j/6)+.26; m.ball(.017,g,ME(.35),Tm(.25*math.sin(a),.52+i*.055,.25*math.cos(a)),seg=8)
    for q in (-1,1): m.box(.07,1.15,.07,'#7a3b22',WO(.4),.012,Tm(q*.44,.50,0))
    m.box(1.10,.08,.09,'#7a3b22',WO(.4),.015,Tm(0,1.02,0)); m.tube([(0,.86,0),(0,1.0,0)],.018,'#e9d9b0',CL(),8); T=m.T; return m
def moku(): m=Mod('r4_moku'); m.clay([E((0,.15,0),(.15,.125,.135),c='#c4502e',m=GL(.2)),Bx((0,.095,.10),(.13,.012,.09),.01,op='cut',k=.012),E((0,.27,-.04),(.035,.030,.030),c='#c4502e',m=GL(.2),k=.02)],.012); m.torus(.13,.035,'#5a3a8a',CL(),26,8,Tm(0,.03,0)); m.lathe([(0,.04),(.13,.04)],'#5a3a8a',CL(),20,flip=True); return m
def scroll(): m=Mod('r4_scroll'); m.box(.34,1.02,.012,'#7f9a7a',CL(),.004); m.quad(.27,.54,UV['scroll'],T=Tm(0,.02,.0068)); [m.cyl(.018,.40,'#5a2d1a',WO(.3),T=Tm(0,y,.004)@Rm('z',90),seg=12) for y in (.51,-.51)]; return m
def bonsai():
    m=Mod('r4_bonsai'); m.box(.40,.10,.24,'#3f5f8a',GL(.15),.03,Tm(0,.06,0),seg=2); m.box(.35,.02,.20,'#5a4030',PL(.95),.008,Tm(0,.108,0)); m.tube([(-.02,.10,0),(.03,.19,.01),(-.05,.27,0),(.03,.35,-.01),(.0,.42,0)],[.038,.032,.026,.020,.012],'#6b4a33',WO(.8),10); m.clay([E(p,s,c=c,m=mt('leaf',.8),k=.02) for p,s,c in (((-.14,.31,.02),(.10,.040,.08),'#3f7a45'),((.13,.36,0),(.11,.045,.08),'#4d8f50'),((0,.45,0),(.12,.055,.09),'#5aa35a'),((-.09,.40,-.03),(.08,.038,.06),'#46874a'))],.014); return m
def zabu(): m=Mod('r4_zabu'); m.clay([Bx((0,.045,0),(.23,.038,.23),.035,c='#6a3f9a',m=CL(.8))]+[Cp((x*.14,.045,z*.14),(x*.245,.045,z*.245),.03,.010,c='#6a3f9a',m=CL(.8),k=.05) for x in (-1,1) for z in (-1,1)]+[E((0,.10,0),(.05,.03,.05),op='cut',k=.05)],.014); return m
def andon(): m=Mod('r4_andon'); m.box(.22,.44,.22,'#fff3cf',mt('glow',.9,.55),.01,Tm(0,.29,0)); [m.box(.024,.58,.024,'#3a2a22',WO(.4),.005,Tm(x*.12,.29,z*.12)) for x in (-1,1) for z in (-1,1)]; [m.box(.27,.024,.27,'#3a2a22',WO(.4),.006,Tm(0,y,0)) for y in (.06,.52)]; return m
# ---- room 5: spaceship
def console():
    m=Mod('r5_console'); m.clay([Bx((0,.34,0),(.48,.34,.20),.08,c='#dfe5ec',m=PL(.35))],.024); T=Tm(0,.66,.06)@Rm('x',-42); m.box(.88,.36,.04,'#2a3040',GL(.2),.02,T,seg=2); m.quad(.46,.27,UV['console'],mt('screen',.2,1.),T@Tm(-.16,0,.0215)); R=np.random.default_rng(1)
    for i in range(5):
        for j in range(5): m.cyl(.017,.014,['#ff5a3c','#ffc23d','#5ff0c0','#5fb8ff','#fff'][R.integers(5)],mt('glow',.2,.8),T=T@Tm(.14+i*.058,-.115+j*.058,.026)@R90,seg=10)
    return m
def tank(): m=Mod('r5_tank'); m.cyl(.20,.12,'#c9ced6',ME(.3),e=.03,T=Tm(0,.06,0),seg=30); m.cyl(.20,.12,'#c9ced6',ME(.3),e=.03,T=Tm(0,1.06,0),seg=30); m.cyl(.165,.90,'#6affc0',mt('glow',.05,.45),T=Tm(0,.56,0),seg=30); m.torus(.17,.012,'#c9ced6',ME(.2),30,6,Tm(0,.56,0)); m.clay([E((0,.55,0),(.07,.09,.05),c='#ff9ad0',m=GL(.2)),E((0,.68,0),(.06,.05,.05),c='#ff9ad0',m=GL(.2),k=.04)],.012); return m
def helmet(): m=Mod('r5_helmet'); m.ball(.17,'#f4f6fa',GL(.15),Tm(0,.17,0),seg=30); m.ball(.150,'#e9a93a',ME(.05),Tm(0,.18,.050)@Sm(.95,.80,.95),seg=26); m.torus(.13,.022,'#ff8f3c',GL(.2),28,8,Tm(0,.03,0)); return m
def food(): m=Mod('r5_food'); m.box(.12,.19,.03,'#c9ced6',ME(.25),.012,Tm(0,.10,0)); m.box(.10,.08,.032,'#ff8f3c',PL(),.004,Tm(0,.11,0)); m.cyl(.012,.03,'#fff',PL(),T=Tm(0,.205,0),seg=10); return m
def moonrock(): m=Mod('r5_globe'); m.ball(.15,'#3f8fd9',GL(.2),Tm(0,.24,0),seg=30); P=m.P[0]; k=np.sin(P[:,0]*24+1)*np.sin(P[:,1]*20)+np.sin(P[:,2]*22+P[:,0]*12)>.45; m.C[0]=np.where(k[:,None],hexc('#5fb055'),m.C[0]); m.tube([(.0,.41,0),(.12,.37,0),(.17,.24,0),(.12,.11,0),(0,.07,0)],.010,'#e9b64a',ME(.2),8); m.lathe([(0,0),(.10,0),(.10,.015),(.02,.03),(.015,.08),(0,.08)],'#e9b64a',ME(.2),22); return m
# ---- the world outside
def house():
    out=[]
    for i,(w,h,d,c,rf) in enumerate(((1.6,1.5,1.4,'#f4e6cf','#c65a3c'),(1.3,1.9,1.3,'#e6eef0','#3f6f8f'),(1.9,1.2,1.5,'#f7d9c0','#5a7a4a'))):
        m=Mod('out_h%d'%i); m.box(w,h,d,c,PL(.8),.03,base=True); m.plate([(-w*.62,0),(w*.62,0),(0,w*.42)],d*1.16,rf,PL(.7),Tm(0,h,0)); [m.box(.28,.36,.03,'#8fc7e0',GL(.1),.02,Tm(x*w*.26,h*y,d/2+.005)) for x in (-1,1) for y in (.32,.70)]; out.append(m)
    for i,(w,h,c) in enumerate(((1.2,4.6,'#c9d3de'),(1.5,3.4,'#e8d3bb'),(1.0,5.8,'#9fb3c9'),(1.8,2.6,'#dcb7a5'))):
        m=Mod('out_b%d'%i); m.box(w,h,w*.8,c,PL(.7),.03,base=True); [m.box(w*.86,h*.045,.03,'#7fb0cf',GL(.1),.004,Tm(0,h*(.10+.085*k),w*.4+.003)) for k in range(10)]; m.box(w*.4,.22,w*.3,c,PL(.7),.02,Tm(0,h+.11,0)); out.append(m)
    m=Mod('out_tree'); m.cyl(.09,.7,'#7a5238',WO(.8),T=Tm(0,.35,0),seg=10); m.clay([E((0,1.05,0),(.48,.42,.46),c='#5aa35a',m=mt('leaf',.8)),E((.26,.86,.1),(.30,.26,.28),c='#4d8f50',m=mt('leaf',.8),k=.06),E((-.26,.90,.06),(.30,.27,.28),c='#6ab35f',m=mt('leaf',.8),k=.06)],.05); out.append(m); return out
ALL2=[body,pillowbig,snot,bed_wood,bed_hotel,bed_plane,bed_office,bed_temple,bed_ship,shelf,desk,laptop,ramen,tv,plant,lamp,suit,calendar,poster,digital,nstand,chandelier,vase,paint,fridge,bottle,sofa,seat,cart,suitcase,tray,exitsign,chair,white,printer,bin_,phone3,eva,bell,moku,scroll,bonsai,zabu,andon,console,tank,helmet,food,moonrock,house,debris]
AOF=dict(body=.12,out_tree=.5); AOF.update({'bed%d'%i:.35 for i in range(6)}); AOF['bubble']=0; AOF.update({k:0 for k in ('out_h0','out_h1','out_h2','out_b0','out_b1','out_b2','out_b3')})
