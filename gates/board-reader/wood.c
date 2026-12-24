// gates/board-reader/wood.c - SC6 (batch 18, B18). DRAWS A REAL CHESS BOARD WITH TURNED PIECES, seen through a camera. Compiled and called by wood.py, which makes the pieces, the
// textures, the light and the camera's faults. Units: a square of the board is 1; the board lies on z = 0 from (0,0) to (8,8), x to the right and y away from White, z up.
// A piece is a turned profile R(z) (a table of the radius over its height) with what is cut into it or stands on it, by its kind: a rook's battlements, a bishop's slit, a queen's points,
// a king's cross; a knight has a turned foot and a head cut out of a silhouette with a table of its thickness. A ray walks through the piece's own cylinder in short steps to the first
// point that is inside, and halves the last step. Shadows come from a map of the pieces seen from the light.
#include <math.h>
#include <stdlib.h>
#include <string.h>
#define NZ 256
#define TW 64
#define TH 96
typedef struct { float x, y, turn, H, rmax, shade, gloss, z0; int kind; float R[NZ], p[8], T[TH * TW]; } piece;      // kind 1 pawn 2 knight 3 bishop 4 rook 5 queen 6 king; p: numbers of the kind; T: a knight's half thickness
typedef struct { float o[3], x[3], y[3], z[3], f, cx, cy; int w, h; } camera;        // z looks into the picture, y down
typedef struct { float d[3], power, soft; } lamp;                                    // d: from the scene to the light
typedef struct { const float *tex; int n; float x0, size; } ground;                  // a grey picture of the table with the board in it, n x n, covering size x size from (x0, x0)

static inline float cl(float v, float a, float b) { return v < a ? a : v > b ? b : v; }
// is the point (x, y, z), given in the piece's own frame, inside it
static int inside(const piece *q, float x, float y, float z) {
  if (z < 0 || z > q->H) return 0; const float r2 = x * x + y * y, u = z / q->H * (NZ - 1); const int i = (int)u; const float R = q->R[i] + (q->R[i + 1 < NZ ? i + 1 : i] - q->R[i]) * (u - i); const int in = r2 < R * R;
  switch (q->kind) {
    case 2: if (z < q->p[0]) return in; { const float a = (x + q->p[1]) / (2 * q->p[1]) * (TW - 1), b = (q->H - z) / (q->H - q->p[0]) * (TH - 1); if (a < 0 || a > TW - 1.01f || b < 0 || b > TH - 1.01f) return 0; const int ia = (int)a, ib = (int)b; const float fa = a - ia, fb = b - ib, *t = q->T + ib * TW + ia;
        return fabsf(y) < (t[0] * (1 - fa) + t[1] * fa) * (1 - fb) + (t[TW] * (1 - fa) + t[TW + 1] * fa) * fb; }
    case 3: if (!in) return 0; return !(x > q->p[1] && fabsf((z - q->p[0]) - (x - q->p[1]) * q->p[2]) < q->p[3]);             // the slit: from p1 outwards, p0 high, slope p2, half as wide as p3
    case 4: if (!in) return 0; if (z > q->p[0]) { const float r = sqrtf(r2); if (r < q->p[1]) return 0; const float a = atan2f(y, x) * q->p[2] / (2 * (float)M_PI); if (a - floorf(a) < q->p[3]) return 0; } else if (z > q->p[4] && r2 < q->p[1] * q->p[1]) return 0; return 1;
    case 5: if (!in) return 0; if (z > q->p[0] && r2 > q->p[4] * q->p[4]) { const float a = atan2f(y, x) * q->p[2] / (2 * (float)M_PI), s = fabsf(a - floorf(a) - 0.5f) * 2; if (z - q->p[0] > q->p[1] * s) return 0; } return 1;   // points: the rim is cut in notches p1 deep
    case 6: if (z < q->p[0]) return in; { const float c = z - q->p[0]; return fabsf(y) < q->p[2] && ((fabsf(x) < q->p[1] * (1 + 0.5f * fabsf(c - q->p[4]) / q->p[4])) || (fabsf(c - q->p[4]) < q->p[1] && fabsf(x) < q->p[3])); }   // the cross
    default: return in; } }
