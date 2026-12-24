'use strict';
// gates/regress/463-next-stops-at-the-last-puzzle.js - NEXT GOES TO THE NEXT PUZZLE AHEAD THAT IS NOT SOLVED AND IS SWITCHED OFF ON THE LAST ONE; TACTICS AND
// STRATEGY STOP AT BOTH ENDS. TC-PZ14a..i.
//
// WHY [batch 18 #557 B8; jobs/next-stops-at-the-last-puzzle-2026-12-23, his pick A on question 259, 23 Dec 2026; the app audit's findings A4-05 and A6-08]: with
// Novice 2, 3 and 4 solved Next went from puzzle 1 to 5 and Previous then to 4; from 111 of 111 Next went round to 1 of 111 without a word (Free play the same from
// 890 of 890), and with only an earlier puzzle left it turned back to that one, while Previous on puzzle 1 is switched off (his Q27). On Tactics Previous on motif 1
// jumped to 13 and Next on 13 to 1, on Strategy 1 to 18 and back. What he agreed to: "Next opens the next puzzle ahead that is not solved; with none ahead, the next
// puzzle; on the last puzzle of a tier, and of Free play, it is switched off, as Previous is on the first. Tactics and Strategy follow the same rule: Previous
// switched off on number 1 and Next on the last".
// THE ENGINE BRANCH: every launch passes ct_pool '3'; nothing asserted depends on the engine.
// WHAT IT READS. Block 'rule': the shipped pzNextFrom, lifted out of chess.jsx by its name, over a small pack of its own (no browser). Blocks 'puzzles' and
// 'tactics': the bundle under test (CT_APP). WHICH PUZZLE IS UP IS READ OFF THE BOARD - the pieces on the 64 squares matched against the pack chess.jsx holds, one
// picture for one piece - so it is known on the screens that print no count too; where 'Puzzle N of M' is printed it must agree. Buttons are found by their
// accessible names ('Previous puzzle', 'Next motif'), never by a hook this change added (CLAUDE.md, #432). Every tap is a real pointer tap at the button's centre.
//  TC-PZ14a NODE the rule, for a tier and for Free play, over every set of solved puzzles of a pack of 12 in two tiers and every place in it: from the last puzzle nowhere;
//           else the first unsolved one ahead; else the next one; never back and never out of the tier.
//  TC-PZ14b on puzzle 1 of a tier, and of Free play, Previous is switched off: disabled, faded, and a tap on it changes nothing; Next is on.
//  TC-PZ14c with puzzles 2, 3 and 4 solved Next goes from 1 to 5, in the tier and in Free play.
//  TC-PZ14d with every puzzle ahead solved Next goes to the next one (109 to 110 to 111 with 110 and 111 solved), not back to one left behind.
//  TC-PZ14e on the last puzzle of the tier (111) and of Free play (890) Next is switched off: disabled, faded, and a tap on it changes nothing; Previous is on and goes
//           one back.
//  TC-PZ14f the switched-off Next is drawn as the switched-off Previous is: the same ink, the same fade of its arrow, the same face, the same size.
//  TC-PZ14g TACTICS and STRATEGY: on number 1 Previous is switched off and Next is on, on the last Next is switched off and Previous is on; a tap on the
//           switched-off one changes nothing; Next goes one on, Previous one back.
//  TC-PZ14h there, on a phone upright or sideways, the switched-off button is drawn as Puzzles' switched-off Previous on puzzle 1 is at the same size (ink and
//           fade). Not read on the tablet and the laptop, where Puzzles draws another pair ('< Prev', 'Next >', words and no arrow): faded is TC-PZ14g's there.
//  TC-PZ14i the board does not move and the row's boxes keep their places from the first to the last; zero app errors.
// SIZES: kunal761 (his phone), se, short375 (375x568: the row is in the top bar), w812h375 and w667h375 (a phone sideways; at 667 the two arrows are on the steps' row), w820h1180
// (a tablet upright), w1280h800 (a laptop: '< Prev' and 'Next >' beside the board).
// KNOW ITS LIMIT: tier 1 and the last tier are driven, not all eight (the rule is one function, TC-PZ14a). His fonts are not here.
// CT_G463_BLOCKS=<rule,puzzles,tactics> and CT_G463_GEOS=<a,b> narrow the run (a scoped run is never the whole gate).
// CONTROL-RECORD: 7c7b51e7 2026-12-23 total=180 red=29 scope=trial:9eef2f94ec9a how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/next-stops-at-the-last-puzzle-2026-12-23.json, break next-goes-round-from-the-last: the audit's A4-05 put back: on the last puzzle of a tier and of Free play Next is on and goes round to the first without a word - red: TC-PZ14a, TC-PZ14e, TC-PZ14f; the real code (bundle 18521767a4c2) 180 of 180 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-23 total=180 red=29 scope=trial:4bcf8cac84a4 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/next-stops-at-the-last-puzzle-2026-12-23.json, break next-turns-back-to-one-left-behind: with only solved puzzles ahead Next turns back to an unsolved one before the puzzle on screen, as it did, instead of going on to the next - red: TC-PZ14a, TC-PZ14d, TC-PZ14e, TC-PZ14f; the real code (bundle 18521767a4c2) 180 of 180 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-23 total=180 red=44 scope=trial:b0e9ec402b67 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/next-stops-at-the-last-puzzle-2026-12-23.json, break tactics-and-strategy-go-round-again: the audit's A6-08 put back: Previous on motif 1 or idea 1 goes to the last, and Next on the last to the first - red: TC-PZ14g, TC-PZ14h; the real code (bundle 18521767a4c2) 180 of 180 in the same run
const L=require('../lib');const Z=require('../drive/puzzles');const D=require('../drive/lesson');const fs=require('fs'),path=require('path');
const BLOCKS=(process.env.CT_G463_BLOCKS||'rule,puzzles,tactics').split(',');
const PG=(process.env.CT_G463_GEOS||'kunal761,se,short375,w812h375,w667h375,w820h1180,w1280h800').split(',');
const TG=(process.env.CT_G463_GEOS||'kunal761,se,w812h375,w568h320,w820h1180,w1280h800').split(',');const PHONES=['kunal761','se','w812h375','w568h320'];
const SRC=fs.readFileSync(process.env.CT_SRC||path.join(__dirname,'..','..','chess.jsx'),'utf8').split('\n');
// the pack in the order the app shows it, and its tiers: the app's own lines, run as they stand
const {PZ,PZ_TIERS}=(()=>{const a=SRC.findIndex(l=>l.startsWith('const PUZZLES=[')),b=SRC.findIndex(l=>l.startsWith('const PZ_TIERS='));return Function(SRC.slice(a,b+1).join('\n')+';return {PZ,PZ_TIERS};')();})();
const T0=PZ_TIERS[0],TL=PZ_TIERS[PZ_TIERS.length-1],M=T0.end-T0.start,N=PZ.length;
const ids=(from,to)=>PZ.slice(from,to).map(p=>p.id);

