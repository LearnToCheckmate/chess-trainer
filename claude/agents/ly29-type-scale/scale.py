#!/usr/bin/env python3
"""LY29: one type scale on every screen - card titles 15, body text 14, small labels 12.5 (Kunal, question 265, answer A, 23 Dec 2026).

    python3 scale.py apply   <chess.jsx> [--out <file>] [--dry]   set every decided size in that file (in place unless --out)
    python3 scale.py refresh <chess.jsx>                          write scale.tsv again from that file, every decision carried over, a "?" on each new size
    python3 scale.py breaks  <chess.jsx as it was before apply>   cut again each break of gates/pairs/breaks that fits that file and no longer fits the
                                                                  repository's: the break is made on the old file, the sizes are set on the broken file, and the
                                                                  difference is the new break - so the mutation is the same one, never a guess

scale.tsv holds ONE ROW FOR EVERY `fontSize:` in chess.jsx, whether it changes or stays: id, new value ("=" stays, "?" not decided yet), role
(T card title 15, B body text 14, C small label 12.5, - not on the scale), why, the value it had, and the text before and after it. A place is found by
that text, never by a line number, so the script can be run on whatever chess.jsx the last merge leaves. It says loudly, and ends 1:
  NOT FOUND   a size it should change whose place it no longer finds
  CHANGED     a place it finds whose size is neither the old nor the new one (somebody set it since): left alone
  NO DECISION a size in the file that no row stands for and that is not on a step (12.5, 14, 15, or 15.5 and up)
spacing.json holds the three places kept from growing (Achievements, the sideways Brilliant moves sheet, Your coach): plain find/put pairs, each found
exactly once, applied after the sizes. Running it twice changes nothing the second time."""
import glob, json, os, re, shutil, subprocess, sys, tempfile
from collections import defaultdict
from difflib import SequenceMatcher

HERE = os.path.dirname(os.path.abspath(__file__))
TABLE, SPACING = os.path.join(HERE, 'scale.tsv'), os.path.join(HERE, 'spacing.json')
MARK = '\u00a4'                                  # stands for every font size inside a context, so a neighbour's change does not move the text we look for
BEFORE, AFTER = 140, 110
STEP = {'T': 15, 'B': 14, 'C': 12.5}


def bare(c):
    return re.sub(r'\s+', ' ', re.sub(r'/\*.*?\*/', '', c, flags=re.S))


def value_end(src, i):
    """the end of the expression that starts at i: the first comma or closing bracket outside strings and brackets"""
    d, j, q = 0, i, None
    while j < len(src):
        c = src[j]
        if q:
            if c == '\\':
                j += 2
                continue
            if c == q:
                q = None
        elif c in '\'"`':
            q = c
        elif c in '([{':
            d += 1
        elif c in ')]}':
            if d == 0:
                break
            d -= 1
        elif c == ',' and d == 0:
            break
        elif c == '/' and src[j + 1] == '*':
            j = src.index('*/', j + 2) + 2
            continue
        j += 1
    return j


def core(src, s, e):
    """the value itself: the span without the blanks and comments before and after it, so a comment beside a size is kept when the size is set"""
    s += len(re.match(r'(?:\s|/\*.*?\*/)*', src[s:e], re.S).group(0))
    return s, e - len(re.search(r'(?:\s|/\*(?:(?!\*/).)*\*/)*$', src[s:e], re.S).group(0))


def sites(src):
    spans = []
    for m in re.finditer(r'([{,(]\s*)fontSize(\s*:)', src):
        if spans and m.start() < spans[-1][1]:
            continue
        spans.append(core(src, m.end(), value_end(src, m.end())))
    masked, at, pos = [], 0, []
    n = 0
    for s, e in spans:
        masked.append(src[at:s])
        n += s - at
        pos.append(n)
        masked.append(MARK)
        n += 1
        at = e
    masked.append(src[at:])
    masked = ''.join(masked)
    out, line, last = [], 1, 0
    for (s, e), p in zip(spans, pos):
        line += src.count('\n', last, s)
        last = s
        out.append({'s': s, 'e': e, 'ln': line, 'x': bare(src[s:e]).strip(),
                    'b': bare(masked[max(0, p - 1100):p]).rstrip()[-BEFORE:], 'a': bare(masked[p + 1:p + 900]).lstrip()[:AFTER]})
    return out


