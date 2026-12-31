"""Cooks every product of the shop with Blender/Cycles and photographs it.
food.py <out dir> <id,id,...|all> [size] [samples]  ->  <id>.png (beauty, transparent) and <id>_n.png (normal xy + depth)"""
import bpy, bmesh, math, sys, os, json, time
import numpy as np
OUT, IDS = sys.argv[1:3]; SIZE = int(sys.argv[3]) if len(sys.argv) > 3 else 640; SPP = int(sys.argv[4]) if len(sys.argv) > 4 else 72
os.makedirs(OUT, exist_ok=True); PI = math.pi
R = np.random.RandomState(1)
# ---- noise -------------------------------------------------------------------------------------------------------------
def _h(i, s): x = (i[..., 0] * 374761393 + i[..., 1] * 668265263 + i[..., 2] * 2147483647 % 1000003 * 1274126177 + s * 144269) & 0xffffffff; x = ((x ^ (x >> 13)) * 1274126177) & 0xffffffff; return ((x ^ (x >> 16)) & 0xffff) / 65535.
def vn(p, s=0):
    p = np.asarray(p, float) + 1000.; i = np.floor(p).astype(np.int64); f = p - i; f = f * f * (3 - 2 * f); o = 0
    for a in (0, 1):
        for b in (0, 1):
            for c in (0, 1): o = o + _h(i + np.array([a, b, c]), s) * (f[..., 0] if a else 1 - f[..., 0]) * (f[..., 1] if b else 1 - f[..., 1]) * (f[..., 2] if c else 1 - f[..., 2])
    return o
def fbm(p, o=4, s=0, g=.5):
    p = np.asarray(p, float); a = 1.; t = 0.; r = 0.; k = 1.
    for j in range(o): r = r + a * vn(p * k, s + j * 17); t += a; a *= g; k *= 2.03
    return r / t
lerp = lambda a, b, t: a + (b - a) * t
def ss(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def ramp(t, *st):   # stops: (pos, rgb)
    t = np.asarray(t); P = [s[0] for s in st]; return np.stack([np.interp(t, P, [s[1][k] for s in st]) for k in range(3)], -1)
def hexc(h): return tuple(((int(h[i:i + 2], 16) / 255) ** 2.2) for i in (0, 2, 4))
def rot(rx=0, ry=0, rz=0):
    c, s = math.cos, math.sin; X = np.array([[1, 0, 0], [0, c(rx), -s(rx)], [0, s(rx), c(rx)]]); Y = np.array([[c(ry), 0, s(ry)], [0, 1, 0], [-s(ry), 0, c(ry)]]); Z = np.array([[c(rz), -s(rz), 0], [s(rz), c(rz), 0], [0, 0, 1]]); return Z @ Y @ X
# ---- materials ---------------------------------------------------------------------------------------------------------
M = {}
def mat(n, r=.5, sss=0., rad=(1, .4, .2), sc=.05, coat=0., cr=.05, metal=0., trans=0., bump=0., bs=60., spec=.5, col=None, alpha=1., glow=0., sheen=0., ior=1.45):
    if n in M: return M[n]
    m = bpy.data.materials.new(n); m.use_nodes = True; T = m.node_tree; b = T.nodes['Principled BSDF']; I = b.inputs
    if col is None: a = T.nodes.new('ShaderNodeAttribute'); a.attribute_name = 'Col'; T.links.new(a.outputs['Color'], I['Base Color'])
    else: I['Base Color'].default_value = (*col, 1)
    I['Roughness'].default_value = r; I['Subsurface Weight'].default_value = sss; I['Subsurface Radius'].default_value = rad; I['Subsurface Scale'].default_value = sc; I['Coat Weight'].default_value = coat; I['Coat Roughness'].default_value = cr; I['Metallic'].default_value = metal; I['Transmission Weight'].default_value = trans; I['Specular IOR Level'].default_value = spec; I['Alpha'].default_value = alpha; I['IOR'].default_value = ior
    if sheen: I['Sheen Weight'].default_value = sheen
    if glow: I['Emission Strength'].default_value = glow; I['Emission Color'].default_value = (*(col or (1, 1, 1)), 1)
    if bump: t = T.nodes.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value = bs; t.inputs['Detail'].default_value = 5; u = T.nodes.new('ShaderNodeBump'); u.inputs['Strength'].default_value = bump; u.inputs['Distance'].default_value = .02; c = T.nodes.new('ShaderNodeTexCoord'); T.links.new(c.outputs['Object'], t.inputs['Vector']); T.links.new(t.outputs[0], u.inputs['Height']); T.links.new(u.outputs[0], I['Normal'])
    M[n] = m; return m
def mesh(V, F, m, C=None, smooth=True, name='o'):
    V = np.asarray(V, 'f4'); F = np.asarray(F, 'i4'); me = bpy.data.meshes.new(name); k = F.shape[1]; me.vertices.add(len(V)); me.vertices.foreach_set('co', V.ravel()); me.loops.add(F.size); me.loops.foreach_set('vertex_index', F.ravel()); me.polygons.add(len(F)); me.polygons.foreach_set('loop_start', np.arange(0, F.size, k)); me.update(calc_edges=True); me.polygons.foreach_set('use_smooth', np.full(len(F), smooth)); me.materials.append(m)
    if C is not None:
        C = np.asarray(C, 'f4'); C = np.broadcast_to(C, (len(V), 3)); a = me.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT'); a.data.foreach_set('color', np.concatenate([np.clip(C, 0, 1), np.ones((len(V), 1), 'f4')], 1).ravel())
    o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o); return o
_ico = {}
def ico(n):
    if n not in _ico:
        b = bmesh.new(); bmesh.ops.create_icosphere(b, subdivisions=n, radius=1.); b.verts.ensure_lookup_table(); _ico[n] = (np.array([v.co[:] for v in b.verts]), np.array([[v.index for v in f.verts] for f in b.faces])); b.free()
    return _ico[n]
def grid(nx, ny): j, i = np.mgrid[0:ny - 1, 0:nx - 1]; a = (j * nx + i).ravel(); return np.stack([a, a + 1, a + nx + 1, a + nx], 1)
def many(V, F, P, Rm, S=None):   # merge copies: positions P (n,3), rotations Rm (n,3,3), scales S (n,) or (n,3)
    n = len(P); S = np.ones((n, 3)) if S is None else (np.repeat(np.asarray(S)[:, None], 3, 1) if np.ndim(S) == 1 else np.asarray(S)); W = np.einsum('nij,nvj->nvi', Rm, V[None] * S[:, None]) + np.asarray(P)[:, None]; return W.reshape(-1, 3), (F[None] + (np.arange(n) * len(V))[:, None, None]).reshape(-1, F.shape[1])
def rrot(n, tilt=PI): a = R.uniform(0, 2 * PI, n); b = R.uniform(-tilt, tilt, n); c = R.uniform(0, 2 * PI, n); return np.stack([rot(0, b[i], a[i]) @ rot(c[i], 0, 0) for i in range(n)])
# ---- shapes ------------------------------------------------------------------------------------------------------------
def body(loc, size, m, colf, rt=(0, 0, 0), e=1., e2=None, n=6, disp=None, bend=None):
    """A rounded solid. e<1 gives boxes. colf(p unit-ish, q world-ish scaled, d) -> rgb"""
    V, F = ico(n); e2 = e2 or e; u = V.copy(); r = np.hypot(u[:, 0], u[:, 1]) + 1e-9; w = np.abs(np.stack([u[:, 0] / r, u[:, 1] / r], 1)) ** e * np.sign(u[:, :2]); q = np.stack([w[:, 0] * r ** e2, w[:, 1] * r ** e2, np.sign(u[:, 2]) * np.abs(u[:, 2]) ** e2], 1); size = np.asarray(size, float); p = q * size
    d = np.zeros(len(V))
    if disp: d = disp(p, V); p = p + V * d[:, None]
    if bend: p = bend(p)
    C = colf(p, V, d) if callable(colf) else colf; Rm = rot(*rt); return mesh(p @ Rm.T + np.asarray(loc), F, m, C), (p @ Rm.T + np.asarray(loc)), (V @ Rm.T)
def tubes(L, rad, m, C, sides=8, prof=None):
    VV, FF, CC, o = [], [], [], 0; a = np.arange(sides) / sides * 2 * PI
    for k, P in enumerate(L):
        P = np.asarray(P, float); n = len(P); T = np.gradient(P, axis=0); T /= np.linalg.norm(T, axis=1, keepdims=True) + 1e-9; U = np.cross(T, [.13, .2, 1.]); U /= np.linalg.norm(U, axis=1, keepdims=True) + 1e-9; W = np.cross(T, U); r = rad[k] if np.ndim(rad) else rad; rr = r * (prof(np.linspace(0, 1, n)) if prof else np.r_[.35, np.ones(n - 2), .35]); fl = 1.
        V = P[:, None] + (U[:, None] * np.cos(a)[None, :, None] + W[:, None] * np.sin(a)[None, :, None] * fl) * rr[:, None, None]; VV.append(V.reshape(-1, 3)); j, i = np.mgrid[0:n - 1, 0:sides]; A = j * sides + i; B = j * sides + (i + 1) % sides; FF.append(np.stack([A, B, B + sides, A + sides], -1).reshape(-1, 4) + o); o += n * sides; c = C(k) if callable(C) else C; CC.append(np.broadcast_to(c, (n * sides, 3)))
    return mesh(np.concatenate(VV), np.concatenate(FF), m, np.concatenate(CC))
def sheet(w, d, h, m, C, nx=300, ny=220, mask=None):
    x, y = np.meshgrid(np.linspace(-w / 2, w / 2, nx), np.linspace(-d / 2, d / 2, ny)); z = h(x, y); V = np.stack([x, y, z], -1).reshape(-1, 3); F = grid(nx, ny)
    if mask is not None: k = mask(x, y).ravel(); F = F[k[F].all(1)]
    c = C(x, y, z).reshape(-1, 3) if callable(C) else C; return mesh(V, F, m, c)
