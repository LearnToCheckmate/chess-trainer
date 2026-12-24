// gates/board-reader/fast.c - SC5 (batch 18, B18). THE HEAVY HALF OF THE TRAINING (train.py), about three times as fast as the same sums in numpy.
// A layer of windows with its batch norm, forward and backward, and the 2x2 max. train.py compiles it into its work folder with the machine's own gcc and falls
// back to numpy where that fails; "train.py samecheck" holds the two against each other. Pictures lie as (N, H, W, C) with C filled up to a multiple of 16
// (Cs, Cp below); what is filled up is 0 and stays 0. ONE THREAD.
#include <stdlib.h>
#include <string.h>
#include <math.h>
typedef float V __attribute__((vector_size(64), aligned(4), may_alias));
#define INL static inline __attribute__((always_inline))
#define UN _Pragma("GCC unroll 8")
#define UP(c) ((c) == 1 ? 1 : ((c) + 15) / 16 * 16)      // the picture itself has one number a point and stays as it is
static const V Z = {0};

// P windows side by side times NV sixteens of answers. b: the first window's corner; rs: a row of the picture; kc: a row of the window; ps: from one window to the next
INL void fwd_(const int P, const int NV, const float *b, long rs, long k, long kc, long ps, const V *w, float *out, long os) {
  V a[5][5]; UN for (int p = 0; p < P; p++) UN for (int v = 0; v < NV; v++) a[p][v] = Z;
  for (long dy = 0; dy < k; dy++) { const float *q = b + dy * rs;
    for (long j = 0; j < kc; j++, w += NV) UN for (int p = 0; p < P; p++) { const V t = q[j + p * ps] - Z; UN for (int v = 0; v < NV; v++) a[p][v] += t * w[v]; } }
  UN for (int p = 0; p < P; p++) UN for (int v = 0; v < NV; v++) *(V *)(out + p * os + v * 16) = a[p][v];
}
// the slope on the weights: every input of the P windows times the slope of their answers
INL void gw_(const int P, const int NV, const float *b, long rs, long k, long kc, long ps, const float *d, long os, V *G) {
  V D[5][5]; UN for (int p = 0; p < P; p++) UN for (int v = 0; v < NV; v++) D[p][v] = *(const V *)(d + p * os + v * 16);
  for (long dy = 0; dy < k; dy++) { const float *q = b + dy * rs;
    for (long j = 0; j < kc; j++, G += NV) { V g[5]; UN for (int v = 0; v < NV; v++) g[v] = G[v];
      UN for (int p = 0; p < P; p++) { const V t = q[j + p * ps] - Z; UN for (int v = 0; v < NV; v++) g[v] += t * D[p][v]; }
      UN for (int v = 0; v < NV; v++) G[v] = g[v]; } }
}
// the slope on the inputs: the answers' slopes back through the weights (wt: for every place of the window, answers x inputs)
INL void gx_(const int P, const int CV, const float *d, long os, long Co, long k, long C, const V *wt, float *dx, long rs, long ps) {
  for (long dy = 0; dy < k; dy++) for (long x = 0; x < k; x++) {
    V a[5][5]; UN for (int p = 0; p < P; p++) UN for (int v = 0; v < CV; v++) a[p][v] = Z;
    for (long c = 0; c < Co; c++, wt += CV) UN for (int p = 0; p < P; p++) { const V t = d[p * os + c] - Z; UN for (int v = 0; v < CV; v++) a[p][v] += t * wt[v]; }
    float *q = dx + dy * rs + x * C; UN for (int p = 0; p < P; p++) UN for (int v = 0; v < CV; v++) *(V *)(q + p * ps + v * 16) += a[p][v]; }
}
#define PICK5(F, P, NV, ...) switch ((P) * 8 + (NV)) { \
  case 9: F(1, 1, __VA_ARGS__); break; case 10: F(1, 2, __VA_ARGS__); break; case 11: F(1, 3, __VA_ARGS__); break; case 12: F(1, 4, __VA_ARGS__); break; case 13: F(1, 5, __VA_ARGS__); break; \
  case 17: F(2, 1, __VA_ARGS__); break; case 18: F(2, 2, __VA_ARGS__); break; case 19: F(2, 3, __VA_ARGS__); break; case 20: F(2, 4, __VA_ARGS__); break; case 21: F(2, 5, __VA_ARGS__); break; \
  case 25: F(3, 1, __VA_ARGS__); break; case 26: F(3, 2, __VA_ARGS__); break; case 27: F(3, 3, __VA_ARGS__); break; case 28: F(3, 4, __VA_ARGS__); break; case 29: F(3, 5, __VA_ARGS__); break; \
  case 33: F(4, 1, __VA_ARGS__); break; case 34: F(4, 2, __VA_ARGS__); break; case 35: F(4, 3, __VA_ARGS__); break; case 36: F(4, 4, __VA_ARGS__); break; case 37: F(4, 5, __VA_ARGS__); break; \
  case 41: F(5, 1, __VA_ARGS__); break; case 42: F(5, 2, __VA_ARGS__); break; case 43: F(5, 3, __VA_ARGS__); break; case 44: F(5, 4, __VA_ARGS__); break; case 45: F(5, 5, __VA_ARGS__); break; }
