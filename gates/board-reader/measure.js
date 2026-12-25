// gates/board-reader/measure.js - SC5 (batch 18, B18). COUNTS WHAT THE SHIPPED READER GETS RIGHT, square by square, on pictures it never saw.
//   node gates/board-reader/measure.js <reader file> <pictures folder>[,<another>] [--out figures.json] [--finder-only] [--worst N] [--part i/n] [--join a.json,b.json] [--beside c.json,d.json]
//   node gates/board-reader/measure.js <reader file> <pictures folder>[,<another>] --cannot --out d.json      pictures of boards it cannot read yet (real ones), no truth needed
// <reader file> is board-reader-1.js (or gates/board-reader/reader.src.js for the finder alone: it has no weights). <pictures folder> is
// what `python3 -I gates/board-reader/make.py test <work> <folder> <n> <seed> <role>` wrote: raw grey pictures and index.json with each
// picture's kind, set, true corners and true squares. NOTHING HERE DRAWS A PICTURE OR KNOWS A PIECE SET: the reader is run as the app
// runs it (find, then read) and its answers are held against the truth.
// WHAT IS COUNTED, for every kind (shot, photo, print) and every set:
//   percent   squares right AS A PLAYER GETS THEM: inside the finder's own frame where that lies on the board; where it does not (not found, or a
//             corner more than 2.5 hundredths of the board's side off, which the screen shows him) inside a frame set by a rough finger - every
//             corner off by chance, up to 2 hundredths each way.
//   alone     the same squares as the network names them one by one, before the board is read as a whole
//   no drag   squares right from the finder's own guess and nothing else (a picture whose board it did not find counts all 64 as wrong)
//   needs a drag   how often that guess is not on the board
//   marked    of the squares that are wrong, how many are marked on Check the board (less sure than 0.9), and how many are marked in all
//   side      which side is at the bottom: told right, told wrong, asked
//   refused   pictures the app would say it cannot read (chess.jsx scanPoor: the pieces, one with another, less sure than SCAN_KNOWN); known: the least
//             and the most of that number over the pictures. --cannot counts that number alone, on real boards: there every picture should be refused.
// --part i/n reads every n-th picture from the i-th on, so that a long count fits the short line; --join puts such parts together. --beside takes what other counts wrote (the sets that were
// never trained on but looked at while tuning, the app's Classic among them; the real pictures of real-pictures.json, where '?' is a square nobody can tell; the boards it cannot read) into the
// record on lines of their own: they are not counted in the bar.
'use strict';
const fs=require('fs'),path=require('path'),crypto=require('crypto');
const a=process.argv.slice(2);const opt=(n,d)=>{const i=a.indexOf(n);return i>=0?a[i+1]:d;};
if(a.length<2){console.error('usage: node gates/board-reader/measure.js <reader file> <pictures folder> [--out file] [--finder-only] [--worst N] [--part i/n] [--join a,b]');process.exit(2);}
const R=require(path.resolve(a[0]));const dirs=a[1].split(',').map(d=>path.resolve(d)),dir=dirs[0];const finderOnly=a.includes('--finder-only'),outFile=opt('--out',null),worstN=+opt('--worst',0),[pi,pn]=opt('--part','0/1').split('/').map(Number),join=opt('--join',''),beside=opt('--beside',null);
const app=fs.readFileSync(path.join(__dirname,'..','..','chess.jsx'),'utf8');const num=(n)=>+((new RegExp('\\b'+n+'=([\\d.]+)')).exec(app)||[])[1];const SURE=num('SCAN_SURE')||0.9,KNOWN=num('SCAN_KNOWN')||0.74,TURNED=num('SCAN_TURNED')||0.75,MEN=num('SCAN_MEN')||3;   // the app's own numbers
const grey=(f)=>{const buf=fs.readFileSync(f),w=buf.readUInt32LE(0),h=buf.readUInt32LE(4),g=new Float32Array(w*h);for(let i=0;i<g.length;i++)g[i]=buf[8+i];return {g,w,h};};const md5=()=>crypto.createHash('md5').update(fs.readFileSync(a[0])).digest('hex');
if(a.includes('--cannot')){const o={cannot:true,what:'pictures of boards the reader cannot read yet: how sure it is, one with another, of the pieces it names there, as the picture lies and, mostTurned, in the surest of the three other ways the app tries (chess.jsx scanFindRead); the app says that it cannot read them (scanPoor)',reader:{md5:md5()},pictures:{n:0,folders:[]},each:[],turned:[]};
  for(const d of dirs){const list=fs.readdirSync(d).filter(f=>f.endsWith('.gray')).sort();o.pictures.n+=list.length;o.pictures.folders.push({name:path.basename(d),n:list.length});
    for(const f of list){const {g,w,h}=grey(path.join(d,f)),c=R.find(g,w,h).corners;const v=[0,1,2,3].map(k=>{const r=R.read(g,w,h,c.slice(k).concat(c.slice(0,k)));let n=0,s=0;for(let i=0;i<64;i++)if(r.grid[i]){n++;s+=r.top[i];}return n<MEN?0:s/n;});o.each.push(+v[0].toFixed(4));o.turned.push(+Math.max(v[1],v[2],v[3]).toFixed(4));}}
  console.log(o.pictures.n+' pictures it cannot read ('+o.pictures.folders.map(x=>x.name+' '+x.n).join(', ')+'): the pieces named with '+Math.min(...o.each)+' to '+Math.max(...o.each)+'; under the app\'s bound of '+KNOWN+': '+o.each.filter(v=>!(v>=KNOWN)).length+'; turned '+Math.min(...o.turned)+' to '+Math.max(...o.turned)+', under its bound of '+TURNED+': '+o.turned.filter(v=>!(v>=TURNED)).length);
  if(outFile)fs.writeFileSync(outFile,JSON.stringify(o)+'\n');process.exit(0);}
