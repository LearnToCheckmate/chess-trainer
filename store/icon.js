#!/usr/bin/env node
// store/icon.js - THE APP'S ICON, EVERY SIZE OF IT, MADE BY SCRIPT FROM HIS OWN PICTURE. No package, no network.
// [WB14, batch 18 #557, seat B54; jobs/the-new-icon-2026-12-23; story US-R449, gate 633. Before it, WB5 and WB7 drew the old icon here, a pawn.]
//
//   node store/icon.js write     make every picture again, and write the names index.html, the manifest and the pages ask for them by
//   node store/icon.js check     change nothing; exit 1 and name each picture that is not what this script makes from the source
//
// THE SOURCE IS store/icon-source.png: the picture he made himself (question 305, 23 Dec 2026), an ivory elephant's head in front of a golden fort that is a rook, on red.
// It is his file point by point, 1254 by 1254, only packed again without loss (HIS below says how that is known). It weighs 2.7 MB, so nothing
// a player loads names it; everything he sees is made from it here. A new picture: put it in its place, write its three numbers under HIS, `write`, look at all of them, commit.
// THE ELEPHANT IS NEVER DRAWN AGAIN OR CHANGED (his job, WB14). A size is his picture made smaller, and where a phone cuts its own shape out of the icon, the piece itself is lifted off
// its red and stands a little smaller on a plain red with the same glow.
// AN ICON THAT IS ALREADY ON A HOME SCREEN CHANGES ONLY WHEN IT IS TAKEN OFF AND ADDED AGAIN. That is the phone's rule, not ours.
//
// WHY THE ADDRESSES HAVE ?v= BEHIND THEM: the app's own worker keeps a picture for good on a phone that has the app (sw.js), and a phone keeps the picture of a Home Screen icon by its
// address. So a new picture under the old address would go on being the old one. The first eight of the file's md5 stand behind its name, and `write` puts them there.
//
// THE SIZES come from: developer.apple.com, Safari Web Content Guide, Configuring Web Applications (180 for an iPhone, 152 and 167 for an iPad; read 24 Dec 2026) and Human Interface
// Guidelines, App icons (1024 by 1024 for the store, square, not see-through: the system cuts the corners); web.dev, Adaptive icon support with maskable icons (a circle of 40 percent of the
// width round the middle is never cut) and MDN, Notification: badge (96 by 96, only its clearness counts), both read through a web search on 24 Dec 2026, their own pages could not be opened
// from here; developer.android.com, Adaptive icons (layers 108 by 108, the middle 72 is seen, the middle 66 no phone cuts, one flat layer for the icon in the phone's own colours) and Google
// Play icon design specifications (512 by 512, 32-bit PNG, full square); Bubblewrap 1.28.1's own list, TwaGenerator.ts (launcher 48 to 192, start screen 300 to 1200). Those three and Apple's
// guidelines were read on 23 Dec 2026 for WB5 and WB7.
'use strict';
const fs=require('fs'),path=require('path'),zlib=require('zlib'),crypto=require('crypto');
const ROOT=path.resolve(__dirname,'..'),SOURCE='store/icon-source.png';
// his file as it came, and the points in it: the source is his picture as long as its own points have this sum
const HIS={size:1254,file:'9e187558cf083bc1dc2fc6176e6252de7494f727b7c570100d885fa72246d4f6',points:'33d51922a3803c3d418afe13b4b74db4450d596508c5fe43878a78fa1338baf4'};
const once=(f)=>{let v,done=false;return ()=>{if(!done){v=f();done=true;}return v;};};
const md5=(b)=>crypto.createHash('md5').update(b).digest('hex'),sha=(b)=>crypto.createHash('sha256').update(b).digest('hex');
const hex=(c)=>'#'+c.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('').toUpperCase();

// ── A PNG FILE, READ AND WRITTEN ───────────────────────────────────────────────────────────────────────────────
const crcT=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;t[n]=c>>>0;}return t;})();
const crc=(b)=>{let c=0xffffffff;for(const v of b)c=crcT[(c^v)&255]^(c>>>8);return (c^0xffffffff)>>>0;};
// 8 bits a colour, plain or with see-through, or up to 256 colours by number; not interlaced (every picture here). n: the numbers a point has, 3 or 4; type: the file's own kind
function readPng(buf){let p=8,w=0,h=0,type=0,bits=0,inter=0,pal=null,clear=null;const d=[];while(p<buf.length){const l=buf.readUInt32BE(p),t=buf.toString('latin1',p+4,p+8),b=buf.subarray(p+8,p+8+l);p+=12+l;
    if(t==='IHDR'){w=b.readUInt32BE(0);h=b.readUInt32BE(4);bits=b[8];type=b[9];inter=b[12];}else if(t==='PLTE')pal=b;else if(t==='tRNS')clear=b;else if(t==='IDAT')d.push(b);else if(t==='IEND')break;}
  const n={2:3,3:1,6:4}[type];if(!n||bits!==8||inter||(type===3&&!pal))throw new Error('a PNG of another kind (type '+type+', '+bits+' bits)');
  const raw=zlib.inflateSync(Buffer.concat(d)),L=w*n,px=Buffer.alloc(L*h);
  for(let y=0;y<h;y++){const f=raw[y*(L+1)],o=y*L,s=y*(L+1)+1;for(let i=0;i<L;i++){const a=i>=n?px[o+i-n]:0,b=y?px[o+i-L]:0,c=i>=n&&y?px[o+i-L-n]:0;let g=0;
      if(f===1)g=a;else if(f===2)g=b;else if(f===3)g=(a+b)>>1;else if(f===4){const q=a+b-c,x=Math.abs(q-a),z=Math.abs(q-b),r=Math.abs(q-c);g=x<=z&&x<=r?a:z<=r?b:c;}px[o+i]=raw[s+i]+g;}}
  if(type!==3)return {w,h,n,px,type};
  const m=clear?4:3,out=Buffer.alloc(w*h*m);for(let i=0;i<w*h;i++){const k=px[i];for(let j=0;j<3;j++)out[i*m+j]=pal[k*3+j];if(m===4)out[i*m+3]=k<clear.length?clear[k]:255;}
  return {w,h,n:m,px:out,type};}
// the rows of a picture packed as small as this machine packs them: each row takes the filter that leaves the least, or no filter at all
function packed(px,w,h,n){const L=w*n,tries=[null,'sum'];let best=null;
  for(const how of tries){const out=Buffer.alloc((L+1)*h);
    for(let y=0;y<h;y++){let row=null,least=Infinity;for(let f=0;f<(how?5:1);f++){const t=Buffer.alloc(L);let s=0;for(let i=0;i<L;i++){const a=i>=n?px[y*L+i-n]:0,b=y?px[(y-1)*L+i]:0,c=i>=n&&y?px[(y-1)*L+i-n]:0;let g=0;
          if(f===1)g=a;else if(f===2)g=b;else if(f===3)g=(a+b)>>1;else if(f===4){const q=a+b-c,u=Math.abs(q-a),v=Math.abs(q-b),z=Math.abs(q-c);g=u<=v&&u<=z?a:v<=z?b:c;}
          const v=(px[y*L+i]-g)&255;t[i]=v;s+=v<128?v:256-v;}
        if(s<least){least=s;row=[f,t];}}
      out[y*(L+1)]=row[0];row[1].copy(out,y*(L+1)+1);}
    const d=zlib.deflateSync(out,{level:9,memLevel:9});if(!best||d.length<best.length)best=d;}
  return best;}
