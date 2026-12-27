'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: ct_pool 3, the pool of three workers, on A STAND-IN ENGINE of this gate's own (fish, below): who searches what and when is the whole
// question here, so every search takes the time the gate says and gives a score made from the position alone. The real engine's answers are other gates' (33, 86, 418).
// gates/regress/533-one-review-runs-at-a-time.js - A REVIEW THAT STARTS ENDS THE ONE THAT RUNS, AND WHAT THAT ONE FOUND IS KEPT. TC-RV72a..o, US-R346.
//
// WHY [#557 RV72, batch 18 B13; jobs/two-reviews-never-run-on-the-same-engines-at-once-2026-12-23, the review words reader's RW1, RW2, RW9 and RW12]: "He starts a review, plays a short
// game while he waits, and taps Review at its end. Both reviews then search on the same engines and write the same progress line: it climbs to 50 percent, falls to 14, climbs to 37,
// reaches 84 and falls to 37 again, and the second review opens after 106 seconds where about 36 were due. The first game's 'Your review is ready' can never come. The same with a game in
// progress whose new moves are being added, and there a review at Deep falls back to Quick when a move comes in."
//
// WHAT IT READS: the bundle under test (CT_APP): the searches sent to the engine (by position), the waiting line's words (every one it ever showed), the cards of Your games and what the
// phone stored. The taps are real taps.
// WHAT IT ASSERTS, each line prefixed with its geometry:
//  two   He starts the review of a listed game, plays a short game with a friend on this phone, and taps Review at its end.
//    TC-RV72a from that tap on no position of the first game is searched, and the second review opens.
//    TC-RV72b the waiting line counts the second game's moves only and never goes back.
//    TC-RV72c the waiting screen says where the other review waits, at the move the phone has kept, in a box at most one line taller than without it. RE-KEYED [batch 18 RV87]: without it
//             the box is one line now ('Keep the app open or the review waits.'), where it was two and three and the line about the other review made it no taller; that the board keeps
//             its width with it is gate 620's TC-RV87g.
//    TC-RV72d back at the list the first game's card says the same number, 'Reviewed K of 60 moves', and Continue.
//    TC-RV72e a tap on it goes on: the line starts at K or later and never goes back, no kept position is searched again, and every one left is.
//    TC-RV72f 'Your review is ready' comes for the first game, on another screen, and names it.
//    TC-RV72v [the second reader's finding 4, 24 Dec 2026] a review left open by the summary's own button, then a short game's review started at its end and stopped: his
//             games list is there. It was the summary of the game left open.
//    TC-RV72g its numbers are those of one review: every position has the engine's own score, nothing is left half done, and its card has its counts and no more says Reviewed K.
//  played  The review that is ended is the played game's own: it is in no list.
//    TC-RV72h stopped by him it is in Your games, 'Played here', with how far its review came; ended by the next review too; a tap finishes it from there.
//  live  A game in progress (behind the developer switch).
//    TC-RV72o its first review stopped by him, its card in the list says 'Deep: 2 of 3 moves', and a tap goes on from there.
//    TC-RV72i a review at Deep is still at Deep when a move has been added, and only the new positions were searched.
//    TC-RV72j a deeper level picked after that says 'Going deeper: Deeper, k of 4', in moves.
//    TC-RV72k 'Adding 9 new moves: k of 9' where the list says 13 moves played and four were there; the count never goes back. Its card is at Quick by then, and what opens and grows is
//             the review at the deepest level it has.
//    TC-RV72l he leaves while they are added, stays on the list for a moment and opens a finished game: no position of the game in progress is searched any more, neither while he is
//             on the list nor under the finished game's review, and the finished game's line never goes back.
//             PRECONDITION (a line of its own): when he leaves, one position of the new moves is still being searched and the three after it have not been asked for (the stand-in
//             engine takes 8 s over that one). He stays on the list until those 8 s and 2 more are over, and the first reading is taken there, before anything else is opened: a
//             tree that goes on searching has asked for the next position by then. The second reading is taken when the finished game's review is open.
//             WHY ON THE LIST [Thu 24 Dec]: the finished game used to be opened at once, and the line was green on the tree before this job too (measured in the no-browser
//             tool, with the precondition holding: no position of the game in progress asked for in the 35 s after). Read in the source: a review that ends closes the
//             engines (poolClose), whoever was searching on them, and the finished game's review ended about a second after it was opened.
//             Its control is the break a-game-in-progress-goes-on-searching.
//    TC-RV72m back in the game in progress the new moves go on from what was kept.
//  card  TC-RV72n the note on a card, at every size: whole, 12 points or more, inside its card, 'Continue' whole or not there; a game with a finished Quick review and an unfinished Deep one
//        keeps its counts and says 'Deep: 4 of 12 moves'.
//  sheet  TC-RV72p a review that ends while a sheet is open (Go to a puzzle, on the puzzle's count): nothing of 'Your review is ready' is on the screen while the sheet is up, and the card
//        comes, in front, once it is closed.
//  kept  [the second reader's finding 3, 24 Dec 2026] A review he already has, opened while another one runs: it needs no engine, so it ends nothing.
//    TC-RV72q the listed game is being reviewed; he taps Review at the end of a game he has reviewed before. That review opens, none of its positions is searched, and the first game's go on being
//             searched under it.
//    TC-RV72r Back from it leads to the first game's waiting screen, whose count is where it had come to or further and never goes back.
//    TC-RV72s the first review done while he reads the kept one: the kept one stays, and the card comes over it, naming the first game.
//    TC-RV72t Open the review opens the first game's, with every score the engine's, and the card is gone.
//  deeper  TC-RV72u a deeper level picked in a kept review that stands over one that runs ends that one, and says where it waits: 'Your other review waits at move K of 12.' - the waiting screen's own
//             sentence, on a note, because a deeper pass has no waiting screen. The game's card in the list says the same number.
//    TC-RV72z zero app errors.
// Geometries: kunal761 (his phone) runs all of it, se (320x568) two, kept, deeper and card, w812h375r (his phone sideways, its real insets) and w1280h800 card. CT_G533_GEOS and CT_G533_ONLY=two,played,
// kept,deeper,live,card,sheet narrow a run (a subset is never the whole gate). CT_G533_SHOT (or CT_SHOTS)=<folder> saves pictures of the waiting screen and the cards.
// CONTROLS: gates/pairs/jobs/two-reviews-never-run-on-the-same-engines-at-once-2026-12-23.json.
// CONTROL-RECORD: 73e3fc34 2026-12-25 total=13 red=1 scope=env:CT_G533_GEOS=kunal761,CT_G533_ONLY=two,trial:35c34cff2265 how=#557 RV72 (batch 18, B46): break 533-stop-leads-to-the-review-left-open, in one bundle with B46's others: TC-RV72v red, after Stop review the summary of the other game is up
// CONTROL-RECORD: 0b642105 2026-12-25 total=5 red=3 scope=env:CT_G533_ONLY=card,CT_G533_GEOS=kunal761,trial:64bd6a29c11a how=#557 QA49 (batch 18, B17), one narrowed run in the browser: gates/pairs/jobs/two-reviews-never-run-on-the-same-engines-at-once-2026-12-23.json, break the-card-says-nothing: the card of a game whose review was ended says nothing about it, as before - red: TC-RV72n; each of them passes on the code as it stands (73 of 73 in the checks' own run, k2)
const fs=require('fs');const L=require('../lib');const RV=require('../drive/review'),P=require('../drive/play');const Z=require('../drive/puzzles');const E=require('../engine-extract');
const GEOS=(process.env.CT_G533_GEOS||'kunal761,se,w812h375r,w1280h800').split(',').filter(Boolean),ONLY=(process.env.CT_G533_ONLY||'two,played,kept,deeper,live,card,sheet').split(',');
const SHOT=process.env.CT_G533_SHOT||process.env.CT_SHOTS||'';if(SHOT)fs.mkdirSync(SHOT,{recursive:true});
// ── the games
const HEAD=(w,b,r,x)=>'[Event "Live Chess"]\n[Site "Chess.com"]\n[White "'+w+'"]\n[Black "'+b+'"]\n[Result "'+r+'"]\n'+(x||'')+'\n';
const text=(sans)=>sans.map((s,i)=>(i%2===0?(i/2+1)+'. ':'')+s).join(' ');
const LONG=E.parsePGN('1. d4 d5 2. c4 dxc4 3. e4 e5 4. Nf3 exd4 5. Qxd4 Qxd4 6. Nxd4 Nf6 7. Bxc4 Nxe4 8. Nc3 Nxc3 9. bxc3 Bc5 10. O-O O-O 11. Bf4 Bd7 12. Rfe1 Rc8 13. Rab1 Nc6 14. Rxb7 Bxd4 15. cxd4 Nxd4 16. h3 g6 17. Rd1 Bc6 18. Rxc7 Rxc7 19. Bxc7 Rc8 20. Be5 Ne6 21. Ba6 Rd8 22. Rxd8+ Nxd8 23. Bd4 Bd5 24. Bxa7 Bxa2 25. f4 Ne6 26. f5 gxf5 27. Bb7 Kf8 28. Kf1 Bc4+ 29. Ke1 f6 30. h4 Nf4 31. Bb8 Ng6 32. g3 Ke7 33. Kd2 f4 34. Bxf4 Nxf4 35. gxf4 Kf7 36. Ke3 Kg7 37. h5 Bf7 38. Bh1 Bxh5 39. Kf2 Kf7 40. Bb7 Ke6 41. Kg3 Kd7 42. Bd5 Bg6 43. Kh2 Bf5 44. Bc4 Kc6 45. Kg3 Kc5 46. Bb3 Be4 47. Bg8 Bc2 48. Kg2 Kc6 49. Kg3 Kc5 50. Bf7 Bd1 51. Be6 Kd4 52. Kh4 h6 53. Bg8 Bf3 54. Kg3 Bd5 55. Bh7 Be4 56. f5 Ke5 57. Bg8 Kxf5 58. Bh7+ Ke5 59. Kf2 Bxh7 60. Ke3 Be4');
const COACH=E.parsePGN('1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d3 d6 6. Nbd2 a5 7. O-O Rb8 8. Nd4 exd4 9. Bb5 Bb4 10. Bxc6+ bxc6 11. cxb4 axb4 12. Nb3 Ra8 13. Nxd4 c5 14. Nb5 Bd7 15. Qa4 g5 16. Nxc7+ Qxc7 17. Qxa8+ Bc8 18. Qd5 Nxd5');
const SHORT=E.parsePGN('1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 g6 6. Be3 Bg7 7. f3 O-O 8. Qd2 Nc6 9. Bc4 Bd7 10. O-O-O Rc8 11. Bb3 Ne5 12. Kb1 Nc4');
const MATE=['e4','e5','Bc4','Nc6','Qh5','Nf6','Qxf7#'];   // what gates/drive/play.js plays by hand (pp-scholar-mate)
const DAILY=['e4','e5','Nf3','Nc6','Bb5','a6','Ba4','Nf6','O-O','Be7','Re1','b5','Bb3','d6','c3','O-O','h3','Nb8','d4','Nbd7','c4','c6','cxb5','axb5','Nc3','Bb7'];
const SHUFFLE=Array.from({length:240},(_,i)=>['Nf3','Nf6','Ng1','Ng8','Nc3','Nc6','Nb1','Nb8'][i%8]);   // 120 moves, for a card with three figures
const u=(m)=>'abcdefgh'[m.fc]+(8-m.fr)+'abcdefgh'[m.tc]+(8-m.tr)+(m.promo||'');
const ckey=(s)=>{let h=5381;const str=s.join(' ')+'|sf18c';for(let i=0;i<str.length;i++)h=((h<<5)+h+str.charCodeAt(i))>>>0;return 'g'+h.toString(36)+'-'+s.length;};   // the app's evalCacheKeyOf
const MOVES={};   // position -> the engine's two moves: the one played, and another legal one
const game=(sans)=>{const R=E.loadSANs(sans);if(R.plies.length!==sans.length)throw new Error('a game of this gate does not read: '+R.plies.length+' of '+sans.length);
  const F=R.positions.map(E.toFEN);F.forEach((f,i)=>{const g=E.getLegal(R.positions[i]).map(u),m=R.plies[i]?u(R.plies[i].move):g[0];MOVES[f]=[m,g.find(x=>x!==m)].filter(Boolean);});
  return {sans,F,n:sans.length,mv:Math.ceil(sans.length/2),key:ckey(R.plies.map(p=>p.san))};};
