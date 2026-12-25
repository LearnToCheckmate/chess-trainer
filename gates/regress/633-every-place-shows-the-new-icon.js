'use strict';
// GEOMETRY: none for the pictures themselves, which are read as files, point by point; the last block opens the app once at his phone (kunal761, 375x761, R19) and lets the browser read them.
// INPUT SPACE [#555 B2, jobs/widen-the-input-space part 4a: every gate header states the input space it covers AND the part it never visits].
//   VISITS: every picture the app's page, its pages of text, its manifest and its worker name as the icon; the pictures of the Google Play project (the layers, the icon of Android 7, the start
//   screens, the four signs of a long press, the store's 512) and of the iPhone project (1024); the round, the soft square and the square cut; the source, his own file.
//   NEVER VISITS: an iPhone's Home Screen, an Android phone, the two stores; an icon that is already on a Home Screen (it stays the old one until it is taken off and added again: the phone's
//   rule); the front page, the picture of a shared link and the stores' banner (WB17's). The mark at the foot of a picture shared from a review is read by gate 584 (TC-RV80g).
// THE ENGINE BRANCH: nothing here asks an engine for anything.
// gates/regress/633-every-place-shows-the-new-icon.js - WB14. TC-WB14a..m, story US-R449.
//
// WHY [batch 18, jobs/the-new-icon-2026-12-23; question 305, his own picture of 23 Dec 2026]: the icon is his picture, an ivory elephant's head in front of a golden fort that is a rook, on red, and it is
// the icon everywhere. It was a white pawn on blue in thirty files, some named the same as the new ones, so a file's name says nothing: this gate reads the points. It reads them with a reader of its
// own and holds them against his picture, not against what store/icon.js says it drew.
//  TC-WB14a DENOMINATOR the source is his file point by point (1254 by 1254, the sum of its points), and (must not) nothing a phone loads names it: 2.7 MB.
//  TC-WB14b every place that names the icon shows his picture: the tab, the Home Screen of an iPhone and of an iPad, the manifest's four, the pages of text. Read by a list of every place, by area: the
//           mean colour of 144 squares of the picture against the same squares of his. The measure can say no: the old icon and his picture upside down are both far off.
//  TC-WB14c each is as large as the page and the manifest say, and is asked for by its own version (?v=, the first eight of its md5): under the old address a phone keeps the old picture.
//  TC-WB14d an alert carries it, and on Android its small sign: white on nothing, the piece's own outline.
//  TC-WB14e the Google Play project: the two layers together show his piece on its red; the icon of Android 7, the five start screens and the store's 512 show his picture.
//  TC-WB14f the iPhone project and Apple's store: one picture, 1024 by 1024, not see-through.
//  TC-WB14g the script makes every size again from the one file, and each is the same; and it says no where one is another.
//  TC-WB14h no phone cuts the piece: every point of it lies inside the round, the soft square and the square, in the layer and in the manifest's pair for such phones; and in an iPhone's round corners.
//  TC-WB14i nothing of the piece is lost where it was lifted off its red: ears, battlements, tusks, trunk and both ends of the foot are there, whole, in his colours; and (must not) no red is left on its edge.
//  TC-WB14j the one-colour kind is the outline of the piece, filled, one flat colour.
//  TC-WB14k what each weighs, in bytes, and what the install of the app waits for.
//  TC-WB14l (must not) nothing the old icon was is left: no picture of it, none of its blue, none of its lines.
//  TC-WB14m in the browser, on the app's own page: every picture the page and the manifest name comes, reads, and is as large as they say. Zero app errors.
// CT_G633_ONLY=node,screen runs one block. CT_G633_ROOT=<folder>: another tree for the node block (the controls).
const fs=require('fs'),path=require('path'),zlib=require('zlib'),crypto=require('crypto'),vm=require('vm');const L=require('../lib');
const ROOT=path.resolve(process.env.CT_G633_ROOT||L.ROOT),ONLY=(process.env.CT_G633_ONLY||'').split(',').filter(Boolean),want=(k)=>!ONLY.length||ONLY.includes(k);
const at=(f)=>path.join(ROOT,f),has=(f)=>fs.existsSync(at(f)),read=(f)=>{try{return fs.readFileSync(at(f),'utf8');}catch(e){return '';}},bytes=(f)=>{try{return fs.readFileSync(at(f));}catch(e){return null;}};
const md5=(b)=>crypto.createHash('md5').update(b).digest('hex'),r1=(v)=>Math.round(v*10)/10,some=(l,n)=>l.slice(0,n||4).join('; ')+(l.length>(n||4)?' and '+(l.length-(n||4))+' more':'')||'none';
const SOURCE='store/icon-source.png',POINTS='33d51922a3803c3d418afe13b4b74db4450d596508c5fe43878a78fa1338baf4',RES='android/app/src/main/res/',APPLE='ios/App/App/Assets.xcassets/AppIcon.appiconset/';
// THE OLD PICTURES, by their sums, as they stood in the tree before his came (dc4e4a17): none of them may be anywhere under any name
const OLD=('f84e43b732ec9fd359cf9779749a52dc b170ee27b4a3b8acd619e9db33ec3272 5a18f619c79d3a2e19228972f629041c 1bfbbd59f759d38e2a6c34e473c1ece8 df71f132175085891340654e0521a5b8 a447fb0508107ab0bea37178868541a2 76a929edf5d4ddbae6fa124c1e042601 '
  +'3175b9ffbfe579b7f77070b808618348 2c7c37a3e3226f4bc6a97ca6ecaafc06 a88f84862a41bf2e79d80d3d3e22c692 bf3c95656d8fdea20c90ba932ff79367 86db8d6c6078ff7921626589303b03cd 69fa56945fb387e7f1307848bb9a53bc 51f098b49fb1d703cdc16549ab2ff388 '
  +'0bcb1196bf7469c74f71021727b91770 98a4cdce8e4705610999e33d8f37a186 65843ca0bee0bfe53a15a09df74688be 0b1f7ce91fb08528483bff746eb6fa73 3fd48e3bc1618ab112c82f23ef79d9dc').split(' ');

