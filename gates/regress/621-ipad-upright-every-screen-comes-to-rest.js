'use strict';
// GEOMETRY [batch 18 B20, LY37]: a page opened at 820x1180 and taken through seven upright iPads, 744x1133, 768x1024, 810x1080, 820x1180, 834x1194, 1024x1366 and 1032x1376, and each of them turned on its side:
// fifteen sizes, the last the first again. No phone: none of the rule is on its page (gate 591 j).
// INPUT SPACE [#555 B2, jobs/widen-the-input-space part 4a: every gate header states the input space it covers AND the part it never visits].
//   VISITS: the screens of gate 591 that it reads at every size, as they stand once they are open: a lesson in its demo and in practice, Tactics, Strategy and its turn, Puzzles in training, with a hint, solved and
//   in free play, the mistakes drill, a game against the computer, Pass & Play, a live online game by a stand-in, Review on a move with its bubble closed and open, and its analysis board. NEVER VISITS: a fresh
//   page at each size (gate 591 opens three), the Home Screen icon's insets while the window changes, the screens of 24 Dec 2026 (looked at by hand at eleven sizes that day), a real iPad.
// THE ENGINE BRANCH: every launch passes ct_pool '3'; the review is recorded (gates/fixtures/opera-review-cache.json); the game against the computer is played by the app's own engine and no
// assertion reads what it answered.
// gates/regress/621-ipad-upright-every-screen-comes-to-rest.js - LY37. TC-LY37m, n. US-R406.
//
// WHY [batch 18, jobs/ipad-upright-one-rule-for-the-screens-with-a-board-2026-12-23; the P0 of Thu 24 Dec 2026, 11:25am ET, found by B3 while drawing the store pictures]: on the 13-inch iPad held
// upright Puzzles redrew without end and the page hung. The room over the board and the height of the rows took the same free points off one reading and gave them back together, for ever. These two lines
// stood in gate 591 until the first whole run of it: 1135 seconds, where the full test gives a gate 900. The screens, how they are opened and the walk are gate 591's, shared and not copied.
//   m  [the 13-inch iPad's endless draw, found by B3 on Thu 24 Dec 2026: Puzzles at 1032x1376 redrew for ever and the page hung] NO BROWSER: the one sum that shares the free room between the
//      board's place and the rows (roomShare, read out of chess.jsx) over every page from 700 to 1500 tall, one row and two, from five starts each: at rest in 3 steps at the most, never over
//      the page, the board at its place before a row grows. Its DENOMINATOR is the pair of rules it replaced, run over the same pages: they never rest in thousands of them
//   n  each of the sixteen screens gate 591 reads at every size, opened once, taken through seven upright iPads and each of them turned (gates/drive/settle.js): it answers, stands still, needs no stop, and no frame takes
//      more than 12 steps; and upright the board is the page's whole width.
// CT_G621_SCREENS narrows a run (a part, never the suite; none: the sum alone, no browser).
// CONTROL-RECORD: a74cdf5c 2026-12-24 total=3 red=1 scope=env:CT_G621_SCREENS=none how=#557 QA49 (batch 18, B17), in Node, no browser, while the two lines stood in gate 591: gates/pairs/jobs/ipad-upright-one-rule-for-the-screens-with-a-board-2026-12-23--rest.json, break the-rows-points-are-not-counted: what the rows hold over 44 is no part of the room to share, so the board's place and the rows take the same points in turn again and the page never comes to rest (the app's own stop ends it at 24 steps) - red: TC-LY37m; the code as it stands 3 of 3 in the same scope
const fs=require('fs'),path=require('path');
const L=require('../lib'),REST=require('../drive/settle'),G=require('./591-ipad-upright-one-rule-for-the-screens-with-a-board.js');
const ONLY=(process.env.CT_G621_SCREENS||'').split(',').filter(Boolean),NAMES=Object.keys(G.SCREENS).filter(k=>!G.SCREENS[k].at&&(!ONLY.length||ONLY.includes(k)));

