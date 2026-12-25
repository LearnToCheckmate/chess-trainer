'use strict';
// gates/drive/boardcam.js - TAKES PICTURES OF BOARDS, for the tests of the phone's own reader (batch 18 SC5, B18; gate 580). Every picture is made here, in the browser
// under test, from the app's own pieces (read out of chess.jsx) or, for a printed diagram, from the chess letters of the font DejaVu Sans: no picture of anybody's and
// no other maker's file is in the repository. A page of its own is opened beside the app, a board is drawn on it, the page is photographed, and the page is closed.
//
//   const CAM=require('../drive/boardcam');
//   const p=await CAM.take(b,{kind:'shot',fen:'r1bq...',flip:false,set:'classic'});     // {buffer,name,mime,w,h,corners,placement,flip,kind}
//   await CAM.feed(b,p);                    // the picture is chosen with New game's Upload a photo (or Scan with camera: {camera:true})
//   kinds: shot   a phone's screenshot, 750x1500: the board across the whole width, words and bars above and under it, letters in the squares, two squares coloured
//          photo  a photo of a screen in a dark room: slanted, a little soft, a glare over it
//          print  a printed diagram on a page: hatched dark squares, letters outside, a little slanted
//          wood   a wooden board seen from in front with round turned pieces (what the reader cannot read)
//          none   no board: soft clouds
//          wall   no board: one grey from edge to edge
//   o.turn: 1, 2 or 3 quarter turns clockwise, as a phone held flat over a book stores its photo (corners go on being those of the picture as it lies, from its top left)
//   o.cover: [squares] are half hidden under a thumb (shot); o.kingLess etc. are not offered: the placement is drawn as given.
//   corners: the board's four corners in the picture's own points (top left, top right, bottom right, bottom left), read from four marks that were slanted with it.
const fs=require('fs'),path=require('path');const ROOT=path.join(__dirname,'..','..');
const DECL={classic:'PIECE_IMG',chessnut:'PIECE_CHESSNUT',spatial:'PIECE_SPATIAL'};const _p={};
function pieces(set){if(_p[set])return _p[set];const src=fs.readFileSync(path.join(ROOT,'chess.jsx'),'utf8'),d=DECL[set];const at=src.indexOf('const '+d);if(!d||at<0)throw new Error('boardcam: no pieces named '+set);
  const body=src.slice(at,d==='PIECE_IMG'?src.indexOf('};',at):src.indexOf('\n',at)),o={};for(const m of body.matchAll(/"([wb][kqrbnp])"\s*:\s*"(data:image\/svg\+xml;base64,[A-Za-z0-9+/=]+)"/g))o[m[1]]=m[2];
  if(Object.keys(o).length!==12)throw new Error('boardcam: '+set+' has '+Object.keys(o).length+' pieces, 12 expected');return _p[set]=o;}
