"""The people of the store, sculpted from scratch as collectible figures: every part is a distance field, meshed fine, then photographed in Cycles.
crew.py <out dir> <who_pose,...|all> [height px] [samples]"""
import sys, os, math, time; import numpy as np, bpy; from skimage.measure import marching_cubes; from PIL import Image, ImageDraw, ImageFont
OUT, IDS = sys.argv[1:3]; HPX = int(sys.argv[3]) if len(sys.argv) > 3 else 960; SPP = int(sys.argv[4]) if len(sys.argv) > 4 else 64; os.makedirs(OUT, exist_ok=True); A = np.array; PI = math.pi
hx = lambda h: A([(int(h[i:i + 2], 16) / 255) ** 2.2 for i in (0, 2, 4)]); ss = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1)); mix = lambda a, b, t: a + (b - a) * (t[..., None] if isinstance(t, np.ndarray) else t)
def rot(x=0, y=0, z=0):
    cx, sx, cy, sy, cz, sz = math.cos(x), math.sin(x), math.cos(y), math.sin(y), math.cos(z), math.sin(z); return A([[cz, -sz, 0], [sz, cz, 0], [0, 0, 1]]) @ A([[cy, 0, sy], [0, 1, 0], [-sy, 0, cy]]) @ A([[1, 0, 0], [0, cx, -sx], [0, sx, cx]])
def _h(i, s): return np.modf(np.abs(np.sin(i[..., 0] * 127.1 + i[..., 1] * 311.7 + i[..., 2] * 74.7 + s * 19.3) * 43758.5453))[0]
def vn(p, s=0): i = np.floor(p); f = p - i; f = f * f * (3 - 2 * f); r = 0; r = sum(_h(i + A([a, b, c]), s) * (f[..., 0] if a else 1 - f[..., 0]) * (f[..., 1] if b else 1 - f[..., 1]) * (f[..., 2] if c else 1 - f[..., 2]) for a in (0, 1) for b in (0, 1) for c in (0, 1)); return r
def fbm(p, o=3, s=0): return sum(vn(p * 2 ** k, s + k) * .5 ** k for k in range(o)) / sum(.5 ** k for k in range(o))
class F:   # a distance field on a grid; every primitive only touches its own neighbourhood
    def __init__(s, lo, hi, h): s.lo = A(lo, float); s.h = h; s.n = np.ceil((A(hi) - s.lo) / h).astype(int) + 1; s.d = np.full(s.n, .06, 'f4'); s.ax = [s.lo[i] + np.arange(s.n[i]) * h for i in range(3)]
    def loc(s, c, r): a = np.clip(((A(c) - r - s.lo) / s.h).astype(int), 0, s.n); b = np.clip(((A(c) + r - s.lo) / s.h).astype(int) + 2, 0, s.n); S = tuple(slice(a[i], b[i]) for i in range(3)); return S, np.stack(np.meshgrid(*[s.ax[i][S[i]] for i in range(3)], indexing='ij'), -1)
    def put(s, S, d, k, op):
        o = s.d[S]; k = max(k, 1e-6)
        if op == 'sub': d = -d; h = np.clip(.5 + .5 * (d - o) / k, 0, 1); s.d[S] = o + (d - o) * h + k * h * (1 - h); return
        h = np.clip(.5 + .5 * (o - d) / k, 0, 1); s.d[S] = o + (d - o) * h - k * h * (1 - h)
    def ell(s, c, r, R=None, k=.02, op='add', e=2.):
        r = A(r, float) * np.ones(3); S, P = s.loc(c, r.max() + k + .05); 
        if not P.size: return s
        q = P - A(c); q = q @ R if R is not None else q; u = np.abs(q / r); l = (u ** e).sum(-1) ** (1 / e); g = np.sqrt(((q / r ** 2) ** 2).sum(-1)) + 1e-9; d = np.where(l < 1e-3, -r.min(), l * (l - 1) / g) if e == 2 else (l - 1) * r.min(); s.put(S, d.astype('f4'), k, op); return s
    def cap(s, a, b, ra, rb=None, k=.01, op='add', flat=1., up=None):
        a, b = A(a, float), A(b, float); rb = ra if rb is None else rb; S, P = s.loc((a + b) / 2, np.linalg.norm(b - a) / 2 + max(ra, rb) + k + .05)
        if not P.size: return s
        ab = b - a; t = np.clip(((P - a) @ ab) / (ab @ ab + 1e-9), 0, 1); q = P - a - t[..., None] * ab
        if flat != 1: n = A(up, float); n = n / np.linalg.norm(n); q = q + (q @ n)[..., None] * n * (1 / flat - 1)
        s.put(S, (np.linalg.norm(q, axis=-1) - (ra + (rb - ra) * t)).astype('f4'), k, op); return s
    def chain(s, P, r, k=.008, **o): P = A(P, float); r = np.interp(np.linspace(0, 1, len(P)), np.linspace(0, 1, len(r)), r); [s.cap(P[i], P[i + 1], r[i], r[i + 1], k, **o) for i in range(len(P) - 1)]; return s
    def fn(s, f, k=.0, op='add'): P = np.stack(np.meshgrid(*s.ax, indexing='ij'), -1); s.put((slice(None),) * 3, f(P).astype('f4'), k, op); return s
    def mesh(s, m, col, disp=None, post=None):
        d = np.pad(s.d, 1, constant_values=.06); V, Q, N, _ = marching_cubes(d, 1e-5, allow_degenerate=False); V = (V - 1) * s.h + s.lo; N = -N if (((V - V.mean(0)) * N).sum() < 0) else N
        if disp: V = V + N * disp(V, N)[:, None]
        if post: V = post(V)
        C = col(V, N) if callable(col) else np.tile(col, (len(V), 1)); add(V, Q[:, ::-1], m, C)
PARTS = []
def add(V, Q, m, C=None, uv=None, img=None, smooth=True): PARTS.append((np.asarray(V, float), np.asarray(Q), m, C, uv, img, smooth))
def tube(P, r, m, c, n=10, cap=True):
    P = A(P, float); r = np.interp(np.linspace(0, 1, len(P)), np.linspace(0, 1, len(np.atleast_1d(r))), np.atleast_1d(r)); T = np.gradient(P, axis=0); T /= np.linalg.norm(T, axis=1, keepdims=True) + 1e-9; u = np.cross(T, [0.13, 1, .21]); u /= np.linalg.norm(u, axis=1, keepdims=True) + 1e-9; w = np.cross(T, u); a = np.arange(n) / n * 2 * PI; V = (P[:, None] + (u[:, None] * np.cos(a)[None, :, None] + w[:, None] * np.sin(a)[None, :, None]) * r[:, None, None]).reshape(-1, 3); L = len(P); Q = [[j * n + i, j * n + (i + 1) % n, (j + 1) * n + (i + 1) % n, (j + 1) * n + i] for j in range(L - 1) for i in range(n)] + [[i for i in range(n)][::-1][:4]]
    k = len(V); V = np.concatenate([V, P[[0, -1]]]); Q = Q[:-1] + [[k, (i + 1) % n, i, i] for i in range(n)] + [[k + 1, (L - 1) * n + i, (L - 1) * n + (i + 1) % n, (L - 1) * n + (i + 1) % n] for i in range(n)]; add(V, A(Q), m, np.tile(c, (len(V), 1)))
def ball(c, r, m, col, R=None, n=48):
    n = 150 if m == 'eye' else n
    a, b = np.meshgrid(np.linspace(0, 2 * PI, n * 2 + 1), np.linspace(0, PI, n + 1)); U = np.stack([np.cos(a) * np.sin(b), np.cos(b), np.sin(a) * np.sin(b)], -1).reshape(-1, 3); w = n * 2 + 1; j, i = np.mgrid[0:n, 0:n * 2]; k = (j * w + i).ravel(); V = U * (A(r) * np.ones(3)); V = V @ R.T if R is not None else V; add(V + A(c), np.stack([k, k + 1, k + w + 1, k + w], 1), m, col(U) if callable(col) else np.tile(col, (len(U), 1)))
