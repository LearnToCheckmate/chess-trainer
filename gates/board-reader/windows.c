// gates/board-reader/windows.c - SC5 (batch 18, B18). THE TWO SUMS OF THE PHONE'S READER THAT TAKE ITS TIME, for WebAssembly with SIMD: a layer of windows and the 2x2 max.
// reader.src.js holds this file compiled (WINDOWS, as text) and does the same sums in plain JavaScript where a browser cannot run it. windows.sh compiles it again and
// says whether the text in reader.src.js is this file's. No library, no memory of its own but what the page hands it (from __heap_base on).
#include <wasm_simd128.h>
typedef const float *in;
#define V wasm_v128_load
#define X(v) wasm_f32x4_splat(v)
// acc += the sum of n inputs (1 to 4) times their weights; co is a multiple of 4
static inline void add4(float *a, long co, in p, in q, in r, in s, float f, float g, float h, float i) { const v128_t F = X(f), G = X(g), H = X(h), I = X(i);
  for (long c = 0; c < co; c += 4) wasm_v128_store(a + c, wasm_f32x4_add(V(a + c), wasm_f32x4_add(wasm_f32x4_add(wasm_f32x4_mul(F, V(p + c)), wasm_f32x4_mul(G, V(q + c))), wasm_f32x4_add(wasm_f32x4_mul(H, V(r + c)), wasm_f32x4_mul(I, V(s + c)))))); }
static inline void add1(float *a, long co, in p, float f) { const v128_t F = X(f); for (long c = 0; c < co; c += 4) wasm_v128_store(a + c, wasm_f32x4_add(V(a + c), wasm_f32x4_mul(F, V(p + c)))); }
// x (H, W, C) -> out (Ho, Wo, co), nothing below zero. w: what goes in (window row, window column, C) by what comes out (co). More than half of what goes in is
// nothing, so the list of what is something is made once for each point (idx, val: H*W*C each, cnt: H*W) and only that is summed, four at a time.
__attribute__((export_name("conv"))) void conv(in x, long H, long W, long C, long k, long s, long co, in w, in bias, int *cnt, int *idx, float *val, float *out) { const long p = k / 2, Ho = (H + 2 * p - k) / s + 1, Wo = (W + 2 * p - k) / s + 1; const v128_t zero = X(0);
  for (long i = 0; i < H * W; i++) { int n = 0; int *a = idx + i * C; float *v = val + i * C; for (long c = 0; c < C; c++) { const float f = x[i * C + c]; a[n] = c; v[n] = f; n += f != 0; } cnt[i] = n; }
  for (long oy = 0; oy < Ho; oy++) for (long ox = 0; ox < Wo; ox++, out += co) { for (long c = 0; c < co; c += 4) wasm_v128_store(out + c, V(bias + c));
    for (long dy = 0; dy < k; dy++) { const long y = oy * s + dy - p; if (y < 0 || y >= H) continue; for (long dx = 0; dx < k; dx++) { const long z = ox * s + dx - p; if (z < 0 || z >= W) continue;
      const long i = y * W + z, n = cnt[i]; const int *a = idx + i * C; const float *v = val + i * C; in b = w + (dy * k + dx) * C * co; long j = 0;
      for (; j + 4 <= n; j += 4) add4(out, co, b + a[j] * co, b + a[j + 1] * co, b + a[j + 2] * co, b + a[j + 3] * co, v[j], v[j + 1], v[j + 2], v[j + 3]); for (; j < n; j++) add1(out, co, b + a[j] * co, v[j]); } }
    for (long c = 0; c < co; c += 4) wasm_v128_store(out + c, wasm_f32x4_pmax(zero, V(out + c))); } }
__attribute__((export_name("pool"))) void pool(in x, long H, long W, long C, float *out) { for (long y = 0; y < H / 2; y++) for (long z = 0; z < W / 2; z++, out += C) { in a = x + (2 * y * W + 2 * z) * C, b = a + W * C;
    for (long c = 0; c < C; c += 4) wasm_v128_store(out + c, wasm_f32x4_max(wasm_f32x4_max(V(a + c), V(a + C + c)), wasm_f32x4_max(V(b + c), V(b + C + c)))); } }
