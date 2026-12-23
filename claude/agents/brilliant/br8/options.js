'use strict';
// BR8 options.js - THE SAME LIST UNDER EACH OPTION OF q18 (his Desk 262: "Should a move that only offers a trade stop being Brilliant?").
// T1 and T2 are BR11's two tests (claude/agents/brilliant/BR11-chesscom-rules-557.md section 4), not built in the app. They are measured here as
// two switches in a COPY of this tree's chess.jsx, each edit checked to apply exactly once, word for word the edits BR11's h.js makes (its R1
// and S1q; h.js itself reads the gate as it stood before BR10 and no longer applies to this tree):
// (and the two rows A+ and B+: T1 with the piece the move itself takes counted, trade-tests.js's T1c)
//   T1  a piece LEFT where it can be taken does not count when taking it costs the taker as much or more, through a capture the move set up -
//       the test the gate already asks of a queen (item 69), asked of every piece
//   T2  a QUEEN put where it can be taken does not count when, with the captures on that square played out and a pawn that queens counted as a
//       queen, the mover ends level or ahead
// THE COPY IS PROVED BEFORE IT IS USED: with both switches off it must give the same grade, the same gate fields and the same missed Brilliant as
// the unpatched file on every move of the 42 games, and the played Brilliants under each option must be BR11's own counts (cand-APP.txt).
// usage: BR11_DATA=<folder> node options.js      -> prints the report, writes out/options-42.json (needs a scratch folder: BR8_TMP)
const fs=require('fs'),path=require('path'),os=require('os');const B=require('./lib8.js');
const TMP=process.env.BR8_TMP||fs.mkdtempSync(path.join(os.tmpdir(),'br8-'));fs.mkdirSync(TMP,{recursive:true});
let s=fs.readFileSync(path.join(B.W,'chess.jsx'),'utf8');
const EDITS=eval(/const EDITS=(\[\[[\s\S]*?\]\]);/.exec(fs.readFileSync(path.join(__dirname,'trade-tests.js'),'utf8'))[1]);   // the very edits trade-tests.js makes, read from it so the two cannot differ
EDITS.forEach(([a,b],k)=>{if(s.split(a).length!==2)throw new Error('edit '+(k+1)+' does not apply exactly once');s=s.replace(a,()=>b);});
const F=path.join(TMP,'chess-T1T2.jsx');fs.writeFileSync(F,s);
const S=B.engine(null),P=B.engine(F);
// LS (br11/h.js): what the mover loses on the square it moved to when the opponent plays the exchange there as well as it can, every capture tried
// and a promotion counted as the piece it makes, less what the move itself took or made
const PV=P.SEEVAL;
function seeP(g,r,c,d){const tgt=g.board[r]&&g.board[r][c];if(!tgt||(d||0)>12)return 0;let best=0,L=[];try{L=P.getLegal(g);}catch(e){L=[];}
  for(const m of L){if(m.tr!==r||m.tc!==c)continue;const pg=m.promo?(PV[String(m.promo).toLowerCase()]||0)-(PV.p||0):0;let g2=null;try{g2=P.makeMove(g,m);}catch(e){g2=null;}if(!g2)continue;const v=(PV[tgt.t]||0)+pg-seeP(g2,r,c,(d||0)+1);if(v>best)best=v;}
  return best;}
