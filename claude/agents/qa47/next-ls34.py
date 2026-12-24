# next-ls34.py : LS34 is merged (a lesson's note shows whole on his phone) and its record asks for his look in the set. One step in the list-of-lessons card, in the
# Sicilian the card is already in: the Najdorf's note, the lesson's longest (115 letters), whole in the bubble; where a screen cannot hold it, the step opens it by its more tap.
# LS32's two steps move one place down (LSL-7, LSL-8).
import glob
F='/tmp/claude-0/-home-user-chess-trainer/b6e970b2-dd05-5460-9815-e9766458d6a3/scratchpad/f7b/q/'; W='/home/user/chess-trainer/.claude/worktrees/agent-ad5f26bb6d601ff6c/'
def ed(p,rs):
    s=open(p,encoding='utf-8').read()
    for a,b in rs:
        assert s.count(a)==1,(p.split('/')[-1],s.count(a),a[:120]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s)
ed(F+'gal3.jsx',[
 ("{id:'LSL',g:'up',jobs:'LS7,LS14,LS16,LS18,LS19,LS21,LS32,LY21,LY24',","{id:'LSL',g:'up',jobs:'LS7,LS14,LS16,LS18,LS19,LS21,LS32,LS34,LY21,LY24',"),
 ("    {l:'Openings: once you have learned a line, one row at the top opens Train your openings',",
  "    {l:'A long note shows whole in the white bubble: where it does not fit, more opens the rest',fn:async(A)=>{A.demoAt(10);await galSleep(600);if(galCt('lesson-bubble-more'))await galTap('lesson-bubble-more');},on:()=>[galCt('lesson-bubble',/The Najdorf!/),galBoard()]},\n"
  "    {l:'Openings: once you have learned a line, one row at the top opens Train your openings',")])
g=glob.glob(W+'gates/regress/468-*.js')[0]
s=open(g,encoding='utf-8').read()
for a,b in (("'LSL-7':[{leaf:/^1 learned/}","'LSL-8':[{leaf:/^1 learned/}"),("'LSL-6':[ct('lib-train',","'LSL-7':[ct('lib-train',"),("'LSL-7':/the trainer, which counts the openings you have learned/,","'LSL-8':/the trainer, which counts the openings you have learned/,"),("'LSL-6':/^Openings: once you have learned a line,","'LSL-7':/^Openings: once you have learned a line,")):
    assert s.count(a)==1,(s.count(a),a); s=s.replace(a,b)
open(g,'w',encoding='utf-8').write(s)
ed(g,[("'LSL-7':[ct('lib-train',","'LSL-6':[ct('lesson-bubble',/The Najdorf! A tiny but mighty move.*The most popular Sicilian on earth\\./),board,{whole:'[data-ct=\"lesson-bubble-txt\"]'},NOINTRO],'LSL-7':[ct('lib-train',"),
 ("'LSL-7':/^Openings: once you have learned a line,","'LSL-6':/^A long note shows whole in the white bubble/,'LSL-7':/^Openings: once you have learned a line,"),
 ("const OWED='PZ10 PZ11 LS32 BR13","const OWED='LS34 PZ10 PZ11 LS32 BR13"),
 ("    else if(w.above){","    else if(w.whole){const e=document.querySelector(w.whole);let ok=false,at=null;if(e&&vis(e)){const q=e.getBoundingClientRect(),g=document.createRange();g.selectNodeContents(e);const L=[...g.getClientRects()].filter(x=>x.width>0&&x.height>0);const b=e.closest('[data-ct=\"lesson-bubble\"]'),bq=b?b.getBoundingClientRect():q;ok=L.length>0&&L.every(x=>x.top>=q.top-1&&x.bottom<=q.bottom+1&&x.left>=q.left-1&&x.right<=q.right+1&&x.top>=bq.top-1&&x.bottom<=bq.bottom+1)&&q.top>=-0.5&&q.bottom<=innerHeight+0.5;at=[L.length,Math.round(q.top),Math.round(q.bottom),e.scrollHeight,e.clientHeight];}out.push({say:'every line of the note inside its window and its bubble',n:e?1:0,ok,own:true,r:null,at});continue;}\n    else if(w.above){")])
g=glob.glob(W+'gates/regress/377-*.js')[0]
ed(g,[("const OWED={up:'PZ10 PZ11 LS32","const OWED={up:'LS34 PZ10 PZ11 LS32")])
print('LS34 in: LSL-6; LS32 is LSL-7 and LSL-8')
