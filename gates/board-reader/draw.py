#!/usr/bin/env python3
# gates/board-reader/draw.py - SC5 (batch 18, B18). PIECES THIS PROGRAM DRAWS ITSELF, a new set for every picture.
#
# WHY: there are few drawn sets anybody may train on (gates/board-reader/SETS.tsv), and a network that has seen a dozen kings learns those
# twelve and not what a king is. Here every set comes from a seed: six silhouettes built from the parts chess pieces are built from (a base,
# a body that narrows, collars, a head, battlements, a mitre with its slit, a crown of points, a cross, a horse's head from sixteen
# landmarks) with their sizes, counts and curves drawn by lot. No other maker's file is read: the shapes are this file's own.
#
#   shapes(rng) -> {'solid': {'K'..'P': alpha}, 'lines': {'K'..'P': alpha}}, M x M float32: the silhouette, and the lines drawn inside it
#                  (collars, a slit, an eye); make.py turns them into a White and a Black piece in one look, as it does with the icon sets.
#   python3 -I gates/board-reader/draw.py sheet <out.png> [seed]     twelve sets to look at
import math, sys
import numpy as np
from PIL import Image, ImageDraw

M = 96
K = 3 * M              # drawn at three times the size, then made smaller, so that edges are smooth
CX = 0.5

def _curve(pts, per=6, closed=True, tension=0.5):
    """A smooth line through the points (Catmull-Rom)."""
    n = len(pts); out = []
    rng = range(n) if closed else range(n - 1)
    for i in rng:
        p0 = pts[(i - 1) % n] if closed or i > 0 else pts[0]; p1 = pts[i]; p2 = pts[(i + 1) % n]; p3 = pts[(i + 2) % n] if closed or i + 2 < n else pts[-1]
        for k in range(per):
            t = k / per; t2 = t * t; t3 = t2 * t
            f = lambda a, b, c, d: b + tension * ((c - a) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (3 * b - a - 3 * c + d) * t3)
            out.append((f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])))
    if not closed: out.append(pts[-1])
    return out

class Pen:
    """Two pictures: s the silhouette, l the lines inside it. Places are 0..1 across the piece's frame, y downward."""
    def __init__(self):
        self.s = Image.new('L', (K, K), 0); self.l = Image.new('L', (K, K), 0); self.ds = ImageDraw.Draw(self.s); self.dl = ImageDraw.Draw(self.l)
    def poly(self, pts, v=255): self.ds.polygon([(x * K, y * K) for x, y in pts], fill=v)
    def ell(self, cx, cy, rx, ry, v=255): self.ds.ellipse([(cx - rx) * K, (cy - ry) * K, (cx + rx) * K, (cy + ry) * K], fill=v)
    def box(self, x0, y0, x1, y1, r=0.0, v=255):
        if r <= 0.002: self.ds.rectangle([x0 * K, y0 * K, x1 * K, y1 * K], fill=v)
        else: self.ds.rounded_rectangle([x0 * K, y0 * K, x1 * K, y1 * K], radius=min(r, (x1 - x0) / 2, (y1 - y0) / 2) * K, fill=v)
    def line(self, pts, w): self.dl.line([(x * K, y * K) for x, y in pts], fill=255, width=max(1, int(w * K)), joint='curve')
    def dot(self, cx, cy, r): self.dl.ellipse([(cx - r) * K, (cy - r) * K, (cx + r) * K, (cy + r) * K], fill=255)
    def cut(self, pts, w):       # a slit through the silhouette itself: the square shows through
        self.ds.line([(x * K, y * K) for x, y in pts], fill=0, width=max(1, int(w * K)))
    def done(self):
        s = np.asarray(self.s.resize((M, M), Image.BOX), np.float32) / 255; l = np.asarray(self.l.resize((M, M), Image.BOX), np.float32) / 255
        return s, np.minimum(l, s)

def _u(rng, a, b): return float(rng.uniform(a, b))

