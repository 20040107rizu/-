"""pack.py <food dir> <store dir> <crew dir> : trims and squeezes every picture into public/tex, and writes size.json (world size of each product)"""
import sys, os, json, glob; import numpy as np; from PIL import Image
F, ST, CR = sys.argv[1:4]; O = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../public/tex'); os.makedirs(O, exist_ok=True); Z = {}
def bleed(im, n=14):   # push colour outwards under the transparent edge so that filtering never shows a dark fringe
    a = np.asarray(im, 'f4'); c, al = a[..., :3] * (a[..., 3:] > 8), (a[..., 3:] > 8) * 1.; o = c.copy(); w = al.copy()
    for _ in range(n):
        s = sum(np.roll(o * w, d, x) for d in (-1, 1) for x in (0, 1)); t = sum(np.roll(w, d, x) for d in (-1, 1) for x in (0, 1)); k = (w == 0) & (t > 0); o = np.where(k, s / np.maximum(t, 1), o); w = np.where(k, 1, w)
    return np.concatenate([o, a[..., 3:]], -1).clip(0, 255).astype('u1')
for f in sorted(glob.glob(F + '/*.json')):
    k = os.path.basename(f)[:-5]; j = json.load(open(f)); im = Image.open(f'{F}/{k}.png').convert('RGBA'); one = k.startswith('n_'); a = np.asarray(im)[..., 3]; lab = a > 40
    # stray crumbs far from the pack make the box too large: keep columns/rows that really hold something
    ys = np.where(lab.sum(1) > lab.shape[1] * .02)[0]; xs = np.where(lab.sum(0) > lab.shape[0] * .02)[0]; b = (max(0, xs[0] - 4), max(0, ys[0] - 4), min(im.width, xs[-1] + 5), min(im.height, ys[-1] + 5)); u = j['w'] / im.width; sc = .82 if one else min(.72, 1.24 / ((b[3] - b[1]) * u)); w, h = (b[2] - b[0]) * u * sc, (b[3] - b[1]) * u * sc
    s = 1 if not one else .72; q = ((int((b[2] - b[0]) * s)), int((b[3] - b[1]) * s)); c = Image.fromarray(bleed(im)).crop(b).resize(q, Image.LANCZOS); c.save(f'{O}/{k}.webp', quality=86, method=6, exact=True, alpha_quality=92); n = Image.open(f'{F}/{k}_n.png').convert('RGB').crop(b).resize((q[0] // 2, q[1] // 2), Image.LANCZOS); n.save(f'{O}/{k}_n.webp', quality=80, method=6); Z[k] = dict(w=round(w, 3), h=round(h, 3))
if Z: json.dump(Z, open(O + '/size.json', 'w')); print('food', len(Z))
for f in sorted(glob.glob(ST + '/*.png')):
    k = os.path.basename(f)[:-4]; im = Image.open(f); im = im.convert('RGBA') if k.endswith('tier') else im.convert('RGB'); im.save(f'{O}/{k}.webp', quality=84, method=6)
B = {}
for f in sorted(glob.glob(CR + '/[a-z]*.png')):
    k = os.path.basename(f)[:-4]; im = Image.fromarray(bleed(Image.open(f).convert('RGBA'))).resize((756, 840), Image.LANCZOS); im.save(f'{O}/{k}.webp', quality=88, method=6, exact=True)
print(round(sum(os.path.getsize(p) for p in glob.glob(O + '/*')) / 1e6, 2), 'MB')
