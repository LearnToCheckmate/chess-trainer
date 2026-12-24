'use strict';
// gates/regress/568-a-trouble-spot-comes-back-and-shows-if-it-helped.js - A TROUBLE SPOT COMES BACK, AND SHOWS IF IT HELPED. TC-DR14a..w, US-R383.
//
// WHY [#557 DR14, batch 18 B13; jobs/a-trouble-spot-comes-back-and-shows-if-it-helped-2026-12-23, the third screen of the picture on question 293, his answer A at 4:42pm ET on 23 Dec 2026]: the finder names a
// spot, the practice asks his own positions of it, and this closes the circle: what he missed comes back once, the games he plays afterwards are counted apart, a new spot is named once on Home, and one that is
// back at his usual makes room.
//
// WHAT IT READS. The node lines (a to f) read chess.jsx as it stands in this tree (gates/engine-extract.js; the md5 is printed), over games made up in this file, and what a line expects is worked out by hand.
//   TC-DR14a with the clock moved on day by day, a position he missed comes back once, 3 to 7 days later, and never again when it is found then; missed again it waits again. Sixty positions, sixty days.
//   TC-DR14b the count since the practice: only games after it, each once however often it was fetched, a draw said; nothing under three; better only when it is higher than before.
//   TC-DR14c what Home says of a spot, by what kind of spot it is, word for word.
//   TC-DR14d which spot Home names: the strongest he has neither seen nor practiced, one a day at the most, none twice, on any phone.
//   TC-DR14e a spot whose last ten games are back at his usual is mended: it leaves the list, the next takes its place, and its old losses are no spot under another name; one half point less and it stays.
//   TC-DR14f a spot he practices keeps its place while it gets better, for ninety days after the last practice, and until it is mended.
//   IN A BROWSER, over the same made-up player, at 375x761, 320x568 and sideways with the island's insets:
//   TC-DR14p the page: how many are due in its first line and on the card's door, "Since you practiced" in green where it went better and plain where it did not, and the mended spot under the cards.
//   TC-DR14q Home names a new spot in the coach's line, once: not after he has left Home, not after a reload; a tap opens the page; his streak's last day goes before it, and on the smallest phone sideways (568x320), where the line has no place, the spot waits.
//   TC-DR14r the clock on the screen: missed today, the position is on the door on its day, alone, and gone when it is found.
//   TC-DR14w zero app errors.
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: a to f use none. p, q and r need none: the readings and the positions are in the store.
// HOW TO RUN A PART: CT_G568_ONLY=node or page; CT_G568_GEOS=kunal761,se,w812h375; CT_G568_PARTS=p,q,r.
// KNOW ITS LIMIT: the count on Review's own first page is not read: which door the page gets there is his pick (question 38 of the run, 24 Dec 2026), and until then the page itself says how many are due.
// CONTROLS: gates/pairs/jobs/a-trouble-spot-comes-back-and-shows-if-it-helped-2026-12-23.json. No control has run yet.
const fs=require('fs'),path=require('path'),vm=require('vm');const L=require('../lib');const E=require('../engine-extract.js');
console.log('568-a-trouble-spot-comes-back-and-shows-if-it-helped: MEASURING chess.jsx '+E.SRC_PATH+' md5 '+E.SOURCE_MD5);
const ROOT=path.join(__dirname,'..','..'),ONLY=process.env.CT_G568_ONLY||'',DAY=864e5;
const OPEN=(()=>{const c={window:{}};vm.runInNewContext(fs.readFileSync(path.join(ROOT,'lessons.js'),'utf8'),c);return c.window.CTLESSONS.OPENINGS;})();
/* THE PLAYER. Each family is a line of moves and its results, the oldest first.
     A   16 Colles against an early ...g6: six lost with ...Bg4 among Black's first five moves, then ten that score 6 of 10 (W L W D W L W L D W); in line e four more lost ones stand between the two
     B1  8 Sicilians, all lost; B2 8 Queen's Gambits Declined, all lost; B3 7 Englishes, 3 won and 4 lost
     C   10 Colles against ...e6, 6 won; I 56 Italians with White, 36 won; S 30 Scotch games with Black, all won */
