#!/usr/bin/env python3
# gates/board-reader/train.py - SC5 (batch 18, B18). TRAINS THE SMALL NETWORK THAT NAMES ONE SQUARE (13 answers), in numpy alone.
#
#   OMP_NUM_THREADS=1 OPENBLAS_NUM_THREADS=1 python3 -I gates/board-reader/train.py run <work> [--rounds N] [--roles train] [--dev dev] [--name NAME]
#                                                             [--from <state.npz>] [--arch wide] [--lr 0.002] [--unread 260] [--covered 6]
#   python3 -I gates/board-reader/train.py gradcheck          the hand-written gradients against numbers (must print OK)
#   python3 -I gates/board-reader/train.py speed [wide] [--numpy]   squares a second, forward and backward
#   python3 -I gates/board-reader/train.py samecheck          the heavy sums in C (fast.c) against the same in numpy (must print OK)
#
# ONE PROCESS, ONE THREAD. It makes its own pictures as it goes (make.py, from a seed: nothing is stored but the weights) and
# WRITES ITS STATE AFTER EVERY ROUND to <work>/train/<name>/state.npz (written whole under another name, then renamed), with one line
# a round in progress.jsonl. Started again with the same line it goes on from the last finished round. It stops cleanly when a file
# named STOP is put beside the state, or on TERM.
# A round: 400 new pictures are made (their squares join a store of the newest 220,000), then the network takes 500 steps of 128
# squares drawn from the store, half of them by lot and half by how wrong it last was on them. Every fifth round it is measured on
# pictures of the sets kept for that (--dev), made once from a seed.
# THE NETWORK (ARCH below): four layers of windows with batch norm (5x5 stepping by two, 3x3 stepping by two, 3x3, a 2x2 max, 3x3)
# and one layer that gives the 13 answers; 110,365 weights.
# THE SUMS: numpy, or the same in C (fast.c, compiled into <work>/train at the start where there is a gcc). A step of 128 squares takes the wide network 160 ms of
# processor in numpy, 59 in C, and 30 with the processor's unit for matrices where there is one (the deep network 62); a picture is made in 44 ms instead of 71.
# --arch wide is the same network with more answers a layer (WIDE, 170,000 weights); --arch deep has a fifth layer of windows at the finer grid and more answers still
# (DEEP, 272,000 weights, 13.8 million products a square), and --arch deeper one more at the end (DEEPER, 716,000 weights, 26 million). --from starts from a trained state; where the new network is wider or has that layer more, the old one is
# laid into it so that it answers as before on its first step, and the added part starts by lot.
# --unread N: N made pictures of real boards (wood.py: turned pieces, seen from a player's place) stand beside the lessons, eight of their squares in every step, and what is to be answered there is
# that a piece stands there and that each of the twelve is as likely as the next. So on a wooden board it is sure of nothing, and the app can say that it cannot read it (chess.jsx SCAN_KNOWN).
# --covered N: in every step N squares more have something laid over them, a finger or a window with words in it, and what is to be answered there is that nobody can tell: half that nothing stands
# there, half that one of the twelve does. Without it a square under a thumb was read as empty and quite sure of it, so Check the board did not mark it.
# While it learns, a quarter of what the last layer reads is left out by lot at every step, so that no answer hangs on one detail of a piece.
# WHAT IS MEASURED AND KEPT is the slow mean of the weights (each step moves it a thousandth of the way), which reads new pictures better
# than the weights of any one step.
import os, sys, json, math, time, signal, ctypes, hashlib, subprocess, tempfile
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import make

# conv: (answers out, the side of its window, its step); the edges are padded with zeros by half a window. Each is followed by batch norm and ReLU.
ARCH = [('conv', 16, 5, 2), ('conv', 32, 3, 2), ('conv', 64, 3, 1), ('pool',), ('conv', 96, 3, 1), ('dense', 13)]
WIDE = [('conv', 16, 5, 2), ('conv', 40, 3, 2), ('conv', 80, 3, 1), ('pool',), ('conv', 128, 3, 1), ('dense', 13)]
DEEP = [('conv', 24, 5, 2), ('conv', 32, 3, 1), ('conv', 64, 3, 2), ('conv', 96, 3, 1), ('pool',), ('conv', 160, 3, 1), ('dense', 13)]
DEEPER = [('conv', 24, 5, 2), ('conv', 32, 3, 1), ('conv', 64, 3, 2), ('conv', 128, 3, 1), ('pool',), ('conv', 192, 3, 1), ('conv', 192, 3, 1), ('dense', 13)]
DROP = 0.25
EPS = 1e-5

FAST = None
def fast(folder):
    """The heavy sums in C (fast.c beside this file), compiled into `folder` for this very machine. Without a compiler everything stays in numpy."""
    global FAST
    src = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'fast.c'); so = os.path.join(folder, 'fast-%s.so' % hashlib.md5(open(src, 'rb').read()).hexdigest()[:12])
    try:
        if not os.path.exists(so):
            subprocess.run(['gcc', '-O3', '-march=native', '-mprefer-vector-width=512', '-ffast-math', '-shared', '-fPIC', '-Wno-psabi', '-o', so + '.tmp', src, '-lm'], check=True, capture_output=True); os.replace(so + '.tmp', so)
        FAST = ctypes.CDLL(so)
    except (OSError, subprocess.CalledProcessError):
        FAST = None
    make.FAST = FAST; return FAST is not None

def ptr(a):
    return a.ctypes.data_as(ctypes.c_void_p) if a is not None else None

def up16(c):
    return (c + 15) // 16 * 16

