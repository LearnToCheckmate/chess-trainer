/* board-reader-1.js - THE PHONE READS A PICTURE OF A BOARD ITSELF. batch 18 SC5 (jobs/the-phone-reads-a-photo-of-a-board-itself-2026-12-23;
   his answer 281 A, 23 Dec 2026: no photo leaves the phone). THE APP LOADS THIS FILE AT THE FIRST SCAN AND NOT BEFORE (chess.jsx, readerLoad).
   BUILT, NOT WRITTEN BY HAND: gates/board-reader/export.py joins gates/board-reader/reader.src.js and the trained weights. Change the source.
   Nothing here asks the network for anything, and nothing here is a library from outside: JavaScript over arrays of numbers, and the two sums that take the time
   once more as a small WebAssembly program (gates/board-reader/windows.c), used where the browser can run it.
     find(grey, w, h)            where the board is: its four corners (top left, top right, bottom right, bottom left), or a square to start from
     refine(grey, w, h, corners) corners set nearly right, put right by the crossings of the board's own squares
     read(grey, w, h, corners)   what stands on each of the 64 squares as the picture shows them, and how sure it is of each
     side(grid)                  which side is at the bottom of the picture, from where the kings and pawns stand, or that it cannot tell
   A picture is one grey number a point (0.299 R + 0.587 G + 0.114 B, 0 to 255), row by row; a point's place is counted from the
   picture's top left corner, so the middle of the first point is at 0.5. gates/board-reader/make.py does the same arithmetic in numpy
   (rectify, levels); gates/board-reader/measure.js holds the two to each other and counts the squares this file gets right. */
