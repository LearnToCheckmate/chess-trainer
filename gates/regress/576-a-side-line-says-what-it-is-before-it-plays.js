'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: every launch passes ct_pool '3'; a lesson's card, its sheet and its demo use no engine number here.
// gates/regress/576-a-side-line-says-what-it-is-before-it-plays.js - LS37. TC-LS37a..m. THE FIRST TIME A SIDE LINE IS OPENED ITS FIRST CARD COMES UP - ITS NAME, ITS INTRODUCTION, ITS
// PLAN AND THE BUTTON - AND THE DEMO WAITS BEHIND IT; IT COMES ONCE; AFTER THAT THE MORE SHEET HAS THE INTRODUCTION; THE CARD NEVER COVERS THE TOP ROW. Read over all 49, on the screen.
//
// WHY [batch 18 #557, seat B5; jobs/side-lines-show-their-introduction-2026-12-23; US-R391]. The second app audit (23 Dec 2026, B2-18): all 49 side lines have an introduction in the lesson
// file and a phone held upright never showed one: a line started to play the moment it was picked, and the More sheet had its plan only. And the heading over the lines asked "How does
// White reply?" in all 25 lessons, which was true of 8: in the other 17 at least one line is Black's choice. "Other ways this can go" is true of all.
//
// HOW IT READS. lessons.js is read in Node for what there is to say. On the screen each of the 25 lessons is opened from its group's list, each of its other lines is picked in the More
// sheet, and what is read is the panel that holds the button "Watch the moves" (it read "Got it, play" until HM21) - found by that button and by the words in it, not by a hook this job added, so on a build without the card the
// reading is "no card came" and nothing else. The first picks of a size are real presses; the rest press the app's own buttons from inside the page.
//   TC-LS37a (node) DENOMINATOR: 49 side lines in 25 lessons, each with a name, an introduction and a plan of its own.
//   TC-LS37b the first time each is picked its card comes up, with the lesson's name and the line's, its introduction and its plan, word for word, and the button.
//   TC-LS37c the card is on the screen and clear of the lesson's top row; its button is 44 tall and under the finger as the card comes up; what does not fit scrolls as one, to its last line
//            over the button; no words are under 12 points, cut in a box of their own or out at the side.
//   TC-LS37d the demo waits behind the card (the move on the board does not change) and plays when the button is pressed.
//   TC-LS37e the second time no card comes, and the More sheet has the introduction, word for word.
//   TC-LS37f the sheet's heading over the lines is "Other ways this can go", and "How does White reply" is nowhere.
//   TC-LS37g after a reload, still no card; a phone that will not keep it shows a line's card once in the sitting.
//   TC-LS37h the lesson's own first card is as it was: its own words, in the middle of the screen, on a first visit; a line that shows what goes wrong opens no card.
//   TC-LS37i come back to a side line whose card he has not seen (its place was kept by an older build): the card comes once, over the place he left.
//   TC-LS37k ROOM FOR ONE MORE LINE under the button. RE-KEYED at LS39 (batch 18 B9, jobs/read-chess-notation-explains-three-more-signs-2026-12-23), which put the line there, "New to these codes? Two minutes
//            here", on every card with a move code on it until the notation page has been opened once: it read the 56 points to spare; now it reads that the line is on the cards and that the tallest of
//            them, line and all, still needs no scrolling at his phone's size.
//   TC-LS37m zero app errors.
// SITUATIONS (the first words of every line): '375x761+51,31' his phone in the Home Screen app (L.HOME_SCREEN_APP) and '812x375 sideways' the same phone held sideways with its real insets,
// both over all 49; '320x568', '568x320 sideways', '820x1180' (a tablet upright) and '1280x800' (a computer window) over the four with the most to say.
// CT_G576_GEOS=<app,side,se,ses,pad,win> narrows the sizes and CT_G576_N=<n> reads the n with the most to say at every size (a scoped run: the line of TC-LS37b that counts all 49 is not
// credited then, and says so). CT_SHOTS=<dir> writes pictures.
// KNOW ITS LIMIT: headless Chromium's font, not his phone's, so a card's height here is this machine's. The coach's Run onto a side line is gate 525's.
// NO CONTROL HAS RUN YET (24 Dec 2026): its four breaks are in gates/pairs/jobs/side-lines-show-their-introduction-2026-12-23.json.
// CONTROL-RECORD: 0b642105 2026-12-25 total=16 red=6 scope=env:CT_G576_GEOS=app,CT_G576_N=1,trial:04abbbd1890c how=#557 QA49 (batch 18, B17), one narrowed run in the browser: gates/pairs/jobs/side-lines-show-their-introduction-2026-12-23.json, break a-side-line-plays-at-once: the tree before: a side line starts to play the moment it is picked, and nothing says what it is - red: TC-LS37b, TC-LS37c, TC-LS37d, TC-LS37k, TC-LS37g, TC-LS37i; each of them passes on the code as it stands (51 of 51 in the checks' own run, k5)
const L=require('../lib');const D=require('../drive/lesson');const path=require('path');
const SIZES={app:{label:'375x761+51,31',all:true,go:(name,st)=>L.launch(L.geoOpts(Object.assign({},L.HOME_SCREEN_APP,{name,store:Object.assign({},L.HOME_SCREEN_APP.store,{ct_pool:'3'},st||{})})))},
  side:{label:'812x375 sideways',all:true,go:(name,st)=>L.launch({geo:'w812h375',realInsets:'0,21,47,47',name,store:Object.assign({ct_pool:'3'},st||{})})},
  se:{label:'320x568',go:(name,st)=>L.launch({geo:'se',name,store:Object.assign({ct_pool:'3'},st||{})})},
  ses:{label:'568x320 sideways',go:(name,st)=>L.launch({geo:'w568h320',name,store:Object.assign({ct_pool:'3'},st||{})})},
  pad:{label:'820x1180',go:(name,st)=>L.launch({geo:'w820h1180',name,store:Object.assign({ct_pool:'3'},st||{})})},
  win:{label:'1280x800',go:(name,st)=>L.launch({geo:'w1280h800',name,store:Object.assign({ct_pool:'3'},st||{})})}};
