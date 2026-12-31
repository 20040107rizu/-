# The name as a building: two towers of letters with lit windows, on tyres, sliding. -> tools/logo.svg   logo.py <DelaGothicOne.ttf>
import sys; from fontTools.ttLib import TTFont; from fontTools.pens.svgPathPen import SVGPathPen; from fontTools.pens.transformPen import TransformPen; from fontTools.pens.boundsPen import BoundsPen
F=TTFont(sys.argv[1]); G=F.getGlyphSet(); C=F.getBestCmap()
def glyph(ch,x,y,w,h):
    g=G[C[ord(ch)]]; b=BoundsPen(G); g.draw(b); x0,y0,x1,y1=b.bounds; sx=w/(x1-x0); sy=h/(y1-y0); p=SVGPathPen(G,lambda v:f'{v:.0f}'); g.draw(TransformPen(p,(sx,0,0,-sy,x-x0*sx,y+h+y0*sy))); return p.getCommands()
A=glyph('ビ',30,20,300,330); B=glyph('ル',348,20,322,330); P=''.join(glyph(c,212+i*158,446,144,120) for i,c in enumerate('駐車場'))
import random; random.seed(5); win=''
for r in range(11):
    for c in range(24):
        if random.random()<.72: win+=f'M{34+c*27} {30+r*29}h15v15h-15z'
wh=lambda x,y,r:f'<circle cx="{x}" cy="{y}" r="{r}" fill="#14161a"/><circle cx="{x}" cy="{y}" r="{r*.56:.0f}" fill="#d5dade"/><circle cx="{x}" cy="{y}" r="{r*.2:.0f}" fill="#14161a"/>'
s=f'''<svg class="lg" viewBox="-14 0 742 612" aria-label="ビル駐車場"><defs><clipPath id="lgc"><path d="{A}{B}"/></clipPath></defs><g transform="skewX(-7) translate(42 0)"><path d="{A}{B}" fill="none" stroke="#0b1f3f" stroke-width="30" stroke-linejoin="round"/><path d="{A}{B}" fill="#fff"/><path clip-path="url(#lgc)" d="{win}" fill="#ffc21c"/><path d="M8 356h690v26H8z" fill="#0b1f3f"/><path d="M8 356h40v14H8z" fill="#ff3a24"/><path d="M658 356h40v14h-40z" fill="#fff0c0"/></g>{wh(96,392,40)}{wh(262,392,40)}{wh(460,392,40)}{wh(624,392,40)}<g><rect x="6" y="434" width="708" height="152" rx="20" fill="#fff"/><rect x="14" y="442" width="692" height="136" rx="14" fill="#0067c0"/><rect x="34" y="452" width="150" height="116" rx="12" fill="#fff"/><path transform="translate(0 22)" d="M78 448h42c30 0 46 14 46 37s-16 37-46 37h-12v14H78zm30 26v22h10c10 0 16-4 16-11s-6-11-16-11z" fill="#0067c0"/><path transform="translate(0 4)" d="{P}" fill="#fff"/></g></svg>'''
open(sys.argv[2],'w').write(s); print(len(s))
