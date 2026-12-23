// gates/opening-book/build.js  -  #549 item (98), jobs/opening-book-coverage-gap; the names since batch 18 PL13,
// jobs/an-opening-is-named-only-once-it-is-reached-2026-12-23
//
// WHAT IT MAKES, four lines of chess.jsx:
//   BOOK_POS    every NAMED opening position of lichess-org/chess-openings - the position at the end of each line of a.tsv .. e.tsv in
//               this folder - as a 7-character key (chess.jsx bookKey: FNV-1a 32 over the FEN's board, side to move and castling, base
//               36), sorted, de-duplicated and concatenated. The keys are computed by the SHIPPED bookKey and loadSANs, read out of
//               chess.jsx through gates/engine-extract.js, so the table cannot be keyed differently from the lookup that reads it.
//   BOOK_NAMES  the names the app shows for those positions (NAME_RULES and family() below), the first of them '' for "too general to name".
//   BOOK_NAME   two base-36 digits for each key of BOOK_POS, in its order: which of BOOK_NAMES that position has.
//   OPEN_AT     for each opening lesson, the move (counted for both sides) of its own line where its name starts: the first position of
//               the line that carries the lesson's name, or TRAP_AT for the five trap lessons, whose names the list does not know.
//
// THE DATA. https://github.com/lichess-org/chess-openings (master, fetched 2026-11-07 from raw.githubusercontent.com): "As a collection
// of facts, this data set is in the public domain ... released under the CC0 Public Domain Dedication" (its README). md5 of the five
// files as vendored: a 38547252482c, b d5df8754d529, c f8a86b5866a0, d de41083d89bc, e 5b4957ac63e6. 3,865 lines (3,864 distinct named positions); never chess.com.
//
// USAGE (walking the list takes about half a minute):
//         node gates/opening-book/build.js            print the counts and whether the four lines of chess.jsx are current (exit 1 if not)
//         node gates/opening-book/build.js --write    rewrite them
'use strict';
const fs=require('fs'),path=require('path'),crypto=require('crypto');
const E=require('../engine-extract');
const DIR=__dirname,SRC=E.SRC_PATH;
const MD5={a:'38547252482c',b:'d5df8754d529',c:'f8a86b5866a0',d:'de41083d89bc',e:'5b4957ac63e6'};