static void fwd(long P, long NV, const float *b, long rs, long k, long kc, long ps, const V *w, float *out, long os) { PICK5(fwd_, P, NV, b, rs, k, kc, ps, w, out, os) }
static void gw(long P, long NV, const float *b, long rs, long k, long kc, long ps, const float *d, long os, V *G) { PICK5(gw_, P, NV, b, rs, k, kc, ps, d, os, G) }
static void gx(long P, long CV, const float *d, long os, long Co, long k, long C, const V *wt, float *dx, long rs, long ps) { PICK5(gx_, P, CV, d, os, Co, k, C, wt, dx, rs, ps) }

// at most five sixteens at a time: 1..5 in one go, more in goes of four (or three)
static int goes(long nv, long *at, long *n) { int g = 0; long a = 0; const long most = nv <= 5 ? 5 : nv % 4 && nv % 3 == 0 ? 3 : 4; while (a < nv) { at[g] = a; n[g] = nv - a < most ? nv - a : most; a += n[g]; g++; } return g; }

// one picture with its edges of zeros
static void edged(const float *x, long H, long W, long C, long Cs, long p, float *e) { const long rs = (W + 2 * p) * C; memset(e, 0, sizeof(float) * (H + 2 * p) * rs);
  for (long i = 0; i < H; i++) for (long j = 0; j < W; j++) memcpy(e + (i + p) * rs + (j + p) * C, x + (i * W + j) * Cs, sizeof(float) * C); }

// x (N,H,W,Cs), w (k*k*C, Co) -> yh, o (N,Ho,Wo,Cp). train: mu and var are taken from these pictures and given back; else they are given.
int conv_forward(long N, long H, long W, long C, long k, long s, long Ho, long Wo, long Co, const float *x, const float *w, const float *g, const float *b, float *mu, float *var, float eps, long train, float *yh, float *o) {
  const long Cs = UP(C), Cp = UP(Co), nv = Cp / 16, K = k * k * C, p = k / 2, rs = (W + 2 * p) * C, M = N * Ho * Wo; long at[16], n[16]; const int G = goes(nv, at, n);
  float *wp = aligned_alloc(64, sizeof(float) * K * Cp), *e = aligned_alloc(64, UP((H + 2 * p) * rs + 32) * sizeof(float)); double *s1 = calloc(Cp, 8), *s2 = calloc(Cp, 8); float *f1 = malloc(Cp * 4), *f2 = malloc(Cp * 4);
  if (!wp || !e || !s1 || !s2 || !f1 || !f2) return 1;
  for (int q = 0; q < G; q++) { float *t = wp + K * at[q] * 16; for (long r = 0; r < K; r++) for (long c = at[q] * 16; c < (at[q] + n[q]) * 16; c++) *t++ = c < Co ? w[r * Co + c] : 0; }
  for (long i = 0; i < N; i++) { edged(x + i * H * W * Cs, H, W, C, Cs, p, e); float *y = yh + i * Ho * Wo * Cp;
    for (int q = 0; q < G; q++) { const V *W_ = (const V *)(wp + K * at[q] * 16);
      for (long yo = 0; yo < Ho; yo++) for (long xo = 0; xo < Wo; xo += 5) fwd(Wo - xo < 5 ? Wo - xo : 5, n[q], e + yo * s * rs + xo * s * C, rs, k, k * C, s * C, W_, y + (yo * Wo + xo) * Cp + at[q] * 16, Cp); }
    if (train) { memset(f1, 0, Cp * 4); memset(f2, 0, Cp * 4); for (long r = 0; r < Ho * Wo; r++) for (long c = 0; c < Cp; c++) { const float v = y[r * Cp + c]; f1[c] += v; f2[c] += v * v; } for (long c = 0; c < Cp; c++) { s1[c] += f1[c]; s2[c] += f2[c]; } } }
  float *is = f1, *m = f2, *gg = (float *)s1, *bb = (float *)s2;
  if (train) for (long c = 0; c < Co; c++) { const double a = s1[c] / M, v = s2[c] / M - a * a; mu[c] = a; var[c] = v > 0 ? v : 0; }
  for (long c = 0; c < Cp; c++) { is[c] = c < Co ? 1.0f / sqrtf(var[c] + eps) : 0; m[c] = c < Co ? mu[c] : 0; gg[c] = c < Co ? g[c] : 0; bb[c] = c < Co ? b[c] : 0; }
  for (long r = 0; r < M; r++) { float *y = yh + r * Cp, *q = o + r * Cp;
#pragma GCC ivdep
    for (long c = 0; c < Cp; c++) { const float v = (y[c] - m[c]) * is[c], u = v * gg[c] + bb[c]; y[c] = v; q[c] = u > 0 ? u : 0; } }
  free(wp); free(e); free(s1); free(s2); free(f1); free(f2); return 0;
}

