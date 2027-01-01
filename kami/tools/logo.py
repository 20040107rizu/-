# The title: he stands still, the sneeze does not. logo.py <DelaGothicOne.ttf> <out.svg>
import sys,math; from fontTools.ttLib import TTFont; from fontTools.pens.svgPathPen import SVGPathPen; from fontTools.pens.transformPen import TransformPen
F=TTFont(sys.argv[1]); G=F.getGlyphSet(); C=F.getBestCmap(); U=F['head'].unitsPerEm
def em(ch,x,y,s,r=0,sk=0,sx=1): # x, y = left end of the baseline; sk leans the letter with the wind
    g=G[C[ord(ch)]]; p=SVGPathPen(G,lambda v:f'{v:.1f}'.rstrip('0').rstrip('.')); k=s/U; c,q=math.cos(r),math.sin(r)
    g.draw(TransformPen(p,(c*k*sx,q*k*sx,(q+sk*c)*k,(-c+sk*q)*k,x,y))); return p.getCommands()
A=''.join(em(*a) for a in [('神',176,158,172),('の',350,152,124)])
B=''.join(em(*a) for a in [('く',-6,330,176,0,.02),('し',142,330,178,-.03,.10),('ゃ',292,326,140,-.07,.18),('み',404,312,200,-.13,.28)])
W=''.join(f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linecap="round" style="stroke:{c};stroke-width:{w}"/>' for d,w,c in [('M-20 196C60 186 120 190 166 196',9,'#fff'),('M-34 222C10 216 40 216 70 219',7,'#bfe2ff'),('M560 118C600 104 640 84 668 54',9,'#fff'),('M604 150C636 138 662 120 684 98',7,'#bfe2ff'),('M616 346C650 332 676 312 694 286',8,'#fff')])
def leaf(x,y,s,r,c): return f'<path d="M0 0C{s*.4:.0f} {-s*.5:.0f} {s:.0f} {-s*.4:.0f} {s*1.3:.0f} 0C{s:.0f} {s*.4:.0f} {s*.4:.0f} {s*.5:.0f} 0 0Z" transform="translate({x} {y}) rotate({r})" fill="{c}" style="stroke:#2c2454;stroke-width:5;paint-order:stroke"/>'
L=leaf(618,196,22,-38,'#7fbf4a')+leaf(654,232,17,20,'#ffd24a')+leaf(586,78,16,-70,'#ff9a80')
ring='<circle cx="262" cy="98" r="99" fill="none" style="stroke:#2c2454;stroke-width:25"/><circle cx="262" cy="98" r="99" fill="none" style="stroke:#ffcf4a;stroke-width:13"/>'+''.join(f'<path d="M{262+math.sin(a)*112:.1f} {98-math.cos(a)*112:.1f}L{262+math.sin(a)*(134 if i%2 else 146):.1f} {98-math.cos(a)*(134 if i%2 else 146):.1f}" style="stroke:#2c2454;stroke-width:21;stroke-linecap:round"/><path d="M{262+math.sin(a)*112:.1f} {98-math.cos(a)*112:.1f}L{262+math.sin(a)*(134 if i%2 else 146):.1f} {98-math.cos(a)*(134 if i%2 else 146):.1f}" style="stroke:#ffcf4a;stroke-width:10;stroke-linecap:round"/>' for i in range(-3,4) for a in [i*.36])
st=lambda c,w:f'fill="{c}" stroke="{c}" stroke-linejoin="round" style="stroke:{c};stroke-width:{w}"'
o=f'''<svg class="lg" viewBox="-44 -56 750 420" aria-label="神のくしゃみ">{W}{ring}<path d="{A}{B}" {st('#1c1640',34)} transform="translate(0 9)"/><path d="{A}{B}" {st('#2c2454',30)}/><path d="{A}{B}" {st('#ffffff',13)}/><path d="{A}" fill="#d9821b"/><path d="{B}" fill="#e23f2a"/>{L}</svg>'''
open(sys.argv[2],'w').write(o); print(len(o))