def _body(pen, y0, w0, y1, w1, p):
    """The body from its foot (y0, half as wide as 2*w0) up to its neck (y1, w1). p says how it narrows: below 1 it flares at the foot, 1 is straight, above 1 it bulges."""
    L = [(CX - (w1 + (w0 - w1) * (1 - t) ** p), y0 + (y1 - y0) * t) for t in [i / 10 for i in range(11)]]
    pen.poly(L + [(2 * CX - x, y) for x, y in reversed(L)])

def _base(pen, st, wide=1.0):
    """The foot every piece of a set shares. Returns the y where the body starts."""
    b, y, h, w, r = st['base'], st['bot'], st['hb'], st['wb'] * wide, st['round']
    if b == 'slab': pen.box(CX - w, y - h, CX + w, y, r); top = y - h
    elif b == 'two':
        h1 = h * 0.55; pen.box(CX - w, y - h1, CX + w, y, r); pen.box(CX - w * 0.84, y - h - h1 * 0.4, CX + w * 0.84, y - h1 + 0.005, r); top = y - h - h1 * 0.4
        if st['inl']: pen.line([(CX - w * 0.84, y - h1), (CX + w * 0.84, y - h1)], st['lw'])
    elif b == 'gap': g = st['gap']; pen.box(CX - w, y - h, CX + w, y, r); top = y - h - g     # an icon's foot: a bar of its own under the piece
    elif b == 'curve':           # a foot whose lower edge is round, as the best known set draws the king and the queen
        pen.box(CX - w, y - h * 0.8, CX + w, y - h * 0.3); pen.ell(CX, y - h * 0.3, w, h * 0.45); top = y - h * 0.8
        if st['inl']: pen.line(_curve([(CX - w, y - h * 0.45), (CX, y - h * 0.75), (CX + w, y - h * 0.45)], closed=False), st['lw'])
    else:                        # 'step': three steps, each narrower
        for i in range(3): pen.box(CX - w * (1 - 0.12 * i), y - h * (i + 1) / 2.4, CX + w * (1 - 0.12 * i), y - h * i / 2.4 + 0.004, r * 0.5)
        top = y - h * 3 / 2.4
    return top

def _collar(pen, st, y, w, rng):
    """A ring round the neck: a bar, a flat ellipse, or two of them; returns its upper edge."""
    h = _u(rng, 0.018, 0.045); k = rng.random()
    if k < 0.45: pen.box(CX - w, y - h, CX + w, y, h * 0.5 if st['round'] > 0 else 0)
    elif k < 0.85: pen.ell(CX, y - h / 2, w, h * 0.7)
    else: pen.box(CX - w, y - h, CX + w, y, 0); pen.box(CX - w * 0.8, y - 2 * h, CX + w * 0.8, y - h, 0); h *= 2
    if st['inl'] and rng.random() < 0.7: pen.line([(CX - w, y), (CX + w, y)], st['lw'])
    return y - h

def pawn(rng, st):
    pen = Pen(); top = _base(pen, st, st['pw']); r = _u(rng, 0.095, 0.155) * st['ps']; yh = _u(rng, 0.30, 0.42) + (1 - st['ps']) * 0.2
    k = rng.random(); wb = st['wb'] * st['pw'] * _u(rng, 0.62, 0.95)
    if k < 0.25:       # a bell: the head, the shoulders, a round body
        sh = _u(rng, 0.12, 0.17); ys = yh + r + sh * 0.35; pen.ell(CX, ys + sh * 0.3, sh, sh * _u(rng, 0.6, 0.9)); ry = top - ys - sh * 0.1
        pen.ds.pieslice([(CX - wb) * K, (top - ry) * K, (CX + wb) * K, (top + ry) * K], 180, 360, fill=255)
    else:
        yn = yh + r * _u(rng, 0.7, 0.95); _body(pen, top, wb, yn, _u(rng, 0.035, 0.09), _u(rng, 0.9, 2.6))
        if rng.random() < 0.65: _collar(pen, st, yh + r * _u(rng, 0.95, 1.35), _u(rng, 0.09, 0.19) * st['ps'], rng)
    pen.ell(CX, yh, r, r * _u(rng, 0.88, 1.1))
    if rng.random() < 0.06: pen.ell(CX, yh - r - 0.02, 0.025, 0.03)
    return pen.done()