# ---- materials: name -> principled settings; colours come from the vertices
MS = dict(skin=dict(r=.42, sss=.32, rad=(1, .32, .16), sc=.030, spec=.42, coat=.10, cr=.35, bump=.05, bs=420), lip=dict(r=.25, sss=.3, rad=(1, .3, .2), sc=.02, coat=.5, cr=.15), eye=dict(r=.12, coat=1, cr=.015, spec=.6), mouth=dict(r=.3, sss=.3, rad=(1, .2, .1), sc=.02, coat=.6, cr=.12), tooth=dict(r=.16, sss=.35, rad=(1, .85, .6), sc=.012, coat=.6, cr=.05), hair=dict(r=.34, spec=.55, coat=.25, cr=.2), knit=dict(r=.85, sheen=.35, bump=.55, bs=230, spec=.2), cloth=dict(r=.8, sheen=.22, bump=.22, bs=380, spec=.25), silk=dict(r=.3, sheen=.2, spec=.5, coat=.3, cr=.2), gold=dict(r=.16, metal=1), black=dict(r=.22, coat=.8, cr=.06), glass=dict(r=.02, trans=1, ior=1.3), lens=dict(r=.05, coat=1, cr=.02, spec=.8), wet=dict(r=.03, trans=.45, ior=1.33, coat=1, sss=.0))
_M = {}
def mat(n, img=None):
    k = (n, img)
    if k in _M: return _M[k]
    o = MS[n]; m = bpy.data.materials.new(n); m.use_nodes = True; T = m.node_tree; b = T.nodes['Principled BSDF']; I = b.inputs
    if img: t = T.nodes.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(img); T.links.new(t.outputs[0], I['Base Color'])
    else: t = T.nodes.new('ShaderNodeAttribute'); t.attribute_name = 'Col'; T.links.new(t.outputs['Color'], I['Base Color'])
    for a, q in (('Roughness', 'r'), ('Subsurface Weight', 'sss'), ('Subsurface Radius', 'rad'), ('Subsurface Scale', 'sc'), ('Coat Weight', 'coat'), ('Coat Roughness', 'cr'), ('Metallic', 'metal'), ('Transmission Weight', 'trans'), ('IOR', 'ior'), ('Specular IOR Level', 'spec'), ('Sheen Weight', 'sheen')):
        if q in o: I[a].default_value = o[q]
    if 'bump' in o: t = T.nodes.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value = o['bs']; t.inputs['Detail'].default_value = 3; u = T.nodes.new('ShaderNodeBump'); u.inputs['Strength'].default_value = o['bump']; u.inputs['Distance'].default_value = .004; c = T.nodes.new('ShaderNodeTexCoord'); T.links.new(c.outputs['Object'], t.inputs['Vector']); T.links.new(t.outputs[0], u.inputs['Height']); T.links.new(u.outputs[0], I['Normal'])
    _M[k] = m; return m
