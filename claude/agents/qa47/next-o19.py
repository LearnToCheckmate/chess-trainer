# next-o19.py: no game of his in the gallery (24 Dec 2026): the long review, the old review, four recorded fragments and the five positions of the brilliant-move drill are made-up or famous ones now, each reviewed by the app's own engine
import sys,re
Q='/tmp/claude-0/-home-user-chess-trainer/b6e970b2-dd05-5460-9815-e9766458d6a3/scratchpad/b7o/'; F=Q+'q/'; M=Q+'nm/'; W='/home/user/chess-trainer/.claude/worktrees/agent-aaa2cce4f4b197c60/'
def ed(p,pairs):
    s=open(p,encoding='utf8').read()
    for a,b in pairs:
        if s.count(a)!=1: sys.exit('%s: %d times: %s'%(p,s.count(a),a[:160]))
        s=s.replace(a,b)
    open(p,'w',encoding='utf8').write(s)
LONG="1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Bg5 Be7 5. e3 O-O 6. Nf3 h6 7. Bxf6 Bxf6 8. Qb3 c6 9. h3 Nd7 10. Bd3 dxc4 11. Qxc4 c5 12. Be4 b5 13. Nxb5 Qa5+ 14. b4 cxb4 15. Bxa8 Nb6 16. Qc7 Qxb5 17. Bc6 Qc4 18. Nd2 Qc2 19. O-O Nd5 20. Qxa7 Qxc6 21. Ne4 Bb7 22. Nc5 Ba8 23. Qa6 Re8 24. Qxc6 Bxc6 25. a3 Bb5 26. Rfe1 Nc3 27. axb4 e5 28. dxe5 Bxe5 29. Ra5 g5 30. Nb3 Re6 31. Kh1 Kg7 32. Rc1 Rg6 33. Rxc3 Bxc3 34. Rxb5 Ra6 35. Nc5 Rd6 36. Rb7 Rd1+ 37. Kh2 Rc1 38. g3 Rc2 39. Ne4 Be1 40. Kg1 Rc4 41. Nd6 Rxb4 42. Rxf7+ Kg6 43. Rf5 Rb6 44. Nc4 Rc6 45. Ne5+ Kxf5 46. Nxc6 h5 47. Nd8 g4 48. h4 Bb4 49. Kf1 Be7 50. Nb7 Ke4 51. Ke2 Bb4 52. Nd8 1-0"
# the example world
s=open(F+'gal2.jsx',encoding='utf8').read()
i=s.index("const GAL_LONG='"); j=s.index("';\n",i); s=s[:i]+"const GAL_LONG='[White \"Rook_Lift\"]\\n[Black \"example_player\"]\\n[Result \"1-0\"]\\n[TimeControl \"300\"]\\n\\n"+LONG+s[j:]
old=open(M+'gal-old.txt',encoding='utf8').read().strip(); i=s.index("const GAL_OLD={"); j=s.index("\n",i); s=s[:i]+old+s[j:]
i=s.index("/* RV73 part 2: a review stored before the second look existed"); j=s.index("*/",i)+2
s=s[:i]+"/* RV73 part 2: a review stored before the second look existed - its first numbers alone, no ag (a famous game of 1872 up to 14...b6+, from gates/fixtures/445-a-forced-reply-and-a-big-slip.json). Opened, it owes the look: the app searches the position after the one forced reply again behind it, and one line on the summary says what changed */"+s[j:]
i=s.index("const GAL_BRIL=["); j=s.index("];\n",i)+2
s=s[:i]+"""const GAL_BRIL=[{fen:'rnbq1rk1/pp1nbppp/4p3/2ppP3/3P3P/2NB1N2/PPP2PP1/R1BQK2R w KQ - 0 8',uci:'d3h7',label:'Brilliant',ts:1791000000000,last:null,no:8,why:'You gave up the bishop for a pawn. If Kxh7, Ng5+ and you are winning.'},
  {fen:'3rkb1r/p2nqppp/5n2/1B2p1B1/4P3/1Q6/PPP2PPP/2KR3R w k - 2 13',uci:'d1d7',label:'Brilliant',ts:1791000000100,last:null,no:13},
  /* BR13: one queen sacrifice he did not play, still there on his next two turns (h3 h6, Rfe1 Rhe8): three stored positions, one card */
  ...[['2kr3r/pp1nqppp/2p1pn2/8/5B2/2P2Q2/PP2BPPP/3R1RK1 w - - 0 16','h3'],['2kr3r/pp1nqpp1/2p1pn1p/8/5B2/2P2Q1P/PP2BPP1/3R1RK1 w - - 0 17','Rfe1'],['2krr3/pp1nqpp1/2p1pn1p/8/5B2/2P2Q1P/PP2BPP1/3RR1K1 w - - 2 18','b4']].map(([fen,played],i)=>({fen,uci:'f3c6',label:'Brilliant',missed:true,played,ts:1791000000200+i,last:null,why:'You give up the queen here. If bxc6, Ba6 is mate.',no:16+i}))];"""+s[j:]
