# next-sc4.py : SC4 is merged (Gemini serves the owner's account only), so no player sees a scan button any more. In a recording the example player is a player:
# the scan card and Ask why follow the real developer mark, never the recording's own (splice.py); SOU-1 shows New game without the scan card, and the small
# sign-in pop-up is shown on Friends (SOU-2). SC3's own look (the pop-up on Scan with camera) cannot be met by a player any more and leaves the set with its code.
import glob
F='/tmp/claude-0/-home-user-chess-trainer/b6e970b2-dd05-5460-9815-e9766458d6a3/scratchpad/f7b/q/'; W='/home/user/chess-trainer/.claude/worktrees/agent-ad5f26bb6d601ff6c/'
def ed(p,rs):
    s=open(p,encoding='utf-8').read()
    for a,b in rs:
        assert s.count(a)==1,(p.split('/')[-1],s.count(a),a[:120]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s)
ed(F+'splice.py',[("rep(\"  const devOn=cloudDev||harnessDev;\",","rep(\"  const scanOn=devOn,askOn=devOn;\",\"  const scanOn=devOn&&!GAL.on,askOn=devOn&&!GAL.on;   /* QA47: in a gallery recording the example player is a player, not the owner, so he sees what a player sees: no scan card, no Ask why */\")\nrep(\"  const devOn=cloudDev||harnessDev;\",")])
ed(F+'gal3.jsx',[
 ("{id:'SOU',g:'sw',jobs:'SC3,AC8,HM18,PZ16,HM10,AC7,AC9',","{id:'SOU',g:'sw',jobs:'SC4,AC8,HM18,PZ16,HM10,AC7,AC9',"),
 ("    {l:'Signed out, Scan with camera opens a small pop-up that says why to sign in',fn:async(A)=>{A.setup();await galTap('scan-camera');},on:()=>[galCt('scan-signin',/Sign in to scan a board/)]},",
  "    {l:'New game has no Scan with camera for a player any more: no photo leaves the phone',fn:(A)=>{A.setup();},on:()=>[galCt('setup-opp-computer'),galCt('setup-start')]},"),
 ("    {l:'Friends does the same, with its own words',fn:async()=>{await galTap('scan-signin-no');await galTap(/Friends$/);},on:()=>[galCt('scan-signin',/Sign in to add friends/)]},",
  "    {l:'Signed out, Friends opens a small pop-up that says why to sign in',fn:()=>galTap(/Friends$/),on:()=>[galCt('scan-signin',/Sign in to add friends/)]},")])
g=glob.glob(W+'gates/regress/468-*.js')[0]
ed(g,[("'SOU-1':[ct('scan-signin',/Sign in to scan a board/)],","'SOU-1':[ct('setup-opp-computer'),ct('setup-start',/Start game/),{notText:/Scan with camera|Upload a photo/}],"),
 ("'SOU-1':/Scan with camera/,'SOU-2':/Friends/,","'SOU-1':/^New game has no Scan with camera for a player any more/,'SOU-2':/^Signed out, Friends opens a small pop-up/,"),
 (" SP3 SC3 AC7 AC8 "," SP3 SC4 AC7 AC8 ")])
g=glob.glob(W+'gates/regress/377-*.js')[0]
ed(g,[(" PL9 PL7 LY1 SC3 AC8 "," PL9 PL7 LY1 SC4 AC8 ")])
print('SC4 in: SOU-1 and SOU-2 rewritten')
