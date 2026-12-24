// regress/12-hint.js  (port of gallery372.js / hintcap372.js, the live-app half)  A-06 / Z-01: a puzzle hint takes
// CONTROL-RECORD: ea49ec3 2026-11-03 total=28 red=3 scope=trial:ac743b970f97 how=#547 control run j12nc: a bundle whose hint header shows another puzzle's hint - 'hint header shows THIS puzzle's hint' red at 390, kunal and se [#547 close-out, ratchet]
// CONTROL-RECORD: 8c9a628 2026-11-05 total=28 red=3 scope=trial:9fd16ca819b5 how=#548 control for item (84): the same 110vh relative child under a zero-height box - 'no scroll with the hint' red
// CONTROL-RECORD: 729b4d4 2026-11-06 total=28 red=3 scope=trial:617a56a8cb4f how=#549 control for item (76), the new Puzzles route: a bundle whose 💡 Hint button sets another puzzle's mate-in-3 hint - 'hint header shows THIS puzzle's hint' red at kunal, 390 and se; and a bundle with the A-06 gallery card deleted (trial:532619211a94) is 28/0 on this route where the old b.card route threw on the missing card (1 pass, 1 fail) [#549 item (76)]
// CONTROL-RECORD: 7c32cc7 2026-11-11 total=34 red=1 scope=trial:c025f21705d7 how=#550 item (139): c139, the hint header's font at 320 wide raised 11 -> 14px - TC-PZ-04's corpus line red at se (12 of 27 hints need 4 lines) while the old 'hint text not clipped' stays green; good trial 4fe71d55db29 34/0
// CONTROL-RECORD: e83c0d1 2026-11-12 total=34 red=1 scope=trial:0b494f6c50db how=#550 a42 re-key (se 277 -> 320): t140, the tree before the short-phone overlays - the se board reads 277 against the new 320 pin; on t142 4e6cd77c 34/0
// CONTROL-RECORD: faa82a9 2026-11-13 total=58 red=1 scope=trial:669f10d33d96 how=#550 job gate-12-clipping-assertion-cannot-fail-while-the-clamp-is-what-cuts (whatIsLeft, all supported widths): the hint header's font at 341..369 wide raised 12 -> 16px - the corpus line red at w360 only (13 of 33 hints need 4 lines), a width the three-geometry loop never visited; on 342f7329901b 58/0
// CONTROL-RECORD: 63f941c 2026-11-13 total=76 red=12 scope=trial:7a088dc57ab5 how=#550 job gate-12-clipping-assertion-cannot-fail-while-the-clamp-is-what-cuts (its own fix: assert WHICH thing cuts, the clamp or the box edge): both pz-hint-head spans given minHeight 4.6em, a box taller than the 3 lines its clamp draws (#396's shape - the over-long input paints 4.09 lines into the slack) - TC-PZ-04b red at all nine geometries (34 of 34 inputs at kunal) plus 'board unmoved by the hint' at kunal, 390 and se; the old 'hint text not clipped' (scrollHeight) stays GREEN at every geometry
// CONTROL-RECORD: 63f941c 2026-11-13 total=76 red=9 scope=trial:305fa25fbf7a how=#550 same job: both pz-hint-head spans given maxHeight 2.3em, a box SHORTER than the clamp's lines, so the box edge cuts the third line with no ellipsis - TC-PZ-04b red at all nine geometries (16 of 34 at kunal, the over-long one drawing 2.08 lines) and nothing else; the old 'hint text not clipped' stays GREEN on the shipped first-puzzle hint; on the tip trial 77ffccc15668 76/0
// CONTROL-RECORD: 6bc9f079 2026-12-08 total=94 red=4 scope=trial:0c2841ff2b8f how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/gate-12-clipping-assertion-cannot-fail-while-the-clamp-is-what-cuts-2026-09-30.json, run at base 3bd69f73; the real tree bundle acac6ddf1e5f passed every checked line): break the-long-curated-hints-come-back, the ten curated hints are back to their long wording, so with the motif and level prefix they need 4 or 5 lines on the short phones and the clamp cuts them - the job's defect - red: TC-PZ-04c
// CONTROL-RECORD: 6bc9f079 2026-12-08 total=94 red=1 scope=trial:f468c32cc21f how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/gate-12-clipping-assertion-cannot-fail-while-the-clamp-is-what-cuts-2026-09-30.json, run at base 3bd69f73; the real tree bundle acac6ddf1e5f passed every checked line): break the-long-trade-hint-comes-back, the position-read trade hint is back to its long wording, so generated puzzle g6 needs 4 lines at 320 - red: TC-PZ-04c
// CONTROL-RECORD: 6bc9f079 2026-12-08 total=94 red=1 scope=trial:97e36436ca3a how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/gate-12-clipping-assertion-cannot-fail-while-the-clamp-is-what-cuts-2026-09-30.json, run at base 3bd69f73; the real tree bundle acac6ddf1e5f passed every checked line): break the-320-hint-font-grows-to-12, the hint header's font at 320 wide grows from 11 to 12px, so hints that fit at 11 need a fourth line - red: TC-PZ-04c
// CONTROL-RECORD: 4b093cca 2026-12-14 total=102 red=2 scope=trial:c1776ff22ad6 how=batch 17 B4 QA10 (jobs/harness-names-three-of-seven-geometries, the sideways hint header): the sideways pz-hint-head font 13 -> 16 (chess.jsx, fontSize:(vp.h<400?16:13)) - red: TC-PZ-04d at w761h375 (47 of 890 need 3 lines) and w844h390 (5 need 3); the head trial e2c4137dc934 102/0
// CONTROL-RECORD: 72d41bdd 2026-12-15 total=41 red=2 scope=env:CT_G12_MORE_ONLY=1 how=batch 17 B4 QA10 last part (Desk 197 B), THE MORE TAP ABSENT: the run head 1d6f8458's chess.jsx built as trial c63d3435b6d1 (no more tap) - TC-PZ-04e 'more is drawn exactly when the rendered header is cut' red for PZ[95] at w667h375 and w568h320 (cut true, more absent); the fix trial 6b4286d36c3b 59/0
// CONTROL-RECORD: 72d41bdd 2026-12-15 total=113 red=6 scope=env:CT_G12_MORE_ONLY=1 how=batch 17 B4 QA10 last part, THE MORE TAP ON AN UNCUT HINT: the fix with its cut test removed (pzMoreCut = the header exists, not scrollHeight > clientHeight + 1), trial dcc7190fc59f - TC-PZ-04e 'more is drawn exactly when the rendered header is cut' red for PZ[0] at all four sizes and PZ[95] at w761h375 and w844h390 (cut false, more drawn)
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=130 red=7 scope=trial:fec5137a4a1a how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/gate-12-clipping-assertion-cannot-fail-while-the-clamp-is-what-cuts-2026-09-30.json, break a-long-hint-stops-mid-line: an over-long hint is cut at the bubble's room, through a line, instead of after a whole one - red: TC-PZ-04b; the real code (bundle 2126a7e80842) 130 of 130 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=130 red=15 scope=trial:8de6e111db94 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/gate-12-clipping-assertion-cannot-fail-while-the-clamp-is-what-cuts-2026-09-30.json, break the-hints-type-grows: the bubble's words are set at 24 on 34, so hints that were whole at his size need more lines than the bubble's room - red: TC-PZ-04b, TC-PZ-04c, TC-PZ-04d, TC-PZ-04e; the real code (bundle 2126a7e80842) 130 of 130 in the same run
// RE-KEYED [batch 18 PZ13, his pick A on question 258, 10:12am ET Wed 23 Dec 2026; jobs/a-puzzle-hint-opens-in-the-white-bubble-2026-12-23]: THE HINT IS IN THE WHITE BUBBLE JUST ABOVE
// THE BOARD, upright and sideways, and no longer in the header row (upright) or the two-line header (sideways). So the box every hint is set into is the bubble's own: it grows with its
// words up to the top row's foot, has NO line clamp and no more tap, and where the words are longer than the room it shows whole lines, fades the last and scrolls to the rest. What each
// block asked is asked of that box: TC-PZ-04c every hint as displayed is whole in the bubble with nothing to scroll wherever the room holds it (every size of 700 tall and over, and every
// sideways size), and on a short upright phone the count that scrolls is printed and the scroll is proved; TC-PZ-04b what cuts: an over-long hint set into the real bubble leaves whole
// lines at rest, under a fade, and its last word is reached by scrolling; TC-PZ-04d and e sideways, all four sizes: every hint whole (177 of 890 at 667x375 and 302 at 568x320 needed the
// more tap before), the board still, the x closing it. The records above are the header's.
// the header row and never moves the board. The Puzzles route enters the first puzzle (PZ[0]) and the gate taps 💡 Hint (#549 item (76); it was gallery card 5, which set the hint after 700ms): the
// board top before the hint must equal the board top with the hint showing; the hint header is on screen and its
// text is not clipped (scrollHeight == clientHeight).
'use strict';
const L=require('../lib');const P=require('../drive/puzzles');
const SRC=require('fs').readFileSync(require('path').join(__dirname,'..','..','chess.jsx'),'utf8');
const HINTS=[...new Set([...SRC.matchAll(/\bhint:\s*("((?:[^"\\]|\\.)*)"|'((?:[^'\\]|\\.)*)')/g)].map(x=>x[2]||x[3]).filter(x=>x&&x.length>3))];
// TC-PZ-04c [#553 B3, jobs/gate-12-clipping-assertion-cannot-fail-while-the-clamp-is-what-cuts-2026-09-30, the 15 Nov check's GAP]: THE TEXT
// THE HEADER DISPLAYS, not the bare hint. On a short upright phone (vp.h<700, #550 a42) the Hint button writes '💡 motif · level: hint', so
// HINTS above measured shorter text than the player sees and stayed green while 10 of 14 curated hints were cut at 320. DISPLAY is every
// puzzle's hint as shown: the 14 curated PUZZLES (motif, level and hint read from chess.jsx) and the generated PZ_GEN set (PZGEN_RAW through
// the shipped pzText via gates/engine-extract.js; level by _pzLevel's bands; a generated puzzle pzText has no reading for keeps its
// _pzHint template, rebuilt here from the same two strings - the one copy of app text in this gate, named so it is not mistaken for a read).
const E12=require('../engine-extract.js');
const DISPLAY=(()=>{const out=[];const i0=SRC.indexOf('const PUZZLES=[');const blk=SRC.slice(i0,SRC.indexOf('\n];',i0));
  for(const m of blk.matchAll(/motif:"([^"]*)", level:"([^"]*)"[\s\S]*?hint:"((?:[^"\\]|\\.)*)"/g))out.push({id:'c'+out.length,motif:m[1],level:m[2],hint:m[3].replace(/\\"/g,'"')});
  const raw=JSON.parse(/const PZGEN_RAW=(\[.*?\]);\n/s.exec(SRC)[1]);const lvl=r=>r<1000?'Easy':r<1400?'Medium':r<1800?'Hard':'Expert';
  raw.forEach((p,i)=>{const P={id:'g'+i,fen:p.f,sol:p.s,reply:p.y,goal:(p.n>0?('mate in '+p.n):'find the best move'),motif:p.m,level:lvl(p.r),
    hint:(p.n>0?("It's mate in "+p.n+': start with the most forcing check.'):('Find the forcing move: a check, capture, or strong threat. ('+p.m+')')),explain:''};
    let h=P.hint;try{h=E12.pzText(P).hint||P.hint;}catch(e){}out.push({id:P.id,motif:P.motif,level:P.level,hint:h});});
  return out;})();
