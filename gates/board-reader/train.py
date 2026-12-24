#!/usr/bin/env python3
# gates/board-reader/train.py - SC5 (batch 18, B18). TRAINS THE SMALL NETWORK THAT NAMES ONE SQUARE (13 answers), in numpy alone.
#
#   OMP_NUM_THREADS=1 OPENBLAS_NUM_THREADS=1 python3 -I gates/board-reader/train.py run <work> [--rounds N] [--roles train] [--dev dev] [--name NAME]
#                                                             [--from <state.npz>] [--arch wide] [--lr 0.002]
#   python3 -I gates/board-reader/train.py gradcheck          the hand-written gradients against numbers (must print OK)
#   python3 -I gates/board-reader/train.py speed              squares a second, forward and backward
#
# ONE PROCESS, ONE THREAD. It makes its own pictures as it goes (make.py, from a seed: nothing is stored but the weights) and
# WRITES ITS STATE AFTER EVERY ROUND to <work>/train/<name>/state.npz (written whole under another name, then renamed), with one line
# a round in progress.jsonl. Started again with the same line it goes on from the last finished round. It stops cleanly when a file
# named STOP is put beside the state, or on TERM.
# A round: 400 new pictures are made (their squares join a store of the newest 220,000), then the network takes 500 steps of 128
# squares drawn from the store, half of them by lot and half by how wrong it last was on them. Every fifth round it is measured on
# pictures of the sets kept for that (--dev), made once from a seed.
# THE NETWORK (ARCH below): four layers of windows with batch norm (5x5 stepping by two, 3x3 stepping by two, 3x3, a 2x2 max, 3x3)
# and one layer that gives the 13 answers; 110,365 weights. About 1,000 squares a second forward and backward on one thread here.
# --arch wide is the same network with more answers a layer (WIDE, 170,000 weights). --from starts from a trained state; where the new
# network is wider the old one is laid into it so that it answers as before on its first step, and the added part starts by lot.
# While it learns, a quarter of what the last layer reads is left out by lot at every step, so that no answer hangs on one detail of a piece.
# WHAT IS MEASURED AND KEPT is the slow mean of the weights (each step moves it a thousandth of the way), which reads new pictures better
# than the weights of any one step.
import os, sys, json, math, time, signal
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import make

