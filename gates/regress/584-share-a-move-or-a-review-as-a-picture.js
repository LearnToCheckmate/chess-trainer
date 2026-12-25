'use strict';
// GEOMETRY [batch 18 B20, RV80]: his phone (kunal761, 375x761 with ct_safe 51,31, R19) for everything a picture holds; that phone held sideways (w761h375), the narrowest
// phone (se, 320x568) and a computer window (w1280h800) for where the row and the sheet stand and for one picture each. The picture itself is 1080 by 1350 at every size.
// INPUT SPACE [#555 B2, jobs/widen-the-input-space part 4a: every gate header states the input space it covers AND the part it never visits].
//   VISITS: the Opera Game as his own game, won as White (16.Qb8+ Brilliant, 16...Nxb8, 17.Rd8 mate) and lost as Black (the board turned), from recorded engine numbers;
//   one of the audit's games pasted, so with no side (g4-club-b: 11.Qb3, the longest sentence of all, and 18...dxc1=Q, a promotion); the switch off and on;
//   a phone's share list as a stand-in that takes files, one he closes, one that does not open, and no share at all; the classic pieces and the symbol set; the app's own name and
//   a bundle built from six other values; in Node, made-up models: the longest move, 150 of the widest letters of why, names of 40 letters, an app name of 46.
//   NEVER VISITS: a real phone's share list and what each app there does with a picture and an address together; iOS Safari's own canvas and fonts; the Chessnut
//   and Spatial pieces; the analysis board and a drill's one position (Share this move is switched off there); a game in progress; a review made by the built-in engine;
//   larger system text; a move with more than one mark on a square.
// THE ENGINE BRANCH: every launch passes ct_pool '3'. Every review is recorded (gates/fixtures/opera-review-cache.json, gates/fixtures/audit-2026-12-22), so no engine is
// asked for a grade; the line a Brilliant move gets after its search ("If they take ...") is the live engine's and is not waited for: the picture holds the line as it stands.
// gates/regress/584-share-a-move-or-a-review-as-a-picture.js - RV80. TC-RV80a..r. US-R399.
//
// WHY [batch 18, jobs/share-a-move-or-a-review-as-a-picture-2026-12-23; Kunal's answer A on question 280, Wed 23 Dec 2026, 'both: one move, or the whole review with both
// accuracies', on the picture the Desk holds for that question]: Share sent the app's address and nothing else. A move or a whole review now goes out as a picture made on
// the phone: Review's More sheet has Share a picture beside Copy this game, and it opens a sheet with Share this move, Share the whole review and a switch Add names.
//   a  IN NODE, the drawing's own layout over made-up extremes: no text outside the picture, none under 36 pixels (12 points on a 375 point screen), none over another, the
//      board whole and clear of the words; the name at the foot is the model's
//   b  the row: Share a picture stands in More beside Copy this game, 44 or more tall, its words on one line, and More does not scroll on his phone, on the narrowest (320x568) or in a computer's window
//   c  the sheet: both buttons, the switch and the cross, each 44 or more and taking its tap, every word 12 or more and none cut, inside the screen; the board does not move
//   d  Add names is off every time the sheet opens
//   e  the phone's share list is given ONE PNG file of 1080 by 1350, inside the tap, with the app's name, its address (with the game behind the #, RV86) and the grade and the move in words
//   f  nothing is sent or fetched while a picture is made
//   g  the words in it: the grade's word and the move as the bubble has them, the line of why whole and with no 'You', the name and the foot line; each 36 pixels or more,
//      inside the picture, painted, none over another or over the board. Beside the name stands the app's icon, his own picture (WB14, B54: it was Home's queen until 24 Dec 2026)
//   h  the board square by square: on each of the 64 squares the very picture the screen has there, the screen's two colours, ink where a piece stands and nowhere else,
//      his way round (turned when he was Black)
//   i  the move's square is framed in the grade's colour and carries its sign
//   j  no name in the picture, the file's name or the words without the switch; both names, whole, with it
//   k  a mate, Black's move, a promotion and the longest line of why each read whole
//   l  the whole review: both accuracies as the summary has them, each grade's two counts, the opening, the result, and the graph from White's side whoever he was
//   m  where a browser cannot share a file the picture is saved and one line says so; a share list he closes: nothing; one that does not open: one line, and his next tap saves
//   n  the name and the address are read: a bundle built from six other values writes those
//   o  the symbol set: the board is drawn in the set's signs, square by square as on the screen
//   p  the made-up extremes of (a), drawn with the browser's own fonts through window.__ctShareDraw
//   q  at every other size the same picture
//   r  zero app errors
//   s  [the second reader's finding 15, 24 Dec 2026] the picture of a review that was read only part of the way says so where the result would stand: 'Not read past move 4'
// THE INSTRUMENT. A picture cannot be read back as text, so three things are read instead: (1) every call the app makes on a canvas of 1080 by 1350 (fillText with the
// text's own measured box, drawImage with the picture it drew, fillRect), kept by a wrapper put on the browser's canvas before the app starts; (2) the PNG itself, decoded
// here, for what was painted where; (3) the screen, by what is on it. The row, the sheet and its buttons are found by their words and roles, never by a hook this change
// added (#432). The share list is a stand-in for navigator.share that keeps what it was handed and whether the tap that asked was still being handled.
// KNOW ITS LIMIT: the stand-in is not a phone. Whether iOS shows the address beside the picture, and whether Safari still counts the tap after the picture is drawn, is
// read on his phone only (the picture is made and handed over before the handler returns, which is what (e) holds).
// CONTROL-RECORD: 1c8ab606 2026-12-24 total=19 red=16 scope=env:CT_G584_ONLY=node how=batch 18 RV80, the Node lines against the break 584-the-foot-line-is-small (the foot line drawn at 28 px; chess.jsx 4787e530d11a read through CT_SRC): every model's line red ("Review your own games, free" is 28 px, under 34.6); the precondition, the name line and the result line green. THE TREE BEFORE (2f2179ff's chess.jsx 820083f11f47 by CT_SRC) has no drawing: the precondition red, 1 of 1, and nothing after it runs. The lines that need a browser have had no control run yet: the pairs file's five breaks are theirs.
const fs=require('fs'),path=require('path'),os=require('os'),cp=require('child_process'),zlib=require('zlib');
const L=require('../lib');const RV=require('../drive/review');const AG=require('../drive/audit-games');
const ROOT=L.ROOT,APP=path.resolve(process.env.CT_APP||path.join(ROOT,'app.js')),SRC=process.env.CT_SRC||path.join(ROOT,'chess.jsx');
const ONLY=process.env.CT_G584_ONLY||'';   // 'node': the Node lines alone, in a second
const CELLS={kunal761:{geo:'kunal761',full:true},w761h375:{geo:'w761h375'},se:{geo:'se'},w1280h800:{geo:'w1280h800'}};
const PW=1080,PH=1350,MINPX=12*PW/375;   // 34.56: twelve points when the picture is as wide as his phone
const OTHER={name:'Zugzwang & Kiosk Club',shortName:'Kiosk',address:'https://play.example.test/',seller:'',email:'',package:'',formerAddress:'none'};   // none: WB4's word for an address that changes with nothing carried over
const N40='Maximilian-Bartholomew-von-Hohenzollern4',LONGWHY='White gives up the queen on b8 and the rook on d8 at once, and Black cannot take either one without being mated on the back rank within two more moves.';
const r1=(v)=>Math.round(v*10)/10;const words=(s)=>String(s||'').replace(/\s+/g,' ').trim();
const hex=(c)=>{const m=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(c||'');if(m)return [parseInt(m[1],16),parseInt(m[2],16),parseInt(m[3],16)];const q=/rgba?\(([\d.]+), ?([\d.]+), ?([\d.]+)/.exec(c||'');return q?[+q[1],+q[2],+q[3]]:null;};
const near=(a,b,t)=>!!a&&!!b&&Math.abs(a[0]-b[0])<=t&&Math.abs(a[1]-b[1])<=t&&Math.abs(a[2]-b[2])<=t;
const lum=(c)=>(0.2126*c[0]+0.7152*c[1]+0.0722*c[2])/255;
// a PNG's pixels (8 bits, RGB or RGBA, not interlaced: what a canvas writes); gate 36's reader, whole
function readPng(buf){try{if(!buf||buf.length<33||buf.readUInt32BE(0)!==0x89504e47||buf.readUInt32BE(4)!==0x0d0a1a0a)return {ok:false,why:'not a PNG'};let i=8,w=0,h=0,ct=0,bd=0,il=0;const idat=[];
    while(i+8<=buf.length){const ln=buf.readUInt32BE(i),t=buf.toString('ascii',i+4,i+8),c=buf.slice(i+8,i+8+ln);i+=12+ln;if(t==='IHDR'){w=c.readUInt32BE(0);h=c.readUInt32BE(4);bd=c[8];ct=c[9];il=c[12];}else if(t==='IDAT')idat.push(c);else if(t==='IEND')break;}
    if(!w||bd!==8||(ct!==6&&ct!==2)||il)return {ok:false,w,h,why:'a PNG of '+w+' by '+h+', depth '+bd+', colour type '+ct+', interlace '+il};
    const raw=zlib.inflateSync(Buffer.concat(idat)),bpp=ct===6?4:3,st=w*bpp,out=Buffer.alloc(st*h);let p=0;
    for(let y=0;y<h;y++){const f=raw[p++],o=y*st;for(let x=0;x<st;x++){const a=x>=bpp?out[o+x-bpp]:0,b=y?out[o-st+x]:0,c=(x>=bpp&&y)?out[o-st+x-bpp]:0;let v=raw[p++];
        if(f===1)v+=a;else if(f===2)v+=b;else if(f===3)v+=(a+b)>>1;else if(f===4){const pa=Math.abs(b-c),pb=Math.abs(a-c),pc=Math.abs(a+b-2*c);v+=(pa<=pb&&pa<=pc)?a:(pb<=pc?b:c);}out[o+x]=v&255;}}
    return {ok:true,w,h,at:(x,y)=>{const o=(Math.max(0,Math.min(h-1,Math.round(y)))*w+Math.max(0,Math.min(w-1,Math.round(x))))*bpp;return [out[o],out[o+1],out[o+2]];}};}catch(e){return {ok:false,why:String(e).slice(0,80)};}}
// ── what the app drew: the texts with their boxes, the board's 64 squares, what stands on each ───────────────────────────────────────────────────────────────────────────
function parse(draw){const T=(draw||[]).filter(o=>o.op==='t').map(o=>{const l=o.al==='center'?o.x-o.w/2:o.al==='right'?o.x-o.w:o.x;return {t:o.t,px:o.px,wt:o.wt,l,r:l+o.w,top:o.y-o.asc,bot:o.y+o.desc,x:o.x,y:o.y,fill:o.fill,mw:o.mw};});
  const R=(draw||[]).filter(o=>o.op==='r'),Q=R.filter(o=>o.a===1&&/^#[0-9a-f]{6}$/i.test(o.fill)&&Math.abs(o.w-o.h)<0.01&&o.w>=40&&o.w<=140),by={};for(const o of Q){const k=o.w.toFixed(2);(by[k]=by[k]||[]).push(o);}
  let board=null;for(const k in by){const q=by[k];if(q.length!==64)continue;const S=+k,x=Math.min(...q.map(o=>o.x)),y=Math.min(...q.map(o=>o.y)),at=(o)=>Math.round((o.x-x)/S)+','+Math.round((o.y-y)/S);
    if(new Set(q.map(at)).size===64&&q.every(o=>Math.abs((o.x-x)/S-Math.round((o.x-x)/S))<0.01&&Math.abs((o.y-y)/S-Math.round((o.y-y)/S))<0.01)){const fill={};for(const o of q)fill[at(o)]=o.fill;board={x,y,S,size:8*S,r:x+8*S,b:y+8*S,fill};}}
  const inB=(cx,cy)=>!!board&&cx>board.x&&cx<board.r&&cy>board.y&&cy<board.b;const onB=T.filter(t=>inB((t.l+t.r)/2,(t.top+t.bot)/2)),off=T.filter(t=>!inB((t.l+t.r)/2,(t.top+t.bot)/2));
  const grid=[];let pics=0,signs=0;if(board){for(let r=0;r<8;r++)grid.push(new Array(8).fill('.'));
    for(const o of (draw||[]).filter(x=>x.op==='i')){const cx=o.x+o.w/2,cy=o.y+o.h/2;if(!inB(cx,cy)||o.w<board.S*0.98||o.w>board.S*1.15)continue;grid[Math.floor((cy-board.y)/board.S)][Math.floor((cx-board.x)/board.S)]=o.k;pics++;}
    for(const t of onB){if(!(t.px>board.S*0.68&&t.px<board.S*0.86))continue;grid[Math.floor((t.y-board.y)/board.S)][Math.floor((t.x-board.x)/board.S)]='sign:'+t.t;signs++;}}
  const badge=board?onB.find(t=>t.wt>=900&&!(t.px>board.S*0.68)):null;   // the grade's sign on the board, drawn heaviest
  const graph=R.find(o=>o.a===1&&o.w>500&&o.h>=50&&o.h<=260&&near(hex(o.fill),[29,31,37],2))||null;
  const marks=(draw||[]).filter(o=>o.op==='i'&&!inB(o.x+o.w/2,o.y+o.h/2));return {T,off,onB,board,grid,pics,signs,badge,graph,logo:marks.length,mark:marks[0]||null};}
// what is wrong with the words of one picture: [] when every text is 12 points or more, inside the picture, painted, and none stands over another or over the board
function faults(P,pic,o){o=o||{};const bad=[],T=P.T,off=P.off;if(!T.length)return ['no text was drawn'];
  for(const t of T)if(!(t.px>=MINPX))bad.push('"'+t.t+'" is '+t.px+' px, under '+r1(MINPX));
  for(const t of T)if(t.mw!==null&&t.mw!==undefined)bad.push('"'+t.t+'" was drawn squeezed into '+t.mw);
  for(const t of off)if(t.l<40||t.r>PW-40||t.top<16||t.bot>PH-16)bad.push('"'+t.t.slice(0,24)+'" reaches '+[r1(t.l),r1(t.top),r1(t.r),r1(t.bot)].join(',')+', outside the picture\'s margin');
  for(let i=0;i<off.length;i++)for(let j=i+1;j<off.length;j++){const a=off[i],b=off[j];if(a.l<b.r-1&&b.l<a.r-1&&a.top<b.bot-1&&b.top<a.bot-1)bad.push('"'+a.t.slice(0,18)+'" stands over "'+b.t.slice(0,18)+'"');}
  if(P.board)for(const t of off)if(t.l<P.board.r&&t.r>P.board.x&&t.top<P.board.b&&t.bot>P.board.y)bad.push('"'+t.t.slice(0,18)+'" stands on the board');
  if(pic&&pic.ok&&!o.noInk)for(const t of off){if(!/\S/.test(t.t))continue;let lo=9,hi=-1;for(let y=t.top;y<=t.bot;y+=2)for(let x=t.l;x<=t.r;x+=2){const v=lum(pic.at(x,y));if(v<lo)lo=v;if(v>hi)hi=v;}if(!(hi-lo>=0.2))bad.push('"'+t.t.slice(0,18)+'" is not painted where it stands (light '+r1(lo*100)+' to '+r1(hi*100)+')');}
  return bad;}
// WHERE A SQUARE IS READ: its colour in its two top corners, a tenth in, where no piece of the set has ink (a bishop's foot reaches the lower corners, a king's cross the middle of the top edge:
// the first browser run read both as wrong colours), the second corner where the grade's sign covers the first; its ink in the middle, clear of the letter in the lower right corner.
// the picture's board against the screen's, square by square: the same picture on the same square, the screen's colour with what lies over it there (the grade's wash on
// the move's two squares, the red under a king in check), ink where a piece stands and nowhere else
function boardFaults(P,pic,scr){const bad=[],B=P.board;if(!B)return {bad:['the picture has no board of 64 squares'],same:0,painted:0};if(!scr||!scr.sq||scr.sq.length!==64)return {bad:['the screen\'s board was not read'],same:0,painted:0};
  let same=0,painted=0;const bc=P.badge?{x:P.badge.x,y:P.badge.y}:null,lt=scr.bg[0],dk=scr.bg[1];
  for(let R=0;R<8;R++)for(let K=0;K<8;K++){const want=scr.sq[R*8+K],got=P.grid[R][K],nm='row '+(R+1)+' column '+(K+1);if(want===got)same++;else{bad.push(nm+': the screen has '+(want==='.'?'no piece':String(want).slice(0,14))+', the picture '+(got==='.'?'none':String(got).slice(0,14)));continue;}
    if(!pic||!pic.ok)continue;const x=B.x+K*B.S,y=B.y+R*B.S,ov=(scr.ov&&scr.ov[R*8+K])||[],grad=ov.some(o=>o.img);let exp=((R+K)%2===0?lt:dk).slice();for(const o of ov)if(!o.img&&o.c&&o.a>0)exp=exp.map((v,i)=>v*(1-o.a)+o.c[i]*o.a);
    const spots=[[0.9,0.1],[0.1,0.1]].map(([fx,fy])=>[x+fx*B.S,y+fy*B.S]).filter(([px,py])=>!bc||Math.hypot(px-bc.x,py-bc.y)>56);
    if(grad){const c=pic.at(x+0.9*B.S,y+0.1*B.S);if(!(c[0]>c[1]+50&&c[0]>c[2]+50)){bad.push(nm+': the mated king\'s square is red on the screen, '+c.join(',')+' in the picture');continue;}painted++;continue;}
    if(spots.length){const c=pic.at(spots[0][0],spots[0][1]);if(!near(c,exp,4)){bad.push(nm+': painted '+c.join(',')+', on the screen the square is '+exp.map(Math.round).join(',')+(ov.length?' (with what lies over it)':''));continue;}}
    let ink=0;for(let a=0;a<5;a++)for(let b=0;b<5;b++){const c=pic.at(x+(0.3+0.075*a)*B.S,y+(0.3+0.075*b)*B.S);if(!near(c,exp,30))ink++;}
    if(want==='.'){if(ink>0){bad.push(nm+': empty on the screen, '+ink+' of 25 points painted in the picture');continue;}}else if(ink<6){bad.push(nm+': a piece on the screen, '+ink+' of 25 points painted in the picture');continue;}
    painted++;}
  return {bad,same,painted};}
// ── the page: a keeper for what a canvas of the picture's size is asked to draw, and the stand-in for the phone's share list ─────────────────────────────────────────────
const INIT=()=>{try{window.__draw=[];window.__shareCalls=[];window.__saves=[];window.__shareMode='files';window.__tapAt=0;
  const hs=(s)=>{let h=5381;for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return (h>>>0).toString(36)+':'+s.length;};window.__hs=hs;
  const C=CanvasRenderingContext2D.prototype,ft=C.fillText,di=C.drawImage,fr=C.fillRect,mine=(c)=>!!c&&c.width===1080&&c.height===1350;
  C.fillText=function(t,x,y,mw){try{if(mine(this.canvas)){const m=this.measureText(t),f=String(this.font),px=+((/(\d+(?:\.\d+)?)px/.exec(f)||[0,0])[1]),wt=+((/(?:^|\s)(\d{3})(?=\s)/.exec(f)||[0,/bold/.test(f)?700:400])[1]);
        window.__draw.push({op:'t',t:String(t),x,y,px,wt,al:this.textAlign,bl:this.textBaseline,w:m.width,asc:m.actualBoundingBoxAscent,desc:m.actualBoundingBoxDescent,fill:String(this.fillStyle),mw:mw===undefined?null:mw});}}catch(e){}return ft.apply(this,arguments);};
  C.drawImage=function(im,x,y,w,h){try{if(mine(this.canvas))window.__draw.push({op:'i',k:hs(String((im&&im.src)||'')),x,y,w,h,nw:(im&&im.naturalWidth)||0});}catch(e){}return di.apply(this,arguments);};
  C.fillRect=function(x,y,w,h){try{if(mine(this.canvas))window.__draw.push({op:'r',x,y,w,h,fill:String(this.fillStyle),a:this.globalAlpha});}catch(e){}return fr.apply(this,arguments);};
  let inTap=false;window.addEventListener('click',()=>{inTap=true;window.__tapAt=performance.now();},true);window.addEventListener('click',()=>{inTap=false;},false);   // true from the first listener of a click to the last: while the app handles it
  const ac=HTMLAnchorElement.prototype.click;HTMLAnchorElement.prototype.click=function(){try{if(this.download)window.__saves.push({name:this.download,href:String(this.href).slice(0,5)});}catch(e){}return ac.apply(this,arguments);};
  const share=(d)=>{const rec={mode:window.__shareMode,keys:Object.keys(d||{}).sort(),title:d&&d.title,text:d&&d.text,url:d&&d.url,inTap,active:!!(navigator.userActivation&&navigator.userActivation.isActive),ms:Math.round((performance.now()-window.__tapAt)*10)/10,files:[],done:false};window.__shareCalls.push(rec);
    if(rec.mode==='refuse'||rec.mode==='closed2refuse'){rec.done=true;return Promise.reject(new DOMException('the share list did not open','NotAllowedError'));}if(rec.mode==='closed'){rec.done=true;return Promise.reject(new DOMException('he closed it','AbortError'));}
    return Promise.all(((d&&d.files)||[]).map(f=>new Promise(res=>{const o={name:f.name,type:f.type,size:f.size,isFile:f instanceof File,b64:''};rec.files.push(o);const r=new FileReader();r.onload=()=>{o.b64=String(r.result).split(',')[1]||'';res();};r.onerror=()=>res();r.readAsDataURL(f);}))).then(()=>{rec.done=true;});};
  const can=(d)=>!!(d&&d.files&&d.files.length&&d.files.every(f=>f instanceof File));
  Object.defineProperty(navigator,'share',{configurable:true,get(){return window.__shareMode==='none'?undefined:share;}});Object.defineProperty(navigator,'canShare',{configurable:true,get(){return window.__shareMode==='none'?undefined:can;}});
}catch(e){console.error('gate 584 init: '+e);}};
// the screen: the board's squares (the picture each <img> shows, or the sign), their colours, which two are washed, the way round, the grade's mark, the open bubble's words
const SCREEN=()=>{const vis=(e)=>{if(!e)return false;const q=e.getBoundingClientRect(),cs=getComputedStyle(e);return q.width>=1&&q.height>=1&&cs.visibility!=='hidden'&&cs.display!=='none';};const tx=(e)=>e?(e.innerText||'').replace(/\s+/g,' ').trim():null;
  const rgb=(c)=>{const m=/rgba?\(([\d.]+), ?([\d.]+), ?([\d.]+)/.exec(c||'');return m?[+m[1],+m[2],+m[3]]:null;};const q=(k,p)=>[...(p||document).querySelectorAll('[data-ct="'+k+'"]')].find(vis)||null;
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')&&getComputedStyle(d).visibility!=='hidden').sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];if(!g)return null;
  const cells=[...g.children].slice(0,64),cr=cells.map(e=>e.getBoundingClientRect()),r1=(v)=>Math.round(v*10)/10;
  const out={board:{l:r1(Math.min(...cr.map(x=>x.left))),t:r1(Math.min(...cr.map(x=>x.top))),r:r1(Math.max(...cr.map(x=>x.right))),b:r1(Math.max(...cr.map(x=>x.bottom)))},
    sq:cells.map(e=>{const im=e.querySelector('img');if(im)return window.__hs(String(im.src));const t=[...e.querySelectorAll('div')].map(d=>d.children.length?'':(d.textContent||'').trim()).filter(Boolean).join('');return t?('sign:'+t):'.';}),
    bg:cells.slice(0,2).map(e=>rgb(getComputedStyle(e).backgroundColor)),ov:[],flip:/h/.test(cells[56].innerText||''),badge:null,head:null,grade:null,why:null,pending:false};
  // what lies over a square: a layer that fills it and holds nothing (the wash of the move's two squares, the red under a king in check), with its colour and how much of it shows
  out.ov=cells.map(e=>[...e.children].filter(d=>{const s=d.style;return d.tagName==='DIV'&&s&&s.position==='absolute'&&/^0(px)?( 0(px)?)*$/.test(s.inset||'')&&!d.children.length&&!(d.textContent||'').trim();}).map(d=>{const cs=getComputedStyle(d),m=/rgba?\(([\d.]+), ?([\d.]+), ?([\d.]+)(?:, ?([\d.]+))?\)/.exec(cs.backgroundColor||'');return {c:m?[+m[1],+m[2],+m[3]]:null,a:m?(m[4]===undefined?1:+m[4]):0,img:cs.backgroundImage!=='none'};}).filter(o=>o.img||o.a>0));
  const bd=[...document.querySelectorAll('[data-ct="rev-badge"]')].find(vis);if(bd)out.badge={c:rgb(getComputedStyle(bd).backgroundColor),t:tx(bd)};
  const s=q('rev-grade-sheet');if(s){const h=q('rev-move-line',s),w=q('rev-why-txt',s);if(h){const b=h.querySelector('b');out.head=tx(b);out.grade=[...h.querySelectorAll('[title][aria-label]')].map(e=>e.getAttribute('aria-label')).join(',')||null;}if(w){out.why=tx(w);out.pending=w.getAttribute('data-pending')==='1'||getComputedStyle(w).visibility==='hidden';}}
  const cmp=document.querySelector('[data-ct="rev-compact"]');out.ply=cmp?+cmp.getAttribute('data-ply'):null;return out;};
const MORE=()=>{const r1=(v)=>Math.round(v*10)/10,s=document.querySelector('[data-ct="rev-sheet"]');if(!s)return null;const q=s.getBoundingClientRect();
  const rows=[...s.querySelectorAll('button')].map(c=>{const b=c.getBoundingClientRect();return {t:(c.innerText||'').replace(/\s+/g,' ').trim(),x:r1(b.left),y:r1(b.top),w:r1(b.width),h:r1(b.height),sw:c.scrollWidth,cw:c.clientWidth};});
  return {vw:innerWidth,vh:innerHeight,top:r1(q.top),bottom:r1(q.bottom),sh:s.scrollHeight,ch:s.clientHeight,rows};};
const SHEET=()=>{const r1=(v)=>Math.round(v*10)/10,s=document.querySelector('[role="dialog"][aria-label="Share a picture"]');if(!s)return null;const q=s.getBoundingClientRect();
  const hit=(e)=>{const b=e.getBoundingClientRect(),h=document.elementFromPoint(b.left+b.width/2,b.top+b.height/2);return !!h&&(h===e||e.contains(h));};
  const txt=[...s.querySelectorAll('*')].filter(e=>!e.closest('svg')&&[...e.childNodes].some(n=>n.nodeType===3&&/[\p{L}\p{N}]/u.test(n.textContent))).map(e=>{const b=e.getBoundingClientRect();return {t:(e.textContent||'').replace(/\s+/g,' ').trim().slice(0,200),fs:parseFloat(getComputedStyle(e).fontSize),l:r1(b.left),r:r1(b.right),t0:r1(b.top),b:r1(b.bottom),sw:e.scrollWidth,cw:e.clientWidth};}).filter(x=>x.r-x.l>0.5);
  const sw=s.querySelector('[role="switch"]');
  return {vw:innerWidth,vh:innerHeight,l:r1(q.left),t:r1(q.top),r:r1(q.right),b:r1(q.bottom),sh:s.scrollHeight,ch:s.clientHeight,more:!!document.querySelector('[data-ct="rev-sheet"]'),
    btn:[...s.querySelectorAll('button')].map(e=>{const b=e.getBoundingClientRect();return {t:(e.innerText||'').replace(/\s+/g,' ').trim(),al:e.getAttribute('aria-label')||'',w:r1(b.width),h:r1(b.height),l:r1(b.left),t0:r1(b.top),r:r1(b.right),b:r1(b.bottom),off:!!e.disabled,hit:hit(e),role:e.getAttribute('role')};}),
    names:sw?sw.getAttribute('aria-checked'):null,txt,note:(()=>{const n=s.querySelector('[role="status"]');return n?(n.innerText||'').replace(/\s+/g,' ').trim():null;})()};};
// ── in Node: the drawing's own layout, with a canvas that only keeps what it is asked ────────────────────────────────────────────────────────────────────────────────────
function nodeBlock(){const P='node TC-RV80a ';let src='';try{src=fs.readFileSync(SRC,'utf8');}catch(e){}const ln=src.split('\n'),a=ln.findIndex(l=>l.startsWith('const SHARE_W=')),z=ln.findIndex(l=>l.startsWith('const shareResult='));
  const end=(i)=>{let j=i+1;while(j<ln.length&&!/^(async\s+function\s|function\s|const\s|let\s|var\s|\/\*|\/\/)/.test(ln[j]))j++;return j;};   // a declaration runs to the next one, or to the next remark
  const decl=(n)=>{const i=ln.findIndex(l=>l.startsWith('const '+n+'='));return i<0?'':ln.slice(i,end(i)).join('\n');};
  if(!L.say(a>=0&&z>a,P+'PRECONDITION the app\'s source holds the drawing (SHARE_W to shareResult: '+(a>=0&&z>a?(end(z)-a)+' lines':'not found')+' in '+path.basename(SRC)+')'))return;
  let CTX=null;const mk=(wide)=>{const ops=[],st={font:'',fillStyle:'',textAlign:'left',textBaseline:'alphabetic',globalAlpha:1},px=()=>+((/(\d+(?:\.\d+)?)px/.exec(st.font)||[0,10])[1]),wt=()=>+((/^(\d+)\s/.exec(st.font)||[0,400])[1]);
    const cw=(ch)=>wide?0.66:/[ilI.,:;'!|]/.test(ch)?0.3:/[mwMW%]/.test(ch)?0.9:/[A-Z]/.test(ch)?0.68:/\d/.test(ch)?0.58:ch===' '?0.3:0.56,mw=(t)=>{let w=0;for(const ch of String(t))w+=cw(ch);return w*px()*(1+(wt()-400)/400*0.1);};
    const g={ops,measureText:(t)=>({width:mw(t)}),fillText(t,x,y,m){const w=mw(t),p=px();ops.push({op:'t',t:String(t),x,y,px:p,wt:wt(),al:st.textAlign,bl:st.textBaseline,w,asc:st.textBaseline==='middle'?p*0.5:p*0.8,desc:st.textBaseline==='middle'?p*0.5:p*0.22,fill:st.fillStyle,mw:m===undefined?null:m});},
      fillRect(x,y,w,h){ops.push({op:'r',x,y,w,h,fill:st.fillStyle,a:st.globalAlpha});},drawImage(im,x,y,w,h){ops.push({op:'i',k:String(im),x,y,w,h});}};
    for(const k of ['strokeText','strokeRect','save','restore','beginPath','closePath','moveTo','lineTo','arcTo','arc','rect','fill','stroke','clip','setLineDash'])g[k]=()=>{};g.createRadialGradient=()=>({addColorStop(){}});
    for(const k of Object.keys(st))Object.defineProperty(g,k,{get(){return st[k];},set(v){st[k]=v;}});for(const k of ['strokeStyle','lineWidth','shadowColor','shadowBlur','shadowOffsetY','lineCap'])g[k]=0;return g;};
  let X=null;try{X=new Function('document','window','PIECE_SETS','effLabel','atob',[decl('UNI'),decl('HL_SEL'),decl('GRAPH_FILL'),decl('GRAPH_MARK'),decl('GRADE_INK'),ln.slice(a,end(z)).join('\n'),'return {sharePicture,shareResult,SHARE_FS};'].join('\n'))({createElement:()=>({width:0,height:0,getContext:()=>CTX})},{},{classic:{}},(c)=>c&&c.label,(s)=>Buffer.from(s,'base64').toString('binary'));}catch(e){L.say(false,P+'the drawing runs in Node: '+String(e).slice(0,200));return;}
  const LAD=[['Brilliant','#22d3ee','!!'],['Great','#5d93e8','!'],['Best','#6fd66f','\u2605'],['Excellent','#9fcf6f','\u2713'],['Good','#c9d06a','\u00b7'],['Book','#9aa6b2','\u2261'],['Inaccuracy','#f0cf5e','?!'],['Miss','#f08a5d','\u00d7'],['Mistake','#f0a24e','?'],['Blunder','#ec5c4e','??']];
  const start=()=>{const B=[],back=['r','n','b','q','k','b','n','r'];for(let r=0;r<8;r++){B.push([]);for(let c=0;c<8;c++)B[r].push(r===0?{t:back[c],c:'b'}:r===1?{t:'p',c:'b'}:r===6?{t:'p',c:'w'}:r===7?{t:back[c],c:'w'}:null);}return B;};
  const NAME=require('../app-settings').appName(),base={app:NAME,light:'#dbe7f0',dark:'#587fa0',accent:'#8fc4ec',names:null},WIDE='W'.repeat(9)+' '+Array.from({length:14},()=>'mmmmmmmmm').join(' ');
  const mv=(o)=>Object.assign({},base,{kind:'move',cls:{label:'Brilliant',c:'#22d3ee',i:'!!'},moveTxt:'16. Qb8+',why:'White gives up the queen on b8. It is mate in two: 16.Qb8+ Nxb8 17.Rd8 mate.',board:start(),flip:false,last:{fr:6,fc:4,tr:4,tc:4}},o);
  const rv=(o)=>Object.assign({},base,{kind:'review',res:{short:'1-0',words:'White won by checkmate'},opening:'Philidor Defense',acc:{w:'98.1%',b:'71.3%'},counts:LAD.map(([label,c,i],k)=>({label,c,i,w:k%3,b:(k*7)%11})),analysis:Array.from({length:33},(_,i)=>({evalAfter:Math.sin(i/3)*4,cls:{label:LAD[i%10][0]}})),bookN:4},o);
  const MODELS=[['a move',mv({})],['a move with no line of why',mv({why:''})],['the longest move and grade with 150 of the widest letters of why',mv({cls:{label:'Inaccuracy',c:'#f0cf5e',i:'?!'},moveTxt:'128\u2026 Qa1xb2#',why:WIDE})],
    ['the same with names of 40 letters, the board turned and a king in check',mv({cls:{label:'Blunder',c:'#ec5c4e',i:'??'},moveTxt:'128\u2026 exd8=Q+',why:WIDE,names:{w:N40,b:N40},flip:true,check:{r:0,c:4,mate:false}})],['a mate',mv({moveTxt:'17. Rd8#',why:'Checkmate.',check:{r:0,c:4,mate:true}})],['a review',rv({})],
    ['a review with names of 40 letters, a long opening and no result',rv({names:{w:N40,b:N40},opening:'Queen\u2019s Gambit Declined: Semi-Tarrasch Defense, Exchange Variation, Main Line with a very long tail',res:{short:'',words:''}})],['a review under an app name of 46 letters',rv({app:'Z'.repeat(46)})]];
  for(const wide of [false,true])for(const [nm,M] of MODELS){let P1=null,err=null;try{CTX=mk(wide);X.sharePicture(M,{glyphs:true});P1=parse(CTX.ops);}catch(e){err=String(e).slice(0,160);}
    const bad=err?[err]:faults(P1,null);if(P1&&M.kind==='move'){const B=P1.board;if(!B||B.size<512||B.x<SHARE_PAD_MIN||B.r>PW-SHARE_PAD_MIN||B.b>PH-120)bad.push('the board is '+(B?B.size+' wide at '+r1(B.x)+','+r1(B.y):'missing'));}
    L.say(!bad.length,P+nm+(wide?', every letter 0.66 em wide':'')+': '+(P1?P1.T.length:0)+' texts, each '+X.SHARE_FS+' px or more, inside the picture, none over another'+(M.kind==='move'&&P1&&P1.board?', the board '+P1.board.size+' wide and clear of them':''),bad.slice(0,6));}
  CTX=mk(false);X.sharePicture(mv({app:OTHER.name}),{glyphs:true});const T=CTX.ops.filter(o=>o.op==='t').map(o=>o.t);
  L.say(T.includes(OTHER.name)&&!T.some(t=>t.includes(NAME))&&T.includes('Brilliant')&&T.includes('16. Qb8+'),P+'the name at the foot is the model\'s, written as text beside the grade and the move',T.filter(t=>t.length>2).slice(0,12));
  const res=(R,last,live)=>X.shareResult({headers:{Result:R},plies:[{san:last}],meta:live?{live:{}}:null});
  const r=[res('1-0','Rd8#'),res('0-1','Qh4'),res('1/2-1/2','Kg2'),res('*','e4',true),res('*','e4')].map(x=>x.short+'|'+x.words);
  L.say(r.join(' / ')==='1-0|White won by checkmate / 0-1|Black won / \u00bd-\u00bd|Draw / |In progress / |',P+'the result in figures and words: '+r.join(' / '));}
const SHARE_PAD_MIN=40;
// ── on the screen ────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const dialog=(b)=>b.page.locator('[role="dialog"][aria-label="Share a picture"]');const sheetBtn=(b,re)=>dialog(b).locator('button',{hasText:re}).first();
async function openSheet(b){if(await dialog(b).count())return true;try{await b.tapCt('rev-more',450);const row=b.page.locator('[data-ct="rev-sheet"] button',{hasText:/^Share a picture$/}).first();await row.waitFor({state:'visible',timeout:5000});await row.scrollIntoViewIfNeeded();await b.settle(450);await row.click();
    await dialog(b).waitFor({state:'visible',timeout:6000});await b.page.waitForFunction(()=>{const s=document.querySelector('[role="dialog"][aria-label="Share a picture"]');return !!s&&[...s.querySelectorAll('button')].some(x=>/^Share the whole review$/.test((x.innerText||'').trim())&&!x.disabled);},null,{timeout:8000});await b.settle(450);return true;}catch(e){L.note('the share sheet did not open: '+String(e).slice(0,140));await b.page.mouse.click(8,8).catch(()=>{});await b.settle(300);return false;}}
async function closeSheet(b){if(await dialog(b).count()){await dialog(b).locator('button[aria-label="Close"]').click().catch(()=>{});await b.settle(350);}}
// one tap on a button of the sheet, under one kind of share list; what the list was handed, what was drawn, what was saved, what was asked of the network meanwhile
async function tap(b,re,mode,o){o=o||{};if(!(await openSheet(b)))return {calls:[],draw:[],saves:[],reqs:[],png:null,pic:{ok:false,why:'no sheet'},P:parse([]),sheet:null};
  if(o.names){await dialog(b).locator('[role="switch"]').click();await b.settle(250);}
  await b.page.evaluate((m)=>{window.__shareMode=m;window.__draw.length=0;window.__shareCalls.length=0;window.__saves.length=0;},mode||'files');
  const reqs=[],on=(q)=>{const u=q.url();if(!/^(data|blob):/.test(u))reqs.push(u.slice(0,140));};b.page.on('request',on);
  const dlP=(mode==='none'||mode==='refuse')?b.page.waitForEvent('download',{timeout:7000}).catch(()=>null):null;
  await sheetBtn(b,re).click({timeout:5000}).catch(e=>L.note('tap: '+String(e).slice(0,120)));
  let dl=null;if(dlP)dl=await dlP;else await b.page.waitForFunction(()=>window.__shareCalls.length>0&&window.__shareCalls[0].done,null,{timeout:7000}).catch(()=>{});
  await b.settle(450);b.page.off('request',on);
  const r=await b.page.evaluate(()=>({calls:window.__shareCalls.map(c=>Object.assign({},c)),draw:window.__draw.slice(),saves:window.__saves.slice()}));r.sheet=await b.page.evaluate(SHEET);
  let png=null;const f0=r.calls[0]&&r.calls[0].files&&r.calls[0].files[0];if(f0&&f0.b64){png=Buffer.from(f0.b64,'base64');}for(const c of r.calls)for(const f of (c.files||[]))f.b64=f.b64?('('+f.b64.length+' letters)'):'';
  if(dl){r.dlName=dl.suggestedFilename();const f=path.join(os.tmpdir(),'g584-'+process.pid+'-'+Date.now()+'.png');try{await dl.saveAs(f);png=fs.readFileSync(f);fs.unlinkSync(f);}catch(e){L.note('the saved file could not be read: '+String(e).slice(0,100));}}
  if(png&&process.env.CT_G584_KEEP&&o.keep){try{fs.mkdirSync(process.env.CT_G584_KEEP,{recursive:true});fs.writeFileSync(path.join(process.env.CT_G584_KEEP,o.keep+'.png'),png);}catch(e){}}
  return Object.assign(r,{reqs,png,pic:readPng(png),P:parse(r.draw)});}
const noName=(R,names)=>{const hay=[].concat(R.P.T.map(t=>t.t),R.calls[0]?[R.calls[0].title,R.calls[0].text,R.calls[0].url].concat((R.calls[0].files||[]).map(f=>f.name)):[],R.dlName?[R.dlName]:[]).map(String);return names.filter(n=>hay.some(h=>h.toLowerCase().includes(n.slice(0,8).toLowerCase())));};
// a move's picture against the screen it was made on: one line for the words, one for the board; returns what it read
function movePicture(P0,R,scr,want){const T=R.P.off.map(t=>t.t),why=want.why===undefined?null:words(want.why);
  const i0=T.indexOf(want.move),i1=T.indexOf(want.name),got=i0>=0&&i1>i0?words(T.slice(i0+1,i1).join(' ')):null,fb=faults(R.P,R.pic);
  const okW=R.pic.ok&&R.pic.w===PW&&R.pic.h===PH&&T.includes(want.grade)&&i0>=0&&(why===null||got===why)&&T.includes(want.name)&&!/\byou(r)?\b/i.test(got||'')&&!fb.length;
  L.say(okW,P0+'the picture of '+want.move+' ('+want.what+') is '+R.pic.w+' by '+R.pic.h+' and reads whole: "'+want.grade+'", "'+want.move+'", the line "'+(got===null?'?':got)+'"'+(why===null?'':(got===why?' as the bubble has it':' (the bubble: "'+why+'")'))+', '+R.P.T.length+' texts, each '+r1(MINPX)+' px or more, painted, inside the picture',{faults:fb.slice(0,5),texts:T.slice(0,8)});
  const bf=boardFaults(R.P,R.pic,scr);
  L.say(!bf.bad.length&&bf.same===64&&bf.painted===64&&!!scr&&scr.sq.filter(x=>x!=='.').length>=2,P0+'its board is the screen\'s, square by square: '+bf.same+' of 64 squares hold what the screen holds ('+(scr?scr.sq.filter(x=>x!=='.').length:0)+' pieces), '+bf.painted+' of 64 painted so',bf.bad.slice(0,5));
  return {got,T};}
function otherBundle(){const dir=fs.mkdtempSync(path.join(os.tmpdir(),'g584-')),set=path.join(dir,'settings.json'),out=path.join(dir,'other.js');fs.writeFileSync(set,JSON.stringify(OTHER));
  const no=(/#\d{3,4}(?= - 20\d\d-)/.exec(fs.readFileSync(APP,'utf8'))||['#999'])[0],env=Object.assign({},process.env,{CT_OUT:out,CT_SETTINGS:set,CT_RUNID:'gate-584-trial'});for(const k of ['CT_APP','CT_STAMP_TIME','CT_SRC'])delete env[k];
  const r=cp.spawnSync('bash',[path.join(ROOT,'gates','build.sh'),no],{cwd:ROOT,env,encoding:'utf8',timeout:110000});return {dir,out,ok:r.status===0&&/BUILD OK/.test(r.stdout||'')&&fs.existsSync(out),log:((r.stdout||'')+(r.stderr||'')).slice(-300)};}
// the settings the bundle under test was built with: its one object that holds shortName (gate 516's reader)
const appSet=()=>{try{const js=fs.readFileSync(APP,'utf8'),i=js.search(/shortName["']?:/);if(i<0)return null;let a=js.lastIndexOf('{',i),d=0,q=null,b=a;for(;b<js.length;b++){const c=js[b];if(q){if(c==='\\')b++;else if(c===q)q=null;continue;}if(c==='"'||c==="'"||c==='`')q=c;else if(c==='{')d++;else if(c==='}'&&--d===0)break;}
    const S=new Function('return ('+js.slice(a,b+1)+')')();return S&&typeof S.name==='string'&&typeof S.address==='string'?S:null;}catch(e){return null;}};

L.run(async()=>{
  nodeBlock();
  if(ONLY==='node'){L.note('CT_G584_ONLY=node: the Node lines alone - a part, never the suite');return;}
  const V=(process.env.CT_G584_GEOS||Object.keys(CELLS).join(',')).split(',').filter(Boolean);if(V.length<Object.keys(CELLS).length)L.note('CT_G584_GEOS='+V.join(',')+': some sizes only - a part, never the suite');
  const SET=appSet();const REF={};   // what his phone's picture of 16.Qb8+ said, for the other sizes
  const store=(x)=>RV.ownStore(Object.assign({ct_evalcache:Object.assign({},RV.ownCache(),AG.cache(['g4-club-b']))},x||{}));
  for(const cn of V){const c=CELLS[cn];if(!c)throw new Error('no size '+cn);const P=cn+' TC-RV80';
    const b=await L.launch({geo:c.geo,store:store(),name:'g584-'+cn});await b.ctx.addInitScript(INIT);let heard=0;b.page.on('request',()=>{heard++;});await b.open();
    const scr=()=>b.page.evaluate(SCREEN);RV.keepGradeOpen(!!c.full);const look=async(tag)=>{if(process.env.CT_G584_KEEP){try{fs.mkdirSync(process.env.CT_G584_KEEP,{recursive:true});await b.page.screenshot({path:path.join(process.env.CT_G584_KEEP,cn+'-'+tag+'.png')});}catch(e){}}};   // a look at a sheet, only when the pictures are asked for
    let own=null;try{own=await RV.openOwn(b,'wonW',{as:'opera'});}catch(e){L.note(P+' '+String(e).slice(0,160));}
    const sum=await b.page.evaluate(()=>{const r=window.__ctReview,S=r&&r.summary;const a=(k)=>{const e=[...document.querySelectorAll('[data-ct="rev-acc-'+k+'"]')].find(x=>x.getBoundingClientRect().width>0);return e?(e.innerText||'').replace(/\s+/g,'').trim():null;};
      return r?{w:r.headers&&r.headers.White,b:r.headers&&r.headers.Black,res:r.headers&&r.headers.Result,open:r.openingName&&r.openingName.name,accW:a('w'),accB:a('b'),cw:S&&S.w&&S.w.counts,cb:S&&S.b&&S.b.counts,last:r.plies.length?r.plies[r.plies.length-1].san:null,path:r.engine&&r.engine.path,ev:r.analysis.map(x=>x.evalAfter)}:null;});
    L.say(!!own&&!!sum&&sum.w===RV.OWN_NAME&&sum.b===RV.OPP_NAME&&/%$/.test(sum.accW||'')&&/%$/.test(sum.accB||''),P+' PRECONDITION his own Opera Game, won as White, is open from its recorded review: '+(sum&&(sum.w+' against '+sum.b+', '+sum.accW+' and '+sum.accB)),sum&&{path:sum.path,res:sum.res,open:sum.open});
    await RV.startReview(b).catch(e=>L.note(P+' '+String(e).slice(0,140)));await RV.goPly(b,31);await b.settle(500);const s0=await scr();
    // ── b: the row ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
    await b.tapCt('rev-more',500).catch(e=>L.note(P+' '+String(e).slice(0,120)));const m=await b.page.evaluate(MORE),row=m&&m.rows.find(x=>x.t==='Share a picture'),cp0=m&&m.rows.find(x=>/^(Copy this game|Copied)$/.test(x.t));
    await look('more-sheet');
    L.say(!!m&&!!cp0,P+'b DENOMINATOR Review\'s More sheet is open and holds Copy this game ('+(m?m.rows.length+' rows, '+m.sh+' in '+m.ch:'no sheet')+')',m&&m.rows.map(x=>x.t));
    const beside=!!row&&!!cp0&&Math.abs(row.y-cp0.y)<=0.5&&Math.abs(row.h-cp0.h)<=0.5&&row.x>cp0.x;
    if(c.full){const one=m?m.rows.filter(x=>/^(Flip board|New game)$/.test(x.t)).map(x=>x.h):[];
      L.say(!!row&&beside&&row.h>=44&&row.w>=44&&row.sw<=row.cw+1&&one.length>0&&Math.abs(row.h-Math.min(...one))<=0.5&&m.sh<=m.ch+1&&m.bottom<=m.vh+0.5,P+'b Share a picture stands beside Copy this game on one line ('+(row?row.w+' by '+row.h+' at '+row.x+','+row.y:'no such row')+'; Copy this game '+(cp0?cp0.w+' by '+cp0.h+' at '+cp0.x+','+cp0.y:'-')+'), its words on one line like every other row ('+one.join(' and ')+' tall), and the sheet does not scroll: '+(m?m.sh+' in '+m.ch:'-'),row);}
    else{const its=m?m.rows.filter(x=>/^((Show|Hide) best move|(Show|Hide) the engine.s line|Play the computer from here|Play vs Computer|Flip board|Copy this game|Copied|Share a picture|Eval bar|Menu and settings|New game)/.test(x.t)):[],low=its.filter(x=>!(x.h>=44)||x.sw>x.cw+1),fits=cn==='w761h375'||(!!m&&m.sh<=m.ch+1);   // sideways the sheet scrolled before this row came (gate 38 reads its reach there); on the narrowest phone and in a computer's window it fits
      L.say(!!row&&row.h>=44&&row.w>=44&&row.sw<=row.cw+1&&row.x>=0&&row.x+row.w<=m.vw+0.5&&its.length===9&&!low.length&&fits,P+'b Share a picture stands in More, '+(row?row.w+' by '+row.h:'not there')+(beside?', beside Copy this game':', a cell of its own after Copy this game')+'; each of the '+its.length+' rows is 44 or more tall ('+[...new Set(its.map(x=>x.h))].join(', ')+') with its words inside it, and the sheet '+(cn==='w761h375'?'is '+(m?m.sh+' in '+m.ch:'-')+' here':'does not scroll: '+(m?m.sh+' in '+m.ch:'-')),{row,low});}
    await b.page.mouse.click(8,8).catch(()=>{});await b.settle(450);
    // ── c: the sheet ────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
    const up=await openSheet(b),sh=up?await b.page.evaluate(SHEET):null,s1=await scr();const btn=(re)=>sh&&sh.btn.find(x=>re.test(x.t));
    await look('share-sheet');
    const bm=btn(/^Share this move$/),br=btn(/^Share the whole review$/),bn=btn(/^Add names$/),bx=sh&&sh.btn.find(x=>x.al==='Close'),all=[bm,br,bn,bx];
    const small=sh?sh.txt.filter(x=>!(x.fs>=12)):[],cut=sh?sh.txt.filter(x=>x.sw>x.cw+1||x.l<sh.l-0.5||x.r>sh.r+0.5||x.t0<sh.t-0.5||x.b>sh.b+0.5):[];
    L.say(!!sh&&all.every(x=>!!x&&x.h>=44&&x.w>=44&&x.hit&&x.l>=sh.l-0.5&&x.r<=sh.r+0.5&&x.t0>=sh.t-0.5&&x.b<=sh.b+0.5)&&!bm.off&&!br.off&&bn.role==='switch'&&sh.names==='false'&&!sh.more&&!sh.note,P+'c a tap on the row closes More and opens the sheet: Share this move ('+(bm?bm.w+' by '+bm.h:'-')+'), Share the whole review ('+(br?br.w+' by '+br.h:'-')+'), the switch Add names ('+(bn?bn.w+' by '+bn.h:'-')+', '+(sh&&sh.names==='false'?'off':'not off')+') and the cross ('+(bx?bx.w+' by '+bx.h:'-')+'), each taking its tap',sh&&sh.btn);
    L.say(!!sh&&sh.txt.length>=4&&!small.length&&!cut.length&&sh.l>=-0.5&&sh.r<=sh.vw+0.5&&sh.t>=-0.5&&sh.b<=sh.vh+0.5&&sh.sh<=sh.ch+1,P+'c every word on it is 12 or more ('+(sh?[...new Set(sh.txt.map(x=>x.fs))].sort((p,q)=>p-q).join(', '):'-')+'), none is cut, and the sheet is inside the screen with nothing to scroll ('+(sh?[sh.l,sh.t,sh.r,sh.b].join(',')+' of '+sh.vw+' by '+sh.vh:'-')+')',{small,cut});
    const same=(p,q)=>!!p&&!!q&&['l','t','r','b'].every(k=>Math.abs(p.board[k]-q.board[k])<=0.5);
    // ── d: off each time ────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
    let on1=null,on2=null;if(up){await dialog(b).locator('[role="switch"]').click().catch(()=>{});await b.settle(250);on1=(await b.page.evaluate(SHEET)||{}).names;await closeSheet(b);}const s2=await scr();if(await openSheet(b))on2=(await b.page.evaluate(SHEET)||{}).names;
    L.say(on1==='true'&&on2==='false',P+'d Add names switches on with a tap ('+on1+') and is off again when the sheet opens again ('+on2+')');
    L.say(same(s0,s1)&&same(s0,s2)&&s0.board.r-s0.board.l>100,P+'c the board stands where it stood, before More, under the sheet and after it ('+(s0?[s0.board.l,s0.board.t,s0.board.r,s0.board.b].join(','):'-')+')',{with:s1&&s1.board,after:s2&&s2.board});
    // ── e to j: the picture of 16.Qb8+ ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
    const A=await tap(b,/^Share this move$/,'files',{keep:cn+'-move'}),C=A.calls[0],F=C&&C.files&&C.files[0],T=A.P.off.map(t=>t.t);
    L.say(A.calls.length===1&&!!C&&C.inTap===true&&C.active===true&&C.files.length===1&&!!F&&F.isFile&&F.type==='image/png'&&/\.png$/.test(F.name)&&F.size>20000&&A.pic.ok&&A.pic.w===PW&&A.pic.h===PH,P+'e a tap on Share this move hands the share list one file while the tap is still being handled ('+(C?C.ms+' ms after it':'no call')+'): '+(F?F.name+', '+F.type+', '+F.size+' bytes':'no file')+', a PNG of '+A.pic.w+' by '+A.pic.h,C||A.pic);
    L.say(!!C&&!!SET&&C.title===SET.name&&String(C.url).split('#')[0]===SET.address&&/^https:\/\/.+\/$/.test(SET.address)&&/^g=[\w-]{9,}$/.test(String(C.url).split('#')[1]||'')/* batch 18 RV86, jobs/a-shared-game-opens-with-one-tap-2026-12-24: the game stands behind the # of the app's address; gate 618 reads what it holds */&&C.keys.join(',')==='files,text,title,url'&&!!s0&&!!s0.badge&&typeof C.text==='string'&&C.text.length<=60,P+'e with it go the app\'s name ("'+(C&&C.title)+'"), its address with the game behind it ('+(C&&C.url)+') and "'+(C&&C.text)+'", and nothing else',C&&C.keys);
    if(c.full)L.say(heard>0&&A.reqs.length===0,P+'f nothing was asked of the network while the picture was made and handed over (the page\'s own '+heard+' requests before it were heard)',A.reqs.slice(0,4));
    const names=[RV.OWN_NAME,RV.OPP_NAME],leak=noName(A,names);
    if(c.full){const head=s0&&s0.head,grade=s0&&s0.grade,i0=T.indexOf(head),i1=SET?T.indexOf(SET.name):-1,why=i0>=0&&i1>i0?words(T.slice(i0+1,i1).join(' ')):null,fb=faults(A.P,A.pic);
      L.say(!!head&&/^16\. Qb8\+$/.test(head)&&!!grade&&T.includes(grade)&&i0>=0&&!!C&&C.text===grade+': '+head,P+'g it says the grade\'s word and the move as the bubble on the screen has them: "'+grade+'" and "'+head+'"',T.slice(0,6));
      L.say(!!why&&why.length>=12&&/^(White|Black)\b/.test(why)&&!/\byou(r)?\b/i.test(why)&&!!s0.why&&/\bYou\b/.test(s0.why),P+'g then the review\'s own line with the side\'s name, never "You": "'+why+'" (the bubble, to him: "'+(s0&&s0.why)+'")');
      L.say(!!SET&&T.includes(SET.name)&&T.indexOf('Review your own games, free')===i1+1&&A.P.logo===1,P+'g at the foot the app\'s name as its settings have it ("'+(SET&&SET.name)+'"), "Review your own games, free" and one mark beside them',T.slice(-3));
      // WB14 (batch 18, B54): the mark is the app's icon, his own picture, where Home's queen stood: six places of it in the picture against the same six of the file the app loads
      const mk=A.P.mark,at6=[[0.21,0.42],[0.5,0.62],[0.5,0.2],[0.5,0.9],[0.08,0.5],[0.92,0.5]],icon=mk?await b.page.evaluate(async([sz,at])=>{const i=new Image();i.src='./icon-192.png';await i.decode();const c=document.createElement('canvas');c.width=c.height=sz;const g=c.getContext('2d');g.drawImage(i,0,0,sz,sz);
          return at.map(([u,v])=>{const d=g.getImageData(Math.round(u*sz)-2,Math.round(v*sz)-2,5,5).data,s=[0,0,0];for(let k=0;k<100;k+=4)for(let q=0;q<3;q++)s[q]+=d[k+q]/25;return s.map(Math.round);});},[Math.round(mk.w),at6]).catch(()=>[]):[];
      const drawn=mk?at6.map(([u,v])=>{const s=[0,0,0];for(let y=-2;y<=2;y++)for(let x=-2;x<=2;x++){const p=A.pic.at(Math.round(mk.x+u*mk.w)+x,Math.round(mk.y+v*mk.h)+y);for(let q=0;q<3;q++)s[q]+=p[q]/25;}return s.map(Math.round);}):[];
      L.say(!!mk&&Math.abs(mk.w-mk.h)<0.5&&mk.w>=80&&icon.length===6&&drawn.every((c,i)=>near(c,icon[i],28))&&icon[0][1]>90&&icon[4][1]<30,P+'g the mark is the app\'s icon, '+(mk?Math.round(mk.w)+' wide':'not there')+': an ear, the trunk, the crown, the foot and the red on both sides are what they are in icon-192.png (WB14)',{drawn,icon});
      L.say(!fb.length&&A.P.T.length>=20,P+'g all '+A.P.T.length+' texts are '+r1(MINPX)+' px or more (12 points when the picture is 375 wide; the smallest is '+Math.min(...A.P.T.map(t=>t.px))+'), inside the picture, painted, and none stands over another or over the board',fb.slice(0,6));
      const bf=boardFaults(A.P,A.pic,s0),B=A.P.board,np=s0?s0.sq.filter(x=>x!=='.').length:0,gc=s0&&s0.badge&&s0.badge.c;
      const wash=s0?s0.ov.map((o,i)=>o.some(x=>!x.img&&near(x.c,gc,3)&&Math.abs(x.a-0.3)<0.06)?i:-1).filter(i=>i>=0):[],red=s0?s0.ov.map((o,i)=>o.some(x=>!x.img&&x.c&&x.c[0]>x.c[1]+100&&x.a>0.5)?i:-1).filter(i=>i>=0):[];   // the move's two squares, washed in the grade's colour; the king in check, on red
      L.say(!!B&&B.size>=760&&B.x>=40&&B.r<=PW-40&&A.P.pics===np&&np>=20,P+'h the picture holds a board of 64 squares, '+(B?B.size+' wide':'none')+', with '+A.P.pics+' pieces drawn from the pictures the screen\'s '+np+' pieces show',B&&{x:B.x,y:B.y});
      L.say(!bf.bad.length&&bf.same===64&&bf.painted===64&&s0.flip===false&&wash.length===2&&red.length===1,P+'h square by square it is the board on the screen: '+bf.same+' of 64 hold what the screen holds, '+bf.painted+' of 64 are painted so (the screen\'s two colours '+(s0&&s0.bg.map(x=>x.join(',')).join(' and '))+', the move\'s '+wash.length+' squares washed in the grade\'s colour, the king it checks on red, ink only where a piece stands), White at the foot as on the screen',bf.bad.slice(0,6));
      // i: the square the move went to: the washed one that holds a piece (b8)
      const to=wash.filter(i=>s0.sq[i]!=='.')[0],K=to%8,R=Math.floor(to/8),fx=B?B.x+K*B.S:0,fy=B?B.y+R*B.S:0;
      const fr=(B&&A.pic.ok&&to!=null)?[A.pic.at(fx+3,fy+B.S/2),A.pic.at(fx+B.S/2,fy+B.S-3)]:[];const bd=A.P.badge;
      L.say(!!gc&&to!=null&&fr.length===2&&fr.every(x=>near(x,gc,6))&&!!bd&&bd.t===s0.badge.t&&bd.px>=MINPX&&bd.x>fx+B.S*0.4&&bd.x<fx+B.S*1.3&&bd.y>fy-B.S*0.4&&bd.y<fy+B.S*0.5,P+'i the square the move went to is framed in the grade\'s colour ('+(gc&&gc.join(','))+' on the screen\'s badge, '+fr.map(x=>x.join(',')).join(' and ')+' in the picture) and carries its sign "'+(bd&&bd.t)+'" on its corner',{to,bd:bd&&{x:r1(bd.x),y:r1(bd.y),px:bd.px}});
      L.say(!leak.length&&!!F&&/^[a-z0-9-]+-16-Qb8\.png$/.test(F.name),P+'j with the switch off there is no player\'s name in the picture, in the file\'s name ('+(F&&F.name)+') or in the words sent with it',leak);
      REF.T=T.slice();REF.grid=A.P.grid.map(r=>r.join(' ')).join('|');
      const N=await tap(b,/^Share this move$/,'files',{names:true,keep:cn+'-move-names'}),NT=N.P.off.map(t=>t.t),leak2=N.calls[0]?names.filter(n=>[N.calls[0].title,N.calls[0].text,N.calls[0].url,N.calls[0].files[0]&&N.calls[0].files[0].name].some(h=>String(h).includes(n.slice(0,8)))):['no call'];
      L.say(names.every(n=>NT.includes(n))&&!leak2.length&&!faults(N.P,N.pic).length&&!!N.P.board&&N.P.board.size>=640,P+'j with the switch on both names stand in the picture, whole ('+names.join(' and ')+'), the board still '+(N.P.board&&N.P.board.size)+' wide, and still none in the file\'s name or the words',{faults:faults(N.P,N.pic).slice(0,4),leak2});
      // ── l: the whole review ───────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
      const W=await tap(b,/^Share the whole review$/,'files',{keep:cn+'-review'}),WT=W.P.T,wt=WT.map(t=>t.t),WC=W.calls[0],wfb=faults(W.P,W.pic);
      const rowOf=(g)=>{const n=WT.find(t=>t.t===g);if(!n)return null;const q=WT.filter(t=>t!==n&&/^\d+$/.test(t.t)&&Math.abs((t.top+t.bot)/2-(n.top+n.bot)/2)<12);const l=q.filter(t=>t.r<n.l).sort((p,q2)=>q2.r-p.r)[0],r=q.filter(t=>t.l>n.r).sort((p,q2)=>p.l-q2.l)[0];return [l?+l.t:null,r?+r.t:null];};
      const cnt=L.GRADES.map(g=>[g,rowOf(g),[sum.cw[g]||0,sum.cb[g]||0]]),cbad=cnt.filter(([g,got,want])=>!got||got[0]!==want[0]||got[1]!==want[1]);
      L.say(W.pic.ok&&W.pic.w===PW&&W.pic.h===PH&&!!WC&&WC.files.length===1&&/-review\.png$/.test(WC.files[0].name)&&wt.includes('Game review')&&wt.includes(sum.accW)&&wt.includes(sum.accB)&&wt.filter(t=>t==='accuracy').length===2&&wt.indexOf('White')>=0&&wt.indexOf('Black')>wt.indexOf('White')&&WT.find(t=>t.t===sum.accW).l<WT.find(t=>t.t===sum.accB).l,
        P+'l Share the whole review makes a picture of '+W.pic.w+' by '+W.pic.h+' with both accuracies as the summary screen has them: White '+sum.accW+' at the left, Black '+sum.accB+' at the right',wt.slice(0,12));
      L.say(!cbad.length&&cnt.length===10&&cnt.reduce((s,x)=>s+x[2][0]+x[2][1],0)>=20,P+'l each of the ten grades stands in it with its sign and the two counts the review has: '+cnt.map(([g,got])=>g+' '+(got?got.join('/'):'?')).join(', '),cbad);
      const op=words(sum.open),oi=op?wt.indexOf(op.split(' ')[0]):-1;
      L.say(sum.res==='1-0'&&wt.includes('1-0')&&wt.includes('White won by checkmate')&&!!op&&oi>=0&&words(wt.slice(oi,oi+op.split(' ').length).join(' '))===op&&!!SET&&wt.includes(SET.name)&&!wfb.length&&!noName(W,names).length,P+'l the result in figures and words ("1-0", "White won by checkmate"), the opening ("'+op+'") and the foot; '+WT.length+' texts, each '+r1(MINPX)+' px or more, painted, none over another, and no player\'s name',wfb.slice(0,5));
      const G=W.P.graph,gp=(G&&W.pic.ok)?{endTop:W.pic.at(G.x+G.w-22,G.y+G.h*0.25),endFoot:W.pic.at(G.x+G.w-22,G.y+G.h*0.9),startTop:W.pic.at(G.x+22,G.y+G.h*0.12),startFoot:W.pic.at(G.x+22,G.y+G.h*0.88)}:null,LT=[233,231,225],DK=[29,31,37];
      L.say(!!G&&G.w>=800&&G.h>=90&&!!gp&&sum.ev[sum.ev.length-1]>=6&&Math.abs(sum.ev[0])<1.5&&near(gp.endTop,LT,8)&&near(gp.endFoot,LT,8)&&near(gp.startTop,DK,8)&&near(gp.startFoot,LT,8),P+'l the graph ('+(G?G.w+' by '+G.h:'none')+') is drawn from White\'s side: where the game starts level the top is dark and the foot light, and at the end, which White won, it is light to the top',gp);
      // ── m: no share, a share list that refuses, one he closes ─────────────────────────────────────────────────────────────────────────────────────────────────────────
      const S1=await tap(b,/^Share this move$/,'none',{keep:cn+'-saved'}),n1=S1.sheet&&S1.sheet.note,nt=S1.sheet?S1.sheet.txt.find(x=>x.t===n1):null;
      L.say(S1.calls.length===0&&S1.saves.length===1&&/\.png$/.test(S1.dlName||'')&&S1.pic.ok&&S1.pic.w===PW&&S1.pic.h===PH&&S1.dlName===(F&&F.name),P+'m on a browser with no share the picture is saved instead: one file, '+S1.dlName+', a PNG of '+S1.pic.w+' by '+S1.pic.h,S1.saves);
      L.say(!!S1.sheet&&!!n1&&/^Saved\b/.test(n1)&&/cannot share/.test(n1)&&!!nt&&nt.fs>=12&&nt.sw<=nt.cw+1&&nt.l>=S1.sheet.l&&nt.r<=S1.sheet.r&&nt.b<=S1.sheet.b&&S1.sheet.b<=S1.sheet.vh+0.5&&S1.sheet.sh<=S1.sheet.ch+1,P+'m and one line on the sheet says so, whole: "'+n1+'" ('+(nt?nt.fs+' px, '+r1(nt.r-nt.l)+' wide in a sheet of '+r1(S1.sheet.r-S1.sheet.l):'-')+'); the sheet stays',nt);
      await closeSheet(b);const S3=await tap(b,/^Share this move$/,'closed'),n3=S3.sheet&&S3.sheet.note;
      L.say(S3.calls.length===1&&S3.saves.length===0&&!!S3.sheet&&!n3,P+'m a share list he closes himself: nothing is saved and no line is left ('+S3.saves.length+' saved, the line '+JSON.stringify(n3)+'); the sheet is still there for another try');
      const S2=await tap(b,/^Share this move$/,'closed2refuse'),n2=S2.sheet&&S2.sheet.note,S4=await tap(b,/^Share this move$/,'refuse'),n4=S4.sheet&&S4.sheet.note;
      L.say(S2.calls.length===1&&S2.saves.length===0&&!!n2&&/did not open/.test(n2)&&/[Tt]ap again/.test(n2)&&S4.calls.length===0&&S4.saves.length===1&&S4.pic.ok&&S4.pic.w===PW&&S4.pic.h===PH&&!!n4&&/^Saved\b/.test(n4),P+'m a share list that does not open: nothing is saved behind his back and the line says "'+n2+'"; his next tap saves the picture ('+S4.dlName+', '+S4.pic.w+' by '+S4.pic.h+') and the line says "'+n4+'"',{first:S2.saves,then:S4.saves});
      await closeSheet(b);
      // ── k: a mate and Black's move ────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
      for(const [ply,re,what] of [[33,/^17\. Rd8#$/,'a mate'],[32,/^16\u2026 Nxb8$/,'Black\'s move']]){await RV.goPly(b,ply);await b.settle(500);const s=await scr(),X=await tap(b,/^Share this move$/,'files',{keep:cn+'-'+(ply===33?'mate':'black')});
        L.say(!!s&&!!s.head&&re.test(s.head)&&!!s.grade,P+'k PRECONDITION the screen is at '+(s&&s.head)+', '+(s&&s.grade)+' ('+what+')');
        if(s&&s.head&&SET)movePicture(P+'k ',X,s,{move:s.head,grade:s.grade,name:SET.name,what});}
      // ── h: his game as Black, the board turned; l: the graph is still White's ─────────────────────────────────────────────────────────────────────────────────────────
      let ob=null;try{ob=await RV.openOwn(b,'lostB',{as:'opera'});await RV.startReview(b);await RV.goPly(b,31);await b.settle(500);}catch(e){L.note(P+' '+String(e).slice(0,160));}
      const sb=await scr(),XB=await tap(b,/^Share this move$/,'files',{keep:cn+'-move-as-black'}),lab=XB.P.board?XB.P.onB.filter(t=>t.px<XB.P.board.S*0.5&&/^[1-8]$/.test(t.t)).sort((p,q)=>p.top-q.top).map(t=>t.t).join(''):'';
      L.say(!!ob&&!!sb&&sb.flip===true&&lab==='12345678',P+'h PRECONDITION his game as Black is on the screen with the board turned, and the picture\'s rows run 1 to 8 from the top ('+lab+')');
      if(sb&&sb.head&&SET)movePicture(P+'h as Black: ',XB,sb,{move:sb.head,grade:sb.grade,name:SET.name,what:'the board his way round'});
      const WB=await tap(b,/^Share the whole review$/,'files',{keep:cn+'-review-as-black'}),GB=WB.P.graph,wbt=WB.P.T,aW=wbt.find(t=>/^\d+(\.\d+)?%$/.test(t.t)),gpb=(GB&&WB.pic.ok)?[WB.pic.at(GB.x+GB.w-22,GB.y+GB.h*0.25),WB.pic.at(GB.x+22,GB.y+GB.h*0.12)]:[];
      L.say(!!GB&&gpb.length===2&&near(gpb[0],LT,8)&&near(gpb[1],DK,8)&&!!aW&&aW.t===sum.accW&&wbt.map(t=>t.t).indexOf('White')<wbt.map(t=>t.t).indexOf('Black'),P+'l in the game he lost as Black the picture is still written from White\'s side: White '+(aW&&aW.t)+' at the left, and the graph light to the top at the end, which White won',gpb);
      // ── k: the longest line of why, and a promotion (one of the audit's games, pasted, so with no side: the bubble's line is the picture's) ────────────────────────────────────────────────────────────────
      let pasted=false;try{await RV.importPgn(b,AG.pgn('g4-club-b'),90000);await RV.startReview(b);pasted=true;}catch(e){L.note(P+' '+String(e).slice(0,160));}
      for(const [ply,re,what,tag] of [[21,/^11\. Qb3$/,'the longest line of why','longest-why'],[36,/^18\u2026 dxc1=Q$/,'a promotion','promotion']]){if(pasted){await RV.goPly(b,ply);await b.settle(600);}
        const s=await scr(),X=await tap(b,/^Share this move$/,'files',{keep:cn+'-'+tag});
        L.say(pasted&&!!s&&!!s.head&&re.test(s.head)&&!!s.why&&!s.pending&&(ply!==21||s.why.length>=100),P+'k PRECONDITION the pasted game is at '+(s&&s.head)+', '+(s&&s.grade)+' ('+what+'), its line '+(s&&s.why?s.why.length:0)+' letters long');
        if(s&&s.head&&SET)movePicture(P+'k ',X,s,{move:s.head,grade:s.grade,name:SET.name,what,why:s.why});}
      // ── s: a game read only part of the way [the second reader's finding 15, 24 Dec 2026]: its accuracies and counts are of its first moves, and the picture sent out said nothing of it ───────────────────
      await b.page.evaluate(()=>{window.__g584=window.__ctShare;});   // the last picture of a MOVE: block p draws from its model, and the one after this is of a whole review
      let half=null;try{await RV.importPgn(b,'[White "Sam Rivers"]\n[Black "You"]\n[Result "1-0"]\n\n1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Bxx6 dxc6 5. O-O f6 6. d4 exd4 1-0',90000);half=await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="rev-summary"]');return e?(e.innerText||'').replace(/\s+/g,' '):'';});await RV.startReview(b);await b.settle(300);}catch(e){L.note(P+' '+String(e).slice(0,160));}
      {const X=await tap(b,/^Share the whole review$/,'files',{keep:cn+'-review-half-read'}),T=X.P.T.map(t=>t.t),fb=faults(X.P,X.pic);
        L.say(/Couldn.t read past move 4\b/.test(half||'')&&T.includes('Not read past move 4')&&!T.some(t=>/^(1-0|White won)/.test(t))&&!fb.length,P+'s the review of a game read to move 3 only: its picture says "'+(T.find(t=>/past move/.test(t))||'NOTHING OF IT')+'" where the result would stand, and gives no result',{texts:T.slice(0,8),faults:fb.slice(0,4)});}
      // ── p: the made-up extremes, with the browser's own fonts ──────────────────────────────────────────────────────────────────────────────────────────────────────────
      const EX=await b.page.evaluate(([why,n40])=>{const S=window.__g584,D=window.__ctShareDraw;if(!S||!S.model||S.model.kind!=='move'||typeof D!=='function')return null;const out=[];
        for(const [nm,o] of [['the longest move and grade, 150 letters of why',{moveTxt:'128\u2026 Qa1xb2#',why,cls:{label:'Inaccuracy',c:'#f0cf5e',i:'?!'},names:null}],['the same with names of 40 letters',{moveTxt:'128\u2026 exd8=Q+',why,cls:{label:'Blunder',c:'#ec5c4e',i:'??'},names:{w:n40,b:n40}}]]){
          window.__draw.length=0;let w=0,h=0,err=null;try{const cv=D(Object.assign({},S.model,{kind:'move'},o),S.kit);w=cv.width;h=cv.height;}catch(e){err=String(e);}out.push({nm,w,h,err,draw:window.__draw.slice()});}return out;},[LONGWHY,N40]);
      L.say(Array.isArray(EX)&&EX.length===2,P+'p DENOMINATOR the last picture\'s model and the drawing are there to draw from (window.__ctShare, window.__ctShareDraw)');
      for(const e of (EX||[])){const Pp=parse(e.draw),fb2=faults(Pp,null),B2=Pp.board,tt=Pp.off.map(t=>t.t),ww=tt.includes('128\u2026 Qa1xb2#')||tt.includes('128\u2026 exd8=Q+');
        L.say(!e.err&&e.w===PW&&e.h===PH&&!fb2.length&&!!B2&&B2.size>=512&&B2.x>=40&&B2.r<=PW-40&&ww&&LONGWHY.split(' ').every(w=>tt.includes(w)),P+'p '+e.nm+', drawn with this browser\'s fonts: '+Pp.T.length+' texts, the move and every word of the line there, each '+r1(MINPX)+' px or more, inside the picture, none over another, the board '+(B2&&B2.size)+' wide',e.err||fb2.slice(0,5));}
    }else{   // the other sizes: one picture, the same as his phone's
      const fb=faults(A.P,A.pic),bf=boardFaults(A.P,A.pic,s0),g=A.P.grid.map(r=>r.join(' ')).join('|');
      L.say(!fb.length&&!bf.bad.length&&bf.same===64&&T.includes('Brilliant')&&T.includes('16. Qb8+')&&!leak.length&&(!REF.T||(JSON.stringify(REF.T)===JSON.stringify(T)&&REF.grid===g)),P+'q the picture made here is the same picture'+(REF.T?' as on his phone: the same '+T.length+' texts in the same order and the same 64 squares':' (his phone\'s was not made in this run): "Brilliant", "16. Qb8+"')+', the screen\'s board square by square ('+bf.same+' of 64), no player\'s name, every text '+r1(MINPX)+' px or more',{faults:fb.slice(0,4),board:bf.bad.slice(0,4),leak,texts:T.slice(0,6)});}
    await closeSheet(b);
    L.say(b.errs.length===0,P+'r zero app errors',b.errs.slice(0,3));await b.close();}
  RV.keepGradeOpen(false);
  if(V.includes('kunal761')){const P='kunal761 TC-RV80';
    // ── o: the symbol set ───────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
    {const b=await L.launch({geo:'kunal761',store:store({ct_pieceSet:'symbol'}),name:'g584-signs'});await b.ctx.addInitScript(INIT);await b.open();let ok=false;try{await RV.openOwn(b,'wonW',{as:'opera'});await RV.startReview(b);await RV.goPly(b,31);await b.settle(500);ok=true;}catch(e){L.note(P+' '+String(e).slice(0,160));}
      const s=await b.page.evaluate(SCREEN),X=await tap(b,/^Share this move$/,'files',{keep:'kunal761-signs'}),bf=boardFaults(X.P,null,s),n=s?s.sq.filter(x=>/^sign:/.test(x)).length:0;
      L.say(ok&&n>=20&&X.P.pics===0&&X.P.signs===n&&!bf.bad.length&&bf.same===64&&X.pic.ok&&X.pic.w===PW,P+'o with the symbol set the picture\'s board is drawn in the set\'s own signs, no piece picture among them: '+X.P.signs+' signs for the screen\'s '+n+', '+bf.same+' of 64 squares as on the screen',bf.bad.slice(0,5));
      L.say(b.errs.length===0,P+'r zero app errors with the symbol set',b.errs.slice(0,3));await b.close();}
    // ── n: the name and the address are read ───────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
    {const tr=otherBundle();L.say(tr.ok,P+'n DENOMINATOR a second bundle was built from this tree with six other values ("'+OTHER.name+'", '+OTHER.address+')',tr.ok?undefined:tr.log);
      if(tr.ok){const b=await L.launch({geo:'kunal761',app:tr.out,store:store(),name:'g584-other'});await b.ctx.addInitScript(INIT);await b.open();try{await RV.openOwn(b,'wonW',{as:'opera'});await RV.startReview(b);await RV.goPly(b,31);await b.settle(500);}catch(e){L.note(P+' '+String(e).slice(0,160));}
        const X=await tap(b,/^Share this move$/,'files',{keep:'kunal761-other-name'}),C=X.calls[0],T=X.P.off.map(t=>t.t),fb=faults(X.P,X.pic),first=SET?T.concat(C?[C.title,C.url,C.files[0]&&C.files[0].name]:[]).filter(t=>String(t).includes(SET.name)||String(t).includes(SET.address)||/chess-trainer/.test(String(t))):['?'];
        L.say(T.includes(OTHER.name)&&!!C&&C.title===OTHER.name&&String(C.url).split('#')[0]===OTHER.address&&/^g=/.test(String(C.url).split('#')[1]||'')&&!!C.files[0]&&C.files[0].name==='zugzwang-kiosk-club-16-Qb8.png'&&!first.length&&!fb.length,P+'n built from the other values the picture says "'+OTHER.name+'" at its foot, whole, and goes out as '+(C&&C.files[0]&&C.files[0].name)+' with that name and '+(C&&C.url)+'; the first name and address are nowhere in it',{first,faults:fb.slice(0,4),foot:T.slice(-2)});
        L.say(b.errs.length===0,P+'r zero app errors under the other name',b.errs.slice(0,3));await b.close();}
      try{fs.rmSync(tr.dir,{recursive:true,force:true});fs.rmSync(tr.out+'.site',{recursive:true,force:true});}catch(e){}}}
},'G584');
