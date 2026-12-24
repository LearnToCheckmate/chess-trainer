#!/usr/bin/env node
// ios/pictures.js - PICTURES OF THE MAIN SCREENS, from the app running in Apple's simulator, on one page. For the workflow iphone-test-build.yml; it is not in the app.
// [WB7, batch 18 #557, builder seat B16]
//
//   node ios/pictures.js <App.app> <page.html>
//
// For each device and each screen one line is put in front of the app's own page that does what a person would do: pass the welcome, then tap that tile of Home. Then
// the app is installed again, opened, and the simulator's screen is saved. The line goes into the test copy on that machine and nowhere else.
'use strict';
const fs=require('fs'),path=require('path'),cp=require('child_process');
const SCREENS=['Home','Discover','Play','Puzzles','Review'],DEVICES=[/^iPhone \d+$/,/^iPhone Duo$/,/^iPad Pro 13/];
const FIRST='<script src="./shell/shell.js"></script>';

// runs in the page
function tap(tile){try{localStorage.setItem('ct_welcome','skip');}catch(e){}if(tile==='Home')return;
  var t=setInterval(function(){var b=[].slice.call(document.querySelectorAll('button')).filter(function(x){if((x.innerText||'').split('\n').map(function(l){return l.trim();}).indexOf(tile)<0)return false;
      var r=x.getBoundingClientRect(),h=r.width>1&&document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return h&&x.contains(h);})[0];if(b){clearInterval(t);b.click();}},250);}
const start=(html,tile)=>{if(html.split(FIRST).length!==2)throw new Error('index.html does not begin with the shell');return html.replace(FIRST,()=>'<script>('+tap+')('+JSON.stringify(tile)+')</script>\n  '+FIRST);};

function take(app,out){const sim=(...a)=>cp.execFileSync('xcrun',['simctl',...a],{encoding:'utf8',stdio:['ignore','pipe','inherit'],timeout:420000,maxBuffer:1<<26}),wait=(s)=>cp.execFileSync('sleep',[String(s)]);
  const page=path.join(app,'public','index.html'),html=fs.readFileSync(page,'utf8'),info=JSON.parse(fs.readFileSync(path.join(app,'public','version.json'),'utf8'));
  const id=cp.execFileSync('/usr/libexec/PlistBuddy',['-c','Print CFBundleIdentifier',path.join(app,'Info.plist')],{encoding:'utf8'}).trim();
  const list=Object.entries(JSON.parse(sim('list','devices','available','--json')).devices).map(([k,l])=>[(/SimRuntime\.iOS-(\d+)-(\d+)/.exec(k)||[]).slice(1).map(Number),l]).filter(([v])=>v.length).sort(([a],[b])=>b[0]-a[0]||b[1]-a[1]).flatMap(([v,l])=>l.map(d=>({id:d.udid,name:d.name,ios:v.join('.')})));
  const use=DEVICES.map(w=>list.find(d=>w.test(d.name))).filter(Boolean);if(!use.length)throw new Error('no iPhone and no iPad in the simulator list: '+list.map(d=>d.name).join(', '));
  const parts=[];for(const d of use){console.log(d.name+', iOS '+d.ios);sim('bootstatus',d.id,'-b');let first=true;const pics=[];
    for(const s of SCREENS){fs.writeFileSync(page,start(html,s));sim('install',d.id,app);sim('launch','--terminate-running-process',d.id,id);wait(first?25:12);first=false;
      const f=path.join(path.dirname(path.resolve(out)),'shot.jpg');sim('io',d.id,'screenshot','--type=jpeg',f);const b=fs.readFileSync(f);fs.unlinkSync(f);pics.push('<figure><img alt="'+s+' on '+d.name+'" src="data:image/jpeg;base64,'+b.toString('base64')+'"><figcaption>'+s+'</figcaption></figure>');console.log('  '+s+', '+Math.round(b.length/1024)+' KB');}
    sim('shutdown',d.id);parts.push('<h2>'+d.name+', iOS '+d.ios+'</h2><div>'+pics.join('')+'</div>');}
  fs.writeFileSync(page,html);
  fs.writeFileSync(out,'<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>iPhone test build</title><style>body{margin:0;padding:20px 16px 40px;font:17px/1.45 -apple-system,system-ui,sans-serif;background:#f4f5f7;color:#16181d}h1{font-size:24px;margin:0 0 4px}h2{font-size:20px;margin:28px 0 10px}div{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:14px}figure{margin:0}img{width:100%;border-radius:12px;display:block;border:1px solid #d5d8de}figcaption{padding:6px 2px;font-weight:600}</style><h1>iPhone test build</h1><p>The app inside is '+info.build+'. Apple\'s simulator, not signed, nothing sent to Apple.</p>'+parts.join('')+'</html>\n');
  console.log('pictures: '+use.length*SCREENS.length+' on '+out);}

module.exports={start,SCREENS,FIRST};
if(require.main===module){const [app,out]=process.argv.slice(2);if(!app||!out){console.error('usage: node ios/pictures.js <App.app> <page.html>');process.exitCode=2;}else take(app,out);}
