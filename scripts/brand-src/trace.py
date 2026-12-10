"""Traces docs/brand-logo-validated-2026-12-09.jpg (the official logo, 1080 px wide and a JPEG, so blurry when enlarged)
into scripts/brand-src/logo-trace.json with potrace: smooth, resolution-independent shapes that stay crisp at any size.
Regions: mark (monogram), name ("EvoDev Solutions"), tagline (slogan and its two rules). Each has an ink layer and a blue layer.
The blue glint in the tip of the E is part of the ink layer (the E is fully ink). Usage: python3 scripts/brand-src/trace.py"""
import json, re, subprocess, tempfile, os
from PIL import Image, ImageFilter, ImageDraw
import numpy as np
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
im = Image.open(os.path.join(ROOT, 'docs/brand-logo-validated-2026-12-09.jpg')).convert('RGB')
S = 4
REGIONS = {'mark': (300, 135, 780, 385), 'name': (90, 385, 1000, 492), 'tagline': (90, 492, 1000, 560)}

# The E: a plain italic E (three bars joined to one stem, no gap), sized and slanted like the logo's own E.
E_BOTTOM, E_TOP, SLANT, STEM, BAR, GAP = 338, 153, 0.5, 38, 36, 38.5
E_BASE_X = 307  # left edge of the stem at the baseline, in source pixels
E_BARS = [(E_TOP, 142), (E_TOP + BAR + GAP, 175), (E_BOTTOM - BAR, 190)]  # (top y, length) of each bar
SWOOSH_GAP = 12  # source pixels kept clear between the E and the swoosh

def connected(mask, seed):
    """The connected component of `mask` holding `seed` (x, y): grown by dilation, no scipy needed."""
    cur = np.zeros_like(mask); cur[seed[1], seed[0]] = True
    while True:
        nxt = cur.copy()
        nxt[1:] |= cur[:-1]; nxt[:-1] |= cur[1:]; nxt[:, 1:] |= cur[:, :-1]; nxt[:, :-1] |= cur[:, 1:]
        nxt &= mask
        if (nxt == cur).all(): return cur
        cur = nxt

def simple_e(w, h, x0, y0, swoosh):
    left = lambda y: E_BASE_X + SLANT * (E_BOTTOM - y)
    img = Image.new('L', (w * S, h * S), 0); d = ImageDraw.Draw(img)
    def quad(ya, yb, xa, xb):  # slanted band between two y values; xa/xb are offsets from the stem's left edge
        pts = [(left(ya) + xa, ya), (left(ya) + xb, ya), (left(yb) + xb, yb), (left(yb) + xa, yb)]
        d.polygon([((x - x0) * S, (y - y0) * S) for x, y in pts], fill=255)
    quad(E_TOP, E_BOTTOM, 0, STEM)
    for ty, ln in E_BARS: quad(ty, ty + BAR, 0, ln)
    e = np.asarray(img) > 127
    # Cut every row of the E short of the swoosh (a clear gap), as the logo's own E is.
    for row in np.where(swoosh.any(1))[0]:
        e[row, max(np.argmax(swoosh[row]) - SWOOSH_GAP * S, 0):] = False
    soft = Image.fromarray((e * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(S * 0.8))
    return np.asarray(soft) > 127

def trace(mask):
    with tempfile.TemporaryDirectory() as t:
        p = os.path.join(t, 'm.pbm'); Image.fromarray(np.where(mask, 0, 255).astype('uint8')).convert('1').save(p)
        out = subprocess.run(['potrace', '-s', '-t', '12', '-a', '0.95', '-O', '0.7', '-o', '-', p], capture_output=True, text=True, check=True).stdout
    return re.findall(r' d="([^"]+)"', out)

res = {}
for name, (x0, y0, x1, y1) in REGIONS.items():
    w, h = x1 - x0, y1 - y0
    crop = im.crop((x0, y0, x1, y1)).resize((w * S, h * S), Image.BICUBIC).filter(ImageFilter.GaussianBlur(S * 0.55))
    a = np.asarray(crop).astype(float); r, g, b = a[..., 0], a[..., 1], a[..., 2]
    lum = 0.299 * r + 0.587 * g + 0.114 * b
    blue = (lum < 172) & (b - r > 38)
    if name == 'mark':
        blue[:105 * S, :135 * S] = False  # the old blue glint in the E's tip is not part of the D
        blue = np.asarray(Image.fromarray((blue * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(S * 1.3))) > 127  # iron out JPEG noise
        ink = None  # the E is drawn below, once the swoosh is known
    else:
        ink = (lum < 138) & ~blue
    res[name] = {
        'box': [x0, y0, w, h],
        'transform': f'translate({x0},{y0 + h}) scale({0.1 / S:.6f},{-0.1 / S:.6f})',
        'ink': trace(ink) if ink is not None else [], 'blue': trace(blue),
    }
    if name == 'mark':
        # The swoosh (the curved stroke between E and D) has its own dark navy gradient: split it from the D.
        # The swoosh's tip touches the D: split them by eroding, labelling the two cores, then growing them back.
        er = blue.copy()
        for _ in range(2 * S): er = er & np.roll(er, 1, 0) & np.roll(er, -1, 0) & np.roll(er, 1, 1) & np.roll(er, -1, 1)
        sw = connected(er, ((486 - x0) * S, (318 - y0) * S)); dd = connected(er, ((650 - x0) * S, (335 - y0) * S))
        grow = lambda a: a | np.roll(a, 1, 0) | np.roll(a, -1, 0) | np.roll(a, 1, 1) | np.roll(a, -1, 1)
        core = dd.copy()
        for _ in range(3 * S):
            sw = sw | (grow(sw) & blue & ~core)
            dd = dd | (grow(dd) & blue & ~sw)
        assert sw.sum() > 2000, "swoosh seed missed the swoosh"
        smooth = lambda mk: np.asarray(Image.fromarray((mk * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(S * 1.0))) > 127
        res[name]['swoosh'] = trace(smooth(sw))
        res[name]['blue'] = trace(smooth(blue & ~sw))
        res[name]['ink'] = trace(simple_e(w, h, x0, y0, sw))
json.dump(res, open(os.path.join(ROOT, 'scripts/brand-src/logo-trace.json'), 'w'))
print({k: (len(v['ink']), len(v['blue'])) for k, v in res.items()})