// ── A PICTURE, READ BY A READER OF THIS GATE'S OWN: every point as red, green, blue and how solid it is ──
function pic(f){const b=Buffer.isBuffer(f)?f:bytes(f);if(!b||b.length<60)return null;let p=8,w=0,h=0,type=-1,pal=null,see=null;const d=[];
  while(p<b.length){const l=b.readUInt32BE(p),t=b.toString('latin1',p+4,p+8),c=b.subarray(p+8,p+8+l);p+=12+l;if(t==='IHDR'){w=c.readUInt32BE(0);h=c.readUInt32BE(4);type=c[9];if(c[8]!==8||c[12])return null;}else if(t==='PLTE')pal=c;else if(t==='tRNS')see=c;else if(t==='IDAT')d.push(c);}
  const n={2:3,3:1,6:4}[type];if(!n)return null;const s=zlib.inflateSync(Buffer.concat(d)),row=w*n,o=new Uint8Array(row*h);
  for(let y=0;y<h;y++){const kind=s[y*(row+1)];for(let i=0;i<row;i++){const left=i<n?0:o[y*row+i-n],up=y?o[(y-1)*row+i]:0,both=y&&i>=n?o[(y-1)*row+i-n]:0;let g=0;if(kind===1)g=left;else if(kind===2)g=up;else if(kind===3)g=Math.floor((left+up)/2);else if(kind===4){const e=left+up-both,A=Math.abs(e-left),B=Math.abs(e-up),C=Math.abs(e-both);g=A<=B&&A<=C?left:B<=C?up:both;}o[y*row+i]=s[y*(row+1)+1+i]+g;}}
  const px=new Uint8Array(w*h*4);for(let i=0;i<w*h;i++){if(type===3){const k=o[i];px[i*4]=pal[k*3];px[i*4+1]=pal[k*3+1];px[i*4+2]=pal[k*3+2];px[i*4+3]=see&&k<see.length?see[k]:255;}else{px[i*4]=o[i*n];px[i*4+1]=o[i*n+1];px[i*4+2]=o[i*n+2];px[i*4+3]=n===4?o[i*n+3]:255;}}
  return {w,h,type,px,size:b.length};}
const LUM=Float64Array.from({length:256},(_,v)=>{v/=255;return v<=0.04045?v/12.92:Math.pow((v+0.055)/1.055,2.4);}),back=(l)=>255*(l<=0.0031308?12.92*l:1.055*Math.pow(l,1/2.4)-0.055);
// the mean colour of G by G squares of the box (l, t, r, b) of a picture, mixed as light is, on a ground of its own where it is see-through
function squares(p,box,G,ground){const [l,t,r,b]=box,out=[];for(let j=0;j<G;j++)for(let i=0;i<G;i++){const x0=l+(r-l)*i/G,x1=l+(r-l)*(i+1)/G,y0=t+(b-t)*j/G,y1=t+(b-t)*(j+1)/G,s=[0,0,0];let m=0;
    for(let y=Math.max(0,Math.floor(y0));y<Math.min(p.h,Math.ceil(y1));y++){const fy=Math.min(y+1,y1)-Math.max(y,y0);if(fy<=0)continue;for(let x=Math.max(0,Math.floor(x0));x<Math.min(p.w,Math.ceil(x1));x++){const fx=Math.min(x+1,x1)-Math.max(x,x0);if(fx<=0)continue;const k=(y*p.w+x)*4,a=p.px[k+3]/255,g=a<1&&ground?ground(x,y):[0,0,0];
        for(let c=0;c<3;c++)s[c]+=fx*fy*LUM[Math.round(p.px[k+c]*a+g[c]*(1-a))];m+=fx*fy;}}
    out.push(s.map(v=>back(m?v/m:0)));}return out;}
const apart=(p,q)=>{let s=0;p.forEach((c,i)=>{for(let k=0;k<3;k++)s+=Math.abs(c[k]-q[i][k]);});return s/(p.length*3);};
const G=12,LIMIT=9;   // 144 squares; the most they may be apart on the mean, of 255. Measured: his picture at any size stands under 6, the old icon and his picture upside down over 30

