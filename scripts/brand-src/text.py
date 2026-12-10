"""Sets the name and slogan of the logo in Montserrat (the logo's typeface) as crisp outlines, placed and sized to match
docs/brand-logo-validated-2026-12-09.jpg exactly (pixel coordinates of that image). Writes scripts/brand-src/logo-text.json.
Usage: python3 scripts/brand-src/text.py   (needs fonttools and brotli)"""
import json, os
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
FONT = os.path.join(ROOT, 'src/public/fonts/montserrat-latin-wght-normal.woff2')

def face(w):
    f = TTFont(FONT); return instancer.instantiateVariableFont(f, {'wght': w})

def layout(f, text, tracking, size, x, base):
    gs = f.getGlyphSet(); cmap = f.getBestCmap(); hm = f['hmtx']; k = size / f['head'].unitsPerEm
    pen = SVGPathPen(gs, ntos=lambda v: f'{v:.2f}'); cx = x
    for ch in text:
        g = cmap[ord(ch)]
        gs[g].draw(TransformPen(pen, (k, 0, 0, -k, cx, base)))
        cx += hm[g][0] * k + tracking
    return pen.getCommands()

def bounds(f, text, tracking, size):
    gs = f.getGlyphSet(); cmap = f.getBestCmap(); hm = f['hmtx']; k = size / f['head'].unitsPerEm
    bp = BoundsPen(gs); cx = 0
    for ch in text:
        g = cmap[ord(ch)]; gs[g].draw(TransformPen(bp, (k, 0, 0, k, cx, 0))); cx += hm[g][0] * k + tracking
    return bp.bounds

def fit(f, text, cap_px, x0, x1, base):
    """Font size so capitals are cap_px tall, tracking so the ink spans x0..x1; returns the outline path."""
    cap = f['OS/2'].sCapHeight; size = cap_px * f['head'].unitsPerEm / cap
    b0 = bounds(f, text, 0, size); n = len(text) - 1
    tr = ((x1 - x0) - (b0[2] - b0[0])) / n
    b = bounds(f, text, tr, size)
    return layout(f, text, tr, size, x0 - b[0], base), round(tr, 2), round(size, 1)

out = {}
name = face(600); tag = face(500)
out['evo'], t1, s1 = fit(name, 'EvoDev', 74, 103, 501, 475)
out['sol'], t2, s2 = fit(name, 'Solutions', 74, 528, 979, 475)
out['tag'], t3, s3 = fit(tag, "L’avenir à votre avantage", 25.5, 235, 850, 529)
print('tracking', t1, t2, t3, 'sizes', s1, s2, s3)
json.dump(out, open(os.path.join(ROOT, 'scripts/brand-src/logo-text.json'), 'w'))
