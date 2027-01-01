# The title, cut from outlines: a silver strip flies in with its half of the sentence printed on it, and the other half grabs it.
# usage: logo.py <font dir>  → tools/logo.svg, public/tex/logo.svg, public/tex/group.svg, tools/mono.svg
import sys, math, os
from fontTools.ttLib import TTFont; from fontTools.pens.recordingPen import DecomposingRecordingPen
F = sys.argv[1]; R = os.path.join(os.path.dirname(__file__), '..'); D = TTFont(F + '/DelaGothicOne.ttf'); Z = D
def glyph(font, ch):
    gs = font.getGlyphSet(); n = font.getBestCmap()[ord(ch)]; p = DecomposingRecordingPen(gs); gs[n].draw(p); return p.value, gs[n].width
def poly(font, text, size, track=0, kern={}):
    """list of contours (dense points) and the total width"""
    k = size / font['head'].unitsPerEm; x = 0; out = []
    for ch in text:
        v, w = glyph(font, ch); cur = []; x += kern.get(ch, 0) * size
        for op, a in v:
            if op == 'moveTo': cur = [a[0]]
            elif op == 'lineTo': p = cur[-1]; n = max(1, int(math.dist(p, a[0]) / 40)); cur += [(p[0] + (a[0][0] - p[0]) * i / n, p[1] + (a[0][1] - p[1]) * i / n) for i in range(1, n + 1)]
            elif op == 'qCurveTo':
                pts = list(a); p = cur[-1]; on = []
                for i in range(len(pts) - 1): c = pts[i]; e = pts[i + 1] if i == len(pts) - 2 else ((pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2); on.append((p, c, e)); p = e
                for p, c, e in on: cur += [((1 - t) ** 2 * p[0] + 2 * t * (1 - t) * c[0] + t * t * e[0], (1 - t) ** 2 * p[1] + 2 * t * (1 - t) * c[1] + t * t * e[1]) for t in [j / 5 for j in range(1, 6)]]
            elif op == 'curveTo': p = cur[-1]; b, c, e = a; cur += [((1 - t) ** 3 * p[0] + 3 * t * (1 - t) ** 2 * b[0] + 3 * t * t * (1 - t) * c[0] + t ** 3 * e[0], (1 - t) ** 3 * p[1] + 3 * t * (1 - t) ** 2 * b[1] + 3 * t * t * (1 - t) * c[1] + t ** 3 * e[1]) for t in [j / 7 for j in range(1, 8)]]
            elif op in ('closePath', 'endPath'): out.append([(x + q[0] * k, -q[1] * k) for q in cur]); cur = []
        x += w * k + track
    return out, x - track
def path(cs, f=lambda p: p): return ''.join('M' + 'L'.join('%.1f %.1f' % f(p) for p in c) + 'z' for c in cs)
# the strip: one sweep across, curling away behind itself at both ends
def cen(u): # u 0..1 along the printed face
    return (40 + 660 * u, 178 - 78 * u - 26 * math.sin(u * math.pi * 1.5 + .25))
def nor(u):
    a, b = cen(u - .004), cen(u + .004); dx, dy = b[0] - a[0], b[1] - a[1]; l = math.hypot(dx, dy); return (-dy / l, dx / l)
W0 = 76
def edge(u0, u1, s, n=40): return [(cen(u0 + (u1 - u0) * i / n)[0] + nor(u0 + (u1 - u0) * i / n)[0] * s, cen(u0 + (u1 - u0) * i / n)[1] + nor(u0 + (u1 - u0) * i / n)[1] * s) for i in range(n + 1)]
def band(a, b): return 'M' + 'L'.join('%.1f %.1f' % p for p in a + b[::-1]) + 'z'
def free(pts, w, n=30): # a loose piece given by its centre line; width changes as it turns
    def q(t):
        m = len(pts) - 1; i = min(m - 1, int(t * m)); f = t * m - i; P = [pts[max(0, min(m, i + d))] for d in (-1, 0, 1, 2)]; return tuple(.5 * (2 * P[1][k] + (P[2][k] - P[0][k]) * f + (2 * P[0][k] - 5 * P[1][k] + 4 * P[2][k] - P[3][k]) * f * f + (3 * P[1][k] - P[0][k] - 3 * P[2][k] + P[3][k]) * f ** 3) for k in range(2))
    A, B = [], []
    for i in range(n + 1):
        t = i / n; a, b, c = q(max(0, t - .01)), q(min(1, t + .01)), q(t); l = math.hypot(b[0] - a[0], b[1] - a[1]) or 1; nx, ny = -(b[1] - a[1]) / l, (b[0] - a[0]) / l; h = w(t); A.append((c[0] + nx * h, c[1] + ny * h)); B.append((c[0] - nx * h, c[1] - ny * h))
    return band(A, B)
SIL = lambda i, *s: f'<linearGradient id="{i}" x1="0" y1="0" x2="1" y2=".18">' + ''.join(f'<stop offset="{o}" stop-color="{c}"/>' for o, c in s) + '</linearGradient>'
def logo(pre):
    d = '<defs>' + SIL(pre + 'a', (0, '#8d95a8'), (.1, '#eef2fb'), (.2, '#fff'), (.34, '#b9c1d1'), (.47, '#fbfcff'), (.62, '#fff'), (.72, '#a5aec1'), (.84, '#f4f7ff'), (1, '#99a2b6')) + SIL(pre + 'b', (0, '#3d4354'), (.5, '#8c94a8'), (1, '#474e61')) + SIL(pre + 'c', (0, '#ff5b75'), (.5, '#ff1f44'), (1, '#c4082c')) + '</defs>'
    o = [d]
    t2, w2 = poly(D, '俺のだ。', 232, -20, {'の': -.02, 'だ': -.02, '。': -.03}); sl = lambda p: (p[0] + 22 - p[1] * .10, p[1] + 420 - p[0] * .045); big = path(t2, sl)
    # back pieces
    o.append(f'<path d="{free([(44,150),(-2,206),(14,266),(96,262)], lambda t: 28 - 12*t)}" fill="url(#{pre}b)" stroke="#0b0b12" stroke-width="5"/>')
    o.append(f'<path d="{free([(694,118),(752,44),(814,60),(802,160),(806,262)], lambda t: 32 - 8*t)}" fill="url(#{pre}b)" stroke="#0b0b12" stroke-width="5"/>')
    o.append(f'<path d="{big}" fill="#0b0b12" stroke="#0b0b12" stroke-width="34" stroke-linejoin="round"/><path d="{big}" fill="#fff"/>')
    # front tail, over the last letters
    o.append(f'<path d="{free([(806,258),(770,330),(812,388),(762,446)], lambda t: 23 + 7*math.sin(t*5))}" fill="url(#{pre}a)" stroke="#0b0b12" stroke-width="6"/>')
    face = band(edge(0, 1, -W0), edge(0, 1, W0)); o.append(f'<path d="{face}" fill="url(#{pre}a)" stroke="#0b0b12" stroke-width="11" stroke-linejoin="round"/>')
    for s in (-W0 + 8, W0 - 8): o.append('<path d="M' + 'L'.join('%.1f %.1f' % p for p in edge(.0, 1, s)) + '" fill="none" stroke="#fff" stroke-opacity=".85" stroke-width="2.500"/>'.replace('500', '5'))
    t1, w1 = poly(D, '銀テ、', 150, 20, {'テ': -.02}); sc = 560 / w1
    def wrap(p): u = .075 + p[0] * sc / 660; c, n = cen(u), nor(u); y = p[1] + 57; return (c[0] + n[0] * y, c[1] + n[1] * y)
    o.append(f'<path d="{path(t1, wrap)}" fill="url(#{pre}c)" stroke="#14060c" stroke-width="9" stroke-linejoin="round" paint-order="stroke"/>')
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="-34 0 880 470" role="img" aria-label="銀テ、俺のだ。">' + ''.join(o) + '</svg>'
open(R + '/tools/logo.svg', 'w').write(logo('L')); os.makedirs(R + '/public/tex', exist_ok=True); open(R + '/public/tex/logo.svg', 'w').write(logo('M').replace('<svg ', '<svg width="1760" height="940" ', 1))
# the group's own mark for the LED wall: an arm of a catapult drawn as a rising sun
a, wa = poly(D, '夜明け', 205, -8); b, wb = poly(D, 'カタパルト', 205, -26); rays = ''.join(f'<path d="{free([(300+x,470),(420+x*.9,400-h*.3),(560+x*.5,300-h*.6),(760+x*.25,200-h)], lambda t, w=w: w*(.25+1.0*t))}" fill="#fff" opacity="{o}"/>' for x, h, w, o in [(-60, 130, 15, .95), (60, 60, 12, .75), (170, 0, 9, .55)])
g = f'<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024"><path d="M250 330a262 262 0 01524 0" transform="translate(0 130)" fill="none" stroke="#fff" stroke-width="14"/>{rays}<path d="{path(a, lambda p: (p[0] - wa / 2 + 512 - p[1] * .1, p[1] + 545))}" fill="#fff" stroke="#000" stroke-width="26" stroke-linejoin="round" paint-order="stroke"/><path d="{path(b, lambda p: (p[0] * .94 - wb * .47 + 512 - p[1] * .1, p[1] + 760))}" fill="#fff" stroke="#000" stroke-width="26" stroke-linejoin="round" paint-order="stroke"/><path d="M70 800H954l-20 20H50z" fill="#fff"/></svg>'
open(R + '/public/tex/group.svg', 'w').write(g)
# one-colour mark: a raised fist-sized loop of strip
m = free([(120,470),(210,360),(330,330),(360,220),(250,150),(160,230),(230,330),(400,250),(440,60)], lambda t: 34 + 8*math.sin(t*9), 80); open(R + '/tools/mono.svg', 'w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="{m}" fill="#000"/></svg>')
print('logo', os.path.getsize(R + '/tools/logo.svg'), 'group', os.path.getsize(R + '/public/tex/group.svg'))