const A=game(LONG),C=game(COACH),D=game(SHORT),B=game(MATE),G=game(DAILY),S120=game(SHUFFLE),G6=game(DAILY.slice(0,6));game(DAILY.slice(0,8));
// ── the stand-in engine. A review's search (depth 16 and more) takes __fish.ms, or what __fish.slow says of its position; any other takes 15 ms. The score is made from the position.
const val=(fen)=>{const s=fen.split(' ').slice(0,2).join(' ');let h=0;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return 20+h%7;};   // White's side, centipawns: no move costs anything
function fish(cfg){
  const RW=window.Worker;const val=new Function('return '+cfg.val)();window.__fish={ms:cfg.ms,slow:cfg.slow||{},log:[]};let id=0;
  window.Worker=function(url,o){if(!/stockfish/i.test(String(url)))return new RW(url,o);
    const w={id:++id,onmessage:null,onerror:null};let dead=false,fen='',depth=0,run=0,t=null;const hear=[];
    const say=(s)=>{if(dead)return;const e={data:s};if(w.onmessage)w.onmessage(e);hear.forEach(f=>f(e));};
    const end=()=>{if(!run)return;run=0;clearTimeout(t);const M=cfg.moves[fen]||[],cp=val(fen)*(/ b /.test(fen)?-1:1);
      say('info depth 1 seldepth 1 multipv 1 score cp '+cp+' nodes 20 nps 20000 time 1'+(M[0]?' pv '+M[0]:''));say('info depth '+depth+' seldepth '+depth+' multipv 1 score cp '+cp+' nodes 9000 nps 90000 time 9'+(M[0]?' pv '+M[0]:''));
      if(M[1])say('info depth '+depth+' seldepth '+depth+' multipv 2 score cp '+(cp-9)+' nodes 9000 nps 90000 time 9 pv '+M[1]);say('bestmove '+(M[0]||'(none)'));};
    w.postMessage=(m)=>{m=String(m);setTimeout(()=>{if(dead)return;if(m==='uci')say('uciok');else if(m==='isready')say('readyok');else if(m==='stop')end();else if(/^position fen /.test(m))fen=m.slice(13).trim();
      else if(/^go/.test(m)){const d=/depth (\d+)/.exec(m);depth=d?+d[1]:12;run=1;const F=window.__fish;F.log.push({t:performance.now(),d:depth,f:fen});clearTimeout(t);t=setTimeout(end,depth>=16?(F.slow[fen]||F.ms):15);}},0);};
    w.terminate=()=>{dead=true;clearTimeout(t);};w.addEventListener=(k,f)=>{if(k==='message')hear.push(f);};w.removeEventListener=(k,f)=>{const i=hear.indexOf(f);if(i>=0)hear.splice(i,1);};
    return w;};
  // every word the waiting line, and the line under the review's title, ever showed
  window.__line=[];let was='';setInterval(()=>{try{const q=(s)=>{const e=document.querySelector(s);return e&&e.getBoundingClientRect().width>0?(e.textContent||'').replace(/\s+/g,' ').trim():'';};
    const s=q('[data-ct="ana-progress"]')||q('[data-ct="rev-newmoves"]')||q('[data-ct="deep-progress"]');if(s!==was){was=s;if(s)window.__line.push({t:performance.now(),s});}}catch(e){}},30);
}
const fishCfg=(ms,slow)=>({ms,slow:slow||{},moves:MOVES,val:val.toString()});
// ── readings
const look=(b)=>b.page.evaluate(()=>{const tx=(e)=>(e.innerText||'').replace(/\s+/g,' ').trim();const on=(e)=>{if(!e)return false;const r=e.getBoundingClientRect();return r.width>1&&r.height>1;};const q=(s)=>document.querySelector('[data-ct="'+s+'"]');
  const rv=window.__ctReview;const T=(e)=>{const r=document.createRange();r.selectNodeContents(e);const R=[...r.getClientRects()].filter(x=>x.width>0);const g=e.getBoundingClientRect(),n=new Set(R.map(x=>Math.round(x.top)));
    return {t:tx(e),l:Math.min(...R.map(x=>x.left)),r:Math.max(...R.map(x=>x.right)),top:g.top,bot:g.bottom,lines:n.size,fs:parseFloat(getComputedStyle(e).fontSize)};};
  const rows=[...document.querySelectorAll('[data-ct="game-row"],[data-ct="live-row"]')].filter(on).map(e=>{const c=e.getBoundingClientRect();
    const P=[...e.querySelectorAll('span')].filter(x=>on(x)&&x.children.length===0),n=P.find(x=>/^(Reviewed|Deep:|Deeper:|Deepest:) \d+ of \d+( moves)?$/.test(tx(x))),go=P.find(x=>/^Continue$/.test(tx(x))),k=['bril','best','great','blun'].map(i=>e.querySelector('[data-ct="gstat-'+i+'"]')).filter(on);
    const S=n&&n.parentElement,s=S&&S.getBoundingClientRect();const vis=(x)=>{if(!x)return null;const o=T(x);o.inside=o.l>=c.left-0.5&&o.r<=c.right+0.5&&o.top>=c.top-0.5&&o.bot<=c.bottom+0.5;o.shown=!s||(o.top<s.bottom-1&&o.bot>s.top+1);return o;};
    return {t:tx(e),x:c.left+c.width/2,y:c.top+c.height/2,l:c.left,r:c.right,top:c.top,bot:c.bottom,note:vis(n),go:vis(go),strip:s?{l:s.left,r:s.right,top:s.top,bot:s.bottom}:null,
      counts:k.map(x=>tx(x)),cb:k.length?Math.max(...k.map(x=>x.getBoundingClientRect().bottom)):null,real:!!e.querySelector('[data-ct="gstat-rev"]')};});
  const box=[...document.querySelectorAll('div')].filter(e=>on(e)&&/^Keep the app open\.? .+/.test(tx(e))).sort((a,c)=>tx(a).length-tx(c).length)[0];const bb=box&&box.getBoundingClientRect();
  const st=(k)=>{try{return JSON.parse(localStorage.getItem(k)||'{}')||{};}catch(e){return {};}};const pt=st('ct_anapart'),ev=st('ct_evalcache');
  const part={},whole={};for(const k in pt)part[k]=Object.keys((pt[k]&&pt[k].r)||{}).filter(i=>pt[k].r[i]&&pt[k].r[i].ok).map(Number).sort((x,y)=>x-y);for(const k in ev)whole[k]=ev[k].evW;
  const ban=[...document.querySelectorAll('div')].filter(e=>on(e)&&/^Your review is ready .+/.test(tx(e))).sort((a,c)=>tx(a).length-tx(c).length)[0];
  return {now:performance.now(),line:(q('ana-progress')&&on(q('ana-progress')))?tx(q('ana-progress')):'',title:[q('rev-newmoves'),q('deep-progress')].filter(on).map(tx)[0]||'',sum:on(q('rev-summary')),mv:on(q('strip-row'))||on(q('rev-list')) /* RE-KEYED [#557 LY40, B20]: in a computer's window the full list stands where the strip did */,plies:rv?rv.plies.length:null,black:rv&&rv.headers?rv.headers.Black:null,level:rv&&rv.engine?rv.engine.level:null,
    box:box?{t:tx(box).replace(/^Keep the app open\.? /,''),h:Math.round(bb.height*10)/10}:null,rows,ready:ban?tx(ban):null,part,whole,vw:innerWidth};});
