"""Builds the shops: for each one a deep view of the sales floor (back), one display step (tier) and the cabinet below it (base).
store.py <out> <store,store|all> [scale] [samples]"""
import bpy, sys, os, math, runpy, time
import numpy as np
OUT, IDS = sys.argv[1:3]; K = float(sys.argv[3]) if len(sys.argv) > 3 else 1; SPP = int(sys.argv[4]) if len(sys.argv) > 4 else 64; ONLY = sys.argv[5].split(',') if len(sys.argv) > 5 else ['back', 'tier', 'base']
_a = sys.argv; sys.argv = ['food.py', OUT, 'none', '64', '1']; G = {}; exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'food.py')).read().split('for k in (MENU if IDS')[0], G); sys.argv = _a
mat, mesh, hexc, ico, many, rrot, vn, fbm, rot = [G[k] for k in ('mat', 'mesh', 'hexc', 'ico', 'many', 'rrot', 'vn', 'fbm', 'rot')]; PI = math.pi
R = np.random.RandomState(3)
def box(x0, y0, z0, x1, y1, z1, m, c=None, bev=.0):
    V = np.array([[x, y, z] for x in (x0, x1) for y in (y0, y1) for z in (z0, z1)]); F = np.array([[0, 1, 3, 2], [4, 6, 7, 5], [0, 4, 5, 1], [2, 3, 7, 6], [0, 2, 6, 4], [1, 5, 7, 3]]); o = mesh(V, F, m, c, smooth=False)
    if bev: b = o.modifiers.new('b', 'BEVEL'); b.width = bev; b.segments = 3
    return o
def boxes(P, S, C, m): V = np.array([[x, y, z] for x in (-.5, .5) for y in (-.5, .5) for z in (-.5, .5)]); F = np.array([[0, 1, 3, 2], [4, 6, 7, 5], [0, 4, 5, 1], [2, 3, 7, 6], [0, 2, 6, 4], [1, 5, 7, 3]]); W, H = many(V, F, P, np.repeat(np.eye(3)[None], len(P), 0), S); return mesh(W, H, m, np.repeat(C, 8, 0), smooth=False)
def glow(n, c, k): return mat('g' + n, 1, col=c, glow=k)
def tex(m, kind, **k):   # procedural surfaces
    T = m.node_tree; b = T.nodes['Principled BSDF']; L = T.links.new; tc = T.nodes.new('ShaderNodeTexCoord'); mp = T.nodes.new('ShaderNodeMapping'); L(tc.outputs['Object'], mp.inputs[0]); mp.inputs['Scale'].default_value = k.get('s', (1, 1, 1)); n = T.nodes.new({'wood': 'ShaderNodeTexNoise', 'marble': 'ShaderNodeTexNoise', 'brick': 'ShaderNodeTexBrick'}[kind]); L(mp.outputs[0], n.inputs['Vector']); r = T.nodes.new('ShaderNodeValToRGB')
    if kind != 'brick': n.inputs['Scale'].default_value = k.get('scale', 3); n.inputs['Detail'].default_value = 9; n.inputs['Distortion'].default_value = k.get('dist', .6); L(n.outputs[0], r.inputs[0])
    else: n.inputs['Scale'].default_value = k.get('scale', 3); n.inputs['Mortar Size'].default_value = .012; L(n.outputs[1], r.inputs[0])
    e = r.color_ramp.elements; st = k['ramp']; e[0].position, e[0].color = st[0][0], (*st[0][1], 1); e[1].position, e[1].color = st[1][0], (*st[1][1], 1)
    for p, c in st[2:]: q = e.new(p); q.color = (*c, 1)
    L(r.outputs[0], b.inputs['Base Color']); return m
ST = dict(
 honten=dict(led=(1, .93, .80), wall='f2efe6', trim='1d8a4c', floor=((.45, hexc('d8d4c8')), (.6, hexc('efece2'))), mat='black', lip='1d8a4c', base='1a7a44', key=(1, .95, .88), pow=1.),
 doukutsu=dict(led=(1, .55, .85), wall='241a34', trim='ff2f6e', floor=((.45, hexc('17131f')), (.6, hexc('2a2238'))), mat='steel', lip='ffcf12', base='c8102e', key=(.8, .7, 1), pow=.55),
 depachika=dict(led=(1, .83, .55), wall='1c1512', trim='c79a45', floor=((.42, hexc('0d0b0b')), (.62, hexc('2c2420'))), mat='gold', lip='15100e', base='17110f', key=(1, .86, .66), pow=.6),
 ichiba=dict(led=(.85, .96, 1), wall='26343c', trim='2f7fc0', floor=((.45, hexc('2a3236')), (.6, hexc('434e52'))), mat='ice', lip='1f5f9a', base='7a5230', key=(1, .80, .55), pow=.55),
 uchu=dict(led=(.45, .9, 1), wall='c9d2da', trim='30c8ff', floor=((.45, hexc('8e99a3')), (.6, hexc('a9b4bd'))), mat='hex', lip='e8eef2', base='bcc7d0', key=(.85, .94, 1), pow=.8))
