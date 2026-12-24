#!/usr/bin/env node
// claude/agents/557-b3/same-pictures.js - WB1's CLOSE LINE 3: WITH TODAY'S VALUES THE PICTURES OF HOME, THE MENU, THE ACCOUNT SHEET AND THE LEGAL PAGES ARE THE SAME AS BEFORE,
// PIXEL FOR PIXEL. [batch 18 #557, seat B3; jobs/one-place-holds-the-apps-name-address-and-seller-2026-12-23]
//
//   node claude/agents/557-b3/same-pictures.js pages   the four legal pages, whole, at 375x761, 320x568, 820x1180 and 1280x800: 16 pairs, about 30 seconds
//   node claude/agents/557-b3/same-pictures.js app     Home, the menu and the Account sheet at five sizes: 15 pairs, about 110 seconds (two trial bundles are built first)
//   node claude/agents/557-b3/same-pictures.js files   no browser: each page with WB1's marks taken out is the page before WB1, byte for byte, and nothing styles by a mark
//   node claude/agents/557-b3/same-pictures.js bundles no browser: builds the two trial bundles and says what they are (on 23 Dec: 994938b03a60 before, e528b7a87827 after)
//
// BEFORE is the commit before WB1's first one, AFTER is WB1's last change to the app and its pages. Both are read out of git, so this measures WB1's own change whatever was
// merged since, from any tree that holds the two commits. Nothing is written into the tree: the trial bundles and the pages go to a folder of their own, which is taken away.
// A picture is the same when its PNG is the same byte for byte AND the words on it are the same. Each run goes through the run limiter like a gate (it draws in the browser).
// It replaces pixels.js and pixels-legal.js of 23 Dec, which named a worktree that is gone. What it found is written in claude/agents/shots/557-wb1-same-before-and-after.txt.
'use strict';
const fs=require('fs'),path=require('path'),os=require('os'),cp=require('child_process'),http=require('http'),crypto=require('crypto');
const ROOT=path.resolve(__dirname,'..','..','..');
const BEFORE=process.env.WB1_BEFORE||'e0687c1f',AFTER=process.env.WB1_AFTER||'84e0899a';
const PAGES=['privacy.html','terms.html','refund.html','delete-account.html'];
const STAMP_TIME='2026-12-23 14:00';   // one minute for both bundles, so the stamp cannot be what differs
const md5=(b)=>crypto.createHash('md5').update(b).digest('hex').slice(0,12);
const git=(args,enc)=>{const r=cp.spawnSync('git',['-C',ROOT,...args],{encoding:enc===null?'buffer':'utf8',maxBuffer:256*1024*1024});return r.status===0?r.stdout:null;};
const show=(rev,f)=>git(['show',rev+':'+f],null);
const unmarked=(t)=>t.replace(/\s+data-(?:app(?:-[a-z-]+)?|gap)="[^"]*"/g,'');   // WB1's marks out: data-app, data-app-<attribute>, data-app-in, data-gap, each with the space before it
const TMP=fs.mkdtempSync(path.join(os.tmpdir(),'wb1same-'));process.on('exit',()=>{try{fs.rmSync(TMP,{recursive:true,force:true});}catch(e){}});
let same=0,diff=0;const line=(ok,what)=>{ok?same++:diff++;console.log((ok?'SAME ':'DIFF ')+what);};
const end=(what)=>{console.log(what+': '+same+' of '+(same+diff)+' the same, before ('+BEFORE+') and after ('+AFTER+')');process.exit(diff?1:0);};

