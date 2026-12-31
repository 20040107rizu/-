# Everything printed in the world: clock faces, posters, labels, screens. One sheet, 2048 square.  python atlas.py <fonts> <out dir>
import sys, json, math, random
from PIL import Image, ImageDraw, ImageFont, ImageFilter
FD,OUT=sys.argv[1:3]; W=2048; im=Image.new('RGB',(W,W),'#808080'); R={}; import glob,os
def F(n,s): return ImageFont.truetype(glob.glob(FD+'/'+n+'*')[0],int(s))
DE,RG,DOT,RE,SH,YU,YS='DelaGothicOne','MPLUSRounded1c-Black','DotGothic16','ReggaeOne','ShipporiMinchoB1','YujiBoku','YuseiMagic'
x0=y0=rowh=0
def cell(name,w,h,bg='#fff'):
    global x0,y0,rowh
    if x0+w>W: x0=0; y0+=rowh; rowh=0
    c=Image.new('RGB',(w*2,h*2),bg); R[name]=(x0,y0,w,h); x0+=w; rowh=max(rowh,h); return c,ImageDraw.Draw(c)
def put(name,c): x,y,w,h=R[name]; im.paste(c.resize((w,h),Image.LANCZOS),(x,y)); assert y+h<=W,name
def T(d,x,y,t,f,fill='#222',a='mm',**k): d.text((x,y),t,font=f,fill=fill,anchor=a,**k)
# --- 256 tall row
c,d=cell('clock',256,256,'#fdf6e3'); d.ellipse((6,6,506,506),fill='#fffaf0',outline='#e8dcc0',width=8)
for i in range(12): a=math.radians(i*30-90); T(d,256+190*math.cos(a),256+190*math.sin(a),str(i or 12),F(RG,58),'#3a2d28')
for i in range(60):
    a=math.radians(i*6); d.line([(256+232*math.cos(a),256+232*math.sin(a)),(256+(222 if i%5 else 214)*math.cos(a),256+(222 if i%5 else 214)*math.sin(a))],fill='#a99',width=4)
