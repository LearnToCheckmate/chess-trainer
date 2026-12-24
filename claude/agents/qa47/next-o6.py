# next-o6.py : what the first real walk of the upright cards (24 Dec, 375x761) showed: five steps whose words or way had moved
import re
p='gal3.jsx'; s=open(p,encoding='utf-8').read(); n=0
def r(a,b):
    global s,n
    assert s.count(a)==1,(a[:80],s.count(a)); s=s.replace(a,b); n+=1
r("galCt('lesson-bubble',/book move/i),galBoard()","galCt('lesson-bubble',/The move here is/),galBoard()")
r("'Lesson 38 of 92: the number follows","'Lesson 42 of 98: the number follows")
r("galCt('lesson-count',/38 of 92/)","galCt('lesson-count',/42 of 98/)")
r("fn:async(A)=>{GAL.cloud.sign(true);await galSleep(700);A.match();}","fn:async()=>{GAL.cloud.sign(true);await galSleep(700);GAL.api.match();/* GAL.api is made again at every render: the one from before the sign-in has nobody signed in */}")
r("if(galCt('online-call'))await galTap(/^Later$/);A.leave();","if(galCt('online-call'))await galTap(/^Later$/);GAL.api.leave();")
r("has ten puzzles to practice: here the first fork, one of ten',fn:()=>galTap('tactics-practice'),on:()=>[galBoard(),galCt('pz-count',/1 of 10|1\\/10/)]","has ten puzzles to practice: here the forks, at the first one you have not solved',fn:()=>galTap('tactics-practice'),on:()=>[galBoard(),galCt('pz-count',/\\d+ of 10|\\d+\\/10/)]")
r("fn:async(A)=>{A.home();await galSleep(300);galPut(TAC_PLACE,{t:'strategy',m:0,s:3});A.learn('tactics');","fn:async(A)=>{A.learn(null);await galSleep(400);galPut(TAC_PLACE,{t:'strategy',m:0,s:3});A.learn('tactics');/* the page reads its place as it opens, so it is closed first */")
open(p,'w',encoding='utf-8').write(s); print('gal3',n)
g='/home/user/chess-trainer/.claude/worktrees/agent-aaa2cce4f4b197c60/gates/regress/468-gallery-cards-play-on-an-example-copy.js'; s=open(g,encoding='utf-8').read(); n=0
r("'LES-3':[ct('lesson-bubble',/The book move is/)","'LES-3':[ct('lesson-bubble',/The move here is/)")
r("'LSL-2':[ct('lesson-count',/38 of 92/)","'LSL-2':[ct('lesson-count',/42 of 98/)")
r("'LSL-2':/Lesson 38 of 92/","'LSL-2':/Lesson 42 of 98/")
r("'TAC-4':[board,ct('pz-count',/1 of 10|1\\/10/)","'TAC-4':[board,ct('pz-count',/Fork 2 of 10|2\\/10/)")
open(g,'w',encoding='utf-8').write(s); print('468',n)