const cells=(pl)=>pl.split('/').map(r=>r.replace(/\d/g,d=>'.'.repeat(+d)).split(''));
const LINE={K:'\u2654',Q:'\u2655',R:'\u2656',B:'\u2657',N:'\u2658',P:'\u2659'},SOLID={k:'\u265A',q:'\u265B',r:'\u265C',b:'\u265D',n:'\u265E',p:'\u265F'};
function boardHTML(o,side){const g=cells(o.fen.split(' ')[0]),P=o.kind==='print'||o.kind==='wood'?null:pieces(o.set||'classic'),s=side/8,L=o.light||'#eeeed2',D=o.dark||'#769656';let h='';
  const last=o.last||[],cover=o.cover||[];
  for(let i=0;i<64;i++){const dr=i>>3,dc=i&7,r=o.flip?7-dr:dr,c=o.flip?7-dc:dc,ch=g[r][c],sq='abcdefgh'[c]+(8-r),lt=(r+c)%2===0;
    const bg=o.kind==='print'?(lt?'#fbfaf6':'repeating-linear-gradient(45deg,#2b2b2b 0 '+(s/22).toFixed(2)+'px,#fbfaf6 '+(s/22).toFixed(2)+'px '+(s/9).toFixed(2)+'px)'):(last.includes(sq)?(lt?'#f5f682':'#b9ca43'):(lt?L:D));
    h+='<div style="position:absolute;left:'+dc*s+'px;top:'+dr*s+'px;width:'+s+'px;height:'+s+'px;background:'+bg+'">';
    if(ch!=='.'){const w=ch===ch.toUpperCase();
      if(o.kind==='print')h+='<span style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:'+(s*0.86).toFixed(1)+'px/1 \'DejaVu Sans\';color:#141414;-webkit-text-stroke:'+(w?0:0.3)+'px #141414">'+
        (w?'<span style="position:absolute;color:#fbfaf6">'+SOLID[ch.toLowerCase()]+'</span><span style="position:relative">'+LINE[ch]+'</span>':SOLID[ch])+'</span>';
      else if(o.kind==='wood'){const a=w?['#fff3d6','#d9b984','#8a6436']:['#6b4a35','#3a251a','#150c07'],R=({k:.40,q:.37,r:.33,b:.31,n:.33,p:.26})[ch.toLowerCase()]*s;
        h+='<span style="position:absolute;left:'+(s/2-R)+'px;top:'+(s*0.56-R)+'px;width:'+2*R+'px;height:'+2*R+'px;border-radius:50%;background:radial-gradient(circle at 38% 32%,'+a[0]+' 0 18%,'+a[1]+' 46%,'+a[2]+' 78%,'+a[1]+' 100%);box-shadow:'+(s*.09)+'px '+(s*.12)+'px '+(s*.1)+'px rgba(0,0,0,.45)"></span>'+
          '<span style="position:absolute;left:'+(s/2-R*.42)+'px;top:'+(s*0.42-R*.42)+'px;width:'+.84*R+'px;height:'+.84*R+'px;border-radius:50%;background:radial-gradient(circle at 35% 30%,'+a[0]+','+a[1]+' 60%,'+a[2]+')"></span>';}
      else h+='<img src="'+P[(w?'w':'b')+ch.toLowerCase()]+'" style="position:absolute;left:-3%;top:-3%;width:106%;height:106%">';}
    if(cover.includes(sq))h+='<span style="position:absolute;left:8%;top:-6%;width:104%;height:112%;border-radius:46%;background:radial-gradient(circle at 45% 40%,#d8a68c,#b87f66 70%,#a06a53)"></span>';
    if(o.coords!==false&&o.kind!=='print'&&o.kind!=='wood'){if(dc===0)h+='<b style="position:absolute;left:3%;top:2%;font:700 '+(s*.2).toFixed(1)+'px Arial,sans-serif;color:'+(lt?D:L)+'">'+(8-r)+'</b>';if(dr===7)h+='<b style="position:absolute;right:4%;bottom:1%;font:700 '+(s*.2).toFixed(1)+'px Arial,sans-serif;color:'+(lt?D:L)+'">'+'abcdefgh'[c]+'</b>';}
    h+='</div>';}
  for(const [x,y] of [[0,0],[side,0],[side,side],[0,side]])h+='<i class="mk" style="position:absolute;left:'+x+'px;top:'+y+'px;width:0;height:0"></i>';
  return h;}