# ---- the face. head space: origin in the middle of the skull, about .4 tall, z forward
def head(P, C, E):
    """P = where (pos, R, s), C = who, E = expression"""
    k0 = len(PARTS); sk = hx(C['skin']); red = hx(C.get('red', 'd0503c')); jw, jy, ch = C.get('jaw', (.135, .125, .125)), C.get('jy', -.095), C.get('cheek', .066); w, h, cv, my = E['mouth'][:4]; top = E.get('top', .42)
    def ap(x, y): yy = y - my - cv * (x * x) / .06; hh = np.where(yy > 0, h * top, h); return ((np.abs(x / w) ** 2.3 + np.abs(yy / hh) ** 2.3) ** (1 / 2.3) - 1) * min(w, h) * .9
    f = F((-.27, -.29, -.24), (.27, .27, .30), .0034); f.ell((0, .02, -.015), C.get('skull', (.172, .182, .172))); f.ell((0, jy, .012), jw, k=.07); [f.ell((q * .088, -.062 + E.get('puff', 0) * .012, .088), (ch, ch * .92, ch * .8), k=.045) for q in (-1, 1)]; ny = -.028; nr = C.get('nose', .036); f.ell((0, ny, .182), (nr * 1.1, nr * .92, nr), k=.022); [f.ell((q * nr * .95, ny - nr * .22, .170), nr * .60, k=.012) for q in (-1, 1)]; [f.ell((q * nr * .52, ny - nr * .86, .186), nr * .24, k=.006, op='sub') for q in (-1, 1)]; f.ell((0, .055, .150), (.10, .022, .03), k=.03); f.ell((0, C.get('chin', -.195), .085), (.045, .032, .04), k=.03)
    for q in (-1, 1): Re = rot(0, q * .5, q * -.16); f.ell((q * .180, -.020, -.012), (.021, .056, .040), Re, k=.014); f.ell((q * .200, -.012, .004), (.013, .036, .022), Re, k=.010, op='sub')
    ex, ey, er = C.get('eye', (.066, .022, .052)); [f.ell((q * ex, ey, .128), er * 1.03, k=.012, op='sub') for q in (-1, 1)]
    # lips are a soft ridge that follows the opening; the mouth itself is carved out behind it
    X, Y, Z = np.meshgrid(*f.ax, indexing='ij'); q = ap(X, Y); fr = ss(.02, .10, Z); f.d -= (.0075 * C.get('lipk', 1) * np.exp(-((q - .006) / .0085) ** 2) * fr).astype('f4'); zc = .150 - (X / .16) ** 2 * .10; cav = np.maximum(q, zc - .055 - Z); f.put((slice(None),) * 3, cav.astype('f4'), .006, 'sub')
    lipc = hx(C.get('lip', 'c8604e')); bl = E.get('blush', .5); wr = C.get('wrinkle', 0)
    def col(V, N):
        x, y, z = V.T; c = mix(sk[None] * np.ones((len(V), 1)), red, .62 * bl * np.exp(-(((np.abs(x) - .102) / .042) ** 2 + ((y + .058) / .034) ** 2)) * ss(.02, .08, z)); c = mix(c, red, .34 * np.exp(-((x / .036) ** 2 + ((y - ny) / .034) ** 2)) * ss(.12, .18, z)); c = mix(c, red, .30 * ss(.165, .195, np.abs(x)) * ss(.09, -.06, np.abs(y + .02))); a = ap(x, y); fr = ss(.05, .10, z); c = mix(c, lipc, (C.get('lipa', .55)) * ss(.0145, .007, a) * fr); c = mix(c, hx('3a0508'), ss(.0015, -.0025, a) * fr); c = mix(c, hx('7a4a3a'), .28 * np.exp(-((y - ey + er * .98 + .010 * np.cos(x * 40)) / .006) ** 2) * ss(er, er * .5, np.abs(np.abs(x) - ex)) * fr * (1 + wr))
        if C.get('stubble'): c = mix(c, hx('5a6468'), C['stubble'] * ss(-.062, -.11, y) * ss(-.02, .06, z) * ss(.0, .02, a) * (.75 + .5 * vn(V * 300)))
        if E.get('dark'): c = mix(c, hx('3a4a86'), E['dark'] * ss(-.02, .14, y) * ss(0, .1, z))
        return c * (1 + .05 * (fbm(V * 22, 2, 4) - .5)[:, None])
    def dsp(V, N):
        x, y, z = V.T; d = np.zeros(len(V)); fr = ss(.06, .12, z)
        if wr: d -= wr * .0035 * fr * sum(np.exp(-((y - yy - .014 * np.cos(x * 14)) / .0032) ** 2) for yy in (.098, .118, .138)) * ss(.11, .06, np.abs(x)); xx = np.abs(x); t = (y + .045) / -.075; d -= wr * .0045 * fr * np.exp(-((xx - .050 - .030 * t) / .0042) ** 2) * ss(-.1, .15, t) * ss(1.1, .8, t)
        if E.get('knit'): d -= E['knit'] * .0055 * fr * (np.exp(-((np.abs(x) - .011) / .0036) ** 2) * ss(.030, .012, np.abs(y - .062)))
        return d
    f.mesh('skin', col, dsp)
    # teeth: two arches of separate rounded teeth clipped by the lips' opening
    if E.get('teeth', 1):
        g = F((-.14, my - .11, .05), (.14, my + .09, .19), .0028)
        def arch(y0, y1, n, wd, z0, lo):
            for i in range(n): x = (i - (n - 1) / 2) * wd; z = z0 - (x / .16) ** 2 * .22; k = wd * .52; g.ell((x, (y0 + y1) / 2 + cv * x * x / .06, z), (k, abs(y1 - y0) / 2, .013), rot(0, -x * 3.2, 0), k=.0022, e=3.2)
        if E.get('teeth', 1) in (1, 3): arch(my + h * top + .012, my + h * top - max(.017, min(.028, h * .62)), 9, .0225, .146, 0)
        if E.get('teeth') in (2, 3): arch(my - h - .012, my - h + max(.013, min(.022, h * .5)), 9, .0205, .140, 1)
        if E.get('teeth') == 4: arch(my + h * top + .012, my + .001, 9, .0225, .146, 0); arch(my - .001, my - h - .012, 9, .0205, .143, 1)
        X, Y, Z = np.meshgrid(*g.ax, indexing='ij'); g.d = np.maximum(g.d, (ap(X, Y) - .010).astype('f4')); g.mesh('tooth', hx('fbf6ea'))
    if h > .02: g = F((-.10, my - h - .04, .03), (.10, my + .04, .17), .0032); t = E.get('tongue', 0); g.ell((0, my - h * .95 + cv * 0, .098 + t * .02), (w * .62, h * .46, .05)); g.ell((0, my - h * .55, .115), (.004, h * .2, .04), k=.012, op='sub'); g.mesh('mouth', hx('e0626a'))
    # eyes
    lk = E.get('look', (0, 0)); op = E.get('open', 1); ir = E.get('iris', .50)
    for q in (-1, 1):
        c = A([q * ex, ey, .128]); Re = rot(-lk[1], lk[0] - q * .05, 0); s = E.get('es', {}).get(q, 1)
        def ec(U, q=q): r = np.arccos(np.clip(U[:, 2], -1, 1)); a = np.arctan2(U[:, 1], U[:, 0]); c = mix(np.tile(hx('fbfaf6'), (len(U), 1)), hx('e8a8a0'), .5 * ss(.75, 1.35, r)); ic = mix(np.tile(hx(C.get('iris', '4a2814')), (len(U), 1)), hx('a8683a'), ss(-.2, -1, U[:, 1] / (np.sin(r) + 1e-6)) * .9 + .12 * np.sin(a * 23) * ss(.1, ir, r)); c = np.where((r < ir)[:, None], ic, c); c = np.where(((r < ir) & (r > ir * .88))[:, None], hx('160a06'), c); c = np.where((r < ir * E.get('pupil', .55))[:, None], hx('050304'), c); hl = lambda px, py, rr: np.hypot(U[:, 0] - px, U[:, 1] - py) < rr; W = hl(-.20, .24, .13 * E.get('shine', 1)) | (hl(.17, -.16, .065 * E.get('shine', 1))); return np.where((W & (U[:, 2] > 0))[:, None], A([1.6, 1.6, 1.6]), c)
        ball(c, er, 'eye', ec, Re)
        # lids: a slightly larger shell that closes by turning about the x axis
        for up in (1, -1):
            a = (1.18 - op * 1.02 * s) if up > 0 else (E.get('low', .0) - .92); tilt = E.get('lid', 0) * q * up; R = rot(0, 0, tilt); g = F(c - .075, c + .075, .0030); g.ell(c, er * 1.10, k=.0); X = np.stack(np.meshgrid(*g.ax, indexing='ij'), -1) - c; X = X @ R; ang = np.arctan2(X[..., 1], X[..., 2]); inn = np.linalg.norm(X, axis=-1); th = (.62 - (a if up > 0 else 0) * 1.25) if up > 0 else (-.95 + (a + .92) * 1.0); cut = (th - ang) * inn if up > 0 else (ang - th) * inn; b = -cut if False else cut; g.d = np.maximum(g.d, b.astype('f4')); g.d = np.maximum(g.d, (er * 1.005 - inn).astype('f4')); g.d = np.maximum(g.d, (-.030 - X[..., 2]).astype('f4'))
            lc = mix(sk, hx(C.get('shadow', 'c87a66')), C.get('shk', .30)) if up > 0 else sk
            if (g.d < 0).any(): g.mesh('skin', lambda V, N, lc=lc: np.tile(lc, (len(V), 1)))
            if up > 0: t = np.linspace(-1.12, 1.12, 40); L = A([[math.sin(x) * er * 1.10, math.sin(th) * er * 1.11 * math.cos(x) ** .8, math.cos(th) * math.cos(x) * er * 1.11] for x in t]) @ R.T + c; tube(L, [.0012, .0042 * C.get('lash', 1), .0050 * C.get('lash', 1), .0042 * C.get('lash', 1), .0012], 'black', hx('120a08'))
            if up > 0 and C.get('lashes'):
                for j in range(6): x = q * (.25 + j * .14); p = A([math.sin(x) * er * 1.10, math.sin(th) * er * 1.11 * math.cos(x) ** .8, math.cos(th) * math.cos(x) * er * 1.11]); d = A([q * (.25 + j * .16), .9, .55]); tube([(p + d * u * .021 + A([0, .010 * u * u, 0])) @ R.T + c for u in np.linspace(0, 1, 6)], [.0022, .0004], 'black', hx('120a08'), 6)
        by, bt, bb = E.get('brow', (.0, 0, 0)); t = np.linspace(-1, 1, 22); bw = C.get('brow', (.040, .0105)); g = F((q * ex - .085, ey + .02, .07), (q * ex + .085, ey + .165, .235), .0030); L = [[q * ex + x * bw[0] * 1.12, ey + er + .022 + by + x * q * bt * .034 + bb * (1 - x * x) * .02 - .004 * x * x, .180 - .035 * (x * x) - .022 * max(0, x * q) + .006] for x in t]; g.chain(L, [bw[1] * (.95 if q > 0 else .4), bw[1] * 1.12, bw[1] * (.4 if q > 0 else .95)], k=.004, flat=.7, up=(0, 0, 1)); g.mesh('hair', lambda V, N: hx(C['browc'])[None] * (.85 + .5 * vn(V * [420, 90, 90]))[:, None], lambda V, N: .0016 * np.sin(np.abs(V[:, 0]) * 420 - V[:, 1] * 260))
    C['hair'](E)
    if E.get('sweat'):
        for (x, y, z, r) in ((.150, .105, .092, .013), (-.158, .060, .080, .011), (.172, .015, .055, .009))[:E['sweat']]: g = F((x - .05, y - .05, z - .05), (x + .05, y + .06, z + .05), .0022); g.ell((x, y, z), r, k=0); g.cap((x, y, z), (x, y + r * 2.3, z - .004), r * .8, .001, k=.006); g.mesh('wet', hx('d8f0ff'))
    if E.get('drool'): x = w * .66; y = my + cv * x * x / .06 - h * .5; g = F((x - .03, y - .11, .10), (x + .03, y + .03, .19), .0022); g.cap((x, y, .150), (x + .002, y - .045, .152), .004, .0065, k=0); g.ell((x + .002, y - .050, .153), (.0085, .0105, .0085), k=.006); g.mesh('wet', hx('e0f4ff'))
    p, R, s = P
    for i in range(k0, len(PARTS)): V, *o = PARTS[i]; PARTS[i] = ((V * s) @ R.T + p, *o)
