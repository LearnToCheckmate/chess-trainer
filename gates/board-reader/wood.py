#!/usr/bin/env python3
# gates/board-reader/wood.py - SC6 (batch 18, B18). PICTURES OF REAL BOARDS WITH TURNED PIECES, MADE HERE: the trial at reading wooden boards on the phone.
#
#   python3 -I gates/board-reader/wood.py sheet <out.png> [seed] [work]      twelve pictures on one sheet, to look at
#   OMP_NUM_THREADS=1 OPENBLAS_NUM_THREADS=1 python3 -I gates/board-reader/wood.py train <work> [--name w1] [--rounds N]      trains the network that names a square
#                                                                            of a real board, on such pictures alone, as train.py does the other
#   python3 -I gates/board-reader/wood.py greys <clone of the angled photos> <clone of those from above> <folder>      the photos of real-photos.json as raw grey, as the app would
#                                                                            take them (no longer than 1280); the clones at the commits named there
#   python3 -I gates/board-reader/wood.py measure <state.npz> <folder> [<out.json>]      reads them with the corners the reader's own finder gave (real-photos.json) and says how
#                                                                            many squares are right and which are not
#
# No maker's model, texture or photo is read. Each picture gets a new set: turned profiles in the proportions of Staunton pieces, every measure moved by lot (heights, feet, stems, rings,
# heads), a knight whose head is a silhouette of draw.py given a thickness; woods and paints as greys with a grain; a board with its frame and its table; one or two lights with their
# shadows; a camera held where a player or somebody beside him holds a phone. wood.c draws it. What the camera does to a picture (soft focus, a hand's shake, noise, a dim room, JPEG) is
# added after. The pictures are grey, as the reader's are.
import os, sys, io, math, json, ctypes, subprocess, hashlib
import numpy as np
from PIL import Image, ImageFilter, ImageDraw, ImageFont
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import draw, make, train
NZ, TW, TH = 256, 64, 96
F = ctypes.c_float
class Piece(ctypes.Structure): _fields_ = [('x', F), ('y', F), ('turn', F), ('H', F), ('rmax', F), ('shade', F), ('gloss', F), ('z0', F), ('kind', ctypes.c_int), ('R', F * NZ), ('p', F * 8), ('T', F * (TH * TW))]
class Camera(ctypes.Structure): _fields_ = [('o', F * 3), ('x', F * 3), ('y', F * 3), ('z', F * 3), ('f', F), ('cx', F), ('cy', F), ('w', ctypes.c_int), ('h', ctypes.c_int)]
class Lamp(ctypes.Structure): _fields_ = [('d', F * 3), ('power', F), ('soft', F)]
class Ground(ctypes.Structure): _fields_ = [('tex', ctypes.c_void_p), ('n', ctypes.c_int), ('x0', F), ('size', F)]
LIB = None
def lib(folder=None):
    global LIB
    if LIB is None:
        import tempfile
        src = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'wood.c'); so = os.path.join(folder or tempfile.mkdtemp(), 'wood-%s.so' % hashlib.md5(open(src, 'rb').read()).hexdigest()[:12])
        if not os.path.exists(so): subprocess.run(['gcc', '-O3', '-march=native', '-ffast-math', '-shared', '-fPIC', '-w', '-o', so + '.tmp', src, '-lm'], check=True); os.replace(so + '.tmp', so)
        LIB = ctypes.CDLL(so)
        for i, c in enumerate((Piece, Camera, Lamp, Ground)): assert LIB.sizes(i) == ctypes.sizeof(c), 'wood.c and wood.py do not agree on ' + c.__name__
    return LIB

# ── the pieces: (height, radius) points, heights from 0 to 1 of the piece, radii in squares ──
def profile(pts, soft=1):
    z = np.array([p[0] for p in pts], float); r = np.array([p[1] for p in pts], float); t = np.linspace(0, 1, NZ); R = np.interp(t, z, r)
    for _ in range(soft): R[1:-1] = (R[:-2] + 2 * R[1:-1] + R[2:]) / 4
    return R.astype(np.float32)

def foot(b, k, u):
    """The turned foot every piece stands on, up to where its stem begins: b its radius, k how high the foot is (of the piece's height), u numbers by lot shared by the set."""
    return [(0, b * 0.97), (0.012, b), (0.10 * k + 0.012, b), (0.17 * k + 0.012, b * u['f1']), (0.26 * k + 0.012, b * u['f2']), (0.30 * k + 0.012, b * (u['f2'] + 0.07 * u['ring'])), (0.38 * k + 0.012, b * (u['f2'] + 0.05 * u['ring'])),
            (0.44 * k + 0.012, b * u['f2'] * 0.93), (0.70 * k + 0.012, b * u['f3'])]