def like(t, u):
    return 0.6 * SequenceMatcher(None, t['b'], u['b'], autojunk=False).ratio() + 0.4 * SequenceMatcher(None, t['a'], u['a'], autojunk=False).ratio()


def pair(rows, now):
    """row index -> site index. First the places whose text is the same (in order, where the same text stands more than once), then the most alike ones
    between the pairs already found; a pair that is not clearly the best is not made."""
    ok = lambda t, u: u['x'] in (t['x'], t['new'])
    key = lambda t: (t['b'][-90:], t['a'][:70])
    res, used = [None] * len(rows), set()
    ix, cnt = defaultdict(list), defaultdict(list)
    for j, u in enumerate(now):
        ix[key(u)].append(j)
    for i, t in enumerate(rows):
        cnt[key(t)].append(i)
    for k, ids in cnt.items():
        js = ix.get(k, [])
        if len(js) == len(ids):
            for i, j in zip(ids, js):
                res[i] = j
                used.add(j)
    for i, t in enumerate(rows):
        if res[i] is not None:
            continue
        lo = next((res[k] for k in range(i - 1, max(-1, i - 80), -1) if res[k] is not None), -1)
        hi = next((res[k] for k in range(i + 1, min(len(rows), i + 80)) if res[k] is not None), len(now))
        best = []
        for j, u in enumerate(now):
            near = lo < j < hi
            if j in used or not (near or ok(t, u)):
                continue
            if not near and t['b'][-12:] != u['b'][-12:] and t['a'][:12] != u['a'][:12]:
                continue
            best.append((like(t, u) + (0.05 if near else 0) - (0 if ok(t, u) else 0.12), j))
        best.sort(reverse=True)
        if best and best[0][0] >= 0.62 and (len(best) < 2 or best[0][0] - best[1][0] >= 0.04):
            res[i] = best[0][1]
            used.add(best[0][1])
    return res, used


def low(x):
    m = re.match(r"^'clamp\(\s*([\d.]+)px", x) or re.match(r"^'?([\d.]+)(?:px)?'?$", x)
    return float(m.group(1)) if m else None


def on_step(x):
    v = low(x)
    return v is not None and (v in (12.5, 14, 15) or v >= 15.5 or v == 0)


def for_role(x, role):
    """the value a role asks for: a plain number becomes the step; clamp(a, vw, c) keeps its growth on a wide screen where c is over the step"""
    t = STEP[role]
    n = ('%g' % t)
    m = re.match(r"^'clamp\(([\d.]+)px,\s*([\d.]+)vw,\s*([\d.]+)px\)'$", x)
    if m:
        a, c = float(m.group(1)), float(m.group(3))
        return n if a == c or c <= t else "'clamp(%spx,%svw,%spx)'" % (n, m.group(2), m.group(3))
    return n if re.match(r"^'?[\d.]+(px)?'?$", x) else None


COLS = ['id', 'new', 'role', 'why', 'x', 'b', 'a']


def load():
    out = []
    for ln in open(TABLE, encoding='utf-8').read().split('\n'):
        if ln.startswith('#') or not ln.strip():
            continue
        r = dict(zip(COLS, ln.split('\t')))
        out.append(r)
    return out


def save(rows, head):
    with open(TABLE, 'w', encoding='utf-8') as f:
        f.write(head + '\n'.join('\t'.join(r[c].replace('\t', ' ') for c in COLS) for r in rows) + '\n')


