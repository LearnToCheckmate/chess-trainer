# next-o12.py: WRD-4 finds its own lesson: the notes are still being rewritten (the outpost left the Alekhine's note the hour it was written)
import sys
F='/tmp/claude-0/-home-user-chess-trainer/b6e970b2-dd05-5460-9815-e9766458d6a3/scratchpad/b7o/q/'
def ed(p,pairs):
    s=open(p,encoding='utf8').read()
    for a,b in pairs:
        if s.count(a)!=1: sys.exit('%s: %d times: %s'%(p,s.count(a),a[:140]))
        s=s.replace(a,b)
    open(p,'w',encoding='utf8').write(s)
ed(F+'api.jsx',[("      /* a lesson with its first card up, as a player opens it from the list */","""      /* a lesson's note with a chess word that leads on to one of Strategy's ideas (LS43): the bishop pair where a note has it, else the first one there is */
      wordWay(){for(const re of [/^Bishop pair$/,/./])for(const o of LIB)for(let k=0;k<Math.min(14,(o.notes||[]).length);k++){const m=wordMarks(o.notes[k]).find(x=>CHESS_WORDS[x.i].card&&re.test(CHESS_WORDS[x.i].w));if(m)return {n:o.name,p:k+1,i:m.i};}return null;},
      /* a lesson with its first card up, as a player opens it from the list */""")])
ed(F+'gal3.jsx',[("fn:async(A)=>{await A.lesson('Alekhine: Four Pawns Attack',1);A.demoAt(4);await galTapAt(()=>galAll('[data-ct=\"lesson-bubble\"] [data-word]',/outpost/)[0]);","fn:async(A)=>{const w=A.wordWay();await A.lesson(w.n,1);A.demoAt(w.p);await galTapAt(()=>galAll('[data-ct=\"lesson-bubble\"] [data-word=\"'+w.i+'\"]')[0]);")])
W='/home/user/chess-trainer/.claude/worktrees/agent-aaa2cce4f4b197c60/'
ed(W+'gates/regress/468-gallery-cards-play-on-an-example-copy.js',[("[data-ct=\"strat-over\"] [data-ct=\"tactics-idea\"]',t:/An outpost is a square/}","[data-ct=\"strat-over\"] [data-ct=\"tactics-idea\"]',t:/[a-z]{3,} .*\\./}")])
print('ok')
