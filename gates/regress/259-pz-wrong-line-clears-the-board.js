'use strict';
// gates/regress/259-pz-wrong-line-clears-the-board.js - ON HIS PHONE A PUZZLE'S LONG WRONG-MOVE LINE COVERS NO SQUARE OF THE BOARD.
// TC-R480..TC-R481 (US-R82). #554 B2, jobs/the-puzzle-wrong-move-banner-covers-the-top-of-the-board-on-his-phone-since-553-and-rank-8-on-short-phones-2026-11-27.
//
// WHY: #553 (5f9b213b, gate 211) showed a wrong-move line too long for the one-line Puzzles verdict row (under 820 tall) whole, as a fixed
// overlay placed FROM THE ROW'S TOP. Two lines are 46.4px and the row is 30, so at 375x761 the overlay ran 133-179.4 against a board top of
// 173: 6.4px over rank 8, a regression (main #552 kept the line in the row, 10px clear). The fix grows the overlay UP from the row's bottom.
// WHAT IT READS: the bundle under test (CT_APP). Home -> Puzzles -> Start training (the first puzzle, a back-rank mate in 2), then Kf1 twice
// (gate 211's drive: two wrong moves, the second line 'Kf1 is not a check, and the mate needs one now. Tap 👁 to see the move.'), each read
// 0.9 s after the move. At 375x761 (kunal761, his insets) and 375x730 (kunal730), classic and medieval skins.
// TC-R480 every painted wrong-move line (a leaf whose text starts with the cross) ends at or above the board's top edge (the painted 8x8 grid,
//         L's board()), and it is the two-line overlay (pz-row-over, taller than the 30px row) - so the gate reads the case that overflowed.
// TC-R481 and it does not cover the puzzle's motif chips above it (pz-chips bottom <= overlay top): the room it grew into was empty.
// NOT HERE, ON PURPOSE: 375x679, 375x667, 360x640 and 320x568. There the line is a42's overlay (pz-overlay), placed over the top of the
// board by Kunal's own a42 answer ("We can do the overlays"), and it covers rank 8 by 58.4px (76.6px for the two-line message at 320x568);
// moving it is a design call on a picture (questionForLead_554 on the job). This gate prints that measurement as a NOTE, never a PASS.
// CT_G259_GEOS / CT_G259_SKINS narrow a run (a subset is never the whole gate).
// ON THE FIX: 29 pass, 0 fail on trial 305df8bc1173 (B2 worktree, chess.jsx pz-row-over bottom-anchored), 1 Dec 2026; the a42 notes read
// 58.4px over at 375x679 and 58.4/76.6px at 320x568, as on the control.
// CONTROL-RECORD: 02cbe6f0 2026-12-01 total=29 red=8 scope=trial:2657a0e44de7 how=the lead head before the fix (pz-row-over placed top:_rq.top): TC-R480 'ends at or above the board top' red at both moves x both skins x both geometries (179.4 vs 173, 6.4px over); TC-R481 stays green there (top 133) and is controlled by the pairs break 259-row-over-climbs-onto-the-chips (red at 86.6 vs 112)
const L=require('../lib');
const Z=require('../drive/puzzles');
const GEOS=(process.env.CT_G259_GEOS||'kunal761,kunal730').split(',');
const SKINS=(process.env.CT_G259_SKINS||'classic,medieval').split(',');
const NOTE_GEOS=(process.env.CT_G259_NOTE||'kunal,se').split(',').filter(Boolean);
const lines=(b)=>b.page.evaluate(()=>[...document.querySelectorAll('div,span')].filter(e=>e.children.length===0&&/^✗/.test((e.textContent||'').trim())).map(e=>{
  const r=e.getBoundingClientRect(),cs=getComputedStyle(e);if(!(r.width>0&&r.height>0)||cs.visibility==='hidden'||cs.display==='none')return null;
  return {t:e.textContent.trim(),ct:e.getAttribute('data-ct'),top:+r.top.toFixed(1),bot:+r.bottom.toFixed(1),h:+r.height.toFixed(1),op:+cs.opacity};}).filter(Boolean));
const chipsBot=(b)=>b.page.evaluate(()=>{const e=document.querySelector('[data-ct="pz-chips"]');if(!e)return null;const r=e.getBoundingClientRect();return r.height>0?+r.bottom.toFixed(1):null;});
async function drive(b){await Z.states['train'](b);await b.settle(800);const bd=await b.board();const out=[];
  for(let k=1;k<=2;k++){await b.move('g1','f1',0);await b.settle(900);out.push(await lines(b));}return {bd,out};}
L.run(async()=>{
  for(const geo of GEOS)for(const sk of SKINS){
    const gn=L.GEOS[geo].w+'x'+L.GEOS[geo].h,tag=gn+' '+sk,med=sk==='medieval';
    const b=await L.launch({geo,name:'g259-'+geo+'-'+sk,...(med?{pro:true}:{}),store:med?{ct_skin:'2'}:{}});await b.open();
    let r=null;try{r=await drive(b);}catch(e){L.note(tag+': drive threw: '+String(e&&e.message||e).slice(0,160));}
    const cb=await chipsBot(b).catch(()=>null);
    const top=r&&r.bd?r.bd.y:null;
    L.say(!!r&&top!=null&&r.out.every(ls=>ls.length===1),tag+': TC-R480 PRECONDITION the first training puzzle took two wrong moves (Kf1, Kf1), each painted one cross line, board top '+top,r&&r.out);
    (r?r.out:[[],[]]).forEach((ls,i)=>{const x=ls[0];
      L.say(!!x&&x.ct==='pz-row-over'&&x.h>31,tag+': TC-R480 wrong move '+(i+1)+' is the two-line overlay over the 30px row ('+(x?x.ct+', '+x.h+'px':'none')+')',x);
      L.say(!!x&&top!=null&&x.bot<=top+0.5,tag+': TC-R480 wrong move '+(i+1)+' line ends at or above the board top ('+(x?x.bot:'-')+' vs '+top+', '+(x&&top!=null?(x.bot-top).toFixed(1):'-')+'px over)',x);
      L.say(!!x&&cb!=null&&x.top>=cb-0.5,tag+': TC-R481 wrong move '+(i+1)+' line leaves the motif chips clear (line top '+(x?x.top:'-')+', chips end '+cb+')',{x,cb});});
    await b.close();
  }
  for(const geo of NOTE_GEOS){const gn=L.GEOS[geo].w+'x'+L.GEOS[geo].h;
    const b=await L.launch({geo,name:'g259n-'+geo});await b.open();
    try{const r=await drive(b);L.note(gn+' (a42, not asserted): '+r.out.map((ls,i)=>'move '+(i+1)+' '+(ls[0]?ls[0].ct+' '+ls[0].top+'-'+ls[0].bot+' vs board top '+r.bd.y+' = '+(ls[0].bot-r.bd.y).toFixed(1)+'px over':'none')).join('; '));}
    catch(e){L.note(gn+': note drive threw: '+String(e&&e.message||e).slice(0,120));}
    await b.close();}
},'259-pz-wrong-line-clears-the-board');