def new():
    bpy.ops.wm.read_factory_settings(use_empty=True); G['M'].clear(); S = bpy.context.scene; S.render.engine = 'CYCLES'; S.cycles.samples = SPP; S.cycles.use_denoising = True; S.cycles.max_bounces = 6; S.render.threads_mode = 'FIXED'; S.render.threads = int(os.environ.get('T', '2')); S.view_settings.view_transform = 'Khronos PBR Neutral'; S.view_settings.look = 'None'; S.render.image_settings.color_mode = 'RGBA'; w = bpy.data.worlds.new('w'); S.world = w; w.use_nodes = True; return S, w.node_tree.nodes['Background']
def area(S, loc, sz, e, col, to): import mathutils; l = bpy.data.lights.new('l', 'AREA'); l.shape = 'RECTANGLE'; l.size, l.size_y = sz; l.energy = e; l.color = col; q = bpy.data.objects.new('l', l); S.collection.objects.link(q); q.location = loc; q.rotation_euler = (mathutils.Vector(to) - mathutils.Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
def render(S, f, w, h): S.render.resolution_x = int(w * K); S.render.resolution_y = int(h * K); S.render.filepath = f'{OUT}/{f}.png'; t = time.time(); bpy.ops.render.render(write_still=True); print(f, int(w * K), int(h * K), round(time.time() - t, 1), 's', flush=True)
def ortho(S, el, cx, cz, w): c = bpy.data.cameras.new('c'); c.type = 'ORTHO'; c.ortho_scale = w; o = bpy.data.objects.new('c', c); S.collection.objects.link(o); e = math.radians(el); o.location = (cx, -math.cos(e) * 12, cz + math.sin(e) * 12); o.rotation_euler = (PI / 2 - e, 0, 0); S.camera = o; c.clip_end = 60
def tier(id, s):
    S, bg = new(); S.render.film_transparent = True; bg.inputs[0].default_value = (*s['key'], 1); bg.inputs[1].default_value = .28; W = 5.4; D = 1.62; H = .74; al = mat('alu', .28, metal=1., col=(.75, .76, .78)); trim = mat('trim', .3, coat=.6, col=hexc(s['trim'])); lip = mat('lip', .32, coat=.5, col=hexc(s['lip']))
    k = s['mat']
    if k == 'black': box(-W, 0, -.1, W, D, 0, mat('m', .42, col=(.012, .013, .014), bump=.15, bs=200)); [box(x - .008, .02, 0, x + .008, D, .018, mat('m2', .35, col=(.03, .032, .034))) for x in np.arange(-W, W, .12)]
    if k == 'steel': box(-W, 0, -.1, W, D, 0, mat('m', .3, metal=1., col=(.42, .42, .47))); [box(x - .03, .02, 0, x + .03, D, .02, mat('m2', .25, metal=1., col=(.6, .58, .66)), bev=.01) for x in np.arange(-W, W, .16)]
    if k == 'gold': box(-W, 0, -.1, W, D, 0, tex(mat('m', .16, coat=.8, col=(0, 0, 0)), 'marble', scale=1.6, dist=2.2, ramp=[(.40, hexc('0c0a0b')), (.70, hexc('191415')), (.535, hexc('a8803c')), (.52, hexc('120e0e')), (.55, hexc('120e0e'))]))
    if k == 'ice':
        box(-W, 0, -.1, W, D, -.04, mat('m', .2, col=(.45, .62, .72))); V, F = ico(2); V = np.sign(V) * np.abs(V) ** .55; n = 5200; P = np.c_[R.uniform(-W, W, n), R.uniform(.04, D, n), R.uniform(-.05, .03, n)]; Wv, Ff = many(V, F, P, rrot(n), R.uniform(.035, .075, n)); mesh(Wv, Ff, mat('ice', .06, sss=.3, rad=(.7, .9, 1), trans=.55, ior=1.31, col=(.90, .97, 1.)), smooth=False)
    if k == 'hex': box(-W, 0, -.1, W, D, 0, mat('m', .35, metal=.6, col=(.10, .12, .15))); a = np.arange(6) / 6 * 2 * PI; P = [(i * .30 + (j % 2) * .15, j * .26 + .08) for i in range(-18, 19) for j in range(0, 7)]; V = np.concatenate([np.c_[np.cos(a + PI / 6) * r, np.sin(a + PI / 6) * r, np.full(6, z)] for r, z in ((.155, .0), (.140, .02))] + [np.array([[0, 0, .02]])]); F = np.array([[i, (i + 1) % 6, 6 + (i + 1) % 6, 6 + i] for i in range(6)] + [[6 + i, 6 + (i + 1) % 6, 12, 12] for i in range(6)]); Wv, Ff = many(V, F[:6], np.c_[np.array(P), np.zeros(len(P))], np.repeat(np.eye(3)[None], len(P), 0)); mesh(Wv, Ff, mat('hx', .25, metal=.8, col=(.32, .37, .42)), smooth=False); Wv, Ff = many(V, F[6:, :3], np.c_[np.array(P), np.zeros(len(P))], np.repeat(np.eye(3)[None], len(P), 0)); mesh(Wv, Ff, mat('hx'), smooth=False)
    box(-W, D - .03, -.1, W, D + .03, .13, al, bev=.02); box(-W, -.05, -.06, W, .03, .10, al, bev=.025); box(-W, -.06, -H, W, .0, -.06, lip); box(-W, -.075, -.17, W, -.05, -.10, trim, bev=.01); box(-W, -.10, -.52, W, -.055, -.20, mat('rail', .18, col=(.86, .87, .88), coat=1.), bev=.02); box(-W, -.115, -.53, W, -.05, -.50, al, bev=.008); box(-W, -.115, -.21, W, -.05, -.19, al, bev=.008); box(-W, -.03, -H - .03, W, .06, -H + .02, glow('led', s['led'], 14))
    if id == 'depachika': box(-W, -.082, -.085, W, -.05, -.06, mat('goldm', .18, metal=1., col=(.9, .62, .22)), bev=.008)
    for x in np.arange(-4.5, 5, 1.5): area(S, (x, .5, 2.6), (.9, .3), 26 * s['pow'] + 8, s['led'], (x, .8, 0))
    area(S, (0, -5, 2.2), (9, 1.4), 120 * s['pow'] + 20, s['key'], (0, 0, -.2)); ortho(S, 56, 0, 0, 9.6); e = math.radians(56); top = D * math.sin(e) + .13 * math.cos(e); bot = -(H + .03) * math.cos(e) - .02; S.camera.location.z += 0; S.camera.data.shift_y = (top + bot) / 2 / 9.6; render(S, id + '_tier', 1600, 1600 * (top - bot) / 9.6)
def base(id, s):
    S, bg = new(); bg.inputs[0].default_value = (*s['key'], 1); bg.inputs[1].default_value = .10; W = 6; al = mat('alu', .28, metal=1., col=(.75, .76, .78)); m = mat('p', .34, coat=.6, col=hexc(s['base']))
    if id == 'depachika': m = tex(mat('p2', .12, coat=1., col=(0, 0, 0)), 'marble', scale=.9, dist=2.4, ramp=[(.40, hexc('0b090a')), (.70, hexc('1a1415')), (.535, hexc('b48a44')), (.518, hexc('130f0f')), (.552, hexc('130f0f'))])
    if id == 'ichiba': m = tex(mat('p2', .55, col=(0, 0, 0)), 'wood', s=(.5, 1, 7), scale=1.5, dist=.8, ramp=[(.3, hexc('5a3616')), (.7, hexc('a06f3a'))])
    box(-W, 0, -4, W, .2, 0, m); 
    if id in ('honten', 'doukutsu'): [box(x - .01, -.02, -4, x + .01, .0, 0, al) for x in np.arange(-W, W, 1.6)]; box(-W, -.03, -.62, W, .0, -.40, mat('st', .3, coat=.5, col=hexc('f4f1e6' if id == 'honten' else 'ffcf12')))
    if id == 'ichiba': [box(-W, -.03, z, W, .0, z + .02, mat('gap', .8, col=(.03, .015, .006))) for z in np.arange(-4, 0, .5)]
    if id == 'uchu': [box(x, -.03, -3.8, x + 1.86, .0, -.25, mat('pan', .3, metal=.4, col=hexc('dfe7ec')), bev=.05) for x in np.arange(-W, W, 1.95)]; box(-W, -.05, -.24, W, .0, -.18, glow('c', (.2, .8, 1), 6))
    if id == 'depachika': [box(x, -.03, -3.6, x + .03, .0, -.2, mat('goldm', .18, metal=1., col=(.9, .62, .22)), bev=.006) for x in np.arange(-W, W, 1.2)]
    area(S, (0, -.55, .35), (11, .12), 95, s['led'], (0, 0, -1.6)); area(S, (0, -5, 1), (6, 2), 60 * s['pow'], s['key'], (0, 0, -1)); ortho(S, 0, 0, -1.9, 9.6); render(S, id + '_base', 1200, 1200 * 3.8 / 9.6)
PC = [hexc(c) for c in ('e63946', 'f4a261', 'f1c40f', '2a9d8f', '457b9d', 'ffffff', 'e76f51', '8ab17d', 'd62828', 'f7f3e3', '6a4c93', '1982c4', 'ff924c', 'ffca3a')]
def shelves(S, x, y0, y1, side, s, gl=True):
    m = mat('goods', .35, coat=.3); fr = mat('frame', .4, metal=.3, col=hexc('e8e6e0') if s['pow'] > .7 else (.05, .045, .05)); P = []; Z = []; C = []
    for z in (.35, .85, 1.35, 1.85, 2.3):
        y = y0
        while y < y1:
            c = np.array(PC[R.randint(len(PC))]); w = R.uniform(.09, .2); h = R.uniform(.2, .40); 
            for q in range(R.randint(2, 6)): P.append((x + side * .12, y, z + h / 2)); Z.append((.26, w * .92, h)); C.append(c * R.uniform(.85, 1.1)); y += w
        box(min(x, x + side * .5), y0, z - .04, max(x, x + side * .5), y1, z, fr)
        if gl: box(x - side * .02 - .012, y0, z - .06, x - side * .02 + .012, y1, z - .045, glow('sl', s['led'], 7))
    boxes(np.array(P), np.array(Z), np.array(C), m); box(min(x + side * .3, x + side * .55), y0, 0, max(x + side * .3, x + side * .55), y1, 2.75, fr)
def back(id, s):
    S, bg = new(); bg.inputs[0].default_value = (*s['key'], 1); bg.inputs[1].default_value = .05; W = 7.; Y = 26.; H = 3.6
    fl = mat('floor', .12, coat=.5, col=(0, 0, 0)); tex(fl, 'marble', scale=.8, dist=1, ramp=list(s['floor'])); box(-W, -4, -.1, W, Y, 0, fl); wl = mat('wall', .6, col=hexc(s['wall'])); box(-W, Y, 0, W, Y + .2, H, wl); [box(q * W - .1, -4, 0, q * W + .1, Y, H, wl) for q in (-1, 1)]
    if id == 'uchu':
        box(-W, -4, H, W, Y, H + .1, mat('ce', .4, metal=.3, col=(.35, .39, .43))); [box(-W, y, H - .35, W, y + .5, H, mat('rib', .3, metal=.5, col=(.75, .8, .85)), bev=.08) for y in np.arange(1, Y, 4)]; box(-4.6, Y - .4, .5, 4.6, Y - .2, 3.3, glow('sp', (.004, .007, .02), 1)); V, F = ico(5); q = fbm(V * 2.2, 5, 3); C = np.where((q > .52)[:, None], [[.10, .32, .10]], [[.02, .12, .45]]); cl = np.clip((fbm(V * 3.4 + 7, 5, 8) - .5) * 5, 0, 1)[:, None]; C = C * (1 - cl) + cl; mesh(V * 2.6 + [1.0, Y - 3.2, 1.0], F, mat('earth', .4, coat=.3), C); area(S, (-6, Y - 9, 5), (3, 3), 2400, (1, .97, .9), (1, Y - 3, 1)); n = 260; Wv, Ff = many(*ico(1), np.c_[R.uniform(-4.5, 4.5, n), np.full(n, Y - .45), R.uniform(.5, 3.3, n)], rrot(n), R.uniform(.008, .022, n)); mesh(Wv, Ff, glow('st', (1, 1, 1), 9))
    else: box(-W, -4, H, W, Y, H + .1, mat('ce', .8, col=hexc(s['wall']) if s['pow'] > .7 else (.02, .018, .02)))
    for x in (-3.6, -1.2, 1.2, 3.6):
        for y in np.arange(0, Y, 2.6):
            if id in ('honten', 'uchu'): k = int(y / 2.6 + x * 2) % 3; box(x - .5, y, H - .03, x + .5, y + 1.3, H - .005, glow('cl' if k else 'co', s['led'] if k else (.5, .52, .55), 5 if k else .12))
            elif id == 'depachika': v, f = ico(3); mesh(v * [.16, .16, .16] + [x + .4, y, 2.75], f, glow('bulb', (1, .72, .36), 26)); box(x + .395, y - .005, 2.75, x + .405, y + .005, H, mat('goldm', .18, metal=1., col=(.9, .62, .22)))
            elif id == 'ichiba': v, f = ico(4); a = np.arctan2(v[:, 1], v[:, 0]); mesh(v * [.27, .27, .34] * (1 + .03 * np.sin(v[:, 2:3] * 30)) + [x, y + (x % 1), 2.8], f, glow('ch', (1, .23, .07), 5)); box(x - .1, y + (x % 1) - .1, 3.12, x + .1, y + (x % 1) + .1, 3.18, mat('blk', .5, col=(.01, .01, .01)))
            else: box(x - .9, y, H - .4, x + .9, y + .06, H - .34, glow('n%d' % (int(y * 2 + x * 3) % 4), [(1, .05, .3), (.1, .5, 1), (1, .65, .03), (.6, .1, 1)][int(y * 2 + x * 3) % 4], 22))
    if id == 'ichiba':
        for x, sd in ((-4.4, -1), (4.4, 1)): [box(x - .8, y, 0, x + .8, y + 1.7, .9, mat('wd', .6, col=hexc('8a5a2c')), bev=.02) for y in np.arange(1, Y, 2.1)]; n = 900; Wv, Ff = many(*ico(1), np.c_[x + R.uniform(-.75, .75, n), R.uniform(1, Y - 1, n), R.uniform(.88, 1.0, n)], rrot(n), R.uniform(.06, .14, n)); mesh(Wv, Ff, mat('ic', .1, col=(.8, .92, 1)), smooth=False); n = 160; V, F = ico(3); Wv, Ff = many(V * [.30, .10, .05], F, np.c_[x + R.uniform(-.6, .6, n), R.uniform(1, Y - 1, n), np.full(n, 1.05)], np.stack([rot(0, 0, q) for q in R.uniform(-.4, .4, n)]), R.uniform(.8, 1.3, n)); mesh(Wv, Ff, mat('fsh', .15, coat=1.), np.repeat(np.array([hexc('d84a3a'), hexc('9fb4c4'), hexc('5f86a8'), hexc('e89a86')])[R.randint(0, 4, n)], len(V), 0))
        for y in (6, 12, 18): [box(-6 + i * 1.5, y, 2.35, -4.6 + i * 1.5, y + .03, 3.1, mat('nr%d' % (i % 2), .8, col=hexc(['1b3f7a', 'e8e2d0'][i % 2]))) for i in range(9)]
    else:
        for x, sd in ([(-5.2, -1), (-3.3, 1), (3.3, -1), (5.2, 1)] if id == 'uchu' else [(-5.2, -1), (-2.35, -1), (-1.85, 1), (1.85, -1), (2.35, 1), (5.2, 1)]): shelves(S, x, 3.5 if abs(x) < 5 else 0, (Y - 4) if id != 'uchu' else 13, sd, s)
        for i, y in enumerate((5, 11, 17) if id != 'uchu' else (4,)): box(-1.3, y, 2.75, 1.3, y + .05, 3.25, mat('sg', .4, col=hexc(s['trim'])), bev=.02); box(-1.1, y - .01, 2.9, .2, y, 3.1, glow('sgw', (1, 1, 1), 1.6)); box(.5, y - .01, 2.88, 1.0, y, 3.12, glow('sgy', (1, .75, .05), 2))
        if id == 'doukutsu':
            for i in range(26): y = R.uniform(2, Y - 4); x = R.uniform(-6, 6); box(x, y, 2.9, x + .7, y + .02, 3.5, mat('pop%d' % (i % 3), .5, col=[hexc('ffe600'), hexc('ff2f6e'), hexc('ffffff')][i % 3]))
    for y in np.arange(1, Y, 5): area(S, (0, y, H - .1), (8, .8), dict(honten=24, uchu=40, depachika=60).get(id, 70), s['key'], (0, y, 0))
    c = bpy.data.cameras.new('c'); o = bpy.data.objects.new('c', c); S.collection.objects.link(o); c.sensor_fit = 'HORIZONTAL'; c.angle = math.radians(58); o.location = (0, -3.2, 1.75); o.rotation_euler = (PI / 2 - .03, 0, 0); S.camera = o; c.dof.use_dof = True; c.dof.focus_distance = 2.; c.dof.aperture_fstop = .62; c.clip_end = 80; S.view_settings.exposure = -.15; render(S, id + '_back', 1100, 1000)
for k in (ST if IDS == 'all' else IDS.split(',')):
    for f in ONLY:
        try: {'tier': tier, 'base': base, 'back': back}[f](k, ST[k])
        except Exception: import traceback; print('FAIL', k, f); traceback.print_exc()
