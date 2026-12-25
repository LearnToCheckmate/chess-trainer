'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#554 B2 item 62; jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21]: every launch in this file passes ct_pool (recounted at #554 by reading every L.launch's store), so the app runs its POOLED Stockfish path and the single-worker and built-in fallbacks (the harness route is the launch option engineFail 'pool', 'all' or 'review', driven by gates 34, 86, 110 and 146) are NOT exercised here. Its assertions do NOT depend on that branch: it reads the Brilliant tile and the followed shelf from stored data.
// gates/regress/181-brilliant-tile-for-everyone-and-followed-shelf.js - THE BRILLIANT TILE FOR EVERYONE (q2) AND THE SHELF OF THE PLAYERS HE
// FOLLOWS (q4). US-R176 / TC-R250a..k.
//
// WHY [batch 13, jobs/brilliancy-library-and-motif-coverage-2026-09-23; his Desk answers of 19 Nov 2026 to run-questions
// build__1795066268355-q2 and -q4]: q2 "the Brilliant tile for everyone": the tile shows on Review for every player, reading "Famous
// brilliant moves" until the player has a brilliant move of his own, then its usual label. q4 "a shelf of the players he follows": the
// brilliant moves of the players he follows (a followed account he marked not his) are their own shelf in the library, labelled by player.
// His words, 23 Sep: "I'd like to see his brilliant moves without actually having to keep importing them".
//
// WHAT IT READS: chess.jsx through gates/engine-extract.js for the node lines (followBrilCards, brilWhyOf, followBrilMerge - the shipped
// functions), and the bundle under test (CT_APP) at kunal761 and 320x568 for the screen lines, AFTER interaction: the tile is tapped, the
// library read, a kind chosen, the drill started and its first card solved; and at kunal761 a real review of a followed player's game is
// run and what it stored is read back.
// BATCH 14 (remainingToClose_b14 item 2, its sync half): TC-R250l runs the shipped account merge (syncMerge) over the followed store in node,
// and TC-R250m/n sign two devices in to one account in sequence at both sizes (blocks 6; CT_G181_SYNC=0 skips them).
// NOT COVERED: the account refresh still does not REVIEW a followed player's new games (that is a background engine review, which
// jobs/precompute-reviews-while-the-app-is-open-2026-09-23 rules needs engine timing on his phone first), so his shelf grows only from the
// games Kunal opens; the real Firestore round trip.
// NOT THE SAME OBJECT TWICE: the tile is found by its WORDS ("Famous brilliant moves" / "Your brilliant moves"), not by the bril-tile hook
// alone, and the followed shelf by its heading's words ("From peterpatzer · 2"); the card the review stores is pinned to a fact about the
// game (the Opera Game's 10.Nxb5 is c3b5 and 16.Qb8+ is b3b8, both White's, and White is the followed player), not to a count the gate
// computes from the same code.
// ON THE REAL TREE: 56/0 on trial aaa4aa766f90 (chess.jsx c1151f17f60c, the code of 92844de0), 20 Nov 2026; 164-review-list-fixed-page 17/0 on the same trial.
// CONTROL-RECORD: 92844de0 2026-11-20 total=56 red=31 scope=trial:e87c39ce3318 how=batch 13 break A (gates/pairs/breaks/g181-famous-tile-only-for-a-store.diff): the tile shows only for a store with a card in it - TC-R250d, e, f, h, i red at both sizes and the e2e shelf line (j); node lines green
// CONTROL-RECORD: 92844de0 2026-11-20 total=56 red=9 scope=trial:9fe9ad8708c6 how=batch 13 break B (g181-no-followed-shelf.diff): the followed cards are kept but the library shows no shelf - TC-R250h x2 and i x2 at both sizes, and j's next-visit shelf line
// CONTROL-RECORD: 92844de0 2026-11-20 total=56 red=5 scope=trial:0e7407f09883 how=batch 13 break C (g181-followed-card-says-you.diff, CT_SRC its chess.jsx): brilWhyOf leaves the sentence in the second person - node TC-R250b x2, TC-R250i at both sizes ('You gave up the bishop'), TC-R250k
// CONTROL-RECORD: 92844de0 2026-11-20 total=56 red=3 scope=trial:1f2ec4cb4b80 how=batch 13 control D (not a pairs break): the review of a followed account's game keeps nothing (the else-branch off) - TC-R250j x2 and TC-R250k at kunal761; every seeded-store line stays green, which is why the end-to-end review is in this gate
// CONTROL-RECORD: 450b160d 2026-11-24 total=134 red=8 scope=trial:61e20949764e how=batch 14 pairs break followed-store-not-synced (ct_followbril out of SYNC_KEYS): TC-R250m x3 and TC-R250n red at both sizes; node lines green
// CONTROL-RECORD: 450b160d 2026-11-24 total=134 red=2 scope=trial:4cabffc8cc2e how=batch 14 pairs break followed-sync-id-is-the-position (the merge keys a followed card by its position alone): node TC-R250l union and tombstone lines red; the screen cards have distinct positions, so the screen stays green by design
// CONTROL-RECORD: 450b160d 2026-11-24 total=134 red=2 scope=trial:08316d5794bf how=batch 14 pairs break followed-pull-not-on-the-shelf (no syncApplyState case): TC-R250n red at both sizes (the shelf reads 1); the store lines green, so n reads the running app and not the store
// CONTROL-RECORD: 73572f86 2026-12-08 total=71 red=3 scope=trial:fc4756bf07d7 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) back-fill from the grading machine (gates/pairs/jobs/brilliancy-library-and-motif-coverage-2026-09-23.json): break famous-card-reads-as-his-own, a famous card names nobody: the header reads Your brilliant moves and neither the goal nor the explanation says whose move it was, so another player's move is presented as his - situation the gate's one run over every situation
// CONTROL-RECORD: 73572f86 2026-12-08 total=71 red=33 scope=trial:d9aed9db847b how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) back-fill from the grading machine (gates/pairs/jobs/brilliancy-library-and-motif-coverage-2026-09-23.json): break famous-tile-only-for-a-store, q2 undone: the Brilliant tile shows only for a store with a card in it, so a player with no brilliant move of his own never sees the famous moves from Review - situation the gate's one run over every situation
// CONTROL-RECORD: 73572f86 2026-12-08 total=71 red=11 scope=trial:d2454aec53ba how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) back-fill from the grading machine (gates/pairs/jobs/brilliancy-library-and-motif-coverage-2026-09-23.json): break no-followed-shelf, q4 undone on the screen: the followed players' moves are kept but the library shows no shelf for them, so he cannot practise them - situation the gate's one run over every situation
// CONTROL-RECORD: 73572f86 2026-12-08 total=71 red=5 scope=trial:b109ca2475e6 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) back-fill from the grading machine (gates/pairs/jobs/brilliancy-library-and-motif-coverage-2026-09-23.json): break followed-card-says-you, q4's card sentence is left in the second person, so a followed player's sacrifice reads 'You gave up the bishop' - another player's move presented as his - situation the gate's one run over every situation
// CONTROL-RECORD: 73572f86 2026-12-08 total=71 red=8 scope=trial:e36d24a158ac how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) back-fill from the grading machine (gates/pairs/jobs/brilliancy-library-and-motif-coverage-2026-09-23.json): break followed-store-not-synced, batch 14 undone: ct_followbril is out of SYNC_KEYS, so the followed players' Brilliant moves stay on the device that kept them and a second device's shelf never has them - situation the gate's one run over every situation
// CONTROL-RECORD: 73572f86 2026-12-08 total=71 red=2 scope=trial:9be151e9d86e how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) back-fill from the grading machine (gates/pairs/jobs/brilliancy-library-and-motif-coverage-2026-09-23.json): break followed-sync-id-is-the-position, the account merge keys a followed card by its position alone, so two cards from one position with different moves collapse into one when the devices merge and a move is lost - situation the gate's one run over every situation
// CONTROL-RECORD: 73572f86 2026-12-08 total=71 red=2 scope=trial:8b11857e7024 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) back-fill from the grading machine (gates/pairs/jobs/brilliancy-library-and-motif-coverage-2026-09-23.json): break followed-pull-not-on-the-shelf, the pull writes ct_followbril to the device but not to the running app, so the shelf shows only the device's own moves until a reload - situation the gate's one run over every situation
// CONTROL-RECORD: a685175e 2026-12-08 total=140 red=35 scope=trial:acc2f1fefc47 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/brilliancy-library-and-motif-coverage-2026-09-23.json, run at base 15c04624; the real tree bundle ef5b97e1c8dc passed every checked line): break one-kind-tile-starts-the-drill, the tile opens the library only for a store of two or more kinds, as before the shelf: the player whose Brilliants are all one kind - the player the job is for - never sees the famous-games shelf - red: TC-R233h, TC-R233i, TC-R233j, TC-R233k, TC-R233l, TC-R233m
// CONTROL-RECORD: a685175e 2026-12-08 total=140 red=9 scope=trial:c0acc5e1a819 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/brilliancy-library-and-motif-coverage-2026-09-23.json, run at base 15c04624; the real tree bundle ef5b97e1c8dc passed every checked line): break famous-card-reads-as-his-own, a famous card names nobody: the header reads Your brilliant moves and neither the goal nor the explanation says whose move it was, so another player's move is presented as his - red: TC-R233m, TC-R250e, TC-R250i
// CONTROL-RECORD: a685175e 2026-12-08 total=140 red=22 scope=trial:05dff0f06fe7 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/brilliancy-library-and-motif-coverage-2026-09-23.json, run at base 15c04624; the real tree bundle ef5b97e1c8dc passed every checked line): break shelf-does-not-read-the-line, the shelf's kinds are read without the line, so every kind that needs it (king hunt, drawing the king out, deflection, clearance) vanishes and the shelf offers him less that is new - red: TC-R233g, TC-R233i, TC-R233j, TC-R233l, TC-R233m, TC-R233s
// CONTROL-RECORD: a685175e 2026-12-08 total=140 red=33 scope=trial:55d333338a04 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/brilliancy-library-and-motif-coverage-2026-09-23.json, run at base 15c04624; the real tree bundle ef5b97e1c8dc passed every checked line): break famous-tile-only-for-a-store, q2 undone: the Brilliant tile shows only for a store with a card in it, so a player with no brilliant move of his own never sees the famous moves from Review - red: TC-R250d, TC-R250e, TC-R250f, TC-R250h, TC-R250i, TC-R250n
// CONTROL-RECORD: a685175e 2026-12-08 total=140 red=11 scope=trial:152e527deefc how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/brilliancy-library-and-motif-coverage-2026-09-23.json, run at base 15c04624; the real tree bundle ef5b97e1c8dc passed every checked line): break no-followed-shelf, q4 undone on the screen: the followed players' moves are kept but the library shows no shelf for them, so he cannot practise them - red: TC-R250h, TC-R250i, TC-R250n, TC-R250j
// CONTROL-RECORD: a685175e 2026-12-08 total=140 red=5 scope=trial:a8dd129dca37 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/brilliancy-library-and-motif-coverage-2026-09-23.json, run at base 15c04624; the real tree bundle ef5b97e1c8dc passed every checked line): break followed-card-says-you, q4's card sentence is left in the second person, so a followed player's sacrifice reads 'You gave up the bishop' - another player's move presented as his - red: TC-R250b, TC-R250i, TC-R250k
// CONTROL-RECORD: a685175e 2026-12-08 total=140 red=8 scope=trial:3d2f5e2bdd56 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/brilliancy-library-and-motif-coverage-2026-09-23.json, run at base 15c04624; the real tree bundle ef5b97e1c8dc passed every checked line): break followed-store-not-synced, batch 14 undone: ct_followbril is out of SYNC_KEYS, so the followed players' Brilliant moves stay on the device that kept them and a second device's shelf never has them - red: TC-R250m, TC-R250n
// CONTROL-RECORD: a685175e 2026-12-08 total=140 red=2 scope=trial:4e7a4323987e how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/brilliancy-library-and-motif-coverage-2026-09-23.json, run at base 15c04624; the real tree bundle ef5b97e1c8dc passed every checked line): break followed-sync-id-is-the-position, the account merge keys a followed card by its position alone, so two cards from one position with different moves collapse into one when the devices merge and a move is lost - red: TC-R250l
// CONTROL-RECORD: a685175e 2026-12-08 total=140 red=2 scope=trial:a3564ea66b09 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/brilliancy-library-and-motif-coverage-2026-09-23.json, run at base 15c04624; the real tree bundle ef5b97e1c8dc passed every checked line): break followed-pull-not-on-the-shelf, the pull writes ct_followbril to the device but not to the running app, so the shelf shows only the device's own moves until a reload - red: TC-R250n
// CONTROL-RECORD: 73a48e4b 2026-12-24 total=9 red=2 scope=env:CT_G181_ONLY=node how=#557 B36 (batch 18), after the final reading of the tests, in Node, no browser: gates/pairs/jobs/brilliancy-library-and-motif-coverage-2026-09-23.json, break followed-card-says-you: a followed player's card keeps the sentence that speaks to him - red: TC-R250b twice, the two cards of the Opera Game and the 868 sentences counted one by one; the code as it stands 9 of 9 in the same scope
// CONTROL-RECORD: ec2fe216 2026-12-24 total=14 red=3 scope=trial:9da7ca592eb4 how=#557 B36 (batch 18), after the final reading of the tests, CT_G181_ONLY=tile at kunal761, one trial bundle that holds this gate's two breaks beside nine of other gates: gates/pairs/jobs/brilliancy-library-and-motif-coverage-2026-09-23.json, break the-tiles-name-is-drawn-large (the name 16 on lines of 20: 40 on two lines, which the 41 asked before let through) - red: TC-R250f; and break followed-card-says-you - red: TC-R250b twice; the code as it stands (bundle 2f5aa34143be) 18 of 18 in the same scope at both sizes
const L=require('../lib');
// RE-PINNED at #555 B3 (his q17 with his q13 A; jobs/lessons-the-moves-on-one-line-and-the-icon-row-under-them-as-in-game-review-2026-11-18 part (b)): the drill's
// count is in the top row, 'Card N of M \u25be' over the drill's name ('N of M' at 340 wide and under once M has two digits). Was '\u2728 <name> \u00b7 N of M \u25be'.
const E=require('../engine-extract.js');
const R=require('../drive/review');
const T=require('../brilliant-fixed-tests.json').tests;
const GEOS=(process.env.CT_G181_GEOS||'kunal761,se').split(',');
const mvOf=(pos,san)=>E.getLegal(pos).find(x=>E.cleanSAN(E.toSAN(pos,x,E.applyMove(pos.board,x)))===E.cleanSAN(san));
const uciOf=(m)=>E.rc2sq(m.fr,m.fc)+E.rc2sq(m.tr,m.tc)+(m.promo||'');
const rowFor=(pos,m,ev)=>({cls:{label:'Brilliant'},gate:E.brilliantGate(pos,m,0,0.5,0.5,null),motifs:E.moveMotifs(pos,m),evalAfter:ev,forkT:E.forkTargets(pos,m)});
// a followed player's card, built the way the app builds one (followBrilCards over a one-row review)
const folCard=(id,acct)=>{const t=T.find(x=>x.id===id);const pos=E.fromFEN(t.fen);const m=mvOf(pos,t.san);const c=E.followBrilCards([rowFor(pos,m,pos.turn==='w'?2.4:-2.4)],[pos],[{move:m}],pos.turn,acct,0)[0];delete c._i;c.no=17;return c;};
const ownCard=(id)=>{const t=T.find(x=>x.id===id);const pos=E.fromFEN(t.fen);const m=mvOf(pos,t.san);return {fen:t.fen,uci:uciOf(m),label:'Brilliant',ts:1791000000000,last:null,why:'You give up a piece here, and it holds.',no:17};};
// batch 14 (remainingToClose_b14 item 2, the ct_followbril half): the account is an in-memory document in this process, as gates 145 and 170
// do it - each device's window.CTCloud has _load stubbed to return the document and _save captured, a save merged into it field by field inside
// ctProgress the way Firestore's setDoc(..., {merge:true}) merges a nested map. Nothing reaches Firebase.
function mergeInto(doc,sv){for(const d of sv){for(const k of Object.keys(d)){if(k==='ctProgress'){doc.ctProgress=Object.assign({},doc.ctProgress||{},d.ctProgress);}else doc[k]=d[k];}}return doc;}
const signIn=(b,doc,uid)=>b.page.evaluate(([doc,uid])=>{const C=window.CTCloud;window.__saved=[];C._load=()=>Promise.resolve(doc?JSON.parse(JSON.stringify(doc)):null);C._save=(d)=>{window.__saved.push(JSON.parse(JSON.stringify(d)));return Promise.resolve();};
  C.signOut=()=>{C._emit(null);return Promise.resolve();};C._emit({uid:uid||'gate-uid',name:'Gate',email:'gate@example.test',photo:null});},[doc,uid]);
