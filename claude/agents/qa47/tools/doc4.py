# doc4.py [write] : section 4 of claude/agents/qa47-cards-557.md - which jobs of the batch have a place in the set and which have none yet.
# Read from: the merged tree's commit subjects (what is merged), the app's cards and hands-on lines (what has a place), and the job records kept in the
# scratch folder (whose close condition asks for his look). Printed; with "write" it replaces section 4 of the document.
import json,glob,os,re,subprocess,sys
S='/tmp/claude-0/-home-user-chess-trainer/b6e970b2-dd05-5460-9815-e9766458d6a3/scratchpad/'; W='/home/user/chess-trainer/.claude/worktrees/agent-aaa2cce4f4b197c60/'
git=lambda *a:subprocess.run(['git','-C',W]+list(a),capture_output=True,text=True,check=True).stdout
base=sys.argv[2] if len(sys.argv)>2 else 'HEAD'
subs=git('log','--format=%s','135b2e43..'+base).split('\n')
codes=json.load(open(S+'codes.json'))
num=lambda c:(re.match(r'[A-Z]+',c).group(0),int(re.search(r'\d+',c).group(0)))
merged=set()
for s in subs:
    if re.match(r'QA47 \(batch 18, B7\): the merged tree',s): continue
    for c in re.findall(r'\b([A-Z]{2}\d{1,2})\b',s.split(':')[0]):
        if c in codes: merged.add(c)
# a code named only in "the base of PZ20"-like subjects is not merged: the hand list below is checked by name
NOTYET=set(a for a in os.environ.get('NOTYET','').split() if a)
merged-=NOTYET
src=open(W+'chess.jsx',encoding='utf-8').read()
a=src.index('const GAL_CARDS=['); b=src.index('\n];',a); cards={}
for m in re.finditer(r"\{id:'([A-Z]{3})',g:'(up|sw|pd|wd)'(?:,w:'\w+')?,jobs:'([^']*)'",src[a:b]):
    for j in m.group(3).split(','): cards.setdefault(j,[]).append(m.group(1))
a=src.index('const GAL_HANDS=['); b=src.index('}];',a); hands={}
for m in re.finditer(r"\{id:'(HND-[A-Z]+)',looks:'([^']*)'",src[a:b]):
    for j in m.group(2).split(','): hands.setdefault(j,[]).append(m.group(1))
rec={}
for d in ('handover/audit','v11','v18','v19','v20','v21','f7b/jobs/jobs','v56'):
    for f in sorted(glob.glob(S+d+'/*.json')):
        try: j=json.load(open(f))
        except Exception: continue
        if not isinstance(j,dict): continue
        r=j.get('record') if isinstance(j.get('record'),dict) else j
        c=r.get('code') or os.path.basename(f)[:-5]
        if c in codes and r.get('title'): rec[c]=r
asks=lambda c:bool(c in rec and re.search(r'gallery|his look|one-press set',str(rec[c].get('whatWouldCloseIt','')),re.I))
title=lambda c:str(rec[c].get('title','')).strip() if c in rec else codes.get(c,'')[:-11].replace('-',' ')
# where a look that has no card yet will stand (written by hand, one line a job)
WHERE={'LS40':'only its first piece is merged (a side line can teach without counting as Book); its three lessons get a step in LSL when they are in',
 'SC5':'switched off until the reader meets its bar; then a hands-on line, with three photos of his own',
 'SC7':'no player sees Ask why until its function is deployed and answers; then a hands-on line',
 'WB6':'the two sheets of pictures at Android sizes, from its own job; nothing on an iPhone shows it'}
out=[]
P=out.append
P('## 4. Which jobs have a place in the set, and which have none yet\n')
P('Read at b18-int %s. A job is counted as merged when a commit subject on the merged tree names it; "asks for his look" is read from the job record\'s close condition'%git('rev-parse','--short',git('merge-base',base,'b18-int').strip()).strip())
P('(the words gallery, his look or one-press set). %d jobs have a card, %d a hands-on line.\n'%(len(cards),len(hands)))
no=sorted([c for c in merged if c not in cards and c not in hands],key=num)
A=[c for c in no if asks(c)]
P('### 4a. Merged, asks for his look, no card yet (%d)\n'%len(A))
P('| job | what it is | where its look will stand |\n|---|---|---|')
for c in A: P('| %s | %s | %s |'%(c,title(c),WHERE.get(c,'not placed yet')))
B=[c for c in no if not asks(c) and not re.match(r'QA|OP|SP|WB',c)]
P('\n### 4b. Merged, no card, and the record does not ask for his look (%d)\n'%len(B))
P('Their proof is a test. Any of them can be given a step if he is to look at it: say which.\n')
P('| job | what it is |\n|---|---|')
for c in B: P('| %s | %s |'%(c,title(c)))
C=[c for c in no if re.match(r'QA|OP|SP|WB',c)]
P('\n### 4c. Merged, nothing of the app to look at (%d)\n'%len(C))
P(', '.join(C)+' (tests, measurements, the settings file, the pages for the stores).\n')
D=sorted([c for c in codes if c not in merged and asks(c) and c not in cards and c not in hands],key=num)
P('### 4d. Not merged yet, and the record asks for his look (%d)\n'%len(D))
P('Each gets its step when it is merged: '+', '.join(D)+'.\n')
E=sorted([c for c in cards if c in codes and c not in merged and not re.match(r'QA',c)],key=num)
if E: P('In a card already, though no commit subject on the merged tree names the job (an older job, or one carried in another\'s merge): '+', '.join(E)+'.\n')
txt='\n'.join(out)
print(txt)
if len(sys.argv)>1 and sys.argv[1]=='write':
    p=W+'claude/agents/qa47-cards-557.md'; s=open(p,encoding='utf-8').read(); i=s.find('\n## 4. Which jobs have a place')
    s=(s[:i] if i>=0 else s.rstrip('\n'))+'\n\n'+txt.rstrip('\n')+'\n'; open(p,'w',encoding='utf-8').write(s); print('written')
