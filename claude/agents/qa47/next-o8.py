# next-o8.py: after the walk of WRD and TAC: the open-file idea is the third one (the place counts from 0), and the step that opens an idea over a lesson names its words, not the whole layer
import sys
F='/tmp/claude-0/-home-user-chess-trainer/b6e970b2-dd05-5460-9815-e9766458d6a3/scratchpad/b7o/q/'
def ed(p,pairs):
    s=open(p,encoding='utf8').read()
    for a,b in pairs:
        if s.count(a)!=1: sys.exit('%s: %d times: %s'%(p,s.count(a),a[:140]))
        s=s.replace(a,b)
    open(p,'w',encoding='utf8').write(s)
ed(F+'gal3.jsx',[
 ("{t:'strategy',m:0,s:3}","{t:'strategy',m:0,s:2}"),
 ("on:()=>[galCt('strat-over'),galAll('[data-ct=\"strat-over\"] [data-ct=\"tactics-board\"]')[0]]","on:()=>[galAll('[data-ct=\"strat-over\"] [data-ct=\"tactics-'+(galWide()?'idea':'lesson')+'\"]')[0],galAll('[data-ct=\"strat-over\"] [data-ct=\"tactics-board\"]')[0]]"),
])
W='/home/user/chess-trainer/.claude/worktrees/agent-aaa2cce4f4b197c60/'
ed(W+'gates/regress/468-gallery-cards-play-on-an-example-copy.js',[
 ("'WRD-2':[ct('strat-over'),{s:'[data-ct=\"strat-over\"] [data-ct=\"tactics-board\"]'},","'WRD-2':[{s:'[data-ct=\"strat-over\"] [data-ct=\"tactics-lesson\"],[data-ct=\"strat-over\"] [data-ct=\"tactics-idea\"]',t:/An outpost is a square/},{s:'[data-ct=\"strat-over\"] [data-ct=\"tactics-board\"]'},"),
])
print('ok')