HEAD = ('# LY29, one type scale (15 card titles, 14 body text, 12.5 small labels): one row for every fontSize in chess.jsx. Read and written by scale.py.\n'
        '# ' + ' | '.join(['id', 'new value (= stays, ? not decided)', 'role', 'why', 'the value it had', 'the text before it', 'the text after it']) + '\n')


def where(u):
    return 'line %d  %s  after "%s"' % (u['ln'], u['x'], u['b'][-70:])


def convert(src):
    """the file with every decided size and spacing set, and what there is to say about it"""
    rows, now = load(), sites(src)
    res, used = pair(rows, now)
    w = {'rows': len(rows), 'now': len(now), 'lost': [], 'moved': [], 'undecided': [], 'amiss': [], 'already': 0, 'kept': 0, 'gone': 0, 'done': 0, 'there': 0}
    edits = []
    for r, j in zip(rows, res):
        if r['new'] == '?':
            w['undecided'].append(r)
        if j is None:
            if r['new'] in '=?':
                w['gone'] += 1
            else:
                w['lost'].append(r)
            continue
        u = now[j]
        if r['new'] in '=?':
            if u['x'] != r['x'] and not on_step(u['x']):
                w['moved'].append((r, u))
            else:
                w['kept'] += 1
        elif u['x'] == r['new']:
            w['already'] += 1
        elif u['x'] == r['x']:
            edits.append((u, r))
        else:
            w['moved'].append((r, u))
    fresh = [u for j, u in enumerate(now) if j not in used]
    w['set'], w['bad'], w['ok'] = len(edits), [u for u in fresh if not on_step(u['x'])], [u for u in fresh if on_step(u['x'])]
    for u, r in sorted(edits, key=lambda t: -t[0]['s']):
        src = src[:u['s']] + r['new'] + src[u['e']:]
    for sp in (json.load(open(SPACING, encoding='utf-8')) if os.path.exists(SPACING) else []):
        n, m = src.count(sp['find']), src.count(sp['put'])
        if n == 1:
            src = src.replace(sp['find'], sp['put'])
            w['done'] += 1
        elif n == 0 and m == 1:
            w['there'] += 1
        else:
            w['amiss'].append((sp, n, m))
    return src, w


def apply(path, out, dry):
    src, w = convert(open(path, encoding='utf-8').read())
    print('%s: %d font sizes, %d decisions' % (path, w['now'], w['rows']))
    print('  set now %d, set already %d, stay %d; places gone that needed no change %d' % (w['set'], w['already'], w['kept'], w['gone']))
    print('  spacing of the three kept places: set now %d, set already %d' % (w['done'], w['there']))
    for r in w['lost']:
        print('  NOT FOUND    %s %s -> %s (%s) after "%s"' % (r['id'], r['x'], r['new'], r['why'], r['b'][-90:]))
    for r, u in w['moved']:
        print('  CHANGED      %s was %s, decided %s, now %s' % (r['id'], r['x'], r['new'], where(u)))
    for u in w['bad']:
        print('  NO DECISION  ' + where(u))
    for r in w['undecided']:
        print('  NO DECISION  %s %s after "%s"' % (r['id'], r['x'], r['b'][-90:]))
    for sp, n, m in w['amiss']:
        print('  SPACING      %s: the text to change stands %d times and the changed text %d times' % (sp['id'], n, m))
    if w['ok']:
        print('  new since the table and on a step already (no change needed): %d' % len(w['ok']))
        for u in w['ok']:
            print('    ' + where(u))
    wrong = sum(len(w[k]) for k in ('lost', 'moved', 'bad', 'undecided', 'amiss'))
    if not dry:
        open(out or path, 'w', encoding='utf-8').write(src)
    print('  %s%s' % ('NOTHING WRITTEN (--dry); ' if dry else 'written to %s; ' % (out or path), 'all decided' if not wrong else '%d TO LOOK AT' % wrong))
    return 1 if wrong else 0


