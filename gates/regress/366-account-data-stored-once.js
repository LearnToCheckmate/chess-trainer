'use strict';
// GEOMETRY [batch 17 B4, QA9; jobs/harness-names-three-of-seven-geometries-2026-09-27]: its assertions read the app's account data storage, which the screen size does not change, so his phone (kunal761, 375x761, R19) is the one geometry; the layout at other widths is the sweep gates' (26, 35, 177/178).
// INPUT SPACE: VISITS a fresh signed-in device at kunal761 with a stand-in cloud (gate 145's and gate 364's: window.CTCloud's _load and
//   _save replaced in the page), five account documents: only the old top-level copies, only the ctProgress copies, both disagreeing with the
//   ctProgress copy stamped, both disagreeing with neither stamped, and the old copies holding only the 800 default. NEVER VISITS: a real
//   Firestore round trip (UNTESTED - the stand-in returns the document as given and records what is saved; Firestore's own merge of the saved
//   fields is gate 145's in-process model, not exercised here), a device that already holds its own stamped values (gate 145's ground), a
//   second device, an old build still writing the top-level copies after this one stopped (its later change would be lost - stated, not gated).
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: every launch passes ct_pool '3'; nothing here reads an engine number.
// gates/regress/366-account-data-stored-once.js (placeholder number; the lead numbers it) - LESSON PROGRESS, THE COMPUTER'S STRENGTH AND THE
// COACH PLAN ARE STORED ONCE IN THE ACCOUNT, AND THE OLD SECOND COPY IS READ ONCE SO NOTHING IN IT IS LOST. TC-R555dt1..dt6.
// WHY [#555 B2, jobs/accounts-devices-check-2026-11-12 SYN-10, "data stored twice": users/{uid} carried learnprog, elo, coachtargets and
// coachtier at the top level (no change stamp, read at sign-in by their own rules and then re-stamped as this device's changes) AND inside
// ctProgress as ct_learnprog, ct_elo, ct_coachtargets, ct_coachtier (stamped, merged by syncMerge). ctProgress is kept; the top-level copies
// are no longer written, are left in the account, and are folded into the ctProgress copy on the pull (syncFoldLegacy in chess.jsx)].
//  TC-R555dt1 DENOMINATOR each of the five devices pulled the account and backed up a ctProgress (a save carrying ctProgress was seen).
//  TC-R555dt2 ONLY THE OLD COPY: the device takes its lessons (days), strength 1234 and coach plan (Italian Game, 2 tiers cleared) and its
//             backup carries them in ctProgress.
//  TC-R555dt3 ONLY THE NEW COPY: the device takes ctProgress's lessons, strength 1300 and plan (Sicilian Dragon, 3 cleared).
//  TC-R555dt4 BOTH, DISAGREEING, ctProgress STAMPED: lessons are the union (Italian Game's days from both, King's Gambit from the new one,
//             Scotch Game from the old one); strength is the stamped 1300, not the old 1100; the plan is the stamped Sicilian Dragon / 3, not
//             the old Italian Game / 1.
//  TC-R555dt5 BOTH, DISAGREEING, NEITHER STAMPED: strength is the old copy's 1100 (every build wrote it on every change); the plan is the
//             one with more tiers cleared (the old Italian Game / 4 over the new Sicilian Dragon / 3).
//  TC-R555dt6 ONE PATH WRITTEN: across all five devices no save carries a top-level learnprog, elo, coachtargets or coachtier.
//  TC-R555dt7 the old copy's 800 default is not taken as a choice (strength stays 800 with no stamp sent for it from the old copy).
// CONTROL-RECORD: 49f31abe 2026-12-10 total=16 red=3 scope=trial:89ed87fec6b3 how=(run at 986b0218) (run at 986b0218) #555 B2 job 97 SYN-10, THE TREE BEFORE (f493fe7a's bundle): dt4b red (the stamped ctProgress strength 1300 lost to the old top-level 1100 - device and backup both 1100), dt4c red (the stamped plan Sicilian Dragon / 3 lost to the old Italian Game / 1), dt6 red (20 of 26 saves carried a top-level learnprog/elo/coachtargets/coachtier); on bf2c2c10694b 16/0
const L=require('../lib');
const J=(s)=>{try{return typeof s==='string'?JSON.parse(s):s;}catch(e){return null;}};
const signIn=(b,doc)=>b.page.evaluate((doc)=>{const C=window.CTCloud;window.__saved=[];C._load=()=>Promise.resolve(doc?JSON.parse(JSON.stringify(doc)):null);
  C._save=(d)=>{window.__saved.push(JSON.parse(JSON.stringify(d)));return Promise.resolve();};
  C.signOut=()=>{C._emit(null);return Promise.resolve();};C._emit({uid:'gate-uid',name:'Gate',email:'gate@example.test',photo:null});},doc);
