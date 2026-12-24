#!/bin/bash
# every break of gates 468, 462 (the card) and 397, cut on the committed chess.jsx
cd /home/user/chess-trainer/.claude/worktrees/agent-aaa2cce4f4b197c60
C="python3 /tmp/claude-0/-home-user-chess-trainer/b6e970b2-dd05-5460-9815-e9766458d6a3/scratchpad/b7o/q/cut.py"
$C 468-a-step-shows-nothing "{l:'Hint after a wrong try: the hint takes its place',fn:()=>galTap('tactics-hintbtn')," "{l:'Hint after a wrong try: the hint takes its place',fn:()=>{},"
$C 468-the-bar-stays-over-the-thing "return best&&{x:best.x,y:best.y,w:best.w,free:best.a<0.5};}" "return {x:S[0].x,y:Math.round(ins.t+56),w:S[0].w,free:true};}"
$C 468-a-trace-left-in-his-store "P.setItem=function(k,v){if(this!==ls)return R.setItem.call(this,k,v);m.set(String(k),String(v));};" "P.setItem=function(k,v){if(this!==ls)return R.setItem.call(this,k,v);m.set(String(k),String(v));if(k==='ct_tacsolved')R.setItem.call(this,k,v);};"
$C 468-the-example-accounts-pull-writes-on-his-phone "GAL.on=true;GAL.mem=m;GAL_SET=(k,v)=>{m.set(String(k),String(v));};" "GAL.on=true;GAL.mem=m;"
$C 468-a-look-with-no-card "{id:'LSL',g:'up',jobs:'LS7,LS14," "{id:'LSL',g:'up',jobs:'LS14,"
$C 468-the-account-is-his "Object.defineProperty(window,'CTCloud',{configurable:true,get(){return C;},set(){}});if(window.CTCloud!==C){undo();return false;}" ""
$C 468-the-end-stays-on-the-copy "  try{window.location.reload();}catch(e){}}
const galSleep" "}
const galSleep"
$C 468-it-starts-without-the-copy "try{R.removeItem.call(ls,k);}catch(e){}undo();return false;}" "try{R.removeItem.call(ls,k);}catch(e){}undo();return true;}"
$C 468-the-bar-goes-between-steps "GAL.t0=t0;cap({i:i+1,id,l:'Next: '+(s.wait||galSay(s)),box:GAL.cap&&GAL.cap.box});" "GAL.t0=t0;GAL.cap=null;GAL.setCap(null);"
$C 468-the-seconds-are-made-up "GAL.t0=Date.now();A.moves(12);" "GAL.t0=Date.now()-9000;A.moves(12);"
$C 462-a-gallery-card-moves-his-place "P.setItem=function(k,v){if(this!==ls)return R.setItem.call(this,k,v);m.set(String(k),String(v));};" "P.setItem=function(k,v){if(this!==ls)return R.setItem.call(this,k,v);m.set(String(k),String(v));if(k==='ct_tacplace')R.setItem.call(this,k,v);};"
$C 397-the-iphone-items-open-with-no-test-sound "if(run.snd){galLog({k:'sound',g:run.k});" "if(false){galLog({k:'sound',g:run.k});"
$C 397-the-computer-item-keeps-the-phone-only-cards "const no=['WAI','RDY','SWP','GIP'];" "const no=[];"
$C 397-the-airplane-mode-item-is-dropped "{id:'HND-AIR',looks:" "{id:'HND-ARP',looks:"
$C 397-brx-asks-him-to-play-again "{l:'Your brilliant move, played for you: marked on its square," "{l:'Play the winning move on the board: marked on its square,"
for b in gates/pairs/breaks/468-*.diff gates/pairs/breaks/397-*.diff gates/pairs/breaks/462-a-gallery*.diff; do git apply --check $b || echo "BAD $b"; done
$C 469-the-card-opens-his-stored-review "ct_evalcache:ev," "ct_evalcache:Object.assign(ev,JSON.parse(localStorage.getItem('ct_evalcache')||'{}')),"
$C 469-the-part-way-searches-are-kept-in-his-store "P.setItem=function(k,v){if(this!==ls)return R.setItem.call(this,k,v);m.set(String(k),String(v));};" "P.setItem=function(k,v){if(this!==ls)return R.setItem.call(this,k,v);m.set(String(k),String(v));if(k==='ct_anapart')R.setItem.call(this,k,v);};"
for b in gates/pairs/breaks/469-*.diff; do git apply --check $b || echo "BAD $b"; done
