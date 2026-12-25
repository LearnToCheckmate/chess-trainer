// gates/drive/scan.js - drives the board scan's steps on the bundle under test: the New Game sheet's upload button fed a picture, Find the board
// with its Read the board, then Check the board, the two questions, and Play or Analyze.
// (batch 13, jobs/scan-check-the-board-first-then-who-moves-and-which-side-then-play-or-analyze-2026-11-18.)
// THE READER IS DOUBLED, NOT THE APP [RE-KEYED batch 18 SC5, jobs/the-phone-reads-a-photo-of-a-board-itself-2026-12-23]: the phone reads the picture itself now, with
// window.CTBoardReader out of board-reader-1.js. The double stands there before the picture is chosen, so the app fetches nothing, and it says what the gate wants
// said: which piece stands on each square AS THE PICTURE SHOWS IT, and which side is at the bottom (or that it cannot tell). Everything else is the app's own: the
// picture's drawing, the two screens, the position it makes of the answers. That the real reader reads a real picture is gate 580's.
// WHAT A PICTURE CANNOT SAY: whose move it is and the move's number. So the game starts at move 1, with the castling the kings and rooks still allow; a gate that
// gives a FEN with other counters gets that board and not those counters (the server's readings never carried any either: functions/fen.js wrote '- 0 1').
//
//   const S=require('../drive/scan');
//   await S.scan(b,{fen});                          // sign in, the double, a picture, Read the board
//   await S.scan(b,{fen,orientation:'black-bottom'});   // the picture shows Black at the bottom
//   await S.scan(b,{fen,ask:true});                 // the reader cannot tell the side: the app asks, on Find the board; fen is the board with White at the bottom
//   await S.cameraSide(b,'Black');                  // the answer to that question
//   await S.stub(b,o); await S.feed(b);             // the same in two steps, for a gate that has the sheet up already
//   const c=await S.check(b);                       // {step,title,line,board:{x,y,w,h},bottomLeft,squares:{e4:'white pawn',...},placement}
//   await S.tapSquare(b,'e5'); await S.pick(b,'Empty square');   // fix one square
//   await S.next(b); await S.answer(b,'turn','Black'); await S.answer(b,'side','White');
//   await S.start(b,'Play');                        // or 'Analyze'; returns 'ok', 'disabled' or 'absent'
//   await S.through(b,{fen,turn:'w',side:'w',kind:'Play'});      // the whole route, for a gate that only needs the game
//   ... {time:'1 min'} on scan or through: that clock is picked on the New Game sheet before the picture is fed. Play takes the sheet's
//       pending clock (chess.jsx scanStart), so the game starts on it: a CLOCKED game against the computer from a chosen position. #557 QA27
//
// EVERYTHING IS FOUND BY WHAT IT SAYS - the dialogs by their names, a square and a piece button by their aria-label, a question
// by its words, Play and Analyze by their words - so no reading here depends on a data-ct hook the scan job added
// (CLAUDE.md, #432: a check that reads only what the fix added cannot see the defect the fix removes).
'use strict';
const zlib=require('zlib');
const P=require('./play');
function png8(asym){
  const w=8,h=8,raw=Buffer.alloc((w*3+1)*h);
  for(let y=0;y<h;y++){raw[y*(w*3+1)]=0;for(let x=0;x<w;x++){const o=y*(w*3+1)+1+x*3;const v=((x+y)%2)?0xee:0x22;raw[o]=v;raw[o+1]=v;raw[o+2]=v;if(asym&&y<2){raw[o]=0xff;raw[o+1]=0;raw[o+2]=0;}}}
  const T=[];for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=(c&1)?(0xedb88320^(c>>>1)):(c>>>1);T[n]=c>>>0;}
  const crc=(buf)=>{let c=0xffffffff;for(let i=0;i<buf.length;i++)c=T[(c^buf[i])&0xff]^(c>>>8);return (c^0xffffffff)>>>0;};
  const chunk=(type,data)=>{const len=Buffer.alloc(4);len.writeUInt32BE(data.length,0);const td=Buffer.concat([Buffer.from(type,'ascii'),data]);const cr=Buffer.alloc(4);cr.writeUInt32BE(crc(td),0);return Buffer.concat([len,td,cr]);};
  const ihdr=Buffer.alloc(13);ihdr.writeUInt32BE(w,0);ihdr.writeUInt32BE(h,4);ihdr[8]=8;ihdr[9]=2;
  return Buffer.concat([Buffer.from([0x89,0x50,0x4e,0x47,0x0d,0x0a,0x1a,0x0a]),chunk('IHDR',ihdr),chunk('IDAT',zlib.deflateSync(raw)),chunk('IEND',Buffer.alloc(0))]);
}
// the account has a document, with nothing in it: since batch 18 AC15/AC19 an account this phone has seen before that has none counts as deleted on another phone, and the third scan of one run
// (gate 174, GIUOCO) stood on Home with a new player's page instead of the New Game sheet
const signIn=(b)=>b.page.evaluate(()=>{const C=window.CTCloud;if(!C||!C._emit)return false;if(!C._load)C._load=async()=>({ctProgress:{}});C._emit({uid:'gate-uid',name:'Gate',email:'gate@example.test',photo:null});return true;});
// the double: o.fen the board (White at the bottom), o.orientation 'black-bottom' when the picture shows it turned, o.ask when the reader cannot tell the side
const stub=(b,o)=>b.page.evaluate((o)=>{const C=' PNBRQKpnbrqk',g=[];for(const ch of String(o.fen).split(' ')[0].replace(/\//g,'')){if(/\d/.test(ch))for(let i=0;i<+ch;i++)g.push(0);else g.push(C.indexOf(ch));}
  const down=o.orientation==='black-bottom'?'b':'w';if(down==='b')g.reverse();window.__scan={calls:0,finds:0};const all=()=>new Float32Array(64).fill(1);
  window.CTBoardReader={double:true,CLASSES:C,grey:(d,w,h)=>new Float32Array(w*h),find:(p,w,h)=>{window.__scan.finds++;return {found:true,corners:[[0,0],[w,0],[w,h],[0,h]]};},refine:(p,w,h,c)=>c,
    read:()=>{window.__scan.calls++;return {grid:g.slice(),raw:g.slice(),sure:all(),top:all(),changed:0,ms:0};},side:()=>({down:o.ask?null:down})};return g.length;},{fen:o.fen,orientation:o.orientation||null,ask:!!o.ask});
const FIND='[role="dialog"][aria-label="Find the board"]';
// a picture is chosen on the New Game sheet and read; ends on Check the board, or on Find the board where the side is asked
async function feed(b,o){o=o||{};
  await b.page.locator('input[type=file]').nth(1).setInputFiles({name:'board.png',mimeType:'image/png',buffer:png8(!!o.asym)});
  await b.page.locator(FIND).waitFor({state:'visible',timeout:15000});await b.page.locator(FIND+' button[aria-label="Read the board"]').click();
  await b.page.waitForFunction(()=>document.querySelector('[role="dialog"][aria-label="Check the board"]')||/^Which side/.test(((document.querySelector('[role="dialog"][aria-label="Find the board"] [role="status"]')||{}).innerText||'').trim()),null,{timeout:15000});
  await b.settle(o.wait==null?300:o.wait);
}
async function scan(b,o){
  await P.states['setup'](b);await b.settle(200);
  if(o.time)await P.selectTime(b,o.time);
  await signIn(b);await b.settle(250);
  await stub(b,o);await feed(b,o);
}
// which side is at the bottom of the picture, where the reader cannot tell: found by its words
async function cameraSide(b,side){await b.page.locator(FIND+' button',{hasText:new RegExp('^'+side+'$')}).first().click();await b.settle(500);}
const DLG='[role="dialog"][aria-label="Check the board"],[role="dialog"][aria-label^="Who moves next"]';
// the screen as painted: its title and line by their place (the first two text rows), the board by the 8x8 grid inside
// the dialog, each square by its aria-label ("e4, white pawn"), the orientation by which square is PAINTED bottom-left
const check=(b)=>b.page.evaluate((DLG)=>{const d=document.querySelector(DLG);if(!d)return null;const r0=d.getBoundingClientRect();if(!(r0.width>0&&r0.height>0))return null;
  const grid=[...d.querySelectorAll('div')].find(x=>/repeat\(8,/.test(x.style.gridTemplateColumns||''));const g=grid?grid.getBoundingClientRect():null;
  const squares={};let bl=null,blKey=null;
  if(grid)for(const s of grid.children){const m=/^([a-h][1-8]), (.+)$/.exec(s.getAttribute('aria-label')||'');if(!m)continue;squares[m[1]]=m[2];const r=s.getBoundingClientRect();const k=Math.round(r.left)-Math.round(r.top)*1000;if(blKey===null||k<blKey){blKey=k;bl=m[1];}}
  const L={king:'k',queen:'q',rook:'r',bishop:'b',knight:'n',pawn:'p'};let pl='';
  for(let rk=8;rk>=1;rk--){let e=0;for(const f of 'abcdefgh'){const v=squares[f+rk];const m=v&&/^(white|black) (\w+)$/.exec(v);if(m){if(e){pl+=e;e=0;}pl+=m[1]==='white'?L[m[2]].toUpperCase():L[m[2]];}else e++;}if(e)pl+=e;if(rk>1)pl+='/';}
  const st=d.querySelector('[role="status"]');
  const txt=(d.innerText||'').split('\n').map(x=>x.trim()).filter(Boolean);
  return {step:/^Check the board$/.test(d.getAttribute('aria-label')||'')?1:2,title:txt[0]||'',line:st?(st.innerText||'').replace(/\s+/g,' ').trim():null,
    lineBox:st?(()=>{const r=st.getBoundingClientRect();return {y:Math.round(r.top*10)/10,h:Math.round(r.height*10)/10,sh:st.scrollHeight,ch:st.clientHeight};})():null,
    board:g?{x:Math.round(g.left*100)/100,y:Math.round(g.top*100)/100,w:Math.round(g.width*100)/100,h:Math.round(g.height*100)/100}:null,bottomLeft:bl,squares,count:Object.keys(squares).length,placement:pl,
    text:(d.innerText||'').replace(/\s+/g,' ').trim(),vw:window.innerWidth,vh:window.innerHeight,bottom:Math.round(Math.max(...[...d.querySelectorAll('button')].map(x=>x.getBoundingClientRect().bottom))*10)/10};},DLG);
const tapSquare=async(b,sq)=>{await b.page.locator('[role="dialog"] [aria-label^="'+sq+', "]').first().click();await b.settle(200);};
// a piece button by its name: 'white king' ... 'black pawn', or 'Empty square'
const pick=async(b,name)=>{await b.page.locator('[role="dialog"] button[aria-label="'+name+'"]').first().click();await b.settle(200);};
const btn=(b,name)=>b.page.evaluate(([DLG,name])=>{const d=document.querySelector(DLG);if(!d)return null;
  const x=[...d.querySelectorAll('button')].find(e=>(e.getAttribute('aria-label')||'')===name||(e.innerText||'').trim()===name);if(!x)return null;const r=x.getBoundingClientRect();
  return {dis:!!x.disabled,pressed:x.getAttribute('aria-pressed'),w:Math.round(r.width*10)/10,h:Math.round(r.height*10)/10,x:Math.round(r.left*10)/10,y:Math.round(r.top*10)/10,words:(x.innerText||'').trim(),icons:x.querySelectorAll('svg').length};},[DLG,name]);
const tapBtn=async(b,name)=>{const st=await b.page.evaluate(([DLG,name])=>{const d=document.querySelector(DLG);if(!d)return 'absent';
  const x=[...d.querySelectorAll('button')].find(e=>(e.getAttribute('aria-label')||'')===name||(e.innerText||'').trim()===name);if(!x)return 'absent';if(x.disabled)return 'disabled';x.click();return 'ok';},[DLG,name]);await b.settle(300);return st;};
const next=(b)=>tapBtn(b,'The board is right');
// a question's answer, the question found by its words: which='turn' is "Who moves next?", 'side' is "Which side are you?"
const Q={turn:'Who moves next?',side:'Which side are you?'};
const answer=async(b,which,colour)=>{const st=await b.page.evaluate(([DLG,q,colour])=>{const d=document.querySelector(DLG);if(!d)return 'absent';
  const g=[...d.querySelectorAll('[role="group"]')].find(e=>(e.getAttribute('aria-label')||'')===q&&(e.innerText||'').indexOf(q)>=0);if(!g)return 'no question';
  const x=[...g.querySelectorAll('button')].find(e=>(e.innerText||'').trim()===colour);if(!x)return 'no answer';x.click();return 'ok';},[DLG,Q[which],colour]);await b.settle(200);return st;};
const answered=(b,which)=>b.page.evaluate(([DLG,q])=>{const d=document.querySelector(DLG);if(!d)return null;
  const g=[...d.querySelectorAll('[role="group"]')].find(e=>(e.getAttribute('aria-label')||'')===q&&(e.innerText||'').indexOf(q)>=0);if(!g)return null;
  const r=g.getBoundingClientRect();if(!(r.width>0&&r.height>0))return null;
  const on=[...g.querySelectorAll('button')].filter(e=>e.getAttribute('aria-pressed')==='true').map(e=>(e.innerText||'').trim());return {painted:true,on};},[DLG,Q[which]]);
// PL10 (batch 18): a game he has not finished is kept, so a second scan's Play or Analyze asks first ("Tap Play again to discard your game"). A gate that
// starts one scan after another means it, so the question is answered here, and only when the screen is really asking it (gate 450 (doors) reads the asking).
const start=async(b,kind)=>{const st=await tapBtn(b,kind);if(st!=='ok')return st;const c=await check(b).catch(()=>null);return c&&c.line==='Tap '+kind+' again to discard your game'?tapBtn(b,kind):st;};
// the whole route for a gate that only needs the game: the scan, the board accepted as read, both questions, the start
async function through(b,o){
  await scan(b,o);
  const c=await check(b);if(!c)return 'no check screen';
  const n=await next(b);if(n!=='ok')return 'next '+n;
  const a1=await answer(b,'turn',o.turn==='b'?'Black':'White');if(a1!=='ok')return 'turn '+a1;
  const a2=await answer(b,'side',o.side==='b'?'Black':'White');if(a2!=='ok')return 'side '+a2;
  const st=await start(b,o.kind||'Play');await b.settle(o.settle==null?900:o.settle);return st;
}
// THE GAME'S OWN SCREEN. best(): the three best moves under the board, the row found by its name (role status, 'Best moves').
const best=(b)=>b.page.evaluate(()=>{const e=[...document.querySelectorAll('[role="status"][aria-label="Best moves"]')].find(x=>{const r=x.getBoundingClientRect();return r.width>0&&r.height>0;});if(!e)return null;
  const r=e.getBoundingClientRect();const slots=[...e.children].filter(x=>x.tagName==='SPAN').slice(-3).map(x=>{const san=x.querySelector('b');const all=(x.innerText||'').replace(/\s+/g,' ').trim();const s=san?(san.innerText||'').trim():'';
    return {san:s,ev:san?all.slice(s.length).trim():'',text:all,cut:x.scrollWidth>x.clientWidth+1,w:Math.round(x.getBoundingClientRect().width*10)/10};});
  return {y:Math.round(r.top*10)/10,h:Math.round(r.height*10)/10,x:Math.round(r.left*10)/10,right:Math.round(r.right*10)/10,head:(e.innerText||'').split('\n')[0].trim(),sans:slots.map(s=>s.san).filter(Boolean),slots,vis:getComputedStyle(e).visibility,vw:window.innerWidth};});
// which squares of the board on screen carry a piece (an image or the fallback glyph), named by the board's own orientation
const occupied=(b)=>b.page.evaluate(()=>{const els=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width);const g=els[0];if(!g)return null;
  const kids=[...g.children].slice(0,64);const bl=kids[56]?(kids[56].innerText||''):'';const br=kids[63]?(kids[63].innerText||''):'';const flip=/h/.test(bl)&&!/a/.test(bl)?true:(/a/.test(br)&&!/h/.test(br)?true:false);
  const out=[];kids.forEach((s,i)=>{const dr=Math.floor(i/8),dc=i%8;const r=flip?7-dr:dr,c=flip?7-dc:dc;if(s.querySelector('img'))out.push('abcdefgh'[c]+(8-r));});return {flip,sq:out.sort()};});
// the last moves played (at most THREE - the log keeps three), oldest first, read from the live log of moves every Play
// screen keeps in the DOM (role log, 'Last moves'); each move is the bold part of its entry, the number before it is not read
const played=(b)=>b.page.evaluate(()=>{const e=document.querySelector('[role="log"][aria-label="Last moves"]');if(!e)return null;
  return [...e.querySelectorAll('b')].map(x=>(x.textContent||'').trim()).filter(Boolean);});
const rowBtn=(b,name)=>b.page.evaluate((name)=>{const x=[...document.querySelectorAll('button')].find(e=>(e.getAttribute('aria-label')||'')===name&&e.getBoundingClientRect().height>0&&!e.closest('[role="dialog"]'));if(!x)return null;
  const r=x.getBoundingClientRect();return {dis:!!x.disabled,w:Math.round(r.width),h:Math.round(r.height),words:(x.innerText||'').trim()};},name);
const tapRow=async(b,name,wait)=>{await b.page.evaluate((name)=>{const x=[...document.querySelectorAll('button')].find(e=>(e.getAttribute('aria-label')||'')===name&&e.getBoundingClientRect().height>0&&!e.closest('[role="dialog"]'));if(x)x.click();},name);await b.settle(wait==null?400:wait);};
module.exports={png8,signIn,stub,feed,scan,cameraSide,check,tapSquare,pick,btn,tapBtn,next,answer,answered,start,through,best,occupied,played,rowBtn,tapRow,Q};