def im2col(x, k, s):
    """x: (N, H, W, C). Every window of k x k taken with step s (edges padded with zeros) as one row: (N*Ho*Wo, k*k*C)."""
    N, H, W, C = x.shape; p = k // 2; Ho = (H + 2 * p - k) // s + 1; Wo = (W + 2 * p - k) // s + 1
    xp = np.zeros((N, H + 2 * p, W + 2 * p, C), x.dtype); xp[:, p:p + H, p:p + W, :] = x
    cols = np.empty((N, Ho, Wo, k * k, C), x.dtype); j = 0
    for dy in range(k):
        for dx in range(k):
            cols[:, :, :, j, :] = xp[:, dy:dy + s * Ho:s, dx:dx + s * Wo:s, :]; j += 1
    return cols.reshape(N * Ho * Wo, k * k * C), Ho, Wo

def col2im(dcols, shape, k, s, Ho, Wo):
    N, H, W, C = shape; p = k // 2
    d = dcols.reshape(N, Ho, Wo, k * k, C); xp = np.zeros((N, H + 2 * p, W + 2 * p, C), dcols.dtype); j = 0
    for dy in range(k):
        for dx in range(k):
            xp[:, dy:dy + s * Ho:s, dx:dx + s * Wo:s, :] += d[:, :, :, j, :]; j += 1
    return xp[:, p:p + H, p:p + W, :]

