# next-o7.py: LS43 (a chess word says what it means), and the example world's match found a little later, so that the note 'Still looking for an opponent' has gone before the card comes
import sys
F='/tmp/claude-0/-home-user-chess-trainer/b6e970b2-dd05-5460-9815-e9766458d6a3/scratchpad/b7o/q/'
def ed(p,pairs):
    s=open(p,encoding='utf8').read()
    for a,b in pairs:
        if s.count(a)!=1: sys.exit('%s: %d times: %s'%(p,s.count(a),a[:140]))
        s=s.replace(a,b)
    open(p,'w',encoding='utf8').write(s)
ed(F+'gal1.jsx',[
 ("try{cb({id:'gmatch',color:'w'});}catch(e){}},900)","try{cb({id:'gmatch',color:'w'});}catch(e){}},3600)"),
 ("/* a move on a board, by the board's own press and lift on two squares */","""/* a tap at the place where a thing stands: a chess word in a text (LS43) is found by where it was tapped, which a bare click does not say */
async function galTapAt(f,ms){const e=await galWait(()=>f()||null,ms||6000);if(!e){galLog({k:'tap',n:'(word)',ok:false});return false;}
  if(!galIn(e)){try{e.scrollIntoView({block:'center'});}catch(_){}await galSleep(200);}const q=e.getClientRects()[0]||e.getBoundingClientRect();
  galLog({k:'tap',n:galTxt(e).slice(0,40),ok:galSee(e)});e.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,composed:true,view:window,clientX:q.left+q.width/2,clientY:q.top+q.height/2}));await galSleep(250);return true;}
/* a move on a board, by the board's own press and lift on two squares */"""),
])
ed(F+'gal3.jsx',[
 ("\n  {id:'KEP',g:'up',","""
  {id:'WRD',g:'up',jobs:'LS43',c:'Chess words, and what they mean',steps:[
    {l:'A chess word with dots under it: tap it, and the same white bubble says what it means',fn:async(A)=>{await A.lesson("King's Indian Defense",1);A.demoAt(4);await galWait(()=>galAll('[data-ct="lesson-bubble"] [data-word]')[0],4000);await galSleep(2200);await galTapAt(()=>galAll('[data-ct="lesson-bubble"] [data-word]')[0]);},on:()=>[galCt('lesson-bubble',/^Fianchetto/),galBoard()]},
    {l:'Some words lead on: See it in Strategy opens that idea, over the lesson you are in',fn:async(A)=>{await A.lesson('Alekhine: Four Pawns Attack',1);A.demoAt(4);await galTapAt(()=>galAll('[data-ct="lesson-bubble"] [data-word]',/outpost/)[0]);await galWait(()=>galCt('word-card'),3000);await galSleep(2000);await galTapAt(()=>galCt('word-card'));},on:()=>[galCt('strat-over'),galAll('[data-ct="strat-over"] [data-ct="tactics-board"]')[0]]},
    {l:'Read chess notation has a fourth tab, Words: the whole list, from A to Z',fn:async(A)=>{A.learn('notation');await galWait(()=>galCt('notation-tabs'),4000);await galSleep(300);await galTap(/^Words$/);},on:()=>[galBtn(/^Words$/),galLeaf(/^Back rank$/),galLeaf(/^Fianchetto$/)]}]},
  {id:'KEP',g:'up',"""),
])
ed(F+'api.jsx',[("setSpotsOpen(false);setCodesOver(false);","setSpotsOpen(false);setCodesOver(false);setStratOver(0);setWordSay(null);")])
W='/home/user/chess-trainer/.claude/worktrees/agent-aaa2cce4f4b197c60/'
ed(W+'gates/regress/468-gallery-cards-play-on-an-example-copy.js',[
 ("const WANT={\n","const WANT={\n  'WRD-1':[ct('lesson-bubble',/^Fianchetto.*A bishop on the long diagonal, next to the knight.s pawn: on g2, b2, g7 or b7\\./),board,NOINTRO],'WRD-2':[ct('strat-over'),{s:'[data-ct=\"strat-over\"] [data-ct=\"tactics-board\"]'},{leaf:/^Strategy$/}],'WRD-3':[btn(/^Words$/),{leaf:/^Back rank$/},{leaf:/^Fianchetto$/},{leaf:/^A bishop on the long diagonal, next to the knight.s pawn/}],\n"),
 ("const SAY={","const SAY={'WRD-1':/^A chess word with dots under it: tap it/,'WRD-2':/^Some words lead on: See it in Strategy opens that idea/,'WRD-3':/^Read chess notation has a fourth tab, Words/,"),
 ("const OWED='DR12 ","const OWED='LS43 DR12 "),
])
ed(W+'gates/regress/377-gallery-two-record-buttons.js',[("const OWED={up:'DR12 ","const OWED={up:'LS43 DR12 ")])
print('ok')
