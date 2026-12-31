"""Models every object of the game with Blender (bpy) and exports one GLB. Blender +Y = forward = three.js -Z."""
import bpy, bmesh, math, sys, random
import numpy as np
from mathutils import Vector, Matrix, noise as mn
OUT = sys.argv[1]
bpy.ops.wm.read_factory_settings(use_empty=True)
random.seed(4); rs = np.random.RandomState(4)
MATS = {}
def mat(n, col=(.8, .8, .8), r=.5, m=0.):
    if n in MATS: return MATS[n]
    x = bpy.data.materials.new(n); x.use_nodes = True; b = x.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*col, 1); b.inputs['Roughness'].default_value = r; b.inputs['Metallic'].default_value = m; MATS[n] = x; return x

def mesh(name, V, F, mats, uv=None, col=None, smooth=True, fmat=None):
    me = bpy.data.meshes.new(name); me.from_pydata([tuple(map(float, v)) for v in V], [], [tuple(map(int, f)) for f in F]); me.update()
    for m in (mats if isinstance(mats, list) else [mats]): me.materials.append(m)
    if uv is not None:
        l = me.uv_layers.new(name='UVMap')
        for p in me.polygons:
            for li in p.loop_indices: l.data[li].uv = uv[me.loops[li].vertex_index]
    if col is not None:
        a = me.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT')
        for i, c in enumerate(col): a.data[i].color = (c, c, c, 1) if np.isscalar(c) else (*c, 1)
        me.color_attributes.active_color = a
    if fmat is not None:
        for p, i in zip(me.polygons, fmat): p.material_index = i
    for p in me.polygons: p.use_smooth = smooth
    o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o); return o

def lathe(name, prof, seg, mats, fm=None, cap=False, uvscale=1):
    """prof: [(r, z)] bottom->top (outside). UV u = around, v = along."""
    V, F, U = [], [], []; n = len(prof)
    L = [0.]; 
    for a, b in zip(prof, prof[1:]): L.append(L[-1] + math.hypot(b[0] - a[0], b[1] - a[1]))
    for j in range(seg + 1):
        t = j / seg * 2 * math.pi
        for i, (r, z) in enumerate(prof): V.append((r * math.cos(t), r * math.sin(t), z)); U.append((j / seg * uvscale, L[i] / L[-1]))
    fmi = []
    for j in range(seg):
        for i in range(n - 1): F.append((j * n + i, (j + 1) * n + i, (j + 1) * n + i + 1, j * n + i + 1)); fmi.append(fm(i) if fm else 0)
    return mesh(name, V, F, mats, U, fmat=fmi)

def join(name, objs):
    for o in bpy.context.selected_objects: o.select_set(False)
    for o in objs: o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]; bpy.ops.object.join(); objs[0].name = name; objs[0].data.name = name; return objs[0]
def place(o, loc=(0, 0, 0), rot=(0, 0, 0), sc=1):
    m = Matrix.Translation(loc) @ Matrix.Rotation(rot[2], 4, 'Z') @ Matrix.Rotation(rot[1], 4, 'Y') @ Matrix.Rotation(rot[0], 4, 'X') @ (Matrix.Diagonal((sc, sc, sc, 1)) if np.isscalar(sc) else Matrix.Diagonal((*sc, 1)))
    o.data.transform(m); return o
def sphere(name, r, seg, ring, m): return lathe(name, [(max(1e-4, r * math.sin(i / ring * math.pi)), -r * math.cos(i / ring * math.pi)) for i in range(ring + 1)], seg, m)
def tube(name, pts, rad, m, seg=8):
    V, F, U = [], [], []; P = [Vector(p) for p in pts]; n = len(P); R = rad if hasattr(rad, '__len__') else [rad] * n
    for i, p in enumerate(P):
        t = (P[min(n - 1, i + 1)] - P[max(0, i - 1)]).normalized(); a = t.cross(Vector((0, 0, 1)) if abs(t.z) < .9 else Vector((1, 0, 0))).normalized(); b = t.cross(a)
        for j in range(seg): q = j / seg * 2 * math.pi; V.append(p + (a * math.cos(q) + b * math.sin(q)) * R[i]); U.append((j / seg, i / (n - 1)))
    for i in range(n - 1):
        for j in range(seg): F.append((i * seg + j, i * seg + (j + 1) % seg, (i + 1) * seg + (j + 1) % seg, (i + 1) * seg + j))
    F.append(tuple(range(seg))[::-1]); F.append(tuple((n - 1) * seg + j for j in range(seg))); return mesh(name, V, F, m, U)

