'use strict';
// GEOMETRY [HM13, batch 18 B11]: the job is about small phones held sideways, so it is read at the smallest (w568h320), at a middle one (w667h375) and on his own
// phone sideways (812x375 with its real insets, 47 at each side and 21 at the foot). Upright, his phone (kunal761, R19) and the small one (se) must be as they were.
// THE ENGINE BRANCH, STATED: no launch names ct_pool and nothing here asks an engine anything.
// gates/regress/487-welcome-and-home-fit-small-phones-sideways.js - THE WELCOME AND HOME FIT A SMALL PHONE HELD SIDEWAYS. TC-HM13-01..04.
//
// WHY [HM13, batch 18; jobs/first-open-and-home-fit-sideways-2026-12-23, his answer B on question 267, 23 Dec 2026; the audit's A1-07 and A1-17]: on 568x320 the
// welcome's Skip for now ran from 304 to 348 and its title started 28 points above the screen, with nothing to scroll; on his phone sideways Skip stood in the
// strip at the foot where the home bar is. On 568x320 Home's Discover caption read "Openings & endga..." (it needs 122 points and had 120) and the icons were 52
// to 59 wide in squares of 58. The welcome's own gate (341) reads upright phones only.
//
// THE LINES
//  TC-HM13-01  THE WELCOME SIDEWAYS: the title, the question and all four buttons are whole and on the screen, clear of the strip at the foot, each button 44 or more
//              tall and what is under the finger, no words cut, and nothing scrolls; Skip for now closes it.
//  TC-HM13-02  upright it is as it was: the title, the question, the three levels, then Skip for now under them, all on the screen.
//  TC-HM13-03  HOME AT 568x320, for a new and a returning player, with and without a game in progress: the four captions are whole, in the words they had, each icon
//              is inside its square, and Home does not scroll. AND THE COACH HAS A DOOR THERE [#557, B11, 23 Dec 2026]: this Home has no room for the coach line (it
//              made the room for the captions), and the line was the only way to the coach's page; the Coach button stands in the foot row, 44 tall, on the screen,
//              under the finger, its word 12 points or more.
//  TC-HM13-04  the same captions and icons at 667x375 and on his phone sideways.
//
// THE ELEMENTS are found by their words, or by hooks older than this job (tile-ic-*, tile-sub-*).
// CONTROL-RECORD: 7c7b51e7 2026-12-23 total=47 red=7 scope=trial:86bd11ba2584 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/first-open-and-home-fit-sideways-2026-12-23.json, break the-welcome-keeps-its-upright-column: the tree before: held sideways the welcome is the upright column, taller than the screen, so its title and Skip for now run off it - red: TC-HM13-01; the real code (bundle 18521767a4c2) 47 of 47 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-23 total=47 red=6 scope=trial:96a95cbd9f80 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/first-open-and-home-fit-sideways-2026-12-23.json, break the-icons-at-the-upright-size: the icons are drawn for the upright 80 point square in the 58 point one - red: TC-HM13-03, TC-HM13-04; the real code (bundle 18521767a4c2) 47 of 47 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-23 total=47 red=4 scope=trial:6f526383833f how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/first-open-and-home-fit-sideways-2026-12-23.json, break the-captions-lose-their-room: the wide gaps between the tiles come back and 'Openings & endgames' is cut again - red: TC-HM13-03; the real code (bundle 18521767a4c2) 47 of 47 in the same run
const L=require('../lib');
const K=require('../drive/kept');
const ONLY=(process.env.CT_G487_ONLY||'').split(',').filter(Boolean);const runs=(x)=>!ONLY.length||ONLY.includes(x);
const shot=async(b,n)=>{if(process.env.CT_SHOTDIR)await b.page.screenshot({path:process.env.CT_SHOTDIR+'/'+n+'.png'});};
const HIS={geo:'w812h375',realInsets:'0,21,47,47'},HISN='812x375 with his insets';   // his phone held sideways: 47 at each side, 21 at the foot
const SIDE=[['w568h320',{geo:'w568h320'},0],['w667h375',{geo:'w667h375'},0],[HISN,HIS,21]];

