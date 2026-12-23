#!/usr/bin/env node
// store/icon.js - THE APP'S ICON AT EVERY SIZE THE STORES ASK FOR, drawn by script from the app's own icon. No package, no network.
// [WB5 and WB7, batch 18 #557, builder seat B16]
//
//   node store/icon.js write     draw every picture of the android/ and ios/ projects again
//   node store/icon.js check     change nothing; exit 1 and name each picture that is not what this script draws, or say that the app's icon has changed
//
// THE SOURCE IS icon-512.png at the root, the icon the app has. Its pawn is one simple shape (the chess pawn of the free font FreeSerif), so the shape is
// kept here as an outline and drawn sharp at any size, up to the 1024 Apple asks for, where enlarging 512 would blur. That it is the same icon is not a
// claim: every run draws it at 512 and compares it with icon-512.png point by point (sameIcon). A new icon-512.png makes that go red, and then the
// outline below is what has to change.
//
// THE SIZES come from: developer.android.com, Adaptive icons (layers 108 by 108, the picture at least 48 and at most 66 across, one flat layer for the
// icon in the phone's own colours); developer.android.com, Google Play icon design specifications (512 by 512, 32-bit PNG, full square, no rounding);
// Bubblewrap 1.28.1's own list, TwaGenerator.ts (launcher 48 to 192, start screen 300 to 1200); developer.apple.com, Human Interface Guidelines, App icons
// (1024 by 1024, square: the system cuts the corners). All read 23 Dec 2026.
'use strict';
const fs=require('fs'),path=require('path'),zlib=require('zlib');
const ROOT=path.resolve(__dirname,'..');

// ── THE SHAPE ──────────────────────────────────────────────────────────────────────────────────────────────────
// the pawn's outline, y upwards: [x, y, 1 = on the line / 0 = pulls the curve]. In icon-512.png it stands at x = 84 + 0.43x, y = 376 - 0.43y.
const PAWN=[[468,454,1],[537,425,0],[537,359,1],[537,328,0],[505,277,0],[481,269,1],[550,234,0],[614,134,0],[614,47,1],[614,12,0],[613,0,1],[186,0,1],[185,12,0],[185,47,1],[185,133,0],
  [250,235,0],[319,269,1],[294,277,0],[262,327,0],[262,359,1],[262,426,0],[331,454,1],[313,484,0],[313,511,1],[313,544,0],[365,588,0],[435,588,0],[485,544,0],[485,511,1],[485,482,0]];
const BOX={l:185,r:614,b:0,t:588};                                        // the box around it
const TOP=[111,181,255],BOTTOM=[43,111,230];                              // the blue behind it, at the top and at the bottom
const SHADE={x:6,y:9};                                                    // its hard black shadow, in points of the 512 icon
const in512=(p)=>[84+0.43*p[0],376-0.43*p[1]];
const hex=(c)=>'#'+c.map(v=>Math.round(v).toString(16).padStart(2,'0')).join('').toUpperCase();
const BLUE=hex(BOTTOM);

// the outline as the pieces of a path, through the map f: ['M',x,y] ['L',x,y] ['Q',cx,cy,x,y] ['Z']
function pieces(f){const n=PAWN.length,out=[['M',...f(PAWN[0])]];
  for(let i=1;i<=n;i++){const c=PAWN[i%n];if(c[2]){if(i<n)out.push(['L',...f(c)]);continue;}
    const e=PAWN[(i+1)%n],to=e[2]?e:[(c[0]+e[0])/2,(c[1]+e[1])/2];out.push(['Q',...f(c),...f(to)]);if(e[2])i++;}
  out.push(['Z']);return out;}