# ---- hands: a palm, four fingers and a thumb. local: fingers up +y, palm toward +z, thumb on the side given by q
def hand(p, R, q, C, curl=.2, spread=.12, s=1., point=False, nail=None):
    f = F((-.10, -.075, -.075), (.10, .155, .10), .0030); f.ell((0, .010, 0), (.040, .046, .019), k=0, e=2.6); f.ell((q * -.026, -.010, .012), (.018, .028, .013), k=.012); f.cap((0, -.03, 0), (0, -.09, 0), .026, .027, k=.02); T = []
    for i, (x, L, r) in enumerate(((-.030, .058, .0118), (-.010, .068, .0124), (.011, .064, .0121), (.031, .050, .0108))):
        x *= -q; a = curl if not (point and i == 0) else .06; a = 1.55 if point and i else a; sp = -x * 6.2 * spread / .12 * .30; P = [A([x, .046, 0.])]; d = 0
        for l, m in ((L * .46, 1), (L * .30, 1.25), (L * .24, .9)): d += a * m; P.append(P[-1] + l * A([-math.sin(sp) * math.cos(d), math.cos(d) * math.cos(sp), math.sin(d)]))
        f.chain(P, [r * 1.06, r * 1.02, r * .96, r * .86], k=.0035); T.append((P[-1], P[-1] - P[-2], d, r))
    th = .2 + curl * .35; P = [A([q * .026, -.016, .010]), A([q * (.052 + .01 * spread / .12), .012, .018 + .01 * th]), A([q * (.066 + .014 * spread / .12 - .02 * th), .040, .026 + .022 * th])]; f.chain(P, [.0150, .0132, .0112], k=.008); T.append((P[-1], P[-1] - P[-2], .3, .0112)); sk = hx(C['skin']); red = hx(C.get('red', 'd0503c')); nc = nail or C.get('nail'); 
    def col(V, N):
        c = np.tile(sk, (len(V), 1))
        for t, d, _, r in T: c = mix(c, red, .26 * np.exp(-((np.linalg.norm(V - t, axis=1)) / .012) ** 2))
        c = mix(c, red, .16 * ss(0, .02, V[:, 2]) * ss(.05, 0, np.abs(V[:, 1]))); return mix(c, hx('8a4030'), .30 * ss(.010, .016, V[:, 2]) * (np.exp(-((V[:, 1] - .024 - V[:, 0] * .3) / .0022) ** 2) + np.exp(-((V[:, 1] - .006 + V[:, 0] * .25) / .0022) ** 2)) * ss(.034, .026, np.abs(V[:, 0])))
    k0 = len(PARTS); f.mesh('skin', col)
    for t, d, a, r in T: d = d / np.linalg.norm(d); b = A([0, math.sin(a), -math.cos(a)]); b = b - d * (b @ d); b /= np.linalg.norm(b); Rn = np.stack([np.cross(d, b), d, b], 1); ball(t + b * r * .62 + d * r * .12, (r * .62, r * .82, r * .30), 'lens' if nc else 'skin', hx(nc) if nc else mix(sk, hx('ffe0d6'), .7), Rn, 14)
    for i in range(k0, len(PARTS)): V, *o = PARTS[i]; PARTS[i] = ((V * s) @ R.T + A(p), *o)
def aim(d, palm):   # a frame whose +y runs along d and whose +z leans to `palm`
    y = A(d, float); y /= np.linalg.norm(y); z = A(palm, float); z = z - y * (z @ y); z /= np.linalg.norm(z); return np.stack([np.cross(y, z), y, z], 1)
def folds(V, N, k=1): return k * (.0085 * (fbm(V * [9, 5, 9], 3, 5) - .5) + .0045 * np.sin(V[:, 1] * 62 + 9 * fbm(V * 7, 2, 8)) * ss(.35, .7, fbm(V * 5, 2, 3)))
def torso(C, m, col, w=.19, belly=.14, neck=.0, hs=0., y=0., disp=None, arms=(), sleeve=(.066, .050, .044), cuff=None, h=.0034):
    """one garment: trunk and both sleeves grow into each other"""
    f = F((-.52, -.30 + y, -.24), (.52, .92, .50), h); f.ell((0, -.02 + y, 0), (w * 1.02, .26, belly), k=0, e=2.4); f.ell((0, .10 + y, 0), (w * .96, .13, .115), k=.05); f.cap((-w * .72, .165 + y + hs, -.005), (w * .72, .165 + y + hs, -.005), .070, .070, k=.05); f.ell((0, .215 + y + hs * .5, -.01), (.085, .055, .075), k=.04)
    for (a, b, c) in arms: f.chain([a, b], sleeve[:2], k=.030); f.chain([b, c], sleeve[1:], k=.016)
    f.mesh(m, col, disp or folds); return f
def ring(c, d, r, t, m, col, n=48): R = aim(d, (0.1, .2, 1)); a = np.linspace(0, 2 * PI, n); tube([A(c) + R @ A([math.cos(x) * r, 0, math.sin(x) * r]) for x in a], t, m, hx(col), 10)
# ---- hairdos (head space)
def curls(col, col2, n=170, rad=.215, r=.044, low=-.10, front=.095):
    def go(E):
        G = []; g = PI * (3 - 5 ** .5)
        for i in range(n * 2):
            y = 1 - (i + .5) / n; 
            if y < -.75: break
            q = math.sqrt(max(0, 1 - y * y)); a = i * g; p = A([math.cos(a) * q * rad * 1.02, y * rad * .92 + .055, math.sin(a) * q * rad * .95 - .035]); 
            if p[1] < low or (p[2] > .02 and p[1] < front + .03 * math.cos(p[0] * 30) and abs(p[0]) < .165): continue
            G.append(p)
        G = A(G); f = F((-.31, -.22, -.31), (.31, .35, .25), .0042); f.ell((0, .055, -.035), (rad * .93, rad * .86, rad * .86)); f.d = np.maximum(f.d, 0) + .03; rs = np.random.RandomState(3); sz = rs.uniform(.82, 1.18, len(G)) * r; [f.ell(p, q, k=.004) for p, q in zip(G, sz)]; ax = G - A([0, .04, -.035]); ax /= np.linalg.norm(ax, axis=1, keepdims=True); ph = rs.uniform(0, 6.28, len(G))
        def near(V): D = np.stack([np.linalg.norm(V - p, axis=1) / q for p, q in zip(G, sz)], 1); j = D.argmin(1); d = V - G[j]; n_ = ax[j]; u = np.cross(n_, [0, 1, .3]); u /= np.linalg.norm(u, axis=1, keepdims=True); v = np.cross(n_, u); a = np.arctan2((d * v).sum(1), (d * u).sum(1)); t = np.arccos(np.clip((d * n_).sum(1) / (np.linalg.norm(d, axis=1) + 1e-9), -1, 1)); return np.sin(t * 7.5 - a + ph[j]), t
        def dsp(V, N): w, t = near(V); return .0052 * w
        def cl(V, N): w, t = near(V); return mix(np.tile(hx(col), (len(V), 1)), hx(col2), ss(-.8, 1, w)) * (.75 + .5 * ss(-.05, .25, V[:, 1]))[:, None]
        f.mesh('hair', cl, dsp)
    return go
