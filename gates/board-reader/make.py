#!/usr/bin/env python3
# gates/board-reader/make.py - SC5 (batch 18, B18). MAKES THE PICTURES THE BOARD READER LEARNS FROM AND IS MEASURED ON.
#
# Every picture is made here, on this machine, from a seed: a board in a look (colours, hatching, frame, letters), a position,
# the pieces of one set of gates/board-reader/SETS.tsv, what an app draws over a board (the last move, dots, arrows, a badge), and
# then what a camera or a screenshot does to it. Three kinds:
#   shot   a screenshot: straight, sharp, sometimes squeezed by a messenger (JPEG)
#   photo  a photo of a screen: slant, blur, glare, stripes (moire), a dark room, noise, a finger at the edge
#   print  a photo of a printed diagram: hatched or dotted dark squares, paper, shadow, slant, blur
# The pieces' own files are NOT in the repository (gates/board-reader/fetch-sets.sh puts them in a work folder and
# gates/board-reader/sprites.py draws them once); this script, the list of sets and the seeds are.
#
#   python3 -I gates/board-reader/make.py sheet <work> <out.png> [kind] [role] [seed]   a sheet of pictures to look at
#   python3 -I gates/board-reader/make.py test  <work> <out folder> <n per kind> [seed] the pictures measure.js reads (raw grey + truth)
# train.py imports it (Maker, rectify).
#
# WORKS IN GREY. The reader turns a picture grey as its first step (0.299 R + 0.587 G + 0.114 B), and mixing two colours and then
# taking the grey gives the same number as taking the greys and mixing them, so a colour is given as R,G,B and used as its grey.
import os, sys, io, json, math, ctypes
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import draw

CLASSES = ' PNBRQKpnbrqk'      # the 13 answers; 0 is the empty square
PIECES = 'KQRBNP'
M = 96                         # the size a piece is styled at
SQ = 32                        # points per square in a straightened board
PAD = 4                        # points of the neighbours a cut square keeps on each side
CROP = SQ + 2 * PAD            # 40
RECT = 8 * SQ + 2 * PAD        # 264: the straightened board with its rim
FAST = None                    # fast.c, where train.py has compiled it: the same two steps, quicker

def lum(rgb):
    return (0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2]) / 255.0

def hexlum(h):
    h = h.lstrip('#')
    return lum((int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16)))

# ───────────────────────────── the straightening, the same arithmetic as board-reader-1.js ─────────────────────────────
def square_to_quad(q):
    """The 3x3 map that takes the unit square (0,0),(1,0),(1,1),(0,1) to the four points q (TL, TR, BR, BL)."""
    (x0, y0), (x1, y1), (x2, y2), (x3, y3) = [(float(p[0]), float(p[1])) for p in q]
    dx1, dx2, sx = x1 - x2, x3 - x2, x0 - x1 + x2 - x3
    dy1, dy2, sy = y1 - y2, y3 - y2, y0 - y1 + y2 - y3
    den = dx1 * dy2 - dx2 * dy1
    if abs(sx) < 1e-12 and abs(sy) < 1e-12 or abs(den) < 1e-12:
        g = h = 0.0
    else:
        g = (sx * dy2 - dx2 * sy) / den
        h = (dx1 * sy - sx * dy1) / den
    a = x1 - x0 + g * x1; b = x3 - x0 + h * x3; c = x0
    d = y1 - y0 + g * y1; e = y3 - y0 + h * y3; f = y0
    return (a, b, c, d, e, f, g, h)