const part=(t,d)=>{const b=Buffer.concat([Buffer.from(t,'latin1'),d]),l=Buffer.alloc(4),e=Buffer.alloc(4);l.writeUInt32BE(d.length);e.writeUInt32BE(crc(b));return Buffer.concat([l,b,e]);};
const file=(w,h,type,parts)=>{const head=Buffer.alloc(13);head.writeUInt32BE(w,0);head.writeUInt32BE(h,4);head[8]=8;head[9]=type;return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),part('IHDR',head),part('sRGB',Buffer.from([0])),...parts,part('IEND',Buffer.alloc(0))]);};
// a picture as the points of a file: 'solid' three numbers a point (Apple takes no see-through icon), 'few' up to 256 colours by number (what a player loads), else four numbers a point
function points(pic,kind){const n=pic.w*pic.h,b=(v)=>Math.max(0,Math.min(255,Math.round(v)));
  if(kind==='few')return few(pic);
  const m=kind==='solid'?3:4,px=Buffer.alloc(n*m);for(let i=0;i<n;i++){for(let k=0;k<3;k++)px[i*m+k]=pic.a[i]>0?b(pic.c[i*3+k]):0;if(m===4)px[i*4+3]=b(pic.a[i]*255);}return {w:pic.w,h:pic.h,n:m,px};}
function png(pic,kind){const p=points(pic,kind===true?'solid':kind);
  if(p.pal)return file(p.w,p.h,3,[part('PLTE',p.pal)].concat(p.clear?[part('tRNS',p.clear)]:[],[part('IDAT',packed(p.at,p.w,p.h,1))]));
  return file(p.w,p.h,p.n===3?2:6,[part('IDAT',packed(p.px,p.w,p.h,p.n))]);}

// ── FEWER COLOURS: a picture of 256 colours weighs about half ──────────────────────────────────────────────────
// The colours are the picture's own middles: its points are cut into boxes along their longest side, and the middles then moved to where their points are, eight times over. The eye sees
// a step in light sooner than one in colour, so the light counts for more. No spreading of the error: his picture has so much grain that no step shows, and the grain of it would weigh.
function few(pic){const n=pic.w*pic.h,see=pic.a.some(v=>v<0.998),D=see?4:3,c=new Uint8Array(n*4);
  for(let i=0;i<n;i++){const a=Math.max(0,Math.min(255,Math.round(pic.a[i]*255)));for(let k=0;k<3;k++)c[i*4+k]=a?Math.max(0,Math.min(255,Math.round(pic.c[i*3+k]))):0;c[i*4+3]=a;}
  const bins=new Map();for(let i=0;i<n;i++){const r=c[i*4],g=c[i*4+1],b=c[i*4+2],a=c[i*4+3],key=((a>>3)<<18)|((r>>2)<<12)|((g>>2)<<6)|(b>>2);let q=bins.get(key);if(!q){q=[0,0,0,0,0];bins.set(key,q);}q[0]+=r;q[1]+=g;q[2]+=b;q[3]+=a;q[4]++;}
  // light and two colours, weighed as the eye does; the see-through as a fourth. A point that is hardly there hardly counts
  const N=bins.size,X=new Float64Array(N*4),W=new Float64Array(N);let j=0;const to=(r,g,b,a,o)=>{const y=0.299*r+0.587*g+0.114*b,q=a/255;X[o]=y*q;X[o+1]=(b-y)*0.42*q;X[o+2]=(r-y)*0.55*q;X[o+3]=a*0.8;};
  for(const q of bins.values()){to(q[0]/q[4],q[1]/q[4],q[2]/q[4],q[3]/q[4],j*4);W[j++]=q[4];}
  const spread=(l)=>{const s=[0,0,0,0],m=[0,0,0,0];let w=0;for(const i of l){w+=W[i];for(let k=0;k<4;k++)m[k]+=X[i*4+k]*W[i];}for(let k=0;k<4;k++)m[k]/=w;for(const i of l)for(let k=0;k<4;k++){const d=X[i*4+k]-m[k];s[k]+=d*d*W[i];}
    let k=0;for(let q=1;q<4;q++)if(s[q]>s[k])k=q;return {l,k,s:s[0]+s[1]+s[2]+s[3],m,w};};
  let boxes=[spread([...Array(N).keys()])];const most=Math.min(256,N);
  while(boxes.length<most){let b=0;for(let i=1;i<boxes.length;i++)if(boxes[i].s>boxes[b].s)b=i;const x=boxes[b];if(x.l.length<2||x.s<=0)break;const left=[],right=[];for(const i of x.l)(X[i*4+x.k]<=x.m[x.k]?left:right).push(i);if(!left.length||!right.length)break;boxes[b]=spread(left);boxes.push(spread(right));}
  const K=boxes.length,M=new Float64Array(K*4);boxes.forEach((b,i)=>{for(let k=0;k<4;k++)M[i*4+k]=b.m[k];});
  const nearest=(x0,x1,x2,x3)=>{let at=0,least=Infinity;for(let k=0,o=0;k<K;k++,o+=4){const d0=x0-M[o];let d=d0*d0;if(d>=least)continue;const d1=x1-M[o+1],d2=x2-M[o+2],d3=x3-M[o+3];d+=d1*d1+d2*d2+d3*d3;if(d<least){least=d;at=k;}}return at;};
  for(let t=0;t<8;t++){const S=new Float64Array(K*5);for(let i=0;i<N;i++){const k=nearest(X[i*4],X[i*4+1],X[i*4+2],X[i*4+3]);for(let q=0;q<4;q++)S[k*5+q]+=X[i*4+q]*W[i];S[k*5+4]+=W[i];}for(let k=0;k<K;k++)if(S[k*5+4])for(let q=0;q<4;q++)M[k*4+q]=S[k*5+q]/S[k*5+4];}
  const col=[];for(let k=0;k<K;k++){const see1=M[k*4+3]/0.8,a=Math.max(0,Math.min(255,Math.round(see1))),q=a?255/see1:0,y=M[k*4]*q,b=M[k*4+1]*q/0.42+y,r=M[k*4+2]*q/0.55+y,g=(y-0.299*r-0.114*b)/0.587,v=(z)=>Math.max(0,Math.min(255,Math.round(z)));col.push({k,c:a?[v(r),v(g),v(b)]:[0,0,0],a});}
  // the see-through colours first (a file names the clearness of its first colours only), then from dark to light
  col.sort((p,q)=>(p.a<255?0:1)-(q.a<255?0:1)||(p.a<255||q.a<255?p.a-q.a:0)||(p.c[0]+2*p.c[1]+p.c[2])-(q.c[0]+2*q.c[1]+q.c[2])||p.k-q.k);const place=new Uint8Array(K);col.forEach((q,i)=>{place[q.k]=i;});
  const at=Buffer.alloc(n),known=new Map(),t=new Float64Array(4);
  for(let i=0;i<n;i++){const r=c[i*4],g=c[i*4+1],b=c[i*4+2],a=c[i*4+3],key=a*16777216+r*65536+g*256+b;let k=known.get(key);if(k===undefined){const y=0.299*r+0.587*g+0.114*b,q=a/255;t[0]=y*q;t[1]=(b-y)*0.42*q;t[2]=(r-y)*0.55*q;t[3]=a*0.8;k=place[nearest(t[0],t[1],t[2],t[3])];known.set(key,k);}at[i]=k;}
  const pal=Buffer.alloc(K*3),clear=[];col.forEach((q,i)=>{pal[i*3]=q.c[0];pal[i*3+1]=q.c[1];pal[i*3+2]=q.c[2];if(q.a<255)clear.push(q.a);});
  const px=Buffer.alloc(n*D);for(let i=0;i<n;i++){const q=col[at[i]];for(let k=0;k<3;k++)px[i*D+k]=q.c[k];if(D===4)px[i*4+3]=q.a;}
  return {w:pic.w,h:pic.h,n:clear.length?4:3,px:clear.length||D===3?px:(()=>{const o=Buffer.alloc(n*3);for(let i=0;i<n;i++)for(let k=0;k<3;k++)o[i*3+k]=px[i*4+k];return o;})(),pal,clear:clear.length?Buffer.from(clear):null,at};}