def tufts(L, col, col2, cap=None, groove=400, gd=.0020, h=.0029, k=.010):
    """L: list of (points, radii); cap: ellipsoids underneath"""
    def go(E):
        f = F((-.30, -.27, -.30), (.30, .36, .30), h)
        for c, r in cap or (): f.ell(c, r, k=.02)
        for P, r in L:
            P = A(P, float); t = np.linspace(0, 1, 12); i = np.linspace(0, 1, len(P)); Q = np.stack([np.interp(t, i, P[:, a]) for a in range(3)], 1)
            for _ in range(2): Q[1:-1] = (Q[:-2] + Q[1:-1] * 2 + Q[2:]) / 4
            f.chain(Q, r, k=k)
        f.mesh('hair', lambda V, N: mix(np.tile(hx(col), (len(V), 1)), hx(col2), ss(.35, .8, fbm(V * [60, 12, 40], 3, 2))), lambda V, N: gd * np.sin(groove * (V[:, 0] + .22 * V[:, 2] + .06 * np.sin(V[:, 1] * 22))))
    return go
def specs(col='1a1412', r=.060, lens=None, y=.022, sq=2.4, th=.0052, gold=False, z=.186, x=.066):
    for q in (-1, 1):
        a = np.linspace(0, 2 * PI, 60); s = lambda t: np.sign(t) * np.abs(t) ** (2 / sq); P = np.stack([q * x + s(np.cos(a)) * r, y - .004 + s(np.sin(a)) * r * .86, z - .02 * np.abs(q * x + np.cos(a) * r) / .12], 1); tube(P, th, 'gold' if gold else 'black', hx(col), 10); tube([[q * (x + r), y + .008, z - .025], [q * .185, y + .008, .06], [q * .193, y + .004, -.02]], th * .8, 'gold' if gold else 'black', hx(col), 8)
        if lens: n = len(P); V = np.concatenate([P * [1, 1, 1], P.mean(0)[None] + [[0, 0, .010]]]); add(V, A([[n, i, (i + 1) % n, (i + 1) % n] for i in range(n)]), lens, np.tile(hx('2a1408') if lens == 'lens' else A([1., 1, 1]), (n + 1, 1)))
    tube([[-x + r, y + .012, z], [0, y + .022, z + .010], [x - r, y + .012, z]], th, 'gold' if gold else 'black', hx(col), 8)
# ---- cast --------------------------------------------------------------------------------------------------------------
def hood_hair():
    L = []; rs = np.random.RandomState(5)
    for i in range(62):
        a = rs.uniform(0, 2 * PI); t = rs.uniform(.05, 1.15); d = A([math.sin(t) * math.cos(a), math.cos(t), math.sin(t) * math.sin(a)]); b = d * [.180, .185, .180] + [0, .035, -.02]
        if b[2] > .05 and b[1] < .115: continue
        o = d + A([.25, .35, .10]) * .5; o /= np.linalg.norm(o); l = rs.uniform(.055, .095); L.append(([b, b + o * l * .55, b + o * l + A([.02, -.012, .01])], [.034, .026, .003]))
    for x in np.linspace(-.13, .13, 8): L.append(([[x, .165, .10], [x * 1.05 + .012, .135, .168], [x * 1.1 + .034, .088 + .02 * math.sin(x * 40), .182]], [.030, .024, .003]))
    for q in (-1, 1): L.append(([[q * .165, .10, .03], [q * .185, .03, .045], [q * .176, -.035, .055]], [.026, .018, .003]))
    return tufts(L, '3a2012', '8a5a34', cap=[((0, .045, -.03), (.186, .182, .178))])
def bob_hair():
    L = []
    for x in np.linspace(-1, 1, 15): a = x * 1.15; L.append(([[.05, .222, .02], [math.sin(a) * .15 + .02, .185, .06 + .09 * math.cos(a)], [math.sin(a) * .200, .085 + .012 * math.cos(x * 9), .02 + .165 * math.cos(a)]], [.030, .036, .016]))
    for q in (-1, 1):
        for z in np.linspace(.09, -.16, 8): L.append(([[q * .08, .20, z * .6], [q * .200, .10, z], [q * .222, -.04, z * .95], [q * .185, -.135, z * .9 + .02]], [.034, .040, .042, .012]))
    for x in np.linspace(-.17, .17, 9): L.append(([[x * .5, .20, -.10], [x, .10, -.20], [x * 1.1, -.04, -.21], [x, -.13, -.17]], [.034, .042, .042, .014]))
    return tufts(L, '6a1a24', 'c04a48', cap=[((0, .05, -.035), (.190, .188, .180))], gd=.0012)
def oji_hair():
    def go(E):
        L = []
        for q in (-1, 1):
            for i in range(9): z = .055 - i * .030; L.append(([[q * (.172 - .0 * i), .075 - .006 * i, z], [q * .192, .045, z - .018], [q * .186, -.005 - .012 * (i > 1) * min(i, 5), z - .032]], [.013, .021, .005]))
        for x in np.linspace(-.15, .15, 9): L.append(([[x, .05, -.165], [x, -.02, -.185], [x, -.09, -.165]], [.016, .024, .006]))
        tufts(L, '2a2624', '8a8480')(E)
        for i in range(9): z = .105 - i * .026; w = .33 + .03 * math.sin(i); t = np.linspace(0, 1, 26); P = [[-.168 + w * u, .02 + math.sqrt(max(0, 1 - ((-.168 + w * u) / .190) ** 2 - ((z + .012) / .19) ** 2)) * .186 + .0015, z + .018 * math.sin(u * 3)] for u in t]; tube(P, [.0042, .0042, .0036, .0008], 'hair', hx('241e1c'), 8)
    return go
def tencho_hair():
    L = []
    for i, x in enumerate(np.linspace(-.17, .165, 17)): h = .20 + .030 * math.cos((x + .02) * 8); L.append(([[-.075 + x * .10, .150, .135], [x * .8, h + .035, .10], [x * 1.05, h - .01 - abs(x) * .22, -.02], [x * 1.0, .05, -.17]], [.020, .034, .040, .020]))
    for q in (-1, 1): [L.append(([[q * .165, .115, z], [q * .186, .045, z - .008], [q * .178, -.03 - .02 * (z < 0), z - .016]], [.024, .018, .004])) for z in (.065, .03, -.01, -.05, -.09, -.13)]
    base = tufts(L, '0c0a0c', '2c2a34', cap=[((0, .05, -.03), (.186, .182, .176))], groove=430, gd=.0022)
    def go(E):
        base(E); my = E['mouth'][3]; f = F((-.14, -.17, .08), (.14, .0, .25), .0028); up = E.get('mup', 0)
        for q in (-1, 1): f.chain([[q * .002, -.074 + up, .196], [q * .034, -.078 + up, .194], [q * .070, -.092 + up, .174], [q * .102, -.084 + up, .144], [q * .122, -.056 + up, .124]], [.019, .0235, .0225, .013, .003], k=.004)
        f.mesh('hair', lambda V, N: mix(np.tile(hx('0c0a0c'), (len(V), 1)), hx('38343c'), ss(.4, .8, fbm(V * [40, 120, 40], 3, 6))), lambda V, N: .0024 * np.sin(np.abs(V[:, 0]) * 330 - V[:, 1] * 260))
    return go
def flower(V, bg, cs, sc=11, s=0):   # printed cotton
    p = V * sc; i = np.floor(p[:, :2]); c = np.tile(hx(bg), (len(V), 1)); b = np.full(len(V), 9.)
    for a in (-1, 0, 1):
        for d in (-1, 0, 1): j = i + [a, d]; J = np.c_[j, V[:, 2] > 0]; ox, oy, r, h, tn = [_h(J, s + z) for z in range(5)]; x, y = p[:, 0] - j[:, 0] - .2 - .6 * ox, p[:, 1] - j[:, 1] - .2 - .6 * oy; q = np.hypot(x, y); A_ = np.arctan2(y, x); R = (.30 + .20 * r) * (.70 + .30 * np.cos(A_ * 5 + tn * 6)); cc = A([hx(k) for k in cs])[(h * len(cs)).astype(int) % len(cs)]; c = mix(c, cc * (1.08 - .4 * (q / R)[:, None]), ss(R + .035, R - .035, q)); c = mix(c, hx('ffd23c'), ss(.13, .07, q))
    return c
