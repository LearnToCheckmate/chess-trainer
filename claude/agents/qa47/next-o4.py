# next-o4.py: 24 Dec, after the merge of b18-int 9f71963c - the cards of the jobs that came in since: LS27 HM22 HM23 RV78 / LS37 LS38 LS41 / TS11 TS12 / PZ24 PZ21 / RV77 / RV80 / LY36 / PL17 / ON7 ON8 / LY37 to LY40 (two cards of their own for the iPad and the computer)
import re,sys
F='/tmp/claude-0/-home-user-chess-trainer/b6e970b2-dd05-5460-9815-e9766458d6a3/scratchpad/b7o/q/'
W='/home/user/chess-trainer/.claude/worktrees/agent-aaa2cce4f4b197c60/'
def ed(p,pairs):
    s=open(p,encoding='utf8').read()
    for a,b in pairs:
        if s.count(a)!=1: sys.exit('%s: %d times: %s'%(p,s.count(a),a[:140]))
        s=s.replace(a,b)
    open(p,'w',encoding='utf8').write(s)
R='\\u2019'
# ── the ways to a screen ──
ed(F+'api.jsx',[
 ("setPzCelebrate(null);setAlertsOpen(false);};","setPzCelebrate(null);setAlertsOpen(false);setShareOpen(false);setDots(null);setGradeSay(null);setSpotsOpen(false);setCodesOver(false);const q=document.querySelector('[data-ct=\"gal-pic\"]');if(q)q.remove();};"),
 ("if(await galWait(()=>galBtn(/^Got it/),1500))await galTap(/^Got it/);return j;};","if(await galWait(()=>galBtn(/^Watch the moves$/),1500))await galTap(/^Watch the moves$/);return j;};"),
 ("      puzzle(i,t){go('puzzle');pzEnterBrowse(i,t);},","      puzzle(i,t){go('puzzle');pzEnterBrowse(i,t);},puz(id){const i=PZ.findIndex(p=>p.id===id);GAL.api.puzzle(i,PZ_TIERS.findIndex(t=>i>=t.start&&i<t.end));},/* by its name: PZ24 put the ranks in another order once already */\n      /* RV80: the picture the app would hand to the phone's share list, drawn by the app and put on the screen, for a recording has no finger to open that list with */\n      picture(kind){const k=shareKit(pieceSet),cv=sharePicture(shareModel(kind,false),{imgs:k.imgs,glyphs:!!fallback||k.glyphs,logo:_shareLogo.im});let im=galCt('gal-pic');if(!im){im=document.createElement('img');im.setAttribute('data-ct','gal-pic');im.alt='';document.body.appendChild(im);}im.src=cv.toDataURL('image/png');\n        const w=Math.floor(Math.min(window.innerWidth-24,(window.innerHeight-170)*0.8));im.style.cssText='position:fixed;z-index:9998;left:50%;bottom:12px;transform:translateX(-50%);width:'+w+'px;height:'+Math.floor(w*1.25)+'px;border-radius:12px;box-shadow:0 0 0 200vmax rgba(8,10,16,.92)';},"),
])
# ── the cards ──
ed(F+'gal3.jsx',[
 ("\n  /* the long review runs on behind the next four cards,",
  """
  {id:'NEW',g:'up',jobs:'LS27,HM22,HM23,RV78',c:'A new player: Home, the Coach, and Review for the first time',steps:[
    {l:'Home with a game in progress: where there is no room for the Coach"""+R+"""s line, Coach stands in the row at the foot',fn:async(A)=>{galPut(KEPT_KEY,GAL_KEPT());A.home();},on:()=>[galCt('home-kept'),galCoachDoor()]},
    {l:'A tap on it opens today"""+R+"""s plan: the Coach"""+R+"""s pick is a lesson for your level',fn:()=>galTap(galCoachDoor),on:()=>[galCt('coach-top'),galLeaf(/^Coach.s pick$/)]},
    {l:'Game review for the first time: three lines say what it does and how to start',fn:(A)=>{A.list();},on:()=>[galCt('rev-first')]}]},
  /* the long review runs on behind the next four cards,"""),
 ("jobs:'LS7,LS14,LS16,LS18,LS19,LS21,LS32,LS34,LY21,LY24,LY33'","jobs:'LS7,LS14,LS16,LS18,LS19,LS21,LS32,LS34,LY21,LY24,LY33,LS37,LS38,LS41'"),
 ("on:()=>[galLeaf(/^1 learned/),galLeaf(/^1\\/\\d+$/)]}]},","""on:()=>[galLeaf(/^1 learned/),galLeaf(/^1\\/\\d+$/)]},
    {l:'Lessons that were missing: a simple plan against the Caro-Kann, the French, the Pirc, the Scandinavian and the London',fn:async(A)=>{A.learn('openings');await galType('lib-filter','against');},on:()=>[galCt('lib-filter'),galBtn(/Against the Caro-Kann/)]},
    {l:'The endgames go from easy to hard: first mates, then pawns and rooks',fn:(A)=>{A.learn('endgames');},on:()=>[galLeaf(/^First mates$/),galLeaf(/^Pawns and rooks$/)]},
    {l:'A side line says what it is before it plays: who chooses it, the plan, then Watch the moves',fn:async(A)=>{await A.lesson('Italian Game');await galTap(/^More for this lesson$/);await galSleep(300);await galTap(()=>galAll('[data-ct="lesson-sheet-lines"] button',/Two Knights Defense$/)[0]);},on:()=>[galBtn(/^Watch the moves$/),galCt('lesson-intro-name',/Two Knights Defense/)]}]},"""),
 ("jobs:'TS9,LY26,TS2,TS5,TS6,TS7,TS8,TS4,TS10,LY21,LS20,LY33'","jobs:'TS9,LY26,TS2,TS5,TS6,TS7,TS8,TS4,TS10,LY21,LS20,LY33,TS11,TS12,LS39'"),
 ("    {l:'Leave Tactics and come back: it opens where you were, on the Pin card, which asks for a move',fn:async(A)=>{await galTap('tactics-next');",
  """    {l:'Each of the 13 tactics has ten puzzles to practice: here the first fork, one of ten',fn:()=>galTap('tactics-practice'),on:()=>[galBoard(),galCt('pz-count',/1 of 10|1\\/10/)]},
    {l:'Leave Tactics and come back: it opens where you were, on the Pin card, which asks for a move',fn:async(A)=>{if(galCt('pz-back')){await galTap('pz-back');await galWait(()=>galCt('tactics-next'),5000);await galSleep(300);}await galTap('tactics-next');"""),
 ("    {l:'Read chess notation has the same board now, and a wrong tap names the square',",
  """    {l:'Some ideas end with your turn. Here: put a rook on the open file, then go in',fn:async(A)=>{A.home();await galSleep(300);galPut(TAC_PLACE,{t:'strategy',m:0,s:3});A.learn('tactics');await galWait(()=>galCt('strat-turn-go'),6000);await galSleep(500);await galTap('strat-turn-go');},on:()=>[galCt('strat-turn')||galCt('strat-goal'),galCt('tactics-board')]},
    {l:'The two moves played, the goal is reached, and the bubble says why it works',fn:async()=>{const B=()=>galCt('tactics-board');await galMove('f1','c1',B());await galSleep(2000);await galMove('c1','c7',B());},on:()=>[galCt('strat-done')||galCt('strat-goal',/^\\u2713/),galCt('tactics-board')],max:14000},
    {l:'Read chess notation has the same board now, and a wrong tap names the square',"""),
 ("jobs:'PZ5,PZ8,PZ4,PZ6,PZ10,PZ12,PZ13,PZ15,LY24,LY21'","jobs:'PZ5,PZ8,PZ4,PZ6,PZ10,PZ12,PZ13,PZ15,LY24,LY21,PZ24,PZ21'"),
 ("the board as wide as the screen; Previous, the count and Next under the buttons',fn:(A)=>{A.puzzle(9,0);}","the board as wide as the screen; Previous, the count and Next under the buttons',fn:(A)=>{A.puz('g9');}"),
 ("on:()=>[galLeaf(/^Go to a puzzle/),galBtn(/^Go$/)]}]},","""on:()=>[galLeaf(/^Go to a puzzle/),galBtn(/^Go$/)]},
    {l:'Novice opens with the simplest boards now: a king, two rooks, one move to find',fn:async(A)=>{if(galCt('pz-go-close'))await galTap('pz-go-close');A.puz('c2');},on:()=>[galBoard(),galCt('pz-count',/1 of 115|1\\/115/)]}]},"""),
 ("jobs:'LY22,RV18,RV44,RV53,PZ11'","jobs:'LY22,RV18,RV44,RV53,PZ11,RV77'"),
 ("A.puzzle(9,0);await galSleep(500);/* he is at a puzzle when it ends */","A.puz('g9');await galSleep(500);/* he is at a puzzle when it ends */"),
 ("on:()=>[galCt('sum-coach',/toughest moment was/)]}]},","""on:()=>[galCt('sum-coach',/toughest moment was/)]},
    {l:'Tap the name of a grade: a white bubble says in one line what it means',fn:()=>galTap(()=>galAll('[data-ct="grade-name"]',/Miss/)[0]),on:()=>[galCt('grade-say',/Miss\\./)]}]},"""),
 ("  {id:'WHY',g:'up',jobs:'RV64,RV49,RV50,RV51,RV58,RV61,RV32,RV7,RV73'","""  {id:'SHR',g:'up',jobs:'RV80',c:'Share a move or a whole review as a picture',steps:[
    {l:'In a review, More, then Share a picture: this move or the whole review. No names, unless you switch them on',fn:async(A)=>{await A.review(GAL_OPERA);await galSleep(300);A.moves(19);await galSleep(500);await galTap('rev-more');await galSleep(300);await galTap(/^Share a picture$/);await galWait(()=>galAll('[data-ct="share-sheet"][data-ready="1"]')[0],6000);},on:()=>[galCt('share-move'),galCt('share-review'),galCt('share-names')],max:20000},
    {l:'The picture of a move: the grade, the reason, the board as you have it',fn:(A)=>{A.picture('move');},on:()=>[galCt('gal-pic')],t:6000},
    {l:'The picture of the whole review: the result, both accuracies, the graph and the counts',fn:(A)=>{A.picture('review');},on:()=>[galCt('gal-pic')],t:6000}]},
  {id:'WHY',g:'up',jobs:'RV64,RV49,RV50,RV51,RV58,RV61,RV32,RV7,RV73,RV81,RV74'"""),
 ("jobs:'RV41,RV28,RV19,RV20,RV60,RV24,RV30,SP3,RV48,RV33,RV23,RV27,RV72'","jobs:'RV41,RV28,RV19,RV20,RV60,RV24,RV30,SP3,RV48,RV33,RV23,RV27,RV72,RV75'"),
 ("if(e)e.scrollIntoView({block:'center'});await galSleep(300);},on:()=>[galCt('game-part')]}]},","""if(e)e.scrollIntoView({block:'center'});await galSleep(300);},on:()=>[galCt('game-part')]},
    {l:'A small ? beside Your games says what the four marks on a game mean',fn:async(A)=>{A.scroll(0);await galSleep(300);const e=await galWait(()=>galCt('marks-help'),4000);if(e&&!galSee(e)){e.scrollIntoView({block:'center'});await galSleep(250);}await galTap('marks-help');},on:()=>[galCt('grade-say',/Brilliant\\./)]}]},"""),
 # sideways
 ("{id:'WEL',g:'sw',w:'first',jobs:'HM13,LY32'","{id:'WEL',g:'sw',w:'first',jobs:'HM13,LY32,LS27'"),
 ("fn:(A)=>{A.look();},on:()=>[galCt('look-board'),galCt('look-colours')]}]},","""fn:(A)=>{A.look();},on:()=>[galCt('look-board'),galCt('look-colours')]},
    {l:'Home, sideways, with a game in progress: Coach is one tap away, in the row at the foot',fn:async(A)=>{galPut(KEPT_KEY,GAL_KEPT());A.home();},on:()=>[galCt('home-kept'),galCoachDoor()]}]},"""),
 ("{id:'SRE',g:'sw',w:'all',jobs:'RV45,RV43,RV42,RV40,RV56,LY5,LY10,LY30'","{id:'SRE',g:'sw',w:'all',jobs:'RV45,RV43,RV42,RV40,RV56,LY5,LY10,LY30,LY36'"),
 ("    {l:'Sideways, while a review runs: one menu button, not two',fn:(A)=>{A.review(GAL_LONG);},on:()=>[galCt('ana-progress'),galCt('ana-board'),","    {l:'Sideways, while a review runs: the board as tall as the screen, the count and Stop beside it, and one menu button',fn:(A)=>{A.review(GAL_LONG);},on:()=>[galCt('ana-progress'),galCt('ana-board'),galCt('ana-stop'),"),
 ("on:()=>[galCt('rev-side-bubble'),galCt('rev-lines'),galCt('rev-foot'),galBoard()],max:20000}]},","""on:()=>[galCt('rev-side-bubble'),galCt('rev-lines'),galCt('rev-foot'),galBoard()],max:20000},
    {l:'Your games, sideways: the list is as wide as the screen, and no name is cut',fn:async(A)=>{A.list();await galWait(()=>galCt('game-row'),9000);},on:()=>[galCt('add-games-toggle'),galCt('glist-line')||galCt('game-row')]}]},"""),
 ("fn:async()=>{await galTap('pz-show');await galSleep(700);await galMove('g2','g7');},","fn:async(A)=>{A.puz('c3');await galWait(()=>galCt('pz-show'),6000);await galSleep(400);await galTap('pz-show');await galSleep(700);await galMove('g2','g7');},"),
 ("{id:'SPL',g:'sw',jobs:'PL9,PL7,LY1,LY27,RV79'","{id:'SPL',g:'sw',jobs:'PL9,PL7,LY1,LY27,RV79,PL17'"),
 ("on:()=>[galCt('game-src',/^Played here$/),galCt('game-badge',/WON/i)]}]},","""on:()=>[galCt('game-src',/^Played here$/),galCt('game-badge',/WON/i)]},
    {l:'Its card opens the same review as the button after the game: both names, the result, YOU on your side',wait:'the game goes into review',fn:()=>galTap(()=>{const e=galCt('game-src',/^Played here$/);return e&&e.closest('[data-ct="game-row"]');}),on:()=>[galCt('sum-coach'),galLeaf(/^(YOU|White . you)$/)],go:(A)=>A.read(),max:60000}]},"""),
 ("jobs:'BR2,BR3,BR6,BR7,BR9,BR12,BR13'","jobs:'BR2,BR3,BR6,BR7,BR9,BR12,BR13,BR15'"),
 ("{id:'HED',g:'sw',jobs:'LY24,LY3,ON4,HM7,ON9,ON6,PZ20'","{id:'HED',g:'sw',jobs:'LY24,LY3,ON4,HM7,ON9,ON6,PZ20,ON7,ON8'"),
 ("    {l:'Alerts, not open to players yet: a switch for each kind, both off until you turn one on',fn:(A)=>{A.alerts();},on:()=>[galCt('alerts-top'),galCt('alerts-move'),galCt('alerts-ask')]},","    {l:'Alerts, not open to players yet: a friend moves, a friend asks, and one in the evening for your streak. All off until you turn one on',fn:(A)=>{A.alerts();},on:()=>[galCt('alerts-top'),galCt('alerts-move'),galCt('alerts-ask'),galCt('alerts-streak')]},"),
 ("on:()=>[galLeaf(/^Online puzzles$/),galCt('pz-menu')]}],end:()=>{GAL.cloud.sign(false);}}\n];","""on:()=>[galLeaf(/^Online puzzles$/),galCt('pz-menu')]},
    {l:'The three dots beside a friend: Remove friend, Report and Block',fn:async(A)=>{A.friends();await galWait(()=>galCt('dots'),6000);await galTap('dots');},on:()=>[galCt('dots-report'),galCt('dots-block')],max:20000}],end:()=>{GAL.cloud.sign(false);}},

  /* the iPad and the computer have a card of their own, played first in their recordings: what a phone does not have */
  {id:'PAD',g:'pd',w:'all',jobs:'LY37,LY38,LY40',c:'An iPad held upright',steps:[
    {l:'Home fills an upright iPad: the same page, drawn larger',fn:(A)=>{A.home();},on:()=>[galCt('home-today'),galLeaf(/^Discover$/),galLeaf(/^Play$/)]},
    {l:'Discover: the four pictures half as large again, with even gaps',fn:(A)=>{A.learn(null);},on:()=>[galLeaf(/^Openings$/),galLeaf(/^Endgames$/)]},
    {l:'New game: every button larger, its top row as wide as the screen',fn:(A)=>{A.setup();},on:()=>[galCt('setup-start'),galCt('setup-opp-computer')]},
    {l:'On every screen with a board the card, the board and the buttons are one width, and the words are 17 points or more',fn:(A)=>{A.puz('g9');},on:()=>[galBoard(),galCt('pz-count')]},
    {l:'A review"""+R+"""s summary has the graph and the key moments under it; a tap on one opens that move',fn:async(A)=>{await A.review(GAL_OPERA);const e=await galWait(()=>galCt('sum-moments-head'),9000);if(e)e.scrollIntoView({block:'center'});await galSleep(300);},on:()=>[galCt('sum-graph'),galCt('sum-moment')],max:20000}]},
  {id:'WID',g:'wd',w:'all',jobs:'LY39,LY40',c:'An iPad held sideways, and the computer',steps:[
    {l:'A game: the board, and one column beside it with both players and the moves in two columns',fn:async(A)=>{galPut(KEPT_KEY,GAL_KEPT());A.home();await galSleep(400);await galTap('home-kept');},on:()=>[galBoard(),galCt('pbar-top'),galCt('side-moves'),galCt('pbar-bottom')]},
    {l:'A puzzle: the same column. The buttons are icons, then Previous, the count and Next, 12 over the edge',fn:(A)=>{A.puz('g9');},on:()=>[galBoard(),galCt('pz-row'),galCt('pz-count-row')]},
    {l:'New game in two halves: who you play at the left, how at the right',fn:(A)=>{A.setup();},on:()=>[galCt('setup-opp-computer'),galCt('setup-time'),galCt('setup-start')]},
    {l:'A review"""+R+"""s summary fills the screen: the graph and the key moments stand under the table',fn:async(A)=>{await A.review(GAL_OPERA);},on:()=>[galCt('sum-table'),galCt('sum-graph'),galCt('sum-moment')],max:20000},
    {l:'A tap on a key moment opens it. The white bubble has a place of its own: it covers neither the name nor the best moves',fn:()=>galTap('sum-moment'),on:()=>[galCt('rev-side-bubble'),galCt('pbar-top'),galCt('rev-lines'),galBoard()],max:20000}]}
];"""),
])
# the coach's door on Home, wherever it stands: the line where there is room, the button in the foot row where there is none
s=open(F+'gal4.jsx',encoding='utf8').read()
a="const galLeaf=(re)=>"
assert s.count(a)==1
i=s.index("\n",s.index(a))
s=s[:i+1]+"const galCoachDoor=()=>{const l=galLeaf(/^Your coach: today.s plan$/);return galCt('home-coach-door')||(l&&l.closest('button'))||null;};   /* LS27: the line where Home has room for it, the button in the foot row where it has none */\n"+s[i+1:]
open(F+'gal4.jsx','w',encoding='utf8').write(s)
# ── the recordings ──
ed(F+'gal5.jsx',[
 ("const no=['WAI','RDY','SWP','GIP'];","const no=['WAI','RDY','SWP','GIP'],pd=GAL_CARDS.filter(c=>c.g==='pd'),wd=GAL_CARDS.filter(c=>c.g==='wd');   /* what only an iPad and a computer have is played first there */"),
 ("{k:'pdu',t:'iPad upright',cards:up,","{k:'pdu',t:'iPad upright',cards:pd.concat(up),"),
 ("{k:'pds',t:'iPad sideways',cards:sw,","{k:'pds',t:'iPad sideways',cards:wd.concat(sw),"),
 ("{k:'dsk',t:'the computer screen',cards:up.filter(","{k:'dsk',t:'the computer screen',cards:wd.concat(up).filter("),
 ("(3) In a","(3) In a") if False else ("  {id:'HND-CPY',","  {id:'HND-SHR',looks:'RV80',c:'In a review: More, Share a picture, Share this move. Your phone"+R+"s share list opens with the picture in it: send it to yourself, then look at it.',n:'Share a picture (RV80; the share list only opens for a real finger). Open a review, go to a move, tap More, then Share a picture, then Share this move. Look: the phone"+"\\'"+"s share list opens with the picture; send it to yourself in Messages or WhatsApp and open it there. Then the same with Share the whole review.'},\n  {id:'HND-CPY',"),
])
ed(F+'splice.py',[("{(x.g==='sw'?'\\\\u21bb SIDEWAYS':'\\\\u21bb UPRIGHT')+'","{({sw:'\\\\u21bb SIDEWAYS',pd:'iPad, UPRIGHT',wd:'iPad SIDEWAYS, AND THE COMPUTER'}[x.g]||'\\\\u21bb UPRIGHT')+'")])
print('drafts done')