def rook(rng, st):
    pen = Pen(); top = _base(pen, st); yt = _u(rng, 0.14, 0.27); wt = _u(rng, 0.2, 0.32); n = int(rng.choice([2, 3, 3, 3, 3, 3, 4, 4, 5])); hm = _u(rng, 0.06, 0.13); hc = _u(rng, 0.04, 0.12)
    gapw = _u(rng, 0.3, 0.62); unit = 2 * wt / (n + (n - 1) * gapw)
    for i in range(n): x = CX - wt + i * unit * (1 + gapw); pen.box(x, yt, x + unit, yt + hm + 0.01, st['round'] * 0.4)
    pen.box(CX - wt, yt + hm, CX + wt, yt + hm + hc, st['round'] * 0.4); y = yt + hm + hc; wn = wt * _u(rng, 0.6, 0.95)
    if rng.random() < 0.6:       # the slope under the battlements
        h = _u(rng, 0.02, 0.07); pen.poly([(CX - wt, y - 0.004), (CX + wt, y - 0.004), (CX + wn, y + h), (CX - wn, y + h)])
        if st['inl']: pen.line([(CX - wt, y), (CX + wt, y)], st['lw'])
        y += h
        if st['inl'] and rng.random() < 0.7: pen.line([(CX - wn, y), (CX + wn, y)], st['lw'])
    wf = min(st['wb'] * 0.95, max(wn, _u(rng, 0.16, 0.3))); _body(pen, top, wf, y - 0.01, wn, _u(rng, 0.9, 2.4))
    if rng.random() < 0.35:
        h = _u(rng, 0.04, 0.09); pen.poly([(CX - st['wb'] * 0.92, top + 0.004), (CX + st['wb'] * 0.92, top + 0.004), (CX + wf * 0.95, top - h), (CX - wf * 0.95, top - h)])
        if st['inl']: pen.line([(CX - wf * 0.95, top - h), (CX + wf * 0.95, top - h)], st['lw'])
    if rng.random() < 0.08:      # stones
        for _ in range(5): x, yy = _u(rng, CX - wn * 0.7, CX + wn * 0.5), _u(rng, y + 0.05, top - 0.04); pen.line([(x, yy), (x + 0.07, yy)], st['lw'])
    return pen.done()

def bishop(rng, st):
    pen = Pen(); foot = rng.random(); y0 = st['bot']
    if foot < 0.16:              # a foot of two curling arms
        w = st['wb'] * _u(rng, 1.0, 1.2); h = _u(rng, 0.05, 0.08)
        for s in (-1, 1): pen.poly(_curve([(CX, y0 - h * 2), (CX + s * w * 0.35, y0 - h * 1.1), (CX + s * w * 0.75, y0 - h * 1.2), (CX + s * w, y0 - h * 0.6), (CX + s * w * 0.7, y0 - h * 0.1), (CX + s * w * 0.3, y0), (CX, y0 - h * 0.7)]))
        top = y0 - h * 1.3
    else: top = _base(pen, st)
    tall = rng.random() < 0.35; ym = _u(rng, 0.44, 0.56) if tall else _u(rng, 0.58, 0.72); yt = _u(rng, 0.17, 0.28); wm = _u(rng, 0.10, 0.15) if tall else _u(rng, 0.14, 0.24); ym = min(ym, top - 0.04)
    wn = wm * _u(rng, 0.45, 0.8); pk = _u(rng, 0.35, 0.62)
    R = [(CX, yt), (CX + wm * _u(rng, 0.45, 0.75), yt + (ym - yt) * pk * 0.5), (CX + wm, yt + (ym - yt) * pk * 1.15), (CX + wm * 0.86, yt + (ym - yt) * 0.82), (CX + wn, ym)]
    side = _curve(R, closed=False) if rng.random() < 0.85 else R; pen.poly(side + [(2 * CX - x, y) for x, y in reversed(side)])
    br = _u(rng, 0.025, 0.055)
    if rng.random() < 0.85: pen.ell(CX, yt - br * 0.55, br, br)
    _body(pen, top + 0.005, st['wb'] * _u(rng, 0.6, 0.95), ym - 0.01, wn * _u(rng, 0.7, 1.0), _u(rng, 1.0, 3.2))
    if rng.random() < 0.8: _collar(pen, st, ym + 0.015, wm * _u(rng, 0.8, 1.25), rng)
    k = rng.random(); yc = yt + (ym - yt) * _u(rng, 0.45, 0.62)
    if k < 0.55:                 # the slit
        a = _u(rng, 0.5, 1.15); ln = wm * _u(rng, 0.8, 1.5); s = 1 if rng.random() < 0.85 else -1; x1 = CX + s * wm * 1.15; y1 = yc - 0.09; w = _u(rng, 0.018, 0.05)
        seg = [(x1, y1), (x1 - s * ln * math.cos(a), y1 + ln * math.sin(a))]
        if rng.random() < 0.6: pen.cut(seg, w)
        else: pen.line(seg, max(st['lw'], w * 0.6))
    elif k < 0.82: c = wm * _u(rng, 0.32, 0.55); pen.line([(CX, yc - c * 1.1), (CX, yc + c * 1.1)], st['lw'] * 1.2); pen.line([(CX - c, yc), (CX + c, yc)], st['lw'] * 1.2)
    return pen.done()

