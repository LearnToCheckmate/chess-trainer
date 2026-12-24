# next-o20.py: DR17's look (S/f-b11/gallery-DR17.txt): the list From your games on the trainer's page, whose number for the Colle is the one its card has just said
import sys
F='/tmp/claude-0/-home-user-chess-trainer/b6e970b2-dd05-5460-9815-e9766458d6a3/scratchpad/b7o/q/'; W='/home/user/chess-trainer/.claude/worktrees/agent-aaa2cce4f4b197c60/'
def ed(p,pairs):
    s=open(p,encoding='utf8').read()
    for a,b in pairs:
        if s.count(a)!=1: sys.exit('%s: %d times: %s'%(p,s.count(a),a[:160]))
        s=s.replace(a,b)
    open(p,'w',encoding='utf8').write(s)
ed(F+'gal3.jsx',[
 ("jobs:'DR12,DR13,DR14,LS40',c:'Trouble spots, and your own games on a lesson\\u2019s card'","jobs:'DR12,DR13,DR14,LS40,DR17',c:'Trouble spots, and your own games on a lesson\\u2019s card'"),
 ("    {l:'A trap goes on where the other side does not fall for it:","    {l:'Train your openings: From your games has a row for each opening, with your color, how many games and your score',fn:async(A)=>{A.learn('train');const e=await galWait(()=>galLeaf(/^From your games$/),9000);if(e){const r=document.getElementById('root');A.scroll((r?r.scrollTop:0)+e.getBoundingClientRect().top-150);}},on:()=>[galLeaf(/^From your games$/),galBtn(/Colle System.*28g/)],max:20000},\n    {l:'A trap goes on where the other side does not fall for it:"),
])
ed(W+'gates/regress/468-gallery-cards-play-on-an-example-copy.js',[
 ("'TRB-9':[ct('lesson-intro-name',","'TRB-9':[{leaf:/^From your games$/},btn(/Colle System.*28g . \\d+%/),btn(/Englund Gambit.*\\dg . \\d+%/)],'TRB-10':[ct('lesson-intro-name',"),
 ("'TRB-9':/^A trap goes on","'TRB-9':/^Train your openings: From your games has a row for each opening/,'TRB-10':/^A trap goes on"),
 ("const OWED='LY41 DR13 ","const OWED='DR17 LY41 DR13 "),
])
ed(W+'gates/regress/377-gallery-two-record-buttons.js',[("const OWED={up:'DR13 ","const OWED={up:'DR17 DR13 ")])
print('ok')
