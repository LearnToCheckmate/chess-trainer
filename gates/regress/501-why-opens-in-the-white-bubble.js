'use strict';
// GEOMETRY [batch 17 B4, QA9]: upright, the sizes RV64's close line names - his phone (kunal761, 375x761 with insets 51/31), 375x667 and 320x568 (se) - and 375x568 (short375), 360x640 and
// his phone as the Home Screen app lays it out (app: L.HOME_SCREEN_APP, real insets 51/31), where there is the most room; his phone held sideways with its real insets (side:
// 812x375+0,21,47,47), which this must not touch.
// INPUT SPACE [#555 B2, jobs/widen-the-input-space part 4a: every gate header states the input space it covers AND the part it never visits].
//   VISITS: two of the audit's games opened from recorded engine numbers - g5-long-endgame at 21...Rd8 (the longest sentence with a line to play out) and g4-club-b at 11.Qb3 (the longest
//   of all, a slip with a best move), then 18...dxc1=Q to 22.f3 one step at a time (files c, h, c, a, e, b, g, f) and with the board turned.
//   NEVER VISITS: the start position (nothing to explain, no bubble), the analysis board and tablets (their text has a line of its own there), a missed brilliant's button, real touch,
//   larger system text.
// THE ENGINE BRANCH: every launch passes ct_pool '3'. The reviews are recorded; the play-out's words, the engine's line and the best three moves are the app's live engine's, waited for:
// what they say is not asserted, only where they stand.
// gates/regress/501-why-opens-in-the-white-bubble.js - RV64. TC-RV64a..k. US-R311.
//
// WHY [batch 18, jobs/upright-reviews-why-opens-in-the-white-bubble-2026-12-23; Kunal's answer A, 'white bubble', on question 274, Wed 23 Dec 2026, from the app audit's A3-12]: Review
// spoke in two boxes. The best moves' lines (RV39) and sideways Review (RV42) use a white bubble whose tail points at the move; upright, 'why' opened a dark sheet with no tail, two pills in
// its first line and a second dark sheet for the rest of the text.
//   a  the bubble's top, its tail with it, is never above the board's bottom edge, whatever it holds, and the board stands where it was
//   b  its tail is painted between the board and the bubble in the file of the move played, once
//   c  it is white, and holds the move, its grade in words, how far in the game, and the sentence; every word on it reads 4.5 to 1 or better
//   d  Play it out (the best move, at a slip) and Ask why are 44 tall and take their taps in it: the first plays on the board and its words come up in the bubble, the second opens its sheet
//   e  'more', and what the engine's line means, open inside it: no dark sheet comes up in upright Review
//   f  it stays up while he steps, its tail goes to each move's file, a and h too, and turns with the board; the cross closes it and 'why' opens it
//   g  one white bubble at a time: 'why' with a best move's line open closes that line
//   h  where there is room (375x667, 360x640, the Home Screen app) both buttons are in view with the first three lines, nothing scrolled
//   i  sideways the sentence is in its own bubble as before, and this one is not on the screen
//   j  [the second reader's finding 3, 24 Dec 2026] with it up, the menu, then Look and feel, then Style: it is on none of them, and it is back when they are closed. It lay over Look and feel's
//      piece sets, none of which took a tap at its middle (375x761 and 320x568)
//   k  [finding 9] a question half typed in Ask why: the arrow keys are the box's, and the game stands on the move the question is about (375x761)
// THE INSTRUMENT finds the box by the hooks the sheet had (rev-grade-sheet, rev-why-txt, rev-ask-open), the tail by the pixels under the board's edge and the grounds by computed style, never
// by a hook the change added (#432). RV61's own lines on the same box are gate 477's.
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=54 red=21 scope=trial:f0d5bbe89fd1 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/upright-reviews-why-opens-in-the-white-bubble-2026-12-23.json, break the-bubble-stands-over-the-board: the bubble's top is 30 points higher, over the board's bottom rank, and its tail points at nothing - red: TC-RV64b, TC-RV64d, TC-RV64f, TC-RV64a; the real code (bundle 91c70d4d9986) 54 of 54 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=54 red=16 scope=trial:982a73b0e23f how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/upright-reviews-why-opens-in-the-white-bubble-2026-12-23.json, break the-tail-stays-in-the-middle: the tail is drawn in the middle of the bubble whatever the move: it points at the d or e file for every move - red: TC-RV64b, TC-RV64d, TC-RV64f; the real code (bundle 91c70d4d9986) 54 of 54 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=54 red=3 scope=trial:80e31d17d998 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/upright-reviews-why-opens-in-the-white-bubble-2026-12-23.json, break the-rest-opens-in-the-dark-sheet: a tap on a long sentence opens the rest of it in the dark sheet over the bubble again, not inside it - red: TC-RV64e; the real code (bundle 91c70d4d9986) 54 of 54 in the same run
const L=require('../lib');
const RV=require('../drive/review');
const AG=require('../drive/audit-games');
const {COMP}=require('../contrast');   // gate 144's compositor: window.__ctCR(el) is the ratio of an element's ink to what is under it
const zlib=require('zlib');
const H=L.HOME_SCREEN_APP;
const CELLS={kunal761:{geo:'kunal761'},w375h667:{geo:'w375h667',room:1},se:{geo:'se'},app:Object.assign({},H,{geo:L.geoKey(H.geo),room:1}),w360:{geo:'w360',room:1},short375:{geo:'short375'},side:{geo:'w812h375',realInsets:'0,21,47,47',side:true}};
const WHITE=[245,243,238];
// the PNG reader is gate 36's; here one row of it
const pngRow=(png,want)=>{let i=8,idat=[],w=0,h=0,ct=2;while(i<png.length){const ln=png.readUInt32BE(i),t=png.toString('ascii',i+4,i+8),c=png.slice(i+8,i+8+ln);i+=12+ln;if(t==='IHDR'){w=c.readUInt32BE(0);h=c.readUInt32BE(4);ct=c[9];}if(t==='IDAT')idat.push(c);}
  const raw=zlib.inflateSync(Buffer.concat(idat)),bpp=ct===6?4:3,st=w*bpp;let prev=Buffer.alloc(st),p=0;const at=Math.min(h-1,Math.floor(h*want));for(let y=0;y<h;y++){const f=raw[p++];const row=Buffer.from(raw.slice(p,p+st));p+=st;
    for(let x=0;x<st;x++){const a=x>=bpp?row[x-bpp]:0,b=prev[x],c=x>=bpp?prev[x-bpp]:0;let v=row[x];if(f===1)v+=a;else if(f===2)v+=b;else if(f===3)v+=(a+b)>>1;else if(f===4){const pa=Math.abs(b-c),pb=Math.abs(a-c),pc=Math.abs(a+b-2*c);v+=(pa<=pb&&pa<=pc)?a:(pb<=pc?b:c);}row[x]=v&255;}
    if(y===at){const o=[];for(let x=0;x<w;x++)o.push([row[x*bpp],row[x*bpp+1],row[x*bpp+2]]);return o;}prev=row;}return [];};
