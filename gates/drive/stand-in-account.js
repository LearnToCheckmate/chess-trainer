'use strict';
// gates/drive/stand-in-account.js - A TEST'S STAND-IN CLOUD KEEPS WHAT THE APP SAVES. [batch 18 #557, B31, 24 Dec 2026]
//
// WHY. Some tests put a small stand-in of their own at window.CTCloud (a signed-in player, one online game) and answer every other call with nothing, the load of his account among them. Since AC15 an
// account this phone has saved to and that is then gone is a deleted one: the app signs the player out there and says so. So a few seconds after the app's first backup he was signed out in the
// middle of the test, and the sign-in card stood where the game's buttons are (gate 139 TC-R215m, red in the check round; gate 103 at 640x360). A real account gives back what was saved to it.
//
//   const {standIn}=require('../drive/stand-in-account');
//   await standIn(b.ctx,STUB,arg);     in place of b.ctx.addInitScript(STUB,arg); b.page works too
//
// It is ONE script, the test's own stand-in and then the calls round it, because a browser promises no order between two. What is saved is laid over what was there map by map, as index.html's save
// does (setDoc with merge); it is each player's own (by the uid the stand-in signs in), lasts over a load of the page in the same tab, and goes when his account is deleted. What the stand-in itself has
// is kept: its load is asked first and what was saved is laid over its answer, its save is called with every save (a save it refuses is not kept), its deleteAccount too. Gates 100 and 103 carry two
// lines of their own, because other tests read their stand-ins out of their files.
//   await account(b)  -> {doc, seen, gone, loads, saves, uid}: what the account of the player holds, and whether the app has taken it for a deleted one (ct_docseen 'gone')
const KEEP=()=>{const C=window.CTCloud;if(!C||window.__standIn)return;const n=window.__standIn={loads:0,saves:0,uid:null},K=()=>'ct-test-account:'+n.uid;
  const got=()=>{try{return JSON.parse(sessionStorage.getItem(K())||'null');}catch(e){return null;}},put=(o)=>{try{if(o)sessionStorage.setItem(K(),JSON.stringify(o));else sessionStorage.removeItem(K());}catch(e){}};
  const map=(v)=>!!v&&typeof v==='object'&&!Array.isArray(v),lay=(a,b)=>{const o=Object.assign({},a);for(const k of Object.keys(b))o[k]=(map(o[k])&&map(b[k]))?lay(o[k],b[k]):b[k];return o;};
  const own={};for(const k of ['onAuth','load','save','deleteAccount'])own[k]=(k in C)?C[k]:null;
  if(own.onAuth)C.onAuth=(cb)=>own.onAuth.call(C,(u)=>{n.uid=(u&&u.uid)||null;return cb(u);});
  C.load=async()=>{n.loads++;const a=own.load?await own.load.call(C):null,k=got();return (a||k)?lay(a||{},k||{}):null;};
  C.save=async(d)=>{n.saves++;const r=own.save?await own.save.call(C,d):true;put(lay(got()||{},JSON.parse(JSON.stringify(d||{}))));return r;};
  if(own.deleteAccount)C.deleteAccount=async(...a)=>{try{const r=await own.deleteAccount.apply(C,a);put(null);return r;}catch(e){if(e&&e.docGone)put(null);throw e;}};};
const standIn=(where,stub,arg)=>where.addInitScript({content:'('+stub+')('+(arg===undefined?'':JSON.stringify(arg))+');\n('+KEEP+')();'});
const account=(b)=>b.page.evaluate(()=>{const n=window.__standIn||{loads:0,saves:0,uid:null};let doc=null,seen=null;try{doc=JSON.parse(sessionStorage.getItem('ct-test-account:'+n.uid)||'null');seen=localStorage.getItem('ct_docseen');}catch(e){}return {doc,seen,gone:seen==='gone',loads:n.loads,saves:n.saves,uid:n.uid};});
module.exports={standIn,account,KEEP};
