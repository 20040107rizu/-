"""Paints every texture of the game with numpy + Pillow (no photos, no stock)."""
import numpy as np, sys, os, math
from PIL import Image, ImageDraw, ImageFont, ImageFilter
OUT, FONTS = sys.argv[1], sys.argv[2]
rs = np.random.RandomState(7)

def noise(h, w, cells, seed=0, oct=4, tile=False):
    r = np.random.RandomState(seed); out = np.zeros((h, w)); amp, tot = 1, 0
    cy, cx = cells
    for o in range(oct):
        g = r.rand(cy + 1, cx + 1)
        if tile: g[-1] = g[0]; g[:, -1] = g[:, 0]
        ys = np.linspace(0, cy, h, endpoint=False); xs = np.linspace(0, cx, w, endpoint=False)
        y0 = ys.astype(int); x0 = xs.astype(int); fy = ys - y0; fx = xs - x0
        fy = (fy * fy * (3 - 2 * fy))[:, None]; fx = (fx * fx * (3 - 2 * fx))[None]
        a = g[np.ix_(y0, x0)]; b = g[np.ix_(y0, x0 + 1)]; c = g[np.ix_(y0 + 1, x0)]; d = g[np.ix_(y0 + 1, x0 + 1)]
        out += amp * ((a * (1 - fx) + b * fx) * (1 - fy) + (c * (1 - fx) + d * fx) * fy)
        tot += amp; amp *= .5; cy *= 2; cx *= 2
    return out / tot