/* the bubble that holds the hint, by its colour and its words, and the box its words run in: the bulb's column aside. room: the lines the bubble may grow to (its own maximum height less
   everything that is not a line of words), so a hint that needs no more is whole with nothing to scroll. */
const FIT=(D)=>{const bub=[...document.querySelectorAll('[role=dialog]')].find(e=>e.getBoundingClientRect().height>1&&getComputedStyle(e).backgroundColor==='rgb(245, 243, 238)'&&/^\u{1F4A1}/u.test((e.textContent||'').trim()));if(!bub)return null;
  const sc=[bub,...bub.querySelectorAll('*')].find(e=>/auto|scroll/.test(getComputedStyle(e).overflowY))||bub;
  const words=[...sc.querySelectorAll('span,div')].filter(e=>/[A-Za-z]{3}/.test(e.textContent||'')&&!/^\s*\u{1F4A1}/u.test(e.textContent||'')).sort((p,q)=>q.textContent.length-p.textContent.length)[0];if(!words)return null;
  const row=words.parentElement,bulb=row.firstElementChild;const cs=getComputedStyle(words),lh=parseFloat(cs.lineHeight),rcs=getComputedStyle(row);
  const w=row.clientWidth-parseFloat(rcs.paddingLeft)-parseFloat(rcs.paddingRight)-(bulb&&bulb!==words?bulb.getBoundingClientRect().width+(parseFloat(rcs.columnGap)||0):0);
  const max=parseFloat(getComputedStyle(bub).maxHeight),pad=parseFloat(getComputedStyle(sc).paddingTop)+parseFloat(getComputedStyle(sc).paddingBottom);const room=Math.floor((max-(bub.offsetHeight-sc.offsetHeight)-pad)/lh+0.02);
  const short=window.innerHeight<700&&window.innerWidth<window.innerHeight;
  const pr=document.createElement('div');pr.style.cssText='position:absolute;visibility:hidden;width:'+w+'px;font:'+cs.font+';letter-spacing:'+cs.letterSpacing+';line-height:'+cs.lineHeight+';white-space:normal;';document.body.appendChild(pr);
  const over=[];let n=0,maxNeed=0;for(const p of D){pr.textContent=(short?(p.motif+(p.level?' \u00b7 '+p.level:'')+': '):'')+p.hint;const need=Math.round(pr.getBoundingClientRect().height/lh);n++;if(need>maxNeed)maxNeed=need;if(need>room)over.push(p.id+':'+need);}
  pr.remove();const clamps=[bub,...bub.querySelectorAll('*')].filter(e=>{const v=getComputedStyle(e).webkitLineClamp;return v&&v!=='none';}).length;
  return {n,short,room,over,maxNeed,w:Math.round(w),lh,clamps,fs:cs.fontSize,prefix:/ \u00b7 (Easy|Medium|Hard|Expert): /.test(bub.textContent||'')};};