const GEOS=(process.env.CT_G576_GEOS||Object.keys(SIZES).join(',')).split(',').filter(k=>SIZES[k]);const ONLYN=parseInt(process.env.CT_G576_N||'0')||0;
const norm=s=>String(s==null?'':s).replace(/\s+/g,' ').trim();const ex=(a,n)=>a.slice(0,n==null?3:n);const esc=(s)=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
// ── what there is to say: every side line of lessons.js
const LIB=(()=>{const had=global.window;global.window={};const f=path.resolve(process.env.CT_LESSONS||path.join(__dirname,'../../lessons.js'));delete require.cache[require.resolve(f)];require(f);const C=global.window.CTLESSONS;if(had===undefined)delete global.window;else global.window=had;
  return ['OPENINGS','ENDGAMES','MORE'].flatMap(k=>C[k]||[]);})();
const groupOf=(cat)=>/gambit/i.test(cat)?'Gambits':/endgame/i.test(cat)?'Endgames':'Openings';   /* chess.jsx groupOf */
const SIDE=LIB.flatMap(o=>(o.vars||[]).map((v,k)=>({o:o.name,group:groupOf(o.cat||''),k,n:o.vars.length,v:v.name,title:o.name+': '+v.name,idea:norm(v.idea),plan:norm(v.plans)})));
const CODE=/\b[a-h][1-8]\b|\b[KQRBN][a-h]?[1-8]?x?[a-h][1-8]|\b[a-h]x[a-h][1-8]|\bO-O\b/;   // a square, a move or castling on a card (LS39: such a card has the line under its button)
const MOST=[...SIDE].sort((a,b)=>(b.title.length+b.idea.length+b.plan.length)-(a.title.length+a.idea.length+a.plan.length));