def queen(rng, st):
    pen = Pen(); k = rng.random(); wide = _u(rng, 0.95, 1.12); top = _base(pen, st, wide)
    if k < 0.66:                 # a crown of points, with balls or without
        n = int(rng.choice([3, 5, 5, 5, 5, 5, 7, 7, 4, 9])); wt = _u(rng, 0.28, 0.43); yv = _u(rng, 0.40, 0.56); yp = _u(rng, 0.17, 0.30); arch = _u(rng, -0.09, 0.09); wl = st['wb'] * wide * _u(rng, 0.66, 0.96)
        ball = _u(rng, 0.024, 0.052) if rng.random() < 0.7 else 0.0; yb = min(_u(rng, 0.64, 0.76), top - 0.01); tips = []; pts = []
        for i in range(n):
            t = (i / (n - 1)) * 2 - 1; x = CX + t * wt; y = yp + arch * (t * t) + (0.0 if n < 7 or i % 2 == 0 else 0.02); tips.append((x, y))
        spread = _u(rng, 0.55, 0.8)
        pts.append((CX - wl, yb))
        for i, (x, y) in enumerate(tips):
            pts.append((x, y))
            if i < n - 1: nx = (x + tips[i + 1][0]) / 2; pts.append((CX + (nx - CX) * spread, yv + _u(rng, -0.01, 0.01)))
        pts.append((CX + wl, yb)); pen.poly(pts); pen.poly([(CX - wl, yb - 0.005), (CX + wl, yb - 0.005), (CX + st['wb'] * wide * 0.9, top + 0.005), (CX - st['wb'] * wide * 0.9, top + 0.005)])
        if ball > 0:
            for x, y in tips: pen.ell(x, y - ball * 0.5, ball, ball)
        if st['inl']:
            for _ in range(int(rng.integers(1, 3))): y = _u(rng, yb - 0.02, top); pen.line(_curve([(CX - wl * 0.98, y), (CX, y - _u(rng, -0.01, 0.03)), (CX + wl * 0.98, y)], closed=False), st['lw'])
    elif k < 0.88:               # as the wooden sets have it: a tall body, a coronet, a small ball
        yn = _u(rng, 0.36, 0.46); yc = _u(rng, 0.20, 0.27); wn = _u(rng, 0.06, 0.11); wt = _u(rng, 0.13, 0.22); _body(pen, top + 0.004, st['wb'] * wide * _u(rng, 0.7, 0.95), yn, wn, _u(rng, 1.1, 2.6))
        pen.poly([(CX - wn * 1.1, yn + 0.01), (CX - wt, yc), (CX + wt, yc), (CX + wn * 1.1, yn + 0.01)]); n = int(rng.integers(3, 7))
        for i in range(n): x = CX - wt + 2 * wt * (i + 0.5) / n; pen.poly([(x - wt / n, yc + 0.005), (x, yc - _u(rng, 0.03, 0.05)), (x + wt / n, yc + 0.005)])
        r = _u(rng, 0.025, 0.045); pen.ell(CX, yc - r * 0.9, r, r)
        for _ in range(int(rng.integers(1, 3))): _collar(pen, st, yn + _u(rng, 0.0, 0.08), wn * _u(rng, 1.3, 2.0), rng)
    else:                        # a cup with a wavy brim and a ball
        wt = _u(rng, 0.28, 0.38); yc = _u(rng, 0.28, 0.36); wl = _u(rng, 0.14, 0.22); yb = min(_u(rng, 0.62, 0.72), top - 0.02); brim = [(CX - wt, yc), (CX - wt * 0.5, yc - 0.035), (CX, yc + 0.01), (CX + wt * 0.5, yc - 0.035), (CX + wt, yc)]
        pen.poly([(CX - wl, yb)] + _curve(brim, closed=False) + [(CX + wl, yb)]); pen.poly([(CX - wl, yb - 0.004), (CX + wl, yb - 0.004), (CX + st['wb'] * 0.85, top + 0.004), (CX - st['wb'] * 0.85, top + 0.004)])
        r = _u(rng, 0.045, 0.075); pen.ell(CX, yc - r * 0.75, r, r)
        if st['inl']: pen.line([(CX - wl, yb), (CX + wl, yb)], st['lw'])
    return pen.done()

