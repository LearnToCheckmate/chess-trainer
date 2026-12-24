# next-o16.py: LY41 (his answer A to question 310): Merida is gone from the piece styles, seen on the sideways Look and feel
import sys
F='/tmp/claude-0/-home-user-chess-trainer/b6e970b2-dd05-5460-9815-e9766458d6a3/scratchpad/b7o/q/'; W='/home/user/chess-trainer/.claude/worktrees/agent-aaa2cce4f4b197c60/'
def ed(p,pairs):
    s=open(p,encoding='utf8').read()
    for a,b in pairs:
        if s.count(a)!=1: sys.exit('%s: %d times: %s'%(p,s.count(a),a[:160]))
        s=s.replace(a,b)
    open(p,'w',encoding='utf8').write(s)
ed(F+'gal3.jsx',[
 ("jobs:'HM13,LY32,LS27',c:'The first screen and Home, sideways'","jobs:'HM13,LY32,LS27,LY41',c:'The first screen and Home, sideways'"),
 ("{l:'Look and feel, sideways: the board beside the colours, so a pick shows on it at once',fn:(A)=>{A.look();},on:()=>[galCt('look-board'),galCt('look-colours')]}","{l:'Look and feel, sideways: the board beside the choices, so a pick shows on it at once. Merida is gone from the pieces',fn:(A)=>{A.look();},on:()=>[galCt('look-board'),galCt('look-colours'),...(window.innerWidth>=700?[galCt('look-pieces')]:[])]}"),
])
ed(W+'gates/regress/468-gallery-cards-play-on-an-example-copy.js',[("'WEL-3':[ct('look-board'),ct('look-colours')]","'WEL-3':[ct('look-board'),ct('look-colours'),{s:'[data-ct=\"look-pieces\"]',wide:1}]"),("const OWED='DR13 ","const OWED='LY41 DR13 ")])
ed(W+'gates/regress/377-gallery-two-record-buttons.js',[("sw:'LS27 LY36 ","sw:'LY41 LS27 LY36 ")])
print('ok')