// where the ray o + t d first meets the piece (t > 0, before far); 0 when it does not. n gets the way the surface faces there
static float meet(const piece *q, const float *o, const float *d, float far, float *n) {
  const float ca = cosf(q->turn), sa = sinf(q->turn), px = o[0] - q->x, py = o[1] - q->y, ox = ca * px + sa * py, oy = -sa * px + ca * py, dx = ca * d[0] + sa * d[1], dy = -sa * d[0] + ca * d[1], oz = o[2] - q->z0, dz = d[2];
  const float A = dx * dx + dy * dy, B = ox * dx + oy * dy, C = ox * ox + oy * oy - q->rmax * q->rmax; float t0, t1; if (A < 1e-9f) { if (C > 0) return 0; t0 = 0; t1 = far; } else { const float D = B * B - A * C; if (D <= 0) return 0; const float s = sqrtf(D); t0 = (-B - s) / A; t1 = (-B + s) / A; }
  if (fabsf(dz) > 1e-9f) { float a = -oz / dz, b = (q->H - oz) / dz; if (a > b) { const float c = a; a = b; b = c; } if (a > t0) t0 = a; if (b < t1) t1 = b; } else if (oz < 0 || oz > q->H) return 0;
  if (t0 < 1e-4f) t0 = 1e-4f; if (t1 > far) t1 = far; if (t0 >= t1) return 0; const int N = 6 + (int)((t1 - t0) / 0.019f); const float st = (t1 - t0) / N; float t = t0 + st * 0.5f; int k = 0;
  if (inside(q, ox + dx * t0, oy + dy * t0, oz + dz * t0)) t = t0; else { for (; k < N; k++, t += st) if (inside(q, ox + dx * t, oy + dy * t, oz + dz * t)) break; if (k == N) return 0;
    float a = t - st, b = t; for (int i = 0; i < 6; i++) { const float m = (a + b) / 2; if (inside(q, ox + dx * m, oy + dy * m, oz + dz * m)) b = m; else a = m; } t = b; }
  if (n) { const float x = ox + dx * t, y = oy + dy * t, z = oz + dz * t, u = z / q->H * (NZ - 1), rr = sqrtf(x * x + y * y); const int i = (int)cl(u, 1, NZ - 2); float m[3] = {0, 0, 0}; const float R = q->R[i] + (q->R[i + 1] - q->R[i]) * (u - i);
    if (q->kind == 2 && z > q->p[0]) {                                                  // a knight's cheek: up where its thickness grows
      const float a = cl((x + q->p[1]) / (2 * q->p[1]) * (TW - 1), 2, TW - 3), b = cl((q->H - z) / (q->H - q->p[0]) * (TH - 1), 2, TH - 3); const float *T = q->T + (int)b * TW + (int)a; m[0] = -(T[2] - T[-2]) * (TW - 1) / (8 * q->p[1]); m[1] = y > 0 ? 1 : -1; m[2] = (T[2 * TW] - T[-2 * TW]) * (TH - 1) / (4 * (q->H - q->p[0])); }
    else if (fabsf(rr - R) < 0.012f && rr > 1e-4f) { m[0] = x / rr; m[1] = y / rr; m[2] = -(q->R[i + 1] - q->R[i - 1]) * (NZ - 1) / (2 * q->H); }      // the turned surface: by its profile
    else { const float e = 0.012f; for (int i = -1; i <= 1; i++) for (int j = -1; j <= 1; j++) for (int l = -1; l <= 1; l++) if ((i || j || l) && !inside(q, x + i * e, y + j * e, z + l * e)) { m[0] += i; m[1] += j; m[2] += l; } }   // a cut or a cross: away from what is inside
    float w = sqrtf(m[0] * m[0] + m[1] * m[1] + m[2] * m[2]); if (w < 1e-6f) { m[0] = -dx; m[1] = -dy; m[2] = -dz; w = 1; } if (m[0] * dx + m[1] * dy + m[2] * dz > 0) w = -w; n[0] = (ca * m[0] - sa * m[1]) / w; n[1] = (sa * m[0] + ca * m[1]) / w; n[2] = m[2] / w; }
  return t; }
// the piece's own box in a view: the corners of its cylinder's box, seen
static int seen(const camera *c, const piece *q, int *b) { float x0 = 1e9f, y0 = 1e9f, x1 = -1e9f, y1 = -1e9f; for (int i = 0; i < 8; i++) { const float P[3] = {q->x + (i & 1 ? q->rmax : -q->rmax) - c->o[0], q->y + (i & 2 ? q->rmax : -q->rmax) - c->o[1], q->z0 + (i & 4 ? q->H : 0) - c->o[2]};
    const float Z = P[0] * c->z[0] + P[1] * c->z[1] + P[2] * c->z[2]; if (Z < 0.3f) return 0; const float X = (P[0] * c->x[0] + P[1] * c->x[1] + P[2] * c->x[2]) / Z * c->f + c->cx, Y = (P[0] * c->y[0] + P[1] * c->y[1] + P[2] * c->y[2]) / Z * c->f + c->cy; if (X < x0) x0 = X; if (X > x1) x1 = X; if (Y < y0) y0 = Y; if (Y > y1) y1 = Y; }
  b[0] = (int)cl(floorf(x0), 0, c->w); b[1] = (int)cl(floorf(y0), 0, c->h); b[2] = (int)cl(ceilf(x1) + 1, 0, c->w); b[3] = (int)cl(ceilf(y1) + 1, 0, c->h); return b[2] > b[0] && b[3] > b[1]; }
