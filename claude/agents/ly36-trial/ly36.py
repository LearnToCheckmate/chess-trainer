# LY36's trial: one bundle, the switch ct_ly36 ('' now, 'a' two halves, 'b' one wide column); chess.jsx is put back afterwards. Never the bundle that is handed over.
import subprocess,shutil,re,os
W='/home/user/chess-trainer/.claude/worktrees/agent-ad24775f17c8b05ce/'; F='/tmp/claude-0/-home-user-chess-trainer/b6e970b2-dd05-5460-9815-e9766458d6a3/scratchpad/f-b7q/'
p=W+'chess.jsx'; shutil.copy(p,F+'ly36-was.jsx'); s=open(p,encoding='utf-8').read()
def one(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:120]); s=s.replace(a,b)
# the switch, read where the board's width is known
one("  const pairSq=vp.w>=360&&_npG(boardPx+22)>=300;","  const LT=(()=>{try{return wide&&vp.h<=500?(localStorage.getItem('ct_ly36')||''):'';}catch(e){return '';}})();\n  const pairSq=LT?LT==='b':(vp.w>=360&&_npG(boardPx+22)>=300);")
LW="'min(640px, calc(100vw - env(safe-area-inset-left,0px) - env(safe-area-inset-right,0px) - 132px))'"
one("<div style={{width:_npG(boardPx+22),maxWidth:_edge?'100vw':'98vw',display:'flex',flexDirection:'column',gap:10,marginTop:6}}>",
    "<div data-ct=\"glist-col\" style={{width:_npG(boardPx+22),maxWidth:_edge?'100vw':'98vw',display:'flex',flexDirection:'column',gap:10,marginTop:6,...(LT?{width:"+LW+",alignSelf:'flex-start',marginLeft:9}:null),...(LT==='a'?{display:'grid',gridTemplateColumns:'minmax(0,232px) minmax(0,1fr)',gridTemplateRows:'auto auto auto auto auto 1fr',columnGap:12,rowGap:8,alignItems:'start'}:null)}}>")
one("""<div data-ct="practice-row" style={{display:'flex',gap:8,alignItems:'stretch'}}>""","""<div data-ct="practice-row" style={{display:'flex',gap:8,alignItems:'stretch',...(LT==='a'?{flexDirection:'column'}:null)}}>""")
one("""<div data-ct="games-section" style={{display:'flex',flexDirection:'column',gap:(!wide&&vp.h<700)?6:9}}>""","""<div data-ct="games-section" style={{display:'flex',flexDirection:'column',gap:(!wide&&vp.h<700)?6:9,...(LT==='a'?{gridColumn:2,gridRow:'1 / 7',minWidth:0}:null)}}>""")
# the waiting screen: the board at the left, Stop beside the menu button, the words and cards under it
one("const _bs=anaBs?Math.min(_bsMax,anaBs):_bsMax;","const _bs=LT?Math.floor((vp.h-safeBot-16)/8)*8:anaBs?Math.min(_bsMax,anaBs):_bsMax;const _c2=(r,o)=>LT?{gridColumn:2,gridRow:r,...(o||{})}:null;")
one("""<div ref={anaWaitRef} data-ct="ana-wait" style={{width:Math.min(boardPx,vp.w-16),maxWidth:_edge?'100vw':'98vw',marginTop:_gp,display:'flex',flexDirection:'column',alignItems:'center',gap:_gp}}>""",
    """<div ref={anaWaitRef} data-ct="ana-wait" style={{width:Math.min(boardPx,vp.w-16),maxWidth:_edge?'100vw':'98vw',marginTop:_gp,display:'flex',flexDirection:'column',alignItems:'center',gap:_gp,...(LT?{alignSelf:'stretch',width:'auto',margin:'2px 5px 0 9px',display:'grid',gridTemplateColumns:_bs+'px minmax(0,1fr)',gridTemplateRows:'44px auto auto auto auto 1fr',columnGap:14,rowGap:8,alignItems:'start'}:null)}}>""")