def refresh(path):
    src = open(path, encoding='utf-8').read()
    rows, now = load(), sites(src)
    res, used = pair(rows, now)
    back = {j: r for r, j in zip(rows, res) if j is not None}
    n = max([int(r['id'][1:]) for r in rows] or [0])
    out, new = [], 0
    for j, u in enumerate(now):
        r = back.get(j)
        if r:
            x = r['x'] if u['x'] in (r['new'], r['x']) else u['x']          # a size already set keeps the value it had before
            out.append({'id': r['id'], 'new': r['new'], 'role': r['role'], 'why': r['why'], 'x': x, 'b': u['b'], 'a': u['a']})
        else:
            n += 1
            new += 1
            st = on_step(u['x'])
            out.append({'id': 'F%04d' % n, 'new': '=' if st else '?', 'role': '-', 'why': 'on a step already' if st else 'new: decide it', 'x': u['x'], 'b': u['b'], 'a': u['a']})
    save(out, HEAD)
    print('scale.tsv: %d rows, %d carried over, %d new (%d to decide), %d gone' % (len(out), len(back), new, sum(1 for r in out if r['new'] == '?'), sum(1 for j in res if j is None)))
    return 0


def git(args, cwd):
    return subprocess.run(['git'] + args, cwd=cwd, capture_output=True)


def breaks(path):
    root = os.path.join(HERE, '..', '..', '..')
    after = open(os.path.join(root, 'chess.jsx'), encoding='utf-8').read()
    n = fits = old = made = 0
    tmp = tempfile.mkdtemp()
    try:
        for f in sorted(glob.glob(os.path.join(root, 'gates', 'pairs', 'breaks', '*.diff'))):
            n += 1
            f = os.path.abspath(f)
            if git(['apply', '--check', f], root).returncode == 0:
                fits += 1
                continue
            shutil.copyfile(path, os.path.join(tmp, 'chess.jsx'))
            if set(re.findall(r'^\+\+\+ b/(\S+)', open(f, encoding='utf-8', errors='replace').read(), re.M)) != {'chess.jsx'} or git(['apply', f], tmp).returncode:
                old += 1                          # it did not fit the file before either, or it breaks another file too: not made stale here
                continue
            broken, _ = convert(open(os.path.join(tmp, 'chess.jsx'), encoding='utf-8').read())
            for d, text in (('a', after), ('b', broken)):
                os.makedirs(os.path.join(tmp, d), exist_ok=True)
                open(os.path.join(tmp, d, 'chess.jsx'), 'w', encoding='utf-8').write(text)
            new = git(['diff', '--no-index', '-U3', '--no-color', '--no-prefix', 'a/chess.jsx', 'b/chess.jsx'], tmp).stdout
            if not new.strip():
                print('  NOTHING LEFT  %s: with the sizes set the break changes nothing' % os.path.basename(f))
                continue
            open(f, 'wb').write(new)
            made += 1
            print('  cut again     %s (%d lines out, %d in)%s' % (os.path.basename(f), len(re.findall(rb'^-(?!--)', new, re.M)), len(re.findall(rb'^\+(?!\+\+)', new, re.M)), '' if git(['apply', '--check', f], root).returncode == 0 else '  AND DOES NOT APPLY'))
    finally:
        shutil.rmtree(tmp)
    print('%d breaks: %d fit as they are, %d cut again, %d did not fit before the sizes either' % (n, fits, made, old))
    return 0


if __name__ == '__main__':
    a = sys.argv[1:]
    if len(a) < 2 or a[0] not in ('apply', 'refresh', 'breaks'):
        sys.exit(__doc__)
    sys.exit(refresh(a[1]) if a[0] == 'refresh' else breaks(a[1]) if a[0] == 'breaks' else apply(a[1], a[a.index('--out') + 1] if '--out' in a else None, '--dry' in a))