const words=(n,c,px)=>'<p style="margin:0;font:'+px+'px/1.5 Georgia,\'DejaVu Serif\',serif;color:'+c+'">'+'The side to move finds one move that decides the game at once, and the rest is a matter of care. '.repeat(n)+'</p>';
function pageHTML(o){const k=o.kind||'shot';
  if(k==='wall')return {w:900,h:680,html:'<body style="margin:0;background:#8b8b8b"></body>'};
  if(k==='none')return {w:900,h:680,html:'<body style="margin:0;min-height:100vh;background:radial-gradient(circle at 20% 30%,#c9c9c9,transparent 34%),radial-gradient(circle at 74% 22%,#5c5c5c,transparent 30%),radial-gradient(circle at 60% 78%,#dedede,transparent 38%),radial-gradient(circle at 30% 80%,#494949,transparent 36%),#8b8b8b"></body>'};
  if(k==='shot'){const S=750;return {w:750,h:1500,html:'<body style="margin:0;background:#262421;color:#e8e6e3;font:30px Arial,sans-serif"><div style="height:250px;box-sizing:border-box;padding:90px 30px 0;display:flex;justify-content:space-between"><span>opponent (1204)</span><span style="background:#454341;padding:6px 18px;height:36px">4:31</span></div>'+
    '<div style="position:relative;width:'+S+'px;height:'+S+'px;overflow:hidden">'+boardHTML(o,S)+'</div><div style="padding:24px 30px;display:flex;justify-content:space-between"><span>me (1187)</span><span style="background:#e8e6e3;color:#262421;padding:6px 18px;height:36px">3:58</span></div>'+
    '<div style="display:flex;gap:16px;padding:60px 30px"><span style="flex:1;height:90px;border-radius:12px;background:#454341"></span><span style="flex:1;height:90px;border-radius:12px;background:#454341"></span><span style="flex:1;height:90px;border-radius:12px;background:#81b64c"></span></div></body>'};}
  if(k==='print'){const S=520;return {w:900,h:1150,html:'<body style="margin:0;background:#cfcabf"><div style="position:absolute;left:60px;top:40px;width:780px;height:1070px;background:#fbfaf6;transform-origin:50% 50%;transform:perspective(2400px) rotateX(7deg) rotateY(-5deg) rotateZ(1.2deg);filter:blur(.5px)">'+
    '<div style="position:absolute;left:70px;top:40px;width:640px">'+words(3,'#222',21)+'</div><div style="position:absolute;left:130px;top:270px;width:'+S+'px;height:'+S+'px;outline:3px solid #1c1c1c">'+boardHTML(o,S)+'</div>'+
    [...Array(8)].map((_,i)=>'<b style="position:absolute;left:104px;top:'+(270+i*65+20)+'px;font:19px Georgia,serif;color:#222">'+(o.flip?i+1:8-i)+'</b><b style="position:absolute;left:'+(130+i*65+27)+'px;top:'+(270+S+8)+'px;font:19px Georgia,serif;color:#222">'+'abcdefgh'[o.flip?7-i:i]+'</b>').join('')+
    '<div style="position:absolute;left:70px;top:850px;width:640px">'+words(3,'#222',21)+'</div></div><div style="position:absolute;inset:0;background:linear-gradient(115deg,rgba(0,0,0,.20),transparent 45%)"></div></body>'};}
  const S=560,wood=k==='wood';   // photo and wood: the same slant
  return {w:1200,h:900,html:'<body style="margin:0;background:'+(wood?'#7c6a58':'#0d0d10')+'"><div style="position:absolute;left:300px;top:150px;width:600px;height:620px;'+(wood?'background:#4b2f1c;padding:20px;box-sizing:border-box;':'background:#1b1a18;border:14px solid #050505;border-radius:16px;')+'transform-origin:50% 50%;transform:'+
    (wood?'perspective(1500px) rotateX(24deg) rotateY(-6deg)':'perspective(1500px) rotateX(9deg) rotateY(-17deg) rotateZ(2deg)')+';filter:blur('+(wood?.4:.7)+'px) brightness('+(wood?1:.92)+')"><div style="position:relative;left:'+(wood?0:20)+'px;top:'+(wood?0:20)+'px;width:'+S+'px;height:'+S+'px">'+
    boardHTML(Object.assign({},o,wood?{light:'#d8b27c',dark:'#7d4f2a'}:{}),S)+'</div></div>'+(wood?'':'<div style="position:absolute;inset:0;background:radial-gradient(circle at 70% 24%,rgba(255,255,255,.20),transparent 26%)"></div>')+'</body>'};}
