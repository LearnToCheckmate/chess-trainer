'use strict';
// GEOMETRY [batch 17 B4, QA9; jobs/harness-names-three-of-seven-geometries-2026-09-27]: its assertions read the app's feedback write and its flag, which the screen size does not change, so his phone (kunal761, 375x761, R19) is the one geometry; the layout at other widths is the sweep gates' (26, 35, 177/178).
// gates/regress/298-feedback-goes-to-firestore-behind-a-flag.js - IN-APP FEEDBACK: THE CLIENT WRITE TO FIRESTORE feedback/{id} (THE PICTURE TO
// STORAGE feedback/{uid}/), SWITCHED OFF BY A FLAG UNTIL KUNAL PUBLISHES THE RULES; THE DEVICE KEEPS ITS LAST 50 NOTES. TC-R539a..e.
//
// WHY [#554 item 99; jobs/feedback-relay-to-a-dead-file, P1: every note sent from the app went nowhere a reader looks - LOG_ENDPOINT is empty,
// the sheet only copies to the clipboard, and functions/index.js feedbackRelay is never called]. The orchestrator's ruling
// orchestrator-B15-Q18-RULING-2026-12-01: build the client write to a Firestore collection in the app's own project (feedback/{id}, a signed-in
// player may only create it), the screenshot in Storage under feedback/, and the two rules files in the repo, with the send switched off by a
// flag until Kunal deploys the rules himself in the Firebase console. No Firebase command from any run.
// WHAT IT ASSERTS, at kunal761, on the bundle under test (CT_G298_FLAG=on says the bundle was built with FB_CLOUD_SEND true, a test-only trial):
// RE-KEYED batch 18 HM26 (jobs/a-player-reports-a-problem-2026-12-24; gate 627 holds the new way whole): the flag is no constant of the app any more. The function that takes the notes says whether sending is on, and
// localStorage ct_fblive stands for its answer in a gate; every note goes through CTCloud.feedbackSend(note, picture, account). While it is not on his own account copies or shares, as before, and that is lines a and b.
//  a  DENOMINATOR the sheet opened from Home, the note was copied ('Copy'), and the device kept it: 50 notes stored after
//     sending a 51st (seeded with 50), the newest the gate's own, the oldest seeded one gone;
//  b  SENDING NOT ON: CTCloud.feedbackSend is never called - nothing leaves the device. SENDING ON (CT_G298_FLAG=on): it is called once,
//     with the note the gate typed, a time, the screen in ctx, and the picture as a PNG or SVG file;
//  c  the bridge writes nothing into the database or Storage itself: index.html's _feedbackSend has one way out, the server's function sendNote, and no other line of the page writes a feedback document;
//  d  the rules text: firestore.rules' feedback/{id} lets nobody create or delete one, and only his account read one and change its status; storage.rules lets nobody do anything; firebase.json names both
//     files. (c and d re-keyed batch 18 HM27, jobs/his-list-of-the-players-notes-2026-12-24: until then a signed-in player's app wrote the document and the picture itself. Gate 628 asks the rules themselves.)
//  e  zero app errors.
// KNOW ITS LIMIT: the rules are checked as TEXT here; gate 628 (TC-HM27k) runs them, and the emulator cases in rules-test/firestore.rules.test.js, to run before publishing. The real write needs Kunal's deploy.
// CONTROL-RECORD: c36ff7a7 2026-12-01 total=7 red=4 scope=trial:874866b8e744 how=#554 item 99, TODAY'S TREE (04dd9174, run from a worktree of it so its index.html and rules are the ones read): TC-R539c red (no CTCloud.fbDoc), both TC-R539d red (no feedback block in firestore.rules, no storage.rules), TC-R539e red (the refused clipboard's unhandled page error); TC-R539a and the flag-off TC-R539b green there (nothing left the device before either); the fix 7/0 flag off (trial f9326ad48a0c) and 7/0 on the flag-on trial (44c07e78080f, CT_G298_FLAG=on), where TC-R539b reads one well-formed call
// CONTROL-RECORD: c36ff7a7 2026-12-01 total=7 red=1 scope=trial:44c07e78080f how=#554 item 99, the flag left ON in a build read as the shipped one (no CT_G298_FLAG): TC-R539b red - CTCloud.feedbackSend called once where the shipped build must call it never
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#555 B3; jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21]: every launch in this file passes ct_pool (recounted at #555 by reading every L.launch's store), so the app runs its POOLED Stockfish path and the single-worker and built-in fallbacks (the harness route is the launch option engineFail 'pool', 'all' or 'review', driven by gates 34, 86, 110 and 146) are NOT exercised here. Its assertions do NOT depend on that branch: it measures the feedback sheet's send and the rules text, and no engine number.
const L=require('../lib');const M=require('../drive/menu');const fs=require('fs'),path=require('path');
const ON=process.env.CT_G298_FLAG==='on';
const SEED=JSON.stringify(Array.from({length:50},(_,i)=>({t:'seed '+i,ctx:'build=#1 · screen=home',ts:1790000000000+i})));
const SPY=()=>{window.__fbCalls=[];const put=()=>{try{if(window.CTCloud&&!window.CTCloud.__spied){window.CTCloud.feedbackOn=()=>Promise.reject(new Error('not-found'));window.CTCloud.feedbackSend=(d,f)=>{window.__fbCalls.push({d:JSON.parse(JSON.stringify(d||null)),file:f?{type:f.type,size:f.size}:null});return Promise.resolve({ok:true,out:true});};window.CTCloud.__spied=true;}}catch(e){}};
  put();document.addEventListener('DOMContentLoaded',put);setInterval(put,50);};