# conv: (answers out, the side of its window, its step); the edges are padded with zeros by half a window. Each is followed by batch norm and ReLU.
ARCH = [('conv', 16, 5, 2), ('conv', 32, 3, 2), ('conv', 64, 3, 1), ('pool',), ('conv', 96, 3, 1), ('dense', 13)]
WIDE = [('conv', 16, 5, 2), ('conv', 40, 3, 2), ('conv', 80, 3, 1), ('pool',), ('conv', 128, 3, 1), ('dense', 13)]
DROP = 0.25
EPS = 1e-5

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
    """Layers: conv (window k, step s, edges padded with zeros) + batch norm + ReLU; pool 2x2 max; dense. Pictures as (N, H, W, C)."""
    def __init__(self, arch=ARCH, seed=1, dtype=np.float32, size=make.CROP):
        rng = np.random.default_rng(seed); self.arch = [tuple(L) for L in arch]; self.P = {}; self.S = {}; self.dtype = dtype
        c, hw = 1, size
        for i, L in enumerate(self.arch):
            if L[0] == 'conv':
                co, k, st = L[1], L[2], L[3]
                self.P['w%d' % i] = (rng.standard_normal((k * k * c, co)) * math.sqrt(2.0 / (k * k * c))).astype(dtype)
                self.P['g%d' % i] = np.ones(co, dtype); self.P['b%d' % i] = np.zeros(co, dtype)
                self.S['m%d' % i] = np.zeros(co, dtype); self.S['v%d' % i] = np.ones(co, dtype); c = co
                hw = (hw + 2 * (k // 2) - k) // st + 1
            elif L[0] == 'pool': hw //= 2
            elif L[0] == 'dense':
                n = hw * hw * c
                self.P['w%d' % i] = (rng.standard_normal((n, L[1])) * math.sqrt(1.0 / n)).astype(dtype); self.P['b%d' % i] = np.zeros(L[1], dtype)

    def forward(self, x, train=False, mom=0.97, drop=None):
        """x: (N, H, W, 1). Returns the 13 scores of each (before the softmax). With train, what backward needs is kept; drop: a generator, and a
        quarter of what the last layer reads is left out by lot."""
        self.cache = []; h = x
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

def speed():
    net = Net(); rng = np.random.default_rng(0)
    x = rng.random((128, make.CROP, make.CROP, 1)).astype(np.float32) - 0.5; y = rng.integers(0, 13, 128)
    t = time.time(); n = 0
    while time.time() - t < 6:
        s = net.forward(x, train=True); L, d, _ = loss_and_slope(s, y); net.backward(d); n += 128
    dt = time.time() - t; t2 = time.time(); m = 0
    while time.time() - t2 < 3:
        net.forward(x); m += 128
    print('speed: %.0f squares a second forward and backward, %.0f forward only; %d weights' % (n / dt, m / (time.time() - t2), sum(v.size for v in net.P.values())))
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

class Shadow:
    """The slow mean of a network's weights and of its batch norm's running numbers, as a network of its own."""
    def __init__(self, net, rate=0.001):
        self.net = Net(arch=net.arch); self.rate = rate; self.net.P = {k: v.copy() for k, v in net.P.items()}; self.net.S = {k: v.copy() for k, v in net.S.items()}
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

def run(argv):
    work = argv[0]; a = argv[1:]
    def opt_(name, default):
        return a[a.index(name) + 1] if name in a else default
    rounds = int(opt_('--rounds', 300)); roles = opt_('--roles', 'train').split(','); devroles = opt_('--dev', 'dev').split(',')
    name = opt_('--name', 'r1'); seed = int(opt_('--seed', 7)); lr0 = float(opt_('--lr', 0.002)); arch = {'small': ARCH, 'wide': WIDE}[opt_('--arch', 'small')]; first = opt_('--from', None)
    per_round = int(opt_('--pictures', 400)); steps = int(opt_('--steps', 500)); batch = 128; store_max = 220000
    out = os.path.join(work, 'train', name); os.makedirs(out, exist_ok=True)
    state = os.path.join(out, 'state.npz'); prog = os.path.join(out, 'progress.jsonl'); stopf = os.path.join(out, 'STOP')
    pos = make._positions(work)
    sets = make.load_sets(work, roles=roles); mk = make.Maker(sets, pos['train'])
    devsets = make.load_sets(work, roles=devroles) if devroles != ['none'] else []
    net = Net(arch=arch, seed=seed); opt = Adam(net.P); start = 0; best = 0.0
    if first and not os.path.exists(state): widen(net, np.load(first, allow_pickle=False))
    shadow = Shadow(net)
    if os.path.exists(state):
        ex = load_state(state, net, opt, shadow); start = ex['round']; best = ex.get('best', 0.0)
    stop = {'now': False}
    signal.signal(signal.SIGTERM, lambda *_: stop.__setitem__('now', True))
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
                                 arch=arch, weights=int(sum(v.size for v in net.P.values())), pictures=per_round, steps=steps, lr=lr0, seed=seed, first=first)) + '\n')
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
        tl = 0.0; ta = 0; cutshort = False
        for s in range(steps):
            if stop['now'] or (s % 25 == 0 and os.path.exists(stopf)): cutshort = True; break
            if s % 20 == 0: cum = np.cumsum(hard[:n_store] + 0.004, dtype=np.float64)
            idx = np.concatenate([rng.integers(0, n_store, batch // 2), np.minimum(np.searchsorted(cum, rng.random(batch - batch // 2) * cum[-1]), n_store - 1)])
            xb = prep(SX[idx], rng); yb = SY[idx]
            sc = net.forward(xb, train=True, drop=rng); L, d, p = loss_and_slope(sc, yb); G = net.backward(d); opt.step(net.P, G, lr); shadow.step(net)
            hard[idx] = np.minimum(np.maximum(-np.log(p[np.arange(batch), yb] + 1e-9) - 0.03, 0), 1.2)
            right = p.argmax(1) == yb; tl += L; ta += int(right[:batch // 2].sum())
        if cutshort:      # a round cut short is not kept: the state on disk is the last whole round, and the next start repeats this one
            with open(prog, 'a') as fh: fh.write(json.dumps(dict(event='stopped', round=rnd, at=time.strftime('%Y-%m-%dT%H:%M:%SZ', time.gmtime()))) + '\n')
            return 0
        line = dict(round=rnd + 1, loss=round(tl / steps, 4), acc=round(ta / (steps * (batch // 2)), 4), lr=round(lr, 6), make_s=round(t1 - t0, 1), train_s=round(time.time() - t1, 1), store=n_store)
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
    if len(sys.argv) > 2 and sys.argv[1] == 'run': sys.exit(run(sys.argv[2:]))
    print(__doc__ or 'usage: train.py run|gradcheck|speed'); sys.exit(2)
