// j1.js : the practice sets' logic in the Node tool (no layout): the button, the set, coming back, the finished set, Back of the browser
const K=require(process.env.O+'/cr/kit.js');const {L,Z,D,E,tapName,PZ,lineOf,text}=K;const fs=require('fs');
const src=fs.readFileSync(E.SRC_PATH,'utf8');const grab=(n)=>{const i=src.indexOf('const '+n+'=');const j=src.indexOf(';\n',i);return Function('return '+src.slice(i+('const '+n+'=').length,j))();};
const SETS=grab('TAC_SETS'),OWN=grab('TAC_OWN'),MANY=grab('TAC_MANY');const by={};PZ.forEach(p=>by[p.id]=p);OWN.forEach((p,i)=>by['t'+i]={id:'t'+i,fen:p.f,sol:p.s,reply:p.y,rating:p.r});
let bad=0;const say=(ok,t,x)=>{if(!ok)bad++;console.log((ok?'ok   ':'BAD  ')+t+(ok||x===undefined?'':' '+JSON.stringify(x).slice(0,500)));};
const ST=()=>{const q=s=>document.querySelector('[data-ct="'+s+'"]'),t=e=>e?(e.textContent||'').replace(/\s+/g,' ').trim():null;const f=[...document.querySelectorAll('[data-ct="top-title"]')].map(t);return {title:f[f.length-1]||null,count:t(q('pz-count-txt')),line:t(q('pz-count-tier')),card:t(q('pz-card')),bub:t(q('pz-msg-text')),head:t(q('pz-msg-head')),next:t(q('pz-set-next')),ans:t(q('tactics-answer-txt')),prac:t(q('tactics-practice')),tcount:t(q('tactics-count')),back:(()=>{const e=q('pz-back');return e?e.getAttribute('aria-label'):null;})(),nextOff:(()=>{const e=q('pz-next');return e?(e.disabled||e.getAttribute('aria-disabled')==='true'):null;})(),prevOff:(()=>{const e=q('pz-prev');return e?(e.disabled||e.getAttribute('aria-disabled')==='true'):null;})(),
  store:(()=>{try{const o=JSON.parse(localStorage.getItem('chesstrainer.progress.v1')||'{}');return {solved:Object.keys(o.solved||{}),xp:o.xp,streak:o.streak};}catch(e){return null;}})(),d3:(()=>{try{return JSON.parse(localStorage.getItem('ct_daily3')||'null');}catch(e){return null;}})(),place:localStorage.getItem('ct_tacplace')};};