const until=async(b,f,ms)=>{const t=Date.now();let s=null;for(;;){try{s=await look(b);}catch(e){s=null;}if(s&&f(s))return Object.assign(s,{ok:true});if(Date.now()-t>ms)return Object.assign(s||{rows:[],part:{},whole:{},line:'',title:''},{ok:false});await b.settle(120);}};
const searched=async(b,since)=>b.page.evaluate((t)=>window.__fish.log.filter(x=>x.t>t&&x.d>=16).map(x=>[x.f,x.d]),since);
const lines=async(b,since)=>b.page.evaluate((t)=>window.__line.filter(x=>x.t>t).map(x=>x.s),since);
const clock=(b)=>b.page.evaluate(()=>performance.now());
const setFish=(b,ms,slow)=>b.page.evaluate(([ms,slow])=>{window.__fish.ms=ms;window.__fish.slow=slow||{};},[ms,slow||{}]);
const count=(s)=>{const m=/(?:move )?(\d+) of (\d+)/.exec(String(s).replace(/^Adding \d+ new moves?: /,''));return m?{k:+m[1],n:+m[2],p:(/(\d+)%/.exec(s)||[])[1]}:null;};
const back=(ls)=>{let k=-1,p=-1;const out=[];for(const s of ls){const c=count(s);if(!c)continue;if(c.k<k||(c.p!=null&&+c.p<p))out.push(s);k=Math.max(k,c.k);if(c.p!=null)p=Math.max(p,+c.p);}return out;};   // the readings that went back
const kept=(s,g)=>(s.part[g.key]||[]);const inMoves=(g,n)=>Math.max(1,Math.ceil(Math.min(g.n,Math.max(1,n))/2));
const row=(s,re)=>(s.rows||[]).find(x=>re.test(x.t));
const tapRow=async(b,re)=>{const s=await until(b,x=>!!row(x,re),20000);const r=row(s,re);if(!r)return false;await b.page.evaluate((y)=>{const R=document.getElementById('root');if(R&&y>innerHeight-120)R.scrollTop+=y-innerHeight/2;},r.y);await b.settle(200);const q=row(await look(b),re)||r;await b.page.mouse.click(q.x,q.y);return true;};
const toList=async(b)=>{for(let i=0;i<4;i++){const s=await look(b);if(s.rows.length)return s;await b.page.evaluate(()=>{const on=(e)=>e&&e.getBoundingClientRect().width>1;const x=document.querySelector('[data-ct="rev-summary-back"]'),y=document.querySelector('[data-ct="rev-back"]');if(on(x))x.click();else if(on(y))y.click();});await b.settle(700);}return look(b);};
const shot=async(b,n)=>{if(SHOT)await b.page.screenshot({path:SHOT+'/533-'+n+'.png'}).catch(()=>{});};
const guard=async(T,what,f,b)=>{try{await f();}catch(e){if(b)await shot(b,T.trim()+'-'+what+'-stopped').catch(()=>{});L.say(false,T+what+' was walked to its end: '+String(e&&e.message||e).replace(/\s+/g,' ').slice(0,220));}};
const PGA=HEAD('gatefriend','Otherguy','0-1','[EndTime "1"]\n')+text(LONG)+' 0-1',PGD=HEAD('gatefriend','Shortgame','1-0','[EndTime "2"]\n')+text(SHORT)+' 1-0',PGS=HEAD('gatefriend','Longgame','1/2-1/2','[EndTime "3"]\n')+text(SHUFFLE)+' 1/2-1/2';
const lrow=(pgn,black,wr,date)=>({src:'cc',acct:'gatefriend',pgn,white:'gatefriend',black,wr,tc:'rapid',date});
const STORE={ct_ccuser:'gateme',ct_liuser:'',ct_acctask_swept:'1',ct_accts:['cc:gatefriend'],ct_acctmine:{'cc:gatefriend':true},ct_acctasked:{'cc:gatefriend':1},ct_pool:'3',ct_bril_reset_v1:'1',
  ct_acctgames:{'cc:gatefriend':[lrow(PGA,'Otherguy','resigned',1796000000000)]},ct_coachgames:[{id:'c1',pgn:'[White "You"]\n[Black "Pip"]\n[Result "1-0"]\n[CTCoach "on"]\n\n'+text(COACH)+' 1-0',uc:'w',w:'You',b:'Pip',res:'1-0',n:COACH.length,notes:0,at:1796000000000}]};
