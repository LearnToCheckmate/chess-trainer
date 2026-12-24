'use strict';
// gates/regress/484-wait-line-long-names-and-line-numbers.js - THE WAIT LINE COUNTS MOVES, A LONG NAME STAYS ON THE SCREEN, AND THE ENGINE'S LINE HAS THE RIGHT MOVE NUMBERS. TC-RV62a..k.
//
// WHY [batch 18 #557 B8; jobs/review-wait-line-long-names-and-engine-line-numbers-2026-12-23, his answer B on question 267, 23 Dec 2026; the app audit's findings A3-06, A3-07 and
// A8-10]: while a review runs the 17-move reference game read "Analyzing move 1 of 33" and a 120-move game "move 10 of 240", with "about 20 seconds in all" under both; on the
// summary a 40-letter name with no space ran 200 points past the right edge, cut by the screen with no dots, and the players line took four lines; and at 18...Bb7+ of a drawn game
// the engine's line read "17. Kb5 Ba6+ 18. Kc6 Bb7+", moves already made, because the same position after 16...Bb7+ had been looked at first. What he agreed to: "(1) 'Analyzing
// move 9 of 17' counts moves, not half moves, and the first promise of time follows the game's length or is left out until the app has measured its pace. (2) On the summary each
// player's name is cut with dots on one line, as in the player bars. (3) The engine line is numbered from the move being shown, not from the first time its position was seen."
// THE ENGINE BRANCH: every launch passes ct_pool. Block 'wait' runs a real analysis for its first seconds (ct_pool 1, as gate 230) and stops; block 'line' needs the engine's own line of
// one position, whatever it is: the two visits must show the same moves under different numbers. Block 'names' opens its games from kept numbers (ct_evalcache).
// WHAT IT READS: the bundle under test (CT_APP). The wait line, the names and the engine's line are found by their words or by hooks from before this job.
//  TC-RV62a NODE how many moves a number of half-moves is, and the first promise of time by the game's length at all four depths, worked out by hand.
//  TC-RV62b the 17-move game: every reading of the wait line says "of 17", never past 17, and the move and the per cent agree.
//  TC-RV62c its first promise of time is about 10 seconds; a 120-move game reads "of 120" and promises about 1 minute, never 20 seconds.
//  TC-RV62d a 40-letter name with no space and a 52-letter one: each is on one line, inside the screen, cut with dots, the result still there; the line takes two lines at most.
//  TC-RV62e two ordinary names: the line reads as it did, "A vs B" and the result, no name cut.
//  TC-RV62f the summary does not scroll sideways, and nothing of the players line lies past the screen.
//  TC-RV62g DENOMINATOR the drawn game (its position after 16...Bb7+ comes back after 18...Bb7+): the engine's line is up at the first visit, from move 17.
//  TC-RV62h at 18...Bb7+ after that visit the line starts at move 19, with the same moves; back at 16...Bb7+ it starts at 17 again.
//  TC-RV62i the best three lines do the same: the first card opened reads its move with this visit's number.
//  TC-RV62k zero app errors.
// SIZES: 'wait' kunal761 and se; 'names' kunal761, se, w812h375 (a phone sideways, insets 0,21,47,47) and w1280h800; 'line' kunal761.
// KNOW ITS LIMIT: how long a review really takes is his phone's; the promise is the depth table's own time scaled, and it gives way to the measured time after 3 seconds.
// CT_G484_BLOCKS=<words,wait,names,line> and CT_G484_GEOS=<a,b> narrow the run (a scoped run is never the whole gate).
// CONTROL-RECORD: 7c7b51e7 2026-12-23 total=37 red=7 scope=trial:002214b1b10e how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/review-wait-line-long-names-and-engine-line-numbers-2026-12-23.json, break the-wait-line-counts-half-moves: the audit's A3-06 put back: the 17-move game reads 'move 1 of 33' and every length is promised about 20 seconds - red: TC-RV62a, TC-RV62b, TC-RV62c; the real code (bundle c969d3321fbb) 37 of 37 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-23 total=37 red=6 scope=trial:35dd317d0f39 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/review-wait-line-long-names-and-engine-line-numbers-2026-12-23.json, break a-long-name-runs-off-the-screen: the audit's A3-07 put back: a 40-letter name with no space runs past the right edge of the summary with no dots - red: TC-RV62d, TC-RV62f; the real code (bundle c969d3321fbb) 37 of 37 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-23 total=37 red=2 scope=trial:b7f474032e8f how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/review-wait-line-long-names-and-engine-line-numbers-2026-12-23.json, break a-repeated-position-keeps-its-old-numbers: the audit's A8-10 put back: a position met a second time shows its line with the numbers of the first visit - red: TC-RV62h, TC-RV62i; the real code (bundle c969d3321fbb) 37 of 37 in the same run
const L=require('../lib');const R=require('../drive/review');const fs=require('fs'),path=require('path');
const BLOCKS=(process.env.CT_G484_BLOCKS||'words,wait,names,line').split(',');const gl=(d)=>(process.env.CT_G484_GEOS||d).split(',');
const WG=gl('kunal761,se'),NG=gl('kunal761,se,w812h375,w1280h800'),LG=gl('kunal761');const INS='0,21,47,47';
const LONG120=(()=>{const c=[['Nf3','Nf6'],['Ng1','Ng8']];let s='';for(let i=0;i<120;i++)s+=(i+1)+'. '+c[i%2].join(' ')+' ';return '[White "Anna"]\n[Black "Boris"]\n[Result "1/2-1/2"]\n\n'+s+'1/2-1/2';})();
const W52='Maximilian-Alexander von Hohenzollern-Sigmaringen III',B40='W'.repeat(40);
const OP={evW:[41,34,33,38,55,54,81,90,137,139,127,118,210,208,208,204,155,192,281,289,389,496,525,526,529,542,584,602,603,626,99800,99900,99900,99950],ev2W:Array(34).fill(0),bU:Array(33).fill(null),aU:Array(33).fill(null)};
const DRAW='[White "Hamppe"]\n[Black "Meitner"]\n[Result "1/2-1/2"]\n\n1. e4 e5 2. Nc3 Bc5 3. Na4 Bxf2+ 4. Kxf2 Qh4+ 5. Ke3 Qf4+ 6. Kd3 d5 7. Kc3 Qxe4 8. Kb3 Na6 9. a3 Qxa4+ 10. Kxa4 Nc5+ 11. Kb4 a5+ 12. Kxc5 Ne7 13. Bb5+ Kd8 14. Bc6 b6+ 15. Kb5 Nxc6 16. Kxc6 Bb7+ 17. Kb5 Ba6+ 18. Kc6 Bb7+ 1/2-1/2';
const ckey=(s)=>{let h=5381;const str=s.join(' ')+'|sf18c';for(let i=0;i<str.length;i++)h=((h<<5)+h+str.charCodeAt(i))>>>0;return 'g'+h.toString(36)+'-'+s.length;};   // chess.jsx evalCacheKeyOf, as gates 82 and 83 replicate it
const cacheOf=(pgn,c)=>{const E=require('../engine-extract');const s=E.loadSANs(E.parsePGN(pgn)).plies.map(p=>p.san);const n=s.length;return {[ckey(s)]:{...(c||{evW:Array(n+1).fill(0),ev2W:Array(n+1).fill(0),bU:Array(n).fill(null),aU:Array(n).fill(null)}),at:Date.now()}};};

