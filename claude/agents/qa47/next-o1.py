# next-o1.py : First steps' card (LS30, LS31, HM11), the match card (PL16), Show me (RV76, BR8), an old review looked at again (RV73), a review left part way (RV72),
# the account's card (AC14, AC17), Friends on a line that is down (ON9), Alerts (ON6) and Online puzzles' header (PZ20). Drafts, gate 468 and gate 377.
import glob
F='/tmp/claude-0/-home-user-chess-trainer/b6e970b2-dd05-5460-9815-e9766458d6a3/scratchpad/b7o/q/'; W='/home/user/chess-trainer/.claude/worktrees/agent-aaa2cce4f4b197c60/'
def ed(p,rs):
    s=open(p,encoding='utf-8').read()
    for a,b in rs:
        assert s.count(a)==1,(p.split('/')[-1],s.count(a),a[:140]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s)
# ---- the engine of a recording: the store's own setItem is the copy's too (AC17, AC12: the account's pull writes past the wrap), a tap on First steps' board, the stand-in cloud
ed(F+'gal1.jsx',[
 ("const undo=()=>{GAL.on=false;GAL.mem=null;","const undo=()=>{GAL.on=false;GAL.mem=null;GAL_SET=null;"),
 ("    GAL.on=true;GAL.mem=m;\n","    GAL.on=true;GAL.mem=m;GAL_SET=(k,v)=>{m.set(String(k),String(v));};   /* what the app writes past its own wrap (rawSet: the account's pull) goes into the copy too */\n"),
 ("async function galSwipe(dir)","/* a tap on a square of First steps' board */\nasync function galFs(sq){const e=await galWait(()=>galAll('[data-ct=\"fs-board\"] [data-sq=\"'+sq+'\"]')[0],6000);galLog({k:'tap',n:'fs '+sq,ok:!!e&&galSee(e)});if(!e)return false;e.click();await galSleep(450);return true;}\nasync function galSwipe(dir)"),
 ("function galCloud(){const S={calls:[],cbs:[],me:null};","function galCloud(){const S={calls:[],cbs:[],me:null,fr:null,frs:[],pr:[false,null],prs:[]};const FR={incoming:[],friends:[{uid:'f1',name:'Rook Lift'},{uid:'f2',name:'Quiet Move'}]};S.fr=FR;"),
 ("proWatch(cb){return later(cb,false);},friendsWatch(cb){return later(cb,{incoming:[],friends:[{uid:'f1',name:'Rook Lift'},{uid:'f2',name:'Quiet Move'}]});},",
  "proWatch(cb){S.prs.push(cb);setTimeout(()=>{try{cb(...S.pr);}catch(e){}},30);return ()=>{};},pro(on){S.pr=on?[true,{runs:true}]:[false,null];S.prs.forEach(cb=>{try{cb(...S.pr);}catch(e){}});},\n    friendsWatch(cb){S.frs.push(cb);return later(cb,S.fr);},friends(mem){S.fr=mem?{incoming:[],friends:[],mem}:FR;S.frs.forEach(cb=>later(cb,S.fr));},   /* ON9: 'off' is a line that is down: his lists are not known, his username is */\n    "),
 ("gameWatch(id,cb){return later(cb,GAL_ONL());},","gameWatch(id,cb){return later(cb,id==='gmatch'?GAL_MATCH():GAL_ONL());},mmFind:async(tc,cb)=>{setTimeout(()=>{try{cb({id:'gmatch',color:'w'});}catch(e){}},900);return true;},alertsState:async()=>({move:false,ask:false}),"),
])
# ---- the example world
old=open(F+'gal-old.jsx',encoding='utf-8').read()
ed(F+'gal2.jsx',[
 ("const GAL_MISS=[{fen:","/* PL16: the game Quick match finds while he plays the computer: he has White */\nconst GAL_MATCH=()=>({status:'active',code:'MATCH',moves:[],chat:[],tc:{init:600,inc:0,label:'10 min'},clk:{w:600000,b:600000},moveAt:Date.now(),w:{uid:'example',name:'Example player'},b:{uid:'f2',name:'Quiet Move'}});\nconst GAL_MISS=[{fen:"),
 ("/* the store a recording runs on:",old+"/* the store a recording runs on:"),
 ("},GAL_REV[k].en);});","},GAL_REV[k].en);});ev[GAL_OLD.key]=Object.assign({at:1766300000000},GAL_OLD.en);"),
 ("['Open_File','b','win','blitz',4,'R',0,10,2,0,0]","['Open_File','b','win','blitz',4,'L',0,10,2,0,0,1]"),
 ("mv==='O'?GAL_OPERA:mv==='R'?GAL_RUY:GAL_QGD)","mv==='O'?GAL_OPERA:mv==='R'?GAL_RUY:mv==='L'?GAL_LONG.split('\\n\\n')[1].replace(/ 1-0$/,''):GAL_QGD)"),
 ("  return Object.assign(o,{ct_ccuser:GAL_ME,","  /* RV72: a review of the long game that was left part way: 44 of its 104 positions are kept, 22 of its 52 moves */\n  const part={gleftpart:{g:'cc:'+rows[6].date+':'+rows[6].white+':'+rows[6].black,n:103,lv:0,b:0,at:1766300000000,r:Object.fromEntries(Array.from({length:44},(_,i)=>[i,{ok:1}]))}};\n  return Object.assign(o,{ct_ccuser:GAL_ME,ct_anapart:part,"),
])
miss=open(F+'missb.txt',encoding='utf-8').read().rstrip('\n')
s=open(F+'rev.jsx',encoding='utf-8').read(); assert s.rstrip().endswith('}};'),s[-40:]; s=s.rstrip()[:-2]+',\n'+miss+'};\n'; open(F+'rev.jsx','w',encoding='utf-8').write(s)
# ---- the ways to a screen
ed(F+'api.jsx',[
 ("start(j){setIntroCard(false);startPractice(LIB[j].line,LIB[j].name);},","start(j){setIntroCard(false);startPractice(LIB[j].line,LIB[j].name);},\n      /* First steps, opened at a step of a lesson: his place is written into the copy, and the page reads it as it opens */\n      async first(l,s,d){go('learn');await galSleep(200);localStorage.setItem(FS_PLACE,JSON.stringify({l,s,d}));openFirstSteps();await galWait(()=>galCt('fs-board'),6000);await galSleep(400);},"),
 ("leave:()=>onlineLeave(),","leave:()=>onlineLeave(),match:()=>onlineQuickMatch(),full(){storageWarnedRef.current=false;storageWarn('full');},menu(){clear();setMenuOpen(true);},onlinePz(){go('puzzle');setPzView('online');},alerts(){clear();alertsShow();},"),
 ("setAcctSheet(false);setPzCelebrate(null);};","setAcctSheet(false);setPzCelebrate(null);setAlertsOpen(false);};"),
])
# ---- the cards
Y="\\u2019"
ed(F+'gal3.jsx',[
 ("  {id:'LES',g:'up',w:'new',jobs:'HM11,LS13,LS15,LS16',c:'A new player\\u2019s first lesson, and more help on each miss',steps:[\n    {l:'A new player taps Start a streak: the first lesson opens, its note in the white bubble',fn:async(A)=>{A.home();await galSleep(900);await galTap('home-today');await galTap(/^Got it/,5000);},",
  "  {id:'FST',g:'up',w:'new',jobs:'LS30,LS31,HM11',c:'First steps, for somebody who has never played',steps:[\n"
  "    {l:'A new player taps Start a streak: First steps opens, ten short lessons on how the pieces move',fn:async(A)=>{A.home();await galSleep(900);await galTap('home-today');},on:()=>[galCt('fs-bubble'),galCt('fs-board'),galCt('fs-count-box'),...(galTall()?[galCt('fs-skip')]:[])],max:20000},\n"
  "    {l:'You learn by tapping: here the squares a knight can reach. A wrong tap says why, and costs nothing',fn:async(A)=>{await A.first(3,0,[0,1,2]);await galFs('f6');await galFs('e6');},on:()=>[galCt('fs-txt',/not an L/),galCt('fs-board')]},\n"
  "    {l:'The end of a lesson: today\\u2019s lesson is done, and one button opens the next',fn:async(A)=>{await A.first(8,3,[0,1,2,3,4,5,6,7]);await galFs('e5');await galFs('d6');await galTap('fs-go');},on:()=>[galCt('fs-bubble',/Lesson 9 is done/),galCt('fs-go',/Next lesson/),galCt('fs-board')]},\n"
  "    {l:'The last lesson, mate with king and queen: the black king picks its own moves',fn:async(A)=>{await A.first(9,2,[0,1,2,3,4,5,6,7,8]);await galWait(()=>galCt('fs-count',/Checkmate can come in/),15000);/* the king\\u2019s table is worked out first */await galFs('d1');await galFs('d3');await galSleep(1200);},on:()=>[galCt('fs-bubble'),galCt('fs-count',/Checkmate can come in/)&&galCt('fs-bubble'),galCt('fs-board')],max:20000}]},\n"
  "  {id:'LES',g:'up',jobs:'LS31,LS13,LS15,LS16',c:'A new player\\u2019s first opening, and more help on each miss',steps:[\n"
  "    {l:'Somebody who knows the moves taps one small line: the first opening opens, its note in the white bubble',fn:async(A)=>{await A.first(0,0,[]);await galTap('fs-skip');await galTap(/^Got it/,5000);},"),
 ("    {l:'New game also offers the game you are in the middle of',fn:async(A)=>{A.home();",
  "    {l:'An opponent is found while you play the computer: a card says so, and your game stays as it is',fn:async(A)=>{GAL.cloud.sign(true);await galSleep(700);A.match();},on:()=>[galCt('online-call',/Match found/)],max:20000},\n"
  "    {l:'New game also offers the game you are in the middle of',fn:async(A)=>{if(galCt('online-call'))await galTap(/^Later$/);A.leave();GAL.cloud.sign(false);await galSleep(400);A.home();"),
 ("jobs:'PL10,PL11,PL5,LY6,LY13,LY27,LY8,LY14,LY23,HM4',","jobs:'PL10,PL11,PL5,PL16,LY6,LY13,LY27,LY8,LY14,LY23,HM4',"),
 ("galCt('rev-line-bubble-close');A.turn();},on:()=>[galBoard(),galCt('eval-bar-num')||galCt('eval-bar-h')]}]}," if False else "await galTap('rev-line-bubble-close');A.turn();},on:()=>[galBoard(),galCt('eval-bar-num')||galCt('eval-bar-h')]}]},",
  "await galTap('rev-line-bubble-close');A.turn();},on:()=>[galBoard(),galCt('eval-bar-num')||galCt('eval-bar-h')]},\n"
  "    {l:'A brilliant move you missed, then Show me: its line plays with nothing over the board, and leaves nothing on it',fn:async(A)=>{await A.clip('missb',2);await galTap(()=>galAll('button[aria-label^=\"A brilliant move was here\"]')[0],8000);},on:()=>[galBoard(),galAll('button[aria-label^=\"A brilliant move was here\"]')[0]],t:7000}]},"),
 ("jobs:'RV5,RV14,RV25,RV29,RV39,RV9,RV47',","jobs:'RV5,RV14,RV25,RV29,RV39,RV9,RV47,RV76,BR8',"),
 ("{id:'WHY',g:'up',jobs:'RV64,RV49,RV50,RV51,RV58,RV61,RV32,RV7',","{id:'WHY',g:'up',jobs:'RV64,RV49,RV50,RV51,RV58,RV61,RV32,RV7,RV73',"),
 ("    {l:'Double check and mate next move: the sentence leads with the mate',fn:(A)=>A.why('dbl',3),on:()=>[galCt('rev-why',/double check, and mate comes next move/),galBoard()]}]},",
  "    {l:'Double check and mate next move: the sentence leads with the mate',fn:(A)=>A.why('dbl',3),on:()=>[galCt('rev-why',/double check, and mate comes next move/),galBoard()]},\n"
  "    {l:'An old review is looked at again when you open it: one line says which grades changed',wait:'an old review opens as it was, and the app looks again at its doubtful moves',fn:(A)=>{A.review(GAL_OLD.pgn);},on:()=>[galCt('rev-again')],max:90000}]},"),
 ("jobs:'RV41,RV28,RV19,RV20,RV60,RV24,RV30,SP3,RV48,RV33,RV23,RV27',","jobs:'RV41,RV28,RV19,RV20,RV60,RV24,RV30,SP3,RV48,RV33,RV23,RV27,RV72',"),
 ("on:()=>[galCt('glist-count',/ of /),galCt('game-badge',/WON/i),galAll('[data-ct=\"game-depth\"][data-kept=\"1\"]')[0]]}]},",
  "on:()=>[galCt('glist-count',/ of /),galCt('game-badge',/WON/i),galAll('[data-ct=\"game-depth\"][data-kept=\"1\"]')[0]]},\n"
  "    {l:'A review you left part way: its card says how far it got, and a tap goes on from there',fn:async()=>{const e=await galWait(()=>galCt('game-part'),5000);if(e)e.scrollIntoView({block:'center'});await galSleep(300);},on:()=>[galCt('game-part')]}]},"),
 ("galCt('live-place',/2 of 3|2\\/3/),galBoard()],max:60000}],end:()=>{LIVE_REVIEW=false;GAL.live=false;}},\n",
  "galCt('live-place',/2 of 3|2\\/3/),galBoard()],max:60000}],end:()=>{LIVE_REVIEW=false;GAL.live=false;}},\n"
  "  {id:'ACC',g:'up',jobs:'AC14,AC17',c:'Your account',steps:[\n"
  "    {l:'Delete account, from the menu: the question opens at once, and with a subscription it leads you to cancel first',fn:async(A)=>{GAL.cloud.pro(true);GAL.cloud.sign(true);await galSleep(900);A.menu();await galSleep(500);await galTap(()=>galAll('[data-ct=\"menu-legal\"]',/^Delete account$/)[0]);},on:()=>[galCt('acct-delete-pro',/still running/),galCt('acct-delete-manage')],max:20000},\n"
  "    {l:'A phone with no storage left says so, and that your progress still goes to your account',fn:async(A)=>{GAL.cloud.pro(false);A.home();await galSleep(500);A.full();},on:()=>[galLeaf(/out of storage space/)],t:3000}],end:()=>{GAL.cloud.sign(false);}},\n"),
 ("jobs:'LY24,LY3,ON4,HM7',c:'One header on every screen',steps:[\n    {l:'Friends: the way back at the left, the title, the menu at the right; your short name for others to add you by',fn:async(A)=>{GAL.cloud.sign(true);await galSleep(700);A.friends();},",
  "jobs:'LY24,LY3,ON4,HM7,ON9,ON6,PZ20',c:'One header on every screen',steps:[\n"
  "    {l:'Friends while the line is down: it does not say you have none, and your username stays yours',fn:async(A)=>{GAL.cloud.friends('off');GAL.cloud.sign(true);await galSleep(700);A.friends();const e=await galWait(()=>galLeaf(/cannot be reached right now/),6000);if(e&&!galIn(e))e.scrollIntoView({block:'end'});},on:()=>[galLeaf(/cannot be reached right now/),...galRoom(galCt('friends-top'))],max:20000},\n"
  "    {l:'Friends: the way back at the left, the title, the menu at the right; your short name for others to add you by',fn:async(A)=>{GAL.cloud.friends();A.home();await galSleep(300);A.friends();},"),
 ("    {l:'Achievements: the same header',fn:(A)=>{A.achv();},on:()=>[galCt('achv-top')]}],",
  "    {l:'Achievements: the same header',fn:(A)=>{A.achv();},on:()=>[galCt('achv-top')]},\n"
  "    {l:'Alerts, not open to players yet: a switch for each kind, both off until you turn one on',fn:(A)=>{A.alerts();},on:()=>[galCt('alerts-top'),galCt('alerts-move'),galCt('alerts-ask')]},\n"
  "    {l:'Online puzzles: the same header, with its own title',fn:(A)=>{A.onlinePz();},on:()=>[galLeaf(/^Online puzzles$/),galCt('pz-menu')]}],"),
 ("jobs:'TS9,LY26,TS2,TS5,TS6,TS7,TS8,TS4,LY21,LS20',","jobs:'TS9,LY26,TS2,TS5,TS6,TS7,TS8,TS4,TS10,LY21,LS20',"),
])
# ---- gate 468: what each new step must show
g=glob.glob(W+'gates/regress/468-*.js')[0]
ed(g,[
 ("const WANT={\n  'LES-1':[","const WANT={\n  'FST-1':[ct('fs-bubble',/The board has 64 squares/),ct('fs-count-box',/^Lesson 1 of 10/),{s:'[data-ct=\"fs-skip\"]',t:/^I know how the pieces move$/,tall:1},board],'FST-2':[ct('fs-txt',/^That is not an L\\. Count two squares in a line, then one to the side\\.$/),{s:'[data-ct=\"fs-count\"]',t:/^1 of 8 found$/,tall:1},board],'FST-3':[ct('fs-bubble',/^Lesson 9 is done/),{s:'[data-ct=\"fs-count\"]',t:/^That is today.s lesson done\\.$/,tall:1},ct('fs-go',/^Next lesson/),board],'FST-4':[ct('fs-bubble',/^The whole way/),{s:'[data-ct=\"fs-count\"]',t:/^Checkmate can come in \\d+ moves?$/,tall:1},{men:2,at:['d3']},board],\n  'LES-1':["),
 ("'KEP-3':[btn(/^Resume your game in progress/)],'KEP-4':[ct('result-card',/[Dd]raw/)],","'KEP-3':[ct('online-call',/^Match found You have White against Quiet Move\\. Your clock is running\\./),{mid:'[data-ct=\"online-call\"]'},btn(/^Go to the game$/),btn(/^Later$/)],'KEP-4':[btn(/^Resume your game in progress/)],'KEP-5':[ct('result-card',/[Dd]raw/)],"),
 ("'MOV-3':[board,{flip:1}],","'MOV-3':[board,{flip:1}],'MOV-4':[board,{s:'button[aria-label^=\"A brilliant move was here: \"]'},{notText:/^Brilliant$/}],"),
 ("'WHY-4':[ct('rev-why',/It is double check, and mate comes next move/),{below:'[data-ct=\"rev-grade-sheet\"]'}],","'WHY-4':[ct('rev-why',/It is double check, and mate comes next move/),{below:'[data-ct=\"rev-grade-sheet\"]'}],'WHY-5':[ct('rev-again',/^Looked again: 42\\.\\.\\.\\S*g3\\+ is [\\w ]+, not a Mistake/),ct('rev-summary')],"),
 ("{s:'[data-ct=\"game-depth\"][data-kept=\"1\"]',t:/Deep/}],","{s:'[data-ct=\"game-depth\"][data-kept=\"1\"]',t:/Deep/}],'LIS-5':[ct('game-part',/^Reviewed 22 of 52 moves ?Continue$/)],"),
 ("'SWP-2':[ct('live-place',/2 of 3|2\\/3/),board],","'SWP-2':[ct('live-place',/2 of 3|2\\/3/),board],\n  'ACC-1':[ct('acct-delete-pro',/^Your Pro subscription is still running\\. Cancel it first/),ct('acct-delete-manage',/Manage subscription/)],'ACC-2':[{leaf:/^This device is out of storage space, so nothing new is being saved on it\\. Your progress still goes to your account\\./}],"),
 ("'HED-1':[ct('friends-top',/Friends/),{leaf:/^@example_player$/}],'HED-2':[ct('nearby-top',/Play nearby/)],'HED-3':[ct('tour-top',/Tournaments/)],'HED-4':[ct('coach-top',/Coach/)],'HED-5':[ct('achv-top',/Achievements/)]};",
  "'HED-1':[{leaf:/^Your friends and requests cannot be reached right now\\./},{notText:/^No friends yet/}],'HED-2':[ct('friends-top',/Friends/),{leaf:/^@example_player$/}],'HED-3':[ct('nearby-top',/Play nearby/)],'HED-4':[ct('tour-top',/Tournaments/)],'HED-5':[ct('coach-top',/Coach/)],'HED-6':[ct('achv-top',/Achievements/)],'HED-7':[ct('alerts-top',/Alerts/),{s:'[data-ct=\"alerts-move\"][aria-checked=\"false\"]',t:/^A friend has moved/},{s:'[data-ct=\"alerts-ask\"][aria-checked=\"false\"]',t:/^A friend challenges you/}],'HED-8':[{leaf:/^Online puzzles$/},ct('pz-menu')]};"),
 ("const SAY={'LES-1':/first lesson opens/,","const SAY={'FST-1':/First steps opens, ten short lessons/,'FST-2':/^You learn by tapping.*A wrong tap says why/,'FST-3':/^The end of a lesson: today.s lesson is done/,'FST-4':/^The last lesson, mate with king and queen/,'LES-1':/taps one small line: the first opening opens/,"),
 ("'KEP-3':/New game also offers/,\n  'KEP-4':/king alone cannot give mate/,","'KEP-3':/^An opponent is found while you play the computer/,'KEP-4':/New game also offers/,\n  'KEP-5':/king alone cannot give mate/,"),
 ("'MOV-3':/turned round for Black/,","'MOV-3':/turned round for Black/,'MOV-4':/^A brilliant move you missed, then Show me/,"),
 ("'WHY-4':/leads with the mate/,","'WHY-4':/leads with the mate/,'WHY-5':/^An old review is looked at again when you open it/,"),
 ("'LIS-4':/only the games you won.*still says Deep/,","'LIS-4':/only the games you won.*still says Deep/,'LIS-5':/^A review you left part way: its card says how far it got/,"),
 ("'SWP-2':/2 of 3/,","'SWP-2':/2 of 3/,'ACC-1':/^Delete account, from the menu.*leads you to cancel first/,'ACC-2':/^A phone with no storage left says so/,"),
 ("'HED-1':/^Friends/,'HED-2':/^Play nearby/,'HED-3':/^Tournaments/,'HED-4':/^The Coach/,'HED-5':/^Achievements/};","'HED-1':/^Friends while the line is down/,'HED-2':/^Friends: the way back/,'HED-3':/^Play nearby/,'HED-4':/^Tournaments/,'HED-5':/^The Coach/,'HED-6':/^Achievements/,'HED-7':/^Alerts, not open to players yet/,'HED-8':/^Online puzzles/};"),
 ("const OWED='LS34 PZ10","const OWED='LS30 LS31 PL16 RV73 RV76 BR8 RV72 AC14 AC17 ON9 ON6 PZ20 TS10 LS34 PZ10"),
 # one more thing a step can ask for: his piece on a square he moved it to, and Black's king gone from where it stood (First steps' own board)
 ("    else if(w.below){","    else if(w.men){const e=document.querySelector('[data-ct=\"fs-board\"]');const has=(q)=>{const k=e&&e.querySelector('[data-sq=\"'+q+'\"]');return !!(k&&k.querySelector('img'));};out.push({say:'the queen on '+w.at[0]+' and the black king gone from e5: it has answered',n:e?1:0,ok:!!e&&has(w.at[0])&&!has('e5'),own:true,r:null});continue;}\n    else if(w.below){"),
])
g=glob.glob(W+'gates/regress/377-*.js')[0]
s=open(g,encoding='utf-8').read(); i=s.index("const OWED={up:'"); print(s[i:i+1500])