def rrsd(x, y, w, d, r): a = np.abs(x) - w / 2 + r; b = np.abs(y) - d / 2 + r; return np.hypot(np.maximum(a, 0), np.maximum(b, 0)) + np.minimum(np.maximum(a, b), 0) - r
# ---- tableware ---------------------------------------------------------------------------------------------------------
TR = [None]
def tray(w, d, h=.26, r=.16, col=(.012, .011, .013), inner=None, gold=True, walls=(), rough=.34, z0=0.):
    TR[0] = (w, d, h, z0, len(bpy.data.objects)); 
    m = mat(f'tray{rough}', rough, spec=.45, coat=.10, cr=.22); inner = inner or col
    def hh(x, y):
        s = -rrsd(x, y, w, d, r); z = np.where(s < .035, h - .012 * ss(.012, 0, s), h * (1 - ss(.035, .115, s)) + .02); 
        for (x0, y0, x1, y1) in walls: a = np.array([x0, y0]); b = np.array([x1, y1]); q = np.clip(((x - x0) * (x1 - x0) + (y - y0) * (y1 - y0)) / ((x1 - x0) ** 2 + (y1 - y0) ** 2), 0, 1); D = np.hypot(x - x0 - q * (x1 - x0), y - y0 - q * (y1 - y0)); z = np.maximum(z, (h * .72) * (1 - ss(.018, .055, D)) + .02 * (D < .055))
        return z + z0
    def cc(x, y, z):
        s = -rrsd(x, y, w, d, r); C = np.where((s < .1)[..., None], np.array(col), np.array(inner)); g = ((s > .012) & (s < .028)) if gold else np.zeros_like(s, bool); return np.where(g[..., None], np.array([.75, .48, .13]), C)
    sheet(w, d, hh, m, cc, 420, 320, lambda x, y: rrsd(x, y, w, d, r) < 0)
    a = np.concatenate([np.linspace(q * PI / 2, (q + 1) * PI / 2, 24) for q in range(4)]); cx = np.repeat([w / 2 - r, r - w / 2, r - w / 2, w / 2 - r], 24); cy = np.repeat([d / 2 - r, d / 2 - r, r - d / 2, r - d / 2], 24); L = [(-.008, h - .004), (.006, h - .010), (.004, h - .045), (-.012, h - .06), (-.045, z0 + .03), (-.06, z0), (-.2, z0 - .001)]; n = len(a); V = np.concatenate([np.c_[cx + np.cos(a) * (r + o), cy + np.sin(a) * (r + o), np.full(n, z)] for o, z in L]); mesh(V, np.array([[j * n + i, j * n + (i + 1) % n, (j + 1) * n + (i + 1) % n, (j + 1) * n + i] for j in range(len(L) - 1) for i in range(n)]), m, np.where((V[:, 2] > h - .03)[:, None], np.array([.75, .48, .13]) if gold else np.array(col), np.array(col))); return .02 + z0
def bowl(rad=.8, h=.5, col=(.012, .01, .012), rim=(.55, .03, .02)):
    t = np.linspace(0, 1, 40); P = [(rad * (.52 + .48 * a ** .55), h * a) for a in t] + [(rad * 1.03, h * 1.005), (rad * 1.03, h * .97)]; n = 140; a = np.arange(n) / n * 2 * PI; V = np.array([[r * math.cos(b), r * math.sin(b), z] for r, z in P for b in a]); F = np.array([[j * n + i, j * n + (i + 1) % n, (j + 1) * n + (i + 1) % n, (j + 1) * n + i] for j in range(len(P) - 1) for i in range(n)]); C = np.where((V[:, 2] > h * .93)[:, None], np.array(rim), np.array(col)); mesh(V, F, mat('lacquer', .1, coat=1., cr=.04), C); mesh(np.c_[np.cos(a) * rad * .8, np.sin(a) * rad * .8, np.full(n, h * .35)], np.array([[0, i, i + 1] for i in range(1, n - 1)]), mat('lacquer'), np.array(col))
def baran(x, y, w, z=.02, h=.42, ry=0):
    n = 13; X = np.linspace(-w / 2, w / 2, n * 2 + 1); top = np.where(np.arange(n * 2 + 1) % 2, h, h * .62); V = np.concatenate([np.c_[X, np.zeros(len(X)), np.zeros(len(X))], np.c_[X, np.sin(X * 9) * .015 + .05, top]]) @ rot(0, 0, ry).T + [x, y, z]; k = len(X); mesh(V, np.array([[i, i + 1, i + 1 + k, i + k] for i in range(k - 1)]), mat('baran', .3, trans=.0, sss=.3, rad=(.2, 1, .2), sc=.1, coat=.5), hexc('3fae3a'), smooth=False)
# ---- ingredients -------------------------------------------------------------------------------------------------------
_g = None
def rice(hf, inside, box, n, tint=(1., .992, .965)):
    """grains laid on a mound: hf(x,y) height, inside(x,y) mask"""
    global _g
    if _g is None:
        V, F = ico(2); V = V.copy(); V[:, 0] *= 1 + .12 * V[:, 0]; _g = (V * [.052, .0205, .0185], F)
    x0, y0, x1, y1 = box; x = R.uniform(x0, x1, n * 2); y = R.uniform(y0, y1, n * 2); k = inside(x, y); x, y = x[k][:n], y[k][:n]; m = len(x)
    if not m: mat('rice', .30, sss=.75, rad=(1, .92, .80), sc=.07, coat=.30, cr=.14, glow=.10); return
    z = np.maximum(hf(x, y) + R.uniform(-.045, .018, m), .05); V, F = many(*_g, np.c_[x, y, z], rrot(m, .5), R.uniform(.85, 1.12, m)); c = np.repeat(np.array(tint) * R.uniform(.965, 1.0, (m, 1)), len(_g[0]), 0); mesh(V, F, mat('rice', .30, sss=.75, rad=(1, .92, .80), sc=.07, coat=.30, cr=.14, glow=.10), c)
    X, Y = np.meshgrid(np.linspace(x0, x1, 60), np.linspace(y0, y1, 60)); q = inside(X, Y).ravel(); Fm = grid(60, 60); Fm = Fm[q[Fm].all(1)]; mesh(np.stack([X, Y, hf(X, Y) - .05], -1).reshape(-1, 3), Fm, mat('rice'), np.array(tint) * .8)
def sesame(P, col=(.01, .01, .012)): V, F = ico(2); n = len(P); W, G = many(V * [.021, .012, .008], F, P, rrot(n, .3)); mesh(W, G, mat('sesame', .35), np.array(col))
GOLD = ((0, hexc('5a1f04')), (.32, hexc('a34a0c')), (.58, hexc('d98322')), (.8, hexc('efae48')), (1, hexc('f8d58a')))
def karaage(loc, s=.24, seed=0):
    o = np.array([seed * 3.1, 7, 1]); dsp = lambda p, u: (fbm(u * 1.5 + o, 3, seed) - .5) * s * .75 + (np.abs(fbm(u * 4.2 + o, 4, seed + 5) - .5) * -2 + .35) * s * .36 + (fbm(u * 15 + o, 3, seed + 9) - .5) * s * .13
    def c(p, u, d): t = .30 + 1.25 * (fbm(u * 2.4 + o, 4, seed + 2) - .5) + (d / s) * .85 + .5 * (fbm(u * 22 + o, 3, seed + 3) - .5); return ramp(t, *GOLD)
    body(loc, np.array([1.1, .9, .78]) * s * R.uniform(.92, 1.1, 3), mat('kara', .34, sss=.18, rad=(1, .45, .15), sc=.03, coat=.42, cr=.16, bump=.35, bs=70), c, R.uniform(0, 6, 3), n=6, disp=dsp)
def panko(loc, size, rt=(0, 0, 0), e=.8, seed=0, n=1500, dark=0., cs=1., bend=None):
    size = np.asarray(size, float); dsp = lambda p, u: (fbm(p * 9 + seed, 4, seed) - .5) * .05
    c0 = lambda p, u, d: ramp(.44 - dark + (fbm(p * 5 + seed, 3, seed) - .5) * .7, *GOLD); m = mat('panko', .5, sss=.12, rad=(1, .5, .2), sc=.03, coat=.14, cr=.3); o, P, N = body(loc, size, m, c0, rt, e, n=5, disp=dsp, bend=bend); k = R.randint(0, len(P), n); Q = P[k] + N[k] * .004 + R.normal(0, .012, (n, 3)); V, F = ico(1); V = V * [1, .62, .5]; V = V + (vn(V * 3.1, 4)[:, None] - .5) * V * .9; W, G = many(V, F, Q, rrot(n), R.uniform(.011, .027, n) * cs); t = np.clip(.62 - dark + R.normal(0, .17, n) + (fbm(Q * 4, 3, seed) - .5) * .7, 0, 1); mesh(W, G, m, np.repeat(ramp(t, *GOLD), len(V), 0), smooth=False)
def ebifry(loc, L=.95, rz=0, seed=0):
    b = lambda p: np.c_[p[:, 0], p[:, 1] + .10 * (p[:, 0] / L * 2) ** 2 * L, p[:, 2]]; panko(loc, (L * .46, .115, .105), (0, 0, rz), .92, seed, 1500, bend=b); Rm = rot(0, 0, rz)
    for s in (-1, 1): p = np.array([L * .46 + .10, .10 * L * .9 + s * .05, 0]) @ Rm.T + loc; body(p, (.13, .05, .018), mat('tail', .2, sss=.3, coat=.8), lambda p, u, d: ramp(ss(-.1, .12, p[:, 0]), (0, hexc('ffb070')), (1, hexc('d8320e'))), (0, -.2, rz + s * .35), n=4)
def salmon(loc, size=(.42, .2, .07), rz=0):   # grilled fillet
    def c(p, u, d): st = np.sin((p[:, 0] * 34 + 6 * np.abs(p[:, 1]) * 5 + fbm(p * 8, 3) * 3)); t = ss(.72, 1, st); g = ss(.45, .8, fbm(p * 6 + 3, 4, 5)) * (u[:, 2] > .1); a = lerp(np.array(hexc('f0783c')), np.array(hexc('ffc49a')), t[:, None]); a = lerp(a, np.array(hexc('8a3208')), (g * .75)[:, None]); sk = ss(-.5, -.8, u[:, 1]); return lerp(a, np.array(hexc('4a4440')), sk[:, None])
    body(loc, size, mat('salm', .3, sss=.35, rad=(1, .4, .2), sc=.05, coat=.55, cr=.14, bump=.25, bs=40), c, (.05, 0, rz), .55, .7, 6, lambda p, u: (np.sin(p[:, 0] * 34 + 30 * np.abs(p[:, 1]) + fbm(p * 8, 3) * 3) * .006 + (fbm(p * 5, 3) - .5) * .05))
def tamago(loc, size=(.2, .16, .13), rt=(0, 0, 0)):
    def c(p, u, d): f = np.abs(u[:, 1]) > .55; r = np.hypot(p[:, 0] / size[0], p[:, 2] / size[2]); s = .5 + .5 * np.sin(r * 17 + np.arctan2(p[:, 2], p[:, 0])); a = lerp(np.array(hexc('ffcf3c')), np.array(hexc('ffe88a')), (f * s ** 3 * .8)[:, None]); g = (1 - f) * ss(.48, .75, fbm(p * 7 + loc[0], 3, 3)); return lerp(a, np.array(hexc('b86a14')), (g * .6)[:, None])
    body(loc, size, mat('egg', .3, sss=.5, rad=(1, .7, .2), sc=.05, coat=.4, cr=.12), c, rt, .32, n=6, disp=lambda p, u: (fbm(p * 9, 3, 2) - .5) * .012)
