// gates/drive/settle.js - DOES A SCREEN COME TO REST? For a gate that takes one open page through a row of window sizes and asks at each: does it still answer, has it stopped moving,
// and in how many steps. [batch 18 #557, seat B20: on the 13-inch iPad (1032x1376) Puzzles redrew without end and the page hung - two fits took the same free points; B3 found it, 24 Dec 2026]
//
//   const {turns,atRest,SIZES}=require('../drive/settle');
//   for(const [w,h] of turns(SIZES)){const r=await atRest(b,w,h);L.say(r.ok,...,r);}
//
// WHAT IT READS. After the size has changed, 24 painted frames, and in each the boxes of everything on the page that has a name (data-ct), of every button and of every page that is drawn
// larger (data-pgz), to half a point. AT REST: all 24 the same, the page's own scroller not over by more than a point, and window.__ctFit says that no frame took more steps than MOST and that
// the stop (FIT_STEPS in chess.jsx) was never needed; and nothing lies on the board's edges: the rows under it start under it and the card, the bar or the line over it ends over it (a column
// that is over can hide in a box that shrinks: the scroller reads 0 and the board stands on the buttons). A PAGE THAT HANGS gives no answer in 6 s: r.dead, and nothing more can be asked of it.
// WHAT MOVES ON PURPOSE AND THEN STANDS is waited for (stand), by looking at it and not by a time: Review's strip of moves sliding to its move, a grade's badge that lands, any animation with an end that moves or resizes
// something (a glow that only shines is not waited for). Four seconds at the most; what has not stood by then is the answer.
// KNOW ITS LIMIT: something that moves without end (a spinner, the glow on the journey) is not at rest; open the screen, wait for it, then ask. The size is set on an open page, so what is read is
// the page after a turn or a drag; a fresh page at that size is the gate's own launch.
'use strict';
const SIZES=[[744,1133],[768,1024],[810,1080],[820,1180],[834,1194],[1024,1366],[1032,1376]],MOST=12;
// the sizes as given, each followed by itself turned; the last is the first again, so every screen ends where it began
const turns=(s)=>{const o=[];for(const [w,h] of s)o.push([w,h],[h,w]);o.push(s[0]);return o;};
const late=(p,ms)=>Promise.race([p.then(v=>({v}),e=>({e:String(e&&e.message||e).split('\n')[0].slice(0,160)})),new Promise(z=>setTimeout(()=>z({late:true}),ms))]);
const LOOK=()=>new Promise(res=>{const f=v=>Math.round(v*2)/2,kinds=new Map();let last=null;
  const one=()=>{const s=[];for(const e of document.querySelectorAll('#root [data-ct],#root button,#root [data-pgz]')){const r=e.getBoundingClientRect();if(r.width<1||r.height<1)continue;s.push((e.getAttribute('data-ct')||e.tagName)+' '+[r.left,r.top,r.width,r.height].map(f).join(','));}
    const root=document.getElementById('root'),g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')&&d.getBoundingClientRect().width>1).sort((a,b)=>b.getBoundingClientRect().width-a.getBoundingClientRect().width)[0],q=g&&g.getBoundingClientRect();
    // what the board lies on: a row of buttons that begins over its foot, or a card, bar or line that ends under its top
    let lap=null;if(q)for(const [ks,below] of [[['pz-bottom','lesson-footer','play-toolbar','rev-toolbar','tactics-row','fs-row','pbar-bottom','online-foot'],1],[['pz-card','pz-toprow','pbar-top','tactics-card','lesson-moves-line','board-chrome','lesson-top','rev-head'],0]])for(const k of ks)for(const e of document.querySelectorAll('[data-ct="'+k+'"]')){const r=e.getBoundingClientRect(),c=getComputedStyle(e);if(r.width<q.width*0.5||r.height<8||c.visibility==='hidden'||c.position==='fixed'||r.right<=q.left||r.left>=q.right)continue;const d=below?q.bottom-r.top:r.bottom-q.top;if(d>1.5&&(below?r.bottom>q.bottom+8:r.top<q.top-8))lap=k+' by '+Math.round(d*10)/10;}
    return {s,lap,board:q?[q.left,q.top,q.width].map(v=>Math.round(v*10)/10):null,over:root?root.scrollHeight-root.clientHeight:0};};
  let n=0;const tick=()=>{const o=one(),k=o.s.join('|');if(!kinds.has(k))kinds.set(k,o.s);last=o;if(++n<24)requestAnimationFrame(tick);else{const w=window.__ctFit||{most:0,stop:0},K=[...kinds.values()];let moved=[];if(K.length>1){const A=new Set(K[0]);moved=K[1].filter(x=>!A.has(x)).slice(0,4);}
    res({kinds:K.length,moved,board:last.board,lap:last.lap,over:last.over,most:w.most,stop:w.stop,named:last.s.length});}};requestAnimationFrame(tick);});
// six frames in a row in which the strip of moves has not slid and nothing that has an end is still playing: '' - or what still moves after four seconds
const STOOD=()=>new Promise(res=>{const T=performance.now(),moves=(a)=>a.effect.getKeyframes().some(k=>Object.keys(k).some(p=>/^(transform|translate|scale|rotate|zoom|inset|left|right|top|bottom|width|height|margin|padding|flex|gap)/i.test(p)));let x=null,n=0;const strip=()=>{let e=document.querySelector('[data-ct="strip-no"]');while(e&&!/auto|scroll/.test(getComputedStyle(e).overflowX))e=e.parentElement;return e?e.scrollLeft:0;};
  const tick=()=>{const y=strip(),run=document.getAnimations().some(a=>a.playState==='running'&&a.effect&&isFinite(a.effect.getComputedTiming().endTime)&&moves(a));n=(y===x&&!run)?n+1:0;const slid=y!==x;x=y;if(n>=6)return res('');
    if(performance.now()-T>4000)return res(run?'an animation is not over after 4 s':slid?'the strip of moves still slides after 4 s':'it never stood for six frames in 4 s');requestAnimationFrame(tick);};requestAnimationFrame(tick);});
// the page gets a new size, and is waited for until it stands: '' or why not
async function stand(b,w,h,wait){const z=await late(b.page.setViewportSize({width:w,height:h}),6000);if(z.late||z.e)return z.e||'no answer to the new size in 6 s';
  await new Promise(q=>setTimeout(q,wait||300));const r=await late(b.page.evaluate(STOOD),7000);return r.v===undefined?(r.e||'no answer in 7 s'):r.v;}
async function atRest(b,w,h,o){const T=Date.now();await late(b.page.evaluate(()=>{window.__ctFit={most:0,stop:0};}),3000);
  const s=await stand(b,w,h,o&&o.wait);if(/^no answer|closed|crash/i.test(s))return {ok:false,dead:true,w,h,why:s};
  const r=await late(b.page.evaluate(LOOK),6000);if(!r.v)return {ok:false,dead:true,w,h,why:r.e||'no answer in 6 s'};
  const v=r.v,why=[s,v.kinds>1?'moving ('+v.kinds+' readings in 24 frames: '+v.moved.join(' ; ')+')':'',v.stop?'the stop was needed '+v.stop+' times':'',v.most>MOST?v.most+' steps in one frame':'',v.over>1&&!(o&&o.scrolls)?'the page is over by '+v.over:'',v.lap?'the board lies on '+v.lap:'',v.named<1?'nothing on the page':''].filter(Boolean).join(', ');
  return Object.assign({ok:!why,why,w,h,ms:Date.now()-T},v);}
module.exports={SIZES,MOST,turns,atRest,stand,late,LOOK};
