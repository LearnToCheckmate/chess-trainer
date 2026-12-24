# next-o10.py: MOV-4 opens the why sheet first (Show me stands there on an upright phone) and names what is on the screen while the line plays
import sys
F='/tmp/claude-0/-home-user-chess-trainer/b6e970b2-dd05-5460-9815-e9766458d6a3/scratchpad/b7o/q/'
def ed(p,pairs):
    s=open(p,encoding='utf8').read()
    for a,b in pairs:
        if s.count(a)!=1: sys.exit('%s: %d times: %s'%(p,s.count(a),a[:140]))
        s=s.replace(a,b)
    open(p,'w',encoding='utf8').write(s)
ed(F+'gal3.jsx',[("fn:async(A)=>{await A.clip('missb',5);await galTap(()=>galAll('button[aria-label^=\"A brilliant move was here\"]')[0],8000);},on:()=>[galBoard(),galAll('button[aria-label^=\"A brilliant move was here\"]')[0]],t:7000}",
 "fn:async(A)=>{await A.why('missb',5);await galTap(()=>galAll('button[aria-label^=\"A brilliant move was here\"]')[0],8000);},on:()=>[galBoard(),galCt('rev-bestline',/best line/i)],t:7000}")])
W='/home/user/chess-trainer/.claude/worktrees/agent-aaa2cce4f4b197c60/'
p=W+'gates/regress/468-gallery-cards-play-on-an-example-copy.js'; s=open(p,encoding='utf8').read(); i=s.index("'MOV-4':[board"); j=s.index(']',s.index('}',i)); print(s[i:j+1]); s=s[:i]+"'MOV-4':[board,ct('rev-bestline',/^best line 16\\. ?.{0,2}b8\\+/)]"+s[j+1:]; open(p,'w',encoding='utf8').write(s)