const saves=(b)=>b.page.evaluate(()=>window.__saved||[]);
const lastProg=(sv)=>{for(let i=sv.length-1;i>=0;i--)if(sv[i]&&sv[i].ctProgress)return sv[i].ctProgress;return null;};
const JP=(x)=>{try{return JSON.parse(x);}catch(e){return null;}};
L.run(async()=>{
  L.note('181: chess.jsx '+E.SRC_PATH+' md5 '+E.SOURCE_MD5);
  // ── node: the cards a followed player's review keeps ─────────────────────────────────────────────────────────────────────────────
  {const res=E.loadSANs(E.parsePGN(R.PGN_OPERA));const plies=res.plies,positions=res.positions;
   const idx=(san,from)=>{for(let i=from||0;i<plies.length;i++)if(plies[i].san===san)return i;return -1;};
   const iN=idx('Nxb5'),iQ=idx('Qb8+'),iC=idx('cxb5');
   const out=plies.map((p,i)=>({cls:{label:'Best'}}));
   for(const i of [iN,iQ,iC])out[i]=rowFor(positions[i],plies[i].move,positions[i].turn==='w'?3:-3);   // 10...cxb5 is Black's: never kept for White's player
   L.say(iN===18&&iQ===30&&iC===19,'node TC-R250a PRECONDITION the Opera Game replays and its three marked plies are where the game has them (10.Nxb5 ply '+iN+', 10...cxb5 '+iC+', 16.Qb8+ '+iQ+')');
   const cs=E.followBrilCards(out,positions,plies,'w','cc:jfiddler1112',0);
   L.say(cs.length===2&&cs[0].uci==='c3b5'&&cs[1].uci==='b3b8'&&cs[0].no===10&&cs[1].no===16&&cs.every(c=>c.who==='jfiddler1112'&&c.acct==='cc:jfiddler1112'&&c.label==='Brilliant')&&cs[0].fen===E.toFEN(positions[iN])&&cs[1].fen===E.toFEN(positions[iQ])/* RE-KEYED batch 18 BR15 (jobs/a-missed-brilliant-card-says-what-the-sacrifice-wins-2026-12-23): a card carries no working field _i any more (it served the search after the review, which is gone), so each card's position is held to the game's own ply */,'node TC-R250a a review of a followed player\'s game keeps HIS Brilliant moves only - 10.Nxb5 and 16.Qb8+, White\'s, each naming him and its account, move number and position; the opponent\'s 10...cxb5 is not kept ('+cs.map(c=>c.no+'.'+c.uci).join(', ')+')',cs.map(c=>({uci:c.uci,no:c.no,who:c.who})));
   L.say(cs.length===2&&cs.every(c=>/^jfiddler1112 gave up the /.test(c.why)&&!/\byou\b/i.test(c.why)),'node TC-R250b each card\'s sentence names the player and never says "you" ("'+(cs[0]&&cs[0].why)+'" / "'+(cs[1]&&cs[1].why)+'")');
   const none=[E.followBrilCards(out,positions,plies,'b','cc:x',0).length,E.followBrilCards(out,positions,plies,'w','',0).length,E.followBrilCards().length];
   L.say(none[0]===1&&none[1]===0&&none[2]===0,'node TC-R250a with Black as the player only 10...cxb5 is kept; with no account or no review, nothing ('+none.join(', ')+')');}
  // ── node: the sentence in the third person, over every shape the card sentence can take ────────────────────────────────────────
  // RE-KEYED batch 18 BR15 (jobs/a-missed-brilliant-card-says-what-the-sacrifice-wins-2026-12-23): the card's builder takes the review's line where it took the sentence of a
  // search after the review, so "every shape" is now every shape with no line (the piece given, left or offered; each closing; each score; both sides) and the 78 sentences the
  // builder writes from the stored lines of his 42 games (gate 541's fixture: what is won, the piece back, a mate, an open king, still ahead). It was 1,600 with three "If Bxh7,
  // Qh5+ and you ..." endings.
  // #557 (the reader of the tests, 24 Dec 2026): the count had fallen to a floor of 470, so a shape, a stored line or a score could go and the line stay green. Now the two halves are counted to the
  // one: 400 shapes with no line (8 gates, 5 closings, 5 scores, 2 sides) and 468 with one (each of the 78 stored lines at its own score and at the same five); the sentence is seen first to speak to
  // HIM in every one of them, so that 'never says you' reads a sentence that said it; and at least 250 of them are different sentences (255 on 24 Dec 2026).
  {const gates=[{gT:'b',gSq:'h7',capT:'p'},{gT:'n',gSq:'f5',arm:'hang'},{gT:'q',gSq:'b8'},{sac:9},{sac:5},{sac:3},{sac:1},{sac:0}];
   const mos=[[],['mate'],['fork'],['discovered check'],['promotion']];const evs=[2.4,-2.4,99,-99,null];
   const bad=[],mute=[],all=new Set();let n=0,lined=0;
   const one=(s)=>{const w=E.brilWhyOf(s,'peterpatzer');n++;all.add(s);if(!/\byou\b/i.test(s))mute.push(s);if(/\byou\b/i.test(w)||!/^peterpatzer /.test(w))bad.push(w);};
   for(const g of gates)for(const mo of mos)for(const ev of evs)for(const mc of ['w','b'])one(E.brilCardWhy({gate:g,motifs:mo,evalAfter:ev,forkT:[]},mc));
   const shapes=n;
   for(const x of require('../fixtures/541-brilliants-of-42-games.json').rows){const pos=E.fromFEN(x.fen),m=E.uciToMove(pos,x.uci);lined++;
     for(const ev of [Math.max(-99,Math.min(99,x.score/100)),...evs])one(E.brilCardWhy({gate:x.gate,motifs:x.motifs||[],forkT:x.forkT||[],evalAfter:ev},x.side,x.line,{pos,move:m}));}
   L.say(shapes===400&&lined===78&&n===868&&mute.length===0&&all.size>=250&&bad.length===0,'node TC-R250b over all '+n+' card sentences the app can write ('+shapes+' of the piece given, left or offered, each closing, each score, both sides; '+(n-shapes)+' written from the '+lined+' lines of reviews, '+all.size+' different ones in all; '+mute.length+' do not speak to him) the followed player\'s copy names him first and says "you" nowhere',bad.concat(mute).slice(0,4));}
  // ── node: the store ──────────────────────────────────────────────────────────────────────────────────────────────────────────
  {const a={fen:'f1',uci:'a1a2'},b={fen:'f2',uci:'a1a2'},c={fen:'f1',uci:'a1a3'};
   const m1=E.followBrilMerge([a],[b,a,c,b]);const big=E.followBrilMerge([],Array.from({length:400},(x,i)=>({fen:'p'+i,uci:'a1a2'})));
   L.say(m1.map(x=>x.fen+x.uci).join(',')==='f2a1a2,f1a1a3,f1a1a2'&&big.length===E.FOLLOW_BRIL_MAX&&big[0].fen==='p0'&&E.followBrilMerge().length===0&&E.FOLLOW_BRIL_K==='ct_followbril','node TC-R250c the store keeps one card a position and move, the newest first, at most '+E.FOLLOW_BRIL_MAX+', under ct_followbril ('+m1.map(x=>x.fen+x.uci).join(',')+'; 400 in, '+big.length+' kept)');}
  // ── node: batch 14, the followed players' store follows the account - the shipped merge rule (syncMerge), card by card ──────────
  {const M0={t:{},s:{}};const A={fen:'f1',uci:'a1a2',who:'p'},B={fen:'f2',uci:'a1a2',who:'p'},A2={fen:'f1',uci:'a1a3',who:'p'},D={fen:'f3',uci:'a1a2',who:'p'};
   const mv=(L0,C0,mm)=>JP(E.syncMerge('ct_followbril',JSON.stringify(L0),JSON.stringify(C0),M0,M0,mm||M0));
   const u=mv([A,B],[A2,D])||[];const ids=u.map(x=>x.fen+'|'+x.uci).sort().join(',');
   L.say(!!E.SYNC_SETS.ct_followbril&&u.length===4&&ids==='f1|a1a2,f1|a1a3,f2|a1a2,f3|a1a2','node TC-R250l two devices\' followed-player cards merge as a union, card by card - one position with two different moves stays two cards ('+ids+')');
   const tomb={t:{},s:{ct_followbril:{'f2|a1a2':[1,5]}}};const t=mv([A,B],[A2,D],tomb)||[];
   L.say(t.length===3&&!t.some(x=>x.fen==='f2'),'node TC-R250l a card removed on one device (its tombstone in the account\'s record) leaves the other too ('+t.map(x=>x.fen+'|'+x.uci).join(',')+')');
   const many=(n,p)=>Array.from({length:n},(x,i)=>({fen:p+i,uci:'a1a2'}));const big=mv(many(120,'l'),many(120,'c'))||[];
   L.say(big.length===E.FOLLOW_BRIL_MAX,'node TC-R250l the merged store is capped as the device caps it ('+big.length+' of 240, cap '+E.FOLLOW_BRIL_MAX+')');}
  // ── the screen ────────────────────────────────────────────────────────────────────────────────────────────────────────────────
  const FOL=[folCard('FT01','cc:peterpatzer'),folCard('FT02','cc:peterpatzer'),folCard('FT01','cc:gone')];   // the third is the same move from an account he no longer follows
  const MINE_FOL=folCard('FT02','cc:myother');   // an account he marked HIS: its card is never on a followed shelf
  const tileRead=(b)=>b.page.evaluate(()=>{const painted=(x)=>{const q=x.getBoundingClientRect();return q.width>0&&q.height>0;};
    const lab=[...document.querySelectorAll('body *')].filter(x=>(typeof __ctLeaf==='function'?__ctLeaf(x):x.children.length===0)&&painted(x)&&/^Brilliant moves$/.test((x.textContent||'').trim())&&x.closest('button'));
    const t=lab.map(x=>{const btn=x.closest('button');const r=(btn||x).getBoundingClientRect();const box=document.querySelector('[data-ct="glist-box"]');const bq=box&&box.getBoundingClientRect();
      return {label:(x.textContent||'').trim(),n:btn?[...btn.querySelectorAll('span')].map(y=>(y.textContent||'').trim()).find(y=>/^\d+ (found|missed|famous)$/.test(y))||'':'',text:btn?(btn.innerText||'').replace(/\s+/g,' ').trim():null,t:r.top,b:r.bottom,l:r.left,r:r.right,h:r.height,inBox:!!(box&&box.contains(x)),inPractice:!!x.closest('[data-ct="practice-row"]'),ink:(()=>{const q=x.getBoundingClientRect(),g=document.createRange();g.selectNodeContents(x);const rs=[...g.getClientRects()].filter(z=>z.width>0.5);return {h:q.height,lines:new Set(rs.map(z=>Math.round(z.top))).size,fs:parseFloat(getComputedStyle(x).fontSize),out:rs.reduce((o,z)=>Math.max(o,z.right-r.right,r.left-z.left,z.bottom-r.bottom,r.top-z.top),-99)};})(),box:bq?{t:bq.top,b:bq.bottom,h:bq.height,st:box.scrollTop,sh:box.scrollHeight,ch:box.clientHeight}:null};});
    const root=document.getElementById('root');const row=document.querySelector('[data-ct="game-row"]');
    return {tiles:t,vw:innerWidth,vh:innerHeight,root:{sh:root.scrollHeight,ch:root.clientHeight},rowH:row?row.getBoundingClientRect().height:null};});
  const tapTile=async(b,label)=>{const el=b.page.locator('button',{hasText:label}).first();await el.scrollIntoViewIfNeeded({timeout:3000}).catch(()=>{});await el.click({timeout:4000}).catch(()=>{});await b.settle(800);};
  const lib=(b)=>b.page.evaluate(()=>{const s=document.querySelector('[data-ct="bril-lib"]');const painted=(x)=>{const q=x.getBoundingClientRect();return q.width>0&&q.height>0;};
    const heads=[...document.querySelectorAll('body *')].filter(x=>(typeof __ctLeaf==='function'?__ctLeaf(x):x.children.length===0)&&painted(x)&&/^From .+ · \d+$/i.test((x.innerText||'').trim())).map(x=>(x.innerText||'').trim());
    const fk=[...document.querySelectorAll('[data-ct="bril-fkind"]')].map(e=>{const r=e.getBoundingClientRect();return {k:e.getAttribute('data-k'),tx:(e.innerText||'').replace(/\s+/g,' ').trim(),h:r.height,l:r.left,r:r.right};});
    const go=document.querySelector('[data-ct="bril-lib-go"]');return {lib:!!s,heads,fk,go:go?(go.innerText||'').trim():null,goDis:go?go.disabled:null,vw:innerWidth};});
  const drill=(b)=>b.page.evaluate(()=>{const c=document.querySelector('[data-ct="drill-counter"]');const top=document.querySelector('[data-ct="pz-top"]');const msg=document.querySelector('[data-ct="pz-msg"]');
    return {lib:!!document.querySelector('[data-ct="bril-lib"]'),counter:c?(c.innerText||'').replace(/\s+/g,' ').trim():null,cut:c?(c.scrollWidth-c.clientWidth):null,top:top?(top.innerText||'').replace(/\s+/g,' ').trim():null,msg:msg?(msg.innerText||'').replace(/\s+/g,' ').trim():null,vh:innerHeight};});
  const stored=(b,k)=>b.page.evaluate((k)=>{try{return JSON.parse(localStorage.getItem(k)||'null');}catch(e){return 'unreadable';}},k);
  const NCL=(E.BRIL_CLASSIC_CARDS||[]).length;
  // CT_G181_ONLY=node runs the node lines alone, CT_G181_ONLY=tile adds TC-R250f (the tile with his games listed) and no other screen line. A part, never the whole gate, and it says so
  const PART=process.env.CT_G181_ONLY||'';if(PART)L.note('181 NARROWED by CT_G181_ONLY='+PART+': the node lines'+(PART==='tile'?' and TC-R250f':'')+' only - the other screen lines did NOT run');if(PART==='node')return;
  for(const geo of GEOS){
    // 1. q2: a new player - no card of his own, no games - sees the tile, it says Famous, and it opens the famous shelf and its drill
    if(!PART){const b=await L.launch(L.geoOpts({geo,name:'b181-new-'+geo,store:{ct_bril_reset_v1:'1',ct_pool:'3'}}));await b.open();
     await b.tile('Review').catch(()=>{});await b.settle(1200);const t=await tileRead(b);const f=t.tiles.filter(x=>/ famous$/.test(x.n));
     L.say(t.tiles.length===1&&f.length===1&&!f[0].inBox,geo+' TC-R250d a player with no brilliant move of his own and no games sees ONE Brilliant tile on Review, reading "Brilliant moves" and how many famous ones there are ('+JSON.stringify(t.tiles.map(x=>x.label+', '+x.n))+')',t.tiles);
     L.say(f.length===1&&f[0].n===NCL+' famous'&&(f[0].text||'').replace(/^(✨ )?Brilliant moves /,'')===NCL+' famous '+NCL+' from famous games · can you find them?'&&f[0].h>=44&&f[0].l>=0&&f[0].r<=t.vw+0.5&&f[0].b<=t.vh,geo+' TC-R250d the tile says what it holds ("'+(f[0]&&f[0].text)+'"; since batch 13 Q25 B the sentence is kept for a screen reader, not painted, and under 360 wide the card drops its icon square), is a full tap target ('+(f[0]&&Math.round(f[0].h))+'px) and on screen');
     await tapTile(b,'Brilliant moves');const l=await lib(b);
     L.say(l.lib&&l.heads.length===1&&l.heads[0].toUpperCase()===('From famous games · '+NCL).toUpperCase()&&l.go==='Practice all '+NCL&&l.goDis===false,geo+' TC-R250e tapping it opens the library on the famous-games shelf, and Practice all takes all '+NCL+' famous moves (heads '+JSON.stringify(l.heads)+', "'+l.go+'")');
     await b.page.locator('[data-ct="bril-lib-go"]').click({timeout:3000}).catch(()=>{});await b.settle(1500);const d=await drill(b);
     L.say(!d.lib&&d.counter===((geo==='se'&&NCL>=10)?'':'Card ')+'1 of '+NCL+' \u25be \u2728 Famous games'&&d.cut!==null&&d.cut<=0.5,geo+' TC-R250e the drill opens on the famous deck ("'+d.counter+'"), its header whole');
     const st=await stored(b,'ct_mybrilliancies');L.say(Array.isArray(st)&&st.length===0,geo+' TC-R250e his own list is still empty: the famous moves are not his',st);
     L.say(b.errs.length===0,geo+' TC-R250e zero app errors',b.errs.slice(0,3));await b.close();}
    // 2. q2 with games listed: the famous tile is one compact card in the practice row (batch 13 Q25 B; it was the games box's first row), and the page still does not scroll
    // the store is gate 164's: one account and 40 games, the fixed Review page (only the games box scrolls) that q45 settled
    {const DAY=86400000;const games=[];for(let i=0;i<40;i++)games.push({src:'cc',acct:'jfiddler1112',pgn:R.PGN_OPERA,white:'Jfiddler1112',black:'Opponent'+i,wr:(i%3?'win':'checkmated'),tc:'blitz',date:Date.now()-(i+1)*DAY});
     const st={ct_acctask_swept:'1',ct_accts:['cc:jfiddler1112'],ct_acctgames:{'cc:jfiddler1112':games},ct_pool:'3',ct_bril_reset_v1:'1'};
     const b=await L.launch(L.geoOpts({geo,dev:false,name:'b181-games-'+geo,store:st}));await b.open();await b.tile('Review').catch(()=>{});await b.settle(1500);
     const t=await tileRead(b);const f=t.tiles.find(x=>/ famous$/.test(x.n));
     // batch 13, jobs/review-list-the-search-box-on-the-your-games-line-and-the-final-layout-2026-11-18 (Q25 B, FB-03): the tile is a PRACTICE CARD
     // in the row under the PGN box, not a row of the games box - the job moved it; this line followed. RE-KEYED batch 18 DR10: it had the row to itself and one line until Practice mistakes
     // stands beside it at zero cards too. #557 (the reader of the tests, 24 Dec 2026): 41px let through a name of any size on two lines; its painted lines are counted now, at the most two
     // of the 14.5 that DR12 drew (29), at 12 points or more, every word a pixel or more inside the card. The card is a full tap target, above the games box and outside it.
     L.say(t.tiles.length===1&&!!f&&!f.inBox&&f.inPractice&&f.ink.lines>=1&&f.ink.lines<=2&&f.ink.h<=29.5&&f.ink.out<=-1&&f.ink.fs>=12&&f.h>=44&&!!f.box&&f.b<=f.box.t+0.5&&f.box.st===0,geo+' TC-R250f with his games listed the Famous tile is a practice card above the games box (not in it), its name whole inside it on at most two lines and the card a full tap target ('+(f&&Math.round(f.h))+'px, its name '+(f&&f.ink.lines+' of '+f.ink.h.toFixed(1)+'px at '+f.ink.fs+', '+(-f.ink.out).toFixed(1)+' inside the card')+', box '+(f&&f.box&&Math.round(f.box.t)+'-'+Math.round(f.box.b))+')',f);
     // #553 B1 RE-PIN [jobs/the-review-list-scrolls-the-whole-page-or-the-list-under-a-fixed-top-decided-on-the-desk-with-pictures-first-2026-11-22,
     // his card-69 pick 'whole-page']: the page scrolls as one now, so 'the page does not scroll' is gone; the games box holds every game it
     // renders (no scroller of its own) and starts above the tab bar with the tile in.
     L.say(!!f&&!!f.box&&t.rowH>0&&f.box.sh<=f.box.ch+1&&f.box.h>=t.rowH+12&&f.box.t<t.vh,geo+' TC-R250f with the tile in the games box is no scroller of its own and holds its games (box '+(f&&f.box&&Math.round(f.box.h))+'px, '+(f&&f.box&&f.box.sh+' in '+f.box.ch)+', a game '+(t.rowH&&Math.round(t.rowH))+'px), starting at '+(f&&f.box&&Math.round(f.box.t))+' - the page carries it (#root '+t.root.sh+' in '+t.root.ch+')');
     await tapTile(b,'Brilliant moves');const l=await lib(b);
     L.say(l.lib&&l.heads.some(h=>/^From famous games/i.test(h)),geo+' TC-R250f tapping it opens the library ('+JSON.stringify(l.heads)+')');
     L.say(b.errs.length===0,geo+' TC-R250f zero app errors',b.errs.slice(0,3));await b.close();}
    // 3. q2: once a card is his, the tile is his usual one, in its usual place; with the library switched off and no card, there is no tile
    if(!PART){const b=await L.launch(L.geoOpts({geo,name:'b181-own-'+geo,store:{ct_bril_reset_v1:'1',ct_pool:'3',ct_mybrilliancies:[ownCard('FT01')]}}));await b.open();
     await b.tile('Review').catch(()=>{});await b.settle(1200);const t=await tileRead(b);
     L.say(t.tiles.length===1&&t.tiles[0].label==='Brilliant moves'&&t.tiles[0].n==='1 found'&&/1 brilliant move you found/.test(t.tiles[0].text||''),geo+' TC-R250g with one brilliant move of his own the tile counts it ("'+(t.tiles[0]&&t.tiles[0].text)+'")');
     await b.close();
     const c=await L.launch(L.geoOpts({geo,name:'b181-off-'+geo,store:{ct_bril_reset_v1:'1',ct_pool:'3',ct_bril_lib:'0'}}));await c.open();
     await c.tile('Review').catch(()=>{});await c.settle(1200);const t2=await tileRead(c);
     L.say(t2.tiles.length===0,geo+' TC-R250g with the library switched off (ct_bril_lib 0) a player with no card of his own has no Brilliant tile, as before ('+t2.tiles.length+')');
     await c.close();}
    // 4. q4: the followed player's shelf - labelled by him, only for accounts still followed and still not his, practised as his deck, never his
    if(!PART){const store={ct_bril_reset_v1:'1',ct_pool:'3',ct_acctask_swept:'1',ct_accts:['cc:peterpatzer','cc:myother'],ct_acctmine:{'cc:peterpatzer':false},ct_followbril:[FOL[0],FOL[1],FOL[2],MINE_FOL]};
     const b=await L.launch(L.geoOpts({geo,name:'b181-fol-'+geo,store}));await b.open();await b.tile('Review').catch(()=>{});await b.settle(1200);
     const t=await tileRead(b);const f=t.tiles.find(x=>/ famous$/.test(x.n));
     L.say(!!f&&/ · 2 from players you follow · /.test(f.text||''),geo+' TC-R250h the tile counts the followed players\' moves too ("'+(f&&f.text)+'")');
     await tapTile(b,'Brilliant moves');const l=await lib(b);const fh=l.heads.filter(h=>!/^From famous games/i.test(h));
     L.say(l.lib&&fh.length===1&&fh[0].toUpperCase()==='FROM PETERPATZER · 2',geo+' TC-R250h the library carries ONE followed shelf, labelled by the player and counting his two moves ('+JSON.stringify(fh)+'); none for an account no longer followed (cc:gone) or one marked his (cc:myother)');
     L.say(l.fk.length===1&&l.fk[0].tx==='Greek gift 2'&&l.fk[0].k==='follow:cc:peterpatzer|greek-gift'&&l.fk[0].h>=43.5&&l.fk[0].l>=0&&l.fk[0].r<=l.vw+0.5,geo+' TC-R250h his shelf groups his moves by kind, each kind a full-size chip inside the screen ('+JSON.stringify(l.fk)+')');
     await b.page.locator('[data-ct="bril-fkind"]').first().click({timeout:3000}).catch(()=>{});await b.settle(300);const l2=await lib(b);
     L.say(l2.go==='Practice these 2',geo+' TC-R250i with his kind chosen the button counts his deck ("'+l2.go+'")');
     await b.page.locator('[data-ct="bril-lib-go"]').click({timeout:3000}).catch(()=>{});await b.settle(1500);const d=await drill(b);const bd0=await b.board();
     L.say(!d.lib&&d.counter==='Card 1 of 2 \u25be \u2728 peterpatzer'&&d.cut!==null&&d.cut<=0.5,geo+' TC-R250i the drill\'s header names the player ("'+d.counter+'"), whole');
     const TALL=d.vh>=740;
     L.say(TALL?/White to move\. Played by peterpatzer\. Find the brilliant move\.$/.test(d.top||''):/(^|\s)White to move$/.test(d.top||''),geo+' TC-R250i '+(TALL?'the goal names whose move it was':'on a phone under 740 tall the goal is the one line his own cards have')+' ("'+(d.top||'').slice(-60)+'")');
     let solved=true;try{await b.move('e4','h7',0);await b.settle(2500);}catch(e){solved=false;}
     const d2=await drill(b);const bd1=await b.board();
     L.say(solved&&/^(🎉\s*)?peterpatzer gave up the bishop/.test(d2.msg||'')&&!/\byou\b/i.test((d2.msg||'').replace(/^🎉\s*/,'').split('.')[0]),geo+' TC-R250i Bxh7+ solves it and the explanation names the player, not "you" ("'+(d2.msg||'').slice(0,80)+'")');
     L.say(!!bd0&&!!bd1&&Math.abs(bd1.y-bd0.y)<0.5&&Math.abs(bd1.w-bd0.w)<0.5,geo+' TC-R250i the board did not move when the card was solved',{bd0,bd1});
     const mb=await stored(b,'ct_mybrilliancies');const fb=await stored(b,'ct_followbril');
     L.say(Array.isArray(mb)&&mb.length===0&&Array.isArray(fb)&&fb.length===4,geo+' TC-R250i his moves are not yours: his own list is still empty and the followed store is untouched ('+(mb&&mb.length)+' / '+(fb&&fb.length)+')');
     L.say(b.errs.length===0,geo+' TC-R250i zero app errors',b.errs.slice(0,3));await b.close();}
    // 6. batch 14: the followed players' Brilliant moves FOLLOW THE ACCOUNT. Device 1 backs its card up; a second device, holding a card
    // of its own, takes the account's at sign-in and keeps its own, the library's followed shelf counts both with no reload, and device 2's
    // next backup carries both. Pinned to the cards themselves (their position and move), not to a count the app computes.
    if(!PART&&process.env.CT_G181_SYNC!=='0'){const acct={};const base={ct_bril_reset_v1:'1',ct_pool:'3',ct_acctask_swept:'1',ct_accts:['cc:peterpatzer'],ct_acctmine:{'cc:peterpatzer':false}};
     const key=(c)=>c&&(c.fen+'|'+c.uci);const K0=key(FOL[0]),K1=key(FOL[1]);
     const b=await L.launch(L.geoOpts({geo,name:'b181-sync1-'+geo,store:Object.assign({},base,{ct_followbril:[FOL[0]]})}));await b.open();
     await signIn(b,null,'gate-uid-181');let p1=null;for(let i=0;i<24;i++){await b.settle(500);p1=lastProg(await saves(b));if(p1&&p1.ct_followbril)break;}
     const up=JP(p1&&p1.ct_followbril)||[];mergeInto(acct,await saves(b));
     L.say(up.length===1&&key(up[0])===K0&&up[0].who==='peterpatzer',geo+' TC-R250m device 1, signing in, backs the followed player\'s Brilliant move up to the account ('+up.map(key).join(', ')+')');
     L.say(b.errs.length===0,geo+' TC-R250m zero app errors on device 1',b.errs.slice(0,3));await b.close();
     const b2=await L.launch(L.geoOpts({geo,name:'b181-sync2-'+geo,store:Object.assign({},base,{ct_followbril:[FOL[1]]})}));await b2.open();
     await signIn(b2,acct,'gate-uid-181');let pulled=null;for(let i=0;i<24;i++){await b2.settle(500);pulled=await b2.page.evaluate(()=>window.__ctSyncPulled||null);if(pulled)break;}
     await b2.settle(800);const st2=await stored(b2,'ct_followbril');const k2=(Array.isArray(st2)?st2:[]).map(key);
     L.say(!!pulled&&k2.length===2&&k2.indexOf(K0)>=0&&k2.indexOf(K1)>=0,geo+' TC-R250m device 2 takes the account\'s card and keeps its own ('+k2.join(', ')+')',{pulled});
     await b2.tile('Review').catch(()=>{});await b2.settle(1200);await tapTile(b2,'Brilliant moves');const l=await lib(b2);const fh=l.heads.filter(h=>!/^From famous games/i.test(h));
     L.say(fh.length===1&&fh[0].toUpperCase()==='FROM PETERPATZER · 2',geo+' TC-R250n with no reload the library\'s followed shelf on device 2 counts both moves ('+JSON.stringify(fh)+')');
     let p2=null;await b2.page.evaluate(()=>{window.__saved=[];});await b2.page.evaluate(()=>{try{localStorage.setItem('ct_sound',localStorage.getItem('ct_sound')==='0'?'1':'0');}catch(e){}});
     for(let i=0;i<30;i++){await b2.settle(500);p2=lastProg(await saves(b2));if(p2)break;}
     const up2=(JP(p2&&p2.ct_followbril)||[]).map(key);
     L.say(up2.length===2&&up2.indexOf(K0)>=0&&up2.indexOf(K1)>=0,geo+' TC-R250m device 2\'s next backup carries both cards, so neither device\'s card is written over ('+up2.join(', ')+')');
     L.say(b2.errs.length===0,geo+' TC-R250m zero app errors on device 2',b2.errs.slice(0,3));await b2.close();}
  }
  // 5. q4 end to end, on his phone: a real review of a followed player's game keeps that player's moves for the shelf, and none for him
  if(!PART&&GEOS.indexOf('kunal761')>=0&&process.env.CT_G181_E2E!=='0'){
    const st=Object.assign({},R.SEED,{ct_pool:'3',ct_bril_reset_v1:'1',ct_acctmine:{'cc:jfiddler1112':false}});
    const b=await L.launch({geo:'kunal761',name:'b181-e2e',store:st});await b.open();let ok=true;
    try{await b.tile('Review');await b.settle(1200);await b.tapText(/DukeKarlCountIsouard99/,{wait:1500});await b.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:240000});await b.settle(10000);}catch(e){ok=false;}
    const fb=await stored(b,'ct_followbril')||[];const mb=await stored(b,'ct_mybrilliancies')||[];const by=(u)=>(Array.isArray(fb)?fb:[]).find(c=>c.uci===u);
    L.say(ok&&!!by('c3b5')&&!!by('b3b8')&&fb.every(c=>c.acct==='cc:jfiddler1112'&&c.who==='jfiddler1112'&&!('_i' in c)),'kunal761 TC-R250j a review of a game of a player he follows (jfiddler1112, marked not his) keeps that player\'s Brilliant moves for his shelf - 10.Nxb5 and 16.Qb8+ among them ('+(Array.isArray(fb)?fb.map(c=>c.no+'.'+c.uci).join(', '):fb)+')');
    L.say(Array.isArray(mb)&&mb.length===0,'kunal761 TC-R250j and nothing for his own list ('+(Array.isArray(mb)?mb.length:mb)+')');
    /* RE-KEYED batch 18 BR15 (jobs/a-missed-brilliant-card-says-what-the-sacrifice-wins-2026-12-23), NOT RUN ON A BUNDLE YET: the sentence is read off the review's own line,
       so 16.Qb8+ (forced: Nxb8, Rd8 mate) reads "If Nxb8, Rd8 is mate." where the search's line read "If Nxb8, Rd8#."; 10.Nxb5 says whatever the review's line shows after it
       (it opened "If cxb5, Bxb5+" when the search always started from the capture), so it is held to what was given, the player's name and no "you". */
    L.say(/^jfiddler1112 gave up the knight for a pawn\. /.test((by('c3b5')||{}).why||'')&&((by('b3b8')||{}).why||'')==='jfiddler1112 gave up the queen on b8. If Nxb8, Rd8 is mate.'&&![by('c3b5'),by('b3b8')].some(c=>/\byou\b|Hard to see|still read/i.test((c||{}).why||'')),'kunal761 TC-R250k the stored sentences name the player and say what the review\'s line shows after the move ("'+((by('c3b5')||{}).why||'')+'" / "'+((by('b3b8')||{}).why||'')+'")');
    await b.page.keyboard.press('Escape').catch(()=>{});
    L.say(b.errs.length===0,'kunal761 TC-R250j zero app errors',b.errs.slice(0,3));await b.close();
    const c=await L.launch({geo:'kunal761',name:'b181-e2e-shelf',store:Object.assign({},st,{ct_followbril:Array.isArray(fb)?fb:[]})});await c.open();await c.tile('Review').catch(()=>{});await c.settle(1200);
    await tapTile(c,'Brilliant moves');const l=await lib(c);
    L.say(l.heads.some(h=>h.toUpperCase()==='FROM JFIDDLER1112 · '+(Array.isArray(fb)?fb.length:-1)),'kunal761 TC-R250j the next visit, the library shows his shelf: '+JSON.stringify(l.heads));
    await c.close();
  }
},'181-brilliant-tile-for-everyone-and-followed-shelf');
// SELECTOR-OPENED: bril-fkind reading=presence the chips are also read by their words and the shelf by its heading (TC-R250h)
// SELECTOR-OPENED: bril-lib reading=presence the library's shelves are read by their headings' words (TC-R250e, h)
// SELECTOR-OPENED: bril-lib-go reading=presence the button's words (TC-R250e, i)
// SELECTOR-OPENED: glist-box reading=presence the games box the compact tile must sit in (TC-R250f); if it is missing inBox is false, red
// SELECTOR-OPENED: drill-counter reading=presence TC-R250e, i need the counter's words
// SELECTOR-OPENED: pz-top reading=presence TC-R250i reads the card's goal
// SELECTOR-OPENED: pz-msg reading=presence TC-R250i reads the explanation
