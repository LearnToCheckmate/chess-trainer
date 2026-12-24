'use strict';
// GEOMETRY [batch 17 B4, QA9; jobs/harness-names-three-of-seven-geometries-2026-09-27]: the shorter-phone column (kunal, 375x679): its assertions read the app's mistake-ladder sentence checks, which the screen size does not change; it was written there and kept.
// gates/regress/307-ladder-claims-are-checked.js - THE MISTAKE LADDER'S SENTENCE IS CHECKED ON THE BOARD BEFORE IT IS SHOWN. US-R127 / TC-R560a..e.
//
// WHY [#554 seat B4, item 83: jobs/explanation-claims-are-checked-before-they-are-shown-2026-12-01, its NON-BRILLIANT half; the orch2
// verdict "gap: ... only the Brilliant sentence is checked: the mistake ladder W1 to W8 ... are not"]. Kunal, 27 Nov 2026: "what's the
// point of being able to give if people will lose confidence in the explanations even if one of them is wrong". The Brilliant sentence got
// its checker at 4cb9b7bd (gate 271). This gate holds the same for the sentence a slip carries (Blunder, Mistake, Inaccuracy, Miss): the
// ladder's rungs W1 to W6 (rtLadder0) are read back by ladderClaimCheck, which reads THE SENTENCE and checks each claim with legal moves -
// the quoted move is the ladder's and legal, a mate is checkmate, a mate in two is forced, a named piece stands on its named square, "can be
// taken" is a legal capture, "for nothing" leaves no legal recapture, "attacking X and Y" is a legal capture of each, "short of defenders"
// wins material for the side capturing, and "taking it with A loses your X to B" costs more than it wins back. A rung that fails falls back
// to W8 (rtLadder), which says nothing it has not seen. Great, the drill's why and Brilliant are NOT read here (Brilliant is parked, his word
// of 1 Dec 12:37pm ET; Great and the drill why were left out of this seat's job by the lead's message of 9:37pm ET).
// WHAT IT READS: chess.jsx through gates/engine-extract.js (CT_SRC=<a chess.jsx> for a control); his 40 recorded games
// (gates/fixtures/kunal/kunal-40.pgn + kunal-40-evals.json), graded by the tree's own sfGradePly - no engine, no browser. THE CHECKER IS
// ALWAYS THE WORKING TREE'S (a second engine-extract over ../chess.jsx, as gates/measure-brilliant-554.js does), so a BEFORE tree's
// sentences are judged by the same instrument as the AFTER tree's; on a tree with no checker the lines below go red, not vacuous.
// MEASURED (1 Dec 2026, about 10:10pm ET, on this commit's chess.jsx): 566 ladder plies in his games, 259 carry a rung sentence, 10 of them
// fail the checker before the fix (7 'short of defenders' where the captures win nothing, 2 'loses your queen' where it is won straight
// back, 1 fork whose bishop is pinned to its king) and 0 after.
//  TC-R560a every rung sentence the review shows over his games passes the checker (0 failures).
//  TC-R560b each of the ten false sentences, by ply: the review line does not carry it, the ladder returns W8 and says which rung it
//           refused, and Coach's take does not name it either. RE-KEYED RV85 (batch 18, B12): the take says what a slip cost in words of its own (takeCost), so a refused claim is
//           looked for there by what it claims - a piece lost, a fork; a source from before RV85 is read through coachWorst, by the sentence itself, as it was.
//  TC-R560c the refused set over his games is exactly those plies (ten until #555 B2, twelve then: two W5 plies fall through to a refused W6; nine since batch 18 RV81: three are not made at all) (a parse or rule change that refuses more or fewer is seen here).
//  TC-R560d every rung sentence in his games is READ by the checker (no 'sentence not read'), so the check cannot pass by not parsing.
//  TC-R560e the checker is not a rubber stamp: it accepts the other 249 rung sentences (no blanket refusal), with each rung W1..W6 met.
// ON THE REAL TREE: 16 pass, 0 fail on chess.jsx db1181adf33a (commit a9092495), 1 Dec 2026, about 2 min 10 s in node.
// CONTROL-RECORD: a9092495 2026-12-01 total=16 red=11 scope=env:CT_SRC=chess.jsx-of-945a1c05-md5-c76abae286e6 how=#554 seat B4 item 83: THE TREE BEFORE (the lead head this seat branched from, no ladderClaimCheck, rtLadder shows every rung) - TC-R560a red (10 of 259 shown sentences fail) and all ten TC-R560b lines red (the false W6 and W4 sentences are the rung shown); the PRECONDITIONs, c, d and e stay green because they read the working tree's checker, by design
// CONTROL-RECORD: 6d207f1b 2026-12-08 total=18 red=13 scope=env:CT_SRC=ctl307-chess.jsx-md5-c83f69e28977 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16): THE SUBJECT REMOVED on 52a9848d's chess.jsx - rtLadder returns every rung without reading ladderClaimCheck (sed 's/  if(ck.ok)return r;const f=rtLadder0/  return r;const f=rtLadder0/') - TC-R560a (12 of 238 fail) and the twelve TC-R560b plies red
// CT_G307_GAMES=n walks the first n games only and SAYS so (a probe); gates.sh never sets it.
const L=require('../lib');
const E=require('../engine-extract.js');
const fs=require('fs'),path=require('path');
const CK=(()=>{const k=require.resolve('../engine-extract.js');const keep=require.cache[k];delete require.cache[k];const sv=process.env.CT_SRC;delete process.env.CT_SRC;
  let m=null;try{m=require('../engine-extract.js');}catch(e){m=null;}if(sv!==undefined)process.env.CT_SRC=sv;require.cache[k]=keep;return m&&typeof m.ladderClaimCheck==='function'?m:null;})();