function files(){
  for(const f of [...PAGES,'index.html']){const b=show(BEFORE,f),a=show(AFTER,f);if(!b||!a){line(false,f+' is not in '+(b?AFTER:BEFORE));continue;}
    const at=a.toString('utf8'),marks=(at.match(/\sdata-(?:app(?:-[a-z-]+)?|gap)="/g)||[]).length;
    const styled=[...at.matchAll(/<(style|script)\b[^>]*>([\s\S]*?)<\/\1\s*>/g)].filter(m=>/data-(app|gap)/.test(m[2])).length;
    line(marks>0&&unmarked(at)===b.toString('utf8')&&!styled,f+'  with its '+marks+' marks taken out it is the page before, byte for byte ('+md5(b)+' '+md5(Buffer.from(unmarked(at)))+'); styles and scripts of the page that name a mark: '+styled);}
  end('files');
}

async function pages(){
  process.env.FONTCONFIG_FILE=path.join(ROOT,'gates','fonts.conf');const pw=require('/opt/node22/lib/node_modules/playwright');
  for(const [who,rev] of [['before',BEFORE],['after',AFTER]]){fs.mkdirSync(path.join(TMP,who));for(const f of PAGES)fs.writeFileSync(path.join(TMP,who,f),show(rev,f));}
  const br=await pw.chromium.launch({headless:true});
  try{for(const [w,h] of [[375,761],[320,568],[820,1180],[1280,800]]){const ctx=await br.newContext({viewport:{width:w,height:h},isMobile:w<900,hasTouch:w<900});const p=await ctx.newPage();
      for(const f of PAGES){const r=[];for(const who of ['before','after']){await p.goto('file://'+path.join(TMP,who,f));await p.evaluate(()=>document.fonts.ready);const png=await p.screenshot({fullPage:true,animations:'disabled'});
          r.push({png:md5(png),words:await p.evaluate(()=>document.title+'\n'+document.body.innerText),h:png.readUInt32BE(20)});}
        line(r[0].png===r[1].png&&r[0].words===r[1].words,w+'x'+h+' '+f+'  picture '+r[0].png+' '+r[1].png+' ('+r[1].h+' tall)  words '+(r[0].words===r[1].words?'equal':'NOT equal')+' ('+r[1].words.length+')');}
      await ctx.close();}}finally{await br.close();}
  end('legal pages');
}

// a bundle of one commit's chess.jsx, built by this tree's gates/build.sh as a trial, in a folder of its own
function bundle(who,rev){
  const dir=path.join(TMP,'tree-'+who);fs.mkdirSync(path.join(dir,'gates'),{recursive:true});
  fs.writeFileSync(path.join(dir,'chess.jsx'),show(rev,'chess.jsx'));fs.writeFileSync(path.join(dir,'gates','entry.jsx'),show(rev,'gates/entry.jsx'));
  fs.copyFileSync(path.join(ROOT,'app-settings.json'),path.join(dir,'app-settings.json'));   // today's six values for both
  for(const f of ['build.sh','app-settings.js','buildnum.sh','build-numbers.tsv'])fs.copyFileSync(path.join(ROOT,'gates',f),path.join(dir,'gates',f));
  fs.chmodSync(path.join(dir,'gates','buildnum.sh'),0o755);fs.symlinkSync(fs.realpathSync(path.join(ROOT,'gates','node_modules')),path.join(dir,'gates','node_modules'));
  const out=path.join(TMP,who+'.js');const env=Object.assign({},process.env,{CT_OUT:out,CT_STAMP_TIME:STAMP_TIME,CT_RUNID:'same-pictures'});for(const k of ['CT_APP','CT_SETTINGS','CT_RENUM'])delete env[k];
  const r=cp.spawnSync('bash',[path.join(dir,'gates','build.sh'),'#557'],{cwd:dir,env,encoding:'utf8',timeout:110000});
  if(r.status!==0||!fs.existsSync(out))throw new Error('the '+who+' bundle was not built: '+((r.stdout||'')+(r.stderr||'')).trim().split('\n').slice(-4).join(' | '));
  const src=/\(src ([0-9a-f]{12})\)/.exec(fs.readFileSync(out,'utf8'));console.log('     '+who+' ('+rev+'): bundle '+md5(fs.readFileSync(out))+', built from chess.jsx '+(src?src[1]:'?'));return out;
}
const TYPES={'.html':'text/html; charset=utf-8','.js':'text/javascript','.json':'application/json','.webmanifest':'application/manifest+json','.png':'image/png','.wasm':'application/wasm','.svg':'image/svg+xml','.css':'text/css'};
// one commit's own files, with its bundle; no service worker, so nothing is kept from one visit to the next
const site=(rev,app)=>new Promise(ok=>{const kept=new Map();const s=http.createServer((q,r)=>{const p=decodeURIComponent(q.url.split('?')[0]).replace(/^\/+/,'')||'index.html';
  if(p==='sw.js'||p.includes('..')){r.writeHead(404);return r.end();}
  let b=p==='app.js'?fs.readFileSync(app):kept.get(p);if(b===undefined){b=show(rev,p);kept.set(p,b);}
  if(!b){r.writeHead(404);return r.end();}r.writeHead(200,{'content-type':TYPES[path.extname(p)]||'application/octet-stream','cache-control':'no-store'});r.end(b);});
  s.listen(0,'127.0.0.1',()=>ok({url:'http://127.0.0.1:'+s.address().port+'/',close:()=>s.close()}));});

async function app(){
  const L=require(path.join(ROOT,'gates','lib.js'));const got={};
  for(const [who,rev] of [['before',BEFORE],['after',AFTER]]){const js=bundle(who,rev);const s=await site(rev,js);
    try{for(const geo of ['kunal761','se','w812h375','w820h1180','w1280h800']){const b=await L.launch({geo,name:'same-'+who+'-'+geo,dev:false,app:js});
        const snap=async(name)=>{const png=await b.page.screenshot({animations:'disabled'});const words=await b.page.evaluate(()=>document.title+'\n'+document.body.innerText);(got[geo+' '+name]=got[geo+' '+name]||{})[who]={png:md5(png),words};};
        try{await b.page.goto(s.url+'index.html',{waitUntil:'load'});await b.page.waitForFunction(()=>{const r=document.getElementById('root');return r&&r.children.length&&!document.getElementById('boot');},null,{timeout:30000});await b.settle(4200);
          await snap('home');await b.tapCt('home-menu',900);await snap('menu');await b.page.keyboard.press('Escape');await b.settle(500);
          await b.page.locator('button[title="Sign in"]').first().click();await b.settle(900);await snap('account');
        }catch(e){console.log('     '+who+' '+geo+': '+String(e).slice(0,160));}
        await b.close();}}finally{s.close();}}
  for(const k of Object.keys(got)){const x=got[k].before,y=got[k].after;line(!!x&&!!y&&x.png===y.png&&x.words===y.words,k+'  picture '+(x&&x.png)+' '+(y&&y.png)+'  words '+(x&&y&&x.words===y.words?'equal':'NOT equal')+' ('+(y&&y.words.length)+')');}
  if(same+diff<15)line(false,'only '+(same+diff)+' of the 15 pairs were drawn');
  end('Home, the menu and the Account sheet');
}

const what=process.argv[2];
(what==='files'?Promise.resolve().then(files):what==='pages'?pages():what==='app'?app():what==='bundles'?Promise.resolve().then(()=>{bundle('before',BEFORE);bundle('after',AFTER);}):Promise.reject(new Error('usage: node claude/agents/557-b3/same-pictures.js files | pages | app | bundles')))
  .catch(e=>{console.error('same-pictures: '+(e&&e.message||e));process.exit(2);});