async function take(b,o){o=Object.assign({kind:'shot',fen:'8/8/8/8/8/8/8/8'},o);const h=pageHTML(o),T=(o.turn||0)%4;const pg=await b.ctx.newPage();
  if(T){const W=h.w,H=h.h;h.html=h.html.replace(/^(<body[^>]*>)([\s\S]*)<\/body>$/,(m,a,x)=>a+'<div style="position:absolute;left:0;top:0;width:'+W+'px;height:'+H+'px;transform-origin:0 0;transform:'+['','translate('+H+'px,0) rotate(90deg)','translate('+W+'px,'+H+'px) rotate(180deg)','translate(0,'+W+'px) rotate(270deg)'][T]+'">'+x+'</div></body>');if(T%2){h.w=H;h.h=W;}}
  try{await pg.setViewportSize({width:h.w,height:h.h});await pg.setContent('<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"></head>'+h.html+'</html>',{waitUntil:'load'});
    await pg.evaluate(()=>Promise.all([...document.images].map(i=>i.decode().catch(()=>{}))).then(()=>document.fonts&&document.fonts.ready).then(()=>1));
    const m=await pg.evaluate(()=>({mk:[...document.querySelectorAll('.mk')].map(e=>{const r=e.getBoundingClientRect();return [r.left,r.top];}),dpr:devicePixelRatio,w:innerWidth,h:innerHeight}));
    const jpg=o.kind==='photo'||o.kind==='wood';const buffer=await pg.screenshot(jpg?{type:'jpeg',quality:82}:{type:'png'});
    const at=m.mk.length===4?m.mk.map(p=>[p[0]*m.dpr,p[1]*m.dpr]):null;
    return {buffer,name:o.kind+(jpg?'.jpg':'.png'),mime:jpg?'image/jpeg':'image/png',w:m.w*m.dpr,h:m.h*m.dpr,corners:at&&at.slice(4-T).concat(at.slice(0,4-T)),placement:o.fen.split(' ')[0],flip:!!o.flip,kind:o.kind};
  }finally{await pg.close().catch(()=>{});}}
// the picture is chosen: New game's two file pickers stand in the order of their buttons, the camera's first
const feed=(b,p,o)=>b.page.locator('input[type=file]').nth(o&&o.camera?0:1).setInputFiles({name:p.name,mimeType:p.mime,buffer:p.buffer});

// ── THE SCREEN "FIND THE BOARD", read by its name, its words and its handles' names ──
const DLG='[role="dialog"][aria-label="Find the board"]',HANDLES=['Top left corner','Top right corner','Bottom right corner','Bottom left corner'];
const find=(b)=>b.page.evaluate(([D,H])=>{const d=document.querySelector(D);if(!d)return null;const r1=v=>Math.round(v*10)/10,R=e=>{const r=e.getBoundingClientRect();return {l:r1(r.left),t:r1(r.top),r:r1(r.right),b:r1(r.bottom),w:r1(r.width),h:r1(r.height)};};
  const img=d.querySelector('img'),st=d.querySelector('[role="status"]');const hs=H.map(n=>{const e=d.querySelector('button[aria-label="'+n+'"]');if(!e)return null;const q=R(e),x=(q.l+q.r)/2,y=(q.t+q.b)/2,at=document.elementFromPoint(x,y);return Object.assign(q,{x:r1(x),y:r1(y),hit:!!at&&(at===e||e.contains(at))});});
  const probe=document.createElement('div');probe.style.cssText='position:fixed;left:env(safe-area-inset-left,0px);right:env(safe-area-inset-right,0px);top:0;height:1px;visibility:hidden';document.body.appendChild(probe);const pr=probe.getBoundingClientRect();probe.remove();
  const own=e=>[...e.childNodes].some(n=>n.nodeType===3&&n.nodeValue.trim());const texts=[...d.querySelectorAll('*')].filter(e=>own(e)&&getComputedStyle(e).visibility!=='hidden').map(e=>{const g=document.createRange();g.selectNodeContents(e);const q=g.getBoundingClientRect();let cut=false;for(let p=e;p&&p!==d.parentElement;p=p.parentElement){const c=getComputedStyle(p);if(/hidden|clip/.test(c.overflowY+c.overflowX)){const z=p.getBoundingClientRect();if(q.bottom>z.bottom+0.6||q.top<z.top-0.6||q.right>z.right+0.6||q.left<z.left-0.6)cut=true;}}return {t:(e.innerText||'').trim().slice(0,60),px:parseFloat(getComputedStyle(e).fontSize),cut,out:q.left<-0.5||q.right>innerWidth+0.5||q.top<-0.5||q.bottom>innerHeight+0.5};});
  return {line:st?(st.innerText||'').replace(/\s+/g,' ').trim():'',img:img?Object.assign(R(img),{nw:img.naturalWidth,nh:img.naturalHeight}):null,handles:hs,buttons:[...d.querySelectorAll('button')].filter(e=>!H.includes(e.getAttribute('aria-label'))).map(e=>Object.assign(R(e),{name:e.getAttribute('aria-label')||(e.innerText||'').trim(),words:(e.innerText||'').trim(),dis:!!e.disabled})),
    texts,vw:innerWidth,vh:innerHeight,side:[r1(pr.left),r1(pr.right)],scroll:d.scrollHeight>d.clientHeight+1||d.scrollWidth>d.clientWidth+1};},[DLG,HANDLES]);