def leopard(V):
    p = V * 21; i = np.floor(p[:, :2]); d1 = np.full(len(V), 9.); 
    for a in (-1, 0, 1):
        for d in (-1, 0, 1): j = i + [a, d]; J = np.c_[j, j[:, 0] * 0]; x = p[:, 0] - j[:, 0] - _h(J, 1); y = p[:, 1] - j[:, 1] - _h(J, 2); d1 = np.minimum(d1, np.hypot(x, y * 1.2) + .16 * (_h(J, 3) - .5))
    n = vn(p * 1.9, 5); c = mix(np.tile(hx('e8b45c'), (len(V), 1)), hx('b8702a'), ss(.30, .20, d1)); return mix(c, hx('1c0e08'), ss(.15, .23, d1) * ss(.45, .36, d1) * ss(.30, .38, n))
CAST = dict(
    oba=dict(skin='f8c8ae', red='ee4a58', eye=(.064, .020, .050), jaw=(.150, .118, .125), cheek=.076, nose=.034, brow=(.034, .0062), browc='5a2a5a', lip='d8304a', lipa=.92, lash=1.2, lashes=1, shadow='8a5ac8', shk=.75, wrinkle=.55, nail='e0305a'),
    oji=dict(skin='eab088', red='d8482f', eye=(.062, .022, .044), jaw=(.140, .130, .128), cheek=.068, nose=.047, brow=(.040, .0125), browc='2a2420', lip='c06a54', lipa=.35, stubble=.42, wrinkle=.8),
    waka=dict(skin='f6c8a6', red='e8604c', eye=(.065, .018, .053), jaw=(.118, .125, .118), cheek=.058, nose=.028, brow=(.038, .0098), browc='4a2a18', lip='d07060', lipa=.45, iris='3a2412'),
    oba2=dict(skin='f0be9c', red='dc5248', eye=(.066, .018, .050), jaw=(.128, .130, .118), cheek=.060, nose=.031, chin=-.205, brow=(.040, .0060), browc='4a1a1c', lip='c0142c', lipa=.98, lipk=1.3, lash=1.6, lashes=1, shadow='2f9a9a', shk=.8, wrinkle=.35, nail='c0142c'),
    tencho=dict(skin='e8a880', red='d43c28', eye=(.062, .020, .046), jaw=(.162, .125, .130), jy=-.105, cheek=.070, nose=.050, chin=-.215, brow=(.050, .0165), browc='0e0c0e', lip='b85a48', lipa=.45, stubble=.30, wrinkle=.5))
CAST['oba']['hair'] = curls('8a3a9a', 'd890e0'); CAST['oji']['hair'] = oji_hair(); CAST['waka']['hair'] = hood_hair(); CAST['oba2']['hair'] = bob_hair(); CAST['tencho']['hair'] = tencho_hair()
FACE = dict(   # mouth = half width, half height, curve, centre
    want=dict(mouth=(.062, .036, .040, -.118), teeth=1, open=.98, iris=.56, shine=1.35, brow=(.010, -.35, .7), blush=.9, look=(0, -.10), puff=1),
    reach=dict(mouth=(.066, .030, -.004, -.124), teeth=4, open=1.08, iris=.40, brow=(-.012, .95, .1), knit=1, blush=.7, sweat=2, look=(0, -.12), lid=.16),
    get=dict(mouth=(.074, .058, .046, -.112), teeth=1, open=1.02, iris=.60, shine=1.5, low=.22, brow=(.022, -.15, 1.), blush=1.2, tongue=.5, puff=1.6, look=(0, .10)),
    stern=dict(mouth=(.052, .012, -.050, -.132), teeth=0, open=.70, iris=.44, brow=(-.020, 1.10, .1), knit=1.2, blush=.3, lid=.22, look=(0, -.06)),
    shout=dict(mouth=(.070, .060, .006, -.140), teeth=3, open=1.06, iris=.36, brow=(-.016, 1.25, .15), knit=1.4, blush=1.3, lid=.20, sweat=1, look=(0, -.05), mup=.014),
    shock=dict(mouth=(.040, .066, -.004, -.150), teeth=1, open=1.32, iris=.26, pupil=.6, brow=(.030, -.75, .5), blush=.0, dark=.42, sweat=3, mup=.016, tongue=0))
def nametag(c, w, h, y0, R):
    p = f'{OUT}/_tag.png'
    if not os.path.exists(p):
        fd = os.environ.get('FONTS', ''); im = Image.new('RGB', (640, 360), '#fdfcf6'); d = ImageDraw.Draw(im); ft = lambda n, s: ImageFont.truetype(f'{fd}/{n}', s); d.rectangle([0, 0, 640, 104], fill='#d8181e'); d.text((320, 52), 'スーパーはんがく屋', font=ft('DelaGothicOne.ttf', 54), fill='#fff', anchor='mm'); d.text((320, 226), '店　長', font=ft('DelaGothicOne.ttf', 168), fill='#141414', anchor='mm'); im.save(p)
    n = 12; V = []; uv = []; Q = []
    for j in (0, 1):
        for i in range(n + 1): x = (i / n - .5) * w; V.append([x, (j - .5) * h, -x * x * 1.6]); uv.append((i / n, j))
    Q = [[i, i + 1, n + 2 + i, n + 1 + i] for i in range(n)]; add(A(V) @ R.T + A(c), A(Q), 'lens', None, uv, p); tube([A(v) @ R.T + A(c) for v in [V[i] for i in range(n + 1)] + [V[2 * n + 1 - i] for i in range(n + 1)] + [V[0]]], .0035, 'gold', hx('d0a040'), 8)
