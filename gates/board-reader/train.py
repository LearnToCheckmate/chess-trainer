#!/usr/bin/env python3
# gates/board-reader/train.py - SC5 (batch 18, B18). TRAINS THE SMALL NETWORK THAT NAMES ONE SQUARE (13 answers), in numpy alone.
#
#   OMP_NUM_THREADS=1 OPENBLAS_NUM_THREADS=1 python3 -I gates/board-reader/train.py run <work> [--rounds N] [--roles train] [--dev dev] [--name NAME]
#   python3 -I gates/board-reader/train.py gradcheck          the hand-written gradients against numbers (must print OK)
#   python3 -I gates/board-reader/train.py speed              squares a second, forward and backward
#
# ONE PROCESS, ONE THREAD. It makes its own pictures as it goes (make.py, from a seed: nothing is stored but the weights) and
# WRITES ITS STATE AFTER EVERY ROUND to <work>/train/<name>/state.npz (written whole under another name, then renamed), with one line
# a round in progress.jsonl. Started again with the same line it goes on from the last finished round. It stops cleanly when a file
# named STOP is put beside the state, or on TERM.
# A round: 400 new pictures are made (their squares join a store of the newest 220,000), then the network takes 500 steps of 128
# squares drawn from the store. Every tenth round it is measured on pictures of the sets kept for that (--dev), made once from a seed.
import os, sys, json, math, time, signal
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import make

ARCH = [('conv', 16), ('pool',), ('conv', 32), ('pool',), ('conv', 64), ('pool',), ('conv', 96), ('dense', 13)]
EPS = 1e-5

def im2col(x):
    N, H, W, C = x.shape
    xp = np.zeros((N, H + 2, W + 2, C), x.dtype); xp[:, 1:-1, 1:-1, :] = x
    cols = np.empty((N, H, W, 9, C), x.dtype); k = 0
    for dy in range(3):
        for dx in range(3):
            cols[:, :, :, k, :] = xp[:, dy:dy + H, dx:dx + W, :]; k += 1
    return cols.reshape(N * H * W, 9 * C)

def col2im(dcols, shape):
    N, H, W, C = shape
    d = dcols.reshape(N, H, W, 9, C); xp = np.zeros((N, H + 2, W + 2, C), dcols.dtype); k = 0
    for dy in range(3):
        for dx in range(3):
            xp[:, dy:dy + H, dx:dx + W, :] += d[:, :, :, k, :]; k += 1
    return xp[:, 1:-1, 1:-1, :]