// ── the page's side: the card that holds the button, the sheet, and the app's own buttons
const SETUP=()=>{const r1=v=>Math.round(v*10)/10;const norm=s=>String(s==null?'':s).replace(/\s+/g,' ').trim();const sleep=ms=>new Promise(r=>setTimeout(r,ms));
  const vis=e=>{if(!e)return false;const r=e.getBoundingClientRect();return r.width>1&&r.height>1;};const box=e=>{if(!e)return null;const r=e.getBoundingClientRect();return [r1(r.left),r1(r.top),r1(r.right),r1(r.bottom)];};
  const named=(name)=>[...document.querySelectorAll('button')].find(e=>e.getAttribute('aria-label')===name&&vis(e))||null;const q=k=>[...document.querySelectorAll('[data-ct="'+k+'"]')].find(vis)||null;
  const got=()=>[...document.querySelectorAll('button')].find(e=>norm(e.innerText)==='Watch the moves'&&vis(e))||null;
  const hits=(e)=>{const r=e.getBoundingClientRect();const x=r.left+r.width/2,y=r.top+r.height/2;if(x<0||y<0||x>=innerWidth||y>=innerHeight)return false;const h=document.elementFromPoint(x,y);return !!h&&(h===e||e.contains(h));};
  /* the card: the panel round the button, its words in the order they stand, where it stands and what is cut */
  const read=()=>{const b=got();if(!b)return null;const c=b.parentElement,cr=c.getBoundingClientRect(),cs=getComputedStyle(c),top=q('lesson-top'),tr=top&&top.getBoundingClientRect();
    const words=norm(c.innerText);const small=[],out=[];let fs=99;const tw=document.createTreeWalker(c,NodeFilter.SHOW_TEXT);let n;
    while((n=tw.nextNode())){if(!/\S/.test(n.data))continue;const p=n.parentElement;const f=parseFloat(getComputedStyle(p).fontSize);fs=Math.min(fs,f);if(f<12)small.push(n.data.trim().slice(0,30));
      const rg=document.createRange();rg.selectNodeContents(n);for(const x of rg.getClientRects())if(x.width>0.5&&(x.right>cr.right+0.5||x.left<cr.left-0.5))out.push(n.data.trim().slice(0,30));}
    const over=tr?Math.max(0,Math.min(cr.right,tr.right)-Math.max(cr.left,tr.left))*Math.max(0,Math.min(cr.bottom,tr.bottom)-Math.max(cr.top,tr.top)):0;
    const scr=[...c.children].filter(e=>e.scrollHeight>e.clientHeight+1&&/auto|scroll/.test(getComputedStyle(e).overflowY)).map(e=>e.scrollHeight-e.clientHeight);
    const fits=cr.left>=-0.5&&cr.top>=-0.5&&cr.right<=innerWidth+0.5&&cr.bottom<=innerHeight+0.5;const hit=hits(b);const br=b.getBoundingClientRect();const inNow=br.bottom<=cr.bottom+0.5&&br.top>=cr.top-0.5;
    /* a card that scrolls: at its end the words over the button are all over it, and the button is still under the finger */
    let end=true;if(c.scrollHeight>c.clientHeight+1){const s=c.scrollTop;c.scrollTop=c.scrollHeight;const kids=[...c.children],last=kids[kids.indexOf(b)-1];end=!!last&&last.getBoundingClientRect().bottom<=b.getBoundingClientRect().top+0.5&&hits(b);c.scrollTop=s;}
    /* what the card would need with nothing scrolling inside it, and the room it may take (its own cap) */
    const need=r1(cr.height+(c.scrollHeight-c.clientHeight)),cap=parseFloat(cs.maxHeight);
    return {words,box:box(c),h:r1(cr.height),need,cap:isFinite(cap)?r1(cap):null,top:box(top),over:r1(over),btn:[r1(br.width),r1(br.height)],hit,inNow,end,fs,small,out,scr,scroll:c.scrollHeight-c.clientHeight,vh:innerHeight,vw:innerWidth,related:/Related lessons/.test(words),codes:/New to these codes\?/.test(words)};};
  const shut=async()=>{const b=got();if(!b)return false;b.click();await sleep(50);return !got();};
  const ply=()=>{const t=[...document.querySelectorAll('[data-ct="lesson-moves-line"],[data-ct="lesson-note"],[data-ct="lesson-bubble-move"],[data-ct="lesson-note-line"]')].filter(vis).map(e=>norm(e.innerText)).join(' | ');const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')&&vis(d)).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];
    const men=g?[...g.children].slice(0,64).map((k,i)=>{const im=k.querySelector('img');return im?i+':'+(im.getAttribute('src')||'').slice(-24):'';}).filter(Boolean).join(' '):'';return t+' # '+men;};
  const icon=()=>{const p=named('Play or pause');const ic=p&&p.querySelector('[data-icon]');return ic?ic.getAttribute('data-icon'):null;};
  const pause=async()=>{for(let i=0;i<20;i++){if(icon()!=='line-pause')return;const p=named('Play or pause');if(!p)return;p.click();await sleep(30);}};
  const title=()=>{const e=q('lesson-name');return e?norm(e.getAttribute('title')||e.innerText):null;};
  const backdrop=(e)=>{let p=e;while(p&&getComputedStyle(p).position!=='fixed')p=p.parentElement;return p;};
  const openSheet=async()=>{if(q('lesson-sheet-nav'))return true;const m=named('More for this lesson');if(!m)return false;m.click();await sleep(50);return !!q('lesson-sheet-nav');};
  const closeSheet=async()=>{const n=q('lesson-sheet-nav');if(!n)return true;const b=backdrop(n);if(b)b.click();await sleep(50);return !q('lesson-sheet-nav');};
  /* the box of the other lines in the sheet: its buttons, and all it says */
  const lines=()=>{const b=q('lesson-sheet-lines');return b?{btns:[...b.querySelectorAll('button')].filter(vis),says:norm(b.innerText)}:null;};
  /* one side line, twice: picked, its card read and shut, its introduction looked up in the sheet, picked again */
  const line=async(k)=>{if(!(await openSheet()))return {err:'no More sheet'};const a=lines();if(!a||!a.btns[k])return {err:'line '+k+' is not in the sheet ('+(a?a.btns.length:'no box')+')'};const name=norm(a.btns[k].innerText),head=a.says;
    a.btns[k].click();await sleep(90);const card=read(),t=title();const gone=card?await shut():true;await pause();
    if(!(await openSheet()))return {err:'no More sheet the second time',card,name};const s=lines();const says=s?s.says:'';
    if(!s||!s.btns[k])return {err:'the line is gone from the sheet',card,name};s.btns[k].click();await sleep(140);const again=!!got();if(again)await shut();await pause();return {name,head,title:t,card,gone,says,again};};
  const picked=()=>read();
  /* another lesson of the group, by the count's list; from a side line the count is Main line, so that first */
  const goto=async(name)=>{await closeSheet();const mainB=()=>q('lesson-main-line');const cnt=()=>q('lesson-count');let c=cnt(),m=mainB();if(!c&&!m){await openSheet();c=cnt();m=mainB();}
    if(m){m.click();await sleep(60);await pause();c=cnt();if(!c){await openSheet();c=cnt();}}if(!c)return {err:'no count box'};c.click();await sleep(80);
    const row=[...document.querySelectorAll('[data-ct="lesson-pick-row"]')].find(e=>norm((e.querySelector('[data-ct="lesson-pick-name"]')||e).innerText)===name);if(!row)return {err:'"'+name+'" is not in the list'};const on=row.getAttribute('data-on');row.click();await sleep(100);
    const own=read();if(own)await shut();await pause();return {title:title(),own,on};};
  window.__g576={read,shut,ply,icon,pause,title,openSheet,closeSheet,lines:()=>{const a=lines();return a&&{n:a.btns.length,says:a.says};},line,picked,goto};return true;};