one("""<div data-ct="ana-board" data-ply={String(_ci)} aria-hidden="true" style={{width:_bs,height:_bs,flexShrink:0,display:'grid',""","""<div data-ct="ana-board" data-ply={String(_ci)} aria-hidden="true" style={{...(LT?{gridColumn:1,gridRow:'1 / 7'}:null),width:_bs,height:_bs,flexShrink:0,display:'grid',""")
one("""style={{width:_bs,height:4,flexShrink:0,borderRadius:2,background:'rgba(255,255,255,.12)',overflow:'hidden',marginTop:-5}}>""","""style={{width:_bs,height:4,flexShrink:0,borderRadius:2,background:'rgba(255,255,255,.12)',overflow:'hidden',marginTop:-5,..._c2(2,{width:'100%',marginTop:0})}}>""")
i=s.index('data-ct="ana-strip-fill"'); a="""<div style={{display:'flex',flexDirection:'column',alignItems:'center',gap:2,textAlign:'center',width:'100%'}}>"""; j=s.index(a,i); assert j-i<900
s=s[:j]+"""<div style={{display:'flex',flexDirection:'column',alignItems:'center',gap:2,textAlign:'center',width:'100%',..._c2(3,{alignItems:'flex-start',textAlign:'left'})}}>"""+s[j+len(a):]
one("""<div aria-hidden="true" style={{..._st,visibility:'hidden'}}>{anaLoadAt?_tt:_lt}</div>""","""{!LT&&<div aria-hidden="true" style={{..._st,visibility:'hidden'}}>{anaLoadAt?_tt:_lt}</div>}""")
one("""<div style={{display:'grid',justifyItems:'center',width:'100%'}}>
              <div data-ct="ana-engines\"""","""<div style={{display:'grid',justifyItems:LT?'start':'center',width:'100%'}}>
              <div data-ct="ana-engines\"""")
one("""<div data-ct="ana-keep-open" style={{width:'100%',""","""<div data-ct="ana-keep-open" style={{..._c2(4),width:'100%',""")
one("""<div data-ct="ana-suggest" style={{width:'100%',""","""<div data-ct="ana-suggest" style={{..._c2(5),width:'100%',""")
one("""<button data-ct="ana-stop" aria-label="Stop the review" onClick={()=>setAnaStopAsk(true)} style={{minHeight:44,padding:'0 18px',""","""<button data-ct="ana-stop" aria-label="Stop the review" onClick={()=>setAnaStopAsk(true)} style={{..._c2(1,{justifySelf:'start'}),minHeight:44,padding:LT?'0 14px 0 4px':'0 18px',""")
# the two halves: the open Add games panel in the narrow half - the site and Fetch on one line, the name's box under them, whole
i=s.index("the site picker and the username box say what the row is)"); a2="<div style={{display:'flex',gap:7,alignItems:'center'}}>"; j=s.index(a2,i); assert j-i<400
s=s[:j]+"<div style={{display:'flex',gap:7,alignItems:'center',...(LT==='a'?{flexWrap:'wrap'}:null)}}>"+s[j+len(a2):]
one("fontSize:'clamp(15px,3.4vw,17px)',fontWeight:700,maxWidth:'40%'}}>","fontSize:'clamp(15px,3.4vw,17px)',fontWeight:700,maxWidth:'40%',...(LT==='a'?{flex:'1 1 0',maxWidth:'none'}:null)}}>")
one("placeholder={importSrc==='cc'?'Chess.com username':'Lichess username'} style={{flex:1,","placeholder={importSrc==='cc'?'Chess.com username':'Lichess username'} style={{...(LT==='a'?{order:3,flexBasis:'100%'}:null),flex:LT==='a'?'1 1 100%':1,")
one("placeholder={vp.w<300?'Paste PGN':'Paste a PGN'}","placeholder={(vp.w<300||LT==='a')?'Paste PGN':'Paste a PGN'}")
open(p,'w',encoding='utf-8').write(s)
try:
    e=dict(os.environ,CT_OUT=F+'ly36.js'); r=subprocess.run(['bash','gates/build.sh','#557'],cwd=W,env=e,capture_output=True,text=True); print((r.stdout+r.stderr)[-400:])
finally:
    shutil.copy(p,F+'ly36-trial.jsx'); shutil.copy(F+'ly36-was.jsx',p)
print('restored',open(p,encoding='utf-8').read()==open(F+'ly36-was.jsx',encoding='utf-8').read())