// ── THE PIECE IN HIS PICTURE, by a rule of this gate's own: the red has no green in it (2 of 255; up to 22 in the glow between the battlements), stone and ivory have ──
const HIS=pic(SOURCE),INSIDE=HIS?(()=>{const m=new Uint8Array(HIS.w*HIS.h);for(let i=0;i<m.length;i++)m[i]=HIS.px[i*4+1]>26?1:0;return m;})():null;
function boxOf(w,h,on){let l=w,t=h,r=0,b=0;for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(on(y*w+x)){if(x<l)l=x;if(x>=r)r=x+1;if(y<t)t=y;b=y+1;}return [l,t,r,b];}
const BOX=HIS?boxOf(HIS.w,HIS.h,i=>INSIDE[i]):null;
// THE CUTS, in a square from -1 to 1. The soft square is the tighter of the two in use: its corner passes 10 of 100 in from the side. An iPhone's corners are round, 22.4 of 100
const SOFT=(()=>{const o=[],q=(a,b,c,d)=>{for(let i=0;i<40;i++){const t=i/40,u=1-t;o.push([0,1].map(k=>(u*u*u*a[k]+3*u*u*t*b[k]+3*u*t*t*c[k]+t*t*t*d[k])/50-1));}};q([50,0],[10,0],[0,10],[0,50]);q([0,50],[0,90],[10,100],[50,100]);q([50,100],[90,100],[100,90],[100,50]);q([100,50],[100,10],[90,0],[50,0]);return o;})();
const inside=(poly,x,y)=>{let c=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const a=poly[i],b=poly[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c;}return c;};
const corner=(r)=>(x,y)=>{const u=Math.max(0,Math.abs(x)-(1-r)),v=Math.max(0,Math.abs(y)-(1-r));return Math.abs(x)<=1&&Math.abs(y)<=1&&Math.hypot(u,v)<=r;};
const CUTS={round:(x,y)=>x*x+y*y<=1,'soft square':(x,y)=>inside(SOFT,x,y),square:corner(0.24),'an iPhone\'s':corner(0.448)};
// where the piece of his picture stands in another picture: told by the two boxes round it, so neither the script's own numbers nor its middle are asked for
const place=(b)=>{const kx=(b[2]-b[0])/(BOX[2]-BOX[0]),ky=(b[3]-b[1])/(BOX[3]-BOX[1]);return {k:(kx+ky)/2,even:Math.abs(kx/ky-1),x:(X)=>b[0]+(X-BOX[0])*kx,y:(Y)=>b[1]+(Y-BOX[1])*ky};};
const SPOTS=[['the left ear',172,520],['the right ear',1072,520],['the left ear\'s tip',372,778],['the right ear\'s tip',880,778],['battlement 1',352,122],['battlement 2',452,86],['battlement 3',632,72],['battlement 4',796,88],['battlement 5',884,112],
  ['the left tusk\'s end',466,856],['the right tusk\'s end',836,854],['the trunk\'s curl',848,960],['the foot\'s left end',252,1118],['the foot\'s right end',996,1118],['the foot\'s lowest stone',660,1156]];