RICE = mat('rice', (.93, .92, .86), .42); NETA = mat('neta', (.8, .2, .2), .3); NORI = mat('nori', (.03, .05, .04), .6)
WHITE = mat('ceramic', (.92, .9, .84), .15)

# ---------------------------------------------------------------- shari, grain by grain
def grains(name, surf, n, size=(.125, .050, .046), sharp=1):
    """surf(u, v) -> point, normal. Grains are laid flat on it with a random twist."""
    V, F, C = [], [], []; pts = []; tries = 0
    seg, ring = 6, 5
    unit = [(math.sin(i / ring * math.pi) * math.cos(j / seg * 2 * math.pi), math.sin(i / ring * math.pi) * math.sin(j / seg * 2 * math.pi), math.cos(i / ring * math.pi)) for i in range(1, ring) for j in range(seg)] + [(0, 0, 1), (0, 0, -1)]
    dmin = .088
    while len(pts) < n and tries < n * 60:
        tries += 1; p, nn = surf(rs.rand(), rs.rand())
        if any((p - q).length_squared < dmin * dmin for q, _ in pts[-10 ** 6:]): continue
        pts.append((p, nn))
    for p, nn in pts:
        t = Vector(rs.normal(size=3)); t = (t - nn * t.dot(nn) * .86).normalized(); b = nn.cross(t).normalized(); c = t.cross(b)
        k = rs.uniform(.86, 1.16); lift = rs.uniform(-.018, .022); base = len(V); shade = rs.uniform(.9, 1.0)
        for (ux, uy, uz) in unit:
            off = t * uz * size[0] * k + b * ux * size[1] + c * uy * size[2]; off += c * (uz * uz) * -.018
            V.append(p + nn * lift + off); d = off.dot(nn) / size[1]; C.append(shade * (.60 + .40 * max(0, min(1, d * .7 + .55))))
        I = lambda i, j: base + (i - 1) * seg + j % seg
        for i in range(1, ring - 1):
            for j in range(seg): F.append((I(i, j), I(i + 1, j), I(i + 1, j + 1), I(i, j + 1)))
        for j in range(seg): F.append((base + len(unit) - 2, I(1, j), I(1, j + 1))); F.append((base + len(unit) - 1, I(ring - 1, j + 1), I(ring - 1, j)))
    return mesh(name, V, F, RICE, col=C)
def superell(a, b, h, e=2.7, z0=0.):
    def s(u, v):
        t = u * 2 * math.pi; z = 1 - 2 * v; r = (1 - abs(z) ** e) ** (1 / e)
        c, d = math.cos(t), math.sin(t); f = (abs(c) ** e + abs(d) ** e) ** (-1 / e)
        p = Vector((b * r * f * c, a * r * f * d, z0 + h * z)); n = Vector((abs(p.x / b) ** (e - 1) * math.copysign(1, p.x) / b, abs(p.y / a) ** (e - 1) * math.copysign(1, p.y) / a, abs((p.z - z0) / h) ** (e - 1) * math.copysign(1, p.z - z0) / h)); return p, n.normalized()
    return s
def core(name, a, b, h, z0, e=2.7, c=.62):
    s = superell(a * .955, b * .94, h * .94, e, z0); N, M = 24, 12; V = [s(i / N, max(.001, min(.999, j / M)))[0] for j in range(M + 1) for i in range(N)]
    F = [(j * N + i, j * N + (i + 1) % N, (j + 1) * N + (i + 1) % N, (j + 1) * N + i) for j in range(M) for i in range(N)]; return mesh(name, V, F, RICE, col=[c] * len(V))
A, B, Hh = 1.08, .56, .40
shari = join('shari', [core('c', A, B, Hh, Hh), grains('g', superell(A, B, Hh, 2.7, Hh), 430)])
core('shari_low', A * 1.03, B * 1.03, Hh * 1.02, Hh, c=.95)