// ── reads, in the page ──
// the pieces on the 64 squares, each picture as a small number, and where the board is
const CELLS=()=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];if(!g)return null;
  const seen=new Map();const c=[...g.children].slice(0,64).map(x=>{const im=x.querySelector('img');const s=im?(im.getAttribute('src')||''):'';if(!s)return 0;if(!seen.has(s))seen.set(s,seen.size+1);return seen.get(s);});const r=g.getBoundingClientRect();
  const n=[...document.querySelectorAll('span,div')].filter(e=>{const q=e.getBoundingClientRect();return q.width>0&&q.height>0&&getComputedStyle(e).visibility!=='hidden'&&/^(Puzzle )?\d+( of |\/)\d+( ▾)?$/.test((e.textContent||'').trim());}).map(e=>(e.textContent||'').trim())[0]||null;
  return {c,at:[r.left,r.top,r.width].map(v=>Math.round(v*10)/10),count:n};};
// a button by its accessible name: is it switched off, and how is it drawn
const BTN=(name)=>{const vis=e=>{const q=e.getBoundingClientRect();return q.width>1&&q.height>1&&getComputedStyle(e).visibility!=='hidden';};
  const e=[...document.querySelectorAll('button')].filter(x=>vis(x)&&(x.getAttribute('aria-label')||'')===name).sort((a,b)=>b.getBoundingClientRect().top-a.getBoundingClientRect().top)[0];if(!e)return null;
  const q=e.getBoundingClientRect(),s=getComputedStyle(e),op=(x)=>{let o=1;for(let y=x;y&&y.nodeType===1;y=y.parentElement)o*=+getComputedStyle(y).opacity;return Math.round(o*100)/100;};
  const svg=e.querySelector('svg');const w=[...e.childNodes].concat([...e.querySelectorAll('span')]).find(x=>x.nodeType===3?/[A-Za-z]/.test(x.nodeValue):(x.children.length===0&&/[A-Za-z]/.test(x.textContent)));const we=w?(w.nodeType===3?e:w):null;
  return {off:e.disabled===true,word:w?(w.nodeType===3?w.nodeValue:w.textContent).trim():'',ink:we?getComputedStyle(we).color:null,wordFade:we?op(we):null,arrowFade:svg?op(svg):null,bg:s.backgroundColor,w:Math.round(q.width*10)/10,h:Math.round(q.height*10)/10,x:q.left+q.width/2,y:q.top+q.height/2,l:q.left,t:q.top,
    hit:(()=>{const h=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);return !!h&&(h===e||e.contains(h));})()};};