const until=async(b,ms,f)=>{const t0=Date.now();for(;;){let v=null;try{v=await f();}catch(e){}if(v)return v;if(Date.now()-t0>ms)return null;await b.settle(60);}};
// waits for the screen (or for the line New game says instead): {find} or {said}
const found=(b,ms)=>until(b,ms||15000,async()=>{const f=await find(b);if(f)return {find:f};const said=await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="scan-msg"]');return e&&!document.querySelector('[data-ct="scan-busy"]')?(e.innerText||'').trim():'';});return said?{said}:null;});
// how far each handle lies from the corner it should be on, in hundredths of the board's side
const off=(f,p)=>{if(!f||!f.img||!p.corners||f.handles.some(h=>!h))return null;const k=f.img.w/p.w,S=Math.hypot(p.corners[1][0]-p.corners[0][0],p.corners[1][1]-p.corners[0][1])*k;return f.handles.map((h,i)=>Math.round(Math.hypot(h.x-(f.img.l+p.corners[i][0]*k),h.y-(f.img.t+p.corners[i][1]*k))/S*1000)/10);};
const press=(b,name)=>b.page.evaluate(([D,n])=>{const d=document.querySelector(D);if(!d)return 'no screen';const x=[...d.querySelectorAll('button')].find(e=>(e.getAttribute('aria-label')||'')===n||(e.innerText||'').trim()===n);if(!x)return 'no '+n;if(x.disabled)return n+' is off';x.click();return 'ok';},[DLG,name]);
// Read the board is pressed, and the time is taken in the page itself, from the press until something else is on the screen: {ms, to: 'check' | 'side' | 'poor' | null}
const read=(b,ms)=>b.page.evaluate(async([D,max])=>{const d=document.querySelector(D);const x=d&&[...d.querySelectorAll('button')].find(e=>/^Read the board/.test(e.getAttribute('aria-label')||''));if(!x||x.disabled)return {ms:0,to:null,why:x?'off':'no button'};const t0=performance.now();x.click();
  for(;;){await new Promise(r=>setTimeout(r,10));if(document.querySelector('[role="dialog"][aria-label="Check the board"]'))return {ms:Math.round(performance.now()-t0),to:'check'};const e=document.querySelector(D);const t=e?((e.querySelector('[role="status"]')||{}).innerText||''):'';
    if(/^Which side/.test(t))return {ms:Math.round(performance.now()-t0),to:'side'};if(/could not be read/.test(t))return {ms:Math.round(performance.now()-t0),to:'poor'};if(performance.now()-t0>max)return {ms:Math.round(performance.now()-t0),to:null,why:t||'nothing'};}},[DLG,ms||20000]);
// a finger on one corner: down on its middle, moved by (dx,dy), let go (or held, with hold)
async function drag(b,i,dx,dy,o){const f=await find(b);const h=f&&f.handles[i];if(!h)return null;await b.page.mouse.move(h.x,h.y);await b.page.mouse.down();await b.page.mouse.move(h.x+dx/2,h.y+dy/2,{steps:3});await b.page.mouse.move(h.x+dx,h.y+dy,{steps:3});await b.settle(80);if(o&&o.hold)return find(b);await b.page.mouse.up();await b.settle(200);return find(b);}
module.exports={take,feed,find,found,off,press,read,drag,until,pieces,cells,HANDLES,DLG};
