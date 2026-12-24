'use strict';
// gates/drive/page-cloud.js - THE PAGE'S OWN ACCOUNT CODE, run in Node against the stand-in service (gates/drive/cloud.js). [WB8; batch 18 #557, B16]
// index.html holds everything between the app and Google's files: signing in by either way, adding a way to an account, deleting an account. Here that code is lifted out
// of the page as it stands - the script that makes window.CTCloud, and the function cloudRun - and run with the stand-in files, as one device after another of one
// stand-in service. NO SCREEN: what the app shows with it is the browser's to prove. What this proves is what the page asks of the service, in which order, and what
// it tells the app.
//   const P=require('../drive/page-cloud');const d=await P.device(cloud,{apple:true});      one device; apple: the page's one switch for Sign in with Apple
//   d.C                the page's CTCloud, as the app has it          d.user()   what the app was last told: {uid,name,email,photo,ways} or null
//   d.told             every user the app was told at a sign in or a sign out, in order (an account's pull starts at each); d.profiles: what it was told in between
//   d.popup(plan)      what the web windows answer from now on: {'apple.com':{token}|{code}, 'google.com':{token}|{code}}
//   d.windows()        which windows were asked for, in order           d.providers()   the ways other than Google's the page made (none while the switch is off)
//   await d.restart()  the same device started again: its storage stays, the page's code runs afresh
//   P.lift(text)       {bridge, run}: the two pieces of text, or an error that names the piece it did not find
// ONE DEVICE IS LIVE AT A TIME: the stand-in files read window and localStorage where they stand, so every call goes through d.* and waits for its answer.
const fs=require('fs'),path=require('path'),os=require('os'),url=require('url');
const C=require('./cloud');
const ROOT=path.join(__dirname,'..','..');

// the function's own text, by its brackets: words in quotes and remarks are stepped over, and a bracket inside them does not count
function body(text,from){let i=text.indexOf('{',from),depth=0;if(i<0)return null;
  for(;i<text.length;i++){const c=text[i],n=text[i+1];
    if(c==='/'&&n==='/'){i=text.indexOf('\n',i);if(i<0)return null;continue;}
    if(c==='/'&&n==='*'){i=text.indexOf('*/',i+2);if(i<0)return null;i++;continue;}
    if(c==='"'||c==="'"||c==='`'){const q=c;for(i++;i<text.length&&text[i]!==q;i++)if(text[i]==='\\')i++;continue;}
    if(c==='{')depth++;else if(c==='}'){depth--;if(!depth)return text.slice(from,i+1);}}
  return null;}
function lift(text){
  const b0=text.indexOf('window.CTCloud = {');if(b0<0)throw new Error('page-cloud: the page no longer has "window.CTCloud = {"');
  const b1=text.indexOf('</script>',b0);const bridge=text.slice(b0,b1);
  const r0=text.indexOf('function cloudRun(appMod, authMod, storeMod, fnMod){');if(r0<0)throw new Error('page-cloud: the page no longer has "function cloudRun(appMod, authMod, storeMod, fnMod){"');
  const run=body(text,r0);if(!run)throw new Error('page-cloud: the end of cloudRun was not found');
  return {bridge,run};}

let serial=0,tmp=null;
const files=()=>{if(!tmp){tmp=fs.mkdtempSync(path.join(os.tmpdir(),'page-cloud-'));C.folder(tmp);for(const f of fs.readdirSync(tmp))if(/\.js$/.test(f))fs.renameSync(path.join(tmp,f),path.join(tmp,f.replace(/\.js$/,'.mjs')));
  process.on('exit',()=>{try{fs.rmSync(tmp,{recursive:true,force:true});}catch(e){}});}return tmp;};
const sleep=(ms)=>new Promise(r=>setTimeout(r,ms));

async function device(cloud,o){o=o||{};const text=o.index||fs.readFileSync(path.join(ROOT,'index.html'),'utf8'),L=lift(text);const store={};
  const d={told:[],profiles:[],errors:[],store};
  const start=async()=>{
    const LS={getItem:(k)=>Object.prototype.hasOwnProperty.call(store,k)?store[k]:null,setItem:(k,v)=>{store[k]=String(v);},removeItem:(k)=>{delete store[k];}};
    const W={__fb:async(op,a)=>cloud.ask(op,a),__popup:d.plan||{},navigator:{standalone:!!o.standalone,onLine:true},matchMedia:()=>({matches:!!o.standalone}),location:{href:'https://app.invalid/',search:'',assign(){}},addEventListener(){},setTimeout,clearTimeout};
    W.window=W;W.localStorage=LS;d.W=W;d.LS=LS;d.use();
    new Function('window','localStorage','navigator','document','console',L.bridge)(W,LS,W.navigator,{addEventListener(){},hidden:false},console);
    const Cl=W.CTCloud;if(!Cl)throw new Error('page-cloud: the page\'s script made no CTCloud');if(o.apple!==undefined)Cl.appleSignIn=!!o.apple;
    Cl.onAuth((u)=>{d.told.push(u?Object.assign({},u):null);d.now=u;});if(typeof Cl.onProfile==='function')Cl.onProfile((u)=>{d.profiles.push(Object.assign({},u));d.now=u;});
    const n=++serial,dir=files(),at=(f)=>import(url.pathToFileURL(path.join(dir,'firebase-'+f+'.mjs')).href+'?device='+n);
    const mods=await Promise.all(['app','auth','firestore','functions'].map(at));
    const quiet={error:(...a)=>{d.errors.push(a.map(String).join(' '));},log(){},warn(){}};
    new Function('window','localStorage','navigator','document','console','setTimeout','clearTimeout',L.run+'\nreturn cloudRun;')(W,LS,W.navigator,{addEventListener(){},hidden:false},quiet,setTimeout,clearTimeout)(mods[0],mods[1],mods[2],mods[3]);
    d.C=Cl;for(let i=0;i<40&&!Cl.ready;i++)await sleep(5);
    if(!Cl.ready)throw new Error('page-cloud: the page never told the app who is signed in'+(d.errors.length?' ('+d.errors[0].slice(0,200)+')':''));
  };
  d.use=()=>{global.window=d.W;global.localStorage=d.LS;return d;};
  d.popup=(plan)=>{d.plan=plan;if(d.W)d.W.__popup=plan;return d;};
  d.user=()=>d.now||null;
  d.windows=()=>(d.W.__fbWindows||[]).slice();d.providers=()=>(d.W.__fbProviders||[]).slice();d.made=()=>(d.W.__fbMade||[]).slice();
  // every call to the page goes through here: this device is made the live one first, and what the page answers (or refuses with) comes back whole. A call that never answers
  // is an answer too, after a second and a half: a page that leaves for a sign in waits for ever here, and the lines behind it would never run
  d.ask=async(name,...a)=>{d.use();let t=null;const never=new Promise((_,no)=>{t=setTimeout(()=>no({code:'the page never answered'}),1500);});
    try{const v=await Promise.race([(async()=>d.C[name](...a))(),never]);await sleep(15);return {ok:v===undefined?true:v};}catch(e){await sleep(15);return {no:(e&&(e.code||e.message))||String(e),other:e&&e.other};}finally{clearTimeout(t);}};
  d.restart=async()=>{d.now=null;await start();return d;};
  await start();return d;}
module.exports={device,lift,body};
