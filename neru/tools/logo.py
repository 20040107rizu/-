# The name as a bedroom: the last letter lies down. -> tools/logo.svg   logo.py <DelaGothicOne.ttf> <out.svg>
import sys; from fontTools.ttLib import TTFont; from fontTools.pens.svgPathPen import SVGPathPen; from fontTools.pens.transformPen import TransformPen; from fontTools.pens.boundsPen import BoundsPen
F0=TTFont(sys.argv[1]); F1=TTFont(sys.argv[3]); F=F0; G=F.getGlyphSet(); C=F.getBestCmap()
def glyph(ch,x,y,w,h,rot=0):
    f=F1 if rot else F0; G=f.getGlyphSet(); g=G[f.getBestCmap()[ord(ch)]]; b=BoundsPen(G); g.draw(b); x0,y0,x1,y1=b.bounds; p=SVGPathPen(G,lambda v:f'{v:.0f}')
    if rot: sx=h/(x1-x0); sy=w/(y1-y0); g.draw(TransformPen(p,(0,-sx,-sy,0,x+w+y0*sy,y+h+x0*sx)))   # lying down, head to the left
    else: sx=w/(x1-x0); sy=h/(y1-y0); g.draw(TransformPen(p,(sx,0,0,-sy,x-x0*sx,y+h+y0*sy)))
    return p.getCommands()
A=''.join(glyph(c,26+i*104,18+dy,96,96) for i,(c,dy) in enumerate(zip('絶対に',(0,0,0)))); B=''.join(glyph(c,x,y,w,h) for c,x,y,w,h in (('起',14,140,190,190),('き',214,146,150,180),('な',372,146,162,180),('い',544,168,156,146))); O=glyph('男',222,360,278,238)
seg={'8':'abcdefg','5':'acdfg','9':'abcdfg'}
def digit(x,ch):
    s=''; P=dict(a=(4,0,24,6),g=(4,23,24,6),d=(4,46,24,6),f=(0,4,6,20),b=(26,4,6,20),e=(0,28,6,20),c=(26,28,6,20))
    for k,(a,b,w,h) in P.items(): s+=f'<rect x="{x+a}" y="{40+b}" width="{w}" height="{h}" rx="3" fill="{"#ff5a3c" if k in seg[ch] else "#4a1a12"}"/>'
    return s
clock=f'<g transform="translate(0 -4)"><rect x="372" y="20" width="194" height="94" rx="20" fill="#2b1c14"/><rect x="380" y="28" width="178" height="78" rx="13" fill="#170c08"/>{digit(400,"8")}<circle cx="450" cy="56" r="5" fill="#ff5a3c"/><circle cx="450" cy="78" r="5" fill="#ff5a3c"/>{digit(466,"5")}{digit(510,"9")}<path d="M396 114h26l-6 14h-16zM516 114h26l-4 14h-16z" fill="#2b1c14"/></g>'
moon=lambda x,y,r:f'<path d="M{x} {y-r}a{r} {r} 0 1 0 {r} {r}a{r*.72:.0f} {r*.72:.0f} 0 0 1 {-r} {-r}z" fill="#ffd45a"/>'
fut=f'''<rect x="22" y="392" width="678" height="226" rx="34" fill="#fff" stroke="#2b1c14" stroke-width="10"/><path d="M40 584q330 22 642 0" fill="none" stroke="#d8cdb8" stroke-width="6"/>
<path d="M180 424q-8-52 44-56 140-14 284 0 48 4 42 56l-4 60q-2 34-40 34H226q-38 0-42-34z" fill="#dcebf7" stroke="#2b1c14" stroke-width="10"/>'''
quilt=f'''<path d="M22 470q90-40 176-6 26 60 20 154H56q-34 0-34-34z" fill="#1c8c7a" stroke="#2b1c14" stroke-width="10" stroke-linejoin="round"/><path d="M700 470q-90-40-176-6-26 60-20 154h162q34 0 34-34z" fill="#1c8c7a" stroke="#2b1c14" stroke-width="10" stroke-linejoin="round"/><path d="M178 456l20 8q26 60 20 154h-28q8-90-12-162zM544 456l-20 8q-26 60-20 154h28q-8-90 12-162z" fill="#ffd45a" stroke="#2b1c14" stroke-width="7" stroke-linejoin="round"/>{moon(96,520,24)}{moon(620,520,24)}<g fill="#ffd45a"><circle cx="54" cy="572" r="6"/><circle cx="146" cy="574" r="6"/><circle cx="140" cy="488" r="5"/><circle cx="664" cy="574" r="6"/><circle cx="574" cy="580" r="6"/><circle cx="668" cy="486" r="5"/></g>'''
face='<g fill="none" stroke="#2b1c14" stroke-width="7" stroke-linecap="round"></g>'
Z=''.join(f'<g transform="translate({x} {y}) rotate({r}) scale({s})"><path d="M0 0h40v10L16 38h25v12H-1V39L23 12H0z" fill="#fff" stroke="#2b1c14" stroke-width="{9/s:.1f}" stroke-linejoin="round" paint-order="stroke"/></g>' for x,y,r,s in ((588,96,12,1.1),(640,42,16,.86),(684,6,20,.6)))
s=f'''<svg class="lg" viewBox="0 -6 722 640" aria-label="絶対に起きない男"><path d="M14 2h336q14 0 14 14v98q0 14-14 14H30l-22 14 4-28q-4-4-4-12V16Q8 2 22 2z" fill="#ff4a2e" stroke="#2b1c14" stroke-width="9" stroke-linejoin="round"/><path d="{A}" fill="#fff"/>{clock}{Z}<path d="{B}" fill="#2b1c14" stroke="#2b1c14" stroke-width="30" stroke-linejoin="round" transform="translate(0 6)"/><path d="{B}" fill="#fff6e0" stroke="#fff6e0" stroke-width="3"/>{fut}{quilt}<path d="{O}" fill="none" stroke="#2b1c14" stroke-width="27" stroke-linejoin="round"/><path d="{O}" fill="#fff6e0"/><g transform="translate(6 0)"><circle cx="520" cy="396" r="25" fill="#cfeeffcc" stroke="#2b1c14" stroke-width="6"/><path d="M507 390q3-10 12-11" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/></g></svg>'''
open(sys.argv[2],'w').write(s); print(len(s))
