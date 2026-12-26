'use strict';
// gates/regress/553-each-grade-explains-itself-on-a-tap.js - TC-RV77 (US-R368)
// RV77 (batch 18 #557, seat B8), jobs/each-grade-explains-itself-on-a-tap-2026-12-23, from the second app audit of 23 Dec 2026 (docs/app-audit-2-words, finding B4-01, checked by a second agent).
// His "Go" on that audit, Wed 23 Dec 2026.
// WHY. The summary of every review lists ten grades with a count each, and the cards of the games list show four of them as bare marks (!!, a star, !, ??). Nothing said what one meant, so a player
// rated 600 could not tell a Miss from a Mistake.
// IN NODE (block rules): the lines as they stand in chess.jsx (CT_SRC, else the repository's) against the functions that give the grades (gates/engine-extract.js), run here.
//  TC-RV77a DENOMINATOR eleven lines: the ten names of the summary's ladder and Forced, and none more; each at most 90 letters, with no word of the engine room.
//  TC-RV77b the bands. A played move that is not the engine's is graded by what it cost in winning chances: walked from 0 to 100 in tenths, Excellent, Good, Inaccuracy, Mistake and Blunder follow on
//           from each other in that order, so "almost as good", "a little short", "a small slip", "a clear step down" and "threw away" say more and more; and the part Blunder's line names (a
//           quarter) is the number Blunder starts at.
//  TC-RV77c Best and Forced: the engine's own move is Best whatever it cost, a move with no other is Forced, and Forced has no count on the summary.
//  TC-RV77d Great: the engine's own move is Great from the point where the second choice is a whole step worse (10 of 100 chances, where a Mistake starts), and Best before it.
//  TC-RV77e Miss: only after a slip of the other side, and one as large as a Mistake; the same move with none before it is graded by its cost.
//  TC-RV77f Blunder's second half: a move that lets the other side force mate from five pawns down is a Blunder, though the chances alone would say less.
//  TC-RV77g Brilliant: a best move that gives nothing is not Brilliant, and the kinds the app names are named in the line.
// IN THE BROWSER, his own game opened from recorded engine numbers, no engine searched.
//  TC-RV77h (summary: his phone, 320x568, his phone sideways, 568x320, an iPad and a computer window) each of the ten names, tapped where it stands, opens the white bubble with its line, whole, on the
//           screen, clear of the name; Best has Forced's line under it. It goes by its close, by a tap beside it, by Escape or by a scroll.
//  TC-RV77i each name answers in a square of 44 around its middle.
//  TC-RV77j nothing moves: every row, count and button of the summary stands where it stood, before, during and after.
//  TC-RV77k (must not) a count still opens its move and no line.
//  TC-RV77l (list: his phone and 320x568, with four games and with ten) a ? beside Your games, or beside the name box, opens the four marks in the order of a card's boxes, each with its line, whole;
//           the ? answers in a square of 44, and nothing on the list moves. With ten games on 320x568 it stands with the filter's chips. "Latest first" is gone, and Your games stands on one line.
//  TC-RV77m zero app errors.
// KNOW ITS LIMIT: whether a line is the plainest there could be is a matter for his eye. That a Brilliant is worth its name is gate 116's.
// CT_G553_BLOCKS=rules,summary,list CT_G553_GEOS=kunal761,se run parts of it (never the graded run).
// THE ENGINE BRANCH [batch 18 QA49, B17]: the launches of the list pass ct_pool '3' and the summary is a kept review (drive/review ownStore), so no line waits for an engine; the node lines ask the functions that give the grades, not a search. The single worker and the built-in engine (the launch option engineFail; gates 34, 86, 110 and 146) are not run.
// CONTROL-RECORD: c77f21c3 2026-12-26 total=7 red=1 scope=env:CT_G553_BLOCKS=rules how=#557 QA49 (batch 18, B17), in Node, no browser: gates/pairs/jobs/each-grade-explains-itself-on-a-tap-2026-12-23.json, break blunder-says-half-the-chances: the line for Blunder says half of the chances, and the app calls a move that from a quarter on - red: TC-RV77b; the code as it stands 7 of 7 in the same scope
const L=require('../lib');const R=require('../drive/review');const E=require('../engine-extract');const fs=require('fs'),path=require('path');
const BLOCKS=(process.env.CT_G553_BLOCKS||'rules,summary,list').split(',');const on=(k)=>BLOCKS.includes(k);
const SIZES={kunal761:{geo:'kunal761'},se:{geo:'se'},w812h375:{geo:'w812h375',realInsets:'0,21,47,47'},w568h320:{geo:'w568h320'},w820h1180:{geo:'w820h1180'},w1280h800:{geo:'w1280h800'}};
const SAY={kunal761:'his phone',se:'320x568',w812h375:'his phone sideways',w568h320:'568x320',w820h1180:'820x1180',w1280h800:'1280x800'};
const GEOS=(process.env.CT_G553_GEOS||Object.keys(SIZES).join(',')).split(',').filter(x=>SIZES[x]);
const few=(l)=>l.length?': '+l.slice(0,4).join('; '):'';const arm=(T,e)=>L.say(false,T+'the arm stopped: '+String(e&&e.message||e).split('\n')[0].slice(0,220));
const SRC=(()=>{try{return fs.readFileSync(process.env.CT_SRC||path.join(__dirname,'..','..','chess.jsx'),'utf8').split('\n');}catch(e){return [];}})();
const APP=(()=>{try{const one=(n)=>{const l=SRC.find(x=>x.startsWith('const '+n+'='));if(!l)throw new Error('chess.jsx has no '+n);return l;};return Function(one('GRADE_SAY')+'\n'+one('GRADE_MARKS')+'\n;return {SAY:GRADE_SAY,MARKS:GRADE_MARKS};')();}catch(e){return {SAY:{},MARKS:[],err:String(e.message||e)};}})();
const TEN=['Brilliant','Great','Best','Excellent','Good','Book','Inaccuracy','Miss','Mistake','Blunder'];