def broccoli(loc, s=.17, seed=0):
    n = 46; k = np.arange(n) + .5; ph = np.arccos(1 - 1.15 * k / n); th = PI * (1 + 5 ** .5) * k + seed; D = np.c_[np.cos(th) * np.sin(ph), np.sin(th) * np.sin(ph), np.cos(ph)]; V, F = ico(3); V = V * (1 + (vn(V * 7, 3) - .5)[:, None] * .55); P = np.asarray(loc) + D * s * (1 + R.uniform(-.1, .12, (n, 1))) + [0, 0, s * .1]; W, G = many(V, F, P, rrot(n), R.uniform(.26, .36, n) * s); t = vn(W * 90, 2); mesh(W, G, mat('broc', .45, sss=.2, rad=(.3, 1, .2), sc=.03, coat=.25), ramp(t, (0, hexc('1d5a12')), (.6, hexc('3f9a24')), (1, hexc('86cc46')))); body(np.asarray(loc) - [0, 0, s * .35], (s * .38, s * .38, s * .7), mat('stem', .35, sss=.4, rad=(.4, 1, .3)), hexc('a8d878'), n=3)
def lettuce(loc, r=.4, seed=0, col=('3f9a26', 'c4e67a'), rz=0, amp=.10):
    n, k = 60, 180; t, a = np.meshgrid(np.linspace(0, 1, n), np.linspace(0, 2 * PI, k)); q = np.stack([np.cos(a) * 1.6, np.sin(a) * 1.6, t * 2.], -1); rr = r * t * (1 + .28 * (fbm(q * 1.5, 3, seed) - .5)); z = amp * t ** 2.2 * (np.sin(a * 11 + seed + fbm(q, 2, seed) * 5) + .6 * np.sin(a * 23 + seed * 2)) + .10 * t ** 2 + (fbm(np.stack([rr * np.cos(a) * 14, rr * np.sin(a) * 14, a * 0], -1), 3, seed) - .5) * .05; V = np.stack([rr * np.cos(a), rr * np.sin(a), z], -1).reshape(-1, 3) @ rot(0, 0, rz).T + loc; C = ramp((1 - t.ravel()) * 1.1 + (fbm(V * 9, 3, 1) - .5) * .5, (0, hexc(col[0])), (1, hexc(col[1]))); mesh(V, grid(n, k), mat('leaf', .32, sss=.4, rad=(.35, 1, .15), sc=.05, coat=.5, cr=.15), C)
def shreds(box, z, n, col, w=.012, L=.3, hf=None, m=None):
    A = []; x0, y0, x1, y1 = box
    for i in range(n): a = R.uniform(0, 2 * PI); t = np.linspace(-.5, .5, 12); c = R.uniform(-2.4, 2.4); l = L * R.uniform(.6, 1.2); x = R.uniform(x0, x1); y = R.uniform(y0, y1); th = a + c * t; P = np.c_[np.cumsum(np.cos(th)) * l / 12, np.cumsum(np.sin(th)) * l / 12, .05 * np.sin(t * 5 + a) + R.uniform(0, .10)]; P -= P.mean(0); A.append(P + [x, y, z + .05 + (hf(x, y) if hf else 0)])
    cols = [np.array(hexc(c)) for c in col]; tubes(A, R.uniform(.6, 1.2, n) * w, m or mat('shred', .3, sss=.45, rad=(.6, 1, .5), sc=.04, coat=.5), lambda k: cols[k % len(cols)] * R.uniform(.9, 1.08), 6)
def lemon(loc, r=.17, rt=(0, 0, 0)):
    n = 120; a = np.linspace(-PI / 2, PI / 2, 60); V = []; F = []; q = np.linspace(0, 1, 26); A, Q = np.meshgrid(a, q); X = np.sin(A) * Q * r; Z = np.cos(A) * Q * r; seg = np.abs(((A / (PI / 5)) % 1) - .5) * 2
    C = np.where((Q > .90)[..., None], hexc('f7d21a'), np.where(((Q > .80) | (seg > .93) | (Q < .06))[..., None], hexc('fbf4cf'), hexc('f9dc4e'))); Rm = rot(*rt)
    for s in (-1, 1): Y = s * (.055 * (1 - Q * .55)) + s * .01 * np.sin(A * 20) * Q * (Q < .8); W = np.stack([X, Y, Z], -1).reshape(-1, 3); mesh(W @ Rm.T + loc, grid(60, 26), mat('citrus', .16, sss=.5, rad=(1, .8, .2), sc=.06, coat=1., cr=.05), C.reshape(-1, 3))
    A, T = np.meshgrid(a, np.linspace(-1, 1, 6)); W = np.stack([np.sin(A) * r, T * .026, np.cos(A) * r], -1).reshape(-1, 3); mesh(W @ Rm.T + loc, grid(60, 6), mat('citrus'), hexc('f6cb12'))
def carrot(loc, r=.12, rz=0):
    n = 100; a = np.linspace(0, 2 * PI, n); q = np.linspace(0, 1, 14); A, Q = np.meshgrid(a, q); rr = r * Q * (1 + .22 * np.cos(A * 5) * Q); top = np.stack([rr * np.cos(A), rr * np.sin(A), np.full_like(A, .05) - .012 * (Q > .95)], -1); C = lerp(np.array(hexc('ff7a1c')), np.array(hexc('ffa040')), ss(.35, .2, Q)[..., None]); mesh(top.reshape(-1, 3) @ rot(.1, .1, rz).T + loc, grid(n, 14), mat('carr', .2, sss=.5, rad=(1, .5, .1), sc=.05, coat=.8, cr=.08), C.reshape(-1, 3)); s = np.stack([np.stack([r * (1 + .22 * np.cos(a * 5)) * np.cos(a), r * (1 + .22 * np.cos(a * 5)) * np.sin(a), np.full(n, z)], -1) for z in (.04, -.03)]); mesh(s.reshape(-1, 3) @ rot(.1, .1, rz).T + loc, grid(n, 2), mat('carr'), hexc('f06a10'))
def umeboshi(loc, r=.1): body(loc, (r, r, r * .82), mat('ume', .22, sss=.6, rad=(1, .15, .1), sc=.05, coat=.7, cr=.12), lambda p, u, d: ramp(.5 + (d / r) * 3, (0, hexc('7a0a10')), (1, hexc('e2303a'))), n=5, disp=lambda p, u: -np.abs(fbm(u * 3.4, 4, 2) - .5) * r * .5)
def nigiri(loc, kind, rz=0, s=1., rice_n=420):
    x, y, z = loc; Rm = rot(0, 0, rz); L, Wd, H = .36 * s, .155 * s, .17 * s
    m = 520; u = R.normal(size=(m, 3)); u /= np.linalg.norm(u, axis=1, keepdims=True); u[:, 2] = np.where(u[:, 2] < -.45, -u[:, 2], u[:, 2]); q = np.sign(u) * np.abs(u) ** .72; P = q * [L * .95, Wd * .95, H] ; V, F = ico(2); V = V * [.052, .0205, .0185]
    if _g is None: rice(lambda x, y: x * 0 - 9, lambda x, y: x > 9, (0, 0, 1, 1), 2)
    W, G = many(_g[0], _g[1], P @ Rm.T + loc, rrot(m, .7), np.full(m, .95 * s)); mesh(W, G, M['rice'], np.repeat(np.array([[1., .985, .94]]) * R.uniform(.95, 1.04, (m, 1)), len(_g[0]), 0)); body(np.array(loc), (L * .9, Wd * .88, H * .93), M['rice'], (.8, .78, .72), (0, 0, rz), .75, n=4)
    top = np.array(loc) + [0, 0, H * 1.02]
    if kind == 'ikura' or kind == 'uni':
        n = 90; a = np.arange(n) / n * 2 * PI; e = .7; bx = np.sign(np.cos(a)) * np.abs(np.cos(a)) ** e * (L * 1.0); by = np.sign(np.sin(a)) * np.abs(np.sin(a)) ** e * (Wd * 1.12); V = np.concatenate([np.c_[bx, by, np.full(n, -.01)], np.c_[bx, by, np.full(n, H * 1.5)], np.c_[bx * .95, by * .92, np.full(n, H * 1.5)], np.c_[bx * .95, by * .92, np.full(n, H * .8)]]); mesh(V @ Rm.T + loc, np.concatenate([np.array([[j * n + i, j * n + (i + 1) % n, (j + 1) * n + (i + 1) % n, (j + 1) * n + i] for i in range(n)]) for j in range(3)]), mat('nori', .5, spec=.4, bump=.5, bs=90, sheen=.2), hexc('10200f'))
        if kind == 'ikura': ikura(np.array(loc) + [0, 0, H * 1.25], L * .8, Wd * .8, 46, .052 * s, rz)
        return
    def bend(p): return np.c_[p[:, 0], p[:, 1], p[:, 2] - (np.abs(p[:, 0]) / (L * 1.2)) ** 2.4 * H * .55 - (np.abs(p[:, 1]) / Wd) ** 3 * H * .22]
    if kind in ('maguro', 'salmon', 'tai', 'otoro', 'hamachi'):
        base, st, k, wd = {'maguro': ('c4182a', 'e25560', 30, .93), 'salmon': ('ff7a34', 'ffe0c4', 26, .62), 'tai': ('fbe9e2', 'f4a7a0', 22, .8), 'otoro': ('f59a98', 'fff0ea', 34, .45), 'hamachi': ('f6d9cc', 'fff4ec', 24, .7)}[kind]
        def c(p, u, d): f = np.sin(p[:, 0] * k / s + p[:, 1] * 22 / s + fbm(p * 7, 3, 4) * 3.4); t = ss(wd, 1, f); a = lerp(np.array(hexc(base)), np.array(hexc(st)), (t * .85)[:, None]); return lerp(a, np.array(hexc('d8404a')), (ss(.5, .9, u[:, 1]) * (kind in ('tai', 'hamachi')) * .8)[:, None])
        body(top, (L * 1.16, Wd * 1.12, .042 * s), mat('fish', .2, sss=.5, rad=(1, .35, .25), sc=.05, coat=.75, cr=.10), c, (0, 0, rz), .62, .8, 6, lambda p, u: (np.sin(p[:, 0] * k / s + p[:, 1] * 22 / s + fbm(p * 7, 3, 4) * 3.4) * .003 + (fbm(p * 6, 2) - .5) * .02), bend)
    if kind == 'tamago':
        body(top + [0, 0, .03 * s], (L * 1.08, Wd * 1.0, .07 * s), mat('egg', .3, sss=.5, rad=(1, .7, .2), sc=.05, coat=.4, cr=.12), lambda p, u, d: ramp(fbm(p * 8, 3, 3), (0, hexc('ffc428')), (1, hexc('ffe27a'))), (0, 0, rz), .35, n=5, bend=lambda p: np.c_[p[:, 0], p[:, 1], p[:, 2] - (p[:, 0] / L) ** 2 * .03]); V = np.array([[sx * .05 * s, y, z] for sx in (-1, 1) for y, z in zip(np.r_[np.linspace(-Wd * 1.12, Wd * 1.12, 14)], np.r_[-.12 * s, np.full(12, .085 * s), -.12 * s])]); mesh(V @ Rm.T + top + [0, 0, .02 * s], grid(14, 2), mat('nori', .5, spec=.4, bump=.5, bs=90, sheen=.2), hexc('10200f'))
    if kind == 'ebi':
        def c(p, u, d): f = np.sin(p[:, 0] * 30 / s); t = ss(-.1, .8, f) * ss(1.1, .2, np.abs(p[:, 1]) / Wd * .8); a = lerp(np.array(hexc('ff6a2c')), np.array(hexc('fff1e6')), t[:, None]); ln = np.exp(-(p[:, 1] / (.018 * s)) ** 2); return lerp(a, np.array(hexc('f7a884')), (ln * .6)[:, None])
        body(top, (L * 1.08, Wd * 1.12, .042 * s), mat('fish', .2, sss=.5, rad=(1, .35, .25), sc=.05, coat=.75, cr=.10), c, (0, 0, rz), .8, .9, 6, lambda p, u: np.sin(p[:, 0] * 30 / s) * .008 * s, bend)
        for q in (-1, 1): body(top + np.array([L * 1.16, q * .045 * s, -.05 * s]) @ Rm.T, (.10 * s, .042 * s, .014 * s), mat('tail', .2, sss=.3, coat=.8), hexc('e8481a'), (0, .25, rz + q * .4), n=3)
