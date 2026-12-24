// gates/board-reader/fast.c - SC5 (batch 18, B18). THE HEAVY HALF OF THE TRAINING (train.py), about three times as fast as the same sums in numpy.
// A layer of windows with its batch norm, forward and backward, and the 2x2 max. train.py compiles it into its work folder with the machine's own gcc and falls
// back to numpy where that fails; "train.py samecheck" holds the two against each other. Pictures lie as (N, H, W, C) with C filled up to a multiple of 16
// (Cs, Cp below); what is filled up is 0 and stays 0. ONE THREAD.
// Where the processor has a unit for whole matrices (Intel AMX, bf16) the three sums of a layer go through it while the network LEARNS: its numbers are half as long, so a
// step differs from the numpy one in the third digit, which learning does not mind; reading (train 0) never uses it. amx(0) switches it off.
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

// ── the matrix unit ──
static int AMX = -1;
#if defined(__AMX_BF16__) && defined(__AVX512BF16__)
#include <immintrin.h>
#include <stdint.h>
#include <unistd.h>
#include <sys/syscall.h>
typedef uint16_t half;
static int amx_on(void) { if (AMX < 0) AMX = syscall(SYS_arch_prctl, 0x1023, 18) == 0; return AMX; }      // the kernel is asked once for the right to use it
static void amx_start(void) { struct { uint8_t palette, start, res[14]; uint16_t colsb[16]; uint8_t rows[16]; } __attribute__((packed, aligned(64))) c; memset(&c, 0, sizeof c); c.palette = 1; for (int i = 0; i < 8; i++) { c.colsb[i] = 64; c.rows[i] = 16; } _tile_loadconfig(&c); }
// C (M x N) += or = A (M x K, halves, row by row) times B (K x N in panels of 16 answers, the halves of two rows side by side). M and N in sixteens, K in 32s
static void tmul(long M, long N, long K, const half *A, long lda, const half *B, float *C, long ldc, int add) {
  for (long i = 0; i < M; i += 32) for (long j = 0; j < N; j += 32) { const int m2 = M - i >= 32, n2 = N - j >= 32; float *c = C + i * ldc + j; const half *a = A + i * lda, *b = B + j * K; const long st = ldc * 4, sa = lda * 2;
    if (add) { _tile_loadd(0, c, st); if (n2) _tile_loadd(1, c + 16, st); if (m2) { _tile_loadd(2, c + 16 * ldc, st); if (n2) _tile_loadd(3, c + 16 * ldc + 16, st); } } else { _tile_zero(0); _tile_zero(1); _tile_zero(2); _tile_zero(3); }
    for (long k = 0; k < K; k += 32) { _tile_loadd(4, a + k, sa); _tile_loadd(6, b + k * 16, 64); _tile_dpbf16ps(0, 4, 6); if (n2) { _tile_loadd(7, b + K * 16 + k * 16, 64); _tile_dpbf16ps(1, 4, 7); }
      if (m2) { _tile_loadd(5, a + 16 * lda + k, sa); _tile_dpbf16ps(2, 5, 6); if (n2) _tile_dpbf16ps(3, 5, 7); } }
    _tile_stored(0, c, st); if (n2) _tile_stored(1, c + 16, st); if (m2) { _tile_stored(2, c + 16 * ldc, st); if (n2) _tile_stored(3, c + 16 * ldc + 16, st); } } }
