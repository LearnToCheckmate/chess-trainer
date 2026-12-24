#!/usr/bin/env python3
# gates/board-reader/sprites.py - SC5 (batch 18, B18). Draws every piece of every drawn set of gates/board-reader/SETS.tsv once, as a
# 192x192 picture with a clear background, so that make.py can build boards from them.
#   python3 -I gates/board-reader/sprites.py <work folder>
# The app's own four styles are read out of chess.jsx (PIECE_IMG, PIECE_MERIDA, PIECE_CHESSNUT, PIECE_SPATIAL), so they are the
# pictures the app ships. Every other set is read from <work>/dl, where fetch-sets.sh put it: no third-party file is in the
# repository. The drawing is done by ffmpeg's librsvg (no browser), one file at a time.
import os, sys, re, base64, subprocess, tempfile
from PIL import Image
SIZE = 192
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(HERE))

def draw(svg_bytes, out):
    with tempfile.TemporaryDirectory() as td:
        src = os.path.join(td, 'p.svg'); png = os.path.join(td, 'p.png')
        with open(src, 'wb') as fh: fh.write(svg_bytes)
        r = subprocess.run(['ffmpeg', '-v', 'error', '-y', '-width', str(SIZE), '-height', str(SIZE), '-i', src, png], capture_output=True)
        if r.returncode != 0 or not os.path.exists(png): raise RuntimeError('not drawn: ' + out + ': ' + r.stderr.decode('utf8', 'replace')[:200])
        im = Image.open(png).convert('RGBA')
    if im.size != (SIZE, SIZE):
        im.thumbnail((SIZE, SIZE), Image.LANCZOS); sq = Image.new('RGBA', (SIZE, SIZE), (0, 0, 0, 0)); sq.paste(im, ((SIZE - im.width) // 2, (SIZE - im.height) // 2)); im = sq
    if not im.getchannel('A').getbbox(): raise RuntimeError('drawn empty: ' + out)
    os.makedirs(os.path.dirname(out), exist_ok=True); im.save(out)

def main(argv):
    if len(argv) < 2: print('usage: sprites.py <work folder>'); return 2
    work = argv[1]; dl = os.path.join(work, 'dl'); outd = os.path.join(work, 'sprites'); done = {}
    src = open(os.path.join(ROOT, 'chess.jsx'), encoding='utf8').read()
    for name, decl in (('app-classic', 'PIECE_IMG'), ('app-merida', 'PIECE_MERIDA'), ('app-chessnut', 'PIECE_CHESSNUT'), ('app-spatial', 'PIECE_SPATIAL')):
        at = src.index('const ' + decl); body = src[at:src.index('};', at)] if decl == 'PIECE_IMG' else src[at:src.index('\n', at)]
        found = re.findall(r'"([wb][kqrbnp])"\s*:\s*"data:image/svg\+xml;base64,([A-Za-z0-9+/=]+)"', body)
        if len(found) != 12: raise RuntimeError('%s: %d pieces read from chess.jsx, 12 expected' % (decl, len(found)))
        for k, b64 in found:
            draw(base64.b64decode(b64), os.path.join(outd, name, k[0] + k[1].upper() + '.png'))
        done[name] = 12
    lila = os.path.join(dl, 'lila')
    for s in sorted(os.listdir(lila)) if os.path.isdir(lila) else []:
        for p in ('wK', 'wQ', 'wR', 'wB', 'wN', 'wP', 'bK', 'bQ', 'bR', 'bB', 'bN', 'bP'):
            draw(open(os.path.join(lila, s, p + '.svg'), 'rb').read(), os.path.join(outd, 'lila-' + s.lower(), p + '.png'))
        done['lila-' + s.lower()] = 12
    monge = os.path.join(dl, 'monge')
    for s in sorted(os.listdir(monge)) if os.path.isdir(monge) else []:
        for p in ('wk', 'wq', 'wr', 'wb', 'wn', 'wp', 'bk', 'bq', 'br', 'bb', 'bn', 'bp'):
            draw(open(os.path.join(monge, s, p + '.svg'), 'rb').read(), os.path.join(outd, 'monge-' + s, p[0] + p[1].upper() + '.png'))
        done['monge-' + s] = 12
    icons = os.path.join(dl, 'icons')
    for s in sorted(os.listdir(icons)) if os.path.isdir(icons) else []:
        # a family that draws a second king, bishop and pawn gives a second set, <name>-2, whose queen, rook and knight are the first's
        for second in ((False, True) if os.path.exists(os.path.join(icons, s, 'king_2.svg')) else (False,)):
            for p, L in (('king', 'K'), ('queen', 'Q'), ('rook', 'R'), ('bishop', 'B'), ('knight', 'N'), ('pawn', 'P')):
                f2 = os.path.join(icons, s, p + '_2.svg')
                svg = open(f2 if second and os.path.exists(f2) else os.path.join(icons, s, p + '.svg'), encoding='utf8').read().replace('currentColor', '#000')
                if s == 'gameicons':   # these are white on a black tile: the tile is taken away and the shape drawn black, as the other icon sets are
                    svg = svg.replace('<path d="M0 0h512v512H0z"/>', '').replace('fill="#fff"', 'fill="#000"')
                draw(svg.encode('utf8'), os.path.join(outd, 'icon-' + s + ('-2' if second else ''), L + '.png'))
            done['icon-' + s + ('-2' if second else '')] = 6
    print('sprites: %d pictures of %dx%d in %s (%s)' % (sum(done.values()), SIZE, SIZE, outd, ', '.join(sorted(done))))
    return 0

if __name__ == '__main__':
    sys.exit(main(sys.argv))