const links=(h)=>[...h.replace(/<!--[\s\S]*?-->/g,'').matchAll(/<link\b[^>]*\brel="(icon|apple-touch-icon)"[^>]*>/g)].map(m=>({rel:m[1],href:(/\bhref="([^"]*)"/.exec(m[0])||[0,''])[1],size:+((/\bsizes="(\d+)x\1"/.exec(m[0])||[0,0])[1])}));
const bare=(u)=>u.replace(/^(\.\.?\/)+/,'').split('?')[0],version=(u)=>(/\?v=([0-9a-f]+)$/.exec(u)||[])[1]||'';

async function theFiles(){const P='node TC-WB14';
  const sum=HIS?crypto.createHash('sha256').update((()=>{const o=Buffer.alloc(HIS.w*HIS.h*3);for(let i=0;i<HIS.w*HIS.h;i++){o[i*3]=HIS.px[i*4];o[i*3+1]=HIS.px[i*4+1];o[i*3+2]=HIS.px[i*4+2];}return o;})()).digest('hex'):'none';
  const loads=['index.html','app.js','sw.js','lessons.js','manifest.webmanifest','support.html','privacy.html','terms.html','refund.html','delete-account.html','licenses.html','site/index.html','host/files.tsv'].filter(f=>has(f)),names=loads.filter(f=>/icon-source/.test(read(f)));
  L.say(!!HIS&&HIS.w===1254&&HIS.h===1254&&sum===POINTS&&loads.length>=12&&!names.length,P+'a DENOMINATOR '+SOURCE+' is his picture, '+(HIS?HIS.w+' by '+HIS.h+', '+HIS.size+' bytes':'not there')+', each point as in the file he sent'+(sum===POINTS?'':' - NO: '+sum.slice(0,16))+', and none of the '+loads.length+' files a phone loads names it'+(names.length?' - BUT: '+names.join(', '):''),{sum,names});
  if(!HIS)return;
  const his=squares(HIS,[0,0,HIS.w,HIS.h],G),like=(p,box)=>p?apart(squares(p,box||[0,0,p.w,p.h],G),his):999;
  // ── the places ──
  const page=links(read('index.html')),man=(()=>{try{return JSON.parse(read('manifest.webmanifest'));}catch(e){return {icons:[]};}})(),icons=man.icons.map(i=>({rel:'manifest '+i.purpose,href:i.src,size:+i.sizes.split('x')[0],kind:i.purpose}));
  const PAGES=['support.html','privacy.html','terms.html','refund.html','delete-account.html','licenses.html'],text=PAGES.concat(has('site/index.html')?['site/index.html']:[]).flatMap(f=>{const l=links(read(f));return l.length?l.map(x=>({rel:'the tab of '+f,href:x.href,size:x.size})):[{rel:'the tab of '+f,href:'(none)',size:0}];});
  const flat=page.map(x=>({rel:x.rel==='icon'?'the tab, '+x.size:'a Home Screen, '+x.size,href:x.href,size:x.size})).concat(icons.filter(x=>x.kind==='any'),text),off=[],seen=[];
  for(const x of flat){const p=pic(bare(x.href)),d=like(p);x.p=p;seen.push(d);if(!(d<=LIMIT))off.push(x.rel+' ('+x.href+') is '+(p?r1(d)+' apart':'not there'));}
  const up=(()=>{const q={w:HIS.w,h:HIS.h,px:new Uint8Array(HIS.px.length)};for(let y=0;y<HIS.h;y++)q.px.set(HIS.px.subarray(y*HIS.w*4,(y+1)*HIS.w*4),(HIS.h-1-y)*HIS.w*4);return q;})(),blue=(()=>{const q={w:64,h:64,px:new Uint8Array(64*64*4)};for(let y=0;y<64;y++)for(let x=0;x<64;x++){const w=Math.hypot(x-32,y-22)<9||(y>28&&y<50&&Math.abs(x-32)<4+(y-28)*0.45);q.px.set(w?[255,255,255,255]:[111-y,181-y,255-Math.round(y/3),255],(y*64+x)*4);}return q;})();
  const no=[like(up),like(blue)];
  L.say(page.length===6&&page.filter(x=>x.rel==='apple-touch-icon').map(x=>x.size).sort().join()==='152,167,180'&&page.filter(x=>x.rel==='icon').map(x=>x.size).sort((a,b)=>a-b).join()==='32,48,192'&&icons.filter(x=>x.kind==='any').map(x=>x.size).join()==='192,512'&&text.length>=7&&!off.length&&no.every(d=>d>LIMIT*2),
    P+'b each of the '+flat.length+' places that name the icon shows his picture: the tab at 32, 48 and 192, the Home Screen at 180, 167 and 152, the manifest at 192 and 512, the tab of '+text.length+' pages ('+(off.length?'NOT: '+some(off):'144 squares are '+r1(Math.min(...seen))+' to '+r1(Math.max(...seen))+' of 255 apart, at most '+LIMIT)+'; his picture upside down is '+r1(no[0])+' apart, a white pawn on blue '+r1(no[1])+')',off);
  const wrong=flat.concat(icons.filter(x=>x.kind==='maskable')).filter(x=>!/site\//.test(x.rel)).flatMap(x=>{const b=bytes(bare(x.href)),p=x.p||pic(bare(x.href));if(!b||!p)return [x.rel+' is not there'];const o=[];if(x.size&&(p.w!==x.size||p.h!==x.size))o.push(x.rel+' is '+p.w+' by '+p.h+', not '+x.size);if(p.type!==3)o.push(x.rel+' is not packed small');if(version(x.href)!==md5(b).slice(0,8))o.push(x.rel+' is asked for as '+(version(x.href)||'no version')+', and it is '+md5(b).slice(0,8));for(let i=3;i<p.px.length;i+=4)if(p.px[i]!==255){o.push(x.rel+' is see-through');break;}return o;});
  L.say(flat.length>=14&&!wrong.length,P+'c each is as large as the page and the manifest say, solid, and asked for by its own version'+(wrong.length?' - NOT: '+some(wrong)+' (node store/icon.js write)':''),wrong);
  // ── an alert: the worker itself, given a push ──
  let shown=[],err='';try{const on={},box={location:new URL('https://example.test/x/sw.js'),addEventListener:(t,f)=>{on[t]=f;},skipWaiting(){},clients:{claim(){}},registration:{showNotification:async(t,o)=>{shown.push(o);},getNotifications:async()=>[],pushManager:{getSubscription:async()=>null}}};
    const caches={open:async()=>({match:async()=>undefined,put:async()=>{}}),keys:async()=>[],match:async()=>undefined};vm.runInNewContext(read('sw.js'),{self:box,caches,fetch:async()=>{throw new TypeError('no network');},URL,Promise,Response,setTimeout,clearTimeout,console});
    for(const d of [{notification:{title:'Your move',body:'x'},data:{kind:'move',code:'A'}},{notification:{title:'Ready'},data:{kind:'review-ready',jobId:'1'}}]){const w=[];on.push({data:{json:()=>d},waitUntil:(p)=>w.push(p)});await Promise.all(w);}}catch(e){err=e.message;}
  const kept=(/const ASSETS = \[([^\]]*)\]/.exec(read('sw.js'))||[0,''])[1],al=shown.map(o=>[like(pic(bare(o.icon||''))),o.badge?bare(o.badge):'']),badge=pic(al.length?al[0][1]:'');let dots=0,tint=0,clear=0;if(badge)for(let i=0;i<badge.px.length;i+=4){if(badge.px[i+3]>0){dots++;if(badge.px[i]!==255||badge.px[i+1]!==255||badge.px[i+2]!==255)tint++;}else clear++;}
  L.say(!err&&al.length===2&&al.every(x=>x[0]<=LIMIT&&x[1]===al[0][1]&&kept.includes("'./"+x[1]+"'"))&&!!badge&&badge.w===96&&badge.h===96&&!tint&&dots>2500&&clear>2500,P+'d an alert and "Your review is ready" carry his picture ('+al.map(x=>r1(x[0])+' apart').join(', ')+') and the small sign '+(al.length?al[0][1]:'none')+', kept with the app: '+(badge?badge.w+' by '+badge.h+', '+dots+' white points on nothing'+(tint?', '+tint+' of them NOT WHITE':''):'no such picture')+(err?' - '+err:''),{al,err});
  // ── the Google Play project ──
  const DENS=[['mdpi',1],['hdpi',1.5],['xhdpi',2],['xxhdpi',3],['xxxhdpi',4]],bad=[],vec=read(RES+'drawable/ic_launcher_background.xml'),num=(k)=>+((new RegExp('android:'+k+'="([\\d.]+)"').exec(vec)||[0,NaN])[1]),stops=[...vec.matchAll(/android:color="#(\w{6})"\s+android:offset="([\d.]+)"/g)].map(m=>[+m[2],[0,2,4].map(i=>parseInt(m[1].slice(i,i+2),16))]);
  const glow=(w)=>(x,y)=>{const d=Math.min(1,Math.hypot((x+0.5)*108/w-num('centerX'),(y+0.5)*108/w-num('centerY'))/num('gradientRadius'));let i=1;while(i<stops.length-1&&stops[i][0]<d)i++;const [a,b]=[stops[i-1],stops[i]],t=(d-a[0])/(b[0]-a[0]);return a[1].map((v,k)=>v+(b[1][k]-v)*t);};
  const layerXml=read(RES+'mipmap-anydpi-v26/ic_launcher.xml'),near=(p)=>{let l=null;if(p)l=boxOf(p.w,p.h,i=>p.px[i*4+3]>127&&(p.px[i*4]>30||p.px[i*4+3]===255));return l;};let worst=0;
  for(const [d,k] of DENS){const p=pic(RES+'drawable-'+d+'/ic_launcher_foreground.png'),b=near(p);if(!p||p.w!==108*k||p.h!==108*k||stops.length<4){bad.push('the layer at '+d+' is '+(p?p.w+' by '+p.h:'not there'));continue;}const q=place(b),v=apart(squares(p,[q.x(0),q.y(0),q.x(HIS.w),q.y(HIS.h)],G,glow(p.w)),his);worst=Math.max(worst,v);if(!(v<=LIMIT)||q.even>0.02)bad.push('the layers at '+d+' are '+r1(v)+' apart, '+r1(q.even*100)+' percent out of shape');
    const old=pic(RES+'mipmap-'+d+'/ic_launcher.png'),e=like(old);if(!(old&&old.w===48*k&&e<=LIMIT))bad.push('Android 7\'s icon at '+d+(old?' is '+r1(e)+' apart':' is not there'));
    const s=pic(RES+'drawable-'+d+'/splash.png'),o=s?[(s.w-s.w*128/300)/2,(s.w-s.w*128/300)/2,(s.w+s.w*128/300)/2,(s.w+s.w*128/300)/2]:null,z=s?apart(squares(s,o,G,()=>[14,22,38]).filter((c,i)=>i%G>1&&i%G<G-2&&i>=2*G&&i<(G-2)*G),his.filter((c,i)=>i%G>1&&i%G<G-2&&i>=2*G&&i<(G-2)*G)):999;if(!(s&&s.w===300*k&&s.px[3]===0&&z<=LIMIT))bad.push('the start screen at '+d+(s?' is '+r1(z)+' apart':' is not there'));}
  const g512=pic('android/store_icon.png');if(!(g512&&g512.w===512&&g512.type===6&&like(g512)<=LIMIT))bad.push('the store\'s 512');
  L.say(/@drawable\/ic_launcher_background"[\s\S]*@drawable\/ic_launcher_foreground"[\s\S]*@drawable\/ic_launcher_monochrome"/.test(layerXml)&&!has(RES+'drawable/ic_launcher_foreground.xml')&&!bad.length,P+'e the Google Play project shows his picture in all five sizes: the piece on its red in two layers (at most '+r1(worst)+' apart), Android 7\'s icon, the start screens, and the store\'s 512'+(bad.length?' - NOT: '+some(bad):''),bad);
  const ap=pic(APPLE+'AppIcon-512@2x.png'),c=(()=>{try{return JSON.parse(read(APPLE+'Contents.json')).images;}catch(e){return [];}})();
  L.say(!!ap&&ap.w===1024&&ap.h===1024&&ap.type===2&&like(ap)<=LIMIT&&c.length===1&&c[0].filename==='AppIcon-512@2x.png'&&fs.readdirSync(at(APPLE)).length===2,P+'f the iPhone project and Apple\'s store have one picture, '+(ap?ap.w+' by '+ap.h+', three numbers a point (not see-through), '+r1(like(ap))+' apart':'and it is not there'),c);
  // ── made again ──
  {const I=require(at('store/icon.js')),T0=Date.now();let same=0,letter=0;const other=[];for(const o of I.OUT){const now=bytes(o.file);if(!now){other.push(o.file+' is missing');continue;}if(o.text){if(now.toString('utf8')===o.text()){same++;letter++;}else other.push(o.file);continue;}
      const made=I.png(o.pic(),o.kind),p=pic(made),q=pic(now);if(q&&p.w===q.w&&p.h===q.h&&p.type===q.type&&Buffer.from(p.px.buffer).equals(Buffer.from(q.px.buffer)))same++;else other.push(o.file);if(made.equals(now))letter++;}
    const tmp=fs.mkdtempSync(path.join(require('os').tmpdir(),'ct633-'));let caught=0;try{fs.copyFileSync(at('icon-48.png'),path.join(tmp,'icon-32.png'));fs.copyFileSync(at('icon-48.png'),path.join(tmp,'icon-48.png'));const r=I.compare(tmp,/^icon-(32|48)\.png$/);caught=r.length===2&&!r.find(x=>x.file==='icon-32.png').ok&&r.find(x=>x.file==='icon-48.png').ok?1:0;}finally{fs.rmSync(tmp,{recursive:true,force:true});}
    L.say(I.OUT.length>=30&&!other.length&&caught===1&&I.isHis().ok,P+'g the script makes all '+I.OUT.length+' files again from the one picture, each the same point by point'+(other.length?' - NOT: '+some(other)+' (node store/icon.js write)':'')+', and says no where a file is another size',other);
    L.note(P+'g '+letter+' of the '+I.OUT.length+' are the same byte for byte too (a picture packs differently on another version of Node); all of them made in '+r1((Date.now()-T0)/1000)+' s');}
  // ── the cuts, and what was lifted off the red ──
  const fg=pic(RES+'drawable-xxxhdpi/ic_launcher_foreground.png'),own=icons.filter(x=>x.kind==='maskable'),cutOff=[],reach=[];
  const tryCuts=(what,p,b,half,cuts)=>{if(!p||!b){cutOff.push(what+' is not there');return null;}const q=place(b),mid=p.w/2;let far=0;const out={};for(let Y=BOX[1];Y<BOX[3];Y+=2)for(let X=BOX[0];X<BOX[2];X+=2){if(!INSIDE[Y*HIS.w+X])continue;const x=(q.x(X+0.5)-mid)/half,y=(q.y(Y+0.5)-mid)/half;far=Math.max(far,Math.hypot(x,y));for(const k of cuts)if(!CUTS[k](x,y))out[k]=(out[k]||0)+1;}
    for(const k in out)cutOff.push(what+': '+k+' cuts '+out[k]*4+' points');reach.push(what+' reaches '+r1(far*100)+' of 100');return q;};
  const inRed=(p)=>p?boxOf(p.w,p.h,i=>p.px[i*4+1]>26):null,q=tryCuts('the layer',fg,near(fg),fg?fg.w/3:1,['round','soft square','square']);
  for(const x of own){const p=pic(bare(x.href));tryCuts('the manifest\'s '+x.size,p,inRed(p),p?p.w/2*0.8:1,['round']);}tryCuts('the icon whole',HIS,BOX,HIS.w/2,['an iPhone\'s']);
  const whole=(()=>{const n=cutOff.length;tryCuts('x',HIS,BOX,HIS.w/2,['round']);const s=cutOff.splice(n).length;reach.pop();return s;})();
  L.say(own.map(x=>x.size).join()==='192,512'&&!cutOff.length&&whole===1,P+'h no cut touches the piece: round, soft square and square in the layer, the circle of four fifths no phone cuts in the manifest\'s pair, an iPhone\'s corners in the whole picture ('+reach.join(', ')+(cutOff.length?' - BUT '+some(cutOff):'')+'); and the round cut of the whole picture would touch it, which is why the piece stands smaller there',cutOff);
  // every point well inside the piece is there and solid, in his colours; and the edge has no red of its own. The same look says no when an ear is gone and when the edge is red
  const lifted=(fg)=>{let n=0,gone=0,off=0,red=0,edge=0,all=0;const solid=(x,y)=>{for(const [a,b] of [[-9,0],[9,0],[0,-9],[0,9],[-6,-6],[6,6],[-6,6],[6,-6]]){const X=x+a,Y=y+b;if(X<0||Y<0||X>=HIS.w||Y>=HIS.h||!INSIDE[Y*HIS.w+X])return false;}return true;};
    const mean=(x,y)=>{const s=[0,0,0];let m=0;for(let v=-3;v<=3;v++)for(let u=-3;u<=3;u++){const k=((y+v)*HIS.w+x+u)*4;for(let c=0;c<3;c++)s[c]+=LUM[HIS.px[k+c]];m++;}return s.map(v=>back(v/m));},there=(X,Y)=>{const x=Math.floor(q.x(X+0.5)),y=Math.floor(q.y(Y+0.5)),k=(y*fg.w+x)*4;return {a:fg.px[k+3],c:[fg.px[k],fg.px[k+1],fg.px[k+2]]};};
    for(let Y=BOX[1]+9;Y<BOX[3]-9;Y+=5)for(let X=BOX[0]+9;X<BOX[2]-9;X+=5){if(!INSIDE[Y*HIS.w+X]||!solid(X,Y))continue;n++;const t=there(X,Y),h=mean(X,Y),d=Math.max(...h.map((v,c)=>Math.abs(v-t.c[c])));all+=d;if(t.a<250)gone++;if(d>70)off++;}   // his picture has so much grain that one point of the layer and the 49 of his it stands for differ by 18 on the mean
    for(let y=1;y<fg.h-1;y++)for(let x=1;x<fg.w-1;x++){const k=(y*fg.w+x)*4;if(fg.px[k+3]<60)continue;if(![-4,4,-fg.w*4,fg.w*4].some(d=>fg.px[k+d+3]<250)||fg.px[k]<60&&fg.px[k+3]<235)continue;edge++;if(fg.px[k]>90&&fg.px[k+1]<0.2*fg.px[k])red++;}
    const lost=SPOTS.filter(([w,X,Y])=>{const t=there(X,Y),h=mean(X,Y);return !INSIDE[Y*HIS.w+X]||t.a<250||Math.max(...h.map((v,c)=>Math.abs(v-t.c[c])))>75;}).map(s=>s[0]);
    return {n,gone,off,red,edge,lost,mean:all/n,ok:n>8000&&gone===0&&off<=n*0.04&&all/n<=30&&!lost.length&&edge>600&&red===0};};
  if(fg&&q){const a=lifted(fg),hurt=(how)=>{const px=fg.px.slice();for(let y=0;y<fg.h;y++)for(let x=0;x<fg.w;x++)how(px,(y*fg.w+x)*4,x,y);return lifted({w:fg.w,h:fg.h,px});};
    const ear=hurt((px,k,x)=>{if(x<q.x(200))px[k+3]=0;}),rim=hurt((px,k,x,y)=>{if(px[k+3]>=60&&px[k+3]<250&&px[k]>90&&y%3===0){px[k]=170;px[k+1]=4;px[k+2]=3;}});
    L.say(a.ok&&!ear.ok&&ear.gone>50&&ear.lost.includes('the left ear')&&!rim.ok&&rim.red>40,P+'i nothing of the piece is lost: '+a.n+' places inside it are solid ('+a.gone+' not) and '+(a.n-a.off)+' have his colour ('+r1(a.mean)+' of 255 off on the mean), among them both ears, the five battlements, the tusks, the trunk and both ends of the foot (missing: '+(a.lost.join(', ')||'none')+'); (must not) no red is left on its edge ('+a.red+' of '+a.edge+' points); the same look says no with the left ear\'s rim gone ('+ear.gone+' not solid, missing: '+(ear.lost.join(', ')||'none')+') and with red on the edge ('+rim.red+')',{a,ear,rim});}
  else L.say(false,P+'i the layer could not be read, so what was lifted off the red could not be looked at');
  // ── one colour ──
  {const mono=read(RES+'drawable/ic_launcher_monochrome.xml'),d=(/android:pathData="M([^"]*)Z"/.exec(mono)||[0,''])[1].split('L').map(s=>s.split(',').map(Number)),okPath=d.length>=60&&d.every(p=>p.length===2&&p.every(Number.isFinite)),paths=(mono.match(/<path/g)||[]).length,colours=[...new Set((mono.match(/android:fillColor="[^"]*"/g)||[]))];
    // his outline, by this gate's own rule: outside is what a square of 7 points can reach from the edge of the picture without touching stone or ivory, or a shade darker than any red of his (the
    // joints between the stones and the shade under the ears are the piece's; only under the foot the red itself is that dark)
    const N=HIS.w*HIS.h,shut=new Uint8Array(N),out=new Uint8Array(N),st=[],put=(i)=>{if(!out[i]&&!shut[i]){out[i]=1;st.push(i);}};{const a=new Uint8Array(N);for(let i=0;i<N;i++)a[i]=INSIDE[i]||(HIS.px[i*4]<42&&i<1010*HIS.w)?1:0;const wide=(m,step,len,rows)=>{const o=new Uint8Array(N);for(let r=0;r<rows;r++){const b=step===1?r*HIS.w:r;for(let q=0;q<len;q++)if(m[b+q*step])for(let d=Math.max(0,q-3);d<=Math.min(len-1,q+3);d++)o[b+d*step]=1;}return o;};shut.set(wide(wide(a,1,HIS.w,HIS.h),HIS.w,HIS.h,HIS.w));
      for(let x=0;x<HIS.w;x++){put(x);put(N-1-x);}for(let y=0;y<HIS.h;y++){put(y*HIS.w);put(y*HIS.w+HIS.w-1);}while(st.length){const i=st.pop(),x=i%HIS.w;if(x)put(i-1);if(x<HIS.w-1)put(i+1);if(i>=HIS.w)put(i-HIS.w);if(i<N-HIS.w)put(i+HIS.w);}const back3=wide(wide(out,1,HIS.w,HIS.h),HIS.w,HIS.h,HIS.w);for(let i=0;i<N;i++)out[i]=back3[i]&&!INSIDE[i]?1:0;}
    const share=(poly,p)=>{let both=0,any=0;for(let Y=0;Y<HIS.h;Y+=4)for(let X=0;X<HIS.w;X+=4){const a=!out[Y*HIS.w+X],b=poly?inside(poly,p.x(X+0.5),p.y(Y+0.5)):p.on(X,Y);if(a&&b)both++;if(a||b)any++;}return both/any;};
    let line=0,sign=0;if(okPath){const xs=d.map(p=>p[0]),ys=d.map(p=>p[1]);line=share(d,place([Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys)]));}
    if(badge){const b=boxOf(badge.w,badge.h,i=>badge.px[i*4+3]>127),z=place(b);sign=share(null,{on:(X,Y)=>{const x=Math.floor(z.x(X+0.5)),y=Math.floor(z.y(Y+0.5));return x>=0&&y>=0&&x<badge.w&&y<badge.h&&badge.px[(y*badge.w+x)*4+3]>127;}});}
    L.say(okPath&&paths===1&&colours.length===1&&line>=0.97&&sign>=0.93&&d.every(p=>Math.hypot(p[0]-54,p[1]-54)<=33),P+'j the one-colour kind is the outline of the piece, filled in one colour: the layer\'s '+d.length+' points cover it to '+r1(line*100)+' of 100 and lie inside the circle no phone cuts, the alert\'s sign to '+r1(sign*100),{paths,colours});}
  // ── weights ──
  {const most={'icon-32.png':2500,'icon-48.png':4000,'icon-192.png':32000,'icon-512.png':200000,'icon-maskable-192.png':24000,'icon-maskable-512.png':150000,'apple-touch-icon.png':28000,'apple-touch-icon-167.png':25000,'apple-touch-icon-152.png':21000,'badge-96.png':1500},w=Object.keys(most).map(f=>[f,bytes(f)?bytes(f).length:1e9]),fat=w.filter(([f,n])=>n>most[f]).map(([f,n])=>f+' '+n+', over '+most[f]);
    const first=[...kept.matchAll(/'\.\/([\w-]+\.png)'/g)].map(m=>m[1]),load=first.reduce((s,f)=>s+(bytes(f)?bytes(f).length:1e9),0);
    L.say(!fat.length&&first.length>0&&load<=34000,P+'k each weighs little enough, in bytes: '+w.map(([f,n])=>f.replace('.png','')+' '+n).join(', ')+(fat.length?' - TOO MUCH: '+some(fat):'')+'; the install of the app waits for '+first.join(' and ')+', '+load+' together',fat);}
  // ── the old one ──
  {const walk=(d)=>has(d)?fs.readdirSync(at(d),{withFileTypes:true}).flatMap(e=>e.name==='node_modules'||e.name==='www'||e.name==='pictures'?[]:e.isDirectory()?walk(d+'/'+e.name):[d+'/'+e.name]):[],files=fs.readdirSync(ROOT).filter(f=>/\.(png|html|js|webmanifest)$/.test(f)&&f!=='app.js').concat(walk('android'),walk('ios'),walk('store'),walk('host')),pngs=files.filter(f=>/\.png$/.test(f));
    const is=[];for(const f of pngs){const b=bytes(f);if(OLD.includes(md5(b))){is.push(f+' is the old picture');continue;}if(f==='og-card.png'||f===SOURCE)continue;const p=pic(b);if(!p){is.push(f+' cannot be read');continue;}let n=0,blue=0;for(let i=0;i<p.px.length;i+=4){if(p.px[i+3]<128)continue;n++;if(p.px[i+2]>p.px[i]+60&&p.px[i+2]>p.px[i+1]+20)blue++;}if(blue>n*0.02)is.push(f+' is '+Math.round(blue/n*100)+' percent blue');}
    const lines=files.filter(f=>/\.(xml|js|json|html|webmanifest|yml|tpl)$/.test(f)).filter(f=>/#(6FB5FF|2B6FE6)\b|FreeSerif|468,454,1|sameIcon/i.test(read(f)));
    L.say(pngs.length>=30&&files.length>=80&&!is.length&&!lines.length,P+'l (must not) nothing of the old icon is left in '+pngs.length+' pictures and '+(files.length-pngs.length)+' files of the app and its two store projects: not the picture, not its blue, not the lines it was drawn by'+(is.length||lines.length?' - LEFT: '+some(is.concat(lines)):''),is.concat(lines));}
}