const welcome=(b)=>b.page.evaluate(()=>{const w=[...document.querySelectorAll('[role="dialog"]')].find(e=>e.getAttribute('aria-label')==='Welcome'&&e.getBoundingClientRect().height>0);if(!w)return null;
  const R=(e)=>{const r=e.getBoundingClientRect();return {x:Math.round(r.left*10)/10,y:Math.round(r.top*10)/10,w:Math.round(r.width*10)/10,h:Math.round(r.height*10)/10,r:Math.round(r.right*10)/10,b:Math.round(r.bottom*10)/10};};
  const leaf=[...w.querySelectorAll('div,span')].filter(e=>e.children.length===0&&(e.innerText||'').trim());const say=(re)=>leaf.find(e=>re.test((e.innerText||'').trim()));
  const bs=[...w.querySelectorAll('button')].map(e=>{const r=R(e);const h=document.elementFromPoint(r.x+r.w/2,r.y+r.h/2);return Object.assign({t:(e.innerText||'').replace(/\s+/g,' ').trim(),hit:!!h&&(h===e||e.contains(h))},r);});
  const ti=say(/^Welcome!$/),q=say(/^How well do you play\?/);const cut=leaf.filter(e=>e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+2).filter(e=>getComputedStyle(e).display!=='inline').map(e=>(e.innerText||'').slice(0,30));
  return {title:ti?R(ti):null,q:q?R(q):null,bs,cut,scroll:[w,...w.querySelectorAll('*')].some(e=>e.scrollHeight>e.clientHeight+1&&/auto|scroll/.test(getComputedStyle(e).overflowY)),vw:innerWidth,vh:innerHeight};});
const WANT=[/New to chess/,/I play sometimes/,/I.m a strong player/,/^Skip for now$/];
const inside=(r,m,foot)=>!!r&&r.x>=-0.5&&r.y>=-0.5&&r.r<=m.vw+0.5&&r.b<=m.vh-foot+0.5;

async function theWelcome(){
  for(const [n,o,foot] of SIDE){
    const T='TC-HM13-01 '+n+' ';const b=await L.launch(Object.assign({name:'hm13-welcome',welcome:true},o));await b.open();await b.settle(500);
    try{
      const m=await welcome(b);await shot(b,'hm13-welcome-'+n.replace(/ .*/,''));const f=WANT.map(re=>m&&m.bs.find(x=>re.test(x.t)));
      L.say(!!m&&!!m.title&&!!m.q&&f.every(Boolean)&&m.bs.length===4,T+'DENOMINATOR the welcome is up with its title, its question, three levels and Skip for now',{m:m&&{t:m.title,bs:m.bs.map(x=>x.t.slice(0,24))}});
      L.say(!!m&&inside(m.title,m,foot)&&inside(m.q,m,foot)&&m.cut.length===0,T+'the title and the question are whole and on the screen',m&&{title:m.title,q:m.q,cut:m.cut});
      L.say(!!m&&f.every(x=>x&&inside(x,m,foot)&&x.h>=43.5&&x.hit),T+'all four buttons are whole, on the screen'+(foot?', clear of the '+foot+' point strip at its foot':'')+', 44 or more tall and under the finger ('+f.map(x=>x?Math.round(x.y)+'..'+Math.round(x.b):'-').join(', ')+' of '+(m&&m.vh)+')',f);
      L.say(!!m&&!m.scroll,T+'and nothing on it scrolls');
      if(f[3]){await b.page.mouse.click(f[3].x+f[3].w/2,f[3].y+f[3].h/2);await b.settle(500);}
      const gone=await welcome(b),rec=await b.page.evaluate(()=>localStorage.getItem('ct_welcome'));L.say(!gone&&rec==='skip',T+'Skip for now closes it',{gone:!!gone,rec});
    }catch(e){L.say(false,T+'the arm stopped: '+String(e&&e.message||e).slice(0,220));}
    L.say(b.errs.length===0,T+'zero app errors',b.errs.slice(0,3));await b.close();
  }
  for(const geo of ['kunal761','se']){
    const T='TC-HM13-02 '+geo+' ';const b=await L.launch({geo,name:'hm13-up',welcome:true});await b.open();await b.settle(500);
    try{const m=await welcome(b);const f=WANT.map(re=>m&&m.bs.find(x=>re.test(x.t)));const ys=m&&m.title&&m.q&&f.every(Boolean)?[m.title.y,m.q.y,...f.map(x=>x.y)]:[];
      L.say(ys.length===6&&ys.every((y,i)=>!i||y>ys[i-1])&&f.every(x=>inside(x,m,0)&&x.h>=43.5)&&f.slice(0,3).every(x=>x.h>=63.5),T+'upright the welcome is as it was: title, question, three levels, then Skip for now, all on the screen ('+ys.map(Math.round).join(', ')+')',{ys,f});
    }catch(e){L.say(false,T+'the arm stopped: '+String(e&&e.message||e).slice(0,220));}
    await b.close();
  }
}