function rules(){const T='node: ',S=APP.SAY,names=Object.keys(S),lad=E.GRADE_LADDER.map(g=>g[0]);
  const jargon=/\b(elo|engine line|eval|centipawn|depth|PV|win ?%|percent|tactical|ply)\b/i,long=names.filter(n=>S[n].length>90||!/^[A-Z].*\.$/.test(S[n])||jargon.test(S[n]));
  L.say(!APP.err&&lad.join()===TEN.join()&&names.slice().sort().join()===TEN.concat('Forced').sort().join()&&long.length===0,T+'TC-RV77a DENOMINATOR '+names.length+' lines, for the ten names of the summary and Forced, each at most 90 letters and plain'+few(long)+(APP.err?' ('+APP.err+')':''),S);if(APP.err)return;
  {const at={},seq=[];let was='';for(let k=0;k<=1000;k++){const d=k/10,g=E.classifyMove(d,false,20,true).label;if(g!==was){seq.push(g);at[g]=d;was=g;}}
    const PART={half:50,third:100/3,quarter:25,fifth:20,tenth:10},w=(/\ba (half|third|quarter|fifth|tenth)\b/.exec(S.Blunder)||[])[1];
    L.say(seq.join()==='Excellent,Good,Inaccuracy,Mistake,Blunder'&&!!w&&at.Blunder===PART[w]&&/^Almost as good/.test(S.Excellent)&&/^A little short/.test(S.Good)&&/^A small slip/.test(S.Inaccuracy)&&/^A clear step down/.test(S.Mistake)&&/^It threw away/.test(S.Blunder),
      T+'TC-RV77b by what a move cost, out of 100 chances: '+seq.map(g=>g+' from '+at[g]).join(', ')+'; Blunder\'s line says "a '+(w||'?')+' or more"',at);}
  {const best=[0,4,30,90].map(d=>E.classifyMove(d,true,20,true).label),one=[0,4,30,90].map(d=>E.classifyMove(d,false,1,true).label);
    L.say(best.every(x=>x==='Best')&&one.every(x=>x==='Forced')&&!lad.includes('Forced')&&/first choice/.test(S.Best)&&/^The only legal move/.test(S.Forced)&&/counts leave it out/.test(S.Forced),T+'TC-RV77c the engine\'s own move is Best whatever it cost, a move with no other is Forced, and Forced has no count among the '+lad.length,{best,one});}
  const sq=(s)=>['abcdefgh'.indexOf(s[0]),8-(+s[1])],mv=(p,f,t)=>E.getLegal(p).find(m=>m.fc===sq(f)[0]&&m.fr===sq(f)[1]&&m.tc===sq(t)[0]&&m.tr===sq(t)[1]);
  const start=E.initGame(),P=(k)=>E.winPct(k);const grade=(from,to,before,after,ev2,bu,h)=>{const m=mv(start,from,to);return E.sfGradePly(start,m,before,after,ev2,bu,null,null,1,false,Object.assign({positions:[start],i:0},h||{})).cls.label;};
  {let from=null;for(let c=50;c>-900;c--){if(grade('e2','e4',50,50,c,'e2e4')==='Great'){from=c;break;}}const gap=from==null?null:P(50)-P(from),before=from==null?'':grade('e2','e4',50,50,from+1,'e2e4'),mis=(()=>{for(let k=0;k<=1000;k++)if(E.classifyMove(k/10,false,20,true).label==='Mistake')return k/10;return null;})();
    L.say(from!=null&&gap>=mis&&gap<mis+0.2&&before==='Best'&&/engine.s choice/.test(S.Great)&&/every other move was clearly worse/.test(S.Great)&&!/\bonly\b/.test(S.Great)/* RE-KEYED [the second reader's finding 5, 24 Dec 2026]: it said 'The only good move here', and of 83 Great moves in his 40 games 34 had a second that still won, which their own sentence says */,T+'TC-RV77d Great begins where the second choice is '+(gap==null?'?':gap.toFixed(2))+' of 100 chances worse, a whole Mistake ('+mis+'); a hundredth of a pawn before that it reads '+before,{from,gap,mis});}
  {const cost=(()=>{for(let a=300;a>-300;a--)if(E.winDrop(300,a,'w')>=12)return a;})(),lab=(d)=>grade('a2','a3',300,cost,280,'e2e4',{prevDrop:d}),none=lab(0);let at=null;for(let k=0;k<=400;k++)if(lab(k/10)==='Miss'){at=k/10;break;}
    L.say(at!=null&&at>=10&&none==='Mistake'&&/just slipped/.test(S.Miss),T+'TC-RV77e the same move is a Miss from the point where the other side had just thrown away '+at+' of 100 chances, and with no slip before it a '+none,{at,none,cost});}
  {const low=E.winDrop(-500,-99900,'w'),l=E.mateLadder(-500,'w').label,by=E.classifyMove(low,false,20,true).label;L.say(l==='Blunder'&&by!=='Blunder'&&/let the other side force mate/.test(S.Blunder),T+'TC-RV77f a move that lets the other side force mate from five pawns down is a '+l+', though it threw away only '+low.toFixed(1)+' of 100 chances (a '+by+' by that alone)',{low,l,by});}
  {const kinds=Object.keys(E.BRIL_KIND_NAME),g=E.brilliantGate(start,mv(start,'e2','e4'),0,0.5,0.5,0.3);L.say(kinds.length>=15&&!(g&&g.ok)&&/gives something up on purpose/.test(S.Brilliant),T+'TC-RV77g a best move that gives nothing (1.e4) is not Brilliant; the app\'s '+kinds.length+' kinds: '+kinds.map(k=>E.BRIL_KIND_NAME[k]).join(', '),{ok:g&&g.ok,why:g&&(g.why||g.reason)});}}