const NOTE=/^(Reviewed|Deep:|Deeper:|Deepest:) (\d+) of (\d+)( moves)?$/;const noteOf=(r)=>{const m=r&&r.note&&NOTE.exec(r.note.t);return m?{w:m[1],k:+m[2],n:+m[3]}:null;};
const said=(r)=>r?(r.note?'"'+r.note.t+'"'+(r.go&&r.go.shown?', '+r.go.t:', no Continue'):'nothing about its review'):'there is no such card';
const errs=(b,T,w)=>{const bad=b.errs.filter(e=>!/RuntimeError: unreachable/.test(e));L.say(bad.length===0,T+'TC-RV72z '+w+': zero app errors ('+bad.length+')',bad.slice(0,2));};
const launch=async(geo,name,store,cfg)=>{const r=geo==='w812h375r';const b=await L.launch(Object.assign(L.geoOpts({geo:r?geo.slice(0,-1):geo,name:'533-'+name+'-'+geo,store}),r?{realInsets:'0,21,47,47'}:{}));await b.ctx.addInitScript(fish,cfg);return b;};
const stopIt=async(b)=>{await b.settle(400);/* a tap in the very instant the waiting page comes up is lost now and then, no question opens and the review runs on: no finger is that fast [#557, the lead, 27 Dec 2026] */for(const k of ['ana-stop','ana-stop-yes']){await b.page.evaluate((k)=>{const x=document.querySelector('[data-ct="'+k+'"]');if(x)x.click();},k);await b.settle(500);}};   // Stop, then Stop review
const coach=async(b)=>{await P.states['cpu-m0'](b);await P.tapBtn(b,/^More$/,500);await b.tapCt('more-coach-saved');await b.settle(300);await b.tapCt('coach-saved-row',0);};

// ── two: a listed game's review, a short game played meanwhile, Review at its end
async function two(geo){const T=geo+' ';const b=await launch(geo,'two',STORE,fishCfg(600));await b.open();
  await guard(T,'two',async()=>{await b.tile('Review');await tapRow(b,/Otherguy/);
    const a=await until(b,s=>(count(s.line)||{p:0}).p>=12,60000);
    L.say(a.ok&&(count(a.line)||{}).n===A.mv,T+'DENOMINATOR the listed game is being reviewed: "'+a.line+'"',{line:a.line});
    await P.states['pp-scholar-mate'](b);const x=await look(b);const run=(await searched(b,x.now-2500)).filter(s=>A.F.includes(s[0])).length;
    L.say(run>0&&!x.whole[A.key]&&kept(x,A).length>0,T+'DENOMINATOR its review still runs when the short game is over: '+run+' of its positions searched in the last 2.5 s, '+kept(x,A).length+' kept',{run});
    await setFish(b,220);const t1=await clock(b);await b.tapCt('play-review',0);
    const w=await until(b,s=>!!s.box&&!!s.line&&/ of 4 /.test(s.line),6000);const k=kept(w,A).length,kA=inMoves(A,k);await shot(b,geo+'-waiting');
    const o=await until(b,s=>s.sum&&s.plies===B.n,40000);const S=await searched(b,t1+80),sA=S.filter(s=>A.F.includes(s[0])&&!B.F.includes(s[0])).length;const ls=await lines(b,t1+80),of=[...new Set(ls.map(count).filter(Boolean).map(c=>c.n))],bk=back(ls);
    L.say(o.ok&&sA===0&&B.F.every(f=>S.some(s=>s[0]===f)),T+'TC-RV72a from the tap on Review no position of the first game is searched ('+sA+'), and the short game\'s review opens'+(o.ok?'':': it did not in 40 s'),{sA,all:S.length});
    L.say(ls.length>=2&&of.length===1&&of[0]===B.mv&&bk.length===0,T+'TC-RV72b the waiting line counts the second game\'s '+B.mv+' moves and never goes back: '+ls.length+' readings, of '+(of.join(' and ')||'none')+(bk.length?', going back to "'+bk[0]+'"':''),{ls:ls.slice(0,14)});
    L.say(!!w.box&&!!a.box&&w.box.t==='Your other review waits at move '+kA+' of '+A.mv+'.'&&w.box.h<=a.box.h+19.5,T+'TC-RV72c the waiting screen says where the other one waits, at the move kept ('+kA+'): "'+(w.box?w.box.t:'')+'", its box '+(w.box?w.box.h:'?')+' tall where it was '+(a.box?a.box.h:'?'),{kept:k});
    const l=await toList(b),r=row(l,/Otherguy/),n=noteOf(r),k2=kept(l,A);
    L.say(!!n&&n.w==='Reviewed'&&n.k===inMoves(A,k2.length)&&n.n===A.mv&&k2.length>0,T+'TC-RV72d the first game\'s card says '+said(r)+'; the phone has kept '+k2.length+' of its '+A.F.length+' positions, move '+inMoves(A,k2.length),{card:r&&r.t});
    // gone on with from its card
    await setFish(b,90);const t2=await clock(b);await tapRow(b,/Otherguy/);await until(b,s=>!!count(s.line)||s.sum,15000);await b.home();
    const e=await until(b,s=>!!s.ready||!!s.whole[A.key]&&s.now>t2+45000,60000);const S2=await searched(b,t2),again=S2.filter(s=>k2.includes(A.F.indexOf(s[0]))).length,left=A.F.filter((f,i)=>!k2.includes(i)&&!S2.some(s=>s[0]===f)).length;const l2=await lines(b,t2),c0=count(l2.find(count)||''),bk2=back(l2);
    L.say(!!c0&&c0.n===A.mv&&c0.k>=inMoves(A,k2.length)&&bk2.length===0&&k2.length>0&&again===0&&left===0,T+'TC-RV72e a tap on the card goes on from there: the line starts at move '+(c0?c0.k:'?')+' and never goes back, '+again+' of the kept positions are searched again and '+left+' of the others are not',{first:l2.slice(0,3),back:bk2.slice(0,2)});
    L.say(!!e.ready&&/Otherguy/.test(e.ready),T+'TC-RV72f "Your review is ready" comes for the first game: '+(e.ready?'"'+e.ready.slice(0,70)+'"':'it did not come in a minute'));
    const E1=e.whole[A.key]||[],bad=A.F.filter((f,i)=>E1[i]!==val(f)).length;await b.page.evaluate(()=>{const x=[...document.querySelectorAll('button')].find(q=>/^Open the review$/.test((q.innerText||'').trim()));if(x)x.click();});await until(b,s=>s.sum&&s.plies===A.n,8000);const l3=await toList(b),r3=row(l3,/Otherguy/);await shot(b,geo+'-list-after');
    L.say(E1.length===A.F.length&&bad===0&&!l3.part[A.key]&&!!r3&&!r3.note&&r3.real,T+'TC-RV72g its numbers are one review\'s: '+E1.length+' scores, '+bad+' not the engine\'s; '+(l3.part[A.key]?'something is left half done':'nothing is left half done')+'; its card has '+(r3&&r3.real?'its counts':'no counts')+' and says '+said(r3),{counts:r3&&r3.counts});});
  errs(b,T,'two');await b.close();}

