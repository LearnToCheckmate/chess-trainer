'use strict';
// GEOMETRY [batch 17 B4, QA9; jobs/harness-names-three-of-seven-geometries-2026-09-27]: its assertions read the app's account backup size, which the screen size does not change, so his phone (kunal761, 375x761, R19) is the one geometry; the layout at other widths is the sweep gates' (26, 35, 177/178).
// INPUT SPACE: VISITS a signed-in device at kunal761 with a stand-in cloud (gate 145's: window.CTCloud's _load and _save replaced in the
//   page), four seeded stores. NEVER VISITS: a real Firestore round trip (the 1 MiB limit is Firestore's and is NOT exercised here - the
//   refusal is the stand-in's), the pull's merge of a pruned cloud copy into a device holding more (a union, gate 145's ground), a second device.
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: every launch passes ct_pool '3'; nothing here reads an engine number.
// gates/regress/364-account-backup-size.js (placeholder number; the lead numbers it) - THE ACCOUNT BACKUP STAYS UNDER THE DOCUMENT'S SIZE AND
// SAYS SO WHEN IT CANNOT. TC-R555sz1..sz5.
// WHY [#555 B2, jobs/accounts-devices-check-2026-11-12 SYN-09: users/{uid} is one Firestore document, capped at 1 MiB; ct_gamestats is in
// SYNC_KEYS and was never pruned, it carried every background-estimate row, and a refused save said only 'Could not back up'].
//  TC-R555sz1 DENOMINATOR the signed-in device backed up, and the seeded ct_gamestats had both full-review and estimate rows.
//  TC-R555sz2 the backup's ct_gamestats carries the full-review rows and none of the estimate rows; the device keeps all of them.
//  TC-R555sz3 with 1600 full-review rows the backup keeps exactly the newest 1500 (the last seeded present, the first 100 gone).
//  TC-R555sz4 a save the cloud refuses for its size is reported as a size error ('too large'), not as 'Could not back up'; a
//             plain failure still says 'Could not back up' (so the size words are the refusal's, not every failure's), and so does a used-up quota
//             (batch 18 B44, the final read's AO-21: re-keyed. The gate gave the size refusal the code 'resource-exhausted' and the app read that code as a
//             size; it is Firestore's word for a quota, so a cloud over its daily quota was told to him as "too large", and never tried again).
//  TC-R555sz5 a backup bigger than the document even without its game tallies is not sent, and says it is too large (batch 17 LY5: until then
//             the padding sat in ct_gamestats, which is now cut to fit).
//  TC-R555sz6 (batch 17 LY5, antagonist A #555) realistic rows counted in UTF-8 bytes: over the limit the lesson progress is still sent and the
//             game tallies are cut to the newest that fit, under 900000 bytes, and it says so.
//  TC-R555sz7 (batch 18 B44, AO-21; node, no browser) which refusals are about a size: Firestore's own sentences for a document, a value and a request that
//             are too big are; its sentences for a quota, a lost line, a changed document and a refused right are not, whatever their code.
// CT_G364_ONLY=node,rows,refused,rest,fit takes some of the parts.
// CONTROL-RECORD: a301cd4e 2026-12-10 total=11 red=4 scope=trial:fa7e3f8c4b06 how=(run at f6271d76) (run at 9b01d098, the gate as committed at f6271d76) #555 B2 job 97 SYN-09, THE TREE BEFORE (375def33's bundle): sz2 red (the 3 estimate rows synced), sz3 red (1650 rows synced), sz4 red (the size refusal said 'Could not back up'), sz5 red (the 950 KB backup sent); on 4470e0bfb769 11/0
// CONTROL-RECORD: 2a525346 2026-12-15 total=15 red=2 scope=trial:292011995a53 how=batch 17 LY5 part 3, THE SUBJECT REMOVED: the #556 bundle before the change (app.js) - TC-R555sz6 red twice: counted in characters (507 KB) the 1047 KB backup is sent whole (1500 rows, 1050811 bytes, over the limit) and no message says what was backed up; its precondition and sz1-sz5 green. Trial fc4f9c42e11b: 15 pass, 0 fail
// CONTROL-RECORD: b1730bd4 2026-12-25 total=1 red=1 scope=env:CT_G364_ONLY=node how=#557 (batch 18, B44), in node: THE PAIRS BREAK 364-a-quota-is-called-too-large: the refusal's code alone makes it a size - red: TC-R555sz7; the tree itself 1 of 1
const L=require('../lib');
const ONLY=(process.env.CT_G364_ONLY||'').split(',').filter(Boolean),on=(k)=>!ONLY.length||ONLY.includes(k);
const J=(s)=>{try{return JSON.parse(s);}catch(e){return null;}};
/* only the progress backup (a save carrying ctProgress) is refused: the app's other one-field saves are not this job's subject */
const signIn=(b,mode)=>b.page.evaluate((mode)=>{const C=window.CTCloud;window.__saved=[];window.__tried=0;C._load=()=>Promise.resolve(null);
  C._save=(d)=>{const pr=!!(d&&d.ctProgress);if(pr)window.__tried++;if(pr&&mode==='big'){const e=new Error('Document cannot be written because its size (1,200,000 bytes) exceeds the maximum allowed size of 1,048,576 bytes.');e.code='invalid-argument';return Promise.reject(e);}
    if(pr&&mode==='quota'){const e=new Error('Quota exceeded.');e.code='resource-exhausted';return Promise.reject(e);}
    if(pr&&mode==='fail'){const e=new Error('Failed to get document because the client is offline.');e.code='unavailable';return Promise.reject(e);}
    window.__saved.push(JSON.parse(JSON.stringify(d)));return Promise.resolve();};
  C.signOut=()=>{C._emit(null);return Promise.resolve();};C._emit({uid:'gate-uid',name:'Gate',email:'gate@example.test',photo:null});},mode);
