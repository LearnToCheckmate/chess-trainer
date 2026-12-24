// gates/drive/kept.js - THE KEPT GAME (PL10, batch 18 B11): the readings gates 450 and 451 share. A game against the computer or in Pass and Play is kept on
// the phone as it is played; Home's row and New game's row give it back.
//
//   const K=require('../drive/kept');
//   await K.clockGame(b,{bot:'Pip',time:'10 min'});   // a game started on the New Game sheet: bot | pp, time, black, coach
//   const s0=await K.seen(b);                          // the board as painted: 64 squares by their piece's image, way round, moves, both bars and clocks
//   await K.reopen(b,3000);                            // the app closed for 3 seconds (the page goes away, as closing does) and opened again
//   const r=await K.row(b);                            // Home's row: {say, clock, x, y, w, h, cut, pt}, or null
//   await K.tapRow(b); K.same(s0,await K.seen(b));     // the same position, moves, way round, players and strength
//   L.launch({...,store:{ct_pool:'3',[K.KEY]:K.from(FEN,{opp:'computer',pc:'w'})}}); await b.open(); await K.tapRow(b);
//                                                      // A GAME FROM A CHOSEN POSITION THAT KEEPS ITS MOVE'S NUMBER: the record the app writes of such a game, there before
//                                                      // the app opens. A photo cannot say the number, so a scanned game starts at move 1 (batch 18 SC5).
//
// THE ROW IS FOUND BY THE WORDS IT STARTS WITH, not by its hook, so a bundle that keeps nothing reads as no row rather than as a missing selector.
'use strict';
const P=require('./play');
const KEY='ct_keptgame';
// Home's row, found by the words it starts with (an older bundle has none, and then every line that wants it is red)
const ROW=/^Game in progress, /;

const row=(b)=>b.page.evaluate((src)=>{const re=new RegExp(src);const col=document.querySelector('[data-ct="home-col"]');if(!col)return null;
  const e=[...col.querySelectorAll('button')].find(x=>[...x.querySelectorAll('span')].some(s=>re.test((s.innerText||'').trim()))&&x.getBoundingClientRect().height>0);if(!e)return null;
  const r=e.getBoundingClientRect();const say=[...e.querySelectorAll('span')].find(s=>re.test((s.innerText||'').trim()));const ck=[...e.querySelectorAll('span')].map(s=>(s.innerText||'').trim()).find(t=>/^\d+:\d\d$/.test(t))||null;
  const z=parseFloat(getComputedStyle(col).zoom)||1;
  return {say:(say.innerText||'').replace(/\s+/g,' ').trim(),clock:ck,x:Math.round(r.left*10)/10,y:Math.round(r.top*10)/10,w:Math.round(r.width*10)/10,h:Math.round(r.height*10)/10,cut:say.scrollWidth>say.clientWidth+1||say.scrollHeight>say.clientHeight+2,pt:Math.round(parseFloat(getComputedStyle(say).fontSize)*z*10)/10,lines:Math.round(say.getBoundingClientRect().height/z/(parseFloat(getComputedStyle(say).lineHeight)||17))};},ROW.source);
const tapRow=async(b,wait)=>{await b.page.evaluate((src)=>{const re=new RegExp(src);const e=[...document.querySelectorAll('[data-ct="home-col"] button')].find(x=>[...x.querySelectorAll('span')].some(s=>re.test((s.innerText||'').trim())));if(e)e.scrollIntoView({block:'nearest'});},ROW.source);
  const r=await row(b);if(!r)throw new Error('no row on Home');await b.page.mouse.click(r.x+r.w/2,r.y+r.h/2);await b.settle(wait==null?450:wait);};
