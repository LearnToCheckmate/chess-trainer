#!/usr/bin/env python3
"""BR8 compose.py - puts words round the app's own pictures (shots.js): one sheet of every marked miss per group, and the phone pictures.
usage: compose.py <shots folder> <captions.json> <out folder>
captions.json: {"sheets":[{"file","title","sub","cols","items":[n,...]}], "phones":[n,...], "m":{n:{"head","vs","cost","say"}}}"""
import sys, json, os, textwrap
from PIL import Image, ImageDraw, ImageFont
SH, CAP, OUT = sys.argv[1], json.load(open(sys.argv[2])), sys.argv[3]
os.makedirs(OUT, exist_ok=True)
import subprocess
def face(name):
    p = subprocess.run(['fc-match', '-f', '%{file}|%{index}', name], capture_output=True, text=True).stdout.split('|')
    return p[0], int(p[1] or 0)
_f = {}
def font(sz, bold=False):
    k = (sz, bold)
    if k not in _f:
        path, idx = face('Inter:bold' if bold else 'Inter:regular')
        _f[k] = ImageFont.truetype(path, sz, index=idx & 0xffff)
        if bold:
            try: _f[k].set_variation_by_name('Bold')
            except Exception: pass
    return _f[k]
BG, INK, DIM, RED, CYAN = (20, 22, 27), (236, 238, 242), (164, 171, 182), (255, 90, 79), (34, 211, 238)
def wrap(d, txt, f, w):
    out, cur = [], ''
    for word in txt.split(' '):
        t = (cur + ' ' + word).strip()
        if d.textlength(t, font=f) <= w or not cur: cur = t
        else: out.append(cur); cur = word
    if cur: out.append(cur)
    return out
def spans(d, x, y, parts, f):
    for txt, col in parts:
        d.text((x, y), txt, font=f, fill=col); x += d.textlength(txt, font=f)
    return x
def moves(m):
    return [(m['played'], RED), ('   missed ', DIM), (m['missed'] + '!!', CYAN)]
def board(n, size):
    im = Image.open(os.path.join(SH, 'board-%s.png' % n)).convert('RGB')
    return im.resize((size, size), Image.LANCZOS)
def sheet(s):
    B, G, P, cols = s.get('size', 400), 26, 30, s.get('cols', 4)
    f1, f2, f3, ft, fs = font(25, True), font(19), font(20), font(34, True), font(21)
    probe = ImageDraw.Draw(Image.new('RGB', (10, 10)))
    W = P * 2 + cols * B + (cols - 1) * G
    sub = wrap(probe, s.get('sub', ''), fs, W - 2 * P)
    cells = []
    for n in s['items']:
        m = CAP['m'][str(n)]
        cells.append((n, m, wrap(probe, m['say'], f3, B) + (['#' + m['tag']] if m.get('tag') else [])))
    rows = [cells[i:i + cols] for i in range(0, len(cells), cols)]
    hh = [B + 12 + 32 + 26 + max(len(c[2]) for c in r) * 26 + 26 for r in rows]
    top = P + 46 + len(sub) * 29 + 20
    im = Image.new('RGB', (W, top + sum(hh) + 6), BG); d = ImageDraw.Draw(im)
    d.text((P, P), s['title'], font=ft, fill=INK)
    for i, l in enumerate(sub): d.text((P, P + 48 + i * 29), l, font=fs, fill=DIM)
    y = top
    for r, h in zip(rows, hh):
        for c, (n, m, say) in enumerate(r):
            x = P + c * (B + G); im.paste(board(n, B), (x, y)); yy = y + B + 10
            spans(d, x, yy, moves(m), f1); yy += 33
            d.text((x, yy), m['vs'] + ' · ' + m['cost'], font=f2, fill=DIM); yy += 28
            for l in say:
                d.text((x, yy), l.lstrip('#'), font=f3, fill=(111, 207, 151) if l.startswith('#') else INK); yy += 26
        y += h
    save(im, os.path.join(OUT, s['file']))
def save(im, p):
    im.quantize(256, method=Image.Quantize.MAXCOVERAGE, dither=Image.Dither.NONE).save(p, optimize=True); print(p, im.size, os.path.getsize(p))
def phone(n, k, of):
    m = CAP['m'][str(n)]; PW, G, B = 560, 26, 750
    ph = Image.open(os.path.join(SH, 'phone-%s.png' % n)).convert('RGB'); ph = ph.resize((PW, round(ph.size[1] * PW / ph.size[0])), Image.LANCZOS); bd = board(n, B)
    f1, f2, f3, lab = font(40, True), font(27), font(31), font(24); probe = ImageDraw.Draw(ph)
    say, num = wrap(probe, m['say'], f3, B), wrap(probe, m['nums'], f2, B)
    left = 58 + 46 + B + 18 + 42 + len(say) * 42 + 8 + len(num) * 36 + 40
    H = G * 2 + max(left, 36 + ph.size[1]); W = B + PW + G * 3
    im = Image.new('RGB', (W, H), BG); d = ImageDraw.Draw(im); x, y = G, G
    spans(d, x, y, moves(m), f1); y += 58
    d.text((x, y), '%s · %s' % (m['vs'], m['cost']), font=f2, fill=DIM); y += 46
    im.paste(bd, (x, y)); y += B + 18
    spans(d, x, y, [('Red', RED), (' is the move you played, ', DIM), ('blue', CYAN), (' the one the review marks.', DIM)], lab); y += 42
    for l in say: d.text((x, y), l, font=f3, fill=INK); y += 42
    y += 8
    for l in num: d.text((x, y), l, font=f2, fill=DIM); y += 36
    d.text((x, H - G - 26), '%d of %d' % (k, of), font=lab, fill=(110, 117, 128))
    d.text((G * 2 + B, G), 'On your phone, after you tap Show me', font=lab, fill=DIM); im.paste(ph, (G * 2 + B, G + 36))
    save(im, os.path.join(OUT, 'br8-%02d-%s.png' % (k, m['slug'])))
for s in CAP.get('sheets', []): sheet(s)
for k, n in enumerate(CAP.get('phones', []), 1): phone(n, k, len(CAP['phones']))