const READ=()=>{const r1=v=>Math.round(v*10)/10;const R=e=>{if(!e)return null;const q=e.getBoundingClientRect();return q.width<1&&q.height<1?null:{l:r1(q.left),t:r1(q.top),r:r1(q.right),b:r1(q.bottom),w:r1(q.width),h:r1(q.height)};};
  const vis=e=>{if(!e)return false;const q=e.getBoundingClientRect(),cs=getComputedStyle(e);return q.width>=1&&q.height>=1&&cs.visibility!=='hidden'&&cs.display!=='none';};const q=(k,p)=>[...(p||document).querySelectorAll('[data-ct="'+k+'"]')].find(vis)||null;
  const hit=(e)=>{if(!e)return false;const b=e.getBoundingClientRect(),h=document.elementFromPoint(b.left+b.width/2,b.top+b.height/2);return !!h&&(h===e||e.contains(h));};const tx=e=>e?(e.innerText||'').replace(/\s+/g,' ').trim():null;
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')&&getComputedStyle(d).visibility!=='hidden').sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];
  const cells=g?[...g.children].slice(0,64):[],cr=cells.map(e=>e.getBoundingClientRect());const board=cr.length?{t:r1(Math.min(...cr.map(x=>x.top))),b:r1(Math.max(...cr.map(x=>x.bottom))),l:r1(Math.min(...cr.map(x=>x.left))),r:r1(Math.max(...cr.map(x=>x.right)))}:null;
  const lum=(c)=>{const m=/rgba?\(([\d.]+), ([\d.]+), ([\d.]+)(?:, ([\d.]+))?\)/.exec(c||'');if(!m||(m[4]!==undefined&&+m[4]<0.9))return null;const f=v=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4);};return 0.2126*f(+m[1])+0.7152*f(+m[2])+0.0722*f(+m[3]);};
  const ground=(e)=>{for(let x=e;x&&x!==document.body;x=x.parentElement){const l=lum(getComputedStyle(x).backgroundColor);if(l!==null)return r1(l*100)/100;}return null;};   // the first solid ground behind it, 0 black to 1 white
  const s=q('rev-grade-sheet'),cmp=document.querySelector('[data-ct="rev-compact"]');const rv=window.__ctReview,ply=cmp?+cmp.getAttribute('data-ply'):null,mv=rv&&ply>0&&rv.plies[ply-1]?rv.plies[ply-1].move:null;
  const out={vw:innerWidth,vh:innerHeight,ply,board,sig:cells.map(e=>{const im=e.querySelector('img');return im?(im.getAttribute('src')||'').slice(-24):'.';}).join('|'),flip:null,file:mv?mv.tc:null,side:tx(q('rev-side-bubble-txt')),line:!!q('rev-line-bubble'),cards:[...document.querySelectorAll('[data-ct="rev-line-card"]')].filter(vis).length,ask:!!q('ask-sheet')};
  if(cells.length)out.flip=/h/.test(cells[56].innerText||'');   // the bottom left square carries the h: the board is turned (as gates/lib.js reads it)
  if(s){const ask=q('rev-ask-open',s),x=q('rev-grade-close',s),head=q('rev-move-line',s),t=q('rev-why-txt',s),play=q('rev-playwhy',s),eng=q('rev-engline',s),pill=q('rev-playout',s)||q('rev-best',s);const V=(e)=>e?Object.assign({s:tx(e),hit:hit(e)},R(e)):null;
    const rg=document.createRange();let lines=[];if(t){rg.selectNodeContents(t);for(const y of rg.getClientRects()){if(y.width<1||y.height<6)continue;const m=(y.top+y.bottom)/2;if(!lines.some(l=>Math.abs((l.t+l.b)/2-m)<6))lines.push({t:r1(y.top),b:r1(y.bottom)});}}
    let sc=t;while(sc&&sc!==s&&!(/auto|scroll/.test(getComputedStyle(sc).overflowY)))sc=sc.parentElement;if(sc===s)sc=null;const S=R(sc);
    out.b=Object.assign({ground:ground(s),head:tx(head),grade:head?[...head.querySelectorAll('[title][aria-label]')].map(e=>e.getAttribute('aria-label')).join(','):null,txt:tx(t),fs:t?parseFloat(getComputedStyle(t).fontSize):null,lines,sc:S?Object.assign({sh:sc.scrollHeight,ch:sc.clientHeight},S):null,ask:V(ask),x:V(x),pill:V(pill),play:tx(play),eng:tx(eng)},R(s));
    if(window.__ctCR)out.b.dim=[...s.querySelectorAll('*')].filter(e=>vis(e)&&!e.closest('svg')&&[...e.childNodes].some(n=>n.nodeType===3&&/[\p{L}\p{N}]/u.test(n.textContent))&&parseFloat(getComputedStyle(e).fontSize)>0).map(e=>{let m=null;try{m=window.__ctCR(e);}catch(z){}return m&&m.ratio<4.5?{t:(e.textContent||'').trim().slice(0,24),r:m.ratio}:null;}).filter(Boolean);}
  // the words a tap opened, wherever they stand: the ground behind them and whether they are in the box above
  const opened=(re)=>{const e=[...document.querySelectorAll('div,span')].filter(vis).filter(x=>re.test((x.innerText||'').replace(/\s+/g,' '))).pop();if(!e)return null;const b=e.getBoundingClientRect(),y=Math.min(b.bottom-3,Math.max(b.top+8,b.top+3)),h=document.elementFromPoint(Math.min(b.right-3,b.left+12),y);return {s:tx(e).slice(0,70),ground:ground(e),inBox:!!(s&&s.contains(e)),seen:!!h&&(h===e||e.contains(h)||h.contains(e)),t:r1(b.top),b:r1(b.bottom)};};
  out.more=opened(/This move cost about/);out.mean=opened(/^(About level|(White|Black) (is better by about|is winning|has a forced mate))/);
  return out;};