// d (N,Ho,Wo,Cp), the slope on o, is written over. dx may be NULL (the first layer needs none).
int conv_backward(long N, long H, long W, long C, long k, long s, long Ho, long Wo, long Co, const float *x, const float *w, const float *g, const float *var, float eps, const float *yh, const float *o, float *d, float *Gw, float *Gg, float *Gb, float *dx) {
  const long Cs = UP(C), Cp = UP(Co), nv = Cp / 16, K = k * k * C, p = k / 2, rs = (W + 2 * p) * C, M = N * Ho * Wo, cv = Cs / 16; long at[16], n[16], ax[16], nx[16]; const int G = goes(nv, at, n), X = goes(cv, ax, nx);
  const long E = UP((H + 2 * p) * rs + 32); float *e = aligned_alloc(64, E * 4), *ex = aligned_alloc(64, E * 4), *gp = aligned_alloc(64, sizeof(float) * K * Cp), *wt = aligned_alloc(64, sizeof(float) * k * k * Co * Cs);
  double *s1 = calloc(Cp, 8), *s2 = calloc(Cp, 8); float *f1 = malloc(Cp * 4), *f2 = malloc(Cp * 4), *gs = malloc(Cp * 4); if (!e || !ex || !gp || !wt || !s1 || !s2 || !f1 || !f2 || !gs) return 1;
  memset(gp, 0, sizeof(float) * K * Cp);
  if (dx) for (int q = 0; q < X; q++) { float *t = wt + k * k * Co * ax[q] * 16; for (long z = 0; z < k * k; z++) for (long c = 0; c < Co; c++) for (long j = ax[q] * 16; j < (ax[q] + nx[q]) * 16; j++) *t++ = j < C ? w[(z * C + j) * Co + c] : 0; }
  for (long i = 0; i < N; i++) { memset(f1, 0, Cp * 4); memset(f2, 0, Cp * 4);
    for (long r = i * Ho * Wo; r < (i + 1) * Ho * Wo; r++) { float *q = d + r * Cp; const float *u = o + r * Cp, *y = yh + r * Cp;
#pragma GCC ivdep
      for (long c = 0; c < Cp; c++) { const float v = u[c] > 0 ? q[c] : 0; q[c] = v; f1[c] += v; f2[c] += v * y[c]; } }
    for (long c = 0; c < Cp; c++) { s1[c] += f1[c]; s2[c] += f2[c]; } }
  for (long c = 0; c < Co; c++) { Gb[c] = s1[c]; Gg[c] = s2[c]; }
  for (long c = 0; c < Cp; c++) { gs[c] = c < Co ? g[c] / sqrtf(var[c] + eps) : 0; f1[c] = s1[c] / M; f2[c] = s2[c] / M; }
  for (long i = 0; i < N; i++) { float *D = d + i * Ho * Wo * Cp; const float *Y = yh + i * Ho * Wo * Cp;
    for (long r = 0; r < Ho * Wo; r++) { float *q = D + r * Cp; const float *y = Y + r * Cp;
#pragma GCC ivdep
      for (long c = 0; c < Cp; c++) q[c] = (q[c] - f1[c] - y[c] * f2[c]) * gs[c]; }
    edged(x + i * H * W * Cs, H, W, C, Cs, p, e);
    for (int q = 0; q < G; q++) for (long yo = 0; yo < Ho; yo++) for (long xo = 0; xo < Wo; xo += 5) gw(Wo - xo < 5 ? Wo - xo : 5, n[q], e + yo * s * rs + xo * s * C, rs, k, k * C, s * C, D + (yo * Wo + xo) * Cp + at[q] * 16, Cp, (V *)(gp + K * at[q] * 16));
    if (dx) { memset(ex, 0, E * 4);
      for (int q = 0; q < X; q++) for (long yo = 0; yo < Ho; yo++) for (long xo = 0; xo < Wo; xo += 5) gx(Wo - xo < 5 ? Wo - xo : 5, nx[q], D + (yo * Wo + xo) * Cp, Cp, Co, k, C, (const V *)(wt + k * k * Co * ax[q] * 16), ex + yo * s * rs + xo * s * C + ax[q] * 16, rs, s * C);
      float *t = dx + i * H * W * Cs; for (long y = 0; y < H; y++) for (long z = 0; z < W; z++) { float *a = t + (y * W + z) * Cs; const float *b = ex + (y + p) * rs + (z + p) * C; for (long c = 0; c < Cs; c++) a[c] = c < C ? b[c] : 0; } } }
  for (int q = 0; q < G; q++) { const float *t = gp + K * at[q] * 16; for (long r = 0; r < K; r++) for (long c = at[q] * 16; c < (at[q] + n[q]) * 16; c++, t++) if (c < Co) Gw[r * Co + c] = *t; }
  free(e); free(ex); free(gp); free(wt); free(s1); free(s2); free(f1); free(f2); free(gs); return 0;
}