// THE NAMES THE APP SHOWS. A position's name is the app's own name for it wherever a lesson teaches that opening, so the name leads to the lesson:
// the lesson's name, 'lesson · side line', or, for a trap lesson, what stands before its colon. The first rule that fits the list's name decides.
// Every other position has the list's family name (before the colon). A label must be a lesson, a side line or a trap lesson's opening: gate 486 checks it.
const NAME_RULES=[
 // a lesson's side lines
 ["Italian Game · Two Knights Defense",/^Italian Game: Two Knights Defense(?!.*(Fried Liver|Traxler|Max Lange))/],
 ["Italian Game · Giuoco Pianissimo (quiet)",/^Italian Game: .*Giuoco Pianissimo/],
 ["Ruy López (Spanish) · Berlin Defense",/^Ruy Lopez: (Closed )?Berlin Defense(?!.*Fishing Pole)/],
 ["Ruy López (Spanish) · Exchange Variation",/^Ruy Lopez: Exchange Variation/],
 ["Scotch Game · Classical (4...Bc5)",/^Scotch Game: Classical Variation/],
 ["Scotch Game · Mieses (4...Nf6 5.Nxc6)",/^Scotch Game: Mieses Variation/],
 ["Scotch Gambit · Max Lange Attack (4…Nf6 5.O-O)",/^Italian Game: .*Max Lange Attack/],
 ["Vienna Game · Vienna Gambit",/^Vienna (Game: Vienna Gambit|Gambit)/],
 ["Sicilian Defense · Accelerated Dragon",/^Sicilian Defense: Accelerated Dragon/],
 ["Sicilian Defense · Dragon Variation",/^Sicilian Defense: Dragon Variation/],
 ["Sicilian Defense · Classical Variation",/^Sicilian Defense: Classical Variation/],
 ["French Defense · Advance (3.e5)",/^French Defense: Advance Variation/],
 ["French Defense · Exchange (3.exd5)",/^French Defense: Exchange Variation/],
 ["French Defense · Winawer (3.Nc3 Bb4)",/^French Defense: Winawer Variation/],
 ["Caro-Kann Defense · Exchange (3.exd5)",/^Caro-Kann Defense: Exchange Variation/],
 ["Scandinavian Defense · Modern (2...Nf6)",/^Scandinavian Defense: Modern Variation/],
 ["London System · Jobava London (2.Nc3, 3.Bf4)",/^Rapport-Jobava System/],
 ["Nimzo-Indian Defense · Rubinstein (4.e3)",/^Nimzo-Indian Defense: Rubinstein System/],
 ["Nimzo-Indian Defense · Classical (4.Qc2)",/^Nimzo-Indian Defense: Classical Variation/],
 ["English Opening · Symmetrical (1...c5)",/^English Opening: Symmetrical Variation/],
 ["King's Gambit · Falkbeer Counter-Gambit (2...d5)",/^King's Gambit Declined: Falkbeer Countergambit/],
 // lessons the list keeps under a larger opening, or spells another way
 ["Fried Liver Attack",/Fried Liver Attack/],
 ["Traxler Counterattack",/Traxler Counterattack/],
 ["Blackburne Shilling Gambit",/Blackburne-Kosti/],
 ["Rousseau Gambit",/Rousseau Gambit/],
 ["Evans Gambit",/Evans Gambit/],
 ["Scotch Gambit",/Scotch Gambit|Haxo Gambit/],
 ["Stafford Gambit",/Stafford Gambit/],
 ["Cochrane Gambit",/Cochrane Gambit/],
 ["Halloween Gambit",/^Four Knights Game: Halloween Gambit/],
 ["Fishing Pole Trap",/Fishing Pole/],
 ["Budapest Gambit",/^Indian Defense: Budapest/],
 ["Albin Counter-Gambit: Lasker Trap",/Albin Countergambit, Lasker Trap/],
 ["Albin Counter-Gambit",/^Queen's Gambit Declined: Albin Countergambit/],
 ["Tennison Gambit",/Tennison Gambit/],
 ["Sicilian: Alapin (2.c3)",/^Sicilian Defense: Alapin/],
 ["Smith-Morra Gambit",/^Sicilian Defense: Smith-Morra/],
 ["Wing Gambit (Sicilian)",/^Sicilian Defense: Wing Gambit/],
 ["Closed Sicilian",/^Sicilian Defense: Closed/],
 ["French: Tarrasch (3.Nd2)",/^French Defense: Tarrasch Variation/],
 ["From's Gambit",/^Bird Opening: From's Gambit/],
 ["London System",/^London System|^(Queen's Pawn Game|Indian Defense): (Accelerated )?London System/],
 ["Colle System",/^Colle System|^(Queen's Pawn Game|Indian Defense): Colle System/],
 ["Stonewall Attack",/^Queen's Pawn Game: Stonewall Attack/],
 ["Torre Attack",/^Torre Attack|^Queen's Pawn Game: Torre Attack/],
 ["Tarrasch Defense",/^(Queen's Gambit Declined: )?Tarrasch Defense/],
 ["Petroff (Russian) Defense",/^Petrov's Defense/],
 ["Ruy López (Spanish)",/^Ruy Lopez/],
 ["King's Gambit",/^King's Gambit/]
];
// 1.e4, 1.e4 e5, 2.Nf3 and the like name no opening yet: nothing is shown for them.
const UNNAMED=/^(King's Pawn (Game|Opening)|Queen's Pawn Game|King's Knight Opening(: Normal Variation)?|Zukertort Opening|Formation(:.*)?)$/;
const family=(n)=>n.split(':')[0].replace(/, with .*$/,'').replace(/^Queen's Pawn, Mengarini Attack$/,"Queen's Pawn Game").replace(/^(?!Queen's Gambit)(.*) (Accepted|Declined)$/,'$1');
const label=(n)=>{if(UNNAMED.test(n))return '';for(const [l,re] of NAME_RULES)if(re.test(n))return l;return family(n);};
// The trap lessons: their names start where the trap is set or sprung, counted by hand on each lesson's own line.
const TRAP_AT={"Englund Gambit: Rosen Trap":8 /* 4...Ne7 */,"Légal Trap":9 /* 5.Nxe5 */,"Scholar's Mate":7 /* 4.Qxf7# */,"Stafford Gambit: Mating Trap":12 /* 6...Nxe4 */,"Budapest Gambit: Kieninger Trap":14 /* 7...Ngxe5 */};

function lessons(){const lj=path.join(DIR,'..','..','lessons.js'),g={};const prev=global.window;global.window=g;try{delete require.cache[require.resolve(lj)];}catch(e){}try{require(lj);}finally{global.window=prev;}return (g.CTLESSONS&&g.CTLESSONS.OPENINGS)||[];}
// Every named position of the list: its key and the list's names for it, in the order of the files.
function build(){
  const at=new Map();let lines=0,bad=0;
  for(const f of 'abcde'){
    const txt=fs.readFileSync(path.join(DIR,f+'.tsv'),'utf8');
    const m=crypto.createHash('md5').update(txt).digest('hex').slice(0,12);
    if(m!==MD5[f])throw new Error('opening-book: '+f+'.tsv md5 '+m+' is not the vendored '+MD5[f]);
    for(const row of txt.split('\n').slice(1)){if(!row.trim())continue;const c=row.split('\t');
      const r=E.loadSANs(E.parsePGN(c[2]));if(!r.ok||!r.plies.length){bad++;continue;}lines++;
      const k=E.bookKey(r.positions[r.positions.length-1]);if(!at.has(k))at.set(k,[]);at.get(k).push(c[1]);}
  }
  return {lines,bad,keys:[...at.keys()].sort(),names:at};
}
// The four lines, from what build() read (or a saved copy of it).
function tables(b,openings){
  const lab=new Map(b.keys.map(k=>[k,label(b.names.get(k)[0])]));   // where the list gives one position two names, the first in its files
  const all=['',...new Set([...lab.values()].filter(Boolean))];all.splice(1,all.length-1,...all.slice(1).sort());
  const ix=new Map(all.map((n,i)=>[n,i]));
  const openAt={};
  for(const o of (openings||lessons())){let at=TRAP_AT[o.name]||0;
    if(!at){const r=E.loadSANs(o.line.slice(0,24));for(let i=1;i<r.positions.length&&!at;i++){const l=lab.get(E.bookKey(r.positions[i]));if(l&&l.split(' · ')[0]===o.name)at=i;}}
    if(!at)throw new Error('opening-book: no position of the line of "'+o.name+'" carries its name - add a NAME_RULES row or a TRAP_AT mark');
    openAt[o.name]=at;}
  return {BOOK_POS:"'"+b.keys.join('')+"'",BOOK_NAMES:JSON.stringify(all.join('|'))+".split('|')",BOOK_NAME:"'"+b.keys.map(k=>ix.get(lab.get(k)).toString(36).padStart(2,'0')).join('')+"'",OPEN_AT:JSON.stringify(openAt)};
}
const lineOf=(n)=>new RegExp('^const '+n+'=(.*);$','m');
// What chess.jsx carries for each of the four, null where the line is missing.
function carried(src,t){const o={};for(const n of Object.keys(t)){const m=lineOf(n).exec(src);o[n]=m?m[1]:null;}return o;}
function write(src,t){for(const n of Object.keys(t)){if(!lineOf(n).test(src))throw new Error('no '+n+' line');src=src.replace(lineOf(n),()=>'const '+n+'='+t[n]+';');}return src;}
if(require.main===module){
  const b=build(),t=tables(b);
  const src=fs.readFileSync(SRC,'utf8'),has=carried(src,t),want=b.keys.join('');
  console.log('# opening-book: chess.jsx md5 '+E.SOURCE_MD5+' | lines '+b.lines+' unplayable '+b.bad+' | named positions '+b.keys.length+' | BOOK_POS '+want.length+' chars');
  const none=Object.keys(t).filter(n=>has[n]===null),old=Object.keys(t).filter(n=>has[n]!==null&&has[n]!==t[n]);
  if(none.length){console.log('FAIL: no '+none.join(', ')+' line in '+SRC);process.exit(1);}
  if(process.argv[2]==='--write'){fs.writeFileSync(SRC,write(src,t));console.log('wrote '+Object.keys(t).join(', ')+' into '+SRC);}
  else if(!old.length)console.log('OK: '+Object.keys(t).join(', ')+' in chess.jsx are what these five files and the lessons make');
  else{console.log('STALE: '+old.join(', ')+' in chess.jsx is not what these files make - run with --write');process.exit(1);}
}
module.exports={build,tables,carried,write,label,NAME_RULES,TRAP_AT,lessons,MD5};