def _cross(pen, rng, x, y, size, th):
    """A king's cross standing on (x, y). Its arms are plain bars, or widen outward."""
    a = size * _u(rng, 0.36, 0.54); ya = y - size * _u(rng, 0.52, 0.68); th *= 0.5
    if rng.random() < 0.72: pen.box(x - th, y - size, x + th, y + 0.01); pen.box(x - a, ya - th, x + a, ya + th)
    else:
        f = _u(rng, 1.6, 2.4)
        for dx, dy, ln in ((0, -1, ya - (y - size)), (0, 1, y - ya), (-1, 0, a), (1, 0, a)):
            ex, ey = x + dx * ln, ya + dy * ln; px, py = -dy, dx; pen.poly([(x + px * th * 0.7, ya + py * th * 0.7), (ex + px * th * f, ey + py * th * f), (ex - px * th * f, ey - py * th * f), (x - px * th * 0.7, ya - py * th * 0.7)])

def king(rng, st):
    pen = Pen(); k = rng.random(); wide = _u(rng, 0.95, 1.12); top = _base(pen, st, wide); size = _u(rng, 0.13, 0.22); th = _u(rng, 0.030, 0.062); w = st['wb'] * wide
    if k < 0.36:                 # two lobes under the cross
        yc = _u(rng, 0.44, 0.53); rx = _u(rng, 0.15, 0.21); ry = rx * _u(rng, 0.72, 1.05); dx = rx * _u(rng, 0.82, 1.08); yb = min(_u(rng, 0.68, 0.77), top)
        for s in (-1, 1): pen.ell(CX + s * dx, yc, rx, ry); pen.poly([(CX + s * (dx + rx * 0.97), yc + ry * 0.2), (CX, yc - ry * 0.2), (CX, yb + 0.004), (CX + s * w * _u(rng, 0.8, 0.95), yb + 0.004)])
        pen.poly([(CX - w * 0.88, yb), (CX + w * 0.88, yb), (CX + w * 0.88, top + 0.004), (CX - w * 0.88, top + 0.004)]); yt = yc - ry * _u(rng, 0.55, 1.05)
        if rng.random() < 0.6: r = _u(rng, 0.05, 0.085); pen.ell(CX, yc - ry * 0.75, r, r * _u(rng, 1.2, 1.9)); yt = min(yt, yc - ry * 0.75 - r)
        else: pen.box(CX - 0.05, yt, CX + 0.05, yc)
        _cross(pen, rng, CX, yt + 0.01, size, th)
        if st['inl']:
            pen.line([(CX, yc - ry * 0.4), (CX, yb)], st['lw'])
            for s in (-1, 1):
                if rng.random() < 0.6: pen.line(_curve([(CX + s * 0.02, yb - 0.02), (CX + s * dx * 0.7, yc - ry * 0.5), (CX + s * (dx + rx * 0.62), yc - ry * 0.1), (CX + s * w * 0.72, yb - 0.02)], closed=False), st['lw'])
            pen.line([(CX - w * 0.88, yb), (CX + w * 0.88, yb)], st['lw'])
    elif k < 0.70:               # as the wooden sets have it: a tall body, a crown that widens, a cross
        yn = _u(rng, 0.38, 0.50); yc = _u(rng, 0.24, 0.32); wn = _u(rng, 0.07, 0.15); wt = max(wn * 1.25, _u(rng, 0.14, 0.27)); _body(pen, top + 0.004, w * _u(rng, 0.7, 0.95), yn, wn, _u(rng, 1.0, 2.6))
        pen.poly([(CX - wn * 1.05, yn + 0.01), (CX - wt, yc), (CX + wt, yc), (CX + wn * 1.05, yn + 0.01)]); dome = _u(rng, 0.0, 0.05)
        if dome > 0.012: pen.ell(CX, yc + 0.004, wt * 0.98, dome)
        _cross(pen, rng, CX, yc - dome * 0.8 + 0.01, size, th)
        for _ in range(int(rng.integers(0, 3))): _collar(pen, st, yn + _u(rng, 0.0, 0.08), wn * _u(rng, 1.2, 1.8), rng)
    elif k < 0.88:               # a royal crown: arches from a band to the cross, open between them or closed
        wt = _u(rng, 0.28, 0.38); yb = min(_u(rng, 0.62, 0.72), top); yt = _u(rng, 0.26, 0.34); ym = yt + (yb - yt) * 0.35; wl = min(w * 0.95, wt)
        for s in (-1, 1): pen.poly(_curve([(CX, yt), (CX + s * wt * 0.55, yt - _u(rng, 0.0, 0.03)), (CX + s * wt, ym), (CX + s * wt * 0.93, yb - 0.06), (CX + s * wl * 0.8, yb), (CX, yb)]))
        pen.box(CX - wl * 0.86, yb - 0.02, CX + wl * 0.86, max(top, yb) + 0.004)
        if rng.random() < 0.6:
            for s in (-1, 1): pen.ell(CX + s * wt * 0.5, (ym + yb) / 2 - 0.01, wt * _u(rng, 0.16, 0.26), (yb - yt) * _u(rng, 0.18, 0.28), 0)
        _cross(pen, rng, CX, yt + 0.01, size, th)
        if st['inl']: pen.line([(CX - wl * 0.86, yb), (CX + wl * 0.86, yb)], st['lw'])
    else:                        # a plain block wider at the top
        yt = _u(rng, 0.32, 0.44); wt = _u(rng, 0.26, 0.4); wl = min(wt * 0.95, w * _u(rng, 0.7, 0.95)); bow = _u(rng, 0.0, 0.05); topc = _curve([(CX - wt, yt + bow), (CX, yt - bow), (CX + wt, yt + bow)], closed=False)
        pen.poly([(CX - wl, top + 0.004)] + topc + [(CX + wl, top + 0.004)]); _cross(pen, rng, CX, yt - bow + 0.012, size, th)
        if st['inl']:
            for i in range(int(rng.integers(0, 3))): y = top - 0.05 * (i + 1); pen.line([(CX - wl, y), (CX + wl, y)], st['lw'])
            if rng.random() < 0.4: pen.line([(CX, yt), (CX, top)], st['lw'])
    return pen.done()

