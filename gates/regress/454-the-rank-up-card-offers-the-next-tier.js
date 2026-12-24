'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: no engine is used here. The puzzles are the built-in set with their own stored answers; nothing in
// this gate depends on which engine a device takes.
// gates/regress/454-the-rank-up-card-offers-the-next-tier.js - THE RANK UP CARD STARTS THE NEXT TIER, OR STAYS. TC-PZ12a..h.
//
// WHY [#557 PZ12, batch 18 B13; jobs/the-rank-up-card-offers-the-next-tier-2026-12-23, his question 254, pick A, Wed 23 Dec 2026]: "The Rank up card's main
// button becomes Start Apprentice puzzles (the next tier's name each time) and opens that tier at its first unsolved puzzle; a quieter Stay in Novice under
// it goes on as today. On the last tier the card keeps Continue." The app audit's finding A4-01: after the tenth Novice solve the card said 'Next: Apprentice
// in 10 solves', its only button was Continue, and Next then served 'Puzzle 11 of 111, Novice 10/10' - puzzles that counted for nothing he had been promised.
//
// WHAT IT READS: the bundle under test (CT_APP). The card is found by 'RANK UP!' inside its full-screen layer, its buttons by their words, the puzzle on the
// board by the count and the tier the screen prints ('Puzzle 1 of 112', 'Apprentice 0/10'), wherever the layout puts them.
// THE SOLVES ARE PLAYED: nine Novice puzzles are seeded and the tenth, PZ[9] (Qxd8+ Bxd8 Rxd8 mate), is solved on the board, as gates 39 and 314 do. For the
// top rank ten of every lower tier and nine of the last are seeded and the one left, g768 (Nxb6+ Kc6 Na4), is solved on the board.
// WHAT IT ASSERTS, each line prefixed with its geometry:
//  TC-PZ12a DENOMINATOR the tenth solve raised the card: it says RANK UP!, Novice, and 'Next: ... Apprentice in 10 solves.'
//  TC-PZ12b it has two buttons, 'Start Apprentice puzzles' and under it 'Stay in Novice', and no Continue: both 44 tall or more, whole on the card and the
//           screen, their words on one line and not cut, 14 points or more; the first is the filled one, the second has no face of its own.
//  TC-PZ12c the first opens the new tier at its first unsolved puzzle: the card is gone, 'Puzzle 1 of 112' and 'Apprentice 0/10' are on the screen.
//  TC-PZ12d with that tier's first three already solved it opens the fourth, and 'Apprentice 3/10'.
//  TC-PZ12e the second goes on as today: the card is gone, the solved puzzle is still there ('Puzzle 10 of 111', 'Novice 10/10'), and Next is Novice's eleventh.
//  TC-PZ12f in free play, where he is in no tier, the second reads 'Stay in free play' and stays there.
//  TC-PZ12g on the top rank there is no next tier: one button, Continue, and it closes the card.
//  TC-PZ12h zero app errors.
// Geometries: kunal761 (his phone) runs all of it; se (320x568) and his phone sideways (w761h375) run a, b, c and e. CT_G454_GEOS narrows a run (a subset is
// never the whole gate). CT_G454_SHOT=<folder> also saves a picture of the card at each size.
// CONTROLS: gates/pairs/jobs/the-rank-up-card-offers-the-next-tier-2026-12-23.json.
// CONTROL-RECORD: 7c7b51e7 2026-12-23 total=19 red=11 scope=trial:96ec983f0f85 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/the-rank-up-card-offers-the-next-tier-2026-12-23.json, break the-card-only-says-continue: the tree before: the card says the next rank is ten solves away and its one button is Continue, which leaves him in the rank he has just finished - red: TC-PZ12b, TC-PZ12c, TC-PZ12d, TC-PZ12e, TC-PZ12f; the real code (bundle 80bbd19e7190) 19 of 19 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-23 total=19 red=4 scope=trial:54e70d046f6f how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/the-rank-up-card-offers-the-next-tier-2026-12-23.json, break start-goes-on-in-the-finished-rank: the button says Start Apprentice puzzles and opens Novice's next puzzle, which counts for nothing it promised - red: TC-PZ12c, TC-PZ12d; the real code (bundle 80bbd19e7190) 19 of 19 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-23 total=19 red=1 scope=trial:4e3b23ca346b how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/the-rank-up-card-offers-the-next-tier-2026-12-23.json, break start-opens-a-puzzle-he-has-solved: it opens the next rank at its very first puzzle whether he has solved it or not - red: TC-PZ12d; the real code (bundle 80bbd19e7190) 19 of 19 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-23 total=19 red=1 scope=trial:dea5e0b5abea how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/the-rank-up-card-offers-the-next-tier-2026-12-23.json, break the-last-rank-offers-one-too: on Grandmaster, with no rank after it, the card offers to start Novice's puzzles again instead of Continue - red: TC-PZ12g; the real code (bundle 80bbd19e7190) 19 of 19 in the same run
const L=require('../lib');const Z=require('../drive/puzzles');
const GEOS=(process.env.CT_G454_GEOS||'kunal761,se,w761h375').split(',');
const ALL={kunal761:1};
// PZ in the app's own order (rating; 890 puzzles in eight tiers of 111 or 112): the ids at the places this gate needs, checked on screen by the count it prints
const APP3=['g107','g108','g109'];                                  // Apprentice's first three (PZ[111..113])
const LAST9=['g765','g766','g767','g769','g770','g771','g772','g773','g774'];   // Grandmaster's first ten without g768
function card(){
  const leaf=[...document.querySelectorAll('div')].find(d=>d.children.length===0&&/^RANK UP!$/.test((d.textContent||'').trim()));if(!leaf)return null;
  let lay=leaf;while(lay&&getComputedStyle(lay).position!=='fixed')lay=lay.parentElement;if(!lay)return null;const box=[...lay.children].find(c=>c.contains(leaf));const cb=box.getBoundingClientRect();
  const btns=[...lay.querySelectorAll('button')].map(e=>{const r=e.getBoundingClientRect(),cs=getComputedStyle(e);const tn=[...e.childNodes].find(n=>n.nodeType===3&&n.nodeValue.trim());let tw=null,lines=0;
    if(tn){const g=document.createRange();g.selectNodeContents(tn);tw=g.getBoundingClientRect().width;const ys=[];for(const c of g.getClientRects())if(c.width>0&&!ys.some(y=>Math.abs(y-c.top)<2))ys.push(c.top);lines=ys.length;}
    const h=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);const a=/rgba\(\s*\d+[,\s]+\d+[,\s]+\d+[,\s/]+([\d.]+)\)/.exec(cs.backgroundColor);
    return {t:(e.innerText||e.textContent||'').trim(),x:r.left+r.width/2,y:r.top+r.height/2,l:r.left,tp:r.top,r:r.right,b:r.bottom,w:r.width,h:r.height,tw,lines,fs:parseFloat(cs.fontSize),filled:!(cs.backgroundColor==='transparent'||(a&&+a[1]===0))||cs.backgroundImage!=='none',owns:!!h&&(h===e||e.contains(h)),
      inCard:r.left>=cb.left-0.5&&r.right<=cb.right+0.5&&r.top>=cb.top-0.5&&r.bottom<=cb.bottom+0.5,onScreen:r.left>=-0.5&&r.right<=innerWidth+0.5&&r.top>=-0.5&&r.bottom<=innerHeight+0.5};});
  return {txt:(box.innerText||box.textContent||'').replace(/\s+/g,' ').trim(),btns,cardOnScreen:cb.top>=-0.5&&cb.bottom<=innerHeight+0.5,cardH:cb.height};}