const FAM={A:['w','d4 Nf6 Nf3 g6 e3 Bg7 Bd3 d6 O-O Bg4 Nbd2 O-O','LLLLLL'],A2:['w','d4 Nf6 Nf3 g6 e3 Bg7 Bd3 O-O O-O d6 Nbd2 Nbd7','WLWDWLWLDW'],B1:['b','e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6','LLLLLLLL'],B2:['b','d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O','LLLLLLLL'],
  C:['w','d4 d5 Nf3 e6 e3 Nf6 Bd3 c5 c3 Nc6 O-O Bd6','WWLWLWLWLW'],B3:['b','c4 e5 Nc3 Nf6 g3 d5 cxd5 Nxd5 Bg2 Nb6','LLLWLWW'],I:['w','e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6','W'.repeat(36)+'L'.repeat(20)],S:['b','e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 Nxc6 bxc6','W'.repeat(30)]};
const T0=Date.UTC(2026,8,1,12),RES={W:'win',D:'draw',L:'loss'};
const made=(fam)=>{const o=[];let n=0;for(const k of Object.keys(fam))[...fam[k][2]].forEach((c,i)=>{o.push(E.gamesRow({pgn:fam[k][1],date:T0+(k==='A'?i:k==='A0'?i+6:k==='A2'?i+10:i+0.5)*DAY+(n++)*1000},k+'_'+(i+1),fam[k][0],RES[c],OPEN));});return o;};
const four=(f)=>f.split(' ').slice(0,4).join(' ');
const names=(F)=>F.spots.map(s=>s.name).join(' | ');
L.run(async()=>{
 const A='w|reply|Colle System|g6';
 if(ONLY!=='page'){
  // ── a: the clock moved on, day by day
  {const bad=[],seen={};let n=0;for(let k=0;k<60;k++){const f='position '+(k*7919),t=new Date(2026,11,1,12).getTime(),P={made:t-1,cards:[{fen:f}],back:[]};n++;let x=E.spotMark(undefined,f,t,true),first=null,times=0;const due=(d)=>E.spotQueue(P,{at:t,p:{[f]:x}},t+d*DAY).k==='due';
     for(let d=0;d<=60;d++){if(!due(d))continue;times++;if(first===null){first=d;x=E.spotMark(x,f,t+d*DAY,false);}}
     let y=E.spotMark(undefined,f,t,true),D=[];for(let d=0;d<=30&&D.length<3;d++)if(E.spotQueue(P,{at:t,p:{[f]:y}},t+d*DAY).k==='due'){D.push(d);y=E.spotMark(y,f,t+d*DAY,true);}
     seen[first]=(seen[first]||0)+1;if(!(first>=3&&first<=7)||times!==1||D.length<3||D[1]-D[0]<3||D[1]-D[0]>7||D[2]-D[1]<3||D[2]-D[1]>7)bad.push([f,first,times,D]);}
   L.say(n===60&&!bad.length&&Object.keys(seen).length>=4,'TC-DR14a of '+n+' positions missed today, each comes back on one day of the next sixty, 3 to 7 days on ('+Object.keys(seen).map(d=>'day '+d+': '+seen[d]).join(', ')+'), and is gone when it is found; missed on every return it comes 3 to 7 days after each',bad.slice(0,4));}

  // ── b: since you practiced
  {const at=T0+20*DAY,r=(k,res,d)=>({k,res,at:at+d*DAY}),old=[r('1','loss',-9),r('2','win',-8),r('3','loss',-7),r('4','loss',-6),r('5','loss',-5)],S=(rows)=>{const x=E.spotSince(rows,at);return [E.spotSinceTxt(x),x.better,x.n,x.before.n].join(' / ');};
   const two=S(old.concat([r('6','win',1),r('7','win',2)])),five=old.concat([r('6','win',1),r('7','loss',2),r('8','win',3),r('9','win',4),r('a','loss',5)]);
   L.say(two===' / false / 2 / 5'&&S(five)==='Since you practiced: 3 won of 5 / true / 5 / 5','TC-DR14b two games since say nothing; five do: "'+S(five).split(' / ')[0]+'", better than the 1 of 5 before',{two});
   const draw=old.concat([r('6','win',1),r('7','draw',2),r('8','win',3),r('9','win',4),r('a','loss',5)]),twice=draw.concat([r('6','win',1),r('8','win',3),r('2','win',-8)]);
   L.say(S(draw)==='Since you practiced: 3 won and 1 drawn of 5 / true / 5 / 5'&&S(twice)===S(draw),'TC-DR14b a draw is said, and games that were fetched twice are counted once: "'+S(twice).split(' / ')[0]+'"',{});
   const same=[r('1','win',-3),r('2','loss',-2),r('3','win',1),r('4','loss',2),r('5','draw',3)],worse=[r('1','win',-3),r('2','win',-2),r('3','win',1),r('4','loss',2),r('5','loss',3)];
   L.say(S(same)==='Since you practiced: 1 won and 1 drawn of 3 / false / 3 / 2'&&S(worse)==='Since you practiced: 1 won of 3 / false / 3 / 2'&&S([])===' / false / 0 / 0','TC-DR14b the same score as before is not better, and a lower one is said all the same: "'+S(worse).split(' / ')[0]+'"',{});}

  // ── c, d: what Home says, and of which spot
  {const g=(o)=>E.spotSay(Object.assign({under:20,side:'w',rows:[{sans:'e4 e5 Nf3 Nc6 Bc4 Bc5 c3'.split(' ')}]},o));
   const got=[g({kind:'reply',op:'Colle System',reply:'g6'}),g({kind:'reply',op:'Englund Gambit',reply:'dxe5',side:'b'}),g({kind:'takes',op:'Ruy L\u00f3pez (Spanish)',takes:['c6','e5'],side:'b'}),g({kind:'reply',op:'Italian Game',reply:'O-O',side:'b'}),g({kind:'reply',op:'Italian Game',reply:'Bc5',whole:true}),g({kind:'pos',op:'Italian Game',at:6}),g({kind:'reply',op:'1.e4 b6',reply:'Bb7'}),g({kind:'reply',op:'Colle System',reply:'g6',under:4})];
   const want=['You lose most against g6 in the Colle.','You lose most when they take on e5 in the Englund Gambit.','You lose most when they take on c6, then e5, in the Spanish.','You lose most against early castling in the Italian.','You lose most in the Italian.','You lose most after 3...Bc5, in the Italian.','You lose most against Bb7 in 1.e4 b6.','You fall behind most against g6 in the Colle.'];
   L.say(got.join('\n')===want.join('\n'),'TC-DR14c what Home says of a spot, '+want.length+' kinds of it: "'+got[0]+'" "'+got[2]+'"; and where his results are near his usual but he stands behind, "'+got[7]+'"',{got,want});
   const f=[{id:'x',name:'X',say:'X.'},{id:'y',name:'Y',say:'Y.'}],now=new Date(2026,11,20,12).getTime(),W=(said,s)=>({s:s||{},said:said||{}}),t=(w)=>{const x=E.spotTell(f,w,now);return x?x.id:'none';};
   L.say(t(W())==='x'&&t(W({x:now-DAY}))==='y'&&t(W({x:now-3600e3}))==='none'&&t(W({},{x:{at:1,p:{}}}))==='y'&&t(W({x:now-DAY,y:now-2*DAY}))==='none'&&E.spotTell([],W(),now)===null,'TC-DR14d the strongest spot first; named yesterday it is not named again, and the next one is; none on the same day; one he practices needs no naming; with all named, none',{});
   const J=E.spotWorkJoin(W({x:now}),W({y:now-DAY}));L.say(E.spotTell(f,J,now+5*DAY)===null,'TC-DR14d named on his other phone counts as named',{J});}

  // ── e, f: mended, and held
  {const E1=Object.assign({},FAM,{A0:['w',FAM.A2[1],'LLLL']}),all=made(E1),F=E.spotFind(all,{},OPEN),less=made(Object.assign({},E1,{A2:['w',FAM.A2[1],'WLWDWLWLLW']})),G=E.spotFind(less,{},OPEN),u=(F.usual.w.score).toFixed(1);
   // by hand, with four more games lost before the last ten: against ...g6 5 won, 2 drawn and 13 lost of 20, 6 of 20 = 30; with White 5+6+36 won and 2 drawn of 86, 48 of 86 = 55.8; the last ten 5 won and 2
   // drawn = 60; with one draw less the ten are at 55, under 47.5 of 86 = 55.2, and the twenty at 27.5 cost 27.7 x 4.47 = 124, more than 0.85 of the 55.2 x 2.45 = 135 of the six with ...Bg4, so g6 names the spot
   L.say(u==='55.8'&&F.mended.length===1&&F.mended[0].id===A&&F.mended[0].n===20&&!F.spots.some(s=>s.id===A),'TC-DR14e his Colle against g6 has 20 games at 30 in 100 and his usual with White is '+u+', but the last ten score 60: it is mended ('+F.mended.map(m=>m.name+', '+m.n+' games').join()+') and is no spot any more',{spots:names(F)});
   L.say(G.mended.length===0&&G.spots.some(s=>s.id===A)&&names(G).split(' | ').length===3&&!/English/.test(names(G))&&/English/.test(names(F)),'TC-DR14e with a loss for the last draw the ten score 55, under his usual of '+G.usual.w.score.toFixed(1)+', and it stays one of three ('+names(G)+'); mended, it makes room for the English ('+names(F)+')',{});
   const inA=(s)=>s.rows.filter(r=>/^A/.test(r.k)).length;L.say(F.groups.some(g=>g.n===6&&g.rows.every(r=>/^A_/.test(r.k))&&g.score===0)&&F.spots.every(s=>inA(s)===0),'TC-DR14e the six lost games with ...Bg4 are a group of their own at 0 in 100, and it is not put in the mended spot\'s place',{});
   // by hand: 4 won and 1 drawn of 9 = 50; with White 4+6+36 won and 1 drawn of 75 = 62; 12 under
   const some=made(Object.assign({},FAM,{A:['w',FAM.A[1],'LLLWWW'],A2:['w',FAM.A2[1],'DWL']})),h0=E.spotFind(some,{},OPEN),h1=E.spotFind(some,{},OPEN,[A]),h2=E.spotFind(all,{},OPEN,[A]);
   L.say(!h0.spots.some(s=>s.id===A)&&h1.spots.some(s=>s.id===A)&&h1.spots.length===3&&!h2.spots.some(s=>s.id===A)&&h2.mended.length===1,'TC-DR14f with 4 won and 1 drawn of 9 his Colle against g6 is 12 in 100 under his usual, no spot by the rule; practiced, it keeps its place among the three; and mended it goes, practiced or not',{h0:names(h0),h1:names(h1),h2:names(h2)});
   const now=T0+200*DAY,W={s:{[A]:{at:1,p:{q:{t:now-89*DAY,ok:1},r:{t:now-150*DAY,ok:1}}},old:{at:1,p:{q:{t:now-91*DAY,ok:1}}}},said:{}};L.say(E.spotHeld(W,now).join()===A&&E.SPOT_HOLD===90&&E.SPOT_LAST===10,'TC-DR14f a practice holds its spot\'s place for ninety days after the last time, not after the first',{held:E.spotHeld(W,now)});}
 }
 // ═══ IN THE APP. The same player, with two spots he has practiced, a third he has not, and a French that is back at his usual. Every game's reading is in the store, so no engine is needed
 if(ONLY!=='node'){const PARTS=(process.env.CT_G568_PARTS||'p,q,r').split(','),PART=(x)=>PARTS.includes(x),SIZES={kunal761:{geo:'kunal761'},se:{geo:'se'},w812h375:{geo:'w812h375',realInsets:'0,21,47,47'},w568h320:{geo:'w568h320'}},GEOS=(process.env.CT_G568_GEOS||'kunal761,se,w812h375').split(',');
  const NOW0=new Date(2026,11,24,12).getTime(),today=E.dayNo(NOW0);
  const fam=Object.assign({},FAM,{A2:['w',FAM.A2[1],'WLWDW'],M:['b','e4 e6 d4 d5 Nc3 Nf6 Bg5 Be7 e5 Nfd7','LLLLLLWWWWWWWLWW']}),rows=made(fam),pg=(r)=>{const w=r.side==='w'?'example_player':'Opponent_'+r.k,b=r.side==='w'?'Opponent_'+r.k:'example_player',R=r.res==='draw'?'1/2-1/2':(r.res==='win')===(r.side==='w')?'1-0':'0-1';
     return {src:'cc',acct:'example_player',pgn:'[Event "Live Chess"]\n[White "'+w+'"]\n[Black "'+b+'"]\n[Result "'+R+'"]\n\n'+r.sans.map((m,i)=>(i%2?'':(i/2+1)+'. ')+m).join(' ')+' '+R,white:w,black:b,wr:R==='1/2-1/2'?'agreed':R==='1-0'?'win':'resigned',tc:'rapid',date:r.at};};
  const games=rows.map(pg),key=(x)=>x.src+':'+x.date+':'+x.white+':'+x.black,kept={};games.forEach(x=>{kept[key(x)]={a:0,b:0,m:[]};});
  const F=E.spotFind(rows,Object.fromEntries(rows.map(r=>[r.k,{a:0,b:0,m:[]}])),OPEN),idOf=(k)=>{const x=F.spots.find(s=>s.rows.every(r=>r.k.startsWith(k+'_')));if(!x)throw new Error('no spot of the family '+k);return F.groups.find(g=>g.id===x.id);},B1=idOf('B1'),B2=idOf('B2'),Mg=F.groups.filter(g=>g.n===16&&g.rows.every(r=>/^M_/.test(r.k)))[0],last=(k,n)=>rows.filter(r=>r.k.startsWith(k+'_')).sort((a,b)=>a.at-b.at)[n-1].at+1000;
  // two positions of the Sicilians, one move each, nothing else right
  const line=FAM.B1[1].split(' '),card=(i,uci,san)=>{const R=E.loadSANs(line.slice(0,i)),r=rows.find(x=>x.k==='B1_1');return {fen:four(E.toFEN(R.positions[i])),uci,missed:1,at:[[key(pg(r)),i,r.at]],last:[E._mvUci(R.plies[i-1].move),0],sol:[san],reply:[],from:[],also:[[]],only:[true],cps:[10]};},c1=card(5,'c5d4','cxd4'),c2=card(7,'g8f6','Nf6');
  const spots=(o)=>Object.assign({v:1,o:1,g:kept,c:{[c1.fen]:c1,[c2.fen]:c2},p:{[B1.id]:{made:last('B1',5)-1000,cards:[c1.fen,c2.fen],back:[]}},f:[],n:''},o||{});
  const back=(d,n)=>({t:last('B1',5),again:{at:last('B1',5),day:today-n-d,due:today-d}});
  const work=()=>({s:{[A]:{at:last('A',6),p:{[four(E.toFEN(E.loadSANs(FAM.A[1].split(' ')).positions[10]))]:{t:NOW0-20*DAY,ok:1}}},[B1.id]:{at:last('B1',5),p:{[c1.fen]:back(0,4),[c2.fen]:back(1,5)}},[Mg.id]:{at:last('M',6),p:{x:{t:NOW0-30*DAY,ok:1}}}},said:{}});
  const store=(o)=>{const S=Object.assign({ct_acctask_swept:'1',ct_accts:['cc:example_player'],ct_ccuser:'example_player',ct_acctgames:{'cc:example_player':games},ct_pool:'3',ct_bril_reset_v1:'1',ct_spots:spots(),ct_spotwork:work()},o||{});for(const k of Object.keys(S))if(S[k]===null)delete S[k];return S;};
  // the page's clock: noon of 24 Dec 2026, and the whole days kept in the page's store after it
  const CLOCK=()=>{try{const Rl=Date,p0=performance.now(),now=()=>{let n=0;try{n=+(localStorage.getItem('g568_day')||0)||0;}catch(e){}return new Rl(2026,11,24+n,12,0,0).getTime()+Math.round(performance.now()-p0);};const D=function(...a){if(!new.target)return new Rl(now()).toString();return a.length?new Rl(...a):new Rl(now());};D.prototype=Rl.prototype;D.now=now;D.parse=Rl.parse;D.UTC=Rl.UTC;window.Date=D;}catch(e){}};
  const READ=()=>{const t=(e)=>e?e.textContent.replace(/\s+/g,' ').trim():null,q=(s,r)=>(r||document).querySelector('[data-ct="'+s+'"]'),P=q('spots'),words=[];if(P){const w=document.createTreeWalker(P,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())){const x=n.nodeValue.trim(),p=n.parentElement;if(!x)continue;const r=document.createRange();r.selectNodeContents(n);const z=r.getBoundingClientRect(),c=getComputedStyle(p);if(!(z.width>0))continue;words.push({x,fs:parseFloat(c.fontSize),out:z.left<-0.5||z.right>innerWidth+0.5,cut:c.overflowX!=='visible'&&p.scrollWidth>p.clientWidth+1});}}
   const cap=[...document.querySelectorAll('button')].find(e=>/^\u{1F393}|^\u26A0/u.test(t(e)||'')&&/open$|dismiss$|PRO$/.test(t(e)||'')&&e.getBoundingClientRect().width>1),cr=cap&&cap.getBoundingClientRect();
   return {page:!!P,of:t(q('spots-of')),cards:P?[...P.querySelectorAll('[data-ct="spot"]')].map(e=>{const s=q('spot-since',e),d=q('spot-practice',e);return {name:t(q('spot-name',e)),since:t(s),ink:s?getComputedStyle(s).color:null,door:d?t(d.firstElementChild)+' / '+t(d.lastElementChild):null};}):[],mended:P?[...P.querySelectorAll('[data-ct="spot-mended"]')].map(t):[],words,
    coach:t(cap),coachBox:cr?{l:cr.left,r:cr.right,t:cr.top,b:cr.bottom,h:cr.height,cut:[...cap.querySelectorAll('span')].some(x=>x.scrollWidth>x.clientWidth+1&&getComputedStyle(x).overflowX!=='visible')}:null,go:(window.__go||[]).length,spots:localStorage.getItem('ct_spots'),work:localStorage.getItem('ct_spotwork'),vw:innerWidth,vh:innerHeight};};
  let b=null;const read=()=>b.page.evaluate(READ);
  const launch=async(o,nm,g)=>{b=await L.launch(L.geoOpts(Object.assign({},SIZES[g||'kunal761'],{dev:true,name:'g568-'+nm+'-'+(g||'kunal761'),store:store(o)})));await b.ctx.addInitScript(CLOCK);await b.page.addInitScript(()=>{const W=window.Worker;window.__go=[];window.Worker=function(u,x){const w=new W(u,x),post=w.postMessage.bind(w);w.postMessage=(m,t)=>{if(/^go\b/.test(String(m)))window.__go.push(String(m));return t?post(m,t):post(m);};return w;};window.Worker.prototype=W.prototype;});await b.open();};
  const openPage=async()=>{await b.page.evaluate(()=>window.__ctSpots());await b.page.locator('[data-ct="spots-of"]').waitFor({state:'visible',timeout:30000});await b.settle(700);return read();};
  const close=async(tag)=>{L.say(b.errs.length===0,'TC-DR14w '+tag+': zero app errors',b.errs.slice(0,3));await b.close();b=null;};
  const GREEN='rgb(134, 217, 154)',PLAN="Your coach: today's plan";
  try{
  if(PART('p'))for(const g of GEOS){await launch({},'page',g);await b.tile('Review');await b.settle(500);const m=await openPage();await b.shot('557-dr14-page-'+g);const by=(n)=>m.cards.find(c=>c.name===n)||{},X=by('Colle against g6'),Y=by(E.spotName(B1));
   L.say(m.cards.length===3&&X.since==='Since you practiced: 3 won and 1 drawn of 5'&&X.ink===GREEN&&Y.since==='Since you practiced: 0 won of 3'&&Y.ink!==GREEN&&m.cards.filter(c=>c.since).length===2,'TC-DR14p '+g+' the games since his practice stand on their own line: "'+X.since+'" in green (0 of 6 before), "'+Y.since+'" plain, and none on the spot he has not practiced',m.cards);
   L.say(m.of==='From your '+rows.length+' games, worst first \u00b7 2 due today'&&Y.door==='Practice this / 2 are back today','TC-DR14p '+g+' the first line says how many positions are due, "'+m.of+'", and the door of their spot "'+Y.door+'"',{of:m.of});
   L.say(m.mended.length===1&&m.mended[0]==='\u2713 Mended: '+E.spotName(Mg)+'. Your last 10 games there are back at your usual score.'&&!m.cards.some(c=>c.name===E.spotName(Mg)),'TC-DR14p '+g+' the spot that is back at his usual is under the cards: "'+m.mended[0]+'"',{mended:m.mended});
   L.say(m.words.length>=18&&!m.words.some(w=>w.fs<12||w.out||w.cut)&&m.go===0,'TC-DR14p '+g+' '+m.words.length+' pieces of text, none cut, none under 12 points, and no engine asked ('+m.go+' searches)',m.words.filter(w=>w.fs<12||w.out||w.cut));await close('page '+g);}
  if(PART('q')){const f=[{id:B2.id,name:E.spotName(B2),say:E.spotSay(B2)}],SAY='\u{1F393}'+E.spotSay(B2)+' Practice itopen';
   for(const g of GEOS.includes('kunal761')?GEOS.concat('w568h320'):GEOS){await launch({ct_spots:spots({f}),ct_spotwork:null},'home',g);await b.settle(700);const m=await read(),O=await b.over();await b.shot('557-dr14-home-'+g);const has=!!m.coach;
    if(!has&&g==='w568h320'){L.say(!(JSON.parse(m.work||'{"said":{}}').said||{})[B2.id],'TC-DR14q '+g+' the coach\'s line has no place here, so the spot waits: it is not used up',{work:m.work});await close('home '+g);continue;}
    L.say((m.coach===SAY||(g==='se'&&m.coach==='\u{1F393}New trouble spot: '+E.spotName(B2)+'open'))&&!m.coachBox.cut&&m.coachBox.l>=0&&m.coachBox.r<=m.vw+0.5&&O.over<=0.5,'TC-DR14q '+g+' the coach\'s line on Home names the new spot, whole, and Home still fits its screen: "'+m.coach+'"',{box:m.coachBox,over:O});
    if(g!=='kunal761'){await close('home '+g);continue;}
    await b.tile('Review');await b.settle(500);await b.home();await b.settle(500);const m2=await read();await b.open();await b.settle(600);const m3=await read();
    L.say(m2.coach==='\u{1F393}'+PLAN+'open'&&m3.coach==='\u{1F393}'+PLAN+'open'&&JSON.parse(m3.work).said[B2.id]>0,'TC-DR14q once and no more: after he has left Home, and after a reload, it reads "'+m3.coach.slice(2,-4)+'"',{m2:m2.coach,m3:m3.coach});await close('home');}
   await launch({ct_spots:spots({f}),ct_spotwork:null},'tap');await b.settle(700);await b.tapText(new RegExp('^\u{1F393}\\s*'+E.spotSay(B2).replace(/[.]/g,'\\.'),'u'));await b.settle(700);const t=await read();L.say(t.page,'TC-DR14q a tap on it opens the page',{});await close('tap');
   const y=new Date(2026,11,23),d2=(v)=>String(v).padStart(2,'0');await launch({ct_spots:spots({f}),ct_spotwork:null,ct_daily:{date:y.getFullYear()+'-'+d2(y.getMonth()+1)+'-'+d2(y.getDate()),count:1,streak:4}},'streak');await b.settle(700);const r=await read();L.say(/^\u26A0\uFE0F?Keep your streak/u.test(r.coach||'')&&!(JSON.parse(r.work||'{"said":{}}').said||{})[B2.id],'TC-DR14q on the last day of his streak the line is about that, and the spot waits: "'+r.coach+'"',{});await close('streak');
   // a player who has never opened the page: his results alone name it, and no engine works for him
   await launch({ct_spots:null,ct_spotwork:null},'new');await b.tile('Review');await b.page.waitForFunction(()=>{try{return JSON.parse(localStorage.getItem('ct_spots')).f.length>0;}catch(e){return false;}},null,{timeout:40000}).catch(()=>{});await b.home();await b.settle(600);const n=await read(),K=JSON.parse(n.spots||'{}');
   L.say((K.f||[]).length===3&&!K.o&&Object.keys(K.g||{}).length===0&&n.go===0&&n.coach==='\u{1F393}'+K.f[0].say+' Practice itopen','TC-DR14q for a player who has never opened the page the spots are found by his results alone, with no engine ('+n.go+' searches), and Home names the first: "'+n.coach+'"',{f:K.f});await close('new');}
  if(PART('r')){const one=spots({p:{[B1.id]:{made:NOW0-1000,cards:[c1.fen],back:[]}}}),wk=work();delete wk.s[B1.id];await launch({ct_spots:one,ct_spotwork:wk},'clock');const name=E.spotName(B1),on=async(n)=>{await b.page.evaluate((d)=>localStorage.setItem('g568_day',String(d)),n);await b.open();await b.tile('Review');await b.settle(400);const m=await openPage();return {door:(m.cards.find(c=>c.name===name)||{}).door,of:m.of,work:JSON.parse(m.work||'{"s":{}}')};};
   const play=async(bad)=>{await b.page.locator('[data-ct="spot"]',{hasText:name}).locator('[data-ct="spot-practice"]').click();await b.page.locator('[data-ct="pz-msg"]').waitFor({state:'visible',timeout:15000});await b.settle(500);const cnt=await b.text('[data-ct="drill-count-txt"]');if(bad){await b.move('h7','h6',900);await b.settle(500);}await b.move('c5','d4',900);await b.page.waitForFunction(()=>{const e=document.querySelector('[data-ct="pz-msg"]');return !!e&&/cxd4 is right/.test(e.textContent);},null,{timeout:15000}).catch(()=>{});const say=await b.text('[data-ct="pz-msg"]');await b.tapCt('pz-back',700);return {cnt,say};};
   const d0=await on(0),p0=await play(true),after0=await read(),rec=()=>read().then(m=>JSON.parse(m.work).s[B1.id].p[c1.fen]),x0=await rec(),w=x0.again?x0.again.due-x0.again.day:0;
   L.say(d0.door==='Practice this / 1 position'&&/^Position 1 of 1/.test(p0.cnt||'')&&/cxd4 is right/.test(p0.say||'')&&w>=3&&w<=7&&(after0.cards.find(c=>c.name===name)||{}).door==='Practice again / It is done','TC-DR14r day 0: a wrong move and then the right one ("'+p0.say+'"); the position is kept for '+w+' days on',{door:d0.door,p0,x0});
   const seen=[];for(let n=1;n<=w;n++){const x=await on(n);seen.push(n+': '+x.door);if(n===w){L.say(x.door==='Practice this / 1 is back today'&&/ 1 due today$/.test(x.of||'')&&seen.slice(0,-1).every(s=>/ Practice again \/ It is done$/.test(s)),'TC-DR14r nothing before its day, and on day '+w+' the door says "'+x.door+'" and the page "'+x.of+'"',{seen});}}
   const p1=await play(false),x1=await rec(),late=[];for(const n of [w,w+4,w+7,w+30]){late.push((await on(n)).door);}L.say(/cxd4 is right/.test(p1.say||'')&&x1.ok===1&&!x1.again&&late.every(d=>d==='Practice again / It is done'),'TC-DR14r found on its day it is done with: not back that day, nor 4, 7 or 30 days later',{x1,late});await close('clock');}
  }catch(e){L.say(false,'TC-DR14p could not be read to its end: '+String(e&&e.message||e).split('\n')[0].slice(0,220));if(b)await b.close().catch(()=>{});b=null;}}
},'568-a-trouble-spot-comes-back-and-shows-if-it-helped');