# A HORSE'S HEAD LOOKING LEFT, AS SIXTEEN LANDMARKS: 0 foot in front, 1 chest, 2 throat, 3 the hollow under the jaw, 4 jaw, 5 chin, 6 lower lip, 7 nose, 8 bridge,
# 9 brow, 10 ear, 11 behind the ear, 12 the crest, 13 the mane, 14 the back, 15 foot behind. The nine below were set by hand from how such heads are built, not
# taken from any set; because landmark for landmark they mean the same place, any mixture of them is a head too.
HEADS = np.array([
    [(.36, .88), (.38, .74), (.47, .61), (.52, .51), (.41, .55), (.31, .62), (.23, .66), (.16, .58), (.22, .43), (.28, .29), (.32, .13), (.43, .21), (.60, .20), (.78, .36), (.86, .60), (.87, .88)],
    [(.24, .88), (.26, .75), (.36, .63), (.47, .51), (.37, .50), (.29, .53), (.20, .52), (.15, .43), (.22, .32), (.30, .22), (.30, .10), (.42, .14), (.60, .16), (.74, .30), (.78, .56), (.76, .88)],
    [(.30, .88), (.30, .77), (.40, .65), (.53, .51), (.45, .46), (.35, .48), (.25, .50), (.20, .42), (.28, .30), (.36, .20), (.42, .13), (.50, .14), (.62, .20), (.70, .34), (.71, .60), (.70, .88)],
    [(.34, .88), (.34, .74), (.42, .61), (.49, .51), (.43, .48), (.35, .50), (.28, .50), (.25, .40), (.32, .32), (.38, .24), (.36, .11), (.48, .14), (.60, .20), (.69, .34), (.69, .58), (.67, .88)],
    [(.17, .88), (.24, .74), (.40, .67), (.53, .57), (.40, .53), (.28, .53), (.16, .51), (.13, .38), (.22, .28), (.32, .20), (.36, .11), (.46, .12), (.62, .12), (.79, .14), (.83, .50), (.82, .88)],
    [(.40, .88), (.44, .75), (.52, .65), (.57, .55), (.45, .51), (.31, .56), (.18, .60), (.12, .52), (.20, .40), (.32, .28), (.40, .11), (.50, .18), (.66, .24), (.80, .42), (.84, .66), (.80, .88)],
    [(.30, .88), (.36, .75), (.46, .63), (.51, .53), (.43, .57), (.32, .67), (.22, .71), (.14, .62), (.20, .46), (.32, .30), (.44, .13), (.51, .22), (.64, .28), (.76, .44), (.80, .66), (.76, .88)],
    [(.27, .88), (.37, .75), (.46, .63), (.49, .51), (.39, .47), (.29, .50), (.18, .50), (.16, .40), (.26, .30), (.36, .20), (.42, .10), (.51, .16), (.62, .22), (.69, .38), (.67, .62), (.77, .88)],
    [(.28, .88), (.33, .76), (.44, .66), (.50, .55), (.38, .52), (.26, .50), (.17, .45), (.18, .34), (.29, .26), (.38, .19), (.47, .09), (.53, .17), (.63, .25), (.68, .40), (.70, .62), (.74, .88)]], np.float64)