const OLDKEYS=['learnprog','elo','coachtargets','coachtier'];
const T0=Date.now()-3*86400000;
const LP_OLD={'Italian Game':{learned:true,days:['2026-11-01']},'Scotch Game':{learned:true,days:['2026-11-02']}};
const LP_NEW={'Italian Game':{learned:true,days:['2026-11-05']},"King's Gambit":{learned:true,days:['2026-11-06']}};
const DOCS={
  old:{learnprog:LP_OLD,elo:1234,coachtargets:['Italian Game'],coachtier:{cleared:2,swapsLeft:1,swapAt:T0}},
  new:{ctProgress:{ct_learnprog:JSON.stringify(LP_NEW),ct_elo:'1300',ct_coachtargets:JSON.stringify(['Sicilian Dragon']),ct_coachtier:JSON.stringify({cleared:3,swapsLeft:2,swapAt:T0}),
    ct_syncmeta:JSON.stringify({t:{ct_learnprog:T0,ct_elo:T0,ct_coachtargets:T0,ct_coachtier:T0},s:{}})}},
  bothStamped:{learnprog:LP_OLD,elo:1100,coachtargets:['Italian Game'],coachtier:{cleared:1,swapsLeft:2,swapAt:T0},
    ctProgress:{ct_learnprog:JSON.stringify(LP_NEW),ct_elo:'1300',ct_coachtargets:JSON.stringify(['Sicilian Dragon']),ct_coachtier:JSON.stringify({cleared:3,swapsLeft:2,swapAt:T0}),
      ct_syncmeta:JSON.stringify({t:{ct_learnprog:T0,ct_elo:T0,ct_coachtargets:T0,ct_coachtier:T0},s:{}})}},
  bothUnstamped:{elo:1100,coachtargets:['Italian Game'],coachtier:{cleared:4,swapsLeft:2,swapAt:T0},
    ctProgress:{ct_elo:'1300',ct_coachtargets:JSON.stringify(['Sicilian Dragon']),ct_coachtier:JSON.stringify({cleared:3,swapsLeft:2,swapAt:T0})}},
  oldDefault:{elo:800,learnprog:{}},
};
async function device(name,doc){
  const b=await L.launch({geo:'kunal761',name:'g992-'+name,store:{ct_pool:'3'}});await b.open();await signIn(b,doc);
  let st=null;for(let i=0;i<30;i++){await b.settle(500);st=await b.page.evaluate(()=>({pulled:!!window.__ctSyncPulled,n:(window.__saved||[]).filter(s=>s&&s.ctProgress).length}));if(st.pulled&&st.n>0)break;}
  await b.settle(4000);   // past every debounced save (the old top-level saves fired 800-900 ms after a change; the progress push 2.5 s)
  const r=await b.page.evaluate(()=>{const g=k=>localStorage.getItem(k);const s=window.__saved||[];let prog=null;for(let i=s.length-1;i>=0;i--)if(s[i]&&s[i].ctProgress){prog=s[i].ctProgress;break;}
    return {lp:g('ct_learnprog'),elo:g('ct_elo'),tg:g('ct_coachtargets'),tier:g('ct_coachtier'),saved:s,prog,pulled:!!window.__ctSyncPulled};});
  r.errs=b.errs.slice(0,3);await b.close();return r;}
