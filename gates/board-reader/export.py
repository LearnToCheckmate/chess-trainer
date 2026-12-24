#!/usr/bin/env python3
# gates/board-reader/export.py - SC5 (batch 18, B18). Builds board-reader-1.js, the one file the app loads at the first scan, from
# gates/board-reader/reader.src.js and a trained state of train.py.
#   python3 -I gates/board-reader/export.py <work> <state.npz> [--out board-reader-1.js] [--parity <file.json>]
# ONCE A READER HAS BEEN ON THE WEBSITE ITS NAME IS TAKEN: phones keep the file (sw.js; the host's own list says a year), so a changed reader takes the next number, board-reader-2.js, here,
# in chess.jsx (READER_FILE) and in host/files.tsv. Gate 580 (TC-SC5a) is red for a file that differs from the one origin/main has under the same name.
# What it does to the weights: batch norm is folded into each layer (its running mean and spread become part of the weights and the
# offset), and every weight is stored as ONE BYTE with one scale for each output of a layer (the largest weight of that output is 127).
# It also writes the table of places the reader uses to read the 64 squares as one board and to tell which side is at the bottom (how often
# each answer stood on each square in the training games of positions.json, as logs) and the odds from which it says the side, set here on
# the positions kept apart.
# --parity writes one picture, its straightened levels and the 64 x 13 chances as numpy gets them WITH THE STORED BYTES, for
# `node gates/board-reader/measure.js --parity` to hold the JavaScript against.
import os, sys, json, base64, math, time
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import make, train

def fold(net):
    """Each layer as (kind, weights [n, out] with batch norm folded in, offset [out], k, step)."""
    out = []
    for i, L in enumerate(net.arch):
        if L[0] == 'conv':
            sc = net.P['g%d' % i] / np.sqrt(net.S['v%d' % i] + train.EPS)
            out.append(('conv', (net.P['w%d' % i] * sc).astype(np.float64), (net.P['b%d' % i] - net.S['m%d' % i] * sc).astype(np.float64), L[2], L[3]))
        elif L[0] == 'pool': out.append(('pool', None, None, 0, 0))
        else: out.append(('dense', net.P['w%d' % i].astype(np.float64), net.P['b%d' % i].astype(np.float64), 0, 0))
    return out

def quantize(layers):
    """(json layers, bytes, the same layers with the weights as the bytes give them back)."""
    js = []; blob = bytearray(); back = []
    for kind, W, b, k, s in layers:
        if kind == 'pool': js.append({'kind': 'pool'}); back.append((kind, None, None, 0, 0)); continue
        scale = np.abs(W).max(0) / 127.0; scale[scale == 0] = 1.0
        q = np.clip(np.rint(W / scale), -127, 127).astype(np.int8)
        blob += q.T.tobytes()          # one output after another, each with its n weights in the order im2col lays a window out
        sc = [float('%.6g' % v) for v in scale]; bb = [float('%.6g' % v) for v in b]
        js.append({'kind': kind, 'k': k, 's': s, 'n': int(W.shape[0]), 'out': int(W.shape[1]), 'scale': sc, 'bias': bb})
        back.append((kind, q.astype(np.float64) * np.array(sc), np.array(bb), k, s))
    return js, bytes(blob), back

def forward(layers, x):
    """The network as the JavaScript runs it, in numpy: x (N, CROP, CROP) levels; returns chances (N, 13)."""
    h = (x - 0.5)[..., None].astype(np.float64)
    for kind, W, b, k, s in layers:
        if kind == 'conv':
            N = h.shape[0]; cols, Ho, Wo = train.im2col(h, k, s); h = np.maximum(cols @ W + b, 0).reshape(N, Ho, Wo, -1)
        elif kind == 'pool':
            h = np.maximum(np.maximum(h[:, 0::2, 0::2], h[:, 0::2, 1::2]), np.maximum(h[:, 1::2, 0::2], h[:, 1::2, 1::2]))
        else:
            z = h.reshape(h.shape[0], -1) @ W + b; z -= z.max(1, keepdims=True); p = np.exp(z); return p / p.sum(1, keepdims=True)

