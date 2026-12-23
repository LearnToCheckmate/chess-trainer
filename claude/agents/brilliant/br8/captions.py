#!/usr/bin/env python3
"""BR8 captions.py - the 31 marked misses in three groups, each with one plain sentence (every sentence read off out/taken.jsonl: the engine's own
line when the piece is taken, and its first choice on a longer look). Writes list.json for shots.js and captions.json for compose.py.
usage: captions.py <missed-42.json> <out folder>"""
import json, sys, re
his = {x['gid'] + ' ' + x['name']: x for x in json.load(open(sys.argv[1]))['his'] if x['mark']}
OUT = sys.argv[2]
A = [
 ('173897575624 34.Bd6', 'His knight on e5 was about to fork your king and queen from f3. Take it with the rook and you stay winning.'),
 ('186134847868 18...Bxg3', 'Mate in three: Rxg3+ fxg3, Qxg3+ Kh1, Qh2 mate.'),
 ('185267153616 19.Nf3', 'Leave the knight and pin his f7 pawn. If hxg5, Qxg6+ crashes in because f7 cannot take back.'),
 ('186474370120 28.Rxe6', 'Take the pawn beside his king. If the rook takes back, your two rooks break through on the b-file.'),
 ('185445195262 26.Qc2', 'Mate in two: the knight opens the h-file. After hxg6, Rh1 is mate.'),
 ('1030379640 8...Bb6', 'Your bishop was attacked, so cash it in: Bxf2+ Kxf2, Bxc4 dxc4, Nxe4+ and the knight goes on to g3 to hit the rook.'),
 ('185762944264 20...Rd3+', 'Give the rook for the bishop. After Rxd1, Qg6+ and then Qc2+ win it back with more.'),
 ('1035735492 10...c5', 'The pin on the open file: Nxe4 Nxe4, Re8. His king is still in the middle and you win the knight back.'),
 ('174431023868 4...g6', 'The fork trick: Nxe4 Nxe4, d5 hits the bishop and the knight, so the piece comes back.'),
 ('1030379640 16...Nd4', 'If exd5, exd5 hits his other knight while your rook and bishop aim at f3 and f2. The closest call of the twelve.'),
 ('184766858946 33.Qc5+', 'Mate in two: the bishop pins his queen to the king, so Qc7 is mate next. If Qxf5, Qc7 is mate as well.'),
 ('184024052818 18...Qc8', 'A rook for a knight to break his king open: Rxf3 gxf3, Bxh3 and your queen comes in.'),
]
C = [
 ('180000436342 9...Ng3+', 'A good move, but a swap: dxe4 Bxe5 is a knight for a knight.', 'T1'),
 ('1030379640 18...Qxd7', 'It hits his queen, so he cannot take the rook: Nxf8 Nxc3 loses his queen.', 'T1'),
 ('173897575624 14.Be4', 'A swap: Kxh7 Rxg4+ is a bishop for a knight.', 'T1'),
 ('173897575624 17.Ne5', 'He cannot take back with the pawn: exf5 Rxe8 loses his queen.', ''),
 ('184677084648 6.Ba4', 'A swap: cxb5 exf6 is a bishop for a knight.', 'T1c'),
 ('184869895938 23...Rf8', 'Marked as a queen sacrifice, but it is a queen swap: Bxf6 fxg3.', 'T1c'),
 ('184924183572 14.Nb3', 'It wins a pawn: dxe4 Bxe3 and you have your knight back.', ''),
 ('174087094684 22.Ra1', 'He cannot take the rook on b1: Bxb1 Rxe7 loses his queen.', 'T1'),
 ('174087094684 21.Qh6+', 'The same chance, one move earlier.', 'T1'),
 ('186474370120 15.c5', 'You win a pawn, and Bxe5 dxe5 is a bishop for a knight.', 'T1c'),
]
B = [
 ('184628225358 9...Bf5', 'An even swap on e5, and you stand a little worse either way.', ''),
 ('184116683632 13...Nd4', 'A real attack: Bxh3 gxh3, Nxh3+ and Qg4. Your own move was fine too.', ''),
 ('1034559274 30.Qe7+', 'A quiet move with mate to come, but you were far ahead and your move mates too on a longer look.', ''),
 ('173922815280 20.Bxb5', "An engine's move. You were winning, and took a pawn instead.", ''),
 ('174087094684 18.Bxg6', 'He cannot take on h7: Kxh7 Bxe7 loses his queen. Your move was nearly as good.', 'T1'),
 ('1034559274 31.Nd6+', 'The same game one move later, still winning by nine pawns.', ''),
 ('184222697658 25...Bd4', 'It wins more, but you were already winning by five pawns.', ''),
 ('185328827408 28.Qg5', 'The knight comes back with checks. You were already winning by five pawns.', ''),
 ('174433078044 25.Bb4', 'Mate in two, but your own move mated as well.', ''),
]
MON = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split()
DATE = json.load(open(sys.argv[3])) if len(sys.argv) > 3 else {}
M, L, groups = {}, [], {}
def add(g, rows):
    ids = []
    for r in rows:
        x = his[r[0]]; n = len(M) + 1; ids.append(n)
        d = DATE[x['gid']].split('.'); cost = x['wdrop']
        ev = lambda v: 'a forced mate' if v >= 99 else 'level' if abs(v) < 0.25 else '%.1f pawns %s' % (abs(v), 'ahead' if v > 0 else 'behind')
        M[n] = dict(played=x['name'], missed=x['missed'], vs='v %s, %d %s' % (x['opp'], int(d[2]), MON[int(d[1]) - 1]), cost='cost %s of 100' % (('%.0f' % cost) if cost >= 10 else ('%.1f' % cost)), say=r[1], nums='With it: %s. After your move: %s.' % (ev(x['evBest']), ev(x['evPlayed'])), test=r[2] if len(r) > 2 else '', tag='', group=g, key=x['key'],
                    slug=re.sub(r'[^A-Za-z0-9]+', '-', '%s-missed-%s-v-%s' % (x['name'].replace('...', 'b'), x['missed'], x['opp'])).strip('-'))
        L.append(dict(n=n, gid=x['gid'], i=x['i'], uci=x['uci'], played=x['name'], missed=x['missed'], **({'last': 'a1h1'} if x['missed'] == 'Ng6+' else {})))
    groups[g] = ids
