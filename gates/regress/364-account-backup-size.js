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
//  TC-R555sz4 a save the cloud refuses as resource-exhausted is reported as a size error ('too large'), not as 'Could not back up'; a
//             plain failure still says 'Could not back up' (so the size words are the refusal's, not every failure's).
//  TC-R555sz5 a backup bigger than the document is not sent, and says it is too large.
// CONTROL-RECORD: a301cd4e 2026-12-10 total=11 red=4 scope=trial:fa7e3f8c4b06 how=(run at f6271d76) (run at 9b01d098, the gate as committed at f6271d76) #555 B2 job 97 SYN-09, THE TREE BEFORE (375def33's bundle): sz2 red (the 3 estimate rows synced), sz3 red (1650 rows synced), sz4 red (the size refusal said 'Could not back up'), sz5 red (the 950 KB backup sent); on 4470e0bfb769 11/0
const L=require('../lib');
const J=(s)=>{try{return JSON.parse(s);}catch(e){return null;}};
/* only the progress backup (a save carrying ctProgress) is refused: the app's other one-field saves are not this job's subject */
const signIn=(b,mode)=>b.page.evaluate((mode)=>{const C=window.CTCloud;window.__saved=[];window.__tried=0;C._load=()=>Promise.resolve(null);
  C._save=(d)=>{const pr=!!(d&&d.ctProgress);if(pr)window.__tried++;if(pr&&mode==='big'){const e=new Error('Document cannot be written because its size (1,200,000 bytes) exceeds the maximum allowed size of 1,048,576 bytes.');e.code='resource-exhausted';return Promise.reject(e);}
    if(pr&&mode==='fail'){const e=new Error('Failed to get document because the client is offline.');e.code='unavailable';return Promise.reject(e);}
    window.__saved.push(JSON.parse(JSON.stringify(d)));return Promise.resolve();};
  C.signOut=()=>{C._emit(null);return Promise.resolve();};C._emit({uid:'gate-uid',name:'Gate',email:'gate@example.test',photo:null});},mode);
const lastProg=(b)=>b.page.evaluate(()=>{const s=window.__saved||[];for(let i=s.length-1;i>=0;i--)if(s[i]&&s[i].ctProgress)return s[i].ctProgress;return null;});
const rows=(n,src,pre)=>{const o={};for(let i=0;i<n;i++)o[pre+i]={bril:0,great:1,inacc:2,mist:1,blun:0,src,gv:3};return o;};
async function waitProg(b){let p=null;for(let i=0;i<24;i++){await b.settle(500);p=await lastProg(b);if(p&&p.ct_gamestats)break;}return p;}
const body=(b)=>b.page.evaluate(()=>document.body.innerText.replace(/\s+/g,' '));
async function waitText(b,re){for(let i=0;i<24;i++){await b.settle(500);const t=await body(b);if(re.test(t))return t;}return await body(b);}
L.run(async()=>{
  { // (a) review and estimate rows
    const gs=Object.assign({},rows(3,'review','cc:r'),rows(3,'est','cc:e'));
    const b=await L.launch({geo:'kunal761',name:'g991a',store:{ct_pool:'3',ct_gamestats:gs}});await b.open();await signIn(b,'ok');
    const p=await waitProg(b);const g=J(p&&p.ct_gamestats)||{};const loc=J(await b.page.evaluate(()=>localStorage.getItem('ct_gamestats')))||{};
    L.say(!!p&&!!p.ct_gamestats,'TC-R555sz1 DENOMINATOR the device backed up its ct_gamestats (seeded 3 full-review rows and 3 estimate rows)',p&&Object.keys(p));
    const ks=Object.keys(g);
    L.say(ks.length===3&&ks.every(k=>/^cc:r/.test(k))&&Object.keys(loc).length>=6,'TC-R555sz2 the backup carries the 3 full-review rows and no estimate row ('+ks.join(',')+'); the device keeps '+Object.keys(loc).length,{ks,local:Object.keys(loc).length});
    L.say(b.errs.length===0,'TC-R555sz zero app errors (a)',b.errs.slice(0,3));await b.close();}
  { // (b) 1600 full-review rows
    const gs=Object.assign({},rows(1600,'review','cc:g'),rows(50,'est','cc:e'));
    const b=await L.launch({geo:'kunal761',name:'g991b',store:{ct_pool:'3',ct_gamestats:gs}});await b.open();await signIn(b,'ok');
    const p=await waitProg(b);const g=J(p&&p.ct_gamestats)||{};const ks=Object.keys(g);
    L.say(ks.length===1500&&!!g['cc:g1599']&&!g['cc:g99']&&!!g['cc:g100']&&!ks.some(k=>/^cc:e/.test(k)),'TC-R555sz3 with 1600 full-review rows the backup keeps the newest 1500 ('+ks.length+' rows; cc:g1599 '+!!g['cc:g1599']+', cc:g100 '+!!g['cc:g100']+', cc:g99 '+!!g['cc:g99']+')',{n:ks.length});
    L.say(b.errs.length===0,'TC-R555sz zero app errors (b)',b.errs.slice(0,3));await b.close();}
  { // (c) the cloud refuses for size; (c2) a plain failure
    const r={};
    for(const mode of ['big','fail']){const b=await L.launch({geo:'kunal761',name:'g991c'+mode,store:{ct_pool:'3',ct_gamestats:rows(2,'review','cc:r')}});await b.open();await signIn(b,mode);
      r[mode]=await waitText(b,/too large to back up|Could not back up|You are offline/);r[mode+'N']=await b.page.evaluate(()=>window.__tried);
      L.say(b.errs.length===0,'TC-R555sz zero app errors (c '+mode+')',b.errs.slice(0,3));await b.close();}
    L.say(r.bigN>0&&/too large to back up/.test(r.big)&&!/Could not back up/.test(r.big)&&r.failN>0&&/Could not back up|You are offline/.test(r.fail)&&!/too large to back up/.test(r.fail),'TC-R555sz4 a save refused as resource-exhausted says it is too large ('+(r.big.match(/[^.]*too large[^.]*\./)||['none'])[0]+'); a plain failure still says it could not back up ('+(r.fail.match(/(Could not back up|You are offline)[^.]*\./)||['none'])[0]+')',{bigTried:r.bigN,failTried:r.failN});}
  { // (d) a backup bigger than the document
    const pad='x'.repeat(950000);
    const b=await L.launch({geo:'kunal761',name:'g991d',store:{ct_pool:'3',ct_gamestats:Object.assign(rows(2,'review','cc:r'),{'cc:pad':{src:'review',note:pad}})}});await b.open();await signIn(b,'ok');
    const t=await waitText(b,/too large to back up/);const sent=await b.page.evaluate(()=>(window.__saved||[]).filter(s=>s&&s.ctProgress).length);
    L.say(/too large to back up/.test(t)&&sent===0,'TC-R555sz5 a backup of about 950 KB is not sent ('+sent+' sent) and the device says it is too large',{sent});
    L.say(b.errs.length===0,'TC-R555sz zero app errors (d)',b.errs.slice(0,3));await b.close();}
},'364-account-backup-size');