const num=(v)=>String(Math.round(v*100)/100);
const pathData=(ps)=>ps.map(p=>p[0]+p.slice(1).map(num).join(',')).join('');
// a path as short straight steps, one list of points for each closed line in it. Knows M L H V Q A(circles) Z, capital letters only.
function steps(d){const out=[];let cur=null,x=0,y=0;const t=(typeof d==='string'?[...d.matchAll(/([MLHVQAZ])([^MLHVQAZ]*)/g)].map(m=>[m[1],...(m[2].match(/-?\d*\.?\d+/g)||[]).map(Number)]):d);
  const go=(X,Y)=>{x=X;y=Y;cur.push([x,y]);};
  for(const p of t){const [k,...v]=p;
    if(k==='M'){cur=[];out.push(cur);go(v[0],v[1]);for(let i=2;i+1<v.length;i+=2)go(v[i],v[i+1]);}
    else if(k==='L')for(let i=0;i+1<v.length;i+=2)go(v[i],v[i+1]);
    else if(k==='H')go(v[0],y);else if(k==='V')go(x,v[0]);
    else if(k==='Q')for(let i=0;i+3<v.length;i+=4){const a=x,b=y;for(let s=1;s<=24;s++){const q=s/24,u=1-q;go(u*u*a+2*u*q*v[i]+q*q*v[i+2],u*u*b+2*u*q*v[i+1]+q*q*v[i+3]);}}
    else if(k==='A'){const [r,,,big,cw,X,Y]=v,a=x,b=y,dx=(a-X)/2,dy=(b-Y)/2,l=dx*dx+dy*dy,R=Math.max(r,Math.sqrt(l)),h=Math.sqrt(Math.max(0,R*R/l-1))*(big===cw?-1:1),cx=(a+X)/2+h*dy,cy=(b+Y)/2-h*dx;
      let s=Math.atan2(b-cy,a-cx),e=Math.atan2(Y-cy,X-cx);if(cw&&e<=s)e+=2*Math.PI;if(!cw&&e>=s)e-=2*Math.PI;for(let i=1;i<=48;i++){const q=s+(e-s)*i/48;go(cx+R*Math.cos(q),cy+R*Math.sin(q));}x=X;y=Y;}}
  return out;}
const mapped=(lines,k,x,y)=>lines.map(l=>l.map(p=>[p[0]*k+x,p[1]*k+y]));

// ── DRAWING ────────────────────────────────────────────────────────────────────────────────────────────────────
// how much of each point of a w by h picture lies inside the lines, 0 to 1: sixteen rows a point, exact along each row; a line inside a line is a hole
function cover(w,h,lines){const out=new Float64Array(w*h),N=16;
  for(let y=0;y<h;y++)for(let k=0;k<N;k++){const Y=y+(k+0.5)/N,xs=[];
    for(const l of lines)for(let i=0,n=l.length;i<n;i++){const p=l[i],q=l[(i+1)%n];if((p[1]<=Y)!==(q[1]<=Y))xs.push(p[0]+(Y-p[1])/(q[1]-p[1])*(q[0]-p[0]));}
    xs.sort((a,b)=>a-b);
    for(let i=0;i+1<xs.length;i+=2){const a=Math.max(0,xs[i]),b=Math.min(w,xs[i+1]);if(b<=a)continue;const i0=Math.floor(a),i1=Math.min(w-1,Math.ceil(b)-1);
      for(let x=i0;x<=i1;x++)out[y*w+x]+=(Math.min(x+1,b)-Math.max(x,a))/N;}}
  return out;}
// a picture: colours 0 to 255 and how solid each point is, 0 to 1
function canvas(w,h){const c=new Float64Array(w*h*3),a=new Float64Array(w*h);
  const pic={w,h,c,a,over(cov,colour){for(let i=0;i<w*h;i++){const s=cov?cov[i]:1;if(s<=0)continue;const col=typeof colour==='function'?colour(i%w,Math.floor(i/w)):colour,A=s+a[i]*(1-s);
      for(let k=0;k<3;k++)c[i*3+k]=(col[k]*s+c[i*3+k]*a[i]*(1-s))/A;a[i]=A;}return pic;}};return pic;}