def places(pos):
    """How often each of the 13 answers stood on each of the 64 squares in the training games, seen from White's side, as logs (13 x 64, softened by
    three of each everywhere, so that a square nobody used is unlikely and not forbidden), and the odds from which the reader says which side is at the bottom."""
    cnt = np.array(pos['side']['counts'], np.float64); n = float(pos['side']['positions'])
    full = np.vstack([n - cnt.sum(0, keepdims=True), cnt])                 # row 0: the empty square
    logp = np.round(np.log((full + 3) / (n + 39)), 3)
    def odds(pl):
        g = np.zeros(64, np.int64); i = 0
        for ch in pl.replace('/', ''):
            if ch.isdigit(): i += int(ch)
            else: g[i] = make.CLASSES.index(ch); i += 1
        o = 0.0
        for i in range(64):
            if g[i]: o += logp[g[i], i] - logp[g[i], 63 - i]
        return o
    od = np.array([odds(pl) for pl in pos['test']])
    # the smallest odds from which no more than 1 in 500 of the kept-apart positions would be named the wrong way round
    cand = sorted(set([0.0] + [float(abs(v)) + 1e-6 for v in od]))
    sure = cand[-1]
    for t in cand:
        wrong = int((od < -t).sum()); told = int((np.abs(od) > t).sum())
        if told and wrong / told <= 0.002: sure = t; break
    sure = max(sure, 2.0); wrong = int((od < -sure).sum()); told = int((np.abs(od) > sure).sum())
    return [float(v) for v in logp.reshape(-1)], float('%.3f' % sure), {'positions': int(len(od)), 'told': told, 'wrong': wrong, 'asked': int(len(od) - told)}

def main(argv):
    if len(argv) < 3: print(__doc__ or 'usage'); return 2
    work, state = argv[1], argv[2]
    here = os.path.dirname(os.path.abspath(__file__)); root = os.path.dirname(os.path.dirname(here))
    out = argv[argv.index('--out') + 1] if '--out' in argv else os.path.join(root, 'board-reader-1.js')
    z = np.load(state, allow_pickle=False); extra = json.loads(str(z['extra']))
    net = train.Net(arch=[tuple(L) for L in extra['arch']]); opt = train.Adam(net.P); train.load_state(state, net, opt)
    layers = fold(net); js, blob, back = quantize(layers)
    pos = make._positions(work)
    prog = os.path.join(os.path.dirname(state), 'progress.jsonl'); sets = []
    if os.path.exists(prog):
        with open(prog) as fh:
            for ln in fh:
                d = json.loads(ln)
                if d.get('event') == 'start': sets = d.get('sets', sets)
    table, side_sure, side_m = places(pos)
    data = {'layers': js, 'weights': base64.b64encode(blob).decode('ascii'), 'bytes': len(blob), 'places': table, 'sideSure': side_sure, 'sideMeasured': side_m,
            'trained': {'round': extra.get('round'), 'sets': sets, 'weights': int(sum(v.size for v in net.P.values())), 'state': os.path.basename(os.path.dirname(state)) + '/' + os.path.basename(state)}}
    src = open(os.path.join(here, 'reader.src.js'), encoding='utf8').read()
    mark = '/*DATA*/null/*END*/'
    if src.count(mark) != 1: print('export: reader.src.js must hold ' + mark + ' exactly once'); return 1
    built = src.replace(mark, json.dumps(data, separators=(',', ':')))
    with open(out, 'w', encoding='utf8') as fh: fh.write(built)
    print('export: %s  %d bytes in all (%d weights as %d bytes; the side table says the side from odds %.3f: %s)' % (out, len(built.encode('utf8')), data['trained']['weights'], len(blob), side_sure, json.dumps(side_m)))
    if '--parity' in argv:
        pf = argv[argv.index('--parity') + 1]
        sets_ = make.load_sets(work, roles=['train'])[:3]; mk = make.Maker(sets_, pos['train']); rng = np.random.default_rng(5)
        p = mk.picture(rng, 'photo'); rect = make.levels(make.rectify(p['pic'].astype(np.float32), p['corners'])); x = make.cut(rect)
        pq = forward(back, x); pf_ = forward(layers, x)
        json.dump({'w': int(p['pic'].shape[1]), 'h': int(p['pic'].shape[0]), 'pic': base64.b64encode(p['pic'].tobytes()).decode('ascii'), 'corners': [[float(v) for v in c] for c in p['corners']],
                   'rect': base64.b64encode(rect.astype(np.float32).tobytes()).decode('ascii'), 'probs': [float('%.6f' % v) for v in pq.reshape(-1)],
                   'floatAgree': int((pq.argmax(1) == pf_.argmax(1)).sum()), 'truth': ''.join(make.CLASSES[int(v)] if v else '.' for v in p['grid'].reshape(64))}, open(pf, 'w'))
        print('parity: %s (the stored bytes and the full weights name the same square on %d of 64)' % (pf, int((pq.argmax(1) == pf_.argmax(1)).sum())))
    return 0

if __name__ == '__main__':
    sys.exit(main(sys.argv))