class Set:
    """One set of turned pieces, its measures by lot."""
    def __init__(self, rng):
        U = rng.uniform; self.hk = U(1.42, 1.98); self.b = U(0.30, 0.43); s = self
        s.u = dict(f1=U(0.84, 0.97), f2=U(0.62, 0.84), f3=U(0.42, 0.6), ring=float(rng.random() < 0.7)); s.stem = U(0.27, 0.42); s.collar = U(0.48, 0.68); s.kinds = {}
        wide = {1: U(0.66, 0.84), 2: U(0.82, 0.98), 3: U(0.80, 0.94), 4: U(0.84, 1.0), 5: U(0.93, 1.0), 6: 1.0}
        tall = {1: U(0.48, 0.60), 2: U(0.66, 0.80), 3: U(0.68, 0.82), 4: U(0.55, 0.68), 5: U(0.84, 0.95), 6: 1.0}
        for k in range(1, 7): s.kinds[k] = s.make(k, rng, s.hk * tall[k], s.b * wide[k])
        s.white, s.black = U(0.62, 0.95), U(0.03, 0.16) if rng.random() < 0.6 else U(0.14, 0.30); s.gloss = U(0.02, 0.5) if rng.random() < 0.7 else 0.0

    def rings(self, z, r, rng):
        """One to three rings under a head, from z on: points and where they end."""
        n = int(rng.integers(1, 4)); out = []; h = float(rng.uniform(0.016, 0.03))
        for i in range(n): out += [(z, r * 0.62), (z + 0.004, r * (1 - 0.16 * i)), (z + h, r * (1 - 0.16 * i)), (z + h + 0.004, r * 0.62)]; z += h + 0.012
        return out, z

    def make(self, kind, rng, H, b):
        U = rng.uniform; p = np.zeros(8, np.float32); T = np.zeros((TH, TW), np.float32); k = min(0.62, 0.42 / H); pts = foot(b, k, self.u); st = b * self.stem * U(0.92, 1.08)
        if kind == 1:
            rh = b * U(0.50, 0.66); zc = 1 - rh / H; ring, z = self.rings(max(0.5, zc - rh / H - U(0.05, 0.09)), b * self.collar * 1.05, rng); pts += [(ring[0][0] - 0.02, st)] + ring
            for a in np.linspace(-0.92, 1, 14): pts.append((max(z, zc + rh / H * a) if a < -0.5 else zc + rh / H * a, max(rh * math.sqrt(max(0, 1 - a * a)), 0.004 if a == 1 else st * 0.95)))
        elif kind == 3:
            ring, z = self.rings(U(0.55, 0.62), b * self.collar, rng); m = b * U(0.42, 0.54); top = 1 - U(0.07, 0.10); pts += [(ring[0][0] - 0.03, st)] + ring + [(z + 0.01, st * 0.9)]
            for a in np.linspace(0, 1, 12): pts.append((z + 0.015 + (top - z - 0.015) * a, max(m * (math.sin(math.pi * a ** 0.72) ** 0.8 if 0 < a < 1 else 0), st * 0.8 * (1 - a) + 0.02)))
            q = b * U(0.10, 0.17); pts += [(top + 0.008, q * 0.8), ((1 + top) / 2 + 0.004, q), (1, q * 0.3)]
            p[:4] = [H * (z + (top - z) * U(0.42, 0.6)), m * U(-0.25, 0.2), U(0.5, 1.3), H * U(0.012, 0.024) if rng.random() < 0.85 else 0]
        elif kind == 4:
            zc = U(0.66, 0.74); cup = b * U(0.66, 0.82); pts += [(0.45, b * self.u['f3'] * U(0.92, 1.12)), (zc - 0.03, b * self.u['f3'] * U(0.88, 1.05)), (zc, cup * 0.98), (zc + 0.05, cup * U(0.92, 1.0)), (zc + 0.07, cup * 0.92), (0.985, cup), (1, cup * 0.98)]
            p[:5] = [H * U(0.86, 0.91), cup * U(0.52, 0.68), int(rng.integers(4, 9)), U(0.22, 0.42), H * U(0.78, 0.84)]
        elif kind == 5:
            ring, z = self.rings(U(0.60, 0.67), b * self.collar, rng); rim = b * U(0.56, 0.72); zr = 1 - U(0.06, 0.09); pts += [(0.5, st)] + ring + [(z + 0.01, st * 0.95), ((z + zr) / 2, st + (rim - st) * U(0.25, 0.5)), (zr - 0.02, rim * 0.96), (zr, rim), (zr + 0.004, rim * 0.6), (zr + 0.02, b * 0.2)]
            q = b * U(0.09, 0.15); pts += [((zr + 1) / 2 + 0.01, q), (1, q * 0.3)]; p[:5] = [H * (zr - U(0.03, 0.06)), H * U(0.03, 0.06), int(rng.integers(7, 13)), 0, rim * U(0.45, 0.7)]
        elif kind == 6:
            ring, z = self.rings(U(0.57, 0.64), b * self.collar, rng); rim = b * U(0.50, 0.64); hc = U(0.10, 0.16); zr = 1 - hc - U(0.03, 0.05); pts += [(0.48, st)] + ring + [(z + 0.01, st * 0.95), ((z + zr) / 2, st + (rim - st) * U(0.35, 0.65)), (zr - 0.02, rim * 0.97), (zr, rim), (zr + 0.012, rim * 0.86), (1 - hc - 0.012, rim * 0.42), (1 - hc, 0.05 * H), (1, 0.05 * H)]
            w = H * U(0.012, 0.02); p[:5] = [H * (1 - hc), w, w * U(0.8, 1.3), H * hc * U(0.33, 0.46), H * hc * U(0.52, 0.66)]
            if rng.random() < 0.3:      # a king without a cross: a flat top, often with a hole in it (the plug that held the cross, or a design of plastic sets), or a small knob
                zr = 1 - U(0.02, 0.05); pts = [q for q in pts if q[0] < z + 0.012] + [((z + zr) / 2, st + (rim - st) * U(0.35, 0.65)), (zr - 0.02, rim * 0.97), (zr, rim)]
                if rng.random() < 0.7: pts += [(0.995, rim * U(0.86, 1.0)), (1, rim * U(0.6, 0.85))]; p[:5] = [2 * H, rim * U(0.18, 0.4), 1, 0, H * U(0.94, 0.985)]; p[7] = 4 if rng.random() < 0.7 else 0
                else: pts += [(zr + 0.004, rim * 0.6), (0.99, rim * 0.34), (1, rim * 0.12)]; p[0] = 2 * H
        elif kind == 2:
            z0 = min(0.42, 0.30 / H * U(0.85, 1.15)); pts = foot(b, z0 / 0.72, self.u)[:-1] + [(z0, b * self.u['f2'] * 0.9), (1, b * self.u['f2'] * 0.9)]
            S = draw.shapes(rng)['solid']['N']; ys, xs = np.nonzero(S > 0.5); y0, y1 = ys.min(), ys.max(); cutat = int(y0 + (y1 - y0) * U(0.74, 0.82)); head = S[y0:cutat]; hx = np.nonzero((head > 0.5).any(0))[0]; head = head[:, hx.min():hx.max() + 1]
            hw = b * U(0.86, 1.05); im = Image.fromarray((head * 255).astype(np.uint8)).resize((TW - 6, TH - 4), Image.BILINEAR); m = np.zeros((TH, TW), np.float32); m[4:, 3:TW - 3] = np.asarray(im, np.float32) / 255
            if rng.random() < 0.5: m = m[:, ::-1]
            d = np.zeros_like(m); e = Image.fromarray(((m > 0.5) * 255).astype(np.uint8))
            for _ in range(26): e = e.filter(ImageFilter.MinFilter(3)); d += np.asarray(e, np.float32) / 255
            most = b * U(0.34, 0.56); deep = U(9, 16); T = np.where(m > 0.5, most * np.sqrt(np.clip(1 - (1 - np.minimum((d + 0.6) / deep, 1)) ** 2, 0, 1)), 0).astype(np.float32); T = T * np.linspace(U(0.55, 0.8), 1.0, TH, dtype=np.float32)[:, None]; p[:2] = [H * z0, hw]
        pts = sorted(pts, key=lambda t: t[0]); R = profile(pts, int(rng.integers(1, 3)))
        rmax = float(max(R.max(), p[3] if kind == 6 else 0, math.hypot(p[1], T.max()) if kind == 2 else 0)) + 0.01
        return H, rmax, R, p, T

    def put(self, code, x, y, turn, rng, z0=0.0):
        k = (code - 1) % 6 + 1; H, rmax, R, p, T = self.kinds[k]; q = Piece(); q.x, q.y, q.turn, q.H, q.rmax, q.z0, q.kind = x, y, turn, H, rmax, z0, int(p[7]) or k; q.shade = (self.white if code < 7 else self.black) * float(rng.uniform(0.94, 1.06)); q.gloss = self.gloss
        q.R[:] = R.tolist(); q.p[:] = p.tolist(); ctypes.memmove(q.T, np.ascontiguousarray(T).ctypes.data, T.nbytes); return q