// where he is: the count and the tier as the screen prints them (the head, the count row or the side column), and the card's absence
function at(){const vis=(e)=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0;};const up=[...document.querySelectorAll('div')].some(d=>d.children.length===0&&/^RANK UP!$/.test((d.textContent||'').trim()));
  const T=[];for(const k of ['pz-top','pz-count-row','pz-count-txt','pz-count-tier','pz-head-tier'])for(const e of document.querySelectorAll('[data-ct="'+k+'"]'))if(vis(e))T.push((e.innerText||e.textContent||'').replace(/\s+/g,' ').trim());const t=T.join(' | ');
  const c=/(?:Puzzle )?(\d+) of (\d+)/.exec(t)||/(\d+)\s*\/\s*(890)\b/.exec(t);const r=/(Novice|Apprentice|Student|Adept|Skilled|Expert|Master|Grandmaster)\s+(\d+)\/(\d+)/.exec(t);
  return {up,n:c?+c[1]:null,of:c?+c[2]:null,tier:r?r[1]+' '+r[2]+'/'+r[3]:null,free:/Free play/.test(t),t:t.slice(0,160)};}
L.run(async()=>{
  for(const geo of GEOS){const P=geo+' ';const b=await L.launch(L.geoOpts(Object.assign({geo,name:'454-'+geo,store:{}},process.env.CT_G454_SHOT?{dpr:2}:{})));await b.open();
    const rd=()=>b.page.evaluate(card),here=()=>b.page.evaluate(at);
    const press=async(c,re,ms)=>{const q=c&&c.btns.find(x=>re.test(x.t));if(!q)return false;await b.page.mouse.click(q.x,q.y);await b.settle(ms||900);return true;};
    // the tenth Novice solve, from the Journey's own button
    const tenth=async(extra)=>{await Z.seedSolved(b,Z.FIRST9.concat(extra||[]));await Z.startTraining(b);await b.settle(400);const w=await here();await b.move('d5','d8',0);await Z.waitMsg(b,/^✓/,3000);await b.settle(900);await b.move('d1','d8',0);await b.settle(1600);return {w,c:await rd()};};
    let A=null;try{A=await tenth();}catch(e){L.note(P+'the tenth solve: '+String(e.message||e).slice(0,140));}
    const c=A&&A.c;if(c&&process.env.CT_G454_SHOT)await b.page.screenshot({path:process.env.CT_G454_SHOT+'/454-'+geo+'-card.png'}).catch(()=>{});
    L.say(!!c&&/RANK UP!\s*Novice/.test(c.txt)&&/Next: \S+ Apprentice in 10 solves\./.test(c.txt),P+'TC-PZ12a DENOMINATOR the tenth Novice solve raised the card: "'+(c?c.txt.slice(0,110):'no card')+'"',{before:A&&A.w});
    if(c){const s=c.btns.find(x=>x.t==='Start Apprentice puzzles'),t=c.btns.find(x=>x.t==='Stay in Novice');const ok=(x)=>!!x&&x.h>=44-0.5&&x.inCard&&x.onScreen&&x.owns&&x.lines===1&&x.tw<=x.w+0.5&&x.fs>=14-0.01;
      L.say(c.btns.length===2&&ok(s)&&ok(t)&&t.tp>=s.b-0.5&&s.filled&&!t.filled&&c.cardOnScreen,P+'TC-PZ12b the card has two buttons, the first the louder: '+c.btns.map(x=>'"'+x.t+'" '+Math.round(x.w)+' x '+Math.round(x.h)+' at '+Math.round(x.tp)+(x.filled?', filled':', no face')).join('; ')+', the card '+Math.round(c.cardH)+' tall '+(c.cardOnScreen?'on':'OFF')+' the screen',{btns:c.btns});
      const go=await press(c,/^Start Apprentice puzzles$/);const z=await here();
      L.say(go&&!z.up&&z.n===1&&z.of===112&&z.tier==='Apprentice 0/10',P+'TC-PZ12c Start Apprentice puzzles opens the new tier at its first unsolved puzzle: '+(z.up?'the card is still up':'puzzle '+z.n+' of '+z.of+', '+z.tier),z);}
    if(ALL[geo]){let D=null;try{D=await tenth(APP3);}catch(e){L.note(P+'three Apprentice solved: '+String(e.message||e).slice(0,140));}
      const go=D&&await press(D.c,/^Start Apprentice puzzles$/);const z=await here();
      L.say(!!go&&!z.up&&z.n===4&&z.of===112&&z.tier==='Apprentice 3/10',P+'TC-PZ12d with that tier\'s first three already solved it opens the fourth: puzzle '+z.n+' of '+z.of+', '+z.tier,z);}
    {let E=null;try{E=await tenth();}catch(e){L.note(P+'stay: '+String(e.message||e).slice(0,140));}
      const st=E&&await press(E.c,/^Stay in Novice$/);const z=await here();let nx=null;if(st){await Z.tapAria(b,'Next puzzle',900).catch(()=>{});nx=await here();}
      L.say(!!st&&!z.up&&z.n===10&&z.of===111&&z.tier==='Novice 10/10'&&!!nx&&nx.n===11&&nx.of===111,P+'TC-PZ12e Stay in Novice goes on as before: puzzle '+z.n+' of '+z.of+', '+z.tier+', and Next is '+(nx&&nx.n)+' of '+(nx&&nx.of),{z,nx});}
    if(ALL[geo]){
      {let F=null,w=null;try{await Z.seedSolved(b,Z.FIRST9);await b.tile('Puzzles');await b.settle(500);await Z.tapBtn(b,/^🧩 Free play/,900);w=await here();
          for(let i=0;i<12&&w.n!==10;i++){await Z.tapAria(b,'Next puzzle',350);w=await here();}
          await b.move('d5','d8',0);await Z.waitMsg(b,/^✓/,3000);await b.settle(900);await b.move('d1','d8',0);await b.settle(1600);F=await rd();}catch(e){L.note(P+'free play: '+String(e.message||e).slice(0,140));}
        const names=F?F.btns.map(x=>x.t):[];const st=F&&await press(F,/^Stay in free play$/);const z=await here();
        L.say(!!F&&w.n===10&&w.free&&names.length===2&&names[0]==='Start Apprentice puzzles'&&names[1]==='Stay in free play'&&!!st&&!z.up&&z.free,P+'TC-PZ12f in free play the second button says so and stays there: "'+names.join('", "')+'", then '+(z.free?'still free play':z.t),{w,z,names});}
      {let G=null,w=null;try{const low=[];for(const s of LOW())low.push(...s);await Z.seedSolved(b,low.concat(LAST9));await Z.startTraining(b);await b.settle(400);w=await here();await b.move('d5','b6',0);await Z.waitMsg(b,/^✓/,3000);await b.settle(900);await b.move('b6','a4',0);await b.settle(1600);G=await rd();}catch(e){L.note(P+'top rank: '+String(e.message||e).slice(0,140));}
        const names=G?G.btns.map(x=>x.t):[];const go=G&&await press(G,/^Continue$/);const z=await here();
        L.say(!!G&&/RANK UP!\s*Grandmaster/.test(G.txt)&&names.length===1&&names[0]==='Continue'&&!!go&&!z.up,P+'TC-PZ12g on the top rank the card keeps Continue: "'+(G?G.txt.slice(0,100):'no card')+'", buttons "'+names.join('", "')+'"',{w,names,after:z});}}
    const bad=b.errs.filter(e=>!/RuntimeError: unreachable/.test(e));L.say(bad.length===0,P+'TC-PZ12h zero app errors ('+bad.length+')',bad.slice(0,2));
    await b.close();}
},'454-the-rank-up-card-offers-the-next-tier');
// ten ids of each of the seven lower tiers, worked out from chess.jsx the way PZ and PZ_TIERS are (gate 57's pzOrder), so a retuned rating moves them together
function LOW(){const fs=require('fs'),path=require('path');const src=fs.readFileSync(process.env.CT_SRC||path.join(__dirname,'..','..','chess.jsx'),'utf8');
  const a=src.indexOf('const PUZZLES=[');let i=src.indexOf('[',a),d=0,j=i;for(;j<src.length;j++){const c=src[j];if(c==='"'||c==="'"||c==='`'){const q=c;j++;while(j<src.length&&src[j]!==q){if(src[j]==='\\')j++;j++;}continue;}if(c==='[')d++;else if(c===']'){d--;if(d===0)break;}}
  const PUZZLES=Function('return '+src.slice(i,j+1))();const g=src.indexOf('const PZGEN_RAW='),gl=src.indexOf('\n',g);const RAW=JSON.parse(src.slice(src.indexOf('[',g),gl).replace(/;\s*$/,''));
  const PZ=PUZZLES.map((p,k)=>{const base=p.level==='Easy'?760:p.level==='Medium'?1240:1660;const bump=/trap|smother/i.test(p.motif)?150:0;return {id:'c'+k,rating:Math.min(2050,base+bump+(k%5)*13)};}).concat(RAW.map((p,k)=>({id:'g'+k,rating:p.r}))).sort((x,y)=>x.rating-y.rating);
  const N=PZ.length,out=[];for(let k=0;k<7;k++){const s=Math.round(N*k/8);out.push(PZ.slice(s,s+10).map(p=>p.id));}return out;}
