# next-o3.py : RV79 (a game played here is kept in his games): the sideways game is Legal's mate now, thirteen half moves, so it is kept; SPL-4 shows its card
import glob
F='/tmp/claude-0/-home-user-chess-trainer/b6e970b2-dd05-5460-9815-e9766458d6a3/scratchpad/b7o/q/'; W='/home/user/chess-trainer/.claude/worktrees/agent-aaa2cce4f4b197c60/'
def ed(p,rs):
    s=open(p,encoding='utf-8').read()
    for a,b in rs:
        assert s.count(a)==1,(p.split('/')[-1],s.count(a),a[:140]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s)
ed(F+'gal4.jsx',[("const GAL_MATE=()=>galKept(null,['e2e4','e7e5','f1c4','b8c6','d1h5','g8f6'],","/* one move from mate, and long enough (thirteen half moves at its end) for the app to keep it in Your games */\nconst GAL_MATE=()=>galKept(null,['e2e4','e7e5','g1f3','d7d6','f1c4','c8g4','b1c3','g7g6','f3e5','g4d1','c4f7','e8e7'],")])
ed(F+'gal3.jsx',[
 ("fn:()=>galMove('h5','f7'),on:()=>[galCt('result-card'),galCt('play-review'),galCt('play-rematch')],rest:200}]},",
  "fn:()=>galMove('c3','d5'),on:()=>[galCt('result-card'),galCt('play-review'),galCt('play-rematch')],rest:200},\n"
  "    {l:'A game you play here is kept in your games, marked Played here, with your side and the result',fn:async(A)=>{A.list();const e=await galWait(()=>galCt('game-src',/^Played here$/),6000);if(e)e.scrollIntoView({block:'center'});await galSleep(300);},on:()=>[galCt('game-src',/^Played here$/),galCt('game-badge',/WON/i)]}]},"),
 ("jobs:'PL9,PL7,LY1,LY27',","jobs:'PL9,PL7,LY1,LY27,RV79',"),
])
ed(glob.glob(W+'gates/regress/468-*.js')[0],[
 ("const OWED='LY33 RV63","const OWED='RV79 LY33 RV63"),
 ("'SPL-3':[ct('result-card',/[Cc]heckmate|won/i),ct('play-review'),ct('play-rematch')],","'SPL-3':[ct('result-card',/[Cc]heckmate|won/i),ct('play-review'),ct('play-rematch')],'SPL-4':[{s:'[data-ct=\"game-row\"]',t:/Played here/},ct('game-src',/^Played here$/),ct('game-badge',/^WON$/i)],"),
 ("'SPL-3':/Checkmate/,","'SPL-3':/Checkmate/,'SPL-4':/^A game you play here is kept in your games/,"),
])
ed(glob.glob(W+'gates/regress/377-*.js')[0],[("  sw:'ON9 ON6","  sw:'RV79 ON9 ON6")])
print('RV79 in: SPL-4')