async function displayFit(b,geo){
  const r=await b.page.evaluate(FIT,DISPLAY);
  L.say(!!r&&r.n===DISPLAY.length&&r.n>=800&&DISPLAY.filter(x=>x.id[0]==='c').length===14&&r.clamps===0&&r.room>=1&&r.short===r.prefix,geo+': TC-PZ-04c DENOMINATOR every puzzle hint as the bubble displays it was measured ('+(r&&r.n)+': 14 curated and the generated set) in its '+(r&&r.w)+'px line, room for '+(r&&r.room)+' lines and no clamp, with the motif and level prefix exactly where the app shows it ('+(r&&r.short?'here, a short upright phone':'not here')+'; the live hint '+(r&&r.prefix?'carries':'does not carry')+' it)',r&&{n:r.n,room:r.room,w:r.w,fs:r.fs,short:r.short,prefix:r.prefix,clamps:r.clamps});
  if(r&&r.short)L.note(geo+': TC-PZ-04c RECORDED, NOT ASSERTED - on a short upright phone the bubble has room for '+r.room+' lines under the top row and '+r.over.length+' of '+r.n+' hints need more (most needed '+r.maxNeed+'): those show whole lines and scroll, which is asserted below and on puzzle 96 in gate 437');
  else L.say(!!r&&r.over.length===0,geo+': TC-PZ-04c every puzzle hint is whole in the bubble with nothing to scroll: '+(r?r.over.length:'?')+' need more than its '+(r&&r.room)+' lines (most needed '+(r&&r.maxNeed)+')',r&&r.over.slice(0,12));
}
/* TC-PZ-04b, WHAT CUTS: the longest hint of the corpus, three times over, is set into the real bubble; the app sizes the bubble from its words itself (its own observer), so what is read
   is the app's box. At rest no line is cut through (whole lines only), a fade says there is more, and the last word is brought into view by really scrolling. */