// ── DRAWING: lines and shapes ──────────────────────────────────────────────────────────────────────────────────
const num=(v)=>String(Math.round(v*100)/100);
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
      for(let k=0;k<3;k++)c[i*3+k]=(col[k]*s+c[i*3+k]*a[i]*(1-s))/A;a[i]=A;}return pic;},
    lay(top){return pic.over(top.a,(x,y)=>{const i=(y*w+x)*3;return [top.c[i],top.c[i+1],top.c[i+2]];});}};return pic;}
// a square with round corners, r of its side
const tile=(s,r,x,y)=>steps('M'+[x+r,y]+'H'+(x+s-r)+'A'+[r,r,0,0,1,x+s,y+r]+'V'+(y+s-r)+'A'+[r,r,0,0,1,x+s-r,y+s]+'H'+(x+r)+'A'+[r,r,0,0,1,x,y+s-r]+'V'+(y+r)+'A'+[r,r,0,0,1,x+r,y]+'Z');

// ── HIS PICTURE, AND HOW IT IS MADE SMALLER ────────────────────────────────────────────────────────────────────
const his=once(()=>{const p=readPng(fs.readFileSync(path.join(ROOT,SOURCE)));if(p.n!==3)throw new Error(SOURCE+' has see-through in it');return p;});
// is the source his picture? By the sum of its points, so packing it again changes nothing
const isHis=()=>{const p=his();return {ok:p.w===HIS.size&&p.h===HIS.size&&sha(p.px)===HIS.points,why:p.w+' by '+p.h+', and its points have the sum '+sha(p.px).slice(0,16)+', not '+HIS.points.slice(0,16)};};
// Sizes are mixed as light is, not as the numbers in a file are: half of white and half of black is 188 there, not 128. Mixed as numbers, his gold and his ivory come out too dark.
const LIGHT=Float32Array.from({length:256},(_,v)=>{v/=255;return v<=0.04045?v/12.92:Math.pow((v+0.055)/1.055,2.4);}),asByte=(l)=>255*(l<=0.0031308?12.92*l:1.055*Math.pow(l,1/2.4)-0.055);
// a picture of w by h points, ch numbers each, put into W by H so that its point (x, y) lands at (ox + k x, oy + k y). Each new point is the mean of exactly the part of the old picture it covers
function shrink(src,w,h,ch,W,H,k,ox,oy){
  const parts=(n,N,o)=>Array.from({length:N},(_,t)=>{const a=(t-o)/k,b=(t+1-o)/k,i0=Math.max(0,Math.floor(a)),i1=Math.min(n-1,Math.ceil(b)-1),l=[];for(let i=i0;i<=i1;i++){const s=(Math.min(i+1,b)-Math.max(i,a))*k;if(s>0)l.push([i,s]);}return l;});
  const X=parts(w,W,ox),Y=parts(h,H,oy),mid=new Float32Array(W*h*ch),out=new Float32Array(W*H*ch);
  for(let x=0;x<W;x++)for(const [i,s] of X[x])for(let y=0,a=x*ch,b=i*ch;y<h;y++,a+=W*ch,b+=w*ch)for(let c=0;c<ch;c++)mid[a+c]+=src[b+c]*s;
  for(let y=0;y<H;y++)for(const [i,s] of Y[y])for(let q=0,a=y*W*ch,b=i*W*ch,e=W*ch;q<e;q++)out[a+q]+=mid[b+q]*s;
  return out;}
// a little sharper: what a point differs from the eight round it, once more and by how much
function sharper(pic,much){const {w,h,c}=pic,o=Float64Array.from(c),at=(x,y,k)=>o[(Math.max(0,Math.min(h-1,y))*w+Math.max(0,Math.min(w-1,x)))*3+k];
  for(let y=0;y<h;y++)for(let x=0;x<w;x++)for(let k=0;k<3;k++){const m=(4*at(x,y,k)+2*(at(x-1,y,k)+at(x+1,y,k)+at(x,y-1,k)+at(x,y+1,k))+at(x-1,y-1,k)+at(x+1,y-1,k)+at(x-1,y+1,k)+at(x+1,y+1,k))/16;c[(y*w+x)*3+k]=Math.max(0,Math.min(255,at(x,y,k)+much*(at(x,y,k)-m)));}
  return pic;}
const inLight=once(()=>{const p=his();return Float32Array.from(p.px,v=>LIGHT[v]);});
// HOW MUCH SHARPER, by size: a picture made ten times smaller goes soft, and his is full of fine lines
const SHARP=(size)=>size<=64?0.6:size<=200?0.4:size<=600?0.25:0.15;
// the icon as he made it, the whole square, at any size
function icon(size){const p=his(),pic=canvas(size,size),l=shrink(inLight(),p.w,p.h,3,size,size,size/p.w,0,0);for(let i=0;i<l.length;i++)pic.c[i]=asByte(l[i]);pic.a.fill(1);return sharper(pic,SHARP(size));}