# ---------------------------------------------------------------- neta slabs
def slab(name, L=1.42, Wd=.70, th=.15, top=.835, droopL=.40, droopW=.16, skew=.18, pw=2.8, wavy=.02, bulge=0., n=(34, 16), material=None, seed=0, uvinset=0, taper=0.):
    nu, nv = n; V, F, U, C = [], [], [], []
    def P(u, v, o):
        # map square -> superellipse outline so that corners stay soft
        k = max(abs(u), abs(v)); 
        if k > 1e-6: f = k / ((abs(u) ** pw + abs(v) ** pw) ** (1 / pw))
        else: f = 1
        x = v * f * Wd * (1 - taper * (u * .5 + .5)); y = u * f * L + x * skew * 1.0
        yy = abs(y) / L; z = top - droopL * max(0, yy - .52) ** 1.7 * 2.6 - droopW * (abs(x) / Wd) ** 2.6 + bulge * (1 - yy ** 2) * (1 - (x / Wd) ** 2)
        z += wavy * mn.noise(Vector((x * 2.2, y * 1.7, seed)))
        edge = max(0, 1 - (1 - k) / .16); t = th * (1 - .42 * edge ** 2)
        return Vector((x, y, z + o * t * .5 + (0 if o > 0 else 0)))
    for o in (1, -1):
        for i in range(nu + 1):
            for j in range(nv + 1):
                u = -1 + 2 * i / nu; v = -1 + 2 * j / nv; V.append(P(u, v, o)); U.append((.5 + u * .49, .5 + v * .48)); C.append(1. if o > 0 else .55)
    M = (nu + 1) * (nv + 1); I = lambda i, j: i * (nv + 1) + j
    for i in range(nu):
        for j in range(nv): F.append((I(i, j), I(i + 1, j), I(i + 1, j + 1), I(i, j + 1))[::-1]); F.append((M + I(i, j), M + I(i + 1, j), M + I(i + 1, j + 1), M + I(i, j + 1)))
    ring = [I(i, 0) for i in range(nu)] + [I(nu, j) for j in range(nv)] + [I(i, nv) for i in range(nu, 0, -1)] + [I(0, j) for j in range(nv, 0, -1)]
    # rounded side: one extra loop pushed outwards
    k0 = len(V); cen = Vector((0, 0, 0))
    for a in ring:
        p = (V[a] + V[M + a]) / 2; q = Vector((p.x * 1.035, p.y * 1.02, p.z)); V.append(q); U.append(U[a]); C.append(.86)
    R = len(ring)
    for i in range(R):
        a, b = ring[i], ring[(i + 1) % R]; F.append((a, b, k0 + (i + 1) % R, k0 + i)[::-1]); F.append((k0 + i, k0 + (i + 1) % R, M + b, M + a)[::-1])
    return mesh(name, V, F, material or NETA, U, C)
def fix(o):
    bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(o.data); bm.free(); return o
fix(slab('n_maguro')); fix(slab('n_salmon', L=1.50, Wd=.72, th=.16, seed=3, skew=.24)); fix(slab('n_otoro', L=1.55, Wd=.76, th=.19, droopL=.46, seed=5))
fix(slab('n_gold', seed=9)); fix(slab('n_hamburg', L=1.14, Wd=.62, th=.34, top=.95, droopL=.10, droopW=.05, skew=0, pw=3.4, bulge=.08, wavy=.05, seed=11))
fix(slab('n_anago', L=1.72, Wd=.60, th=.16, droopL=.52, skew=.04, seed=13, wavy=.05, taper=.12))
# ebi: butterflied, with a tail fan
body = fix(slab('n_ebi', L=1.34, Wd=.64, th=.15, droopL=.34, skew=0, taper=.30, bulge=.06, seed=17, n=(40, 16)))
TAIL = mat('ebitail', (.72, .10, .05), .28); fans = []
for s in (-1, 1):
    for k, (an, ln) in enumerate(((.22, .52), (.62, .46))):
        o = fix(slab(f'f{s}{k}', L=ln * .5, Wd=.13, th=.05, top=0, droopL=0, droopW=.02, skew=0, n=(10, 6), material=TAIL)); place(o, (0, ln * .42, 0)); place(o, (s * .05, 1.24, .60), (.10, 0, -s * an)); fans.append(o)
join('n_ebi', [body] + fans)
# tamago with its nori belt
tm = fix(slab('n_tamago', L=1.20, Wd=.60, th=.36, top=.98, droopL=.12, droopW=.03, skew=0, pw=5, wavy=.03, bulge=.03, seed=21))
def belt(name, w, ww, h0, h1):
    V, F, U = [], [], []; N = 40
    for i in range(N + 1):
        t = i / N * 2 * math.pi; c, s = math.cos(t), math.sin(t); f = (abs(c) ** 5 + abs(s) ** 5) ** (-1 / 5)
        for k in (-1, 1): V.append((ww * f * c, k * w, (h0 + h1) / 2 + (h1 - h0) / 2 * f * s)); U.append((i / N * 3, (k + 1) / 2))
    F = [(i * 2, i * 2 + 1, i * 2 + 3, i * 2 + 2) for i in range(N)]; return fix(mesh(name, V, F, NORI, U))