def knight(rng, st):
    pen = Pen(); w = rng.dirichlet(np.full(len(HEADS), 0.35)); P = (HEADS * w[:, None, None]).sum(0) + rng.normal(0, 0.011, (16, 2)); own = rng.random() < 0.72
    if own:                      # it stands on the set's own foot
        top = _base(pen, st); y0 = P[0, 1]; ys = P[:, 1].min(); P[:, 1] = ys + (P[:, 1] - ys) * (top + 0.006 - ys) / (y0 - ys); P[0, 1] = P[15, 1] = top + 0.006
        P[15, 0] = min(P[15, 0], CX + st['wb'] * 0.95); P[0, 0] = max(P[0, 0], CX - st['wb'] * 0.95)
    pts = [tuple(p) for p in P]
    if rng.random() < 0.78:
        out = _curve(pts[:10], closed=False, tension=_u(rng, 0.35, 0.6)); sharp = rng.random() < 0.7
        out += [pts[10]] if sharp else _curve([pts[9], pts[10], pts[11]], closed=False)
        out += _curve(pts[11:], closed=False, tension=_u(rng, 0.35, 0.6)); pen.poly(out)
    else: pen.poly(pts)
    if rng.random() < 0.3: e = _u(rng, 0.05, 0.1); pen.poly([(pts[10][0] + e * 0.8, pts[10][1] + _u(rng, 0.0, 0.03)), (pts[11][0] + e, pts[11][1] + 0.05), (pts[9][0] + e, pts[9][1] + 0.03)])   # the other ear
    if rng.random() < 0.7: r = _u(rng, 0.012, 0.028); pen.dot(pts[8][0] * 0.45 + pts[3][0] * 0.55 - 0.03, pts[8][1] * 0.8 + pts[3][1] * 0.2, r)
    if rng.random() < 0.35: pen.dot(pts[7][0] + 0.03, pts[7][1] + 0.02, _u(rng, 0.008, 0.015))
    if rng.random() < 0.4: pen.line([pts[6], ((pts[6][0] + pts[4][0]) / 2, (pts[6][1] + pts[4][1]) / 2 - 0.03)], st['lw'])                          # the mouth
    if rng.random() < 0.45:                                                                                                                     # the mane
        q = _u(rng, 0.05, 0.1); pen.line(_curve([(pts[11][0] - 0.01, pts[11][1] + q * 0.6), (pts[12][0] - q * 0.5, pts[12][1] + q), (pts[13][0] - q, pts[13][1] + q * 0.3), (pts[14][0] - q, pts[14][1]), (pts[15][0] - q, pts[15][1] - 0.02)], closed=False), st['lw'])
    if rng.random() < 0.25: pen.line(_curve([pts[3], (pts[3][0] + 0.03, pts[3][1] - 0.08), (pts[3][0] - 0.02, pts[3][1] - 0.14)], closed=False), st['lw'])                                    # the cheek
    return pen.done()