// ── left: a review left open under a game, and the game's own review stopped
async function left(geo){const T=geo+' ';const b=await launch(geo,'left',STORE,fishCfg(15));await b.open();
  await guard(T,'left',async()=>{await b.tile('Review');await tapRow(b,/Otherguy/);const o=await until(b,s=>s.sum&&s.plies===A.n,60000);
    const how=await b.page.evaluate(()=>{const c=[...document.querySelectorAll('[data-ct="sum-chip"]')].find(x=>x.getBoundingClientRect().width>1&&/Sharpen/.test(x.textContent||''));if(c)c.click();return c?(c.innerText||'').replace(/\s+/g,' ').trim():'';});if(!how)throw new Error('the summary has no way to Puzzles');await b.settle(500);await b.tab('Home');await b.settle(300);   // by the tab bar: a reload would close the review that is left open
    await P.states['pp-scholar-mate'](b);await setFish(b,2000)/* the short game has eight positions: at 500 ms each its review could be through before Stop was tapped, and its own summary (7 half-moves) stood there [#557, the lead, 27 Dec 2026] */;await b.tapCt('play-review',0);const w=await until(b,s=>!!s.line&&!s.sum,6000);await stopIt(b);const l=await until(b,s=>s.rows.length>0,5000);await shot(b,geo+'-left-stopped');
    L.say(o.ok&&w.ok&&l.ok&&!l.sum&&!l.mv,T+'TC-RV72v a review left open ("'+how+'"), a short game\'s review started and stopped: '+(l.ok?'his games list, '+l.rows.length+' cards':l.sum?'THE SUMMARY OF THE OTHER GAME ('+l.plies+' half-moves)':'neither the list nor a review'),{sum:l.sum,plies:l.plies});});
  errs(b,T,'left');await b.close();}

// ── played: the review that is ended is a played game's own
async function played(geo){const T=geo+' ';const slow={[B.F[5]]:600000};const b=await launch(geo,'played',STORE,fishCfg(70,slow));await b.open();const HERE=/Played here/;
  await guard(T,'played',async()=>{await P.states['pp-scholar-mate'](b);await b.tapCt('play-review',0);const w=await until(b,s=>kept(s,B).length>=4,20000);
    L.say(w.ok&&!!w.line&&!w.sum,T+'DENOMINATOR a game played here is being reviewed and hangs at its sixth position: "'+w.line+'", '+kept(w,B).length+' of its '+B.F.length+' positions kept',{line:w.line});
    await stopIt(b);
    const l=await until(b,s=>s.rows.length>0,8000),r=row(l,HERE),n=noteOf(r);await shot(b,geo+'-played-here');
    L.say(!!n&&n.k===2&&n.n===B.mv,T+'TC-RV72h stopped by him, the game he played is in Your games: "'+(r?r.t.slice(0,60):'')+'", and says '+said(r),{rows:l.rows.map(q=>q.t.slice(0,40))});
    // gone on with, and ended by the next review
    if(r){await tapRow(b,HERE);await until(b,s=>!!count(s.line),8000);}else await b.home();
    await coach(b);const o=await until(b,s=>s.sum&&s.plies===C.n,30000);const l2=await toList(b),r2=row(l2,HERE),n2=noteOf(r2);
    L.say(o.ok&&!!n2&&n2.k===2&&n2.n===B.mv,T+'TC-RV72h ended by the review of a saved coach game, its card says '+said(r2)+(o.ok?'':'; the coach game\'s review did not open in 30 s'),{card:r2&&r2.t});
    await setFish(b,70);const t=await clock(b);let e={ok:false,rows:[],part:{}};if(r2){await tapRow(b,HERE);e=await until(b,s=>s.sum&&s.plies===B.n,20000);}const S=await searched(b,t),again=S.filter(s=>B.F.slice(0,4).includes(s[0])).length;const l3=await toList(b),r3=row(l3,HERE);
    L.say(e.ok&&again===0&&!!r3&&!r3.note&&r3.real,T+'TC-RV72h a tap finishes it: '+(e.ok?'its review opens':'its review does not open')+', '+again+' of the four kept positions are searched again, and its card has '+(r3&&r3.real?'its counts':'no counts')+' and says '+said(r3),{});});
  errs(b,T,'played');await b.close();}