void pool_forward(long N, long H, long W, long Cp, const float *h, float *o) { const long R = W * Cp;
  for (long i = 0; i < N; i++) for (long y = 0; y < H / 2; y++) for (long x = 0; x < W / 2; x++) { const float *a = h + (i * H + 2 * y) * R + 2 * x * Cp; float *q = o + ((i * (H / 2) + y) * (W / 2) + x) * Cp;
#pragma GCC ivdep
    for (long c = 0; c < Cp; c++) { const float u = a[c] > a[c + Cp] ? a[c] : a[c + Cp], v = a[c + R] > a[c + R + Cp] ? a[c + R] : a[c + R + Cp]; q[c] = u > v ? u : v; } } }
void pool_backward(long N, long H, long W, long Cp, const float *h, const float *o, const float *d, float *g) { const long R = W * Cp;
  for (long i = 0; i < N; i++) for (long y = 0; y < H / 2; y++) for (long x = 0; x < W / 2; x++) { const long A = (i * H + 2 * y) * R + 2 * x * Cp, B = ((i * (H / 2) + y) * (W / 2) + x) * Cp; const float *a = h + A, *q = o + B, *s = d + B; float *t = g + A;
#pragma GCC ivdep
    for (long c = 0; c < Cp; c++) { t[c] = a[c] == q[c] ? s[c] : 0; t[c + Cp] = a[c + Cp] == q[c] ? s[c] : 0; t[c + R] = a[c + R] == q[c] ? s[c] : 0; t[c + R + Cp] = a[c + R + Cp] == q[c] ? s[c] : 0; } } }

// make.py's two slow steps: what a letter's or an icon's outline leaves outside (every point joined to the corner by its sides, of the corner's own grey, becomes `to`) ...
int outside(unsigned char *a, long w, long h, int to) { const int from = a[0]; if (from == to) return 0; long *st = malloc(sizeof(long) * w * h); if (!st) return 1; long n = 0; st[n++] = 0; a[0] = to;
  while (n) { const long i = st[--n], x = i % w; const long nb[4] = {x ? i - 1 : -1, x < w - 1 ? i + 1 : -1, i - w, i + w < w * h ? i + w : -1}; for (int j = 0; j < 4; j++) if (nb[j] >= 0 && a[nb[j]] == from) { a[nb[j]] = to; st[n++] = nb[j]; } }
  free(st); return 0; }
// ... and a board laid straight: q are the eight numbers of the square-to-picture turn; four samples in each point, each the mean of its four neighbours by their nearness
void straighten(const float *g, long h, long w, const double *q, long rect, double sq, double pad, float *out) { static const double at[2] = {0.25, 0.75};
  for (long j = 0; j < rect; j++) for (long i = 0; i < rect; i++) { float t = 0;
    for (int s = 0; s < 4; s++) { const double U = ((i + at[s & 1]) / sq - pad / sq) / 8.0, V = ((j + at[s >> 1]) / sq - pad / sq) / 8.0, den = q[6] * U + q[7] * V + 1.0; double X = (q[0] * U + q[1] * V + q[2]) / den - 0.5, Y = (q[3] * U + q[4] * V + q[5]) / den - 0.5;
      X = X < 0 ? 0 : X > w - 1 ? w - 1 : X; Y = Y < 0 ? 0 : Y > h - 1 ? h - 1 : Y; const long x0 = (long)X, y0 = (long)Y, x1 = x0 + 1 < w ? x0 + 1 : w - 1, y1 = y0 + 1 < h ? y0 + 1 : h - 1; const float fx = X - x0, fy = Y - y0;
      t += (g[y0 * w + x0] * (1 - fx) + g[y0 * w + x1] * fx) * (1 - fy) + (g[y1 * w + x0] * (1 - fx) + g[y1 * w + x1] * fx) * fy; }
    out[j * rect + i] = t * 0.25f; } }
