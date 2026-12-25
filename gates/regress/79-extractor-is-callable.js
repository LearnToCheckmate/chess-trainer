// gates/regress/79-extractor-is-callable.js   (SIT run 23, 2026-10-08, written for the build lane to commit;
// LANDED AT #546, batch 6 item (25), jobs/the-grading-helpers-moved-and-the-extraction-instrument-did-not-so-e-classify-
// throws-on-main-2026-10-08, from docs/sit-gate-engine-extract-stale-names-2026-10-08 - suggested as 75, numbered 79
// through claims/gate-number because 75 to 78 are taken). #545 item (91) fixed what this gate was written to catch, so
// on main every assertion is GREEN; its job now is to keep it that way. Controls, measured at #546: the extractor as it
// stood at 1507ade (#544, before that fix) reddens X1, X2, X3b and X4b, and CT_SRC=<df79fb7 chess.jsx> (a source older
// than the helpers) reddens X1 and X4a.
// CLASS: an extraction instrument whose name list has gone stale hands out a function whose body
// references something it did not bundle. Measured at dee3ce0 / chess.jsx md5 be71ee34ee76:
// E.classify(100) throws ReferenceError: CLS_BANDS is not defined, and 11 of the 11 #440/#491
// grading helpers are absent from NAMES. This gate turns that from a silence into a red.
'use strict';
const fs=require('fs'), path=require('path');
// CONTROL-RECORD: 3decd45 2026-11-11 total=3 red=1 scope=blocks:S4 how=#550 item (8): &&pl.docScrollY===0 planted into gate 37's page-lock L.say (37-strip-sync.js, the PAGELOCK_OK line): S4c red (re-run on 3decd45, where the widened pattern also reds a planted ternary pl.docScroll?false:PAGELOCK_OK(pl)); S4c red naming 37-strip-sync.js; S4a and S4b stay green
// CONTROL-RECORD: 25b84ad0 2026-12-09 total=16 red=1 scope=full how=#555 B2, S2 re-keyed to the dead helper's signature: CT_SRC=the head chess.jsx with Preview card 9 PZS's two _t(...,_play) calls replaced by no-ops (src d9bdd2945358, the new _play now called nowhere): S2 TC-SUITE-368 red, 15/1; b29964e6^'s chess.jsx (the old dead _play(fen,col), src c16ee41d95c0) also reddens S2 (with X1 and S3, which read code that tree predates); the head 16/0
const L=require('../lib.js');
const ROOT=path.join(__dirname,'..','..');
const EEPATH=path.join(ROOT,'gates','engine-extract.js');
const SRCPATH=process.env.CT_SRC||path.join(ROOT,'chess.jsx');

