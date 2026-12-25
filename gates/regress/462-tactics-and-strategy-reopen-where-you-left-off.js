'use strict';
// gates/regress/462-tactics-and-strategy-reopen-where-you-left-off.js - TACTICS AND STRATEGY OPEN WHERE HE LEFT OFF: THE LAST MOTIF, THE LAST IDEA, ON THE TAB HE WAS ON, AFTER BACK AND
// AFTER THE APP IS CLOSED; A MOTIF ALREADY SOLVED GIVES WAY TO THE NEXT ONE THAT IS NOT. TC-TS7a..j.
//
// WHY [batch 18 #557 B14; jobs/tactics-and-strategy-reopen-where-you-left-off-2026-12-23 (TS7), idea 5 of his 7, Wed 23 Dec 2026; the app audit's A6-12]: "It opens on Motif 1 of 13 and
// Idea 1 of 18 every time; only the solved ticks are kept. On Strategy, which has no list, getting back to idea 12 is 11 taps." The job: "Both remember the last motif and the last idea on
// the phone and reopen there. If that motif is already solved, Tactics opens the next unsolved one." Its close: "A gate leaves on motif 12 and idea 3, comes back through Discover and
// after a reload, and finds them, and the next unsolved motif when 12 is solved." The lead: "Only his own leaving counts: a gallery card or a link that opens a motif does not move his place."
// THE ENGINE BRANCH: no engine runs on this page; every launch passes ct_pool '3' and nothing asserted depends on an engine's answer.
// HOW IT FINDS THINGS (#432: never by a hook this change adds): the place is read as he reads it - which of the two chips Tactics and Strategy is pressed, and the count's own name ('Motif 12 of
// 13, Decoy: choose a motif', 'Idea 3 of 18, ...: choose an idea'); every control is tapped by its name; the page is left with Back and opened again from Discover's own tile, and the reload is a real one
// (a new page on the same storage). The 13 motifs' squares are read out of the bundle under test, so the solve is his own move on the board. One line reads the store by its key, to hold
// what a gallery card must not write (TC-TS7i); that key is this change's own, so the same line is also read on the screen (TC-TS7h).
// WHAT IT ASSERTS, at 375x761 with his insets, at 320x568 and sideways at 812x375 with the real insets:
//  TC-TS7a PRECONDITION on an empty phone the page opens on Tactics, motif 1 of 13, and Strategy is on idea 1 of 18; motif 12 is chosen from the list and idea 3 by two taps on Next.
//  TC-TS7b left on Strategy with Back and opened again from Discover: Strategy, idea 3 - and one tap on Tactics finds motif 12.
//  TC-TS7c the same after the app is closed and opened (a reload).
//  TC-TS7d left on the Tactics tab it opens on the Tactics tab, motif 12, a fresh card (no answer up, Hint live), and Strategy is still on idea 3.
//  TC-TS7e motif 12 solved by its own move, left and opened again: motif 13, the next one that is not solved; and with 13 solved too: motif 1, round to the start.
//  TC-TS7f the ticks are untouched by all of it: the list shows 12 and 13 solved and no other.
//  TC-TS7g with every motif solved it opens on the one he left on.
//  TC-TS7h a gallery card that opens the page, steps on and changes the tab (TAC) opens it on motif 1 and idea 1, as its captions say, and his place is where it was after it.
//  TC-TS7i ... and the card wrote nothing over the kept place while it ran.
//  TC-TS7j a kept place that does not read, or is past the end, opens motif 1 and idea 1 with no error. TC-TS7k zero app errors.
// CT_G462_GEOS=kunal761,se,side-ins and CT_G462_BLOCKS=place,solved,gallery,broken narrow a run (a subset is never the whole gate); CT_G462_SHOTS=<dir> also writes a picture of each place.
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=4 red=1 scope=trial:23dbaf915e67 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/tactics-and-strategy-reopen-where-you-left-off-2026-12-23--a-gallery-card.json, break a-gallery-card-moves-his-place: the page does not know a card opened it: it opens where he left off, the card's captions are wrong, and the card's own steps write over his place - red: TC-TS7h; the real code (bundle e8c6dd7177c9) 4 of 4 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=31 red=21 scope=trial:5c60b7dc2771 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/tactics-and-strategy-reopen-where-you-left-off-2026-12-23.json, break the-place-is-not-kept: the tree before: nothing is kept, so the page opens on motif 1 and idea 1 after Back and after a reload - red: TC-TS7b, TC-TS7c, TC-TS7d, TC-TS7e, TC-TS7f, TC-TS7g; the real code (bundle eba1c5bfcaa4) 31 of 31 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=31 red=9 scope=trial:6ae61571484d how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/tactics-and-strategy-reopen-where-you-left-off-2026-12-23.json, break a-solved-motif-opens-again: the page opens on the motif he left on even when it is solved, instead of the next one that is not - red: TC-TS7e, TC-TS7f; the real code (bundle eba1c5bfcaa4) 31 of 31 in the same run
const L=require('../lib');const D=require('../drive/lesson');const fs=require('fs');
const {tapName,shots,launch,foldLesson}=require('../drive/bubble');
const INS='0,21,47,47';
const ALLG=[{k:'kunal761',geo:'kunal761'},{k:'se',geo:'se'},{k:'side-ins',geo:'w812h375',ins:INS,side:true}];
const ONLYG=(process.env.CT_G462_GEOS||'').split(',').filter(Boolean),ONLYB=(process.env.CT_G462_BLOCKS||'').split(',').filter(Boolean);
const shot=shots(process.env.CT_G462_SHOTS||'');const KEY='ct_tacplace';
const APP=process.env.CT_APP||require('path').join(__dirname,'..','..','app.js');
const ROWS=(()=>{const src=fs.readFileSync(APP,'utf8');const o=[...src.matchAll(/\{motif:("(?:[^"\\]|\\.)*"),level:"[^"]*",fen:"[^"]*",from:("[^"]*"),to:("[^"]*"),san:("[^"]*")/g)].map(m=>({motif:JSON.parse(m[1]),from:JSON.parse(m[2]),to:JSON.parse(m[3]),san:JSON.parse(m[4]),at:m.index}));
  /* a card that plays its win out (TS6, the same batch) has a follow-up: the second move is his too, after Black's reply */
  o.forEach((r,i)=>{const t=/then:\{from:"([a-h][1-8])",to:"([a-h][1-8])",san:"([^"]*)"/.exec(src.slice(r.at,i+1<o.length?o[i+1].at:r.at+3000));if(t)r.then={from:t[1],to:t[2],san:t[3]};});return o;})();
/* the place, as the screen says it: the pressed chip of the two, and the count's name */
const PLACE=()=>{const sh=e=>{const q=e.getBoundingClientRect();if(!(q.width>1&&q.height>1))return false;for(let x=e;x&&x.nodeType===1;x=x.parentElement){const cs=getComputedStyle(x);if(cs.visibility==='hidden'||cs.display==='none'||+cs.opacity<0.05)return false;}return true;};
  const all=[...document.querySelectorAll('button,[aria-label]')].filter(sh);const chip=(t)=>all.find(e=>e.tagName==='BUTTON'&&(e.textContent||'').trim()===t&&e.hasAttribute('aria-pressed'));
  const t=chip('Tactics'),s=chip('Strategy');let n=null,m=null,name='';for(const e of all){const a=/^(Motif|Idea) (\d+) of (\d+), (.*?)(: choose an? [a-z]+)?$/.exec(e.getAttribute('aria-label')||'');if(a){n=a[1];m=[+a[2],+a[3]];name=a[4];break;}}
  const hint=all.find(e=>e.getAttribute('aria-label')==='Hint');const say=[...document.querySelectorAll('[role=dialog]')].filter(sh).map(e=>(e.textContent||'').replace(/\s+/g,' ').trim().slice(0,60));
  return {tab:t&&t.getAttribute('aria-pressed')==='true'?'Tactics':s&&s.getAttribute('aria-pressed')==='true'?'Strategy':null,kind:n,n:m&&m[0],of:m&&m[1],name,hint:hint?!hint.disabled:null,say};};
const at=(p,tab,n)=>!!p&&p.tab===tab&&p.kind===(tab==='Tactics'?'Motif':'Idea')&&p.n===n&&p.of===(tab==='Tactics'?13:18);
const txt=(p)=>p?((p.tab||'neither tab')+', '+(p.kind?(p.kind+' '+p.n+' of '+p.of+(p.name?' ('+p.name+')':'')):'no count')):'not read';
/* leave with the page's own Back, then open it again as he does: Discover's tile */
const back=async(b)=>{const ok=await tapName(b,'Back');await b.settle(500);return ok;};
/* RE-KEYED batch 18 TS9 (jobs/a-strategy-lesson-opens-whole-in-the-white-bubble-2026-12-23, his pick A on question 273): on Strategy the lesson stands open in the white bubble over the card, tabs
   and all, as his picture draws it, so he folds it with its x and then taps Tactics; it read the Tactics tab tapped at once */
const toTactics=async(b)=>{await foldLesson(b);return tapName(b,'Tactics');};
const reopen=async(b)=>{await b.tapText(/^Tactics( & strategy)?$/,{wait:700});await b.settle(700);};
const pickMotif=async(b,k)=>{const p=await b.page.evaluate(()=>{const e=[...document.querySelectorAll('button')].find(x=>/: choose a motif$/.test(x.getAttribute('aria-label')||''));if(!e)return null;const q=e.getBoundingClientRect();return [q.left+q.width/2,q.top+q.height/2];});if(!p)return false;
  await b.page.mouse.click(p[0],p[1]);await b.settle(400);const r=await b.page.evaluate((n)=>{const s=[...document.querySelectorAll('[role=dialog]')].find(x=>x.getAttribute('aria-label')==='Choose a motif');if(!s)return null;const rows=[...s.querySelectorAll('button')].filter(x=>x.getBoundingClientRect().height>=40&&/[A-Za-z]{3}/.test(x.textContent||''));const e=rows[n-1];if(!e)return null;e.scrollIntoView({block:'center'});const q=e.getBoundingClientRect();return [q.left+q.width/2,q.top+q.height/2,rows.length];},k);
  if(!r)return false;await b.page.mouse.click(r[0],r[1]);await b.settle(500);return true;};
/* the list's ticks: the numbers of the rows drawn as solved, by the tick each carries */
const ticks=async(b)=>{const p=await b.page.evaluate(()=>{const e=[...document.querySelectorAll('button')].find(x=>/: choose a motif$/.test(x.getAttribute('aria-label')||''));if(!e)return null;const q=e.getBoundingClientRect();return [q.left+q.width/2,q.top+q.height/2];});if(!p)return null;await b.page.mouse.click(p[0],p[1]);await b.settle(400);
  const r=await b.page.evaluate(()=>{const s=[...document.querySelectorAll('[role=dialog]')].find(x=>x.getAttribute('aria-label')==='Choose a motif');if(!s)return null;return [...s.querySelectorAll('button')].filter(x=>x.getBoundingClientRect().height>=40&&/[A-Za-z]{3}/.test(x.textContent||'')).map((x,i)=>/[\u2713\u2714]/.test(x.textContent||'')?i+1:0).filter(Boolean);});
  await b.page.keyboard.press('Escape').catch(()=>{});await b.page.evaluate(()=>{const s=[...document.querySelectorAll('[role=dialog]')].find(x=>x.getAttribute('aria-label')==='Choose a motif');if(s&&s.parentElement)s.parentElement.click();});await b.settle(300);return r;};
const key=async(b,i)=>{const R=ROWS[i-1];await b.move(R.from,R.to,700);await b.settle(500);if(R.then){await b.settle(300);await b.move(R.then.from,R.then.to,700);await b.settle(400);}};

const place=async(G,P)=>{const b=await launch(G,'g462-place-'+G.k);let err=null;const r={};
  try{await b.open();await D.states['tactics'](b);await b.settle(700);r.p0=await b.page.evaluate(PLACE);await tapName(b,'Strategy');r.s0=await b.page.evaluate(PLACE);await toTactics(b);
    r.picked=await pickMotif(b,12);r.p1=await b.page.evaluate(PLACE);await tapName(b,'Strategy');await tapName(b,'Next idea');await tapName(b,'Next idea');r.s1=await b.page.evaluate(PLACE);await shot(b,G.k+'-1-left-on-idea-3');
    await back(b);r.away=await b.page.evaluate(PLACE);await shot(b,G.k+'-2-discover');await reopen(b);r.s2=await b.page.evaluate(PLACE);await shot(b,G.k+'-3-opened-again');await toTactics(b);r.p2=await b.page.evaluate(PLACE);await shot(b,G.k+'-4-motif-12');
    await tapName(b,'Strategy');await b.open();await D.states['tactics'](b);await b.settle(700);r.s3=await b.page.evaluate(PLACE);await toTactics(b);r.p3=await b.page.evaluate(PLACE);
    await back(b);await reopen(b);r.p4=await b.page.evaluate(PLACE);await tapName(b,'Strategy');r.s4=await b.page.evaluate(PLACE);
  }catch(e){err=String(e&&e.message||e).split('\n')[0].slice(0,200);}
  L.say(!err&&ROWS.length===13&&at(r.p0,'Tactics',1)&&at(r.s0,'Strategy',1)&&r.picked===true&&at(r.p1,'Tactics',12)&&at(r.s1,'Strategy',3)&&!!r.away&&!r.away.kind,P+'TC-TS7a PRECONDITION on an empty phone the page opens at '+txt(r.p0)+' and '+txt(r.s0)+'; he goes to '+txt(r.p1)+' and '+txt(r.s1)+', and Back leaves the page'+(err?' ('+err+')':''),r);
  L.say(at(r.s2,'Strategy',3)&&at(r.p2,'Tactics',12),P+'TC-TS7b opened again from Discover it is where he left it: '+txt(r.s2)+', and on the other tab '+txt(r.p2),{s:r.s2,p:r.p2});
  L.say(at(r.s3,'Strategy',3)&&at(r.p3,'Tactics',12),P+'TC-TS7c and after the app is closed and opened: '+txt(r.s3)+', and on the other tab '+txt(r.p3),{s:r.s3,p:r.p3});
  L.say(at(r.p4,'Tactics',12)&&r.p4.hint===true&&r.p4.say.length===0&&at(r.s4,'Strategy',3),P+'TC-TS7d left on Tactics it opens on Tactics: '+txt(r.p4)+', a fresh card ('+(r.p4?(r.p4.hint?'Hint live':'Hint NOT live')+', '+(r.p4.say.length?'SAYING "'+r.p4.say[0]+'"':'nothing said'):'not read')+'), and '+txt(r.s4),{p:r.p4,s:r.s4});
  L.say(b.errs.length===0,P+'TC-TS7k zero app errors',b.errs.slice(0,3));await b.close();};

const solved=async(G,P)=>{const b=await launch(G,'g462-solved-'+G.k);let err=null;const r={};
  try{await b.open();await D.states['tactics'](b);await b.settle(700);r.picked=await pickMotif(b,12);await key(b,12);r.p1=await b.page.evaluate(PLACE);await shot(b,G.k+'-5-motif-12-solved');await back(b);await reopen(b);r.p2=await b.page.evaluate(PLACE);await shot(b,G.k+'-6-opens-on-13');
    await key(b,13);r.p3=await b.page.evaluate(PLACE);await b.open();await D.states['tactics'](b);await b.settle(700);r.p4=await b.page.evaluate(PLACE);r.t=await ticks(b);
  }catch(e){err=String(e&&e.message||e).split('\n')[0].slice(0,200);}
  const done=(p,k)=>!!p&&p.hint===false&&p.say.some(s=>s.startsWith('✓ '+(ROWS[k-1].then||ROWS[k-1]).san));
  L.say(!err&&r.picked===true&&at(r.p1,'Tactics',12)&&done(r.p1,12)&&at(r.p2,'Tactics',13)&&r.p2.hint===true,P+'TC-TS7e motif 12 solved ('+((r.p1&&r.p1.say[0])||'nothing said')+'), left and opened again: '+txt(r.p2)+', the next one not solved'+(err?' ('+err+')':''),r);
  L.say(!err&&done(r.p3,13)&&at(r.p4,'Tactics',1)&&r.p4.hint===true,P+'TC-TS7e and with 13 solved too, after a reload: '+txt(r.p4)+', round to the start',{p3:r.p3,p4:r.p4});
  L.say(JSON.stringify(r.t)==='[12,13]',P+'TC-TS7f the list ticks 12 and 13 and no other: '+JSON.stringify(r.t),{t:r.t});
  try{await b.page.evaluate(()=>{localStorage.setItem('ct_tacsolved',JSON.stringify([0,1,2,3,4,5,6,7,8,9,10,11,12]));});await b.open();await D.states['tactics'](b);await b.settle(700);r.picked2=await pickMotif(b,5);await back(b);await reopen(b);r.p5=await b.page.evaluate(PLACE);}catch(e){err=String(e&&e.message||e).split('\n')[0].slice(0,200);}
  L.say(r.picked2===true&&at(r.p5,'Tactics',5),P+'TC-TS7g with every motif solved it opens on the one he left on: '+txt(r.p5)+(err?' ('+err+')':''),r.p5);
  L.say(b.errs.length===0,P+'TC-TS7k zero app errors',b.errs.slice(0,3));await b.close();};

/* the card is run as he runs it, by its own button in the gallery. RE-KEYED batch 18 QA47: the gallery's cards play on an example copy of the store, and a recording ends by loading
   the page again in the gallery. The card opens Tactics on its first motif, goes to the second, leaves and comes back to it (his place, on the copy), then shows Strategy. His own place is
   read through the browser's own function, taken before the app loads, so what is read is his store and not the copy. ct_galx runs the holds four times faster; ct_pool as everywhere. */
const gallery=async(G,P)=>{const b=await launch(G,'g462-gallery-'+G.k,{ct_galx:'4'});await b.ctx.addInitScript(()=>{window.__natGet=Storage.prototype.getItem;});let err=null;const r={seen:[],kept:[],copy:0,ended:false};
  const his=()=>b.page.evaluate((k)=>({v:window.__natGet.call(localStorage,k),copy:Storage.prototype.getItem!==window.__natGet,back:!!document.querySelector('[data-ct="gallery-panel"]')}),KEY).catch(()=>null);
  try{await b.open();await D.states['tactics'](b);await b.settle(700);r.picked=await pickMotif(b,12);await tapName(b,'Strategy');await tapName(b,'Next idea');await tapName(b,'Next idea');r.k0=(await his()).v;await back(b);
    await b.card('TAC',300);const t0=Date.now();while(Date.now()-t0<90000&&!r.ended){const p=await b.page.evaluate(PLACE).catch(()=>null);const k=await his();if(k&&k.copy)r.copy++;if(p&&p.kind){const s=p.tab+' '+p.n;if(r.seen[r.seen.length-1]!==s)r.seen.push(s);}
      if(k&&k.v!==r.kept[r.kept.length-1])r.kept.push(k.v);if(k&&r.copy>0&&!k.copy&&k.back)r.ended=true;await b.page.waitForTimeout(150);}
    await shot(b,G.k+'-7-after-the-card');await b.open();await D.states['tactics'](b);await b.settle(700);r.s1=await b.page.evaluate(PLACE);await toTactics(b);r.p1=await b.page.evaluate(PLACE);
  }catch(e){err=String(e&&e.message||e).split('\n')[0].slice(0,200);}
  L.say(!err&&r.picked===true&&r.copy>0&&r.ended&&r.seen.join(', ')==='Tactics 1, Tactics 2, Strategy 1, Strategy 3, Strategy 11'/* TS13 and TS14: the card also plays the open file and the doubled pawns, on the copy */&&at(r.s1,'Strategy',3)&&at(r.p1,'Tactics',12),P+'TC-TS7h the gallery\'s Tactics card opened the page on '+(r.seen.join(', ')||'NOTHING')+'; his place after it: '+txt(r.s1)+', '+txt(r.p1)+(err?' ('+err+')':''),r);
  L.say(!!r.k0&&r.kept.length===1&&r.kept[0]===r.k0,P+'TC-TS7i and nothing was written over the kept place while the card ran ('+JSON.stringify(r.kept)+')',{k0:r.k0,kept:r.kept});
  L.say(b.errs.length===0,P+'TC-TS7k zero app errors',b.errs.slice(0,3));await b.close();};

const broken=async(G,P)=>{const out=[];let errs=[];
  for(const v of ['not json','{"t":"motifs","m":99,"s":-4}','[]','{"t":"strategy","m":"3","s":2.5}','null']){const b=await launch(G,'g462-broken-'+G.k,{});let p=null,s=null;try{await b.open();await b.page.evaluate(([k,x])=>localStorage.setItem(k,x),[KEY,v]);await b.open();await D.states['tactics'](b);await b.settle(600);const q=await b.page.evaluate(PLACE);if(q.tab==='Strategy'){s=q;await toTactics(b);p=await b.page.evaluate(PLACE);}else{p=q;await tapName(b,'Strategy');s=await b.page.evaluate(PLACE);}}catch(e){errs.push(String(e).slice(0,120));}
    out.push({v,p:txt(p),s:txt(s),ok:at(p,'Tactics',1)&&at(s,'Strategy',1)});errs=errs.concat(b.errs);await b.close();}
  L.say(out.length===5&&out.every(x=>x.ok),P+'TC-TS7j a kept place that does not read, or is past the end, opens motif 1 and idea 1: '+out.filter(x=>x.ok).length+' of '+out.length+(out.some(x=>!x.ok)?'; NOT '+out.filter(x=>!x.ok).map(x=>x.v+' -> '+x.p+' / '+x.s).join(' ; '):''),out);
  L.say(errs.length===0,P+'TC-TS7k zero app errors',errs.slice(0,3));};

L.run(async()=>{
  for(const G of ALLG){if(ONLYG.length&&!ONLYG.includes(G.k))continue;const on=(k)=>!ONLYB.length||ONLYB.includes(k);const P=G.k+': ';
    if(on('place'))await place(G,P);
    if(on('solved'))await solved(G,P);
    if(on('gallery')&&G.k==='kunal761')await gallery(G,P);
    if(on('broken')&&G.k==='kunal761')await broken(G,P);
  }
},'462-tactics-and-strategy-reopen-where-you-left-off');