const crcT=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;t[n]=c>>>0;}return t;})();
const crc=(b)=>{let c=0xffffffff;for(const v of b)c=crcT[(c^v)&255]^(c>>>8);return (c^0xffffffff)>>>0;};
// the picture as a PNG file: 32-bit (with how solid each point is), or 24-bit when solid is true (Apple takes no see-through icon)
function png(pic,solid){const n=solid?3:4,raw=Buffer.alloc((pic.w*n+1)*pic.h);
  for(let y=0;y<pic.h;y++){let o=y*(pic.w*n+1);raw[o++]=0;for(let x=0;x<pic.w;x++){const i=y*pic.w+x;for(let k=0;k<3;k++)raw[o++]=Math.max(0,Math.min(255,Math.round(pic.c[i*3+k])));if(!solid)raw[o++]=Math.round(pic.a[i]*255);}}
  const part=(t,d)=>{const b=Buffer.concat([Buffer.from(t,'latin1'),d]),l=Buffer.alloc(4),e=Buffer.alloc(4);l.writeUInt32BE(d.length);e.writeUInt32BE(crc(b));return Buffer.concat([l,b,e]);};
  const head=Buffer.alloc(13);head.writeUInt32BE(pic.w,0);head.writeUInt32BE(pic.h,4);head[8]=8;head[9]=solid?2:6;
  return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),part('IHDR',head),part('sRGB',Buffer.from([0])),part('IDAT',zlib.deflateSync(raw,{level:9})),part('IEND',Buffer.alloc(0))]);}
// a PNG file read back: 8 bits a colour, plain or with see-through, not interlaced (every picture here, and the app's own icons)
function readPng(buf){let p=8,w=0,h=0,type=0,bits=0,inter=0;const d=[];while(p<buf.length){const l=buf.readUInt32BE(p),t=buf.toString('latin1',p+4,p+8),b=buf.subarray(p+8,p+8+l);p+=12+l;
    if(t==='IHDR'){w=b.readUInt32BE(0);h=b.readUInt32BE(4);bits=b[8];type=b[9];inter=b[12];}else if(t==='IDAT')d.push(b);else if(t==='IEND')break;}
  const n={2:3,6:4}[type];if(!n||bits!==8||inter)throw new Error('a PNG of another kind (type '+type+', '+bits+' bits)');
  const raw=zlib.inflateSync(Buffer.concat(d)),L=w*n,px=Buffer.alloc(L*h);
  for(let y=0;y<h;y++){const f=raw[y*(L+1)];for(let i=0;i<L;i++){const v=raw[y*(L+1)+1+i],a=i>=n?px[y*L+i-n]:0,b=y?px[(y-1)*L+i]:0,c=i>=n&&y?px[(y-1)*L+i-n]:0;let g=0;
      if(f===1)g=a;else if(f===2)g=b;else if(f===3)g=(a+b)>>1;else if(f===4){const q=a+b-c,x=Math.abs(q-a),z=Math.abs(q-b),r=Math.abs(q-c);g=x<=z&&x<=r?a:z<=r?b:c;}px[y*L+i]=(v+g)&255;}}
  return {w,h,n,px};}

// ── THE PICTURES ───────────────────────────────────────────────────────────────────────────────────────────────
const ground=(size)=>(x,y)=>TOP.map((v,k)=>Math.floor(v+(BOTTOM[k]-v)*y/(size-1)));      // whole steps, as in the app's icon
// the app's icon at any size, as icon-512.png shows it: the blue, the black shadow, the white pawn
function icon(size){const k=size/512,l=steps(pieces(in512));return canvas(size,size).over(null,ground(size)).over(cover(size,size,mapped(l,k,SHADE.x*k,SHADE.y*k)),[0,0,0]).over(cover(size,size,mapped(l,k,0,0)),[255,255,255]);}
// a square with round corners, r of its side
const tile=(s,r,x,y)=>steps('M'+[x+r,y]+'H'+(x+s-r)+'A'+[r,r,0,0,1,x+s,y+r]+'V'+(y+s-r)+'A'+[r,r,0,0,1,x+s-r,y+s]+'H'+(x+r)+'A'+[r,r,0,0,1,x,y+s-r]+'V'+(y+r)+'A'+[r,r,0,0,1,x+r,y]+'Z');
// the start screen's picture: the icon with round corners, 128 of the 300 across, nothing around it (the project's own colour shows there)
function splash(size){const s=Math.round(size*128/300),o=Math.floor((size-s)/2),ic=icon(s),m=cover(s,s,tile(s,s*0.22,0,0)),p=canvas(size,size);
  for(let y=0;y<s;y++)for(let x=0;x<s;x++){const i=y*s+x,j=(y+o)*size+(x+o);p.a[j]=m[i];for(let k=0;k<3;k++)p.c[j*3+k]=ic.c[i*3+k];}return p;}

