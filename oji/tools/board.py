# The green board behind the tank (his whole evolution in chalk), the brass label and the newspaper: board.py <renders> <fonts> <out>
import sys; import numpy as np; from PIL import Image,ImageDraw,ImageFont,ImageFilter,ImageOps
R,FN,O=sys.argv[1:4]; W,HB,H=1536,1418,1611; rng=np.random.default_rng(5); fo=lambda n,s: ImageFont.truetype(f'{FN}/{n}.ttf',s)
def noise(w,h,f):
    a=rng.random((h//f+2,w//f+2)).astype('f4'); return np.asarray(Image.fromarray(a).resize((w,h),Image.BICUBIC))
n=noise(W,HB,220)*.5+noise(W,HB,70)*.3+noise(W,HB,12)*.2; g=np.array([30,66,54],'f4')[None,None]*(.70+.36*n[...,None]); 
# wiped chalk
sm=Image.new('L',(W,HB),0); d=ImageDraw.Draw(sm)
for i in range(46): x,y=rng.integers(0,W),rng.integers(0,HB); a=rng.uniform(-.5,.5); L=rng.integers(120,420); d.line((x,y,x+L*np.cos(a),y+L*np.sin(a)),fill=int(rng.integers(20,70)),width=int(rng.integers(26,70)))
sm=np.asarray(sm.filter(ImageFilter.GaussianBlur(14)),'f4')/255; g+=sm[...,None]*np.array([120,140,130])*.42*(.5+n[...,None])
ink=Image.new('L',(W,HB),0); col=np.zeros((HB,W,3),'f4')+np.array([238,236,222]); d=ImageDraw.Draw(ink)
def layer(fn,c=(238,236,222),k_=.36):
    global g; L=Image.new('L',(W,HB),0); fn(ImageDraw.Draw(L),L); a=np.asarray(L.filter(ImageFilter.GaussianBlur(.7)),'f4')/255; gr=noise(W,HB,2)*.75+noise(W,HB,5)*.35; a=np.clip(a*1.15-(gr>.62)*.55*a,0,1)*(.72+.28*n); g=g*(1-a[...,None]*k_)+np.array(c)*a[...,None]*k_
P=[(470,1290,150),(640,1300,160),(820,1290,172),(1000,1260,184),(1090,1090,196),(960,960,206),(770,935,216),(560,900,228),(500,700,238),(690,590,250),(920,610,290)]
def men(d,L):
    for i,(x,y,s) in enumerate(P):
        im=Image.open(f'{R}/o_t{i+1}.png').convert('RGB'); e=np.zeros((300,300),'f4')
        for c in im.split(): a=np.asarray(c.filter(ImageFilter.GaussianBlur(1.0)),'f4'); gx=np.abs(np.roll(a,-1,1)-np.roll(a,1,1)); gy=np.abs(np.roll(a,-1,0)-np.roll(a,1,0)); e=np.maximum(e,np.hypot(gx,gy))
        e=np.clip((e-26)*7,0,255); e=Image.fromarray(e.astype('u1')).filter(ImageFilter.MaxFilter(3)).resize((s,s),Image.LANCZOS); L.paste(255,(x-s//2,y-s//2),e)
layer(men)
def arrows(d,L):
    for (x,y,s),(u,v,t) in zip(P,P[1:]):
        a=np.array([x,y],float); b=np.array([u,v],float); k=b-a; D=np.linalg.norm(k); k/=D; a=a+k*s*.42; b=b-k*t*.42; 
        if np.linalg.norm(b-a)<14: m=(a+b)/2; a,b=m-k*12,m+k*12
        d.line((*a,*b),fill=255,width=5); p=np.array([-k[1],k[0]]); d.line((*(b-k*15+p*11),*b,*(b-k*15-p*11)),fill=255,width=5)
layer(arrows,(244,214,120),.42)
f1=fo('KaiseiDecol-Bold',86) if __import__('os').path.exists(f'{FN}/KaiseiDecol-Bold.ttf') else fo('YujiBoku',86); f2=fo('YuseiMagic',34); f3=fo('YuseiMagic',28)
def head(d,L):
    d.text((W/2,150),'おじさん進化の図',font=f1,fill=255,anchor='mm'); d.line((420,212,1116,206),fill=200,width=5); d.line((430,222,1106,217),fill=150,width=3)
layer(head,k_=.85)
def notes(d,L):
    d.text((250,1180),'同じ種類で\nぶつかると\n進化する',font=f2,fill=230,spacing=10); d.text((1190,860),'ハゲと強さは\n比例しない',font=f3,fill=220,spacing=8); d.text((180,560),'腹まわり＝年輪',font=f3,fill=220); d.text((1130,470),'最終形態？',font=f2,fill=230); d.text((120,860),'E ＝ mc²\nm ＝ めんどくさい',font=f3,fill=190,spacing=10); d.ellipse((1120,455,1310,520),outline=220,width=4)
    for i in range(5): d.arc((180+i*2,960,420-i*2,1090),200,340,fill=130,width=3)
layer(notes,(240,190,190))
B=Image.fromarray(np.clip(g,0,255).astype('u1')).filter(ImageFilter.GaussianBlur(.5)); A=Image.new('RGB',(W,H),(246,236,210)); A.paste(B,(0,0)); d=ImageDraw.Draw(A); y0=int(H*.90); y1=int(H*.985); x0,x1=int(W*.02),int(W*.62); d.rectangle((0,HB,W,H),fill=(246,236,210)); f=fo('KaiseiDecol-Bold',78); d.text(((x0+x1)/2,(y0+y1)/2-2),'標本番号105　おじさん',font=f,fill=(58,36,24),anchor='mm'); A.save(O+'/board.webp',quality=86,method=6)
# newspaper: the front page he reads, and what we see is its back
N=Image.new('RGB',(1280,560),(238,232,216)); d=ImageDraw.Draw(N); ink=(38,34,32); fh=fo('ShipporiMinchoB1-ExtraBold',86); fm=fo('ShipporiMinchoB1-ExtraBold',44); fs=fo('ShipporiMinchoB1-ExtraBold',15)
def vt(x,y,t,f,s): 
    for c in t: d.text((x,y),c,font=f,fill=ink,anchor='mt'); y+=s
def cols(x0,y0,x1,y1): 
    T='おじさんは今日もげんきに立ちあがり新聞をひろげくしゃみをして隣のおじさんに話しかけた関係者によると同じ種類のおじさんがぶつかると進化するという'; k=int(rng.integers(0,40)); x=x1-9
    while x>x0+6:
        y=y0
        while y<y1-15: d.text((x,y),T[k%len(T)],font=fs,fill=(96,90,84),anchor='mt'); y+=16; k+=1
        x-=20
d.line((640,0,640,560),fill=(206,198,180),width=3); d.rectangle((1130,26,1254,330),fill=ink); 
for i,c in enumerate('おじ新聞'): d.text((1192,40+i*70),c,font=fo('ShipporiMinchoB1-ExtraBold',64),fill=(244,238,224),anchor='mt')
vt(1066,26,'部長、立つ',fh,96); vt(976,30,'理由は不明',fm,50); im=Image.open(f'{R}/o_t5.png').convert('L').resize((230,230)); im=ImageOps.autocontrast(im); N.paste(Image.merge('RGB',(im,)*3).point(lambda v:int(v*.86+20)),(690,300)); d.rectangle((690,300,920,530),outline=ink,width=3); cols(660,26,930,286); cols(1128,350,1254,540); cols(936,320,1012,540); 
vt(570,26,'くしゃみ注意報',fm,47); vt(500,30,'周囲三人に影響',fm,47); cols(24,26,460,250); d.rectangle((40,290,440,520),outline=ink,width=4); d.text((240,350),'同種急募',font=fh,fill=ink,anchor='mm'); d.text((240,440),'ぶつかるだけの',font=fm,fill=ink,anchor='mm'); d.text((240,492),'かんたんなお仕事',font=fm,fill=ink,anchor='mm'); cols(460,370,620,540)
N.save(O+'/news.webp',quality=82,method=6); print('ok')
