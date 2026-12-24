# next-o5.py: DR12 (and DR13, DR14 when they are in): Your trouble spots, on made-up games of its own - the thirteen families gate 566 uses, so what the page finds is known
import sys
F='/tmp/claude-0/-home-user-chess-trainer/b6e970b2-dd05-5460-9815-e9766458d6a3/scratchpad/b7o/q/'
def ed(p,pairs):
    s=open(p,encoding='utf8').read()
    for a,b in pairs:
        if s.count(a)!=1: sys.exit('%s: %d times: %s'%(p,s.count(a),a[:140]))
        s=s.replace(a,b)
    open(p,'w',encoding='utf8').write(s)
ed(F+'gal2.jsx',[
 ("/* the store a recording runs on:","""/* the world 'spots': a player whose games go wrong in three places (the made-up games of gate 566), and what the app has read of them, so the page needs no engine.
   [name, his colour, the moves, one letter a game, oldest first] */
const GAL_FAM=[['A1','w','d4 Nf6 Nf3 g6 e3 Bg7 Bd3 d6 c3 O-O O-O Nbd7 Nbd2 e5 e4 Re8','LLLW'],['A2','w','Nf3 g6 d4 Bg7 c3 d6 e3 Nf6 Bd3 O-O O-O Nbd7 Nbd2 e5 e4 Re8','LLD'],['A3','w','d4 d5 Nf3 Nf6 e3 g6 Bd3 Bg7 c3 O-O Nbd2 c5 O-O Nc6 Re1 Qc7','LLL'],
  ['B','w','d4 d5 Nf3 Nf6 e3 e6 Bd3 c5 c3 Nc6 Nbd2 Bd6 O-O O-O Re1 Qc7','WWWWWWWDLLLL'],['C','w','d4 d5 Nf3 Bf5 e3 e6 Bd3 Bxd3 Qxd3 Nf6 O-O c6 c3 Nbd7 Nbd2 Be7','WWWLLL'],['D','w','d4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6 Bg3 O-O Bd3 c5 c3 Nc6 Nbd2 Qe7','WWWWLLLL'],
  ['E1','b','e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 Nxe5 Qd4 Nf3 Qxe4+ Qe2 Qxe2+ Kxe2 Bg4','WLLL'],['E2','b','e4 e5 Nf3 Nc6 Bb5 Nf6 d3 Bc5 h3 g6 Bxc6 dxc6 Nxe5 O-O Nf3 Be6','LLL'],['E3','b','e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 O-O Bg4 h3 h5 d3 Qf6 Nbd2 Ne7','WL'],
  ['F','b','d4 e5 dxe5 Nc6 Nf3 Qe7 Bf4 Qb4+ Bd2 Qxb2 Nc3 Bb4 Rb1 Qa3 Nd5 Ba5','WWWDLLLLL'],['F2','b','d4 e5 d5 Bc5 e4 d6 Nf3 Nf6 Bg5 O-O Nc3 Bg4 h3 Bh5 Nb5 Bg6','WL'],['H','b','e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O Re1 a6 Bb3 Ba7','WWWWWWDLLLLL'],
  ['I','b','e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be2 e5 Nb3 Be7 O-O O-O','WWWLLL']];
const GAL_OPP=['Rook_Lift','Quiet_Move','Pawnstorm77','Castles_Late','Bishop_Pair','Zugzwang_12','Open_File','Passed_Pawn'];
function galSpots(){const rows=[],g={};let n=0;const all=GAL_FAM.reduce((a,f)=>a+f[3].length,0);
  for(const [f,side,mv,res] of GAL_FAM)[...res].forEach((c,i)=>{const t=Math.floor((galT0-(all-n)*0.7*GAL_DAY)/1000)*1000,op=GAL_OPP[n%GAL_OPP.length],w=side==='w'?GAL_ME:op,b=side==='w'?op:GAL_ME,ww=c==='D'?null:(c==='W')===(side==='w')?'w':'b';n++;
    rows.push({src:'cc',acct:GAL_ME,pgn:galPgn(w,b,ww==='w'?'1-0':ww==='b'?'0-1':'1/2-1/2','600',t,mv.split(' ').map((m,k)=>(k%2?'':(k/2+1)+'. ')+m).join(' ')),white:w,black:b,wr:ww==='w'?'win':ww==='b'?'resigned':'agreed',tc:'rapid',date:t});
    g['cc:'+t+':'+w+':'+b]=f[0]==='A'?{a:75,b:-68,m:(f==='A1'||(f==='A2'&&i===0))?[[14,'h2h3',70,'h3','Bg4']]:[]}:f==='F'?{a:-150,b:-200,m:[]}:(f==='E1'||f==='E2')?{a:-90,b:-300,m:[[9,'d8d4',120,'Qd4','Ne5']]}:{a:0,b:0,m:[]};});
  return {ct_ccuser:GAL_ME,ct_accts:['cc:'+GAL_ME],ct_acctasked:{['cc:'+GAL_ME]:1},ct_acctcap:{['cc:'+GAL_ME]:'all'},ct_acctgames:{['cc:'+GAL_ME]:rows.reverse()},ct_spots:{v:1,g}};}
/* the store a recording runs on:"""),
 ("if(w==='first'){delete o.ct_welcome;return o;}","if(w==='first'){delete o.ct_welcome;return o;}if(w==='spots')return Object.assign(o,galSpots());"),
])
ed(F+'gal3.jsx',[
 ("\n\n  {id:'WEL',g:'sw',","""
  {id:'TRB',g:'up',w:'spots',jobs:'DR12',c:'Your trouble spots',steps:[
    {l:'Your trouble spots: where your own games go worst, with your results and the move you miss most',fn:(A)=>{A.spots();},on:()=>[galCt('spots-of'),galCt('spot'),galCt('spot-line',/The move you miss most is/)],max:20000},
    {l:'A tap on one shows the games behind it, and each opens its review',fn:()=>galTap('spot-open'),on:()=>[galCt('spot-games-title'),galCt('spot-games-say'),galCt('spot-game')]}]},

  {id:'WEL',g:'sw',"""),
])
ed(F+'api.jsx',[("      list(){go('analyze');if(review)resetReview();},","      list(){go('analyze');if(review)resetReview();},spots(){GAL.api.list();setSpotsOpen(true);},")])
W='/home/user/chess-trainer/.claude/worktrees/agent-aaa2cce4f4b197c60/'
ed(W+'gates/regress/468-gallery-cards-play-on-an-example-copy.js',[
 ("const WANT={\n","const WANT={\n  'TRB-1':[{leaf:/^Your trouble spots$/},ct('spots-of',/^From your 74 games, worst first$/),{s:'[data-ct=\"spot\"]',n:2},ct('spot-line',/The move you miss most is h3/)],'TRB-2':[ct('spot-games-title',/^Colle against g6$/),ct('spot-games-say',/^10 games: 1 won, 1 drawn, 8 lost/),{s:'[data-ct=\"spot-game\"]',n:2}],\n"),
 ("const SAY={","const SAY={'TRB-1':/^Your trouble spots: where your own games go worst/,'TRB-2':/^A tap on one shows the games behind it/,"),
 ("const OWED='LS27 ","const OWED='DR12 LS27 "),
])
ed(W+'gates/regress/377-gallery-two-record-buttons.js',[("const OWED={up:'LS27 ","const OWED={up:'DR12 LS27 ")])
print('ok')