def ikura(loc, a, b, n, r, rz=0):
    q = R.uniform(-1, 1, (n * 3, 2)); q = q[(q ** 2).sum(1) < 1][:n]; P = np.c_[q[:, 0] * a, q[:, 1] * b, (1 - (q ** 2).sum(1)) * r * 1.2 + R.uniform(0, r * .6, len(q))] @ rot(0, 0, rz).T + loc; V, F = ico(3); W, G = many(V, F, P, rrot(len(P)), R.uniform(.88, 1.08, len(P)) * r); mesh(W, G, mat('ikura', .05, sss=.75, rad=(1, .28, .05), sc=.08, coat=1., cr=.02), np.array(hexc('ff5210')))
def slice_(loc, kind, size=(.24, .17, .05), rt=(0, 0, 0)):
    base, st, k, wd = {'maguro': ('b81426', 'd84454', 26, .9), 'salmon': ('ff7630', 'ffe2c8', 30, .5), 'hamachi': ('f4cfc4', 'fff4ee', 24, .6), 'tai': ('fbeae4', 'ffffff', 20, .7), 'beef': ('b8404a', 'eab0a0', 14, .86)}[kind]
    def c(p, u, d): f = np.sin(p[:, 0] * k + p[:, 1] * 14 + fbm(p * 7, 3, 4) * 3.); a = lerp(np.array(hexc(base)), np.array(hexc(st)), (ss(wd, 1, f) * .85)[:, None]); e = ss(.70, .93, np.maximum(np.abs(u[:, 1]), np.abs(u[:, 0]))) if kind == 'beef' else ss(.55, .95, np.abs(u[:, 1])); return lerp(a, np.array(hexc({'beef': '4a1a0c', 'hamachi': 'c8323c', 'tai': 'f0686a'}.get(kind, base))), (e * (.9 if kind == 'beef' else .7))[:, None])
    body(loc, size, mat('fish', .2, sss=.5, rad=(1, .35, .25), sc=.05, coat=.75, cr=.10), c, rt, .6, .75, 5, lambda p, u: np.sin(p[:, 0] * k + p[:, 1] * 14) * .002)
def shiso(loc, r=.3, rz=0):
    n = 80; k = 24; t, s = np.meshgrid(np.linspace(0, 1, n), np.linspace(-1, 1, k)); w = r * .62 * np.sin(PI * t ** .75) ** .8 * (1 + .06 * np.abs(np.sin(t * 46))); V = np.stack([s * w, (t - .4) * r * 2, .05 * s ** 2 + .04 * np.sin(t * 5) - .008 * np.abs(np.sin((t * 9 + np.abs(s) * 2.) * PI)) + .02], -1).reshape(-1, 3); v = np.minimum(np.abs(s) * 9, np.abs(np.sin((t * 9 + np.abs(s) * 2.) * PI)) * 3).ravel(); C = ramp(np.clip(v, 0, 1), (0, hexc('9cc860')), (.5, hexc('2f7f22')), (1, hexc('246c1c'))); mesh(V @ rot(0, 0, rz).T + loc, grid(n, k), mat('leaf', .32, sss=.4, rad=(.35, 1, .15), sc=.05, coat=.5, cr=.15), C)
def mayo(P, r=.025, col=(.95, .9, .72)): tubes([P], r, mat('mayo', .22, sss=.5, rad=(1, .8, .4), sc=.05, coat=.7, cr=.1), col, 10)
def flakes(n, P, size, col, m=None): V = np.array([[-.5, -.3, 0], [.5, -.25, .1], [.45, .3, 0], [-.4, .28, .12]]); W, F = many(V, np.array([[0, 1, 2, 3]]), P, rrot(n, .9), R.uniform(.5, 1.2, n) * size); mesh(W, F, m or mat('flake', .5, sss=.2), np.repeat(np.array([hexc(c) for c in col])[R.randint(0, len(col), n)], 4, 0), smooth=False)
def sauce_blob(loc, size, col, n=5, rt=(0, 0, 0), r=.08): body(loc, size, mat('sauce', r, sss=.3, rad=(1, .3, .1), sc=.04, coat=1., cr=.03), hexc(col), rt, 1., n=n, disp=lambda p, u: (fbm(p * 6, 3, 8) - .5) * .06)
# ---- the menu ----------------------------------------------------------------------------------------------------------
def mound(cx, cy, w, d, h, z=.02): return (lambda x, y: z + h * (1 - np.clip(np.maximum(np.abs(x - cx) / (w / 2), np.abs(y - cy) / (d / 2)), 0, 1) ** 5) + (fbm(np.stack([x * 5, y * 5, x * 0], -1), 2, 3) - .5) * .05), (lambda x, y: rrsd(x - cx, y - cy, w, d, .1) < 0), (cx - w / 2, cy - d / 2, cx + w / 2, cy + d / 2)
def makunouchi():
    tray(2.3, 1.6, .28, walls=[(-.12, -.8, -.12, .8), (-.12, .08, 1.15, .08), (.55, .08, .55, .8)], inner=hexc('5a0a08')); h, i, b = mound(-.63, 0, .88, 1.4, .2); rice(h, i, b, 2600); x = R.uniform(-.9, -.36, 26); y = R.uniform(-.5, .5, 26); sesame(np.c_[x, y, h(x, y) + .02]); umeboshi((-.63, 0, .27), .11); shiso((.2, -.3, .12), .3, .5); salmon((.28, -.32, .26), (.36, .2, .07), .15)
    for k in range(2): tamago((.8, -.50 + k * .3, .2), (.17, .14, .13), (0, .1, .1 * k))
    lettuce((.2, .45, .05), .33, 2); ebifry((.16, .42, .24), .74, .5, 3); ebifry((.24, .30, .30), .74, .35, 4); broccoli((.78, .56, .2), .15, 1); broccoli((.95, .34, .18), .14, 2); carrot((.72, .24, .2), .1, .4); carrot((.88, .18, .24), .1, 1.)
def karaage_bento():
    tray(2.2, 1.55, .28, walls=[(-.02, -.78, -.02, .78)]); h, i, b = mound(-.55, 0, .92, 1.35, .2); rice(h, i, b, 2700); x = R.uniform(-.95, -.2, 40); y = R.uniform(-.5, .5, 40); sesame(np.c_[x, y, h(x, y) + .02]); umeboshi((-.55, 0, .27), .1); lettuce((.55, .35, .03), .46, 1); shreds((.15, .1, .95, .65), .06, 90, ('d8f0a8', 'f0f8dc', 'b8e08a'))
    for k, (x, y, z) in enumerate([(.32, -.42, .24), (.76, -.46, .24), (.54, -.08, .27), (.94, -.05, .24), (.24, .04, .23), (.62, -.32, .50)]): karaage((x, y, z), .235, k + 1)
    lemon((.92, .42, .22), .19, (-.5, 0, .5)); mayo(np.c_[.3 + np.linspace(0, .3, 40), .48 + .05 * np.sin(np.linspace(0, 16, 40)), np.full(40, .2)], .035)
def noriben():
    tray(2.2, 1.55, .28); h, i, b = mound(0, 0, 1.98, 1.33, .17); rice(h, i, b, 4200)
    def nz(x, y): return h(x, y) + .035 + (fbm(np.stack([x * 9, y * 9, x * 0], -1), 3, 6) - .5) * .05
    sheet(1.82, 1.18, nz, mat('nori', .5, spec=.4, bump=.5, bs=90, sheen=.2), lambda x, y, z: ramp(fbm(np.stack([x * 22, y * 22, x * 0], -1), 3, 2), (0, hexc('08140a')), (1, hexc('1f3a1a'))), 200, 140); panko((-.30, .12, .33), (.52, .27, .10), (0, 0, .35), .72, 2, 3800, .06); panko((.42, -.28, .35), (.40, .14, .12), (0, .1, -.45), .9, 5, 1500, -.1); tamago((.72, .32, .3), (.17, .15, .12), (0, 0, .3)); carrot((.42, .42, .3), .11); shreds((-.85, -.52, -.45, -.25), .24, 60, ('e2405a', 'f0607a'), .013, .2); mayo(np.c_[-.62 + np.linspace(0, .6, 50), .10 + .11 * np.sin(np.linspace(0, 20, 50)) + np.linspace(0, .2, 50), np.full(50, .445)], .028, hexc('5a2408'))
