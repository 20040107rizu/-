# The title: four small letters growing up, then three that made it. logo.py <KaiseiDecol-Bold.ttf> <out.svg>
import sys; from fontTools.ttLib import TTFont; from fontTools.pens.svgPathPen import SVGPathPen; from fontTools.pens.transformPen import TransformPen
F=TTFont(sys.argv[1]); G=F.getGlyphSet(); C=F.getBestCmap(); U=F['head'].unitsPerEm
def em(ch,x,y,s,r=0): # x, y = left end of the baseline
    import math; g=G[C[ord(ch)]]; p=SVGPathPen(G,lambda v:f'{v:.1f}'.rstrip('0').rstrip('.')); k=s/U; c,q=math.cos(r)*k,math.sin(r)*k; g.draw(TransformPen(p,(c,q,q,-c,x,y))); return p.getCommands()
A=''.join(em(*a) for a in [('お',44,150,92,-.10),('じ',132,142,108,-.05),('さ',236,136,126,0),('ん',356,136,150,.05)]); B=''.join(em(*a) for a in [('進',8,338,208),('化',212,338,208),('論',416,338,208)])
ar='M56 178C190 156 360 158 566 172M566 172L540 152M566 172L542 192'
o=f'''<svg class="lg" viewBox="-14 0 660 372" aria-label="おじさん進化論"><g stroke-linejoin="round" stroke-linecap="round"><path d="{A}{B}" fill="#2a1409" stroke="#2a1409" stroke-width="30" transform="translate(0 9)" style="stroke:#2a1409;stroke-width:30"/><path d="{A}{B}" fill="#2a1409" stroke="#2a1409" stroke-width="24" style="stroke:#2a1409;stroke-width:24"/><path d="{A}{B}" fill="#fff7e2" stroke="#fff7e2" stroke-width="10" style="stroke:#fff7e2;stroke-width:10"/></g><path d="{A}" fill="#2f6a54"/><path d="{B}" fill="#c8432b"/></svg>'''
open(sys.argv[2],'w').write(o); print(len(o))