// ── kept: a review he already has, opened while another one runs (the game on Play's board; its moves are its key, so the same four moves played again are the same review)
async function keptOver(geo){const T=geo+' ';const b=await launch(geo,'kept',Object.assign({},STORE,{ct_acctgames:{'cc:gatefriend':[lrow(PGA,'Otherguy','resigned',1796000000003),lrow(PGD,'Shortgame','win',1796000000001)]}}),fishCfg(40));await b.open();
  const again=async()=>{await P.states['pp-scholar-mate'](b);const t=await clock(b);await b.tapCt('play-review',0);return t;};
  const own=(S,g,h)=>S.filter(s=>g.F.includes(s[0])&&!h.F.includes(s[0])).length;
  await guard(T,'kept',async()=>{await again();const r0=await until(b,s=>s.sum&&s.plies===B.n&&!!s.whole[B.key],30000);
    await toList(b);await setFish(b,900);const t0=await clock(b);await tapRow(b,/Otherguy/);const a=await until(b,s=>(count(s.line)||{p:0}).p>=8,60000);
    L.say(r0.ok&&a.ok&&count(a.line).n===A.mv,T+'DENOMINATOR he has the review of the game on Play\'s board, and the listed game is being reviewed: "'+a.line+'"',{});
    const t1=await again(),x=await look(b),o=await until(b,s=>s.sum&&s.plies===B.n,8000);await b.settle(2500);const S1=await searched(b,t1+80),y=await look(b);await shot(b,geo+'-kept-over');
    L.say(o.ok&&y.sum&&y.plies===B.n&&own(S1,B,A)===0&&own(S1,A,B)>0&&!y.whole[A.key],T+'TC-RV72q the review he already has '+(o.ok?'opens':'does not open in 8 s')+' and '+own(S1,B,A)+' of its positions are searched; the other one goes on under it, '+own(S1,A,B)+' of its positions searched since the tap',{line:y.line});
    await b.tapCt('rev-summary-back',300);const w=await until(b,s=>!!count(s.line),4000),ls=await lines(b,t0),bk=back(ls);
    L.say(w.ok&&count(w.line).n===A.mv&&count(w.line).k>=inMoves(A,kept(x,A).length)&&bk.length===0,T+'TC-RV72r Back from it leads to '+(w.ok?'the other one\'s waiting screen, "'+w.line+'"':'no waiting screen')+', and its count '+(bk.length?'goes back to "'+bk[0]+'"':'never goes back'),{ls:ls.slice(-6),kept:kept(x,A).length});
    /* slow again before he plays the next game: at 500 ms a search the listed game was done while he was still playing (seen on 24 Dec 2026), and its card stood over Play's board */
    await setFish(b,6000);const t2=await again(),o2=await until(b,s=>s.sum&&s.plies===B.n,8000);const run=!(await look(b)).whole[A.key];await setFish(b,25);
    const e=await until(b,s=>!!s.ready,40000);await b.settle(400);const f=await look(b);await shot(b,geo+'-kept-card');
    L.say(o2.ok&&run&&e.ok&&/Otherguy/.test(f.ready||'')&&f.sum&&f.plies===B.n,T+'TC-RV72s the other one is done while he reads the kept one: '+(f.ready?'the card "'+f.ready.slice(0,70)+'" comes':'no card comes')+' and '+(f.sum&&f.plies===B.n?'the review he reads stays':'the review he reads does not stay')+(run?'':'; PRECONDITION it was done before he opened it'),{now:f.plies});
    await b.tapCt('rev-ready-open',0).catch(()=>{});const g=await until(b,s=>s.sum&&s.plies===A.n&&!s.ready,8000),E1=g.whole[A.key]||[],bad=A.F.filter((q,i)=>E1[i]!==val(q)).length;
    L.say(g.ok&&g.black==='Otherguy'&&E1.length===A.F.length&&bad===0,T+'TC-RV72t Open the review opens '+(g.ok?'the first game\'s':'another one, or none')+': '+E1.length+' scores, '+bad+' not the engine\'s',{plies:g.plies});
  },b);
  errs(b,T,'kept');await b.close();}

// ── deeper: a deeper level picked in a kept review that stands over one that runs ends that one, and says so
async function keptDeeper(geo){const T=geo+' ';const b=await launch(geo,'deeper',Object.assign({},STORE,{ct_acctgames:{'cc:gatefriend':[lrow(PGD,'Shortgame','win',1796000000001)]}}),fishCfg(40));await b.open();
  const again=async()=>{await P.states['pp-scholar-mate'](b);await b.tapCt('play-review',0);};
  await guard(T,'deeper',async()=>{await again();const r0=await until(b,s=>s.sum&&s.plies===B.n&&!!s.whole[B.key],30000);
    await toList(b);await setFish(b,300);await tapRow(b,/Shortgame/);const d=await until(b,s=>kept(s,D).length>=4,30000);await setFish(b,6000);await again();const o3=await until(b,s=>s.sum&&s.plies===B.n,8000);
    await RV.startReview(b);await b.page.evaluate(()=>{window.__said='';setInterval(()=>{for(const e of document.querySelectorAll('div,span')){const t=(e.textContent||'').trim();if(e.children.length===0&&/^Your other review waits at move \d+ of \d+\.$/.test(t)&&e.getBoundingClientRect().width>1)window.__said=t;}},40);
      const x=document.querySelector('[data-ct="rev-more"]')||[...document.querySelectorAll('button')].find(q=>/^More$/.test((q.getAttribute('aria-label')||q.innerText||'').trim())&&q.getBoundingClientRect().width>1);if(x)x.click();});await b.settle(500);
    await b.tapCt('rev-depth').catch(()=>{});const z=await look(b);await b.page.evaluate(()=>{const x=document.querySelector('[data-ct="depth-opt"][data-level="1"]');if(x)x.click();});await b.settle(700);await shot(b,geo+'-kept-deeper');
    const said=await b.page.evaluate(()=>window.__said),q=await look(b),want=inMoves(D,kept(q,D).length);await setFish(b,25);const l=await toList(b),n=noteOf(row(l,/Shortgame/));
    L.say(r0.ok&&d.ok&&o3.ok&&kept(z,D).length>0&&!z.whole[D.key]&&said==='Your other review waits at move '+want+' of '+D.mv+'.'&&!!n&&n.k===want&&n.n===D.mv,T+'TC-RV72u a deeper level picked in the kept one ends the one that runs, and '+(said?'a note says "'+said+'"':'nothing says so')+'; its card says '+(n?n.w+' '+n.k+' of '+n.n:'nothing about it'),{kept:kept(q,D).length,done:!!z.whole[D.key]});},b);
  errs(b,T,'deeper');await b.close();}

