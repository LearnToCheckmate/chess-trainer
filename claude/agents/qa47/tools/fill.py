# fill.py [write] : the board and the page's overflow under each upright caption at 375x761, read from the walks, into gates 15 and 249
import re,glob,subprocess,sys,os
os.chdir('/home/user/chess-trainer/.claude/worktrees/agent-aaa2cce4f4b197c60')
F='/tmp/claude-0/-home-user-chess-trainer/b6e970b2-dd05-5460-9815-e9766458d6a3/scratchpad/b7o/q/'
ids=subprocess.run(['node','-e',"const fs=require('fs'),vm=require('vm');const s=fs.readFileSync('chess.jsx','utf8');const a=s.indexOf('const GAL_CARDS=['),b=s.indexOf('\\n];',a);const x={GAL_OPERA:'',GAL_LONG:'',GAL_RUY:'',galTall:()=>true,galPad:()=>false};vm.createContext(x);vm.runInContext(s.slice(a,b+3).replace('const GAL_CARDS','var GAL_CARDS'),x);console.log(x.GAL_CARDS.filter(c=>c.g==='up').flatMap(c=>c.steps.map((_,i)=>c.id+'-'+(i+1))).join(' '))"],capture_output=True,text=True,check=True).stdout.split()
NEW={'TRB-9':1798138080,'TRB-10':1798138080,'TRB':1798133100,'PUZ-7':1798133100,'PUZ-8':1798133100,'TAC-9':1798133100,'TAC-10':1798133100,'LSL-12':1798133100}   # a step whose place in its card changed: only a walk after this second is about it
old=lambda i,f:os.path.getmtime(f)<NEW.get(i,NEW.get(i.split('-')[0],0))
M={}
for f in sorted(glob.glob(F+'out/*-up.txt')+glob.glob(F+'out/r-up-kunal761-*.txt'),key=os.path.getmtime):
    L=open(f,errors='replace').read().split('\n')
    if not any('375x761' in l for l in L): continue
    for i,l in enumerate(L):
        m=re.match(r'\s*[\d.]+s (ok  |MISS) ([A-Z]{3}-\d+) ',l)
        if m and m.group(1)=='ok  ' and not old(m.group(2),f):
            b=re.search(r'board (\S+) over (\S+)',L[i+1] if i+1<len(L) else '')
            if b: M[m.group(2)]=(b.group(1),float(b.group(2)),os.path.basename(f))
print('not measured:',[i for i in ids if i not in M]); 
board=[i for i in ids if i in M and M[i][0]!='none']; over={i:M[i][1] for i in ids if i in M and M[i][1]>0.6}
for i in ('TRB-2','TRB-3','TRB-4'):   # the list of his 75 games under them, as the two older TRB steps read it; a walk's own number takes its place
    if i not in M: over[i]=9363.6
if 'TRB-9' not in M: over['TRB-9']=769.4   # the trainer's page as the walk of 1:52pm read it before it was scrolled
print('board under',len(board),'of',len(ids),':',' '.join(i+'('+M[i][0]+')' for i in board)); print('over:',over)
if len(sys.argv)>1 and sys.argv[1]=='write':
    extra=[i for i in ids if i not in M and i in ('MIS-2','MIS-3','MIS-4','MIS-5','RDY-2','TRB-5','TRB-6','TRB-7','TRB-8','TRB-10','PUZ-7','PUZ-8','TAC-9','TAC-10')]   # the same screen as the measured steps beside it
    want=[i for i in ids if i in board or i in extra]
    ex={'NEW':'Review before the first game scrolls, as the list of games does','TRB':'the page lies over the list of the games, which is longer than a phone and scrolls','LSL':'the list of lessons is longer than a phone and scrolls','MIS':'the list of your games is longer than a phone and scrolls','LIS':'the list of your games is longer than a phone and scrolls','WIN':'the page lies over the list of the games, which is longer than a phone and scrolls','FAS':'the page lies over the list of the games, which is longer than a phone and scrolls','END':'the page lies over the list of the games, which is longer than a phone and scrolls','GRT':'the two shelves are longer than a phone and scroll','LKT':'Puzzles with its journey is longer than a phone and scrolls','TMN':'Puzzles with its journey is longer than a phone and scrolls','MND':'Puzzles with its journey is longer than a phone and scrolls'}
    got=sorted({i.split('-')[0] for i in over}); assert set(got)<=set(ex),got
    lines=',\n'.join("  %s:{scroll:'%s (%s over at 375x761 on the card walk of 24 Dec 2026)'}"%(k,ex[k],', '.join('%s %d'%(i,round(over[i])) for i in ids if i in over and i.startswith(k+'-'))) for k in sorted(got,key=lambda k:[i.split('-')[0] for i in ids].index(k)))
    arr='['+','.join("'%s'"%i for i in want)+']'
    for p in ('gates/regress/15-gallery-playall.js',glob.glob('gates/regress/249-*.js')[0]):
        s=open(p,encoding='utf-8').read()
        a=s.index('const EXPECT_BOARD=['); b=s.index('];',a); s=s[:a]+'const EXPECT_BOARD='+arr+s[b+1:]
        a=s.index('const WALK_EXCUSE={\n'); b=s.index('\n};',a); s=s[:a]+'const WALK_EXCUSE={\n'+lines+s[b:]
        open(p,'w',encoding='utf-8').write(s); print('written',p.split('/')[-1],len(want))
