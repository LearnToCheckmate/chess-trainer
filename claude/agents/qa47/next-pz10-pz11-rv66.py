# next-pz10-pz11-rv66.py : three merged jobs whose look already stands in a step of the set get their place by name. Run after next-ls32-br13.py.
#   PZ10  Previous, the count and Next in the row under the six buttons: PUZ-1 (its words now name all three) and PUZ-6 (a tap on the count)
#   PZ11  a puzzle opens the right way up after a review of a game he played as Black: RDY-1 is that very state (the long example game is his, as Black); gate 468 reads the board's way round there
#   RV66  the accuracy reads closer to chess.com's: the hands-on line HND-CC, where he compares the two
import glob
F='/tmp/claude-0/-home-user-chess-trainer/b6e970b2-dd05-5460-9815-e9766458d6a3/scratchpad/f7b/q/'; W='/home/user/chess-trainer/.claude/worktrees/agent-ad5f26bb6d601ff6c/'
def ed(p,rs):
    s=open(p,encoding='utf-8').read()
    for a,b in rs:
        assert s.count(a)==1,(p.split('/')[-1],s.count(a),a[:120]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s)
ed(F+'gal3.jsx',[
 ("{id:'PUZ',g:'up',jobs:'PZ5,PZ8,PZ4,PZ6,PZ12,PZ13,PZ15,LY24,LY21',","{id:'PUZ',g:'up',jobs:'PZ5,PZ8,PZ4,PZ6,PZ10,PZ12,PZ13,PZ15,LY24,LY21',"),
 ("{l:'A puzzle: title and menu on top, the board as wide as the screen, the count under the buttons',","{l:'A puzzle: title and menu on top, the board as wide as the screen; Previous, the count and Next under the buttons',"),
 ("{id:'RDY',g:'up',jobs:'LY22,RV18,RV44,RV53',","{id:'RDY',g:'up',jobs:'LY22,RV18,RV44,RV53,PZ11',"),
 ("{l:'The long review is done: a card says so, over the middle of the board, clear of the top row',","{l:'The long review is done: a card says so, over the middle of the board, clear of the top row. The puzzle is not turned round',")])
ed(F+'gal5.jsx',[("{id:'HND-CC',looks:'RV11,RV12,RV22',","{id:'HND-CC',looks:'RV11,RV12,RV22,RV66',"),
 ("n:'chess.com beside the app (RV11, RV12, RV22). Open the same game in chess.com and in the app\\'s Review, side by side. Compare: the accuracy for each side,","n:'chess.com beside the app (RV11, RV12, RV22, RV66). Open the same game in chess.com and in the app\\'s Review, side by side. Compare: the accuracy for each side (it should now be within a few points),")])
g=glob.glob(W+'gates/regress/468-*.js')[0]
ed(g,[("'PUZ-1':[{leaf:/^Puzzles$/},ct('pz-menu'),board,ct('pz-count')],","'PUZ-1':[{leaf:/^Puzzles$/},ct('pz-menu'),board,ct('pz-count'),ct('pz-count-row')],"),
 ("'PUZ-1':/title and menu on top, the board as wide as the screen, the count under the buttons/,","'PUZ-1':/title and menu on top, the board as wide as the screen; Previous, the count and Next under the buttons/,"),
 ("'RDY-1':[ct('rev-ready',/Your review is ready/),{mid:'[data-ct=\"rev-ready\"]'}],","'RDY-1':[ct('rev-ready',/Your review is ready/),{mid:'[data-ct=\"rev-ready\"]'},{flip:0}],"),
 ("'RDY-1':/a card says so, over the middle of the board/,","'RDY-1':/a card says so, over the middle of the board, clear of the top row\\. The puzzle is not turned round/,"),
 ("    else if(w.flip){const g=grids[0];const t=g?tx(g.children[56]):'';out.push({say:'the board turned round (h at the left)',n:1,ok:/h/.test(t)&&!/a/.test(t),own:true,r:null,t});continue;}",
  "    else if(w.flip===0){const g=grids[0];const t=g?tx(g.children[56]):'';out.push({say:'the board the right way up for the side to move (a at the left)',n:g?1:0,ok:/a/.test(t)&&!/h/.test(t),own:true,r:null,t});continue;}\n    else if(w.flip){const g=grids[0];const t=g?tx(g.children[56]):'';out.push({say:'the board turned round (h at the left)',n:1,ok:/h/.test(t)&&!/a/.test(t),own:true,r:null,t});continue;}"),
 ("const OWED='LS32 BR13 PZ16 PZ18","const OWED='PZ10 PZ11 LS32 BR13 PZ16 PZ18"),
 ("const HANDS='AC4 AC5 AC6 LY4 ON1 ON2 ON3 ON4 ON5 LS4 LS6 RV2 RV15 QA23 PZ9 RV12 RV22 RV59'","const HANDS='AC4 AC5 AC6 LY4 ON1 ON2 ON3 ON4 ON5 LS4 LS6 RV2 RV15 QA23 PZ9 RV12 RV22 RV59 RV66'")])
g=glob.glob(W+'gates/regress/377-*.js')[0]
ed(g,[("const OWED={up:'LS32 RV64 TS9","const OWED={up:'PZ10 PZ11 LS32 RV64 TS9")])
print('PZ10, PZ11 and RV66 in')
