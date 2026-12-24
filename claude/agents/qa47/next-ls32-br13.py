# next-ls32-br13.py : two looks the merged tree asks for and the set did not have yet. Run once on the sources (gal2.jsx, gal3.jsx), gate 468 and gate 377; then splice.py.
#   LS32  one row at the top of the Openings opens Train your openings, once a line is learned (LSL-6, LSL-7; the example world has learned the London System)
#   BR13  a sacrifice missed on three moves in a row is one card and says so (BRX-5; the example world's missed queen sacrifice, FT03 of gates/brilliant-fixed-tests.json and its two next turns)
import glob,re
F='/tmp/claude-0/-home-user-chess-trainer/b6e970b2-dd05-5460-9815-e9766458d6a3/scratchpad/f7b/q/'; W='/home/user/chess-trainer/.claude/worktrees/agent-ad5f26bb6d601ff6c/'
def ed(p,rs):
    s=open(p,encoding='utf-8').read()
    for a,b in rs:
        assert s.count(a)==1,(p.split('/')[-1],s.count(a),a[:120]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s)
# the example world: a learned opening nobody else in the set opens (due far off, so nothing asks for a review), and one chance missed on three turns in a row
ed(F+'gal2.jsx',[
 ("  {fen:'r3r1k1/pppq2pp/4p3/3pB3/PP1Pn3/2PQ4/5PPP/R3R1K1 w - - 0 1',uci:'e1e4',label:'Brilliant',ts:1791000000100,last:null,no:18}];",
  "  {fen:'r3r1k1/pppq2pp/4p3/3pB3/PP1Pn3/2PQ4/5PPP/R3R1K1 w - - 0 1',uci:'e1e4',label:'Brilliant',ts:1791000000100,last:null,no:18},\n"
  "  /* BR13: one queen sacrifice he did not play, still there on his next two turns (...a6 Kh2, ...b6 Kg1): three stored positions, one card */\n"
  "  ...[['1k1r1r2/ppp4p/3pBBb1/q1b3P1/5Q2/2P4P/P3RP2/R5K1 b - - 0 1','a6'],['1k1r1r2/1pp4p/p2pBBb1/q1b3P1/5Q2/2P4P/P3RP1K/R7 b - - 0 1','b6'],['1k1r1r2/2p4p/pp1pBBb1/q1b3P1/5Q2/2P4P/P3RP2/R5K1 b - - 0 1','h6']].map(([fen,played],i)=>({fen,uci:'a5c3',label:'Brilliant',missed:true,played,ts:1791000000200+i,last:null,why:'You give up the queen here, and it holds.',no:22+i}))];"),
 ("ct_mymistakes:GAL_MISS,ct_mybrilliancies:GAL_BRIL,",
  "ct_mymistakes:GAL_MISS,ct_mybrilliancies:GAL_BRIL,ct_learnprog:{'London System':{learned:true,days:['2026-12-01'],bseq:1}},ct_train:{'London System':{learned:true,reps:1,last:galT0-20*GAL_DAY,due:galT0+40*GAL_DAY}},/* LS32: one line learned, not due */")])