// ── THE PIECE, LIFTED OFF ITS RED ──────────────────────────────────────────────────────────────────────────────
// The red has hardly any green or blue in it (2 of 255), and every colour of the piece has: ivory, gold, brown, and even the shade between its stones. So the ground is what is red and
// can be reached from the edge of the picture. Three things need care, and each was looked at eight times enlarged on white, on black and on green (24 Dec 2026):
//   the dark joints between the stones are as dark as the shade under the foot, so the ground would run into them: where it is narrower than ten points AND dark, it is the piece;
//   a point on the edge is half stone and half red: how much of each is worked out from the red beside it and the stone's own colours a little further in, and the red part is left out;
//   where stone and shade are equally dark no colour can part them: there the line itself decides, half a point to either side.
const piece=once(()=>{const {w,h,px}=his(),n=w*h,red=(i)=>px[i*3+1]<=0.12*px[i*3]+5&&px[i*3+2]<=0.1*px[i*3]+6;
  const reach=(ok)=>{const out=new Uint8Array(n),st=new Int32Array(n);let k=0;const put=(i)=>{if(!out[i]&&ok(i)){out[i]=1;st[k++]=i;}};for(let x=0;x<w;x++){put(x);put(n-1-x);}for(let y=0;y<h;y++){put(y*w);put(y*w+w-1);}
    while(k){const i=st[--k],x=i%w;if(x)put(i-1);if(x<w-1)put(i+1);if(i>=w)put(i-w);if(i<n-w)put(i+w);}return out;};
  // how far each point is from the nearest one that is marked, squared; exact
  const far=(mark)=>{const d=new Float64Array(n),f=new Float64Array(w),v=new Int32Array(w),z=new Float64Array(w+1);
    for(let x=0;x<w;x++){let c=1e4;for(let y=0;y<h;y++){c=mark[y*w+x]?0:c+1;d[y*w+x]=c;}c=1e4;for(let y=h-1;y>=0;y--){c=mark[y*w+x]?0:c+1;if(c<d[y*w+x])d[y*w+x]=c;}}
    for(let y=0;y<h;y++){const o=y*w;for(let x=0;x<w;x++)f[x]=d[o+x]*d[o+x];let k=0;v[0]=0;z[0]=-1e9;z[1]=1e9;
      for(let q=1;q<w;q++){let s=((f[q]+q*q)-(f[v[k]]+v[k]*v[k]))/(2*q-2*v[k]);while(k>0&&s<=z[k]){k--;s=((f[q]+q*q)-(f[v[k]]+v[k]*v[k]))/(2*q-2*v[k]);}if(s<=z[k]){v[k]=q;}else{k++;v[k]=q;z[k]=s;}z[k+1]=1e9;}
      k=0;for(let q=0;q<w;q++){while(z[k+1]<q)k++;d[o+q]=(q-v[k])*(q-v[k])+f[v[k]];}}
    return d;};
  const wide=(m,r)=>{const d=far(Uint8Array.from(m,v=>v?0:1)),mid=far(Uint8Array.from(m,(v,i)=>v&&d[i]>r*r?1:0));return (i)=>mid[i]<=r*r;};   // the part of m that a disc of r fits into
  const lit=(m,i)=>{const x=i%w,y=(i/w)|0;let s=0,g=0,k=0;for(let v=Math.max(0,y-1);v<=Math.min(h-1,y+1);v++)for(let u=Math.max(0,x-1);u<=Math.min(w-1,x+1);u++)if(m[v*w+u]){s+=px[(v*w+u)*3];g+=px[(v*w+u)*3+1];k++;}return s>=62*k||(s>=42*k&&g<=0.06*s+0.8*k);};   // red it can be told by, or dark and yet with no green at all
  const open=reach(red),roomy=wide(open,5),some=reach(i=>open[i]&&(roomy(i)||lit(open,i))),room2=wide(some,1.5),ground=reach(i=>some[i]&&room2(i)),mine=Uint8Array.from(ground,v=>v?0:1);
  const toPiece=far(mine),toGround=far(ground),a=new Float32Array(n),c=new Float32Array(n*3);
  for(let i=0;i<n;i++)if(mine[i]){a[i]=1;for(let k=0;k<3;k++)c[i*3+k]=px[i*3+k];}
  for(let i=0;i<n;i++){if(mine[i]?toGround[i]>6.3:toPiece[i]>4.1)continue;const x=i%w,y=(i/w)|0,r=px[i*3],g=px[i*3+1],b=px[i*3+2];
    let G=[0,0,0],m=0;for(let q=7;q<=19&&m<6;q+=4){G=[0,0,0];m=0;for(let v=Math.max(0,y-q);v<=Math.min(h-1,y+q);v++)for(let u=Math.max(0,x-q);u<=Math.min(w-1,x+q);u++){const j=v*w+u;if(ground[j]&&toPiece[j]>=6.2&&toPiece[j]<=64){for(let k=0;k<3;k++)G[k]+=px[j*3+k];m++;}}}
    G=m?G.map(v=>v/m):[150,2,2];
    let least=Infinity,A=mine[i],F=[r,g,b];   // the stone's colour and the share of it that together come nearest to this point
    for(let v=Math.max(0,y-6);v<=Math.min(h-1,y+6);v++)for(let u=Math.max(0,x-6);u<=Math.min(w-1,x+6);u++){const j=v*w+u;if(!mine[j]||toGround[j]<6.3||toGround[j]>50)continue;
      const e0=px[j*3]-G[0],e1=px[j*3+1]-G[1],e2=px[j*3+2]-G[2],l=e0*e0+e1*e1+e2*e2;if(l<900)continue;const t=Math.max(0,Math.min(1,((r-G[0])*e0+(g-G[1])*e1+(b-G[2])*e2)/l));
      const q0=r-G[0]-t*e0,q1=g-G[1]-t*e1,q2=b-G[2]-t*e2,s=q0*q0+q1*q1+q2*q2+6*((u-x)*(u-x)+(v-y)*(v-y));if(s<least){least=s;A=t;F=[px[j*3],px[j*3+1],px[j*3+2]];}}
    const apart=Math.sqrt((F[0]-G[0])**2+(F[1]-G[1])**2+(F[2]-G[2])**2),sure=least===Infinity?0:Math.max(0,Math.min(1,(apart-50)/90)),line=Math.max(0,Math.min(1,0.5+(mine[i]?Math.sqrt(toGround[i])-0.5:0.5-Math.sqrt(toPiece[i]))/1.6));
    if(!mine[i])A=Math.min(A,0.55,Math.max(0,(g-G[1]-6)/Math.max(30,F[1]-G[1])));       // on the red's side there is no more stone than there is green
    else A=Math.max(A,0.35,Math.min(1,(G[0]-r)/(0.22*G[0]+4)));                          // darker than the red beside it: a dark line of the stone's own
    A=sure*A+(1-sure)*line;a[i]=A=A<0.06?0:A>0.94?1:A;const own=(A>=0.97||(mine[i]&&sure<0.5))&&(r<80||g>=0.27*r);for(let k=0;k<3;k++)c[i*3+k]=own?px[i*3+k]:F[k];}
  // the red's shine in the piece's dark corners: there is less green beside the red than stone ever has, so it is brown there as well
  for(let i=0;i<n;i++)if(a[i]>0&&(open[i]||(c[i*3]<80&&toGround[i]<=900))){c[i*3+1]=Math.max(c[i*3+1],0.34*c[i*3]);c[i*3+2]=Math.max(c[i*3+2],0.06*c[i*3]);}
  const l=new Float32Array(n*4);for(let i=0;i<n;i++)if(a[i]>0){for(let k=0;k<3;k++)l[i*4+k]=LIGHT[Math.round(c[i*3+k])]*a[i];l[i*4+3]=a[i];}
  // the box round it, and the smallest circle that holds all of it: a round mask is measured against that
  const rim=[];let box=null;for(let y=0;y<h;y++){let x0=-1,x1=-1;for(let x=0;x<w;x++)if(a[y*w+x]>0.02){if(x0<0)x0=x;x1=x;}if(x0<0)continue;rim.push([x0,y],[x1+1,y],[x0,y+1],[x1+1,y+1]);box=box?{l:Math.min(box.l,x0),t:box.t,r:Math.max(box.r,x1+1),b:y+1}:{l:x0,t:y,r:x1+1,b:y+1};}
  return {w,h,a,l,ground,toPiece,box,circle:round(rim)};});