(async()=>{
  const src=fs.readFileSync(SRCPATH,'utf8');
  const ee=fs.readFileSync(EEPATH,'utf8');

  // ---- X0: THE DENOMINATOR, AS ITS OWN ASSERTION AND NEVER A CONJUNCT. -----------------------
  // A sweep over an empty NAMES passes vacuously; that is the trap CLAUDE.md records eleven times
  // and the one #497's antagonist A found in gate 74's B1. So NAMES is proved non-empty first.
  const m=/const NAMES=\[([\s\S]*?)\];/.exec(ee);
  L.say(!!m, 'X0a gates/engine-extract.js declares a NAMES array');
  const NAMES=m?m[1].match(/'([^']+)'/g).map(s=>s.slice(1,-1)):[];
  L.say(NAMES.length>0, 'X0b NAMES is non-empty - it holds '+NAMES.length+' names (the denominator for X1 and X2)');

  // chess.jsx's top-level declarations, by the SAME splitter the extractor uses, plus async.
  const lines=src.split('\n'), starts=[];
  for(let i=0;i<lines.length;i++) if(/^(async\s+function|function|const|let|var)\s/.test(lines[i])) starts.push(i);
  const blocks=new Map();
  for(let s=0;s<starts.length;s++){
    const a=starts[s], b=(s+1<starts.length?starts[s+1]:lines.length);
    const mm=/^(?:async\s+function|function|const|let|var)\s+([A-Za-z_$][\w$]*)/.exec(lines[a]);
    if(mm&&!blocks.has(mm[1])) blocks.set(mm[1],lines.slice(a,b).join('\n'));
  }
  const topLevel=[...blocks.keys()];
  L.say(topLevel.length>0, 'X0c chess.jsx yields '+topLevel.length+' top-level declarations (the oracle for X1)');

  // ---- X1: NO EXPORTED NAME'S BLOCK REFERENCES A TOP-LEVEL NAME THE EXTRACTOR OMITS. ----------
  // This is the assertion that fails TODAY. Expected at dee3ce0: 1 offender, `classify` -> CLS_BANDS.
  const provided=new Set(NAMES), unsafe=[];
  for(const n of NAMES){
    const t=blocks.get(n); if(t===undefined){ unsafe.push(n+' (MISSING FROM chess.jsx)'); continue; }
    // COMMENTS AND STRING LITERALS ARE STRIPPED FIRST [#546]: the SIT draft matched identifiers in raw text, so a name
    // merely MENTIONED in a comment (isBrilliant's block names analyzeGameCounts in prose) read as a reference - three
    // false offenders on main. The strip is the one gates/engine-extract.js's own staleRefs uses, copied, not imported,
    // so this gate checks the extractor rather than trusting it.
    const strip=x=>x.replace(/\/\*[\s\S]*?\*\//g,'').replace(/\/\/[^\n]*/g,'')
      .replace(/'(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*"|`(?:\\.|[^`\\])*`/g,'""');
    const ids=new Set(strip(t).match(/[A-Za-z_$][\w$]*/g)||[]);
    const unmet=[...ids].filter(i=>i!==n && topLevel.includes(i) && !provided.has(i));
    if(unmet.length) unsafe.push(n+' -> '+unmet.join('/'));
  }
  L.say(unsafe.length===0, 'X1 every one of the '+NAMES.length+' exported names bundles everything its own block references'
        +(unsafe.length?' - OFFENDERS: '+unsafe.join('; '):''));

  // ---- X1b [REDS, batch 18, B60]: AND A NAME THAT STANDS SECOND IN ITS LINE. ------------------
  // `const COACHES=[..],coachOf=..` starts one block, COACHES, so X1 and the extractor's own check at require were both blind to coachOf:
  // HM28 made syncIsDefault ask it, and test 514 threw at its first merge of two phones. The extractor is asked here with
  // the two lines such names stand in taken out of its list (COACHES, and NOTES_K with NOTES_DB behind it): it has to name both, and nothing on the whole list.
  const EX=require(EEPATH), HELD=['COACHES','NOTES_K'], seen=EX.staleRefs(EX.NAMES.filter(n=>!HELD.includes(n))), whole=EX.staleRefs(EX.NAMES);
  L.say(HELD.every(n=>NAMES.includes(n))&&['syncIsDefault -> coachOf','ctDeviceWipe -> NOTES_DB'].every(w=>seen.some(x=>x.startsWith(w)))&&whole.length===0,
        'X1b and a name that stands second in its line is seen too: with '+HELD.join(' and ')+' taken off the list the extractor names '+(seen.join('; ')||'nothing')+', with the whole list '+(whole.join('; ')||'nothing'));

  // ---- X2: EVERY EXPORTED FUNCTION IS CALLABLE. Executed, not read. --------------------------
  // Arity-zero-safe invocation: a TypeError from bad arguments is fine, a ReferenceError is not.
  const E=require(EEPATH);
  const threw=[];
  for(const n of NAMES){
    if(typeof E[n]!=='function') continue;
    try{ E[n](); }
    catch(e){ if(e instanceof ReferenceError) threw.push(n+': '+e.message); }
  }
  L.say(threw.length===0, 'X2 no exported function raises a ReferenceError when called'
        +(threw.length?' - THREW: '+threw.join('; '):''));

  // ---- X3: THE SPLITTER SEES async function. -------------------------------------------------
  // Expected at dee3ce0: RED. chess.jsx has 2 (fetchCountry, analyzeGameCounts) and the shipped
  // regex /^(function|const|let|var)\s/ cannot start a block on either, so each is absorbed.
  const asyncNames=[...src.matchAll(/^async function ([A-Za-z_$][\w$]*)/gm)].map(x=>x[1]);
  L.say(asyncNames.length>0, 'X3a chess.jsx has '+asyncNames.length+' top-level async functions ('+asyncNames.join(', ')+') - the denominator for X3b');
  const re=/const starts=\[\][\s\S]{0,400}?\/\^\(([^)]*)\)/.exec(ee);
  const hasAsync=/async/.test(ee.slice(ee.indexOf('const starts'), ee.indexOf('const starts')+400));
  L.say(hasAsync, 'X3b the extractor\'s block-start regex admits `async function`, so an async top-level declaration starts its own block instead of being absorbed into the one above it');

  // ---- X4: AND THE #440/#491 GRADING HELPERS ARE REACHABLE. ----------------------------------
  const WANT=['winPct','accCost','winDrop','classifyByLoss','CLS_BANDS','clsByName','matesMover','mateLadder','DRILL_GRADES','drillGrade','gameAcc'];
  const present=WANT.filter(w=>blocks.has(w));
  L.say(present.length===WANT.length, 'X4a all '+WANT.length+' named grading helpers exist in chess.jsx (denominator check; if one was renamed this gate must be updated, not the app)');
  const missing=present.filter(w=>!provided.has(w));
  L.say(missing.length===0, 'X4b every grading helper chess.jsx defines is exported by the extractor'
        +(missing.length?' - NOT CARRIED: '+missing.join(', '):''));
  // ---- S: THREE SOURCE INVARIANTS FROM BATCH 7 (#547), each one a property of the source the bundle is built from. ----
  // S1 (item (181), TC-SUITE-367): every setPlayEnd that ENDS a game writes playEndRef in the same statement, so #439's two
  //     move guards read the end synchronously instead of one effect flush late. Denominator first: the sites exist.
  const pe=src.match(/setPlayEnd\((?!null)[^)]*\)/g)||[];
  L.say(pe.length>=4,'S1a TC-SUITE-367 chess.jsx ends a game through '+pe.length+' setPlayEnd site(s) (clock flag x2, the auto-draw, resign)',{n:pe.length});
  const lagging=src.split('\n').filter(l=>/setPlayEnd\((?!null)/.test(l)&&!/playEndRef\.current=/.test(l)).map(l=>l.trim().slice(0,90));
  L.say(pe.length>=4&&lagging.length===0,'S1b TC-SUITE-367 and every one of them writes playEndRef.current on its own line, so the ref never lags the state',{lagging});
  // S2 (item (190)): the preview gallery's `_play(fen,col)` helper, called nowhere, is gone.
  // RE-KEYED [#555 B2]: 2d4001fa (#555 job 2, Preview gallery card 9 PZS) added a NEW, LIVE `const _play=()=>{...}` inside that card's run
  // (called twice, `_t(3000,_play);_t(6500,_play);`), and the bare-name pattern read it as the dead helper - red on a tree where nothing is dead.
  // The assertion now names the dead helper by its SIGNATURE, `_play(fen,col)`, and keeps the item's point as a second half: every `_play`
  // that IS defined is called somewhere off its own definition line, so a new dead `_play` still reddens.
  const _pDefs=[...src.matchAll(/\b(?:const|let|var)\s+_play\s*=\s*\(([^)]*)\)|function\s+_play\s*\(([^)]*)\)/g)];
  const _pOld=_pDefs.filter(d=>/^\s*fen\s*,\s*col\s*$/.test(d[1]!=null?d[1]:d[2]));
  const _pCalls=src.replace(/\/\*[\s\S]*?\*\//g,'').split('\n').filter(l=>!/^\s*\/\//.test(l)).filter(l=>/\b_play\b/.test(l)&&!/\b(?:const|let|var)\s+_play\s*=|function\s+_play\b/.test(l)&&/\b_play\s*\(|[(,]\s*_play\s*[),]/.test(l)).length;
  L.say(_pOld.length===0&&(_pDefs.length===0||_pCalls>0),'S2 TC-SUITE-368 the dead `_play(fen,col)` helper is not in chess.jsx (it started a vs-Computer game from any FEN and nothing called it), and any `_play` defined is called ('+_pDefs.length+' defined, '+_pOld.length+' with (fen,col), '+_pCalls+' calling line(s) outside comments)');
  // S3 (item (186)): _sideStats no longer returns the accuracy-derived rating nothing renders.
  const ss=/const _sideStats=[\s\S]*?return \{counts:c[^}]*\}/.exec(src);
  L.say(!!ss&&!/rating/.test(ss[0].slice(ss[0].lastIndexOf('return {'))),'S3 TC-SUITE-369 _sideStats returns counts, moves, acpl and accuracy and no invented rating',{ret:ss?ss[0].slice(ss[0].lastIndexOf('return {')):null});
  // S4 TC-SUITE-DOCSCROLL-001 [#550 item (8), jobs/two-assertions-pin-docscrolly-which-is-zero-by-design-2026-09-28, its foldedIn_2026_10_27
  //     case]: document scroll is 0 BY DESIGN here (index.html locks html and body; #root scrolls), so an assertion whose condition reads
  //     docScroll === 0 can never fail and welds a vacuous half onto whatever it is ANDed with. No L.say in gates/regress may carry one.
  //     The condition is the L.say's FIRST ARGUMENT, cut at its first top-level comma by a small scanner (strings, template literals,
  //     brackets and parens tracked), so printed text and comments that MENTION docScroll do not count. Denominator first, and the
  //     scanner proves it can see a weld on planted lines before its verdict on the real ones is believed.
  const firstArgs=(code)=>{const out=[];let k=0;while((k=code.indexOf('L.say(',k))>=0){let i=k+6,d=0,q=null,arg='';for(;i<code.length;i++){const c=code[i];
      if(q){arg+=c;if(c==='\\'){arg+=code[++i]||'';continue;}if(c===q)q=null;continue;}
      if(c==='"'||c==="'"||c==='`'){q=c;arg+=c;continue;}
      if(c==='('||c==='['||c==='{'){d++;arg+=c;continue;}
      if(c===')'||c===']'||c==='}'){if(d===0)break;d--;arg+=c;continue;}
      if(c===','&&d===0)break;arg+=c;}
    out.push(arg);k=i;}return out;};
  // WIDENED at #550 on its own checker's finding: a ternary, a negation, a less-than, bracket access and Math.abs are the same weld.
  // docScrollW (the HORIZONTAL width, compared with the viewport) is a different quantity and is not matched (\b after the Y).
  const DS="(?:\\.docScroll(?:Y)?\\b|\\[['\"]docScroll(?:Y)?['\"]\\])";
  const WELD=new RegExp(DS+"\\s*(?:===?|<=|<)\\s*[01](?![.\\d])|\\b0\\s*===?\\s*[\\w.]*docScroll(?:Y)?\\b|!\\s*[\\w.]*"+DS+"|"+DS+"\\s*\\?|Math\\.abs\\([^)]*"+DS);
  const planted=firstArgs("L.say(r.docScrollY===0&&r.over<1,'x');L.say(ok&&s.docScroll==0,'y');L.say(pl.docScroll?false:PAGELOCK_OK(pl),'t');L.say(ok&&!pl.docScroll,'n');L.say(ok&&pl.docScroll<1,'l');L.say(ok&&pl['docScroll']===0,'k');L.say(Math.abs(pl.docScroll)<0.5,'m');L.say(fine,'docScrollY===0 printed only');L.say(a===b,'z',{docScrollY:0});L.say(hs.docScrollW<=hs.vw+0.5,'w');");
  const plantedHits=planted.filter(a=>WELD.test(a)).length;
  L.say(planted.length===10&&plantedHits===7,'S4a TC-SUITE-DOCSCROLL-001 the scanner finds the seven planted welds (===, ==, a ternary, a negation, a less-than, bracket access, Math.abs) and passes the three lines that print, carry docScroll as detail, or compare the horizontal docScrollW',{planted:planted.length,hits:plantedHits});
  const RD=path.join(__dirname);let files=0,sites=0;const welds=[];
  for(const f of fs.readdirSync(RD).filter(x=>/^\d+.*\.js$/.test(x))){files++;let code=fs.readFileSync(path.join(RD,f),'utf8');if(f===path.basename(__filename)){const i0=code.indexOf('// S4 TC-SUITE-DOCSCROLL-001'),i1=code.indexOf('S4c TC-SUITE-DOCSCROLL-001');if(i0>=0&&i1>i0)code=code.slice(0,i0)+code.slice(i1);}/* this block's own planted lines are not a gate's assertions */const args=firstArgs(code);sites+=args.length;args.forEach(a=>{if(WELD.test(a))welds.push(f+': '+a.slice(0,100));});}
  L.say(files>=50&&sites>=500,'S4b TC-SUITE-DOCSCROLL-001 the population is real: '+files+' gate files, '+sites+' L.say sites scanned (the denominator for S4c)',{files,sites});
  L.say(files>=50&&sites>=500&&welds.length===0,'S4c TC-SUITE-DOCSCROLL-001 no L.say in gates/regress conditions on docScroll === 0',{welds});
  L.done('79-extractor-is-callable');
})().catch(e=>{L.say(false,'harness threw: '+((e&&e.stack)||e).toString().split('\n').slice(0,3).join(' | '));L.done('79-extractor-is-callable');});