class Net:
    """Layers: conv 3x3 (edges padded with zeros) + batch norm + ReLU; pool 2x2 max; dense. Pictures as (N, H, W, C)."""
    def __init__(self, arch=ARCH, seed=1, dtype=np.float32, size=make.CROP):
        rng = np.random.default_rng(seed); self.arch = arch; self.P = {}; self.S = {}; self.dtype = dtype
        c, hw = 1, size
        for i, L in enumerate(arch):
            if L[0] == 'conv':
                co = L[1]
                self.P['w%d' % i] = (rng.standard_normal((9 * c, co)) * math.sqrt(2.0 / (9 * c))).astype(dtype)
                self.P['g%d' % i] = np.ones(co, dtype); self.P['b%d' % i] = np.zeros(co, dtype)
                self.S['m%d' % i] = np.zeros(co, dtype); self.S['v%d' % i] = np.ones(co, dtype); c = co
            elif L[0] == 'pool': hw //= 2
            elif L[0] == 'dense':
                n = hw * hw * c
                self.P['w%d' % i] = (rng.standard_normal((n, L[1])) * math.sqrt(1.0 / n)).astype(dtype); self.P['b%d' % i] = np.zeros(L[1], dtype)

    def forward(self, x, train=False, mom=0.97):
        """x: (N, H, W, 1). Returns the 13 scores of each (before the softmax). With train, what backward needs is kept."""
        self.cache = []; h = x
        for i, L in enumerate(self.arch):
            if L[0] == 'conv':
                N, H, W, C = h.shape
                cols = im2col(h); y = cols @ self.P['w%d' % i]
                if train:
                    mu = y.mean(0); var = y.var(0); std = np.sqrt(var + EPS); yh = (y - mu) / std
                    self.S['m%d' % i] = (mom * self.S['m%d' % i] + (1 - mom) * mu).astype(self.dtype); self.S['v%d' % i] = (mom * self.S['v%d' % i] + (1 - mom) * var).astype(self.dtype)
                else:
                    std = np.sqrt(self.S['v%d' % i] + EPS); yh = (y - self.S['m%d' % i]) / std
                o = yh * self.P['g%d' % i] + self.P['b%d' % i]; act = o > 0; o = o * act
                if train: self.cache.append(('conv', i, cols, yh, std, act, (N, H, W, C)))
                h = o.reshape(N, H, W, -1)
            elif L[0] == 'pool':
                N, H, W, C = h.shape
                v = h.reshape(N, H // 2, 2, W // 2, 2, C); o = v.max(axis=(2, 4))
                if train: self.cache.append(('pool', i, v, o))
                h = o
            else:
                N = h.shape[0]; f = h.reshape(N, -1); o = f @ self.P['w%d' % i] + self.P['b%d' % i]
                if train: self.cache.append(('dense', i, f, h.shape))
                h = o
        return h

    def backward(self, dout):
        """dout: the slope of the loss on the scores. Returns the slopes of every weight."""
        G = {}; d = dout
        for item in reversed(self.cache):
            if item[0] == 'dense':
                _, i, f, shp = item
                G['w%d' % i] = f.T @ d; G['b%d' % i] = d.sum(0); d = (d @ self.P['w%d' % i].T).reshape(shp)
            elif item[0] == 'pool':
                _, i, v, o = item
                mask = (v == o[:, :, None, :, None, :])
                d = (mask * d[:, :, None, :, None, :]).reshape(v.shape[0], v.shape[1] * 2, v.shape[3] * 2, v.shape[5])
            else:
                _, i, cols, yh, std, act, shp = item
                d = d.reshape(-1, d.shape[-1]) * act
                G['g%d' % i] = (d * yh).sum(0); G['b%d' % i] = d.sum(0)
                dyh = d * self.P['g%d' % i]; Mn = dyh.shape[0]
                dy = (dyh - dyh.mean(0) - yh * (dyh * yh).mean(0)) / std      # batch norm, the three terms in one line
                G['w%d' % i] = cols.T @ dy
                d = col2im(dy @ self.P['w%d' % i].T, shp) if i > 0 else None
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
    net = Net([('conv', 3), ('pool',), ('conv', 4), ('dense', 5)], seed=2, dtype=np.float64, size=8)
    x = rng.standard_normal((6, 8, 8, 1)); y = rng.integers(0, 5, 6)
    def f():
        s = net.forward(x, train=True, mom=1.0); return loss_and_slope(s, y)[0]
    s = net.forward(x, train=True, mom=1.0); L, d, _ = loss_and_slope(s, y); G = net.backward(d)
    worst = 0.0
    for k in sorted(net.P):
        p = net.P[k]; flat = p.reshape(-1); g = G[k].reshape(-1)
        for j in rng.choice(flat.size, size=min(6, flat.size), replace=False):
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

def save_state(path, net, opt, extra):
    d = {'P_' + k: v for k, v in net.P.items()}; d.update({'S_' + k: v for k, v in net.S.items()})
    d.update({'M_' + k: v for k, v in opt.m.items()}); d.update({'V_' + k: v for k, v in opt.v.items()})
    d['extra'] = np.array(json.dumps(dict(extra, t=opt.t, arch=net.arch)))
    tmp = path + '.tmp.npz'; np.savez(tmp, **d); os.replace(tmp, path)

def load_state(path, net, opt):
    z = np.load(path, allow_pickle=False)
    for k in net.P: net.P[k] = z['P_' + k]
    for k in net.S: net.S[k] = z['S_' + k]
    for k in opt.m: opt.m[k] = z['M_' + k]; opt.v[k] = z['V_' + k]
    extra = json.loads(str(z['extra'])); opt.t = extra['t']; return extra

def run(argv):
    work = argv[0]; a = argv[1:]
    def opt_(name, default):
        return a[a.index(name) + 1] if name in a else default
    rounds = int(opt_('--rounds', 300)); roles = opt_('--roles', 'train').split(','); devroles = opt_('--dev', 'dev').split(',')
    name = opt_('--name', 'r1'); seed = int(opt_('--seed', 7)); lr0 = float(opt_('--lr', 0.002))
    per_round = int(opt_('--pictures', 400)); steps = int(opt_('--steps', 500)); batch = 128; store_max = 220000
    out = os.path.join(work, 'train', name); os.makedirs(out, exist_ok=True)
    state = os.path.join(out, 'state.npz'); prog = os.path.join(out, 'progress.jsonl'); stopf = os.path.join(out, 'STOP')
    pos = make._positions(work)
    sets = make.load_sets(work, roles=roles); mk = make.Maker(sets, pos['train'])
    devsets = make.load_sets(work, roles=devroles) if devroles != ['none'] else []
    net = Net(seed=seed); opt = Adam(net.P); start = 0; best = 0.0
    if os.path.exists(state):
        ex = load_state(state, net, opt); start = ex['round']; best = ex.get('best', 0.0)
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
    with open(prog, 'a') as fh:
        fh.write(json.dumps(dict(event='start', at=time.strftime('%Y-%m-%dT%H:%M:%SZ', time.gmtime()), round=start, rounds=rounds, sets=[s.id for s in sets], dev=[s.id for s in devsets],
                                 arch=ARCH, weights=int(sum(v.size for v in net.P.values())), pictures=per_round, steps=steps, lr=lr0, seed=seed)) + '\n')
    for rnd in range(start, rounds):
        t0 = time.time(); rng = np.random.default_rng([seed, rnd])
        # a store that is empty (a first round, or a start after a stop) is filled with three rounds' worth first
        need = per_round * (3 if n_store == 0 else 1)
        for j in range(need):
            x, y, _ = mk.squares(rng)
            keep = (y > 0) | (rng.random(64) < 0.4)          # most empty squares are left out: they are the easy ones
            x = x[keep]; y = y[keep]
            for k in range(len(y)):
                SX[w_at] = x[k]; SY[w_at] = y[k]; w_at = (w_at + 1) % store_max; n_store = min(n_store + 1, store_max)
            if stop['now'] or os.path.exists(stopf): break
        t1 = time.time()
        if stop['now'] or os.path.exists(stopf):
            with open(prog, 'a') as fh: fh.write(json.dumps(dict(event='stopped', round=rnd)) + '\n')
            return 0
        lr = lr0 * (0.03 + 0.97 * 0.5 * (1 + math.cos(math.pi * rnd / max(1, rounds))))
        if rnd < 3: lr *= (rnd + 1) / 4.0
        tl = 0.0; ta = 0
        for s in range(steps):
            idx = rng.integers(0, n_store, batch); xb = prep(SX[idx], rng); yb = SY[idx]
            sc = net.forward(xb, train=True); L, d, p = loss_and_slope(sc, yb); G = net.backward(d); opt.step(net.P, G, lr)
            tl += L; ta += int((p.argmax(1) == yb).sum())
        line = dict(round=rnd + 1, loss=round(tl / steps, 4), acc=round(ta / (steps * batch), 4), lr=round(lr, 6), make_s=round(t1 - t0, 1), train_s=round(time.time() - t1, 1), store=n_store)
        if DX is not None and ((rnd + 1) % 10 == 0 or rnd + 1 == rounds):
            r = evaluate(net, DX, DY, meta); line['dev'] = {k: round(v[0] / v[1], 4) for k, v in r.items()}
            if line['dev']['all'] > best:
                best = line['dev']['all']; save_state(os.path.join(out, 'best.npz'), net, opt, dict(round=rnd + 1, best=best))
        save_state(state, net, opt, dict(round=rnd + 1, best=best))
        with open(prog, 'a') as fh: fh.write(json.dumps(line) + '\n')
    with open(prog, 'a') as fh: fh.write(json.dumps(dict(event='done', round=rounds, best=best)) + '\n')
    return 0

if __name__ == '__main__':
    if len(sys.argv) > 1 and sys.argv[1] == 'gradcheck': sys.exit(gradcheck())
    if len(sys.argv) > 1 and sys.argv[1] == 'speed': sys.exit(speed())
    if len(sys.argv) > 2 and sys.argv[1] == 'run': sys.exit(run(sys.argv[2:]))
    print(__doc__ or 'usage: train.py run|gradcheck|speed'); sys.exit(2)
