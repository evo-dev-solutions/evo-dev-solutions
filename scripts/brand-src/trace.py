"""Traces docs/brand-logo.jpg (the official logo) into scripts/brand-src/logo-trace.json with potrace.
Regions: mark (monogram), name ("EvoDev Solutions"), tagline (slogan and its two rules). Each region has an ink layer and a
blue layer; transforms map potrace units back to the source image's pixels. Usage: python3 scripts/brand-src/trace.py"""
import json, re, subprocess, tempfile, os
from PIL import Image
import numpy as np
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
im = Image.open(os.path.join(ROOT, 'docs/brand-logo.jpg')).convert('RGB')
S = 3
REGIONS = {'mark': (300, 135, 780, 385), 'name': (90, 385, 1000, 492), 'tagline': (90, 492, 1000, 560)}

def trace(mask, x0, y0, w, h):
    with tempfile.TemporaryDirectory() as t:
        p = os.path.join(t, 'm.pbm'); Image.fromarray(np.where(mask, 0, 255).astype('uint8')).convert('1').save(p)
        out = subprocess.run(['potrace', '-s', '-t', '4', '-a', '1.1', '-O', '0.4', '-o', '-', p], capture_output=True, text=True, check=True).stdout
    return re.findall(r' d="([^"]+)"', out)

res = {}
for name, (x0, y0, x1, y1) in REGIONS.items():
    w, h = x1 - x0, y1 - y0
    crop = im.crop((x0, y0, x1, y1)).resize((w * S, h * S), Image.LANCZOS)
    a = np.asarray(crop).astype(int); r, g, b = a[..., 0], a[..., 1], a[..., 2]
    lum = 0.299 * r + 0.587 * g + 0.114 * b
    blue = (lum < 205) & (b - r > 45) | ((lum < 150) & (b - r > 28))
    ink = (lum < 150) & ~blue
    res[name] = {
        'box': [x0, y0, w, h],
        'transform': f'translate({x0},{y0 + h}) scale({0.1 / S:.6f},{-0.1 / S:.6f})',
        'ink': trace(ink, x0, y0, w, h), 'blue': trace(blue, x0, y0, w, h),
    }
json.dump(res, open(os.path.join(ROOT, 'scripts/brand-src/logo-trace.json'), 'w'))
print({k: (len(v['ink']), len(v['blue'])) for k, v in res.items()})
