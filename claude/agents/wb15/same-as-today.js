#!/usr/bin/env node
// claude/agents/wb15/same-as-today.js - WITH THE SWITCH OFF, WHAT A VISITOR GETS IS WHAT HE GOT. [WB15, batch 18 #557, B29; the lead's check of 24 Dec 2026]
//   node claude/agents/wb15/same-as-today.js <commit>      that commit's service worker and app beside this tree's
// The two workers are asked the same things over the same files, answered as GitHub's pages answer today (gates/drive/place.js): with a connection, once more, a new build, no connection, a host
// that fails, back again, one visit and then no connection, and nothing kept at all. Each answer (its kind, its status, the md5 of its bytes), what was asked of the host for it and what is kept
// must be the same. Then the two chess.jsx, without spaces, letter for letter: every place where they part is printed. No browser, about five seconds; part of no suite.
// 24 Dec 2026, 97c2561d beside this branch: 255 answers, 0 differ. The app differed in 14 places: seven notes of ours in the text of the style, the page of the hand over (which nothing reaches while the
// switch is off), and the words of two cards of the preview gallery.
'use strict';
const fs=require('fs'),path=require('path'),os=require('os'),cp=require('child_process'),W=path.resolve(__dirname,'../../..'),C=process.argv[2];if(!C){console.error('usage: same-as-today.js <commit>');process.exit(2);}
const H=require(W+'/gates/drive/place'),SWD=require(W+'/gates/drive/worker'),show=(f)=>cp.execFileSync('git',['show',C+':'+f],{cwd:W,encoding:'utf8',maxBuffer:1e8});
const T=fs.mkdtempSync(path.join(os.tmpdir(),'same-')),A=path.join(T,'a'),B=path.join(T,'b'),OLD=path.join(T,'sw.js');process.on('exit',()=>fs.rmSync(T,{recursive:true,force:true}));fs.writeFileSync(OLD,show('sw.js'));
const list=fs.readFileSync(W+'/host/files.tsv','utf8').split('\n').filter(l=>l&&l[0]!=='#').map(l=>l.split('\t')[0]).filter(f=>fs.existsSync(path.join(W,f)));
for(const f of list){const p=path.join(A,f);fs.mkdirSync(path.dirname(p),{recursive:true});fs.copyFileSync(path.join(W,f),p);}fs.cpSync(A,B,{recursive:true});for(const f of ['index.html','app.js','lessons.js','privacy.html'])fs.appendFileSync(path.join(B,f),f.endsWith('.html')?'\n<!--B-->':'\n;0;');
const at=H.github({'chess-trainer':A}),atB=H.github({'chess-trainer':B}),base='/chess-trainer/',off=()=>{throw new TypeError('Failed to fetch');},err=()=>new Response('no',{status:500});
const PAGES=['support','privacy','terms','refund','delete-account','licenses'],nav=['./','./index.html','./?g=ABCDE','./?review=abc','./site/','./no-such-page.html','./old/page','./no-such',...PAGES.map(p=>'./'+p+'.html'),...PAGES.map(p=>'./'+p)],files=['app.js','lessons.js','great-games.js','board-reader-1.js','stockfish-18-lite-single.js','stockfish-18-lite-single.wasm','icon-192.png','manifest.webmanifest','flags/gb.png','og-card.png','no-such.js'];
const all=nav.map(a=>[a,'navigate']).concat(files.map(f=>['./'+f,'no-cors']));
async function walk(sw){const out=[],put=(k,v)=>out.push([k,v.replace(/\d{15}/g,'<time>')]),cut=(r)=>[r.type,r.status,r.ct,r.why||r.to||'',H.md5(Buffer.from(r.t||''))].join(' '),visit=async(net)=>{const w=SWD.worker(sw,net);await w.install();await w.activate();await w.keep();await w.rest();return w;};
  const w=await visit(H.net(at,base)),round=async(name,net)=>{w.net(net);if(net===off)w.sleep();for(const [a,m] of all){w.asked.length=0;const r=await w.ask(a,m);await w.rest();put(name+' '+a,cut(r)+' | asked '+w.asked.join(','));}put(name+' kept',w.kept().slice().sort().join(',')+' sets '+w.kept('app-set-').length);};
  put('after the install',w.kept().slice().sort().join(','));for(const [n,net] of [['online',H.net(at,base)],['online again',H.net(at,base)],['a new build',H.net(atB,base)],['no connection',off],['the host answers 500',err],['back online',H.net(atB,base)]])await round(n,net);
  const f=await visit(H.net(at,base));f.net(off);f.sleep();for(const [a,m] of all)put('one visit, then no connection '+a,cut(await f.ask(a,m)));
  const e=SWD.worker(sw,off);for(const [a,m] of all)put('nothing kept, no connection '+a,cut(await e.ask(a,m)));return out;}
(async()=>{const a=await walk(OLD),b=await walk(W+'/sw.js');let d=0;a.forEach(([k,v],i)=>{if(b[i][0]!==k||b[i][1]!==v){d++;console.log('DIFFERS '+k+'\n   '+C+': '+v.slice(0,170)+'\n   this tree: '+b[i][1].slice(0,170));}});console.log('the worker: '+a.length+' answers side by side, '+d+' differ');
  const es=require(W+'/gates/node_modules/esbuild'),min=(t)=>es.transformSync(t,{loader:'jsx',minifyWhitespace:true,minifySyntax:true,legalComments:'none'}).code.split('\n').join(' '),x=min(show('chess.jsx')),y=min(fs.readFileSync(W+'/chess.jsx','utf8'));
  // walk both, and at each difference find where they meet again
  let i=0,j=0,n=0;while(i<x.length||j<y.length){if(x[i]===y[j]){i++;j++;continue;}n++;let p=-1,q=-1;for(let k=1;k<6000&&p<0;k++)for(let s=0;s<=k;s++){const u=x.substr(i+s,60);if(u.length===60&&u===y.substr(j+k-s,60)){p=s;q=k-s;break;}}
    if(p<0){console.log('part '+n+': they do not meet again within 6000 letters');break;}console.log('the app, part '+n+'\n   '+C+': '+JSON.stringify(x.slice(i,i+p)).slice(0,170)+'\n   this tree: '+JSON.stringify(y.slice(j,j+q)).slice(0,170));i+=p;j+=q;}
  console.log('the app: '+n+' places differ');})().catch(e=>{console.error(e.stack);process.exit(1);});