def box_down(gray, f):
    """Every f x f block of points becomes its mean (the rows and columns left over at the far edges are dropped)."""
    if f <= 1:
        return gray
    h, w = gray.shape
    h2, w2 = (h // f) * f, (w // f) * f
    return gray[:h2, :w2].reshape(h2 // f, f, w2 // f, f).mean(axis=(1, 3))

def rectify(gray, corners):
    """gray: a picture as float32 0..255 (H, W). corners: TL, TR, BR, BL of the board in the picture, in points.
    Returns the straightened board with its rim, RECT x RECT, as float32 0..255 (before the levels are set)."""
    q = np.asarray(corners, np.float64)
    side = max(np.hypot(*(q[1] - q[0])), np.hypot(*(q[2] - q[3])), np.hypot(*(q[3] - q[0])), np.hypot(*(q[2] - q[1])))
    f = int(math.floor((side / 8.0) / SQ))
    if f < 1: f = 1
    g = box_down(gray, f) if f > 1 else gray
    h, w = g.shape
    a, b, c, d, e, ff, gg, hh = square_to_quad(q / f)
    # four samples in each point of the straightened board
    out = np.zeros((RECT, RECT), np.float32)
    if FAST is not None:
        g = np.ascontiguousarray(g, np.float32); q8 = np.array([a, b, c, d, e, ff, gg, hh], np.float64); at = lambda z: z.ctypes.data_as(ctypes.c_void_p); n_ = ctypes.c_long
        FAST.straighten(at(g), n_(h), n_(w), at(q8), n_(RECT), ctypes.c_double(SQ), ctypes.c_double(PAD), at(out)); return out
    idx = (np.arange(RECT, dtype=np.float64))
    for oy in (0.25, 0.75):
        for ox in (0.25, 0.75):
            u = ((idx + ox) / SQ - PAD / SQ) / 8.0            # 0..1 across the board
            v = ((idx + oy) / SQ - PAD / SQ) / 8.0
            U, V = np.meshgrid(u, v)
            den = gg * U + hh * V + 1.0
            X = (a * U + b * V + c) / den - 0.5                # the centre of point (i, j) of the picture is at i + 0.5
            Y = (d * U + e * V + ff) / den - 0.5
            X = np.clip(X, 0, w - 1); Y = np.clip(Y, 0, h - 1)
            x0 = np.floor(X).astype(np.int32); y0 = np.floor(Y).astype(np.int32)
            x1 = np.minimum(x0 + 1, w - 1); y1 = np.minimum(y0 + 1, h - 1)
            fx = (X - x0).astype(np.float32); fy = (Y - y0).astype(np.float32)
            out += (g[y0, x0] * (1 - fx) + g[y0, x1] * fx) * (1 - fy) + (g[y1, x0] * (1 - fx) + g[y1, x1] * fx) * fy
    return out * 0.25

def levels(rect):
    """Sets the levels of a straightened board: the grey 3 of 100 points are darker than becomes 0, the grey 3 of 100 are lighter
    than becomes 1 (counted on the 8x8 squares, without the rim), kept between -0.2 and 1.2. Returns float32."""
    core = rect[PAD:PAD + 8 * SQ, PAD:PAD + 8 * SQ]
    hist = np.bincount(np.clip(np.floor(core + 0.5), 0, 255).astype(np.int32).ravel(), minlength=256)
    cum = np.cumsum(hist); n = cum[-1]
    lo = int(np.searchsorted(cum, 0.03 * n, side='left'))
    hi = int(np.searchsorted(cum, 0.97 * n, side='left'))
    span = max(hi - lo, 24)
    return np.clip((rect - lo) / span, -0.2, 1.2).astype(np.float32)

def cut(rect_levelled):
    """The 64 squares of a straightened board, each CROP x CROP, row by row from the top left: (64, CROP, CROP)."""
    out = np.empty((64, CROP, CROP), np.float32)
    for r in range(8):
        for c in range(8):
            out[r * 8 + c] = rect_levelled[r * SQ:r * SQ + CROP, c * SQ:c * SQ + CROP]
    return out

def to_u8(x):
    """A levelled square (-0.2..1.2) kept as one byte a point."""
    return np.clip(np.floor((x + 0.2) / 1.4 * 255 + 0.5), 0, 255).astype(np.uint8)

def from_u8(x):
    return x.astype(np.float32) / 255 * 1.4 - 0.2

# ───────────────────────────── the sets of pieces ─────────────────────────────
def _minf(a, k):
    if k <= 0: return a
    return np.asarray(Image.fromarray(np.clip(a * 255 + 0.5, 0, 255).astype(np.uint8)).filter(ImageFilter.MinFilter(2 * k + 1)), np.float32) / 255

def _maxf(a, k):
    if k <= 0: return a
    return np.asarray(Image.fromarray(np.clip(a * 255 + 0.5, 0, 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(2 * k + 1)), np.float32) / 255

def _blur(a, r):
    if r <= 0: return a
    return np.asarray(Image.fromarray(np.clip(a * 255 + 0.5, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(r)), np.float32) / 255

def _inside(ink):
    """ink: the alpha of a line drawing. Returns 1 where the drawing or anything it encloses is."""
    hard = (_maxf(ink, 1) > 0.35)
    im = Image.fromarray(np.where(hard, 255, 0).astype(np.uint8))
    big = Image.new('L', (im.width + 4, im.height + 4), 0); big.paste(im, (2, 2))
    if FAST is not None: big = np.array(big); FAST.outside(big.ctypes.data_as(ctypes.c_void_p), ctypes.c_long(big.shape[1]), ctypes.c_long(big.shape[0]), 128)
    else: ImageDraw.floodfill(big, (0, 0), 128)
    ext = np.asarray(big)[2:-2, 2:-2] == 128
    return np.maximum(_blur(_minf((~ext).astype(np.float32), 1), 0.6), ink)

def _load_rgba(path):
    im = Image.open(path).convert('RGBA')
    im = im.convert('RGBa').resize((M, M), Image.LANCZOS).convert('RGBA')
    a = np.asarray(im, np.float32) / 255
    return (0.299 * a[..., 0] + 0.587 * a[..., 1] + 0.114 * a[..., 2]).astype(np.float32), a[..., 3].copy()

def _glyph(font, ch):
    """One letter of a font drawn black, as alpha, M x M, centred on its ink."""
    big = Image.new('L', (M * 3, M * 3), 0)
    ImageDraw.Draw(big).text((M, M), ch, fill=255, font=font)
    bb = big.getbbox()
    if not bb: return np.zeros((M, M), np.float32), None
    return np.asarray(big, np.float32) / 255, bb

class PieceSet:
    """base: for kind 'full' a dict 'wK'.. -> (grey, alpha); for the others 'solid' and (where there is one) 'line': dicts 'K'.. -> alpha."""
    def __init__(self, sid, kind, role, base):
        self.id, self.kind, self.role, self.base = sid, kind, role, base; self.peers = None; self._far = None
    def far(self):
        """For each of the six pieces how far every point lies inside its silhouette (below 0: outside), in points; and the lines drawn inside it."""
        if self._far is None:
            S = {p: self.base['w' + p][1] if self.kind == 'full' else self.base['solid'][p] for p in PIECES}
            ink = {p: np.clip((0.45 - self.base['w' + p][0]) / 0.25, 0, 1) if self.kind == 'full' else self.base['line'][p] if 'line' in self.base else None for p in PIECES}
            self._far = {p: _far(S[p]) for p in PIECES}, ink
        return self._far

def read_sets_tsv(path):
    rows = []
    with open(path, encoding='utf8') as fh:
        head = None
        for ln in fh:
            ln = ln.rstrip('\n')
            if not ln or ln.startswith('#'): continue
            cells = ln.split('\t')
            if head is None: head = cells; continue
            rows.append(dict(zip(head, cells)))
    return rows

def load_sets(work, tsv=None, roles=None):
    tsv = tsv or os.path.join(os.path.dirname(os.path.abspath(__file__)), 'SETS.tsv')
    out = []
    for row in read_sets_tsv(tsv):
        if roles and row['role'] not in roles: continue
        sid, kind = row['id'], row['kind']
        sp = os.path.join(work, 'sprites')
        if kind == 'full':
            base = {c + p: _load_rgba(os.path.join(sp, sid, c + p + '.png')) for c in 'wb' for p in PIECES}
            base = _fit_full(base)
        elif kind == 'shape':
            solid = {p: _load_rgba(os.path.join(sp, sid, p + '.png'))[1] for p in PIECES}
            base = {'solid': _fit_shapes([solid])[0]}
        elif kind == 'drawn':         # the pieces draw.py makes itself: a new set each time one is asked for
            base = {}
        elif kind == 'line':          # a line drawing for White; for Black its filled companion (the column 'with') or, where there is none, all it encloses
            line = {p: _load_rgba(os.path.join(sp, sid, p + '.png'))[1] for p in PIECES}
            solid = {p: _load_rgba(os.path.join(sp, row['with'], p + '.png'))[1] for p in PIECES} if row['with'] else {p: _inside(a) for p, a in line.items()}
            line, solid = _fit_shapes([line, solid])
            base = {'line': line, 'solid': solid}
        elif kind == 'font':
            fpath = row['file'] if os.path.isabs(row['file']) else os.path.join(work, row['file'])
            font = ImageFont.truetype(fpath, int(M * 0.8))
            raw = {}
            for i, p in enumerate(PIECES):
                raw['l' + p] = _glyph(font, chr(0x2654 + i)); raw['s' + p] = _glyph(font, chr(0x265A + i))
            boxes = [v[1] for v in raw.values() if v[1]]
            x0 = min(b[0] for b in boxes); y0 = min(b[1] for b in boxes); x1 = max(b[2] for b in boxes); y1 = max(b[3] for b in boxes)
            side = max(x1 - x0, y1 - y0) + 4; cx, cy = (x0 + x1) // 2, (y0 + y1) // 2
            def crop(v):
                a = v[0]; im = Image.fromarray((a * 255).astype(np.uint8)).crop((cx - side // 2, cy - side // 2, cx - side // 2 + side, cy - side // 2 + side)).resize((M, M), Image.LANCZOS)
                return np.asarray(im, np.float32) / 255
            base = {'line': {p: crop(raw['l' + p]) for p in PIECES}, 'solid': {p: crop(raw['s' + p]) for p in PIECES}}
        else:
            raise ValueError('SETS.tsv: unknown kind ' + kind)
        out.append(PieceSet(sid, kind, row['role'], base))
    return out

def _bbox_all(alphas):
    ys = np.zeros(M, bool); xs = np.zeros(M, bool)
    for a in alphas:
        m = a > 0.04; ys |= m.any(1); xs |= m.any(0)
    yy = np.where(ys)[0]; xx = np.where(xs)[0]
    return (xx[0], yy[0], xx[-1] + 1, yy[-1] + 1) if len(yy) else (0, 0, M, M)

def _refit(arr, box, order):
    """The part `box` of a M x M picture made to fill the frame (with a rim of 3), keeping its shape."""
    x0, y0, x1, y1 = box; side = max(x1 - x0, y1 - y0); cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
    k = side / (M - 6.0)
    im = Image.fromarray(np.clip(arr * 255 + 0.5, 0, 255).astype(np.uint8))
    im = im.transform((M, M), Image.AFFINE, (k, 0, cx - k * M / 2, 0, k, cy - k * M / 2), order)
    return np.asarray(im, np.float32) / 255

def _fit_full(base):
    """A set drawn small in its frame is made to fill it, so the size a maker left around the pieces does not decide their size here."""
    box = _bbox_all([v[1] for v in base.values()])
    out = {}
    for k, (L, A) in base.items():
        pa = _refit(A, box, Image.BICUBIC); pl = _refit(L * A, box, Image.BICUBIC)
        out[k] = (np.where(pa > 1e-3, pl / np.maximum(pa, 1e-3), 0).clip(0, 1).astype(np.float32), pa)
    return out

def _fit_shapes(dicts):
    box = _bbox_all([a for d in dicts for a in d.values()])
    return [{k: _refit(a, box, Image.BICUBIC) for k, a in d.items()} for d in dicts]

def _from_shape(S, white, rng, st):
    """A piece made from a filled shape: a light fill with a dark edge for White, a dark fill (sometimes a light edge) for Black."""
    if white:
        k = st['edge']; core = _minf(S, k)
        band = np.clip(S - core, 0, 1)
        L = st['wfill'] * (1 - band) + st['wedge'] * band
        return L.astype(np.float32), S
    if st['bdark'] is not None:
        band = np.clip(S - _minf(S, st['edge']), 0, 1); return (st['bfill'] * (1 - band) + st['bdark'] * band).astype(np.float32), S
    if st['bedge'] > 0:
        A = _maxf(S, st['bedge']); band = np.clip(A - S, 0, 1)
        L = st['bfill'] * (1 - band) + st['bedgec'] * band
        return L.astype(np.float32), A
    return np.full_like(S, st['bfill']), S

def _far(a):
    m = a > 0.5; q = np.pad(m, 1); ys, xs = np.nonzero(m & ~(q[:-2, 1:-1] & q[2:, 1:-1] & q[1:-1, :-2] & q[1:-1, 2:]))
    if not len(ys): return np.full((M, M), -float(M), np.float32)
    yy, xx = np.mgrid[0:M, 0:M].astype(np.float32); d = np.full((M, M), 1e9, np.float32)
    for i in range(0, len(ys), 64): d = np.minimum(d, ((yy[..., None] - ys[i:i + 64].astype(np.float32)) ** 2 + (xx[..., None] - xs[i:i + 64].astype(np.float32)) ** 2).min(-1))
    d = np.sqrt(d); return np.where(m, d + 0.5, 0.5 - d).astype(np.float32)

def _between(ps, rng):
    """SIX SILHOUETTES PART WAY FROM ONE MAKER'S TO ANOTHER'S: some thirty sets give hundreds of pairs, and what lies between two bishops is a bishop. The first one's inner
    lines stay where they still lie well inside. What draw.shapes gives for a set of its own: solid and lines."""
    other = ps.peers[int(rng.integers(0, len(ps.peers)))]; A, ink = ps.far(); B, _ = other.far(); t = float(rng.uniform(0.2, 0.8)); solid, lines = {}, {}; few = rng.random() < 0.35
    turn = ((A['N'] > 0) & (B['N'][:, ::-1] > 0)).sum() > ((A['N'] > 0) & (B['N'] > 0)).sum()      # one of the two horses may look the other way
    for p in PIECES:
        b = B[p][:, ::-1] if p == 'N' and turn else B[p]; u = float(np.clip(t + rng.normal(0, 0.12), 0.05, 0.95)); S = np.clip((1 - u) * A[p] + u * b + 0.5, 0, 1).astype(np.float32)
        if S.sum() < 0.5 * min((A[p] > 0).sum(), (b > 0).sum()): S = np.clip(A[p] + 0.5, 0, 1)           # the two have too little in common
        solid[p] = S; lines[p] = (ink[p] * _minf(S, 3)).astype(np.float32) if ink[p] is not None and not few else np.zeros_like(S)
    return {'solid': solid, 'lines': lines}

def _shade(L, A, st):
    yy, xx = np.mgrid[0:M, 0:M].astype(np.float32) / M - 0.5
    L = L * (1 + st['grad'] * (yy * math.cos(st['gdir']) + xx * math.sin(st['gdir'])))
    if st['spec'] > 0:
        L = L + st['spec'] * np.exp(-((xx - st['sx']) ** 2 + (yy - st['sy']) ** 2) / (2 * 0.13 ** 2))
    return np.clip(L, 0, 1).astype(np.float32), A

def _soft_field(rng, amp):
    """Where each point of the frame comes from: its own place moved by a slow field of about amp points."""
    f = rng.normal(0, amp, (2, 4, 4)).astype(np.float32); yy, xx = np.mgrid[0:M, 0:M].astype(np.float32)
    dx, dy = [np.asarray(Image.fromarray(g).resize((M, M), Image.BICUBIC), np.float32) for g in f]
    return np.clip(xx + dx, 0, M - 1.001), np.clip(yy + dy, 0, M - 1.001)

def _pull(a, X, Y):
    x0 = X.astype(np.int32); y0 = Y.astype(np.int32); fx = X - x0; fy = Y - y0; i = y0 * M + x0; r = a.ravel()
    return (r[i] * (1 - fx) + r[i + 1] * fx) * (1 - fy) + (r[i + M] * (1 - fx) + r[i + M + 1] * fx) * fy

def styled(ps, rng, plain=False):
    """Twelve pieces of one set in one look: {'wK': (grey, alpha), ...}, M x M, float32. plain: the set as its maker drew it, nothing bent, pulled,
    thinned or turned (the measured pictures: a set nobody has seen comes as it is); an icon set or a font still gets its two colours by lot."""
    wfill = float(rng.uniform(0.86, 1.0)) if rng.random() < 0.8 else float(rng.uniform(0.72, 0.9))     # a cream or a light grey White is one in five
    # White's edge is dark in most sets; one look in five has a pale edge or none (a flat set: White is a light shape, no more)
    wedge = float(rng.uniform(0.0, 0.28)) if rng.random() < 0.8 else wfill - float(rng.uniform(0.0, 0.3))
    st = dict(edge=int(rng.integers(2, 6)), wfill=wfill, wedge=wedge,
              bfill=float(rng.uniform(0.02, 0.30)) if rng.random() < 0.85 else float(rng.uniform(0.28, 0.42)), bdark=None, bedge=int(rng.integers(1, 3)) if rng.random() < 0.3 else 0, bedgec=float(rng.uniform(0.7, 1.0)),
              grad=float(rng.uniform(-0.4, 0.4)), gdir=float(rng.uniform(0, 2 * math.pi)), spec=float(rng.uniform(0.05, 0.3)) if rng.random() < 0.5 else 0.0,
              sx=float(rng.uniform(-0.25, 0.1)), sy=float(rng.uniform(-0.3, 0.0)))
    # ONE BLACK IN TWELVE IS A MIDDLE GREY WITH A DARK OUTLINE, as some makers draw it; its White is then a light one
    if rng.random() < 0.08: st.update(bfill=float(rng.uniform(0.34, 0.58)), bdark=float(rng.uniform(0.0, 0.14)), bedge=0, wfill=max(st['wfill'], 0.88))
    out = {}
    if ps.kind == 'drawn' or (ps.peers and not plain and rng.random() < 0.35):
        d = draw.shapes(rng) if ps.kind == 'drawn' else _between(ps, rng); lb = float(rng.uniform(0.45, 1.0)) if rng.random() < 0.6 else None    # Black's inner lines are light, or it has none
        for p in PIECES:
            S, ln = d['solid'][p], d['lines'][p]
            L, A = _from_shape(S, True, rng, st); out['w' + p] = ((L * (1 - ln) + min(st['wedge'], 0.5) * ln).astype(np.float32), A)
            L, A = _from_shape(S, False, rng, st); out['b' + p] = ((L * (1 - ln) + lb * ln).astype(np.float32) if lb is not None else L, A)
        shade = rng.random() < 0.35
    elif ps.kind == 'full':
        mode = 'asis' if plain else rng.choice(['asis', 'asis', 'asis', 'asis', 'tone', 'flat'])
        for k, (L, A) in ps.base.items():
            white = k[0] == 'w'
            if mode == 'flat':
                L2, A2 = _from_shape(A, white, rng, st)
            elif mode == 'tone':      # the maker's drawing, its greys moved: a cream or grey White, a dark-grey Black with lighter lines
                if white: L2 = st['wedge'] + (st['wfill'] - st['wedge']) * L
                else: L2 = st['bfill'] + (st['bedgec'] - st['bfill']) * L
                if not white and st['bdark'] is not None: band = np.clip(A - _minf(A, st['edge']), 0, 1); L2 = L2 * (1 - band) + st['bdark'] * band
                L2, A2 = L2.astype(np.float32), A
            else:
                L2, A2 = L, A
            out[k] = (L2, A2)
        shade = mode != 'asis' and rng.random() < 0.5
    else:
        use_line = ('line' in ps.base) and rng.random() < 0.6
        for p in PIECES:
            S = ps.base['solid'][p]
            if use_line:
                ink = ps.base['line'][p]; reg = _inside(ink)
                Lw = st['wfill'] * (1 - ink) + st['wedge'] * 0.5 * ink
                out['w' + p] = (Lw.astype(np.float32), np.maximum(reg, ink))
            else:
                out['w' + p] = _from_shape(S, True, rng, st)
            out['b' + p] = _from_shape(S, False, rng, st)
        shade = rng.random() < 0.3
    if plain: return out
    if shade:
        out = {k: _shade(L, A, st) for k, (L, A) in out.items()}
    if rng.random() < 0.7:    # EVERY MAKER DRAWS A PIECE A LITTLE WIDER, TALLER OR MORE SLANTED: the whole set is bent the same small way
        sx, sy = float(rng.uniform(0.86, 1.0)), float(rng.uniform(0.86, 1.0))
        if rng.random() < 0.5: sx = 1.0
        else: sy = 1.0
        kk = float(rng.uniform(-0.1, 0.1)); th = float(np.clip(rng.normal(0, 0.04), -0.1, 0.1))
        F = np.array([[math.cos(th), -math.sin(th)], [math.sin(th), math.cos(th)]]) @ np.array([[1.0, kk], [0.0, 1.0]]) @ np.diag([sx * 0.95, sy * 0.95])
        Fi = np.linalg.inv(F); c = M / 2.0
        co = (Fi[0, 0], Fi[0, 1], c - Fi[0, 0] * c - Fi[0, 1] * c, Fi[1, 0], Fi[1, 1], c - Fi[1, 0] * c - Fi[1, 1] * c)
        def bend(L, A):
            pa = np.asarray(Image.fromarray(np.clip(A * 255 + 0.5, 0, 255).astype(np.uint8)).transform((M, M), Image.AFFINE, co, Image.BICUBIC), np.float32) / 255
            pl = np.asarray(Image.fromarray(np.clip(L * A * 255 + 0.5, 0, 255).astype(np.uint8)).transform((M, M), Image.AFFINE, co, Image.BICUBIC), np.float32) / 255
            return np.where(pa > 1e-3, pl / np.maximum(pa, 1e-3), 0).clip(0, 1).astype(np.float32), pa
        out = {k: bend(L, A) for k, (L, A) in out.items()}
    if rng.random() < 0.6:    # and no two makers give a head, a neck and a foot the same share of the piece: each kind of piece is pulled about softly, both sides alike
        amp = float(rng.uniform(0.008, 0.03)) * M
        for p in PIECES:
            ix, iy = _soft_field(rng, amp)
            for c in 'wb':
                L, A = out[c + p]; pa = _pull(A, ix, iy); pl = _pull(L * A, ix, iy)
                out[c + p] = (np.where(pa > 1e-3, pl / np.maximum(pa, 1e-3), 0).clip(0, 1).astype(np.float32), pa)
    if rng.random() < 0.05:   # one set in twenty is drawn in a few big points, as old computers drew them
        g = int(rng.integers(13, 30)); hard = rng.random() < 0.8; o2 = {}
        few = lambda a: np.asarray(Image.fromarray(a.astype(np.float32)).resize((g, g), Image.BOX), np.float32)
        big = lambda a: np.asarray(Image.fromarray(a.astype(np.float32)).resize((M, M), Image.NEAREST), np.float32)
        for k, (L, A) in out.items():
            a = few(A); l = few(L * A) / np.maximum(a, 1e-3)
            o2[k] = (big(l).clip(0, 1), big((a > 0.5).astype(np.float32) if hard else a).clip(0, 1))
        out = o2
    r = rng.random()
    if r < 0.10:        # thinner, as a light print or a thin face
        out = {k: (L, _minf(A, 1)) for k, (L, A) in out.items()}
    elif r < 0.20:      # fatter, as ink that ran
        out = {k: (L, _maxf(A, 1)) for k, (L, A) in out.items()}
    if rng.random() < 0.15:   # every piece looks the other way (some sets draw the knight facing right)
        out = {k: (L[:, ::-1].copy(), A[:, ::-1].copy()) for k, (L, A) in out.items()}
    if rng.random() < 0.15:   # a soft shadow under each piece
        dy, dx, sa, br = int(rng.integers(2, 6)), int(rng.integers(-2, 4)), float(rng.uniform(0.2, 0.5)), float(rng.uniform(1.0, 3.0))
        o2 = {}
        for k, (L, A) in out.items():
            sh = _blur(np.roll(np.roll(A, dy, 0), dx, 1), br) * sa
            A2 = A + (1 - A) * sh
            o2[k] = ((L * A / np.maximum(A2, 1e-3)).astype(np.float32), A2.astype(np.float32))
        out = o2
    return out

# ───────────────────────────── boards ─────────────────────────────
THEMES = [  # light, dark as R,G,B: the app's own twelve and the usual looks of the big sites, written here as plain colours
    ('#eeeed2', '#769656'), ('#e8cfa0', '#9c6b3f'), ('#dbe7f0', '#587fa0'), ('#e8dcef', '#896fa0'), ('#f2ddd3', '#c17a69'), ('#dadade', '#6d6d75'),
    ('#dde3ea', '#5d6f80'), ('#d2ccc0', '#736a5d'), ('#e9dcbf', '#9c7a49'), ('#cfc8c2', '#4c4742'), ('#ebe3cf', '#6f5391'), ('#ffe3ef', '#e8729f'),
    ('#f0d9b5', '#b58863'), ('#dee3e6', '#8ca2ad'), ('#ffffdd', '#86a666'), ('#ececec', '#c1c18e'), ('#e0e0e0', '#888888'), ('#ffffff', '#999999'),
    ('#eae9d2', '#4b7399'), ('#f0f1f0', '#c4d8e4'), ('#d9e4e8', '#7098af'), ('#e7dcf1', '#967bb1'), ('#fce4b2', '#d08b18'), ('#ededed', '#ff3838'),
    ('#f6f6f6', '#3d3d3d'), ('#b8b8b8', '#505050'), ('#9aa0a6', '#3c4043'), ('#edd6b0', '#b88762'), ('#c8ad7f', '#6f4e37'), ('#f3e7cf', '#a7c0a2')]
_FONTS = {}
def font(name, size):
    key = (name, int(size))
    if key not in _FONTS:
        _FONTS[key] = ImageFont.truetype(name, int(size))
    return _FONTS[key]
SANS = ['/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', '/usr/share/fonts/opentype/inter/Inter-SemiBold.otf',
        '/usr/share/fonts/opentype/inter/Inter-Regular.otf', '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf', '/usr/share/fonts/truetype/crosextra/Carlito-Regular.ttf']
SERIF = ['/usr/share/fonts/truetype/crosextra/Caladea-Regular.ttf', '/usr/share/fonts/truetype/crosextra/Caladea-Bold.ttf', '/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf']
SANS = [f for f in SANS if os.path.exists(f)]; SERIF = [f for f in SERIF if os.path.exists(f)] or SANS
WORDS = 'the of and a to in is you that it he was for on are as with his they I at be this have from or one had by word but not what all were we when your can said there use an each which she do how their if will up other about out many then them these so some her would make like him into time has look two more write go see number no way could people my than first water been call who oil its now find long down day did get come made may part'.split()

def random_grid(rng, positions):
    """A position as the 8x8 of answers a picture of it shows, and whether Black is at the bottom of the picture."""
    r = rng.random()
    g = np.zeros((8, 8), np.int64)
    if r < 0.55 and positions:
        pl = positions[int(rng.integers(len(positions)))]
        for rr, row in enumerate(pl.split('/')):
            c = 0
            for ch in row:
                if ch.isdigit(): c += int(ch)
                else: g[rr, c] = CLASSES.index(ch); c += 1
    elif r < 0.85:      # anything anywhere, so every piece is seen on every square and ground
        fill = rng.uniform(0.25, 0.8)
        m = rng.random((8, 8)) < fill
        g[m] = rng.integers(1, 13, size=int(m.sum()))
    else:               # a few pieces on a bare board
        n = int(rng.integers(2, 9))
        for _ in range(n):
            g[int(rng.integers(8)), int(rng.integers(8))] = int(rng.integers(1, 13))
    flip = bool(rng.random() < 0.5)
    if flip: g = g[::-1, ::-1].copy()
    return g, flip

def _mask(size, draw, scale=2):
    """An anti-aliased mask (float 0..1, size = (w, h)) from a drawing function given an ImageDraw at `scale` times the size."""
    im = Image.new('L', (size[0] * scale, size[1] * scale), 0)
    draw(ImageDraw.Draw(im), scale)
    return np.asarray(im.resize(size, Image.BILINEAR) if scale > 1 else im, np.float32) / 255

def _blend(canvas, mask, value, alpha, x=0, y=0):
    h, w = mask.shape
    H, W = canvas.shape
    x0, y0 = max(0, x), max(0, y); x1, y1 = min(W, x + w), min(H, y + h)
    if x1 <= x0 or y1 <= y0: return
    m = mask[y0 - y:y1 - y, x0 - x:x1 - x] * alpha
    canvas[y0:y1, x0:x1] = canvas[y0:y1, x0:x1] * (1 - m) + (value[y0 - y:y1 - y, x0 - x:x1 - x] if isinstance(value, np.ndarray) else value) * m

def _text(canvas, xy, s, fnt, value, alpha=1.0, anchor='la'):
    im = Image.new('L', (int(fnt.getlength(s)) + 8, int(fnt.size * 1.6) + 8), 0)
    ImageDraw.Draw(im).text((4, 4), s, fill=255, font=fnt)
    bb = im.getbbox()
    if not bb: return
    m = np.asarray(im.crop(bb), np.float32) / 255
    x, y = xy
    if 'r' in anchor: x -= m.shape[1]
    if 'm' in anchor: x -= m.shape[1] // 2
    if 'b' in anchor: y -= m.shape[0]
    if 'c' in anchor: y -= m.shape[0] // 2
    _blend(canvas, m, value, alpha, int(x), int(y))

def _clutter(canvas, rng, bx, by, side, dark_ui, kind):
    """What stands around a board on a screen or a page: bars, lines of words, a strip beside the board."""
    H, W = canvas.shape
    ink = (0.75 + 0.25 * rng.random()) if dark_ui else (0.05 + 0.25 * rng.random())
    n = int(rng.integers(2, 9))
    for _ in range(n):
        f = font(SERIF[int(rng.integers(len(SERIF)))] if kind == 'print' else SANS[int(rng.integers(len(SANS)))], int(rng.integers(9, max(11, side // 16))))
        s = ' '.join(WORDS[int(rng.integers(len(WORDS)))] for _ in range(int(rng.integers(1, 9))))
        x = int(rng.integers(-10, max(1, W - 40))); y = int(rng.integers(0, max(1, H - 10)))
        if bx - 4 < x < bx + side and by - f.size < y < by + side: y = int(by + side + rng.integers(2, 30)) if rng.random() < 0.5 else int(by - f.size - rng.integers(2, 30))
        _text(canvas, (x, y), s, f, ink, float(rng.uniform(0.5, 1.0)))
    for _ in range(int(rng.integers(0, 4))):   # bars and buttons
        w, h = int(rng.integers(20, max(21, W // 2))), int(rng.integers(6, max(7, side // 8)))
        x = int(rng.integers(0, max(1, W - w))); y = int(rng.integers(0, max(1, H - h)))
        if by - h < y < by + side: y = int(by + side + rng.integers(2, 20)) if rng.random() < 0.5 else max(0, int(by - h - rng.integers(2, 20)))
        canvas[y:y + h, x:x + w] = canvas[y:y + h, x:x + w] * 0.2 + 0.8 * rng.random()
    if kind != 'print' and rng.random() < 0.25:   # the bar that shows who is ahead, hard against the board
        w = int(rng.integers(max(3, side // 40), max(4, side // 16))); gap = int(rng.integers(0, 6))
        x = bx - gap - w if rng.random() < 0.7 else bx + side + gap
        if 0 <= x and x + w <= W:
            cutp = by + int(side * rng.uniform(0.1, 0.9))
            canvas[by:cutp, x:x + w] = 0.2 if rng.random() < 0.5 else 0.95
            canvas[cutp:by + side, x:x + w] = 0.95 if canvas[by, x] < 0.5 else 0.2

def compose(rng, grid, flip, pieces, kind, s0):
    """One board with its surroundings as a float32 picture 0..1, and the board's place in it (x, y, side)."""
    side = 8 * s0
    ml, mr, mt, mb = [int(rng.uniform(0.35, 1.6) * s0) for _ in range(4)]
    W, H = side + ml + mr, side + mt + mb
    bx, by = ml, mt
    pr = kind == 'print'
    # the ground
    if pr:
        bg = float(rng.uniform(0.86, 1.0)); dark_ui = False
    else:
        dark_ui = rng.random() < 0.55
        bg = float(rng.uniform(0.04, 0.22)) if dark_ui else float(rng.uniform(0.82, 1.0))
        if rng.random() < 0.15: bg = float(rng.uniform(0.25, 0.75))
    canvas = np.full((H, W), bg, np.float32)
    _clutter(canvas, rng, bx, by, side, dark_ui, kind)
    # the squares
    if pr:
        lt = float(rng.uniform(0.9, 1.0)); mode = rng.choice(['hatch', 'hatch', 'dots', 'grey', 'grey'])
        dk = float(rng.uniform(0.45, 0.8)) if mode == 'grey' else lt
    else:
        if rng.random() < 0.7:
            a, b = THEMES[int(rng.integers(len(THEMES)))]; lt, dk = hexlum(a), hexlum(b)
            lt = float(np.clip(lt + rng.normal(0, 0.03), 0, 1)); dk = float(np.clip(dk + rng.normal(0, 0.03), 0, 1))
        else:
            lt = float(rng.uniform(0.62, 1.0)); dk = float(rng.uniform(0.18, lt - 0.12))
        mode = 'flat'
    yy, xx = np.mgrid[0:side, 0:side]
    chk = ((yy // s0 + xx // s0) % 2 == 1)          # the top left square of a board is a light one from either side
    board = np.where(chk, dk, lt).astype(np.float32)
    if mode == 'hatch':
        per = float(rng.uniform(s0 / 16.0, s0 / 7.0)) + 1.0; wd = float(rng.uniform(0.25, 0.5)); ink = float(rng.uniform(0.0, 0.3))   # 6 to 13 lines across a square, as books hatch them
        sgn = 1 if rng.random() < 0.5 else -1
        lines = (((xx + sgn * yy) % per) < per * wd)
        board = np.where(chk & lines, ink, lt).astype(np.float32)
    elif mode == 'dots':
        per = float(rng.uniform(s0 / 22.0, s0 / 9.0)) + 1.0; ink = float(rng.uniform(0.0, 0.3)); rad = float(rng.uniform(0.28, 0.42))   # 8 to 17 dots across a square (a printer's screen is finer still)
        d = np.hypot((xx % per) - per / 2, (yy % per) - per / 2) < per * rad
        board = np.where(chk & d, ink, lt).astype(np.float32)
    elif rng.random() < 0.45:   # squares of wood, stone, metal or leather, as many boards on a screen have them
        tex = _stuff(rng, side, s0); al = min(float(rng.uniform(0.01, 0.14)), 0.4 * (lt - dk) / lt); ad = min(float(rng.uniform(0.02, 0.24)), 0.4 * (lt - dk) / max(dk, 0.05))   # never so strong that light and dark are lost
        board = np.clip(board * (1 + np.where(chk, ad, al).astype(np.float32) * tex), 0, 1)
    if not pr and rng.random() < 0.12:   # each square pressed in a little, as the app's own board draws it
        e = max(1, s0 // 24); t = float(rng.uniform(0.04, 0.12))
        my, mx = yy % s0, xx % s0
        board = np.clip(board + t * (my < e) - t * (my >= s0 - e) - 0.5 * t * ((mx < e) | (mx >= s0 - e)), 0, 1)
    if rng.random() < 0.06:   # thin lines between the squares
        e = 1; board = np.where(((yy % s0) < e) | ((xx % s0) < e), dk * 0.6, board)
    # what an app paints on squares, under the pieces
    def tint(r, c, value, alpha):
        board[r * s0:(r + 1) * s0, c * s0:(c + 1) * s0] = board[r * s0:(r + 1) * s0, c * s0:(c + 1) * s0] * (1 - alpha) + value * alpha
    if not pr:
        if rng.random() < 0.6:
            v = lum([(247, 247, 105), (155, 199, 0), (246, 246, 130), (255, 213, 79), (130, 170, 255), (205, 210, 106)][int(rng.integers(6))]); al = float(rng.uniform(0.3, 0.6))
            for _ in range(2): tint(int(rng.integers(8)), int(rng.integers(8)), v, al)
        if rng.random() < 0.15: tint(int(rng.integers(8)), int(rng.integers(8)), lum((20, 85, 30)), float(rng.uniform(0.3, 0.5)))
        if rng.random() < 0.08: tint(int(rng.integers(8)), int(rng.integers(8)), lum((235, 97, 80)), float(rng.uniform(0.5, 0.8)))
        if rng.random() < 0.06:   # the king in check: a red glow
            r, c = int(rng.integers(8)), int(rng.integers(8)); gy, gx = np.mgrid[0:s0, 0:s0]
            gl = np.clip(1 - np.hypot(gy - s0 / 2, gx - s0 / 2) / (s0 * 0.62), 0, 1) ** 1.2
            sl = board[r * s0:(r + 1) * s0, c * s0:(c + 1) * s0]; sl[:] = sl * (1 - gl) + lum((255, 0, 0)) * gl
    canvas[by:by + side, bx:bx + side] = board
    # a frame, and the letters outside or inside
    fr = 0
    if rng.random() < (0.75 if pr else 0.3):
        fr = int(rng.integers(1, max(2, s0 // 10))) if rng.random() < 0.7 else int(rng.uniform(0.2, 0.55) * s0)
        fv = float(rng.uniform(0.0, 0.3)) if (pr or rng.random() < 0.6) else float(rng.uniform(0.3, 0.9))
        gap = int(rng.integers(0, 3)) if fr <= 3 else 0
        x0, y0, x1, y1 = bx - gap - fr, by - gap - fr, bx + side + gap + fr, by + side + gap + fr
        x0c, y0c = max(0, x0), max(0, y0)
        canvas[y0c:by - gap, x0c:x1] = fv; canvas[by + side + gap:y1, x0c:x1] = fv; canvas[y0c:y1, x0c:bx - gap] = fv; canvas[y0c:y1, bx + side + gap:x1] = fv
    files = 'abcdefgh'[::-1] if flip else 'abcdefgh'; ranks = '12345678' if flip else '87654321'
    cr = rng.random()
    fn = SERIF[int(rng.integers(len(SERIF)))] if pr and rng.random() < 0.6 else SANS[int(rng.integers(len(SANS)))]
    if cr < (0.5 if pr else 0.2):       # outside the board
        f = font(fn, max(8, int(s0 * rng.uniform(0.22, 0.42)))); ink = (0.0 if bg > 0.5 else 1.0) if fr < s0 * 0.2 else (1.0 if canvas[max(0, by - 2), bx] < 0.5 else 0.0)
        off = max(3, fr // 2 if fr >= s0 * 0.2 else fr + int(s0 * 0.25))
        for i in range(8):
            _text(canvas, (bx - off, by + i * s0 + s0 // 2), ranks[i], f, ink, 0.9, 'mc')
            _text(canvas, (bx + i * s0 + s0 // 2, by + side + off), files[i], f, ink, 0.9, 'mc')
    elif cr < (0.5 if pr else 0.72):    # inside the squares, in a corner
        f = font(fn, max(7, int(s0 * rng.uniform(0.17, 0.28)))); al = float(rng.uniform(0.6, 1.0)); p = max(1, int(s0 * 0.05))
        right = rng.random() < 0.5; fleft = rng.random() < 0.5
        for i in range(8):
            c = 7 if right else 0
            v = lt if (i + c) % 2 == 1 else dk
            _text(canvas, (bx + c * s0 + (s0 - p if right else p), by + i * s0 + p), ranks[i], f, v, al, 'r' if right else 'l')
            v = lt if (7 + i) % 2 == 1 else dk
            _text(canvas, (bx + i * s0 + (p if fleft else s0 - p), by + side - p), files[i], f, v, al, ('l' if fleft else 'r') + 'b')
    # the pieces
    scale = float(rng.uniform(0.74, 1.08)); dy0 = float(rng.uniform(-0.03, 0.05)); ps = max(8, int(round(s0 * scale)))   # up to a little over the square, as this app draws its own pieces (1.06)
    small = {}
    for k, (L, A) in pieces.items():
        pm = Image.fromarray(np.clip(L * A * 255 + 0.5, 0, 255).astype(np.uint8)).resize((ps, ps), Image.LANCZOS)
        am = Image.fromarray(np.clip(A * 255 + 0.5, 0, 255).astype(np.uint8)).resize((ps, ps), Image.LANCZOS)
        small[k] = (np.asarray(pm, np.float32) / 255, np.asarray(am, np.float32) / 255)
    if pr:   # print has two inks: the greys of a screen set are pushed to black and white
        small = {k: (np.clip((P_ / np.maximum(A_, 1e-3) - 0.5) * 3 + 0.5, 0, 1) * A_, A_) for k, (P_, A_) in small.items()}
    for r in range(8):
        for c in range(8):
            v = int(grid[r, c])
            if not v: continue
            ch = CLASSES[v]; key = ('w' if ch.isupper() else 'b') + ch.upper()
            pm, am = small[key]
            x = bx + c * s0 + (s0 - ps) // 2 + int(round(rng.normal(0, 0.012) * s0)); y = by + r * s0 + (s0 - ps) // 2 + int(round((dy0 + rng.normal(0, 0.012)) * s0))
            x0, y0 = max(0, x), max(0, y); x1, y1 = min(W, x + ps), min(H, y + ps)
            if x1 <= x0 or y1 <= y0: continue
            a = am[y0 - y:y1 - y, x0 - x:x1 - x]
            canvas[y0:y1, x0:x1] = canvas[y0:y1, x0:x1] * (1 - a) + pm[y0 - y:y1 - y, x0 - x:x1 - x]
    # what an app paints over the pieces
    if not pr:
        if rng.random() < 0.14:      # dots on the squares a piece can go to, rings on those it can take on
            v = float(rng.uniform(0.0, 0.2)); al = float(rng.uniform(0.12, 0.3)); rad = s0 * float(rng.uniform(0.13, 0.19))
            for _ in range(int(rng.integers(2, 14))):
                r, c = int(rng.integers(8)), int(rng.integers(8))
                if grid[r, c]:
                    m = _mask((s0, s0), lambda d, k: d.ellipse([k * s0 * 0.03, k * s0 * 0.03, k * s0 * 0.97, k * s0 * 0.97], outline=255, width=max(1, int(k * s0 * 0.09))))
                else:
                    m = _mask((s0, s0), lambda d, k: d.ellipse([k * (s0 / 2 - rad), k * (s0 / 2 - rad), k * (s0 / 2 + rad), k * (s0 / 2 + rad)], fill=255))
                _blend(canvas, m, v, al, bx + c * s0, by + r * s0)
        if rng.random() < 0.2:       # arrows
            for _ in range(int(rng.integers(1, 4))):
                col = lum([(255, 170, 0), (21, 120, 27), (136, 32, 32), (0, 48, 136), (230, 143, 0), (159, 207, 63), (72, 193, 249)][int(rng.integers(7))]); al = float(rng.uniform(0.55, 0.9))
                r0, c0, r1, c1 = [int(v) for v in rng.integers(0, 8, 4)]
                if (r0, c0) == (r1, c1): continue
                wd = s0 * float(rng.uniform(0.12, 0.24)); hd = wd * float(rng.uniform(1.6, 2.4))
                p0 = (bx + c0 * s0 + s0 / 2, by + r0 * s0 + s0 / 2); p1 = (bx + c1 * s0 + s0 / 2, by + r1 * s0 + s0 / 2)
                def arrow(d, k, p0=p0, p1=p1, wd=wd, hd=hd):
                    ang = math.atan2(p1[1] - p0[1], p1[0] - p0[0]); ln = math.hypot(p1[0] - p0[0], p1[1] - p0[1])
                    ux, uy = math.cos(ang), math.sin(ang); st = (p0[0] + ux * s0 * 0.3, p0[1] + uy * s0 * 0.3); en = (p0[0] + ux * (ln - hd), p0[1] + uy * (ln - hd))
                    d.line([st[0] * k, st[1] * k, en[0] * k, en[1] * k], fill=255, width=max(1, int(wd * k)))
                    d.polygon([(p1[0] * k, p1[1] * k), ((en[0] - uy * hd * 0.75) * k, (en[1] + ux * hd * 0.75) * k), ((en[0] + uy * hd * 0.75) * k, (en[1] - ux * hd * 0.75) * k)], fill=255)
                _blend(canvas, _mask((W, H), arrow), col, al)
        if rng.random() < 0.08:      # a ring drawn round a square
            col = lum([(21, 120, 27), (136, 32, 32), (255, 170, 0)][int(rng.integers(3))]); r, c = int(rng.integers(8)), int(rng.integers(8))
            m = _mask((s0, s0), lambda d, k: d.ellipse([k * s0 * 0.04, k * s0 * 0.04, k * s0 * 0.96, k * s0 * 0.96], outline=255, width=max(1, int(k * s0 * 0.07))))
            _blend(canvas, m, col, float(rng.uniform(0.6, 0.9)), bx + c * s0, by + r * s0)
        if rng.random() < 0.10:      # the round badge a review puts on the corner of a square
            col = lum([(38, 194, 163), (92, 139, 176), (150, 188, 75), (247, 198, 49), (229, 143, 42), (202, 52, 49), (129, 182, 76)][int(rng.integers(7))])
            r, c = int(rng.integers(8)), int(rng.integers(8)); rad = s0 * float(rng.uniform(0.15, 0.22)); cx = bx + (c + 1) * s0 - rad * float(rng.uniform(0.3, 1.0)); cy = by + r * s0 + rad * float(rng.uniform(0.3, 1.0))
            m = _mask((W, H), lambda d, k: d.ellipse([(cx - rad) * k, (cy - rad) * k, (cx + rad) * k, (cy + rad) * k], fill=255))
            _blend(canvas, m, col, 1.0)
            _text(canvas, (cx, cy), ['!', '!!', '?', '??', '?!', '!?', '*'][int(rng.integers(7))], font(SANS[0], max(6, int(rad * 1.3))), 1.0, 1.0, 'mc')
    return np.clip(canvas, 0, 1), (bx, by, side)

# ───────────────────────────── what the camera or the screenshot does ─────────────────────────────
def _solve_h(src, dst):
    """The eight numbers PIL wants: for a point of the new picture, where it comes from in the old (src and dst: four points each)."""
    A = []; B = []
    for (xs, ys), (xd, yd) in zip(src, dst):
        A.append([xd, yd, 1, 0, 0, 0, -xs * xd, -xs * yd]); B.append(xs)
        A.append([0, 0, 0, xd, yd, 1, -ys * xd, -ys * yd]); B.append(ys)
    return np.linalg.solve(np.asarray(A, np.float64), np.asarray(B, np.float64))

def _noise(rng, h, w, ay, ax):
    """Chance greys that change every ay points down and every ax points across, stretched smooth: (h, w), about -2..2."""
    ay, ax = max(1.0, ay), max(1.0, ax); g = rng.normal(0, 1, (int(h / ay) + 4, int(w / ax) + 4)).astype(np.float32)
    big = np.asarray(Image.fromarray(g).resize((int(g.shape[1] * ax), int(g.shape[0] * ay)), Image.BICUBIC), np.float32); y, x = int(rng.uniform(0, 1.5 * ay)), int(rng.uniform(0, 1.5 * ax))
    return big[y:y + h, x:x + w]

def _stuff(rng, side, s0):
    """What the squares of a board are made of, as greys round 0 (spread 1): grained wood, stone, brushed or shaded metal, leather. Most often every square is cut from another place."""
    U = lambda a, b: float(rng.uniform(a, b)); B = side + 2 * s0; what = rng.random()
    if what < 0.55:      # wood: irregular lines of three widths that run long, and short dark pores
        run = U(2.0, 12.0) * s0; t = 0.45 * _noise(rng, B, B, s0 / U(12, 24), run) + 0.6 * _noise(rng, B, B, s0 / U(4, 10), run * 0.8) + 0.55 * _noise(rng, B, B, s0 / U(1.2, 3.5), run * 0.6)
        if rng.random() < 0.5: t = t + U(0.5, 1.6) * np.minimum(0, _noise(rng, B, B, s0 / U(14, 26), s0 / U(1.0, 3.0)) + U(0.8, 1.6))
    elif what < 0.8:     # stone, leather, paper: the same in every direction, from slow to fine; veins in some
        a = s0 * U(0.15, 1.2); t = sum(0.62 ** k * _noise(rng, B, B, a / 2 ** k, a / 2 ** k) for k in range(4))
        if rng.random() < 0.4: v = _noise(rng, B, B, s0 * U(0.5, 1.4), s0 * U(0.5, 1.4)); t = t * 0.6 + U(-1.6, 1.6) * np.clip(1 - np.abs(v) * U(3, 9), 0, 1)
    elif what < 0.92:    # each square shaded from one side to the other, or from its middle
        y, x = np.mgrid[0:B, 0:B].astype(np.float32); y = (y % s0) / s0 - 0.5; x = (x % s0) / s0 - 0.5; a = U(0, 2 * math.pi)
        t = (x * math.cos(a) + y * math.sin(a)) * 3 if rng.random() < 0.6 else (np.hypot(x, y) - 0.38) * U(-6, 6)
        board = t[:side, :side] + U(0, 0.3) * _noise(rng, side, side, s0 / U(4, 12), s0 / U(4, 12)); return np.clip((board - board.mean()) / (board.std() + 1e-6), -2.6, 2.6)
    else: a = s0 / U(4, 26); t = _noise(rng, B, B, a, a * U(1, 3))
    t = np.clip((t - t.mean()) / (t.std() + 1e-6), -2.6, 2.6)
    other = t.T if rng.random() < 0.35 else t                     # the dark squares' grain across the light ones'
    if rng.random() < 0.5: t = t.T; other = other.T
    if rng.random() < 0.25 and other is t: return t[:side, :side]     # one plate for the whole board
    out = np.empty((side, side), np.float32); at = rng.integers(0, B - s0, (8, 8, 2))
    for r in range(8):
        for c in range(8): y, x = at[r, c]; out[r * s0:(r + 1) * s0, c * s0:(c + 1) * s0] = (other if (r + c) % 2 else t)[y:y + s0, x:x + s0]
    return out

def _field(rng, shape, n, lo, hi):
    """A slow change across a picture: an n x n grid of chance values between lo and hi, stretched smooth."""
    small = rng.uniform(lo, hi, (n, n)).astype(np.float32)
    return np.asarray(Image.fromarray(small).resize((shape[1], shape[0]), Image.BICUBIC), np.float32)

def _jpeg(a, q):
    buf = io.BytesIO(); Image.fromarray(np.clip(a * 255 + 0.5, 0, 255).astype(np.uint8)).save(buf, 'JPEG', quality=int(q)); buf.seek(0)
    return np.asarray(Image.open(buf).convert('L'), np.float32) / 255

def capture(rng, canvas, rect, kind, big=False):
    """canvas: a board with its surroundings (float 0..1). Returns the picture as uint8 (H, W) and the board's four corners in it
    (TL, TR, BR, BL, float). big: sizes as a phone gives them (for the measured set); otherwise small, to make many quickly."""
    bx, by, side = rect
    H, W = canvas.shape
    lo, hi = (300, 1000) if big else (208, 500)
    if kind == 'shot':
        Lb = float(rng.uniform(lo, hi)); pj = 0.0; rot = 0.0
        if rng.random() < 0.25 and not big: Lb = float(side)
    elif kind == 'photo':
        Lb = float(rng.uniform(lo, hi * 0.9)); pj = float(rng.uniform(0.008, 0.075)); rot = float(rng.normal(0, 3.0)) if rng.random() < 0.85 else float(rng.uniform(-14, 14))
    else:
        Lb = float(rng.uniform(lo, hi * 0.9)); pj = float(rng.uniform(0.004, 0.045)); rot = float(rng.normal(0, 2.0)) if rng.random() < 0.85 else float(rng.uniform(-9, 9))
    k = Lb / side
    q = np.array([[0, 0], [Lb, 0], [Lb, Lb], [0, Lb]], np.float64)
    if pj > 0:
        q += rng.normal(0, pj * Lb, (4, 2))
        if rng.random() < 0.6:   # the camera stands lower or higher or to a side: one whole edge is shorter
            e = int(rng.integers(4)); sh = float(rng.uniform(0.0, 0.16)) * Lb; a, b = e, (e + 1) % 4
            v = q[b] - q[a]; v /= max(np.hypot(*v), 1e-6); q[a] += v * sh; q[b] -= v * sh
        t = math.radians(rot); R = np.array([[math.cos(t), -math.sin(t)], [math.sin(t), math.cos(t)]]); c0 = q.mean(0); q = (q - c0) @ R.T + c0
    mlo, mhi = (0.25, 1.4)
    m = [float(rng.uniform(mlo, mhi)) * Lb / 8 for _ in range(4)]
    q -= q.min(0); q += [m[0], m[1]]
    W2, H2 = int(q[:, 0].max() + m[2]), int(q[:, 1].max() + m[3])
    src = [(bx, by), (bx + side, by), (bx + side, by + side), (bx, by + side)]
    im = Image.fromarray(np.clip(canvas * 255 + 0.5, 0, 255).astype(np.uint8))
    if kind == 'shot' and abs(k - 1) < 1e-9:
        ox, oy = int(round(q[0, 0])) - bx, int(round(q[0, 1])) - by
        out = Image.new('L', (W2, H2), int(canvas[0, 0] * 255)); out.paste(im, (ox, oy))
        q = np.array([[bx + ox, by + oy], [bx + side + ox, by + oy], [bx + side + ox, by + side + oy], [bx + ox, by + side + oy]], np.float64)
    else:
        if k < 0.8: im = im.filter(ImageFilter.GaussianBlur(0.42 / k - 0.25))
        co = _solve_h(src, [tuple(p) for p in q])
        out = im.transform((W2, H2), Image.PERSPECTIVE, tuple(co), Image.BICUBIC, fillcolor=int(canvas[0, 0] * 255))
    # the troubles
    if kind == 'shot':
        if rng.random() < 0.15: out = out.filter(ImageFilter.GaussianBlur(float(rng.uniform(0.3, 0.9))))
        a = np.asarray(out, np.float32) / 255
        if rng.random() < 0.08: a = a * float(rng.uniform(0.55, 0.9))          # a dimmed screen, a night filter
        if rng.random() < 0.4: a = _jpeg(a, rng.uniform(35, 95))
    else:
        ph = kind == 'photo'
        r = rng.random()
        if r < 0.75: out = out.filter(ImageFilter.GaussianBlur(float(rng.uniform(0.3, max(0.7, (0.0062 if ph else 0.0045) * Lb)))))   # at most a twentieth of a square
        a = np.asarray(out, np.float32) / 255
        yy, xx = np.mgrid[0:H2, 0:W2].astype(np.float32)
        if rng.random() < 0.15:   # the hand moved
            n = int(rng.integers(2, 6)); t = float(rng.uniform(0, math.pi)); acc = np.zeros_like(a)
            for i in range(n):
                acc += np.roll(np.roll(a, int(round(math.sin(t) * (i - n / 2))), 0), int(round(math.cos(t) * (i - n / 2))), 1)
            a = acc / n
        if ph:
            b0 = float(rng.uniform(0.0, 0.14)); a = b0 + (1 - b0) * a           # a screen's black is not black
            if rng.random() < 0.4:    # stripes where the camera's grid meets the screen's
                for _ in range(int(rng.integers(1, 3))):
                    per = float(rng.uniform(2.3, 9.0)); t = float(rng.uniform(0, math.pi)); amp = float(rng.uniform(0.02, 0.13))
                    wave = np.sin((xx * math.cos(t) + yy * math.sin(t)) * (2 * math.pi / per) + float(rng.uniform(0, 6.28)))
                    if rng.random() < 0.5: wave = wave * (0.5 + 0.5 * np.sin((xx * math.cos(t + 1.1) + yy * math.sin(t + 1.1)) * (2 * math.pi / float(rng.uniform(25, 90)))))
                    a = a * (1 + amp * wave)
            if rng.random() < 0.4:    # glare: a lamp or a window on the glass
                for _ in range(int(rng.integers(1, 3))):
                    cx, cy = float(rng.uniform(0, W2)), float(rng.uniform(0, H2)); sg = float(rng.uniform(0.12, 0.5)) * Lb; al = float(rng.uniform(0.15, 0.7))
                    g = al * np.exp(-((xx - cx) ** 2 + (yy - cy) ** 2) / (2 * sg * sg)); a = a * (1 - g) + g
            if rng.random() < 0.15:   # a bright shape mirrored in it
                pts = [(float(rng.uniform(0, W2)), float(rng.uniform(0, H2))) for _ in range(4)]
                msk = np.asarray(Image.fromarray((_mask((W2, H2), lambda d, k_: d.polygon([(x * k_, y * k_) for x, y in pts], fill=255), 1) * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(float(rng.uniform(2, 14)))), np.float32) / 255
                al = float(rng.uniform(0.1, 0.4)); a = a * (1 - al * msk) + al * msk
            if rng.random() < 0.2:    # a dark room: the screen glows into what is round it
                a = a + float(rng.uniform(0.05, 0.2)) * (np.asarray(Image.fromarray(np.clip(a * 255, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(Lb / 14.0)), np.float32) / 255)
        else:
            a = a * _field(rng, a.shape, 4, 0.62, 1.0) if rng.random() < 0.7 else a   # the shadow of a hand, the bend of a page
            b0 = float(rng.uniform(0.0, 0.2)); a = b0 + (1 - b0) * a              # ink is grey in a photo
            a = a * float(rng.uniform(0.75, 1.0))
        a = np.clip(a, 0, None) ** float(rng.uniform(0.6, 1.7)) * float(rng.uniform(0.5, 1.25))
        if rng.random() < 0.5: a = a * (1 - float(rng.uniform(0, 0.45)) * (((xx - W2 / 2) / W2) ** 2 + ((yy - H2 / 2) / H2) ** 2) * 2)   # darker corners
        if rng.random() < 0.13:   # a finger at the edge
            e = int(rng.integers(4)); ln = float(rng.uniform(0.25, 0.9)) * Lb; wd = float(rng.uniform(0.09, 0.2)) * Lb
            pos = float(rng.uniform(0.1, 0.9)); reach = float(rng.uniform(0.2, 0.75)) * Lb / 8
            if e == 0: cx, cy, ang = q[:, 0].min() + pos * Lb, q[:, 1].min() + reach - ln / 2, 0.0
            elif e == 1: cx, cy, ang = q[:, 0].max() - reach + ln / 2, q[:, 1].min() + pos * Lb, 90.0
            elif e == 2: cx, cy, ang = q[:, 0].min() + pos * Lb, q[:, 1].max() - reach + ln / 2, 0.0
            else: cx, cy, ang = q[:, 0].min() + reach - ln / 2, q[:, 1].min() + pos * Lb, 90.0
            ang += float(rng.normal(0, 15)); t = math.radians(ang)
            dx, dy = xx - cx, yy - cy; u = dx * math.cos(t) + dy * math.sin(t); v = -dx * math.sin(t) + dy * math.cos(t)
            d = (u / (wd / 2)) ** 2 + (v / (ln / 2)) ** 2
            msk = np.clip((1.0 - d) * 6, 0, 1); tone = float(rng.uniform(0.35, 0.8)) * (1 - 0.25 * np.clip(d, 0, 1))
            a = a * (1 - msk) + tone * msk
        a = a + rng.normal(0, float(rng.uniform(0.004, 0.035)), a.shape).astype(np.float32)
        if rng.random() < 0.6: a = _jpeg(np.clip(a, 0, 1), rng.uniform(45, 95))
    return np.clip(a * 255 + 0.5, 0, 255).astype(np.uint8), q

class Maker:
    """Makes pictures from a seed. sets: the PieceSets to draw with; positions: placements of real games (or none)."""
    def __init__(self, sets, positions=None, kinds=('shot', 'photo', 'print'), weights=(0.4, 0.4, 0.2)):
        self.sets, self.positions, self.kinds, self.weights = sets, positions or [], kinds, weights
        w = np.array([2.0 if s.kind == 'full' else 1.0 for s in sets])      # a maker's set of twelve is taken twice as often as an icon set or a font
        own = np.array([s.kind == 'drawn' for s in sets])
        if own.any() and not own.all(): w[own] = w[~own].sum() * 0.8 / own.sum()     # and of nine pictures four show pieces draw.py made itself
        self.setw = w / w.sum(); self.look = None; made = [s for s in sets if s.kind != 'drawn']
        for s in made: s.peers = [q for q in made if q is not s] if len(made) > 6 else None      # with the few sets kept for measuring nothing is mixed

    def picture(self, rng, kind=None, big=False, ps=None):
        kind = kind or self.kinds[int(rng.choice(len(self.kinds), p=self.weights))]
        if ps is None and self.look is not None: ps, pieces = self.look; self.look = None      # a set in one look serves two pictures: drawing it is a third of the work
        else:
            own = ps is None; ps = ps or self.sets[int(rng.choice(len(self.sets), p=self.setw))]; pieces = styled(ps, rng)
            if own: self.look = (ps, pieces)
        grid, flip = random_grid(rng, self.positions)
        s0 = int(rng.choice([64, 72, 80, 96])) if big else int(rng.choice([40, 48, 56, 64]))
        canvas, rect = compose(rng, grid, flip, pieces, kind, s0)
        pic, q = capture(rng, canvas, rect, kind, big)
        return dict(pic=pic, corners=q, grid=grid, flip=flip, kind=kind, set=ps.id)

    def squares(self, rng, kind=None, ps=None):
        """One picture's 64 cut squares as bytes and their answers; the corners are the true ones moved as a finger or the finder would."""
        p = self.picture(rng, kind, False, ps)
        side = float(np.hypot(*(p['corners'][1] - p['corners'][0])))
        r = rng.random()
        jit = rng.normal(0, 0.003 * side, (4, 2)) if r < 0.5 else (rng.normal(0, 0.008 * side, (4, 2)) if r < 0.9 else rng.uniform(-0.025 * side, 0.025 * side, (4, 2)))
        x = cut(levels(rectify(p['pic'].astype(np.float32), p['corners'] + jit)))
        return to_u8(x), p['grid'].reshape(64).astype(np.uint8), p

def _positions(work):
    with open(os.path.join(work, 'positions.json')) as fh:
        return json.load(fh)

def main(argv):
    if len(argv) < 2 or argv[1] not in ('sheet', 'test'):
        print(__doc__ or 'usage: make.py sheet|test ...'); return 2
    work = argv[2]
    if argv[1] == 'sheet':
        out = argv[3]; kind = argv[4] if len(argv) > 4 and argv[4] != '-' else None; role = argv[5] if len(argv) > 5 else 'train'; seed = int(argv[6]) if len(argv) > 6 else 1
        sets = load_sets(work, roles=role.split(',')); mk = Maker(sets, _positions(work)['train'])
        rng = np.random.default_rng(seed); tiles = []
        for i in range(12):
            x, y, p = mk.squares(rng, kind)
            rec = Image.fromarray(np.clip((levels(rectify(p['pic'].astype(np.float32), p['corners'])) + 0.2) / 1.4 * 255, 0, 255).astype(np.uint8))
            pic = Image.fromarray(p['pic']); pic.thumbnail((264, 264))
            t = Image.new('L', (540, 290), 40); t.paste(pic, (2, 2)); t.paste(rec, (272, 2))
            ImageDraw.Draw(t).text((4, 270), p['kind'] + '  ' + p['set'] + ('  black below' if p['flip'] else ''), fill=255, font=font(SANS[1], 12)); tiles.append(t)
        sheet = Image.new('L', (540 * 3, 290 * 4), 0)
        for i, t in enumerate(tiles): sheet.paste(t, ((i % 3) * 540, (i // 3) * 290))
        sheet.save(out); print('sheet: ' + out); return 0
    outdir = argv[3]; n = int(argv[4]); seed = int(argv[5]) if len(argv) > 5 else 20261224
    role = argv[6] if len(argv) > 6 else 'test'
    os.makedirs(outdir, exist_ok=True)
    sets = load_sets(work, roles=role.split(',')); pos = _positions(work)['test']
    mk = Maker(sets, pos); rng = np.random.default_rng(seed); index = []
    for kind in ('shot', 'photo', 'print'):
        for i in range(n):
            ps = sets[i % len(sets)]
            grid, flip = None, None
            # a measured picture always shows a real position of a game kept apart
            pl = pos[int(rng.integers(len(pos)))]
            g = np.zeros((8, 8), np.int64)
            for rr, row in enumerate(pl.split('/')):
                c = 0
                for ch in row:
                    if ch.isdigit(): c += int(ch)
                    else: g[rr, c] = CLASSES.index(ch); c += 1
            flip = bool(rng.random() < 0.5)
            if flip: g = g[::-1, ::-1].copy()
            canvas, rect = compose(rng, g, flip, styled(ps, rng, plain=True), kind, int(rng.choice([64, 72, 80, 96])))
            pic, q = capture(rng, canvas, rect, kind, True)
            name = '%s-%04d' % (kind, i)
            h, w = pic.shape
            if max(h, w) > 1280:      # the app draws a picture no larger than 1280 on its long side before it reads it
                k = 1280.0 / max(h, w); pic = np.asarray(Image.fromarray(pic).resize((int(round(w * k)), int(round(h * k))), Image.BILINEAR, reducing_gap=2.0)); q = q * k
                h, w = pic.shape
            with open(os.path.join(outdir, name + '.gray'), 'wb') as fh:
                fh.write(np.array([w, h], np.uint32).tobytes()); fh.write(pic.tobytes())
            index.append(dict(name=name, kind=kind, set=ps.id, w=w, h=h, corners=[[round(float(v), 2) for v in p] for p in q], flip=flip,
                              truth=''.join(CLASSES[int(v)] if v else '.' for v in g.reshape(64))))
    with open(os.path.join(outdir, 'index.json'), 'w') as fh:
        json.dump(dict(seed=seed, role=role, sets=[s.id for s in sets], pictures=index), fh)
    print('test: %d pictures in %s (sets: %s)' % (len(index), outdir, ', '.join(s.id for s in sets)))
    return 0

if __name__ == '__main__':
    sys.exit(main(sys.argv))