const pg=(b,fn,...a)=>b.page.evaluate(([fn,a])=>window.__g576[fn](...a),[fn,a]);
const shot=async(b,k)=>{if(process.env.CT_SHOTS)await b.shot('557-ls37-'+k);};
// the words of a card in the order they stand
const saysAll=(c,x)=>{if(!c)return 'no card';let at=0;for(const [k,w] of [['name',x.title],['introduction',x.idea],['plan',x.plan],['button','Watch the moves']]){const i=c.words.indexOf(w,at);if(i<0)return 'the '+k+' is not there';at=i+w.length;}return '';};

function file(){const T='node ',by=new Map();for(const x of SIDE)by.set(x.o,(by.get(x.o)||0)+1);const bad=SIDE.filter(x=>!x.v||x.idea.length<20||x.plan.length<20||x.idea===norm((LIB.find(o=>o.name===x.o)||{}).idea));
  L.say(SIDE.length>=49&&by.size>=25&&!bad.length&&new Set(SIDE.map(x=>x.idea)).size===SIDE.length,T+'TC-LS37a DENOMINATOR lessons.js has '+SIDE.length+' side lines in '+by.size+' lessons, each with a name, an introduction and a plan of its own'+(bad.length?': NOT '+ex(bad).map(x=>x.title).join('; '):''),{most:MOST.slice(0,4).map(x=>x.title)});}