def scene(who, pose):
    C = CAST[who]; E = dict(FACE[pose]); PARTS.clear(); low = pose == 'get'; dy = -.17 if low else 0; boss = who == 'tencho'; S = {}
    # joints (figure space: 0 = bottom of the picture, 1 = top)
    by = .20 + dy + (.02 if boss else 0); hy = .640 + dy + (.02 if boss else 0); sh = by + .165; tl = dict(oba=.05, oji=-.04, waka=.05, oba2=-.05).get(who, 0); hs = 1.06 if not boss else 1.0; w = dict(oba=.195, oji=.175, waka=.165, oba2=.165, tencho=.205)[who]
    if pose == 'want': arms = [((q * w * .92, sh, 0), (q * (w + .055), by + .015, .10), (q * .070, by + .100, .235)) for q in (-1, 1)]; H = [(aim((-q * .35, .92, .18), (-q * .8, .1, -.55)), .55, .10) for q in (-1, 1)]
    elif pose == 'reach': arms = [((q * w * .92, sh, .02), (q * (w + .075), by + .055, .20), (q * .205, by + .120, .40)) for q in (-1, 1)]; H = [(aim((-q * .10, .80, .60), (0, -.55, .85)), .42, .26) for q in (-1, 1)]; hy -= .015; tl *= .4
    elif pose == 'get': arms = [((q * w * .92, sh + .02, 0), (q * (w + .150), sh + .125, .05), (q * .245, sh + .385, .075)) for q in (-1, 1)]; H = [(aim((-q * .12, 1, .05), (-q * .7, .1, .75)), .30, .16) for q in (-1, 1)]
    elif pose == 'stern': arms = [((q * w * .94, sh, 0), (q * (w + .070), by - .02, .10), (q * -.055, by + (.045 if q > 0 else .005), .215)) for q in (-1, 1)]; H = [(aim((-q * 1, .22, .15), (0, .15, -1)), .35, .06) for q in (-1, 1)]
    elif pose == 'shout': arms = [((-w * .94, sh, .03), (-(w + .070), by + .075, .16), (-.150, by + .150, .375)), ((w * .94, sh, 0), (w + .125, by - .025, .02), (w + .020, by - .130, .07))]; H = [(aim((.18, .25, .95), (.7, -.7, .1)), .2, .08), (aim((-.8, -.45, .2), (-.2, .3, -1)), .9, .06)]
    else: arms = [((q * w * .94, sh, 0), (q * (w + .100), by + .085, .10), (q * .232, by + .300, .155)) for q in (-1, 1)]; H = [(aim((-q * .30, .95, .02), (-q * .75, .1, .35)), .22, .22) for q in (-1, 1)]; hy += .005
    T = lambda f: (lambda V, N: f(V - [0, by, 0], N)); K = dict(w=w, y=by, arms=arms); hsx = 1.12 if boss else 1.0
    def strip(V, a, b): return ss(-.35, .35, np.sin(V * b + a))
    if who == 'oba':
        torso(C, 'cloth', T(lambda V, N: flower(V, '6a1f7a', ['f05a8c', 'ffb84a', 'fff0f4', '5ac0b0'], 13)), belly=.17, sleeve=(.072, .058, .050), **K); f = F((-.20, by - .25, .02), (.20, by + .16, .30), .0044); f.ell((0, by - .05, .0), (w * 1.00, .26, .183), k=0, e=2.4); f.d = np.maximum(f.d, 0); f = F((-.22, by - .28, .02), (.22, by + .13, .30), .0040); f.ell((0, by - .02, 0), (w * 1.02 + .010, .27, .182), k=0, e=2.4); X, Y, Z = np.meshgrid(*f.ax, indexing='ij'); f.d = np.maximum(f.d, np.maximum(np.abs(X) - (.115 + .10 * ss(by - .02, by - .12, Y)), .055 - Z)).astype('f4'); f.d = np.maximum(f.d, Y - by - .095 - .10 * X * X / .02); f.mesh('cloth', T(lambda V, N: mix(np.tile(hx('fff4e6'), (len(V), 1)), hx('f07a6a'), (strip(V[:, 0], 0, 210) * .45 + strip(V[:, 1], 0, 210) * .45))), lambda V, N: folds(V, N, .5)); a = np.linspace(-1.25, 1.25, 24); tube([[math.sin(x) * .085, by + .245 - .03 * math.cos(x), .035 + .075 * math.cos(x)] for x in a], .006, 'gold', hx('e0b050')); [ball((math.sin(x) * .092, by + .232 - .045 * math.cos(x), .045 + .088 * math.cos(x)), .0125, 'lens', hx('f6efe2'), None, 14) for x in np.linspace(-1.2, 1.2, 13)]
    elif who == 'oji':
        torso(C, 'cloth', T(lambda V, N: mix(np.tile(hx('eef2f8'), (len(V), 1)), hx('8fb0dc'), strip(V[:, 0], 0, 300) * .35)), belly=.150, **K); f = F((-.24, by - .28, -.20), (.24, by + .25, .26), .0044); f.ell((0, by - .02, 0), (w * 1.02 + .012, .27, .163), k=0, e=2.4); f.ell((0, by + .10, 0), (w * .96 + .012, .135, .128), k=.05); X, Y, Z = np.meshgrid(*f.ax, indexing='ij'); f.d = np.maximum(f.d, (.026 + .52 * np.maximum(0, Y - by - .02) * (Z > 0) - np.abs(X)) * np.where(Z > 0, 1, 0) - (Z <= 0) * 1).astype('f4'); f.d = np.maximum(f.d, np.abs(X) - w * .90); f.mesh('knit', T(lambda V, N: mix(np.tile(hx('6a5a34'), (len(V), 1)), hx('8a7a48'), strip(V[:, 0], 0, 330) * .6)), lambda V, N: folds(V, N, .5) + .0014 * np.sin(V[:, 0] * 330)); f = F((-.06, by - .16, .08), (.09, by + .24, .27), .0032); f.chain([[.0, by + .195, .128], [.008, by + .10, .158], [.022, by - .10, .186]], [.012, .021, .029, .004], k=.003, flat=.42, up=(0, 0, 1)); f.ell((0, by + .200, .128), (.019, .016, .015), k=.004); f.mesh('silk', T(lambda V, N: mix(np.tile(hx('a01e2a'), (len(V), 1)), hx('e8c060'), ss(.6, .98, np.sin((V[:, 0] + V[:, 1]) * 200))))); [ball((q * .034, by - .02 - .07 * i, .176), (.008, .008, .004), 'black', hx('2a1a10'), None, 12) for i in range(2) for q in (1,)]
    elif who == 'waka':
        torso(C, 'knit', T(lambda V, N: np.where((np.abs(V[:, 1] + .02) < .040)[:, None], np.where((np.abs(V[:, 1] + .02) < .027)[:, None], hx('fff6e4'), hx('1c2a4a')), hx('f07a14'))), belly=.135, sleeve=(.070, .056, .050), **K); f = F((-.18, by + .12, -.20), (.18, by + .33, .20), .0040); a = np.linspace(0, 2 * PI, 40); f.chain([[math.cos(x) * .115, by + .225 - .035 * math.sin(x), math.sin(x) * .098 - .01] for x in a], [.034, .034], k=.004); f.mesh('knit', hx('e06a0c'), lambda V, N: folds(V, N, .7)); [tube([[q * .030, by + .19, .125], [q * .036, by + .12, .150], [q * .034, by + .04 - .02 * q, .150]], .0055, 'cloth', hx('fff6e4')) for q in (-1, 1)]
    elif who == 'oba2':
        torso(C, 'silk', T(lambda V, N: leopard(V)), belly=.135, sleeve=(.066, .052, .046), **K); f = F((-.17, by + .10, -.18), (.17, by + .32, .19), .0040); a = np.linspace(-.55, PI + .55, 34); f.chain([[math.cos(x) * .105, by + .235 - .055 * math.sin(x), math.sin(x) * .092 - .01] for x in np.linspace(.1, PI - .1, 30)][::-1], [.020, .030, .020], k=.004); f.mesh('silk', hx('14100e'), lambda V, N: folds(V, N, .4)); [tube([[math.sin(x) * (.085 + .02 * j), by + .205 - (.075 + .035 * j) * math.cos(x), .055 + (.090 + .012 * j) * math.cos(x)] for x in np.linspace(-1.35, 1.35, 60)], .0065, 'gold', hx('f0b840')) for j in (0, 1)]
    else:
        torso(C, 'cloth', T(lambda V, N: np.tile(hx('f6f6f2'), (len(V), 1))), belly=.165, sleeve=(.076, .062, .054), **K); f = F((-.24, by - .30, .0), (.24, by + .23, .30), .0040); f.ell((0, by - .02, 0), (w * 1.02 + .012, .28, .180), k=0, e=2.4); f.ell((0, by + .10, 0), (w * .96 + .012, .14, .132), k=.05); X, Y, Z = np.meshgrid(*f.ax, indexing='ij'); lim = .098 + .115 * ss(by + .00, by - .10, Y); bib = np.maximum(np.maximum(np.abs(X) - lim, Y - by - .105), .02 - Z); st = np.maximum(np.abs(np.abs(X) - .088 + .10 * np.maximum(0, Y - by - .1)) - .017, by + .08 - Y); f.d = np.maximum(f.d, np.minimum(bib, np.maximum(st, .0 - Z))).astype('f4'); f.mesh('cloth', T(lambda V, N: mix(np.tile(hx('0f7a44'), (len(V), 1)), hx('f4e8c0'), (np.exp(-((V[:, 1] - .092) / .0022) ** 2) * (np.abs(V[:, 0]) < .095)) * .7)), lambda V, N: folds(V, N, .6)); [ball((q * .086, by + .088, .172), (.013, .013, .006), 'gold', hx('e8c060'), None, 14) for q in (-1, 1)]; nametag((0, by + .030, .196), .128, .072, 0, rot(-.05, 0, 0)); g = F((-.07, by + .17, .06), (.07, by + .26, .19), .0030); [g.ell((q * .030, by + .218, .128), (.030, .020, .014), rot(0, 0, q * .15), k=.004) for q in (-1, 1)]; g.ell((0, by + .218, .136), (.011, .012, .011), k=.003); g.mesh('silk', hx('c01820'))
    # neck, collar, cuffs, hands
    f = F((-.10, by + .14, -.11), (.10, hy - .10, .12), .0040); f.cap((0, by + .14, -.01), (0, hy - .10, .0), .062, .060, k=0); f.mesh('skin', hx(C['skin']) * .93)
    if who in ('oji', 'tencho'):
        for q in (-1, 1): g = F((-.13, by + .15, -.02), (.13, by + .28, .19), .0032); g.chain([[q * .080, by + .245, .02], [q * .055, by + .225, .095], [q * .014, by + .205, .124]], [.012, .020, .010], k=.004, flat=.5, up=(q * .5, 1, .8)); g.mesh('cloth', hx('f8f8f4'))
    for (a, b, c), (R, cu, sp), q in zip(arms, H, (-1, 1)):
        d = A(c) - A(b); d = d / np.linalg.norm(d); hsz = 1.16 * hsx; fd = R[:, 1]; p = A(c) + d * .012 + fd * .060 * hsz; pt = pose == 'shout' and q < 0
        ring(A(c) - d * .004, d, .043 if who != 'tencho' else .050, .0115, 'knit' if who == 'waka' else 'cloth', dict(oba='f07a6a', oji='f4f6fa', waka='1c2a4a', oba2='14100e', tencho='f6f6f2')[who]); hand(p, R, q * (1 if (R[:, 2] @ A([0, 0, 1])) > 0 else 1) if False else handed(R, q), C, cu, sp, hsz, pt)
        if who == 'oji' and q > 0: ring(p - fd * .075, fd, .034, .007, 'gold', 'd8c080'); 
        if who == 'oba2': ring(p - fd * .070, fd, .035, .0065, 'gold', 'f0b840')
    R = rot({'reach': .10, 'get': -.16, 'shout': .06, 'shock': -.05, 'stern': .06}.get(pose, .04), {'want': -tl * 2}.get(pose, 0), tl); head((A([0, hy, .035 + (.05 if pose in ('reach', 'shout') else 0)]), R, hs), C, E); k0 = len(PARTS)
    if who == 'oji': specs('2a1c14', .056, 'glass')
    if who == 'oba2': specs('120c10', .058, 'lens', y=.158, z=.232, sq=3.0, th=.0058, gold=False); [ (tube([[q * .190, -.070 + .022 * math.sin(a), .012 + .022 * math.cos(a)] for a in np.linspace(0, 2 * PI, 30)], .0055, 'gold', hx('f0b840'))) for q in (-1, 1)]
    if who == 'oba': [ball((q * .186, -.075, .010), .0145, 'lens', hx('f8f0e4'), None, 16) for q in (-1, 1)]
    if who == 'waka':
        a = np.linspace(-1.75, 1.75, 40); tube([[math.sin(x) * .214, .02 + math.cos(x) * .235, -.02] for x in a], .013, 'black', hx('16181e'), 12)
        for q in (-1, 1): ball((q * .208, -.012, -.012), (.030, .058, .055), 'black', hx('20242c'), None, 24); ball((q * .228, -.012, -.012), (.018, .040, .038), 'lens', hx('e83a2a'), None, 24)
    for i in range(k0, len(PARTS)): V, *o = PARTS[i]; PARTS[i] = ((V * hs) @ R.T + A([0, hy, .035 + (.05 if pose in ('reach', 'shout') else 0)]), *o)