const lastProg=(b)=>b.page.evaluate(()=>{const s=window.__saved||[];for(let i=s.length-1;i>=0;i--)if(s[i]&&s[i].ctProgress)return s[i].ctProgress;return null;});
const rows=(n,src,pre)=>{const o={};for(let i=0;i<n;i++)o[pre+i]={bril:0,great:1,inacc:2,mist:1,blun:0,src,gv:3};return o;};
async function waitProg(b){let p=null;for(let i=0;i<24;i++){await b.settle(500);p=await lastProg(b);if(p&&p.ct_gamestats)break;}return p;}
const body=(b)=>b.page.evaluate(()=>document.body.innerText.replace(/\s+/g,' '));
async function waitText(b,re){for(let i=0;i<24;i++){await b.settle(500);const t=await body(b);if(re.test(t))return t;}return await body(b);}
L.run(async()=>{
  if(on('node')){const E=require('../engine-extract.js'),er=(c,m)=>Object.assign(new Error(m),{code:c});
    const big=[er('invalid-argument',"Document 'projects/p/databases/(default)/documents/users/u' cannot be written because its size (1,200,000 bytes) exceeds the maximum allowed size of 1,048,576 bytes."),er('invalid-argument','The value of property "ctProgress" is longer than 1048487 bytes.'),er('invalid-argument','Request payload size exceeds the limit: 11534336 bytes.')],
      not=[er('resource-exhausted','Quota exceeded.'),er('resource-exhausted',"Quota exceeded for quota metric 'Free daily write units per project (free tier database)' and limit 'Free daily write units per project (free tier database) per day' of service 'firestore.googleapis.com'."),er('unavailable','The service is currently unavailable.'),er('ct/stale','changed meanwhile'),er('permission-denied','Missing or insufficient permissions.'),null];
    const a=big.filter(e=>!E.syncTooBig(e)).map(e=>e.message.slice(0,40)),b=not.filter(e=>E.syncTooBig(e)).map(e=>e.code+': '+e.message.slice(0,40));
    L.say(a.length===0&&b.length===0,'node TC-R555sz7 '+big.length+' refusals that name a size count as too large ('+(a.length?'NOT '+a.join('; '):'all')+'), and '+not.length+' others do not ('+(b.length?'WRONGLY '+b.join('; '):'none')+')',{a,b});}
  if(on('rows')){ // (a) review and estimate rows
    const gs=Object.assign({},rows(3,'review','cc:r'),rows(3,'est','cc:e'));
    const b=await L.launch({geo:'kunal761',name:'g991a',store:{ct_pool:'3',ct_gamestats:gs}});await b.open();await signIn(b,'ok');
    const p=await waitProg(b);const g=J(p&&p.ct_gamestats)||{};const loc=J(await b.page.evaluate(()=>localStorage.getItem('ct_gamestats')))||{};
    L.say(!!p&&!!p.ct_gamestats,'TC-R555sz1 DENOMINATOR the device backed up its ct_gamestats (seeded 3 full-review rows and 3 estimate rows)',p&&Object.keys(p));
    const ks=Object.keys(g);
    L.say(ks.length===3&&ks.every(k=>/^cc:r/.test(k))&&Object.keys(loc).length>=6,'TC-R555sz2 the backup carries the 3 full-review rows and no estimate row ('+ks.join(',')+'); the device keeps '+Object.keys(loc).length,{ks,local:Object.keys(loc).length});
    L.say(b.errs.length===0,'TC-R555sz zero app errors (a)',b.errs.slice(0,3));await b.close();}
  if(on('rows')){ // (b) 1600 full-review rows
    const gs=Object.assign({},rows(1600,'review','cc:g'),rows(50,'est','cc:e'));
    const b=await L.launch({geo:'kunal761',name:'g991b',store:{ct_pool:'3',ct_gamestats:gs}});await b.open();await signIn(b,'ok');
    const p=await waitProg(b);const g=J(p&&p.ct_gamestats)||{};const ks=Object.keys(g);
    L.say(ks.length===1500&&!!g['cc:g1599']&&!g['cc:g99']&&!!g['cc:g100']&&!ks.some(k=>/^cc:e/.test(k)),'TC-R555sz3 with 1600 full-review rows the backup keeps the newest 1500 ('+ks.length+' rows; cc:g1599 '+!!g['cc:g1599']+', cc:g100 '+!!g['cc:g100']+', cc:g99 '+!!g['cc:g99']+')',{n:ks.length});
    L.say(b.errs.length===0,'TC-R555sz zero app errors (b)',b.errs.slice(0,3));await b.close();}
  if(on('refused')){ // (c) the cloud refuses for size; (c2) a plain failure; (c3) its quota is used up
    const r={};
    for(const mode of ['big','fail','quota']){const b=await L.launch({geo:'kunal761',name:'g991c'+mode,store:{ct_pool:'3',ct_gamestats:rows(2,'review','cc:r')}});await b.open();await signIn(b,mode);
      r[mode]=await waitText(b,/too large to back up|Could not back up|You are offline/);r[mode+'N']=await b.page.evaluate(()=>window.__tried);
      L.say(b.errs.length===0,'TC-R555sz zero app errors (c '+mode+')',b.errs.slice(0,3));await b.close();}
    L.say(r.bigN>0&&/too large to back up/.test(r.big)&&!/Could not back up/.test(r.big)&&r.failN>0&&/Could not back up|You are offline/.test(r.fail)&&!/too large to back up/.test(r.fail)&&r.quotaN>0&&/Could not back up/.test(r.quota)&&!/too large to back up/.test(r.quota),'TC-R555sz4 a save refused for its size says it is too large ('+(r.big.match(/[^.]*too large[^.]*\./)||['none'])[0]+'); a plain failure still says it could not back up ('+(r.fail.match(/(Could not back up|You are offline)[^.]*\./)||['none'])[0]+'), and so does one refused because the day\'s quota is used up ('+(r.quota.match(/(Could not back up|[^.]*too large)[^.]*\./)||['none'])[0]+')',{bigTried:r.bigN,failTried:r.failN,quotaTried:r.quotaN});}
  if(on('rest')){ // (d) [batch 17 LY5 part 3, re-keyed] the REST alone bigger than the document: nothing is sent, and it says so
    // RE-KEYED [batch 18 B60, for HM12]: the 950 KB are one saved coach game now. They were a text that is no list, and the app puts such a value aside before it reads the store, so there was nothing large to send.
    const pad=[{id:'g364',at:1791000000000,pgn:'x'.repeat(950000),notes:{}}];
    const b=await L.launch({geo:'kunal761',name:'g991d',store:{ct_pool:'3',ct_gamestats:rows(2,'review','cc:r'),ct_coachgames:pad}});await b.open();await signIn(b,'ok');
    const t=await waitText(b,/too large to back up/);const sent=await b.page.evaluate(()=>(window.__saved||[]).filter(s=>s&&s.ctProgress).length),held=await b.page.evaluate(()=>(localStorage.getItem('ct_coachgames')||'').length);
    L.say(held>950000,'TC-R555sz5 PRECONDITION the long game is on this device ('+held+' characters)',{held});
    L.say(/too large to back up/.test(t)&&sent===0,'TC-R555sz5 a backup whose settings and lessons alone are about 950 KB (one saved coach game as long as that) is not sent ('+sent+' sent) and the device says it is too large',{sent});
    L.say(b.errs.length===0,'TC-R555sz zero app errors (d)',b.errs.slice(0,3));await b.close();}
  if(on('fit')){ // (e) [batch 17 LY5 part 3] REALISTIC ROWS, COUNTED IN BYTES, AND A PARTIAL SEND. 1500 full-review rows shaped like his (a key naming
    // the players, about 150-200 bytes of tally) whose players' names are in a 3-byte script: about 1.0 MB in UTF-8 and about 0.5 MB in UTF-16
    // characters - so a count of characters sends it whole and the cloud refuses it. The backup must count bytes, cut the game tallies to the
    // newest rows that fit, and still send the lesson progress, saying once that it backed up the rest.
    const gs={};const nm='\u738b'.repeat(180);
    for(let i=0;i<1500;i++)gs['cc:'+(1760000000000+i*3600000)+':'+nm+':Opp'+i]={src:'review',bril:0,great:1,inacc:2,mist:1,blun:0,acc:81.3,accO:77.2,gv:13,lv:0,n:62,tc:'blitz',wr:'win'};
    const b=await L.launch({geo:'kunal761',name:'g991e',store:{ct_pool:'3',ct_gamestats:gs}});await b.open();await signIn(b,'ok');
    const p=await waitProg(b);const g=J(p&&p.ct_gamestats)||{};const ks=Object.keys(g);
    const u8=(x)=>Buffer.byteLength(typeof x==='string'?x:JSON.stringify(x),'utf8');const tot=p?Object.keys(p).reduce((n,k)=>n+u8(k)+1+u8(p[k])+1,0):0;
    const one=u8(Object.keys(gs)[0])+u8(gs[Object.keys(gs)[0]]);const all=Object.keys(gs).reduce((n,k)=>n+u8(k)+u8(gs[k])+2,0);
    const chars=Object.keys(gs).reduce((n,k)=>n+k.length+JSON.stringify(gs[k]).length+2,0);
    L.say(one>=150&&one<=1000&&all>900000&&chars<900000,'TC-R555sz6 PRECONDITION the seeded tallies are realistic rows ('+one+' bytes each, '+ks.length+' sent) - about '+Math.round(all/1000)+' KB in bytes and '+Math.round(chars/1000)+' KB in characters, so only a count of bytes sees them over the 900 KB limit',{one,all,chars});
    const t=await waitText(b,/too large to back up whole/);
    L.say(!!p&&p.ct_learnprog!=null&&p.ct_elo!=null&&ks.length>0&&ks.length<1500&&!!g[Object.keys(gs)[1499]]&&!g[Object.keys(gs)[0]]&&tot<=900000,'TC-R555sz6 over the limit the backup is still sent, in bytes under it ('+tot+'): the lesson progress and rating (ct_learnprog, ct_elo), and the game tallies cut to the newest '+ks.length+' of 1500 (the newest present, the oldest gone)',{sentRows:ks.length,bytes:tot,learn:!!(p&&p.ct_learnprog)});
    L.say(/too large to back up whole/.test(t),'TC-R555sz6 and it says what was backed up ('+((t.match(/[^.]*too large to back up whole[^.]*\./)||['none'])[0])+')');
    L.say(b.errs.length===0,'TC-R555sz zero app errors (e)',b.errs.slice(0,3));await b.close();}
},'364-account-backup-size');