belt('belt', .19, .655, .02, 1.25)
# gunkan (battleship) roll: nori wall, rice inside, topping on top
def gunkan(name):
    V, F, U = [], [], []; N = 48
    for i in range(N + 1):
        t = i / N * 2 * math.pi; c, s = math.cos(t), math.sin(t); e = 2.5; f = (abs(c) ** e + abs(s) ** e) ** (-1 / e); hh = 1.0 + .022 * math.sin(t * 5) + .015 * math.sin(t * 11)
        for k, (g, z) in enumerate(((1, 0), (1.015, .5), (1, hh), (.955, hh), (.95, .55))): V.append((.60 * f * c * g, 1.06 * f * s * g, z)); U.append((i / N * 5, k / 4))
    F = [(i * 5 + k, (i + 1) * 5 + k, (i + 1) * 5 + k + 1, i * 5 + k + 1) for i in range(N) for k in range(4)]; return fix(mesh(name, V, F, NORI, U))
gunkan('gunkan'); IK = mat('ikura', (1., .28, .04), .08); core('gunkan_rice', 1.0, .55, .32, .50, c=.8)
eggs = []; r2 = np.random.RandomState(8); pts = []
while len(pts) < 74:
    x, y = r2.uniform(-.5, .5), r2.uniform(-.95, .95)
    if abs(x / .52) ** 2.5 + abs(y / .97) ** 2.5 > 1: continue
    z = .93 + .27 * (1 - (x / .56) ** 2) * (1 - (y / 1.05) ** 2) * r2.uniform(.55, 1)
    if any((x - a) ** 2 + (y - b) ** 2 + (z - c) ** 2 < .0245 for a, b, c in pts): 
        if r2.rand() < .985: continue
    pts.append((x, y, z)); eggs.append(place(sphere('e', .115 * r2.uniform(.92, 1.08), 9, 7, IK), (x, y, z)))
join('n_ikura', eggs)
UNI = mat('uni', (.9, .5, .1), .45); tg = []
for i in range(9):
    for s in (-1, 1):
        y = -.80 + i * .2; o = sphere('u', 1, 12, 8, UNI); place(o, (0, 0, 0), (0, 0, 0), (.33, .125, .15)); me = o.data
        for v in me.vertices: v.co += v.co.normalized() * mn.noise(v.co * 14 + Vector((i, s, 0))) * .035
        place(o, (s * .23, y * (1 - .0), 1.03 + .06 * math.cos(y)), (0, s * .28, s * .25)); tg.append(o)
join('n_uni', tg)
# kappa roll: lying cylinder, rice ring showing at both ends
def hoso():
    N = 32; V, F, U, fm = [], [], [], []; L = 1.05; R = .60
    for i in range(N + 1):
        t = i / N * 2 * math.pi
        for (r, y) in ((R, -L), (R * 1.01, 0), (R, L)): V.append((r * math.cos(t), y, R + r * math.sin(t))); U.append((i / N * 5, y + .5))
    for i in range(N):
        for k in range(2): F.append((i * 3 + k, i * 3 + k + 1, i * 3 + 4 + k, i * 3 + 3 + k))
    wall = fix(mesh('wall', V, F, NORI, U)); out = [wall]
    for s in (-1, 1):
        def surf(u, v, s=s): r = math.sqrt(.12 + .82 * u) * R * .83; t = v * 2 * math.pi; return Vector((r * math.cos(t), s * (L - .02), R + r * math.sin(t))), Vector((0, s, 0))
        out.append(grains('eg', surf, 95)); d = lathe('dk', [(1e-3, 0), (R * .97, 0)], 24, RICE); place(d, (0, s * (L - .06), R), (-s * math.pi / 2, 0, 0)); out.append(d)
    return out
roll = hoso(); GRN = mat('kyuri', (.35, .75, .22), .3); GRD = mat('kyuriskin', (.05, .28, .08), .35)
for s in (-1, 1):
    for k in range(3): o = lathe('k', [(1e-3, 0), (.13, 0), (.15, -.05), (.15, -.3)], 5, [GRN, GRD], fm=lambda i: 0 if i < 1 else 1); place(o, (.12 * math.cos(k * 2.1 + .4), s * 1.07, .6 + .12 * math.sin(k * 2.1 + .4)), (-s * math.pi / 2, 0, 0)); roll.append(o)
