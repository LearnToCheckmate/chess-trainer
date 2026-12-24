'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: every launch here passes ct_pool 3; nothing in this gate analyses a game (the subject is the
// Review list's limit line), so no engine path is exercised.
// gates/regress/390-a-cap-that-did-not-bind-is-not-stated.js - THE REVIEW LIST STATES A LIMIT ONLY WHEN IT CUT GAMES: A STORE SITTING AT THE
// STORE CAP WITH NOTHING DROPPED DOES NOT READ "This app keeps up to 2,000 games per account." TC-R557cap1..cap6.
//
// WHY [#557 RV31, batch 18 B6; jobs/forty-rows-is-not-evidence-of-a-cut-on-the-deployed-app-2026-09-30]. The orchestrator's decision of 20 Dec
// 2026: "The cap sentence names each bound that actually applied to the games shown, per source: a saved store states its 40-game cap only when
// it held more than 40, and a month-limited account states its months. A bound that did not bind is not stated, so a store of exactly 40 rows
// does not read 'Showing up to 40 games'." The 40-row half landed at #550 item (111) and is graded by gate 61's A10. What was left: the limit
// line read ANY account sitting at the store cap (ACCT_GMAX_STORE, 2000) as cut - so an account whose whole history was fetched (ct_acctcap
// 'all') and is exactly 2000 games long, or whose walked months filled exactly 2000 (ct_acctcap 'months', nothing dropped), was told "older
// ones aren't loaded" and "This app keeps up to 2,000 games per account." about a cap that cut nothing. A store that really dropped games
// records 'games' (acctStore: merged.length > cap), and that one still says so.
//
// WHAT IT READS: the bundle under test (CT_APP), one Chess.com account 'cc:me' seeded with N rows and a recorded bound (or none), Review opened
// from the tile with no username (so nothing is fetched), the Add games row opened (RV41: the note lives in it), the limit line read as an
// ELEMENT (data-ct games-cap, else the leaf whose own text is a limit sentence - so "no line" is a measurement, CLAUDE.md #432) and the body
// searched for the cap sentence.
// WHAT IT ASSERTS, each line prefixed with its geometry (375x761 his phone, 320x568):
//  TC-R557cap1 DENOMINATOR every case's list is up with its rows (the count reads 'N loaded') and the Add games row opened.
//  TC-R557cap2 2000 rows, bound 'all': NO limit line and no cap sentence (his whole history is held).
//  TC-R557cap3 2000 rows, bound 'months': the line names how far back the games go and does NOT state the cap.
//  TC-R557cap4 2000 rows, bound 'games' (the cap cut it): the line states "This app keeps up to 2,000 games per account." - the vacuity guard
//              beside cap2 and cap3, so a gate satisfied by "never a cap sentence" fails.
//  TC-R557cap5 2000 rows with no recorded bound (an earlier build's store, read as cut at today's walk cap): the cap sentence is stated.
//  TC-R557cap6 40 rows with no recorded bound: no limit line (the decision's own example; gate 61's A10 grades its 39/41 neighbours).
//  and zero app errors.
// CT_G390_GEOS=kunal761,se narrows a run (a subset is never the whole gate).
// CONTROLS: gates/pairs/jobs/forty-rows-is-not-evidence-of-a-cut-on-the-deployed-app-2026-09-30--557.json.
// CONTROL-RECORD: a52749ef 2026-12-20 total=23 red=4 scope=trial:9184e0219082 how=pairs break sitting-at-the-cap-read-as-cut (any account at the store cap read as cut, the tree before RV31): cap2 and cap3 red at 375x761 and 320x568
// CONTROL-RECORD: a52749ef 2026-12-20 total=23 red=4 scope=trial:a1eca3840007 how=pairs break the-cap-never-stated (the cap sentence dropped): cap4 and cap5 red at both sizes
// CONTROL-RECORD: a52749ef 2026-12-20 total=23 red=2 scope=trial:73f41085fefe how=pairs break forty-rows-read-as-cut-again (a bound-less 40-row store read as cut by the legacy cap): cap6 red at both sizes
const L=require('../lib');const R=require('../drive/review');
const GEOS=(process.env.CT_G390_GEOS||'kunal761,se').split(',');
const LBL={kunal761:'375x761',se:'320x568'};
const DAY=86400000,D0=Date.now()-DAY;
const PG='[White "me"]\n[Black "opp"]\n[Result "1-0"]\n\n1. e4 e5 2. Qh5 Nc6 3. Bc4 Nf6 4. Qxf7# 1-0';
const rows=(n)=>{const a=[];for(let i=0;i<n;i++)a.push({src:'cc',acct:'me',white:'me',black:'opp'+i,wr:'win',tc:'blitz',date:D0-i*3600000,pgn:PG});return a;};
const CASES=[
  {id:'cap2',n:2000,bound:'all',want:{line:false,cap:false},say:'2000 rows, bound "all": no limit line and no cap sentence'},
  {id:'cap3',n:2000,bound:'months',want:{line:true,cap:false,back:true},say:'2000 rows, bound "months": the line names how far back, no cap sentence'},
  {id:'cap4',n:2000,bound:'games',want:{line:true,cap:true},say:'2000 rows, bound "games" (the cap cut it): the cap sentence is stated'},
  {id:'cap5',n:2000,bound:null,want:{line:true,cap:true},say:'2000 rows, no recorded bound: the cap sentence is stated'},
  {id:'cap6',n:40,bound:null,want:{line:false,cap:false},say:'40 rows, no recorded bound: no limit line'}];
