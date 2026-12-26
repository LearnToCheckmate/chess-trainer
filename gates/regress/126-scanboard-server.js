'use strict';
// gates/regress/126-scanboard-server.js - THE scanBoard SERVER FUNCTION ANSWERS THE CLIENT'S CONTRACT. US-R134 / TC-R202a..g.
//
// WHY [#550 item (32), jobs/scan-orientation-double-check]: the client (chess.jsx scanBoardFile) calls the callable `scanBoard` twice per
// photo, as shot and turned 180 degrees, and needs {fen} for a read, {fen:null, ok:false, reason} for an honest refusal, and the
// 'unauthenticated' message for a signed-out call. The function was specified at jobs/build-spec-board-scan-server and never written
// into functions/index.js; it is there now, NOT deployed (the vision key is Kunal's).
// WHAT IT READS: functions/index.js in plain Node, with firebase-functions replaced by a stand-in module (onCall returns its handler, so
// the handler is called directly) and fetch replaced by a stand-in that returns a Gemini-shaped reply and records the request. No network,
// no key, no emulator. KNOW ITS LIMIT: this proves the function's own logic and its request; whether the vision model reads a real board
// is his phone check after the deploy.
// SINCE BATCH 18 SC5 NOTHING CALLS IT: the phone reads a photo itself (gate 580). The function and this gate go together, the day he deletes the deployed one.
// CONTROL-RECORD: ee833ef 2026-11-12 total=9 red=1 scope=env:CT_FN_SRC=spec-prompt how=#550 item (32): functions/index.js with the spec's own prompt (refuses an unknown orientation) - TC-R202d red alone
// CONTROL-RECORD: ee833ef 2026-11-12 total=1 red=1 scope=env:CT_FN_SRC=pre-scanboard how=#550 item (32): functions/index.js before scanBoard - the precondition red, nothing else runs
// CONTROL-RECORD: a78020c 2026-11-19 total=18 red=1 scope=pairs:functions-run-on-node-22-because-node-20-was-retired-2026-11-16 how=batch 13: functions/package.json with engines.node "20", and again with engines removed - TC-R202h red alone in each
// CONTROL-RECORD: 7de75fad 2026-12-01 total=21 red=3 scope=src:a143b62e50d1 how=#554 n73: the tree before (functions/index.js 50000 in 60, index.html's call with no timeout) run with this gate - TC-R202f (50000ms, 60), TC-R202i the app's call (Firebase's default) and TC-R202i the timed-out read (internal, 'not answering') red; the dropped-connection line and the rest green
// CONTROL-RECORD: 6bc9f079 2026-12-08 total=21 red=1 scope=trial:6fb0fcd83928 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/functions-run-on-node-22-because-node-20-was-retired-2026-11-16.json, run at base 3bd69f73; the real tree bundle 6fb0fcd83928 passed every checked line): break engines-back-to-20, the retired runtime that stopped his first deploy, put back - red: TC-R202h
// CONTROL-RECORD: 6bc9f079 2026-12-08 total=21 red=1 scope=trial:6fb0fcd83928 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/functions-run-on-node-22-because-node-20-was-retired-2026-11-16.json, run at base 3bd69f73; the real tree bundle 6fb0fcd83928 passed every checked line): break engines-removed, no engines field at all, so the deploy picks whatever default the tooling has - red: TC-R202h
// CONTROL-RECORD: 8d7b82e0 2026-12-24 total=24 red=2 scope=pairs:the-server-part-runs-on-node-24-2026-12-24 how=#557 AC24 (batch 18, B33), in node: break the-package-file-says-22-again, functions/package.json back on "22" - red: TC-R202h, TC-AC24a (the README says 24)
// CONTROL-RECORD: 8d7b82e0 2026-12-24 total=24 red=1 scope=pairs:the-server-part-runs-on-node-24-2026-12-24 how=#557 AC24 (batch 18, B33), in node: break his-steps-without-the-tools-version, claude/agents/sc7/his-steps.md goes straight to the deploy - red: TC-AC24b alone, naming the page
// CONTROL-RECORD: 8d7b82e0 2026-12-24 total=24 red=1 scope=pairs:the-server-part-runs-on-node-24-2026-12-24 how=#557 AC24 (batch 18, B33), in node: break a-function-the-readme-does-not-name, the README's table without alertStreak - red: TC-AC24c alone, naming the function
const L=require('../lib');
const path=require('path');
const Module=require('module');
const SRC=process.env.CT_FN_SRC||path.join(__dirname,'..','..','functions','index.js');
L.run(async()=>{
  const orig=Module._load;
  Module._load=function(r,...a){if(r.startsWith('firebase-functions'))return {onRequest:(o,f)=>f,onCall:(o,f)=>({opts:o,fn:f}),onDocumentWritten:(o,f)=>({opts:o,fn:f}) /* #555 B2 job 51: index.js defines reviewRun on a Firestore write */,onSchedule:(o,f)=>({opts:o,fn:f}) /* ON7: and alertStreak on the clock */,
    HttpsError:class extends Error{constructor(c,m){super(m);this.code=c;}},defineSecret:()=>({value:()=>'test-key'}),defineString:()=>({value:()=>''}),info(){},warn(){},error(){}};
    // #550 lead: 451ae2d (the security batch) made functions/index.js require firebase-admin at load (the feedback relay's
    // auth and per-uid limit), and this container has no functions/node_modules, so the gate went red at its PRECONDITION in the
    // final suite. Stubbed like firebase-functions above; scanBoard itself does not touch it.
    // batch 18 SC4 (jobs/gemini-serves-the-owners-account-only-2026-12-23): scanBoard answers for the owner's account only and reads users/{uid}
    // for it, so the gate's account 'u' IS the owner here (its document carries dev true) and every line below reads the function as the owner
    // meets it. Who is refused, and that nothing is counted or sent for them, is gate 569's.
    if(r==='firebase-admin')return {apps:[],initializeApp(){},auth:()=>({verifyIdToken:async()=>({uid:'u'})}),
      firestore:()=>({collection:(c)=>({doc:()=>({get:async()=>({exists:c==='users',data:()=>(c==='users'?{dev:true}:{})})})}),runTransaction:async f=>f({get:async()=>({exists:false,data:()=>({})}),set(){}})})};
    return orig.call(this,r,...a);};
  let m=null;try{m=require(SRC);}catch(e){L.say(false,'TC-R202 PRECONDITION functions/index.js loads ('+String(e.message).slice(0,120)+')');return;}
  finally{Module._load=orig;}
  L.say(!!m.scanBoard&&typeof m.scanBoard.fn==='function'&&!!m.feedbackRelay,'TC-R202 PRECONDITION functions/index.js exports a CALLABLE scanBoard beside feedbackRelay (the client reaches it with httpsCallable, not fetch)',m&&Object.keys(m));
  if(!m.scanBoard)return;
  const o=m.scanBoard.opts||{};
  L.say(o.region==='us-central1','TC-R202a it is deployed to us-central1, the region getFunctions(app) calls with no argument ('+o.region+')');
  let last=null;const reply=(x)=>{global.fetch=async(u,init)=>{last={u,body:JSON.parse(init.body)};return {ok:true,json:async()=>({candidates:[{content:{parts:[{text:JSON.stringify(x)}]}}]})};};};
  const call=async(req)=>{try{return {r:await m.scanBoard.fn(req)};}catch(e){return {e};}};
  const IMG={auth:{uid:'u'},data:{image:'QUJD'}};
  {const a=await call({data:{image:'QUJD'}});L.say(!!a.e&&a.e.code==='unauthenticated'&&a.e.message==='unauthenticated','TC-R202b a signed-out call fails with the code AND message "unauthenticated" (the client keys off both)',a.e&&{code:a.e.code,msg:a.e.message});
   const b=await call({auth:{uid:'u'},data:{}});L.say(!!b.e&&b.e.code==='invalid-argument','TC-R202b a call with no image is refused as invalid-argument',b.e&&b.e.code);}
  reply({confident:true,fen:'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR',orientation:'white-bottom',reason:''});
  {const a=await call(IMG);L.say(!!a.r&&a.r.ok===true&&a.r.fen==='rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 1','TC-R202c a confident read returns {ok:true, fen} with the tail fields repaired by fen.js, not invented by the model ('+(a.r&&a.r.fen)+')',a.r);
   const t=last&&last.body&&last.body.contents[0].parts[0].text||'';const img=last&&last.body.contents[0].parts[1];
   L.say(!!img&&img.inline_data&&img.inline_data.data==='QUJD'&&img.inline_data.mime_type==='image/jpeg','TC-R202c the photo is sent as the JPEG the client made, unaltered',img);
   L.say(/assume White sits at the BOTTOM/.test(t)&&!/cannot tell the orientation/.test(t),'TC-R202d the prompt reads an unknown orientation as White at the bottom instead of refusing, so the client\'s two readings (as shot, turned) can disagree and the player is asked');}
  reply({confident:false,fen:'',orientation:'unknown',reason:'A hand covers the bottom two ranks.'});
  {const a=await call(IMG);L.say(!!a.r&&a.r.ok===false&&a.r.fen===null&&a.r.reason==='A hand covers the bottom two ranks.','TC-R202e an honest refusal is a successful call {fen:null, ok:false, reason} carrying the model\'s reason, not an error',a.r||a.e&&a.e.message);}
  reply({confident:true,fen:'8/8/8/8/8/8/8/8',orientation:'white-bottom',reason:''});
  {const a=await call(IMG);L.say(!!a.r&&a.r.ok===false&&a.r.reason==='invalid-position','TC-R202e a confident read that is not a legal position (no kings) is refused as invalid-position, never handed to the player',a.r);}
  // ── TC-R202f/g [#551 batch 12, jobs/the-board-scan-asks-for-gemini-3-8-flash-2026-11-17]: Google retired gemini-2.5-flash for new
  // users (404 NOT_FOUND on 16 and 17 Nov 2026) and Kunal deployed a hotfix by hand; main must match it, or a deploy from main undoes it.
  reply({confident:true,fen:'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR',orientation:'white-bottom',reason:''});
  {await call(IMG);const u=last&&last.u||'';const gc=last&&last.body&&last.body.generationConfig||{};
   L.say(/\/v1beta\/models\/gemini-3\.8-flash:generateContent$/.test(u),'TC-R202f the request asks for gemini-3.8-flash, the model Google serves to new users ('+u.replace(/^.*\/models\//,'')+')',u);
   L.say(!('temperature' in gc)&&!('topP' in gc)&&!('topK' in gc),'TC-R202f and carries no sampling setting (no temperature, topP or topK), as the Gemini 3.8 migration notes say ('+JSON.stringify(Object.keys(gc))+')',gc);
   L.say(gc.responseMimeType==='application/json'&&!!gc.responseSchema,'TC-R202f and keeps the JSON reply and its schema',{mime:gc.responseMimeType,schema:!!gc.responseSchema});
   const src=require('fs').readFileSync(SRC,'utf8');const tm=/const GEMINI_TIMEOUT_MS = (\d+)/.exec(src);const ts=m.scanBoard.opts&&m.scanBoard.opts.timeoutSeconds;
   L.say(!!tm&&+tm[1]===120000&&ts===150&&+tm[1]+20000<=ts*1000,'TC-R202f the model gets two minutes (his ask of 27 Nov, #554; 50 s at #551), with 30 s of the function\'s own 150 left for the validation after it ('+(tm&&tm[1])+'ms, timeoutSeconds '+ts+')',{tm:tm&&tm[1],ts});
   // TC-R202i [RE-KEYED batch 18 SC5]: since #554 this line asked that the APP's call wait longer than the function may run. The app reads a photo on
   // the phone now and calls nothing; the function stays in this folder until Kunal deletes the deployed one (functions/README.md). So what is asked
   // is that the app holds no call to it: a call nobody wants would send photos again.
   const ROOT=require('path').join(__dirname,'..','..');const held=['index.html','chess.jsx'].filter(f=>/_scanBoard|httpsCallable\([^)]*scanBoard|CTCloud\.scanBoard/.test(require('fs').readFileSync(require('path').join(ROOT,f),'utf8')));
   L.say(held.length===0,'TC-R202i neither index.html nor chess.jsx calls scanBoard any more: a photo is read on the phone (still calling it: '+(held.join(', ')||'none')+')',held);}
  // TC-R202i [#554]: a read cut off at GEMINI_TIMEOUT_MS fails as deadline-exceeded with a sentence the app shows as written (it shows the
  // server's own sentence since #554), not as the reader 'not answering'
  {global.fetch=async(u,init)=>{const e=new Error('This operation was aborted');e.name='AbortError';throw e;};const a=await call(IMG);
   L.say(!!a.e&&a.e.code==='deadline-exceeded'&&/two minutes/.test(a.e.message)&&/[.!?]$/.test(a.e.message),'TC-R202i a read the model has not finished in two minutes fails as deadline-exceeded and says so: "'+(a.e&&a.e.message)+'"',a.e&&{code:a.e.code,msg:a.e.message});
   global.fetch=async()=>{throw new Error('ECONNRESET');};const b=await call(IMG);
   L.say(!!b.e&&b.e.code==='internal'&&/not answering/.test(b.e.message),'TC-R202i ... while a dropped connection is still the reader not answering ("'+(b.e&&b.e.message)+'")',b.e&&{code:b.e.code,msg:b.e.message});}
  const FEN='rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR';const ANS=JSON.stringify({confident:true,fen:FEN,orientation:'white-bottom',reason:''});
  const replyParts=(parts)=>{global.fetch=async(u,init)=>{last={u,body:JSON.parse(init.body)};return {ok:true,json:async()=>({candidates:[{content:{parts}}]})};};};
  for(const [name,parts] of [['in one part',[{text:ANS}]],['split over three parts',[{text:ANS.slice(0,17)},{text:ANS.slice(17,40)},{text:ANS.slice(40)}]],
      ['with a thought part first',[{thought:true,text:'The board is photographed from White\'s side; the e-pawn has moved.'},{text:ANS}]],
      ['with thought parts around a split answer',[{thought:true,text:'{"confident":false}'},{text:ANS.slice(0,30)},{thought:true,text:'checking rank 2'},{text:ANS.slice(30)}]]]){
    replyParts(parts);const a=await call(IMG);
    L.say(!!a.r&&a.r.ok===true&&a.r.fen===FEN+' w KQkq - 0 1','TC-R202g the reply reader keeps only the answer text, '+name+' ('+(a.r?(a.r.fen||a.r.reason):(a.e&&a.e.message))+')',a.r||(a.e&&a.e.message));}
  // ── TC-R202h [batch 13, jobs/functions-run-on-node-22-because-node-20-was-retired-2026-11-16]: Google decommissioned Node.js 20 on
  // 2026-10-30 and a deploy on it stops. The repository must name the runtime the deployed functions use. Read from the tree the gate
  // runs in (not CT_FN_SRC), no browser.
  // RE-KEYED [batch 18 AC24, jobs/the-server-part-runs-on-node-24-2026-12-24]: 24, it was 22. Google looks after 24 until 2028-04-30 and takes a deploy with it until 2028-10-31 (22: 2027-04-30 and
  // 2027-10-31; the table inside firebase-tools 16.0.1). THREE LINES BESIDE IT hold the papers to the file: TC-AC24a functions/README.md names the same Node; TC-AC24b every page of steps that
  // tells him to deploy a function (functions/README.md and the .md files of claude/agents) says before its first such command that firebase --version must be 14.26.0 or newer, the first that
  // knows Node 24; TC-AC24c the README's table has every function index.js exports, and none that it does not, so what goes along with a deploy is said for each.
  {let eng=null,err='';try{eng=(JSON.parse(require('fs').readFileSync(path.join(__dirname,'..','..','functions','package.json'),'utf8')).engines||{}).node;}catch(e){err=String(e.message).slice(0,80);}
   L.say(eng==='24','TC-R202h functions/package.json says engines.node "24", the runtime Google takes a deploy with until 31 October 2028 ('+(eng===undefined?'no engines.node':eng===null?'unreadable '+err:eng)+')',eng);
   const fs=require('fs'),ROOT=path.join(__dirname,'..','..'),rd=(f)=>{try{return fs.readFileSync(path.join(ROOT,f),'utf8');}catch(e){return '';}},readme=rd('functions/README.md');
   const said=(/^Runtime: Node\.js (\d+) /m.exec(readme)||[])[1];L.say(!!said&&said===eng,'TC-AC24a functions/README.md names the same Node: '+(said||'none')+' there, '+eng+' in package.json',{said,eng});
   /* the pages are named [26 Dec 2026]: it walked all of claude/agents, and gates.sh refuses a test that reads the records there (a note could turn it red without a full test). These are the two that hold a
      deploy command, found by grep over that folder; a new page of steps for him is added here */
   const md=['claude/agents/sc7/his-steps.md','claude/agents/wb-b15/console-steps.md'];
   const steps=['functions/README.md',...md].map(f=>{const t=rd(f),i=t.search(/firebase deploy --only functions:\w/);return i<0?null:{f,ok:/`firebase --version` must say 14\.26\.0 or newer/.test(t.slice(0,i))};}).filter(Boolean),late=steps.filter(x=>!x.ok).map(x=>x.f);
   L.say(steps.length>=3&&!late.length,'TC-AC24b each of the '+steps.length+' pages that tell him to deploy a function says first which firebase-tools it takes, 14.26.0 or newer ('+(late.length?'not: '+late.join(', '):steps.map(x=>x.f).join(', '))+')',steps);
   const part=(readme.split('\n## ').find(x=>/^Before any deploy/.test(x))||''),rows=part.split('\n').filter(l=>/^\| `/.test(l)).map(l=>l.split('|')[1]).join(' '),named=(rows.match(/`(\w+)`/g)||[]).map(x=>x.slice(1,-1)).sort(),have=Object.keys(m).sort();
   L.say(have.length>=10&&JSON.stringify(named)===JSON.stringify(have),'TC-AC24c the README says of each of the '+have.length+' functions index.js exports whether it stands on the server and whether it goes along ('+(have.filter(x=>!named.includes(x)).concat(named.filter(x=>!have.includes(x))).join(', ')||'all of them')+')',{named,have});}
},'126-scanboard-server');