// ── ANDROID: the icon in layers, as drawings (the phone cuts its own shape out of the middle 72 of 108) ────────────────────
// the app's icon round its own middle, so large that the pawn is 48 tall: at least 48, and all of it inside the middle 66 that no phone cuts
const LAYER=108,K=0.19;
const inLayer=(p,dx,dy)=>{const [x,y]=in512(p);return [LAYER/2+(x+(dx||0)-256)*K,LAYER/2+(y+(dy||0)-256)*K];};
const XML='<?xml version="1.0" encoding="utf-8"?>\n<!-- Drawn by store/icon.js from the app\'s icon. Change it there, then: node store/icon.js write -->\n';
const vector=(size,inside,more)=>XML+'<vector xmlns:android="http://schemas.android.com/apk/res/android"'+(more||'')+'\n    android:width="'+size+'dp"\n    android:height="'+size+'dp"\n    android:viewportWidth="'+size+'"\n    android:viewportHeight="'+size+'">\n'+inside+'</vector>\n';
const fill=(colour,d,holes)=>'    <path\n        android:fillColor="'+colour+'"\n'+(holes?'        android:fillType="evenOdd"\n':'')+'        android:pathData="'+d+'" />\n';
const LAYERS={
  background:()=>vector(LAYER,'    <path android:pathData="M0,0H108V108H0Z">\n        <aapt:attr name="android:fillColor">\n            <gradient\n                android:type="linear"\n                android:startX="54"\n                android:startY="18"\n                android:endX="54"\n                android:endY="90"\n                android:startColor="'+hex(TOP)+'"\n                android:endColor="'+hex(BOTTOM)+'" />\n        </aapt:attr>\n    </path>\n','\n    xmlns:aapt="http://schemas.android.com/aapt"'),
  foreground:()=>vector(LAYER,fill('#000000',pathData(pieces(p=>inLayer(p,SHADE.x,SHADE.y))))+fill('#FFFFFF',pathData(pieces(p=>inLayer(p))))),
  monochrome:()=>vector(LAYER,fill('#FFFFFF',pathData(pieces(p=>inLayer(p)))))};
// the four entries he gets by holding the icon, on a 24 by 24 field; the same four as Home's tiles, in the order of twa-manifest.json
const GLYPHS={
  play:[pathData(pieces(p=>[12+(p[0]-(BOX.l+BOX.r)/2)*19/588,12-(p[1]-294)*19/588]))],
  puzzles:['M4,7H8.55A2.4,2.4,0,1,1,12.45,7H17V11.55A2.4,2.4,0,1,1,17,15.45V20H12.45A2.4,2.4,0,1,0,8.55,20H4V15.45A2.4,2.4,0,1,0,4,11.55Z'],
  review:['M3,10A7,7,0,0,1,17,10A7,7,0,0,1,3,10ZM5,10A5,5,0,0,1,15,10A5,5,0,0,1,5,10Z','M14.1,15.5L15.5,14.1L21.6,20.2L20.2,21.6Z'],
  discover:['M3,12A9,9,0,0,1,21,12A9,9,0,0,1,3,12ZM4.9,12A7.1,7.1,0,0,1,19.1,12A7.1,7.1,0,0,1,4.9,12Z','M16.8,7.2L13.7,13.7L7.2,16.8L10.3,10.3Z']};
const glyphXml=(k)=>vector(24,GLYPHS[k].map(d=>fill(BLUE,d,d.split('M').length>2)).join(''));
const glyphPng=(k,size)=>{const c=canvas(size,size),col=BOTTOM;for(const d of GLYPHS[k])c.over(cover(size,size,mapped(steps(d),size/24,0,0)),col);return c;};

