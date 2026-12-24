import subprocess,os,sys
R='/home/user/chess-trainer/.claude/worktrees/agent-a822c442c431b3f20/'
T='/tmp/claude-0/-home-user-chess-trainer/b6e970b2-dd05-5460-9815-e9766458d6a3/scratchpad/b15/br/'
def brk(name,file,old,new,n=1):
    a=open(R+file,encoding='utf-8').read()
    assert a.count(old)==n,(name,a.count(old))
    b=a.replace(old,new)
    p=T+'x';open(p,'w',encoding='utf-8').write(b)
    r=subprocess.run(['diff','-u','--label','a/'+file,'--label','b/'+file,R+file,p],capture_output=True,text=True)
    assert r.returncode==1
    d='diff --git a/%s b/%s\n'%(file,file)+r.stdout
    out=R+'gates/pairs/breaks/'+name+'.diff'
    open(out,'w',encoding='utf-8').write(d)
    c=subprocess.run(['git','apply','--check',out],cwd=R,capture_output=True,text=True)
    print(name,'applies' if c.returncode==0 else c.stderr[:300],len(d))
if __name__=='__main__':
    brk('518-a-sentence-changed-and-nobody-read-its-proof','privacy.html','We do not keep the photo.','We keep the photo for a day.')
    brk('518-deleting-an-account-leaves-the-chat','index.html',"upd.chat=(Array.isArray(g.chat)?g.chat:[]).filter(function(m){ return !(m&&m.uid===uid); }); await updateDoc(ref, upd);","await updateDoc(ref, upd);")
    brk('518-the-app-asks-an-address-the-page-does-not-name','index.html',"    let files = null, ran = false;","    let files = null, ran = false; const COUNT_AT = 'https://counter.example.org/hit';")
    brk('518-a-line-that-does-not-wrap','delete-account.html','li{margin:.4em 0}','li{margin:.4em 0;white-space:nowrap}')
    brk('518-the-pages-are-not-kept-for-offline','sw.js',"const PAGES = ['./support.html','./privacy.html','./terms.html','./refund.html','./delete-account.html'];","const PAGES = [];")