const read=(p)=>{try{return fs.readFileSync(path.join(L.ROOT,p),'utf8');}catch(e){return '';}};
const block=(txt,head)=>{const i=txt.indexOf(head);if(i<0)return '';let d=0,j=txt.indexOf('{',i+head.length);   /* the block's own brace, past the {id} in its head */for(let k=j;k<txt.length;k++){if(txt[k]==='{')d++;else if(txt[k]==='}'){d--;if(!d)return txt.slice(i,k+1);}}return '';};
L.run(async()=>{
  const b=await L.launch({geo:'kunal761',name:'298-'+(ON?'on':'off'),store:{ct_pool:'1',ct_feedback_notes:SEED,...(ON?{ct_fblive:'1'}:{})}});await b.ctx.addInitScript(SPY);
  try{await b.open();await M.states['feedback-home'](b);await b.settle(900);
    await b.page.locator('[data-ct="problem-text"]').fill('gate 298 note');
    await b.page.locator('[data-ct="problem-'+(ON?'send':'copy')+'"]').click({timeout:5000});await b.settle(ON?4000:900);
    const r=await b.page.evaluate(()=>{let n=[];try{n=JSON.parse(localStorage.getItem('ct_feedback_notes')||'[]');}catch(e){}
      return {notes:n.length,last:n.length?n[n.length-1].t:null,first:n.length?n[0].t:null,calls:window.__fbCalls||null,spied:!!(window.CTCloud&&window.CTCloud.__spied),
        sent:/^(Copied\.|It could not be copied|Thank you)/.test((document.querySelector('[data-ct="problem-say"]')||{}).textContent||'')};});
    L.say(r.spied&&r.sent&&r.notes===50&&(ON?r.first==='seed 0':r.last==='gate 298 note'&&r.first==='seed 1'),'kunal761: TC-R539a DENOMINATOR the note was sent from the sheet and the device kept its last 50 ('+r.notes+' stored, newest "'+r.last+'", oldest "'+r.first+'"; the spy on CTCloud.feedbackSend in place: '+r.spied+')',{notes:r.notes,last:r.last,first:r.first,sent:r.sent});
    const calls=r.calls||[];
    if(!ON)L.say(Array.isArray(r.calls)&&calls.length===0,'kunal761: TC-R539b SENDING NOT ON: nothing leaves the device - CTCloud.feedbackSend called '+calls.length+' times',calls);
    else{const c=calls[0]||{};const d=c.d||{};const ks=Object.keys(d).sort().join(',');
      L.say(calls.length===1&&ks==='build,ctx,fen,id,kind,note,reply,ts'&&d.note==='gate 298 note'&&typeof d.ts==='number'&&/screen=Home/.test(d.ctx||'')&&/^#?\d+/.test(d.build||'')&&!!c.file&&/^image\/(png|svg\+xml)$/.test(c.file.type)&&c.file.size>0,
        'kunal761: TC-R539b SENDING ON: CTCloud.feedbackSend called once ('+calls.length+') with {'+ks+'}, the typed note, the screen in ctx, and the picture ('+(c.file&&c.file.type)+', '+(c.file&&c.file.size)+' bytes)',calls);}
    L.say(b.errs.length===0,'kunal761: TC-R539e zero app errors',b.errs.slice(0,3));
  }catch(e){L.say(false,'kunal761: TC-R539a the run reached the feedback sheet ('+String(e).slice(0,160)+')');}
  await b.browser.close();
  // c and d: one way out, and the rules' text
  const html=read('index.html').replace(/\/\*[\s\S]*?\*\//g,''),fnAt=html.indexOf('C._feedbackSend = async function('),fn=fnAt<0?'':html.slice(fnAt,html.indexOf('C._feedbackOn = ',fnAt)),writes=(html.match(/(?:setDoc|addDoc|updateDoc)\([^;]{0,60}'feedback'/g)||[]).filter(x=>!/^updateDoc\(doc\(db,'feedback',id\),\{status:/.test(x+html.slice(html.indexOf(x)+x.length,html.indexOf(x)+x.length+20)));
  L.say(fn.length>300&&/httpsCallable\(getFunctions\(app\),'sendNote'/.test(fn)&&!/setDoc|addDoc|uploadBytes|getStorage|import\(/.test(fn)&&writes.length===0&&!/firebase-storage\.js/.test(html),'TC-R539c index.html sends a note through the server\'s function sendNote and in no other way: no document and no picture is written from the page (found: '+(writes.join(' ')||'none')+')',{fn:fn.slice(0,200),writes});
  const fr=read('firestore.rules').replace(/\/\/[^\n]*/g,''),sr=read('storage.rules').replace(/\/\/[^\n]*/g,'');let fj={};try{fj=JSON.parse(read('firebase.json')||'{}');}catch(e){}
  const fb=block(fr,'match /feedback/{id}'),lines=(t)=>[...t.matchAll(/allow\s+([a-z, ]+):\s*if\s+([^;]*);/g)].map(m=>({ops:m[1].split(',').map(x=>x.trim()).sort().join(','),cond:m[2].replace(/\s+/g,' ').trim()})),A=lines(fb),of=(o)=>(A.find(a=>a.ops===o)||{}).cond;
  L.say(A.length===3&&of('create,delete')==='false'&&of('read')==='hisAccount()'&&/^hisAccount\(\) && changed\(\)\.hasOnly\(\['status'\]\) && /.test(of('update')||'')&&/data\.get\('dev', false\) == true/.test(fb)&&!!(fj.firestore&&fj.firestore.rules==='firestore.rules'),'TC-R539d firestore.rules feedback/{id}: nobody creates or deletes a note, only his account reads one and changes its status ('+A.map(a=>a.ops+' '+a.cond).join(' | ')+')',{A});
  const SA=lines(sr);L.say(/service firebase\.storage/.test(sr)&&SA.length===1&&SA[0].ops==='read,write'&&SA[0].cond==='false'&&/match \/\{allPaths=\*\*\}/.test(sr)&&!!fj.storage&&fj.storage.rules==='storage.rules','TC-R539d storage.rules lets nobody read or write anything; firebase.json names it ('+(fj.storage&&fj.storage.rules)+')',{SA});
});