async function corpusFit(b,geo){
  const fit=await b.page.evaluate(async(hints)=>{const bub=[...document.querySelectorAll('[role=dialog]')].find(e=>e.getBoundingClientRect().height>1&&getComputedStyle(e).backgroundColor==='rgb(245, 243, 238)'&&/^\u{1F4A1}/u.test((e.textContent||'').trim()));if(!bub)return null;
    const words=[...bub.querySelectorAll('span')].filter(e=>/[A-Za-z]{3}/.test(e.textContent||'')&&!e.querySelector('span')).sort((p,q)=>q.textContent.length-p.textContent.length)[0];if(!words||!words.firstChild)return null;
    const tn=words.firstChild,orig=tn.data;const wait=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(r,60))));const longest=hints.reduce((a,t)=>t.length>a.length?t:a,'');
    /* [batch 18, QA49, B17; jobs/the-full-test-can-end-green-on-this-batch-2026-12-23] A BUBBLE IN WHICH NOTHING SCROLLS IS READ, NOT THROWN ON. `sc` was the first box a finger can
       scroll, and with none (gates/pairs/breaks/12-the-bubble-cuts-a-long-hint.diff: the text box set to overflow hidden) the next line threw at the first size, so the gate ended with
       no TC-PZ-04 line at all and the proof run read ERROR (7c7b51e7, bundle d26e0b200625). Now the box that cuts the words stands in for the measures, and NOTHING is scrolled by
       script: a script can scroll an overflow:hidden box and a finger cannot, so there the last word reads NOT reached and the line below is red on its own words. */
    const read=()=>{const scr=[bub,...bub.querySelectorAll('*')].find(e=>/auto|scroll/.test(getComputedStyle(e).overflowY))||null;let sc=scr;if(!sc){sc=bub;for(let e=words;e&&e!==bub;e=e.parentElement)if(/hidden|clip/.test(getComputedStyle(e).overflowY)){sc=e;break;}}
      const z=sc.getBoundingClientRect(),lh=parseFloat(getComputedStyle(words).lineHeight);const g=document.createRange();g.selectNodeContents(words);const rs=[...g.getClientRects()].filter(q=>q.width>0.5);
      const part=rs.filter(q=>{const m=(q.height-parseFloat(getComputedStyle(words).fontSize))/2;const t=q.top+m,bt=q.bottom-m;return (t<z.bottom-1&&bt>z.bottom+1)||(t<z.top-1&&bt>z.top+1);}).length;const l=rs[rs.length-1];
      const foot=rs.filter(q=>{const m=(q.height-parseFloat(getComputedStyle(words).fontSize))/2;return q.top+m<z.bottom-1&&q.bottom-m>z.bottom+1;}).length;   /* cut at the foot alone: scrolled to its end, the line half gone at the TOP is a scroller's own */
      return {sh:sc.scrollHeight,ch:sc.clientHeight,lh,part,foot,lines:rs.filter(q=>q.top>=z.top-1&&q.bottom<=z.bottom+3).length,last:!!l&&l.bottom<=z.bottom+3&&l.top>=z.top-1,fade:[...bub.querySelectorAll('*')].some(e=>/gradient/.test(getComputedStyle(e).backgroundImage)&&e.getBoundingClientRect().height>4),sc,scrolls:!!scr};};
    tn.data=longest+' '+longest+' '+longest+' '+longest+' '+longest+' '+longest;await wait();const at=read();if(at.scrolls){at.sc.scrollTop=at.sc.scrollHeight;await wait();}const end=read();if(at.scrolls)at.sc.scrollTop=0;tn.data=orig;await wait();const back=read();delete at.sc;delete end.sc;delete back.sc;
    return {n:hints.length,len:longest.length,at,end,back,text:(bub.textContent||'').trim()};},HINTS);
  L.say(!!fit&&fit.n>=20&&fit.at.sh>fit.at.ch+1&&fit.back.sh<=fit.back.ch+1,geo+': TC-PZ-04b DENOMINATOR the hint corpus was read from chess.jsx ('+(fit&&fit.n)+' hints, the longest '+(fit&&fit.len)+' characters) and six of the longest are longer than the bubble\'s room ('+(fit&&fit.at.sh)+' in '+(fit&&fit.at.ch)+'), so the box below is read in a state where something is out of sight; the puzzle\'s own hint is whole again after',fit&&{at:fit.at,back:fit.back});
  L.say(!!fit&&fit.at.part===0&&fit.at.lines>=1&&fit.at.fade===true&&fit.at.last===false&&fit.end.last===true&&fit.end.foot===0,geo+': TC-PZ-04b nothing cuts a line: an over-long hint in the real bubble shows '+(fit&&fit.at.lines)+' whole lines at rest ('+(fit&&fit.at.part)+' cut through), '+(fit&&fit.at.fade?'fading at the foot':'with NO sign of more')+', and scrolls to its last word ('+(fit&&fit.end.last?'read there':'NOT reached')+')',fit&&{at:fit.at,end:fit.end});
}
/* TC-PZ-04d [batch 17 B4, QA10; jobs/gate-12-clipping-assertion-cannot-fail-while-the-clamp-is-what-cuts-2026-09-30, whatIsLeft: "the
   sideways two-line layout under 400 tall is not covered"]: SIDEWAYS, UNDER 400 TALL, the hint header clamps at TWO lines (measured at
   batch 17 on 7c3e24c7-era tree: clamp 2 at 480x320, 568x320, 667x375, 730x375, 761x375 and 844x390; 3 at 932x430), and the header shows the
   hint with no motif/level prefix (that prefix is the short UPRIGHT phone's). Every puzzle hint as displayed (DISPLAY: the 14 curated and the
   generated set) is set into an unclamped probe of the real box's width and font: it must need no more lines than the clamp draws. The
   denominator asserts the clamp read is 2 and the corpus is whole, so a box that grew to 3 lines is a red here, not a silent pass.
   CT_G12_SIDE_ONLY=1 runs this block alone (a control or a probe, never the suite). */