async function size(gk){const S=SIZES[gk],T=S.label+' ';const want=(ONLYN?MOST.slice(0,ONLYN):S.all?SIDE:MOST.slice(0,4));const b=await S.go('g576-'+gk);
  const rec={seen:0,words:[],names:[],place:[],noBtn:[],small:[],again:[],sheet:[],head:[],miss:[],own:[],ownBad:[],hs:[],errs:[],wait:null,play:null,scr:[]};
  try{await b.open();
    const lessons=[...new Set(want.map(x=>x.o))].sort((a,c)=>LIB.findIndex(o=>o.name===a)-LIB.findIndex(o=>o.name===c));let group=null,first=true;
    for(const g of ['Openings','Gambits','Endgames'])for(const name of lessons.filter(n=>SIDE.find(x=>x.o===n).group===g)){const o=LIB.find(z=>z.name===name),mine=want.filter(x=>x.o===name);let own=null;
      try{
        if(group!==g){group=g;await D.openLesson(b,g,new RegExp('^'+esc(name)+'$'));await b.page.evaluate(SETUP);await b.settle(200);own=await pg(b,'read');await pg(b,'shut');await pg(b,'pause');}
        else{const r=await pg(b,'goto',name);if(r.err)throw new Error(r.err);own=r.own;if(r.title!==name)throw new Error('the title is "'+r.title+'"');}
        /* the lesson's own card, on this first visit: its own words, in the middle of the screen as before */
        rec.own.push(name);if(!own||own.words.indexOf(name)!==0||own.words.indexOf(norm(o.idea))<0||own.words.indexOf('Watch the moves')<0)rec.ownBad.push(name+(own?' ("'+own.words.slice(0,60)+'")':' (no card)'));
        /* the first line of the size: real presses, and the demo behind the card */
        if(first){first=false;const x=mine[0];await D.pickLine(b,new RegExp(esc(x.v)+'$'),{card:true});const c=await pg(b,'read');const p0=await pg(b,'ply');await b.settle(2000);const p1=await pg(b,'ply');rec.wait={line:x.title,card:!!c,same:p0===p1,from:p0.slice(0,60),to:p1.slice(0,60)};await shot(b,S.label.replace(/[^0-9a-z]+/gi,'-')+'-first-'+x.v.replace(/[^a-z0-9]+/gi,'-').slice(0,20));
          if(c){await D.tapBtn(b,/^Watch the moves$/,0);let moved=null;for(let i=0;i<50;i++){await b.settle(100);const p=await pg(b,'ply');if(p!==p1){moved=(i+1)*100;break;}}rec.play={gone:!(await pg(b,'read')),moved};}
          await pg(b,'pause');const r={name:x.v,card:c,title:x.title,gone:true,again:false};judge(x,r,true);
          await pg(b,'openSheet');const s=await pg(b,'lines');r.says=s&&s.says;await shot(b,S.label.replace(/[^0-9a-z]+/gi,'-')+'-more-sheet');await pg(b,'closeSheet');sheet(x,r);
          const c2=await D.pickLine(b,new RegExp(esc(x.v)+'$'),{card:true});if(c2){rec.again.push(x.title);await pg(b,'shut');}await pg(b,'pause');mine.shift();}
        for(const x of mine){const r=await pg(b,'line',x.k);if(r.err){rec.miss.push(x.title+' ('+r.err+')');continue;}if(!r.name.endsWith(x.v)){rec.miss.push(x.title+' (the sheet\'s button '+(x.k+1)+' says "'+r.name+'")');continue;}judge(x,r);sheet(x,r);if(r.again)rec.again.push(x.title);if(!r.gone)rec.miss.push(x.title+' (its card did not close)');}
      }catch(e){rec.miss.push(name+' ('+String(e&&e.message||e).split('\n')[0].slice(0,160)+')');}}
  }catch(e){rec.errs.push(String(e&&e.stack||e).slice(0,300));}
  function judge(x,r){rec.seen++;const c=r.card;const why=saysAll(c,x);if(why)rec.words.push(x.title+' ('+why+(c?': "'+c.words.slice(0,70)+'"':'')+')');if(!c)return;if(r.title!=null&&r.title!==x.title)rec.names.push('"'+r.title+'" for "'+x.title+'"');
    rec.hs.push({t:x.title,h:c.h,need:c.need,cap:c.cap,codes:c.codes,has:CODE.test(x.idea+' '+x.plan)});if(c.over>0||c.box[0]<-0.5||c.box[1]<-0.5||c.box[2]>c.vw+0.5||c.box[3]>c.vh+0.5)rec.place.push(x.title+' (card '+c.box.join(',')+', top row '+(c.top&&c.top.join(','))+(c.over>0?', OVER THE TOP ROW':'')+')');
    if(!(c.hit&&c.inNow&&c.end&&c.btn[1]>=43.5))rec.noBtn.push(x.title+' (button '+c.btn.join(' by ')+', under the finger '+c.hit+', inside the card '+c.inNow+', the last line over it '+c.end+')');if(c.scroll>1)rec.scr.push(x.title+' ('+c.scroll+')');
    if(c.small.length||c.out.length||c.scr.length)rec.small.push(x.title+' (small: '+c.small.join(', ')+'; out at the side: '+c.out.join(', ')+'; cut in a box of their own: '+c.scr.join(', ')+')');}
  function sheet(x,r){const s=r.says||'';if(!s.includes(x.idea))rec.sheet.push(x.title+(s?' ("'+s.slice(-70)+'")':' (no box)'));if(!/Other ways this can go/.test(s)||/How does White reply|another of White/.test(s)||(r.head!=null&&(!/Other ways this can go/.test(r.head)||/How does White reply|another of White/.test(r.head))))rec.head.push(x.o+' ("'+(r.head||s).slice(0,60)+'")');}
  const N=want.length,full=!ONLYN&&!!S.all;
  L.say(rec.seen===N&&N>0&&!rec.words.length&&!rec.names.length&&!rec.miss.length&&!rec.errs.length&&(!full||N>=49),T+'TC-LS37b the first time each of '+(full?'the '+N+' side lines':'the '+N+' side lines with the most to say')+' is picked its card comes up with its name, its introduction, its plan, word for word, and the button: '+(rec.seen-rec.words.length)+' of '+N+(ONLYN&&S.all?' (A SCOPED RUN: '+N+' of 49)':'')+(rec.words.length?': NOT '+ex(rec.words).join('; '):'')+(rec.miss.length?': MISSED '+ex(rec.miss).join('; '):''),{names:ex(rec.names),miss:ex(rec.miss,6),errs:rec.errs});
  const hh=rec.hs.map(x=>x.h).sort((a,c)=>a-c);const tall=rec.hs.slice().sort((a,c)=>c.need-a.need)[0]||null;
  L.say(rec.hs.length===N&&N>0&&!rec.place.length&&!rec.noBtn.length&&!rec.small.length,T+'TC-LS37c the card is on the screen, clear of the top row, its button 44 tall and under the finger as it comes up, its words whole and not under 12: '+(rec.hs.length-Math.max(rec.place.length,rec.noBtn.length,rec.small.length))+' of '+N+' ('+(hh.length?hh[0]+' to '+hh[hh.length-1]+' tall':'none read')+'; '+rec.scr.length+' of them scroll, as one, to their last line)'+(rec.place.length?': PLACE '+ex(rec.place).join('; '):'')+(rec.noBtn.length?': BUTTON '+ex(rec.noBtn).join('; '):'')+(rec.small.length?': WORDS '+ex(rec.small).join('; '):''),{place:ex(rec.place,6),btn:ex(rec.noBtn,6),scroll:ex(rec.scr,4)});
  L.say(!!rec.wait&&rec.wait.card&&rec.wait.same&&!!rec.play&&rec.play.gone&&rec.play.moved!=null,T+'TC-LS37d the demo waits behind the card for the two seconds it was left up, and plays when the button is pressed'+(rec.play&&rec.play.moved!=null?' (the next move '+rec.play.moved+' ms after)':''),{wait:rec.wait,play:rec.play});
  L.say(rec.seen===N&&N>0&&!rec.again.length&&!rec.sheet.length,T+'TC-LS37e the second time no card comes ('+(N-rec.again.length)+' of '+N+'), and the More sheet has the introduction, word for word ('+(N-rec.sheet.length)+' of '+N+')'+(rec.again.length?': CAME AGAIN '+ex(rec.again).join('; '):'')+(rec.sheet.length?': NOT IN THE SHEET '+ex(rec.sheet).join('; '):''),{again:ex(rec.again,6),sheet:ex(rec.sheet,6)});
  L.say(rec.seen===N&&N>0&&!rec.head.length,T+'TC-LS37f the heading over the lines is "Other ways this can go", with a line on the board and without'+(rec.head.length?': NOT '+ex([...new Set(rec.head)]).join('; '):''),ex([...new Set(rec.head)],6));
  L.say(rec.own.length>0&&!rec.ownBad.length,T+'TC-LS37h the lesson\'s own first card still comes on a first visit, with the lesson\'s words: '+(rec.own.length-rec.ownBad.length)+' of '+rec.own.length+(rec.ownBad.length?': NOT '+ex(rec.ownBad).join('; '):''),ex(rec.ownBad,6));
  if(gk==='app')L.say(!!tall&&tall.cap!=null&&rec.hs.some(x=>x.has)&&rec.hs.every(x=>x.codes===x.has)&&tall.need<=tall.cap,T+'TC-LS37k the line under the button ("New to these codes? Two minutes here", LS39) is on '+rec.hs.filter(x=>x.codes).length+' of the '+rec.hs.length+' cards, the '+rec.hs.filter(x=>x.has).length+' with a move code on them, and the tallest of them, line and all, needs no scrolling: '+(tall?'"'+tall.t+'" is '+tall.need+' tall and may take '+tall.cap:'none was read'),tall);
  else if(tall)L.note(T+'the tallest card: "'+tall.t+'", '+tall.need+' tall in '+tall.cap);
  if(gk==='app'){ /* a reload: what has been shown stays shown; a line that shows what goes wrong opens no card */
    let r=null,e1=null;try{const x=want[0];await b.page.reload();await b.settle(1200);await b.page.evaluate(SETUP);await D.openLesson(b,x.group,new RegExp('^'+esc(x.o)+'$'));await b.page.evaluate(SETUP);await pg(b,'shut');const came=await D.pickLine(b,new RegExp(esc(x.v)+'$'),{card:true});const t=await pg(b,'title');r={came,t,want:x.title};if(came)await pg(b,'shut');}catch(e){e1=String(e&&e.message||e).slice(0,160);}
    L.say(!!r&&r.came===false&&r.t===r.want,T+'TC-LS37g after a reload the line opens without its card',{r,e1});
    let f=null,e2=null;try{const o=LIB.find(z=>(z.fails||[]).length);await D.openLesson(b,groupOf(o.cat),new RegExp('^'+esc(o.name)+'$'));await b.page.evaluate(SETUP);await pg(b,'shut');const came=await D.pickLine(b,new RegExp(esc(o.fails[0].name)+'$'),{card:true});f={came,t:await pg(b,'title'),want:o.name+': '+o.fails[0].name};}catch(e){e2=String(e&&e.message||e).slice(0,160);}
    L.say(!!f&&f.came===false&&f.t===f.want,T+'TC-LS37h a line that shows what goes wrong opens no card',{f,e2});}
  L.say(b.errs.length===0,T+'TC-LS37m zero app errors',b.errs.slice(0,3));await b.close();}