const resumeTxt=(b)=>b.page.evaluate(()=>{const e=[...document.querySelectorAll('[data-ct="setup-sheet"] button')].find(x=>/^Resume your game/.test((x.innerText||'').trim())&&x.getBoundingClientRect().height>0);return e?(e.innerText||'').replace(/\s+/g,' ').trim():null;});
const tapResume=async(b,wait)=>{await b.page.evaluate(()=>{const e=[...document.querySelectorAll('[data-ct="setup-sheet"] button')].find(x=>/^Resume your game/.test((x.innerText||'').trim()));if(e)e.click();});await b.settle(wait==null?450:wait);};
const rec=(b)=>b.page.evaluate((k)=>{try{return JSON.parse(localStorage.getItem(k)||'null');}catch(e){return 'unreadable';}},KEY);
// the board as painted: every square's piece (its own image), the way round, the moves shown, the two bars and their clocks
const seen=(b)=>b.page.evaluate(()=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];if(!g)return null;
  const h=(s)=>{let x=0;for(let i=0;i<s.length;i+=7)x=(x*31+s.charCodeAt(i))|0;return s.length+'.'+x;};const kids=[...g.children].slice(0,64);
  const bar=(k)=>{const e=document.querySelector('[data-ct="'+k+'"]');const t=e?(e.innerText||'').replace(/\s+/g,' ').trim():'';const m=t.match(/\d+:\d\d/);return {t:t.replace(/\d+:\d\d/,'').replace(/(^|\s)([+\-\u2212]?\d{1,2}\.\d|[+\-\u2212]?[M#]\d+)(?=\s|$)/g,' ').replace(/\s+/g,' ').trim(),c:m?m[0]:null};};   // the engine's score is left out: it is read again, and a second look may differ by a tenth
  const mv=document.querySelector('[data-ct="moves-panel"]');const a=bar('pbar-top'),z=bar('pbar-bottom');
  return {sq:kids.map(s=>{const i=s.querySelector('img');return i?h(i.src):'-';}).join(' '),n:kids.filter(s=>s.querySelector('img')).length,files:kids.slice(56).map(s=>(s.innerText||'').trim().slice(-1)).join(''),moves:mv?(mv.textContent||'').replace(/\s+/g,''):'',top:a.t,bot:z.t,ct:a.c,cb:z.c};});
const secs=(t)=>{const m=/^(\d+):(\d\d)$/.exec(t||'');return m?60*+m[1]+ +m[2]:null;};
const same=(a,b)=>!!a&&!!b&&a.n>2&&a.sq===b.sq&&a.files===b.files&&a.moves===b.moves&&a.top===b.top&&a.bot===b.bot;
const diff=(a,b)=>!a||!b?{a,b}:Object.keys(a).filter(k=>a[k]!==b[k]).map(k=>[k,String(a[k]).slice(0,90),String(b[k]).slice(0,90)]);
async function until(b,ms,ok){for(let t=0;t<ms;t+=150){const v=await ok();if(v)return v;await b.settle(150);}return null;}
const nMoves=async(b)=>{const r=await rec(b);return r&&r.mv?r.mv.length:0;};
async function closeApp(b,ms){await b.page.goto('about:blank');await b.settle(ms==null?400:ms);}
async function reopen(b,ms){await closeApp(b,ms);await b.open();await b.settle(300);}
async function goHome(b){await b.tapCt('play-home',450);}
async function newGame(b){await b.tile('Play');await b.settle(500);}
const from=(fen,o)=>({v:1,id:'set-up',at:1,opp:'computer',pc:'w',elo:500,bot:'pip',tc:null,clk:null,start:fen,began:false,mv:[],fen:fen.split(' ').slice(0,4).join(' ')+' 0 1',...(o||{})});   // the position's own field ends in '0 1' whatever the start says: chess.jsx toFEN
async function clockGame(b,o){ // a game started on the sheet: o.bot | o.pp, o.time, o.black, o.coach
  if(o.pp){await P.states['setup-passplay'](b);if(o.time)await P.selectTime(b,o.time);}
  else{await P.states['setup'](b);if(o.bot)await P.pickBot(b,o.bot);if(o.time)await P.selectTime(b,o.time);if(o.black)await P.tapBtn(b,/^Black$/,200);if(o.coach)await P.tapBtn(b,/^Coach mode/,250);}
  await P.scrollSheetTop(b);await P.tapStart(b,700);await P.ensureMovesShown(b);}
module.exports={KEY,ROW,row,tapRow,resumeTxt,tapResume,rec,seen,secs,same,diff,until,nMoves,closeApp,reopen,goHome,newGame,clockGame,from};
