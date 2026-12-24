# next-o2.py : LY33 and RV63 are looks on the iPad: the iPad upright item plays LSL, TAC and MOV, and there the words name them
import glob
F='/tmp/claude-0/-home-user-chess-trainer/b6e970b2-dd05-5460-9815-e9766458d6a3/scratchpad/b7o/q/'; W='/home/user/chess-trainer/.claude/worktrees/agent-aaa2cce4f4b197c60/'
def ed(p,rs):
    s=open(p,encoding='utf-8').read()
    for a,b in rs:
        assert s.count(a)==1,(p.split('/')[-1],s.count(a),a[:140]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s)
ed(F+'gal1.jsx',[("const galRoom=(...a)=>","const galPad=()=>!!GAL.run&&/^pd/.test(GAL.run.k);   /* one of the two iPad recordings: some words there name what only the iPad shows */\nconst galRoom=(...a)=>")])
ed(F+'gal3.jsx',[
 ("{l:'Lesson 38 of 92: the number follows","{l:()=>(galPad()?'On an iPad the lesson board is as wide as the screen. ':'')+'Lesson 38 of 92: the number follows"),
 ("{l:'Tactics: a wrong try is answered in the white bubble above the board',","{l:()=>(galPad()?'Tactics on an iPad: each piece fills its square, and ':'Tactics: ')+'a wrong try is answered in the white bubble above the board',"),
 ("{l:(s)=>(galTall()?","{l:(s)=>(galPad()?'On an iPad the phone\\u2019s seven buttons stand under the board. ':'')+(galTall()?"),
 ("jobs:'LS7,LS14,LS16,LS18,LS19,LS21,LS32,LS34,LY21,LY24',","jobs:'LS7,LS14,LS16,LS18,LS19,LS21,LS32,LS34,LY21,LY24,LY33',"),
 ("jobs:'TS9,LY26,TS2,TS5,TS6,TS7,TS8,TS4,TS10,LY21,LS20',","jobs:'TS9,LY26,TS2,TS5,TS6,TS7,TS8,TS4,TS10,LY21,LS20,LY33',"),
 ("jobs:'RV5,RV14,RV25,RV29,RV39,RV9,RV47,RV76,BR8',","jobs:'RV5,RV14,RV25,RV29,RV39,RV9,RV47,RV76,BR8,RV63',"),
])
ed(glob.glob(W+'gates/regress/468-*.js')[0],[("const OWED='LS30 LS31","const OWED='LY33 RV63 LS30 LS31")])
ed(glob.glob(W+'gates/regress/377-*.js')[0],[("const OWED={up:'LS30 LS31","const OWED={up:'LY33 RV63 LS30 LS31")])
for f in ('saycheck.js','doc2.js','secs.js'):
    p=F+f; s=open(p,encoding='utf-8').read(); assert 'galTall:()=>true' in s; s=s.replace('galTall:()=>true','galTall:()=>true,galPad:()=>false'); open(p,'w',encoding='utf-8').write(s)
p=F+'fill.py'; s=open(p,encoding='utf-8').read(); s=s.replace("const x={GAL_OPERA:'',GAL_LONG:'',GAL_RUY:''}","const x={GAL_OPERA:'',GAL_LONG:'',GAL_RUY:'',galTall:()=>true,galPad:()=>false}"); open(p,'w',encoding='utf-8').write(s)
print('ok')