static void halves(const float *a, half *b, long n) { long i = 0; for (; i + 16 <= n; i += 16) _mm256_storeu_si256((__m256i *)(b + i), (__m256i)_mm512_cvtneps_pbh(_mm512_loadu_ps(a + i))); if (i < n) { const __mmask16 m = (1u << (n - i)) - 1; _mm256_mask_storeu_epi16(b + i, m, (__m256i)_mm512_cvtneps_pbh(_mm512_maskz_loadu_ps(m, a + i))); } }
static inline __m512i pair(const half *a, const half *b) { return _mm512_or_si512(_mm512_cvtepu16_epi32(_mm256_loadu_si256((const __m256i *)a)), _mm512_slli_epi32(_mm512_cvtepu16_epi32(_mm256_loadu_si256((const __m256i *)b)), 16)); }
// rows (R x N, halves; R even, N in sixteens) into the panels tmul takes as B
static void panels(const half *a, long R, long N, half *B) { for (long r = 0; r < R; r += 2) for (long j = 0; j < N; j += 16) _mm512_storeu_si512(B + j * R + r * 16, pair(a + r * N + j, a + (r + 1) * N + j)); }
// sixteen rows of sixteen numbers turned over, as halves: a (stride sa) -> b (stride sb)
static void turn16(const float *a, long sa, half *b, long sb) { __m512 r[16], t[16]; for (int i = 0; i < 16; i++) r[i] = _mm512_loadu_ps(a + i * sa);
  for (int i = 0; i < 16; i += 2) { t[i] = _mm512_unpacklo_ps(r[i], r[i + 1]); t[i + 1] = _mm512_unpackhi_ps(r[i], r[i + 1]); }
  for (int i = 0; i < 16; i += 4) for (int j = 0; j < 2; j++) { r[i + 2 * j] = (__m512)_mm512_unpacklo_pd((__m512d)t[i + j], (__m512d)t[i + j + 2]); r[i + 2 * j + 1] = (__m512)_mm512_unpackhi_pd((__m512d)t[i + j], (__m512d)t[i + j + 2]); }
  for (int i = 0; i < 16; i += 8) for (int j = 0; j < 4; j++) { t[i + j] = _mm512_shuffle_f32x4(r[i + j], r[i + j + 4], 0x88); t[i + j + 4] = _mm512_shuffle_f32x4(r[i + j], r[i + j + 4], 0xdd); }
  for (int j = 0; j < 8; j++) { _mm256_storeu_si256((__m256i *)(b + j * sb), (__m256i)_mm512_cvtneps_pbh(_mm512_shuffle_f32x4(t[j], t[j + 8], 0x88))); _mm256_storeu_si256((__m256i *)(b + (j + 8) * sb), (__m256i)_mm512_cvtneps_pbh(_mm512_shuffle_f32x4(t[j], t[j + 8], 0xdd))); } }
#define U32(c) (((c) + 31) / 32 * 32)
// what goes in, window by window, as rows of halves (Xb: Mp x Kp), for nb pictures from x on; the rows and columns filled up are 0
static void windows(const float *x, long nb, long H, long W, long C, long Cs, long k, long s, long Ho, long Wo, long Mp, long Kp, float *e, half *eh, half *Xb) { const long p = k / 2, rs = (W + 2 * p) * C, seg = k * C; half *q = Xb;
  for (long i = 0; i < nb; i++) { edged(x + i * H * W * Cs, H, W, C, Cs, p, e); halves(e, eh, (H + 2 * p) * rs);
    for (long yo = 0; yo < Ho; yo++) for (long xo = 0; xo < Wo; xo++, q += Kp) { for (long dy = 0; dy < k; dy++) memcpy(q + dy * seg, eh + (yo * s + dy) * rs + xo * s * C, seg * 2); if (Kp > k * seg) memset(q + k * seg, 0, (Kp - k * seg) * 2); } }
  memset(q, 0, (Xb + Mp * Kp - q) * 2); }
static long chunk(long Ho, long Wo) { const long a = Ho * Wo; return a >= 400 ? 1 : 400 / a > 0 ? 400 / a : 1; }
static void *room(size_t n) { return aligned_alloc(64, (n + 127) / 64 * 64); }
static int fwd_amx(long N, long H, long W, long C, long k, long s, long Ho, long Wo, long Co, const float *x, const float *w, float *yh) { const long Cs = UP(C), Cp = UP(Co), K = k * k * C, Kp = U32(K), nb = chunk(Ho, Wo), P = Ho * Wo, Mm = U32(nb * P), E = (H + 2 * (k / 2)) * (W + 2 * (k / 2)) * C;
  half *wr = room(Kp * Cp * 2), *wb = room(Kp * Cp * 2), *Xb = room(Mm * Kp * 2), *eh = room(E * 2 + 64); float *e = room(E * 4 + 128), *Y = room(Mm * Cp * 4); if (!wr || !wb || !Xb || !eh || !e || !Y) return 1;
  memset(wr, 0, Kp * Cp * 2); for (long r = 0; r < K; r++) halves(w + r * Co, wr + r * Cp, Co); panels(wr, Kp, Cp, wb); amx_start();
  for (long i = 0; i < N; i += nb) { const long n = N - i < nb ? N - i : nb, M = n * P, Mp = U32(M); windows(x + i * H * W * Cs, n, H, W, C, Cs, k, s, Ho, Wo, Mp, Kp, e, eh, Xb); tmul(Mp, Cp, Kp, Xb, Kp, wb, Y, Cp, 0); memcpy(yh + i * P * Cp, Y, M * Cp * 4); }
  _tile_release(); free(wr); free(wb); free(Xb); free(eh); free(e); free(Y); return 0; }
