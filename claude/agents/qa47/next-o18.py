# next-o18.py: the long review is of HIS game (example_player has Black), so Coach's take speaks to him (RV85: 'lost your queen'); its slips go into his drill as they do for a player, so the drill's own card starts on a fresh example world
import sys
F='/tmp/claude-0/-home-user-chess-trainer/b6e970b2-dd05-5460-9815-e9766458d6a3/scratchpad/b7o/q/'; W='/home/user/chess-trainer/.claude/worktrees/agent-aaa2cce4f4b197c60/'
def ed(p,pairs):
    s=open(p,encoding='utf8').read()
    for a,b in pairs:
        if s.count(a)!=1: sys.exit('%s: %d times: %s'%(p,s.count(a),a[:160]))
        s=s.replace(a,b)
    open(p,'w',encoding='utf8').write(s)
ed(F+'gal3.jsx',[
 ("fn:(A)=>{A.review(GAL_LONG);},on:()=>[galCt('ana-board'),galCt('ana-progress')],t:6500}","fn:(A)=>{A.review(GAL_LONG,{userColor:'b'});},on:()=>[galCt('ana-board'),galCt('ana-progress')],t:6500}"),
 ("if(!GAL.ready&&!A.busy()){A.review(GAL_LONG);","if(!GAL.ready&&!A.busy()){A.review(GAL_LONG,{userColor:'b'});"),
 ("{id:'MIS',g:'up',jobs:","{id:'MIS',g:'up',w:'drill'/* the long review just put its own slips into the drill, as a player's review does */,jobs:"),
])
print('ok')
