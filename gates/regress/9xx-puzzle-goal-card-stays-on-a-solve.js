'use strict';
// THE ENGINE BRANCH, STATED: every launch passes ct_pool '1'; the local puzzle pack is graded by string match, so no engine branch is read.
// gates/regress/9xx-puzzle-goal-card-stays-on-a-solve.js - PUZZLES: AFTER A SOLVE THE GOAL CARD STAYS IN PLACE AND THE VERDICT REPLACES ITS
// TAG ROW, NOT THE CARD; NOTHING MOVES. TC-R555gc-a..e.
//
// WHY [#555 B2; jobs/the-puzzle-goal-card-half-of-aud-l18-2026-12-01; docs/app-audit-2026-11-11 AUD-L18 (P2): "After a solve ... the goal card
// vanishes, leaving two empty bands above the board"; its fix: "keep the goal card in place so the verdict replaces the tag row, not the card".
// #550 built the header half (gate 39 TC-PZ-CHIP). Re-measured at #555 before this change (trial 49c1844ba2b2, kunal761, PZ[0]): solved, the
// card was visibility hidden and the verdict filled its box from the top, so the goal line was gone and the verdict floated with 40px empty
// above it and 40 below it.]
// WHAT IT READS: the first training puzzle (drive/puzzles 'train', then 'train-solved'), at kunal761, 390x844 and 430x932 (the phones 700 tall and over,
// where the verdict lives in the card's box; under 700 tall the verdict is the overlay at the board's foot and the card reads 'Solved', gate 140's).
//  TC-R555gc-a DENOMINATOR before the solve the goal line ('White to move: mate in 2') and the tag row (the motif) are painted in the card
//              (its own L.say, so (b) cannot pass because the line never existed);
//  TC-R555gc-b solved, the goal line is still painted, in the same place to half a pixel;
//  TC-R555gc-c solved, the verdict ('Solved') is painted under the goal line, inside the card's box, and above the board; the tag row is gone;
//  TC-R555gc-d the board does not move or change size on the solve, and the card keeps its top (it takes the room the reserved box
//              held under it as its own, so the column's total is unchanged) and ends above the board;
//  TC-R555gc-e zero app errors.
// CONTROL-RECORD: 96ba58d3 2026-12-08 total=16 red=9 scope=trial:49c1844ba2b2 how=#555 B2: THE TREE BEFORE (4b883faf's chess.jsx, the goal card hidden on a solve and the verdict filling its box from the top) - TC-R555gc-b, -c and -d red at kunal761, 390 and 430 (the goal line gone); a and e green. The fix (trial a7c084a14203) 16/0
const L=require('../lib');const Z=require('../drive/puzzles');
const read=(b)=>b.page.evaluate(()=>{
  const R=e=>{const r=e.getBoundingClientRect();return {x:Math.round(r.left*10)/10,y:Math.round(r.top*10)/10,w:Math.round(r.width*10)/10,h:Math.round(r.height*10)/10,b:Math.round(r.bottom*10)/10};};
  const vis=e=>{if(!e)return false;const r=e.getBoundingClientRect();if(!(r.width>1&&r.height>1))return false;for(let p=e;p&&p.nodeType===1;p=p.parentElement){const cs=getComputedStyle(p);if(cs.visibility==='hidden'||cs.display==='none'||+cs.opacity<0.05)return false;}return true;};
  const top=document.querySelector('[data-ct="pz-top"]');if(!top)return null;
  const leaves=[...top.querySelectorAll('*')].filter(e=>e.children.length===0||(typeof __ctLeaf==='function'&&__ctLeaf(e)));
  const goal=leaves.find(e=>/to move: mate in \d|to move/.test((e.innerText||'').trim())&&vis(e));
  const tag=leaves.find(e=>/^Back-rank mate$/.test((e.innerText||'').trim())&&vis(e));
  const verd=leaves.filter(e=>/Solved/.test((e.innerText||'').trim())&&vis(e)).pop();
  // the card: the nearest ancestor of the goal line with a border and a background, by its painted box
  let card=null;if(goal)for(let p=goal.parentElement;p&&p!==top;p=p.parentElement){const cs=getComputedStyle(p);if(parseFloat(cs.borderTopWidth)>0&&cs.backgroundColor!=='rgba(0, 0, 0, 0)'){card=p;break;}}
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];
  return {goal:goal?{t:(goal.innerText||'').trim(),...R(goal)}:null,tag:tag?R(tag):null,verd:verd?{t:(verd.innerText||'').trim().slice(0,60),...R(verd)}:null,card:card?R(card):null,board:g?R(g):null};});
const same=(a,b)=>!!a&&!!b&&['x','y','w','h'].every(k=>Math.abs(a[k]-b[k])<=0.5);
L.run(async()=>{
  for(const geo of ['kunal761','390','430']){const T=geo+': ';
    const b=await L.launch(L.geoOpts({geo,name:'g9gc-'+geo,store:{ct_pool:'1'}}));await b.open();
    let s0=null,s1=null;try{await Z.states['train'](b);await b.settle(900);s0=await read(b);await b.move('e1','e8',0);await Z.waitMsg(b,/^✓/,3000);await b.settle(900);await b.move('e8','f8',0);await Z.waitMsg(b,/^🎉/,3000);await b.settle(1600);s1=await read(b);}
    catch(e){L.note(T+String(e).slice(0,160));}
    L.say(!!s0&&!!s0.goal&&!!s0.tag&&!!s0.card&&!!s0.board,T+'TC-R555gc-a DENOMINATOR before the solve the goal line ("'+(s0&&s0.goal?s0.goal.t:'-')+'") and the tag row are painted in the card',s0);
    L.say(!!s0&&!!s1&&!!s1.goal&&same(s0.goal,s1.goal),T+'TC-R555gc-b solved, the goal line is still painted, in the same place ('+(s1&&s1.goal?JSON.stringify(s1.goal):'gone')+')',s1&&s1.goal);
    const v=s1&&s1.verd,c=s1&&s1.card,gl=s1&&s1.goal,bd=s1&&s1.board;
    L.say(!!v&&!!c&&!!gl&&!!bd&&v.y>=gl.b-0.5&&v.y>=c.y-0.5&&v.b<=c.b+0.5&&v.b<=bd.y+0.5&&!s1.tag,T+'TC-R555gc-c solved, the verdict is under the goal line, inside the card and above the board, and the tag row is gone ('+(v?v.t:'no verdict')+')',{verd:v,card:c,goal:gl,board:bd,tag:s1&&s1.tag});
    L.say(!!s0&&!!s1&&same(s0.board,s1.board)&&!!s0.card&&!!s1.card&&Math.abs(s0.card.y-s1.card.y)<=0.5&&s1.card.b<=s1.board.y+0.5,T+'TC-R555gc-d the board holds its place and size on the solve, and the card keeps its top and ends above the board',{board:[s0&&s0.board,s1&&s1.board],card:[s0&&s0.card,s1&&s1.card]});
    L.say(b.errs.length===0,T+'TC-R555gc-e zero app errors',b.errs.slice(0,3));
    await b.close();}
},'9xx-puzzle-goal-card-stays-on-a-solve');