const LIMIT=/games back to|older (ones|games) aren.t loaded|keeps up to|up to\s+[\d,]+\s+games/i;
L.run(async()=>{
  for(const geo of GEOS){const gn=LBL[geo]||geo;const den=[];
    for(const c of CASES){
      const store={ct_ccuser:'',ct_liuser:'',ct_pool:'3',ct_bril_reset_v1:'1',ct_acctask_swept:'1',ct_accts:['cc:me'],ct_acctgames:{'cc:me':rows(c.n)},...(c.bound?{ct_acctcap:{'cc:me':c.bound}}:{})};
      const b=await L.launch(L.geoOpts({geo,dev:false,name:'b390-'+geo+'-'+c.id,store}));await b.open();
      let opened=false;try{await b.tile('Review');await b.settle(1800);await R.openAdd(b);opened=(await b.page.locator('[data-ct="add-games-toggle"][aria-expanded="true"]').count())>0||(await b.page.locator('textarea').count())>0;}catch(e){L.note(gn+' '+c.id+' open: '+String(e).slice(0,120));}
      const m=await b.page.evaluate((src)=>{const re=new RegExp(src,'i');const vis=(e)=>{const q=e.getBoundingClientRect();return q.width>0&&q.height>0;};
        const el=document.querySelector('[data-ct="games-cap"]')||[...document.querySelectorAll('div,span,p')].find(x=>x.children.length===0&&re.test((x.textContent||'').trim()));
        const cnt=[...document.querySelectorAll('span')].find(e=>e.children.length===0&&/^\d+ (loaded|of \d+)$/.test((e.innerText||'').trim()));
        const body=(document.body.innerText||'').replace(/\s+/g,' ');
        return {line:el&&vis(el)?(el.textContent||'').trim():null,cnt:cnt?(cnt.innerText||'').trim():null,cap:/This app keeps up to [\d,]+ games per account/.test(body),capTxt:(body.match(/This app keeps up to [\d,]+ games per account\./)||[''])[0]};},LIMIT.source);
      den.push(opened&&m.cnt===c.n+(c.n===1?' game':' games')?c.id:'!'+c.id+'('+m.cnt+(opened?'':', not opened')+')');
      const w=c.want;const ok=(!!m.line===w.line)&&(m.cap===w.cap)&&(!w.back||/games back to/i.test(m.line||''))&&(!w.cap||/2,000/.test(m.capTxt));
      L.say(opened&&m.cnt===c.n+(c.n===1?' game':' games')&&ok,gn+' TC-R557'+c.id+' '+c.say+': line '+(m.line?'"'+m.line.slice(0,110)+'"':'(none)')+', cap sentence '+m.cap,{m,want:w});
      L.say(b.errs.length===0,gn+' '+c.id+' zero app errors ('+b.errs.length+')',b.errs.slice(0,3));
      await b.close();}
    L.say(den.every(x=>x[0]!=='!'),gn+' TC-R557cap1 DENOMINATOR every case\'s list was up with its rows and Add games opened: '+den.join(' '),{den});
  }
},'390-a-cap-that-did-not-bind-is-not-stated');