// ── the screen ──
const TELL=()=>{const e=document.querySelector('[role="dialog"][aria-label$=" means"],[role="dialog"][aria-label="What the marks mean"]');if(!e)return null;const q=e.getBoundingClientRect(),r1=(x)=>Math.round(x*10)/10;const mid=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);
  const rows=[...e.children].filter(x=>x.tagName!=='BUTTON'&&(x.innerText||'').trim()).map(x=>{const s=[...x.children],t=s[s.length-1];return {mark:(s[0].innerText||'').trim(),t:(t.innerText||'').replace(/\s+/g,' ').trim(),cut:t.scrollWidth>t.clientWidth+1&&getComputedStyle(t).display!=='inline',pt:parseFloat(getComputedStyle(t).fontSize)};});
  const x=[...e.querySelectorAll('button')].map(z=>{const v=z.getBoundingClientRect();return [r1(v.width),r1(v.height)];});
  return {l:r1(q.left),t:r1(q.top),r:r1(q.right),b:r1(q.bottom),rows,
    /* over: words of the bubble that stand outside its white box. RE-KEYED [batch 18 B41, 24 Dec 2026; fourteen red lines in its first run in a browser, each of the ten names at every size; found by reading, not run since]: it asked the box's own scroll
       height, which counts the tail, a child that sticks 8 points out under the box wherever the bubble stands over the name, and no bubble with a tail below could pass. Each line of the words is held to the box now */
    over:[...e.children].some(x=>{if(x.tagName==='BUTTON'||!(x.innerText||'').trim())return false;const g=document.createRange();g.selectNodeContents(x);return [x.getBoundingClientRect(),...g.getClientRects()].some(v=>v.width>0&&(v.left<q.left-0.5||v.right>q.right+0.5||v.top<q.top-0.5||v.bottom>q.bottom+0.5));}),
    deep:[e.scrollHeight,e.clientHeight],top:!!mid&&e.contains(mid),bg:getComputedStyle(e).backgroundColor,x,vw:innerWidth,vh:innerHeight};};
