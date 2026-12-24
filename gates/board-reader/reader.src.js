/* board-reader-1.js - THE PHONE READS A PICTURE OF A BOARD ITSELF. batch 18 SC5 (jobs/the-phone-reads-a-photo-of-a-board-itself-2026-12-23;
   his answer 281 A, 23 Dec 2026: no photo leaves the phone). THE APP LOADS THIS FILE AT THE FIRST SCAN AND NOT BEFORE (chess.jsx, readerLoad).
   BUILT, NOT WRITTEN BY HAND: gates/board-reader/export.py joins gates/board-reader/reader.src.js and the trained weights. Change the source.
   Nothing here asks the network for anything, and nothing here is a library from outside: plain JavaScript over arrays of numbers.
     find(grey, w, h)            where the board is: its four corners (top left, top right, bottom right, bottom left), or a square to start from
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
        var n = d.n, co = d.out, w = new Float32Array(n * co);
        for (var c = 0; c < co; c++) { var sc = d.scale[c]; for (var t = 0; t < n; t++) w[c * n + t] = raw[at++] * sc; }
        o.w = w; o.bias = new Float32Array(d.bias); o.n = n; o.out = co; o.k = d.k; o.s = d.s;
      }
      L.push(o);
    }
    if (at !== raw.length) throw new Error('board reader: the weights do not fit their layers');
    NET = L; return L;
  }
  function conv(inp, H, W, C, l) {
    var k = l.k, s = l.s, p = k >> 1, Ho = Math.floor((H + 2 * p - k) / s) + 1, Wo = Math.floor((W + 2 * p - k) / s) + 1, n = l.n, co = l.out;
    var out = new Float32Array(Ho * Wo * co), patch = new Float32Array(n), w = l.w, bias = l.bias;
    for (var oy = 0; oy < Ho; oy++) for (var ox = 0; ox < Wo; ox++) {
      var t = 0;
      for (var dy = 0; dy < k; dy++) {
        var y = oy * s + dy - p;
        for (var dx = 0; dx < k; dx++) {
          var x = ox * s + dx - p;
          if (y < 0 || y >= H || x < 0 || x >= W) { for (var z = 0; z < C; z++) patch[t++] = 0; }
          else { var at = (y * W + x) * C; for (var c = 0; c < C; c++) patch[t++] = inp[at + c]; }
        }
      }
      var o = (oy * Wo + ox) * co;
      for (var q = 0; q < co; q++) {
        var acc = bias[q], wa = q * n;
        for (var u = 0; u < n; u++) acc += patch[u] * w[wa + u];
        out[o + q] = acc > 0 ? acc : 0;
      }
    }
    return { v: out, H: Ho, W: Wo, C: co };
  }
  function pool(inp, H, W, C) {
    var Ho = H >> 1, Wo = W >> 1, out = new Float32Array(Ho * Wo * C);
    for (var y = 0; y < Ho; y++) for (var x = 0; x < Wo; x++) for (var c = 0; c < C; c++) {
      var a = inp[((2 * y) * W + 2 * x) * C + c], b = inp[((2 * y) * W + 2 * x + 1) * C + c], d = inp[((2 * y + 1) * W + 2 * x) * C + c], e = inp[((2 * y + 1) * W + 2 * x + 1) * C + c];
      out[(y * Wo + x) * C + c] = Math.max(Math.max(a, b), Math.max(d, e));
    }
    return { v: out, H: Ho, W: Wo, C: C };
  }
  /* one cut square (CROP x CROP, levels -0.2..1.2) to its 13 chances */
  function answer(sq) {
    var L = net(), cur = { v: new Float32Array(CROP * CROP), H: CROP, W: CROP, C: 1 }, i;
    for (i = 0; i < sq.length; i++) cur.v[i] = sq[i] - 0.5;
    for (i = 0; i < L.length; i++) {
      var l = L[i];
      if (l.kind === 'conv') cur = conv(cur.v, cur.H, cur.W, cur.C, l);
      else if (l.kind === 'pool') cur = pool(cur.v, cur.H, cur.W, cur.C);
      else {
        var o = new Float32Array(l.out), mx = -1e30, sum = 0;
        for (var c = 0; c < l.out; c++) { var acc = l.bias[c], wa = c * l.n; for (var t = 0; t < l.n; t++) acc += cur.v[t] * l.w[wa + t]; o[c] = acc; if (acc > mx) mx = acc; }
        for (c = 0; c < l.out; c++) { o[c] = Math.exp(o[c] - mx); sum += o[c]; }
        for (c = 0; c < l.out; c++) o[c] /= sum;
        return o;
      }
    }
    throw new Error('board reader: the network has no last layer');
  }
  /* WHAT A BOARD CAN HOLD: one king a side, no pawn on the first or last row. Where the 64 answers break that, the least costly change is
     made (the square most like a king becomes the king; a second king, or a pawn on an end row, takes its next answer) and the changed
     square is marked as not sure. grid and sure are changed in place; returns how many squares it changed. */
  function tidy(grid, probs, sure) {
    var changed = 0, i, c;
    var next = function (i, bar) { var best = -1, bp = -1; for (var c = 0; c < 13; c++) { if (bar(c)) continue; if (probs[i * 13 + c] > bp) { bp = probs[i * 13 + c]; best = c; } } return best; };
    for (var kc = 6; kc <= 12; kc += 6) {
      var have = []; for (i = 0; i < 64; i++) if (grid[i] === kc) have.push(i);
      if (have.length === 0) {
        var bi = -1, bp = -1; for (i = 0; i < 64; i++) if (grid[i] !== 6 && grid[i] !== 12 && probs[i * 13 + kc] > bp) { bp = probs[i * 13 + kc]; bi = i; }
        if (bi >= 0 && bp > 0.02) { grid[bi] = kc; sure[bi] = Math.min(sure[bi], 0.5); changed++; }
      } else if (have.length > 1) {
        have.sort(function (a, b) { return probs[b * 13 + kc] - probs[a * 13 + kc]; });
        for (var j = 1; j < have.length; j++) { i = have[j]; c = next(i, function (c) { return c === 6 || c === 12; }); if (c >= 0) { grid[i] = c; sure[i] = Math.min(sure[i], 0.5); changed++; } }
      }
    }
    for (i = 0; i < 64; i++) if ((i < 8 || i >= 56) && (grid[i] === 1 || grid[i] === 7)) {
      c = next(i, function (c) { return c === 1 || c === 7 || c === 6 || c === 12; }); if (c >= 0) { grid[i] = c; sure[i] = Math.min(sure[i], 0.5); changed++; }
    }
    return changed;
  }
  /* THE 64 SQUARES OF A PICTURE, as the picture shows them (row by row from its top left): grid (0 to 12, see CLASSES), sure (the chance of
     the answer given, 0 to 1; a square the rules changed is 0.5 at most), probs (64 x 13), placement (the FEN's first field read as if
     White were at the bottom). */
  function read(g, w, h, corners, opts) {
    var t0 = Date.now(), rect = levels(rectify(g, w, h, corners)), grid = new Array(64), sure = new Float32Array(64), probs = new Float32Array(64 * 13), sq = new Float32Array(CROP * CROP);
    for (var r = 0; r < 8; r++) for (var c = 0; c < 8; c++) {
      for (var i = 0; i < CROP; i++) for (var j = 0; j < CROP; j++) sq[i * CROP + j] = rect[(r * SQ + i) * RECT + c * SQ + j];
      var p = answer(sq), b = 0;
      for (var k = 1; k < 13; k++) if (p[k] > p[b]) b = k;
      grid[r * 8 + c] = b; sure[r * 8 + c] = p[b]; probs.set(p, (r * 8 + c) * 13);
    }
    var raw = grid.slice(), changed = (opts && opts.raw) ? 0 : tidy(grid, probs, sure);
    return { grid: grid, raw: raw, sure: sure, probs: probs, changed: changed, placement: placement(grid), ms: Date.now() - t0 };
  }
  function placement(grid) {
    var rows = [];
    for (var r = 0; r < 8; r++) { var s = '', e = 0; for (var c = 0; c < 8; c++) { var v = grid[r * 8 + c]; if (v) { if (e) { s += e; e = 0; } s += CLASSES[v]; } else e++; } if (e) s += e; rows.push(s); }
    return rows.join('/');
  }
  function turned(grid) { var o = new Array(64); for (var i = 0; i < 64; i++) o[i] = grid[63 - i]; return o; }
  /* WHICH SIDE IS AT THE BOTTOM, from where the pieces stand: how often each piece stood on each square in real games (DATA.side, counted
     by gates/board-reader/positions.js) for the picture as it is, against the picture turned half round. down: 'w' White is at the bottom,
     'b' Black is, null it cannot tell (the app then asks). odds is the difference of the two sums of logs: above 0 means White below. */
  function side(grid) {
    var S = DATA && DATA.side; if (!S) return { down: null, odds: 0 };
    var odds = 0, n = 0;
    for (var i = 0; i < 64; i++) { var v = grid[i]; if (!v) continue; n++; odds += S.logp[(v - 1) * 64 + i] - S.logp[(v - 1) * 64 + (63 - i)]; }
    return { down: odds > S.sure ? 'w' : (odds < -S.sure ? 'b' : null), odds: odds, pieces: n };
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
     them; a patch of nine samples evens out hatching and grain); the two colours' means apart, against how much each colour varies */
  function alternates(b, W, H, h, i0, j0) {
    var m = [0, 0], q = [0, 0], s4 = [0, 0, 0, 0], off = [[-0.3, -0.3], [0.3, -0.3], [-0.3, 0.3], [0.3, 0.3]], outside = 0;
    for (var r = 0; r < 8; r++) for (var c = 0; c < 8; c++) {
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
      var g = (s4[1] + s4[2]) * 0.5, par = (r + c) & 1; m[par] += g; q[par] += g * g;
    }
    var m0 = m[0] / 32, m1 = m[1] / 32, v0 = q[0] / 32 - m0 * m0, v1 = q[1] / 32 - m1 * m1;
    return { score: (m0 - m1) * (m0 - m1) / (v0 + v1 + 4), outside: outside / 9 };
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
    /* THE FRAME'S OWN FIT: the map is fitted again to the 49 places of the chosen frame alone, three times, each time taking for every
       place the nearest point of any strength within a narrower reach. A stray point beyond the board, or a point on a piece, no longer
       pulls the corners. */
    var best = cand[0], hh = L.h, reach = [0.2, 0.12, 0.08], fitted = 0;
    for (var pass = 0; pass < reach.length; pass++) {
      var src = [], dst = [];
      for (i = 0; i < 7; i++) for (j = 0; j < 7; j++) {
        var c0 = ap(hh, best.i + i, best.j + j), c1 = ap(hh, best.i + i + 1, best.j + j), c2 = ap(hh, best.i + i, best.j + j + 1);
        var step = Math.min(Math.hypot(c1[0] - c0[0], c1[1] - c0[1]), Math.hypot(c2[0] - c0[0], c2[1] - c0[1])), lim = reach[pass] * step, bd = lim * lim, bm = -1;
        for (k = 0; k < cr.pts.length; k++) { var ex = cr.pts[k].x - c0[0], ey = cr.pts[k].y - c0[1], ed = ex * ex + ey * ey; if (ed <= bd) { bd = ed; bm = k; } }
        if (bm >= 0) { src.push([best.i + i, best.j + j]); dst.push([cr.pts[bm].x, cr.pts[bm].y]); }
      }
      if (src.length < 12) break;
      var h2 = fitH(src, dst); if (!h2) break;
      hh = h2; fitted = src.length;
    }
    if (fitted) { var al2 = alternates(cr.blur, W, H, hh, best.i, best.j); best.score = al2.score; best.inside = fitted; }
    var c4 = [ap(hh, best.i - 1, best.j - 1), ap(hh, best.i + 7, best.j - 1), ap(hh, best.i + 7, best.j + 7), ap(hh, best.i - 1, best.j + 7)];
    /* the grid's own directions are not the picture's: the corners are named by where they lie */
    var sum = c4.map(function (p) { return p[0] + p[1]; }), dif = c4.map(function (p) { return p[0] - p[1]; });
    var arg = function (a, big) { var b = 0; for (var q = 1; q < 4; q++) if (big ? a[q] > a[b] : a[q] < a[b]) b = q; return b; };
    var tl = arg(sum, false), br = arg(sum, true), tr = arg(dif, true), bl = arg(dif, false);
    if (new Set([tl, tr, br, bl]).size !== 4) { var ord = [0, 1, 2, 3]; tl = ord[0]; tr = ord[1]; br = ord[2]; bl = ord[3]; }
    var corners = [c4[tl], c4[tr], c4[br], c4[bl]].map(function (p) { return [p[0] * f, p[1] * f]; });
    var found = best.inside >= 16 && best.score >= 1.5;
    return { found: found, guess: corners, count: L.count, inside: best.inside, score: best.score, points: cr.pts.length, why: found ? '' : 'weak grid' };
  }
  /* TWO SIZES: the picture made about 480 on its long side, and that halved. The smaller one is tried when the first finds no board or a
     poor one: there a pattern of dots or fine lines inside the dark squares has run together into grey and no longer looks like crossings. */
  function find(g0, w0, h0) {
    var start = function () { var s = 0.8 * Math.min(w0, h0), x = (w0 - s) / 2, y = (h0 - s) / 2; return [[x, y], [x + s, y], [x + s, y + s], [x, y + s]]; };
    var f = Math.max(1, Math.round(Math.max(w0, h0) / 480)), d = boxDown(g0, w0, h0, f), a = findAt(d.g, d.w, d.h, f), pick = a;
    if (!(a.found && a.inside >= 40 && a.score >= 4)) {
      var d2 = boxDown(d.g, d.w, d.h, 2), b = findAt(d2.g, d2.w, d2.h, f * 2);
      var worth = function (r) { return r.found ? r.inside * Math.min(r.score, 40) : 0; };
      if (worth(b) > worth(a)) pick = b;
      pick.sizes = 2;
    }
    pick.corners = pick.found ? pick.guess : start();
    return pick;
  }

  var api = { version: 1, CLASSES: CLASSES, grey: grey, find: find, read: read, side: side, placement: placement, turned: turned, tidy: tidy,
    bytes: DATA && DATA.bytes || 0, trained: DATA && DATA.trained || null,
    _rectify: rectify, _levels: levels, _answer: answer, _crossings: crossings, _boxDown: boxDown, SQ: SQ, PAD: PAD, CROP: CROP, RECT: RECT };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (root) root.CTBoardReader = api;
})(typeof window !== 'undefined' ? window : (typeof self !== 'undefined' ? self : null));