// ── EVERY FILE THIS SCRIPT WRITES ──────────────────────────────────────────────────────────────────────────────
const A='android/app/src/main/res/',DENSITY=[['mdpi',1],['hdpi',1.5],['xhdpi',2],['xxhdpi',3],['xxxhdpi',4]];
const OUT=[
  ...DENSITY.map(([d,k])=>({file:A+'mipmap-'+d+'/ic_launcher.png',size:48*k,png:()=>icon(48*k)})),          // Android 7 only: later ones use the layers
  ...DENSITY.map(([d,k])=>({file:A+'drawable-'+d+'/splash.png',size:300*k,png:()=>splash(300*k)})),
  ...Object.keys(LAYERS).map(k=>({file:A+'drawable/ic_launcher_'+k+'.xml',text:LAYERS[k]})),
  ...Object.keys(GLYPHS).map((k,i)=>({file:A+'drawable/shortcut_'+i+'_monochrome.xml',text:()=>glyphXml(k)})),
  ...Object.keys(GLYPHS).map((k,i)=>({file:'android/shortcut-icons/'+k+'.png',size:192,png:()=>glyphPng(k,192)})),
  {file:'android/store_icon.png',size:512,png:()=>icon(512)},
  {file:'ios/App/App/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png',size:1024,solid:true,png:()=>icon(1024)}];     // one picture for every place; iOS cuts the corners

// is the outline above still the app's icon? Points that differ by more than 40 of 255 (the edges are smoothed another way) and the largest step where nothing is an edge
function sameIcon(){const a=readPng(fs.readFileSync(path.join(ROOT,'icon-512.png'))),b=icon(512);let far=0,most=0,sum=0;if(a.w!==512||a.h!==512)return {ok:false,why:'icon-512.png is '+a.w+' by '+a.h};
  for(let i=0;i<512*512;i++)for(let k=0;k<3;k++){const d=Math.abs(a.px[i*a.n+k]-Math.round(b.c[i*3+k]));sum+=d;most=Math.max(most,d);if(d>40)far++;}
  return {ok:far===0,far,most,mean:sum/(512*512*3),why:far+' points are not the same (the furthest by '+most+' of 255)'};}
// what each file should hold against what it holds: the picture point by point (a PNG packs differently on another version of Node), a drawing letter by letter
function compare(root){return OUT.map(o=>{let now=null;try{now=fs.readFileSync(path.join(root,o.file));}catch(e){return {file:o.file,ok:false,why:'is missing'};}
  if(o.text)return {file:o.file,ok:now.toString('utf8')===o.text(),why:'is not what store/icon.js draws'};
  try{const p=readPng(now),q=readPng(png(o.png(),o.solid));return {file:o.file,ok:p.w===o.size&&p.h===o.size&&p.n===q.n&&p.px.equals(q.px),why:p.w!==o.size?'is '+p.w+' by '+p.h+', not '+o.size:'is not what store/icon.js draws'};}catch(e){return {file:o.file,ok:false,why:e.message};}});}

module.exports={PAWN,BOX,TOP,BOTTOM,SHADE,BLUE,K,LAYER,GLYPHS,OUT,ROOT,in512,inLayer,hex,pieces,num,pathData,steps,mapped,cover,canvas,png,readPng,icon,splash,sameIcon,compare};
if(require.main===module){const cmd=process.argv[2];
  if(cmd!=='write'&&cmd!=='check'){console.error('usage: node store/icon.js write | check');process.exitCode=2;}
  else{const s=sameIcon();console.log(s.ok?'icon: the outline is the app\'s icon (the furthest point is '+s.most+' of 255 away, at an edge)':'ICON CHANGED: icon-512.png is not the icon these pictures are drawn from: '+s.why);if(!s.ok)process.exitCode=1;
    if(cmd==='write'&&s.ok){let n=0;for(const o of OUT){const f=path.join(ROOT,o.file),b=o.text?Buffer.from(o.text()):png(o.png(),o.solid);let old=null;try{old=fs.readFileSync(f);}catch(e){}
        if(old&&old.equals(b))continue;fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,b);n++;}console.log('icon: '+OUT.length+' pictures, '+n+' written');}
    else{const bad=compare(ROOT).filter(r=>!r.ok);for(const r of bad)console.log('NOT AS DRAWN: '+r.file+' '+r.why);if(bad.length)process.exitCode=1;else console.log('icon: '+OUT.length+' pictures are as drawn');}}}
