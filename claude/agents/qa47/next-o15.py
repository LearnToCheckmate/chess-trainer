# next-o15.py: the three boxes and their names (DR12), a trouble spot's practice and its return (DR13, DR14), his own games on a lesson's card and the Rosen Trap's side line (LS40), Coach's take (RV85),
# the solved line and the label (PZ23), the last thirteen turns of Strategy (TS13, TS14) and the search that finds a side line (LS42)
import sys,re,json
F='/tmp/claude-0/-home-user-chess-trainer/b6e970b2-dd05-5460-9815-e9766458d6a3/scratchpad/b7o/q/'; W='/home/user/chess-trainer/.claude/worktrees/agent-aaa2cce4f4b197c60/'
def ed(p,pairs):
    s=open(p,encoding='utf8').read()
    for a,b in pairs:
        if s.count(a)!=1: sys.exit('%s: %d times: %s'%(p,s.count(a),a[:160]))
        s=s.replace(a,b)
    open(p,'w',encoding='utf8').write(s)
# ---- the world: what the app's own reader made of his games (mkspot.js), and one practice behind him
cards=json.load(open(F+'spotcards.txt',encoding='utf8'))
def js(o): return json.dumps(o,ensure_ascii=False,separators=(',',':')).replace('"',"'")
rows=[]
for fam,c in zip(["/^A[12]$/","/^E1$/","/^E2$/"],cards):
    i=c['at'][0][1]; rows.append("[%s,%d,{%s}]"%(fam,i,','.join("%s:%s"%(k,js(c[k])) for k in ('fen','uci','last','sol','reply','from','also','only','cps'))))
SP="/* DR13, DR14: the three positions this player can practice, worked out once by the app's own reader (spotProve, spotRun) with its engine at depth 16 (claude/agents/qa47/mkspot.js): a family of his games, the half-move, the card. */\nconst GAL_SPOT=["+",\n  ".join(rows).replace('false','false')+"];\n"
s=open(F+'gal2.jsx',encoding='utf8').read()
a=s.index('function galSpots(){'); b=s.index('\n/* the store a recording runs on',a)
s=s[:a]+SP+"""function galSpots(){const rows=[],g={},came=GAL_SPOT.map(()=>[]);let n=0,did=0;const all=GAL_FAM.reduce((a,f)=>a+f[3].length,0);
  for(const [f,side,mv,res] of GAL_FAM)[...res].forEach((c)=>{const t=Math.floor((galT0-(all-n)*0.7*GAL_DAY)/1000)*1000,op=GAL_OPP[n%GAL_OPP.length],w=side==='w'?GAL_ME:op,b=side==='w'?op:GAL_ME,ww=c==='D'?null:(c==='W')===(side==='w')?'w':'b';n++;
    rows.push({src:'cc',acct:GAL_ME,pgn:galPgn(w,b,ww==='w'?'1-0':ww==='b'?'0-1':'1/2-1/2','600',t,mv.split(' ').map((m,k)=>(k%2?'':(k/2+1)+'. ')+m).join(' ')),white:w,black:b,wr:ww==='w'?'win':ww==='b'?'resigned':'agreed',tc:'rapid',date:t});
    const k='cc:'+t+':'+w+':'+b,at=GAL_SPOT.findIndex(x=>x[0].test(f));if(at>=0)came[at].push([k,GAL_SPOT[at][1],t]);if(f==='E2')did=t+3600000;   /* he practiced his Spanish an hour after the last of these */
    g[k]=/^A[12]$/.test(f)?{a:-250,b:-300,m:[[14,'e3e4',250,'e4','']]}:f==='F'?{a:-150,b:-200,m:[]}:(f==='E1'||f==='E2')?{a:-90,b:-300,m:[[f==='E1'?9:13,'d8d4',120,'Qd4','Ne5']]}:{a:0,b:0,m:[]};});
  const c={},A='w|reply|Colle System|g6',S='b|reply|Ruy L\\u00f3pez (Spanish)|e4';GAL_SPOT.forEach((x,i)=>{c[x[2].fen]={...x[2],missed:came[i].length,at:came[i].slice().reverse()};});const [f0,f1,f2]=GAL_SPOT.map(x=>x[2].fen),day=dayNo(Date.now());
  return {ct_demodone:'1',ct_ccuser:GAL_ME,ct_accts:['cc:'+GAL_ME],ct_acctasked:{['cc:'+GAL_ME]:1},ct_acctcap:{['cc:'+GAL_ME]:'all'},ct_acctgames:{['cc:'+GAL_ME]:rows.reverse()},
    ct_spots:{v:1,o:1,g,c,p:{[A]:{made:did,cards:[f0],back:[]},[S]:{made:did-1000,cards:[f1,f2],back:[]}},f:[[A,'Colle against g6','You lose most against g6 in the Colle.'],[S,'Spanish','You lose most in the Spanish.'],['b|reply|Englund Gambit|dxe5','Englund Gambit: takes e5','You fall behind most when they take on e5 in the Englund Gambit.']].map(([id,name,say])=>({id,name,say})),n:''},
    /* of the two positions of his Spanish he found one; the other comes back today */
    ct_spotwork:{s:{[S]:{at:did,p:{[f1]:{t:did,again:{at:did,day:day-4,due:day}},[f2]:{t:did,ok:1}}}},said:{}}};}"""+s[b:]