join('n_kappa', roll)
# pudding (the forbidden neta)
PD = mat('pudding', (.98, .78, .34), .25); CA = mat('caramel', (.22, .07, .02), .12)
lathe('n_pudding', [(.80, .10), (.79, .2), (.68, .80), (.62, 1.03), (.55, 1.10), (.30, 1.115), (1e-3, 1.12)], 36, [PD, CA], fm=lambda i: 1 if i >= 3 else 0)
drip = []
for i in range(9): t = i / 9 * 6.28 + .3; ln = .16 + .20 * ((i * 7) % 5) / 5; drip.append(tube('d', [(.61 * math.cos(t), .61 * math.sin(t), 1.04), (.66 * math.cos(t), .66 * math.sin(t), 1.04 - ln * .5), (.70 * math.cos(t), .70 * math.sin(t), 1.04 - ln)], [.07, .075, .06], CA, 7))
join('n_pudding', [bpy.data.objects['n_pudding']] + drip); [place(bpy.data.objects['n_pudding'], (0, 0, 0), (0, 0, 0), (.86, .86, .95))]

# ---------------------------------------------------------------- tuning parts, all edible (more or less)
BR = mat('baran', (.07, .55, .16), .3)
def baran(name, W=.98, base=.18, spikes=9, hi=.42, curve=.16, nseg=6):
    V, F, C = [], [], []; n = spikes * 2
    for i in range(n + 1):
        u = -1 + 2 * i / n; h = base + (hi if i % 2 else .10) * (1 - .22 * abs(u)); y = -curve * (1 - u * u)
        for o in (0, .018):
            for z in (0, h): V.append((u * W, y + o - z * .16, z)); C.append(.55 + z)
    for i in range(n):
        a, b = i * 4, i * 4 + 4; F += [(a, b, b + 1, a + 1), (a + 2, a + 3, b + 3, b + 2), (a + 1, b + 1, b + 3, a + 3)]
    return fix(mesh(name, V, F, BR, col=C, smooth=False))
w = baran('wing', W=.84, base=.14, spikes=9, hi=.33); TP = mat('pick', (.80, .62, .36), .5); parts = [place(w, (0, -1.22, 1.24), (.10, 0, 0))]
for s in (-1, 1): parts.append(tube('p', [(s * .40, -1.02, .60), (s * .48, -1.26, 1.36)], .032, TP, 6)); parts.append(place(sphere('b', .06, 8, 6, mat('pickball', (.9, .1, .1), .2)), (s * .485, -1.27, 1.42)))
join('wing', parts)
baran('hedge', W=2.1, base=.35, spikes=11, hi=.75, curve=0)
sphere('egg', 1, 14, 9, IK); sphere('nucleus', .34, 8, 6, mat('nucleus', (1, .1, .02), .3))

# ---------------------------------------------------------------- town
SEG = 24
FOOT = [(1e-3, .06), (.40, .06), (.46, 0), (.52, 0), (.55, .08), (.80, .16), (.985, .30), (1.0, .345), (.975, .355), (.80, .235), (.60, .175), (1e-3, .17)]
PLT, PLB = mat('plate_top', (1, 1, 1), .16), mat('plate_side', (1, 1, 1), .16)
pl = lathe('plate', FOOT, SEG, [PLB, PLT], fm=lambda i: 1 if i >= 6 else 0)
me = pl.data; uv = me.uv_layers[0].data
for p in me.polygons:
    for li in p.loop_indices: c = me.vertices[me.loops[li].vertex_index].co; uv[li].uv = (.5 + c.x * .49, .5 + c.y * .49)
