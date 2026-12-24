// gates/board-reader/measure.js - SC5 (batch 18, B18). COUNTS WHAT THE SHIPPED READER GETS RIGHT, square by square, on pictures it never saw.
//   node gates/board-reader/measure.js <reader file> <pictures folder> [--out figures.json] [--finder-only] [--worst N]
// <reader file> is board-reader-1.js (or gates/board-reader/reader.src.js for the finder alone: it has no weights). <pictures folder> is
// what `python3 -I gates/board-reader/make.py test <work> <folder> <n> <seed> <role>` wrote: raw grey pictures and index.json with each
// picture's kind, set, true corners and true squares. NOTHING HERE DRAWS A PICTURE OR KNOWS A PIECE SET: the reader is run as the app
// runs it (find, then read) and its answers are held against the truth.
// For every kind (shot, photo, print) and every set it prints: squares right with the TRUE corners (what a player gets after putting the
// frame right), squares right END TO END from the finder's own guess (a picture whose board it did not find counts all 64 as wrong),
// how often the guess needs a drag (not found, or a corner more than 2.5 hundredths of the board's side off), and the side it names.
'use strict';
const fs=require('fs'),path=require('path');
const a=process.argv.slice(2);if(a.length<2){console.error('usage: node gates/board-reader/measure.js <reader file> <pictures folder> [--out file] [--finder-only] [--worst N]');process.exit(2);}
const R=require(path.resolve(a[0]));const dir=path.resolve(a[1]);
const opt=(n,d)=>{const i=a.indexOf(n);return i>=0?a[i+1]:d;};const finderOnly=a.includes('--finder-only');const outFile=opt('--out',null);const worstN=+opt('--worst',0);
const idx=JSON.parse(fs.readFileSync(path.join(dir,'index.json'),'utf8'));
const C=R.CLASSES;const T={};const bump=(k,f,v)=>{const o=T[k]||(T[k]={pics:0,sqTrue:0,sqE2E:0,sq:0,drag:0,notFound:0,sideRight:0,sideWrong:0,sideAsk:0,ms:0,boardsTrue:0,boardsE2E:0});o[f]+=v;};
const worst=[];let n=0;const t0=Date.now();
for(const p of idx.pictures){
  const buf=fs.readFileSync(path.join(dir,p.name+'.gray'));const w=buf.readUInt32LE(0),h=buf.readUInt32LE(4);
  const g=new Float32Array(w*h);for(let i=0;i<g.length;i++)g[i]=buf[8+i];
  const keys=['all','kind:'+p.kind,'set:'+p.set,p.kind+'/'+p.set];
  const side=Math.hypot(p.corners[1][0]-p.corners[0][0],p.corners[1][1]-p.corners[0][1]);
  const F=R.find(g,w,h);let off=1;
  if(F.found){off=0;for(let k=0;k<4;k++)off=Math.max(off,Math.hypot(F.corners[k][0]-p.corners[k][0],F.corners[k][1]-p.corners[k][1])/side);}
  const drag=!F.found||off>0.025;
  for(const k of keys){bump(k,'pics',1);bump(k,'drag',drag?1:0);bump(k,'notFound',F.found?0:1);bump(k,'sq',64);}
  let okT=0,okE=0,ms=0,sd=null;
  if(!finderOnly){
    const truth=p.truth.split('').map(ch=>ch==='.'?0:C.indexOf(ch));
    const rt=R.read(g,w,h,p.corners);ms=rt.ms;for(let i=0;i<64;i++)if(rt.grid[i]===truth[i])okT++;
    if(F.found){const re=R.read(g,w,h,F.corners);for(let i=0;i<64;i++)if(re.grid[i]===truth[i])okE++;}
    sd=R.side(rt.grid).down;const want=p.flip?'b':'w';
    for(const k of keys){bump(k,'sqTrue',okT);bump(k,'sqE2E',okE);bump(k,'ms',ms);bump(k,'boardsTrue',okT===64?1:0);bump(k,'boardsE2E',okE===64?1:0);bump(k,sd===null?'sideAsk':(sd===want?'sideRight':'sideWrong'),1);}
    if(worstN)worst.push({name:p.name,set:p.set,kind:p.kind,wrongTrue:64-okT,wrongE2E:64-okE,found:F.found,off:+off.toFixed(4),read:rt.grid.map(v=>v?C[v]:'.').join(''),truth:p.truth});
  }else if(worstN)worst.push({name:p.name,set:p.set,kind:p.kind,found:F.found,off:+off.toFixed(4),count:F.count||0,score:+(F.score||0).toFixed(2),why:F.why||'',wrongE2E:drag?1:0,wrongTrue:0});
  n++;
}
const pc=(x,y)=>y?(100*x/y).toFixed(2):'-';
const rows=Object.keys(T).sort((x,y)=>(x==='all'?-1:y==='all'?1:x.localeCompare(y)));
console.log('reader: '+a[0]+(R.trained?'  trained: '+JSON.stringify(R.trained):'  (no weights)')+'   pictures: '+dir+'  ('+n+', sets: '+idx.sets.join(', ')+', seed '+idx.seed+')');
console.log(['group'.padEnd(34),'pics'.padStart(5),'true corners'.padStart(13),'end to end'.padStart(11),'needs a drag'.padStart(13),'not found'.padStart(10),'whole boards'.padStart(13),'side r/w/ask'.padStart(13),'ms a board'.padStart(11)].join(' '));
for(const k of rows){const o=T[k];console.log([k.padEnd(34),String(o.pics).padStart(5),(finderOnly?'-':pc(o.sqTrue,o.sq)).padStart(13),(finderOnly?'-':pc(o.sqE2E,o.sq)).padStart(11),(pc(o.drag,o.pics)+'%').padStart(13),String(o.notFound).padStart(10),(finderOnly?'-':o.boardsTrue+'/'+o.boardsE2E).padStart(13),(finderOnly?'-':o.sideRight+'/'+o.sideWrong+'/'+o.sideAsk).padStart(13),(finderOnly?'-':(o.ms/o.pics).toFixed(0)).padStart(11)].join(' '));}
if(worstN){worst.sort((x,y)=>(y.wrongE2E-x.wrongE2E)||(y.wrongTrue-x.wrongTrue)||(y.off-x.off));console.log('the '+worstN+' worst:');for(const wv of worst.slice(0,worstN))console.log('  '+JSON.stringify(wv));}
if(outFile)fs.writeFileSync(outFile,JSON.stringify({reader:a[0],trained:R.trained||null,pictures:{folder:path.basename(dir),n,sets:idx.sets,seed:idx.seed,role:idx.role},groups:T,at:new Date().toISOString(),seconds:Math.round((Date.now()-t0)/1000)},null,1));