const PLACES=(sel)=>{const e=document.querySelector(sel);if(!e)return [];const sc=[...e.querySelectorAll('.scroll')].concat(document.getElementById('root'))[0];return [sc?sc.scrollTop:0].concat([...e.querySelectorAll('button,[role="button"],span,div')].filter(x=>x.getBoundingClientRect().width>0).map(x=>{const q=x.getBoundingClientRect();return [q.left,q.top,q.width,q.height].map(v=>Math.round(v*2)/2).join(',');}));};
// a grade's name, brought on the screen, and what answers in the 44 square round its middle
const NAME=async([n,sel])=>{const all=[...document.querySelectorAll(sel+' [role="button"],'+sel+' button')],e=all.find(x=>(x.innerText||'').replace(/^[^A-Za-z]+/,'').trim()===n);if(!e)return null;e.scrollIntoView({block:'center'});await new Promise(r=>setTimeout(r,120));const q=e.getBoundingClientRect();
  const cx=q.left+q.width/2,cy=q.top+q.height/2,miss=[];for(const dx of [-21.5,0,21.5])for(const dy of [-21.5,0,21.5]){const h=document.elementFromPoint(cx+dx,cy+dy);if(!(h&&(h===e||e.contains(h))))miss.push(dx+','+dy);}
  const g=document.createRange();const t=[...e.querySelectorAll('span')].concat(e).find(x=>[...x.childNodes].some(c=>c.nodeType===3&&c.data.trim()===n));g.selectNodeContents(t);const z=g.getBoundingClientRect();return {x:cx,y:cy,w:q.width,h:q.height,miss,ink:{l:z.left,t:z.top,r:z.right,b:z.bottom}};};