YU, YI, TEA = mat('yunomi', (1, 1, 1), .22), mat('yunomi_in', (.93, .9, .8), .2), mat('tea', (.32, .42, .08), .05)
lathe('yunomi', [(.62, 0), (.68, .06), (.76, 1.5), (.77, 2.04), (.735, 2.09), (.70, 2.04), (.69, 1.70)], 40, [YU, YI], fm=lambda i: 0 if 1 <= i <= 2 else 1)
place(lathe('tea', [(.70, 0), (1e-3, 0)], 32, TEA), (0, 0, 1.74)); fix(bpy.data.objects['tea'])
join('yunomi', [bpy.data.objects['yunomi'], bpy.data.objects['tea']])
SG, CAP, LAB = mat('soyglass', (.07, .02, .01), .06), mat('soycap', (.80, .05, .03), .25), mat('soylabel', (.95, .85, .5), .5)
bt = lathe('shoyu', [(1e-3, 0), (.62, 0), (.70, .08), (.70, .9), (.62, 1.30), (.36, 1.72), (.29, 1.95), (.30, 2.05)], 40, SG)
cp = lathe('cap', [(.34, 2.02), (.38, 2.06), (.40, 2.24), (.34, 2.42), (.16, 2.47), (1e-3, 2.47)], 28, CAP); lb = lathe('lab', [(.712, .30), (.712, .82)], 40, LAB)
sp = [tube('sp', [(s * .30, 0, 2.28), (s * .47, 0, 2.38), (s * .54, 0, 2.50)], [.10, .075, .05], CAP, 8) for s in (-1, 1)]; join('shoyu', [bt, cp, lb] + sp)
CH, CB = mat('chochin', (1, .1, .05), .6), mat('blackwood', (.03, .02, .02), .35)
prof = [(.34, 0)] + [((.40 + .34 * abs(math.sin(math.pi * i / 26)) ** .55) * (1 + .028 * (i % 2)), .08 + 1.5 * i / 26) for i in range(27)] + [(.34, 1.66)]
la = lathe('chochin', prof, 20, CH); r1 = lathe('r1', [(.30, -.06), (.36, -.06), (.36, .10), (.30, .10)], 20, CB); r3 = lathe('r3', [(.30, 1.56), (.36, 1.56), (.36, 1.74), (1e-3, 1.74)], 20, CB)
join('chochin', [la, r1, r3])
# lamp post for the lantern
join('post', [tube('a', [(0, 0, 0), (0, 0, 4.6)], .09, CB, 8), tube('b', [(0, 0, 4.4), (.5, 0, 4.7), (1.3, 0, 4.62)], [.07, .07, .05], CB, 8), lathe('ft', [(.32, 0), (.30, .14), (.1, .22)], 16, CB)])
# wasabi mountain, gari hill
def hill(name, m, R, H, seed, rough, swirl=0, N=38, M=15):
    V, F, C = [], [], []
    for j in range(M + 1):
        for i in range(N):
            t = i / N * 2 * math.pi; q = j / M; r = R * q; h = H * (1 - q) ** .72 * (1 - .12 * q)
            p = Vector((r * math.cos(t), r * math.sin(t), h)); nn = mn.noise(p * 1.1 + Vector((seed, 0, 0))) * .6 + mn.noise(p * 2.7 + Vector((0, seed, 0))) * .3 + mn.noise(p * 7) * .12
            g = math.sin(q * 16 + t * 2) * swirl; p += Vector((math.cos(t), math.sin(t), .5)) * (nn * rough + g) * min(1, q * 4) * (1 if q < .97 else .3); V.append(p); C.append(max(.35, min(1, .78 + nn * .9 + g * 1.5)))
    F = [(j * N + i, j * N + (i + 1) % N, (j + 1) * N + (i + 1) % N, (j + 1) * N + i) for j in range(M) for i in range(N)]; return fix(mesh(name, V, F, m, col=C))
hill('wasabi', mat('wasabi', (.46, .72, .22), .55), 1.0, 1.35, 3, .20, .045)
GA = mat('gari', (.98, .70, .62), .3); pet = []; rg = np.random.RandomState(12)
for i in range(16):
    a = rg.uniform(0, 6.28); q = math.sqrt(rg.rand()); o = slab('g', L=.34, Wd=.26, th=.022, top=0, droopL=-.5 * rg.rand(), droopW=-.30 * rg.rand(), skew=.2, wavy=.22, n=(7, 5), material=GA, seed=i * 3.1); place(o, (q * .62 * math.cos(a), q * .62 * math.sin(a), .10 + (1 - q) * .52), (rg.uniform(-.8, .8), rg.uniform(-.8, .8), a)); pet.append(fix(o))
join('gari', pet)
# chopsticks: a crossing pair, tips down at the origin
LQ, LT = mat('lacquer', (.42, .012, .016), .12), mat('hashitip', (.05, .03, .03), .25)
def stick(x0, x1, y=0): return [tube('s', [(x0, y, 0), (x0 * .8 + x1 * .2, y, 3.2)], [.10, .17], LT, 10), tube('t', [(x0 * .8 + x1 * .2, y, 3.2), (x1, y, 17)], [.171, .40], LQ, 10)]
join('hashiL', stick(0, -1.1)); join('hashiR', stick(0, 1.1))
# hangiri tub, geta board
TB = mat('tubwood', (.62, .42, .22), .55); CO = mat('copper', (.75, .32, .14), .25, 1.)
join('hangiri', [lathe('h', [(1e-3, 0), (.94, 0), (1, 1.0), (.93, 1.0), (.88, .15), (1e-3, .15)], 32, TB), lathe('b1', [(.972, .16), (.99, .16), (1.0, .30), (.98, .30)], 32, CO), lathe('b2', [(.99, .70), (1.008, .70), (1.018, .84), (1.0, .84)], 32, CO)])