globalThis.__LS=(pos,pl,g2)=>{const cap=pos.board[pl.tr][pl.tc];const capV=cap?(PV[cap.t]||0):(pl.epCap?(PV.p||0):0);const pg=pl.promo?(PV[String(pl.promo).toLowerCase()]||0)-(PV.p||0):0;return seeP(g2,pl.tr,pl.tc,0)-capV-pg;};
const set=(t1,t2)=>{globalThis.__T=t1||'';globalThis.__T2=!!t2;};
const ONLY=process.env.BR8_GAMES?process.env.BR8_GAMES.split(','):null;const G=B.games42(S,ONLY),GP=B.games42(P,ONLY);   // BR8_GAMES: a few games, to try the script (the counts are then not checked)
console.log('# BR8 options.js | shipped chess.jsx '+S.SOURCE_MD5+' | patched copy '+P.SOURCE_MD5+' | numbers '+B.md5f(B.APP16)+' | '+G.games.length+' games');
// 1. THE COPY IS THE APP'S WITH ITS SWITCHES OFF: every move, the whole graded row
set(false,false);let same=0,diff=0,mbS=0;const dl=[];const base=[];
G.games.forEach((g,k)=>{const a=B.gradeGame(S,g),b=B.gradeGame(P,GP.games[k]);base.push(a);a.rows.forEach((x,i)=>{const p=JSON.stringify(x),q=JSON.stringify(b.rows[i]);if(x.mbril)mbS++;if(p===q)same++;else{diff++;if(dl.length<5)dl.push(g.gid+' ply '+i);}});if(a.book!==b.book){diff++;dl.push(g.gid+' book');}});
console.log('\n## THE COPY WITH ITS SWITCHES OFF AGAINST THE SHIPPED FUNCTION: '+same+' of '+(same+diff)+' graded moves equal in every field ('+mbS+' of them carry a missed Brilliant, both sides), '+diff+' differ'+(dl.length?': '+dl.join(', '):''));
if(diff)process.exit(1);
// 2. EACH OPTION. A test only ever takes a gift away, so the only moves that can change are the ones where a Brilliant stands today - the one played,
//    or the engine's best (mbril). Those are graded again; every other row is today's. Checked: option A is also graded over EVERY move and must agree.
const OPTS=[['A','both tests (option 1)','1',true],['B','T1 only (option 2)','1',false],['C','T2 only (option 3)','',true],['D','the rule as it is (option 4)','',false],['A+','both, T1 with the taken piece counted','1c',true],['B+','T1 only, with the taken piece counted','1c',false]];
const M=B.drillMerge(S,null);const res={};let again=0,inner=0;const says=(x)=>[x.cls.label,x.loss,x.mbril?x.mbril.san+x.mbril.gate.arm+x.mbril.gate.gSq:'-'].join('|');   // what the review shows of a row
const bookOf=(g,rows)=>S.bookSound(S.openingBookPlies(g.sans,g.res.positions,B.OPENINGS)||0,(i)=>rows[i].cls.label);
const gradeOpt=(g,b)=>{const rows=b.rows.map((x,i)=>{if(x.cls.label!=='Brilliant'&&!x.mbril)return x;again++;return B.gradePly(P,g,i,undefined,P.MISSED_BRIL);});return {rows,book:bookOf(g,rows)};};
for(const [L,name,t1,t2] of OPTS){set(t1,t2);let kept=0,ex=0,cc=0,full=0,fullDiff=0;const his=[],opp=[],cards=[];
  GP.games.forEach((g,k)=>{const gr=gradeOpt(g,base[k]);if(L==='A'){const f=B.gradeGame(P,g);f.rows.forEach((x,i)=>{full++;if(says(x)!==says(gr.rows[i]))fullDiff++;else if(JSON.stringify(x)!==JSON.stringify(gr.rows[i]))inner++;});if(f.book!==gr.book)fullDiff++;}
    gr.rows.forEach((a,i)=>{const b=a.cls.label==='Brilliant',c=g.cc[i]==='Brilliant';if(c)cc++;if(b&&c)kept++;if(b&&!c)ex++;});const m=B.missedOf(P,g,gr);his.push(...m);opp.push(...B.missedOf(P,g,gr,g.uc==='w'?'b':'w'));cards.push(...M.cardRuns(m.map(B.cardOf),M.brilRunKey).map(c=>Object.assign({gid:g.gid},c)));});
  if(L==='A'){console.log('\n## THE SHORTCUT CHECKED: option A graded over every move, '+(full-fullDiff)+' of '+full+' rows give the same grade, loss and missed Brilliant as the regrade of the moves that can change ('+inner+' of them differ only inside the gate\'s record: a move that was not Brilliant before the test either)');if(fullDiff)process.exit(1);}
  res[L]={name,t1,t2,kept,ex,cc,his,opp,cards};}