// ── a phone that will not keep which cards it has shown; and a place kept by an older build
async function sitting(){const x=SIDE.find(z=>z.o==='Italian Game')||SIDE[0],T='375x761+51,31 a phone that will not store it: ';const b=await SIZES.app.go('g576-sitting');let r=null,err=null;
  try{await b.ctx.addInitScript(()=>{const set=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(String(k)==='ct_lineintro')throw new Error('full');return set.call(this,k,v);};});await b.open();
    await D.openLesson(b,x.group,new RegExp('^'+esc(x.o)+'$'));await b.page.evaluate(SETUP);await pg(b,'shut');const one=await D.pickLine(b,new RegExp(esc(x.v)+'$'),{card:true});await pg(b,'shut');await pg(b,'pause');const two=await D.pickLine(b,new RegExp(esc(x.v)+'$'),{card:true});if(two)await pg(b,'shut');r={one,two,kept:await b.page.evaluate(()=>localStorage.getItem('ct_lineintro'))};
  }catch(e){err=String(e&&e.message||e).slice(0,200);}
  L.say(!!r&&r.one===true&&r.two===false&&r.kept===null,T+'TC-LS37g the card comes once in the sitting',{r,err});L.say(b.errs.length===0,T+'TC-LS37m zero app errors',b.errs.slice(0,3));await b.close();}