// ── reads, in the page ──
const WAIT=()=>{const t=[...document.querySelectorAll('div,span')].filter(e=>e.children.length===0&&e.getBoundingClientRect().height>0&&getComputedStyle(e).visibility!=='hidden').map(e=>(e.textContent||'').trim());
  return {prog:t.find(x=>/^Analyzing (move \d+ of|your game)/.test(x))||'',time:t.find(x=>/^(Quick|Deep|Deeper|Deepest) review\b/.test(x))||'',sum:!!document.querySelector('[data-ct="rev-summary"]')};};
// the players line: the smallest box that holds both names; every painted piece of its text, cut to what its own box lets show
const NAMES=([w,b])=>{const box=[...document.querySelectorAll('div,span')].filter(e=>{const t=e.textContent||'';return t.includes(w)&&t.includes(b)&&t.includes(' vs ')&&e.getBoundingClientRect().height>0&&e.closest('[data-ct="rev-summary"]');}).sort((p,q)=>p.textContent.length-q.textContent.length||(p.contains(q)?1:-1))[0];if(!box)return null;
  const o=[];const tw=document.createTreeWalker(box,NodeFilter.SHOW_TEXT);let n;while((n=tw.nextNode())){if(!/\S/.test(n.data))continue;const g=document.createRange();g.selectNodeContents(n);const rs=[...g.getClientRects()].filter(q=>q.width>0.5);let clip=null;for(let e=n.parentElement;e&&e!==box.parentElement;e=e.parentElement){const c=getComputedStyle(e);if(/hidden|clip/.test(c.overflowX)){clip={r:e.getBoundingClientRect().right,l:e.getBoundingClientRect().left,dots:c.textOverflow==='ellipsis'&&c.whiteSpace==='nowrap',cut:e.scrollWidth>e.clientWidth+0.5};break;}}
    o.push({t:n.data.trim(),lines:new Set(rs.map(q=>Math.round(q.top))).size,l:Math.min(...rs.map(q=>q.left)),r:Math.max(...rs.map(q=>q.right)),seenR:Math.min(clip?clip.r:1e9,Math.max(...rs.map(q=>q.right))),top:Math.min(...rs.map(q=>q.top)),clip});}
  const q=box.getBoundingClientRect(),col=box.closest('[data-ct="rev-summary"]').querySelector('.scroll'),cq=col.getBoundingClientRect();
  return {text:(box.innerText||'').replace(/\s+/g,' ').trim(),parts:o,box:[q.left,q.top,q.right,q.bottom].map(v=>Math.round(v*10)/10),h:Math.round(q.height*10)/10,rows:(()=>{const t=o.map(x=>x.top).sort((p,q)=>p-q);let k=t.length?1:0;for(let i=1;i<t.length;i++)if(t[i]-t[i-1]>6)k++;return k;})(),vw:innerWidth,side:[col.scrollWidth,col.clientWidth],colR:Math.round(cq.right*10)/10};};