// Gt gets the slope on the weights turned over (Cp x Kp); dx, where wanted, the slope on what went in
static int bwd_amx(long N, long H, long W, long C, long k, long s, long Ho, long Wo, long Co, const float *x, const float *w, const float *d, float *Gw, float *dx) {
  const long Cs = UP(C), Cp = UP(Co), C32 = U32(Co), K = k * k * C, Kp = U32(K), nb = chunk(Ho, Wo), P = Ho * Wo, Mm = U32(nb * P), p = k / 2, rs = (W + 2 * p) * C, E = (H + 2 * p) * rs, seg = k * C;
  half *Xb = room(Mm * Kp * 2), *Xp = room(Mm * Kp * 2), *Dt = room(Cp * Mm * 2), *Dh = room(Mm * C32 * 2), *wt = room(C32 * Kp * 2), *wp = room(C32 * Kp * 2), *eh = room(E * 2 + 64); float *e = room(E * 4 + 128), *Gt = room(Cp * Kp * 4), *X = room(Mm * Kp * 4), *z = room(16 * Cp * 4); if (!Xb || !Xp || !Dt || !Dh || !wt || !wp || !eh || !e || !Gt || !X || !z) return 1;
  memset(Gt, 0, Cp * Kp * 4); if (dx) { memset(wt, 0, C32 * Kp * 2); float *t = X; for (long c = 0; c < Co; c++) { for (long r = 0; r < K; r++) t[r] = w[r * Co + c]; halves(t, wt + c * Kp, K); } panels(wt, C32, Kp, wp); } amx_start();
  for (long i = 0; i < N; i += nb) { const long n = N - i < nb ? N - i : nb, M = n * P, Mp = U32(M); const float *D = d + i * P * Cp;
    windows(x + i * H * W * Cs, n, H, W, C, Cs, k, s, Ho, Wo, Mp, Kp, e, eh, Xb); panels(Xb, Mp, Kp, Xp);
    for (long r = 0; r < Mp; r += 16) { const float *q = D + r * Cp; long sq = Cp; if (r + 16 > M) { memset(z, 0, 16 * Cp * 4); if (r < M) memcpy(z, q, (M - r) * Cp * 4); q = z; } for (long c = 0; c < Cp; c += 16) turn16(q + c, sq, Dt + c * Mp + r, Mp); }
    tmul(Cp, Kp, Mp, Dt, Mp, Xp, Gt, Kp, 1);
    if (dx) { for (long r = 0; r < M; r++) { halves(D + r * Cp, Dh + r * C32, Cp); if (C32 > Cp) memset(Dh + r * C32 + Cp, 0, (C32 - Cp) * 2); } memset(Dh + M * C32, 0, (Mp - M) * C32 * 2); tmul(Mp, Kp, C32, Dh, C32, wp, X, Kp, 0);
      for (long a = 0; a < n; a++) { memset(e, 0, E * 4); const float *q = X + a * P * Kp; for (long yo = 0; yo < Ho; yo++) for (long xo = 0; xo < Wo; xo++, q += Kp) for (long dy = 0; dy < k; dy++) { float *t = e + (yo * s + dy) * rs + xo * s * C; const float *u = q + dy * seg; for (long j = 0; j < seg; j++) t[j] += u[j]; }
        float *t = dx + (i + a) * H * W * Cs; for (long y = 0; y < H; y++) for (long g = 0; g < W; g++) { float *v = t + (y * W + g) * Cs; const float *b = e + (y + p) * rs + (g + p) * C; for (long c = 0; c < Cs; c++) v[c] = c < C ? b[c] : 0; } } } }
  _tile_release(); for (long r = 0; r < K; r++) for (long c = 0; c < Co; c++) Gw[r * Co + c] = Gt[c * Kp + r];
  free(Xb); free(Xp); free(Dt); free(Dh); free(wt); free(wp); free(eh); free(e); free(Gt); free(X); free(z); return 0; }
