"""The supplied logo has a small blue glint in the tip of the E's top bar; the brand wants the E fully ink.
Repaints it in every raster derived from the logo. Usage: python3 scripts/brand-src/e-black.py <png> [<png> ...]"""
import sys, re, base64, io
from PIL import Image
import numpy as np
INK = np.array([18, 25, 34], float)

def fix(im):
    rgba = im.mode == 'RGBA'
    a = np.asarray(im.convert('RGBA')).astype(float)
    rgb, al = a[..., :3], a[..., 3]
    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    lum = 0.299 * r + 0.587 * g + 0.114 * b
    vis = (al > 20) & (lum < 235)
    # The mark is the first block of rows holding content; its box gives the E's corner.
    rows = np.where(vis.any(1))[0]
    y0 = rows[0]; gap = np.where(np.diff(rows) > 12)[0]
    y1 = rows[gap[0]] if len(gap) else rows[-1]
    xs = np.where(vis[y0:y1 + 1].any(0))[0]; x0, x1 = xs[0], xs[-1]
    w, h = x1 - x0 + 1, y1 - y0 + 1
    box = np.zeros(vis.shape, bool)
    box[y0:y0 + int(h * .44), x0:x0 + int(w * .30)] = True
    # Only the bluish pixels change (the ink itself is only slightly blue), so nothing else in the E is touched.
    m = box & vis & (b - r > 24)
    cov = np.clip((255 - lum) / 120, 0, 1)[..., None]
    out = rgb.copy()
    if rgba:
        out[m] = INK
    else:
        out[m] = (255 * (1 - cov) + INK * cov)[m]
    res = np.dstack([out, al]).clip(0, 255).astype('uint8')
    img = Image.fromarray(res, 'RGBA')
    return (img if rgba else img.convert('RGB')), int(m.sum())

for f in sys.argv[1:]:
    im = Image.open(f); out, n = fix(im); out.save(f); print(f, n, 'px repainted')