DRAW = {'K': king, 'Q': queen, 'R': rook, 'B': bishop, 'N': knight, 'P': pawn}

def shapes(rng):
    st = dict(base=str(rng.choice(['slab', 'slab', 'two', 'gap', 'curve', 'step'])), bot=_u(rng, 0.86, 0.93), hb=_u(rng, 0.045, 0.12), wb=_u(rng, 0.24, 0.37), gap=_u(rng, 0.02, 0.05),
              round=_u(rng, 0.01, 0.05) if rng.random() < 0.6 else 0.0, inl=rng.random() < 0.7, lw=_u(rng, 0.012, 0.034), pw=_u(rng, 0.72, 1.0), ps=_u(rng, 0.8, 1.08))
    s, l = {}, {}
    for p, f in DRAW.items(): s[p], l[p] = f(rng, st)
    if rng.random() < 0.5:      # joints that are drawn soft: blurred and cut again
        from PIL import ImageFilter
        r = _u(rng, 0.8, 2.0)
        for p in s: s[p] = np.clip((np.asarray(Image.fromarray((s[p] * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(r)), np.float32) / 255 - 0.5) * 3.0 * r + 0.5, 0, 1); l[p] = np.minimum(l[p], s[p])
    if rng.random() < 0.10:     # drawn in large points, as on an old screen
        n = int(rng.integers(18, 37))
        for d in (s, l):
            for p in d: d[p] = np.asarray(Image.fromarray((np.asarray(Image.fromarray((d[p] * 255).astype(np.uint8)).resize((n, n), Image.BOX)) > 110).astype(np.uint8) * 255).resize((M, M), Image.NEAREST), np.float32) / 255
    return {'solid': s, 'lines': l}

def main(argv):
    if len(argv) < 3 or argv[1] != 'sheet': print('usage: draw.py sheet <out.png> [seed]'); return 2
    rng = np.random.default_rng(int(argv[3]) if len(argv) > 3 else 1); n = 12; im = Image.new('L', (M * 12, M * n), 150)
    for r in range(n):
        d = shapes(rng)
        for c, p in enumerate('KQRBNP'):
            s, l = d['solid'][p], d['lines'][p]; g = 150 * (1 - s) + 255 * s * (1 - l); im.paste(Image.fromarray(np.clip(g, 0, 255).astype(np.uint8)), (c * M, r * M))
            g = 150 * (1 - s) + 30 * s * (1 - l) + 220 * l; im.paste(Image.fromarray(np.clip(g, 0, 255).astype(np.uint8)), ((c + 6) * M, r * M))
    im.save(argv[2]); print('sheet: ' + argv[2]); return 0

if __name__ == '__main__': sys.exit(main(sys.argv))