# ---------------------------------------------------------------- the whole tuna
TU = mat('tuna', (1, 1, 1), .22); ST, N = 44, 24; V, F, C = [], [], []
def prof_t(q):
    h = 1.02 * (abs(math.sin(math.pi * min(1, q ** .62))) ** .85) * (1 - .10 * q) + .02; h = max(h, .055 if q > .86 else 0.01); return h
for i in range(ST + 1):
    q = i / ST; h = prof_t(q); wv = h * .74; y = 3.3 - q * 6.6
    for j in range(N):
        t = j / N * 2 * math.pi; x = wv * math.cos(t); z = h * math.sin(t); V.append((x, y, z)); up = math.sin(t)
        blu = np.array((.015, .03, .10)); sil = np.array((.62, .68, .78)); bel = np.array((.92, .92, .95)); k = max(0, min(1, (up + .05) * 3.2)); c = sil * (1 - k) + blu * k
        if up < -.35: c = c * .4 + bel * .6
        C.append(tuple(c))
F = [(i * N + j, i * N + (j + 1) % N, (i + 1) * N + (j + 1) % N, (i + 1) * N + j) for i in range(ST) for j in range(N)] + [tuple(range(N))[::-1]]
tb = fix(mesh('tb', V, F, TU, col=C)); YF, DF = mat('yfin', (1, .72, .05), .3), mat('dfin', (.02, .03, .07), .3)
def fin(pts, m, th=.05):
    n = len(pts); V = [Vector(p) + Vector((s * th, 0, 0)) for s in (-1, 1) for p in pts]; return fix(mesh('fin', V, [tuple(range(n)), tuple(range(2 * n - 1, n - 1, -1))] + [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)], m, smooth=False))
fs = [fin([(0, 1.1, .9), (0, .5, 1.55), (0, .3, 1.5), (0, .1, .95)], DF), fin([(0, -.3, .85), (0, -1.1, 1.75), (0, -1.15, 1.7), (0, -.75, .82)], YF), fin([(0, -.4, -.85), (0, -1.2, -1.7), (0, -1.25, -1.65), (0, -.85, -.8)], YF),
      fin([(0, -3.0, .06), (0, -3.9, 1.35), (0, -4.0, 1.3), (0, -3.42, 0), (0, -4.0, -1.3), (0, -3.9, -1.35), (0, -3.0, -.06)], DF, .06)]
for i in range(7):
    y = -1.25 - i * .25; hh = prof_t((3.3 - y) / 6.6); fs += [fin([(0, y, hh * .9), (0, y - .16, hh + .16), (0, y - .20, hh * .8)], YF, .03), fin([(0, y, -hh * .9), (0, y - .16, -hh - .16), (0, y - .20, -hh * .8)], YF, .03)]
for s in (-1, 1):
    p = fin([(0, 0, 0), (0, -.9, -.12), (0, -.95, -.2), (0, -.1, -.3)], DF, .03); place(p, (s * .70, 1.35, -.05), (0, s * .55, s * -.35)); fs.append(p)
    fs.append(place(sphere('eye', .17, 14, 10, mat('eyewhite', (.9, .9, .86), .1)), (s * prof_t(.105) * .70, 2.61, .14), sc=(.45, 1, 1))); fs.append(place(sphere('pu', .10, 12, 8, mat('pupil', (.004, .004, .006), .05)), (s * (prof_t(.105) * .70 + .055), 2.63, .14), sc=(.4, 1, 1)))
    fs.append(tube('gill', [(s * .60, 1.98, .45), (s * .67, 1.86, .1), (s * .60, 1.95, -.35)], .025, mat('gill', (.2, .22, .3), .4), 6))
fs.append(tube('mouth', [(-.33, 2.80, -.16), (-.16, 3.12, -.10), (0, 3.22, -.08), (.16, 3.12, -.10), (.33, 2.80, -.16)], .028, mat('gill'), 6))
join('tuna', [tb] + fs)