class Net:
    """Layers: conv (window k, step s, edges padded with zeros) + batch norm + ReLU; pool 2x2 max; dense. Pictures as (N, H, W, C); size: the side of a grey square, or (H, W, C)."""
    def __init__(self, arch=ARCH, seed=1, dtype=np.float32, size=make.CROP):
        rng = np.random.default_rng(seed); self.arch = [tuple(L) for L in arch]; self.size = size; self.P = {}; self.S = {}; self.dtype = dtype
        h, w, c = size if isinstance(size, tuple) else (size, size, 1)
        for i, L in enumerate(self.arch):
            if L[0] == 'conv':
                co, k, st = L[1], L[2], L[3]
                self.P['w%d' % i] = (rng.standard_normal((k * k * c, co)) * math.sqrt(2.0 / (k * k * c))).astype(dtype)
                self.P['g%d' % i] = np.ones(co, dtype); self.P['b%d' % i] = np.zeros(co, dtype)
                self.S['m%d' % i] = np.zeros(co, dtype); self.S['v%d' % i] = np.ones(co, dtype); c = co
                h = (h + 2 * (k // 2) - k) // st + 1; w = (w + 2 * (k // 2) - k) // st + 1
            elif L[0] == 'pool': h //= 2; w //= 2
            elif L[0] == 'dense':
                n = h * w * c
                self.P['w%d' % i] = (rng.standard_normal((n, L[1])) * math.sqrt(1.0 / n)).astype(dtype); self.P['b%d' % i] = np.zeros(L[1], dtype)

    def forward(self, x, train=False, mom=0.97, drop=None):
        """x: (N, H, W, 1). Returns the 13 scores of each (before the softmax). With train, what backward needs is kept; drop: a generator, and a
        quarter of what the last layer reads is left out by lot."""
        self.cache = []; h = x
        if FAST and self.dtype is np.float32: return self.forward_c(x, train, mom, drop)
        for i, L in enumerate(self.arch):
            if L[0] == 'conv':
                shp = h.shape; N = shp[0]; k, st = L[2], L[3]
                cols, Ho, Wo = im2col(h, k, st); y = cols @ self.P['w%d' % i]
                if train:
                    mu = y.mean(0); y -= mu; var = np.einsum('ij,ij->j', y, y) / y.shape[0]; std = np.sqrt(var + EPS).astype(self.dtype); y *= (1.0 / std).astype(self.dtype)
                    self.S['m%d' % i] = (mom * self.S['m%d' % i] + (1 - mom) * mu).astype(self.dtype); self.S['v%d' % i] = (mom * self.S['v%d' % i] + (1 - mom) * var).astype(self.dtype)
                else:
                    std = np.sqrt(self.S['v%d' % i] + EPS).astype(self.dtype); y -= self.S['m%d' % i]; y *= (1.0 / std).astype(self.dtype)
                o = y * self.P['g%d' % i]; o += self.P['b%d' % i]; np.maximum(o, 0, out=o)
                if train: self.cache.append(('conv', i, cols, y, std, o, shp, k, st, Ho, Wo))
                h = o.reshape(N, Ho, Wo, -1)
            elif L[0] == 'pool':
                a, b, c, d = h[:, 0::2, 0::2], h[:, 0::2, 1::2], h[:, 1::2, 0::2], h[:, 1::2, 1::2]
                o = np.maximum(np.maximum(a, b), np.maximum(c, d))
                if train: self.cache.append(('pool', i, h, o))
                h = o
            else:
                N = h.shape[0]; f = h.reshape(N, -1); keep = None
                if train and drop is not None: keep = ((drop.random(f.shape, dtype=np.float32) >= DROP) * np.float32(1 / (1 - DROP))).astype(self.dtype); f = f * keep
                o = f @ self.P['w%d' % i] + self.P['b%d' % i]
                if train: self.cache.append(('dense', i, f, h.shape, keep))
                h = o
        return h

    def backward(self, dout):
        """dout: the slope of the loss on the scores. Returns the slopes of every weight."""
        G = {}; d = dout
        if self.cache and self.cache[0][0] == 'c': return self.backward_c(d)
        for item in reversed(self.cache):
            if item[0] == 'dense':
                _, i, f, shp, keep = item
                G['w%d' % i] = f.T @ d; G['b%d' % i] = d.sum(0); d = d @ self.P['w%d' % i].T
                if keep is not None: d = d * keep
                d = d.reshape(shp)
            elif item[0] == 'pool':
                _, i, h, o = item
                g = np.zeros(h.shape, h.dtype)
                for sl in ((slice(0, None, 2), slice(0, None, 2)), (slice(0, None, 2), slice(1, None, 2)), (slice(1, None, 2), slice(0, None, 2)), (slice(1, None, 2), slice(1, None, 2))):
                    v = h[:, sl[0], sl[1]]; g[:, sl[0], sl[1]] = (v == o) * d
                d = g
            else:
                _, i, cols, yh, std, o, shp, k, st, Ho, Wo = item
                d = np.ascontiguousarray(d).reshape(-1, o.shape[-1]) * (o > 0)
                G['g%d' % i] = np.einsum('ij,ij->j', d, yh); G['b%d' % i] = d.sum(0)
                d *= self.P['g%d' % i]; Mn = d.shape[0]
                m1 = d.mean(0); m2 = np.einsum('ij,ij->j', d, yh) / Mn
                d -= m1; d -= yh * m2; d *= (1.0 / std).astype(d.dtype)      # batch norm: the slope on what went into it
                G['w%d' % i] = cols.T @ d
                d = col2im(d @ self.P['w%d' % i].T, shp, k, st, Ho, Wo) if i > 0 else None
        return G

    # The same two in C. The answers of a layer lie filled up to a multiple of 16 with zeros; the room for them is kept from step to step.
    def room(self, key, shape):
        a = self.__dict__.setdefault('rooms', {}).get((key, shape))
        if a is None: a = self.rooms[(key, shape)] = np.zeros(shape, np.float32)
        return a

    def forward_c(self, x, train, mom, drop):
        self.cache = []; h = np.ascontiguousarray(x, np.float32); C = x.shape[3]; n_ = ctypes.c_long; N = len(x)
        if C > 1: h = np.zeros(x.shape[:3] + (up16(C),), np.float32); h[..., :C] = x
        for i, L in enumerate(self.arch):
            H, W = h.shape[1:3]
            if L[0] == 'conv':
                co, k, st = L[1:]; Ho = (H + 2 * (k // 2) - k) // st + 1; Wo = (W + 2 * (k // 2) - k) // st + 1; yh = self.room('y%d' % i, (N, Ho, Wo, up16(co))); o = self.room('o%d' % i, (N, Ho, Wo, up16(co)))
                mu, var = (np.zeros(co, np.float32), np.zeros(co, np.float32)) if train else (self.S['m%d' % i], self.S['v%d' % i])
                if FAST.conv_forward(*map(n_, (N, H, W, C, k, st, Ho, Wo, co)), *map(ptr, (h, self.P['w%d' % i], self.P['g%d' % i], self.P['b%d' % i], mu, var)), ctypes.c_float(EPS), n_(int(train)), ptr(yh), ptr(o)): raise MemoryError
                if train:
                    self.S['m%d' % i] = (mom * self.S['m%d' % i] + (1 - mom) * mu).astype(np.float32); self.S['v%d' % i] = (mom * self.S['v%d' % i] + (1 - mom) * var).astype(np.float32)
                    self.cache.append(('c', 'conv', i, h, C, var, yh, o))
                h = o; C = co
            elif L[0] == 'pool':
                o = self.room('o%d' % i, (N, H // 2, W // 2, h.shape[3])); FAST.pool_forward(*map(n_, (N, H, W, h.shape[3])), ptr(h), ptr(o))
                if train: self.cache.append(('c', 'pool', i, h, o))
                h = o
            else:
                f = h[..., :C].reshape(N, -1); keep = None
                if train and drop is not None: keep = (drop.random(f.shape, dtype=np.float32) >= DROP) * np.float32(1 / (1 - DROP)); f = f * keep
                if train: self.cache.append(('c', 'dense', i, f, h.shape, C, keep))
                h = f @ self.P['w%d' % i] + self.P['b%d' % i]
        return h

    def backward_c(self, d):
        G = {}; n_ = ctypes.c_long
        for item in reversed(self.cache):
            i = item[2]; N = len(d)
            if item[1] == 'dense':
                f, shp, C, keep = item[3:]
                G['w%d' % i] = f.T @ d; G['b%d' % i] = d.sum(0); d = d @ self.P['w%d' % i].T
                if keep is not None: d *= keep
                e = self.room('d%d' % i, shp); e[..., :C] = d.reshape(shp[:3] + (C,)); d = e
            elif item[1] == 'pool':
                h, o = item[3:]; e = self.room('d%d' % i, h.shape); FAST.pool_backward(*map(n_, h.shape), ptr(h), ptr(o), ptr(d), ptr(e)); d = e
            else:
                h, C, var, yh, o = item[3:]; co, k, st = self.arch[i][1:]; H, W = h.shape[1:3]; Ho, Wo = o.shape[1:3]
                gw, gg, gb = np.empty_like(self.P['w%d' % i]), np.empty(co, np.float32), np.empty(co, np.float32); e = self.room('d%d' % i, h.shape) if i > 0 else None
                if FAST.conv_backward(*map(n_, (N, H, W, C, k, st, Ho, Wo, co)), *map(ptr, (h, self.P['w%d' % i], self.P['g%d' % i], var)), ctypes.c_float(EPS), *map(ptr, (yh, o, d, gw, gg, gb, e))): raise MemoryError
                G['w%d' % i], G['g%d' % i], G['b%d' % i] = gw, gg, gb; d = e
        return G

def loss_and_slope(scores, y, smooth=0.03):
    z = scores - scores.max(1, keepdims=True); p = np.exp(z); p /= p.sum(1, keepdims=True)
    N, K = p.shape; t = np.full((N, K), smooth / K, scores.dtype); t[np.arange(N), y] += 1 - smooth
    loss = float(-(t * np.log(p + 1e-12)).sum() / N)
    return loss, ((p - t) / N).astype(scores.dtype), p

def prep(x_u8, rng=None):
    """Stored squares (bytes) to what the network takes: levels -0.2..1.2, less a half. With rng, half of them are mirrored."""
    x = make.from_u8(x_u8) - 0.5
    if rng is not None:
        m = rng.random(x.shape[0]) < 0.5; x[m] = x[m, :, ::-1]
    return x[..., None]

def gradcheck():
    rng = np.random.default_rng(0)
    net = Net([('conv', 3, 5, 2), ('conv', 4, 3, 2), ('conv', 4, 3, 1), ('pool',), ('conv', 5, 3, 1), ('dense', 5)], seed=2, dtype=np.float64, size=16)
    x = rng.standard_normal((6, 16, 16, 1)); y = rng.integers(0, 5, 6)
    def f():
        s = net.forward(x, train=True, mom=1.0); return loss_and_slope(s, y)[0]
    s = net.forward(x, train=True, mom=1.0); L, d, _ = loss_and_slope(s, y); G = net.backward(d)
    worst = 0.0
    for k in sorted(net.P):
        p = net.P[k]; flat = p.reshape(-1); g = G[k].reshape(-1)
        for j in rng.choice(flat.size, size=min(8, flat.size), replace=False):
            o = flat[j]; flat[j] = o + 1e-5; a = f(); flat[j] = o - 1e-5; b = f(); flat[j] = o
            num = (a - b) / 2e-5; err = abs(num - g[j]) / max(1e-8, abs(num) + abs(g[j])); worst = max(worst, err)
    print('gradcheck: worst relative difference %.2e over every kind of weight: %s' % (worst, 'OK' if worst < 1e-5 else 'WRONG'))
    return 0 if worst < 1e-5 else 1

def samecheck():
    """The C sums against the numpy ones, on the same weights and the same random squares: forward learning, forward reading, every slope; and make.py's two steps. Then
    each kind of layer by itself with the processor's matrix unit against without: its numbers are half as long, so a hundredth is asked of it. (A whole network
    says less there: among random squares a half-long number now and then turns a 2x2 max to the other point, and everything below goes another way.)"""
    global FAST
    if not fast(tempfile.mkdtemp()): print('samecheck: no compiler here, numpy does it all'); return 0
    lib = FAST; bad = 0; worst = {}; lib.amx(0)
    for arch, n in ((ARCH, 7), (WIDE, 128), (DEEPER, 5), ([('conv', 24, 3, 1), ('pool',), ('conv', 40, 5, 2), ('conv', 100, 3, 1), ('dense', 13)], 5)):
        rng = np.random.default_rng(3); x = rng.random((n, make.CROP, make.CROP, 1)).astype(np.float32) - 0.5; y = rng.integers(0, 13, n); got = []
        for FAST in (None, lib):
            net = Net(arch, seed=4); s = net.forward(x, train=True, drop=np.random.default_rng(8)); _, d, _ = loss_and_slope(s, y); G = net.backward(d)
            got.append(dict({'G_' + k: v for k, v in G.items()}, **{'S_' + k: v for k, v in net.S.items()}, learning=s, reading=net.forward(x)))
        for k in got[0]:
            a, b = got[0][k], got[1][k]; worst[k] = max(worst.get(k, 0), float(np.abs(a - b).max() / (np.abs(a).max() + 1e-12)))
    g = np.random.default_rng(5).random((700, 900)).astype(np.float32) * 255; q = np.array([[90, 60], [700, 100], [760, 660], [40, 600]], float); ring = np.zeros((make.M, make.M), np.float32); ring[20:70, 25:75] = 1; ring[30:60, 35:65] = 0; two = []
    for make.FAST in (None, lib): two.append((make.rectify(g, q), make._inside(ring)))
    for j, k in enumerate(('straightened', 'inside')): worst[k] = float(np.abs(two[0][j] - two[1][j]).max() / 255 ** (1 - j))
    k = max(worst, key=worst.get); ok = worst[k] < 2e-3; bad += not ok
    print('samecheck: the largest difference is %.1e of the largest number (%s): %s' % (worst[k], k, 'OK' if ok else 'WRONG'))
    if not lib.amx(1): print('samecheck: no matrix unit here'); return 1 if bad else 0
    rng = np.random.default_rng(1); w8 = {}; n_ = ctypes.c_long; eps = ctypes.c_float(EPS)
    for N, H, C, co, k, st in ((128, 40, 1, 16, 5, 2), (128, 20, 24, 64, 3, 2), (128, 10, 40, 80, 3, 1), (7, 20, 24, 32, 3, 1), (5, 10, 64, 96, 3, 1), (33, 5, 96, 160, 3, 1)):
        Cs = 1 if C == 1 else up16(C); Ho = (H + 2 * (k // 2) - k) // st + 1; x = np.zeros((N, H, H, Cs), np.float32); x[..., :C] = np.maximum(rng.standard_normal((N, H, H, C)), 0); shape = (N, Ho, Ho, up16(co))
        w = (rng.standard_normal((k * k * C, co)) * math.sqrt(2 / (k * k * C))).astype(np.float32); g = np.ones(co, np.float32); b = np.zeros(co, np.float32); d0 = np.zeros(shape, np.float32); d0[..., :co] = rng.standard_normal(shape[:3] + (co,)) / N; got = []
        for unit in (0, 1):
            lib.amx(unit); yh, o, mu, var = np.zeros(shape, np.float32), np.zeros(shape, np.float32), np.zeros(co, np.float32), np.zeros(co, np.float32)
            lib.conv_forward(*map(n_, (N, H, H, C, k, st, Ho, Ho, co)), *map(ptr, (x, w, g, b, mu, var)), eps, n_(1), ptr(yh), ptr(o))
            if not unit: exact = (yh.copy(), o.copy(), var.copy())
            d, gw, gg, gb, dx = d0.copy(), np.empty_like(w), np.empty(co, np.float32), np.empty(co, np.float32), np.zeros_like(x) if C > 1 else None
            lib.conv_backward(*map(n_, (N, H, H, C, k, st, Ho, Ho, co)), *map(ptr, (x, w, g, exact[2])), eps, *map(ptr, (exact[0], exact[1], d, gw, gg, gb, dx))); got.append((yh, gw, dx))
        for name, a, b in zip(('forward', 'weights', 'inputs'), got[0], got[1]):
            if a is not None: w8[name] = max(w8.get(name, 0), float(np.sqrt(((a - b) ** 2).mean() / (a ** 2).mean())))
    ok = max(w8.values()) < 0.01; bad += not ok; lib.amx(1)
    print('samecheck, the matrix unit: %s of the numbers\' own size: %s' % (', '.join('%s %.1e' % t for t in w8.items()), 'OK' if ok else 'WRONG')); return 1 if bad else 0

def speed(arch=ARCH):
    if '--numpy' not in sys.argv: fast(tempfile.mkdtemp())
    if 'wide' in sys.argv: arch = WIDE
    if 'deep' in sys.argv: arch = DEEP
    if 'deeper' in sys.argv: arch = DEEPER
    net = Net(arch); rng = np.random.default_rng(0)
    x = rng.random((128, make.CROP, make.CROP, 1)).astype(np.float32) - 0.5; y = rng.integers(0, 13, 128)
    t = time.time(); n = 0
    while time.time() - t < 6:
        s = net.forward(x, train=True); L, d, _ = loss_and_slope(s, y); net.backward(d); n += 128
    dt = time.time() - t; t2 = time.time(); m = 0
    while time.time() - t2 < 3:
        net.forward(x); m += 128
    print('speed: %.0f squares a second forward and backward, %.0f forward only; %d weights; %s' % (n / dt, m / (time.time() - t2), sum(v.size for v in net.P.values()), 'C' if FAST else 'numpy'))
    return 0

class Adam:
    def __init__(self, P): self.m = {k: np.zeros_like(v) for k, v in P.items()}; self.v = {k: np.zeros_like(v) for k, v in P.items()}; self.t = 0
    def step(self, P, G, lr, wd=1e-5):
        self.t += 1; b1, b2 = 0.9, 0.999; c1 = 1 - b1 ** self.t; c2 = 1 - b2 ** self.t
        for k in P:
            g = G[k]; self.m[k] = b1 * self.m[k] + (1 - b1) * g; self.v[k] = b2 * self.v[k] + (1 - b2) * g * g
            if k[0] == 'w': P[k] *= (1 - lr * wd)
            P[k] -= (lr * (self.m[k] / c1) / (np.sqrt(self.v[k] / c2) + 1e-8)).astype(P[k].dtype)

def evaluate(net, X, Y, meta=None):
    """Right answers out of all, on stored squares; with meta (a list of (kind, set) for every 64) also by kind and by set."""
    pred = np.empty(len(Y), np.int64)
    for i in range(0, len(Y), 512):
        pred[i:i + 512] = net.forward(prep(X[i:i + 512])).argmax(1)
    ok = pred == Y; res = {'all': [int(ok.sum()), int(len(Y))]}
    if meta:
        for j, (kind, sid) in enumerate(meta):
            o = ok[j * 64:(j + 1) * 64]
            for key in ('kind:' + kind, 'set:' + sid):
                a = res.setdefault(key, [0, 0]); a[0] += int(o.sum()); a[1] += 64
    return res

def widen(net, z):
    """Lays a trained state (an npz of save_state, of the same layers with as many or fewer answers) into net: the old answers stay what they were, since what
    they are given of the added inputs weighs nothing; the added answers keep the weights they were given by lot, and the last layer starts without them."""
    old = [tuple(L) for L in json.loads(str(z['extra']))['arch']]; cin_o = cin_n = 1
    assert [L[0] for L in old] == [L[0] for L in net.arch], 'not the same layers'
    for i, (a, b) in enumerate(zip(old, net.arch)):
        if a[0] == 'pool': continue
        W = net.P['w%d' % i]; Wo = z['P_w%d' % i]; co, cn = Wo.shape[1], W.shape[1]; places = Wo.shape[0] // cin_o
        assert places * cin_n == W.shape[0] and cn >= co, 'layer %d does not fit' % i
        R = W.reshape(places, cin_n, cn); R[:, :, :co] = 0; R[:, :cin_o, :co] = Wo.reshape(places, cin_o, co)
        for k in ('g', 'b'):
            if k + str(i) in net.P: net.P[k + str(i)][:co] = z['P_' + k + str(i)]
        for k in ('m', 'v'):
            if k + str(i) in net.S: net.S[k + str(i)][:co] = z['S_' + k + str(i)]
        cin_o, cin_n = co, cn

def deepen(z, squares):
    """A trained state with one more layer of windows after its first, 3x3 stepping by one, that hands on what it is given: each answer is the point under its window's
    middle, and its batch norm puts back the mean and the spread it takes away (read off `squares`, stored squares of the kind it will meet)."""
    arch = [tuple(L) for L in json.loads(str(z['extra']))['arch']]; c = arch[0][1]; one = Net(arch[:1], dtype=np.float32)
    for k in one.P: one.P[k] = z['P_' + k]
    for k in one.S: one.S[k] = z['S_' + k]
    h = one.forward(prep(squares)).reshape(-1, c).astype(np.float64); new = {'extra': np.array(json.dumps(dict(arch=[arch[0], ('conv', c, 3, 1)] + arch[1:])))}
    for k in (z.files if hasattr(z, 'files') else z):
        if k[:2] in ('P_', 'S_'): i = int(k[3:]); new[k[:3] + str(i + (i > 0))] = z[k]
    w = np.zeros((9 * c, c), np.float32); w[4 * c + np.arange(c), np.arange(c)] = 1; v = h.var(0) + 1e-6
    new.update({'P_w1': w, 'P_g1': np.sqrt(v + EPS).astype(np.float32), 'P_b1': h.mean(0).astype(np.float32), 'S_m1': h.mean(0).astype(np.float32), 'S_v1': v.astype(np.float32)}); return new

class Shadow:
    """The slow mean of a network's weights and of its batch norm's running numbers, as a network of its own."""
    def __init__(self, net, rate=0.001):
        self.net = Net(arch=net.arch, size=net.size); self.rate = rate; self.net.P = {k: v.copy() for k, v in net.P.items()}; self.net.S = {k: v.copy() for k, v in net.S.items()}
    def step(self, net):
        for a, b in ((self.net.P, net.P), (self.net.S, net.S)):
            for k in a: a[k] += (self.rate * (b[k] - a[k])).astype(a[k].dtype)

def save_state(path, net, opt, extra, shadow=None):
    """P_, S_: the weights that read (the slow mean where there is one); T_, U_: the weights as the last step left them; M_, V_: the optimiser's."""
    top = shadow.net if shadow else net
    d = {'P_' + k: v for k, v in top.P.items()}; d.update({'S_' + k: v for k, v in top.S.items()})
    if shadow: d.update({'T_' + k: v for k, v in net.P.items()}); d.update({'U_' + k: v for k, v in net.S.items()})
    d.update({'M_' + k: v for k, v in opt.m.items()}); d.update({'V_' + k: v for k, v in opt.v.items()})
    d['extra'] = np.array(json.dumps(dict(extra, t=opt.t, arch=net.arch)))
    tmp = path + '.tmp.npz'; np.savez(tmp, **d); os.replace(tmp, path)

def load_state(path, net, opt, shadow=None):
    """With shadow the training goes on from here; without it net gets the weights that read."""
    z = np.load(path, allow_pickle=False); own = shadow is not None and 'T_b0' in z.files
    for k in net.P: net.P[k] = z[('T_' if own else 'P_') + k]
    for k in net.S: net.S[k] = z[('U_' if own else 'S_') + k]
    if shadow is not None: shadow.net.P = {k: z['P_' + k].copy() for k in net.P}; shadow.net.S = {k: z['S_' + k].copy() for k in net.S}
    for k in opt.m: opt.m[k] = z['M_' + k]; opt.v[k] = z['V_' + k]
    extra = json.loads(str(z['extra'])); opt.t = extra['t']; return extra

def unread(work, scenes, seed=5):
    """Squares of made pictures of real boards, straightened as the reader would (bytes), and of each whether a piece stands on it."""
    import wood
    f = os.path.join(work, 'train', 'unread-%d-%d-%s.npz' % (scenes, seed, hashlib.md5(open(wood.__file__, 'rb').read()).hexdigest()[:8]))
    if not os.path.exists(f):
        wood.lib(os.path.join(work, 'train')); rng = np.random.default_rng(seed); pos = make._positions(work)['train']; X, T = [], []
        for _ in range(scenes):
            grid, _f = make.random_grid(rng, pos); pic, q, _c = wood.scene(rng, grid, long=int(rng.integers(560, 1000))); q = q + rng.normal(0, 0.006 * np.hypot(*(q[2] - q[3])), (4, 2))
            x = make.to_u8(make.cut(make.levels(make.rectify(pic.astype(np.float32), q)))); y = np.asarray(grid).reshape(64) > 0; keep = y | (rng.random(64) < 0.15); X.append(x[keep]); T.append(y[keep])
        np.savez(f + '.tmp.npz', x=np.concatenate(X), there=np.concatenate(T)); os.replace(f + '.tmp.npz', f)
    z = np.load(f); return z['x'], z['there']

def covered(x, rng):
    """Squares as prep() gives them (N, H, W, 1), each with a finger (four of five) or a window with words laid over it, most of the square under it."""
    n, C = len(x), x.shape[1]; U = lambda a, b: rng.uniform(a, b, (n, 1, 1)).astype(np.float32); g = ((np.arange(C) - (C - 1) / 2) / make.SQ).astype(np.float32); yy, xx = g[None, :, None], g[None, None, :]
    # the finger: from a round tip beside the middle of the square outwards, w its half width in squares
    a = U(0, 2 * math.pi); off = U(-0.12, 0.12); w = U(0.42, 0.85); u = xx * np.cos(a) + yy * np.sin(a) + U(0.0, 0.3); v = -xx * np.sin(a) + yy * np.cos(a) + off; d = np.sqrt(v * v + np.minimum(u, 0) ** 2)
    over = np.clip((w - d) / U(0.015, 0.09), 0, 1); tone = U(0.05, 1.05); skin = tone * (1 - U(0.0, 0.4) * (d / w) ** 2) + U(-0.12, 0.12) * u + U(-0.1, 0.1) * v
    nail = (np.sqrt((v / (0.62 * w)) ** 2 + ((u + 0.45 * w) / (0.5 * w)) ** 2) < 1) & (rng.random((n, 1, 1)) < 0.25); skin = np.where(nail, skin + U(0.03, 0.2), skin)
    dark = 1 - U(0.0, 0.35) * np.exp(-np.maximum(d - w, 0) / U(0.05, 0.2)) * (rng.random((n, 1, 1)) < 0.5)      # its shadow beside it
    y = x[..., 0] + 0.5; f = y * dark * (1 - over) + skin * over
    # the window: one tone with one to three rows of words, over the whole square or all but a strip of it
    z = np.broadcast_to(U(-0.05, 1.1) + U(-0.1, 0.1) * yy, y.shape).copy(); ink = np.where(z.mean((1, 2), keepdims=True) > 0.5, z - U(0.3, 1.0), z + U(0.3, 1.0))
    for k in range(3):
        row = np.abs(yy - U(-0.55, 0.55)) < U(0.03, 0.11); words = np.sin(xx * U(12, 40) + U(0, 6.28)) + np.sin(xx * U(12, 40)) > U(-0.9, 0.6); z = np.where(row & words & (rng.random((n, 1, 1)) < 0.6), ink, z)
    cut = xx * np.cos(a) + yy * np.sin(a) > U(-0.62, -0.38); full = rng.random((n, 1, 1)) < 0.6; z = np.where(cut | full, z, y)
    r = np.where(rng.random((n, 1, 1)) < 0.8, f, z) + rng.normal(0, 1, y.shape).astype(np.float32) * U(0.0, 0.035)
    return (np.clip(r, -0.2, 1.2) - 0.5).astype(np.float32)[..., None]

def run(argv):
    work = argv[0]; a = argv[1:]
    def opt_(name, default):
        return a[a.index(name) + 1] if name in a else default
    rounds = int(opt_('--rounds', 300)); roles = opt_('--roles', 'train').split(','); devroles = opt_('--dev', 'dev').split(',')
    name = opt_('--name', 'r1'); seed = int(opt_('--seed', 7)); lr0 = float(opt_('--lr', 0.002)); arch = {'small': ARCH, 'wide': WIDE, 'deep': DEEP, 'deeper': DEEPER}[opt_('--arch', 'small')]; first = opt_('--from', None)
    per_round = int(opt_('--pictures', 400)); steps = int(opt_('--steps', 500)); batch = 128; store_max = 220000; scenes = int(opt_('--unread', 0)); wood8 = 8 if scenes else 0; lids = int(opt_('--covered', 0)); beside = wood8 + lids
    out = os.path.join(work, 'train', name); os.makedirs(out, exist_ok=True); quick = fast(os.path.join(work, 'train'))
    state = os.path.join(out, 'state.npz'); prog = os.path.join(out, 'progress.jsonl'); stopf = os.path.join(out, 'STOP')
    pos = make._positions(work)
    sets = make.load_sets(work, roles=roles); mk = make.Maker(sets, pos['train'])
    devsets = make.load_sets(work, roles=devroles) if devroles != ['none'] else []
    net = Net(arch=arch, seed=seed); opt = Adam(net.P); start = 0; best = 0.0
    if first and not os.path.exists(state):
        z = np.load(first, allow_pickle=False)
        if len(json.loads(str(z['extra']))['arch']) < len(arch): frng = np.random.default_rng(seed + 1); z = deepen(z, np.concatenate([mk.squares(frng)[0] for _ in range(40)]))
        widen(net, z)
    shadow = Shadow(net)
    if os.path.exists(state):
        ex = load_state(state, net, opt, shadow); start = ex['round']; best = ex.get('best', 0.0)
    stop = {'now': False}
    signal.signal(signal.SIGTERM, lambda *_: stop.__setitem__('now', True))
    UX, UT = unread(work, scenes) if scenes else (None, None); told = np.where(UT[:, None], np.array([0.0] + [1 / 12] * 12), np.eye(13)[0]).astype(np.float32) if scenes else np.zeros((0, 13), np.float32); lid = np.tile(np.array([[0.5] + [1 / 24] * 12], np.float32), (lids, 1))
    # the pictures it is measured on while it learns: made once, from a seed of their own
    DX = DY = None; meta = []
    if devsets:
        dmk = make.Maker(devsets, pos['train']); drng = np.random.default_rng(991); xs = []; ys = []
        for j in range(180):
            x, y, p = dmk.squares(drng, ('shot', 'photo', 'print')[j % 3], devsets[(j // 3) % len(devsets)]); xs.append(x); ys.append(y); meta.append((p['kind'], p['set']))
        DX = np.concatenate(xs); DY = np.concatenate(ys).astype(np.int64)
    SX = np.empty((store_max, make.CROP, make.CROP), np.uint8); SY = np.empty(store_max, np.int64); n_store = 0; w_at = 0
    # HALF OF EACH STEP'S SQUARES ARE TAKEN BY LOT, HALF BY HOW WRONG THE NETWORK LAST WAS ON THEM (a square it has not been shown counts as
    # quite wrong): it reads 98 of 100 at once, and those teach it nothing more. A square nobody could read (a finger, glare) is capped, so it does not take over.
    hard = np.zeros(store_max, np.float32)
    with open(prog, 'a') as fh:
        fh.write(json.dumps(dict(event='start', at=time.strftime('%Y-%m-%dT%H:%M:%SZ', time.gmtime()), round=start, rounds=rounds, sets=[s.id for s in sets], dev=[s.id for s in devsets],
                                 arch=arch, weights=int(sum(v.size for v in net.P.values())), pictures=per_round, steps=steps, lr=lr0, seed=seed, first=first, sums='C' if quick else 'numpy')) + '\n')
        if DX is not None and start == 0 and first:      # what it reads before its first step
            fh.write(json.dumps(dict(event='as laid in', dev={k: round(v[0] / v[1], 4) for k, v in evaluate(net, DX, DY, meta).items()})) + '\n')
    for rnd in range(start, rounds):
        t0 = time.time(); rng = np.random.default_rng([seed, rnd])
        # a store that is empty (a first round, or a start after a stop) is filled with three rounds' worth first
        need = per_round * (3 if n_store == 0 else 1)
        for j in range(need):
            x, y, _ = mk.squares(rng)
            keep = (y > 0) | (rng.random(64) < 0.4)          # most empty squares are left out: they are the easy ones
            x = x[keep]; y = y[keep]
            for k in range(len(y)):
                SX[w_at] = x[k]; SY[w_at] = y[k]; hard[w_at] = 0.8; w_at = (w_at + 1) % store_max; n_store = min(n_store + 1, store_max)
            if stop['now'] or os.path.exists(stopf): break
        t1 = time.time()
        if stop['now'] or os.path.exists(stopf):
            with open(prog, 'a') as fh: fh.write(json.dumps(dict(event='stopped', round=rnd, at=time.strftime('%Y-%m-%dT%H:%M:%SZ', time.gmtime()))) + '\n')
            return 0
        lr = lr0 * (0.03 + 0.97 * 0.5 * (1 + math.cos(math.pi * rnd / max(1, rounds))))
        if rnd < 3: lr *= (rnd + 1) / 4.0
        tl = 0.0; ta = 0; tu = tc = 0.0; cutshort = False
        for s in range(steps):
            if stop['now'] or (s % 25 == 0 and os.path.exists(stopf)): cutshort = True; break
            if s % 20 == 0: cum = np.cumsum(hard[:n_store] + 0.004, dtype=np.float64)
            idx = np.concatenate([rng.integers(0, n_store, batch // 2), np.minimum(np.searchsorted(cum, rng.random(batch - batch // 2 - beside) * cum[-1]), n_store - 1)])
            xb = prep(SX[idx], rng); yb = SY[idx]
            want = lid
            if lids: xb = np.concatenate([xb, covered(prep(SX[rng.integers(0, n_store, lids)], rng), rng)])
            if wood8: j = rng.integers(0, len(UX), wood8); xb = np.concatenate([xb, prep(UX[j], rng)]); want = np.concatenate([lid, told[j]])
            sc = net.forward(xb, train=True, drop=rng); L, d, p = loss_and_slope(sc[:batch - beside], yb)
            if beside: u = sc[batch - beside:]; u = np.exp(u - u.max(1, keepdims=True)); u /= u.sum(1, keepdims=True); d = np.concatenate([d * ((batch - beside) / batch), (u - want) / batch]).astype(sc.dtype); tu += float(u[lids:][UT[j], 1:].max(1).mean()) if wood8 and UT[j].any() else 0; tc += float(u[:lids].max(1).mean()) if lids else 0
            G = net.backward(d); opt.step(net.P, G, lr); shadow.step(net)
            hard[idx] = np.minimum(np.maximum(-np.log(p[np.arange(len(yb)), yb] + 1e-9) - 0.03, 0), 1.2)
            right = p.argmax(1) == yb; tl += L; ta += int(right[:batch // 2].sum())
        if cutshort:      # a round cut short is not kept: the state on disk is the last whole round, and the next start repeats this one
            with open(prog, 'a') as fh: fh.write(json.dumps(dict(event='stopped', round=rnd, at=time.strftime('%Y-%m-%dT%H:%M:%SZ', time.gmtime()))) + '\n')
            return 0
        line = dict(round=rnd + 1, loss=round(tl / steps, 4), acc=round(ta / (steps * (batch // 2)), 4), lr=round(lr, 6), make_s=round(t1 - t0, 1), train_s=round(time.time() - t1, 1), store=n_store, **(dict(unread=round(tu / steps, 3)) if wood8 else {}), **(dict(covered=round(tc / steps, 3)) if lids else {}))
        if DX is not None and ((rnd + 1) % 5 == 0 or rnd + 1 == rounds):
            r = evaluate(shadow.net, DX, DY, meta); line['dev'] = {k: round(v[0] / v[1], 4) for k, v in r.items()}
            if line['dev']['all'] > best:
                best = line['dev']['all']; save_state(os.path.join(out, 'best.npz'), net, opt, dict(round=rnd + 1, best=best), shadow)
        save_state(state, net, opt, dict(round=rnd + 1, best=best), shadow)
        with open(prog, 'a') as fh: fh.write(json.dumps(line) + '\n')
    with open(prog, 'a') as fh: fh.write(json.dumps(dict(event='done', round=rounds, best=best)) + '\n')
    return 0

if __name__ == '__main__':
    if len(sys.argv) > 1 and sys.argv[1] == 'gradcheck': sys.exit(gradcheck())
    if len(sys.argv) > 1 and sys.argv[1] == 'speed': sys.exit(speed())
    if len(sys.argv) > 1 and sys.argv[1] == 'samecheck': sys.exit(samecheck())
    if len(sys.argv) > 2 and sys.argv[1] == 'run': sys.exit(run(sys.argv[2:]))
    print(__doc__ or 'usage: train.py run|gradcheck|speed'); sys.exit(2)