// ── m: the sum itself, no browser ──
function sum(){const T='TC-LY37m ';const src=fs.readFileSync(process.env.CT_SRC||path.join(__dirname,'..','..','chess.jsx'),'utf8'),pick=(re)=>{const m=re.exec(src);return m?m[0]:null;};
  const f=pick(/const roomShare=[^\n]*\n/),at=pick(/const BOARD_AT=\d+/),row=pick(/PAD_ROW=\d+/),used=(src.match(/roomShare\(/g)||[]).length;if(!L.say(!!f&&!!at&&!!row&&used>=2,T+'DENOMINATOR the sum is in chess.jsx and the fits use it ('+used+' uses)',{f:!!f,at,row}))return;
  const T0=+at.split('=')[1],R0=+row.split('=')[1];const share=new Function('PAD_ROW','BOARD_AT',f+'return roomShare;')(R0,T0);let n=0,worst=0,old=0;const bad=[];
  for(const k of [0,1,2])for(let H=700;H<=1500;H+=3)for(const W of [600,744,768,810,820,834,1024,1032])for(const fr of [0,0.3,0.5]){if(H<=W||H>=W*1.6)continue;
    // a page: top0 is the board's top with nothing above it, fix what stands under the board with rows of 44, room what is then free. What is over is read off scrollHeight, in whole points
    const top0=149+fr,fix=22+44*Math.max(1,k)+(k===2?0:20),room=H-top0-Math.min(W,H-top0-fix)-fix;const spare=(s,r)=>{const v=room-s-k*(r-44);return v<0?(Math.round(-v)>0.5?-Math.round(-v):0):v;};
    for(const [s0,r0] of [[0,44],[0,52],[50,44],[90,52],[12.5,47]]){n++;let s=s0,r=k?r0:44,i=0;for(;i<30;i++){const g=share(s,T0-top0-s,spare(s,r),r,k),q=Math.abs(g.slot-s)>=0.5?g.slot:s;if(q===s&&g.row===r)break;s=q;r=g.row;}
      worst=Math.max(worst,i);const left=room-s-k*(r-44);if(i>=30||left<-0.51||r<44||r>R0||(r>44&&top0+s<T0-0.5)||(k&&left>=k&&r<R0&&top0+s>=T0-0.5))bad.push({rows:k,H,W,start:s0+'/'+r0,end:s+'/'+r,left:Math.round(left*10)/10,steps:i});
      if(k){let a=s0,b=r0,j=0;for(;j<30;j++){const e=spare(a,b),w=Math.max(0,Math.floor(Math.min(T0-top0,a+e)*2)/2),h=Math.max(44,Math.min(R0,b+Math.floor((e+0.01)/k))),q=Math.abs(w-a)>=0.5?w:a;if(q===a&&h===b)break;a=q;b=h;}if(j>=30)old++;}}}
  L.say(old>1000,T+'DENOMINATOR the two rules of before, each off the same reading, never come to rest in '+old+' of these '+n+' pages');
  L.say(n>20000&&!bad.length&&worst<=3,T+'one sum for the board\'s place and the rows: at rest after '+worst+' steps at the most on all '+n+' pages, never over the page, the rows taller than 44 only once the board stands at '+T0,bad.slice(0,5));}
// ── n: every screen, through the sizes, both ways round. Screens with one store share a page, and one that grows out of the one before it is reached by its tap (gate 591's walk) ──
const SIZES=REST.turns(REST.SIZES);
async function rest(b,n,err){const bad=[];let most=0,seen=0,dead=false;if(err)bad.push('it did not open: '+err);
  else for(const [w,h] of SIZES){const r=await REST.atRest(b,w,h);seen++;most=Math.max(most,r.most||0);if(!r.ok)bad.push(w+'x'+h+': '+r.why);if(r.dead){dead=true;break;}if(h>w&&!(r.board&&Math.abs(r.board[2]-w)<=1))bad.push(w+'x'+h+': the board is '+(r.board?r.board[2]:'not there')+' wide');}
  L.say(!bad.length&&seen===SIZES.length&&!b.errs.length,'TC-LY37n '+n+': at rest at all '+SIZES.length+' sizes, '+most+' steps in one frame at the most, the board the page\'s whole width on every upright one'+(bad.length?' - '+bad.slice(0,3).join(' | '):''),{bad,errs:b.errs.slice(0,3)});
  return dead||(await REST.stand(b,820,1180))?'hangs':'';}
if(require.main===module)L.run(async()=>{if(ONLY.length)L.note('CT_G621_SCREENS: '+(NAMES.join(',')||'none')+' - a part, never the suite');sum();if(!NAMES.length)return;const t0=Date.now();await G.walk(G.SCREENS,NAMES,{geo:'w820h1180',gate:'g621'},rest);
  L.note(NAMES.length+' screens through '+SIZES.length+' sizes: '+Math.round((Date.now()-t0)/1000)+' seconds');
},'G621');