#else
static int amx_on(void) { return 0; }
#define fwd_amx(...) 1
#define bwd_amx(...) 1
#endif
int amx(int on) { AMX = on ? -1 : 0; return amx_on(); }

// x (N,H,W,Cs), w (k*k*C, Co) -> yh, o (N,Ho,Wo,Cp). train: mu and var are taken from these pictures and given back; else they are given.
int conv_forward(long N, long H, long W, long C, long k, long s, long Ho, long Wo, long Co, const float *x, const float *w, const float *g, const float *b, float *mu, float *var, float eps, long train, float *yh, float *o) {
  const long Cs = UP(C), Cp = UP(Co), nv = Cp / 16, K = k * k * C, p = k / 2, rs = (W + 2 * p) * C, M = N * Ho * Wo; long at[16], n[16]; const int G = goes(nv, at, n);
  float *wp = aligned_alloc(64, sizeof(float) * K * Cp), *e = aligned_alloc(64, UP((H + 2 * p) * rs + 32) * sizeof(float)); double *s1 = calloc(Cp, 8), *s2 = calloc(Cp, 8); float *f1 = malloc(Cp * 4), *f2 = malloc(Cp * 4);
  if (!wp || !e || !s1 || !s2 || !f1 || !f2) return 1;
  for (int q = 0; q < G; q++) { float *t = wp + K * at[q] * 16; for (long r = 0; r < K; r++) for (long c = at[q] * 16; c < (at[q] + n[q]) * 16; c++) *t++ = c < Co ? w[r * Co + c] : 0; }
  const int unit = train && amx_on(); if (unit && fwd_amx(N, H, W, C, k, s, Ho, Wo, Co, x, w, yh)) return 1;
  for (long i = 0; i < N; i++) { float *y = yh + i * Ho * Wo * Cp; if (!unit) edged(x + i * H * W * Cs, H, W, C, Cs, p, e);
    if (!unit) for (int q = 0; q < G; q++) { const V *W_ = (const V *)(wp + K * at[q] * 16);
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
  const int unit = amx_on();
  for (long i = 0; i < N; i++) { float *D = d + i * Ho * Wo * Cp; const float *Y = yh + i * Ho * Wo * Cp;
    for (long r = 0; r < Ho * Wo; r++) { float *q = D + r * Cp; const float *y = Y + r * Cp;
#pragma GCC ivdep
      for (long c = 0; c < Cp; c++) q[c] = (q[c] - f1[c] - y[c] * f2[c]) * gs[c]; }
    if (unit) continue;
    edged(x + i * H * W * Cs, H, W, C, Cs, p, e);
    for (int q = 0; q < G; q++) for (long yo = 0; yo < Ho; yo++) for (long xo = 0; xo < Wo; xo += 5) gw(Wo - xo < 5 ? Wo - xo : 5, n[q], e + yo * s * rs + xo * s * C, rs, k, k * C, s * C, D + (yo * Wo + xo) * Cp + at[q] * 16, Cp, (V *)(gp + K * at[q] * 16));
    if (dx) { memset(ex, 0, E * 4);
      for (int q = 0; q < X; q++) for (long yo = 0; yo < Ho; yo++) for (long xo = 0; xo < Wo; xo += 5) gx(Wo - xo < 5 ? Wo - xo : 5, nx[q], D + (yo * Wo + xo) * Cp, Cp, Co, k, C, (const V *)(wt + k * k * Co * ax[q] * 16), ex + yo * s * rs + xo * s * C + ax[q] * 16, rs, s * C);
      float *t = dx + i * H * W * Cs; for (long y = 0; y < H; y++) for (long z = 0; z < W; z++) { float *a = t + (y * W + z) * Cs; const float *b = ex + (y + p) * rs + (z + p) * C; for (long c = 0; c < Cs; c++) a[c] = c < C ? b[c] : 0; } } }
  if (unit) { if (bwd_amx(N, H, W, C, k, s, Ho, Wo, Co, x, w, d, Gw, dx)) return 1; } else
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
