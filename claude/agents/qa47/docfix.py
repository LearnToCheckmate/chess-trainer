# docfix.py : section 2 of the document written again from the app's cards, with what each item plays
import re,subprocess,sys
W='/home/user/chess-trainer/.claude/worktrees/agent-aaa2cce4f4b197c60/'; F='/tmp/claude-0/-home-user-chess-trainer/b6e970b2-dd05-5460-9815-e9766458d6a3/scratchpad/b7o/q/'
p=W+'claude/agents/qa47-cards-557.md'; s=open(p,encoding='utf-8').read()
new=subprocess.run(['node',F+'doc2.js'],capture_output=True,text=True,check=True).stdout
a=s.index('\n### iPhone upright ('); b=s.index('\nThe two iPad items play these cards')
s=s[:a]+new+s[b:]
def once(x,y):
    global s
    if y in s and x not in s: return
    assert s.count(x)==1,(x,s.count(x)); s=s.replace(x,y)
once("15's pin of the 23 ids in order","15's pin of the 24 ids in order")
once("| 468 gal-b PUZ-4 (the rank up card stands only after the solve) |","| 468 gal-b PUZ-5 (the rank up card stands only after the solve) |")
once("| 468 gal-c PUZ-4 |","| 468 gal-c PUZ-5 |")
once("on the card: 468 gal-b LIS-1 (the kept mark, its word Deep)","on the card: 468 gal-b LIS-4 (the kept mark, its word Deep)")
once("468 gal-b NOINTRO on LES-1, LES-2, LSL-2, SLE-1 to SLE-3 |","468 gal-b NOINTRO on LES-1, LES-2, LSL-2, LSL-3, SLE-1, SLE-2 and SLE-5 |")
once("468 gal-c counts its looks at each step |","468 gal-c counts its looks at each step (on the smallest phone two captions have no free strip as tall as they are: TIGHT names them, exact both ways) |")
once("on the screen, then about 5 seconds; while it is on its way","on the screen, then 3 to 7 seconds, as long as its words take to read once; while it is on its way")
tab=subprocess.run(['node',F+'secs.js','md'],capture_output=True,text=True,check=True).stdout.strip()
H='\n### How long each item plays\n\n'
if H in s:
    a=s.index(H); b=s.index('\n## 3.',a); s=s[:a]+s[b:]
b=s.index('\n## 3.'); s=s[:b].rstrip('\n')+'\n'+H+tab+'\n\nWorked out from the holds in the app and the time each step took to come up on the card walk of 24 December (headless Chromium, 375x761 and 761x375); his\nphone brings a step up sooner. RDY counts 1.5 seconds: the long review has run behind the four cards before it, and the step waits only if it is not done yet.\n'+s[b:]
open(p,'w',encoding='utf-8').write(s); print('ok',len(s))