// Home's four tiles: the caption whole or cut, the icon and its square
const tiles=(b)=>b.page.evaluate(()=>{const col=document.querySelector('[data-ct="home-col"]'),sc=document.querySelector('[data-ct="home-scroller"]');if(!col||!sc)return null;const t=[];
  for(const k of ['learn','puzzle','analyze','play']){const s=document.querySelector('[data-ct="tile-sub-'+k+'"]'),i=document.querySelector('[data-ct="tile-ic-'+k+'"]');if(!s||!i)continue;const q=i.parentElement.getBoundingClientRect(),r=i.getBoundingClientRect();
    t.push({k,words:(s.innerText||'').trim(),need:s.scrollWidth,has:s.clientWidth,pt:parseFloat(getComputedStyle(s).fontSize),icon:Math.round(r.width*10)/10,iconH:Math.round(r.height*10)/10,square:Math.round(q.width*10)/10,in:r.left>=q.left-0.5&&r.right<=q.right+0.5&&r.top>=q.top-0.5&&r.bottom<=q.bottom+0.5});}
  const low=Math.max(...[...col.querySelectorAll('button')].map(x=>x.getBoundingClientRect()).filter(r=>r.height>0).map(r=>r.bottom));
  return {t,sh:sc.scrollHeight,ch:sc.clientHeight,low:Math.round(low*10)/10,vh:innerHeight,game:!!document.querySelector('[data-ct="home-kept"]'),fresh:/New here\?/i.test(col.innerText||''),today:/Today \d of 3/.test(col.innerText||'')};});
const WORDS={learn:/^(Openings & endgames|Openings, tactics, endgames)$/,puzzle:/^(890 puzzles, easy to hard|890 puzzles)$/,analyze:/^(Learn from your own games|Review your games)$/,play:/^Computer or a friend$/};
const GAME={v:1,id:'g487',at:1,opp:'computer',pc:'w',elo:500,bot:'pip',tc:{label:'5 min',init:300,inc:0},clk:{w:272000,b:281000,run:true},start:null,began:true,mv:['e2e4','e7e5'],fen:'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq e6 0 1'};
function captions(T,m){
  L.say(!!m&&m.t.length===4&&m.today,T+'DENOMINATOR Home is up with its four tiles and the streak card',{n:m&&m.t.length,today:m&&m.today});
  L.say(!!m&&m.t.every(x=>WORDS[x.k].test(x.words)&&x.need<=x.has&&x.pt>=12),T+'every caption is whole, in the words it had, 12 points or more ('+(m?m.t.map(x=>x.words+' '+x.need+' in '+x.has).join('; '):'')+')',m&&m.t);
  L.say(!!m&&m.t.every(x=>x.in&&x.icon<=x.square-4),T+'every icon is inside its square with room round it ('+(m?m.t.map(x=>x.icon+' in '+x.square).join(', '):'')+')',m&&m.t);
}
async function home(){
  for(const [who,store] of [['a new player',{}],['a returning player',{ct_demodone:'1'}]])for(const game of [false,true]){
    const T='TC-HM13-03 w568h320 '+who+(game?' with a game in progress':'')+': ';const b=await L.launch({geo:'w568h320',name:'hm13-home',dev:false,store:Object.assign({},store,game?{[K.KEY]:GAME}:{})});await b.open();await b.settle(900);
    try{const m=await tiles(b);await shot(b,'hm13-home-568x320-'+(who==='a new player'?'new':'returning')+(game?'-game':''));captions(T,m);
      L.say(!!m&&m.game===game&&m.sh<=m.ch+1&&m.low<=m.vh+0.5,T+'Home does not scroll ('+(m&&m.sh)+' in '+(m&&m.ch)+')',m&&{sh:m.sh,ch:m.ch,low:m.low,game:m.game,fresh:m.fresh});
      const cd=await require('../drive/home').coachDoor(b);
      L.say(!!cd&&cd.button&&!cd.line&&cd.hit&&cd.h>=43.5&&cd.pt>=12&&!cd.cut&&cd.x>=-0.5&&cd.y>=-0.5&&cd.x+cd.w<=cd.vw+0.5&&cd.y+cd.h<=cd.vh+0.5,T+'the coach is one tap away: no coach line on this Home, and the Coach button stands in the foot row, 44 tall, its word 12 points or more, on the screen and under the finger',cd);
    }catch(e){L.say(false,T+'the arm stopped: '+String(e&&e.message||e).slice(0,220));}
    L.say(b.errs.length===0,T+'zero app errors',b.errs.slice(0,3));await b.close();
  }
  for(const [n,o] of [['w667h375',{geo:'w667h375'}],[HISN,HIS]]){
    const T='TC-HM13-04 '+n+' ';const b=await L.launch(Object.assign({name:'hm13-home2',dev:false},o));await b.open();await b.settle(900);
    try{const m=await tiles(b);await shot(b,'hm13-home-'+n.replace(/ .*/,''));captions(T,m);}catch(e){L.say(false,T+'the arm stopped: '+String(e&&e.message||e).slice(0,220));}
    await b.close();
  }
}

L.run(async()=>{
  if(runs('welcome'))await theWelcome();
  if(runs('home'))await home();
},'487-welcome-and-home-fit-small-phones-sideways');
