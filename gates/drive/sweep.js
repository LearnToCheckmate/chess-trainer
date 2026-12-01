// gates/drive/sweep.js - THE SWEEP OVER EVERY DRIVE STATE [#553, jobs/the-sweep-reaches-the-9-screens-it-missed-2026-11-17]. Runs each
// state of gates/drive/{home,menu,lesson,play,puzzles,review}.js on the bundle under test, at each geometry, in each skin, in a FRESH launch
// per state (a state may leave the store changed - a lesson's progress, a Daily 3 - so no state inherits another's), and reports one line per
// run. The overnight contrast sweep of 16 Nov 2026 (claude/TESTS-2026-11-16/setup/shots.js in the Chess App project, never committed here)
// walked these same states and could not reach 10 of them in 34 of 704 runs; this is the runner in the repository that says so by itself.
//
//   node gates/drive/sweep.js                                  every state, kunal761 and se, Classic and Playful
//   CT_SWEEP_STATES=home.home-style,menu.feedback-menu node gates/drive/sweep.js     only those (module.state, comma separated)
//   CT_SWEEP_GEOS=kunal761  CT_SWEEP_SKINS=classic  CT_APP=<bundle>  CT_SWEEP_TIMEOUT=<ms per state, default 90000>
//
// THE SKINS. Classic is the default skin and needs nothing. Playful is a Pro skin, so its runs launch with lib's opts.pro (a stand-in
// subscriber, SIGNED IN) and ct_skin set to Playful's index in SKINS (read from chess.jsx, never hard-coded). A state a module lists in
// `signedOut` (the Sign in row of the menu, which a signed-in player does not have) cannot exist in a signed-in skin; its Playful runs are
// reported as N/A with that reason, counted apart, and never credited as reached. Every other run is OK or FAIL.
// EXIT: 0 when no run failed, 1 when any failed, 2 when nothing ran. The last line is 'SWEEP TOTAL runs=N ok=K fail=F na=A'.
const L=require('../lib');const fs=require('fs'),path=require('path');
const MODS=['home','menu','lesson','play','puzzles','review'];
const src=fs.readFileSync(path.join(L.ROOT,'chess.jsx'),'utf8');
const skinIdx=(key)=>{const a=src.indexOf('const SKINS=[');const keys=[...src.slice(a,src.indexOf('\n];',a)).matchAll(/\{ key:'([a-z]+)'/g)].map(m=>m[1]);const i=keys.indexOf(key);if(i<0)throw new Error('no skin '+key+' in SKINS ('+keys.join(',')+')');return i;};
const SKIN={classic:{store:{ct_skin:String(skinIdx('classic'))},pro:false},playful:{store:{ct_skin:String(skinIdx('playful'))},pro:true}};
const list=(e,d)=>(process.env[e]||d).split(',').map(s=>s.trim()).filter(Boolean);
const GEOS=list('CT_SWEEP_GEOS','kunal761,se'),SKINS=list('CT_SWEEP_SKINS','classic,playful');const TMO=parseInt(process.env.CT_SWEEP_TIMEOUT||'90000',10);
// CT_SWEEP_MEASURE=small: after each reached state, every visible element with its own text under 12px (svg excluded; the board's single
// a-h / 1-8 letters counted apart), as 'SWEEP SMALL <run> {seen,coords,small:[...]}' - the q23 census (his pick A, a 12px minimum).
const MEASURE=process.env.CT_SWEEP_MEASURE||'';
const SMALL=`(()=>{const bd=[...document.querySelectorAll('div')].filter(d=>/repeat\\(8,/.test(d.style.gridTemplateColumns||''));let seen=0,coords=0;const out=[];
  for(const el of document.querySelectorAll('body *')){if(el.closest('svg'))continue;const txt=[...el.childNodes].filter(c=>c.nodeType===3).map(c=>c.textContent).join('').trim();if(!txt)continue;
    const r=el.getBoundingClientRect();if(r.width<=0||r.height<=0||r.bottom<0||r.right<0||r.left>innerWidth)continue;const cs=getComputedStyle(el);if(cs.visibility==='hidden'||+cs.opacity===0||cs.display==='none')continue;
    seen++;const f=parseFloat(cs.fontSize);if(f>=11.95)continue;if(bd.some(g=>g.contains(el))&&/^[a-h1-8]$/.test(txt)){coords++;continue;}
    const c=el.closest('[data-ct]');out.push(txt.slice(0,30)+' '+(Math.round(f*10)/10)+'px'+(c?' ['+c.getAttribute('data-ct')+']':''));}
  return {seen,coords,small:out};})()`;
// CT_SWEEP_MEASURE=contrast [#554, jobs/the-really-faint-text-made-readable-leaving-the-board-letters-and-switched-off-buttons-2026-11-18]: after
// each reached state, every visible element with its own text whose contrast, COMPOSITED through the whole stack under it by gates/regress/144's
// compositor (read out of that gate's source, not copied), is under its line - 4.5 to 1, or 3 to 1 for large text (24px, or 18.66px bold) - as
// 'SWEEP LOW <run> {seen,left:{coords,off,covered},low:[...]}'. Left out, as his FAINT-TEXT pick says, and counted: the board's single a-h / 1-8
// letters (coords), text with no letter or digit in it (icons: an emoji, a glyph), text inside a switched-off button (off: :disabled or aria-disabled), and text whose centre another element covers (covered:
// a hidden surface under a sheet, which no one can read anyway). A low reading whose text sits OUTSIDE the box of an ancestor
// whose background the compositor used (a label drawn under its node, a positioned badge) is listed apart as `unsure`, never as low and
// never as fine: the compositor walks the DOM, not the paint, so it measured that text against a surface it is not drawn on.
const COMP=(()=>{try{const s144=fs.readFileSync(path.join(L.ROOT,'gates','regress','144-readable-everywhere.js'),'utf8');return new Function('return `'+/const COMP=`([\s\S]*?)`;\n/.exec(s144)[1]+'`')();}catch(e){return null;}})();
const LOW=`(()=>{const bd=[...document.querySelectorAll('div')].filter(d=>/repeat\\(8,/.test(d.style.gridTemplateColumns||''));let seen=0;const left={coords:0,off:0,covered:0,icons:0};const low=[];const unsure=[];
  for(const el of document.querySelectorAll('body *')){if(el.closest('svg'))continue;const txt=[...el.childNodes].filter(c=>c.nodeType===3).map(c=>c.textContent).join('').trim();if(!txt)continue;
    const r=el.getBoundingClientRect();if(r.width<=0||r.height<=0||r.bottom<=0||r.right<=0||r.left>=innerWidth||r.top>=innerHeight)continue;const cs=getComputedStyle(el);if(cs.visibility==='hidden'||+cs.opacity===0||cs.display==='none')continue;
    seen++;if(bd.some(g=>g.contains(el))&&/^[a-h1-8]$/.test(txt)){left.coords++;continue;}
    if(!/[\\p{L}\\p{N}]/u.test(txt)){left.icons++;continue;}
    const btn=el.closest('button,[role="button"]');if(btn&&(btn.disabled||btn.getAttribute('aria-disabled')==='true')){left.off++;continue;}
    const cx=Math.min(innerWidth-1,Math.max(0,r.left+r.width/2)),cy=Math.min(innerHeight-1,Math.max(0,r.top+r.height/2));const h=document.elementFromPoint(cx,cy);if(h&&!(h===el||el.contains(h)||h.contains(el))){left.covered++;continue;}
    const f=parseFloat(cs.fontSize),w=parseInt(cs.fontWeight,10)||400;const large=f>=24||(f>=18.66&&w>=700);const line=large?3:4.5;
    let m=null;try{m=window.__ctCR(el);}catch(e){}if(!m||m.ratio>=line)continue;
    let outside=null;{const tx=r.left+r.width/2,ty=r.top+r.height/2;for(let n=el.parentElement;n&&n!==document.body;n=n.parentElement){const ns=getComputedStyle(n);const painted=(ns.backgroundImage&&ns.backgroundImage!=='none')||!/rgba\\(\\d+, \\d+, \\d+, 0\\)|transparent/.test(ns.backgroundColor);if(!painted)continue;const q=n.getBoundingClientRect();if(tx<q.left||tx>q.right||ty<q.top||ty>q.bottom){outside=(n.getAttribute('data-ct')||n.tagName.toLowerCase());break;}if(/rgb\\(/.test(ns.backgroundColor)&&!/rgba/.test(ns.backgroundColor))break;}}
    const c=el.closest('[data-ct]');(outside?unsure:low).push({outside,t:txt.slice(0,40),ratio:m.ratio,line,px:Math.round(f*10)/10,ct:c?c.getAttribute('data-ct'):null,ink:m.ink,inkEff:m.inkEff,bg:m.bg});}
  return {seen,left,low,unsure};})()`;
const want=process.env.CT_SWEEP_STATES?new Set(list('CT_SWEEP_STATES','')):null;
const todo=[];
for(const m of MODS){const M=require('./'+m);const S=M.states||{};for(const s of Object.keys(S)){const id=m+'.'+s;if(!want||want.has(id))todo.push({m,s,id,fn:S[s],signedOut:(M.signedOut||[]).includes(s)});}}
if(want)for(const id of want)if(!todo.some(t=>t.id===id)){console.log('SWEEP UNKNOWN '+id+' (no such module.state)');process.exitCode=2;}
const withTimeout=(p,ms,what)=>Promise.race([p,new Promise((_,rej)=>setTimeout(()=>rej(new Error(what+': timed out after '+ms+' ms')),ms))]);
(async()=>{
  let ok=0,fail=0,na=0;const fails=[];const t0=Date.now();
  console.log('SWEEP '+todo.length+' states x '+GEOS.length+' geometries x '+SKINS.length+' skins = '+(todo.length*GEOS.length*SKINS.length)+' runs on '+(process.env.CT_APP||'app.js'));
  for(const geo of GEOS)for(const sk of SKINS){const K=SKIN[sk];if(!K)throw new Error('unknown skin '+sk);
    for(const t of todo){const tag=geo+' '+sk+' '+t.id;
      if(t.signedOut&&K.pro){na++;console.log('SWEEP N/A  '+tag+' - a signed-out state; the '+sk+' runs are signed in (Pro stand-in)');continue;}
      let b=null;const ts=Date.now();
      try{b=await L.launch({geo,name:'sweep',store:K.store,pro:K.pro});await b.open();await withTimeout(t.fn(b),TMO,t.id);
        const skinNow=await b.page.evaluate(()=>{try{return localStorage.getItem('ct_skin');}catch(e){return null;}});
        if(skinNow!==K.store.ct_skin)throw new Error('the run left the '+sk+' skin (ct_skin '+skinNow+')');
        ok++;console.log('SWEEP OK   '+tag+' ('+Math.round((Date.now()-ts)/1000)+' s)');
        if(MEASURE==='small'){await b.settle(800);const m=await b.page.evaluate(SMALL);console.log('SWEEP SMALL '+tag+' '+JSON.stringify(m));}
        if(MEASURE==='contrast'){if(!COMP)throw new Error('the compositor could not be read out of gate 144');await b.settle(800);await b.page.evaluate(COMP);const m=await b.page.evaluate(LOW);console.log('SWEEP LOW '+tag+' '+JSON.stringify(m));}}
      catch(e){fail++;const msg=String(e&&e.message||e).split('\n')[0].slice(0,200);fails.push(tag+': '+msg);console.log('SWEEP FAIL '+tag+' - '+msg);}
      finally{if(b)try{await b.close();}catch(e){}}}}
  for(const f of fails)console.log('SWEEP FAILED '+f);
  console.log('SWEEP TOTAL runs='+(ok+fail+na)+' ok='+ok+' fail='+fail+' na='+na+' ('+Math.round((Date.now()-t0)/60000)+' min)');
  process.exit(fail?1:(ok+fail+na)===0?2:(process.exitCode||0));
})().catch(e=>{console.log('SWEEP ERROR '+(e&&e.stack||e));process.exit(2);});