// the smallest circle round some points: it goes through two of them or through three
function round(all){const P=all.slice().sort((p,q)=>p[0]-q[0]||p[1]-q[1]),turn=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]),half=(l)=>{const o=[];for(const p of l){while(o.length>1&&turn(o[o.length-2],o[o.length-1],p)<=0)o.pop();o.push(p);}o.pop();return o;};
  const H=half(P).concat(half(P.slice().reverse())),holds=(c)=>H.every(p=>Math.hypot(p[0]-c.x,p[1]-c.y)<=c.r+1e-6);let best=null;const take=(c)=>{if((!best||c.r<best.r)&&holds(c))best=c;};
  for(let i=0;i<H.length;i++)for(let j=i+1;j<H.length;j++){const p=H[i],q=H[j];take({x:(p[0]+q[0])/2,y:(p[1]+q[1])/2,r:Math.hypot(p[0]-q[0],p[1]-q[1])/2});
    for(let m=j+1;m<H.length;m++){const s=H[m],d=2*(p[0]*(q[1]-s[1])+q[0]*(s[1]-p[1])+s[0]*(p[1]-q[1]));if(Math.abs(d)<1e-9)continue;const A=p[0]*p[0]+p[1]*p[1],B=q[0]*q[0]+q[1]*q[1],C=s[0]*s[0]+s[1]*s[1],x=(A*(q[1]-s[1])+B*(s[1]-p[1])+C*(p[1]-q[1]))/d,y=(A*(s[0]-q[0])+B*(p[0]-s[0])+C*(q[0]-p[0]))/d,r=Math.hypot(p[0]-x,p[1]-y);if(!best||r<best.r)take({x,y,r});}}
  return best;}

// ── THE RED BEHIND IT ──────────────────────────────────────────────────────────────────────────────────────────
// the same glow, without the grain: light behind the piece, dark at the edge. Read off his picture in rings round the middle of the light (which lies at 580, 500 of his 1254: the place where
// the rings are most alike), leaving out the shade of the foot. Inside the first ring he has the piece, so there it goes on as it came
const GLOW={x:580,y:500,step:110};
const glow=once(()=>{const {w,h,px}=his(),q=piece(),S=[],N=[],inShade=(x,y)=>y>1000&&x>150&&x<1110;
  for(let y=0;y<h;y+=3)for(let x=0;x<w;x+=3){const i=y*w+x;if(!q.ground[i]||q.toPiece[i]<100||inShade(x,y))continue;const d=Math.hypot(x-GLOW.x,y-GLOW.y)/GLOW.step,k=Math.round(d);S[k]=S[k]||[0,0,0];for(let j=0;j<3;j++)S[k][j]+=px[i*3+j];N[k]=(N[k]||0)+1;}
  const m=[];for(let k=0;k<S.length;k++)if(S[k]&&N[k]>=300)m[k]=S[k].map(v=>v/N[k]);let first=m.findIndex(Boolean);const last=m.length-1;
  for(let k=first-1;k>=0;k--)m[k]=m[k+1].map((v,j)=>Math.min(j?6:205,v+(m[first][j]-m[first+1][j])*0.6));m.push(m[last].map(v=>v*0.86));
  return m.map((c,k)=>({d:k*GLOW.step,c}));});
const red=(x,y)=>{const s=glow(),d=Math.hypot(x-GLOW.x,y-GLOW.y)/GLOW.step,k=Math.min(s.length-2,Math.floor(d)),t=Math.min(1,d-k);return s[k].c.map((v,j)=>v+(s[k+1].c[j]-v)*t);};
// the shade under the foot, his own: how much darker than the glow his ground is there, without its grain. In squares of 11 points
const shade=once(()=>{const {w,h,px}=his(),q=piece(),B=11,W=Math.ceil(w/B),H=Math.ceil(h/B),m=new Float64Array(W*H),n=new Float64Array(W*H);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(!q.ground[i]||q.toPiece[i]<4)continue;const j=Math.floor(y/B)*W+Math.floor(x/B);m[j]+=1-px[i*3]/red(x,y)[0];n[j]++;}
  let v=new Float64Array(W*H);const soft=(t,a,b)=>{const s=Math.max(0,Math.min(1,(t-a)/(b-a)));return s*s*(3-2*s);};
  for(let j=0;j<W*H;j++)v[j]=n[j]?Math.max(0,m[j]/n[j]):-1;
  for(let t=0;t<14;t++){const o=v.slice();for(let j=0;j<W*H;j++)if(o[j]<0){let s=0,k=0;for(const e of [-1,1,-W,W])if(o[j+e]>=0){s+=o[j+e];k++;}if(k)v[j]=s/k;}}   // a little way in under the piece
  for(let t=0;t<2;t++){const o=v.map(z=>Math.max(0,z));for(let y=0;y<H;y++)for(let x=0;x<W;x++){let s=0,k=0;for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++)if(x+a>=0&&y+b>=0&&x+a<W&&y+b<H){const f=(2-Math.abs(a))*(2-Math.abs(b));s+=o[(y+b)*W+x+a]*f;k+=f;}v[y*W+x]=s/k;}}
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const X=(x+0.5)*B,Y=(y+0.5)*B;v[y*W+x]*=soft(Y,1000,1090)*soft(X,60,210)*soft(w-X,60,210)*soft(h-Y,-20,50);}
  return (x,y)=>{const X=x/B-0.5,Y=y/B-0.5,i=Math.floor(X),j=Math.floor(Y);if(i<0||j<0||i>=W-1||j>=H-1)return 0;const a=X-i,b=Y-j;return (v[j*W+i]*(1-a)+v[j*W+i+1]*a)*(1-b)+(v[(j+1)*W+i]*(1-a)+v[(j+1)*W+i+1]*a)*b;};});

