# next-o11.py: LS39 (a first card in plain words, and the way to the notation page), RV82 (a good move says first what it does: a fork that wins), and Chess.com written as the app writes it
import sys,re
F='/tmp/claude-0/-home-user-chess-trainer/b6e970b2-dd05-5460-9815-e9766458d6a3/scratchpad/b7o/q/'
def ed(p,pairs):
    s=open(p,encoding='utf8').read()
    for a,b in pairs:
        if s.count(a)!=1: sys.exit('%s: %d times: %s'%(p,s.count(a),a[:140]))
        s=s.replace(a,b)
    open(p,'w',encoding='utf8').write(s)
# the recorded review with the fork (mkrev.js)
r=open(F+'rev.jsx',encoding='utf8').read(); assert '  fork:{' not in r and r.rstrip().endswith('}}};')
r=r.rstrip()[:-2]+',\n'+open(F+'rev-fork.txt',encoding='utf8').read().rstrip()+'};\n'; open(F+'rev.jsx','w',encoding='utf8').write(r)
ed(F+'gal3.jsx',[
 ("{id:'WRD',g:'up',jobs:'LS43',c:'Chess words, and what they mean',steps:[","""{id:'WRD',g:'up',jobs:'LS43,LS39',c:'Codes and chess words, explained where you meet them',steps:[
    {l:'A lesson\\u2019s first card speaks plainly. New to these codes? is the way to the page that explains them',fn:async(A)=>{codesMem=false;window.localStorage.removeItem(CODES_SEEN);await A.card('Italian Game');},on:()=>[galCt('lesson-intro-name',/Italian Game/),galCt('intro-codes'),galBtn(/^Watch the moves$/)]},
    {l:'That page opens over the card and explains three more signs: ...Nf6, Nbd2, and ! and ?. Back returns to the card',fn:async()=>{await galTap('intro-codes');await galWait(()=>galCt('notation-tabs'),4000);await galSleep(500);await galTap(/^Symbols$/);},on:()=>[galBtn(/^Symbols$/),galLeaf(/^Nbd2$/),galLeaf(/^! \\?$/)]},"""),
 ("wait:'an old review opens as it was, and the app looks again at its doubtful moves',fn:(A)=>{A.review(GAL_OLD.pgn);},on:()=>[galCt('rev-again')],max:90000}]},","wait:'an old review opens as it was, and the app looks again at its doubtful moves',fn:(A)=>{A.review(GAL_OLD.pgn);},on:()=>[galCt('rev-again')],max:90000},\n    {l:'A good move says first what it does: here a fork, both pieces named, and what it wins',fn:(A)=>A.why('fork',2),on:()=>[galCt('rev-why',/forks .*king.* and queen/),galBoard()]}]},"),
 ("jobs:'RV64,RV49,RV50,RV51,RV58,RV61,RV32,RV7,RV73,RV81,RV74'","jobs:'RV64,RV49,RV50,RV51,RV58,RV61,RV32,RV7,RV73,RV81,RV74,RV82'"),
 ("TS11,TS12,LS39',c:'Tactics and Strategy'","TS11,TS12',c:'Tactics and Strategy'"),
])
a=open(F+'api.jsx',encoding='utf8').read()
o="      async practice(n){"; assert a.count(o)==1
a=a.replace(o,"      /* a lesson with its first card up, as a player opens it from the list */\n      async card(n){await galWait(()=>_libReady,9000);const j=LIB.findIndex(x=>x.name===n);if(j<0)throw new Error('no lesson called '+n);go('learn');selectOpening(j,{card:1});await galWait(()=>galBtn(/^Watch the moves$/),4000);},\n"+o); open(F+'api.jsx','w',encoding='utf8').write(a)
for f in ('gal3.jsx','gal5.jsx'):
    s=open(F+f,encoding='utf8').read(); n=len(re.findall(r'chess\.com',s)); s=re.sub(r'chess\.com','Chess.com',s); open(F+f,'w',encoding='utf8').write(s); print(f,n,'times Chess.com')
W='/home/user/chess-trainer/.claude/worktrees/agent-aaa2cce4f4b197c60/'; g=W+'gates/regress/468-gallery-cards-play-on-an-example-copy.js'
s=open(g,encoding='utf8').read()
for n in (3,2,1): s=s.replace("'WRD-%d'"%n,"'WRD-%d'"%(n+2))
open(g,'w',encoding='utf8').write(s)
ed(g,[("const WANT={\n","const WANT={\n  'WRD-1':[ct('lesson-intro-name',/^Italian Game$/),ct('intro-codes',/^New to these codes\\? Two minutes here$/),btn(/^Watch the moves$/)],'WRD-2':[btn(/^Symbols$/),{leaf:/^Nbd2$/},{leaf:/^! \\?$/},{leaf:/^How good it is\\./}],'WHY-6':[ct('rev-why',/It forks Black.s king on g8 and queen on d7 with check, and wins Black.s queen/),{below:'[data-ct=\"rev-grade-sheet\"]'},board],\n"),
 ("const SAY={","const SAY={'WRD-1':/^A lesson.s first card speaks plainly/,'WRD-2':/^That page opens over the card and explains three more signs/,'WHY-6':/^A good move says first what it does/,"),
 ("const OWED='LS43 ","const OWED='RV82 LS43 ")])
ed(W+'gates/regress/377-gallery-two-record-buttons.js',[("const OWED={up:'LS43 ","const OWED={up:'RV82 LS43 ")])
print('ok')