// the engine's line as he reads it: a piece is drawn as an icon there, whose letter is in its data-san-piece
const LINE=()=>{const txt=(n)=>{let o='';n.childNodes.forEach(c=>{if(c.nodeType===3)o+=c.nodeValue;else if(c.nodeType===1){const q=c.getAttribute('data-san-piece');o+=q?q:txt(c);}});return o;};const e=document.querySelector('[data-ct="rev-engline-moves"]');return e?txt(e).replace(/\s+/g,' ').trim():null;};

L.run(async()=>{
  // ════════ the words ════════
  if(BLOCKS.includes('words')){
    const src=fs.readFileSync(process.env.CT_SRC||path.join(__dirname,'..','..','chess.jsx'),'utf8').split('\n');const line=(s)=>src.find(l=>l.startsWith(s))||'';let F=null,err='';
    try{const a=line('const waitMoves='),b=line('function waitAllTxt(');if(a&&b)F=Function('const revLevel=(v)=>{const n=Math.round(Number(v));return (n>=0&&n<4)?n:0;};'+a+b+';return {waitMoves,waitAllTxt};')();}catch(x){err=String(x).slice(0,140);}
    const bad=[];let n=0;const T=(g,w,k)=>{n++;if(g!==w)bad.push([k,g,w]);};
    if(F){for(const [h,b,w] of [[0,false,0],[1,false,1],[2,false,1],[3,false,2],[33,false,17],[34,false,17],[240,false,120],[1,true,1],[2,true,2],[3,true,2],[0,true,0]])T(F.waitMoves(h,b),w,h+' half-moves'+(b?', Black first':''));
      for(const [lv,m,w] of [[0,1,'about 10 seconds'],[0,17,'about 10 seconds'],[0,35,'about 20 seconds'],[0,60,'about 30 seconds'],[0,95,'about 50 seconds'],[0,120,'about 1 minute'],[1,17,'about 30 seconds'],[1,35,'about 1 minute'],[1,120,'about 3 minutes'],[2,17,'about 1 minute'],[2,35,'about 3 minutes'],[2,120,'about 10 minutes'],[3,17,'about 4 minutes'],[3,35,'about 8 minutes'],[3,120,'about 27 minutes']])T(F.waitAllTxt(lv,m),w+' in all','depth '+lv+', '+m+' moves');}
    L.say(!!F&&!err&&n===26&&bad.length===0,'TC-RV62a NODE the moves in a number of half-moves, and the first promise of time by the game\'s length at the four depths: '+n+' worked out by hand'+(F?'':' (the app has no such words)'),{err,bad:bad.slice(0,4)});
  }
  // ════════ the wait line ════════
  if(BLOCKS.includes('wait'))for(const geo of WG){const g=geo+': ';let e='';const b=await L.launch(L.geoOpts({geo,dev:false,name:'b484-wait-'+geo,store:{ct_pool:'1'}}));await b.open();
    const watch=async(pgn,ms,to)=>{await R.openAdd(b);await b.page.locator('textarea').first().fill(pgn);await b.tapText(/^⚡ Analyze [Gg]ame$/,{wait:60});const o=[];const t0=Date.now();let first=0;
      for(;;){const s=await b.page.evaluate(WAIT);if(s.prog){if(!first)first=Date.now();o.push(s);const p=/(\d+)%$/.exec(s.prog);if(p&&+p[1]>=to)break;}if(s.sum||Date.now()-t0>45000||(first&&Date.now()-first>ms))break;await b.page.waitForTimeout(120);}return o;};
    const stop=async()=>{try{await b.tapText(/^Stop$/,{wait:300});await b.tapText(/^Stop review$/,{wait:600});}catch(x){L.note(g+'stop: '+String(x).slice(0,80));}};
    try{await b.tile('Review');await b.settle(500);const a=await watch(R.PGN_OPERA,9000,40);if(geo==='kunal761')await b.shot('rv62-wait-line-'+geo);
      const M=a.map(s=>/^Analyzing move (\d+) of (\d+) \u00b7 (\d+)%$/.exec(s.prog)).filter(Boolean).map(m=>[+m[1],+m[2],+m[3]]);
      L.say(M.length>=3&&M.every(m=>m[1]===17&&m[0]>=1&&m[0]<=17&&Math.abs(m[0]-Math.max(1,Math.ceil(m[2]*0.17)))<=1)&&M[M.length-1][0]>M[0][0],g+'TC-RV62b the 17-move game counts its moves: '+M.length+' readings, from "'+(a[0]&&a[0].prog)+'" to "'+(a.length&&a[a.length-1].prog)+'"',M.slice(0,12));
      const inAll=a.filter(s=>/in all$/.test(s.time)).map(s=>s.time);L.say(inAll.length>0&&inAll.every(t=>t==='Quick review \u00b7 about 10 seconds in all'),g+'TC-RV62c its first promise of time: "'+(inAll[0]||(a[0]&&a[0].time))+'"',[...new Set(a.map(s=>s.time))]);
      await stop();await b.settle(500);const c=await watch(LONG120,2500,8);const t=[...new Set(c.map(s=>s.time))];
      L.say(c.length>0&&c.every(s=>/^Analyzing move \d+ of 120 \u00b7 \d+%$/.test(s.prog))&&c[0].time==='Quick review \u00b7 about 1 minute in all'&&c.every(s=>!/20 seconds/.test(s.time)),g+'TC-RV62c a 120-move game reads "'+(c[0]&&c[0].prog)+'" and promises "'+(c[0]&&c[0].time)+'", never 20 seconds',{prog:c.slice(0,4).map(s=>s.prog),t});
      await stop();
    }catch(x){e=String(x&&x.message||x).split('\n')[0].slice(0,200);}
    L.say(!e,g+'TC-RV62 the watch over two reviews reached its end'+(e?' ('+e+')':''),e);L.say(b.errs.length===0,g+'TC-RV62k zero app errors (the wait line)',b.errs.slice(0,3));await b.close();
  }
  // ════════ the names ════════
  if(BLOCKS.includes('names'))for(const geo of NG){const g=geo+': ';let e='';const b=await L.launch(L.geoOpts({geo,dev:false,name:'b484-names-'+geo,...(/^w812/.test(geo)?{realInsets:INS}:{}),store:{ct_pool:'3',ct_evalcache:cacheOf(R.PGN_OPERA,OP)}}));await b.open();
    const inside=(r)=>r.parts.every(p=>p.l>=-0.5&&p.seenR<=r.vw+0.5&&p.seenR<=r.colR+0.5);
    try{await R.importPgn(b,R.PGN_OPERA.replace(/\[White "[^"]*"\]/,'[White "'+W52+'"]').replace(/\[Black "[^"]*"\]/,'[Black "'+B40+'"]'),60000);
      const r=await b.page.evaluate(NAMES,[W52,B40]);if(geo==='kunal761'||geo==='se')await b.shot('rv62-long-names-'+geo);const wp=r&&r.parts.find(p=>p.t===W52),bp=r&&r.parts.find(p=>p.t===B40),rs=r&&r.parts.find(p=>/1-0$/.test(p.t));
      const one=(p)=>!!p&&p.lines===1&&p.seenR<=r.vw+0.5&&((!!p.clip&&p.clip.cut&&p.clip.dots)||p.r<=r.colR+0.5);
      L.say(one(wp)&&one(bp)&&bp.clip&&bp.clip.cut&&!!rs&&rs.lines===1&&rs.r<=r.colR+0.5&&r.rows<=2,g+'TC-RV62d a 52-letter name and a 40-letter one with no space: each on one line inside the screen, cut with dots, the result beside them; '+(r&&r.rows)+' line(s) in all ('+(r&&r.h)+' points)',r);
      L.say(!!r&&inside(r)&&r.side[0]<=r.side[1],g+'TC-RV62f nothing of the players line lies past the screen ('+(r&&Math.round(Math.max(...r.parts.map(p=>p.seenR))))+' of '+(r&&r.vw)+'), and the summary does not scroll sideways ('+(r&&r.side.join(' in '))+')',r&&r.side);
      await R.importPgn(b,R.PGN_OPERA.replace(/\[White "[^"]*"\]/,'[White "Anna1998"]').replace(/\[Black "[^"]*"\]/,'[Black "BorisTheRook"]'),60000);const q=await b.page.evaluate(NAMES,['Anna1998','BorisTheRook']);
      L.say(!!q&&q.text==='Anna1998 vs BorisTheRook \u00b7 1-0'&&q.rows===1&&q.parts.every(p=>!p.clip||!p.clip.cut)&&inside(q),g+'TC-RV62e two ordinary names read as they did, on one line, neither cut: "'+(q&&q.text)+'"',q);
    }catch(x){e=String(x&&x.message||x).split('\n')[0].slice(0,200);}
    L.say(!e,g+'TC-RV62 the two summaries came up'+(e?' ('+e+')':''),e);L.say(b.errs.length===0,g+'TC-RV62k zero app errors (the names)',b.errs.slice(0,3));await b.close();
  }
  // ════════ the engine's line, at a position met twice ════════
  if(BLOCKS.includes('line'))for(const geo of LG){const g=geo+': ';let e='';const b=await L.launch(L.geoOpts({geo,dev:false,name:'b484-line-'+geo,store:{ct_pool:'3',ct_evalcache:cacheOf(DRAW)}}));await b.open();
    const bare=(t)=>String(t||'').replace(/\d+\.+\s*/g,'').replace(/\s+/g,' ').trim();
    const lineAt=async(p)=>{await R.goPly(b,p);await R.gradeSheet(b,true);let t=null;for(let i=0;i<60;i++){t=await b.page.evaluate(LINE);if(t&&/^\d+\./.test(t))break;await b.page.waitForTimeout(400);}await b.settle(300);return b.page.evaluate(LINE);};
    const card=async()=>{for(let i=0;i<50;i++){const n=await b.page.evaluate(()=>[...document.querySelectorAll('[data-ct="rev-line-card"]')].filter(x=>x.getBoundingClientRect().width>0&&/[a-h][1-8]/.test(x.innerText||'')).length);if(n>=2)break;await b.page.waitForTimeout(400);}
      try{await b.page.locator('[data-ct="rev-line-card"]:visible').first().click({timeout:4000});}catch(x){return null;}await b.settle(500);const t=await b.page.evaluate(()=>{const x=document.querySelector('[data-ct="rev-line-head"]');return x?(x.innerText||'').replace(/\s+/g,' ').trim():null;});
      try{await b.page.locator('[data-ct="rev-line-close"]:visible').first().click({timeout:3000});}catch(x){}await b.settle(300);return t;};
    try{await R.importPgn(b,DRAW,60000);await R.startReview(b);await R.engineSet(b,true);const t1=await lineAt(32);
      L.say(/^17\. ?K\S+/.test(t1||''),g+'TC-RV62g DENOMINATOR after 16...Bb7+ the engine\'s line is up, from move 17: "'+t1+'"',{t1});
      await R.gradeSheet(b,false);const k1=await card();const t2=await lineAt(36);if(geo==='kunal761')await b.shot('rv62-line-at-18-Bb7-'+geo);await R.gradeSheet(b,false);const k2=await card();const t3=await lineAt(32);
      L.say(/^19\. ?K\S+/.test(t2||'')&&bare(t2)===bare(t1)&&/^17\. /.test(t3||'')&&bare(t3)===bare(t1),g+'TC-RV62h after 18...Bb7+ the same moves start at 19: "'+t2+'"; back at 16...Bb7+ at 17: "'+t3+'"',{t1,t2,t3});
      L.say(/\b17\.K/.test(k1||'')&&/\b19\.K/.test(k2||'')&&bare(k1)===bare(k2),g+'TC-RV62i the first of the best three lines does the same: "'+k1+'" and "'+k2+'"',{k1,k2});
    }catch(x){e=String(x&&x.message||x).split('\n')[0].slice(0,200);}
    L.say(!e,g+'TC-RV62 the walk over the drawn game reached its end'+(e?' ('+e+')':''),e);L.say(b.errs.length===0,g+'TC-RV62k zero app errors (the engine\'s line)',b.errs.slice(0,3));await b.close();
  }
},'484-wait-line-long-names-and-line-numbers');
