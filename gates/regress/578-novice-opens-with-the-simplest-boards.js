// gates/regress/578-novice-opens-with-the-simplest-boards.js - TC-PZ24 (US-R393)
// PZ24 (batch 18 #557, seat B8), jobs/novice-opens-with-the-simplest-boards-2026-12-23, from the second app audit of 23 Dec 2026 (docs/app-audit-2-puzzles, finding B3-11, checked by a second
// agent). His "Go" on that audit, Wed 23 Dec 2026.
// WHY. The puzzles stood in the order of their numbers alone, and ten solves open the next rank, so the road showed him the first ten of each rank. The 14 puzzles written by hand - the
// simplest boards there are, and the only ones whose hint and explanation a person wrote - stood at 96 to 723 of 890, none among the first ten of its rank. A beginner's first ten were
// seven mates in 2, a mate in 3, a fork and one mate in 1, with five more mates in 1 of the same number waiting behind them.
// WHAT IT READS. IN NODE (blocks order, rank): the app's own lines from PUZZLES to PZ_TIERS and its rank functions, run as they stand in chess.jsx (CT_SRC, else the repository's). The eight
// basic boards, the six others and the ORDER BEFORE are this file's own: the boards by their positions, the old rank of a puzzle by the rule as it was (rating alone, eight equal parts).
//  TC-PZ24a DENOMINATOR 890 puzzles, none twice, in eight ranks that follow on from each other.
//  TC-PZ24b the first ten of Novice hold the eight basic boards, in the audit's order, each at the lowest number there is and called Easy.
//  TC-PZ24c the five other opening traps and the smothered mate stand at the start of the rank they were in.
//  TC-PZ24d after those the numbers never fall inside a rank, and of two puzzles with one number the shorter comes first.
//  TC-PZ24e no rank's average length is below the rank before it.
//  TC-PZ24f no other puzzle changes its rank.
//  TC-PZ24g WHOEVER HAD A RANK KEEPS IT: over 20,000 made-up sets of solved puzzles and over sets that hold exactly ten of a rank with the hand written ones among them, the rank is never lower
//           than the old order gave; and every id he can have solved is still in the pack.
//  TC-PZ24n WHAT HE WINS IS ENOUGH TO WIN (the final read of batch 18, puzzles-tactics-5: "win the queen" on the fork board, the seventh he meets, led to king and knight against a bare king):
//           every puzzle of the pack is replayed to its last board, and there he has mated, or has a pawn, a rook, a queen or two small pieces left.
//  TC-PZ24h (must not) for a new player the eight count in Novice alone: with the marks the app writes today no later rank starts with some of them done.
// IN THE BROWSER, his phone and 320x568 (block road): a fresh phone, Start training, and the ten puzzles as they come, each played by hand to its end and left by Next.
//  TC-PZ24i the first eight are the eight boards and the numbers run 1 to 10; each solve says so and can be read to its last word; the board stays where it is.
//  TC-PZ24j the tenth solve raises RANK UP, and the Journey then says 1 of 8 ranks reached and 10 solved.
//  TC-PZ24k his store holds the ten by their ids.
// (block kept, his phone): a phone from before, with exactly ten solved in each of the first four ranks and the four boards that came down to Novice among them.
//  TC-PZ24l the Journey says 4 of 8 ranks reached and works on Skilled, as it did; and all his solved puzzles are still counted.
//  TC-PZ24m zero app errors.
// KNOW ITS LIMIT: which boards are the simplest is the audit's reading, not this gate's. The made-up sets are drawn with a fixed seed. A phone that still runs the older app marks a solve of one
// of the four as an old one, which is right: there it stood in its later rank.
// ITS CONTROLS on the two node blocks are below; the browser blocks (road, kept) have not been run with a break yet: gates/pairs/jobs/novice-opens-with-the-simplest-boards-2026-12-23.json.
// CONTROL-RECORD: f37831de 2026-12-24 total=8 red=5 scope=env:CT_G578_BLOCKS=order,rank,CT_SRC=chess.jsx-md5-f94b3b3e04de how=THE TREE BEFORE (the build branch's chess.jsx without PZ24): TC-PZ24b, c, d, e and h red, a, f and g green; the real tree 8 of 8
// CONTROL-RECORD: f37831de 2026-12-24 total=8 red=2 scope=env:CT_G578_BLOCKS=order,rank,CT_SRC=break-the-hand-written-boards-have-no-place how=the hand written boards stand by their number again: TC-PZ24b and c red
// CONTROL-RECORD: f37831de 2026-12-24 total=8 red=1 scope=env:CT_G578_BLOCKS=order,rank,CT_SRC=break-the-longer-puzzle-comes-first how=of two with one number the longer comes first: TC-PZ24d red alone
// CONTROL-RECORD: f37831de 2026-12-24 total=8 red=1 scope=env:CT_G578_BLOCKS=order,rank,CT_SRC=break-a-moved-board-no-longer-counts-where-it-stood how=a moved board counts in Novice alone, also for a solve from before: TC-PZ24g red alone (2,122 of 22,000 sets lose a rank)
// CONTROL-RECORD: f37831de 2026-12-24 total=8 red=1 scope=env:CT_G578_BLOCKS=order,rank,CT_SRC=break-a-new-solve-counts-in-the-later-rank-too how=every solve is marked as an old one: TC-PZ24h red alone (Apprentice starts at 1, Adept at 3)
// CONTROL-RECORD: 9f56b695 2026-12-25 total=9 red=4 scope=env:CT_G578_BLOCKS=order,rank,CT_SRC=break-the-fork-board-is-a-dead-draw how=the fork board without its pawn (the final read, B45): TC-PZ24n red (puzzle 7 leaves him a knight), and b, f and h, which find that board by its position; the real tree 9 of 9
// CT_G578_BLOCKS=order,rank,road,kept CT_G578_GEOS=kunal761,se run parts of it (never the graded run).
// THE ENGINE BRANCH [batch 18 QA49, B17]: every launch passes ct_pool '3', and no line depends on it: a puzzle's answers are the pack's own. The single worker and the built-in engine (the launch option engineFail; gates 34, 86, 110 and 146) are not run.
const L=require('../lib');const Z=require('../drive/puzzles');const E=require('../engine-extract');const fs=require('fs'),path=require('path');
const BLOCKS=(process.env.CT_G578_BLOCKS||'order,rank,road,kept').split(','),GEOS=(process.env.CT_G578_GEOS||'kunal761,se').split(',');const on=(k)=>BLOCKS.includes(k);
const NAME={kunal761:'his phone',se:'320x568'};
const SRC=(()=>{try{return fs.readFileSync(process.env.CT_SRC||path.join(__dirname,'..','..','chess.jsx'),'utf8').split('\n');}catch(e){return [];}})();
const APP=(()=>{try{const a=SRC.findIndex(l=>l.startsWith('const PUZZLES=[')),z=SRC.findIndex(l=>l.startsWith('const PZ_TIERS='));const f=SRC.filter(l=>/^(const pzSolvedInTier=|const pzMark=|const pzTierN=|function pzRank\()/.test(l));
  return Function(SRC.slice(a,z+1).join('\n')+'\n'+f.join('\n')+';return {PZ,TIERS:PZ_TIERS,HAND:PUZZLES,rank:pzRank,mark:typeof pzMark==="function"?pzMark:()=>1,n:typeof pzTierN==="function"?pzTierN:pzSolvedInTier};')();}catch(e){return {PZ:[],TIERS:[],HAND:[],rank:()=>-1,mark:()=>1,n:()=>0,err:String(e.message||e)};}})();
// the eight basic boards in the audit's order, and the six others, by their positions
const EIGHT=[['the two-rook ladder','7k/R7/1R6/8/8/8/8/6K1 w'],['king and queen mate','7k/8/5K2/8/8/8/6Q1/8 w'],['back-rank mate, the queen','6k1/5ppp/8/8/8/8/8/3Q2K1 w'],['back-rank mate, the rook','6k1/5ppp/8/8/8/8/5PPP/4R1K1 w'],
  ['queen and bishop mate','5rk1/5ppp/8/7Q/8/3B4/8/6K1 w'],['Scholar\'s Mate','r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w'],['the knight fork','q3k3/8/8/1N6/8/8/7P/4K3 w'],['the skewer','8/8/8/r3k3/8/8/8/4K2R w']];
const SIX=[['the Kieninger Trap','r1b1k2r/ppppqppp/2n5/4n3/1PP2B2/5N2/1P1NPPPP/R2QKB1R b'],['the smothered mate','5r1k/6pp/7N/3Q4/8/8/8/6K1 w'],['Légal\'s Mate','rn1qkbnr/ppp2p1p/3p2p1/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R w'],
  ['the Stafford trap','r1bqk2r/ppp2ppp/2p2n2/2b3B1/4P3/3P4/PPP2PPP/RN1QKB1R b'],['the Lasker Trap','rnbqk1nr/ppp2ppp/8/4P3/1BP5/8/PP2KpPP/RN1Q1BNR b'],['the Blackburne trap','r1bqkbnr/pppp1ppp/8/4N3/2BnP3/8/PPPP1PPP/RNBQK2R b']];
const at=(fen)=>APP.PZ.findIndex(p=>String(p.fen).indexOf(fen)===0);const hand=(p)=>/^c\d/.test(p.id);
// the order as it was: the hand written ones' numbers by the old rule, the rating alone, eight equal parts; OLD[id] is the rank, 0 to 7
const OLD=(()=>{const c=APP.HAND.map((p,i)=>({id:'c'+i,r:Math.min(2050,(p.level==='Easy'?760:p.level==='Medium'?1240:1660)+(/trap|smother/i.test(p.motif)?150:0)+(i%5)*13)}));const g=APP.PZ.filter(p=>!hand(p)).slice().sort((a,b)=>(+a.id.slice(1))-(+b.id.slice(1))).map(p=>({id:p.id,r:p.rating}));
  const l=c.concat(g).sort((a,b)=>a.r-b.r),o={};for(let k=0;k<8;k++)for(const p of l.slice(Math.round(l.length*k/8),Math.round(l.length*(k+1)/8)))o[p.id]=k;return o;})();
const oldRank=(S)=>{const n=Array(8).fill(0);for(const id in S)if(S[id]&&OLD[id]!==undefined)n[OLD[id]]++;let r=0;while(r<8&&n[r]>=10)r++;return r;};
const few=(l)=>l.length?': '+l.slice(0,4).join('; '):'';

function order(){const PZ=APP.PZ,T=APP.TIERS;const ids=PZ.map(p=>p.id);
  L.say(PZ.length===890&&new Set(ids).size===890&&T.length===8&&T.every((t,i)=>t.start===(i?T[i-1].end:0)&&t.end-t.start===t.count&&t.ids.length===t.count)&&T[7].end===890,'node: TC-PZ24a DENOMINATOR '+PZ.length+' puzzles, '+new Set(ids).size+' of them different, in '+T.length+' ranks of '+T.map(t=>t.count).join(', ')+(APP.err?' ('+APP.err+')':''));if(PZ.length!==890||T.length!==8)return;
  {const n=EIGHT.map(([w,f])=>at(f)),lo=Math.min(...PZ.map(p=>p.rating)),odd=EIGHT.map(([w,f],i)=>n[i]===i?null:w+' is number '+(n[i]+1)).filter(Boolean),hard=n.filter(i=>i>=0).map(i=>PZ[i]).filter(p=>p.rating!==lo||p.level!=='Easy').map(p=>p.id+' '+p.rating+' '+p.level);
    L.say(n.every(i=>i>=0&&i<10&&i<T[0].end)&&odd.length===0&&hard.length===0,'node: TC-PZ24b the first ten of Novice hold the eight basic boards, the easiest first, each at '+lo+' and Easy'+few(odd.concat(hard)),{n,first:PZ.slice(0,10).map(p=>p.id+' '+p.rating+' '+p.motif)});}
  {const bad=[];for(const [w,f] of SIX){const i=at(f),p=PZ[i],k=p?T.findIndex(t=>i>=t.start&&i<t.end):-1;const mates=k<0?0:T[k].ids.filter(id=>/^c\d/.test(id)).length;if(!p||k!==OLD[p.id]||i-T[k].start>=mates)bad.push(w+(p?' is number '+(i-T[k].start+1)+' of '+T[k].name:' is not there'));}
    L.say(bad.length===0,'node: TC-PZ24c the five other opening traps and the smothered mate head the rank they were in'+few(bad),bad);}
  {const fall=[],long=[];let same=0;for(const t of T){const l=PZ.slice(t.start,t.end).filter(p=>!hand(p));for(let i=1;i<l.length;i++){if(l[i].rating<l[i-1].rating)fall.push(l[i-1].id+' '+l[i-1].rating+' then '+l[i].id+' '+l[i].rating);if(l[i].rating===l[i-1].rating){same++;if(l[i].sol.length<l[i-1].sol.length)long.push(l[i-1].id+' ('+l[i-1].sol.length+' moves) before '+l[i].id+' ('+l[i].sol.length+'), both '+l[i].rating);}}}
    L.say(same>100&&fall.length===0&&long.length===0,'node: TC-PZ24d after them the numbers never fall inside a rank ('+fall.length+' do'+few(fall)+'), and of the '+same+' neighbours with one number the shorter comes first ('+long.length+' do not'+few(long)+')',{same,fall:fall.length,long:long.length});}
  {const av=T.map(t=>{const l=PZ.slice(t.start,t.end);return l.reduce((n,p)=>n+p.sol.length,0)/l.length;});const bad=av.map((v,i)=>i&&v<av[i-1]?T[i].name+' '+v.toFixed(3)+' under '+av[i-1].toFixed(3):null).filter(Boolean);
    L.say(bad.length===0&&av[0]>0,'node: TC-PZ24e no rank\'s average length is below the rank before it: '+av.map(v=>v.toFixed(3)).join(', ')+few(bad),av);}
  {const dead=[],off=[];let mates=0,novice=0;for(const p of PZ){let g=E.fromFEN(p.fen);const me=g.turn;try{p.sol.forEach((s,k)=>{g=E.makeMove(g,E.findMoveBySAN(g,s));if(p.reply&&p.reply[k]&&k<p.sol.length-1)g=E.makeMove(g,E.findMoveBySAN(g,p.reply[k]));});}catch(e){off.push(p.id);continue;}
     if(E.getStatus(g)==='checkmate'){mates++;continue;}if(PZ.indexOf(p)<T[0].end)novice++;const his=g.board.flat().filter(x=>x&&x.c===me&&x.t!=='k').map(x=>x.t);if(!his.some(t=>'prq'.includes(t))&&his.length<2)dead.push('puzzle '+(PZ.indexOf(p)+1)+' ('+p.id+', '+p.goal+') leaves him '+(his.length?'a '+(his[0]==='n'?'knight':'bishop'):'nothing'));}
   L.say(off.length===0&&mates>200&&novice>=20&&dead.length===0,'node: TC-PZ24n what he wins is enough to win: of '+PZ.length+' puzzles '+mates+' mate, and at the end of every other one ('+novice+' of them in Novice) he has a pawn, a rook, a queen or two pieces ('+dead.length+' have not'+few(dead.concat(off))+')',{dead,off});}
  {const down=new Set(EIGHT.map(([w,f])=>(PZ[at(f)]||{}).id)),mv=[];T.forEach((t,k)=>t.ids.forEach(id=>{if(OLD[id]!==k&&!down.has(id))mv.push(id+' '+OLD[id]+' to '+k);}));L.say(Object.keys(OLD).length===890&&mv.length===0,'node: TC-PZ24f no other puzzle changes its rank ('+mv.length+' do'+few(mv)+')',mv.length);}}

function rank(){const PZ=APP.PZ,T=APP.TIERS;if(PZ.length!==890||T.length!==8){L.say(false,'node: TC-PZ24g the pack could not be read',APP.err);return;}
  let seed=578;const rnd=()=>{seed=(seed*1103515245+12345)%2147483648;return seed/2147483648;};const ids=Object.keys(OLD);let n=0,top=0;const lost=[];const see=(S,w)=>{n++;const a=oldRank(S),b=APP.rank(S);if(a>top)top=a;if(b<a)lost.push(w+': '+a+' became '+b);};
  for(let k=0;k<20000;k++){const S={},d=[0.02,0.05,0.09,0.1,0.12,0.15,0.3,0.6][k%8];for(const id of ids)if(rnd()<d)S[id]=1;see(S,'a set of '+Object.keys(S).length);}
  const by=Array.from({length:8},(_,k)=>ids.filter(id=>OLD[id]===k));for(let k=0;k<2000;k++){const S={};for(const l of by){const pick=l.filter(id=>/^c/.test(id)).slice(0,10);while(pick.length<10){const id=l[Math.floor(rnd()*l.length)];if(!pick.includes(id))pick.push(id);}pick.forEach(id=>{S[id]=1;});}see(S,'ten of each rank, the hand written ones among them');}
  const here=new Set(PZ.map(p=>p.id)),gone=ids.filter(id=>!here.has(id));
  L.say(n===22000&&top===8&&lost.length===0&&gone.length===0,'node: TC-PZ24g over '+n+' sets of solved puzzles (up to all 8 ranks) nobody\'s rank falls ('+lost.length+' do'+few(lost)+'), and every puzzle he can have solved is still there ('+gone.length+' are not)',{lost:lost.length,gone:gone.length});
  {const S={};EIGHT.forEach(([w,f])=>{const p=PZ[at(f)];if(p)S[p.id]=APP.mark(p.id);});const c=T.map((t,k)=>APP.n(S,k));L.say(Object.keys(S).length===8&&c[0]===8&&c.slice(1).every(x=>x===0),'node: TC-PZ24h (must not) a new player who has solved the eight has '+c[0]+' in Novice and '+c.slice(1).join(', ')+' in the ranks after it',{S,c});}}

// ── the screen ──
const count=(b)=>b.page.evaluate(()=>{const e=document.querySelector('[data-ct="pz-count"]');const m=e&&/(\d+) of (\d+)/.exec((e.getAttribute('aria-label')||'')+' '+(e.innerText||'').replace(/\s+/g,' '));return m?[+m[1],+m[2]]:null;});
const page=(b)=>b.page.evaluate(()=>(document.getElementById('root').innerText||'').replace(/\s+/g,' ').trim());
const marks=(b)=>b.page.evaluate((k)=>{try{return (JSON.parse(localStorage.getItem(k)||'{}')||{}).solved||{};}catch(e){return {};}},Z.PZKEY);
const up=(b)=>b.page.evaluate(()=>[...document.querySelectorAll('div')].some(d=>d.children.length===0&&/^RANK UP!$/.test((d.textContent||'').trim())));
async function solve(b,p){let g=E.fromFEN(p.fen);for(let k=0;k<p.sol.length;k++){const m=E.findMoveBySAN(g,p.sol[k]);await b.move(E.rc2sq(m.fr,m.fc),E.rc2sq(m.tr,m.tc),0);g=E.makeMove(g,m);if(k<p.sol.length-1){await Z.waitMsg(b,/^✓/,3500);await b.settle(900);const r=p.reply&&p.reply[k];if(r)g=E.makeMove(g,E.findMoveBySAN(g,r));}}const w=await Z.waitMsg(b,/^🎉/,4000);await b.settle(1500);return w?w.text:'';}
async function road(geo){const P=NAME[geo]+': ';const b=await L.launch(L.geoOpts({geo,dev:false,name:'g578-road-'+geo,store:{ct_pool:'3'}}));let err='';const rows=[];let card=false,j='',S={};
  try{await b.open();await Z.fresh(b);await Z.startTraining(b);
    for(let i=0;i<10;i++){const p=APP.PZ[i];const c=await count(b),there=!!p&&await Z.isUp(b,p),m0=await b.metrics();if(!there){rows.push({i,c,there});break;}const say=await solve(b,p),s=await Z.said(b),m1=await b.metrics();
      rows.push({i,c,there,say,read:!!s&&(s.reach===s.chars||s.painted===s.chars)&&s.outX===0,bd:[m0,m1].map(m=>m.board?[m.board.left,m.board.top,m.board.w].map(v=>Math.round(v*2)/2).join(','):'')});
      if(i<9){await Z.tapAria(b,'Next puzzle',900);}else card=await up(b);if(i===0||i===7)await b.shot('557-pz24-'+(i+1)+'-'+geo);}
    if(card){await b.shot('557-pz24-rank-up-'+geo);await Z.tapBtn(b,Z.RANK_STAY,700);await Z.tapAria(b,'Back to Journey',800);j=await page(b);}S=await marks(b);
  }catch(e){err=String(e&&e.message||e).split('\n')[0].slice(0,200);}
  const eight=EIGHT.map(([w,f],i)=>APP.PZ[i]&&APP.PZ[i].fen.indexOf(f)===0).every(Boolean),bad=rows.filter(r=>!r.there||!r.c||r.c[0]!==r.i+1||!/^🎉 Solved!/.test(r.say||'')||!r.read).map(r=>'number '+(r.i+1)+' reads '+(r.c&&r.c.join(' of '))+(r.there?', "'+String(r.say).slice(0,50)+'"'+(r.read?'':', NOT READ TO ITS END'):', NOT THE PUZZLE THE PACK HAS THERE')),bds=[...new Set(rows.flatMap(r=>r.bd||[]))];
  L.say(!err&&rows.length===10&&eight&&bad.length===0&&bds.length===1,P+'TC-PZ24i a fresh phone, Start training: ten puzzles as they come, the eight basic boards first, each played to its end ('+rows.map(r=>APP.PZ[r.i]&&APP.PZ[r.i].id).join(' ')+')'+few(bad)+'; the board is at '+bds.join(' and ')+(err?' ('+err+')':''),{rows:rows.map(r=>[r.i+1,r.c,r.say&&r.say.slice(0,60)])});
  L.say(card&&/1 of 8 ranks reached/.test(j)&&/10 solved/.test(j),P+'TC-PZ24j the tenth solve raises RANK UP ('+card+'), and the Journey says "'+((/\d+ of 8 ranks reached · \d+ solved/.exec(j)||[j.slice(0,80)])[0])+'"',{j:j.slice(0,200)});
  const want=APP.PZ.slice(0,10).map(p=>p.id).sort().join(' '),have=Object.keys(S).sort().join(' ');L.say(want===have,P+'TC-PZ24k his store holds the ten by their ids: '+have,S);
  L.say(b.errs.length===0,P+'TC-PZ24m the road: zero app errors',b.errs.slice(0,3));await b.close();}
async function kept(){const P='his phone: ';const ids=[];for(let k=0;k<4;k++){const l=Object.keys(OLD).filter(id=>OLD[id]===k);ids.push(...l.filter(id=>/^c/.test(id)).concat(l.filter(id=>/^g/.test(id))).slice(0,10));}
  const down=EIGHT.map(([w,f])=>(APP.PZ[at(f)]||{}).id).filter(id=>OLD[id]>0);const b=await L.launch(L.geoOpts({geo:'kunal761',dev:false,name:'g578-kept',store:{ct_pool:'3'}}));let j='',err='',n=0;
  try{await b.open();await Z.seedSolved(b,ids);await b.tile('Puzzles');await b.settle(700);j=await page(b);n=Object.keys(await marks(b)).length;await b.shot('557-pz24-kept');}catch(e){err=String(e&&e.message||e).split('\n')[0].slice(0,200);}
  L.say(ids.length===40&&down.length===4&&down.every(id=>ids.includes(id))&&oldRank(Object.fromEntries(ids.map(id=>[id,1])))===4,P+'TC-PZ24l PRECONDITION forty solved puzzles, ten in each of the first four ranks as they were, hold the four boards that came down to Novice ('+down.join(' ')+')');
  L.say(!err&&/4 of 8 ranks reached/.test(j)&&/Skilled puzzles · 0 of 10/.test(j)&&/40 solved/.test(j)&&n===40,P+'TC-PZ24l he is still at 4 ranks and works on Skilled: "'+((/\S+ puzzles · \d+ of \d+ \d+ of 8 ranks reached · \d+ solved/.exec(j)||[j.slice(0,120)])[0])+'"'+(err?' ('+err+')':''),{j:j.slice(0,240),n});
  L.say(b.errs.length===0,P+'TC-PZ24m the phone from before: zero app errors',b.errs.slice(0,3));await b.close();}

L.run(async()=>{if(on('order'))order();if(on('rank'))rank();if(on('road'))for(const g of GEOS)await road(g);if(on('kept')&&GEOS.includes('kunal761'))await kept();},'578-novice-opens-with-the-simplest-boards');