const days=(lp,k)=>((J(lp)||{})[k]||{}).days||[];
L.run(async()=>{
  const R={};for(const k of Object.keys(DOCS))R[k]=await device(k,DOCS[k]);
  const ks=Object.keys(R);
  L.say(ks.every(k=>R[k].pulled&&!!R[k].prog),'TC-R555dt1 DENOMINATOR all '+ks.length+' devices pulled the account and backed up a ctProgress ('+ks.map(k=>k+':'+(R[k].pulled?'pulled':'NOT pulled')+'/'+(R[k].prog?'backed up':'NO backup')).join(', ')+')');
  for(const k of ks)L.say(R[k].errs.length===0,'TC-R555dt zero app errors ('+k+')',R[k].errs);
  { const r=R.old,tier=J(r.tier)||{},p=r.prog||{};
    const ok=days(r.lp,'Italian Game').join()==='2026-11-01'&&days(r.lp,'Scotch Game').join()==='2026-11-02'&&r.elo==='1234'&&(J(r.tg)||[]).join()==='Italian Game'&&tier.cleared===2
      &&days(p.ct_learnprog,'Scotch Game').join()==='2026-11-02'&&p.ct_elo==='1234'&&(J(p.ct_coachtargets)||[]).join()==='Italian Game'&&(J(p.ct_coachtier)||{}).cleared===2;
    L.say(ok,'TC-R555dt2 only the old copy: the device holds Italian Game 2026-11-01, Scotch Game 2026-11-02, strength '+r.elo+', plan '+r.tg+' cleared '+tier.cleared+'; its backup carries them in ctProgress (ct_elo '+p.ct_elo+')',{lp:r.lp,prog:{lp:p.ct_learnprog,elo:p.ct_elo,tg:p.ct_coachtargets,tier:p.ct_coachtier}});}
  { const r=R.new,tier=J(r.tier)||{};
    const ok=days(r.lp,'Italian Game').join()==='2026-11-05'&&days(r.lp,"King's Gambit").join()==='2026-11-06'&&r.elo==='1300'&&(J(r.tg)||[]).join()==='Sicilian Dragon'&&tier.cleared===3;
    L.say(ok,'TC-R555dt3 only the new copy: lessons '+Object.keys(J(r.lp)||{}).join('|')+', strength '+r.elo+', plan '+r.tg+' cleared '+tier.cleared,{lp:r.lp});}
  { const r=R.bothStamped,tier=J(r.tier)||{},p=r.prog||{};
    const lpOk=days(r.lp,'Italian Game').join()==='2026-11-01,2026-11-05'&&days(r.lp,"King's Gambit").join()==='2026-11-06'&&days(r.lp,'Scotch Game').join()==='2026-11-02'
      &&days(p.ct_learnprog,'Italian Game').join()==='2026-11-01,2026-11-05'&&days(p.ct_learnprog,'Scotch Game').join()==='2026-11-02';
    L.say(lpOk,'TC-R555dt4a both copies, lessons: the union (Italian Game '+days(r.lp,'Italian Game').join(',')+'; King\'s Gambit '+days(r.lp,"King's Gambit").join(',')+'; Scotch Game '+days(r.lp,'Scotch Game').join(',')+'), and the backup carries it',{lp:r.lp,prog:p.ct_learnprog});
    L.say(r.elo==='1300'&&p.ct_elo==='1300','TC-R555dt4b both copies, strength: the stamped ctProgress 1300 over the old 1100 (device '+r.elo+', backup '+p.ct_elo+')');
    L.say((J(r.tg)||[]).join()==='Sicilian Dragon'&&tier.cleared===3&&(J(p.ct_coachtargets)||[]).join()==='Sicilian Dragon'&&(J(p.ct_coachtier)||{}).cleared===3,'TC-R555dt4c both copies, coach plan: the stamped Sicilian Dragon / 3 cleared over the old Italian Game / 1 (device '+r.tg+' / '+tier.cleared+')',{tier:r.tier,prog:p.ct_coachtier});}
  { const r=R.bothUnstamped,tier=J(r.tier)||{};
    L.say(r.elo==='1100','TC-R555dt5a neither stamped, strength: the old top-level copy 1100 (device '+r.elo+')');
    L.say((J(r.tg)||[]).join()==='Italian Game'&&tier.cleared===4,'TC-R555dt5b neither stamped, coach plan: the copy with more tiers cleared, the old Italian Game / 4 (device '+r.tg+' / '+tier.cleared+')',{tier:r.tier});}
  { const bad=[];for(const k of ks)(R[k].saved||[]).forEach((s,i)=>{OLDKEYS.forEach(f=>{if(s&&Object.prototype.hasOwnProperty.call(s,f))bad.push(k+'#'+i+':'+f);});});
    const nSaves=ks.reduce((n,k)=>n+(R[k].saved||[]).length,0);
    L.say(nSaves>0&&bad.length===0,'TC-R555dt6 one path written: of '+nSaves+' saves across the '+ks.length+' devices, '+bad.length+' carry a top-level learnprog/elo/coachtargets/coachtier'+(bad.length?' ('+bad.slice(0,8).join(', ')+')':''),bad);}
  { const r=R.oldDefault,p=r.prog||{};
    L.say((r.elo==null||r.elo==='800')&&(p.ct_elo==null||p.ct_elo==='800'),'TC-R555dt7 the old copy\'s 800 default is not a choice: strength '+r.elo+', backup ct_elo '+p.ct_elo);}
},'366-account-data-stored-once');
