# A box of miniature buildings. Every building is modelled from small parts, then Cycles bakes two pictures for it:
#   a = paint x how much grey sky reaches it,   e = what its own lamps, windows and signs throw onto it.  The game mixes the two by weather.
# usage: venv-bpy python town.py <fonts dir> <out dir> [names,comma]
import sys,os,json,base64,math,random; import numpy as np,bpy,bmesh; from mathutils import Vector; from mathutils.bvhtree import BVHTree; from PIL import Image,ImageDraw,ImageFont,ImageFilter
FD,OUT=sys.argv[1:3]; ONLY=sys.argv[3].split(',') if len(sys.argv)>3 else None; os.makedirs(OUT,exist_ok=True)
FB=FD+'/'+('MPLUSRounded1c-Black.ttf' if os.path.exists(FD+'/MPLUSRounded1c-Black.ttf') else 'DelaGothicOne.ttf'); FM=FD+'/ZenKakuGothicNew.ttf'
bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene; sc.render.engine='CYCLES'; sc.cycles.samples=48; sc.cycles.max_bounces=4; sc.cycles.diffuse_bounces=3; sc.view_settings.view_transform='Standard'; sc.render.bake.margin=3; sc.render.threads_mode='FIXED'; sc.render.threads=4
W=bpy.data.worlds.new('w'); W.use_nodes=True; sc.world=W; BG=W.node_tree.nodes['Background']
lin=lambda c:tuple((x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4) for x in c)
hx=lambda s:tuple(int((s[i:i+2] if len(s)>4 else s[i//2+1]*2),16)/255 for i in(1,3,5))
MATS={}; IMGS={}
def mat(col=None,em=0,img=None,emcol=None):
    k=(col,em,img,emcol)
    if k in MATS: return MATS[k]
    m=bpy.data.materials.new(str(len(MATS))); m.use_nodes=True; nt=m.node_tree; b=nt.nodes['Principled BSDF']; b.inputs['Roughness'].default_value=.9; b.inputs['Specular IOR Level'].default_value=.1
    if img:
        t=nt.nodes.new('ShaderNodeTexImage'); t.image=IMGS[img]; t.interpolation='Linear'; u=nt.nodes.new('ShaderNodeUVMap'); u.uv_map='src'; nt.links.new(u.outputs[0],t.inputs[0]); nt.links.new(t.outputs[0],b.inputs['Base Color']); nt.links.new(t.outputs[0],b.inputs['Emission Color'])
    else: c=lin(hx(col)); b.inputs['Base Color'].default_value=(*c,1); b.inputs['Emission Color'].default_value=(*(lin(hx(emcol)) if emcol else c),1)
    b.inputs['Emission Strength'].default_value=0; m['em']=float(em); tn=nt.nodes.new('ShaderNodeTexImage'); tn.name='BAKE'; tn.select=True; nt.nodes.active=tn; MATS[k]=m; return m
def image(name,im):
    if name in IMGS: return name
    p=f'{OUT}/_{len(IMGS)}.png'; im.convert('RGB').save(p); IMGS[name]=bpy.data.images.load(p); IMGS[name].pack(); os.remove(p); return name
def fnt(f,s): return ImageFont.truetype(f,s)
def sign(t,bg,fg,w,h,edge=None,sub=None,f=None,vert=False,stripe=None):
    k=f'{t}{bg}{fg}{w}{h}{sub}{vert}{stripe}'; 
    if k in IMGS: return k
    S=96; im=Image.new('RGB',(int(w*S),int(h*S)),bg); d=ImageDraw.Draw(im); X,Y=im.size
    if stripe:
        for i,c in enumerate(stripe): d.rectangle([0,Y*(1-.30+.10*i),X,Y*(1-.30+.10*(i+1))],fill=c)
    if edge: d.rectangle([2,2,X-3,Y-3],outline=edge,width=max(3,int(min(X,Y)*.05)))
    if vert:
        n=len(t); s=int(min(X*.80,Y*.94/n)); q=fnt(f or FB,s)
        for i,c in enumerate(t): d.text((X/2,Y*.03+(Y*.94)*(i+.5)/n),c if c!='ー' else '｜',font=q,fill=fg,anchor='mm')
    else:
        s=int(Y*(.62 if not sub else .52)); q=fnt(f or FB,s)
        while d.textlength(t,font=q)>X*.90: s-=2; q=fnt(f or FB,s)
        d.text((X/2,Y*(.50 if not sub else .40)-(Y*.10 if stripe else 0)),t,font=q,fill=fg,anchor='mm')
        if sub: q=fnt(FM,int(Y*.20)); d.text((X/2,Y*.80),sub,font=q,fill=fg,anchor='mm')
    return image(k,im)
def windows_img(kind,seed): # what one sees through one pane
    k=f'win{kind}{seed}'
    if k in IMGS: return k
    r=random.Random(seed*7+len(kind)); w,h=96,110; im=Image.new('RGB',(w,h),(0,0,0)); d=ImageDraw.Draw(im)
    if kind=='home':
        c=r.choice([(255,214,150),(255,228,184),(250,204,132),(236,236,220)])
        for y in range(h): t=y/h; d.line([0,y,w,y],fill=tuple(int(v*(1.05-.35*t)) for v in c))
        cc=r.choice([(214,120,90),(120,150,130),(230,200,150),(150,130,170)]); s=r.uniform(.12,.34); d.rectangle([0,0,w*s,h],fill=cc); d.rectangle([w*(1-s),0,w,h],fill=cc)
        for x in range(0,w,7): d.line([x,0,x,h] if x<w*s or x>w*(1-s) else [0,0,0,0],fill=tuple(int(v*.78) for v in cc))
        if r.random()<.5: x=w*r.uniform(.4,.6); d.ellipse([x-9,h*.45,x+9,h*.45+20],fill=(70,45,35)); d.rounded_rectangle([x-16,h*.63,x+16,h+9],9,fill=(80,55,45))
    elif kind=='office':
        c=r.choice([(224,240,255),(238,246,250),(255,246,224)]); d.rectangle([0,0,w,h],fill=c); d.rectangle([0,0,w,12],fill=(255,255,255)); 
        for i in range(3): x=8+i*30; d.rectangle([x,h*.60,x+24,h],fill=(120,130,140)); d.rectangle([x+4,h*.46,x+19,h*.58],fill=(60,80,110))
        if r.random()<.45: [d.line([0,y,w,y],fill=(190,204,214),width=3) for y in range(0,int(h*r.uniform(.3,.8)),7)]
    else:
        for y in range(h): d.line([0,y,w,y],fill=(int(38+30*y/h),int(52+36*y/h),int(70+40*y/h)))
        d.polygon([(0,h*.7),(w*.5,0),(w*.75,0),(0,h)],fill=(70,92,116)); 
        if kind=='curt': d.rectangle([0,0,w,h],fill=(120,118,112)); [d.line([x,0,x,h],fill=(100,98,94),width=2) for x in range(0,w,9)]
    return image(k,im)
def shop_img(kind,w): # a lit shop interior behind glass
    k=f'shop{kind}{w}'
    if k in IMGS: return k
    r=random.Random(kind); S=80; X,Y=int(w*S),int(2.4*S); base={'conv':(238,246,250),'drug':(250,250,240),'cafe':(224,164,96),'book':(250,224,176),'veg':(255,232,180),'flower':(255,236,214),'ramen':(255,206,140),'izakaya':(255,184,110),'clean':(226,240,250),'pach':(255,220,250),'koban':(230,240,248),'bath':(255,220,170),'plain':(240,232,214)}[kind]; im=Image.new('RGB',(X,Y),base); d=ImageDraw.Draw(im); d.rectangle([0,0,X,Y*.09],fill=(255,255,255))
    pal={'conv':['#e8413a','#f6b42c','#2f9e56','#2f6fd0','#fff','#f08cb0'],'drug':['#ffe45c','#e8413a','#36a6d8','#fff','#5cbf6a'],'book':['#b8483a','#2f5f8f','#d8a84c','#4f7f5a','#e8e0cc','#7a4a80'],'veg':['#e8542f','#5cab3c','#f2c43a','#8a4fa0','#e8782f'],'flower':['#f2688c','#ffd34d','#fff','#b46ad0','#ff8f4d','#6cbf58'],'pach':['#ff3f9f','#38e0ff','#ffe14d','#8f5fff','#fff']}.get(kind)
    if pal:
        for row in range(4):
            y=Y*(.16+.20*row); d.rectangle([0,y+Y*.155,X,y+Y*.175],fill=(150,140,130)); x=4
            while x<X-6: bw=r.randint(6,17) if kind!='book' else r.randint(4,8); bh=Y*r.uniform(.09,.15); d.rectangle([x,y+Y*.155-bh,x+bw,y+Y*.155],fill=r.choice(pal)); x+=bw+r.randint(1,5)
    else:
        d.rectangle([0,Y*.66,X,Y],fill=(120,72,40)); d.rectangle([0,Y*.60,X,Y*.68],fill=(168,108,62))
        for i in range(int(w*1.3)): x=X*(i+.5)/int(w*1.3); d.ellipse([x-10,Y*.36,x+10,Y*.36+21],fill=(60,42,34)); d.rounded_rectangle([x-17,Y*.47,x+17,Y*.68],8,fill=r.choice([(60,70,100),(120,60,60),(90,90,90),(70,100,80)]))
        for i in range(int(w)): x=X*(i+.5)/int(w); d.ellipse([x-13,Y*.10,x+13,Y*.10+22],fill=(255,248,220))
    for i in range(1,int(w/1.5)): x=X*i/int(w/1.5); d.rectangle([x-3,0,x+3,Y],fill=(90,94,98))
    return image(k,im)
class B:
    def __init__(s,name,seed=1): s.n=name; s.bm=bmesh.new(); s.uv=s.bm.loops.layers.uv.new('src'); s.mats=[]; s.r=random.Random(seed); s.L=[]
    def mi(s,m):
        if m not in s.mats: s.mats.append(m)
        return s.mats.index(m)
    def quad(s,P,m,uv=((0,0),(1,0),(1,1),(0,1))):
        vs=[s.bm.verts.new(p) for p in P]; f=s.bm.faces.new(vs); f.material_index=s.mi(m)
        for l,u in zip(f.loops,uv): l[s.uv].uv=u
        return f
    def box(s,x0,x1,y0,y1,z0,z1,c,skip='',em=0,img=None,face=None,emcol=None):
        """y0 = street side. img goes onto `face` (f,b,l,r,t)"""
        m=mat(c,em if not img else 0,emcol=emcol) if c else None; A={'f':[(x0,y0,z0),(x1,y0,z0),(x1,y0,z1),(x0,y0,z1)],'b':[(x1,y1,z0),(x0,y1,z0),(x0,y1,z1),(x1,y1,z1)],'l':[(x0,y1,z0),(x0,y0,z0),(x0,y0,z1),(x0,y1,z1)],'r':[(x1,y0,z0),(x1,y1,z0),(x1,y1,z1),(x1,y0,z1)],'t':[(x0,y0,z1),(x1,y0,z1),(x1,y1,z1),(x0,y1,z1)]}
        for k,P in A.items():
            if k in skip: continue
            if img and k in (face or 'f'): s.quad(P,mat(None,em,img))
            elif m: s.quad(P,m)
    def cyl(s,p,r,h,c,n=10,ax='z',em=0,r2=None,cap=True,emcol=None):
        m=mat(c,em,emcol=emcol); r2=r if r2 is None else r2; a=[2*math.pi*i/n for i in range(n)]
        def P(t,q,z): u,v=math.cos(t)*q,math.sin(t)*q; return (p[0]+u,p[1]+v,p[2]+z) if ax=='z' else (p[0]+z,p[1]+u,p[2]+v) if ax=='x' else (p[0]+u,p[1]-z,p[2]+v)
        lo=[P(t,r,0) for t in a]; hi=[P(t,r2,h) for t in a]
        for i in range(n): k=(i+1)%n; f=s.quad([lo[i],lo[k],hi[k],hi[i]],m); f.smooth=True
        if cap:
            for ring in(hi,): 
                vs=[s.bm.verts.new(q) for q in ring]; f=s.bm.faces.new(vs); f.material_index=s.mi(m)
    def light(s,p,c,e,r=.15): s.L.append((p,c,e,r))
    # ---- parts
    def win(s,x,z,w,h,y,side='f',lit=None,frame='#dfe3e6',kind='home',sill=True):
        """a recessed window on the front (f) or back (b)"""
        lit=s.r.random()<.55 if lit is None else lit; k=kind if lit else ('curt' if s.r.random()<.35 else 'dark'); im=windows_img(k,s.r.randint(0,7)); sg=-1 if side=='f' else 1; t=.07
        P=[(x-w/2,y+sg*.02,z),(x+w/2,y+sg*.02,z),(x+w/2,y+sg*.02,z+h),(x-w/2,y+sg*.02,z+h)]; P=P if side=='f' else [P[1],P[0],P[3],P[2]]; s.quad(P,mat(None,2.6 if lit else 0,im)); a,b=sorted((y,y+sg*.10))
        for q in((x-w/2-t,x-w/2,z-t,z+h+t),(x+w/2,x+w/2+t,z-t,z+h+t),(x-w/2,x+w/2,z+h,z+h+t)): s.box(q[0],q[1],a,b,q[2],q[3],frame,skip='b' if side=='f' else 'f')
        a2,b2=sorted((y,y+sg*.05)); s.box(x-.025,x+.025,a2,b2,z,z+h,frame,skip='b' if side=='f' else 'f')
        if sill: a,b=sorted((y,y+sg*.20)); s.box(x-w/2-.12,x+w/2+.12,a,b,z-.14,z-t+.02,frame)
    def ac(s,x,y,z,rot=0):
        s.box(x-.45,x+.45,y-.18,y+.18,z+.08,z+.78,'#d9dcd8'); s.cyl((x-.12,y-.18,z+.43),.27,.03,'#8d9494',10,'y'); s.cyl((x-.12,y-.215,z+.43),.07,.02,'#5a6062',6,'y'); s.box(x-.38,x-.30,y-.18,y+.18,z,z+.08,'#666'); s.box(x+.30,x+.38,y-.18,y+.18,z,z+.08,'#666')
    def tank(s,x,y,z): s.cyl((x,y,z+.55),.62,1.15,'#e4e2d8',14); s.cyl((x,y,z+1.70),.62,.20,'#d2d0c6',14,r2=.12); [s.box(x+a-.05,x+a+.05,y+b-.05,y+b+.05,z,z+.6,'#7d8286') for a in(-.4,.4) for b in(-.4,.4)]
    def hut(s,x,y,z,c): s.box(x-.9,x+.9,y-.8,y+.8,z,z+1.7,c); s.box(x-1.0,x+1.0,y-.9,y+.9,z+1.7,z+1.82,'#6c7276'); s.box(x-.35,x+.35,y-.83,y-.78,z,z+1.45,'#5f7f8f')
    def duct(s,P,r=.13,c='#a9b0b2'):
        for a,b in zip(P[:-1],P[1:]): x0,x1=sorted((a[0],b[0])); y0,y1=sorted((a[1],b[1])); z0,z1=sorted((a[2],b[2])); s.box(x0-r,x1+r,y0-r,y1+r,z0-r,z1+r,c)
    def flatroof(s,x0,x1,y0,y1,z,wall,floor='#8b9087',h=.38,clutter=3):
        t=.16; s.box(x0,x1,y0,y1,z-.02,z,floor,skip='fblr'); 
        for q in((x0-.05,x1+.05,y0-.05,y0+t),(x0-.05,x1+.05,y1-t,y1+.05),(x0-.05,x0+t,y0+t,y1-t),(x1-t,x1+.05,y0+t,y1-t)): s.box(*q,z-.06,z+h,wall)
        w=x1-x0; it=['ac','ac','tank','hut','duct','plant','sol']; s.r.shuffle(it); n=0; sl=[(x0+w*(i+.5)/clutter) for i in range(clutter)]
        for i,x in enumerate(sl):
            k=it[i%len(it)]; y=s.r.uniform(y0+1.3,y1-1.3)
            if k=='ac': [s.ac(x+a,y+b,z) for a,b in((0,-.45),(0,.45))]
            elif k=='tank': s.tank(x,y+.4,z)
            elif k=='hut': s.hut(x,y1-1.2,z,wall)
            elif k=='duct': s.duct([(x-.8,y,z+.3),(x+.5,y,z+.3),(x+.5,y+1.0,z+.3)]); s.cyl((x-.8,y,z),.2,.85,'#b5bcbe',8); s.cyl((x-.8,y,z+.85),.34,.16,'#c4cacc',8,r2=.05)
            elif k=='plant':
                for a in(-.7,0,.7): s.box(x+a-.28,x+a+.28,y-.28,y+.28,z,z+.35,'#9a5f3c'); s.cyl((x+a,y,z+.3),.34,.55,s.r.choice(['#4f8a43','#6a9c3f','#3f7a4a']),7,r2=.08)
            else:
                for a in(-.65,.65): s.quad([(x+a-.58,y-.75,z+.22),(x+a+.58,y-.75,z+.22),(x+a+.58,y+.55,z+.80),(x+a-.58,y+.55,z+.80)],mat('#1f3a66')); [s.quad([(x+a-.58+.29*i-.012,y-.75,z+.235),(x+a-.58+.29*i+.012,y-.75,z+.235),(x+a-.58+.29*i+.012,y+.55,z+.815),(x+a-.58+.29*i-.012,y+.55,z+.815)],mat('#9fb4cc')) for i in range(5)]
    def gable(s,x0,x1,y0,y1,z,rise,c,axis='x',eave=.45,wall='#e9e2d2',rib=True):
        X0,X1,Y0,Y1=x0-eave,x1+eave,y0-eave,y1+eave; ym=(y0+y1)/2; k=rise/((y1-y0)/2); zl=z-eave*k; top=z+rise; dk='#%02x%02x%02x'%tuple(int(v*255*.72) for v in hx(c))
        for sg,yy in((-1,Y0),(1,Y1)):
            P=[(X0,yy,zl),(X1,yy,zl),(X1,ym,top),(X0,ym,top)]; P=P if sg<0 else [P[1],P[0],P[3],P[2]]; s.quad(P,mat(c)); s.box(X0,X1,*sorted((yy,yy-sg*.08)),zl-.14,zl+.02,dk)
            if rib:
                n=int((X1-X0)/.34); L=math.hypot(ym-yy,top-zl); 
                for i in range(n+1):
                    x=X0+(X1-X0)*i/n; r=.055; Q=[(x-r,yy,zl+.01),(x,yy,zl+.075),(x+r,yy,zl+.01)]; R=[(x-r,ym,top+.01),(x,ym,top+.075),(x+r,ym,top+.01)]
                    for a in(0,1): q=[Q[a],Q[a+1],R[a+1],R[a]]; s.quad(q if sg<0 else q[::-1],mat(c))
        for x in(x0,x1): vs=[(x,y0,z-.01),(x,y1,z-.01),(x,ym,top-.06)]; vs=vs if x==x1 else vs[::-1]; f=s.bm.faces.new([s.bm.verts.new(p) for p in vs]); f.material_index=s.mi(mat(wall))
        s.cyl((X0-.05,ym,top+.04),.13,X1-X0+.1,dk,8,'x')
    def awning(s,x0,x1,y,z,d,cs,drop=.55):
        n=max(4,int((x1-x0)/.42)); w=(x1-x0)/n
        for i in range(n): a,b=x0+i*w,x0+(i+1)*w; m=mat(cs[i%len(cs)]); s.quad([(a,y-d,z-drop),(b,y-d,z-drop),(b,y,z),(a,y,z)],m); s.quad([(a,y-d,z-drop-.20),(b,y-d,z-drop-.20),(b,y-d,z-drop),(a,y-d,z-drop)],m)
    def lantern(s,x,y,z,c='#d8281e',r=.20,h=.5): s.cyl((x,y,z),r*.7,h*.22,c,8,r2=r,em=5,cap=False,emcol='#ff5a30'); s.cyl((x,y,z+h*.22),r,h*.56,c,8,em=5,cap=False,emcol='#ff5a30'); s.cyl((x,y,z+h*.78),r,h*.22,c,8,r2=r*.7,em=5,emcol='#ff5a30'); s.cyl((x,y,z+h),r*.72,.06,'#1c1512',8); s.light((x,y-.35,z+.2),(1,.35,.15),14,.12)
    def noren(s,x0,x1,y,z,c,t,fg='#fff'):
        n=len(t); w=(x1-x0)/n
        for i,ch in enumerate(t): s.quad([(x0+i*w+.03,y,z-.62),(x0+(i+1)*w-.03,y,z-.62),(x0+(i+1)*w-.02,y,z),(x0+i*w+.02,y,z)],mat(None,.35,sign(ch,c,fg,.6,.66)))
    def vsign(s,x,y,z,t,bg,fg,w=.75,h=None,em=3.2,d=.18): h=h or .62*len(t)+.2; s.box(x-d/2,x+d/2,y-w,y,z,z+h,'#3a3f44',img=sign(t,bg,fg,w,h,vert=True),face='lr',em=em); s.box(x-d/2-.0,x+d/2,y-w-.02,y-w,z,z+h,bg,em=em*.7)
    def fsign(s,x,y,z,t,bg,fg,w,h,em=3.0,d=.16,sub=None,edge=None,stripe=None,face='f'): a=(y-d,y) if face=='f' else (y,y+d); s.box(x-w/2,x+w/2,*a,z,z+h,'#444a50',img=sign(t,bg,fg,w,h,sub=sub,edge=edge,stripe=stripe),face=face,em=em)
    def stairs(s,x0,x1,y0,y1,z0,z1,c='#8b9297'):
        n=max(4,int((z1-z0)/.26))
        for i in range(n): a=i/n; s.box(x0+(x1-x0)*a,x0+(x1-x0)*(a+1/n),y0,y1,z0+(z1-z0)*a,z0+(z1-z0)*(a+1/n)-.0,c,skip='')
        s.duct([(x0,y0,z0+.9),(x0,y0,z0+.95)],.03,c)
def shell(b,x0,x1,y0,y1,z1,c,z0=0): b.box(x0,x1,y0,y1,z0,z1,c,skip='t')
def storeys(b,w,d,n,c,win,fh=2.7,g=3.1,front='home',back=True,ww=1.35,wh=1.35,frame='#e6e8ea',band=None,lit=None):
    """walls of the upper floors with windows, front and back"""
    y0,y1=-d/2,d/2; z=g+fh*(n-1); shell(b,-w/2,w/2,y0,y1,z,c); k=max(1,int(w/(ww+.75)))
    for f in range(1,n):
        zz=g+fh*(f-1)
        if band: b.box(-w/2-.05,w/2+.05,y0-.06,y1+.06,zz-.10,zz+.10,band)
        for i in range(k):
            x=-w/2+w*(i+.5)/k; b.win(x,zz+.75,ww,wh,y0,'f',lit,frame,front)
            if back: b.win(x,zz+.75,ww*.8,wh*.85,y1,'b',lit,frame,front)
    return z
def groundfloor(b,w,d,kind,frame='#3d4247',h=2.35,dado='#6b6259'):
    y=-d/2; b.quad([(-w/2+.25,y-.02,.18),(w/2-.25,y-.02,.18),(w/2-.25,y-.02,.18+h),(-w/2+.25,y-.02,.18+h)],mat(None,3.4,shop_img(kind,w))); b.box(-w/2+.15,w/2-.15,y-.10,y,0,.18,dado); b.box(-w/2+.15,-w/2+.27,y-.10,y,.18,.2+h,frame); b.box(w/2-.27,w/2-.15,y-.10,y,.18,.2+h,frame); b.box(-w/2+.15,w/2-.15,y-.12,y,.18+h,.30+h,frame); b.light((0,y-1.0,1.9),(1,.82,.55),26*w/6,.5)
def crate(b,x,y,z,c,k=6):
    b.box(x-.36,x+.36,y-.28,y+.28,z,z+.26,'#b98a52'); [b.cyl((x-.24+.24*(i%3),y-.12+.24*(i//3),z+.20),.115,.17,c,6,r2=.05) for i in range(k)]
def backyard(b,w,d):
    y=d/2; b.ac(-w/2+1.0,y+.25,0); b.duct([(w/2-.8,y+.16,.2),(w/2-.8,y+.16,3.4)],.09); b.box(-.5,.4,y,y+.06,0,2.05,'#7d8c92'); b.box(-.7,.6,y,y+.5,2.25,2.32,'#8a9296'); b.box(w/2-1.9,w/2-1.2,y+.05,y+.6,0,.95,'#3f6f8f'); b.box(w/2-1.95,w/2-1.15,y+.02,y+.64,.95,1.02,'#2f5670')
D={}
def reg(f): D[f.__name__]=f; return f
@reg
def ramen():
    b=B('ramen',3); w,d=6,6; z=storeys(b,w,d,2,'#e9d9b8',0,front='home',band='#8a3b22'); groundfloor(b,w,d,'ramen','#5b2f1c',dado='#4a2a1a'); b.flatroof(-3,3,-3,3,z,'#8a3b22',clutter=2); b.awning(-2.9,2.9,-3,3.05,1.1,['#c9271d','#c9271d']); b.noren(-1.8,1.8,-3.18,2.4,'#b8201a','ラーメン'); b.fsign(0,-3,3.15,'らーめん 豪雨','#d8261c','#ffe9a8',5.4,1.0,sub='深夜三時まで'); [b.lantern(x,-3.75,1.75) for x in(-2.5,2.5)]; b.vsign(2.75,-3.05,3.3,'中華そば','#fff4d8','#c4201a'); b.duct([(1.6,3.2,2.6),(1.6,3.2,z+1.2)],.2,'#b9c0c2'); backyard(b,w,d); return b,(w,d)
@reg
def konbini():
    b=B('konbini',5); w,d=12,6; shell(b,-6,6,-3,3,3.5,'#f1f3f2'); groundfloor(b,w,d,'conv','#d9dee0'); b.flatroof(-6,6,-3,3,3.5,'#f1f3f2',clutter=4,floor='#a7aca6'); b.box(-6.06,6.06,-3.25,-2.9,2.72,3.75,'#fff',img=sign('ニコマート','#ffffff','#1f7fd0',12.1,1.03,stripe=['#ff8a1f','#1f9f5a','#1f7fd0']),em=3.6); b.fsign(-4.4,3.05,2.4,'ニコマート','#ffffff','#1f7fd0',2.6,.7,face='b'); b.box(-5.6,-4.9,-3.75,-3.2,0,1.15,'#cfd5d8'); b.box(-5.55,-4.95,-3.77,-3.75,.3,1.0,'#3f8f5f'); b.box(-4.75,-4.05,-3.75,-3.2,0,1.15,'#cfd5d8'); b.box(-4.7,-4.1,-3.77,-3.75,.3,1.0,'#c84f3f'); backyard(b,w,d); return b,(w,d)
@reg
def drug():
    b=B('drug',8); w,d=9,6; z=storeys(b,w,d,2,'#f4f1e6',0,front='office',band='#f2c21a'); groundfloor(b,w,d,'drug','#d8d8d8'); b.flatroof(-4.5,4.5,-3,3,z,'#f2c21a',clutter=3); b.fsign(0,-3,3.0,'くすりのゲンキ','#ffd21a','#d8201c',8.8,1.25,em=3.4); b.vsign(4.3,-3.05,4.4,'薬','#e02020','#ffffff',.95,1.0); [crate(b,x,-3.55,0,c,6) for x,c in((-3.6,'#fff'),(-2.8,'#7fd0f0'),(-2.0,'#f79ab8'))]; backyard(b,w,d); return b,(w,d)
@reg
def yaoya():
    b=B('yaoya',4); w,d=6,6; shell(b,-3,3,-3,3,4.9,'#d8c7a2'); groundfloor(b,w,d,'veg','#7a5534'); b.gable(-3,3,-3,3,4.9,1.5,'#4d5a66',wall='#d8c7a2'); b.win(-1.3,3.5,1.5,1.0,-3,'f',True); b.win(1.3,3.5,1.5,1.0,-3,'f',False); b.win(0,3.3,1.5,1.0,3,'b',True); b.awning(-3,3,-3,3.05,1.5,['#2f8f4a','#f4f1e4']); b.fsign(0,-3,2.95,'八百屋 まるみ','#f6ecd0','#2f6f3a',4.6,.62,em=1.6,d=.1)
    for i,c in enumerate(['#e8502c','#5aa43a','#f0c030','#7f4a9a','#f08a2c','#9ccc50','#e8502c']): crate(b,-2.55+i*.85,-3.65,.35,c)
    b.box(-2.95,2.95,-3.95,-3.35,0,.35,'#8a6a42'); b.light((0,-3.6,2.1),(1,.85,.55),30,.3); backyard(b,w,d); return b,(w,d)
@reg
def cafe():
    b=B('cafe',6); w,d=6,6; z=storeys(b,w,d,2,'#9a4f38',0,front='home',ww=1.1,wh=1.55,frame='#f0e4cc',band='#6f3524'); groundfloor(b,w,d,'cafe','#3a2418',dado='#3a2418')
    for zz in np.arange(3.3,z,.24): b.box(-3.02,3.02,-3.015,-3.0,zz,zz+.03,'#b8705a',skip='lrb')
    b.flatroof(-3,3,-3,3,z,'#6f3524',clutter=2); b.awning(-2.9,2.9,-3,2.95,.95,['#2f4f3f','#e8dcc0']); b.fsign(0,-3,3.0,'カフェ 雨やどり','#2a1a12','#ffd890',4.4,.6,em=2.4); b.cyl((-2.2,-3.5,0),.28,.4,'#8a5a3a',8); b.cyl((-2.2,-3.5,.35),.42,.9,'#4a7f42',8,r2=.1); b.box(1.5,2.2,-3.7,-3.6,0,1.0,'#2a1a12',img=sign('本日のケーキ','#26332c','#fff',.7,1.0,vert=True)); backyard(b,w,d); return b,(w,d)
@reg
def izakaya():
    b=B('izakaya',7); w,d=6,6; shell(b,-3,3,-3,3,4.9,'#5a3a26'); groundfloor(b,w,d,'izakaya','#2c1a10',dado='#2c1a10'); [b.box(x-.06,x+.06,-3.05,-3,2.9,4.9,'#2c1a10') for x in(-2.9,-1,1,2.9)]; b.win(-1.9,3.55,1.3,.95,-3,'f',True,frame='#2c1a10'); b.win(1.9,3.55,1.3,.95,-3,'f',True,frame='#2c1a10'); b.win(0,3.4,1.5,1.0,3,'b',True,frame='#2c1a10'); b.gable(-3,3,-3,3,4.9,1.4,'#3a3f47',wall='#5a3a26'); b.noren(-1.9,1.9,-3.16,2.45,'#1f3a6a','いざかや'); [b.lantern(x,-3.55,2.35,r=.22,h=.58) for x in(-2.7,-1.6,-.5,.5,1.6,2.7)]; b.fsign(0,-3,3.02,'酒処 びしょぬれ','#f4e4c0','#7a1a14',4.0,.5,em=1.8,d=.1); b.vsign(-2.8,-3.05,3.2,'生ビール','#ffd040','#8a2a10'); b.box(2.2,2.9,-3.5,-3.1,0,.7,'#e8b020'); b.box(2.2,2.9,-3.5,-3.1,.7,1.0,'#e8b020'); backyard(b,w,d); return b,(w,d)
@reg
def honya():
    b=B('honya',9); w,d=6,6; z=storeys(b,w,d,3,'#c8ccc4',0,front='home',band='#9aa29a'); groundfloor(b,w,d,'book','#4d5a50'); b.flatroof(-3,3,-3,3,z,'#a9b0a8',clutter=2); b.awning(-2.9,2.9,-3,3.0,.9,['#2f5f8f']); b.fsign(0,-3,3.02,'雨読書店','#f7f2e2','#2f4f7f',4.6,.72,em=2.2); b.vsign(2.8,-3.05,3.4,'本','#2f6fb0','#fff',.8,.9); [b.box(x-.45,x+.45,-3.75,-3.3,0,.75,'#8a6a42') for x in(-1.6,1.6)]; backyard(b,w,d); return b,(w,d)
@reg
def cleaning():
    b=B('cleaning',10); w,d=6,6; z=storeys(b,w,d,2,'#dfe8ec',0,front='home',band='#5fb0d8'); groundfloor(b,w,d,'clean','#e8eef0'); b.flatroof(-3,3,-3,3,z,'#5fb0d8',clutter=2); b.awning(-2.9,2.9,-3,3.0,.9,['#5fb0d8','#ffffff']); b.fsign(0,-3,3.02,'クリーニング','#1f8fd0','#ffffff',5.2,.85,sub='雨の日 全品半乾き'); backyard(b,w,d); return b,(w,d)
@reg
def karaoke():
    b=B('karaoke',11); w,d=6,6; n=5; z=storeys(b,w,d,n,'#3a2f52',0,front='home',frame='#ff5fb0',band='#241c38',ww=1.2,wh=1.1); groundfloor(b,w,d,'pach','#ff5fb0',dado='#241c38'); b.flatroof(-3,3,-3,3,z,'#241c38',clutter=2); b.fsign(0,-3,3.0,'カラオケ','#ff2f8f','#ffffff',5.6,1.1,em=4.5); b.vsign(-2.9,-3.05,4.6,'歌うだけ歌え','#2fd8ff','#1a1040',.95,5.2,em=4.2); b.box(-2.6,2.6,-2.6,-2.45,z+.5,z+2.5,'#222',img=sign('カラオケ 夜どおし','#ffe02f','#e0208f',5.2,2.0),face='f',em=4.0); [b.box(x-.06,x+.06,-2.45,-2.1,z,z+2.3,'#555') for x in(-2.2,0,2.2)]; [b.cyl((-3+.4*i,-3.14,2.9),.06,.05,'#fff2a0',6,'y',em=9) for i in range(16)]; backyard(b,w,d); return b,(w,d)
@reg
def zakkyo():
    b=B('zakkyo',12); w,d=6,6; z=storeys(b,w,d,4,'#b9b2a4',0,front='office',band='#8f897c'); groundfloor(b,w,d,'plain','#555'); b.flatroof(-3,3,-3,3,z,'#a39c8e',clutter=2)
    for i,(t,bg,fg) in enumerate([('歯科','#2f9f6f','#fff'),('囲碁','#f4ecd4','#3a2a1a'),('質','#ffd21a','#c0201a')]): b.vsign(2.85,-3.05,3.3+i*2.6,t,bg,fg,.85,1.9)
    b.fsign(0,-3,2.95,'こうもりビル','#e8e4d8','#444',3.0,.5,em=1.2); [b.ac(x,3.35,3.3+k*2.7) for k in range(3) for x in(-2.1,)]; b.duct([(2.7,3.15,.2),(2.7,3.15,z)],.08); backyard(b,w,d); return b,(w,d)
@reg
def zakkyo2():
    b=B('zakkyo2',13); w,d=9,6; z=storeys(b,w,d,4,'#8fa3a8',0,front='office',band='#6f8388',ww=1.6); groundfloor(b,w,d,'cafe','#40484c'); b.flatroof(-4.5,4.5,-3,3,z,'#7f9398',clutter=3); b.fsign(-1.2,-3,3.0,'英会話 レインボー','#2f5fd0','#fff',5.8,.9,em=3.0); b.vsign(4.35,-3.05,3.4,'まんが喫茶','#e8502c','#fff',.95,4.0); b.box(-3.6,1.6,-2.3,-2.15,z+.6,z+2.6,'#222',img=sign('傘、持った？','#1f4f9f','#ffffff',5.2,2.0,sub='あめかぜ天気予報'),face='f',em=3.0); [b.box(x-.07,x+.07,-2.15,-1.8,z,z+2.4,'#555') for x in(-3.2,-1,1.2)]
    for k in range(3): b.box(2.4,4.2,3,3.9,3.1+2.7*k,3.2+2.7*k,'#6b767a'); b.box(2.4,4.2,3.86,3.9,3.2+2.7*k,4.1+2.7*k,'#8a969a')
    backyard(b,w,d); return b,(w,d)
@reg
def office():
    b=B('office',14); w,d=12,6; n=5; g,fh=3.4,2.5; z=g+fh*(n-1); shell(b,-6,6,-3,3,z,'#c9d3d8'); groundfloor(b,w,d,'koban','#8fa0a8',h=2.7); b.fsign(0,-3,3.02,'株式会社 どしゃぶり商事','#e8eef0','#2f4f6f',7.0,.5,em=1.2,d=.08)
    for f in range(1,n):
        zz=g+fh*(f-1)
        for sd,y in(('f',-3),('b',3)):
            for i in range(8): b.win(-6+12*(i+.5)/8,zz+.45,1.36,1.6,y,sd,None,'#8a98a0','office',False)
    [b.box(x-.10,x+.10,-3.22,-3,3.3,z,'#aeb9be') for x in np.linspace(-6,6,9)]; [b.box(x-.10,x+.10,3,3.16,3.3,z,'#aeb9be') for x in np.linspace(-6,6,9)]; b.flatroof(-6,6,-3,3,z,'#c9d3d8',clutter=5); return b,(w,d)
@reg
def office2():
    b=B('office2',15); w,d=9,6; n=6; g,fh=3.2,2.4; z=g+fh*(n-1); shell(b,-4.5,4.5,-3,3,z,'#4a6478'); groundfloor(b,w,d,'cafe','#33444f',h=2.6)
    for f in range(1,n):
        zz=g+fh*(f-1); lit=b.r.random()<.6
        for sd,y in(('f',-3),('b',3)): [b.win(-4.5+9*(i+.5)/6,zz+.25,1.42,1.95,y,sd,b.r.random()<(.8 if lit else .2),'#2f414c','office',False) for i in range(6)]
        b.box(-4.56,4.56,-3.1,3.1,zz-.08,zz+.10,'#2f414c')
    b.flatroof(-4.5,4.5,-3,3,z,'#3a5262',clutter=3); b.fsign(0,-3,z-.55,'低気圧生命','#1f3f8f','#fff',4.4,.75,em=3.4); return b,(w,d)
@reg
def mansion():
    b=B('mansion',16); w,d=12,6; n=4; z=storeys(b,w,d,n,'#e2d3bd',0,fh=2.65,g=2.9,front='home',ww=1.7,wh=1.75,back=True); [b.win(x,.7,1.5,1.3,-3,'f') for x in(-4.6,-1.7,4.4)]; b.box(.7,2.4,-3.06,-3,0,2.3,'#7a4f36'); b.light((1.5,-3.6,2.4),(1,.8,.5),14)
    for f in range(1,n):
        zz=2.9+2.65*(f-1); b.box(-5.95,5.95,-4.0,-3,zz-.06,zz+.08,'#cdbda6'); b.box(-5.95,5.95,-4.0,-3.92,zz+.08,zz+.95,'#f0e6d6'); b.box(-5.95,5.95,-4.03,-3.90,zz+.95,zz+1.03,'#8a7f70')
        for x in(-5.95,-3.0,0,3.0,5.85): b.box(x,x+.10,-3.95,-3,zz,zz+2.5,'#d8cab4')
        for i in range(4):
            if b.r.random()<.6:
                x=-4.5+3*i; [b.box(x-1+.42*k,x-1+.42*k+.34,-3.55,-3.52,zz+1.05,zz+1.85,b.r.choice(['#f4f4f4','#e8604f','#5f8fd0','#f0c850','#7fbf8f'])) for k in range(5)]
    b.flatroof(-6,6,-3,3,z,'#cdbda6',clutter=4); return b,(w,d)
@reg
def apato():
    b=B('apato',17); w,d=9,6; shell(b,-4.5,4.5,-2.4,3,5.2,'#e8dcc0')
    for f in(0,1):
        z=f*2.55
        for i in range(3): x=-2.6+2.7*i; b.box(x-.42,x+.42,-2.46,-2.4,z+.1,z+2.05,['#5f8f9f','#9f6f4f','#6f8f5f'][i]); b.win(x+1.2,z+1.0,.8,.85,-2.4,'f'); b.win(x+.4,z+.8,1.5,1.2,3,'b')
    b.box(-4.5,4.5,-3.3,-2.4,2.42,2.55,'#8b9297'); b.box(-4.5,4.5,-3.3,-3.24,3.40,3.47,'#8b9297'); [b.box(x,x+.05,-3.3,-3.25,2.55,3.45,'#8b9297') for x in np.arange(-4.5,4.5,.3)]; [b.box(x,x+.1,-3.3,-3.2,0,5.0,'#7a8186') for x in(-4.5,-1.4,1.6,4.4)]; b.stairs(4.4,1.7,-3.95,-3.32,0,2.5); b.gable(-4.5,4.5,-3.0,3,5.2,1.1,'#b0553a',eave=.35,wall='#e8dcc0',rib=False); b.fsign(-3.0,-2.4,4.35,'あまぐも荘','#fff','#5a4a3a',1.8,.42,em=.6,d=.05); return b,(w,d)
@reg
def ie():
    b=B('ie',18); w,d=6,6; x0,x1,y0,y1=-2.6,2.6,-1.9,2.7; shell(b,x0,x1,y0,y1,5.0,'#efe6d4'); b.box(x0-.02,x1+.02,y0-.02,y1+.02,0,.9,'#8a7560'); b.gable(x0,x1,y0,y1,5.0,1.5,'#3f5f86',wall='#efe6d4'); b.win(-1.2,3.2,1.5,1.2,y0,'f'); b.win(1.2,3.2,1.5,1.2,y0,'f'); b.win(-1.2,1.0,1.7,1.4,y0,'f',True); b.win(-1.2,3.2,1.4,1.1,y1,'b'); b.win(1.2,3.2,1.4,1.1,y1,'b'); b.win(1.0,1.0,1.2,1.1,y1,'b')
    b.box(.7,1.7,y0-.06,y0,0,2.05,'#6a4630'); b.box(.3,2.1,y0-.9,y0,2.25,2.36,'#3f5f86'); b.light((1.2,y0-.5,2.1),(1,.78,.45),16); [b.box(a,c,-2.95,-2.80,0,1.05,'#b9b0a0') for a,c in((-2.95,.55),(1.85,2.95))]; [b.box(a,a+.15,-2.95,2.9,0,1.05,'#b9b0a0') for a in(-2.95,2.8)]; b.box(-2.95,2.95,2.8,2.95,0,1.05,'#b9b0a0'); [b.cyl((x,-2.45,0),.34,.8,c,7,r2=.12) for x,c in((-2.4,'#4a7f42'),(-1.7,'#5f8f3f'),(-1.0,'#3f7048'),(-.3,'#5f8f3f'))]; return b,(w,d)
@reg
def ie2():
    b=B('ie2',19); w,d=6,6; shell(b,-2.7,2.7,-1.6,2.7,5.3,'#f2f2ee'); b.box(-2.7,.2,-2.7,-1.6,2.6,5.0,'#5a4a3e'); b.win(-1.25,3.25,1.9,1.2,-2.7,'f',True,'#333'); b.win(1.4,3.3,1.3,1.4,-1.6,'f',None,'#333'); b.win(-1.0,3.2,1.4,1.1,2.7,'b'); b.win(1.2,3.2,1.4,1.1,2.7,'b'); b.win(0,.9,1.6,1.1,2.7,'b'); b.flatroof(-2.7,2.7,-1.6,2.7,5.3,'#d8d8d2',clutter=2,h=.22); b.box(-2.7,.2,-2.7,-1.6,5.0,5.08,'#8a8a84'); b.box(1.0,2.0,-1.66,-1.6,0,2.1,'#7a4f30'); b.light((1.5,-2.2,2.2),(1,.8,.5),14)
    b.box(-2.3,-.5,-2.6,1.2,.25,.75,'#c0392b'); b.box(-2.15,-.65,-1.9,.6,.75,1.25,'#27303a'); [b.cyl((x,y,.28),.28,.12,'#1a1a1a',8,'x') for x in(-2.4,-.52) for y in(-1.8,.4)]; b.cyl((2.3,-2.4,0),.10,1.2,'#6a4a30',6); b.cyl((2.3,-2.4,.9),.7,1.5,'#4f8f45',8,r2=.2); return b,(w,d)
@reg
def sento():
    b=B('sento',20); w,d=12,6; shell(b,-6,6,-2.4,3,3.9,'#ece0c6'); b.box(-6.02,6.02,-2.42,3.02,0,1.0,'#6a4a32'); b.gable(-6,6,-2.4,3,3.9,1.8,'#41505f',wall='#ece0c6'); shell(b,-1.8,1.8,-3,-2.4,3.0,'#ece0c6'); b.box(-2.3,2.3,-3.6,-2.0,3.0,3.15,'#41505f'); b.gable(-1.9,1.9,-3.0,-1.2,3.1,1.1,'#41505f',wall='#ece0c6'); b.noren(-1.6,1.6,-3.1,2.7,'#1f4f9f','ゆゆ'); b.quad([(-1.6,-3.02,.1),(1.6,-3.02,.1),(1.6,-3.02,2.6),(-1.6,-3.02,2.6)],mat(None,3.0,shop_img('bath',3))); b.light((0,-3.9,2.2),(1,.78,.42),30,.4); [b.win(x,1.6,1.6,1.1,-2.4,'f',True) for x in(-4.6,-3,3,4.6)]; [b.win(x,2.0,1.6,.9,3,'b',True) for x in(-4,-1.4,1.4,4)]; b.cyl((4.6,1.6,3.5),.52,6.2,'#c8b8a0',12,r2=.38); b.cyl((4.6,1.6,9.0),.46,.4,'#a8483a',12); b.fsign(-3.6,-2.4,3.0,'雨の湯','#1f4f9f','#fff',2.6,.75,em=2.4); return b,(w,d)
@reg
def koban():
    b=B('koban',21); w,d=6,6; shell(b,-2.6,2.6,-2.4,2.6,3.3,'#eef0ee'); groundfloor(b,5.2,4.8,'koban','#7f8f98'); b.flatroof(-2.6,2.6,-2.4,2.6,3.3,'#2f4f8f',clutter=1); b.fsign(0,-2.45,2.75,'交番','#f4f6f6','#1f3f7f',3.0,.62,em=2.4,sub='KOBAN'); b.cyl((0,-2.55,3.75),.20,.38,'#e02418',10,em=10); b.light((0,-3.1,3.9),(1,.12,.06),18); b.win(-1.2,1.2,1.2,1.0,2.6,'b'); b.win(1.2,1.2,1.2,1.0,2.6,'b'); return b,(w,d)
@reg
def pachinko():
    b=B('pachinko',22); w,d=12,6; shell(b,-6,6,-3,3,6.4,'#3a2050'); groundfloor(b,w,d,'pach','#ffd23a',dado='#2a1440',h=2.5); b.fsign(0,-3,3.1,'パーラー 大雨','#e0186f','#fff36a',11.4,1.9,em=4.6,edge='#ffe02f'); [b.box(x-.10,x+.10,-3.35,-3.05,5.2,7.2,c,em=5) for x,c in zip(np.linspace(-5.6,5.6,15),['#ff2f8f','#2fd8ff','#ffe02f']*5)]; b.flatroof(-6,6,-3,3,6.4,'#5a3478',clutter=4); [b.cyl((-5.8+.4*i,-3.24,3.02),.07,.05,'#fff2a0',6,'y',em=9) for i in range(30)]; [b.cyl((-5.8+.4*i,-3.24,5.08),.07,.05,'#fff2a0',6,'y',em=9) for i in range(30)]; b.light((0,-4.4,3.0),(1,.25,.65),70,.8); [b.win(x,3.4,1.4,1.1,3,'b',False) for x in(-4,0,4)]; backyard(b,w,d); return b,(w,d)
@reg
def stand():
    b=B('stand',23); w,d=12,6; shell(b,-6,-1.2,.2,3,3.2,'#f0f2f2'); b.quad([(-5.7,.18,.3),(-1.5,.18,.3),(-1.5,.18,2.5),(-5.7,.18,2.5)],mat(None,3.0,shop_img('koban',4))); b.flatroof(-6,-1.2,.2,3,3.2,'#e8502c',clutter=1); b.box(-5.6,6,-3,2.6,4.2,4.75,'#f4f4f2'); b.box(-5.62,6.02,-3.03,2.63,4.3,4.62,'#e8502c',img=sign('ガソリン 横なぐり石油','#e8502c','#fff',11.6,.45),em=3.0); b.box(-5.5,5.9,-2.9,2.5,4.16,4.2,'#ffffff',em=2.2); b.box(-5.4,5.8,-2.8,2.4,4.75,4.77,'#a8aca8')
    for x in(0,4.4): b.box(x-.15,x+.15,-.4,-.1,0,4.2,'#d8dcdc'); b.box(x-1.0,x+1.0,-.7,.3,0,.16,'#c8c4b8'); b.box(x-.75,x-.25,-.5,.05,.16,1.7,'#e8502c'); b.box(x+.25,x+.75,-.5,.05,.16,1.7,'#2f6fb0'); b.light((x,-.9,3.6),(1,.96,.86),40,.5)
    return b,(w,d)
@reg
def hanaya():
    b=B('hanaya',24); w,d=6,6; z=storeys(b,w,d,2,'#dfe6d2',0,front='home',band='#7f9f6f'); groundfloor(b,w,d,'flower','#f4f4ee'); b.flatroof(-3,3,-3,3,z,'#a8bf98',clutter=2); b.awning(-2.9,2.9,-3,3.0,1.2,['#f08fae','#ffffff']); b.fsign(0,-3,3.02,'花 あじさい','#ffffff','#7f4faf',4.4,.72,em=2.2)
    for i in range(9): x=-2.5+.62*i; c=['#f2688c','#ffd34d','#ffffff','#b46ad0','#ff8f4d','#6f8fe0'][i%6]; b.cyl((x,-3.6-.35*(i%2),0),.17,.42,'#9fb4bc',7,r2=.21); [b.cyl((x+dx,-3.6-.35*(i%2)+dy,.55),.11,.16,c,6,r2=.06) for dx,dy in((0,0),(.13,.05),(-.1,.1),(.02,-.13))]; b.cyl((x,-3.6-.35*(i%2),.40),.20,.2,'#4f8f45',6,r2=.16)
    backyard(b,w,d); return b,(w,d)
@reg
def kasaya(): # the only umbrella shop in town. closed.
    b=B('kasaya',25); w,d=6,6; z=storeys(b,w,d,2,'#c9d0d4',0,front='home',lit=False,band='#6f8fa8'); b.flatroof(-3,3,-3,3,z,'#9fb0ba',clutter=2)
    for i in range(16): zz=.05+.17*i; b.box(-2.7,2.7,-3.03,-3.0,zz,zz+.14,'#a9b4ba' if i%2 else '#98a4aa',skip='lrb')
    b.box(-2.9,2.9,-3.12,-2.98,2.75,3.0,'#7f8c94'); b.fsign(0,-3,3.02,'傘専門店 アンブレラ','#2f6fa8','#fff',5.4,.80,em=.0); b.box(-.75,.75,-3.06,-3.03,1.15,1.85,'#fff',img=sign('本日休業','#fffef4','#d0201a',1.5,.7),em=0); b.cyl((-2.4,-3.45,0),.3,.55,'#6f7f88',8); backyard(b,w,d); return b,(w,d)
@reg
def koji():
    b=B('koji',26); w,d=12,6; [b.box(x,x+1.18,-2.98,-2.92,0,2.0,'#f4f4f0' if i%2 else '#f0a020') for i,x in enumerate(np.arange(-6,5.9,1.2))]; [b.box(x,x+1.18,2.92,2.98,0,2.0,'#f4f4f0') for x in np.arange(-6,5.9,1.2)]; [b.box(s-.03,s+.03,-2.95,2.95,0,2.0,'#e8e8e4') for s in(-5.95,5.95)]; b.fsign(0,-2.98,.6,'ご迷惑をおかけします','#f0c020','#1a1a1a',4.2,.8,em=.4,d=.05)
    n=3
    for f in range(n+1): z=.1+2.4*f; [b.box(x-.13,x+.13,y-.13,y+.13,z-2.3 if f else 0,z,'#b8483a') for x in(-4,-1,2) for y in(-1.4,1.9)] if f else None; f and (b.box(-4.2,2.2,-1.6,2.1,z-.12,z+.04,'#a8a49a' if f<n else '#8a867c'))
    [b.box(x,x+.07,-2.0,-1.93,0,7.6,'#c8ccd0') for x in np.arange(-4.4,2.6,1.4)]; [b.box(-4.5,2.6,-2.02,-1.92,z,z+.07,'#c8ccd0') for z in(1.9,4.3,6.7)]; b.box(3.9,4.5,.4,1.0,0,9.4,'#f0b020'); b.box(-3.5,5.4,.58,.82,9.4,9.8,'#f0b020'); b.box(4.6,5.5,.35,1.05,8.6,9.5,'#6a6a66'); b.box(-2.62,-2.58,.68,.72,6.0,9.4,'#333'); b.light((-1,-2.4,3.6),(1,.85,.6),30,.3); b.box(3.0,5.2,-2.2,-1.0,0,.9,'#c8a878'); return b,(w,d)
def bake(name):
    b,(w,d)=D[name](); bm=b.bm; bmesh.ops.recalc_face_normals(bm,faces=[]); bm.normal_update(); bv=BVHTree.FromBMesh(bm); rs=np.random.RandomState(1); H=[Vector(v/np.linalg.norm(v)) for v in rs.normal(size=(40,3))]; dead=[]
    for f in bm.faces: # nobody will ever see a face that no light can leave
        n=f.normal; c=f.calc_center_median(); pts=[c+n*.012]+[c.lerp(v.co,.8)+n*.012 for v in f.verts]
        if n.z<-.95 and c.z<.3: dead.append(f); continue
        if not any(bv.ray_cast(p,h)[0] is None for p in pts for h in H if h.dot(n)>.05 and h.z>-.2): dead.append(f)
    bmesh.ops.delete(bm,geom=dead,context='FACES'); me=bpy.data.meshes.new(name); [me.materials.append(m) for m in b.mats]; bm.to_mesh(me); ob=bpy.data.objects.new(name,me); sc.collection.objects.link(ob); bpy.context.view_layer.objects.active=ob; ob.select_set(True)
    uv=me.uv_layers.new(name='bake'); me.uv_layers.active=uv; uv.active_render=False; me.uv_layers['src'].active_render=True; bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=1.15,island_margin=.0,area_weight=0,scale_to_bounds=False)
    bpy.ops.object.mode_set(mode='OBJECT'); ul=me.uv_layers['bake'].data # the back and the sides need less detail than the street side and the roof
    for p in me.polygons:
        k=1.0 if p.normal.y<-.3 else .8 if p.normal.z>.5 else .42; mi=me.materials[p.material_index]; k*=1.6 if any(n.type=='TEX_IMAGE' and n.name!='BAKE' for n in mi.node_tree.nodes) and p.normal.y<-.3 else 1; c=sum((ul[i].uv for i in p.loop_indices),Vector((0,0)))/len(p.loop_indices)
        for i in p.loop_indices: ul[i].uv=c+(ul[i].uv-c)*k
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.pack_islands(margin_method='ADD',margin=.0022,rotate=True); bpy.ops.object.mode_set(mode='OBJECT')
    sz=768 if w>6.5 else 640; res={}; lights=[]
    for p,c,e,r in b.L: l=bpy.data.lights.new('l','POINT'); l.energy=e; l.color=c; l.shadow_soft_size=r; o=bpy.data.objects.new('l',l); o.location=p; sc.collection.objects.link(o); lights.append(o)
    # a wet street in front, so that light bounces
    gm=bpy.data.meshes.new('g'); gm.from_pydata([(-20,-20,-.01),(20,-20,-.01),(20,20,-.01),(-20,20,-.01)],[],[(0,1,2,3)]); gm.materials.append(mat('#6a7078')); go=bpy.data.objects.new('g',gm); sc.collection.objects.link(go)
    ob.select_set(True); bpy.context.view_layer.objects.active=ob
    for ps in('a','e'):
        im=bpy.data.images.new(ps,sz,sz,float_buffer=True); 
        for m in b.mats: n=m.node_tree.nodes; n['BAKE'].image=im; n.active=n['BAKE']; n['Principled BSDF'].inputs['Emission Strength'].default_value=m['em'] if ps=='e' else 0
        for o in lights: o.hide_render=ps=='a'
        BG.inputs[1].default_value=1.0 if ps=='a' else 0; BG.inputs[0].default_value=(1,1,1,1); sc.render.bake.use_selected_to_active=False; bpy.ops.object.bake(type='COMBINED',pass_filter={'DIRECT','INDIRECT','DIFFUSE','EMIT'},margin=3,use_clear=True); px=np.empty(sz*sz*4,'f4'); im.pixels.foreach_get(px); px=px.reshape(sz,sz,4)[::-1,:,:3]; bpy.data.images.remove(im)
        px=np.clip(px,0,None)*(1 if ps=='a' else .30); q=np.clip(px,0,1)**(1/2.2); I=Image.fromarray((q*255).astype('u1')); I=I.filter(ImageFilter.MedianFilter(3)) if ps=='e' and False else I; (I if ps=='a' else I.resize((sz//2,)*2,Image.LANCZOS)).save(f'{OUT}/{name}_{ps}.webp',quality=84 if ps=='a' else 80,method=6); res[ps]=I
    me.calc_loop_triangles(); ul=me.uv_layers['bake'].data; P=np.array([v.co[:] for v in me.vertices]); cn=np.array([l.vector[:] for l in me.corner_normals]); key={}; V=[];N=[];U=[];I=[]
    for t in me.loop_triangles:
        for v,l in zip(t.vertices,t.loops):
            u=ul[l].uv; k=(tuple(np.round(P[v],3)),tuple(np.round(cn[l],2)),round(u[0],4),round(u[1],4))
            if k not in key: key[k]=len(V); V.append((P[v][0],P[v][2],-P[v][1])); N.append((cn[l][0],cn[l][2],-cn[l][1])); U.append((u[0],1-u[1]))
            I.append(key[k])
    V=np.array(V);N=np.array(N);U=np.array(U); em=res['e'].resize((64,64)); lo=V.min(0); s=float((V.max(0)-lo).max()/65535); buf=bytearray()
    def put(a):
        while len(buf)%4: buf.append(0)
        o=len(buf); buf.extend(a.tobytes()); return [o,a.size]
    # light on the pavement: the lamps plus the glowing faces, summed on a coarse grid for the game's light map
    glow=[]
    for p,c,e,r in b.L: glow.append([round(p[0],2),round(-p[1],2),*[round(x*e/20,3) for x in c],2.6])
    for f in me.polygons:
        m=me.materials[f.material_index]
        if m['em']>1.5 and f.area>.5 and abs(f.normal.y)>.5 and f.center.z<9:
            nd=[n for n in m.node_tree.nodes if n.type=='TEX_IMAGE' and n.name!='BAKE']; c=np.array(nd[0].image.pixels[:]).reshape(-1,4)[:,:3].mean(0) if nd else np.array(m.node_tree.nodes['Principled BSDF'].inputs['Emission Color'].default_value[:3]); k=m['em']*f.area*.035/(1+f.center.z*.25); sg=1 if f.normal.y<0 else -1; glow.append([round(f.center.x,2),round(-f.center.y+sg*1.1,2),*[round(float(x)*k,3) for x in c],round(1.6+f.center.z*.35,2)])
    glow.sort(key=lambda g:-sum(g[2:5])); json.dump(dict(name=name,w=w,d=d,h=round(float(V[:,1].max()),2),nv=len(V),nt=len(I)//3,lo=lo.round(4).tolist(),sc=s,pos=put(np.round((V-lo)/s).astype('<u2')),nrm=put(np.round(N*127).astype('i1')),uv=put(np.round(np.clip(U,0,1)*65535).astype('<u2')),idx=put(np.array(I).astype('<u2')),glow=glow[:14],bin=base64.b64encode(bytes(buf)).decode()),open(f'{OUT}/{name}.json','w'),separators=(',',':')); print(name,len(I)//3,'tri',len(V),'vert','cut',len(dead),flush=True)
    for o in [ob,go]+lights: bpy.data.objects.remove(o)
if __name__=='__main__':
    for n in D:
        if ONLY is None or n in ONLY: bake(n)