// ── live: a game in progress
async function live(geo){const T=geo+' ';const URL0='https://www.chess.com/game/daily/9533';
  const pg=(n)=>'[Event "Let\'s Play!"]\n[Site "Chess.com"]\n[White "gatefriend"]\n[Black "Stranger99"]\n[Result "*"]\n[TimeControl "1/86400"]\n\n'+text(DAILY.slice(0,n))+' *';const gm=(n)=>({url:URL0,move_by:1797000000,pgn:pg(n),time_control:'1/86400',last_activity:1796900000,rated:true,turn:n%2?'black':'white',start_time:1796500000,time_class:'daily',rules:'chess',white:'https://api.chess.com/pub/player/gatefriend',black:'https://api.chess.com/pub/player/stranger99'});
  const b=await launch(geo,'live',Object.assign({},STORE,{ct_live_review:'1',ct_acctmine:{'cc:gatefriend':false},ct_gdepth:{['live:'+URL0]:1},ct_acctgames:{'cc:gatefriend':[lrow(PGD,'Shortgame','win',1796000000000)]}}),fishCfg(60));
  // chess.com's answers, and a clock that can be moved on (the app asks about an account once in 45 s)
  await b.ctx.addInitScript((c)=>{const D0=Date.now.bind(Date);let off=0;Date.now=()=>D0()+off;window.__skip=(ms)=>{off+=ms;};window.__games=c;window.__n=+(localStorage.getItem('zz_n')||6);
    window.fetch=async(x)=>{const s=String(x&&x.url||x),j=(o,st)=>({ok:(st||200)<400,status:st||200,json:async()=>o,text:async()=>JSON.stringify(o)});if(/\/games\/archives$/.test(s))return j({archives:[]});if(/gatefriend\/games$/.test(s))return j({games:[window.__games[window.__n]]});if(/\/games$/.test(s))return j({games:[]});return j({},404);};},{6:gm(6),8:gm(8),26:gm(26)});
  await b.open();const ROW=/gatefriend vs Stranger99/;
  await guard(T,'live',async()=>{await setFish(b,60,{[G.F[5]]:600000});await b.tile('Review');await tapRow(b,ROW);const h=await until(b,s=>(s.part[G6.key+'-d18']||[]).length>=4,15000);await stopIt(b);const z=await until(b,s=>s.rows.length>0,8000),zr=row(z,ROW),zn=noteOf(zr);
    await setFish(b,60);const tz=await clock(b);await tapRow(b,ROW);const o=await until(b,s=>s.plies===6&&s.mv&&!s.line,30000);
    const az=(await searched(b,tz)).filter(s=>G.F.slice(0,4).includes(s[0])).length;
    L.say(h.ok&&!!zn&&zn.w==='Deep:'&&zn.k===2&&zn.n===3&&o.ok&&az===0,T+'TC-RV72o its first review stopped by him, the card of the game in progress says '+said(zr)+'; a tap goes on with it, '+az+' of the four kept positions searched again',{card:zr&&zr.t});
    L.say(o.ok&&o.level===1,T+'DENOMINATOR the game in progress is open at six half-moves, reviewed at Deep (level '+o.level+')',{plies:o.plies});
    await b.settle(1200);await b.page.evaluate(()=>{window.__n=8;window.__skip(47000);});const t=await clock(b);const g=await until(b,s=>s.plies===8,20000);await b.settle(300);const S=await searched(b,t),pos=[...new Set(S.map(s=>G.F.indexOf(s[0])))].sort((x,y)=>x-y),dep=[...new Set(S.filter(s=>G.F.includes(s[0])).map(s=>s[1]))];
    L.say(g.ok&&g.level===1&&dep.length===1&&dep[0]===18&&pos.filter(i=>i>=0).join()==='4,5,6,7,8',T+'TC-RV72i two half-moves later it is '+(g.ok?'open at eight, at level '+g.level:'still at '+g.plies)+'; positions '+pos.join(',')+' were searched, at depth '+dep.join(' and '),{});
    // a deeper level from the review's own sheet
    const before=await clock(b);await setFish(b,400);await b.page.evaluate(()=>{const x=document.querySelector('[data-ct="rev-more"]')||[...document.querySelectorAll('button')].find(q=>/^More$/.test((q.getAttribute('aria-label')||q.innerText||'').trim())&&q.getBoundingClientRect().width>1);if(x)x.click();});await b.settle(500);
    await b.tapCt('rev-depth').catch(()=>{});await b.page.evaluate(()=>{const x=document.querySelector('[data-ct="depth-opt"][data-level="2"]');if(x)x.click();});await until(b,s=>/[1-9]\d* of /.test(s.title)||s.level===2,8000);await setFish(b,60);const p=await until(b,s=>s.level===2,20000);const ls=(await lines(b,before)).filter(s=>/^Going deeper/.test(s));
    L.say(p.ok&&ls.length>0&&ls.every(s=>/^Going deeper: Deeper, \d+ of 4$/.test(s))&&back(ls).length===0,T+'TC-RV72j a deeper level picked now says '+(ls.length?'"'+ls[ls.length-1]+'"':'nothing')+' and '+(p.ok?'its review comes':'its review does not come (level '+p.level+')'),{ls});
    // nine moves later the app is opened anew
    /* HE LEAVES WHILE THE MOVES ARE ADDED, ON EVERY TREE [Thu 24 Dec: TC-RV72l was green on the tree before]. Two things kept a tree that goes on searching out of sight. The gate
       waited, up to 20 s, for a kept group before he left; the tree before keeps none, so the wait ran out with all nine moves in and nothing was left to search. And the finished
       game was opened at once: its review ends about a second later and closes the engines (poolClose), whoever was searching on them. Now one position of the new moves, the first
       of its group of four, takes SLOW and the three after it wait for it; the wait for a kept group is 3 s at the most; he leaves with those three unsearched and STAYS ON THE LIST
       until the slow search has had its time and 2 s more, where the first reading is taken; then he opens the finished game, and the second is taken when its review is open. */
    const SLOW=8000;await b.page.evaluate(()=>{localStorage.setItem('zz_n','26');localStorage.removeItem('ct_gdepth');});await b.open();await setFish(b,200,{[G.F[20]]:SLOW});await b.tile('Review');const L1=await until(b,s=>/13 moves played/.test((row(s,ROW)||{}).t||''),20000);const t2=await clock(b);await tapRow(b,ROW);
    const ofG=(s)=>Object.keys(s.part).filter(k=>k.indexOf(G.key)===0).reduce((a,k)=>a.concat(s.part[k]),[]);const m=await until(b,s=>/^Adding/.test(s.title)&&count(s.title).k>=2&&ofG(s).length>0,3000);const la=(await lines(b,t2)).filter(s=>/^Adding/.test(s));
    L.say(L1.ok&&m.ok&&m.plies===8&&m.level===2&&la.every(s=>/^Adding 9 new moves: \d of 9$/.test(s))&&back(la).length===0,T+'TC-RV72k the list says 13 moves played, four were there, and the line says "'+(la[la.length-1]||'')+'"; its card is at Quick, and the review that opens is the one at level '+m.level,{la});
    const lk=la.length?count(la[la.length-1]):null,sG=(await searched(b,t2)).filter(s=>G.F.includes(s[0])).map(s=>G.F.indexOf(s[0]));
    await toList(b);const kG=ofG(await look(b));const t3=await clock(b);
    {const w=t2+SLOW+2000-(await clock(b));if(w>0)await b.settle(Math.ceil(w));}   // he stays on the list past the slow search's end: what a tree that goes on searches next has been asked for by now
    const more=async()=>(await searched(b,t3)).filter(s=>G.F.includes(s[0])&&!D.F.includes(s[0])).map(s=>G.F.indexOf(s[0]));const S3a=await more(),t3a=await clock(b);
    await setFish(b,120);await tapRow(b,/Shortgame/);const d=await until(b,s=>s.sum&&s.plies===D.n,40000);const S3=await more(),ld=await lines(b,t3),bk=back(ld);
    L.say(!!lk&&lk.k<lk.n&&t3-t2<SLOW&&sG.includes(20)&&![21,22,23].some(i=>sG.includes(i)),T+'TC-RV72l PRECONDITION he leaves while the new moves are added: the line said "'+(la[la.length-1]||'')+'", '+Math.round((t3-t2)/100)/10+' s after his tap, with position 20 still searched and 21, 22 and 23 not asked for yet ('+[20,21,22,23].filter(i=>sG.includes(i)).join(',')+' asked for)',{lk,sG:sG.slice().sort((x,y)=>x-y)});
    L.say(d.ok&&S3a.length===0&&S3.length===0&&bk.length===0&&ld.some(count),T+'TC-RV72l he leaves, stays on the list until the search in hand has had its time and opens a finished game: '+S3a.length+' more positions of the game in progress are searched while he is on the list and '+(S3.length-S3a.length)+' under the finished game\'s review, and that game\'s line '+(bk.length?'goes back to "'+bk[0]+'"':'never goes back')+(d.ok?'':'; it did not open in 40 s'),{onTheList:S3a,after:S3.slice(S3a.length),listFor:Math.round((t3a-t3)/100)/10,ld:ld.slice(0,12)});
    await toList(b);const t4=await clock(b);await tapRow(b,ROW);const f=await until(b,s=>s.plies===26,30000);const S4=(await searched(b,t4)).map(s=>G.F.indexOf(s[0])),ag=S4.filter(i=>kG.includes(i)).length;
    L.say(f.ok&&f.level===2&&kG.length>0&&ag===0,T+'TC-RV72m back in the game in progress its new moves '+(f.ok?'are added, at level '+f.level:'do not come')+'; '+kG.length+' positions were kept and '+ag+' of them are searched again',{kG});});
  errs(b,T,'live');await b.close();}