def unaju():
    tray(2.3, 1.55, .36, .05, hexc('140606'), hexc('a01408'), walls=[]); h, i, b = mound(0, 0, 2.05, 1.3, .2); rice(h, i, b, 4600, (.90, .84, .72))
    for k in range(3):
        cx = -.64 + k * .64; 
        def c(p, u, d, k=k): g = fbm(p * [7, 7, 7] + k, 4, 3 + k); bn = np.abs(np.sin(p[:, 0] * 17 + fbm(p * 6, 2, k) * 1.5)) ; a = ramp(.45 + (g - .5) * 1.1 + bn * .16, (0, hexc('1e0600')), (.4, hexc('5e1c02')), (.7, hexc('96400a')), (1, hexc('c47420'))); return lerp(a, np.array(hexc('1c0a04')), (ss(.62, .8, fbm(p * 9 + 5, 3, 9)) * .8)[:, None])
        body((cx, 0, .32), (.31, .58, .075), mat('una', .42, sss=.06, rad=(1, .4, .1), sc=.03, coat=.7, cr=.11, spec=.3, bump=.5, bs=30), c, (0, 0, 0), .42, .6, 6, lambda p, u: np.sin(p[:, 0] * 17) * .008 + (fbm(p * 7, 4, 2) - .5) * .05)
        for q in (-.35, .35): tubes([[(cx - .36, q, .33), (cx, q, .335), (cx + .36, q, .33)]], .012, mat('wood', .5), hexc('d9b070'))
    broccoli((.0, 0, .40), .05, 3); shreds((-.05, -.05, .05, .05), .40, 14, ('6abf3a',), .01, .12)
def katsudon():
    bowl(.95, .55); 
    def hz(x, y): r = np.hypot(x, y); return .47 + .10 * (1 - (r / .95) ** 3) + (fbm(np.stack([x * 5, y * 5, x * 0], -1), 4, 3) - .5) * .11
    sheet(1.84, 1.84, hz, mat('eggs', .13, sss=.5, rad=(1, .7, .25), sc=.05, coat=1., cr=.05), lambda x, y, z: ramp(fbm(np.stack([x * 3.6 + 2, y * 3.6, x * 0], -1), 4, 11) * 1.5 - .25, (0, hexc('fff6de')), (.35, hexc('ffe28a')), (.6, hexc('ffbf26')), (1, hexc('f08e0a'))), 260, 260, lambda x, y: np.hypot(x, y) < .9)
    for k in range(5): panko((-.52 + k * .26, .05, .60 + .02 * (k % 2)), (.105, .44, .12), (0, .22, 0), .62, 30 + k, 1100, .04)
    for k in range(9): a = R.uniform(0, 6.28); r = R.uniform(.35, .72); x, y = math.cos(a) * r, math.sin(a) * r; body((x, y, hz(np.array(x), np.array(y)) + .05), (.13, .07, .03), mat('eggs'), hexc(['ffd24a', 'fff2cc', 'ffc230'][k % 3]), R.uniform(-.4, .4, 3), n=4, disp=lambda p, u: (fbm(p * 9 + k, 3, k) - .5) * .06)
    n = 60; a = R.uniform(0, 6.28, n); r = R.uniform(0, .7, n); flakes(n, np.c_[np.cos(a) * r, np.sin(a) * r, np.full(n, .73)], .05, ('4a9a2a', '78c048')); shreds((-.15, -.1, .15, .1), .70, 16, ('5fae38', '8ad05a'), .012, .16)