async function kept(){const x=SIDE.find(z=>z.o==='Italian Game')||SIDE[0],o=LIB.find(z=>z.name===x.o),v=o.vars[x.k],T='375x761+51,31 a place kept by an older build: ';
  const b=await SIZES.app.go('g576-kept',{ct_lessonplace:JSON.stringify({[x.o]:{p:'d',v:x.v,k:5}})});let r=null,err=null;
  try{await b.open();await D.openLesson(b,x.group,new RegExp('^'+esc(x.o)+'$'),{keep:true});await b.page.evaluate(SETUP);const c=await pg(b,'read');const why=saysAll(c,x);await pg(b,'shut');await b.settle(300);const t=await pg(b,'title'),n=await D.noteText(b);
    await b.page.click('button[aria-label="Close lesson"]');await b.settle(400);await D.openLesson(b,x.group,new RegExp('^'+esc(x.o)+'$'),{keep:true});await b.page.evaluate(SETUP);const again=!!(await pg(b,'read'));r={why,t,n:(n||'').slice(0,40),again};
  }catch(e){err=String(e&&e.message||e).slice(0,200);}
  L.say(!!r&&r.why===''&&r.t===x.title&&!r.again,T+'TC-LS37i the line\'s card comes once, over the place he left, and not when he comes back again',{r,err,at:v.line.slice(0,5)});L.say(b.errs.length===0,T+'TC-LS37m zero app errors',b.errs.slice(0,3));await b.close();}

L.run(async()=>{file();for(const g of GEOS)await size(g);if(GEOS.includes('app')){await sitting();await kept();}},'576-a-side-line-says-what-it-is-before-it-plays');