a=s.index("/* ── the example world: two accounts"); b=s.index("*/",a)+2; print('head was:',s[a:b][:600].replace('\n',' '))
s=s[:a]+"""/* ── the example world: two accounts, their games, a game in progress, the drill's cards. NOBODY'S GAMES (his word of 24 Dec 2026: no game of his in the app or the repository, no player's
   name): the Opera Game and one more famous old game, opening lines out of the books, and the rest made up - the long game was played by the app's own engine against itself. Their reviews (GAL_REV)
   are the app's own, recorded once at Quick (and one at Deepest), so a step opens on the thing it names and not on a wait. claude/agents/qa47/ says how each was made. */"""+s[b:]
open(F+'gal2.jsx','w',encoding='utf8').write(s)
# the recorded reviews
s=open(F+'rev.jsx',encoding='utf8').read()
def entry(k):
    global s
    i=s.index("  %s:{"%k); j=s.index("\n",i); return i,j
for k,f in (('queen','rev-queen.txt'),('lost','rev-lost.txt'),('trade','rev-trade.txt')):
    i,j=entry(k); s=s[:i]+open(M+f,encoding='utf8').read().rstrip('\n')+(',' if s[j-1]==',' else '')+s[j:]
i,j=entry('qxa2'); s=s[:i]+open(M+'rev-off.txt',encoding='utf8').read().rstrip('\n')+(',' if s[j-1]==',' else '')+s[j:]
d=open(M+'rev-off22.txt',encoding='utf8').read().rstrip('\n'); d=re.sub(r'^  off22:\{pgn:".*?",key:"(g[^"]+)"',r'  offd22:{key:"\1-d22"',d,flags=re.S); i,j=entry('qxa2d22'); s=s[:i]+d+(',' if s[j-1]==',' else '')+s[j:]
open(F+'rev.jsx','w',encoding='utf8').write(s)
# the steps
ed(F+'gal3.jsx',[
 ("{l:'Your 26...Qxa2, the queen given up: Brilliant in a Quick review',fn:(A)=>A.clip('qxa2',4)","{l:'The queen given up on b8, with mate to follow: Brilliant in a Quick review',fn:(A)=>A.clip('off',3)"),
 ("fn:(A)=>A.clip('qxa2',4,3)","fn:(A)=>A.clip('off',3,3)"),
 ("fn:(A)=>A.clip('trade',3)","fn:(A)=>A.clip('trade',1)"),
 ("galCt('rev-why',/queen on d5 can be taken/)","galCt('rev-why',/queen on h5 can be taken/)"),
 ("await galMove('d3','a6');","await galMove('d3','h7');"),
 ("await galMove('a5','c3');","await galMove('f3','c6');"),
])
ed(W+'gates/regress/468-gallery-cards-play-on-an-example-copy.js',[
 ("'SWH-1':/Qxa2.*Quick/","'SWH-1':/^The queen given up on b8.*Quick/"),
 ("ct('rev-why',/queen on d5 can be taken by the knight/)","ct('rev-why',/queen on h5 can be taken for nothing/)"),
 ("ct('rev-again',/^Looked again: 42\\.\\.\\.\\S*g3\\+ is [\\w ]+, not a Mistake/)","ct('rev-again',/^Looked again: 14\\.\\.\\.b6\\+ is [\\w ]+, not an Inaccuracy/)"),
])
print('ok')