// 'Motif 3 of 13', '3 of 13' or '3/13' on the count box or the chip, by its words
const SETAT=(m)=>{const re=new RegExp('(?:^|[^\\d])(\\d+)(?: of |/)'+m+'(?!\\d)');const v=[...document.querySelectorAll('button,span,div')].filter(e=>{const q=e.getBoundingClientRect();return q.width>1&&q.height>1&&getComputedStyle(e).visibility!=='hidden'&&(e.textContent||'').length<80&&re.test(e.textContent||'');}).map(e=>+re.exec(e.textContent)[1]);return v.length?v[0]:null;};

// ── which puzzle of the pack is on the board: the pictures of the 64 squares against each position's pieces, one picture for one piece, either way up ──
const flat=(fen)=>{const o=[];for(const ch of fen.split(' ')[0].replace(/\//g,''))if(/\d/.test(ch))for(let i=0;i<+ch;i++)o.push('');else o.push(ch);return o;};
const FLAT=PZ.map(p=>flat(p.fen));
const fits=(c,f)=>{const a=new Map(),b=new Map();for(let i=0;i<64;i++){if(!c[i]!==!f[i])return false;if(!c[i])continue;if(a.has(c[i])&&a.get(c[i])!==f[i])return false;if(b.has(f[i])&&b.get(f[i])!==c[i])return false;a.set(c[i],f[i]);b.set(f[i],c[i]);}return true;};
const where=(r)=>{if(!r||!r.c||r.c.length!==64)return null;const rev=r.c.slice().reverse();const hit=[];for(let i=0;i<PZ.length;i++)if(fits(r.c,FLAT[i])||fits(rev,FLAT[i]))hit.push(i);return hit.length===1?hit[0]:(hit.length?hit:null);};
const rd=async(b)=>{const r=await b.page.evaluate(CELLS);return {i:where(r),at:r&&r.at,count:r&&r.count};};
const tapAt=async(b,q,ms)=>{if(q)await b.page.mouse.click(q.x,q.y);await b.settle(ms==null?500:ms);};
const step=async(b,name)=>{await tapAt(b,await b.page.evaluate(BTN,name));return rd(b);};
const faded=(q)=>!!q&&q.off&&q.arrowFade!=null&&q.arrowFade<=0.5||!!q&&q.off&&q.arrowFade==null&&q.wordFade<=0.5;   // the laptop's pair is words only
const look=(q)=>q&&[q.ink,q.wordFade,q.arrowFade,q.bg].join(' ');
const onlyTheirs=(r,n,m)=>r.count==null||new RegExp('^(Puzzle )?'+n+'( of |/)'+m+'\\b').test(r.count);   // where a count is printed it says the same

L.run(async()=>{
  // ════════ the rule ════════
  if(BLOCKS.includes('rule')){
    const line=SRC.find(l=>l.startsWith('function pzNextFrom('));let bad=[],n=0,err='';
    if(line){try{const P=Array.from({length:12},(_,i)=>({id:'q'+i})),TT=[{start:0,end:7},{start:7,end:12}];const f=Function('PZ','PZ_TIERS',line+';return pzNextFrom;')(P,TT);
      for(const t of [0,1,null]){const s=t==null?0:TT[t].start,e=t==null?12:TT[t].end;for(let k=0;k<4096;k++){const sv={};for(let i=0;i<12;i++)if(k>>i&1)sv['q'+i]=1;for(let i=s;i<e;i++){n++;let want=null;if(i+1<e){want=i+1;for(let j=i+1;j<e;j++)if(!sv['q'+j]){want=j;break;}}const got=f(sv,t,i);if(got!==want&&bad.length<4)bad.push({t,k,i,got,want});}}}}catch(x){err=String(x).slice(0,160);}}
    L.say(!!line&&!err&&n===98304&&bad.length===0,'TC-PZ14a NODE where Next goes, over every set of solved puzzles of a pack of 12 and every place in it ('+n+' cases, a tier and Free play): from the last nowhere, else the first unsolved one ahead, else the next'+(line?'':' (the app has no such rule)'),{err,bad});
  }
  // ════════ Puzzles ════════
  if(BLOCKS.includes('puzzles'))for(const geo of PG){const g=geo+': ';
    const b=await L.launch(L.geoOpts({geo,name:'b463-pz-'+geo,store:{ct_pool:'3'}}));await b.open();const boards=[];const keep=(r)=>{if(r&&r.at)boards.push(r.at.join(','));return r;};let e='';
    const has=async(n)=>b.page.evaluate(BTN,n);
    try{
      // 2, 3 and 4 solved: Free play from its first puzzle, then the tier from its first
      await Z.seedSolved(b,ids(1,4));await b.tile('Puzzles');await b.settle(500);await Z.tapBtn(b,/^🧩 Free play/,900);
      const f0=keep(await rd(b)),fp=await has('Previous puzzle'),fn=await has('Next puzzle');const f1=await step(b,'Previous puzzle');
      L.say(f0.i===0&&onlyTheirs(f0,1,N)&&!!fp&&fp.off&&faded(fp)&&!!fn&&!fn.off&&f1.i===0,g+'TC-PZ14b Free play, puzzle 1 of '+N+': Previous is switched off and faded and a tap on it changes nothing, Next is on',{at:f0.i,count:f0.count,prev:fp,next:fn&&{off:fn.off},after:f1.i});
      const f2=keep(await step(b,'Next puzzle'));L.say(f2.i===4&&onlyTheirs(f2,5,N),g+'TC-PZ14c Free play with 2, 3 and 4 solved: Next goes from 1 to 5 (read: '+(f2.i==null?'none':f2.i+1)+')',f2);
      await Z.seedSolved(b,ids(1,4));await Z.startTraining(b);
      const t0=keep(await rd(b)),tp=await has('Previous puzzle'),tn=await has('Next puzzle');const t1=await step(b,'Previous puzzle');
      L.say(t0.i===0&&onlyTheirs(t0,1,M)&&!!tp&&tp.off&&faded(tp)&&tp.hit&&!!tn&&!tn.off&&t1.i===0,g+'TC-PZ14b the tier, puzzle 1 of '+M+': Previous is switched off and faded and a tap on it changes nothing, Next is on',{at:t0.i,count:t0.count,prev:tp,next:tn&&{off:tn.off},after:t1.i});
      const t2=keep(await step(b,'Next puzzle'));L.say(t2.i===4&&onlyTheirs(t2,5,M),g+'TC-PZ14c the tier with 2, 3 and 4 solved: Next goes from 1 to 5 (read: '+(t2.i==null?'none':t2.i+1)+')',t2);
      const t3=await step(b,'Previous puzzle');L.say(t3.i===3,g+'TC-PZ14b on puzzle 5 Previous is on and goes one back, to 4 (read: '+(t3.i==null?'none':t3.i+1)+')',t3);
      // every puzzle of the tier solved but 109: the tier opens on it, and only solved ones are ahead
      await Z.seedSolved(b,ids(0,M-3).concat(ids(M-2,M)));await b.tile('Puzzles');await b.settle(500);await Z.tapBtn(b,/^(✓|🌱)\s*Novice/,900);
      const z0=keep(await rd(b)),z1=keep(await step(b,'Next puzzle')),z2=keep(await step(b,'Next puzzle'));
      L.say(z0.i===M-3&&z1.i===M-2&&z2.i===M-1&&onlyTheirs(z2,M,M),g+'TC-PZ14d only solved puzzles ahead: Next goes from '+(M-2)+' to '+(M-1)+' to '+M+' (read: '+[z0,z1,z2].map(x=>x.i==null?'none':x.i+1).join(', ')+')',{z0,z1,z2});
      const zn=await has('Next puzzle'),zp=await has('Previous puzzle');const z3=await step(b,'Next puzzle');if(geo==='kunal761'||geo==='w812h375')await b.shot('pz14-last-puzzle-'+geo);
      L.say(z2.i===M-1&&!!zn&&zn.off&&faded(zn)&&zn.hit&&!!zp&&!zp.off&&z3.i===M-1,g+'TC-PZ14e the tier\'s last puzzle ('+M+' of '+M+'): Next is switched off and faded, a tap on it changes nothing (read: '+(z3.i==null?'none':z3.i+1)+'), Previous is on',{next:zn,prev:zp&&{off:zp.off}});
      const z4=await step(b,'Previous puzzle');L.say(z4.i===M-2,g+'TC-PZ14e and Previous goes one back from it, to '+(M-1)+' (read: '+(z4.i==null?'none':z4.i+1)+')',z4);
      L.say(!!zn&&!!tp&&look(zn)===look(tp)&&Math.abs(zn.w-tp.w)<=1&&Math.abs(zn.h-tp.h)<=1,g+'TC-PZ14f the switched-off Next is drawn as the switched-off Previous is: '+look(zn)+' and '+look(tp),{next:zn,prev:tp});
      L.say(!!zn&&!!tn&&Math.abs(zn.l-tn.l)<=1&&Math.abs(zn.t-tn.t)<=1&&Math.abs(zn.w-tn.w)<=1,g+'TC-PZ14i Next is where it was on puzzle 1 ('+(zn&&zn.l.toFixed(1)+', '+zn.t.toFixed(1))+')',{first:tn&&[tn.l,tn.t,tn.w],last:zn&&[zn.l,zn.t,zn.w]});
      // Free play from its last puzzle: every other puzzle solved, the last tier opens on it, and Free play stays on the puzzle that is up
      await Z.setStore(b,{[Z.PZKEY]:{solved:Object.fromEntries(ids(0,N-1).map(id=>[id,1])),streak:0,best:0,xp:0,online:0,onlineIds:{}},[Z.PZUKEY]:'1'});await b.home();await b.tile('Puzzles');await b.settle(600);
      await Z.tapBtn(b,new RegExp(TL.name),900);const l0=keep(await rd(b));
      await b.page.evaluate(()=>{});await Z.tapAria(b,'Back to Journey',700).catch(()=>Z.tapBtn(b,/Journey/,700));await Z.tapBtn(b,/^🧩 Free play/,900);
      const l1=keep(await rd(b)),ln=await has('Next puzzle'),lp=await has('Previous puzzle');const l2=await step(b,'Next puzzle');
      L.say(l0.i===N-1&&l1.i===N-1&&onlyTheirs(l1,N,N)&&!!ln&&ln.off&&faded(ln)&&!!lp&&!lp.off&&l2.i===N-1,g+'TC-PZ14e Free play\'s last puzzle ('+N+' of '+N+'): Next is switched off and faded, a tap on it changes nothing (read: '+(l2.i==null?'none':l2.i+1)+'), Previous is on',{tier:l0.i,free:l1.i,count:l1.count,next:ln});
    }catch(x){e=String(x&&x.message||x).split('\n')[0].slice(0,200);}
    L.say(!e,g+'TC-PZ14 the walk over Puzzles reached its end'+(e?' ('+e+')':''),e);
    L.say(boards.length>=8&&new Set(boards).size===1,g+'TC-PZ14i the board is where it was on all '+boards.length+' puzzles read',[...new Set(boards)]);
    L.say(b.errs.length===0,g+'TC-PZ14i zero app errors (Puzzles)',b.errs.slice(0,3));await b.close();
  }
  // ════════ Tactics and Strategy ════════
  if(BLOCKS.includes('tactics'))for(const geo of TG){const g=geo+': ';
    const b=await L.launch(L.geoOpts({geo,name:'b463-tac-'+geo,store:{ct_pool:'3'}}));await b.open();let e='';const has=async(n)=>b.page.evaluate(BTN,n);const cells=async()=>{const r=await b.page.evaluate(CELLS);return r&&r.at.join(',');};
    try{
      await Z.states['train-first'](b);const ref=await has('Previous puzzle');   // the look Puzzles gives Previous on puzzle 1, at this size
      await D.states['tactics'](b);await b.settle(500);
      for(const [set,w,m] of [['Tactics','motif',13],['Strategy','idea',18]]){
        if(set==='Strategy'){await b.tapText(/^Strategy$/);await b.settle(600);}
        const at=async()=>b.page.evaluate(SETAT,m);const P='Previous '+w,X='Next '+w;const bd=new Set();
        const a0=await at(),p0=await has(P),n0=await has(X);bd.add(await cells());await tapAt(b,p0,400);const a1=await at();if(geo==='kunal761')await b.shot('pz14-'+set.toLowerCase()+'-first-'+geo);
        L.say(a0===1&&!!p0&&p0.off&&faded(p0)&&!!n0&&!n0.off&&a1===1,g+'TC-PZ14g '+set+', '+w+' 1 of '+m+': Previous is switched off and faded, a tap on it changes nothing (read: '+a1+'), Next is on',{at:a0,prev:p0,next:n0&&{off:n0.off}});
        await tapAt(b,n0,350);const a2=await at();await tapAt(b,await has(P),350);const a3=await at();
        L.say(a2===2&&a3===1,g+'TC-PZ14g '+set+': Next goes to '+w+' 2 and Previous back to 1 (read: '+a2+', '+a3+')',{a2,a3});
        for(let i=1;i<m;i++){await tapAt(b,await has(X),160);bd.add(await cells());}await b.settle(300);
        const z0=await at(),zn=await has(X),zp=await has(P);await tapAt(b,zn,400);const z1=await at();if(geo==='kunal761')await b.shot('pz14-'+set.toLowerCase()+'-last-'+geo);
        L.say(z0===m&&!!zn&&zn.off&&faded(zn)&&!!zp&&!zp.off&&z1===m,g+'TC-PZ14g '+set+', '+w+' '+m+' of '+m+': Next is switched off and faded, a tap on it changes nothing (read: '+z1+'), Previous is on',{at:z0,next:zn,prev:zp&&{off:zp.off}});
        await tapAt(b,zp,350);const z2=await at();L.say(z2===m-1,g+'TC-PZ14g '+set+': Previous goes one back from the last, to '+(m-1)+' (read: '+z2+')',{z2});
        if(PHONES.includes(geo))L.say(!!p0&&!!zn&&!!ref&&ref.off&&p0.arrowFade!=null&&p0.ink===ref.ink&&p0.arrowFade===ref.arrowFade&&p0.wordFade===ref.wordFade&&zn.ink===p0.ink&&zn.arrowFade===p0.arrowFade,g+'TC-PZ14h '+set+': switched off they are drawn as Previous is on puzzle 1 of Puzzles at this size: ink '+(p0&&p0.ink)+', word '+(p0&&p0.wordFade)+', arrow '+(p0&&p0.arrowFade)+' (Puzzles: '+(ref&&[ref.ink,ref.wordFade,ref.arrowFade].join(', '))+')',{prev:p0,next:zn,ref});
        L.say(!!n0&&!!zn&&Math.abs(zn.l-n0.l)<=1&&Math.abs(zn.t-n0.t)<=1&&bd.size===1,g+'TC-PZ14i '+set+': the board and the row are where they were on number 1 all the way to '+m,{boards:[...bd],next:n0&&zn&&[n0.l,n0.t,zn.l,zn.t]});
      }
    }catch(x){e=String(x&&x.message||x).split('\n')[0].slice(0,200);}
    L.say(!e,g+'TC-PZ14 the walk over Tactics and Strategy reached its end'+(e?' ('+e+')':''),e);
    L.say(b.errs.length===0,g+'TC-PZ14i zero app errors (Tactics and Strategy)',b.errs.slice(0,3));await b.close();
  }
},'463-next-stops-at-the-last-puzzle');