const st=(b)=>b.page.evaluate(ST);const tap=async(b,ct)=>{const ok=await b.page.evaluate((c)=>{const e=document.querySelector('[data-ct="'+c+'"]');if(!e)return false;e.click();return true;},ct);await b.settle(450);return ok;};
const play=async(b,id,upto)=>{const p=by[id],l=lineOf(p.fen,p.sol,p.reply);for(let k=0;k<(upto||l.mv.length);k++){await b.move(l.mv[k][0],l.mv[k][1],700);await b.settle(300);}};
(async()=>{
  const b=await L.launch({geo:'kunal761',name:'ts11-j1',store:{ct_pool:'3',ct_bril_reset_v1:'1'}});let r;
  try{await b.open();await D.states['tactics'](b);await b.settle(500);r=await st(b);say(!r.prac&&/Fork/.test(r.tcount||''),'1 the example is up and no practice button yet',r);
    await b.move('e4','f6',900);await b.settle(400);r=await st(b);say(!r.prac,'2 after the first of the two moves still none',r);await b.move('f6','d7',700);await b.settle(400);r=await st(b);say(r.prac==='Practice 10 forks\u203a','3 solved: the button '+r.prac,r);
    await tap(b,'tactics-practice');r=await st(b);say(r.title==='Forks'&&/^Fork 1 of 10/.test(r.count||'')&&r.line==='0 solved'&&/Fork/.test(r.card||'')&&r.back==='Back to Tactics'&&r.prevOff===true&&r.nextOff===false,'4 the set: '+[r.title,r.count,r.line,r.card,r.back].join(' | '),r);
    await play(b,SETS[0][0]);r=await st(b);say(r.line==='1 solved'&&/Solved/.test((r.head||'')+(r.bub||''))&&r.store.solved.join()===SETS[0][0]&&!r.next&&r.d3&&r.d3.puz===1,'5 solved: '+r.line+' | '+r.head+' '+r.bub,r);
    await tap(b,'pz-next');r=await st(b);say(/^Fork 2 of 10/.test(r.count||''),'6 Next: '+r.count,r);
    await b.page.evaluate(()=>document.querySelector('[data-ct="pz-reset"]').click());await b.settle(300);r=await st(b);say(/^Fork 2 of 10/.test(r.count||''),'7 Reset stays: '+r.count,r);
    await tap(b,'pz-back');r=await st(b);say(!!r.ans&&r.prac&&/1 of 13/.test(r.tcount||'')&&/correct/.test(r.ans),'8 Back: the example as he left it: '+r.tcount+' | '+r.ans,r);
    await tap(b,'tactics-practice');r=await st(b);say(/^Fork 2 of 10/.test(r.count||'')&&r.line==='1 solved','9 again: the first not solved: '+r.count,r);
    await tap(b,'pz-count');await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="pz-go-num"]');const s=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set;s.call(e,'10');e.dispatchEvent(new Event('input',{bubbles:true}));});await b.settle(200);await tap(b,'pz-go-btn');r=await st(b);say(/^Fork 10 of 10/.test(r.count||'')&&r.nextOff===true,'10 the number box: '+r.count+' next off '+r.nextOff,r);
    await b.page.evaluate(()=>history.back());await b.settle(700);r=await st(b);say(!!r.prac&&/1 of 13/.test(r.tcount||''),'11 the browser\'s Back: '+r.tcount,r);
  }catch(e){say(false,'part one stopped: '+String(e&&e.message||e).split('\n')[0]);}
  await b.close();
  const seed=(ids)=>({ct_pool:'3',ct_bril_reset_v1:'1',ct_tacsolved:'[0]','chesstrainer.progress.v1':JSON.stringify({solved:Object.fromEntries(ids.map(i=>[i,1])),streak:0,best:0,xp:0,online:0,onlineIds:{}})});
  const c=await L.launch({geo:'kunal761',name:'ts11-j2',store:seed(SETS[0].slice(0,9))});
  try{await c.open();await D.states['tactics'](c);await c.settle(500);r=await st(c);say(/2 of 13/.test(r.tcount||'')&&!r.prac,'12 with Fork ticked Tactics opens on the next: '+r.tcount+' button '+r.prac,r);
    await tapName(c,'Previous motif');await c.settle(500);r=await st(c);say(/1 of 13/.test(r.tcount||''),'13 back to Fork: '+r.tcount+' button '+r.prac+' (no room is measured here)',r);
    await tapName(c,'Show answer');await c.settle(400);r=await st(c);say(!!r.prac,'14 the answer opened on a ticked example has it: '+r.prac,r);
    await tap(c,'tactics-practice');r=await st(c);say(/^Fork 10 of 10/.test(r.count||'')&&r.line==='9 solved','15 nine solved: '+r.count+' '+r.line,r);
    await play(c,SETS[0][9]);r=await st(c);say(/^all 10 solved/.test(r.line||'')&&/All 10 forks are solved\./.test((r.head||'')+' '+(r.bub||''))&&/^Practice 10 pins/.test(r.next||''),'16 the last one: '+r.line+' | '+r.head+' '+r.bub+' | '+r.next,r);
    await tap(c,'pz-set-next');r=await st(c);say(r.title==='Pins'&&/^Pin 1 of 10/.test(r.count||'')&&!r.next,'17 the offer: '+r.title+' '+r.count,r);
    await tap(c,'pz-back');r=await st(c);say(/2 of 13/.test(r.tcount||'')&&!r.ans&&!r.prac,'18 Back: Pin, not solved yet: '+r.tcount,r);
    await tapName(c,'Previous motif');await c.settle(400);await tapName(c,'Show answer');await c.settle(400);await tap(c,'tactics-practice');r=await st(c);say(/^Fork 1 of 10/.test(r.count||'')&&/All 10 forks are solved\./.test((r.head||'')+' '+(r.bub||''))&&/^Practice 10 pins/.test(r.next||''),'19 the finished set opened again: '+r.head+' '+r.bub+' | '+r.next,r);
    await play(c,SETS[0][0]);r=await st(c);say(!r.next&&/Solved|counted/.test((r.head||'')+(r.bub||'')),'20 a puzzle of it again: '+r.head+' '+r.bub,r);
  }catch(e){say(false,'part two stopped: '+String(e&&e.message||e).split('\n')[0]);}
  await c.close();
  const all=[];SETS.forEach(a=>all.push(...a));const d=await L.launch({geo:'kunal761',name:'ts11-j3',store:Object.assign(seed(all.filter(x=>x!==SETS[12][9])),{ct_tacsolved:'[0,1,2,3,4,5,6,7,8,9,10,11,12]',ct_tacplace:'{"t":"motifs","m":12,"s":0}'})});
  try{await d.open();await D.states['tactics'](d);await d.settle(500);r=await st(d);say(/13 of 13/.test(r.tcount||''),'21 '+r.tcount,r);await tapName(d,'Show answer');await d.settle(400);await tap(d,'tactics-practice');r=await st(d);say(r.title==='Discovered attacks'&&/10 of 10/.test(r.count||''),'22 '+r.title+' '+r.count,r);
    await play(d,SETS[12][9]);r=await st(d);say(/All 10 discovered attacks are solved\. That was the last of the 13 sets\./.test((r.head||'')+' '+(r.bub||''))&&!r.next,'23 the last of all: '+r.head+' '+r.bub+' | '+r.next,r);
    const e=(d.errors||[]).length;console.log('errors',e);}catch(e){say(false,'part three stopped: '+String(e&&e.message||e).split('\n')[0]);}
  await d.close();console.log(bad?bad+' BAD':'ALL OK');process.exit(bad?1:0);
})();
