# mk9.py : the breaks of LY29 against the LY29 checkout's chess.jsx
import os,subprocess,tempfile,shutil,sys
T='/home/user/chess-trainer/.claude/worktrees/agent-a252f52c1e75f7be1/gates/pairs/.work/b14set'
SRC=open(T+'/chess.jsx',encoding='utf-8').read()
sys.path.insert(0,T+'/claude/agents/ly29-type-scale');sys.dont_write_bytecode=True
import scale,json
rows=scale.load();now=scale.sites(SRC);res,_=scale.pair(rows,now);at={r['id']:now[j] for r,j in zip(rows,res) if j is not None}
SP={s['id']:s for s in json.load(open(scale.SPACING,encoding='utf-8'))}
def size(src_edits,i,v):u=at[i];src_edits.append((u['s'],u['e'],v))
def back(s,i):
    p=SP[i];assert s.count(p['put'])==1,(i,s.count(p['put']));return s.replace(p['put'],p['find'])
def make(sizes,spaces):
    s=SRC
    for a,e,v in sorted(sizes,reverse=True):s=s[:a]+v+s[e:]
    for i in spaces:s=back(s,i)
    return s
old={r['id']:r for r in rows}
B={
 # one title back to the size it had
 '497-a-lesson-rows-title-back-to-its-old-size':make([(at['F0943']['s'],at['F0943']['e'],old['F0943']['x'])],[]),
 # one kept place allowed to grow: the new sizes on the old paddings
 '497-the-achievement-cards-on-their-old-padding':make([],['achievements-card','achievements-icon']),
 # one screen added since the pictures left at its old sizes: the friends page
 '497-the-friends-page-left-at-its-old-sizes':make([(at[i]['s'],at[i]['e'],old[i]['x']) for i in ['F0374','F0381','F0382','F0383','F0385','F0387','F0388','F0391','F0393','F0399','F0400']],[]),
}
for n,s in B.items():
    d=tempfile.mkdtemp();os.makedirs(d+'/A');os.makedirs(d+'/B');open(d+'/A/chess.jsx','w',encoding='utf-8').write(SRC);open(d+'/B/chess.jsx','w',encoding='utf-8').write(s)
    out=subprocess.run(['git','diff','--no-index','-U3','--no-color','A/chess.jsx','B/chess.jsx'],cwd=d,capture_output=True).stdout.replace(b'a/A/chess.jsx',b'a/chess.jsx').replace(b'b/B/chess.jsx',b'b/chess.jsx')
    assert out.strip(),n;open(T+'/gates/pairs/breaks/'+n+'.diff','wb').write(out);shutil.rmtree(d);print('wrote',n,out.count(b'\n+')-1,'lines')