const all=dirs.map(d=>Object.assign(JSON.parse(fs.readFileSync(path.join(d,'index.json'),'utf8')),{dir:d}));for(const x of all)for(const p of x.pictures)p.dir=x.dir;
const idx={sets:[...new Set(all.flatMap(x=>x.sets))],role:all.map(x=>x.role).join(','),seed:all.map(x=>x.seed).join(','),pictures:all.flatMap(x=>x.pictures)};const C=R.CLASSES;
const F0={pics:0,sq:0,right:0,alone:0,noDrag:0,drag:0,notFound:0,boards:0,wrong:0,caught:0,marked:0,sideRight:0,sideWrong:0,sideAsk:0,refused:0,ms:0};const LOW={leastKnown:1,mostKnown:0};
let T={};const bump=(k,f,v)=>{const o=T[k]||(T[k]=Object.assign({},F0,LOW,{each:[]}));o[f]+=v;};const know=(k,list)=>{T[k].each.push(...list);};const worst=[];let n=0;const t0=Date.now();
let sd=20261224;const rnd=()=>{sd=(sd*1103515245+12345)&0x7fffffff;return sd/0x7fffffff;};
if(join){for(const f of join.split(',')){const j=JSON.parse(fs.readFileSync(f,'utf8'));n+=j.pictures.n;for(const k in j.groups){for(const x in F0)bump(k,x,j.groups[k][x]);know(k,j.groups[k].each);}}}
else idx.pictures.forEach((p,at)=>{const u=[0,0,0,0,0,0,0,0].map(rnd);if(at%pn!==pi)return;
  const {g,w,h}=grey(path.join(p.dir,p.name+'.gray'));
  const keys=['all','kind:'+p.kind,'set:'+p.set,p.kind+'/'+p.set];const side=Math.hypot(p.corners[1][0]-p.corners[0][0],p.corners[1][1]-p.corners[0][1]);
  const F=R.find(g,w,h);let off=1;if(F.found){off=0;for(let k=0;k<4;k++)off=Math.max(off,Math.hypot(F.corners[k][0]-p.corners[k][0],F.corners[k][1]-p.corners[k][1])/side);}
  const drag=!F.found||off>0.025;const truth=p.truth.split('').map(ch=>ch==='.'?0:ch==='?'?null:C.indexOf(ch)),can=truth.filter(v=>v!==null).length;for(const k of keys){bump(k,'pics',1);bump(k,'sq',can);bump(k,'drag',drag?1:0);bump(k,'notFound',F.found?0:1);}n++;
  if(finderOnly){if(worstN)worst.push({name:p.name,set:p.set,found:F.found,off:+off.toFixed(4),count:F.count||0,score:+(F.score||0).toFixed(2),why:F.why||'',bad:drag?1:0});return;}
  const rough=p.corners.map((c,i)=>[c[0]+(u[2*i]*2-1)*0.02*side,c[1]+(u[2*i+1]*2-1)*0.02*side]);
  const r=R.read(g,w,h,drag?rough:F.corners);let ok=0,al=0,wr=0,ca=0,mk=0,men=0,sum=0;for(let i=0;i<64;i++){if(r.grid[i]){men++;sum+=r.top[i];}if(truth[i]===null)continue;const good=r.grid[i]===truth[i],m=!(r.sure[i]>=SURE);if(good)ok++;else{wr++;if(m)ca++;}if(m)mk++;if(r.raw[i]===truth[i])al++;}const known=men?sum/men:0;
  let nd=drag?0:ok;if(drag&&F.found){const e=R.read(g,w,h,F.corners);for(let i=0;i<64;i++)if(e.grid[i]===truth[i])nd++;}
  const s=R.side(r.grid).down,want=p.flip?'b':'w';
  for(const k of keys){bump(k,'right',ok);bump(k,'alone',al);bump(k,'noDrag',nd);bump(k,'boards',ok===can?1:0);bump(k,'wrong',wr);bump(k,'caught',ca);bump(k,'marked',mk);know(k,[men<MEN?0:+known.toFixed(4)]);bump(k,'ms',r.ms);bump(k,s===null?'sideAsk':(s===want?'sideRight':'sideWrong'),1);}
  if(worstN)worst.push({name:p.name,set:p.set,bad:can-ok,alone:can-al,known:+known.toFixed(3),drag,read:r.grid.map(v=>v?C[v]:'.').join(''),truth:p.truth});});