set(false,false);
const want={A:[32,5],B:[32,6],C:[32,9],D:[32,10],'A+':[32,5],'B+':[32,6]};let okR=true;   // A to D from cand-APP.txt, the last two from trade-tests.js
console.log('\n## PLAYED BRILLIANTS UNDER EACH OPTION, against BR11\'s cand-APP.txt (chess.com\'s '+res.D.cc+' kept, then extras)');
for(const [L] of OPTS){const r=res[L],w=want[L],ok=r.kept===w[0]&&r.ex===w[1];okR=okR&&ok;console.log('  '+L+' '+r.name+': '+r.kept+','+r.ex+' (BR11 '+w.join(',')+') '+(ok?'the same':'DIFFERS'));}
if(!okR&&!ONLY)process.exit(1);
const LOW=new Set(['Inaccuracy','Mistake','Miss','Blunder']);const K=(a)=>new Set(a.map(x=>x.key+'>'+x.uci));const sD=K(res.D.his),mD=K(res.D.his.filter(x=>x.mark));
console.log('\n## THE MISSED LIST UNDER EACH OPTION (his moves)\noption | drill positions | drill cards | marked by the review (games) | marked where the review grades his move Inaccuracy or worse (games) | leave the drill list | leave the marks | come in');
for(const [L] of OPTS){const r=res[L],k=K(r.his),mk=K(r.his.filter(x=>x.mark));const out=res.D.his.filter(x=>!k.has(x.key+'>'+x.uci)),inn=r.his.filter(x=>!sD.has(x.key+'>'+x.uci));r.out=out;r.inn=inn;
  console.log(L+' '+r.name+' | '+r.his.length+' | '+r.cards.length+' | '+r.his.filter(x=>x.mark).length+' ('+new Set(r.his.filter(x=>x.mark).map(x=>x.gid)).size+') | '+r.his.filter(x=>x.mark&&LOW.has(x.shown)).length+' ('+new Set(r.his.filter(x=>x.mark&&LOW.has(x.shown)).map(x=>x.gid)).size+') | '+out.length+' | '+out.filter(x=>x.mark).length+' | '+inn.length+(inn.length?' ('+inn.map(x=>x.name+' > '+x.missed+(x.mark?', marked':', drill only')).join(', ')+')':''));}
const facts=(x)=>{const pos=S.fromFEN(x.fen),mv=S.uciToMove(pos,x.uci),g2=S.makeMove(pos,mv),rc=S.sq2rc(x.gSq);const t=S.brilTakeFree(g2,rc[0],rc[1],pos);return 'taking the '+S.PNAME[x.gT]+' on '+x.gSq+' wins '+t.won+' and gives back '+t.back+(t.by?' (taker from '+t.by+')':'');};
console.log('\n## WHAT EACH TEST TAKES OUT, BY NAME');
for(const L of ['A','C','A+']){console.log(L+' '+res[L].name+':');if(!res[L].out.length)console.log('  nothing');for(const x of res[L].out)console.log('  '+x.gid+' v '+x.opp+' '+x.name+' (missed '+x.missed+') '+(x.mark?'MARKED':'drill only')+' | '+x.arm+' '+x.gT+x.gSq+' sac '+x.sac+' | '+facts(x)+' | engine line '+B.sanLine(S,x.fen,x.pv,8).join(' '));}
console.log('\n## AND OF HIS OPPONENTS\' (not marked by the app): '+OPTS.map(([L])=>L+' '+res[L].opp.length).join(', '));
if(!ONLY)fs.writeFileSync(path.join(B.OUT,'options-42.json'),JSON.stringify({what:'BR8 options.js',chessJsx:S.SOURCE_MD5,options:Object.fromEntries(OPTS.map(([L])=>[L,{name:res[L].name,played:[res[L].kept,res[L].ex],drill:res[L].his.map(x=>x.key+' '+x.name+' > '+x.missed),marks:res[L].his.filter(x=>x.mark).map(x=>x.key+' '+x.name+' > '+x.missed),cards:res[L].cards.length}]))},null,1));