put('clock',c)
c,d=cell('phone',150,256,'#17324a'); 
for i in range(512): d.line([(0,i),(300,i)],fill=(20+i//9,60+i//7,96+i//5))
d.ellipse((85,90,215,220),fill='#f2f2ef'); d.ellipse((125,110,175,160),fill='#8896a4'); d.pieslice((105,160,195,240),180,360,fill='#8896a4'); T(d,150,268,'部長',F(DE,58),'#fff'); T(d,150,320,'着信 27件目',F(RG,30),'#ffe08a'); d.ellipse((30,390,110,470),fill='#ff4338'); d.ellipse((190,390,270,470),fill='#34c759'); put('phone',c)
c,d=cell('wasabi',150,256,'#7cb342'); d.rectangle((0,0,300,512),fill='#8bc34a'); d.rectangle((0,330,300,512),fill='#fff8e1'); T(d,150,95,'本気',F(DE,92),'#fff',stroke_width=8,stroke_fill='#2e5d12'); T(d,150,215,'わさび',F(DE,78),'#fff',stroke_width=8,stroke_fill='#2e5d12'); T(d,150,385,'なみだ量 300%',F(RG,34),'#2e5d12'); T(d,150,440,'寝ている人には使わないで',F(RG,22),'#c62828'); put('wasabi',c)
c,d=cell('fire',256,110,'#d92818'); T(d,256,110,'消防',F(DE,150),'#fff'); put('fire',c)
c,d=cell('feeder',200,110,'#fff'); T(d,200,72,'ごはん',F(RG,84),'#ff8f3c'); T(d,200,160,'1000ぴき用',F(RG,50),'#444'); put('feeder',c)
c,d=cell('konnyaku',200,110,'#fffbe8'); T(d,200,110,'こんにゃく',F(YU,72),'#3c3a36'); put('konnyaku',c)
c,d=cell('calendar',190,256,'#fffdf5'); d.rectangle((0,0,380,110),fill='#e23b2e'); T(d,190,56,'十二月',F(RG,60),'#fff'); T(d,190,265,'31',F(DE,200),'#28201c'); T(d,190,410,'9時 大事な会議',F(YS,46),'#e23b2e'); d.ellipse((20,360,360,462),outline='#e23b2e',width=6); put('calendar',c)
c,d=cell('poster1',190,256,'#1d3557'); 
for i in range(14): d.ellipse((190-20*i,210-20*i,190+20*i,210+20*i),outline=(255,200-9*i,60+6*i),width=5)
T(d,190,210,'早起き',F(DE,104),'#fff',stroke_width=7,stroke_fill='#1d3557'); T(d,190,400,'は三文の徳',F(RE,58),'#ffd166'); put('poster1',c)
c,d=cell('digital',256,110,'#10130f'); T(d,256,112,'8:59',F(DE,170),'#ff5a3c'); put('digital',c)
c,d=cell('tv',256,150,'#0f1c2e'); 
for i in range(9): d.rectangle((i*57,0,i*57+57,210),fill=['#f4f4f4','#f4e04d','#4dd6e8','#4fd06b','#d65ad1','#e8483f','#4167d9','#222','#ddd'][i])
T(d,256,254,'おはようございます',F(RG,48),'#fff'); put('tv',c)
c,d=cell('white',360,220,'#fbfcfd'); T(d,360,54,'9:00 運命の会議',F(YS,62),'#d2322a'); d.line([(60,380),(60,130)],fill='#335',width=6); d.line([(60,380),(420,380)],fill='#335',width=6); d.line([(70,150),(170,210),(260,260),(400,372)],fill='#1f64c8',width=10); T(d,560,190,'売上↓',F(YS,64),'#1f64c8'); T(d,560,280,'なぜ？',F(YS,64),'#222'); T(d,560,370,'根室が寝てるから',F(YS,34),'#d2322a'); put('white',c)
c,d=cell('scroll',150,300,'#f3ead2'); d.rectangle((0,0,300,600),outline='#c9b98f',width=20)
for i,ch in enumerate('寝無我夢中'[1:]): T(d,150,95+i*128,ch,F(YU,118),'#1c1814')
d.rectangle((206,520,256,566),fill='#c22a20'); put('scroll',c)
c,d=cell('safety',190,130,'#fff'); T(d,190,60,'非常口',F(RG,84),'#159a5a'); d.rectangle((0,120,380,260),fill='#159a5a'); T(d,190,190,'EXIT',F(RG,96),'#fff'); put('safety',c)
c,d=cell('console',256,150,'#071824'); random.seed(3)
for i in range(7): d.line([(0,i*44),(512,i*44)],fill='#0d3a4a',width=3)
for i in range(12): d.line([(i*44,0),(i*44,300)],fill='#0d3a4a',width=3)
p=[(i*16,150+70*math.sin(i*.6)*math.sin(i*.13)) for i in range(33)]; d.line(p,fill='#4df2c4',width=7); d.ellipse((370,60,470,160),outline='#ffb84d',width=6); T(d,120,262,'SLEEP 100%',F(DOT,40),'#4df2c4'); put('console',c)
c,d=cell('book',256,128); random.seed(8); x=0
while x<512: w=random.choice([26,34,40,48]); q=random.choice(['#c94f3d','#2f6f8f','#e0a63a','#4b7f52','#7a4a7d','#f1e7d3','#33415c','#d9784f']); h=random.randint(0,40); d.rectangle((x,0,x+w-3,256),fill=q); d.rectangle((x+5,40,x+w-8,50),fill='#fff6'); d.rectangle((x+5,190,x+w-8,212),fill='#f6e9c8'); x+=w
put('book',c)
c,d=cell('paint',256,190,'#cfe6ef')
for i in range(380): d.line([(0,i),(512,i)],fill=(250-i//4,205-i//9,150+i//5))
d.ellipse((300,60,400,160),fill='#fff3c4'); d.polygon([(0,300),(140,110),(230,250),(330,150),(512,320),(512,380),(0,380)],fill='#53688f'); d.polygon([(140,110),(104,160),(140,175),(172,160)],fill='#fff'); d.polygon([(0,330),(200,280),(512,350),(512,380),(0,380)],fill='#30466b'); put('paint',c)
c,d=cell('ramen',200,110,'#fff4d8'); d.rectangle((0,0,400,60),fill='#e23b2e'); d.rectangle((0,170,400,220),fill='#e23b2e'); T(d,200,115,'深夜ラーメン',F(RG,56),'#b3261b'); put('ramen',c)
c,d=cell('eva',128,128,'#fff'); d.ellipse((20,20,236,236),fill='#e23b2e'); T(d,128,128,'警',F(DE,140),'#fff'); put('eva',c)
c,d=cell('danger',190,110,'#ffd21f')
for i in range(-3,12): d.polygon([(i*60,0),(i*60+30,0),(i*60-20,220),(i*60-50,220)],fill='#222')
d.rectangle((40,60,340,160),fill='#ffd21f'); T(d,190,110,'点火厳禁',F(DE,66),'#222'); put('danger',c)
c,d=cell('band',190,110,'#26418f'); T(d,190,80,'起床高校',F(DE,72),'#ffd34d'); T(d,190,165,'吹奏楽部',F(RG,50),'#fff'); put('band',c)
c,d=cell('amp',128,64,'#111'); T(d,128,64,'100万W',F(DE,60),'#ff5a3c'); put('amp',c)
c,d=cell('door',256,256,'#d9c19a'); put('door',c)
for n,bg in (('cookie','#c98d4e'),): c,d=cell(n,64,64,bg); put(n,c)
c,d=cell('white1',16,16,'#ffffff'); put('white1',c)
im=im.crop((0,0,W,1024)) if y0+rowh<=1024 else im; H=im.size[1]; im.save(OUT+'/print.webp',quality=90,method=6); json.dump({k:[round((v[0]+1.5)/W,5),round((v[1]+1.5)/H,5),round((v[0]+v[2]-1.5)/W,5),round((v[1]+v[3]-1.5)/H,5)] for k,v in R.items()},open(OUT+'/print.json','w')); print(im.size,y0+rowh)