const pc=(x,y)=>y?Math.round(10000*x/y)/100:null;for(const k in T){const o=T[k];o.percent=finderOnly?null:pc(o.right,o.sq);if(o.each.length){o.leastKnown=Math.min(...o.each);o.mostKnown=Math.max(...o.each);o.refused=o.each.filter(v=>!(v>=KNOWN)).length;}if(!a.includes('--part'))delete o.each;}   // a part keeps every picture's own number, so that the app's bound may be set after the count; the whole keeps the least, the most and how many
const rows=Object.keys(T).sort((x,y)=>(x==='all'?-1:y==='all'?1:(y.startsWith('kind:')-x.startsWith('kind:'))||(y.startsWith('set:')-x.startsWith('set:'))||x.localeCompare(y)));const s2=v=>v==null?'-':v.toFixed(2);
console.log('reader: '+path.basename(a[0])+(R.trained?'  round '+R.trained.round+', '+R.trained.sets.length+' sets, '+R.trained.weights+' weights':'  (no weights)')+'   '+n+' pictures of '+dirs.map(d=>path.basename(d)).join(' and ')+' (sets: '+idx.sets.join(', ')+'; seed '+idx.seed+')');
console.log(['group'.padEnd(26),'pics'.padStart(5),'percent'.padStart(8),'alone'.padStart(7),'no drag'.padStart(8),'drags'.padStart(6),'whole'.padStart(6),'wrong/marked/marks'.padStart(19),'side r/w/ask'.padStart(13),'refused'.padStart(8),'known'.padStart(12),'ms'.padStart(5)].join(' '));
for(const k of rows){const o=T[k];console.log([k.padEnd(26),String(o.pics).padStart(5),s2(o.percent).padStart(8),(finderOnly?'-':s2(pc(o.alone,o.sq))).padStart(7),(finderOnly?'-':s2(pc(o.noDrag,o.sq))).padStart(8),String(o.drag).padStart(6),String(o.boards).padStart(6),(o.wrong+'/'+o.caught+'/'+o.marked).padStart(19),(o.sideRight+'/'+o.sideWrong+'/'+o.sideAsk).padStart(13),String(o.refused).padStart(8),(finderOnly?'-':o.leastKnown.toFixed(2)+'..'+o.mostKnown.toFixed(2)).padStart(12),String(Math.round(o.ms/Math.max(1,o.pics))).padStart(5)].join(' '));}
if(worstN){worst.sort((x,y)=>y.bad-x.bad||(y.off||0)-(x.off||0));for(const v of worst.slice(0,worstN))console.log('  '+JSON.stringify(v));}
if(outFile){const text=fs.readFileSync(a[0]);const prev=T;fs.writeFileSync(outFile,JSON.stringify({what:'gates/board-reader/measure.js: squares the reader gets right on pictures of sets it was never trained on; percent is as a player gets them (see the head of measure.js)',
  reader:{file:path.basename(a[0]),md5:md5(),bytes:text.length,round:R.trained&&R.trained.round,weights:R.trained&&R.trained.weights},pictures:{n,sets:idx.sets,role:idx.role,seed:idx.seed,made:'make.py test'},groups:prev,...(beside?Object.assign({},...beside.split(',').map(f=>JSON.parse(fs.readFileSync(f,'utf8'))).map(b=>b.cannot?{cannot:{what:b.what,reader:b.reader.md5,pictures:b.pictures,leastKnown:Math.min(...b.each),mostKnown:Math.max(...b.each),bound:KNOWN,mostTurned:Math.max(...b.turned),boundTurned:TURNED,refused:b.each.filter((v,i)=>!(b.turned[i]>v?b.turned[i]>=TURNED:v>=KNOWN)).length}}:b.pictures.role==='real'?{real:{what:'pictures nobody drew for this: real screenshots and photos of screens (real-pictures.json); not counted in the bar',reader:b.reader.md5,pictures:b.pictures,groups:b.groups}}:{beside:{what:'sets never trained on but looked at while tuning: not counted in the bar',reader:b.reader.md5,pictures:b.pictures,groups:b.groups}})):{}),at:new Date().toISOString(),seconds:Math.round((Date.now()-t0)/1000)},null,1)+'\n');}