# ---------------------------------------------------------------- the express (a bullet train that serves sushi)
SW, SB, WD = mat('shinwhite', (.93, .94, .97), .12), mat('shinblue', (.03, .12, .55), .2), mat('shinglass', (.02, .03, .05), .05)
def car(name, nose):
    V, F, U, fm = [], [], [], []; S = 26 if nose else 2; N = 20; L = 5.2
    for i in range(S + 1):
        q = i / S; y = -L / 2 + L * q; k = 1.
        if nose and q > .42: e = (q - .42) / .58; k = max(.03, max(0, 1 - e ** 2.1) ** .62)
        hw = .92 * (k ** .55); hh = 1.05 * k
        for j in range(N):
            t = j / N * 2 * math.pi; c, s = math.cos(t), math.sin(t); f = (abs(c) ** 3.4 + abs(s) ** 3.4) ** (-1 / 3.4); V.append((hw * f * c, y, .18 + max(-.92, hh * f * s * 1.0) * (1 if s < 0 else 1) + .92)); U.append((q, j / N))
    for i in range(S):
        for j in range(N):
            F.append((i * N + j, i * N + (j + 1) % N, (i + 1) * N + (j + 1) % N, (i + 1) * N + j)); m = 0
            z = (V[i * N + j][2] + V[i * N + (j + 1) % N][2]) / 2
            if .62 < z < .86: m = 1
            if nose and .55 < i / S < .74 and z > 1.42: m = 2
            fm.append(m)
    F.append(tuple(range(N))); fm.append(0); F.append(tuple(S * N + j for j in range(N))[::-1]); fm.append(0)
    o = fix(mesh(name, V, F, [SW, SB, WD], U, fmat=fm)); ws = []
    if not nose:
        for s in (-1, 1):
            for k in range(6): ws.append(fix(mesh('w', [(s * .935, -2.1 + k * .75, 1.25), (s * .935, -1.65 + k * .75, 1.25), (s * .925, -1.65 + k * .75, 1.62), (s * .925, -2.1 + k * .75, 1.62)], [(0, 1, 2, 3)], mat('shinwin', (1, .85, .5), .3))))
    else:
        for s in (-1, 1): ws.append(place(sphere('hl', .14, 10, 8, mat('headlight', (1, 1, .9), .1)), (s * .40, 2.10, .80)))
    return join(name, [o] + ws)
car('train_head', True); car('train_car', False)

# ---------------------------------------------------------------- the master, watching from the fog (bust)
SK, WC, HM = mat('skin', (.62, .36, .24), .55), mat('whitecloth', (.86, .87, .92), .8), mat('hachimaki', (.92, .92, .96), .8); BK = mat('hair', (.02, .02, .025), .5)
def blob(m, loc, sc, seg=24, ring=16): return place(sphere('q', 1, seg, ring, m), loc, sc=sc)
P = [blob(SK, (0, 0, 3.2), (.62, .66, .80)), blob(SK, (0, .16, 2.86), (.52, .52, .42)), tube('nk', [(0, -.05, 2.0), (0, 0, 2.7)], [.36, .32], SK, 16), blob(BK, (0, -.17, 3.42), (.65, .62, .66)), lathe('hm', [(.665, 3.30), (.69, 3.34), (.69, 3.50), (.665, 3.55)], 32, HM), blob(SK, (0, .66, 3.06), (.11, .14, .15), 12, 8)]
for s in (-1, 1): P += [blob(SK, (s * .62, -.02, 3.12), (.10, .15, .20), 12, 8), tube('br', [(s * .10, .64, 3.24), (s * .30, .60, 3.33), (s * .47, .47, 3.28)], [.05, .06, .03], BK, 8), blob(mat('pupil'), (s * .24, .60, 3.14), (.075, .05, .035), 10, 8), blob(HM, (s * .70, .1, 3.52), (.20, .10, .09), 10, 8),
    tube('ar', [(s * 1.12, -.05, 1.75), (s * 1.42, .25, .75), (s * .85, .95, .30), (s * -.25, 1.05, .52)], [.36, .32, .27, .22], WC, 14), blob(SK, (s * -.40, 1.08, .56), (.22, .20, .20), 12, 8)]
P += [blob(WC, (0, -.05, 1.0), (1.18, .66, 1.22)), tube('mu', [(-.18, .70, 2.86), (0, .72, 2.83), (.18, .70, 2.86)], [.03, .04, .03], mat('gill'), 8), tube('cl', [(-.42, .30, 2.12), (.05, .66, 1.30)], .05, SB, 6), tube('cl2', [(.42, .30, 2.12), (-.02, .67, 1.35)], .05, SB, 6)]
join('taisho', P)

for o in list(bpy.context.scene.objects):
    if o.name.startswith(('c.', 'g.')): print('leftover', o.name)
tot = 0
for o in bpy.context.scene.objects: n = sum(len(p.vertices) - 2 for p in o.data.polygons); tot += n; print(o.name, n, [m.name for m in o.data.materials])
print('tris', tot)
if len(sys.argv) > 2: bpy.ops.wm.save_as_mainfile(filepath=sys.argv[2])
bpy.ops.export_scene.gltf(filepath=OUT, export_format='GLB', export_apply=True, export_vertex_color='ACTIVE', export_all_vertex_colors=False, export_materials='EXPORT', export_image_format='NONE', export_animations=False)