async function summary(g){const T=SAY[g]+': ',b=await L.launch(L.geoOpts(Object.assign({},SIZES[g],{dev:false,name:'g553-sum-'+g,store:R.ownStore()})));
  try{await b.open();await b.settle(500);await R.openOwn(b,'wonW');const S='[data-ct="rev-summary"]',bad=[],reach=[],moved=[],got=[],deep=new Set();let k=0;
    for(const n of TEN){const at=await b.page.evaluate(NAME,[n,S]);if(!at){bad.push(n+' is not a name to tap');continue;}if(at.miss.length)reach.push(n+' misses '+at.miss.join(' and '));
      const p0=await b.page.evaluate(PLACES,S);await b.page.mouse.click(at.x,at.y);await b.settle(260);const s=await b.page.evaluate(TELL),p1=await b.page.evaluate(PLACES,S);if(n==='Brilliant'||n==='Best'||n==='Blunder')await b.shot('557-rv77-'+n.toLowerCase()+'-'+g);
      const want=(n==='Best'?['Best','Forced']:[n]).map(x=>x+'. '+APP.SAY[x]);
      if(!s)bad.push(n+' opens nothing');else{got.push(n);deep.add(s.deep.join(' for '));if(s.rows.map(x=>x.t).join('|')!==want.join('|'))bad.push(n+' says "'+s.rows.map(x=>x.t).join(' | ')+'"');if(s.over||s.rows.some(x=>x.cut||x.pt<14))bad.push(n+' is cut or small');if(s.l<0||s.t<0||s.r>s.vw+0.5||s.b>s.vh+0.5||!s.top)bad.push(n+' is not whole on the screen ('+[s.l,s.t,s.r,s.b].join(', ')+')');
        if(!(s.b<=at.ink.t+1||s.t>=at.ink.b-1))bad.push(n+' lies over its own name');if(!s.x.length||s.x.some(x=>x[0]<43.5||x[1]<43.5))bad.push(n+' has no close of 44');}
      if(p0.join('|')!==p1.join('|'))moved.push(n);
      const how=k++%4;await b.settle(200);if(how===0)await b.page.locator('[role="dialog"] button[aria-label="Close"]').last().click({timeout:4000});else if(how===1)await b.page.mouse.click(Math.max(2,(s?s.l:20)-6),s?(s.t>60?s.t-20:s.b+20):20);else if(how===2)await b.page.keyboard.press('Escape');else await b.page.mouse.wheel(0,30);await b.settle(260);
      if(await b.page.evaluate(TELL))bad.push(n+' does not go by '+['its close','a tap beside it','Escape','a scroll'][how]);if(how!==3){const p2=await b.page.evaluate(PLACES,S);if(p0.join('|')!==p2.join('|'))moved.push(n+' once closed');}}
    L.note(T+'the scroll height of these bubbles, tail and all, and their own: '+[...deep].slice(0,6).join('; '));
    L.say(got.length===10&&bad.length===0,T+'TC-RV77h each of the ten names opens its line in the white bubble, whole and clear of the name, and the four ways out all work'+few(bad),bad);
    L.say(got.length===10&&reach.length===0,T+'TC-RV77i each name answers in a square of 44 round its middle'+few(reach),reach);
    L.say(got.length===10&&moved.length===0,T+'TC-RV77j nothing of the summary moves while a line is open or when it goes'+few(moved),moved);
    const c=await b.page.evaluate(async()=>{const x=[...document.querySelectorAll('[data-ct="rev-summary"] button')].find(e=>!e.disabled&&/^\d+$/.test((e.innerText||'').trim())&&e.getBoundingClientRect().width>1);if(!x)return null;x.scrollIntoView({block:'center'});await new Promise(r=>setTimeout(r,120));const q=x.getBoundingClientRect();return {x:q.left+q.width/2,y:q.top+q.height/2,n:x.innerText.trim()};});
    if(c)await b.page.mouse.click(c.x,c.y);await b.settle(700);const s=await b.page.evaluate(TELL),mvs=await R.inMoves(b);L.say(!!c&&!s&&mvs,T+'TC-RV77k (must not) a count ('+(c&&c.n)+') opens its move and no line',{c,mvs});
  }catch(e){arm(T+'TC-RV77h ',e);}
  L.say(b.errs.length===0,T+'TC-RV77m the summary: zero app errors',b.errs.slice(0,3));await b.close();}
