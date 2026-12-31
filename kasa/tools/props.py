# Street furniture for the miniature town: same workshop as town.py, but everything shares one atlas.
# usage: venv-bpy python props.py <fonts dir> <out dir> [first] [step]     then   python props.py pack <out dir>
import sys,os,json
if sys.argv[1]=='pack':
    from PIL import Image; O=sys.argv[2]; P=sorted(f[:-5] for f in os.listdir(O+'/p') if f.endswith('.json')); A=Image.new('RGB',(2048,2048)); E=Image.new('RGB',(1024,1024)); L=[]
    for i,n in enumerate(P): y,x=divmod(i,8); A.paste(Image.open(f'{O}/p/{n}_a.webp').convert('RGB').resize((256,256),Image.LANCZOS),(x*256,y*256)); E.paste(Image.open(f'{O}/p/{n}_e.webp').convert('RGB').resize((128,128),Image.LANCZOS),(x*128,y*128)); j=json.load(open(f'{O}/p/{n}.json')); j['tile']=[x,y]; L.append(j)
    A.save(O+'/props_a.webp',quality=88,method=6); E.save(O+'/props_e.webp',quality=84,method=6); json.dump(L,open(O+'/props.json','w'),separators=(',',':')); print(len(P),'props',os.path.getsize(O+'/props.json')//1024,'KB'); sys.exit()
HERE=os.path.dirname(os.path.abspath(__file__)); FIRST=int(sys.argv[3]) if len(sys.argv)>3 else 0; STEP=int(sys.argv[4]) if len(sys.argv)>4 else 1; NAMES=sys.argv[5].split(',') if len(sys.argv)>5 else None; OUT0=sys.argv[2]; sys.argv=[sys.argv[0],sys.argv[1],OUT0+'/p']; exec(compile(open(HERE+'/town.py').read().split("if __name__")[0],'town.py','exec')); D.clear(); sc.cycles.samples=40
def ball(b,p,r,c,sub=2,em=0,emcol=None):
    r=np.array(r)*np.ones(3); m=mat(c,em,emcol=emcol); t=bmesh.new(); bmesh.ops.create_icosphere(t,subdivisions=sub,radius=1); mp={v:b.bm.verts.new((v.co.x*r[0]+p[0],v.co.y*r[1]+p[1],v.co.z*r[2]+p[2])) for v in t.verts}
    for f in t.faces: g=b.bm.faces.new([mp[v] for v in f.verts]); g.material_index=b.mi(m); g.smooth=True
    t.free()
def rbox(b,x0,x1,y0,y1,z0,z1,c,bev=.06,em=0,seg=2,top=None):
    """a rounded box; top=(dx0,dx1,dy0,dy1) pulls the upper edge inwards"""
    m=mat(c,em); t=bmesh.new(); bmesh.ops.create_cube(t,size=1); 
    for v in t.verts:
        u=v.co.z>0; a=top or (0,0,0,0); v.co=Vector(((x0+(a[0] if u else 0)) if v.co.x<0 else (x1-(a[1] if u else 0)),(y0+(a[2] if u else 0)) if v.co.y<0 else (y1-(a[3] if u else 0)),z1 if u else z0))
    bmesh.ops.bevel(t,geom=t.edges[:],offset=bev,segments=seg,affect='EDGES',profile=.6); mp={v:b.bm.verts.new(v.co) for v in t.verts}
    for f in t.faces: g=b.bm.faces.new([mp[v] for v in f.verts]); g.material_index=b.mi(m); g.smooth=True
    t.free()
def wheel(b,x,y,z,r=.30,w=.2): b.cyl((x-w/2,y,z),r,w,'#1a1b1e',14,'x'); b.cyl((x-w/2-.012,y,z),r*.6,w+.024,'#c4c9cc',10,'x'); b.quad([(x-w/2-.013,y-r*.5,z-r*.5),(x-w/2-.013,y-r*.5,z+r*.5),(x-w/2-.013,y+r*.5,z+r*.5),(x-w/2-.013,y+r*.5,z-r*.5)],mat('#8d9498'))
def carbody(b,c,tx=None,van=0):
    # y runs along the car, front at -y (toward the viewer = +z in the game)
    L=1.95; W2=.82; [wheel(b,s*.70,y,.30) for s in(-1,1) for y in(-1.18,1.18)]; rbox(b,-W2,W2,-L,L,.26,.86,c,.13)
    if van: rbox(b,-W2+.03,W2-.03,-1.55,L-.04,.80,1.72,c,.12,top=(.07,.07,.42,.04)); cy0,cy1,ct,z1=-1.55,L-.04,.42,1.72
    else: rbox(b,-W2+.06,W2-.06,-1.0,1.42,.80,1.38,c,.12,top=(.13,.13,.50,.36)); cy0,cy1,ct,z1=-1.0,1.42,.50,1.38
    g=mat('#1c2a36'); zl,zh=.92,z1-.12; f=lambda z:(z-.80)/(z1-.80)
    for s in(-1,1): xl=lambda z:s*(W2-(.03 if van else .06)-(.07 if van else .13)*f(z)+.008); yl=lambda z:cy0+ct*f(z)+.14; yh=lambda z:cy1-(.04 if van else .36)*f(z)-.14; b.quad([(xl(zl),yl(zl),zl),(xl(zl),yh(zl),zl),(xl(zh),yh(zh),zh),(xl(zh),yl(zh),zh)] if s>0 else [(xl(zl),yh(zl),zl),(xl(zl),yl(zl),zl),(xl(zh),yl(zh),zh),(xl(zh),yh(zh),zh)],g); ym=(cy0+cy1)/2+.1; b.box(*sorted((s*(W2-.12),s*(W2+.0))),ym-.03,ym+.03,.9,z1-.1,c); rbox(b,*sorted((s*W2,s*(W2+.14))),cy0+.28,cy0+.40,.90,1.02,c,.03)
    wf=lambda z:cy0+ct*f(z)-.008; k=W2-.16; b.quad([(-k,wf(zl),zl),(k,wf(zl),zl),(k-.1,wf(zh),zh),(-k+.1,wf(zh),zh)],g); wb=lambda z:cy1-(.04 if van else .36)*f(z)+.008; b.quad([(k,wb(zl),zl),(-k,wb(zl),zl),(-k+.1,wb(zh),zh),(k-.1,wb(zh),zh)],g)
    for s in(-1,1): ball(b,(s*.58,-L+.03,.62),(.15,.05,.10),'#fff6dc',2,4); b.box(s*.60-.13,s*.60+.13,L-.03,L+.012,.58,.72,'#d81a1a',em=3); b.light((s*.6,-L-.3,.6),(1,.92,.74),2.5,.1)
    b.box(-.60,.60,-L-.015,-L+.04,.30,.44,'#2a2d31'); b.box(-.19,.19,-L-.03,-L+.02,.36,.52,'#f4f6f4'); b.box(-.19,.19,L-.02,L+.02,.40,.54,'#f4f6f4')
def P(f): D[f.__name__]=f; return f
@P
def vend():
    b=B('vend',1); rbox(b,-.48,.48,-.36,.36,.05,1.86,'#d8281e',.05); b.quad([(-.40,-.365,.86),(.40,-.365,.86),(.40,-.365,1.70),(-.40,-.365,1.70)],mat(None,4.2,vimg())); b.box(-.40,.40,-.375,-.36,.24,.48,'#1c1d20'); b.box(.22,.36,-.38,-.36,.56,.80,'#e8e8e4'); b.box(-.40,.14,-.375,-.36,.56,.80,'#ffffff',img=sign('びしょびしょ冷茶','#ffffff','#d8281e',.54,.24),em=2); b.light((0,-.9,1.2),(.95,.97,1),18,.3); return b,(1,1)
def vimg():
    k='vimg'
    if k in IMGS: return k
    im=Image.new('RGB',(160,168),(236,246,252)); d=ImageDraw.Draw(im); r=random.Random(4)
    for y in range(3):
        for x in range(8): c=r.choice([(216,40,30),(40,130,70),(30,90,180),(250,180,30),(90,50,30),(250,250,250),(240,110,30)]); X,Y=6+x*19,8+y*54; d.rounded_rectangle([X,Y,X+14,Y+34],4,fill=c); d.rectangle([X+2,Y+12,X+12,Y+22],fill=(255,255,255)); d.rectangle([X+1,Y+38,X+13,Y+44],fill=(40,180,90) if r.random()<.8 else (220,40,30))
    return image(k,im)
@P
def sign_():
    b=B('sign',2); [b.quad(q,mat(None,2.6,sign('本日',"#ffd21a",'#c8201a',.5,.4) if i else sign('雨の日割','#d8281e','#fff',.52,.85,vert=True))) for i,q in enumerate([[(-.26,-.22,.08),(.26,-.22,.08),(.26,-.06,.94),(-.26,-.06,.94)]])]; b.quad([(.26,.22,.08),(-.26,.22,.08),(-.26,.06,.94),(.26,.06,.94)],mat('#d8281e')); [b.box(x-.02,x+.02,-.24,.24,.02,.10,'#333') for x in(-.26,.26)]; b.box(-.28,.28,-.08,.08,.92,.99,'#333'); [b.quad([(s*.26,-s*.20,.08),(s*.26,s*.20,.08),(s*.26,s*.05,.93),(s*.26,-s*.05,.93)],mat('#a01810')) for s in(-1,1)]; return b,(1,1)
@P
def bike():
    b=B('bike',3)
    def ring(y,z,r): 
        n=18
        for i in range(n): a,c=2*math.pi*i/n,2*math.pi*(i+1)/n; b.duct2((0,y+math.cos(a)*r,z+math.sin(a)*r),(0,y+math.cos(c)*r,z+math.sin(c)*r),.022,'#1a1b1e')
        for i in range(5): a=2*math.pi*i/5; b.duct2((0,y,z),(0,y+math.cos(a)*r,z+math.sin(a)*r),.007,'#c8ccd0')
    ring(-.52,.33,.31); ring(.52,.33,.31); c='#2f7fc0'; [b.duct2(p,q,.024,c) for p,q in [((0,.10,.30),(0,.22,.78)),((0,.10,.30),(0,-.40,.72)),((0,.20,.70),(0,-.40,.78)),((0,.52,.33),(0,.10,.30)),((0,.52,.33),(0,.20,.72)),((0,-.52,.33),(0,-.38,.92))]]; rbox(b,-.07,.07,.10,.36,.80,.87,'#2a1d18',.03); b.duct2((-.24,-.34,.95),(.24,-.34,.95),.018,'#c8ccd0'); [ball(b,(s*.25,-.32,.95),(.03,.05,.03),'#1a1a1a',1) for s in(-1,1)]; [b.box(x0,x1,y0,y1,.66,.90,'#b9c0c4') for x0,x1,y0,y1 in((-.17,.17,-.80,-.78),(-.17,.17,-.50,-.48),(-.17,-.15,-.8,-.5),(.15,.17,-.8,-.5))]; b.box(-.17,.17,-.8,-.5,.64,.66,'#9aa2a6'); b.box(-.09,.09,.42,.70,.72,.74,'#9aa2a6'); return b,(1,1)
def duct2(s,a,q,r,c,n=6):
    a,q=Vector(a),Vector(q); d=(q-a).normalized(); u=d.cross(Vector((.31,.17,.93))).normalized(); v=d.cross(u); m=mat(c); R=lambda p,i:p+u*math.cos(2*math.pi*i/n)*r+v*math.sin(2*math.pi*i/n)*r
    for i in range(n): f=s.quad([R(a,i),R(a,i+1),R(q,i+1),R(q,i)],m); f.smooth=True
B.duct2=duct2
@P
def pot():
    b=B('pot',4); b.cyl((0,0,0),.19,.34,'#a85f3c',10,r2=.25); [ball(b,(x,y,z),r,c,2) for x,y,z,r,c in((0,0,.55,.24,'#3f8a45'),(.14,-.08,.46,.16,'#5aa14a'),(-.13,.05,.48,.17,'#357a3e'))]; [ball(b,(.24*math.cos(a),.24*math.sin(a)-.02,.55+.1*math.sin(a*3)),.055,c,1) for a,c in zip(np.linspace(0,5.6,7),['#f2688c','#fff','#ffd34d']*3)]; return b,(1,1)
@P
def trash():
    b=B('trash',5); [(rbox(b,x-.19,x+.19,-.2,.2,0,.78,c,.05),b.cyl((x,-.205,.6),.075,.02,'#1a1a1a',10,'y'),rbox(b,x-.205,x+.205,-.215,.215,.76,.84,'#6c7478',.03)) for x,c in((-.21,'#3f8fd0'),(.21,'#e8b030'))]; return b,(1,1)
@P
def post_():
    b=B('post',6); b.cyl((0,0,0),.12,.34,'#7a1410',10); rbox(b,-.24,.24,-.2,.2,.34,1.24,'#d8201a',.08); b.box(-.17,.17,-.215,-.19,.98,1.05,'#2a0a08'); b.box(-.15,.15,-.212,-.19,.60,.82,'#f4f4f0',img=sign('〒','#f4f4f0','#d8201a',.3,.22)); return b,(1,1)
@P
def nobori():
    b=B('nobori',7); b.cyl((-.02,0,0),.15,.1,'#8a9296',10); b.cyl((0,0,0),.02,2.2,'#e8e8e4',6); im=sign('大売出し','#1f7fd0','#ffffff',.44,1.6,vert=True); N=6; [(b.quad([(.02,0,2.12-1.6*(i+1)/N),(.46,.06*math.sin((i+1)*1.1),2.12-1.6*(i+1)/N),(.46,.06*math.sin(i*1.1),2.12-1.6*i/N),(.02,0,2.12-1.6*i/N)],mat(None,.4,im),((0,1-(i+1)/N),(1,1-(i+1)/N),(1,1-i/N),(0,1-i/N))),b.quad([(.46,.06*math.sin((i+1)*1.1)+.01,2.12-1.6*(i+1)/N),(.02,.01,2.12-1.6*(i+1)/N),(.02,.01,2.12-1.6*i/N),(.46,.06*math.sin(i*1.1)+.01,2.12-1.6*i/N)],mat(None,.4,im),((0,1-(i+1)/N),(1,1-(i+1)/N),(1,1-i/N),(0,1-i/N)))) for i in range(N)]; b.box(0,.48,-.012,.012,2.12,2.15,'#e8e8e4'); return b,(1,1)
@P
def crate_():
    b=B('crate',8); [rbox(b,x-.3,x+.3,y-.2,y+.2,z,z+.28,c,.02) for x,y,z,c in((-.02,.0,0,'#e8b020'),(.03,.01,.29,'#d8402a'),(-.03,-.01,.58,'#e8b020'))]; [b.cyl((x,y,.80),.045,.16,'#5a3a18',7,r2=.02) for x in(-.18,-.04,.10) for y in(-.08,.08)]; return b,(1,1)
@P
def pole():
    b=B('pole',9); b.cyl((0,0,0),.15,7.4,'#9aa0a0',10,r2=.11); [b.box(-.9,.9,-.05,.05,z,z+.1,'#7d8486') for z in(6.4,7.0)]; [b.cyl((x,0,z+.1),.05,.16,'#e8ece8',7) for z in(6.4,7.0) for x in(-.8,-.45,.45,.8)]; b.cyl((.34,0,5.1),.24,.85,'#8f979a',10); b.cyl((.34,0,5.95),.26,.06,'#a8b0b2',10); b.box(-.012,.16,-.17,-.10,1.4,2.3,'#fff',img=sign('この先 びしょぬれ','#f4c820','#1a1a1a',.18,.9,vert=True)); [b.box(-.155,.155,-.155,.155,z,z+.14,c) for z,c in((.1,'#f0c020'),(.24,'#1a1a1a'),(.38,'#f0c020'),(.52,'#1a1a1a'))]; return b,(1,1)
@P
def lamp():
    b=B('lamp',10); b.cyl((0,0,0),.13,.3,'#2f3a40',8,r2=.07); b.cyl((0,0,.3),.055,3.6,'#2f3a40',8); b.duct([(0,0,3.86),(0,-.9,3.86)],.035,'#2f3a40'); rbox(b,-.13,.13,-1.15,-.65,3.74,3.86,'#2f3a40',.04); b.box(-.10,.10,-1.10,-.70,3.70,3.745,'#ffe2a8',em=12); b.light((0,-.9,3.5),(1,.82,.52),60,.2); return b,(1,1)
@P
def tree():
    b=B('tree',11); b.duct2((0,0,0),(.05,.02,1.3),.13,'#6a4c34',8); b.duct2((.05,.02,1.2),(.45,.1,1.9),.07,'#6a4c34'); b.duct2((.05,.02,1.2),(-.4,-.1,1.8),.07,'#6a4c34'); r=random.Random(3)
    for i in range(15): a=i*2.4; q=.78*math.sqrt((i+.5)/15); z=2.35+.5*(1-q)+r.uniform(-.15,.15); ball(b,(math.cos(a)*q,math.sin(a)*q,z),r.uniform(.36,.52),r.choice(['#3f8a3f','#4f9a45','#357a3c','#62a84c']),2)
    b.cyl((0,0,0),.42,.10,'#8a7a66',10); return b,(1,1)
@P
def bush():
    b=B('bush',12); [ball(b,(x,y,z),q,c,2) for x,y,z,q,c in((0,0,.30,.34,'#3f8545'),(.22,-.05,.24,.25,'#569a48'),(-.22,.04,.25,.26,'#357a3e'),(.02,-.18,.22,.24,'#4b9044'))]; return b,(1,1)
@P
def bench():
    b=B('bench',13); [b.box(-.85,.85,y,y+.12,.42,.48,'#a8713f') for y in(-.24,-.08,.08)]; [b.box(-.85,.85,.24,.28,z,z+.12,'#a8713f') for z in(.60,.78)]; [(b.box(x-.03,x+.03,-.22,.26,0,.42,'#3a4448'),b.box(x-.03,x+.03,.22,.27,.4,.92,'#3a4448')) for x in(-.7,.7)]; return b,(1,1)
@P
def slide():
    b=B('slide',14); c='#e8502c'; b.box(-.4,.4,.2,1.0,1.40,1.48,'#f0c030'); [b.box(x-.04,x+.04,y-.04,y+.04,0,2.1,'#2f7fc0') for x in(-.38,.38) for y in(.24,.96)]; b.quad([(-.34,-1.3,.18),(.34,-1.3,.18),(.34,.2,1.46),(-.34,.2,1.46)],mat('#d8dde0')); [b.quad([(s*.36,-1.3,.12),(s*.36,.2,1.40),(s*.36,.2,1.68),(s*.36,-1.3,.40)] if s>0 else [(s*.36,.2,1.40),(s*.36,-1.3,.12),(s*.36,-1.3,.40),(s*.36,.2,1.68)],mat(c)) for s in(-1,1)]; [b.quad([(s*.355,.2,1.40),(s*.355,-1.3,.12),(s*.355,-1.3,.40),(s*.355,.2,1.68)] if s>0 else [(s*.355,-1.3,.12),(s*.355,.2,1.40),(s*.355,.2,1.68),(s*.355,-1.3,.40)],mat(c)) for s in(-1,1)]; [b.box(-.36,.36,1.0+.06*(6-i),1.06+.06*(6-i),.2*i,.2*i+.05,'#8a9296') for i in range(1,7)]; b.box(-.4,.4,.92,1.0,1.95,2.03,c); return b,(1,1)
@P
def swing():
    b=B('swing',15); [b.duct2((s*1.1,y,0),(s*.95,0,1.95),.045,'#2f7fc0') for s in(-1,1) for y in(-.6,.6)]; b.duct2((-1,0,1.95),(1,0,1.95),.05,'#2f7fc0'); [(b.duct2((x+q,0,1.95),(x+q,-.1,.48),.012,'#9aa2a6'),b.box(x-.2,x+.2,-.2,.0,.44,.49,'#c8402a')) for x in(-.45,.45) for q in(-.17,.17)]; return b,(1,1)
@P
def dome():
    b=B('dome',16); ball(b,(0,0,0),(1.2,1.2,1.15),'#e07a9a',3); [ball(b,(1.08*math.cos(a)*math.cos(e),1.08*math.sin(a)*math.cos(e),1.05*math.sin(e)),.17,c,2) for a,e,c in((-1.57,.35,'#2a2230'),(-.6,.55,'#ffd34d'),(-2.5,.55,'#5ab0e0'),(-1.57,1.05,'#7fc86a'))]; return b,(1,1)
@P
def clock():
    b=B('clock',17); b.cyl((0,0,0),.3,.2,'#8a9296',10); b.cyl((0,0,.2),.07,2.6,'#2f5f58',8); b.cyl((0,.09,3.1),.42,.18,'#2f5f58',18,'y'); b.quad([(.36*math.cos(a),-.095,3.1+.36*math.sin(a)) for a in(-2.36,-.785,.785,2.36)],mat(None,3.4,cimg())); return b,(1,1)
def cimg():
    k='clk'
    if k in IMGS: return k
    im=Image.new('RGB',(128,128),'#fffbe8'); d=ImageDraw.Draw(im); [d.line([64+52*math.cos(a),64+52*math.sin(a),64+42*math.cos(a),64+42*math.sin(a)],fill='#222',width=5) for a in np.arange(12)*math.pi/6]; d.line([64,64,64,24],fill='#111',width=6); d.line([64,64,38,84],fill='#111',width=8); return image(k,im)
@P
def statue():
    b=B('statue',18); rbox(b,-.6,.6,-.6,.6,0,.7,'#a8a49a',.05); b.box(-.3,.3,-.615,-.59,.2,.45,'#6a5a3a',img=sign('傘を持つ人','#6a5a3a','#f0dca8',.6,.25)); c='#5f8a7c'; b.duct2((-.13,0,.7),(-.10,0,1.35),.11,c); b.duct2((.13,0,.7),(.10,0,1.35),.11,c); ball(b,(0,0,1.65),(.26,.18,.40),c,2); ball(b,(0,0,2.2),.19,c,2); b.duct2((.2,0,1.9),(.42,-.1,2.3),.07,c); b.duct2((-.2,0,1.9),(-.3,-.1,1.4),.07,c); b.duct2((.42,-.1,2.1),(.42,-.1,2.95),.025,c); b.cyl((.42,-.1,2.72),.78,.34,c,12,r2=.03); return b,(1,1)
@P
def fountain():
    b=B('fountain',19); b.cyl((0,0,0),1.1,.42,'#b9b4a8',20); b.cyl((0,0,.421),.95,.001,'#4f9ac0',20); b.cyl((0,0,.4),.16,.75,'#b9b4a8',10); b.cyl((0,0,1.1),.25,.14,'#c4bfb4',14,r2=.5); ball(b,(0,0,1.32),(.13,.13,.22),'#bfe4f4',2); return b,(1,1)
@P
def planter():
    b=B('planter',20); rbox(b,-.75,.75,-.5,.5,0,.42,'#b08a6a',.05); r=random.Random(2); [ball(b,(r.uniform(-.55,.55),r.uniform(-.32,.32),.46),r.uniform(.15,.22),r.choice(['#4f9045','#3f8040']),1) for _ in range(12)]; [ball(b,(r.uniform(-.6,.6),r.uniform(-.38,.38),.62),.075,r.choice(['#6f8fe0','#b46ad0','#f2a0c0','#8fb0f0']),1) for _ in range(26)]; return b,(1,1)
@P
def car(): b=B('car',21); carbody(b,'#d8e0e4'); return b,(1,1)
@P
def taxi(): b=B('taxi',22); carbody(b,'#f0b418'); b.box(-.22,.22,-.12,.10,1.38,1.52,'#fff',img=sign('空車','#ffffff','#d8201a',.44,.14),em=4); return b,(1,1)
@P
def van(): b=B('van',23); carbody(b,'#e8eae6',van=1); return b,(1,1)
@P
def truck():
    b=B('truck',24); [wheel(b,s*.78,y,.36,.36,.24) for s in(-1,1) for y in(-1.9,1.5)]; b.box(-.85,.85,-2.4,2.7,.40,.62,'#2a2d31'); rbox(b,-.92,.92,-2.7,-1.45,.45,2.1,'#2f7fc0',.10,top=(.04,.04,.22,0)); b.quad([(-.74,-2.60,1.25),(.74,-2.60,1.25),(.68,-2.525,1.92),(-.68,-2.525,1.92)],mat('#1c2a36')); rbox(b,-.98,.98,-1.35,2.8,.62,2.55,'#f2f4f2',.04); [b.quad([(s*.985,s*-1.15,.95),(s*.985,s*2.6,.95),(s*.985,s*2.6,2.25),(s*.985,s*-1.15,2.25)] if s>0 else [(s*.985,2.6,.95),(s*.985,-1.15,.95),(s*.985,-1.15,2.25),(s*.985,2.6,2.25)],mat(None,.0,sign('ずぶぬれ運輸','#f2f4f2','#1f5fb0',3.7,1.3,sub='どんな雨でも、濡れて届ける'))) for s in(-1,1)]; [ball(b,(s*.66,-2.70,.80),(.13,.04,.10),'#fff6dc',2,4) for s in(-1,1)]; b.box(-.2,.2,-2.73,-2.68,.55,.72,'#f4f6f4'); return b,(1,1)
@P
def meter(): b=B('meter',25); rbox(b,-.2,.2,-.17,.17,0,1.35,'#e8eae6',.04); b.box(-.14,.14,-.185,-.165,.95,1.2,'#fff',img=sign('P','#1f5fd0','#fff',.28,.25),em=2.5); return b,(1,1)
@P
def fence(): b=B('fence',26); [b.box(-1.45+.2*i,-1.35+.2*i,-.03,.03,.1,1.55,'#9aa6a8') for i in range(15)]; [b.box(-1.5,1.5,-.045,.045,z,z+.08,'#7f8c90') for z in(.25,1.3)]; [b.box(s*1.46-.05,s*1.46+.05,-.06,.06,0,1.65,'#7f8c90') for s in(-1,1)]; return b,(1,1)
@P
def cone_(): b=B('cone',27); b.box(-.2,.2,-.2,.2,0,.05,'#d8401a'); b.cyl((0,0,.05),.15,.32,'#f0541c',10,r2=.09,cap=False); b.cyl((0,0,.37),.09,.14,'#f8f8f4',10,r2=.06,cap=False); b.cyl((0,0,.51),.06,.16,'#f0541c',10,r2=.025); return b,(1,1)
@P
def repair():   # a brand new umbrella still in its sleeve
    b=B('repair',28); b.cyl((0,0,.12),.03,1.0,'#e8f4fa',8,r2=.13); b.cyl((0,0,1.12),.13,.06,'#e8f4fa',8,r2=.05); b.cyl((0,0,0),.012,.14,'#c0c8cc',6); b.duct2((0,0,1.15),(0,0,1.34),.022,'#ffffff'); [b.duct2((.08-.08*math.cos(a),0,1.34+.08*math.sin(a)),(.08-.08*math.cos(c),0,1.34+.08*math.sin(c)),.022,'#ffffff') for a,c in zip(np.linspace(0,3.14,8)[:-1],np.linspace(0,3.14,8)[1:])]; b.cyl((0,0,.62),.098,.20,'#ff3b30',10,r2=.112); return b,(1,1)
_bake=bake
os.makedirs(OUT,exist_ok=True); L=[n for n in D if NAMES is None or n in NAMES][FIRST::STEP]
src=open(HERE+'/town.py').read(); body=src[src.index('def bake(name):'):src.index("if __name__")].replace('sz=768 if w>6.5 else 640','sz=256').replace("f'{OUT}/{name}_{ps}.webp'","f'{OUT}/{name.strip(chr(95))}_{ps}.webp'").replace("f'{OUT}/{name}.json'","f'{OUT}/{name.strip(chr(95))}.json'").replace('dict(name=name,','dict(name=name.strip(chr(95)),').replace('margin=.0022','margin=.007'); exec(compile(body,'b','exec'))
for n in L: bake(n)
