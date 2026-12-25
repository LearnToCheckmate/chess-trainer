'use strict';
// gates/regress/623-the-drills-and-the-new-trainings-count-for-the-day.js - AN EVENING ON HIS OWN MISTAKES IS A DAY. TC-HM24a..u, US-R439.
//
// WHY [#557 HM24, batch 18 B38; jobs/the-drills-and-the-new-trainings-count-for-the-day-2026-12-24; his question 323, answer A, Thu 24 Dec 2026: "yes, they all count"]: Home asks for three things a day and
// any one of them keeps the streak. A lesson, a puzzle, 3 minutes, In your head, Look twice and a turn in Strategy counted; Practice mistakes, Brilliant moves, Practice them slowly, Win them now, Play them
// again and a great game did not. So after an evening with only those Home said Today 0 of 3, the streak ended and the evening alert came. Now five cards of a drill (a trouble spot's practice is one: the
// lead's word of the same day), one win taken, one level ending held and one great game to its end are each one of the day's two puzzles, once a day each. The goal stays three.
//
// WHAT IT READS: Home's Today card, the line under it and the coach's row BY THEIR WORDS, after each training was opened by its own door and played on the board with a finger's taps; the day and the streak as
// the app stored them; and functions/alerts.js run on that very record at half past seven in the evening. What it knows of the day before is a streak of four that ended yesterday, so a day that does not
// count is seen at once: the number stays four and the warning stands.
//
// IN NODE:
//   TC-HM24a two phones' days are one (the app's syncMerge, read out of chess.jsx): the cards of a drill are put together, a drill counted on both is one step, two drills are two; the older day gives way;
//            what brings nothing new changes nothing, so two devices do not answer each other for ever; a record with a bad entry keeps its good ones.
//   TC-HM24b DENOMINATOR the evening function speaks to the player of yesterday's streak and to nobody whose day is done.
// IN A BROWSER, each training on its own page, from a streak of four that ended yesterday:
//   TC-HM24c DENOMINATOR it was opened, and the cards (or the game) were played: what the screen said of each.
//   TC-HM24d four cards do not count: right ones, wrong ones, and a card answered twice, which is one card; and a right move that only goes on is no answer yet (a trouble spot's card of two moves).
//   TC-HM24e left and opened again the fifth counts: Home says one more, the streak is five, the warning has gone.
//   TC-HM24f a second round the same day adds nothing.
//   TC-HM24g Win them now: a try that was lost does not count, the win does. Play them again: opened and left does not count, the ending held does.
//   TC-HM24h a great game: all but its last move is nothing yet, its last is one; opened again the next day, at its end, it adds nothing.
//   TC-HM24i the next day the streak stands, and the day begins at 0 of 3.
//   TC-HM24j the evening function: with this record from before it one alert goes out; after it none, because the day is done.
//   TC-HM24k a lesson, a puzzle and a drill are the whole day, with its toast; with both puzzles done a drill adds nothing on the card and still keeps the streak; a lesson and two puzzles are still a whole day.
//   TC-HM24l the words: under the dots, in the warning and in the coach's row what counts is named, drills too; whole, at 12 points or more, the card's line on one line and the warning on two at the most.
//   TC-HM24m midnight in an app left open: three cards before it and two after it are no day; the five of the new day are, and they are the new day's.
//   TC-HM24n two tabs of the app: three cards in one and two in the other are five.
//   TC-HM24o a second phone: the account brings three cards of a drill and another drill that is done; with two cards here the day has both, and what goes up holds both.
//   TC-HM24u zero app errors.
// SIZES: kunal761 (his phone) runs everything; se (320x568) every training, the whole day and the words; w568h320 the words alone. CT_G623_GEOS narrows the sizes, CT_G623_PARTS the parts:
//   node, mistakes, brilliant, slowly, spot, wins, endings, great, whole, midnight, tabs, phones. A part takes 15 to 60 seconds.
// THE ENGINE BRANCH: every launch passes ct_pool. The engine is asked only for the reason of a wrong move and for the answers in Win them now.
// KNOW ITS LIMIT: the push to a real phone is gate 583's and his own device's; the ones missed in 3 minutes, opened on the drill's screen, count for nothing here as before (the run they come from has counted).
// CONTROLS: gates/pairs/jobs/the-drills-and-the-new-trainings-count-for-the-day-2026-12-24.json.
// CONTROL-RECORD: 099cfc4b 2026-12-24 total=9 red=2 scope=env:CT_G623_PARTS=mistakes CT_G623_GEOS=kunal761,trial:7aa4db097440 how=#557 HM24 (batch 18, B38), break a-card-answered-twice-is-two: the same card answered again is counted again - red: TC-HM24d; the real code (bundle 5a99e9b3da5f, src 09cd8f710949) has none
// CONTROL-RECORD: 099cfc4b 2026-12-24 total=9 red=1 scope=env:CT_G623_PARTS=mistakes CT_G623_GEOS=kunal761,trial:ded6b51e359d how=#557 HM24 (batch 18, B38), break a-second-round-counts-again: a second round of the same drill on the same day fills the second place for a puzzle - red: TC-HM24f; the real code (bundle 5a99e9b3da5f, src 09cd8f710949) has none
// CONTROL-RECORD: 099cfc4b 2026-12-24 total=9 red=7 scope=env:CT_G623_PARTS=spot CT_G623_GEOS=kunal761,trial:3f7f8b64de56 how=#557 HM24 (batch 18, B38), break only-the-two-old-drills-count: a trouble spot's practice and Practice them slowly are forgotten - red: TC-HM24c, d, e, f, i, j; the real code (bundle 5a99e9b3da5f, src 09cd8f710949) has none
// CONTROL-RECORD: 099cfc4b 2026-12-24 total=8 red=1 scope=env:CT_G623_PARTS=wins CT_G623_GEOS=kunal761,trial:d9be44be8667 how=#557 HM24 (batch 18, B38), break a-lost-try-counts: a try in Win them now counts when it ends, also when he lost it - red: TC-HM24g; the real code (bundle 5a99e9b3da5f, src 09cd8f710949) has none
// CONTROL-RECORD: 099cfc4b 2026-12-24 total=9 red=1 scope=env:CT_G623_PARTS=great CT_G623_GEOS=kunal761,trial:a0a826c3ac84 how=#557 HM24 (batch 18, B38), break a-game-opened-at-its-end-counts: a great game he has been through counts again each day he only opens it - red: TC-HM24h; the real code (bundle 5a99e9b3da5f, src 09cd8f710949) has none
// CONTROL-RECORD: 099cfc4b 2026-12-24 total=7 red=2 scope=env:CT_G623_PARTS=node,trial:src-91d98e87612b how=#557 HM24 (batch 18, B38), break the-other-phones-cards-are-lost: of a drill he worked on with two phones only this phone's cards stay - red: TC-HM24a; the real code (bundle 5a99e9b3da5f, src 09cd8f710949) has none
process.env.TZ='America/New_York';   // before anything reads a date: this process and the browser it starts
/* IT NEVER RUNS ACROSS MIDNIGHT. Its stores are written for the day it starts on, and it takes seven minutes: started twelve seconds before midnight (25 Dec 2026) its "yesterday" was two days ago for the app, and
   78 lines were red on a program that was right. In the last ten minutes of a day it waits for the next one. */
{const d=new Date(),m=new Date(d);m.setHours(24,0,2,0);const left=m-d;if(left<600000){console.log('     waiting '+Math.round(left/1000)+' s for the new day to begin');Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,left);}}
const fs=require('fs'),path=require('path'),vm=require('vm');
const L=require('../lib'),E=require('../engine-extract.js'),PA=require('../drive/play-again.js'),FG=require('../drive/fast-games.js');
const AL=require('../../functions/alerts.js');
const ROOT=path.join(__dirname,'..','..'),J=JSON.stringify,DAYMS=864e5;
const GEOS=(process.env.CT_G623_GEOS||'kunal761,se,w568h320').split(',').filter(Boolean),SMALL=['mistakes','brilliant','slowly','spot','wins','endings','great','whole'];
const PARTS=(process.env.CT_G623_PARTS||'node,mistakes,brilliant,slowly,spot,wins,endings,great,whole,midnight,tabs,phones').split(','),on=(k)=>PARTS.includes(k);
console.log('623: MEASURING '+E.SRC_PATH+' md5 '+E.SOURCE_MD5);
const day=(k)=>{const d=new Date();d.setDate(d.getDate()+(k||0));return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
const WAS=4,KEPT={ct_daily:{date:day(-1),count:2,streak:WAS}};   // a streak of four that ends tonight

/* ---- the evening: functions/alerts.js at half past seven in New York on this day, for a player whose phone sent `rec` (ct_daily as it is stored). {sent, why} ---- */
async function evening(rec){const off=-new Date().getTimezoneOffset(),d=new Date();d.setHours(19,30,0,0);const at=d.getTime(),out=[];
  const S={evening:async(o)=>o===off?[{uid:'player-one',d:{tokens:['T'],move:[],ask:[],streak:['T'],off}}]:[],tokens:async()=>({tokens:['T'],streak:['T']}),streak:async()=>rec,once:async()=>true,underLimit:async()=>true,send:async(t,m)=>{out.push(m);return [];},drop:async()=>{}};
  const r=await AL.onEvening(S,at,at+20000,'on');return {read:r.read,sent:r.sent,why:Object.keys(r.why).join(','),says:out.length?out[0].title+': '+out[0].body:''};}

/* ---- what a page says ---- */
const HOME=()=>{const norm=s=>(s||'').replace(/\s+/g,' ').trim(),vis=e=>{const q=e.getBoundingClientRect();return q.width>1&&q.height>1;};
  const fit=(e)=>{if(!e)return null;const g=document.createRange();g.selectNodeContents(e);const o=e.getBoundingClientRect(),q=g.getBoundingClientRect(),ys=[];for(const c of g.getClientRects())if(c.width>0&&!ys.some(y=>Math.abs(y-c.top)<4))ys.push(c.top);
    const b=e.closest('button')||e,z=b.getBoundingClientRect();return {lines:ys.length,fs:parseFloat(getComputedStyle(e).fontSize),w:Math.round(q.width*10)/10,room:Math.round((z.right-o.left)*10)/10,out:q.right>z.right+0.5||q.right>innerWidth+0.5||q.bottom>z.bottom+0.5||e.scrollWidth>e.clientWidth+1};};
  const c=[...document.querySelectorAll('[data-ct="home-today"]')].filter(vis).pop();if(!c)return null;const kids=[...c.children],row=kids[1],sub=kids[2]||null;
  const w=[...document.querySelectorAll('button')].find(x=>vis(x)&&x.children.length>=2&&/^(\u26A0\uFE0F|\u{1F393})/u.test(norm(x.innerText)));
  return {head:norm(kids[0].innerText),n:+((/Today (\d) of 3/.exec(norm(kids[0].innerText))||[])[1]||-1),streak:+((/(\d+)-day streak/.exec(norm(kids[0].innerText))||[])[1]||0),dots:[...row.children].map(x=>norm(x.innerText)).join(' | '),sub:sub?norm(sub.textContent):'',subFit:fit(sub),
    line:w?norm(w.children[1].textContent):'',lineFit:w?fit(w.children[1]):null,warn:!!w&&/^\u26A0/.test(norm(w.innerText)),h:Math.round(c.getBoundingClientRect().height*10)/10};};
const STORE=()=>{const G=(k)=>{try{return JSON.parse(localStorage.getItem(k)||'null');}catch(e){return null;}};const d=G('ct_daily')||{},t=G('ct_daily3')||{};
  return {rec:d,date:d.date||'',streak:d.streak||0,day:t.date||'',l:t.lesson||0,p:t.puz||0,keys:Object.keys(t.ids||{}).filter(k=>/^drill:/.test(k)).sort(),n:Object.fromEntries(Object.keys(t.cards||{}).map(k=>[k,Object.keys(t.cards[k]).length]))};};
const BUB=()=>{const vis=e=>{const q=e.getBoundingClientRect();return q.width>1&&q.height>1;},t=(s)=>{const e=[...document.querySelectorAll('[data-ct="'+s+'"]')].filter(vis).pop();return e?e.textContent.replace(/\s+/g,' ').trim():'';};
  const toast=[...document.querySelectorAll('div')].filter(e=>e.style.position==='fixed'&&e.style.zIndex==='9999'&&vis(e)).map(e=>e.textContent.replace(/\s+/g,' ').trim()).join(' | ');   // the notes at the foot of the screen carry no name of their own
  // which squares are taken, from the top left as they are drawn: enough to tell one card's position from another's
  const G=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')&&d.getBoundingClientRect().width>40).sort((a,b)=>b.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];
  return {title:t('top-title'),count:t('drill-count-txt').replace(/ \u25be$/,'')/* the mark that it opens */,msg:t('pz-msg'),end:t('drill-end'),toast,men:G?[...G.children].slice(0,64).map(x=>x.querySelector('img,svg,[data-piece]')||/[\u2654-\u265f]/.test(x.textContent)?1:0).join(''):''};};
const menOf=(fen,flip)=>{const g=E.fromFEN(fen),s=[];for(let r=0;r<8;r++)for(let c=0;c<8;c++)s.push(g.board[r][c]?1:0);return (flip?s.reverse():s).join('');};
// the page's clock is the machine's plus an offset, kept over a reload (gate 500's)
const CLOCK=()=>{const D=window.Date;let off=0;try{off=+localStorage.getItem('gate623_clock')||0;}catch(e){}
  const N=function(...a){return a.length?new D(...a):new D(D.now()+off);};N.now=()=>D.now()+off;N.parse=D.parse;N.UTC=D.UTC;N.prototype=D.prototype;window.Date=N;
  window.__to=(h,m,days)=>{const d=new D();d.setDate(d.getDate()+(days||0));d.setHours(h,m,0,0);off=d.getTime()-D.now();localStorage.setItem('gate623_clock',String(off));return off;};};
// THE NEXT MORNING: the day's two records are a day older, as they are when the phone's clock has gone on, and the app is opened again
const AGE=()=>{const back=(s)=>{const m=/^(\d+)-(\d+)-(\d+)$/.exec(s||'');if(!m)return s;const d=new Date(+m[1],m[2]-1,+m[3]-1);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
  for(const k of ['ct_daily','ct_daily3']){const o=JSON.parse(localStorage.getItem(k)||'null');if(o){o.date=back(o.date);localStorage.setItem(k,JSON.stringify(o));}}};

/* ---- the cards ---- */
// eight boards with a white queen on b2 and one pawn that tells them apart. Qb7 is the move of each, Qb4 is not it
const PAWN=['P7','2P5','3P4','5P2','6P1','7P'],MIST=PAWN.map(p=>'4k3/8/8/8/8/'+p+'/1Q6/4K3 w - - 0 1').concat(PAWN.slice(0,2).map(p=>'4k3/8/8/8/'+p+'/8/1Q6/4K3 w - - 0 1'));
const MISTAKES=MIST.map((fen,i)=>({fen,uci:'b2b7',label:'Blunder',played:'Kd1',ts:1791000000000+i*1000,last:null,why:'the queen goes behind the pawns',hint:'look along the file',wc:{g:'Blunder',drop:25}}));
const squares=(m)=>{const f='abcdefgh';return [f[m.fc]+(8-m.fr),f[m.tc]+(8-m.tr)];},uciOf=(fen,san)=>{const g=E.fromFEN(fen),m=E.findMoveBySAN(g,san);if(!m)throw new Error('no move '+san+' in '+fen);return squares(m);};
// a move that is legal and is none of these
const other=(fen,not)=>{const g=E.fromFEN(fen),bad=new Set(not.map(E.cleanSAN));const L0=E.getLegal(g).filter(m=>!m.promo&&!bad.has(E.cleanSAN(E.toSAN(g,m,E.applyMove(g.board,m))))&&E.getStatus(E.makeMove(g,m))!=='checkmate');return squares(L0.find(m=>g.board[m.fr][m.fc].t==='p')||L0[0]);};

L.run(async()=>{
 if(on('node')){
  const mg=(a,b)=>E.syncMerge('ct_daily3',a==null?null:J(a),J(b),{t:{ct_daily3:1},s:{}},{t:{ct_daily3:2},s:{}},{t:{},s:{}}),D=day(0);
  const A={date:D,lesson:1,puz:0,cards:{mistake:{x1:1,x2:1,x3:1}}},B={date:D,lesson:0,puz:1,ids:{'drill:great':1},cards:{mistake:{x3:1,x4:1},spot:{y1:1}}},M=JSON.parse(mg(A,B)),M2=JSON.parse(mg(B,A));
  L.say(M.lesson===1&&M.puz===1&&J(Object.keys(M.cards.mistake).sort())==='["x1","x2","x3","x4"]'&&J(M.cards.spot)==='{"y1":1}'&&M.ids['drill:great']===1,'TC-HM24a three cards here and two there, one of them on both, are four; the other phone\'s great game and its card of a trouble spot come along, this phone\'s lesson stays: '+J(M),M);
  L.say(J(Object.keys(M2.cards.mistake).sort())===J(Object.keys(M.cards.mistake).sort())&&M2.puz===1&&M2.lesson===1&&mg(M,B)===null&&mg(M,A)===null,'TC-HM24a the other way round it is the same day, and once a device has it, neither copy changes it again',{M2});
  const one=JSON.parse(mg({date:D,lesson:0,puz:1,ids:{'drill:mistake':1,p1:1}},{date:D,lesson:0,puz:1,ids:{'drill:mistake':1}})||'null'),two=JSON.parse(mg({date:D,lesson:0,puz:1,ids:{'drill:mistake':1}},{date:D,lesson:0,puz:1,ids:{'drill:wins':1}}));
  L.say(one===null||one.puz===2,'TC-HM24a DENOMINATOR a puzzle and a drill on one phone are two steps',{one});
  L.say(mg({date:D,lesson:0,puz:1,ids:{'drill:mistake':1}},{date:D,lesson:0,puz:1,ids:{'drill:mistake':1}})===null&&two.puz===2,'TC-HM24a the same drill counted on both phones is one step, two different ones are two',{two});
  L.say(J(JSON.parse(mg({date:day(-1),lesson:1,puz:2,cards:{mistake:{a:1}}},B)))===J(B)&&mg(B,{date:day(-1),lesson:1,puz:2,cards:{mistake:{a:1}}})===null,'TC-HM24a the later day stands whole: yesterday\'s cards are not today\'s',{});
  const fit=(o)=>E.storeFit('ct_daily3',typeof o==='string'?o:J(o)),bad=JSON.parse(fit({date:D,lesson:1,puz:1,ids:{k:1},cards:{mistake:{a:1,b:'x'},spot:7}}));
  L.say(fit(M)===J(M)&&J(bad)===J({date:D,lesson:1,puz:1,ids:{k:1},cards:{mistake:{a:1}}}),'TC-HM24a a good record is not touched; of one with a bad entry the good ones stay: '+J(bad),{bad});
  const w0=await evening({date:day(-1),count:2,streak:WAS}),w1=await evening({date:day(0),count:1,streak:WAS+1}),w2=await evening({date:day(-2),count:1,streak:9});
  L.say(w0.read===1&&w0.sent===1&&/^Keep your streak: Day 4\. One puzzle keeps it going\.$/.test(w0.says)&&w1.sent===0&&w1.why==='done'&&w2.sent===0,'TC-HM24b DENOMINATOR at half past seven a streak of yesterday gets one alert ("'+w0.says+'"), a day that is done none ('+w1.why+'), one that ended before it none',{w0,w1,w2});}

 // ── TWO PARTS AT A TIME [batch 18, B60, 25 Dec 2026, #557] ── this gate took 723 of its 900 seconds on the second machine, alone: nineteen browsers one after another, most of it settles with the machine idle. Each part at
 // each size is a block of gates/drive/stage.js now, two wide, in the order they always ran in, with a browser and an account of its own as before. No L.say line and no wait is changed. CT_STAGE_SERIAL=1: one at a time.
 const ST=require('../drive/stage')(L,{width:2}),at_=(geo,k)=>k!=='node'&&(geo==='kunal761'||(geo==='se'&&SMALL.includes(k))||(geo==='w568h320'&&k==='whole'));
 if(GEOS.some(g=>PARTS.some(k=>at_(g,k))))await L.serve();   // two first launches at once would each start the bundle's server
 for(const geo of GEOS)for(const part of PARTS)if(at_(geo,part))ST.play(part+' '+geo,async()=>{const P=geo+' ',can=(k)=>k===part;let b=null;
  const open=async(name,store,more)=>{b=await L.launch(L.geoOpts({geo,name:'623-'+name+'-'+geo,store:Object.assign({ct_pool:'3',ct_demodone:'1',ct_lastlesson:'0',ct_coachfree:'0'},KEPT,store||{})}));if(more)await more(b);await b.open();return b;};
  const errs=async(w)=>{const bad=b.errs.filter(e=>!/RuntimeError: unreachable/.test(e));L.say(bad.length===0,P+w+': TC-HM24u zero app errors ('+bad.length+')',bad.slice(0,2));await b.close();b=null;};
  const at=(f,a)=>b.page.evaluate(f,a),store=()=>at(STORE),bub=()=>at(BUB);
  const home=async()=>{await b.home();await b.settle(500);return at(HOME);};
  const said=async(re,ms)=>{const t0=Date.now();for(;;){const x=await bub();if(re.test(x.msg)||re.test(x.end))return x;if(Date.now()-t0>(ms||9000))return x;await b.settle(120);}};
  const next=async()=>{await b.settle(480);await b.tapCt('drill-next',500);return bub();};
  const back=async()=>{await b.settle(480);await b.tapCt('pz-back',700);};
  const tomorrow=async(w)=>{await at(AGE);await b.open();const h=await home();L.say(!!h&&h.n===0&&h.streak===WAS+1&&h.warn,P+w+': TC-HM24i the next day the streak of '+(WAS+1)+' stands and the day begins again: "'+(h?h.head:'')+'", "'+(h?h.line:'')+'"',h);return h;};
  const night=async(w,before)=>{const s=await store(),x=await evening(before),y=await evening(s.rec);L.say(x.sent===1&&y.sent===0&&y.why==='done',P+w+': TC-HM24j in the evening: before it one alert ("'+x.says+'"), after it none ('+(y.why||'sent')+')',{x,y,rec:s.rec});};
  const nought=(h)=>!!h&&h.n===0&&h.streak===WAS&&h.warn,done=(h)=>!!h&&h.n===1&&h.streak===WAS+1&&!h.warn;
  const tell=(h)=>h?'"'+h.head+'"'+(h.warn?', with the warning':', no warning'):'no card';
  const fail=(w,e)=>L.say(false,P+w+': TC-HM24c DENOMINATOR it was driven to its end: '+String(e&&e.message||e).split('\n')[0].slice(0,180));
  // a drill of cards: four are answered over one visit, the drill is opened again and an old card is answered once more, then the fifth, then one or two more
  const drill=async(w,k,o)=>{try{const rec0=(await store()).rec;
      await o.enter();const t0=await bub(),log=[];await o.four(log);const s4=await store(),h4=await home();
      L.say(log.length>=4&&log.every(x=>x.ok),P+w+': TC-HM24c DENOMINATOR "'+t0.title+'" was opened and four cards were answered: '+log.map(x=>x.t).join('; '),{log});
      L.say(nought(h4)&&s4.p===0&&!s4.keys.length&&s4.n[k]===4,P+w+': TC-HM24d four cards, and Home says '+tell(h4)+(o.note?' ('+o.note+')':''),{h4,s4});
      const lg=[];await o.enter();await o.same(lg);const s5=await store();
      L.say(lg.length>=1&&lg.every(x=>x.ok)&&s5.p===0&&!s5.keys.length&&s5.n[k]===4,P+w+': TC-HM24d opened again, a card he had answered is answered once more and is no fifth one: '+lg.map(x=>x.t).join('; '),{lg,s5});
      const l5=[];await o.fifth(l5);const s6=await store(),h6=await home();
      L.say(l5.length>=1&&l5.every(x=>x.ok)&&done(h6)&&s6.p===1&&J(s6.keys)===J(['drill:'+k])&&s6.date===day(0)&&s6.day===day(0),P+w+': TC-HM24e the fifth ('+l5.map(x=>x.t).join('; ')+') counts: Home says '+tell(h6),{h6,s6});
      const l7=[];await o.enter();await o.more(l7);const s8=await store(),h8=await home();
      L.say(l7.length>=1&&l7.every(x=>x.ok)&&done(h8)&&s8.p===1&&s8.keys.length===1&&s8.streak===s6.streak,P+w+': TC-HM24f a second round the same day ('+l7.length+' more) adds nothing: '+tell(h8),{h8,s8});
      await night(w,rec0);await tomorrow(w);}catch(e){fail(w,e);}await errs(w);};
  const ans=async(log,name,mv,re,ms)=>{await b.settle(200);await b.move(mv[0],mv[1],60);const x=await said(re,ms);log.push({t:name+' '+x.msg.slice(0,34),ok:re.test(x.msg)});return x;};
  const RIGHT=/^\u{1F389}/u,WRONG=/^\u2717/;

  // ── Practice mistakes: the row in Review ──
  if(can('mistakes')){await open('mistakes',{ct_mymistakes:MISTAKES});const MEN=MIST.map(f=>menOf(f)),had=new Set();
    const which=async()=>MEN.indexOf((await bub()).men),ok=(l)=>ans(l,'right',['b2','b7'],RIGHT),no=(l)=>ans(l,'wrong',['b2','b4'],WRONG);
    await drill('Practice mistakes','mistake',{note:'one right, one wrong twice and then right, two wrong',
      enter:async()=>{await b.home();await b.tile('Review');await b.settle(700);await b.tapText(/find the move you missed/,{wait:1200});await b.settle(700);},
      four:async(l)=>{had.add(await which());await ok(l);await next();had.add(await which());await no([]);await b.settle(300);await no([]);await b.settle(300);await ok(l);await next();had.add(await which());await no(l);await next();had.add(await which());await no(l);if(had.size!==4||had.has(-1))l.push({t:'the four boards were not four: '+[...had],ok:false});},
      same:async(l)=>{for(let i=0;i<9&&!had.has(await which());i++)await next();if(!had.has(await which())){l.push({t:'no old card was dealt',ok:false});return;}await no(l);},
      fifth:async(l)=>{for(let i=0;i<9&&had.has(await which());i++)await next();const w=await which();if(w<0||had.has(w)){l.push({t:'no new card was dealt',ok:false});return;}had.add(w);await ok(l);},
      // two cards he has not answered today: an old one is no news, so only a new one can show whether a second round counts
      more:async(l)=>{for(let k=0;k<2;k++){for(let i=0;i<9&&had.has(await which());i++)await next();const w=await which();if(w<0||had.has(w)){l.push({t:'no new card was dealt',ok:false});return;}had.add(w);await (k?ok:no)(l);if(!k)await next();}}});}

  // ── Brilliant moves: the famous ones, which everybody has ──
  if(can('brilliant')){await open('brilliant');const C=E.BRIL_CLASSIC_CARDS,sol=(i)=>[C[i].uci.slice(0,2),C[i].uci.slice(2,4)],not=(i)=>{const g=E.fromFEN(C[i].fen);return other(C[i].fen,[E.toSAN(g,E.uciToMove(g,C[i].uci),E.applyMove(g.board,E.uciToMove(g,C[i].uci)))]);};
    const is=async(i)=>{const m=(await bub()).men,f=C[i].fen;return m===menOf(f)||m===menOf(f,true);};
    const right=async(l,i)=>{if(!await is(i)){l.push({t:'card '+(i+1)+' is not the board',ok:false});return;}await ans(l,'right',sol(i),RIGHT);},wrong=async(l,i)=>{if(!await is(i)){l.push({t:'card '+(i+1)+' is not the board',ok:false});return;}await ans(l,'wrong',not(i),WRONG);};
    await drill('Brilliant moves','brilliant',{note:'two right, two wrong',
      enter:async()=>{await b.home();await b.tile('Review');await b.settle(900);await b.tapCt('bril-tile',700);await b.tapCt('bril-lib-go',1100);},
      four:async(l)=>{await right(l,0);await next();await wrong(l,1);await next();await right(l,2);await next();await wrong(l,3);},same:async(l)=>right(l,0),
      fifth:async(l)=>{for(let i=0;i<4;i++)await next();await wrong(l,4);},more:async(l)=>{await right(l,0);await next();await right(l,1);}});}

  // ── Practice them slowly: the moves he made too fast ──
  if(can('slowly')){const PL=await FG.player(E),N=['legal','englund','scholar','fool','caro','shilling'];await open('slowly',PL.store({}));const no=async()=>+((/^Position (\d) of 6$/.exec((await bub()).count)||[])[1]||0);
    const right=async(l,i)=>{if((await no())!==i){l.push({t:'the count box says '+(await bub()).count+', not '+i,ok:false});return;}const u=FG.GAMES[N[i-1]].best;await ans(l,'right',[u.slice(0,2),u.slice(2,4)],RIGHT);};
    await drill('Practice them slowly','fast',{note:'four right',
      enter:async()=>{await b.home();await b.tile('Review');await b.settle(600);await at(()=>window.__ctFast());await b.settle(1100);},
      four:async(l)=>{for(let i=1;i<=4;i++){await right(l,i);if(i<4)await next();}},same:async(l)=>{for(let i=(await no());i>1;i--){await b.settle(480);await b.tapCt('drill-prev',500);}await b.tapCt('drill-reset',600).catch(()=>b.tapCt('drill-reset-solved',600));await right(l,1);},
      fifth:async(l)=>{for(let i=1;i<5;i++)await next();await right(l,5);},more:async(l)=>{await right(l,6);}});}

  // ── A trouble spot's practice: the spot with eight positions (gates/fixtures/567-spot-cards.json), over the games and readings gate 567 stands on ──
  if(can('spot')){const H=await spotPlayer();await open('spot',H.store);const C=H.cards,no=async()=>+((/^Position (\d) of 8$/.exec((await bub()).count)||[])[1]||0),fen=(c)=>E.spotFen(c.fen);
    const step=async(l,c,i,re)=>ans(l,'move '+(i+1),uciOf(c.pos[i],c.sol[i]),re);
    const there=async(l,i)=>{const n=await no();if(n!==i)l.push({t:'the count box says '+n+', not '+i,ok:false});return n===i;};
    await drill('A trouble spot\'s practice','spot',{note:'three right, one of them over two moves, one wrong',
      enter:async()=>{await b.home();await b.tile('Review');await b.settle(600);await at(()=>window.__ctSpots());await b.page.locator('[data-ct="spot-practice"]').first().waitFor({state:'visible',timeout:30000});await b.settle(500);await b.page.locator('[data-ct="spot-practice"]').first().click();await b.settle(1100);},
      four:async(l)=>{await there(l,1);await step(l,C[0],0,RIGHT);await next();await there(l,2);await step([],C[1],0,/^\u2713/);const m=await store();if(m.n.spot!==1)l.push({t:'a right move that only goes on was counted ('+m.n.spot+')',ok:false});await b.settle(1300);await step(l,C[1],1,RIGHT);
        await next();await there(l,3);await ans(l,'wrong',other(fen(C[2]),[C[2].sol[0]]),WRONG);await next();await there(l,4);await step(l,C[3],0,RIGHT);},
      same:async(l)=>{await there(l,3);await ans(l,'wrong',other(fen(C[2]),[C[2].sol[0]]),WRONG);},
      fifth:async(l)=>{await next();await next();await there(l,5);await step(l,C[4],0,RIGHT);},
      more:async(l)=>{for(let i=(await no());i<6;i++)await next();await there(l,6);await step(l,C[5],0,RIGHT);}});}

  // ── Win them now, and Play them again: one of each. The app's own engine answers ──
  const AW=async(w,kind,k,o)=>{const K=PA.kit(L,E,{pre:'g623',kind});try{await K.launch(k,geo,{store:Object.assign({ct_lastlesson:'0'},KEPT)});b=K.b;const rec0=(await store()).rec;
      const a=await o.not(K),h0=await home(),s0=await store();
      L.say(a.ok,P+w+': TC-HM24c DENOMINATOR '+a.t,a);L.say(nought(h0)&&s0.p===0&&!s0.keys.length,P+w+': TC-HM24g '+o.none+' does not count: Home says '+tell(h0),{h0,s0});
      const c=await o.yes(K),s1=await store(),h1=await home();L.say(c.ok&&done(h1)&&s1.p===1&&J(s1.keys)===J(['drill:'+k])&&s1.date===day(0),P+w+': TC-HM24g '+c.t+' counts: Home says '+tell(h1),{c,h1,s1});
      const e=await o.again(K),s2=await store(),h2=await home();L.say(e.ok&&done(h2)&&s2.p===1&&s2.keys.length===1,P+w+': TC-HM24f one more the same day ('+e.t+') adds nothing: '+tell(h2),{e,h2,s2});
      await night(w,rec0);await tomorrow(w);}catch(e){fail(w,e);}await errs(w);};
  const D0=Date.UTC(2026,9,20,15),MATE='6k1/5ppp/8/8/8/6P1/1q3P1P/3R2K1 w - - 0 1',MATE2='6k1/5ppp/8/8/8/1q6/5PPP/4R1K1 w - - 0 1',BARE='8/8/8/8/3p4/3K4/8/6k1 w - - 0 1',BARE2='8/8/8/8/4p3/4K3/8/1k6 w - - 0 1';
  if(can('wins')){const win=(gid,fen,played,i)=>({gid,date:D0-i*DAYMS,side:'w',ply:60,from:50,fen,played,how:'slip',lead:10,after:-8.2,best:null,res:'lost'}),W=[win('w1',MATE,'Rd2',0),win('w2',MATE2,'Rd1',1)];
    await AW('Win them now','wins','wins',{none:'a try that was lost',
      not:async(K)=>{await b.tile('Review');const q=await K.enter(W);await b.settle(300);await K.uci('d1d2');const m=await K.at(/^\u2717/,30000);return {ok:/^Win 1 of 2/.test(q.count)&&!!m,t:'"'+q.title+'" was opened ('+q.count+') and a try was lost: "'+m.slice(0,60)+'"'};},
      yes:async(K)=>{await b.tile('Review');await K.enter(W);await b.settle(300);await K.uci('d1d8');const m=await K.at(/^Won/,20000);return {ok:!!m,t:'the win taken ("'+m.slice(0,40)+'")'};},
      again:async(K)=>{await b.tile('Review');await K.enter(W);await b.settle(500);const q=await K.read();if(!/2 of 2/.test(q.count))await K.b.tapCt('drill-next',900);await b.settle(300);await K.uci('e1e8');const m=await K.at(/^Won/,20000);return {ok:!!m,t:'"'+m.slice(0,40)+'"'};}});}
  if(can('endings')){const end=(gid,fen,i)=>({gid,date:D0-i*DAYMS,side:'w',ply:60,fen,lead:0,res:'lost',worst:null,mv:'',best:null});
    const Q=[end('e1',BARE,0),end('e2',BARE2,1)];
    await AW('Play them again','endings','endings',{none:'an ending opened and left',
      not:async(K)=>{await b.tile('Review');const q=await K.enter(Q);await b.settle(400);return {ok:/^Ending 1 of 2/.test(q.count),t:'"'+q.title+'" was opened ('+q.count+') and left'};},
      yes:async(K)=>{await b.tile('Review');await K.enter(Q);await b.settle(300);await K.uci('d3d4');const m=await K.at(/^Held/,20000);return {ok:!!m,t:'the ending held ("'+m.slice(0,40)+'")'};},
      again:async(K)=>{await b.tile('Review');await K.enter(Q);await b.settle(500);const q=await K.read();if(!/2 of 2/.test(q.count))await K.b.tapCt('drill-next',900);await b.settle(300);await K.uci('e3e4');const m=await K.at(/^Held/,20000);return {ok:!!m,t:'"'+m.slice(0,40)+'"'};}});}

  // ── A great game, read by Next, which goes on without him ──
  if(can('great')){await open('great');const w='A great game';try{const rec0=(await store()).rec;let id='';
      const page=async()=>{await b.home();await b.tile('Discover');await b.page.locator('[data-ct="disc-great"]').waitFor({state:'visible',timeout:20000});await b.settle(500);await b.tapCt('disc-great',500);await b.page.locator('[data-ct="great-row"]').first().waitFor({state:'visible',timeout:15000});await b.settle(400);};
      const enter=async(i)=>{await page();const r=b.page.locator('[data-ct="great-row"]').nth(i||0);if(!i)id=await r.getAttribute('data-id');await r.scrollIntoViewIfNeeded();await r.click();await b.page.locator('[data-ct="pz-msg"]').waitFor({state:'visible',timeout:9000});await b.settle(500);return bub();};
      const cnt=async()=>{const m=/^(?:Move )?(\d+) of (\d+)/.exec((await bub()).count)||[];/* a narrow phone has no room for the word */return [+m[1]||0,+m[2]||0];},END=/You found|famous|found none/i;
      // Next until the count box says move k (or the game has ended)
      const to=async(k)=>{for(let i=0;i<60;i++){const [n,of]=await cnt();const e=await at(()=>!!document.querySelector('[data-ct="great-play"]'));if(e||(k&&n>=k))return {n,of,end:e};await next();}return {n:-1,of:0,end:false};};
      const q=await enter(0),[,of]=await cnt(),x=await to(of),h0=await home(),s0=await store();
      L.say(of>=3&&x.n===of&&!x.end,P+w+': TC-HM24c DENOMINATOR "'+q.title+'" was opened and read by Next up to its last question, move '+x.n+' of '+of,{q,x});
      L.say(nought(h0)&&s0.p===0&&!s0.keys.length,P+w+': TC-HM24h all but its last move does not count: Home says '+tell(h0),{h0,s0});
      const q1=await enter(0),y=await to(0),t1=await bub(),s1=await store(),h1=await home();
      L.say(y.end&&done(h1)&&s1.p===1&&J(s1.keys)==='["drill:great"]'&&s1.date===day(0),P+w+': TC-HM24h read to its end ("'+t1.msg.slice(0,60)+'") it counts: Home says '+tell(h1),{q1,y,h1,s1});
      await enter(1);const z=await to(0),s2=await store(),h2=await home();L.say(z.end&&done(h2)&&s2.p===1&&s2.keys.length===1,P+w+': TC-HM24f a second one the same day adds nothing: '+tell(h2),{h2,s2});
      await night(w,rec0);await tomorrow(w);const q3=await enter(0),f=await at(()=>!!document.querySelector('[data-ct="great-play"]')),s3=await store(),h3=await home();
      L.say(f&&!!h3&&h3.n===0&&h3.streak===WAS+1&&h3.warn&&s3.date===day(-1),P+w+': TC-HM24h the next day it opens at its end, which is no reading: Home says '+tell(h3),{q3,h3,s3});}catch(e){fail(w,e);}await errs(w);}

  // ── the whole day, and the words ──
  if(can('whole')){const four={mistake:Object.fromEntries(MISTAKES.slice(4,8).map(c=>[c.fen+' '+c.uci,1]))};
    if(geo!=='w568h320'){await open('whole',{ct_daily:{date:day(0),count:2,streak:WAS},ct_daily3:{date:day(0),lesson:1,puz:1,ids:{one:1},cards:four},ct_mymistakes:MISTAKES.slice(0,4)});const w='The whole day';
     try{const h0=await home();await b.tile('Review');await b.settle(700);await b.tapText(/find the move you missed/,{wait:1200});await b.settle(700);const l=[];await ans(l,'right',['b2','b7'],RIGHT);let toast='';for(let i=0;i<12&&!toast;i++){toast=(await bub()).toast;if(!toast)await b.settle(150);}
       const h=await home(),s=await store();L.say(!!h0&&h0.n===2&&l.every(x=>x.ok)&&!!h&&h.n===3&&h.streak===WAS&&h.sub==='done for today'&&s.p===2&&/Today's 3 done! Streak safe\./.test(toast),P+w+': TC-HM24k a lesson, a puzzle and a drill are all three: '+tell(h)+', "'+(h?h.sub:'')+'", and the drill\'s screen said "'+toast+'"',{h0,h,s,l});
       const full3=async(rec,s3)=>{await at(([a,c])=>{localStorage.setItem('ct_daily',JSON.stringify(a));localStorage.setItem('ct_daily3',JSON.stringify(c));},[rec,s3]);await b.open();return home();};
       const hp=await full3({date:day(0),count:3,streak:WAS},{date:day(0),lesson:1,puz:2});L.say(!!hp&&hp.n===3&&hp.sub==='done for today',P+w+': TC-HM24k a lesson and two puzzles are a whole day as before: '+tell(hp),hp);
       // both places for a puzzle are full, and there is no lesson yet: a drill shows nothing more
       const hq=await full3({date:day(0),count:2,streak:WAS},{date:day(0),lesson:0,puz:2,ids:{one:1,two:1},cards:four});await b.tile('Review');await b.settle(700);await b.tapText(/find the move you missed/,{wait:1200});await b.settle(700);const l2=[];await ans(l2,'right',['b2','b7'],RIGHT);const s2=await store(),hr=await home();
       L.say(!!hq&&hq.n===2&&l2.every(x=>x.ok)&&!!hr&&hr.n===2&&hr.streak===WAS&&s2.p===2&&J(s2.keys)==='["drill:mistake"]',P+w+': TC-HM24k with two puzzles done a drill adds nothing on the card: '+tell(hr),{hq,hr,s2,l2});}catch(e){fail(w,e);}await errs(w);}
    await open('words',{});const w='The words';
    try{const h=await home(),c12=(f)=>!!f&&f.fs>=12-0.01&&!f.out;
      L.say(!!h&&(h.subFit===null||(/^A lesson, puzzle or drill counts( for your streak| today)?$/.test(h.sub)&&c12(h.subFit)&&h.subFit.lines===1)),P+w+': TC-HM24l under the three dots: "'+(h?h.sub:'')+'", '+(h&&h.subFit?h.subFit.lines+' line of '+h.subFit.fs+' points, '+h.subFit.w+' wide in '+h.subFit.room:'the line gives its place on this screen'),h&&h.subFit);
      L.say(!!h&&(geo==='w568h320'&&!h.line/* so low a screen gives the coach's line no place (_noCoach, WB6) */?!h.lineFit:h.warn&&h.line==='Keep your streak: a lesson, puzzle or drill today'&&c12(h.lineFit)&&h.lineFit.lines<=2),P+w+': TC-HM24l the warning: "'+(h?h.line:'')+'", '+(h&&h.lineFit?h.lineFit.lines+' line(s) of '+h.lineFit.fs+' points':'this screen is too low for the line, as before'),h&&h.lineFit);
      const plan=async(l,p)=>{await at(([d,l,p])=>{localStorage.setItem('ct_daily3',JSON.stringify({date:d,lesson:l,puz:p}));localStorage.setItem('ct_daily',JSON.stringify({date:d,count:1,streak:4}));localStorage.setItem('ct_coachfree','0');},[day(0),l,p]);await b.open();await b.home();await b.settle(300);
        const q=await at(()=>{const x=[...document.querySelectorAll('button')].find(e=>/^\u{1F393}/u.test((e.innerText||'').trim())&&e.getBoundingClientRect().width>1);if(!x)return null;x.scrollIntoView({block:'nearest'});const r=x.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2};});if(!q)return null;await b.page.mouse.click(q.x,q.y);await b.settle(900);
        return at(()=>{const norm=s=>(s||'').replace(/\s+/g,' ').trim(),e=[...document.querySelectorAll('div,span')].filter(x=>/^Today \d of 3: /.test(norm(x.textContent))&&x.getBoundingClientRect().width>1).sort((a,b)=>a.textContent.length-b.textContent.length||a.querySelectorAll('*').length-b.querySelectorAll('*').length)[0];if(!e)return null;
          const g=document.createRange();g.selectNodeContents(e);const r=g.getBoundingClientRect(),row=e.parentElement,bt=row&&row.querySelector('button'),z=bt&&bt.getBoundingClientRect();return {t:norm(e.textContent),fs:parseFloat(getComputedStyle(e).fontSize),cut:e.scrollWidth>e.clientWidth+1||r.right>innerWidth+0.5||(!!z&&r.right>z.left+0.5&&r.top<z.bottom&&r.bottom>z.top)};});};
      const a=await plan(0,0),c=await plan(1,1),d=await plan(0,2);
      L.say(!!a&&!!c&&!!d&&a.t==='Today 0 of 3: a lesson and 2 puzzles or drills to go. 4-day streak.'&&c.t==='Today 2 of 3: a puzzle or drill to go. 4-day streak.'&&d.t==='Today 2 of 3: a lesson to go. 4-day streak.'&&[a,c,d].every(x=>!x.cut&&x.fs>=12),P+w+': TC-HM24l the coach: '+[a,c,d].map(x=>x?'"'+x.t+'"':'not read').join(', '),{a,c,d});}catch(e){fail(w,e);}await errs(w);}

  // ── midnight ──
  if(can('midnight')){const w='Midnight';await open('midnight',{ct_mymistakes:MISTAKES},async(x)=>x.ctx.addInitScript(CLOCK));
    try{await at(([d])=>{window.__to(23,50,0);localStorage.setItem('ct_daily',JSON.stringify({date:d,count:1,streak:4}));},[day(-1)]);await b.open();await b.tile('Review');await b.settle(700);await b.tapText(/find the move you missed/,{wait:1200});await b.settle(700);
      const l=[];for(let i=0;i<3;i++){await ans(l,'wrong',['b2','b4'],WRONG);await next();}const s0=await store();await at(()=>window.__to(0,5,1));for(let i=0;i<2;i++){await ans(l,'wrong',['b2','b4'],WRONG);await next();}const s1=await store();
      L.say(l.length===5&&l.every(x=>x.ok)&&s0.n.mistake===3&&s0.day===day(0)&&s1.n.mistake===2&&s1.day===day(1)&&s1.p===0&&!s1.keys.length&&s1.streak===WAS&&s1.date===day(-1),P+w+': TC-HM24m three cards at ten to twelve and two at five past are no day: the new day has two',{l,s0,s1});
      for(let i=0;i<3;i++){await ans(l,'wrong',['b2','b4'],WRONG);if(i<2)await next();}const s2=await store(),h=await home();
      L.say(l.length===8&&l.every(x=>x.ok)&&s2.p===1&&s2.day===day(1)&&s2.date===day(1)&&s2.streak===1&&!!h&&h.n===1&&h.streak===1,P+w+': TC-HM24m three more, in the app nobody closed, are the new day\'s five: '+tell(h)+' (the day before had none, so the streak begins again)',{s2,h});}catch(e){fail(w,e);}await errs(w);}

  // ── two tabs ──
  if(can('tabs')){const w='Two tabs';await open('tabs',{ct_mymistakes:MISTAKES});
    try{const A=b.page,url=A.url(),B=await b.ctx.newPage();const bad=[];B.on('pageerror',e=>bad.push(String(e.message||e)));await B.goto(url,{waitUntil:'domcontentloaded'});await B.waitForSelector('[data-ct="home-today"]',{timeout:25000});await B.waitForTimeout(900);
      const enter=async()=>{await b.home();await b.tile('Review');await b.settle(700);await b.tapText(/find the move you missed/,{wait:1200});await b.settle(700);},MEN=MIST.map(f=>menOf(f)),which=async()=>MEN.indexOf((await bub()).men),had=new Set();
      const l=[];await A.bringToFront();await enter();for(let i=0;i<3;i++){had.add(await which());await ans(l,'wrong',['b2','b4'],WRONG);await next();}const s0=await store();
      // the other tab: the same taps on its own page
      const keep=b.page,o={board:b.board};const tapB=async(sq,bd)=>{const f='abcdefgh'.indexOf(sq[0]),r=+sq[1];await B.mouse.click(bd.x+(f+0.5)*bd.sq,bd.y+(8-r+0.5)*bd.sq);await B.waitForTimeout(140);};
      await B.bringToFront();const press=async(re)=>{const q=await B.evaluate((s)=>{const re=new RegExp(s),e=[...document.querySelectorAll('button,div')].filter(x=>re.test((x.innerText||'').replace(/\s+/g,' ').trim())&&x.getBoundingClientRect().width>1).sort((a,b)=>a.innerText.length-b.innerText.length)[0];if(!e)return null;e.scrollIntoView({block:'center'});const r=e.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2};},re);if(!q)throw new Error('the other tab has no '+re);await B.mouse.click(q.x,q.y);await B.waitForTimeout(1100);};
      const homeB0=await B.evaluate(HOME);await press('^Review$');await press('find the move you missed');await B.waitForTimeout(500);
      const bdB=()=>B.evaluate(()=>{const e=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')&&d.getBoundingClientRect().width>40).sort((a,b)=>b.getBoundingClientRect().width-a.getBoundingClientRect().width)[0],r=e.getBoundingClientRect();return {x:r.left,y:r.top,sq:r.width/8};});
      let n=0;for(let i=0;i<9&&n<2;i++){const k=MEN.indexOf((await B.evaluate(BUB)).men);if(k>=0&&!had.has(k)){had.add(k);const bd=await bdB();await tapB('b2',bd);await tapB('b4',bd);for(let t=0;t<60;t++){if(/^\u2717/.test((await B.evaluate(BUB)).msg))break;await B.waitForTimeout(120);}n++;}
        if(n<2){await B.waitForTimeout(480);await B.locator('[data-ct="drill-next"]').last().click();await B.waitForTimeout(600);}}
      const s1=await B.evaluate(STORE);await A.bringToFront();const h=await home();
      L.say(l.length===3&&l.every(x=>x.ok)&&s0.n.mistake===3&&!!homeB0&&homeB0.n===0&&n===2&&had.size===5&&s1.p===1&&J(s1.keys)==='["drill:mistake"]'&&done(h),P+w+': TC-HM24n three cards in one tab and two others in the second are five: the first tab\'s Home says '+tell(h),{s0,s1,h,had:[...had],bad});
      L.say(!bad.length,P+w+': TC-HM24u zero app errors in the second tab',bad.slice(0,2));await B.close();}catch(e){fail(w,e);}await errs(w);}

  // ── a second phone: what the first one did today comes with the account (the account stands in the page, as in gate 500) ──
  if(can('phones')){const w='Two phones';await open('phones',{ct_mymistakes:MISTAKES});
    try{await b.tile('Review');await b.settle(700);await b.tapText(/find the move you missed/,{wait:1200});await b.settle(700);const l=[];for(let i=0;i<2;i++){await ans(l,'wrong',['b2','b4'],WRONG);if(i<1)await next();}const s0=await store(),mine=await at(()=>Object.keys((JSON.parse(localStorage.getItem('ct_daily3')).cards||{}).mistake||{}));await b.home();
      const his={date:day(0),lesson:0,puz:1,ids:{'drill:wins':1},cards:{mistake:{'card one':1,'card two':1,'card three':1}}};
      await at(([his,rec])=>{const C=window.CTCloud;window.__saved=[];const doc={ctProgress:{ct_daily3:JSON.stringify(his),ct_daily:JSON.stringify(rec),ct_syncmeta:JSON.stringify({t:{ct_daily3:Date.now()-60000,ct_daily:Date.now()-60000},s:{}})}};C._load=()=>Promise.resolve(JSON.parse(JSON.stringify(doc)));C._save=(d)=>{window.__saved.push(JSON.parse(JSON.stringify(d)));if(d.ctProgress)Object.assign(doc.ctProgress,JSON.parse(JSON.stringify(d.ctProgress)));return Promise.resolve();};C.signOut=()=>{C._emit(null);return Promise.resolve();};C._emit({uid:'gate-623',name:'Gate',email:'gate@example.test',photo:null});},[his,{date:day(0),count:1,streak:WAS+1}]);
      let s1=null;for(let i=0;i<24;i++){await b.settle(500);s1=await store();if(s1.keys.length===2)break;}const h=await home();await b.settle(5200);
      const up=await at(()=>{for(let i=(window.__saved||[]).length-1;i>=0;i--){const p=window.__saved[i].ctProgress;if(p&&p.ct_daily3)return {d3:JSON.parse(p.ct_daily3),d:JSON.parse(p.ct_daily||'null')};}return null;});
      L.say(l.every(x=>x.ok)&&s0.n.mistake===2&&s0.p===0&&!!s1&&s1.p===2&&J(s1.keys)==='["drill:mistake","drill:wins"]'&&s1.streak===WAS+1&&!!h&&h.n===2&&h.streak===WAS+1,P+w+': TC-HM24o the other phone\'s three cards and this one\'s two are five, and its win is there too: '+tell(h),{s0,s1,h,mine});
      L.say(!!up&&up.d3.puz===2&&!!up.d3.ids['drill:mistake']&&!!up.d3.ids['drill:wins']&&!!up.d&&up.d.date===day(0),P+w+': TC-HM24o and what goes up to the account holds both: '+(up?J(up.d3.ids):'nothing was saved'),up);}catch(e){fail(w,e);}await errs(w);}
 });
 await ST.all();
},'623-the-drills-and-the-new-trainings-count-for-the-day');

/* the player of gate 567: his forty games of September with their stored reviews, read by the app's own reader, and the made positions of the fixture. cards: the first spot's eight, in the order they are dealt,
   each with the board before each of his moves (pos) */
async function spotPlayer(){const c={window:{}};vm.runInNewContext(fs.readFileSync(path.join(ROOT,'lessons.js'),'utf8'),c);const OPEN=c.window.CTLESSONS.OPENINGS;
  const D=JSON.parse(fs.readFileSync(path.join(ROOT,'gates/fixtures/kunal/kunal-40-evals.json'),'utf8')).games,byGi={};for(const u of Object.keys(D))byGi[D[u].gi]=D[u].entry;
  const t=fs.readFileSync(path.join(ROOT,'gates/fixtures/kunal/kunal-40.pgn'),'utf8').split(/\n\n(?=\[Event )/).filter(s=>s.trim()),tag=(p,k)=>(new RegExp('\\['+k+' "([^"]*)"').exec(p)||[])[1]||'';
  const mine=t.map((p,i)=>{const side=tag(p,'White').toLowerCase()==='kunal2023'?'w':'b',R=tag(p,'Result');return E.gamesRow({pgn:p,date:Date.UTC(2026,8,1)+i*6e7},'k'+i,side,R==='1/2-1/2'?'draw':(R==='1-0')===(side==='w')?'win':'loss',OPEN);}),reads={};
  for(let i=0;i<mine.length;i++){const e=byGi[i];reads['k'+i]=await E.spotRead(mine[i],true,async(f,j)=>({cp:e.evW[j],best:e.bU[j]||null}));}
  const FX=JSON.parse(fs.readFileSync(path.join(ROOT,'gates/fixtures/567-spot-cards.json'),'utf8')),games=t.map((p,i)=>{const R=tag(p,'Result');return {src:'cc',acct:'kunal2023',pgn:p,white:tag(p,'White'),black:tag(p,'Black'),wr:R==='1/2-1/2'?'agreed':R==='1-0'?'win':'resigned',tc:'rapid',date:mine[i].at};});
  const key=(i)=>'cc:'+games[i].date+':'+games[i].white+':'+games[i].black,no=(k)=>+String(k).replace(/\D/g,''),kept={},cards={};mine.forEach((r,i)=>{kept[key(i)]=reads[r.k];});
  for(const f of FX.none)cards[f]=0;for(const f of Object.keys(FX.poor))cards[f]=FX.poor[f];for(const x of FX.cards)cards[x.fen]=Object.assign({},x,{at:x.at.map(([k,i])=>[key(no(k)),i,mine[no(k)].at])});
  const F=E.spotFind(mine,reads,OPEN),s=F.spots[0],S=new Set(E.spotDeal(s.rows,reads,OPEN,null,s).map(p=>p.fen));
  const first=FX.cards.filter(x=>S.has(x.fen)).map(x=>{let g=E.fromFEN(E.spotFen(x.fen));const pos=[];x.sol.forEach((san,i)=>{pos.push(E.toFEN(g));g=E.makeMove(g,E.findMoveBySAN(g,san));if(x.reply[i])g=E.makeMove(g,E.findMoveBySAN(g,x.reply[i]));});return Object.assign({},x,{pos});});
  const store=Object.assign({ct_acctask_swept:'1',ct_accts:['cc:kunal2023'],ct_ccuser:'kunal2023',ct_acctgames:{'cc:kunal2023':games},ct_pool:'3',ct_bril_reset_v1:'1',ct_spots:{v:1,g:kept,c:cards,p:{},w:Object.fromEntries(games.map((x,i)=>[key(i),{n:1,h:0,o:0,e:0}])),t:Object.fromEntries(games.map((x,i)=>[key(i),0]))}},KEPT);
  return {store,cards:first,name:s.name};}
