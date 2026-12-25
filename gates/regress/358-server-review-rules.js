'use strict';
// gates/regress/358-server-review-rules.js - THE SERVER REVIEW'S TWO FIRESTORE COLLECTIONS: A PLAYER MAY ONLY READ HIS OWN REVIEW JOBS AND
// NEVER WRITE ONE; HIS PUSH TOKENS ARE HIS ALONE, IN THE SHAPE THE APP WRITES. TC-R555fr1..fr4. A STATIC CHECK OF THE RULES TEXT, NOT AN
// EMULATOR TEST.
//
// WHY [#555 B2, jobs/long-reviews-run-on-the-server-as-a-paid-pro-feature-with-a-ready-notification-2026-11-22; Kunal's card 71 of 23 Nov
// 2026, "build-as-shown"]: a server review is paid (Pro) and capped (10 a day, functions/reviewjob.js). Only the Cloud Functions may create
// or change a job - reviewQueue after its Pro, switch and cap checks, reviewRun with the result, reviewStop to stop one - so a client write
// to reviewJobs would be a free review past every check (or a forged result opened as his own review). The notification's tokens are
// a device address: another player must not read or replace them.
// WHAT IT READS (plain Node, no browser, no network): firestore.rules (CT_RULES overrides the path, for the controls), index.html and
// functions/reviewjob.js and functions/index.js as text.
//  fr1 reviewJobs/{id}: get and list only when signed in and the document's uid is the reader's; write (so create, update and delete) is
//      false; no other allow line in the block.
//  fr2 pushTokens/{uid}: get, create/update and delete only for the signed-in owner of that uid; create/update keys hasOnly tokens, at and (ON6, batch 18) move and ask,
//      tokens a list of at most 10; no list and no other allow line.
//  fr3 nothing else opens them: the catch-all match /{document=**} denies read and write, and no other match names either collection.
//  fr4 the app is inside those rules: index.html only READS reviewJobs (one document, onSnapshot - a get), never writes one; its pushTokens
//      write is setDoc of {tokens, at} with the list cut to 10 under the signed-in user's own uid; and the functions write jobs with
//      admin rights (functions/index.js creates them through the admin Firestore, not the client SDK).
// KNOW ITS LIMIT, SAID PLAINLY: THIS IS A STATIC CHECK OF THE RULES TEXT. The Firestore emulator is not in this container (java is here,
// but no firebase-tools and no emulator jar, and a build run may not fetch them), so how Firestore EVALUATES these lines is not measured
// here. The same rules are written as emulator cases in rules-test/firestore.rules.test.js ('reviewJobs: ...', 'pushTokens: ...'), to run
// before the rules are published - and they have not been run.
// CONTROL-RECORD: 4e737b2f 2026-12-10 total=9 red=5 scope=env:CT_RULES=3fa9ec262887 how=(run at 5c8be773) (run on the working tree that became 5c8be773; the scope names the md5 of the rules file CT_RULES pointed at) THE TREE BEFORE job 51: c36ff7a7's firestore.rules (no reviewJobs or pushTokens block) - both fr1, both fr2 and fr3 red; fr4 and the denominator green
// CONTROL-RECORD: 4e737b2f 2026-12-10 total=9 red=1 scope=env:CT_RULES=672bfb0dec15 how=(run at 5c8be773) (run on the working tree that became 5c8be773) today's rules with one line added to reviewJobs: allow create: if signedIn() && request.resource.data.uid == me() - the fr1 no-client-writes line red
// CONTROL-RECORD: 4e737b2f 2026-12-10 total=9 red=2 scope=env:CT_RULES=143c037edbfe how=(run at 5c8be773) (run on the working tree that became 5c8be773) today's rules with pushTokens get widened to get, list: if signedIn() and the hasOnly([tokens, at]) clause removed - both fr2 lines red
const L=require('../lib');
const fs=require('fs'),path=require('path');
const read=(p)=>{try{return fs.readFileSync(path.isAbsolute(p)?p:path.join(L.ROOT,p),'utf8');}catch(e){return '';}};
/* a match block's text, from its head to its own closing brace (past the {id} in its head) */
const block=(txt,head)=>{const i=txt.indexOf(head);if(i<0)return '';let d=0,j=txt.indexOf('{',i+head.length);for(let k=j;k<txt.length;k++){if(txt[k]==='{')d++;else if(txt[k]==='}'){d--;if(!d)return txt.slice(i,k+1);}}return '';};
/* comments out, so a commented-out allow line is not read as a rule */
const strip=(t)=>t.replace(/\/\*[\s\S]*?\*\//g,'').replace(/\/\/[^\n]*/g,'');
const allowsOf=(b)=>[...b.matchAll(/allow\s+([a-z, ]+):\s*if\s+([^;]*);/g)].map(m=>({ops:m[1].split(',').map(x=>x.trim()).sort().join(','),cond:m[2].replace(/\s+/g,' ').trim()}));
L.run(async()=>{
 const fr=strip(read(process.env.CT_RULES||'firestore.rules'));
 L.say(/service cloud\.firestore/.test(fr)&&/function signedIn\(\) \{ return request\.auth != null; \}/.test(fr)&&/function me\(\) \{ return request\.auth\.uid; \}/.test(fr),
  'TC-R555fr DENOMINATOR firestore.rules is read ('+fr.length+' characters) and its signedIn() and me() are what the lines below lean on');
 // fr1
 {const b=block(fr,'match /reviewJobs/{id}');const a=allowsOf(b);const own='signedIn() && resource.data.uid == me()';
  const g=a.find(x=>x.ops==='get'),l=a.find(x=>x.ops==='list'),w=a.find(x=>x.ops==='write');
  L.say(!!b&&!!g&&g.cond===own&&!!l&&l.cond===own,'TC-R555fr1 reviewJobs/{id}: get and list only for the signed-in player whose uid the job carries ('+a.map(x=>x.ops+': '+x.cond).join(' | ')+')',{a});
  L.say(!!b&&!!w&&w.cond==='false'&&a.length===3&&!a.some(x=>/create|update|delete/.test(x.ops)),'TC-R555fr1 reviewJobs/{id}: no client writes at all - write is false and there is no other allow line ('+a.length+' allow lines)');}
 // fr2
 {const b=block(fr,'match /pushTokens/{uid}');const a=allowsOf(b);const own='signedIn() && me() == uid';
  const g=a.find(x=>x.ops==='get'),cu=a.find(x=>x.ops==='create,update'),d=a.find(x=>x.ops==='delete');
  const hk=((cu&&cu.cond.match(/keys\(\)\.hasOnly\(\[([^\]]*)\]\)/))||[])[1]||'';const keys=hk.split(',').map(x=>x.trim().replace(/'/g,'')).filter(Boolean).sort().join(',');
  L.say(!!b&&!!g&&g.cond===own&&!!d&&d.cond===own&&!!cu&&cu.cond.startsWith(own+' && '),'TC-R555fr2 pushTokens/{uid}: get, create/update and delete only for the signed-in owner of that uid ('+a.map(x=>x.ops).join(' | ')+')',{a});
  /* ON6 (batch 18, B19; jobs/alerts-when-a-friend-moves-or-challenges-you-2026-12-23) keyed again: the document also holds the alert kinds move and ask, each a list of at most 10 (gate 582 TC-ON6-14 reads those two); the keys were at,tokens.
     ON7 (batch 18, B6; jobs/an-evening-alert-that-keeps-your-streak-2026-12-23) keyed again: the third kind streak, and off and here beside it (gate 583 TC-ON7-09 reads those)
     HM27 (batch 18, B48; jobs/his-list-of-the-players-notes-2026-12-24) keyed again: the fourth kind note, a player sent one, which only his own account is told (gate 628 TC-HM27o) */
  L.say(!!cu&&keys==='ask,at,here,move,note,off,streak,tokens'&&/request\.resource\.data\.tokens is list/.test(cu.cond)&&/request\.resource\.data\.tokens\.size\(\) <= 10/.test(cu.cond)&&a.length===3&&!a.some(x=>/list|read|write/.test(x.ops)),
   'TC-R555fr2 pushTokens/{uid}: a write holds only tokens, at, the alert kinds move, ask, streak and note, and streak\'s own off and here ('+keys+'), tokens a list of at most 10; nobody lists them, no other allow line ('+a.length+' allow lines)');}
 // fr3
 {const cat=block(fr,'match /{document=**}');const ca=allowsOf(cat);
  const heads=[...fr.matchAll(/match\s+(\/[^{\s]*(?:\{[^}]*\}[^{\s]*)*)\s*\{/g)].map(m=>m[1]);
  const others=heads.filter(h=>/reviewJobs|pushTokens/.test(h)&&h!=='/reviewJobs/{id}'&&h!=='/pushTokens/{uid}');
  L.say(!!cat&&ca.length===1&&ca[0].ops==='read,write'&&ca[0].cond==='false'&&others.length===0&&heads.filter(h=>h==='/reviewJobs/{id}').length===1&&heads.filter(h=>h==='/pushTokens/{uid}').length===1,
   'TC-R555fr3 nothing else opens them: the catch-all denies read and write ('+ca.map(x=>x.ops+': '+x.cond).join(' | ')+') and each collection has one match block (other heads naming them: '+JSON.stringify(others)+')');}
 // fr4
 {const ih=read('index.html'),fi=read('functions/index.js');
  const jobRefs=[...ih.matchAll(/[^\n]*'reviewJobs'[^\n]*/g)].map(m=>m[0]);
  const jobWrites=jobRefs.filter(s=>/(setDoc|addDoc|updateDoc|deleteDoc)\s*\(\s*(doc|collection)\s*\(\s*db\s*,\s*'reviewJobs'/.test(s));
  const jobReads=jobRefs.filter(s=>/onSnapshot\s*\(\s*doc\s*\(\s*db\s*,\s*'reviewJobs'/.test(s));
  L.say(jobReads.length===1&&jobWrites.length===0,'TC-R555fr4 the app only reads reviewJobs - one document watched ('+jobReads.length+' onSnapshot(doc) lines), no client write ('+jobWrites.length+')');
  const pt=(ih.match(/const ref=doc\(db,'pushTokens',u\.uid\);[^\n]*\n[^\n]*/)||[''])[0];
  /* ON6 (batch 18, B19) keyed again: the same write, merged ({merge:true}), so it no longer wipes the alert kinds the account's phones turned on; it was a plain set */
  L.say(/setDoc\(ref,\{tokens:\[tok\]\.concat\(t\)\.slice\(0,10\),at:Date\.now\(\)\},\{merge:true\}\)/.test(pt),'TC-R555fr4 the app\'s pushTokens write is {tokens, at}, merged, under the signed-in user\'s own uid with the list cut to 10, inside the rule ("'+pt.replace(/\s+/g,' ').slice(0,200)+'")');
  L.say(/collection\("reviewJobs"\)/.test(fi)&&/require\("firebase-admin/.test(fi),'TC-R555fr4 the functions write jobs through the admin Firestore (functions/index.js names collection("reviewJobs") and loads firebase-admin), which the rules do not bind');}
},'358-server-review-rules');
