# next-o14.py: HM18's line is upright now (sideways Home has the Coach in its foot row since LS27); the sideways card goes from the pop-up to the Coach by that button
import sys
F='/tmp/claude-0/-home-user-chess-trainer/b6e970b2-dd05-5460-9815-e9766458d6a3/scratchpad/b7o/q/'
def ed(p,pairs):
    s=open(p,encoding='utf8').read()
    for a,b in pairs:
        if s.count(a)!=1: sys.exit('%s: %d times: %s'%(p,s.count(a),a[:140]))
        s=s.replace(a,b)
    open(p,'w',encoding='utf8').write(s)
s=open(F+'gal3.jsx',encoding='utf8').read()
a=s.index("    {l:'Home\\u2019s line now says what it opens: Your coach, today\\u2019s plan',fn:async(A)=>{await galTap('scan-signin-no');"); b=s.index("    {l:'A locked style says why first:"); 
s=s[:a]+"""    {l:'Coach, on Home, opens today\\u2019s plan: the day\\u2019s count is Home\\u2019s, and it says which free look this is',fn:async(A)=>{await galTap('scan-signin-no');A.home();await galSleep(500);await galTap(galCoachDoor);},on:()=>[galLeaf(/^Free look 1 of 3$/),galLeaf(/^Today \\d of 3: /)]},
"""+s[b:]
open(F+'gal3.jsx','w',encoding='utf8').write(s)
ed(F+'gal3.jsx',[
 ("jobs:'SC4,AC8,HM18,PZ16,HM10,AC7,AC9'","jobs:'SC4,AC8,PZ16,HM10,AC7,AC9'"),
 ("jobs:'PL10,PL11,PL5,PL16,LY6,LY13,LY27,LY8,LY14,LY23,HM4',c:'The game you left, and out of time against a lone king'","jobs:'PL10,PL11,PL5,PL16,LY6,LY13,LY27,LY8,LY14,LY23,HM4,HM18',c:'The game you left, out of time against a lone king, and Home\\u2019s line to the Coach'"),
 ("on:()=>[galCt('result-card',/draw/i)],max:20000}]},","on:()=>[galCt('result-card',/draw/i)],max:20000},\n    {l:'Home\\u2019s line to the Coach says what it opens: Your coach, today\\u2019s plan',fn:(A)=>{A.home();},on:()=>[galCt('home-today'),galLeaf(/^Your coach: today.s plan$/)||(window.innerWidth<350?galCoachDoor():null)]}]},"),
])
g='/home/user/chess-trainer/.claude/worktrees/agent-aaa2cce4f4b197c60/gates/regress/468-gallery-cards-play-on-an-example-copy.js'
s=open(g,encoding='utf8').read()
import re
w="'SOU-3':[ct('home-today',/Today \\d of 3/),{leaf:/^Your coach: today.s plan$/,wide:1}]"; assert s.count(w)==1; i=s.index(w); j=s.index("'SOU-4':",i); s=s[:i]+s[j:]
s=s.replace("'KEP-5':[ct('result-card',/[Dd]raw/)],","'KEP-5':[ct('result-card',/[Dd]raw/)],'KEP-6':[ct('home-today',/Today \\d of 3/),{leaf:/^Your coach: today.s plan$/,wide:1}],",1)
i=s.index("'SOU-3':/^Home.s line now says what it opens: Your coach/,"); s=s.replace("'SOU-3':/^Home.s line now says what it opens: Your coach/,","",1)
s=s.replace("'KEP-5':/king alone cannot give mate/,","'KEP-5':/king alone cannot give mate/,'KEP-6':/^Home.s line to the Coach says what it opens: Your coach/,",1)
for n in (4,5,6): s=s.replace("'SOU-%d'"%n,"'SOU-%d'"%(n-1))
open(g,'w',encoding='utf8').write(s); print("KEP-6" in s, s.count("'SOU-3'"),s.count("'SOU-6'"))
p='/home/user/chess-trainer/.claude/worktrees/agent-aaa2cce4f4b197c60/gates/regress/377-gallery-two-record-buttons.js'; s=open(p,encoding='utf8').read()
m=re.search(r"sw:'([^']*)'",s); print('HM18 in sw list:','HM18' in m.group(1).split(' ')); t=m.group(1).split(' '); t.remove('HM18'); s=s[:m.start(1)]+' '.join(t)+s[m.end(1):]; s=s.replace("const OWED={up:'RV82 ","const OWED={up:'HM18 RV82 ",1); open(p,'w',encoding='utf8').write(s)
