# The office staff, as one sheet: 8 x 2 pictures of 256. Twelve people and four desks.  crew.py <dir of p0..p11.png> <out.webp>
import sys; from PIL import Image,ImageDraw; D,O=sys.argv[1:3]; S=Image.new('RGBA',(2048,512),(0,0,0,0))
for i in range(12): im=Image.open(f'{D}/p{i}.png').convert('RGBA'); S.paste(im,((i%8)*256,(i//8)*256))
K=4
for i in range(4): # furniture, drawn large and made small
    im=Image.new('RGBA',(256*K,256*K),(0,0,0,0)); d=ImageDraw.Draw(im); s=lambda *a:[v*K for v in a]; top=[(196,170,136),(214,216,214),(168,132,96),(222,220,212)][i]; dk=tuple(int(v*.62) for v in top)
    d.rounded_rectangle(s(12,150,244,162),3*K,fill=top); d.rectangle(s(20,162,236,252),fill=dk); d.rectangle(s(20,162,236,168),fill=tuple(int(v*.45) for v in top))
    for x in ((40,132) if i%2==0 else (88,)): d.rounded_rectangle(s(x,92,x+76,140),4*K,fill=(28,31,36)); d.rectangle(s(x+4,96,x+72,135),fill=[(96,170,214),(236,240,244),(120,196,160),(70,110,190)][i]); [d.rectangle(s(x+10,102+j*8,x+10+[44,30,52,38][j],105+j*8),fill=(250,252,255) if i!=1 else (90,120,160)) for j in range(4)]; d.rectangle(s(x+34,140,x+42,151),fill=(40,44,50))
    if i==1: d.rectangle(s(24,110,70,151),fill=(238,238,232)); [d.line(s(24,112+j*4,70,112+j*4),fill=(196,196,190),width=K) for j in range(10)]
    if i==3: d.rounded_rectangle(s(180,70,238,151),4*K,fill=(206,210,212)); d.rectangle(s(186,78,232,100),fill=(60,66,72)); d.rectangle(s(186,108,232,114),fill=(255,255,255)); d.rectangle(s(20,126,60,151),fill=(230,120,60))
    if i==0: d.ellipse(s(222,128,238,151),fill=(240,240,236))
    if i==2: d.rectangle(s(206,128,226,151),fill=(150,90,60)); d.ellipse(s(194,88,238,134),fill=(74,130,70))
    S.paste(im.resize((256,256),Image.LANCZOS),((i+4)*256,256))
S.save(O,quality=88,method=6)