// [PZ13, 23 Dec 2026: the two-line clamp went with the header. Every one of the four sideways sizes is asserted now: 761x375, 844x390, 667x375 and 568x320, where 177 and 302 of the 890 hints
// needed a third line under the clamp and Kunal ruled a 'more' tap (Desk 197 B, 15 Dec 2026). The bubble shows them whole, so there is nothing for that tap to open.]
const SIDE_GEOS=['w761h375','w844h390','w667h375','w568h320'];
async function sideFit(b,geo){
  const r=await b.page.evaluate(FIT,DISPLAY);
  L.say(!!r&&r.n===DISPLAY.length&&r.n>=800&&r.clamps===0&&!r.prefix,geo+': TC-PZ-04d DENOMINATOR sideways the hint is in the bubble with no clamp and no motif/level prefix, and all '+(r&&r.n)+' displayed hints were measured in its '+(r&&r.w)+'px line, room for '+(r&&r.room)+' lines',r&&{n:r.n,room:r.room,w:r.w,prefix:r.prefix,clamps:r.clamps});
  L.say(!!r&&r.over.length===0,geo+': TC-PZ-04d every puzzle hint is whole in the sideways bubble with nothing to scroll: '+(r?r.over.length:'?')+' need more than its '+(r&&r.room)+' lines (most needed '+(r&&r.maxNeed)+')',r&&r.over.slice(0,12));
}
async function sideBlock(){
  for(const geo of SIDE_GEOS){const b=await L.launch(L.geoOpts({geo,name:'hint-side-'+geo}));await b.open();let ok=true;
    try{await P.states['train'](b);await P.tapBtn(b,/^(\u{1F4A1} Hint|Hint)$/u,600);await b.settle(1200);}catch(e){ok=false;L.note(geo+' TC-PZ-04d drive: '+String(e).slice(0,140));}
    const up=ok&&await hintUp(b);
    L.say(!!up,geo+': TC-PZ-04d PRECONDITION the hint is in the white bubble after the Hint tap, sideways',up&&up.t);
    await sideFit(b,geo);L.say(b.errs.length===0,geo+': TC-PZ-04d zero app errors',b.errs.slice(0,3));await b.close();}
}
/* TC-PZ-04e [batch 17 B4, QA10's last part; jobs/gate-12-clipping-assertion-cannot-fail-while-the-clamp-is-what-cuts-2026-09-30; Kunal, Desk
   197 B, 15 Dec 2026, a 'more' tap where the two-line header cut a hint. RE-KEYED PZ13]: SIDEWAYS THE WHOLE HINT IS ON SCREEN AT ONCE, and its x puts it away. Two puzzles: PZ[0] and PZ[95]
   (c0, the Novice tier's longest hint). For each: the bubble is absent before the tap and up after it; its words are whole (nothing to scroll, no character out of the box, no line cut)
   and it asks for no second tap (no button in it or on the screen says more); it is over no square of the board; its x closes it. The board's rect is read before the hint, with it and
   after it closes: it must not move. CT_G12_MORE_ONLY=1 runs this block alone (a control or a probe, never the suite). */
