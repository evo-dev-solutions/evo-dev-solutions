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
E_TIP = (0, 0, 135, 105)  # crop pixels (before upscaling) of the E's top-left tip, in the mark region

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
        ex0, ey0, ex1, ey1 = [v * S for v in E_TIP]
        tip = np.zeros(lum.shape, bool); tip[ey0:ey1, ex0:ex1] = True
        blue &= ~tip
        ink = ((lum < 138) & ~blue) | (tip & (lum < 172))
    else:
        ink = (lum < 138) & ~blue
    res[name] = {
        'box': [x0, y0, w, h],
        'transform': f'translate({x0},{y0 + h}) scale({0.1 / S:.6f},{-0.1 / S:.6f})',
        'ink': trace(ink), 'blue': trace(blue),
    }
    if name == 'mark':
        # The swoosh (the curved stroke between E and D) has its own dark navy gradient: split it from the D.
        m = Image.fromarray((blue * 255).astype('uint8'))
        ImageDraw.floodfill(m, ((455 - x0) * S, (355 - y0) * S), 128, thresh=0)
        sw = np.asarray(m) == 128
        res[name]['swoosh'] = trace(sw)
        res[name]['blue'] = trace(blue & ~sw)
json.dump(res, open(os.path.join(ROOT, 'scripts/brand-src/logo-trace.json'), 'w'))
print({k: (len(v['ink']), len(v['blue'])) for k, v in res.items()})