// the piece alone in a picture of W by H, its own point (x, y) at (ox + k x, oy + k y), with the shade under it when asked for
function standing(W,H,k,ox,oy,withShade){const p=piece(),l=shrink(p.l,p.w,p.h,4,W,H,k,ox,oy),top=canvas(W,H);
  for(let i=0;i<W*H;i++){const a=Math.min(1,l[i*4+3]);top.a[i]=a<0.004?0:a;if(top.a[i])for(let j=0;j<3;j++)top.c[i*3+j]=asByte(Math.min(1,l[i*4+j]/l[i*4+3]));}
  // the colours go on a little past the edge, or the sharpening would mix the empty points beside it in
  const c=top.c.slice();for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(top.a[i]>0)continue;let s=[0,0,0],m=0;for(let v=-1;v<=1;v++)for(let u=-1;u<=1;u++){const j=(y+v)*W+x+u;if(x+u<0||y+v<0||x+u>=W||y+v>=H||!top.a[j])continue;for(let q=0;q<3;q++)s[q]+=c[j*3+q];m++;}if(m)for(let q=0;q<3;q++)top.c[i*3+q]=s[q]/m;}
  sharper(top,SHARP(Math.round(k*p.h)));if(!withShade)return top;
  const pic=canvas(W,H),s=shade();for(let y=0;y<H;y++)for(let x=0;x<W;x++)pic.a[y*W+x]=Math.min(0.9,s((x+0.5-ox)/k,(y+0.5-oy)/k));return pic.lay(top);}
// THE ICON A PHONE CUTS ITS OWN SHAPE OUT OF: the smallest circle round the piece fills the circle that no phone cuts, r points of a picture of `size`
const held=(size,r)=>{const c=piece().circle,k=r/c.r;return {k,x:size/2-k*c.x,y:size/2-k*c.y};};
function cuttable(size){const f=held(size,size*0.4*0.97),pic=canvas(size,size);return pic.over(null,(x,y)=>red((x+0.5-f.x)/f.k,(y+0.5-f.y)/f.k)).lay(standing(size,size,f.k,f.x,f.y,true));}
// THE PIECE IN ONE COLOUR: its outline alone is a chess piece with round shoulders, and nobody sees an elephant (his pick B, WB14's question). So the elephant and the fort are parted by a thin
// gap, and what is ivory in the light stands for the elephant: ears, brow, tusks and trunk. Nothing of it is drawn by hand. Ivory has a third of its red in blue or more, gold has less.
const inOne=once(()=>{const {w,h,px}=his(),n=w*h,p=piece(),
  soft=(src,s)=>{const a=Float32Array.from(src),b=new Float32Array(n),r=Math.max(1,Math.round(s*0.94)),m=2*r+1;   // three running means are as good as a bell curve
    for(let t=0;t<3;t++){for(let y=0;y<h;y++){let v=0;const o=y*w;for(let x=-r;x<=r;x++)v+=a[o+Math.max(0,Math.min(w-1,x))];for(let x=0;x<w;x++){b[o+x]=v/m;v+=a[o+Math.min(w-1,x+r+1)]-a[o+Math.max(0,x-r)];}}
      for(let x=0;x<w;x++){let v=0;for(let y=-r;y<=r;y++)v+=b[Math.max(0,Math.min(h-1,y))*w+x];for(let y=0;y<h;y++){a[y*w+x]=v/m;v+=b[Math.min(h-1,y+r+1)*w+x]-b[Math.max(0,y-r)*w+x];}}}return a;},
  over=(m,s,t)=>Float32Array.from(soft(m,s),v=>v>t?1:0),
  islands=(m,ok)=>{const id=new Int32Array(n),st=new Int32Array(n),good=[false];for(let s=0;s<n;s++){if(!m[s]||id[s])continue;const me=good.length;let k=0,c=0,X=0,Y=0;st[k++]=s;id[s]=me;while(k){const i=st[--k],x=i%w;c++;X+=x;Y+=(i/w)|0;for(const j of [x?i-1:-1,x<w-1?i+1:-1,i-w,i+w])if(j>=0&&j<n&&m[j]&&!id[j]){id[j]=me;st[k++]=j;}}good.push(ok(c,X/c,Y/c));}return Float32Array.from(id,v=>good[v]?1:0);},
  [r,g,b]=[0,1,2].map(c=>soft(Float32Array.from({length:n},(_,i)=>px[i*3+c]),8)),light=Float32Array.from({length:n},(_,i)=>p.a[i]>0.5&&b[i]>0.33*r[i]&&0.299*r[i]+0.587*g[i]+0.114*b[i]>40?1:0);
  // the large patches of ivory below the crown, without the lit edges of the foot's stones; small gaps in them closed, their edge smooth
  let e=islands(light,(c,x,y)=>c>2500&&y>330&&!(x<560&&y>800));e=over(over(over(e,11,0.157),11,0.843),5,0.5);
  const round=over(e,24,0.157),fort=islands(Float32Array.from({length:n},(_,i)=>{const y=(i/w)|0;return p.a[i]>0.5&&!round[i]&&(y<345||y>829)?1:0;}),(c)=>c>=14000);
  return soft(e.map((v,i)=>v||fort[i]),1.2);});
// white on nothing, `share` of the picture tall
function sign(size,share){const p=piece(),k=size*share/(p.box.b-p.box.t),l=shrink(inOne(),p.w,p.h,1,size,size,k,size/2-k*(p.box.l+p.box.r)/2,size/2-k*(p.box.t+p.box.b)/2),pic=canvas(size,size);for(let i=0;i<size*size;i++){pic.a[i]=Math.min(1,l[i]);for(let j=0;j<3;j++)pic.c[i*3+j]=255;}return pic;}