RV.keepGradeOpen(false);
L.run(async()=>{
  const V=(process.env.CT_G501_GEOS||Object.keys(CELLS).join(',')).split(',');if(V.length<Object.keys(CELLS).length)L.note('CT_G501_GEOS='+V.join(',')+': some sizes only - a part, never the suite');
  for(const cn of V){const c=CELLS[cn];if(!c)throw new Error('no cell '+cn);const {side,room,...opt}=c;const P=(side?'812x375+0,21,47,47':cn)+' ';
    const b=await L.launch(Object.assign({},opt,{store:Object.assign({ct_pool:'3',ct_evalcache:AG.cache(['g4-club-b','g5-long-endgame'])},opt.store||{}),name:'g501-'+cn}));await b.open();await b.page.evaluate(COMP);
    const rd=()=>b.page.evaluate(READ);const open=async(id)=>{try{await RV.importPgn(b,AG.pgn(id),90000);await RV.startReview(b);await b.settle(300);return await b.page.evaluate(()=>{const r=window.__ctReview;return r&&r.engine?{path:r.engine.path,plies:r.plies.length}:null;});}catch(e){L.note(P+String(e).slice(0,160));return null;}};
    const click=async(k,ms)=>{const e=await b.page.$('[data-ct="rev-grade-sheet"] [data-ct="'+k+'"]');if(!e){L.note(P+'no '+k+' in the box');return false;}await e.click({timeout:4000}).catch(x=>L.note(P+k+': '+String(x).slice(0,120)));await b.settle(ms||400);return true;};
    const states=[];const st=async(nm,m)=>{states.push([nm,m]);if(process.env.CT_G501_SHOT)await b.shot(process.env.CT_G501_SHOT+'-'+cn+'-'+nm.replace(/[^A-Za-z0-9]+/g,'-'));};
    // where the bubble's white is painted on one row of the screen, between the board's edge and the bubble: the runs of it, in points
    const tail=async(m)=>{if(!m.board||!m.b)return [];const y=m.board.b,row=pngRow(await b.page.screenshot({clip:{x:0,y:Math.ceil(y)+4,width:m.vw,height:3}}),0.5),k=row.length/m.vw,o=[];let a=null;row.forEach((p,i)=>{const w=p.every((v,j)=>Math.abs(v-WHITE[j])<=4);if(w&&a===null)a=i;if(!w&&a!==null){o.push([Math.round(a/k*10)/10,Math.round(i/k*10)/10]);a=null;}});if(a!==null)o.push([a/k,m.vw]);return o;};
    const inFile=(m,runs)=>{const w=(m.board.r-m.board.l)/8,f=m.flip?7-m.file:m.file,lo=m.board.l+f*w,hi=lo+w;return runs.length===1&&runs[0][1]-runs[0][0]>=4&&runs[0][1]-runs[0][0]<=20&&(runs[0][0]+runs[0][1])/2>=lo&&(runs[0][0]+runs[0][1])/2<=hi;};const fl=(m)=>'abcdefgh'[m.file];
    const g5=await open('g5-long-endgame');L.say(!!g5&&g5.path==='cache',P+'TC-RV64 PRECONDITION the game of 21...Rd8 is open from its recorded review ('+(g5&&g5.path)+')',g5);
    await RV.goPly(b,42);
    if(side){await b.settle(500);const m=await rd();L.say(!!m.side&&/^Black’s best move\. It moves Black’s rook/.test(m.side)&&!m.b,P+'TC-RV64i sideways 21...Rd8\'s sentence is in its own bubble and the why bubble is not on the screen: "'+m.side+'"',{side:m.side,b:!!m.b});
      L.say(b.errs.length===0,P+'zero app errors',b.errs.slice(0,3));await b.close();continue;}
    // ── 21...Rd8: opened, played out, the engine's line, Ask why, closed ─────────────────────────────────────────────────────────────────────────────────────────────────────
    const m0=await rd();await RV.gradeSheet(b,true);await b.settle(400);const m1=await rd(),t1=await tail(m1);await st('21...Rd8 opened',m1);const B=m1.b;
    L.say(!!B&&B.ground>=0.85&&/21… ?Rd8/.test(B.head||'')&&B.grade==='Best'&&/\bBest\b/.test(B.head)&&/\b42\/158\b/.test(B.head)&&/^Black’s best move\. It moves Black’s rook away from White’s bishop on a6, and puts a rook on the open d-file\./.test(B.txt||'')&&Array.isArray(B.dim)&&B.dim.length===0,P+'TC-RV64c why opens a white box (ground '+(B&&B.ground)+' of 1) with the move, its grade and the count ("'+(B&&B.head)+'") and the sentence ("'+(B&&B.txt)+'"), every word 4.5 to 1 or better',B);
    L.say(inFile(m1,t1),P+'TC-RV64b 21...Rd8: its tail is painted once under the board, in the '+fl(m1)+' file ('+JSON.stringify(t1)+')',{runs:t1,board:m1.board});
    if(room){const need=B&&B.sc?B.lines.slice(0,3):[];const inV=need.filter(l=>l.t>=B.sc.t-1&&l.b<=B.sc.b+1.5).length;L.say(!!B&&need.length>0&&inV===need.length&&!!B.pill&&B.pill.hit&&B.pill.b<=B.b&&!!B.ask&&B.ask.hit&&B.ask.b<=B.b,P+'TC-RV64h both buttons are in view as it opens, with the first '+inV+' lines of the sentence at '+(B&&B.fs)+' ('+(B&&B.sc&&(B.sc.sh+' in '+B.sc.ch))+')',{lines:B&&B.lines,sc:B&&B.sc,pill:B&&B.pill,ask:B&&B.ask});}
    await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="rev-grade-sheet"] [data-ct="rev-ask-open"]');if(e)e.scrollIntoView({block:'nearest'});});await b.settle(200);const m2=await rd(),B2=m2.b;
    L.say(!!B2&&!!B2.pill&&B2.pill.s==='Play it out'&&B2.pill.h>=44&&B2.pill.hit&&!!B2.ask&&/Ask why$/.test(B2.ask.s||'')&&B2.ask.h>=44&&B2.ask.hit&&!!B2.x&&B2.x.h>=44&&B2.x.w>=44&&B2.x.hit&&[B2.pill,B2.ask].every(e=>e.l>=B2.l&&e.r<=B2.r&&e.t>=B2.t&&e.b<=B2.b+0.5),P+'TC-RV64d "'+(B2&&B2.pill&&B2.pill.s)+'" ('+(B2&&B2.pill&&(B2.pill.w+' by '+B2.pill.h))+') and "Ask why" ('+(B2&&B2.ask&&(B2.ask.w+' by '+B2.ask.h))+') stand in it and take their taps, and so does the cross ('+(B2&&B2.x&&(B2.x.w+' by '+B2.x.h))+')',B2&&{pill:B2.pill,ask:B2.ask,x:B2.x});
    let moved=false;if(await click('rev-playout',300))for(let k=0;k<24&&!moved;k++){moved=(await rd()).sig!==m0.sig;if(!moved)await b.page.waitForTimeout(250);}
    let m3=null;for(let k=0;k<40;k++){m3=await rd();if(m3.b&&m3.b.play&&/[a-h][1-8]|O-O/.test(m3.b.eng||''))break;await b.page.waitForTimeout(300);}await b.settle(400);m3=await rd();const t3=await tail(m3);await st('21...Rd8 played out',m3);
    L.say(moved&&!!m3.b&&!!m3.b.play&&/\S+ \S+/.test(m3.b.play)&&inFile(m3,t3),P+'TC-RV64d a tap on it plays the line on the board, its words come up in the bubble ("'+(m3.b&&m3.b.play)+'"), and the tail still points at the '+fl(m3)+' file',{moved,play:m3.b&&m3.b.play,runs:t3});
    await click('rev-engline',600);const m4=await rd();await st('21...Rd8 the engine line explained',m4);
    L.say(!!m4.mean&&m4.mean.inBox&&m4.mean.ground>=0.7&&m4.mean.seen,P+'TC-RV64e a tap on the engine\'s line says inside the bubble what it means ("'+(m4.mean&&m4.mean.s)+'")',m4.mean);
    await b.page.evaluate(()=>{const C=window.CTCloud;if(C&&C._emit){C._load=async()=>({ask18:true});C._emit({uid:'gate-uid',name:'Gate',email:'gate@example.test',photo:null});}});await b.settle(500);   // batch 18 SC7: its sheet opens for somebody signed in whose account has the yes (signed out the tap is the sign-in pop-up, without the yes the window "I am 18 or older": gate 571). B46: the account answered with nothing here, so that window came
    await click('rev-ask-open',600);const m5=await rd();if(cn==='kunal761'){const T0=b.page.locator('textarea:visible,input[type="text"]:visible').last(),box=await T0.count();if(box){await T0.click();await T0.type('Why',{delay:20});for(const k of ['ArrowLeft','ArrowLeft','ArrowRight'])await b.page.keyboard.press(k);await b.settle(300);}const k1=await rd(),v=box?await T0.inputValue().catch(()=>null):null;
      L.say(v==='Why'&&m5.ply===42&&k1.ply===42,P+'TC-RV64k "'+v+'" typed in Ask why, then the arrow keys: the game stands at half move '+k1.ply+' (it was at '+m5.ply+')',{box,v});if(box)await T0.fill('');}
    await b.page.click('[data-ct="ask-close"]').catch(()=>{});await b.settle(400);const m6=await rd();
    L.say(m5.ask&&!m6.ask&&!!m6.b,P+'TC-RV64d Ask why opens its sheet from inside the bubble, and the bubble is there when it closes',{open:m5.ask,closed:!m6.ask,b:!!m6.b});
    await click('rev-grade-close',400);const m7=await rd();await RV.gradeSheet(b,true);const m8=await rd();states.push(['closed',m7]);L.say(!m7.b&&!!m8.b&&!m8.mean,P+'TC-RV64f the cross closes it and why opens it again, what had been opened in it closed',{closed:!m7.b,open:!!m8.b,mean:m8.mean});
    // ── 11.Qb3: the longest sentence, more, its best move ────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
    const g4=await open('g4-club-b');L.say(!!g4&&g4.path==='cache',P+'TC-RV64 PRECONDITION the game of 11.Qb3 is open from its recorded review ('+(g4&&g4.path)+')',g4);
    await RV.goPly(b,21);await RV.gradeSheet(b,true);await b.settle(400);const n1=await rd(),u1=await tail(n1);await st('11.Qb3 opened',n1);const N=n1.b;
    L.say(!!N&&/^White’s blunder\. Black plays \.\.\.c4, attacking White’s queen on b3 and knight on d3 at once\. 11\.Nxc5 was better: it takes Black’s pawn\./.test(N.txt||'')&&N.grade==='Blunder'&&N.dim.length===0&&inFile(n1,u1),P+'TC-RV64b 11.Qb3, the longest sentence: "'+(N&&N.txt)+'", the tail in the '+fl(n1)+' file ('+JSON.stringify(u1)+')',{runs:u1,dim:N&&N.dim});
    L.say(!!N&&!!N.pill&&/^Best Nxc5$/.test(N.pill.s||'')&&N.pill.h>=44,P+'TC-RV64d at a slip its first button is the best move, "'+(N&&N.pill&&N.pill.s)+'" ('+(N&&N.pill&&(N.pill.w+' by '+N.pill.h))+')',N&&N.pill);
    await click('rev-why-txt',500);const n2=await rd();await st('11.Qb3 more',n2);
    L.say(!n1.more&&!!n2.more&&n2.more.inBox&&n2.more.ground>=0.85&&n2.more.seen,P+'TC-RV64e a tap on the sentence opens the rest of it inside the bubble ("'+(n2.more&&n2.more.s)+'"), no dark sheet (ground '+(n2.more&&n2.more.ground)+')',n2.more);
    if(n2.more)await b.page.locator('[data-ct="rev-why-sheet"]').click({timeout:3000}).catch(()=>{});await b.settle(300);const n3=await rd();
    await click('rev-best',2600);const n4=await rd(),u4=await tail(n4);await st('11.Qb3 its best move shown',n4);
    L.say(!n3.more&&!!n4.b&&/^Best was Nxc5\b|Nxc5/.test(n4.b.txt||'')&&inFile(n4,u4),P+'TC-RV64d the best move played from inside: the sentence says what it does ("'+(n4.b&&n4.b.txt)+'"), and another tap had closed the rest',{more:n3.more,txt:n4.b&&n4.b.txt});
    // ── the tail follows the moves ───────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
    await RV.goPly(b,36);const seen=[],bad=[];for(let k=36;k<=43;k++){if(k>36){await b.page.locator('[data-ct="rev-row1"] button[aria-label="Next move"]').click({timeout:4000}).catch(()=>{});await b.settle(350);}const m=await rd(),t=m.b?await tail(m):[];states.push(['step '+m.ply,m]);seen.push(fl(m));if(m.ply!==k||!m.b||!inFile(m,t))bad.push([k,m.ply,fl(m),t]);}
    L.say(new Set(seen).size>=7&&seen.includes('a')&&seen.includes('h')&&bad.length===0,P+'TC-RV64f stepped through eight moves it stays up and its tail is in each one\'s file ('+seen.join(' ')+')',bad);
    let turned=null;try{if(await b.page.locator('[data-ct="rev-flip"]').first().isVisible().catch(()=>false))await b.tapCt('rev-flip',500);else{await b.tapCt('rev-more',400);await b.tapText(/^Flip board$/);}await b.settle(600);turned=await rd();}catch(e){L.note(P+String(e).slice(0,140));}
    const u5=turned?await tail(turned):[];if(turned)await st('22.f3 turned',turned);L.say(!!turned&&turned.flip===true&&n1.flip===false&&inFile(turned,u5),P+'TC-RV64f with the board turned the tail is in the '+(turned&&fl(turned))+' file where it stands now ('+JSON.stringify(u5)+')',{flip:turned&&turned.flip,runs:u5});
    // ── one bubble at a time (where the why chip is over the board) ──────────────────────────────────────────────────────────────────────────────────────────────────────────
    if(cn==='kunal761'||cn==='se'){await RV.gradeSheet(b,true);const j0=!!(await rd()).b,on=[];let j1=null;try{
        for(const [nm,go] of [['the menu',()=>b.tapCt('rev-menu',450)],['Look and feel',()=>b.tapCt('menu-look',500)],['Style',()=>b.tapText(/^Style \u00b7 fonts/,{wait:500})]]){await go();const m=await rd();on.push([nm,!!m.b]);if(nm!=='Style')await st('under '+nm,m);}
        await b.page.evaluate(()=>{const e=[...document.querySelectorAll('button[aria-label="Close"]')].filter(x=>x.getBoundingClientRect().width>1).pop();if(e)e.click();});await b.settle(500);j1=await rd();}catch(e){L.note(P+'the sheets: '+String(e&&e.message||e).slice(0,160));}
      L.say(j0&&on.length===3&&on.every(x=>!x[1])&&!!j1&&!!j1.b,P+'TC-RV64j with it up, '+on.map(x=>x[0]+' opens '+(x[1]?'UNDER IT':'clear of it')).join(', ')+'; closed again, it is '+(j1&&j1.b?'back':'NOT back'),{j0,on});}
    if(cn==='kunal761'){await RV.gradeSheet(b,false);let p1=null;try{await b.page.waitForFunction(()=>{const e=[...document.querySelectorAll('[data-ct="rev-lines"]')].find(x=>x.getBoundingClientRect().height>0);return e&&e.getAttribute('data-state')==='ready';},null,{timeout:60000});await b.page.locator('[data-ct="rev-line-card"]').first().click();await b.settle(600);p1=await rd();
        // the line's bubble stands over the pill, how much of it depends on its words: a tap where the pill shows, and its own click where none of it does
        const at=await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="rev-why-chip"]');if(!e)return null;const q=e.getBoundingClientRect();for(let y=q.top+3;y<q.bottom;y+=5)for(let x=q.left+4;x<q.right;x+=8){const h=document.elementFromPoint(x,y);if(h&&(h===e||e.contains(h)))return {x,y};}e.click();return {covered:true};});
        if(at&&!at.covered)await b.page.mouse.click(at.x,at.y);p1.at=at;await b.settle(500);}catch(e){L.note(P+String(e).slice(0,160));}
      const p2=await rd();await st('why with a line open',p2);L.say(!!p1&&p1.line&&!p1.b&&!!p2.b&&!p2.line&&p2.cards===3&&p2.sig===turned.sig,P+'TC-RV64g with a best move\'s line open its own bubble shows; why ('+(p1&&p1.at&&(p1.at.covered?'all of it under that bubble':'tapped where it shows'))+') closes that line and opens the why bubble alone, the game\'s own position on the board',{line:p1&&{line:p1.line,why:!!p1.b},why:{line:p2.line,why:!!p2.b,cards:p2.cards,same:turned&&p2.sig===turned.sig}});}
    // ── a over every state ───────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
    const up=states.filter(x=>x[1].b);const over=up.filter(([,m])=>!(m.b.t>=m.board.b+6));const bd=m0.board,mvd=states.filter(([,m])=>!m.board||['t','b','l','r'].some(k=>Math.abs(m.board[k]-bd[k])>0.5));
    L.say(up.length>=14&&over.length===0&&mvd.length===0,P+'TC-RV64a the bubble stands under the board in all '+up.length+' states, its top at '+[...new Set(up.map(([,m])=>m.b.t))].join(', ')+' against the board\'s edge at '+(bd&&bd.b)+', and the board stands where it was',{over:over.map(([n,m])=>[n,m.b.t,m.board.b]),moved:mvd.map(([n,m])=>[n,m.board])});
    L.say(b.errs.filter(e=>!/RuntimeError: unreachable/.test(e)).length===0,P+'zero app errors',b.errs.slice(0,3));await b.close();}
});