(function (root) {
  'use strict';
  var SQ = 32, PAD = 4, CROP = SQ + 2 * PAD, RECT = 8 * SQ + 2 * PAD;
  var CLASSES = ' PNBRQKpnbrqk';   /* the 13 answers; 0 is the empty square */
  var DATA = /*DATA*/null/*END*/;  /* the weights (one byte each), the layers, the table of where pieces stand: put in by export.py */

  function grey(rgba, w, h) {
    var g = new Float32Array(w * h);
    for (var i = 0, j = 0; i < g.length; i++, j += 4) g[i] = 0.299 * rgba[j] + 0.587 * rgba[j + 1] + 0.114 * rgba[j + 2];
    return g;
  }
  /* every f x f block of points becomes its mean; rows and columns left over at the far edges are dropped */
  function boxDown(g, w, h, f) {
    if (f <= 1) return { g: g, w: w, h: h };
    var w2 = Math.floor(w / f), h2 = Math.floor(h / f), o = new Float32Array(w2 * h2), k = 1 / (f * f);
    for (var y = 0; y < h2; y++) for (var x = 0; x < w2; x++) {
      var s = 0;
      for (var dy = 0; dy < f; dy++) { var at = (y * f + dy) * w + x * f; for (var dx = 0; dx < f; dx++) s += g[at + dx]; }
      o[y * w2 + x] = s * k;
    }
    return { g: o, w: w2, h: h2 };
  }
  /* the map that takes the unit square (0,0),(1,0),(1,1),(0,1) to four points */
  function squareToQuad(q) {
    var x0 = q[0][0], y0 = q[0][1], x1 = q[1][0], y1 = q[1][1], x2 = q[2][0], y2 = q[2][1], x3 = q[3][0], y3 = q[3][1];
    var dx1 = x1 - x2, dx2 = x3 - x2, sx = x0 - x1 + x2 - x3, dy1 = y1 - y2, dy2 = y3 - y2, sy = y0 - y1 + y2 - y3;
    var den = dx1 * dy2 - dx2 * dy1, g = 0, h = 0;
    if (!((Math.abs(sx) < 1e-12 && Math.abs(sy) < 1e-12) || Math.abs(den) < 1e-12)) { g = (sx * dy2 - dx2 * sy) / den; h = (dx1 * sy - sx * dy1) / den; }
    return [x1 - x0 + g * x1, x3 - x0 + h * x3, x0, y1 - y0 + g * y1, y3 - y0 + h * y3, y0, g, h];
  }
  /* THE BOARD STRAIGHTENED: 264 x 264, 32 points a square with a rim of 4. A large board is first made smaller by whole blocks, so that a
     square is 32 to 64 points wide; then every point of the result is the mean of four samples, each between its four neighbours. */
  function rectify(g0, w0, h0, corners) {
    var q = corners, d = function (a, b) { return Math.sqrt((q[a][0] - q[b][0]) * (q[a][0] - q[b][0]) + (q[a][1] - q[b][1]) * (q[a][1] - q[b][1])); };
    var side = Math.max(d(1, 0), d(2, 3), d(3, 0), d(2, 1)), f = Math.floor((side / 8) / SQ); if (f < 1) f = 1;
    var b = boxDown(g0, w0, h0, f), g = b.g, w = b.w, h = b.h;
    var m = squareToQuad([[q[0][0] / f, q[0][1] / f], [q[1][0] / f, q[1][1] / f], [q[2][0] / f, q[2][1] / f], [q[3][0] / f, q[3][1] / f]]);
    var out = new Float32Array(RECT * RECT), offs = [0.25, 0.75];
    for (var a = 0; a < 2; a++) for (var c = 0; c < 2; c++) {
      var oy = offs[a], ox = offs[c];
      for (var i = 0; i < RECT; i++) {
        var v = ((i + oy) / SQ - PAD / SQ) / 8;
        for (var j = 0; j < RECT; j++) {
          var u = ((j + ox) / SQ - PAD / SQ) / 8, den = m[6] * u + m[7] * v + 1;
          var X = (m[0] * u + m[1] * v + m[2]) / den - 0.5, Y = (m[3] * u + m[4] * v + m[5]) / den - 0.5;
          if (X < 0) X = 0; else if (X > w - 1) X = w - 1;
          if (Y < 0) Y = 0; else if (Y > h - 1) Y = h - 1;
          var xa = Math.floor(X), ya = Math.floor(Y), xb = xa + 1 < w ? xa + 1 : w - 1, yb = ya + 1 < h ? ya + 1 : h - 1, fx = X - xa, fy = Y - ya;
          out[i * RECT + j] += (g[ya * w + xa] * (1 - fx) + g[ya * w + xb] * fx) * (1 - fy) + (g[yb * w + xa] * (1 - fx) + g[yb * w + xb] * fx) * fy;
        }
      }
    }
    for (var k = 0; k < out.length; k++) out[k] *= 0.25;
    return out;
  }
  /* THE LEVELS: the grey that 3 points in 100 are darker than becomes 0 and the grey 3 in 100 are lighter than becomes 1, counted on the
     64 squares without the rim; kept between -0.2 and 1.2. Changes the array it is given. */
  function levels(rect) {
    var hist = new Int32Array(256), n = 0, i, j;
    for (i = PAD; i < PAD + 8 * SQ; i++) for (j = PAD; j < PAD + 8 * SQ; j++) {
      var v = Math.floor(rect[i * RECT + j] + 0.5); if (v < 0) v = 0; else if (v > 255) v = 255; hist[v]++; n++;
    }
    var lo = 0, hi = 255, cum = 0, gotLo = false;
    for (i = 0; i < 256; i++) { cum += hist[i]; if (!gotLo && cum >= 0.03 * n) { lo = i; gotLo = true; } if (cum >= 0.97 * n) { hi = i; break; } }
    var span = Math.max(hi - lo, 24);
    for (i = 0; i < rect.length; i++) { var x = (rect[i] - lo) / span; rect[i] = x < -0.2 ? -0.2 : (x > 1.2 ? 1.2 : x); }
    return rect;
  }

  /* ── THE NETWORK: layers of windows (each with its step, edges padded with zeros, then nothing below zero), a 2x2 max, one layer of answers.
     The weights are stored as one byte each with one scale for each output of a layer. Pictures are kept row by row, point by point, channel last. */
  var NET = null;
  function bytes(b64) {
    if (typeof atob === 'function') { var s = atob(b64), o = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) o[i] = s.charCodeAt(i); return o; }
    return new Uint8Array(Buffer.from(b64, 'base64'));
  }
  function net() {
    if (NET) return NET;
    if (!DATA || !DATA.layers) throw new Error('board reader: no weights in this file');
    var raw = new Int8Array(bytes(DATA.weights).buffer), at = 0, L = [];
    for (var i = 0; i < DATA.layers.length; i++) {
      var d = DATA.layers[i], o = { kind: d.kind };
      if (d.kind === 'conv' || d.kind === 'dense') {
        var n = d.n, co = d.out, w = new Float64Array(n * co);      /* laid out by what goes in, then by what comes out (see conv) */
        for (var c = 0; c < co; c++) { var sc = d.scale[c]; for (var t = 0; t < n; t++) w[t * co + c] = raw[at++] * sc; }
        o.w = w; o.bias = new Float64Array(d.bias); o.n = n; o.out = co; o.k = d.k; o.s = d.s;
      }
      L.push(o);
    }
    if (at !== raw.length) throw new Error('board reader: the weights do not fit their layers');
    NET = L; return L;
  }
  /* ONE LAYER OF WINDOWS. More than half of what a layer gives is nothing (all that is below zero), so the sums are taken by what goes in: a value that
     is nothing is passed over, every other is added to all answers of its window at once. That is twice as fast as one answer after another. */
  function conv(inp, H, W, C, l) {
    var k = l.k, s = l.s, p = k >> 1, Ho = Math.floor((H + 2 * p - k) / s) + 1, Wo = Math.floor((W + 2 * p - k) / s) + 1, co = l.out;
    var out = new Float64Array(Ho * Wo * co), acc = new Float64Array(co), w = l.w, bias = l.bias, q;
    for (var oy = 0; oy < Ho; oy++) for (var ox = 0; ox < Wo; ox++) {
      for (q = 0; q < co; q++) acc[q] = bias[q];
      for (var dy = 0; dy < k; dy++) {
        var y = oy * s + dy - p; if (y < 0 || y >= H) continue;
        for (var dx = 0; dx < k; dx++) {
          var x = ox * s + dx - p; if (x < 0 || x >= W) continue;
          var at = (y * W + x) * C, wa = (dy * k + dx) * C * co;
          for (var c = 0; c < C; c++, wa += co) { var v = inp[at + c]; if (v !== 0) for (q = 0; q < co; q++) acc[q] += v * w[wa + q]; }
        }
      }
      var o = (oy * Wo + ox) * co;
      for (q = 0; q < co; q++) out[o + q] = acc[q] > 0 ? acc[q] : 0;
    }
    return { v: out, H: Ho, W: Wo, C: co };
  }
  function pool(inp, H, W, C) {
    var Ho = H >> 1, Wo = W >> 1, out = new Float64Array(Ho * Wo * C);
    for (var y = 0; y < Ho; y++) for (var x = 0; x < Wo; x++) for (var c = 0; c < C; c++) {
      var a = inp[((2 * y) * W + 2 * x) * C + c], b = inp[((2 * y) * W + 2 * x + 1) * C + c], d = inp[((2 * y + 1) * W + 2 * x) * C + c], e = inp[((2 * y + 1) * W + 2 * x + 1) * C + c];
      out[(y * Wo + x) * C + c] = Math.max(Math.max(a, b), Math.max(d, e));
    }
    return { v: out, H: Ho, W: Wo, C: C };
  }
  /* THE SAME TWO SUMS THREE TO FIVE TIMES AS FAST, where the browser runs WebAssembly with SIMD (Safari and Chrome since 2021 to 2023): windows.c, compiled by windows.sh. It is
     given one block of memory, laid out once for all layers. A browser that cannot, or a page that may not, gets the plain JavaScript above it, and the same answers. */
  var WINDOWS = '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';
  var QUICK = null;      /* null: not tried yet; false: it cannot, or it was switched off */
  function quick() {
    if (QUICK !== null) return QUICK;
    QUICK = false;
    try {
      var L = net(), x = new WebAssembly.Instance(new WebAssembly.Module(bytes(WINDOWS)), {}).exports, at = x.__heap_base.value, H = CROP, W = CROP, C = 1, steps = [], i, o;
      var room = function (n) { at = (at + 15) & ~15; var a = at; at += n * 4; return a; }, inp = room(CROP * CROP);
      for (i = 0; i < L.length; i++) {
        var l = L[i], q = { kind: l.kind, H: H, W: W, C: C, from: inp, l: l };
        if (l.kind === 'conv') {
          if (l.out % 4) return false;
          H = Math.floor((H + 2 * (l.k >> 1) - l.k) / l.s) + 1; W = Math.floor((W + 2 * (l.k >> 1) - l.k) / l.s) + 1; q.w = room(l.n * l.out); q.b = room(l.out); q.cnt = room(q.H * q.W); q.idx = room(q.H * q.W * C); q.val = room(q.H * q.W * C); C = l.out;
        } else if (l.kind === 'pool') { H >>= 1; W >>= 1; }
        if (l.kind !== 'dense') { q.to = room(H * W * C); inp = q.to; }
        steps.push(q);
      }
      if (at > x.memory.buffer.byteLength) x.memory.grow(Math.ceil((at - x.memory.buffer.byteLength) / 65536));
      var F = new Float32Array(x.memory.buffer);
      steps.forEach(function (q) { if (q.kind === 'conv') { F.set(q.l.w, q.w >> 2); F.set(q.l.bias, q.b >> 2); } });
      QUICK = { x: x, F: F, steps: steps };
    } catch (e) { QUICK = false; }
    return QUICK;
  }
  /* what the last layer reads: the picture through every layer but the last */
  function before(sq) {
    var L = net(), Q = quick(), i, cur;
    if (Q) {
      var at = Q.steps[0].from >> 2;
      for (i = 0; i < sq.length; i++) Q.F[at + i] = sq[i] - 0.5;
      for (i = 0; i < Q.steps.length; i++) {
        var q = Q.steps[i];
        if (q.kind === 'conv') Q.x.conv(q.from, q.H, q.W, q.C, q.l.k, q.l.s, q.l.out, q.w, q.b, q.cnt, q.idx, q.val, q.to);
        else if (q.kind === 'pool') Q.x.pool(q.from, q.H, q.W, q.C, q.to);
        else return Q.F.subarray(q.from >> 2, (q.from >> 2) + q.l.n);
      }
    }
    cur = { v: new Float64Array(CROP * CROP), H: CROP, W: CROP, C: 1 };
    for (i = 0; i < sq.length; i++) cur.v[i] = sq[i] - 0.5;
    for (i = 0; i < L.length; i++) {
      var l = L[i];
      if (l.kind === 'conv') cur = conv(cur.v, cur.H, cur.W, cur.C, l);
      else if (l.kind === 'pool') cur = pool(cur.v, cur.H, cur.W, cur.C);
      else return cur.v;
    }
    throw new Error('board reader: the network has no last layer');
  }
  /* one cut square (CROP x CROP, levels -0.2..1.2) to its 13 chances */
  function answer(sq) {
    var L = net(), l = L[L.length - 1], v = before(sq), o = new Float64Array(l.bias), mx = -1e30, sum = 0, c;
    for (var t = 0; t < l.n; t++) { var a = v[t]; if (a !== 0) for (c = 0; c < l.out; c++) o[c] += a * l.w[t * l.out + c]; }
    for (c = 0; c < l.out; c++) if (o[c] > mx) mx = o[c];
    for (c = 0; c < l.out; c++) { o[c] = Math.exp(o[c] - mx); sum += o[c]; }
    for (c = 0; c < l.out; c++) o[c] /= sum;
    return o;
  }
  /* THE 64 SQUARES READ AS ONE BOARD. The network names each square by itself, and a set of pieces it has never seen it names less surely: whether a piece stands
     there and whose it is it knows, a bishop it may take for a pawn. A board is more than 64 squares, so what it holds together helps:
       - a side has one king, at most eight pawns, seldom a second queen or a third rook, bishop or knight; no pawn stands on an end row; two pawns of one side
         seldom stand on one file, and its two bishops never on one shade; a piece stands more often on some squares than on others (DATA.places, counted in real
         games, White below and Black below both tried);
       - squares the network answers alike are the same piece, and so are squares that LOOK alike in this very picture (unlike(), below), whatever it calls them.
     From each square's own best answer single squares change, then pairs of squares, then the names of one side's six looks are dealt again every way, for as long as
     that makes the whole more likely. What the network says of a square counts most: a square it is sure of stays, whatever the rest say.
     Returns the 64 answers, how sure of each (the chance of the answer given all the others; where the network alone would have said something
     else, a half at most), and which way round fitted better. */
  var AGAIN = 0.93, LIMIT = [0, 8, 2, 2, 2, 1, 1], CALM = 0.6, PLACES = 0.15, OVER = 4, ALIKE = 3, ALIKE_AT = 0.7, LOOKS = 1, ONE_FILE = 3.5, ONE_SHADE = 4;
  /* HOW UNLIKE TWO SQUARES OF ONE BOARD LOOK, whatever the network makes of them: each pair of one color laid over the other and moved up to a point and a half each
     way, the grey each square's own ground gives it allowed for (what lies between the two grounds is no difference), the middle of the square counting most.
     rect: the levelled board; col: 0 nothing, 1 White's, 2 Black's. Returns 64 x 64, the root of the mean square, -1 where two squares are not compared. */
  function unlike(rect, col) {
    var N = SQ * SQ, W = new Float64Array(N), ground = new Float64Array(64), D = new Float32Array(4096).fill(-1), sw = 0, y, x, i, n, u, v;
    for (y = 0; y < SQ; y++) for (x = 0; x < SQ; x++) { var e = Math.exp(-((y - 15.5) * (y - 15.5) + (x - 15.5) * (x - 15.5)) / 242); W[y * SQ + x] = e; sw += e; }
    for (i = 0; i < N; i++) W[i] /= sw;
    for (n = 0; n < 64; n++) {
      if (!col[n]) continue;
      var ring = [], y0 = PAD + (n >> 3) * SQ, x0 = PAD + (n & 7) * SQ;
      for (y = 0; y < SQ; y++) for (x = 0; x < SQ; x++) if (y < 3 || y >= SQ - 3 || x < 3 || x >= SQ - 3) ring.push(rect[(y0 + y) * RECT + x0 + x]);
      ring.sort(function (a, b) { return a - b; }); ground[n] = (ring[ring.length >> 1] + ring[(ring.length - 1) >> 1]) / 2;
    }
    var cost = function (u, v, dy, dx) {
      var d = ground[u] - ground[v], lo = d < 0 ? d : 0, hi = d > 0 ? d : 0, fy = Math.floor(dy), fx = Math.floor(dx), ty = dy - fy, tx = dx - fx, s = 0;
      for (var y = 0; y < SQ; y++) {
        var a = (PAD + (u >> 3) * SQ + y) * RECT + PAD + (u & 7) * SQ, b = (PAD + (v >> 3) * SQ + y + fy) * RECT + PAD + (v & 7) * SQ + fx;
        for (var x = 0; x < SQ; x++, a++, b++) {
          var o = rect[b]; if (tx || ty) o = (o * (1 - tx) + rect[b + 1] * tx) * (1 - ty) + (rect[b + RECT] * (1 - tx) + rect[b + RECT + 1] * tx) * ty;
          var e = rect[a] - o, q = e < lo ? lo - e : (e > hi ? e - hi : 0); s += W[y * SQ + x] * q * q;
        }
      }
      return s;
    };
    for (u = 0; u < 64; u++) for (v = u + 1; v < 64; v++) {
      if (!col[u] || col[u] !== col[v]) continue;
      var best = 1e9, by = 0, bx = 0, c, a, b;
      for (a = -1; a <= 1; a++) for (b = -1; b <= 1; b++) { c = cost(u, v, a, b); if (c < best) { best = c; by = a; bx = b; } }
      for (a = -1; a <= 1; a++) for (b = -1; b <= 1; b++) if (a || b) { c = cost(u, v, by + a / 2, bx + b / 2); if (c < best) best = c; }
      D[u * 64 + v] = D[v * 64 + u] = Math.sqrt(best);
    }
    return D;
  }
  function kind(c) { return c ? (c - 1) % 6 + 1 : 0; }
  function many(k, n) { if (!k) return 0; if (k === 6) return n === 0 ? -12 : -14 * (n - 1); if (k === 1) return n > 8 ? -14 * (n - 8) : 0; return n > LIMIT[k] ? -OVER * (n - LIMIT[k]) : 0; }
  function shades(i, j) { return ((i >> 3) + (i & 7) + (j >> 3) + (j & 7)) & 1; }       /* 1: one stands on a light square, the other on a dark one */
  function apart(i, j, c) { var k = kind(c); return k === 1 ? ((i & 7) === (j & 7) ? -ONE_FILE : 0) : (k === 3 && !shades(i, j) ? -ONE_SHADE : 0); }
  function whole(probs, D) {
    var lp = new Float64Array(832), like = new Float64Array(4096), mean = new Float64Array(64), size = new Float64Array(64), col = new Int8Array(64), num = [0, 0, 0], men = [], open = [], from = new Int8Array(64), T = DATA && DATA.places, best = null, i, j, a, b, c, d, y, n;
    for (i = 0; i < 64; i++) {
      var top = 0, w = 0, k = 0, m = 0, q = 0;
      for (c = 0; c < 13; c++) { var pr = probs[i * 13 + c]; if (pr > top) top = pr; if (c > 6) k += pr; else if (c > 0) w += pr; lp[i * 13 + c] = CALM * Math.log(pr > 1e-6 ? pr : 1e-6); m += lp[i * 13 + c] / 13; }
      for (c = 0; c < 13; c++) q += (lp[i * 13 + c] - m) * (lp[i * 13 + c] - m);
      mean[i] = m; size[i] = Math.sqrt(q);
      if (probs[i * 13] >= 0.9) continue;               /* where nothing stands is not asked again, and where something stands (less than 0.1 for nothing) something stays */
      col[i] = w >= k ? 1 : 2; if (probs[i * 13] < 0.5) num[col[i]]++; from[i] = probs[i * 13] < 0.1 ? 1 : 0; men.push(i); if (top < 0.995) open.push(i);
    }
    /* what a look tells: the log of how much likelier the distance is between two squares of one piece than between two pieces, counted on made boards of twelve sets
       the network had not seen. The distance is taken against this picture's own: the middle one of each piece's distance to the piece most like it, on
       squares of one shade and of two, since a piece on the other shade is never quite the same picture. */
    var base = [0.05, 0.05];
    if (D) for (d = 0; d < 2; d++) {
      var near = [];
      for (a = 0; a < men.length; a++) { var z = 9; for (b = 0; b < men.length; b++) { i = men[a]; j = men[b]; if (i !== j && D[i * 64 + j] >= 0 && D[i * 64 + j] < z && shades(i, j) === d) z = D[i * 64 + j]; } if (z < 9) near.push(z); }
      near.sort(function (x, y) { return x - y; }); if (near.length) base[d] = Math.max(0.01, near[near.length >> 1]);
    }
    for (a = 0; a < men.length; a++) for (b = a + 1; b < men.length; b++) {
      i = men[a]; j = men[b]; if (col[i] !== col[j]) continue;
      var s = 0; for (c = 0; c < 13; c++) s += (lp[i * 13 + c] - mean[i]) * (lp[j * 13 + c] - mean[j]);
      var v = ALIKE * (s / (size[i] * size[j]) - ALIKE_AT);
      if (D && D[i * 64 + j] >= 0) { d = shades(i, j); var l = Math.log(Math.max(0.3, D[i * 64 + j] / base[d])); v += LOOKS * Math.max(-3, Math.min(1.5, d ? 1.42 - 3.14 * l : 1.62 - 4.52 * l)); }
      like[i * 64 + j] = like[j * 64 + i] = v / Math.sqrt(Math.max(1, num[col[i]] - 1));
    }
    var link = function (i, c) { var s = 0; if (c) for (var a = 0; a < men.length; a++) { var k = men[a]; if (k !== i && y[k] === c) s += like[i * 64 + k] + apart(i, k, c); } return s; };
    for (var turn = 0; turn < 2; turn++) {
      var U = new Float64Array(832); y = new Int8Array(64); n = new Int32Array(13);
      for (a = 0; a < men.length; a++) {
        i = men[a]; b = from[i];
        for (c = b; c < 13; c++) { U[i * 13 + c] = lp[i * 13 + c] + (T ? PLACES * T[c * 64 + (turn ? 63 - i : i)] : 0) - ((i < 8 || i >= 56) && kind(c) === 1 ? 8 : 0); if (U[i * 13 + c] > U[i * 13 + b]) b = c; }
        y[i] = b; n[b]++;
      }
      var gain = function (i, c) { var a = y[i]; return a === c ? 0 : U[i * 13 + c] - U[i * 13 + a] + link(i, c) - link(i, a) + many(kind(a), n[a] - 1) - many(kind(a), n[a]) + many(kind(c), n[c] + 1) - many(kind(c), n[c]); };
      for (var round = 0; round < 12; round++) {
        var moved = 0;
        for (a = 0; a < men.length; a++) { i = men[a]; var bc = -1, bv = 1e-9; for (c = from[i]; c < 13; c++) { var g = gain(i, c); if (g > bv) { bv = g; bc = c; } } if (bc >= 0) { n[y[i]]--; y[i] = bc; n[bc]++; moved++; } }
        for (a = 0; a < open.length; a++) for (b = a + 1; b < open.length; b++) if (two(open[a], open[b])) moved++;
        for (c = 1; c < 8; c += 6) if (deal(c)) moved++;
        if (!moved) break;
      }
      var e = 0; for (a = 0; a < men.length; a++) e += U[men[a] * 13 + y[men[a]]] + 0.5 * link(men[a], y[men[a]]);
      for (c = 1; c < 13; c++) e += many(kind(c), n[c]);
      if (best && e <= best.e) continue;
      var sure = new Float32Array(64);
      for (i = 0; i < 64; i++) sure[i] = probs[i * 13];
      for (a = 0; a < men.length; a++) {
        i = men[a]; var sum = 0, own = 0; for (c = 0; c < 13; c++) { if (c >= from[i]) sum += Math.exp(gain(i, c) / CALM); if (probs[i * 13 + c] > probs[i * 13 + own]) own = c; }
        /* whether anything stands there the rest of the board cannot tell: that is the network's word alone. So a piece is no surer than its chance that something stands there, and a
           square read as empty loses a third of that chance: under 0.7 for nothing it is marked. A thumb over a square leaves about half and half (five of six such squares are marked);
           an empty square of strong grained wood seldom has less than 0.7, and a mark on every one of those would tell the player nothing */
        sure[i] = Math.min(1 / sum, own === y[i] ? 1 : 0.5, y[i] ? 1 - probs[i * 13] : (2 + probs[i * 13]) / 3);
      }
      best = { e: e, grid: Array.prototype.slice.call(y), sure: sure, turn: turn };
    }
    return best;
    /* two squares change at once, whatever to */
    function two(i, j) {
      var yi = y[i], yj = y[j], li = [], lj = [], L = like[i * 64 + j], c, k, bv = 1e-9, bi = -1, bj = -1; y[i] = y[j] = 0; n[yi]--; n[yj]--;
      for (c = 0; c < 13; c++) { li[c] = U[i * 13 + c] + link(i, c); lj[c] = U[j * 13 + c] + link(j, c); }
      var both = function (c, k) { return li[c] + lj[k] + (c === k && c ? L + apart(i, j, c) + many(kind(c), n[c] + 2) - many(kind(c), n[c]) : many(kind(c), n[c] + 1) - many(kind(c), n[c]) + many(kind(k), n[k] + 1) - many(kind(k), n[k])); }, now = both(yi, yj);
      for (c = from[i]; c < 13; c++) for (k = from[j]; k < 13; k++) { var g = both(c, k) - now; if (g > bv) { bv = g; bi = c; bj = k; } }
      y[i] = bi < 0 ? yi : bi; y[j] = bj < 0 ? yj : bj; n[y[i]]++; n[y[j]]++; return bi >= 0;
    }
    /* the names of one side's looks dealt again, all 720 ways: a set whose every bishop was taken for a pawn and every pawn for a king is put right in one step */
    function deal(w0) {
      var M = [], p = [0, 0, 0, 0, 0, 0], pick = null, most = -1e30, have = 0, a, b, c, d;
      for (a = 0; a < 6; a++) {
        var file = 0, shade = 0; M.push(new Float64Array(6));
        for (b = 0; b < men.length; b++) if (y[men[b]] === w0 + a) { for (c = 0; c < 6; c++) M[a][c] += U[men[b] * 13 + w0 + c]; for (d = b + 1; d < men.length; d++) if (y[men[d]] === w0 + a) { file += apart(men[b], men[d], 1); shade += apart(men[b], men[d], 3); } }
        for (c = 0; c < 6; c++) M[a][c] += many(c + 1, n[w0 + a]) + (c === 0 ? file : c === 2 ? shade : 0);
        have += M[a][a];
      }
      (function next(a, used, v) { if (a === 6) { if (v > most) { most = v; pick = p.slice(); } return; } for (var c = 0; c < 6; c++) if (!(used >> c & 1)) { p[a] = c; next(a + 1, used | 1 << c, v + M[a][c]); } })(0, 0, 0);
      if (!(most > have + 1e-6)) return false;
      var o = Array.prototype.slice.call(n); for (b = 0; b < men.length; b++) if (y[men[b]] >= w0 && y[men[b]] < w0 + 6) y[men[b]] = w0 + pick[y[men[b]] - w0];
      for (a = 0; a < 6; a++) n[w0 + pick[a]] = o[w0 + a];
      return true;
    }
  }
  /* THE 64 SQUARES OF A PICTURE, as the picture shows them (row by row from its top left), inside the corners given, which are first put right
     by the board's own crossings (refine; not with exact): grid (0 to 12, see CLASSES), sure (how sure of the answer given, 0 to 1), raw (what the network says of each square by itself) and top (its chance for that), probs (64 x 13), changed (how many
     squares the board as a whole changed), placement (the FEN's first field read as if White were at the bottom). */
  function read(g, w, h, corners, exact) {
    var t0 = Date.now(), frame = exact ? corners : refine(g, w, h, corners), rect = levels(rectify(g, w, h, frame)), raw = new Array(64), top = new Float32Array(64), probs = new Float32Array(64 * 13), sq = new Float32Array(CROP * CROP), i, k, n;
    /* one square, moved by (dx, dy) points and, with turn, mirrored: its 13 chances */
    var look = function (n, dx, dy, turn) {
      var y0 = (n >> 3) * SQ + dy, x0 = (n & 7) * SQ + dx;
      for (var i = 0; i < CROP; i++) { var y = y0 + i; y = y < 0 ? 0 : (y >= RECT ? RECT - 1 : y); for (var j = 0; j < CROP; j++) { var x = x0 + (turn ? CROP - 1 - j : j); x = x < 0 ? 0 : (x >= RECT ? RECT - 1 : x); sq[i * CROP + j] = rect[y * RECT + x]; } }
      return answer(sq);
    };
    var keep = function (n, p) { var b = 0; for (var k = 1; k < 13; k++) if (p[k] > p[b]) b = k; raw[n] = b; top[n] = p[b]; probs.set(p, n * 13); };
    for (n = 0; n < 64; n++) keep(n, look(n, 0, 0, false));
    /* A SQUARE IT IS NOT SURE OF IS LOOKED AT AGAIN, mirrored and moved by a point each way, and the four looks are weighed together: at most the 24 least sure ones */
    var order = []; for (n = 0; n < 64; n++) if (top[n] < AGAIN) order.push(n);
    order.sort(function (a, b) { return top[a] - top[b]; }); if (order.length > 24) order.length = 24;
    for (i = 0; i < order.length; i++) {
      n = order[i]; var A = [look(n, 0, 0, true), look(n, 1, 1, false), look(n, -1, -1, false)], p = new Float64Array(13), sum = 0;
      for (k = 0; k < 13; k++) { var l = Math.log(probs[n * 13 + k] + 1e-9); for (var m = 0; m < 3; m++) l += Math.log(A[m][k] + 1e-9); p[k] = Math.exp(l / 4); sum += p[k]; }
      for (k = 0; k < 13; k++) p[k] /= sum;
      keep(n, p);
    }
    var col = new Int8Array(64);
    for (i = 0; i < 64; i++) { var ws = 0, bs = 0; for (k = 1; k < 13; k++) if (k < 7) ws += probs[i * 13 + k]; else bs += probs[i * 13 + k]; col[i] = probs[i * 13] >= 0.5 ? 0 : (ws >= bs ? 1 : 2); }
    var W = whole(probs, unlike(rect, col)), changed = 0; for (i = 0; i < 64; i++) if (W.grid[i] !== raw[i]) changed++;
    return { grid: W.grid, sure: W.sure, raw: raw, top: top, probs: probs, changed: changed, corners: frame, placement: placement(W.grid), ms: Date.now() - t0 };
  }
  function placement(grid) {
    var rows = [];
    for (var r = 0; r < 8; r++) { var s = '', e = 0; for (var c = 0; c < 8; c++) { var v = grid[r * 8 + c]; if (v) { if (e) { s += e; e = 0; } s += CLASSES[v]; } else e++; } if (e) s += e; rows.push(s); }
    return rows.join('/');
  }
  function turned(grid) { var o = new Array(64); for (var i = 0; i < 64; i++) o[i] = grid[63 - i]; return o; }
  /* WHICH SIDE IS AT THE BOTTOM, from where the pieces stand: how often each piece stood on each square in real games (DATA.places, counted
     by gates/board-reader/positions.js) for the picture as it is, against the picture turned half round. down: 'w' White is at the bottom,
     'b' Black is, null it cannot tell (the app then asks). odds is the difference of the two sums of logs: above 0 means White below. */
  function side(grid) {
    var T = DATA && DATA.places; if (!T) return { down: null, odds: 0 };
    var odds = 0, n = 0;
    for (var i = 0; i < 64; i++) { var v = grid[i]; if (!v) continue; n++; odds += T[v * 64 + i] - T[v * 64 + (63 - i)]; }
    return { down: odds > DATA.sideSure ? 'w' : (odds < -DATA.sideSure ? 'b' : null), odds: odds, pieces: n };
  }

  /* ── WHERE THE BOARD IS. The picture is made small (about 480 on its long side), and at every point a ring of 16 samples five points out
     is asked the one thing only the meeting of four squares answers: opposite samples alike, samples a quarter turn on unlike. The strongest
     such points are joined into a grid (a cell of four first, then outward, with a fit that takes the slant) and the 8x8 frame is the one
     among the grids' possible places whose 64 squares alternate best. Returns found (false: the corners are a centred square to start from). */
  var RING = [[0, -5], [2, -5], [4, -4], [5, -2], [5, 0], [5, 2], [4, 4], [2, 5], [0, 5], [-2, 5], [-4, 4], [-5, 2], [-5, 0], [-5, -2], [-4, -4], [-2, -5]];
  function crossings(g, W, H) {
    var b = new Float32Array(W * H), t = new Float32Array(W * H), x, y, i;
    for (y = 0; y < H; y++) for (x = 0; x < W; x++) { var xl = x > 0 ? x - 1 : 0, xr = x < W - 1 ? x + 1 : W - 1; t[y * W + x] = (g[y * W + xl] + 2 * g[y * W + x] + g[y * W + xr]) * 0.25; }
    for (y = 0; y < H; y++) { var yu = y > 0 ? y - 1 : 0, yd = y < H - 1 ? y + 1 : H - 1; for (x = 0; x < W; x++) b[y * W + x] = (t[yu * W + x] + 2 * t[y * W + x] + t[yd * W + x]) * 0.25; }
    var R = new Float32Array(W * H), I = new Float32Array(16), off = new Int32Array(16);
    for (i = 0; i < 16; i++) off[i] = RING[i][1] * W + RING[i][0];
    for (y = 5; y < H - 5; y++) for (x = 5; x < W - 5; x++) {
      var at = y * W + x, sum = 0;
      for (i = 0; i < 16; i++) { I[i] = b[at + off[i]]; sum += I[i]; }
      var sr = 0, dr = 0;
      for (i = 0; i < 4; i++) sr += Math.abs(I[i] + I[i + 8] - I[i + 4] - I[i + 12]);
      for (i = 0; i < 8; i++) dr += Math.abs(I[i] - I[i + 8]);
      var local = (b[at] + b[at - 1] + b[at + 1] + b[at - W] + b[at + W]) * 0.2;
      R[at] = sr - dr - 16 * Math.abs(sum / 16 - local);
    }
    var pts = [];
    for (y = 6; y < H - 6; y++) for (x = 6; x < W - 6; x++) {
      var v = R[y * W + x]; if (v < 10) continue;
      var top = true;
      for (var dy = -3; dy <= 3 && top; dy++) for (var dx = -3; dx <= 3; dx++) { var o = R[(y + dy) * W + x + dx]; if (o > v || (o === v && (dy < 0 || (dy === 0 && dx < 0)))) { top = false; break; } }
      if (!top) continue;
      var sw = 0, sx = 0, sy = 0;
      for (dy = -2; dy <= 2; dy++) for (dx = -2; dx <= 2; dx++) { var q = R[(y + dy) * W + x + dx]; if (q > 0) { sw += q; sx += q * dx; sy += q * dy; } }
      pts.push({ x: x + sx / sw + 0.5, y: y + sy / sw + 0.5, r: v });
    }
    pts.sort(function (a, c) { return c.r - a.r; });
    if (pts.length > 500) pts.length = 500;
    /* a board's 49 crossings are about equally strong; wood grain, hatching and letters give many weak ones. The grid is built from the
       points at least three tenths as strong as the 30th strongest. */
    var cut = pts.length > 30 ? 0.3 * pts[29].r : 0, strong = pts.length;
    for (i = 0; i < pts.length; i++) if (pts[i].r < cut) { strong = i; break; }
    return { pts: pts, strong: strong, blur: b };
  }
  /* the eight numbers of the map that takes grid places (i, j) to points of the picture, fitted to every pair it is given (least squares) */
  function fitH(src, dst) {
    var n = src.length, A = [], i, j, k;
    for (i = 0; i < 8; i++) { A.push(new Float64Array(9)); }
    for (k = 0; k < n; k++) {
      var u = src[k][0], v = src[k][1], x = dst[k][0], y = dst[k][1];
      var r1 = [u, v, 1, 0, 0, 0, -u * x, -v * x, x], r2 = [0, 0, 0, u, v, 1, -u * y, -v * y, y];
      for (i = 0; i < 8; i++) for (j = 0; j < 9; j++) A[i][j] += r1[i] * r1[j] + r2[i] * r2[j];
    }
    for (i = 0; i < 8; i++) {
      var p = i; for (j = i + 1; j < 8; j++) if (Math.abs(A[j][i]) > Math.abs(A[p][i])) p = j;
      if (Math.abs(A[p][i]) < 1e-12) return null;
      var tmp = A[i]; A[i] = A[p]; A[p] = tmp;
      for (j = i + 1; j < 8; j++) { var f = A[j][i] / A[i][i]; if (f) for (k = i; k < 9; k++) A[j][k] -= f * A[i][k]; }
    }
    var h = new Float64Array(8);
    for (i = 7; i >= 0; i--) { var s = A[i][8]; for (j = i + 1; j < 8; j++) s -= A[i][j] * h[j]; h[i] = s / A[i][i]; }
    return h;
  }
  function ap(h, u, v) { var d = h[6] * u + h[7] * v + 1; return [(h[0] * u + h[1] * v + h[2]) / d, (h[3] * u + h[4] * v + h[5]) / d]; }
  function lattice(pts, W, H) {
    var n = pts.length, cell = 8, gw = Math.ceil(W / cell), gh = Math.ceil(H / cell), bins = [], i, j;
    for (i = 0; i < gw * gh; i++) bins.push([]);
    for (i = 0; i < n; i++) bins[Math.min(gh - 1, Math.floor(pts[i].y / cell)) * gw + Math.min(gw - 1, Math.floor(pts[i].x / cell))].push(i);
    var near = function (x, y, rad, used) {
      var best = -1, bd = rad * rad, x0 = Math.max(0, Math.floor((x - rad) / cell)), x1 = Math.min(gw - 1, Math.floor((x + rad) / cell)), y0 = Math.max(0, Math.floor((y - rad) / cell)), y1 = Math.min(gh - 1, Math.floor((y + rad) / cell));
      for (var by = y0; by <= y1; by++) for (var bx = x0; bx <= x1; bx++) { var B = bins[by * gw + bx]; for (var q = 0; q < B.length; q++) { var m = B[q]; if (used && used[m]) continue; var dx = pts[m].x - x, dy = pts[m].y - y, dd = dx * dx + dy * dy; if (dd <= bd) { bd = dd; best = m; } } }
      return best;
    };
    /* a square is at least a fortieth of the picture's long side (a board at least a fifth of it): the dots of a printer's screen and the
       lines of a hatching make grids of their own, far smaller than that */
    var best = null, seeds = Math.min(n, 70), minStep = Math.max(7, Math.max(W, H) / 40), maxStep = Math.max(W, H) / 5;
    for (var si = 0; si < seeds; si++) {
      if (best && best.worth >= 42) break;
      var p = pts[si];
      if (best && best.used[si]) continue;
      var nn = [];
      for (i = 0; i < n; i++) { if (i === si) continue; var dx = pts[i].x - p.x, dy = pts[i].y - p.y, dd = dx * dx + dy * dy; if (dd < minStep * minStep || dd > maxStep * maxStep) continue; nn.push([dd, i]); }
      nn.sort(function (a, b) { return a[0] - b[0]; }); if (nn.length > 6) nn.length = 6;
      for (var a = 0; a < nn.length; a++) for (var b = a + 1; b < nn.length; b++) {
        var A = pts[nn[a][1]], B = pts[nn[b][1]], ax = A.x - p.x, ay = A.y - p.y, bx = B.x - p.x, by = B.y - p.y;
        var la = Math.sqrt(nn[a][0]), lb = Math.sqrt(nn[b][0]), ratio = la / lb, cs = (ax * bx + ay * by) / (la * lb);
        if (ratio < 0.55 || ratio > 1.8 || Math.abs(cs) > 0.6) continue;
        var d = near(p.x + ax + bx, p.y + ay + by, 0.3 * Math.min(la, lb), null);
        if (d < 0 || d === si || d === nn[a][1] || d === nn[b][1]) continue;
        var got = grow([[0, 0, si], [1, 0, nn[a][1]], [1, 1, d], [0, 1, nn[b][1]]]);
        if (got && (!best || got.worth > best.worth)) best = got;
      }
    }
    return best;
    function grow(start) {
      var used = new Uint8Array(n), at = {}, list = [], k, i0 = 0, i1 = 1, j0 = 0, j1 = 1, h = null;
      for (k = 0; k < 4; k++) { used[start[k][2]] = 1; at[start[k][0] + ',' + start[k][1]] = start[k][2]; list.push(start[k]); }
      for (var round = 0; round < 12; round++) {
        h = fitH(list.map(function (e) { return [e[0], e[1]]; }), list.map(function (e) { return [pts[e[2]].x, pts[e[2]].y]; }));
        if (!h) return null;
        var added = 0;
        for (var i = i0 - 1; i <= i1 + 1; i++) for (var j = j0 - 1; j <= j1 + 1; j++) {
          if (at[i + ',' + j] !== undefined) continue;
          if (Math.max(i1, i) - Math.min(i0, i) > 9 || Math.max(j1, j) - Math.min(j0, j) > 9) continue;
          var c = ap(h, i, j), cx = ap(h, i + 1, j), cy = ap(h, i, j + 1);
          var step = Math.min(Math.hypot(cx[0] - c[0], cx[1] - c[1]), Math.hypot(cy[0] - c[0], cy[1] - c[1]));
          if (!(step > minStep * 0.7) || step > maxStep * 1.5 || c[0] < 0 || c[1] < 0 || c[0] > W || c[1] > H) continue;
          var m = near(c[0], c[1], 0.22 * step, used);
          if (m < 0) continue;
          used[m] = 1; at[i + ',' + j] = m; list.push([i, j, m]); added++;
        }
        for (k = 0; k < list.length; k++) { if (list[k][0] < i0) i0 = list[k][0]; if (list[k][0] > i1) i1 = list[k][0]; if (list[k][1] < j0) j0 = list[k][1]; if (list[k][1] > j1) j1 = list[k][1]; }
        if (!added) break;
      }
      /* WORTH: the points it holds, times how full its own window is. A grid laid slantwise through the crossings (steps of half a
         diagonal) holds every crossing too, and a few stray points at the squares' middles, but half its places are empty. */
      var worth = list.length * list.length / ((i1 - i0 + 1) * (j1 - j0 + 1));
      return { count: list.length, worth: worth, list: list, h: h, used: used, i0: i0, i1: i1, j0: j0, j1: j1 };
    }
  }
  /* how well 64 squares alternate: each square's ground is the middle of four small patches near its corners (a piece seldom reaches
     them; a patch of nine samples evens out hatching and grain). Every square is held against its neighbours beside and under it, not against the whole board: a
     glare or a shadow that runs across it makes a dark square here lighter than a light one there, but never than the one beside it. The mean step between
     neighbours, light less dark, against how much it varies */
  function alternates(b, W, H, h, i0, j0) {
    var G = new Float64Array(64), s4 = [0, 0, 0, 0], off = [[-0.3, -0.3], [0.3, -0.3], [-0.3, 0.3], [0.3, 0.3]], outside = 0, r, c;
    for (r = 0; r < 8; r++) for (c = 0; c < 8; c++) {
      for (var k = 0; k < 4; k++) {
        var acc = 0;
        for (var a = -1; a <= 1; a++) for (var e = -1; e <= 1; e++) {
          var pt = ap(h, i0 - 1 + c + 0.5 + off[k][0] + 0.09 * a, j0 - 1 + r + 0.5 + off[k][1] + 0.09 * e), x = Math.floor(pt[0]), y = Math.floor(pt[1]);
          if (x < 0 || y < 0 || x >= W || y >= H) { outside++; x = x < 0 ? 0 : (x >= W ? W - 1 : x); y = y < 0 ? 0 : (y >= H ? H - 1 : y); }
          acc += b[y * W + x];
        }
        s4[k] = acc / 9;
      }
      s4.sort(function (a, z) { return a - z; });
      G[r * 8 + c] = (s4[1] + s4[2]) * 0.5;
    }
    var m = 0, q = 0, n = 0;
    for (r = 0; r < 8; r++) for (c = 0; c < 8; c++) for (k = 0; k < 2; k++) {
      if (k ? r === 7 : c === 7) continue;
      var d = (G[r * 8 + c] - G[k ? r * 8 + 8 + c : r * 8 + c + 1]) * ((r + c) & 1 ? -1 : 1); m += d; q += d * d; n++;
    }
    m /= n; q = q / n - m * m;
    return { score: m * m / (q + 4), outside: outside / 9 };
  }
  /* THE FRAME'S OWN FIT: the map is fitted again to the 49 places of one frame alone, each time taking for every place the nearest point of any
     strength within a narrower reach. A stray point beyond the board, or a point on a piece, no longer pulls the corners. Returns the map
     and how many of the 49 places it rests on (0: too few were found, and the map is the one that was given), and whole: whether three or more of them lie on each of the frame's four edges. */
  function fitFrame(pts, h, i0, j0, reach, least) {
    var n = 0, whole = false;
    for (var pass = 0; pass < reach.length; pass++) {
      var src = [], dst = [], rim = [0, 0, 0, 0];
      for (var i = 0; i < 7; i++) for (var j = 0; j < 7; j++) {
        var c0 = ap(h, i0 + i, j0 + j), c1 = ap(h, i0 + i + 1, j0 + j), c2 = ap(h, i0 + i, j0 + j + 1);
        var step = Math.min(Math.hypot(c1[0] - c0[0], c1[1] - c0[1]), Math.hypot(c2[0] - c0[0], c2[1] - c0[1])), lim = reach[pass] * step, bd = lim * lim, bm = -1;
        for (var k = 0; k < pts.length; k++) { var ex = pts[k].x - c0[0], ey = pts[k].y - c0[1], ed = ex * ex + ey * ey; if (ed <= bd) { bd = ed; bm = k; } }
        if (bm >= 0) { src.push([i0 + i, j0 + j]); dst.push([pts[bm].x, pts[bm].y]); if (i === 0) rim[0]++; if (i === 6) rim[1]++; if (j === 0) rim[2]++; if (j === 6) rim[3]++; }
      }
      if (src.length < least) break;
      var h2 = fitH(src, dst); if (!h2) break;
      h = h2; n = src.length; whole = Math.min(rim[0], rim[1], rim[2], rim[3]) >= 3;
    }
    return { h: h, n: n, whole: whole };
  }
  /* A FRAME PUT NEARLY RIGHT IS PUT RIGHT. The corners a finger set, or the finder's on a small picture, are a few hundredths of the board off; the 49
     crossings inside the board say where it really is. The picture is cut to the frame and made as small as leaves a square about 26 points wide, the
     crossings are looked for there, and the map is fitted to those that lie near their places. Where fewer than 20 are found, or a corner would move
     by more than a third of a square, the corners stay as they were given. */
  function refine(g0, w0, h0, corners) {
    var d = function (a, b) { return Math.hypot(corners[a][0] - corners[b][0], corners[a][1] - corners[b][1]); }, sq = (d(0, 1) + d(1, 2) + d(2, 3) + d(3, 0)) / 32;
    if (!(sq > 8)) return corners;
    var f = Math.max(1, Math.round(sq / 26)), xs = corners.map(function (p) { return p[0]; }), ys = corners.map(function (p) { return p[1]; }), m = sq;
    var x0 = Math.max(0, Math.floor(Math.min.apply(null, xs) - m)), y0 = Math.max(0, Math.floor(Math.min.apply(null, ys) - m)), x1 = Math.min(w0, Math.ceil(Math.max.apply(null, xs) + m)), y1 = Math.min(h0, Math.ceil(Math.max.apply(null, ys) + m));
    var w = x1 - x0, h = y1 - y0; if (w < 48 || h < 48) return corners;
    var cut = new Float32Array(w * h); for (var y = 0; y < h; y++) cut.set(g0.subarray((y0 + y) * w0 + x0, (y0 + y) * w0 + x1), y * w);
    var b = boxDown(cut, w, h, f), cr = crossings(spread(b.g), b.w, b.h);
    var map = fitH([[-1, -1], [7, -1], [7, 7], [-1, 7]], corners.map(function (p) { return [(p[0] - x0) / f, (p[1] - y0) / f]; })); if (!map) return corners;
    var fit = fitFrame(cr.pts, map, 0, 0, [0.34, 0.2, 0.12, 0.08], 20); if (!fit.n) return corners;
    var out = [[-1, -1], [7, -1], [7, 7], [-1, 7]].map(function (p) { var q = ap(fit.h, p[0], p[1]); return [q[0] * f + x0, q[1] * f + y0]; });
    for (var i = 0; i < 4; i++) if (!(Math.hypot(out[i][0] - corners[i][0], out[i][1] - corners[i][1]) < 0.34 * sq)) return corners;
    return out;
  }
  /* the greys of a small picture spread so that the 2nd and the 98th hundredth are 0 and 255: glare and a dim room do not weaken the test */
  function spread(g) {
    var hist = new Int32Array(256), i, n = g.length;
    for (i = 0; i < n; i++) { var v = g[i] | 0; hist[v < 0 ? 0 : (v > 255 ? 255 : v)]++; }
    var lo = 0, hi = 255, cum = 0, got = false;
    for (i = 0; i < 256; i++) { cum += hist[i]; if (!got && cum >= 0.02 * n) { lo = i; got = true; } if (cum >= 0.98 * n) { hi = i; break; } }
    var k = 255 / Math.max(hi - lo, 20), o = new Float32Array(n);
    for (i = 0; i < n; i++) o[i] = (g[i] - lo) * k;
    return o;
  }
  /* one try on one small picture (f: how many points of the whole picture one of its points stands for) */
  function findAt(g, W, H, f) {
    if (W < 40 || H < 40) return { found: false, why: 'small' };
    var cr = crossings(spread(g), W, H), L = cr.strong >= 4 ? lattice(cr.pts.slice(0, cr.strong), W, H) : null;
    if (!L || L.count < 12) return { found: false, why: 'no grid', points: cr.pts.length, count: L ? L.count : 0 };
    /* the frame: seven crossings each way; where the grid found is shorter, every place that holds it is tried */
    var cand = [], si = L.i1 - L.i0, sj = L.j1 - L.j0, i, j, k;
    var ia = si <= 6 ? L.i1 - 6 : L.i0, ib = si <= 6 ? L.i0 : L.i1 - 6, ja = sj <= 6 ? L.j1 - 6 : L.j0, jb = sj <= 6 ? L.j0 : L.j1 - 6;
    for (i = ia; i <= ib; i++) for (j = ja; j <= jb; j++) {
      var inside = 0; for (k = 0; k < L.list.length; k++) { var e = L.list[k]; if (e[0] >= i && e[0] <= i + 6 && e[1] >= j && e[1] <= j + 6) inside++; }
      var al = alternates(cr.blur, W, H, L.h, i, j);
      cand.push({ i: i, j: j, inside: inside, score: al.score, outside: al.outside, rank: al.score * (inside / L.list.length) / (1 + al.outside / 16) });
    }
    cand.sort(function (a, b) { return b.rank - a.rank; });
    var best = cand[0], fit = fitFrame(cr.pts, L.h, best.i, best.j, [0.2, 0.12, 0.08], 12), hh = fit.h;
    if (fit.n) { var al2 = alternates(cr.blur, W, H, hh, best.i, best.j); best.score = al2.score; best.inside = fit.n; }
    var c4 = [ap(hh, best.i - 1, best.j - 1), ap(hh, best.i + 7, best.j - 1), ap(hh, best.i + 7, best.j + 7), ap(hh, best.i - 1, best.j + 7)];
    /* the grid's own directions are not the picture's: the corners are named by where they lie */
    var sum = c4.map(function (p) { return p[0] + p[1]; }), dif = c4.map(function (p) { return p[0] - p[1]; });
    var arg = function (a, big) { var b = 0; for (var q = 1; q < 4; q++) if (big ? a[q] > a[b] : a[q] < a[b]) b = q; return b; };
    var tl = arg(sum, false), br = arg(sum, true), tr = arg(dif, true), bl = arg(dif, false);
    if (new Set([tl, tr, br, bl]).size !== 4) { var ord = [0, 1, 2, 3]; tl = ord[0]; tr = ord[1]; br = ord[2]; bl = ord[3]; }
    var corners = [c4[tl], c4[tr], c4[br], c4[bl]].map(function (p) { return [p[0] * f, p[1] * f]; });
    /* the squares alternate; or, where glare has bleached them, enough crossings lie in one grid and reach all four edges of the frame, which nothing but a board gives */
    var found = best.inside >= 16 && best.score >= 1.5 || best.inside >= 24 && fit.whole && best.score >= 0.8;
    return { found: found, guess: corners, count: L.count, inside: best.inside, score: best.score, whole: fit.whole, points: cr.pts.length, why: found ? '' : 'weak grid' };
  }
  /* a picture softened three times by the mean of 2r+1 points each way, which is close to a round blur; patterns finer than that are gone */
  function soften(g, W, H, r) {
    var a = g, n = 2 * r + 1;
    for (var pass = 0; pass < 6; pass++) {
      var o = new Float32Array(W * H), wide = pass % 2 === 0, L = wide ? W : H, M = wide ? H : W, st = wide ? 1 : W, up = wide ? W : 1;
      for (var m = 0; m < M; m++) {
        var base = m * up, s = 0, i;
        for (i = -r; i <= r; i++) s += a[base + (i < 0 ? 0 : (i >= L ? L - 1 : i)) * st];
        for (i = 0; i < L; i++) { o[base + i * st] = s / n; var ad = i + r + 1, rm = i - r; s += a[base + (ad >= L ? L - 1 : ad) * st] - a[base + (rm < 0 ? 0 : rm) * st]; }
      }
      a = o;
    }
    return a;
  }
  /* the light made even: every point less the mean about it, against how much the points about it differ */
  function even(g, W, H, r) {
    var m = soften(g, W, H, r), n = W * H, d = new Float32Array(n), i, o = new Float32Array(n);
    for (i = 0; i < n; i++) d[i] = Math.abs(g[i] - m[i]);
    var s = soften(d, W, H, r);
    for (i = 0; i < n; i++) { var v = 128 + 50 * (g[i] - m[i]) / (s[i] + 2.5); o[i] = v < 0 ? 0 : (v > 255 ? 255 : v); }
    return o;
  }
  /* UP TO FOUR TRIES: the picture made about 480 on its long side; that halved, where a pattern of dots or fine lines inside the dark squares has run
     together into grey and no longer looks like crossings; the first one softened, for coarse dots and for a faint board under a grainy photo; and its light made
     even, for a glare or a shadow across the board. The later ones are made only when those before found no board or a poor one, and the best of them is taken. */
  function find(g0, w0, h0) {
    var start = function () { var s = 0.8 * Math.min(w0, h0), x = (w0 - s) / 2, y = (h0 - s) / 2; return [[x, y], [x + s, y], [x + s, y + s], [x, y + s]]; };
    var f = Math.max(1, Math.round(Math.max(w0, h0) / 480)), d = boxDown(g0, w0, h0, f), pick = findAt(d.g, d.w, d.h, f), tries = 1;
    var good = function (r) { return r.found && r.inside >= 40 && r.score >= 4; }, worth = function (r) { return r.found ? r.inside * Math.min(r.score, 40) : 0; };
    if (!good(pick)) { var h = boxDown(d.g, d.w, d.h, 2), b = findAt(h.g, h.w, h.h, f * 2); if (worth(b) > worth(pick)) pick = b; tries = 2; }
    if (!good(pick)) { var c = findAt(soften(d.g, d.w, d.h, 3), d.w, d.h, f); if (worth(c) > worth(pick)) pick = c; tries = 3; }
    if (!good(pick)) { var e = findAt(even(soften(d.g, d.w, d.h, 1), d.w, d.h, 20), d.w, d.h, f); if (worth(e) > worth(pick)) pick = e; tries = 4; }
    pick.tries = tries; pick.corners = pick.found ? pick.guess : start();
    return pick;
  }

  var api = { version: 1, CLASSES: CLASSES, grey: grey, find: find, refine: refine, read: read, side: side, placement: placement, turned: turned, whole: whole,
    bytes: DATA && DATA.bytes || 0, trained: DATA && DATA.trained || null,
    quick: function (on) { if (on === false) QUICK = false; else if (on === true) QUICK = null; return !!quick(); },   /* whether the WebAssembly sums are used; false and true switch them, for a test of both */
    _rectify: rectify, _levels: levels, _answer: answer, _unlike: unlike, _crossings: crossings, _boxDown: boxDown, SQ: SQ, PAD: PAD, CROP: CROP, RECT: RECT };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (root) root.CTBoardReader = api;
})(typeof window !== 'undefined' ? window : (typeof self !== 'undefined' ? self : null));