console.log('307-ladder-claims-are-checked: MEASURING chess.jsx '+E.SRC_PATH+' md5 '+E.SOURCE_MD5+' | checker from '+(CK?CK.SRC_PATH+' md5 '+CK.SOURCE_MD5:'NONE'));
const FX=path.join(__dirname,'..','fixtures','kunal');
const P=fs.readFileSync(path.join(FX,'kunal-40.pgn'),'utf8').split(/(?=\[Event )/).map(s=>s.trim()).filter(s=>/^\[/.test(s));
const D=JSON.parse(fs.readFileSync(path.join(FX,'kunal-40-evals.json'),'utf8'));
// THE TEN, measured on the working tree's raw ladder (rtLadder0) over his games: game id, ply as named, the refused rung
const TEN=[['2497268203','21.Bf5','W6'],['834807994237','11...Bg4','W6'],['834807994237','13...f5','W6'],
  ['819666643243','31...Ke7','W6'],['980556878','29...Qxg4+','W4'],['810071011600','7.Nxe5','W6'],
  ['810071011600','20.Rg1','W6'],['807292780538','15...h5','W6'],
  // #555 B2 (jobs/explanations-rebuilt-on-engine-facts-with-one-checker-and-a-truth-gate-2026-12-04): with no engine fact sheet the ladder
  // names no threat (W5 is the engine's now), so these two plies fall through to a W6 sentence - which the checker refuses (measured 8 Dec)
  ['826890289337','16.Qd3','W6']];
// RE-KEYED [batch 18 RV81, the reason for a slip is true and says what it cost]: three of the twelve ('Bishop and knight both aim at Black’s pawn on e5, and only Black’s pawn guards it' of 8...Bg6 and
// 9...Qd7, the pawn on g4 of 26.g4) are not made at all now: the ladder asks what the captures there win before it says it. Nothing is left to refuse, and the sentence must not be back
const GONE=[['824049132333','26.g4',/both aim at White’s pawn on g4/],['819148287793','9...Qd7',/both aim at Black’s pawn on e5/],['819148287793','8...Bg6',/both aim at Black’s pawn on e5/]];
const TC=typeof E.takeCost==='function';   // RV85
const NG=process.env.CT_G307_GAMES?parseInt(process.env.CT_G307_GAMES,10):Infinity;

L.run(async()=>{
  if(NG<Infinity)L.note('CT_G307_GAMES='+NG+': the first '+NG+' games only - a probe, never the suite');
  L.say(!!CK,'TC-R560 PRECONDITION the working tree\'s checker (ladderClaimCheck) loaded from '+(CK&&CK.SRC_PATH));
  if(!CK)return;
  const rows=[];let games=0,plies=0;const t0=Date.now();
  for(const url of Object.keys(D.games)){if(games>=NG)break;const G=D.games[url];const R=E.loadSANs(E.parsePGN(P[G.gi]));if(!R.ok)continue;const e=G.entry;const N=R.plies.length;if(e.evW.length<N+1)continue;
    games++;plies+=N;const A=[];
    for(let i=0;i<N;i++){const h=E.gradeHist(R,e.evW,e.bU,i);A.push(E.sfGradePly(R.positions[i],R.plies[i].move,e.evW[i],e.evW[i+1],e.ev2W[i],e.bU[i],e.aU[i],null,undefined,true,h));}
    const rv={analysis:A,plies:R.plies,positions:R.positions,summary:{book:0}};const id=url.split('/').pop();
    for(let i=0;i<N;i++){const a=A[i];const Lb=E.effLabel(a.cls,i,0);if(!/^(Blunder|Mistake|Inaccuracy|Miss)$/.test(Lb))continue;
      const ctx={pos:R.positions[i],ply:R.plies[i],next:A[i+1],nextPly:R.plies[i+1],nextPos:R.positions[i+1],moveNo:Math.floor(i/2)+1,label:Lb,userColor:null,maxw:150};
      const shown=E.rtLadder(a,ctx,E.rtV(null),Lb);const raw=CK.rtLadder0(a,ctx,CK.rtV(null),Lb,false);
      rows.push({id,i,mv:(Math.floor(i/2)+1)+(i%2?'...':'.')+R.plies[i].san,shown,raw,ckShown:CK.ladderClaimCheck(a,ctx,shown),ckRaw:CK.ladderClaimCheck(a,ctx,raw),
        line:(()=>{try{const t=E.reviewText(a,ctx);return t?((t.line||'')+' | '+(t.more||'')):'';}catch(x){return 'THREW '+x.message;}})(),
        coach:(()=>{try{if(TC){const s=E.takeSlip(rv,i,null);return s?E.takePick(E.takeCost(s,E.rtV(null))):'';}return (E.coachWorst(rv,i,null)||{}).why||'';}catch(x){return 'THREW '+x.message;}})()});}}
  const rung=rows.filter(r=>r.shown&&r.shown.w!=='W8'&&r.shown.t),rawRung=rows.filter(r=>r.raw&&r.raw.w!=='W8'&&r.raw.t);
  L.say(games>0&&rows.length>0&&rung.length>0,'TC-R560 PRECONDITION his games walked: '+games+' games, '+plies+' plies, '+rows.length+' graded slips, '+rung.length+' rung sentences shown ('+Math.round((Date.now()-t0)/1000)+' s)');

  // a. every rung sentence shown passes
  const bad=rung.filter(r=>!r.ckShown.ok);
  L.say(bad.length===0,'TC-R560a every rung sentence the review shows over his games passes the checker ('+bad.length+' of '+rung.length+' fail)',bad.slice(0,10).map(r=>({g:r.id,ply:r.mv,w:r.shown.w,t:r.shown.t,why:r.ckShown.why})));

  // b. the ten, one line each
  for(const [g,mv,w] of TEN){const r=rows.find(x=>x.id===g&&x.mv===mv);
    if(!r){L.say(NG<Infinity,'TC-R560b '+g+' '+mv+': the ply is in the corpus walked'+(NG<Infinity?' (not walked: CT_G307_GAMES)':''));continue;}
    const said=[r.raw&&r.raw.t,r.raw&&r.raw.short].filter(Boolean);
    const inLine=said.filter(s=>r.line.indexOf(s)>=0),inCoach=TC?(/^\S+ (?:lost |allowed \S+, (?:forking |a fork))/.test(r.coach)||!r.coach||/^THREW/.test(r.coach)?[r.coach||'nothing']:[]):said.filter(s=>r.coach===s);
    L.say(!!r.raw&&r.raw.w===w&&!r.ckRaw.ok&&r.shown.w==='W8'&&r.shown.refused===w&&inLine.length===0&&inCoach.length===0,
      'TC-R560b '+g+' '+mv+': the '+w+' sentence ("'+(r.raw&&r.raw.t||'').slice(0,90)+'") fails ('+(r.ckRaw.why||[]).join('; ')+') and is not shown: the ladder gives '+(r.shown&&r.shown.w)+' (refused '+(r.shown&&r.shown.refused)+'), the line reads "'+r.line.slice(0,110)+'"',{inLine,inCoach,coach:r.coach});}

  for(const [g,mv,re] of GONE){const r=rows.find(x=>x.id===g&&x.mv===mv);if(!r){L.say(NG<Infinity,'TC-R560b '+g+' '+mv+': the ply is in the corpus walked'+(NG<Infinity?' (not walked: CT_G307_GAMES)':''));continue;}
    L.say(!!r.raw&&r.raw.w==='W8'&&!r.raw.t&&!re.test(r.line)&&!re.test(r.coach),'TC-R560b '+g+' '+mv+': the false W6 sentence is not made at all (the ladder gives '+(r.raw&&r.raw.w)+'), and the line reads "'+r.line.slice(0,110)+'"',{raw:r.raw&&r.raw.t,coach:r.coach});}

  // c. the refused set is exactly the ten
  const refused=rawRung.filter(r=>!r.ckRaw.ok).map(r=>r.id+' '+r.mv+' '+r.raw.w).sort(),want=TEN.map(x=>x.join(' ')).sort();
  if(NG===Infinity)L.say(JSON.stringify(refused)===JSON.stringify(want),'TC-R560c the checker refuses exactly the '+want.length+' named rung sentences over his games ('+refused.length+')',{extra:refused.filter(x=>!want.includes(x)),missing:want.filter(x=>!refused.includes(x))});

  // d. every rung sentence is read
  const unread=rawRung.filter(r=>r.ckRaw.why.some(y=>/not read|names no|threw/.test(y)));
  L.say(rawRung.length>0&&unread.length===0,'TC-R560d every rung sentence in his games is read by the checker ('+unread.length+' of '+rawRung.length+' not read)',unread.slice(0,5).map(r=>({g:r.id,ply:r.mv,t:r.raw.t,why:r.ckRaw.why})));

  // e. not a rubber stamp
  const pass=rawRung.filter(r=>r.ckRaw.ok);const met={};pass.forEach(r=>{met[r.raw.w]=(met[r.raw.w]||0)+1;});
  // #555 B2: W5 is now the ENGINE'S threat (a.fx, factSheet) and these rows carry no sheet, so W5 must be absent here (gate 318 holds it
  // with the engine facts); every other rung is still met
  L.say(pass.length===rawRung.length-refused.length&&['W1','W2','W3','W4','W6'].every(w=>met[w]>0)&&!met.W5,'TC-R560e the checker accepts the other '+pass.length+' rung sentences, each rung W1..W4 and W6 met and no W5 without an engine sheet: '+JSON.stringify(met));
});