def handed(R, q): # which side the thumb is on: thumbs of a pair point at each other when the palms face the viewer
    return -q if R[2, 2] > 0 else q
def build(who, pose):
    t0 = time.time(); bpy.ops.wm.read_factory_settings(use_empty=True); _M.clear(); scene(who, pose); S = bpy.context.scene; X = lambda V: np.stack([V[:, 0], -V[:, 2], V[:, 1]], 1)
    for V, Q, m, C, uv, img, sm in PARTS:
        me = bpy.data.meshes.new(m); Q = [tuple(dict.fromkeys(q)) for q in Q.tolist()]; me.from_pydata(X(V).tolist(), [], Q); 
        if C is not None: a = me.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT'); a.data.foreach_set('color', np.c_[np.asarray(C, 'f4'), np.ones(len(V), 'f4')].astype('f4').ravel())
        if uv: u = me.uv_layers.new(name='u'); [setattr(u.data[l.index], 'uv', uv[l.vertex_index]) for l in me.loops]
        if not uv and m != 'eye': import bmesh; bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=.0008); bm.to_mesh(me); bm.free()   # marching cubes leaves slivers whose normals show up as black specks
        if sm: me.shade_smooth()
        me.materials.append(mat(m, os.path.abspath(img) if img else None)); S.collection.objects.link(bpy.data.objects.new(m, me))
    S.render.engine = 'CYCLES'; c = S.cycles; c.samples = SPP; c.use_denoising = True; c.max_bounces = 6; c.transparent_max_bounces = 6; c.device = 'CPU'; S.render.threads_mode = 'FIXED'; S.render.threads = int(os.environ.get('T', '2')); S.render.film_transparent = True; S.view_settings.view_transform = 'Khronos PBR Neutral'; S.view_settings.look = 'None'; S.view_settings.exposure = 0; S.render.image_settings.color_mode = 'RGBA'; S.render.resolution_y = HPX; S.render.resolution_x = round(HPX * .9)
    cam = bpy.data.cameras.new('c'); D = 4.2; cam.sensor_fit = 'VERTICAL'; cam.sensor_height = 24; cam.lens = 24 * D; o = bpy.data.objects.new('c', cam); S.collection.objects.link(o); o.location = (0, -D, .5); o.rotation_euler = (PI / 2, 0, 0); S.camera = o; import mathutils
    def area(loc, sz, e, col, at=(0, 0, .5)): l = bpy.data.lights.new('l', 'AREA'); l.shape = 'RECTANGLE'; l.size, l.size_y = sz; l.energy = e; l.color = col; q = bpy.data.objects.new('l', l); S.collection.objects.link(q); q.location = loc; q.rotation_euler = (mathutils.Vector(at) - mathutils.Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    area((-.9, -1.7, 1.75), (1.1, .9), 34, (1, .95, .88)); area((1.5, -1.3, .8), (.9, 1.2), 9, (.80, .90, 1)); area((-1.2, 1.1, 1.2), (.5, 1.2), 30, (1, .72, .42)); area((1.3, 1.0, 1.1), (.5, 1.2), 34, (.62, .82, 1)); area((0, -1.4, -.5), (1.4, .5), 5, (1, .85, .7)); w = bpy.data.worlds.new('w'); S.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.95, .96, 1, 1); w.node_tree.nodes['Background'].inputs[1].default_value = .30
    S.render.filepath = f'{OUT}/{who}_{pose}.png'; t1 = time.time(); bpy.ops.render.render(write_still=True); print(who, pose, 'model', round(t1 - t0, 1), 'photo', round(time.time() - t1, 1), 's', flush=True)
ALL = [f'{w}_{p}' for w in ('oba', 'oji', 'waka', 'oba2') for p in ('want', 'reach', 'get')] + [f'tencho_{p}' for p in ('stern', 'shout', 'shock')]
if __name__ == '__main__':
    import traceback
    for k in (ALL if IDS == 'all' else IDS.split(',')):
        try: build(*k.split('_'))
        except Exception: print('FAIL', k); traceback.print_exc()