open(F+'gal2.jsx','w',encoding='utf8').write(s)
# ---- the cards
s=open(F+'gal3.jsx',encoding='utf8').read()
a=s.index("  {id:'TRB',g:'up',w:'spots',"); b=s.index("  {id:'WEL',g:'sw',",a)
SPOT="""  {id:'TRB',g:'up',w:'spots',jobs:'DR12,DR13,DR14,LS40',c:'Trouble spots, and your own games on a lesson\\u2019s card',steps:[
    {l:'Home names a new trouble spot once: an opening where your own games go wrong most',fn:(A)=>{A.home();},on:()=>[galLeaf(/^You lose most against g6 in the Colle\\. Practice it$/)||(window.innerWidth<350?galCoachDoor():null)]},
    {l:'Over your games are three boxes. The third, Trouble spots, says how many positions are due today',fn:async(A)=>{A.list();await galWait(()=>galCt('spots-count',/due/),9000);},on:()=>[galCt('spots-tile'),galCt('spots-count',/^\\d+ due$/)],max:20000},
    {l:'Where your games go worst: your results, the move you miss most, and in green, how it went since you practiced',fn:async()=>{await galTap('spots-tile');await galWait(()=>galCt('spot-since'),9000);},on:()=>[galCt('spots-of'),galCt('spot-line',/The move you miss most is/),galCt('spot-since',/Since you practiced/)],max:20000},
    {l:'A tap on one shows the games behind it, and each opens its review',fn:()=>galTap('spot-open'),on:()=>[galCt('spot-games-title'),galCt('spot-games-say'),galCt('spot-game')]},
    {l:'Practice this: a position from your own games. The question says how often you missed the right move there',fn:async()=>{await galTap('spot-games-close');await galSleep(500);await galTap(()=>{const e=galAll('[data-ct="spot"]',/^Spanish/)[0];return e&&e.querySelector('[data-ct="spot-practice"]');});await galWait(()=>galCt('pz-msg'),9000);},on:()=>[galCt('pz-msg',/in 4 games and missed the right move/),galBoard()],max:20000},
    {l:'The right move: the other side answers as in your own games, and you play on',fn:()=>galMove('d8','d4'),on:()=>[galCt('pz-msg',/as in 3 of your games/),galBoard()],max:20000},
    {l:'At the end: how many you found. One you miss comes back once, some days later',fn:async()=>{await galMove('d4','e4');await galSleep(2300);await galMove('e4','e2');await galSleep(2300);await galMove('g8','e7');await galSleep(2300);await galTap('drill-next');},on:()=>[galCt('drill-end',/only position: you found it/i),galBoard()],max:30000},
    {l:'A lesson\\u2019s first card says how your own games with it went, and which answer gives you the most trouble',fn:async(A)=>{await A.card('Colle System');},on:()=>[galCt('lesson-intro-name',/Colle System/),galCt('lesson-games')],max:20000},
    {l:'The Rosen Trap goes on where White does not fall for it: a side line of its own, When White plays 3.e4',fn:async(A)=>{await A.lesson('Englund Gambit: Rosen Trap');await galTap(/^More for this lesson$/);await galSleep(300);await galTap(()=>galAll('[data-ct="lesson-sheet-lines"] button',/When White plays 3\\.e4$/)[0]);},on:()=>[galCt('lesson-intro-name',/When White plays 3\\.e4/),galBtn(/^Watch the moves$/)],max:20000}]},

"""
s=s[:a]+SPOT+s[b:]
open(F+'gal3.jsx','w',encoding='utf8').write(s)
ed(F+'gal3.jsx',[
 ("c:'Practice your mistakes',steps:[","c:'Practice mistakes',steps:["),
 ("{l:'Practice your mistakes, on the list of your games, says how many are due today',fn:(A)=>{A.list();},on:()=>[galCt('mistakes-tile'),galCt('mistakes-due',/^\\d+ due today$/)]}","{l:'Practice mistakes, the first of the boxes over your games, says how many are due today',fn:(A)=>{A.list();},on:()=>[galCt('mistakes-tile'),galCt('mistakes-due',/^\\d+ due$/)]}"),
 ("{l:'With nothing due the row stays on the list, faded, and a tap says when the next card comes back'","{l:'With nothing due the box stays, faded, and a tap says when the next card comes back'"),
 ("jobs:'LY22,RV18,RV44,RV53,PZ11,RV77'","jobs:'LY22,RV18,RV44,RV53,PZ11,RV77,RV85'"),
 ("{l:'Its summary starts with the coach\\u2019s take: the toughest moment is the one that cost the most',fn:async()=>{await galTap('rev-ready-open');await galWait(()=>galCt('sum-coach'),6000);if(galCt('sum-coach-more'))await galTap('sum-coach-more');},on:()=>[galCt('sum-coach',/toughest moment/)]}",
  "{l:'Its summary starts with the coach\\u2019s take: the move that cost the most, what your slips had in common, one thing to do',fn:async()=>{await galTap('rev-ready-open');await galWait(()=>galCt('sum-coach'),6000);if(galCt('sum-coach-more'))await galTap('sum-coach-more');},on:()=>[galCt('sum-coach',/^Coach.s take\\s*\\d+\\./),galAll('[data-ct=\"sum-coach-part\"]').slice(-1)[0]||null]}"),
 ("jobs:'PZ5,PZ8,PZ4,PZ6,PZ10,PZ12,PZ13,PZ15,LY24,LY21,PZ24,PZ21',c:'Puzzles: a hint, a wrong move, a new rank'","jobs:'PZ5,PZ8,PZ4,PZ6,PZ10,PZ12,PZ13,PZ15,LY24,LY21,PZ24,PZ21,PZ23',c:'Puzzles: a hint, a wrong move, a new rank'"),
 ("    {l:'Novice opens with the simplest boards now:","    {l:'Solved: the line says what you won, and what the label means. Before that, a tap on the label tells you',fn:async(A)=>{if(galCt('pz-go-close'))await galTap('pz-go-close');A.puz('g19');await galSleep(600);await galMove('h4','h8');await galSleep(1800);await galMove('h8','c8');},on:()=>[galCt('pz-msg',/wins the rook/),galCt('pz-label-line',/^Skewer/),galCt('pz-learn'),galBoard()],max:20000},\n    {l:'Novice opens with the simplest boards now:"),
 ("jobs:'TS9,LY26,TS2,TS5,TS6,TS7,TS8,TS4,TS10,LY21,LS20,LY33,TS11,TS12',c:'Tactics and Strategy'","jobs:'TS9,LY26,TS2,TS5,TS6,TS7,TS8,TS4,TS10,LY21,LS20,LY33,TS11,TS12,TS13,TS14',c:'Tactics and Strategy'"),
 ("    {l:'Some ideas end with your turn. Here: put a rook on the open file, then go in'","    {l:'All 18 ideas end with your turn. Here: put a rook on the open file, then go in'"),
 ("    {l:'Read chess notation has the same board now, and a wrong tap names the square'","    {l:'Another of the 18, doubled pawns: a wrong move is not played, and the bubble says what would follow',fn:async(A)=>{A.learn(null);await galSleep(400);galPut(TAC_PLACE,{t:'strategy',m:0,s:10});A.learn('tactics');await galWait(()=>galCt('strat-turn-go'),6000);await galSleep(500);await galTap('strat-turn-go');await galSleep(1100);await galMove('g2','f3',galCt('tactics-board'));},on:()=>[galCt('strat-slip'),galCt('tactics-board')],max:14000},\n    {l:'Read chess notation has the same board now, and a wrong tap names the square'"),
 ("LY21,LY24,LY33,LS37,LS38,LS41',c:'The list of lessons'","LY21,LY24,LY33,LS37,LS38,LS41,LS42',c:'The list of lessons'"),
 ("on:()=>[galBtn(/^Watch the moves$/),galCt('lesson-intro-name',/Two Knights Defense/)]}]},","on:()=>[galBtn(/^Watch the moves$/),galCt('lesson-intro-name',/Two Knights Defense/)]},\n    {l:'Type a variation you know, winawer: the list finds its opening and says which side line it is. A tap opens that line',fn:async(A)=>{A.learn('openings');await galType('lib-filter','winawer');},on:()=>[galCt('lib-filter'),galBtn(/Side line: Winawer/)]}]},"),
])
# ---- gate 468
g=W+'gates/regress/468-gallery-cards-play-on-an-example-copy.js'; s=open(g,encoding='utf8').read()
i=s.index("  'TRB-1':[{leaf:"); j=s.index("\n",i)
s=s[:i]+"""  'TRB-1':[{leaf:/^You lose most against g6 in the Colle\\. Practice it$/,tall:1},ct('home-today')],'TRB-2':[ct('spots-tile',/Trouble spots/),ct('spots-count',/^1 due$/),ct('mistakes-tile',/Practice mistakes/)],'TRB-3':[{leaf:/^Trouble spots$/},ct('spots-of',/^From your last 75 games, worst first . 1 due today$|^From your 75 games, worst first . 1 due today$/),{s:'[data-ct="spot"]',n:2},ct('spot-line',/The move you miss most is e4\\./),ct('spot-since',/^Since you practiced: 2 won and 1 drawn of 3$/)],
  'TRB-4':[ct('spot-games-title',/^Colle against g6$/),ct('spot-games-say',/^10 games: 1 won, 1 drawn, 8 lost/),{s:'[data-ct="spot-game"]',n:2}],'TRB-5':[ct('pz-msg',/You came to this position in 4 games and missed the right move\\. What is it\\?/),board],'TRB-6':[ct('pz-msg',/^\\u2713 .{0,2}d4 is right\\. White answers .{0,2}f3, as in 3 of your games\\. What now\\?/),board],'TRB-7':[ct('drill-end',/only position: you found it/i),board],
  'TRB-8':[ct('lesson-intro-name',/^Colle System$/),ct('lesson-games',/^Your games ?You have reached this 3\\d times/)],'TRB-9':[ct('lesson-intro-name',/When White plays 3\\.e4$/),btn(/^Watch the moves$/)],"""+s[j:]