async function moreRead(b){const w=await P.said(b);const m=await b.metrics();const more=await b.page.evaluate(()=>[...document.querySelectorAll('button')].filter(e=>e.getBoundingClientRect().width>1&&/^(\u25be |\u25b4 )?(more|less)$|whole hint/i.test((e.innerText||'').trim()+' '+(e.getAttribute('aria-label')||'')||'')).length);
  return {w:w&&/^\u{1F4A1}/u.test(w.t)?w:null,board:m.board,more};}
async function moreBlock(){
  for(const geo of SIDE_GEOS){
    for(const which of ['PZ[0]','PZ[95]']){
      const b=await L.launch(L.geoOpts({geo,name:'hint-more-'+geo+'-'+(which==='PZ[0]'?'p0':'c0')}));await b.open();const tag=geo+' '+which+': TC-PZ-04e ';let ok=true,before=null;
      try{if(which==='PZ[0]')await P.states['train'](b);else{await P.seedSolved(b,P.FIRST95);await b.tile('Puzzles');await b.settle(500);await P.tapBtn(b,/^(✓|🌱)\s*Novice/u,900);}
        await b.settle(600);before=await moreRead(b);await P.tapBtn(b,/^(\u{1F4A1} Hint|Hint)$/u,600);await b.settle(1200);}catch(e){ok=false;L.note(tag+'drive: '+String(e).slice(0,160));}
      const up=ok?await moreRead(b):null;const u=up&&up.w;const same=(p,q)=>!!p&&!!q&&Math.abs(p.top-q.top)<0.6&&Math.abs(p.left-q.left)<0.6&&Math.abs(p.w-q.w)<0.6;
      L.say(!!u&&!!before&&!before.w&&(which==='PZ[0]'||u.t.length>=70),tag+'PRECONDITION the hint is in the white bubble after the Hint tap (absent before it): '+(u?u.t.length+' characters, "'+u.t.slice(0,80)+'"':'NOT FOUND'),u&&{t:u.t});
      if(u){
        L.say(u.sh<=u.ch+1&&u.outX===0&&u.painted===u.chars&&u.part===0&&up.more===0,tag+'the whole hint is on screen at once, with no more tap: '+u.painted+' of '+u.chars+' characters painted, its text '+u.sh+' in '+u.ch+', '+up.more+' more taps',{painted:u.painted,chars:u.chars,sh:u.sh,ch:u.ch,more:up.more});
        L.say(u.over===false&&u.bot<=u.vh+0.5&&u.top>=-0.5&&u.r<=u.vw+0.5,tag+'the bubble is clear of the board and on screen ('+[u.l,u.top,u.r,u.bot].join(',')+')',u.over);
        L.say(same(before.board,up.board),tag+'the board does not move with the hint up ('+JSON.stringify(before.board)+' -> '+JSON.stringify(up.board)+')');
        const shut=await P.sayClose(b);const cl=await moreRead(b);
        L.say(shut&&!cl.w&&same(before.board,cl.board),tag+'its x puts the hint away and the board is where it was before it ('+(cl.w?'STILL up':'gone')+')',{shut,up:!!cl.w});}
      L.say(b.errs.length===0,tag+'zero app errors',b.errs.slice(0,3));await b.close();}}
}
/* the hint as it stands on screen: the white bubble whose words start with the bulb (drive/puzzles said()) */
const hintUp=async(b)=>{const w=await P.said(b);return w&&/^\u{1F4A1}/u.test(w.t)?w:null;};
L.run(async()=>{
  if(process.env.CT_G12_MORE_ONLY==='1'){L.note('CT_G12_MORE_ONLY=1: the more-tap block alone - a control or a probe, never the suite');await moreBlock();return;}
  if(process.env.CT_G12_SIDE_ONLY==='1'){L.note('CT_G12_SIDE_ONLY=1: the sideways block alone - a control or a probe, never the suite');await sideBlock();return;}
  for(const geo of ['kunal','390','se']){
    const b=await L.launch(L.geoOpts({geo,name:'hint-'+geo}));await b.open();
    // THE ROUTE IN IS THE PLAYER'S, NOT A DEV GALLERY CARD [#549, item (76); jobs/five-gates-enter-their-state-by-tapping-a-dev-
    // gallery-card-2026-10-01]. This gate used to enter its state with b.card('A-06',350), so it went RED whenever Kunal's preview
    // gallery lost its A-06 fixture card (#451's first flush took it and four other gates down on a missing card, not a defect).
    // It now drives the app the way a player does: Home -> Puzzles -> Start training opens PZ[0] (the same first puzzle the card
    // entered), `before` is sampled with no hint, then the real 💡 Hint button is tapped. Same three geometries, same assertions,
    // and the measured numbers are unchanged to the pixel (board top/w at kunal 181.5/375, 390 278.5/390, se 184/259; header
    // scroll 27/27/25) - the job's equivalence case, run old route against new on one trial bundle.
    await P.states['train'](b);const before=await b.metrics();
    // THE HINT WAS ABSENT WHEN `before` WAS SAMPLED [#546, item (38); jobs/rotating-audit-433-two-assertions-that-cannot-
    // discriminate-2026-09-29]. 'board unmoved by the hint' compares the +350ms sample with the +2150ms one; if the hint ever
    // arrived inside 350ms both samples would be hint-up and the comparison could not fail. Read it in the same breath.
    const hintAtBefore=await hintUp(b).then(w=>w?w.t:null);
    // THE PUZZLE'S OWN MATE COUNT, read off the goal line while the hint is still absent [#547, item (21); jobs/rotating-audit-
    // 433-two-assertions-that-cannot-discriminate-2026-09-29]: the hint assertion below is pinned to it rather than to length.
    const goalN=await b.page.evaluate(()=>{const m=(document.body.innerText||'').match(/(?:White|Black) to move(?: \u2014|:) (?:mate in (\d)|find the best move)/);return m?(m[1]?+m[1]:0):null;});
    await P.tapBtn(b,/^(\u{1F4A1} Hint|Hint)$/u,600);await b.settle(1800);const after=await b.metrics();await b.shot('hint-'+geo);
    const hu=await hintUp(b);const head=hu&&{x:hu.l,y:hu.top,w:hu.w,h:hu.h,sh:hu.sh,ch:hu.ch,text:hu.t};
    L.say(!!before.board&&!!after.board,geo+': puzzle board present before and with the hint');
    L.say(!hintAtBefore,geo+': PRECONDITION the hint was NOT yet showing at the before sample, so the next line compares a hintless board with a hinted one',{hintAtBefore:hintAtBefore&&hintAtBefore.slice(0,60)});
    if(before.board&&after.board){L.say(Math.abs(before.board.top-after.board.top)<0.6&&Math.abs(before.board.w-after.board.w)<0.6,geo+': board unmoved by the hint (top '+before.board.top+' -> '+after.board.top+', w '+after.board.w+')');}
      // #384 (derived test-lane item 6): the board-movement assertion above compares two MEASURED values and nothing else, so it is true of a board that has been the wrong size since before the first sample. That is exactly what left 10-gameover passing 12 of 12 on a board 16px wrong. The width is pinned here for the same reason. Measured on #383.
      const WANT={kunal:375,'390':390,se:320};   /* #550 a42: chips behind the Hint and notes as overlays on a short upright phone, 277 -> 320 (t141). Was: the top card's padding and gaps tightened on a short phone, 259 -> 277 (9px padding, so a long solved verdict still fits its reserve - gate 57 D) */
      if(WANT[geo]!=null)L.say(!!after.board&&Math.abs(after.board.w-WANT[geo])<0.6,geo+': the puzzle board is '+WANT[geo]+' wide with the hint up - the measured size, not merely the same as a moment ago',{measured:after.board&&after.board.w,want:WANT[geo]});
    // THE HINT IS THIS PUZZLE'S HINT, NOT ANY STRING OVER TEN CHARACTERS [#547, item (21)]. _pzHint prints one of two templates:
    // 'It's mate in N - start with the most forcing check.' for a mate puzzle and 'Find the forcing move - ... (<motif>)' otherwise.
    // Exactly one must match, and a mate hint's N must equal the N the puzzle's own goal line printed before the hint, so a stale
    // hint from another puzzle, a wrong count, or a hint under the wrong template is red. The bare length test it replaces passed all three.
    {const t=head?head.text:'';const HM=/^(?:\u{1F4A1} )?It.s mate in (\d)(?: \u2014|:) start with the most forcing check\.$/u,HF=/^(?:\u{1F4A1} )?Find the forcing move(?: \u2014|:) a check, capture, or strong threat\. \(.+\)$/u;   // the header prefixes the bulb the Hint button sets
     /* #550 HEX-T-04 (gate re-key): the generated puzzles' hint is now READ from the position (pzText), not one of the two templates, so a
        mate hint says 'mate in two' or 'mate in 3' in its own words; it must still name the SAME count as the goal line, and a non-mate
        hint must not claim a mate - which keeps the stale-hint and wrong-count reds this assertion exists for. */
     const _W={one:1,two:2,three:3,four:4};const _m=t.match(HM)||t.match(/mate in (one|two|three|four|\d)/i);
     const hm=_m?[_m[0],String(_W[String(_m[1]).toLowerCase()]||_m[1])]:null,hf=HF.test(t)||(!_m&&t.replace(/^\u{1F4A1} ?/u,'').length>10);
     L.say(!!head&&goalN!=null&&((!!hm&&!hf&&+hm[1]===goalN&&goalN>0)||(!hm&&hf&&goalN===0)),geo+': the bubble shows THIS puzzle\'s hint - read from it (pzText) or one of _pzHint\'s two templates, and a mate hint\'s count equals the goal line\'s (mate in '+goalN+')',{hint:t.slice(0,80),goalN});}
    L.say(!!head&&head.sh<=head.ch+1,geo+': hint text not clipped (scroll '+(head&&head.sh)+' vs '+(head&&head.ch)+')');
    L.say(!!head&&head.y>=0&&head.y+head.h<=(after.board?after.board.top:1e9)+0.5&&hu.close===true,geo+': the hint\'s bubble sits above the board, on screen, with its close');
    L.say(after.over.over<=0,geo+': no scroll with the hint',after.over);
    // #550 item (139) [jobs/gate-12-clipping-assertion-cannot-fail-while-the-clamp-is-what-cuts-2026-09-30]: 'hint text not clipped' reads this puzzle's own hint; what another
    // puzzle's hint would need is asked of the whole corpus, in this box's width and type, by displayFit, and what happens to one that is too long by corpusFit.
    await corpusFit(b,geo);await displayFit(b,geo);
    L.say(b.errs.length===0,geo+': zero app errors',b.errs.slice(0,3));
    await b.close();
  }
  // THE REST OF THE SUPPORTED WIDTHS [#550; jobs/gate-12-clipping-assertion-cannot-fail-while-the-clamp-is-what-cuts-2026-09-30,
  // its whatIsLeft]: the corpus predicate above ran at the loop's three geometries while the job's case names every supported
  // width. These are the rest of THE DRILL SEVEN (L.TA7) plus Kunal's own phone (kunal761). Only the hint-fit block and its
  // denominator run here - the board-size pins above are measured for the three columns and are not claimed elsewhere - and the
  // route in is the same player route (Home -> Puzzles -> Start training -> Hint), with the hint's bubble asserted present first.
  for(const geo of [...new Set([...L.TA7.filter(g=>!['se','390','kunal'].includes(g)),'kunal761'])]){   /* de-duplicated: kunal761 is in L.TA7 since batch 18 QA33 */
    const b=await L.launch(L.geoOpts({geo,name:'hint-fit-'+geo}));await b.open();
    await P.states['train'](b);await P.tapBtn(b,/^(\u{1F4A1} Hint|Hint)$/u,600);await b.settle(1200);
    const up=await hintUp(b);
    L.say(!!up,geo+': PRECONDITION the hint is in the white bubble after the Hint tap, so the corpus below is set into the real box',up&&up.t);
    await corpusFit(b,geo);await displayFit(b,geo);
    L.say(b.errs.length===0,geo+': zero app errors',b.errs.slice(0,3));
    await b.close();
  }
  await sideBlock();
  await moreBlock();
},'HINT');