def mix(a, b, t): t = np.clip(t, 0, 1)[..., None]; return np.asarray(a, float) * (1 - t) + np.asarray(b, float) * t
def sst(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def save(n, a, q=88):
    im = Image.fromarray(np.clip(a, 0, 255).astype('uint8')); im.save(f'{OUT}/{n}.webp', quality=q, method=6); return im
def normal(h, s=2.0, wrap=True):
    dx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * s; dy = (np.roll(h, -1, 0) - np.roll(h, 1, 0)) * s
    n = np.stack([-dx, dy, np.ones_like(h)], -1); n /= np.linalg.norm(n, axis=-1, keepdims=True); return n * 127.5 + 127.5
def font(n, s): return ImageFont.truetype(f'{FONTS}/{n}.ttf', s)

H, W = 512, 1024
yy, xx = np.mgrid[0:H, 0:W]; u = xx / W; v = yy / H
wob = noise(H, W, (3, 6), 1) - .5; fine = noise(H, W, (60, 20), 2) - .5; blot = noise(H, W, (5, 9), 3)

# ---- neta (u = length, v = width) -------------------------------------------
def sinew(freq, skew, width, seed, jitter=.10):
    n = noise(H, W, (3, 5), seed) - .5
    p = (u + skew * np.abs(v - .80) ** 1.35 + n * jitter) * freq
    d = np.abs(p - np.round(p)); th = width * (.55 + .9 * noise(H, W, (4, 14), seed + 1))
    return 1 - sst(th * .35, th, d)

base = mix((150, 8, 22), (205, 28, 40), blot * 1.25 - .15 + fine * .3)
s = sinew(8, .55, .10, 11); mag = mix(base, (238, 112, 112), s * .62)
mag = mix(mag, (110, 0, 14), sst(.62, .9, noise(H, W, (4, 7), 15)) * .4)
save('neta_maguro', mag + fine[..., None] * 16)

base = mix((246, 96, 34), (255, 138, 66), blot + fine * .5)
s = np.maximum(sinew(7, .9, .22, 21, .14), sinew(14, .9, .07, 24, .14) * .5)
save('neta_salmon', mix(base, (255, 226, 200), s * .92) + fine[..., None] * 14)

base = mix((240, 128, 124), (252, 172, 162), blot + fine * .5)
s = np.maximum(sinew(15, .7, .26, 31, .22), sst(.6, .75, noise(H, W, (14, 40), 33)) * .8)
save('neta_otoro', mix(base, (255, 238, 232), s * .85) + fine[..., None] * 10)

seg = 7; p = u * seg + (np.abs(v - .5) ** 2) * 1.6 + wob * .12; f = p - np.floor(p)
base = mix((255, 236, 222), (255, 150, 104), sst(.25, .95, f) * .9 + (blot - .5) * .5)
base = mix(base, (226, 74, 40), (1 - sst(0, .10, f)) * .85); line = 1 - sst(.004, .018, np.abs(v - .5 + wob * .04))
save('neta_ebi', mix(base, (190, 60, 40), line * .55) + fine[..., None] * 16)

lay = np.sin((v * 9 + wob * .8) * np.pi * 2) * .5 + .5
base = mix((250, 196, 60), (255, 222, 104), lay * .5 + blot * .6)
br = sst(.52, .82, noise(H, W, (6, 12), 41, 5)); base = mix(base, (196, 112, 28), br * .55)
save('neta_tamago', base + fine[..., None] * 14)

base = mix((86, 40, 16), (168, 92, 40), blot * 1.1 + fine * .6)
gr = np.abs(((u * 5 + v * .5 + wob * .1) % 1) - .5); base = mix(base, (32, 14, 6), (1 - sst(.05, .11, gr)) * .75)
save('neta_anago', mix(base, (222, 140, 64), sst(.62, .85, noise(H, W, (18, 40), 52)) * .5))

base = mix((78, 38, 20), (140, 78, 42), noise(H, W, (26, 52), 61, 5) * 1.3 - .1)
im = Image.fromarray(np.clip(base, 0, 255).astype('uint8')); d = ImageDraw.Draw(im); zz = []
for i in range(23): zz.append((W * (.05 + .9 * i / 22), H * (.24 if i % 2 else .76)))
sh = Image.new('L', (W, H)); ImageDraw.Draw(sh).line(zz, fill=150, width=40, joint='curve'); sh = sh.filter(ImageFilter.GaussianBlur(9))
im = Image.composite(Image.new('RGB', (W, H), (40, 16, 8)), im, sh); d = ImageDraw.Draw(im); d.line(zz, fill=(255, 243, 206), width=27, joint='curve')
im.save(f'{OUT}/neta_hamburg.webp', quality=88)

g = noise(H, W, (22, 44), 71, 5); cr = sst(.46, .5, noise(H, W, (12, 24), 72, 5))
save('neta_gold', mix((190, 120, 18), (255, 226, 128), g * 1.3 - .1) * (.86 + .14 * cr[..., None]))

fib = noise(256, 256, (4, 60), 81, 4, True); fib2 = noise(256, 256, (40, 40), 82, 3, True)
save('nori', mix((6, 12, 10), (30, 44, 30), fib * .8 + fib2 * .5 - .25))
# uni: rows of soft tongues
f = (u * 9) % 1; rib = np.sin(f * np.pi) ** .6; base = mix((206, 104, 10), (250, 172, 44), rib * .8 + (noise(H, W, (50, 90), 91) - .5) * .7)
save('neta_uni', base)

# ---- lane: crescent slats of a kaiten conveyor (tileable, 4 slats per tile) ----
S = 1024; y, x = np.mgrid[0:S, 0:S]; X = x / S - .5; Y = y / S
N = 4; bow = .40 * (X * 2) ** 2; q = (Y * N + bow * N * .25); fr = q - np.floor(q)
gap = 1 - sst(.018, .05, np.minimum(fr, 1 - fr)); bevel = 1 - sst(.05, .13, np.minimum(fr, 1 - fr))
brush = noise(S, S, (8, 200), 101, 3, True); scratch = noise(S, S, (200, 12), 103, 3, True); grime = noise(S, S, (6, 6), 104, 5, True)
col = mix((30, 32, 42), (62, 64, 80), brush * .6 + grime * .5 - .1); col = mix(col, (92, 94, 112), bevel * .55); col = mix(col, (4, 4, 8), gap)
hole = np.zeros((S, S))
for i in range(N):
    for hx in (-.40, .40):
        cy = (i + .5 - .25 * N * .40 * (hx * 2) ** 2) / N; dd = np.hypot(X - hx, ((Y - cy + .5) % 1 - .5)); hole = np.maximum(hole, 1 - sst(.010, .013, dd))
col = mix(col, (150, 146, 140), hole * .8); save('lane', col, 90)
hgt = -gap * 1.2 + bevel * -.25 + hole * .5 + scratch * .10
save('lane_n', normal(hgt, 1.6), 92)
rough = np.clip(.30 + grime * .34 + brush * .12 + gap * .4, 0, 1) * 255; save('lane_r', np.repeat(rough[..., None], 3, -1), 85)

# ---- counter wood -------------------------------------------------------------
gr = noise(512, 512, (90, 3), 111, 4, True); ring = np.sin((noise(512, 512, (6, 2), 112, 3, True) * 7 + gr * .6) * 6.28) * .5 + .5
save('wood', mix((58, 22, 12), (128, 60, 28), ring * .5 + gr * .6))

# ---- yunomi (tea cup) wrapped with fish kanji -----------------------------------
KAN = '鮪鮭鯛鰻鯖鰯鱈鮃鰹鮎鯵鮑鰈鱒鮫鯨鯉鰤鱧鮨鰺鯱鰆鱸鮒鯒鰌鰒鰰鱚'
def cup(bg, ink, name):
    im = Image.new('RGB', (1536, 768), bg); d = ImageDraw.Draw(im); f = font('YujiBoku', 118); k = 0
    for r in range(6):
        for c in range(12):
            ch = KAN[(k * 7 + r * 5) % len(KAN)]; k += 1
            d.text((c * 128 + 64, r * 122 + 78), ch, font=f, fill=ink, anchor='mm')
    a = np.asarray(im).astype(float) + (noise(768, 1536, (30, 60), 121)[..., None] - .5) * 16; a[:26] = a[-20:] = (30, 40, 96); save(name, a, 86)
cup((236, 230, 212), (28, 38, 92), 'yunomi')
# ---- plates -----------------------------------------------------------------------
def plate(name, bg, ink, ring, gold=False):
    P = 512; im = Image.new('RGB', (P, P), bg); d = ImageDraw.Draw(im); c = P / 2
    for i in range(48):   # seigaiha wave on the rim
        a = i / 48 * 2 * math.pi; r = P * .405; px, py = c + math.cos(a) * r, c + math.sin(a) * r
        for q in (24, 17, 10): d.ellipse([px - q, py - q, px + q, py + q], outline=ink, width=3)
    for r, w in ((.485, 9), (.335, 4), (.315, 2)): d.ellipse([c - P * r, c - P * r, c + P * r, c + P * r], outline=ring, width=w)
    f = font('YujiBoku', 170); d.text((c, c), '寿', font=f, fill=ink, anchor='mm')
    a = np.asarray(im).astype(float) + (noise(P, P, (20, 20), 131)[..., None] - .5) * (30 if gold else 10); save(name, a, 84)
plate('plate_shiro', (238, 236, 228), (70, 92, 150), (70, 92, 150)); plate('plate_ao', (24, 62, 140), (176, 206, 240), (226, 232, 240))
plate('plate_aka', (176, 22, 26), (250, 206, 150), (250, 214, 140)); plate('plate_kuro', (18, 16, 20), (206, 164, 84), (220, 176, 90)); plate('plate_kin', (214, 160, 46), (255, 236, 170), (255, 246, 200), True)
# ---- lantern -------------------------------------------------------------------------
im = Image.new('RGB', (1024, 512), (214, 26, 14)); d = ImageDraw.Draw(im); f = font('YujiBoku', 230)
for i, t in enumerate(('寿', '司', '寿', '司')): pass
for ox in (0, 512):
    d.text((ox + 256, 156), '寿', font=font('YujiBoku', 180), fill=(24, 4, 2), anchor='mm'); d.text((ox + 256, 330), '司', font=font('YujiBoku', 180), fill=(24, 4, 2), anchor='mm')
a = np.asarray(im).astype(float); rib = np.abs(np.sin(np.mgrid[0:512, 0:1024][0] / 512 * math.pi * 13)) ** .5; a *= (.62 + .5 * rib)[..., None]; a[:26] = a[-26:] = (16, 8, 6); save('chochin', a, 86)
# ---- neon and road signs (emissive; black = off) ----------------------------------------
def neon(name, size, draws, blur=10):
    W_, H_ = size; glow = Image.new('RGB', size); core = Image.new('RGB', size)
    for fn, c in draws:
        m = Image.new('L', size); fn(ImageDraw.Draw(m)); m1 = m.filter(ImageFilter.GaussianBlur(blur)); m2 = m.filter(ImageFilter.GaussianBlur(1.2))
        glow = Image.fromarray(np.clip(np.asarray(glow).astype(float) + np.asarray(m1)[..., None] / 255. * np.array(c) * 1.0, 0, 255).astype('uint8'))
        inner = np.asarray(m.filter(ImageFilter.MinFilter(5)).filter(ImageFilter.GaussianBlur(1.6)))[..., None] / 255.
        core = Image.fromarray(np.clip(np.asarray(core).astype(float) + np.asarray(m2)[..., None] / 255. * np.array(c) + inner * 190, 0, 255).astype('uint8'))
    save(name, np.maximum(np.asarray(glow).astype(float), np.asarray(core).astype(float)), 84)
def T(t, xy, fn, s, sw=7): return lambda d: d.text(xy, t, font=font(fn, s), fill=0, stroke_width=sw, stroke_fill=255, anchor='mm')
def tube(t, xy, fn, s, sw=5):
    def f(d):
        d.text(xy, t, font=font(fn, s), fill=255, stroke_width=sw, stroke_fill=255, anchor='mm'); d.text(xy, t, font=font(fn, s), fill=0, stroke_width=0, anchor='mm')
    return f
RED, CY, YE, PK, GR = (255, 40, 30), (30, 190, 255), (255, 170, 30), (255, 50, 160), (90, 255, 90)
def box(d, p, w=8, r=30): d.rounded_rectangle(p, r, outline=255, width=w)
neon('neon_sushi', (384, 768), [(tube('寿', (192, 210), 'DelaGothicOne', 250), RED), (tube('司', (192, 500), 'DelaGothicOne', 250), RED), (lambda d: box(d, (22, 22, 362, 746)), CY)])
neon('neon_kaiten', (768, 256), [(tube('回転中', (384, 122), 'DelaGothicOne', 178), CY), (lambda d: box(d, (16, 16, 752, 240)), PK)])
neon('neon_nigiri', (512, 512), [(tube('握', (256, 246), 'DelaGothicOne', 320), YE), (lambda d: d.ellipse((24, 24, 488, 488), outline=255, width=9), RED)])
neon('neon_sake', (256, 768), [(tube('地', (128, 160), 'DelaGothicOne', 170), GR), (tube('酒', (128, 380), 'DelaGothicOne', 170), GR), (tube('有', (128, 600), 'DelaGothicOne', 170), PK)])
neon('neon_24', (512, 256), [(tube('24時間', (256, 122), 'DelaGothicOne', 118), YE), (lambda d: box(d, (14, 14, 498, 242)), RED)])
def chev(d, W_=256):
    for i in range(1): d.line([(60, 26), (190, 128), (60, 230)], fill=255, width=46, joint='curve')
neon('chevron', (256, 256), [(chev, (255, 120, 10))], 9)
print('ok', os.listdir(OUT))
