# next-o17.py: his rule of 24 Dec, 12:09pm ET (no real player's name in a card, a caption or a seeded game): the search look types a variation that is no man's name, and the trap's line is told without the lesson's name
import sys
F='/tmp/claude-0/-home-user-chess-trainer/b6e970b2-dd05-5460-9815-e9766458d6a3/scratchpad/b7o/q/'; W='/home/user/chess-trainer/.claude/worktrees/agent-aaa2cce4f4b197c60/'
def ed(p,pairs):
    s=open(p,encoding='utf8').read()
    for a,b in pairs:
        if s.count(a)!=1: sys.exit('%s: %d times: %s'%(p,s.count(a),a[:160]))
        s=s.replace(a,b)
    open(p,'w',encoding='utf8').write(s)
ed(F+'gal3.jsx',[
 ("{l:'Type a variation you know, winawer: the list finds its opening and says which side line it is. A tap opens that line',fn:async(A)=>{A.learn('openings');await galType('lib-filter','winawer');},on:()=>[galCt('lib-filter'),galBtn(/Side line: Winawer/)]}",
  "{l:'Type a variation you know, accelerated: the list finds its opening and says which side line it is. A tap opens that line',fn:async(A)=>{A.learn('openings');await galType('lib-filter','accelerated');},on:()=>[galCt('lib-filter'),galBtn(/Side line: Accelerated Dragon/)]}"),
 ("{l:'The Rosen Trap goes on where White does not fall for it: a side line of its own, When White plays 3.e4'","{l:'A trap goes on where the other side does not fall for it: here the line When White plays 3.e4, with its own card'"),
])
ed(W+'gates/regress/468-gallery-cards-play-on-an-example-copy.js',[
 ("btn(/^\\S*\\s*French Defense.*Side line: Winawer \\(3\\.Nc3 Bb4\\)/)","btn(/^\\S*\\s*Sicilian Defense.*Side line: Accelerated Dragon/)"),
 ("'LSL-12':/^Type a variation you know, winawer/","'LSL-12':/^Type a variation you know, accelerated/"),
 ("'TRB-9':/^The Rosen Trap goes on/","'TRB-9':/^A trap goes on where the other side does not fall for it/"),
])
print('ok')