// ── ANDROID: the icon in layers (the phone cuts its own shape out of the middle 72 of 108) ─────────────────────
const LAYER=108,SAFE=33,KEPT=0.25;                                         // no phone cuts inside 33 of the middle; the piece ends a quarter of a point before that
const inLayer=()=>held(LAYER,SAFE-KEPT);
const RED='#8E0F12';                                                       // the four small signs of a long press, in the icon's red
const XML='<?xml version="1.0" encoding="utf-8"?>\n<!-- Drawn by store/icon.js from the app\'s icon. Change it there, then: node store/icon.js write -->\n';
const vector=(size,inside,more)=>XML+'<vector xmlns:android="http://schemas.android.com/apk/res/android"'+(more||'')+'\n    android:width="'+size+'dp"\n    android:height="'+size+'dp"\n    android:viewportWidth="'+size+'"\n    android:viewportHeight="'+size+'">\n'+inside+'</vector>\n';
const fill=(colour,d,holes)=>'    <path\n        android:fillColor="'+colour+'"\n'+(holes?'        android:fillType="evenOdd"\n':'')+'        android:pathData="'+d+'" />\n';
// the lines round it as one path in the layer: walked along where the piece is half there, then with every point left out that stands less than 1.6 of his points off the straight line
const outline=once(()=>{const {w,h}=his(),a=inOne(),v=(x,y)=>x<0||y<0||x>=w||y>=h?0:a[y*w+x],next=new Map(),key=(x,y)=>x+','+y,cut=(p0,p1,v0,v1)=>{const t=(0.5-v0)/(v1-v0);return [p0[0]+(p1[0]-p0[0])*t,p0[1]+(p1[1]-p0[1])*t];};
  for(let y=-1;y<h;y++)for(let x=-1;x<w;x++){const q=[v(x,y),v(x+1,y),v(x+1,y+1),v(x,y+1)],on=q.map(z=>z>=0.5);if(on.every(Boolean)||!on.some(Boolean))continue;const P=[[x+0.5,y+0.5],[x+1.5,y+0.5],[x+1.5,y+1.5],[x+0.5,y+1.5]],name=[key(x,y)+'h',key(x+1,y)+'v',key(x,y+1)+'h',key(x,y)+'v'];
    const go=[];for(let i=0;i<4;i++)if(on[i]!==on[(i+1)%4])go.push({i,in:on[i],at:cut(P[i],P[(i+1)%4],q[i],q[(i+1)%4])});   // round the square: where the line goes in, and where it comes out
    for(let i=0;i<go.length;i++)if(go[i].in){const to=go[(i+go.length-1)%go.length];next.set(name[go[i].i],{to:name[to.i],at:go[i].at});}}
  const all=[];while(next.size){const s=next.keys().next().value,l=[];let k=s;while(next.has(k)){const e=next.get(k);next.delete(k);l.push(e.at);k=e.to;}if(l.length>=60)all.push(l);}
  const keep=(l,e)=>{if(l.length<3)return l;const [A,B]=[l[0],l[l.length-1]],dx=B[0]-A[0],dy=B[1]-A[1],L=Math.hypot(dx,dy);let at=0,far=0;for(let i=1;i<l.length-1;i++){const d=L?Math.abs((l[i][0]-A[0])*dy-(l[i][1]-A[1])*dx)/L:Math.hypot(l[i][0]-A[0],l[i][1]-A[1]);if(d>far){far=d;at=i;}}return far<=e?[A,B]:keep(l.slice(0,at+1),e).slice(0,-1).concat(keep(l.slice(at),e));};
  return all.map(l=>{const mid=Math.floor(l.length/2);return keep(l.slice(0,mid+1),1.6).slice(0,-1).concat(keep(l.slice(mid).concat([l[0]]),1.6).slice(0,-1));});});
const LAYERS={
  background:()=>{const f=inLayer(),s=glow(),R=s[s.length-1].d*f.k;return vector(LAYER,'    <path android:pathData="M0,0H108V108H0Z">\n        <aapt:attr name="android:fillColor">\n            <gradient\n                android:type="radial"\n                android:centerX="'+num(f.x+f.k*GLOW.x)+'"\n                android:centerY="'+num(f.y+f.k*GLOW.y)+'"\n                android:gradientRadius="'+num(R)+'">\n'
    +s.map(q=>'                <item\n                    android:color="'+hex(q.c)+'"\n                    android:offset="'+num(q.d/s[s.length-1].d)+'" />\n').join('')+'            </gradient>\n        </aapt:attr>\n    </path>\n','\n    xmlns:aapt="http://schemas.android.com/aapt"');},
  monochrome:()=>{const f=inLayer();return vector(LAYER,fill('#FFFFFF',outline().map(l=>'M'+l.map(q=>num(f.x+f.k*q[0])+','+num(f.y+f.k*q[1])).join('L')+'Z').join(''),true));}};
const layer=(size)=>{const f=inLayer(),k=size/LAYER;return standing(size,size,f.k*k,f.x*k,f.y*k,true);};
// the start screen's picture: the icon with round corners, 128 of the 300 across, nothing around it (the project's own colour shows there)
function splash(size){const s=Math.round(size*128/300),o=Math.floor((size-s)/2),ic=icon(s),m=cover(s,s,tile(s,s*0.22,0,0)),p=canvas(size,size);
  for(let y=0;y<s;y++)for(let x=0;x<s;x++){const i=y*s+x,j=(y+o)*size+(x+o);p.a[j]=m[i];for(let k=0;k<3;k++)p.c[j*3+k]=ic.c[i*3+k];}return p;}
// the four entries he gets by holding the icon, on a 24 by 24 field; the same four as Home's tiles, in the order of twa-manifest.json
const GLYPHS={
  play:['M10.2,8.85A3.2,3.2,0,1,1,13.8,8.85H15.4V10.6H13.9Q14.3,14.7,16.6,17.2H17.9V20.7H6.1V17.2H7.4Q9.7,14.7,10.1,10.6H8.6V8.85Z'],
  puzzles:['M4,7H8.55A2.4,2.4,0,1,1,12.45,7H17V11.55A2.4,2.4,0,1,1,17,15.45V20H12.45A2.4,2.4,0,1,0,8.55,20H4V15.45A2.4,2.4,0,1,0,4,11.55Z'],
  review:['M3,10A7,7,0,0,1,17,10A7,7,0,0,1,3,10ZM5,10A5,5,0,0,1,15,10A5,5,0,0,1,5,10Z','M14.1,15.5L15.5,14.1L21.6,20.2L20.2,21.6Z'],
  discover:['M3,12A9,9,0,0,1,21,12A9,9,0,0,1,3,12ZM4.9,12A7.1,7.1,0,0,1,19.1,12A7.1,7.1,0,0,1,4.9,12Z','M16.8,7.2L13.7,13.7L7.2,16.8L10.3,10.3Z']};
const glyphXml=(k)=>vector(24,GLYPHS[k].map(d=>fill(RED,d,d.split('M').length>2)).join(''));
const glyphPng=(k,size)=>{const c=canvas(size,size),col=[1,3,5].map(i=>parseInt(RED.slice(i,i+2),16));for(const d of GLYPHS[k])c.over(cover(size,size,mapped(steps(d),size/24,0,0)),col);return c;};