def kaisendon():
    bowl(.95, .52); rice(lambda x, y: .40 + .06 * (1 - np.hypot(x, y)), lambda x, y: np.hypot(x, y) < .81, (-.9, -.9, .9, .9), 3000); shiso((-.38, .35, .47), .32, .6); shiso((.4, .42, .47), .3, -.7)
    for k in range(4): slice_((-.45 + k * .05, -.16 + k * .13, .54 + k * .045), 'maguro', (.27, .16, .042), (.55, 0, .5))
    for k in range(4): slice_((.42 - k * .03, .10 + k * .12, .54 + k * .045), 'salmon', (.27, .16, .042), (.55, 0, -.45))
    for k in range(3): slice_((-.02, .38 + k * .10, .56 + k * .05), 'hamachi', (.25, .15, .042), (.6, 0, 0))
    ikura((.06, -.42, .52), .36, .24, 120, .052); 
    for k in range(9): body((.50 + .11 * (k % 3) - .05, -.36 + .11 * (k // 3), .52 + R.uniform(0, .05)), (.055,) * 3, mat('egg', .3, sss=.5, rad=(1, .7, .2), sc=.05, coat=.4, cr=.12), hexc('ffd23e'), R.uniform(0, 1, 3), .3, n=3)
    sauce_blob((-.55, -.42, .50), (.09, .08, .07), '7ab82e', r=.4)
def nigiri_pack():
    tray(2.5, 1.35, .2, .1); K = ['maguro', 'salmon', 'ebi', 'tamago', 'ikura', 'otoro', 'tai', 'maguro', 'salmon', 'ikura']; K = ['maguro', 'otoro', 'salmon', 'ebi', 'ikura', 'tai', 'maguro', 'salmon', 'tamago', 'ikura']
    for k, n in enumerate(K): nigiri((-.92 + (k % 5) * .46, .29 - (k // 5) * .60, .06), n, PI / 2 - .32, .80)
    baran(0, -.02, 2.2, .02, .3); lay = [(1.02 + i * .012, -.06 + .02 * i, .22 + i * .01) for i in range(3)]; body((1.06, -.56, .1), (.10, .07, .06), mat('gari', .2, sss=.5, coat=.6), hexc('ffc0b0'), n=4, disp=lambda p, u: (fbm(p * 14, 3, 2) - .5) * .06)
def salmon_pack():
    tray(2.0, .95, .2, .1, hexc('0a1c2a'))
    for k in range(4): nigiri((-.68 + k * .45, 0, .06), 'salmon', PI / 2 - .32, .86)
def futomaki():
    tray(2.1, 1.15, .2, .1)
    for k in range(8):
        x, y = -.72 + (k % 4) * .48, .24 - (k // 4) * .5; r = .23; n = 90; a = np.arange(n) / n * 2 * PI; H = .34; tl = rot(-.35, .1, 0); V = np.concatenate([np.c_[np.cos(a) * r, np.sin(a) * r, np.zeros(n)], np.c_[np.cos(a) * r, np.sin(a) * r, np.full(n, H)], np.c_[np.cos(a) * r * .95, np.sin(a) * r * .95, np.full(n, H)]]); mesh(V @ tl.T + [x, y, .04], np.concatenate([np.array([[j * n + i, j * n + (i + 1) % n, (j + 1) * n + (i + 1) % n, (j + 1) * n + i] for i in range(n)]) for j in range(2)]), mat('nori', .5, spec=.4, bump=.5, bs=90, sheen=.2), hexc('10200f')); m = 260; q = R.uniform(-1, 1, (m * 2, 2)) * r * .93; q = q[np.hypot(*q.T) < r * .93][:m]; P = np.c_[q, H + R.uniform(-.02, .012, len(q))] @ tl.T + [x, y, .04]
        if _g is None: rice(lambda x, y: x * 0 - 9, lambda x, y: x > 9, (0, 0, 1, 1), 2)
        W, G = many(_g[0], _g[1], P, rrot(len(P), .4), np.full(len(P), .72)); mesh(W, G, M['rice'], (1., .985, .94)); mesh(np.c_[np.cos(a) * r * .94, np.sin(a) * r * .94, np.full(n, H - .02)] @ tl.T + [x, y, .04], np.array([[0, i, i + 1] for i in range(1, n - 1)]), M['rice'], (.8, .78, .72))
        for dx, dy, sz, c, mm in [(-.06, .05, (.075, .055, .05), 'ffd034', 'egg'), (.07, .05, (.05, .05, .05), '6cbf3c', 'stem'), (.05, -.06, (.06, .05, .05), 'f4584a', 'fish'), (-.06, -.06, (.05, .045, .05), '6a3a18', 'una2'), (.0, .0, (.04, .04, .05), 'fff0ea', 'fish')]: body(np.array([dx, dy, H + .005]) @ tl.T + [x, y, .04], sz, mat(mm, .22, sss=.4, coat=.6), hexc(c), (-.35, .1, R.uniform(0, 3)), .5, n=4)
def korokke():
    tray(1.7, 1.2, .2, .14, hexc('e8e4da'), gold=False, rough=.3); lettuce((0, .22, .03), .62, 4); shreds((-.6, .15, .6, .5), .05, 120, ('d8f0a8', 'f0f8dc', 'b8e08a'))
    panko((-.36, -.12, .26), (.34, .26, .14), (.25, 0, .2), .95, 1, 2600, .02); panko((.36, -.10, .28), (.34, .26, .14), (.3, .1, -.25), .95, 2, 2600, .0); lemon((.0, .42, .25), .16, (-.5, 0, 0))
def karaage_pack():
    tray(1.75, 1.3, .24, .14, hexc('e9e2d2'), gold=False, rough=.3); lettuce((0, .3, .03), .7, 5)
    for k, (x, y, z) in enumerate([(-.5, -.32, .22), (0, -.38, .22), (.5, -.3, .22), (-.28, .08, .24), (.26, .06, .24), (-.62, .12, .2), (.64, .16, .2), (-.02, -.12, .50), (.0, .38, .24)]): karaage((x, y, z), .25, k + 11)
    lemon((.52, .46, .26), .19, (-.5, 0, -.4))
def tempura():
    tray(2.1, 1.35, .22, .12, hexc('ece6da'), gold=False, rough=.3); m = mat('temp', .42, sss=.35, rad=(1, .7, .35), sc=.05, coat=.3, cr=.2); TG = ((0, hexc('d99a3a')), (.45, hexc('f3cd7a')), (1, hexc('fdf0c4')))
    def tp(loc, size, rt, seed, tint=None, e=.95):
        dsp = lambda p, u: (np.abs(fbm(p * 7 + seed, 4, seed) - .5) * -2 + .5) * .07 + (fbm(p * 24 + seed, 3, seed) - .5) * .05
        def c(p, u, d): a = ramp(.45 + (fbm(p * 6 + seed, 3, seed) - .5) + d * 7, *TG); return a if tint is None else lerp(np.array(hexc(tint)), a, (.35 + .65 * ss(.4, .62, fbm(p * 4 + seed, 3, seed + 4)))[:, None])
        o, P, N = body(loc, size, m, c, rt, e, n=6, disp=dsp); k = R.randint(0, len(P), 260); V, F = ico(1); W, G = many(V, F, P[k] + N[k] * .02, rrot(260), R.uniform(.005, .017, 260)); mesh(W, G, m, np.repeat(ramp(R.uniform(.3, 1, 260), *TG), len(V), 0))
    lettuce((-.75, .4, .03), .3, 7)
    for k in range(3): x = -.5 + k * .30; tp((x, .02 + .05 * k, .25 + .03 * k), (.13, .52, .11), (.12, 0, -.25), k + 1); 
    for k in range(3):
        for s in (-1, 1): body((-.5 + k * .30 + .15 + s * .04, .60 + .05 * k, .30 + .03 * k), (.04, .11, .015), mat('tail', .2, sss=.3, coat=.8), hexc('e0401a'), (.2, 0, -.25 + s * .3), n=3)
    tp((.52, .28, .22), (.32, .22, .06), (.2, 0, .3), 7, 'f08a1c', .8); tp((.78, -.02, .26), (.17, .34, .055), (.15, 0, -.3), 9, '3a1a4a'); tp((.45, -.36, .24), (.34, .15, .055), (.2, 0, .1), 8, '2f7f22'); tp((-.72, -.40, .2), (.2, .18, .07), (.1, 0, .2), 10, 'f6e8c0')
def yakitori():
    tray(1.9, 1.3, .16, .12, hexc('e9e2d2'), gold=False, rough=.3)
    for k in range(4):
        y = .42 - k * .28; tubes([[(-.95, y - .02, .13), (0, y, .15), (.72, y, .15)]], .017, mat('wood', .5), hexc('e0b878'))
        for j in range(4):
            x = -.40 + j * .30
            if j in (1, 3) and k % 2 == 0: body((x, y, .17), (.07, .115, .075), mat('negi', .22, sss=.4, coat=.6), lambda p, u, d: ramp(.5 + p[:, 1] * 3 + (fbm(p * 9, 3, j) - .5), (0, hexc('8a5a1a')), (.4, hexc('d8e8a0')), (1, hexc('f4f8e0'))), (0, 0, 0), .7, n=4); continue
            sd = k * 7 + j; body((x, y, .18), (.16, .135, .105), mat('teri', .13, sss=.3, rad=(1, .35, .1), sc=.05, coat=1., cr=.05), lambda p, u, d: ramp(.42 + 1.2 * (fbm(p * 7 + sd, 4, sd) - .5) + d * 4, (0, hexc('1a0702')), (.25, hexc('5a1c04')), (.6, hexc('a8480e')), (1, hexc('e09038'))), R.uniform(-.3, .3, 3), .72, n=6, disp=lambda p, u: (fbm(p * 7 + sd, 4, sd) - .5) * .10)
    x = R.uniform(-.55, .6, 50); y = .42 - R.randint(0, 4, 50) * .28 + R.uniform(-.08, .08, 50); sesame(np.c_[x, y, np.full(50, .295)], (.8, .68, .42))
def potesala():
    tray(1.45, 1.15, .3, .3, hexc('e6e2d8'), gold=False, rough=.25); lettuce((0, .15, .05), .6, 8)
    body((0, -.02, .22), (.50, .40, .30), mat('pota', .36, sss=.6, rad=(1, .85, .5), sc=.06, coat=.35, cr=.2), lambda p, u, d: ramp(.5 + d * 5 + (fbm(p * 9, 3, 2) - .5) * .5, (0, hexc('e8cf8a')), (.5, hexc('f8e9b8')), (1, hexc('fff8dc'))), n=6, disp=lambda p, u: (fbm(p * 5, 4, 3) - .5) * .22 + (fbm(p * 19, 3, 5) - .5) * .06)
    for k in range(16): a = k * 2.4; t = R.uniform(.25, 1.1); d = np.array([math.cos(a) * math.sin(t), math.sin(a) * math.sin(t), math.cos(t)]); P = d * [.52, .42, .31] + [0, -.02, .23]; [carrot, lambda l, r, z: body(l, (r * .95, r * .95, .02), mat('cuke', .18, sss=.4, coat=.8), lambda p, u, q: ramp(np.hypot(p[:, 0], p[:, 1]) / r, (0, hexc('e8f4c0')), (.75, hexc('b8dc80')), (.9, hexc('2f7a24'))), (t * .8 * math.sin(a) * -1, t * .8 * math.cos(a), 0), .5, n=4), lambda l, r, z: body(l, (r * .9, r * .7, .02), mat('ham', .25, sss=.5, coat=.5), hexc('f58a8a'), R.uniform(-.6, .6, 3), .4, n=3)][k % 3](P, .075, a)
    n = 60; a = R.uniform(0, 6.28, n); r = R.uniform(0, .3, n); flakes(n, np.c_[np.cos(a) * r, np.sin(a) * r, np.full(n, .56) - r * .35], .022, ('1a120a', '3a2a1a'))
def gyoza():
    tray(1.9, 1.15, .18, .12, hexc('15110f'), gold=True)
    for k in range(6):
        x = -.68 + k * .27
        def bend(p): return np.c_[p[:, 0] + .10 * (p[:, 1] / .4) ** 2, p[:, 1], p[:, 2]]
        def dsp(p, u): return .035 * np.abs(np.sin(p[:, 1] * 24)) * ss(.2, .9, u[:, 0]) - .05 * ss(.5, 1, np.abs(u[:, 1])) + (fbm(p * 6 + k, 2, k) - .5) * .03
        def c(p, u, d): b = ss(-.15, .75, u[:, 2] * 1.1 - u[:, 0] * .25 + (fbm(p * 8 + k, 4, k) - .5) * .9); return lerp(np.array(hexc('f6e4b8')), ramp(fbm(p * 12 + k, 4, 2), (0, hexc('6a2a06')), (.5, hexc('c06a18')), (1, hexc('e8a848'))), b[:, None])
        body((x, 0, .18), (.165, .40, .13), mat('gyo', .2, sss=.5, rad=(1, .75, .4), sc=.06, coat=.7, cr=.1), c, (0, .12, 0), .85, n=6, disp=dsp, bend=bend)
    body((.86, -.36, .08), (.09, .14, .06), mat('fishsauce', .1, trans=.6, coat=1.), hexc('6a1808'), (0, 0, .3), .5, n=4)
def ebifry_pack():
    tray(1.95, 1.3, .2, .12, hexc('e9e2d2'), gold=False, rough=.3); lettuce((-.4, .3, .03), .6, 9); shreds((-.75, .1, .3, .5), .06, 110, ('d8f0a8', 'f0f8dc', 'b8e08a'))
    for k in range(4): ebifry((-.08 + k * .05, .34 - k * .25, .24 + .03 * (k % 2)), 1.25, .12, 20 + k)
    lemon((-.72, -.38, .2), .17, (-.5, 0, .5)); sauce_blob((.72, .42, .14), (.15, .13, .08), 'fff6d8', r=.25)
def sashimi():
    tray(2.4, 1.5, .18, .1, hexc('0a0f22'), hexc('10183a')); shreds((-1., .1, 1., .6), .03, 320, ('ffffff', 'f2f6f0'), .010, .34, m=mat('daikon', .15, sss=.6, rad=(1, 1, .9), sc=.05, coat=.8)); [shiso((-.75 + k * .75, .12, .16), .36, .3 - k * .3) for k in range(3)]
    for g, (kind, x) in enumerate([('maguro', -.74), ('salmon', 0.02), ('hamachi', .76)]):
        for k in range(5): slice_((x + .012 * k, -.46 + k * .15, .17 + k * .042), kind, (.30, .19, .048), (.62, 0, -.06 + .03 * g))
    sauce_blob((1.02, -.58, .1), (.09, .08, .07), '86c040', r=.4); body((.55, -.6, .1), (.07, .07, .07), mat('pet', .3, sss=.5), hexc('f2d020'), n=4, disp=lambda p, u: np.sin(np.arctan2(u[:, 1], u[:, 0]) * 11) * .02)
def wagyu():
    tray(2.5, 1.7, .2, .1, hexc('140c04'), hexc('b88a2a'), rough=.2)
    for g in range(3):
        y0 = .47 - g * .42; sd = g * 5.
        def edge(x, y): return -rrsd(x, y, 2.08, .74, .30) - (fbm(np.stack([x * 2.2 + sd, y * 2.2, x * 0], -1), 3, 9) - .5) * .16
        def fat(x, y):
            q = np.stack([x * 2.6 + sd, y * 4.2, x * 0], -1); w = np.stack([fbm(q * 1.2, 3, 3), fbm(q * 1.2 + 9, 3, 4), x * 0], -1) * 1.9; a = np.abs(fbm(q * 1.7 + w, 5, 6) - .5); b = np.abs(fbm(q * 4.6 + w * 1.5 + 4, 4, 7) - .5); seam = np.abs(y + .10 * np.sin(x * 2.6 + sd) + .02) ; return np.maximum(np.maximum(ss(.024, .004, a), ss(.022, .003, b) * .8), ss(.028, .012, seam) * (np.sin(x * 1.7 + sd) > -.2))
        def hh(x, y): e = edge(x, y); return .10 + .085 * np.sqrt(np.clip(e / .07, 0, 1)) + (fbm(np.stack([x * 3, y * 3, x * 0 + sd], -1), 3, 1) - .5) * .05 - .005 * fat(x, y) + .16 * (y + .37) + .03 * np.sin(x * 3.3 + sd)
        def cc(x, y, z): f = fat(x, y); lean = ramp(fbm(np.stack([x * 5, y * 5, x * 0], -1), 3, 2), (0, hexc('b4142a')), (1, hexc('e04a56'))); a = lerp(lean, np.array(hexc('ffeadd')), (f * .93)[..., None]); return lerp(np.array(hexc('fff2e2')), a, ss(.035, .055, edge(x, y))[..., None])
        o = sheet(2.2, .86, hh, mat('beef', .24, sss=.4, rad=(1, .35, .25), sc=.04, coat=.6, cr=.12), cc, 620, 260, lambda x, y: edge(x, y) > 0); o.location = (0, y0, .02 + g * .055)
    broccoli((1.08, .70, .2), .1, 4); lettuce((-1.05, .68, .1), .25, 3, amp=.06); flakes(9, np.c_[R.uniform(-.5, .5, 9), R.uniform(-.5, -.2, 9), np.full(9, .37)], .05, ('ffd24a',), mat('leafgold', .15, metal=1.))
def roastbeef():
    tray(1.9, 1.3, .18, .12); lettuce((-.5, .3, .03), .45, 12); lettuce((.5, .32, .03), .45, 13)
    for k in range(7): slice_((-.62 + k * .20, -.06 + .03 * (k % 2), .22 + .015 * k), 'beef', (.27, .40, .028), (.0, -.62, .1))
    sauce_blob((.0, -.48, .1), (.4, .08, .04), '4a1404', r=.05); broccoli((.78, -.34, .17), .13, 6); body((.5, .5, .2), (.07, .07, .07), mat('tomato', .08, sss=.5, coat=1.), hexc('e0200e'), n=4); body((.66, .46, .2), (.07, .07, .07), mat('tomato'), hexc('e0200e'), n=4)
def yakisoba():
    tray(1.7, 1.3, .28, .18, hexc('eae6de'), gold=False, rough=.3); A = []
    hf = lambda x, y: .36 * max(0, 1 - (x / .82) ** 4 - (y / .6) ** 4)
    for k in range(230):
        x, y = R.uniform(-.62, .62), R.uniform(-.42, .42); a = R.uniform(0, 6.28); P = []; c = R.uniform(-3, 3); z0 = R.uniform(-.14, .05)
        for t in range(34): a += c * .035 + R.normal(0, .06); x += math.cos(a) * .034; y += math.sin(a) * .034; x = np.clip(x, -.72, .72); y = np.clip(y, -.52, .52); P.append((x, y, .06 + hf(x, y) + z0 + .035 * math.sin(t * .4 + k)))
        A.append(P)
    tubes(A, .021, mat('noodle', .2, sss=.4, rad=(1, .5, .15), sc=.04, coat=.8, cr=.08), lambda k: np.array(hexc(['c87a28', 'b86618', 'd89238', 'a85810'][k % 4])), 7)
    for k in range(9): x, y = R.uniform(-.5, .5), R.uniform(-.35, .35); body((x, y, .12 + hf(x, y)), (.13, .07, .02), mat('pork', .25, sss=.4, coat=.6), lambda p, u, d: ramp(.5 + np.sin(p[:, 1] * 50) * .5, (0, hexc('a85a34')), (1, hexc('f0c8a4'))), R.uniform(-.5, .5, 3), .6, n=4, bend=lambda p: np.c_[p[:, :2], p[:, 2] + .04 * np.sin(p[:, 0] * 22)])
    for k in range(9): x, y = R.uniform(-.5, .5), R.uniform(-.35, .35); body((x, y, .11 + hf(x, y)), (.12, .09, .015), mat('leaf', .32, sss=.4, rad=(.35, 1, .15), sc=.05, coat=.5, cr=.15), lambda p, u, d: ramp(.5 + p[:, 0] * 5, (0, hexc('74b83a')), (1, hexc('e8f4bc'))), R.uniform(-.5, .5, 3), .7, n=4, bend=lambda p: np.c_[p[:, :2], p[:, 2] + .03 * np.sin(p[:, 0] * 18 + p[:, 1] * 12)])
    n = 300; x = R.normal(0, .3, n); y = R.normal(0, .2, n); flakes(n, np.c_[x, y, [.12 + hf(a, b) + R.uniform(0, .03) for a, b in zip(x, y)]], .024, ('2f8a2a', '1f6a1a', '4aa83a')); shreds((.28, -.22, .5, -.02), .36, 46, ('e0203a', 'f04458'), .014, .2)
def takoyaki():
    tray(1.8, 1.25, .16, .1, hexc('d8b078'), gold=False, rough=.6)
    for k in range(6):
        x, y = -.52 + (k % 3) * .52, .27 - (k // 3) * .54; sd = k
        def c(p, u, d): b = ramp(.5 + (fbm(p * 6 + sd, 4, sd) - .5) * 1.2, (0, hexc('9a4a10')), (.5, hexc('d8923a')), (1, hexc('f4cc80'))); s = ss(.16, .30, u[:, 2] + (fbm(u * 2.6 + sd, 3, sd + 3) - .5) * 1.0); return lerp(b, np.array(hexc('4a1604')), (s * .96)[:, None])
        body((x, y, .27), (.245, .245, .23), mat('tako', .12, sss=.3, rad=(1, .4, .1), sc=.05, coat=1., cr=.06), c, n=6, disp=lambda p, u: (fbm(p * 7 + sd, 3, sd) - .5) * .03 + .012 * ss(.16, .30, u[:, 2] + (fbm(u * 2.6 + sd, 3, sd + 3) - .5) * 1.0))
    t = np.linspace(0, 1, 170); 
    for r in range(2): X = -.72 + t * 1.44; Y = .27 - r * .54 + .13 * np.sin(t * 42); 
    for r in range(2):
        X = -.72 + t * 1.44; Y = .27 - r * .54 + .14 * np.sin(t * 42); dx = (X + .52 + .26) % .52 - .26; dd = np.hypot(dx, Y - (.27 - r * .54)); Z = .275 + .235 * np.sqrt(np.maximum(.03, 1 - (dd / .25) ** 2)); mayo(np.c_[X, Y, Z], .017)
    n = 420; X = R.uniform(-.75, .75, n); Y = R.uniform(-.48, .48, n); dx = (X + .78) % .52 - .26; dy = (Y + .54) % .54 - .27; dd = np.hypot(dx, dy); k = dd < .2; flakes(k.sum(), np.c_[X, Y, .29 + .235 * np.sqrt(np.maximum(.03, 1 - (dd / .25) ** 2))][k], .026, ('2f8a2a', '1f6a1a')); V = []
    for q in range(26): x, y = -.52 + R.randint(0, 3) * .52 + R.uniform(-.12, .12), .27 - R.randint(0, 2) * .54 + R.uniform(-.1, .1); g = np.linspace(-1, 1, 12); a = R.uniform(0, 6.28); w, h = np.meshgrid(g, [-1, 1]); P = np.stack([w * .10, h * .035, .05 * np.sin(w * 3 + q) + .03 * w ** 2], -1).reshape(-1, 3) @ rot(R.uniform(-.6, .6), R.uniform(-.6, .6), a).T + [x, y, .56]; mesh(P, grid(12, 2), mat('katsuo', .3, sss=.6, rad=(1, .5, .3), sc=.1), hexc(['e8a88a', 'd88a68', 'f0c0a4'][q % 3]))
def shortcake():
    tray(1.75, 1.2, .1, .2, hexc('f4f0ea'), gold=True, rough=.2)
    for g, (cx, cy, rz) in enumerate([(-.40, -.02, -.15), (.42, .10, .12)]):
        Rm = rot(0, 0, rz); T = np.array([[-.30, .42], [.30, .42], [0, -.50]]); L = [(.04, .20, 'sponge'), (.20, .27, 'cream'), (.27, .43, 'sponge'), (.43, .52, 'cream')]
        for z0, z1, kd in L:
            n = 40; pts = []
            for a, b in ((0, 1), (1, 2), (2, 0)): pts += [T[a] + (T[b] - T[a]) * t for t in np.linspace(0, 1, n, endpoint=False)]
            pts = np.array(pts); N = len(pts); H = 10; gr = .015 if kd == 'cream' else 0; cn = pts.mean(0); q = pts + (pts - cn) / np.linalg.norm(pts - cn, axis=1, keepdims=True) * gr; V = np.concatenate([np.c_[q, np.full(N, z)] for z in np.linspace(z0, z1, H)] + [np.array([[*cn, z1]])]); F = [[j * N + i, j * N + (i + 1) % N, (j + 1) * N + (i + 1) % N, (j + 1) * N + i] for j in range(H - 1) for i in range(N)]; k = len(V) - 1; F += [[(H - 1) * N + i, (H - 1) * N + (i + 1) % N, k, k] for i in range(N)]; C = np.array(hexc('fff8ee')) if kd == 'cream' else ramp(fbm(V * 26, 3, 2), (0, hexc('e0a848')), (1, hexc('fbe09a'))); F = np.array(F); mm = mat('cream', .3, sss=.6, rad=(1, .9, .75), sc=.05, coat=.25) if kd == 'cream' else mat('sponge', .8, sss=.3, rad=(1, .7, .3), sc=.04, bump=.9, bs=55); mesh(V @ Rm.T + [cx, cy, 0], F[:(H - 1) * N], mm, C, smooth=kd == 'cream'); mesh(V @ Rm.T + [cx, cy, 0], F[(H - 1) * N:, :3], mm, C)
        for q in (-.12, .10): body(np.array([q, -.10 + abs(q), .235]) @ Rm.T + [cx + .02, cy, 0], (.10, .12, .035), mat('berry', .12, sss=.5, rad=(1, .15, .1), sc=.05, coat=.9), hexc('f4483a'), (0, 0, 1), n=4)
        for j in range(5): a = np.linspace(0, 1, 60); p = np.array([-.24 + j * .12, .33, .52]) @ Rm.T + [cx, cy, 0]; tubes([np.c_[p[0] + .05 * (1 - a) * np.cos(a * 15), p[1] + .05 * (1 - a) * np.sin(a * 15), p[2] + a * .12]], .042, mat('cream', .3, sss=.6, rad=(1, .9, .75), sc=.05, coat=.25), hexc('fffaf2'), 12, lambda t: 1.02 - t)
        sb = np.array([0, .02, .63]) @ Rm.T + [cx, cy, 0]; o, P, Nn = body(sb, (.165, .165, .2), mat('berry', .12, sss=.5, rad=(1, .15, .1), sc=.05, coat=.9), lambda p, u, d: ramp(ss(-.16, .1, p[:, 2]), (0, hexc('b00008')), (.75, hexc('d8000c')), (1, hexc('ee2a18'))), (0, 0, 0), 1, n=5, disp=lambda p, u: -.035 * (u[:, 2] > 0) * u[:, 2] ** 2 - .05 * np.exp(-((u[:, 2] + 1) / .3) ** 2)); n = 60; kk = np.arange(n) + .5; ph = np.arccos(1 - 2 * kk / n); th = PI * (1 + 5 ** .5) * kk; D = np.c_[np.cos(th) * np.sin(ph), np.sin(th) * np.sin(ph), np.cos(ph)]; V, F = ico(2); W, G = many(V * [.6, .6, 1], F, sb + D * [.165, .165, .195] * .985, rrot(n, .2), np.full(n, .013)); mesh(W, G, mat('seed', .3), hexc('f7d060'))
def purin():
    tray(1.6, .95, .1, .2, hexc('f4f0ea'), gold=True, rough=.2)
    for cx in (-.36, .36):
        n = 100; a = np.arange(n) / n * 2 * PI; P = [(0.30, .04), (.295, .10), (.255, .36), (.235, .415), (.20, .44), (.10, .446), (.001, .447)]; t = np.linspace(0, len(P) - 1, 60); r = np.interp(t, range(len(P)), [p[0] for p in P]); z = np.interp(t, range(len(P)), [p[1] for p in P]); V = np.array([[r[j] * math.cos(b) + cx, r[j] * math.sin(b), z[j]] for j in range(60) for b in a]); F = np.array([[j * n + i, j * n + (i + 1) % n, (j + 1) * n + (i + 1) % n, (j + 1) * n + i] for j in range(59) for i in range(n)]); an = np.arctan2(V[:, 1], V[:, 0] - cx); edge = .33 - .10 * np.maximum(0, np.sin(an * 7 + cx * 9)) ** 3 - .05 * vn(np.c_[np.cos(an) * 3, np.sin(an) * 3, an * 0], 4); s = ss(edge, edge + .012, V[:, 2])[:, None]; mesh(V + np.c_[np.cos(an), np.sin(an), np.ones(len(an))] * s * .008, F, mat('pudd', .12, sss=.6, rad=(1, .7, .25), sc=.09, coat=1., cr=.05), lerp(np.array(hexc('ffcf5a')), np.array(hexc('4a1503')), s)); a2 = np.linspace(0, 1, 60); tubes([np.c_[cx + .05 * (1 - a2) * np.cos(a2 * 15), .05 * (1 - a2) * np.sin(a2 * 15), .45 + a2 * .12]], .05, mat('cream', .3, sss=.6, rad=(1, .9, .75), sc=.05, coat=.25), hexc('fffaf2'), 12, lambda t: 1.02 - t); body((cx, 0, .60), (.055,) * 3, mat('berry', .12, sss=.5, rad=(1, .15, .1), sc=.05, coat=.9), hexc('d80a18'), n=4)
def hamburg():
    tray(2.2, 1.5, .28, walls=[(-.1, -.75, -.1, .75)]); h, i, b = mound(-.60, 0, .88, 1.3, .2); rice(h, i, b, 2500); 
    def c(p, u, d): return ramp(.45 + (fbm(p * 9, 4, 3) - .5) * 1.3 + d * 3, (0, hexc('2a0c04')), (.5, hexc('6e2c0c')), (1, hexc('b4622a')))
    body((.48, -.12, .22), (.46, .36, .16), mat('hamb', .22, sss=.2, rad=(1, .4, .2), sc=.04, coat=.75, cr=.1, bump=.4, bs=50), c, (0, 0, .1), .9, n=6, disp=lambda p, u: (fbm(p * 8, 4, 4) - .5) * .09); 
    body((.46, -.12, .30), (.42, .32, .115), mat('demi', .07, sss=.3, rad=(1, .3, .1), sc=.04, coat=1., cr=.03), hexc('4a1404'), (0, 0, .1), 1, n=6, disp=lambda p, u: (fbm(u * 2.2, 3, 9) - .5) * .22 - .1 * ss(.2, -.3, u[:, 2])); body((.46, -.12, .42), (.17, .17, .10), mat('yolk', .06, sss=.7, rad=(1, .5, .1), sc=.08, coat=1., cr=.02), hexc('ff9a10'), n=5); body((.46, -.12, .385), (.34, .30, .035), mat('white', .15, sss=.6, rad=(1, .95, .85), sc=.05, coat=.8), lambda p, u, d: ramp(ss(.24, .36, np.hypot(p[:, 0], p[:, 1])), (0, hexc('fffdf6')), (1, hexc('f0d8a8'))), (0, 0, 0), 1, n=6, disp=lambda p, u: (fbm(u * 2.6, 3, 5) - .5) * .20)
    broccoli((.18, .48, .19), .15, 1); broccoli((.42, .55, .18), .13, 2); carrot((.70, .50, .2), .12, .3); carrot((.88, .42, .23), .12, .9); tubes([[(.85 + q * .03, -.62 + q * .06, .14 + .02 * q), (.95, -.3 + q * .05, .16 + .03 * q), (.98, .1 + q * .05, .15)] for q in range(4)], .045, mat('panko2', .4, coat=.3), hexc('f0be50'), 6)
def one(k):
    def f(): nigiri((0, 0, .0), k, .0, 1.5)
    return f
MENU = dict(makunouchi=makunouchi, karaageben=karaage_bento, noriben=noriben, unaju=unaju, katsudon=katsudon, kaisendon=kaisendon, nigiri=nigiri_pack, salmon=salmon_pack, futomaki=futomaki, korokke=korokke, karaage=karaage_pack, tempura=tempura, yakitori=yakitori, potesala=potesala, gyoza=gyoza, ebifry=ebifry_pack, sashimi=sashimi, wagyu=wagyu, roastbeef=roastbeef, yakisoba=yakisoba, takoyaki=takoyaki, shortcake=shortcake, purin=purin, hamburg=hamburg, n_maguro=one('maguro'), n_salmon=one('salmon'), n_ebi=one('ebi'), n_tamago=one('tamago'), n_ikura=one('ikura'), n_otoro=one('otoro'))
def tidy():   # nothing may poke through the walls of the pack
    if TR[0] is None: return
    w, d, h, z0, _ = TR[0]
    for o in bpy.context.scene.objects:
        if o.data.materials and o.data.materials[0].name.startswith('tray'): continue
        n = len(o.data.vertices); V = np.empty(n * 3, 'f4'); o.data.vertices.foreach_get('co', V); V = V.reshape(-1, 3); k = V[:, 2] < h + z0 + .015; lx, ly = w / 2 - .062, d / 2 - .062; V[k, 0] = np.clip(V[k, 0], -lx, lx); V[k, 1] = np.maximum(V[k, 1], -ly); V[:, 2] = np.maximum(V[:, 2], z0 + .021); o.data.vertices.foreach_set('co', V.ravel()); o.data.update()
# ---- the studio --------------------------------------------------------------------------------------------------------
def shoot(k):
    global R, _g; t0 = time.time(); bpy.ops.wm.read_factory_settings(use_empty=True); M.clear(); _g = None; R = np.random.RandomState(abs(hash_(k)) % 99991); S = bpy.context.scene; TR[0] = None; MENU[k](); tidy(); S.render.engine = 'CYCLES'; S.cycles.samples = SPP; S.cycles.use_denoising = True; S.cycles.max_bounces = 7; S.cycles.device = 'CPU'; S.render.threads_mode = 'FIXED'; S.render.threads = int(os.environ.get('T', '3')); S.render.film_transparent = True; S.view_settings.view_transform = 'Khronos PBR Neutral'; S.view_settings.look = 'None'; S.view_settings.exposure = -.30; S.render.image_settings.color_mode = 'RGBA'
    V = np.concatenate([np.array([o.matrix_world @ v.co for v in o.data.vertices][::7]) for o in S.objects]); el = math.radians(56); Rx = np.array([1, 0, 0]); Up = np.array([0, math.sin(el), math.cos(el)]); Fw = np.array([0, -math.cos(el), math.sin(el)]); x = V @ Rx; y = V @ Up; d = V @ Fw; x0, x1, y0, y1 = x.min() - .05, x.max() + .05, y.min() - .05, y.max() + .05; W, H = x1 - x0, y1 - y0
    c = bpy.data.cameras.new('c'); c.type = 'ORTHO'; c.ortho_scale = max(W, H); o = bpy.data.objects.new('c', c); S.collection.objects.link(o); P = Rx * (x0 + x1) / 2 + Up * (y0 + y1) / 2 + Fw * 8; o.location = P; o.rotation_euler = (PI / 2 - el, 0, 0); S.camera = o; c.clip_end = 30
    S.render.resolution_x = int(round(SIZE * min(1, W / H))); S.render.resolution_y = int(round(SIZE * min(1, H / W)))
    def area(loc, sz, e, col): l = bpy.data.lights.new('l', 'AREA'); l.shape = 'RECTANGLE'; l.size, l.size_y = sz; l.energy = e; l.color = col; q = bpy.data.objects.new('l', l); S.collection.objects.link(q); q.location = loc; import mathutils; q.rotation_euler = (mathutils.Vector((0, 0, .1)) - mathutils.Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); return q
    area((0, 2.6, 3.0), (4.6, 1.5), 170, (1, .97, .92)); area((-3.2, -.6, 2.4), (1.4, 2.4), 90, (1, .90, .76)); area((3., -1.6, 2.2), (1.2, 1.6), 46, (.85, .93, 1)); area((0, -3., 3.4), (3., 1.), 62, (1, .95, .88))
    w = bpy.data.worlds.new('w'); S.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (1, .96, .9, 1); w.node_tree.nodes['Background'].inputs[1].default_value = .34
    S.render.filepath = f'{OUT}/{k}.png'; bpy.ops.render.render(write_still=True)
    m = bpy.data.materials.new('N'); m.use_nodes = True; T = m.node_tree; T.nodes.clear(); L = T.links.new; g = T.nodes.new('ShaderNodeNewGeometry'); vt = T.nodes.new('ShaderNodeVectorTransform'); vt.vector_type = 'NORMAL'; vt.convert_from = 'WORLD'; vt.convert_to = 'CAMERA'; L(g.outputs['Normal'], vt.inputs[0]); s1 = T.nodes.new('ShaderNodeSeparateXYZ'); L(vt.outputs[0], s1.inputs[0]); cd = T.nodes.new('ShaderNodeCameraData'); cb = T.nodes.new('ShaderNodeCombineXYZ')
    def rng(sock, a, b): q = T.nodes.new('ShaderNodeMapRange'); q.inputs[1].default_value = a; q.inputs[2].default_value = b; L(sock, q.inputs[0]); return q.outputs[0]
    L(rng(s1.outputs[0], -1, 1), cb.inputs[0]); L(rng(s1.outputs[1], -1, 1), cb.inputs[1]); dn, df = 8 - d.max() - .02, 8 - d.min() + .02; L(rng(cd.outputs['View Z Depth'], df, dn), cb.inputs[2]); e = T.nodes.new('ShaderNodeEmission'); L(cb.outputs[0], e.inputs[0]); ot = T.nodes.new('ShaderNodeOutputMaterial'); L(e.outputs[0], ot.inputs[0]); S.view_layers[0].material_override = m; S.cycles.samples = 12; S.cycles.use_denoising = False; S.view_settings.view_transform = 'Raw'; S.render.filepath = f'{OUT}/{k}_n.png'; bpy.ops.render.render(write_still=True)
    json.dump(dict(w=round(W, 4), h=round(H, 4), d=round(df - dn, 4)), open(f'{OUT}/{k}.json', 'w')); print(k, S.render.resolution_x, S.render.resolution_y, round(time.time() - t0, 1), 's', flush=True)
def hash_(s):
    h = 7
    for c in s: h = (h * 31 + ord(c)) & 0x7fffffff
    return h
for k in (MENU if IDS == 'all' else IDS.split(',')):
    try: shoot(k)
    except Exception as e: import traceback; print('FAIL', k); traceback.print_exc()