// ── card: the note at every size, from a phone that holds three unfinished reviews
async function card(geo){const T=geo+' ';const pt=(g,n,lv,k)=>({r:Object.fromEntries(Array.from({length:k},(_,i)=>[i,{cp:val(g.F[i]),mate:null,ok:true,bestmove:MOVES[g.F[i]][0],pv:[MOVES[g.F[i]][0]]}])),at:1796000000000,g:n,n:g.n,lv,b:0});
  const kA='cc:1796000000003:gatefriend:Otherguy',kS='cc:1796000000002:gatefriend:Longgame',kD='cc:1796000000001:gatefriend:Shortgame';
  const b=await launch(geo,'card',Object.assign({},STORE,{ct_acctgames:{'cc:gatefriend':[lrow(PGA,'Otherguy','resigned',1796000000003),lrow(PGS,'Longgame','agreed',1796000000002),lrow(PGD,'Shortgame','win',1796000000001)]},ct_gdepth:{[kD]:1},
    ct_gamestats:{[kD]:{bril:0,great:4,inacc:1,mist:0,blun:0,obril:0,best:3,grt:1,src:'review',engine:'sf',dp:0,sd:'w',gv:E.GRADE_VER}},ct_anapart:{[A.key]:pt(A,kA,0,40),[S120.key]:pt(S120,kS,0,204),[D.key+'-d18']:pt(D,kD,1,8)}}),fishCfg(60));
  await b.open();await guard(T,'card',async()=>{await b.tile('Review');const s=await until(b,x=>x.rows.length>=3,20000);await shot(b,geo+'-cards');
    const W={Otherguy:['Reviewed',20,60],Longgame:['Reviewed',102,120],Shortgame:['Deep:',4,12]};
    for(const who of Object.keys(W)){const r=row(s,new RegExp(who)),n=noteOf(r),[w,k,m]=W[who];const o=r&&r.note,g=r&&r.go;
      L.say(!!n&&n.w===w&&n.k===k&&n.n===m&&o.lines===1&&o.fs>=12&&o.inside&&o.shown&&(!g||!g.shown||(g.lines===1&&g.inside&&g.l>=o.r+4))&&r.counts.length===4&&r.strip.top>=r.cb+2&&r.bot-r.top>=44,
        T+'TC-RV72n '+who+'\'s card says '+said(r)+(o?': one line of '+o.fs+' points inside the card, under its four counts ('+r.counts.join(' ')+'); Continue is '+(g&&g.shown?'whole beside it':'left out'):''),r&&{note:o,go:g,strip:r.strip,card:[r.l,r.r,r.top,r.bot],real:r.real});}});
  errs(b,T,'card');await b.close();}

// ── sheet: a review ends while he is typing a puzzle's number
async function sheet(geo){const T=geo+' ';const b=await launch(geo,'sheet',Object.assign({},STORE,{ct_acctgames:{'cc:gatefriend':[lrow(PGD,'Shortgame','win',1796000000000)]}}),fishCfg(900));await b.open();
  const face=()=>b.page.evaluate(()=>{const on=(e)=>{if(!e)return false;const r=e.getBoundingClientRect();return r.width>1&&r.height>1;};const tx=(e)=>(e.innerText||'').replace(/\s+/g,' ').trim();
    const ti=[...document.querySelectorAll('div,span')].find(e=>on(e)&&/^Your review is ready$/.test(tx(e)));let front=null;if(ti){const r=ti.getBoundingClientRect(),h=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);front=!!h&&(h===ti||ti.contains(h));}
    return {sheet:on(document.querySelector('[role="dialog"][aria-label="Go to a puzzle"]')),ready:!!ti,front};});
  await guard(T,'sheet',async()=>{await b.tile('Review');await tapRow(b,/Shortgame/);await until(b,s=>!!count(s.line),20000);await Z.startTraining(b);
    await b.page.evaluate(()=>{const x=[...document.querySelectorAll('[role="button"],button')].filter(e=>/^(?:Puzzle )?\d+ ?(?:of|\/) ?\d+/.test((e.innerText||'').replace(/\s+/g,' ').trim())&&e.getBoundingClientRect().width>1)[0];if(x)x.click();});await b.settle(500);const o=await face();
    await setFish(b,30);const w=await until(b,s=>!!s.whole[D.key],30000);await b.settle(1500);const u1=await face();await shot(b,geo+'-sheet');
    await b.page.evaluate(()=>{const s=document.querySelector('[role="dialog"][aria-label="Go to a puzzle"]'),x=s&&s.querySelector('button[aria-label="Close"]');if(x)x.click();});let u2=null;for(let i=0;i<12;i++){await b.settle(250);u2=await face();if(u2.ready)break;}await b.settle(400);u2=await face();
    L.say(o.sheet&&!o.ready&&w.ok&&u1.sheet&&!u1.ready&&!u2.sheet&&u2.ready&&u2.front===true,T+'TC-RV72p a review that ends while Go to a puzzle is open: '+(w.ok?'it ended':'it did not end')+'; with the sheet '+(u1.sheet?'up':'GONE')+' the card is '+(u1.ready?'THERE, '+(u1.front?'over':'under')+' the sheet':'not there')+'; the sheet closed, it '+(u2.ready?'comes'+(u2.front?' in front':', covered'):'does not come'),{o,u1,u2});});
  errs(b,T,'sheet');await b.close();}

L.run(async()=>{
  for(const geo of GEOS){const all=geo==='kunal761';
    if(ONLY.includes('card'))await card(geo);
    if(ONLY.includes('two')&&(all||geo==='se')){await two(geo);await left(geo);}
    if(ONLY.includes('played')&&all)await played(geo);
    if(ONLY.includes('kept')&&(all||geo==='se'))await keptOver(geo);
    if(ONLY.includes('deeper')&&(all||geo==='se'))await keptDeeper(geo);
    if(ONLY.includes('live')&&all)await live(geo);
    if(ONLY.includes('sheet')&&all)await sheet(geo);}
},'533-one-review-runs-at-a-time');