// ── EVERY FILE THIS SCRIPT WRITES ──────────────────────────────────────────────────────────────────────────────
const A='android/app/src/main/res/',DENSITY=[['mdpi',1],['hdpi',1.5],['xhdpi',2],['xxhdpi',3],['xxxhdpi',4]];
const OUT=[
  // what a player's phone loads: up to 256 colours each, so they stay light
  {file:'icon-32.png',size:32,kind:'few',pic:()=>icon(32),for:'the tab of a browser'},
  {file:'icon-48.png',size:48,kind:'few',pic:()=>icon(48),for:'the tab of a browser, on a finer screen'},
  {file:'icon-192.png',size:192,kind:'few',pic:()=>icon(192),for:'the manifest, an alert, the foot of a shared picture'},
  {file:'icon-512.png',size:512,kind:'few',pic:()=>icon(512),for:'the manifest'},
  {file:'icon-maskable-192.png',size:192,kind:'few',pic:()=>cuttable(192),for:'the manifest, for a phone that cuts its own shape'},
  {file:'icon-maskable-512.png',size:512,kind:'few',pic:()=>cuttable(512),for:'the manifest, for a phone that cuts its own shape'},
  {file:'apple-touch-icon.png',size:180,kind:'few',pic:()=>icon(180),for:'the Home Screen of an iPhone'},
  {file:'apple-touch-icon-167.png',size:167,kind:'few',pic:()=>icon(167),for:'the Home Screen of an iPad Pro'},
  {file:'apple-touch-icon-152.png',size:152,kind:'few',pic:()=>icon(152),for:'the Home Screen of an iPad'},
  {file:'badge-96.png',size:96,kind:'few',pic:()=>sign(96,0.92),for:'the small sign of an alert on Android: white on nothing, the phone gives it a colour'},
  // the Google Play project
  ...DENSITY.map(([d,k])=>({file:A+'mipmap-'+d+'/ic_launcher.png',size:48*k,pic:()=>icon(48*k)})),          // Android 7 only: later ones use the layers
  ...DENSITY.map(([d,k])=>({file:A+'drawable-'+d+'/ic_launcher_foreground.png',size:LAYER*k,pic:()=>layer(LAYER*k)})),
  ...Object.keys(LAYERS).map(k=>({file:A+'drawable/ic_launcher_'+k+'.xml',text:LAYERS[k]})),
  ...DENSITY.map(([d,k])=>({file:A+'drawable-'+d+'/splash.png',size:300*k,kind:'few',pic:()=>splash(300*k)})),
  ...Object.keys(GLYPHS).map((k,i)=>({file:A+'drawable/shortcut_'+i+'_monochrome.xml',text:()=>glyphXml(k)})),
  ...Object.keys(GLYPHS).map(k=>({file:'android/shortcut-icons/'+k+'.png',size:192,pic:()=>glyphPng(k,192)})),
  {file:'android/store_icon.png',size:512,pic:()=>icon(512)},
  // the iPhone project: one picture for every place; iOS cuts the corners
  {file:'ios/App/App/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png',size:1024,kind:'solid',pic:()=>icon(1024)}];
// THE NAMES THEY ARE ASKED FOR BY: in these files each picture of a player's phone stands with ?v= and the first eight of its md5 behind it
const NAMED=['index.html','manifest.webmanifest','support.html','privacy.html','terms.html','refund.html','delete-account.html','licenses.html'];
const LIGHT_FILES=OUT.filter(o=>o.for).map(o=>o.file);
const asked=(text,sum)=>text.replace(/((?:\.\.?\/)*)((?:icon|apple-touch-icon|badge)[\w-]*\.png)(?:\?v=[0-9a-f]*)?(?=")/g,(m,up,f)=>LIGHT_FILES.includes(f)&&sum(f)?up+f+'?v='+sum(f).slice(0,8):m);
const sumOf=(root)=>(f)=>{try{return md5(fs.readFileSync(path.join(root,f)));}catch(e){return '';}};
// what each file should hold against what it holds: a picture point by point (a PNG packs differently on another version of Node), a drawing letter by letter. `only` picks some by their name
function compare(root,only){const list=OUT.filter(o=>!only||only.test(o.file)).map(o=>{let now=null;try{now=fs.readFileSync(path.join(root,o.file));}catch(e){return {file:o.file,ok:false,why:'is missing'};}
    if(o.text)return {file:o.file,ok:now.toString('utf8')===o.text(),why:'is not what store/icon.js draws'};
    try{const p=readPng(now);if(p.w!==o.size||p.h!==o.size)return {file:o.file,ok:false,why:'is '+p.w+' by '+p.h+', not '+o.size};const q=points(o.pic(),o.kind);return {file:o.file,ok:p.n===q.n&&p.px.equals(q.px),bytes:now.length,why:'is not what store/icon.js draws'};}catch(e){return {file:o.file,ok:false,why:e.message};}});
  return list.concat(NAMED.filter(f=>!only||only.test(f)).filter(f=>fs.existsSync(path.join(root,f))).map(f=>{const t=fs.readFileSync(path.join(root,f),'utf8');return {file:f,ok:asked(t,sumOf(root))===t,why:'does not ask for the pictures by their own versions'};}));}

module.exports={ROOT,SOURCE,HIS,OUT,NAMED,GLYPHS,RED,LAYER,SAFE,GLOW,his,isHis,icon,cuttable,sign,layer,splash,standing,piece,glow,red,shade,held,inLayer,outline,shrink,sharper,steps,mapped,cover,tile,canvas,points,png,readPng,compare,asked,md5};
if(require.main===module){const cmd=process.argv[2];
  if(cmd!=='write'&&cmd!=='check'){console.error('usage: node store/icon.js write | check');process.exitCode=2;}
  else{const s=isHis();console.log(s.ok?'icon: '+SOURCE+' is his picture, point by point':'NOT HIS PICTURE: '+SOURCE+' is '+s.why);if(!s.ok)process.exitCode=1;
    if(cmd==='write'&&s.ok){let n=0;for(const o of OUT){const f=path.join(ROOT,o.file),b=o.text?Buffer.from(o.text()):png(o.pic(),o.kind);let old=null;try{old=fs.readFileSync(f);}catch(e){}
        if(!o.text)console.log(String(b.length).padStart(8)+' bytes  '+o.file);if(old&&old.equals(b))continue;fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,b);n++;}
      for(const f of NAMED){const p=path.join(ROOT,f),t=fs.readFileSync(p,'utf8'),u=asked(t,sumOf(ROOT));if(u!==t){fs.writeFileSync(p,u);n++;console.log('names  '+f);}}
      console.log('icon: '+OUT.length+' pictures, '+n+' files written');}
    else{const bad=compare(ROOT).filter(r=>!r.ok);for(const r of bad)console.log('NOT AS DRAWN: '+r.file+' '+r.why);if(bad.length)process.exitCode=1;else console.log('icon: '+OUT.length+' pictures are as drawn');}}}