# ── the board, its frame and the table: one grey picture of 14 x 14 squares, the board's near left corner at (3, 3) ──
SPAN, OFF, PX = 14.0, -3.0, 76
def noise(rng, h, w, a, b):
    """Soft noise about one spot in a (up and down) and b (across) points, mean 0, spread about 1."""
    g = rng.standard_normal((max(2, int(h / a) + 2), max(2, int(w / b) + 2))).astype(np.float32); return np.asarray(Image.fromarray(g).resize((w, h), Image.BICUBIC), np.float32)

def grain(rng, h, w, along, much):
    lines = noise(rng, h, w, 2.2, 170) * 0.6 + noise(rng, h, w, 7, 260) * 0.7; g = 1 + much * lines
    return g if along else g.T[:h, :w] if h == w else 1 + much * (noise(rng, h, w, 170, 2.2) * 0.6 + noise(rng, h, w, 260, 7) * 0.7)

def board(rng):
    N = int(SPAN * PX); U = rng.uniform; t = np.full((N, N), U(0.08, 0.85), np.float32); kind = rng.random()
    if kind < 0.4: t *= grain(rng, N, N, rng.random() < 0.5, U(0.05, 0.25))
    elif kind < 0.7: t *= 1 + U(0.03, 0.2) * noise(rng, N, N, U(3, 200), U(3, 200))
    elif kind < 0.8: a = int(U(20, 160)); t[(np.add.outer(np.arange(N) // a, np.arange(N) // a) % 2) == 0] *= U(0.5, 0.9)
    light, dark = U(0.52, 0.95), U(0.10, 0.46); dark = min(dark, light - 0.16); fr = U(0.15, 1.1); fs = U(0.05, 0.9) if rng.random() < 0.4 else (dark if rng.random() < 0.7 else light) * U(0.8, 1.15); o = int(-OFF * PX); e = o + 8 * PX; w = int(fr * PX)
    t[o - w:e + w, o - w:e + w] = fs * grain(rng, 2 * w + 8 * PX, 2 * w + 8 * PX, True, U(0, 0.18))
    much = U(0.0, 0.16) if rng.random() < 0.75 else 0.0; gl, gd = grain(rng, 8 * PX, 8 * PX, True, much), grain(rng, 8 * PX, 8 * PX, rng.random() < 0.7, much)
    side = rng.random() < 0.2                     # one in five is seen from the board's side: the near left square is a light one
    for r in range(8):
        for c in range(8):
            d = ((r + c) % 2 == 0) != side; j = 1 + U(-0.06, 0.06) * (much > 0); t[o + r * PX:o + (r + 1) * PX, o + c * PX:o + (c + 1) * PX] = (dark if d else light) * j * (gd if d else gl)[r * PX:(r + 1) * PX, c * PX:(c + 1) * PX]
    if rng.random() < 0.4: b = int(rng.integers(1, 5)); v = U(0.02, 0.9); t[o - b:o + b, o - b:e + b] = v; t[e - b:e + b, o - b:e + b] = v; t[o - b:e + b, o - b:o + b] = v; t[o - b:e + b, e - b:e + b] = v
    if rng.random() < 0.25:                       # worn: specks and scratches, mostly on the dark squares, where the paint has gone
        n = int(rng.integers(150, 1500)); yy, xx = rng.integers(o, e, n), rng.integers(o, e, n); v = U(0.6, 0.98)
        for y, x in zip(yy, xx):
            if t[y, x] < 0.5 or rng.random() < 0.3: a, b = (1, int(rng.integers(1, 9))) if rng.random() < 0.6 else (int(rng.integers(1, 4)), int(rng.integers(1, 4))); t[y:y + a, x:x + b] = v
    if rng.random() < 0.3:                        # a board that folds: the joint across its middle, a line or a strip of tape, now and then with a gap
        w2 = max(1, int(PX * (U(0.01, 0.05) if rng.random() < 0.6 else U(0.06, 0.2)) / 2)); m = o + 4 * PX; v = U(0.03, 0.35) if rng.random() < 0.8 else U(0.5, 0.95)
        if rng.random() < 0.7: t[m - w2:m + w2 + 1, o - w:e + w] = v
        else: t[o - w:e + w, m - w2:m + w2 + 1] = v
    if fr > 0.4 and rng.random() < 0.5:
        im = Image.fromarray(np.clip(t[::-1] * 200, 0, 255).astype(np.uint8)); dr = ImageDraw.Draw(im); f = make.font(make.SERIF[2] if rng.random() < 0.5 else make.SANS[0], int(PX * min(fr, 0.6) * 0.62)); ink = 235 if fs < 0.4 else 20
        for i in range(8): dr.text((o + (i + 0.5) * PX, N - o + w / 2), 'abcdefgh'[i], fill=ink, font=f, anchor='mm'); dr.text((o - w / 2, N - o - (i + 0.5) * PX), '12345678'[i], fill=ink, font=f, anchor='mm')
        t = np.asarray(im, np.float32)[::-1] / 200          # letters stand upright for whoever sits at the near side
    return np.clip(t, 0.01, 1.0).astype(np.float32)

def look(eye, at, roll, f, w, h, shift):
    z = np.array(at, float) - eye; z /= np.linalg.norm(z); x = np.cross(z, [0, 0, 1]); x /= np.linalg.norm(x); y = np.cross(z, x); c, s = math.cos(roll), math.sin(roll); x, y = c * x + s * y, -s * x + c * y
    return dict(o=np.array(eye, float), x=x, y=y, z=z, f=f, cx=w / 2 + shift[0], cy=h / 2 + shift[1], w=w, h=h)

def project(c, P):
    d = np.asarray(P, float) - c['o']; z = d @ c['z']; return np.stack([d @ c['x'] / z * c['f'] + c['cx'], d @ c['y'] / z * c['f'] + c['cy']], -1)

def scene(rng, grid, long=960, up=1.5, clock=None):
    """One picture of the position grid (8 x 8 answers as the picture shows them, the far row first): pic (uint8), corners (far left, far right, near right, near left), the camera."""
    U = rng.uniform; st = Set(rng); tex = board(rng); tall = rng.random() < 0.55; w, h = (int(long * 0.75), long) if tall else (long, int(long * 0.75)); W, H = int(w * up), int(h * up)
    el = math.radians(float(np.clip(rng.normal(47, 14), 20, 84)) if rng.random() < 0.88 else U(74, 89));      # a player's view, now and then one from straight above
    az = math.radians(float(np.clip(rng.normal(0, 13), -38, 38))); f = U(0.72, 1.25) * max(W, H)
    at = np.array([4 + U(-0.4, 0.4), 4 + U(-0.7, 0.4), 0]); d = np.array([math.cos(el) * math.sin(az), -math.cos(el) * math.cos(az), math.sin(el)]); roll = math.radians(rng.normal(0, 2.2)); C4 = np.array([[0, 8, 0], [8, 8, 0], [8, 0, 0], [0, 0, 0]], float)
    lo, hi = 6.0, 40.0; fill = U(0.62, 0.97)       # how far off the camera stands: until the board, with its pieces, fills that much of the picture
    for _ in range(18):
        m = (lo + hi) / 2; c = look(at + d * m, at, roll, f, W, H, (0, 0)); q = project(c, np.concatenate([C4, C4[:2] + [0, 0, 1.4]])); s = max((q[:, 0].max() - q[:, 0].min()) / W, (q[:, 1].max() - q[:, 1].min()) / H)
        if s > fill: lo = m
        else: hi = m
    c = look(at + d * hi, at, roll, f, W, H, (0, 0)); q = project(c, np.concatenate([C4, C4[:2] + [0, 0, 1.4]])); mid = (q.max(0) + q.min(0)) / 2; c['cx'] += (W / 2 - mid[0]) * 0.8; c['cy'] += (H / 2 - mid[1]) * 0.8
    jit = U(0.02, 0.13); P = []
    for r in range(8):
        for k in range(8):
            v = int(grid[r][k])
            if not v: continue
            x, y = k + 0.5 + float(np.clip(rng.normal(0, jit), -0.26, 0.26)), 7 - r + 0.5 + float(np.clip(rng.normal(0, jit), -0.26, 0.26)); P.append(st.put(v, x, y, float(U(0, 2 * math.pi)), rng))
    for _ in range(int(rng.integers(0, 7)) if rng.random() < 0.5 else 0):      # taken pieces beside the board
        P.append(st.put(int(rng.integers(1, 13)), float(U(-1.9, -0.9) if rng.random() < 0.5 else U(8.9, 9.9)), float(U(0, 8)), float(U(0, 6.28)), rng))
    A = (Piece * max(1, len(P)))(*P); cam = Camera(); cam.o[:], cam.x[:], cam.y[:], cam.z[:] = c['o'].tolist(), c['x'].tolist(), c['y'].tolist(), c['z'].tolist(); cam.f, cam.cx, cam.cy, cam.w, cam.h = c['f'], c['cx'], c['cy'], W, H
    g = Ground(); g.tex, g.n, g.x0, g.size = tex.ctypes.data, tex.shape[0], OFF, SPAN; nl = 1 + int(rng.random() < 0.45); lamps = (Lamp * nl)()
    for i in range(nl): a, e = U(0, 2 * math.pi), math.radians(U(22, 78)); lamps[i].d[:] = [math.cos(a) * math.cos(e), math.sin(a) * math.cos(e), math.sin(e)]; lamps[i].power = U(0.35, 1.0) / nl; lamps[i].soft = U(0.5, 5)
    out = np.empty((H, W), np.float32); hit = np.empty((H, W), np.int32)
    if lib().draw(ctypes.byref(cam), ctypes.byref(g), A, len(P), lamps, nl, F(U(0.3, 0.75)), out.ctypes.data_as(ctypes.c_void_p), hit.ctypes.data_as(ctypes.c_void_p)): raise MemoryError
    sky = hit == -2                                   # beyond the table: a wall out of focus
    if sky.any(): out[sky] = (U(0.05, 0.8) * (1 + 0.3 * noise(rng, H, W, 300, 260)))[sky]
    pic = camera(rng, out, w, h); return pic, project(c, C4) / up, c

def camera(rng, v, w, h):
    """What the phone's camera makes of it."""
    U = rng.uniform; im = Image.fromarray(v.astype(np.float32)).resize((w, h), Image.BOX if v.shape[1] >= 2 * w else Image.BILINEAR); a = np.asarray(im, np.float32)
    white = np.percentile(a, U(96, 99.7)); a = a / max(white, 0.05) * U(0.75, 1.1); a = np.clip(a, 0, 1.6); a = np.where(a > 0.9, 0.9 + (a - 0.9) * 0.35, a) ** U(0.5, 0.95)
    if rng.random() < 0.5: yy, xx = np.mgrid[0:h, 0:w].astype(np.float32); r2 = ((xx / w - 0.5) ** 2 + (yy / h - 0.5) ** 2); a = a * (1 - U(0.1, 0.7) * r2)
    if rng.random() < 0.35: a = a * (1 + U(0.05, 0.25) * noise(rng, h, w, h / 2, w / 2))
    p = Image.fromarray(np.clip(a * 235, 0, 255).astype(np.uint8)); r = rng.random()
    if r < 0.45: p = p.filter(ImageFilter.GaussianBlur(float(U(0.3, 1.7))))
    elif r < 0.55:
        n = int(rng.integers(3, 8)); k = np.zeros((n, n), np.float32); t = np.linspace(-1, 1, 4 * n); th = U(0, math.pi); k[np.clip(((np.sin(th) * t + 1) / 2 * (n - 1)).round().astype(int), 0, n - 1), np.clip(((np.cos(th) * t + 1) / 2 * (n - 1)).round().astype(int), 0, n - 1)] = 1; b = np.asarray(p, np.float32); s = np.zeros_like(b)
        for i, j in zip(*np.nonzero(k)): s += np.roll(np.roll(b, i - n // 2, 0), j - n // 2, 1)
        p = Image.fromarray(np.clip(s / k.sum(), 0, 255).astype(np.uint8))
    elif r < 0.75: p = p.filter(ImageFilter.UnsharpMask(1.5, int(U(40, 160)), 0))
    a = np.asarray(p, np.float32); s = U(0, 9) if rng.random() < 0.7 else U(8, 18); a = a + rng.standard_normal(a.shape).astype(np.float32) * s; p = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))
    if rng.random() < 0.7: b = io.BytesIO(); p.save(b, 'JPEG', quality=int(rng.integers(35, 92))); p = Image.open(io.BytesIO(b.getvalue())).convert('L')
    return np.asarray(p).copy()

# ── from the four corners of the board to 64 upright cuts: the same arithmetic the phone would do ──
CW, CH, UNIT, WIDE_, LOW, TALL = 48, 72, 30.0, 0.8, 0.65, 1.75      # a cut is 1.6 squares wide and reaches from 0.65 of a square under the middle of its square to 1.75 over it, 30 points a square
def pose(q, w, h):
    """q: far left, far right, near right, near left corner in points. Returns P (3 x 4): board (x right, y away, z up, squares) to picture. The focal length comes from the corners
    themselves, with the middle of the picture as the camera's middle; where they do not tell it (a board seen straight on) it is a phone's usual one."""
    q = np.asarray(q, float) - [w / 2, h / 2]; B = [(0, 8), (8, 8), (8, 0), (0, 0)]; A = []
    for (X, Y), (u, v) in zip(B, q): A += [[X, Y, 1, 0, 0, 0, -u * X, -u * Y, u], [0, 0, 0, X, Y, 1, -v * X, -v * Y, v]]
    A = np.array(A); H = np.append(np.linalg.solve(A[:, :8], A[:, 8]), 1).reshape(3, 3); a, b, c = H.T; long = max(w, h)
    M1, N1 = (a[0] * b[0] + a[1] * b[1]) / long ** 2, a[2] * b[2]; M2, N2 = (a[0] ** 2 + a[1] ** 2 - b[0] ** 2 - b[1] ** 2) / long ** 2, a[2] ** 2 - b[2] ** 2      # both must be 0 with 1/f2 on the first of each
    e = 1e-3 * (a[0] ** 2 + a[1] ** 2 + b[0] ** 2 + b[1] ** 2) / long ** 2; f0 = 0.8; k = (-(M1 * N1 + M2 * N2) + e * e / f0 ** 2) / (M1 * M1 + M2 * M2 + e * e); f = float(np.clip(1 / math.sqrt(k) if k > 0 else 3, 0.55, 3)) * long
    K = np.array([1 / f, 1 / f, 1]); r1, r2, t = a * K, b * K, c * K; g = 2 / (np.linalg.norm(r1) + np.linalg.norm(r2)); g = g if t[2] > 0 else -g; r1, r2, t = r1 * g, r2 * g, t * g; r3 = np.cross(r1, r2); C = -np.array([r1, r2, r3]) @ t
    if C[2] < 0: r3 = -r3
    P = np.stack([r1, r2, r3, t], 1); P[0] = P[0] * f + P[2] * w / 2; P[1] = P[1] * f + P[2] * h / 2; return P

def at(P, x, y, z=0.0):
    v = P @ np.array([x, y, z, 1.0]); return v[:2] / v[2]

def cuts(pic, q):
    """64 cuts (CH x CW, levels -0.2..1.2) of the squares row by row from the far left one, and which points of each lie on its own square (0 or 1)."""
    h, w = pic.shape; P = pose(q, w, h); g = pic.astype(np.float32); size = min(np.hypot(*(at(P, x + 0.5, y) - at(P, x - 0.5, y))) for x, y in ((0.5, 7.5), (7.5, 7.5), (0.5, 0.5), (7.5, 0.5))); f = max(1, int(size / UNIT + 0.25)); g = make.box_down(g, f) if f > 1 else g; gh, gw = g.shape
    # the levels are those of the board's own ground
    Hi = np.linalg.inv(P[:, [0, 1, 3]]); yy, xx = np.mgrid[0:gh:3, 0:gw:3]; b = np.stack([(xx + 0.5) * f, (yy + 0.5) * f, np.ones_like(xx, float)], -1) @ Hi.T; X, Y = b[..., 0] / b[..., 2], b[..., 1] / b[..., 2]; on = (X > 0) & (X < 8) & (Y > 0) & (Y < 8); v = g[::3, ::3][on]
    lo, hi = np.percentile(v, 3), np.percentile(v, 97); g = np.clip((g - lo) / max(hi - lo, 24), -0.2, 1.2); out = np.empty((64, CH, CW), np.float32); own = np.empty((64, CH, CW), np.uint8)
    jj, ii = np.mgrid[0:CH, 0:CW]; U = (ii + 0.5) / UNIT - WIDE_; V = TALL - (jj + 0.5) / UNIT * ((LOW + TALL) * UNIT / CH)
    for n in range(64):
        x, y = n % 8 + 0.5, 7.5 - n // 8; p = at(P, x, y); s = np.hypot(*(at(P, x + 0.5, y) - at(P, x - 0.5, y))); u = (at(P, x, y, 1.0) - p) + 0.3 * (at(P, x, y + 0.5) - at(P, x, y - 0.5)); u = u / np.hypot(*u); r = np.array([-u[1], u[0]])
        XX = p[0] + s * (U * r[0] + V * u[0]); YY = p[1] + s * (U * r[1] + V * u[1]); a = np.clip(XX / f - 0.5, 0, gw - 1.001); b = np.clip(YY / f - 0.5, 0, gh - 1.001); ia, ib = a.astype(np.int32), b.astype(np.int32); fa, fb = (a - ia).astype(np.float32), (b - ib).astype(np.float32)
        out[n] = (g[ib, ia] * (1 - fa) + g[ib, ia + 1] * fa) * (1 - fb) + (g[ib + 1, ia] * (1 - fa) + g[ib + 1, ia + 1] * fa) * fb
        c = np.stack([XX, YY, np.ones_like(XX)], -1) @ Hi.T; own[n] = (np.abs(c[..., 0] / c[..., 2] - x) < 0.5) & (np.abs(c[..., 1] / c[..., 2] - y) < 0.5)
    return out, own

# ── the network for them: grey and "is it my own square" for each point of a cut, 13 answers ──
WOOD = [('conv', 24, 5, 2), ('conv', 32, 3, 1), ('conv', 64, 3, 2), ('conv', 96, 3, 1), ('pool',), ('conv', 160, 3, 1), ('dense', 13)]
def ready(x_u8, own_bits, rng=None):
    """Stored cuts (bytes and bits) to what the network takes; with rng half of them mirrored."""
    N = len(x_u8); a = np.empty((N, CH, CW, 2), np.float32); a[..., 0] = make.from_u8(x_u8) - 0.5; a[..., 1] = np.unpackbits(own_bits, axis=1).reshape(N, CH, CW).astype(np.float32) - 0.5
    if rng is not None: m = rng.random(N) < 0.5; a[m] = a[m, :, ::-1]
    return a

def one(rng, pos, long=None):
    """One made picture as 64 stored cuts and their answers; the corners moved as a finger or the finder would."""
    grid, _ = make.random_grid(rng, pos); pic, q, _ = scene(rng, grid, long=long or int(rng.integers(560, 960))); side = float(np.hypot(*(q[2] - q[3]))); q = q + (rng.normal(0, 0.004 * side, (4, 2)) if rng.random() < 0.7 else rng.normal(0, 0.012 * side, (4, 2)))
    x, own = cuts(pic, q); return make.to_u8(x), np.packbits(own.reshape(64, -1), axis=1), np.asarray(grid).reshape(64).astype(np.int64)

def learn(argv):
    """wood.py train <work> [--name w1] [--rounds N] [--pictures 200] [--steps 350] [--lr 0.002]: as train.py run - one process, its state after every round, STOP beside it ends it."""
    import time, signal
    work = argv[0]; o = lambda n, d: argv[argv.index(n) + 1] if n in argv else d
    name, rounds, per, steps, lr0, batch, cap = o('--name', 'w1'), int(o('--rounds', 90)), int(o('--pictures', 200)), int(o('--steps', 350)), float(o('--lr', 0.002)), 128, int(o('--store', 90000))
    out = os.path.join(work, 'train', name); os.makedirs(out, exist_ok=True); lib(os.path.join(work, 'train')); quick = train.fast(os.path.join(work, 'train')); state, prog, stopf = (os.path.join(out, f) for f in ('state.npz', 'progress.jsonl', 'STOP')); P = make._positions(work)
    net = train.Net(WOOD, seed=11, size=(CH, CW, 2)); opt = train.Adam(net.P); shadow = train.Shadow(net); start = 0; stop = {'now': False}; signal.signal(signal.SIGTERM, lambda *_: stop.__setitem__('now', True))
    if os.path.exists(state): start = train.load_state(state, net, opt, shadow)['round']
    say = lambda d: open(prog, 'a').write(json.dumps(d) + '\n'); now = lambda: time.strftime('%Y-%m-%dT%H:%M:%SZ', time.gmtime())
    drng = np.random.default_rng(99); D = [one(drng, P['test'], 800) for _ in range(40)]; DX, DM, DY = (np.concatenate([d[i] for d in D]) for i in range(3))       # forty pictures it never learns from
    SX, SM, SY, hard = np.empty((cap, CH, CW), np.uint8), np.empty((cap, CH * CW // 8), np.uint8), np.empty(cap, np.int64), np.zeros(cap, np.float32); n = w = 0
    say(dict(event='start', at=now(), round=start, rounds=rounds, arch=WOOD, weights=int(sum(v.size for v in net.P.values())), pictures=per, steps=steps, lr=lr0, sums='C' if quick else 'numpy'))
    for rnd in range(start, rounds):
        t0 = time.time(); rng = np.random.default_rng([21, rnd])
        for _ in range(per * (3 if n == 0 else 1)):
            x, m, y = one(rng, P['train']); keep = (y > 0) | (rng.random(64) < 0.45)
            for k in np.nonzero(keep)[0]: SX[w], SM[w], SY[w], hard[w] = x[k], m[k], y[k], 0.8; w = (w + 1) % cap; n = min(n + 1, cap)
            if stop['now'] or os.path.exists(stopf): break
        t1 = time.time(); lr = lr0 * (0.03 + 0.97 * 0.5 * (1 + math.cos(math.pi * rnd / rounds))) * min(1, (rnd + 1) / 4); tl = ta = 0; cum = None
        for s in range(steps):
            if stop['now'] or (s % 25 == 0 and os.path.exists(stopf)): say(dict(event='stopped', round=rnd, at=now())); return 0
            if s % 20 == 0: cum = np.cumsum(hard[:n] + 0.004, dtype=np.float64)
            idx = np.concatenate([rng.integers(0, n, batch // 2), np.minimum(np.searchsorted(cum, rng.random(batch // 2) * cum[-1]), n - 1)]); yb = SY[idx]
            sc = net.forward(ready(SX[idx], SM[idx], rng), train=True, drop=rng); L, d, p = train.loss_and_slope(sc, yb); G = net.backward(d); opt.step(net.P, G, lr); shadow.step(net)
            hard[idx] = np.minimum(np.maximum(-np.log(p[np.arange(batch), yb] + 1e-9) - 0.03, 0), 1.2); tl += L; ta += int((p.argmax(1) == yb)[:batch // 2].sum())
        line = dict(round=rnd + 1, loss=round(tl / steps, 4), acc=round(ta / (steps * (batch // 2)), 4), lr=round(lr, 6), make_s=round(t1 - t0, 1), train_s=round(time.time() - t1, 1), store=n)
        if (rnd + 1) % 5 == 0 or rnd + 1 == rounds: g = np.concatenate([shadow.net.forward(ready(DX[i:i + 256], DM[i:i + 256])).argmax(1) for i in range(0, len(DY), 256)]); line['kept apart'] = [round(float((g == DY).mean()), 4), round(float((g == DY)[DY > 0].mean()), 4)]
        train.save_state(state, net, opt, dict(round=rnd + 1), shadow); say(line)
    say(dict(event='done', round=rounds, at=now())); return 0

def photos():
    with open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'real-photos.json'), encoding='utf8') as fh: return json.load(fh)

def greys(argv):
    from PIL import ImageOps
    J = photos(); at_ = {'angled': os.path.join(argv[0], J['sources']['angled']['folder']), 'above': os.path.join(argv[1], J['sources']['above']['folder'])}; os.makedirs(argv[2], exist_ok=True)
    for p in J['photos']:
        im = ImageOps.exif_transpose(Image.open(os.path.join(at_[p['from']], p['file']))).convert('RGB').resize((p['w'], p['h']), Image.BILINEAR, reducing_gap=2.0); a = np.asarray(im, np.float32); g = np.clip(a @ np.array([0.299, 0.587, 0.114], np.float32) + 0.5, 0, 255).astype(np.uint8)
        with open(os.path.join(argv[2], p['name'] + '.gray'), 'wb') as fh: fh.write(np.array([p['w'], p['h']], np.uint32).tobytes()); fh.write(g.tobytes())
    print('%d photos in %s' % (len(J['photos']), argv[2])); return 0

def quarter(pic, q):
    """Whether the square nearest on the left is a light one: then the photo was taken from the board's side, and what it shows is turned by a quarter."""
    h, w = pic.shape; P = pose(q, w, h); m = [[], []]
    for y in range(8):
        for x in range(8):
            v = []
            for dx, dy in ((.2, .2), (.8, .2), (.2, .8), (.8, .8)): a, b = at(P, x + dx, y + dy); v.append(float(pic[min(h - 1, max(0, int(b))), min(w - 1, max(0, int(a)))]))
            m[(x + y) % 2].append(np.median(v))
    return bool(np.mean(m[0]) > np.mean(m[1]))

def measure(argv):
    """Every square of every photo is read alone, straight and mirrored; the answers' chances go to <out.json> for whoever reads the board as a whole."""
    net = train.Net(WOOD, size=(CH, CW, 2)); train.load_state(argv[0], net, train.Adam(net.P)); names = '.PNBRQKpnbrqk'; sums = {}; rows = []
    for p in photos()['photos']:
        raw = open(os.path.join(argv[1], p['name'] + '.gray'), 'rb').read(); w, h = np.frombuffer(raw[:8], np.uint32); pic = np.frombuffer(raw[8:], np.uint8).reshape(h, w); x, own = cuts(pic, np.array(p['corners'], float))
        a = ready(make.to_u8(x), np.packbits(own.reshape(64, -1), axis=1)); z = net.forward(np.concatenate([a, a[:, :, ::-1]])); z = np.exp(z - z.max(1, keepdims=True)); z /= z.sum(1, keepdims=True); q = np.exp((np.log(z[:64] + 1e-9) + np.log(z[64:] + 1e-9)) / 2); q /= q.sum(1, keepdims=True)
        said = ''.join(names[i] for i in q.argmax(1)); T = p['truth'].replace('/', ''); use = [i for i in range(64) if T[i] != '?']; ok = sum(said[i] == T[i] for i in use); there = sum((said[i] == '.') == (T[i] == '.') for i in use); g = p['from']
        for k in (g, 'all'): s = sums.setdefault(k, [0, 0, 0]); s[0] += ok; s[1] += there; s[2] += len(use)
        rows.append(dict(name=p['name'], right=ok, of=len(use), said=said, quarter=quarter(pic, np.array(p['corners'], float)), probs=[[round(float(v), 5) for v in r] for r in q])); print('%-46s %2d of %2d  ' % (p['name'][:46], ok, len(use)) + ' '.join('%d%d%s%s' % (i // 8 + 1, i % 8 + 1, T[i], said[i]) for i in use if said[i] != T[i])[:150])
    for k, (a, b, n) in sums.items(): print('%s: %.2f of 100 squares right, a piece or none told apart on %.2f (%d squares)' % (k, 100 * a / n, 100 * b / n, n))
    if len(argv) > 2: Z = np.load(argv[0], allow_pickle=False); json.dump(dict(network=dict(rounds=json.loads(str(Z['extra']))['round'], weights=int(sum(v.size for v in net.P.values())), arch=WOOD, state=hashlib.md5(open(argv[0], 'rb').read()).hexdigest()), photos=rows), open(argv[2], 'w'))
    return 0

if __name__ == '__main__':
    if len(sys.argv) > 3 and sys.argv[1] == 'measure': sys.exit(measure(sys.argv[2:]))
    if len(sys.argv) > 4 and sys.argv[1] == 'greys': sys.exit(greys(sys.argv[2:]))
    if len(sys.argv) > 2 and sys.argv[1] == 'train': sys.exit(learn(sys.argv[2:]))
    if len(sys.argv) > 2 and sys.argv[1] == 'sheet':
        import time
        rng = np.random.default_rng(int(sys.argv[3]) if len(sys.argv) > 3 else 1); pos = make._positions(sys.argv[4])['train'] if len(sys.argv) > 4 else []; tiles = []; t = time.process_time(); lib()
        for i in range(12):
            grid, flip = make.random_grid(rng, pos); pic, q, c = scene(rng, grid); im = Image.fromarray(pic).convert('RGB'); d = ImageDraw.Draw(im); d.line([tuple(p) for p in q] + [tuple(q[0])], fill=(255, 60, 60), width=2); im.thumbnail((640, 640)); T = Image.new('RGB', (640, 640)); T.paste(im, ((640 - im.width) // 2, (640 - im.height) // 2)); tiles.append(T)
        sheet = Image.new('RGB', (640 * 4, 640 * 3))
        for i, T in enumerate(tiles): sheet.paste(T, (640 * (i % 4), 640 * (i // 4)))
        sheet.save(sys.argv[2]); print('sheet: %s, %.2f s of processor a picture' % (sys.argv[2], (time.process_time() - t) / 12)); sys.exit(0)
    print(__doc__ or 'usage: wood.py sheet <out.png> [seed] [work] | train <work> | greys <clone> <clone> <folder> | measure <state.npz> <folder>'); sys.exit(2)