add('A', A); add('C', C); add('B', B)
assert len(M) == len(his) == 31, (len(M), len(his))
sub = 'Red is the move you played, blue is the one the review marks. The number is how much of your chance to win or draw your move gave away, out of 100.'
out = [n for g in ('C', 'B') for n in groups[g] if M[n]['test']]          # what his pick on trades (Desk 262, built as BR14) takes out
win = [n for n in groups['C'] if n not in out]; near = [n for n in groups['B'] if n not in out]
assert (len(groups['A']), len(win), len(near), len(out)) == (12, 2, 8, 9)
cap = dict(m=M, phones=groups['A'], sheets=[
 dict(file='br8-sheet-1-the-14-that-stay-with-A.png', title='The 14 marks that stay with A: your own move was a slip', sub='The first 12 are real sacrifices you missed. The last 2 win a pawn and give nothing up. ' + sub, cols=5, items=groups['A'] + win),
 dict(file='br8-sheet-2-the-8-that-go-with-A.png', title='The 8 marks that go with A: your own move was nearly as good', sub='The review itself calls your move Good or Excellent here, and still says you missed a Brilliant. ' + sub, cols=4, items=near),
 dict(file='br8-sheet-3-the-9-your-pick-on-trades-takes-out.png', title='9 more that your pick on trades already takes out', sub='A trade is not a Brilliant. Good moves to find, but nothing is given up. ' + sub, cols=5, items=out)])
json.dump(L, open(OUT + '/list.json', 'w'), indent=1); json.dump(cap, open(OUT + '/captions.json', 'w'), indent=1, ensure_ascii=False)
print(len(L), 'marks:', {k: len(v) for k, v in groups.items()})