ed(F+'gal3.jsx',[
 ("{id:'LSL',g:'up',jobs:'LS7,LS14,LS16,LS18,LS19,LS21,LY21,LY24',c:'The list of lessons'","{id:'LSL',g:'up',jobs:'LS7,LS14,LS16,LS18,LS19,LS21,LS32,LY21,LY24',c:'The list of lessons'"),
 ("    {l:'The way back: the lesson again, at the same move',fn:()=>galTap(/^Back to the lesson$/),on:()=>[galCt('lesson-bubble',/White develops and prepares d4/),galBoard()]}]},",
  "    {l:'The way back: the lesson again, at the same move',fn:()=>galTap(/^Back to the lesson$/),on:()=>[galCt('lesson-bubble',/White develops and prepares d4/),galBoard()]},\n"
  "    {l:'Openings: once you have learned a line, one row at the top opens Train your openings',fn:(A)=>{A.learn('openings');},on:()=>[galCt('lib-train'),galCt('lib-filter')]},\n"
  "    {l:'A tap on that row: the trainer, which counts the openings you have learned',fn:()=>galTap('lib-train'),on:()=>[galLeaf(/^1 learned/),galLeaf(/^1\\/\\d+$/)]}]},"),
 ("{id:'BRX',g:'sw',jobs:'BR2,BR3,BR6,BR7,BR9,BR12',","{id:'BRX',g:'sw',jobs:'BR2,BR3,BR6,BR7,BR9,BR12,BR13',"),
 ("    {l:'Show move explains the move, not only its squares',fn:async()=>{await galTap('drill-next');await galSleep(900);await galTap('drill-show');},on:()=>[galCt('pz-msg',/Play/),galBoard()]}]},",
  "    {l:'Show move explains the move, not only its squares',fn:async()=>{await galTap('drill-next');await galSleep(900);await galTap('drill-show');},on:()=>[galCt('pz-msg',/Play/),galBoard()]},\n"
  "    {l:'A queen sacrifice you missed on three moves in a row is one card, not three, and it says so',fn:async()=>{await galTap('drill-next');await galSleep(900);await galTap('drill-show');await galSleep(900);await galMove('a5','c3');},on:()=>[galAll('[data-ct=\"pz-msg\"],[data-ct=\"pz-card\"]',/This was there for 3 moves in a row/)[0]||null,galBoard()],max:20000}]},")])
g=glob.glob(W+'gates/regress/468-*.js')[0]
ed(g,[("'LSL-5':[ct('lesson-bubble',/White develops and prepares d4/),board],","'LSL-5':[ct('lesson-bubble',/White develops and prepares d4/),board],'LSL-6':[ct('lib-train',/^.{0,4}Train your openings ?Drill the lines you know, move by move/),ct('lib-filter'),{above:['[data-ct=\"lib-train\"]','[data-ct=\"lib-filter\"]']}],'LSL-7':[{leaf:/^1 learned/},{leaf:/^1\\/\\d+$/},{notText:/^Tap an opening below/}],"),
 ("'BRX-4':[ct('pz-msg',/^\\u{1F441} ?Play /u),board],","'BRX-4':[ct('pz-msg',/^\\u{1F441} ?Play /u),board],'BRX-5':[{s:'[data-ct=\"pz-msg\"],[data-ct=\"pz-card\"]',t:/This was there for 3 moves in a row\\./},ct('drill-count-txt',/3 of 3/),board],"),
 ("'LSL-5':/^The way back/,","'LSL-5':/^The way back/,'LSL-6':/^Openings: once you have learned a line, one row at the top opens Train your openings/,'LSL-7':/the trainer, which counts the openings you have learned/,"),
 ("'BRX-4':/Show move explains/,","'BRX-4':/Show move explains/,'BRX-5':/missed on three moves in a row is one card, not three/,"),
 ("const OWED='PZ16 PZ18","const OWED='LS32 BR13 PZ16 PZ18"),
 # a new kind of thing to read: one box stands above another (the row over the filter)
 ("    else if(w.halves){","    else if(w.above){const a=document.querySelector(w.above[0]),z=document.querySelector(w.above[1]);const qa=a&&vis(a)?R(a):null,qz=z&&vis(z)?R(z):null;out.push({say:'the row stands over the filter',n:qa&&qz?1:0,ok:!!qa&&!!qz&&qa.b<=qz.t+0.5,own:true,r:null,at:qa&&qz?[Math.round(qa.b),Math.round(qz.t)]:null});continue;}\n    else if(w.halves){")])
g=glob.glob(W+'gates/regress/377-*.js')[0]
ed(g,[("const OWED={up:'RV64 TS9","const OWED={up:'LS32 RV64 TS9"),("  sw:'PZ16 PZ18","  sw:'BR13 PZ16 PZ18")])
print('LS32 and BR13 in: now splice.py, then saycheck.js')