def sub(a,b,n=1):
    global s
    if s.count(a)!=n: sys.exit('468: %d times: %s'%(s.count(a),a[:140]))
    s=s.replace(a,b)
sub("'MIS-1':[ct('mistakes-tile',/Practice your mistakes/),ct('mistakes-due',/^1 due today$/)]","'MIS-1':[ct('mistakes-tile',/Practice mistakes/),ct('mistakes-due',/^1 due$/)]")
sub("'MIS-6':[ct('mistakes-tile',/Practice your mistakes/),ct('mistakes-idle',/^None due today$/)","'MIS-6':[ct('mistakes-tile',/Practice mistakes/),ct('mistakes-idle',/^none due$/)")
sub("'RDY-2':[ct('sum-coach',/The toughest moment was \\d+/)]","'RDY-2':[ct('sum-coach',/^Coach.s take\\s*\\d+\\.{1,3}/),{s:'[data-ct=\"sum-coach-part\"]'}]")
sub("'PUZ-7':[board,ct('pz-count',/1 of 115|1\\/115/)]","'PUZ-7':[ct('pz-msg',/checks, .{0,2}e7 is forced, and .{0,2}xc8 wins the rook\\./),ct('pz-label-line',/^Skewer/),ct('pz-learn'),board],'PUZ-8':[board,ct('pz-count',/1 of 115|1\\/115/)]")
sub("'PUZ-7':/^Novice opens with the simplest boards now/","'PUZ-7':/^Solved: the line says what you won, and what the label means/,'PUZ-8':/^Novice opens with the simplest boards now/")
sub("'TAC-9':[{leaf:/^That is [a-h][1-8]\\.?$/},board]","'TAC-9':[ct('strat-slip',/in front of your king is gone/),ct('tactics-board')],'TAC-10':[{leaf:/^That is [a-h][1-8]\\.?$/},board]")
sub("'TAC-7':/^Some ideas end with your turn/","'TAC-7':/^All 18 ideas end with your turn/")
sub("'TAC-9':/chess notation.*names the square/","'TAC-9':/^Another of the 18, doubled pawns: a wrong move is not played/,'TAC-10':/chess notation.*names the square/")
sub("'LSL-11':[btn(/^Watch the moves$/)","'LSL-12':[ct('lib-filter'),btn(/^\\S*\\s*French Defense.*Side line: Winawer \\(3\\.Nc3 Bb4\\)/)],'LSL-11':[btn(/^Watch the moves$/)")
sub("'LSL-11':/^A side line says what it is before it plays/","'LSL-11':/^A side line says what it is before it plays/,'LSL-12':/^Type a variation you know, winawer/")
sub("'LSL-7':[ct('lib-train',/^.{0,4}Train your openings ?Drill the lines you know, move by move/)","'LSL-7':[ct('lib-train',/^.{0,4}Train your openings ?Practice the openings you know/)")
sub("'TRB-1':/^Your trouble spots: where your own games go worst/,'TRB-2':/^A tap on one shows the games behind it/","'TRB-1':/^Home names a new trouble spot once/,'TRB-2':/^Over your games are three boxes/,'TRB-3':/^Where your games go worst/,'TRB-4':/^A tap on one shows the games behind it/,'TRB-5':/^Practice this: a position from your own games/,'TRB-6':/^The right move: the other side answers as in your own games/,'TRB-7':/^At the end: how many you found/,'TRB-8':/^A lesson.s first card says how your own games with it went/,'TRB-9':/^The Rosen Trap goes on/")
sub("'MIS-6':/^With nothing due the row stays on the list, faded/","'MIS-6':/^With nothing due the box stays, faded/")
sub("const OWED='RV82 LS43 DR12 ","const OWED='DR13 DR14 LS40 LS42 PZ23 RV85 TS13 TS14 RV82 LS43 DR12 ")
open(g,'w',encoding='utf8').write(s)
ed(W+'gates/regress/377-gallery-two-record-buttons.js',[("const OWED={up:'HM18 ","const OWED={up:'DR13 DR14 LS40 LS42 PZ23 RV85 TS13 TS14 HM18 ")])
print('ok')
