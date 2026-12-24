# docfix.py : section 2 of the document written again from the app's cards, with what each item plays
import re,subprocess,sys
W='/home/user/chess-trainer/.claude/worktrees/agent-aaa2cce4f4b197c60/'; F='/tmp/claude-0/-home-user-chess-trainer/b6e970b2-dd05-5460-9815-e9766458d6a3/scratchpad/b7o/q/'
p=W+'claude/agents/qa47-cards-557.md'; s=open(p,encoding='utf-8').read()
new=subprocess.run(['node',F+'doc2.js'],capture_output=True,text=True,check=True).stdout
a=s.index('\n### iPhone upright ('); b=max(s.find('\nThe two iPad items play these cards'),s.find('\nThe iPad items play their own card first')); assert b>a
s=s[:a]+new+s[b:]
def every(x,y):
    global s
    s=s.replace(x,y)
every("15's pin of the 23 ids in order","15's pin of the ids in order"); every("15's pin of the 24 ids in order","15's pin of the ids in order")
every("LY14: KEP-3","LY14: KEP-4"); every("468 gal-b BRX-4: the white bubble","468 gal-b BRX-4: the white bubble")
a=max(s.find('\nThe two iPad items play these cards'),s.find('\nThe iPad items play their own card first')); b=s.index('\n### How long each item plays') if '\n### How long each item plays' in s else s.index('\n## 3.')
s=s[:a]+"""
The iPad items play their own card first and then the phone's cards on the iPad's screen: PAD and the upright cards, WID and the sideways ones. The computer
item plays WID and the upright cards less four that are the phone's own: WAI and RDY (the long review and its card), SWP (a finger across the board) and GIP (a
look at a game in progress).
"""+s[b:]
tab=subprocess.run(['node',F+'secs.js','md'],capture_output=True,text=True,check=True).stdout.strip()
H='\n### How long each item plays\n\n'
if H in s:
    a=s.index(H); b=s.index('\n## 3.',a); s=s[:a]+s[b:]
b=s.index('\n## 3.'); s=s[:b].rstrip('\n')+'\n'+H+tab+'\n\nWorked out from the holds in the app and the time each step took to come up on the walks of 24 December (headless Chromium, 375x761, 761x375, 820x1180 and\n1180x820); his phone brings a step up sooner. RDY counts 1.5 seconds: the long review has run behind the cards between WAI and it, and the step waits only if it is not done yet.\n'+s[b:]
W2='\n### What has been walked\n\n'
if W2 in s:
    a=s.index(W2); b=s.index('\n## 3.',a); s=s[:a]+s[b:]
b=s.index('\n## 3.'); s=s[:b].rstrip('\n')+'\n'+W2+open(F+'walked.md',encoding='utf-8').read().strip()+'\n'+s[b:]
open(p,'w',encoding='utf-8').write(s); print('ok',len(s))