async function onAPage(){const b=await L.launch({geo:'kunal761',store:{ct_pool:'3'},name:'g633'});await b.open();
  const r=await b.page.evaluate(async()=>{const o=[],look=async(what,href,size)=>{const i=new Image();i.src=new URL(href,location.href).href;let ok=true;try{await i.decode();}catch(e){ok=false;}const q={what,href,size,w:i.naturalWidth,h:i.naturalHeight,ok,c:null};
      if(ok){const c=document.createElement('canvas');c.width=c.height=12;const g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(i,0,0,12,12);const d=g.getImageData(0,0,12,12).data;q.c=[(6*12+6)*4,(1*12+1)*4].map(k=>[d[k],d[k+1],d[k+2]]);}o.push(q);};
    for(const l of document.querySelectorAll('link[rel="icon"],link[rel="apple-touch-icon"]'))await look(l.rel,l.getAttribute('href'),parseInt(l.getAttribute('sizes')));
    const m=await(await fetch(document.querySelector('link[rel=manifest]').href)).json();for(const i of m.icons)await look('manifest '+i.purpose,i.src,parseInt(i.sizes));return o;});
  // the middle of the picture is ivory or gold, its corner red: whoever reads it
  const no=r.filter(x=>!x.ok||x.w!==x.size||x.h!==x.size||!x.c||!(x.c[0][0]>110&&x.c[0][1]>70)||!(x.c[1][0]>50&&x.c[1][1]<25&&x.c[1][2]<25)).map(x=>x.what+' '+x.size+(x.ok?' came as '+x.w+' by '+x.h+', '+JSON.stringify(x.c):' does not come'));
  L.say(r.length===10&&!no.length,'TC-WB14m on the app\'s page the browser reads each of the '+r.length+' pictures the page and the manifest name, as large as they say, ivory and gold on red'+(no.length?' - NOT: '+some(no):''),no);
  L.say(b.errs.length===0,'TC-WB14m zero app errors',b.errs.slice(0,3));await b.close();}

L.run(async()=>{if(ONLY.length)L.note('CT_G633_ONLY='+ONLY.join(',')+': a part, never the suite');if(want('node'))await theFiles();if(want('screen'))await onAPage();},'633-every-place-shows-the-new-icon');