const DAY=86400000,GAMES=(n)=>{const g=[];for(let i=0;i<n;i++)g.push({src:'cc',acct:'jfiddler1112',pgn:R.PGN_OPERA,white:'Jfiddler1112',black:'Opponent'+i,wr:(i%3?'win':'checkmated'),tc:'blitz',date:Date.now()-(i+1)*DAY});return g;};
async function list(g,n){const T=SAY[g]+', '+n+' games: ',b=await L.launch(L.geoOpts(Object.assign({},SIZES[g],{dev:false,name:'g553-list-'+g+'-'+n,store:{ct_pool:'3',ct_acctask_swept:'1',ct_accts:['cc:jfiddler1112'],ct_acctgames:{'cc:jfiddler1112':GAMES(n)},ct_bril_reset_v1:'1'}})));
  try{await b.open();await b.tile('Review');await b.settle(1100);const deep=g==='se'&&n>6;if(deep){await b.tapCt('gf-toggle',400);}
    const at=await b.page.evaluate(async()=>{const e=document.querySelector('button[aria-label="What the marks on a game mean"]');if(!e||e.getBoundingClientRect().width<1)return null;e.scrollIntoView({block:'center'});await new Promise(r=>setTimeout(r,120));const q=e.getBoundingClientRect(),cx=q.left+q.width/2,cy=q.top+q.height/2,miss=[];
      for(const dx of [-21.5,0,21.5])for(const dy of [-21.5,0,21.5]){const h=document.elementFromPoint(cx+dx,cy+dy);if(!(h&&(h===e||e.contains(h))))miss.push(dx+','+dy);}
      const ti=[...document.querySelectorAll('span')].find(x=>x.children.length===0&&(x.textContent||'').trim()==='Your games'&&x.getBoundingClientRect().width>1),c=document.querySelector('[data-ct="game-row"]'),marks=c?[...c.querySelectorAll('span,div')].filter(x=>x.children.length===0&&/^(!!|\u2605|!|\?\?) (-|\d+)$/.test((x.textContent||'').trim())).map(x=>x.textContent.trim().split(' ')[0]):[];   /* a box holds its mark and its count in one text since RV60 */
      return {x:cx,y:cy,miss,t:(e.innerText||'').trim(),title:ti?{h:ti.getBoundingClientRect().height,one:ti.getClientRects().length===1}:null,late:/latest first/.test(document.body.innerText||''),marks,box:(()=>{const i=document.querySelector('input[aria-label="Filter by player name"]');if(!i)return null;const s=getComputedStyle(i),v=document.createElement('canvas').getContext('2d');v.font=s.fontWeight+' '+s.fontSize+' '+s.fontFamily;return {say:i.placeholder,need:Math.round(v.measureText(i.placeholder).width),has:Math.round(i.offsetWidth-parseFloat(s.borderLeftWidth)-parseFloat(s.borderRightWidth)-parseFloat(s.paddingLeft)-parseFloat(s.paddingRight)) /* [WB6, 24 Dec 2026] an INPUT's clientWidth is its text's room already in this Chromium (a box of 100 with 10 and 10 of padding reads 80), so its padding was taken off twice */};})()};});
    if(!at){L.say(false,T+'TC-RV77l there is no ? for the four marks');await b.close();return;}
    const p0=await b.page.evaluate(PLACES,'[data-ct="games-section"]');await b.page.mouse.click(at.x,at.y);await b.settle(300);const s=await b.page.evaluate(TELL),p1=await b.page.evaluate(PLACES,'[data-ct="games-section"]');await b.shot('557-rv77-marks-'+g+'-'+n);
    const want=['Brilliant','Best','Great','Blunder'].map(x=>x+'. '+APP.SAY[x]);
    L.say(!!s&&s.rows.map(x=>x.t).join('|')===want.join('|')&&!s.over&&s.top&&s.l>=0&&s.t>=0&&s.r<=s.vw+0.5&&s.b<=s.vh+0.5&&s.rows.every(x=>!x.cut&&x.pt>=14),T+'TC-RV77l the ? opens the four marks, each with its line, whole ('+(s?s.rows.map(x=>x.mark).join(' '):'nothing')+')',s);
    L.say(!!s&&at.marks.slice(0,4).join()===s.rows.map(x=>x.mark).join()&&s.rows.length===4,T+'TC-RV77l in the order of the boxes on a card ('+at.marks.slice(0,4).join(' ')+')',at.marks);
    L.say(at.miss.length===0&&p0.length>5&&p0.join('|')===p1.join('|'),T+'TC-RV77l it answers in a square of 44, and nothing on the list moves'+few(at.miss),{miss:at.miss});
    L.say(!at.late&&(n>6?!!at.box&&at.box.need<=at.box.has+0.5:!!at.title&&at.title.one),T+'TC-RV77l '+(n>6?'the name box says "'+(at.box&&at.box.say)+'" with the room for it ('+(at.box&&at.box.need)+' in '+(at.box&&at.box.has)+')':'Your games stands on one line')+', and "latest first" is gone',{title:at.title,box:at.box,late:at.late});
  }catch(e){arm(T+'TC-RV77l ',e);}
  L.say(b.errs.length===0,T+'TC-RV77m the list: zero app errors',b.errs.slice(0,3));await b.close();}

L.run(async()=>{if(on('rules'))rules();if(on('summary'))for(const g of GEOS)await summary(g);if(on('list'))for(const g of ['kunal761','se'])if(GEOS.includes(g))for(const n of [4,10])await list(g,n);},'553-each-grade-explains-itself-on-a-tap');