#define LM 512
// the pieces seen from the light: for every point of a plane across the light, how far out along the light the nearest piece reaches
typedef struct { float x[3], y[3], z[3], c[3], half; float *m; } shade;
static void shadow(shade *s, const lamp *l, const piece *P, int np) { float *z = s->z; const float L = sqrtf(l->d[0] * l->d[0] + l->d[1] * l->d[1] + l->d[2] * l->d[2]); for (int i = 0; i < 3; i++) z[i] = l->d[i] / L; const float up[3] = {fabsf(z[2]) > 0.95f, fabsf(z[2]) <= 0.95f, 0};
  float *x = s->x, *y = s->y; x[0] = up[1] * z[2] - up[2] * z[1]; x[1] = up[2] * z[0] - up[0] * z[2]; x[2] = up[0] * z[1] - up[1] * z[0]; const float n = sqrtf(x[0] * x[0] + x[1] * x[1] + x[2] * x[2]); for (int i = 0; i < 3; i++) x[i] /= n; y[0] = z[1] * x[2] - z[2] * x[1]; y[1] = z[2] * x[0] - z[0] * x[2]; y[2] = z[0] * x[1] - z[1] * x[0];
  s->c[0] = s->c[1] = 4; s->c[2] = 0.5f; s->half = 7.5f; for (int i = 0; i < LM * LM; i++) s->m[i] = -1e9f; const float d[3] = {-z[0], -z[1], -z[2]}, far = 40;
  for (int k = 0; k < np; k++) { const piece *q = P + k; float a0 = 1e9f, a1 = -1e9f, b0 = 1e9f, b1 = -1e9f; for (int i = 0; i < 8; i++) { const float p[3] = {q->x + (i & 1 ? q->rmax : -q->rmax) - 4, q->y + (i & 2 ? q->rmax : -q->rmax) - 4, q->z0 + (i & 4 ? q->H : 0) - 0.5f}; const float a = p[0] * x[0] + p[1] * x[1] + p[2] * x[2], b = p[0] * y[0] + p[1] * y[1] + p[2] * y[2]; if (a < a0) a0 = a; if (a > a1) a1 = a; if (b < b0) b0 = b; if (b > b1) b1 = b; }
    const float g = LM / (2 * s->half); const int i0 = (int)cl((a0 + s->half) * g, 0, LM), i1 = (int)cl((a1 + s->half) * g + 1, 0, LM), j0 = (int)cl((b0 + s->half) * g, 0, LM), j1 = (int)cl((b1 + s->half) * g + 1, 0, LM);
    for (int j = j0; j < j1; j++) for (int i = i0; i < i1; i++) { const float a = (i + 0.5f) / g - s->half, b = (j + 0.5f) / g - s->half; float o[3]; for (int e = 0; e < 3; e++) o[e] = s->c[e] + a * x[e] + b * y[e] + 20 * z[e]; const float t = meet(q, o, d, far, 0); if (t > 0 && 20 - t > s->m[j * LM + i]) s->m[j * LM + i] = 20 - t; } } }
static float lit(const shade *s, const float *p, float soft) { const float q[3] = {p[0] - s->c[0], p[1] - s->c[1], p[2] - s->c[2]}, g = LM / (2 * s->half), a = (q[0] * s->x[0] + q[1] * s->x[1] + q[2] * s->x[2] + s->half) * g, b = (q[0] * s->y[0] + q[1] * s->y[1] + q[2] * s->y[2] + s->half) * g, z = q[0] * s->z[0] + q[1] * s->z[1] + q[2] * s->z[2]; float n = 0, k = 0;
#define ON(i, j) ({ const int u = (int)(a + (i) * soft), v = (int)(b + (j) * soft); u < 0 || v < 0 || u >= LM || v >= LM || s->m[v * LM + u] < z + 0.03f; })
  const int f = ON(-2, -2) + ON(2, -2) + ON(-2, 2) + ON(2, 2) + ON(0, 0); if (f == 0 || f == 5) return f / 5.0f;          // well inside a shadow or well out of it
  for (int i = -2; i <= 2; i++) for (int j = -2; j <= 2; j++) { k++; n += ON(i, j); } return n / k; }
// one picture: out (h x w) greys of light, 0 dark; hit (h x w): -1 the table, else which piece; edge samples are the caller's (it draws larger and shrinks)
int draw(const camera *c, const ground *G, const piece *P, int np, const lamp *Ls, int nl, float ambient, float *out, int *hit) {
  const int W = c->w, H = c->h; float *zb = malloc(sizeof(float) * W * H), *nb = malloc(sizeof(float) * W * H * 3); shade S[3]; if (!zb || !nb || nl > 3) return 1; for (int i = 0; i < nl; i++) { S[i].m = malloc(sizeof(float) * LM * LM); if (!S[i].m) return 1; shadow(S + i, Ls + i, P, np); }
  // where a piece stands the table is darker round its foot: laid into a copy of the picture of the table
  float *tex = malloc(sizeof(float) * G->n * G->n); if (!tex) return 1; memcpy(tex, G->tex, sizeof(float) * G->n * G->n); { const float g = G->n / G->size; for (int m = 0; m < np; m++) { const float r = P[m].R[4], cx = (P[m].x - G->x0) * g, cy = (P[m].y - G->x0) * g, R = 2 * r * g; for (int v = (int)cl(cy - R, 0, G->n); v < (int)cl(cy + R, 0, G->n); v++) for (int u = (int)cl(cx - R, 0, G->n); u < (int)cl(cx + R, 0, G->n); u++) { const float D = ((u - cx) * (u - cx) + (v - cy) * (v - cy)) / (g * g); if (D < 4 * r * r) { const float e = sqrtf(D) / r - 1; tex[v * G->n + u] *= 1 - 0.45f * expf(-4 * (e > 0 ? e : 0)); } } } }
#define RAY(px, py, d) float d[3]; { const float a = ((px) + 0.5f - c->cx) / c->f, b = ((py) + 0.5f - c->cy) / c->f, s = 1 / sqrtf(a * a + b * b + 1); for (int e = 0; e < 3; e++) d[e] = (c->z[e] + a * c->x[e] + b * c->y[e]) * s; }
  for (int j = 0; j < H; j++) for (int i = 0; i < W; i++) { RAY(i, j, d) const float t = d[2] < -1e-4f ? -c->o[2] / d[2] : 1e6f; zb[j * W + i] = t > 1e6f ? 1e6f : t; hit[j * W + i] = t < 1e5f ? -1 : -2; }
  for (int k = 0; k < np; k++) { int b[4]; if (!seen(c, P + k, b)) continue; for (int j = b[1]; j < b[3]; j++) for (int i = b[0]; i < b[2]; i++) { RAY(i, j, d) float n[3]; const int at = j * W + i; const float t = meet(P + k, c->o, d, zb[at], n); if (t > 0 && t < zb[at]) { zb[at] = t; hit[at] = k; memcpy(nb + at * 3, n, 12); } } }
  for (int j = 0; j < H; j++) for (int i = 0; i < W; i++) { const int at = j * W + i, k = hit[at]; if (k == -2) { out[at] = ambient * 0.5f; continue; } RAY(i, j, d) const float t = zb[at]; float p[3], n[3] = {0, 0, 1}, al, gl = 0.05f, occ = 1; for (int e = 0; e < 3; e++) p[e] = c->o[e] + t * d[e];
    if (k < 0) { const float u = cl((p[0] - G->x0) / G->size * G->n - 0.5f, 0, G->n - 1.01f), v = cl((p[1] - G->x0) / G->size * G->n - 0.5f, 0, G->n - 1.01f); const int iu = (int)u, iv = (int)v; const float fu = u - iu, fv = v - iv, *q = tex + iv * G->n + iu; al = (q[0] * (1 - fu) + q[1] * fu) * (1 - fv) + (q[G->n] * (1 - fu) + q[G->n + 1] * fu) * fv;
      gl = 0; }
    else { memcpy(n, nb + at * 3, 12); al = P[k].shade; gl = P[k].gloss; const float z = (p[2] - P[k].z0) / P[k].H; occ = 0.7f + 0.3f * cl(z * 3, 0, 1); al *= 1 + 0.06f * sinf(p[2] * 40 + p[0] * 13 + k); }
    const float hem = 0.65f + 0.35f * n[2]; float v = al * ambient * hem * occ; for (int l = 0; l < nl; l++) { const shade *s = S + l; const float c1 = n[0] * s->z[0] + n[1] * s->z[1] + n[2] * s->z[2]; if (c1 <= 0) continue; const float on = lit(s, p, Ls[l].soft); if (on <= 0) continue; v += al * Ls[l].power * c1 * on; if (gl <= 0) continue; const float hx = s->z[0] - d[0], hy = s->z[1] - d[1], hz = s->z[2] - d[2], hn = (hx * n[0] + hy * n[1] + hz * n[2]) / sqrtf(hx * hx + hy * hy + hz * hz); if (hn > 0) v += gl * Ls[l].power * on * powf(hn, 40); }
    out[at] = v; }
  free(zb); free(nb); free(tex); for (int i = 0; i < nl; i++) free(S[i].m); return 0; }
int sizes(int what) { return what == 0 ? sizeof(piece) : what == 1 ? sizeof(camera) : what == 2 ? sizeof(lamp) : sizeof(ground); }
