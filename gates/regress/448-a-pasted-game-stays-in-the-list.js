'use strict';
// GEOMETRY [batch 18 B10, RV57]: his phone (kunal761, 375x761 with ct_safe 51,31, R19) for the whole story; the narrowest named phone (se, 320x568) and
// his phone sideways (w812h375) for the card, its bin and its question; kunal761 again for a list that already holds an account's games.
// INPUT SPACE: the audit's 25-move game, as it was played and with one move mistyped (dated 30 Nov), the Opera game (it has Brilliant moves and mistakes,
// so a count that should not grow has something to grow from), a seven half-move mate, and (in node) two games in one paste, a game with no names, the
// same moves under other names, a book's worth of notes, a set-up game, dates with parts missing, and a refresh of a stored account (api.chess.com
// stubbed: nothing leaves the container; the clock moved on by localStorage 'g448_skew') with a pasted game in the list. NEVER VISITS: a phone whose storage is full (pasteSave's
// own loop), a signed-in account (the pasted games stay on the phone they were pasted on), the server review.
// THE ENGINE BRANCH, STATED: every launch passes ct_pool '3', so the app runs its pooled Stockfish path; what is read of the engines is only which of them
// was asked which position (recordPos), and that a second reading of one kept review gives the first one's numbers.
// gates/regress/448-a-pasted-game-stays-in-the-list.js - A PASTED GAME STAYS IN YOUR GAMES. TC-RV57-a..m.
//
// WHY [batch 18 RV57; jobs/pasted-games-stay-in-the-list-2026-12-23, his pick in chat between 9:58am and 10:14am ET Wed 23 Dec 2026, from the app audit's
// finding A3-14]: a pasted game was reviewed and forgotten. After closing the app the list held no row for it, and the only way back to a review the
// phone still kept was to find the text and paste it again.
//  TC-RV57-a a pasted game is one card in Your games: "Anna vs Boris", the word Pasted where another card has the account, the PGN's result and date, and
//            its review's counts;
//  TC-RV57-b a game read only part of the way has a card with no result; pasting its corrected text leaves one card, the whole game's;
//  TC-RV57-c the newest paste is the first card;
//  TC-RV57-d after a reload the same cards are there, word for word;
//  TC-RV57-e a tap opens the kept review: the same accuracies, and nothing is analysed again - the review's engines and the bar's are asked no position at
//            all. The one engine that IS asked is the three line cards' own, which reads the position on the board and no other (PRECONDITION: the recorder
//            sees it asked, so a count of none is not a recorder that sees nothing);
//  TC-RV57-f pasting the same game again does not list it twice;
//  TC-RV57-g it is nobody's account: the stored tallies, the mistakes drill and the Brilliant moves are as they were before it was pasted, though the
//            Opera game has both (PRECONDITION);
//  TC-RV57-h the bin asks on the card itself: the card keeps its height and no other card moves; Keep puts the counts back;
//  TC-RV57-i Remove takes the card away, and it stays away after a reload;
//  TC-RV57-j (kunal761, se, w812h375) the card's words are whole, at least 12 points; the bin, the depth button, Keep and Remove are 44 by 44 or more, none over
//            another, and a tap on each lands on it;
//  TC-RV57-k (a list with an account's games) a pasted game that the account's list holds is not shown a second time; another one is one card more;
//  TC-RV57-l Filter has a Pasted chip beside the account's, and the name box finds them by the word;
//  TC-RV57-n (a refresh lands while he is down the list, SP3) the card he is reading stays where it is and the button says 1 new game; after the tap the
//            new game is first and the pasted ones are still there, once each;
//  TC-RV57-o his account then brings one of the pasted games itself: it is one card, the account's, and the other pasted one is still there;
//  TC-RV57-p (the same list left with the Add games row open above him, RV70 x SP3) the row is folded when he is back and the card he was reading stands where it stood: by Home
//            (the -n line crosses that fold) and by a tab, where the kept list draws the fold a moment after its first frame back - read in every frame, in the browser as it is
//            and with its own holding of a scroll position switched off (overflow-anchor none: Chromium holds the card there by itself, a browser without that does not);
//  TC-RV57-m (node) which pastes are one game, what is kept of a text, and the dates; and zero app errors in every launch.
// CONTROL-RECORD: 1ddcbae9 2026-12-24 total=16 red=1 scope=trial:04fc80a67e12 how=RV57 (#557), the red on TC-RV57-e, seat B6: the phone block (CT_G448_ONLY=kunal761) on a trial bundle of this tree with the break rv57-a-kept-review-asks-its-engine-again of the pairs file (opening a kept review sends its last position to a review engine once more; the path still reads cache) - red: TC-RV57-e, which reads 1 position of the game asked of the review's engines; its PRECONDITION line and the other 14 pass. The real code (bundle b35b8009a6cd), the whole gate: 50 of 51, TC-RV57-e green with 0 and 0, TC-RV57-n red (seat B10's line)
const L=require('../lib');const R=require('../drive/review');
const HD='[Event "Typo"]\n[White "Anna"]\n[Black "Boris"]\n[Result "1-0"]\n[Date "2026.11.30"]\n\n';
const PLAYED=HD+'1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Be7 6. Re1 b5 7. Bb3 d6 8. c3 O-O 9. h3 Nb8 10. d4 Nbd7 11. Nbd2 Bb7 12. Bc2 Re8 13. Nf1 Bf8 14. Ng3 g6 15. a4 c5 16. d5 c4 17. Bg5 h6 18. Be3 Nc5 19. Qd2 h5 20. Bg5 Be7 21. Ra3 Rb8 22. axb5 axb5 23. Rea1 Bc8 24. R1a2 Nfd7 25. Bh6 Bf8 1-0';   // the audit's a3-03, with a date
const TYPO=PLAYED.replace('6. Re1 b5','6. Re1 b4');
const MATE='[White "Zoe Lindqvist"]\n[Black "Max Okafor"]\n[Result "1-0"]\n[Date "2026.12.05"]\n\n1. e4 e5 2. Qh5 Nc6 3. Bc4 Nf6 4. Qxf7# 1-0';
const OPERA=R.PGN_OPERA;
// WHICH ENGINE IS ASKED WHAT [the red of 23 Dec 2026 on TC-RV57-e, seat B6]: every position sent to a Stockfish, with that engine's number and how many lines it was last set to
// give. The count used to take every engine for the review's, and read "1 positions of the game searched again" on a kept review that searched nothing: the one position was the
// start position, asked by the THREE LINE CARDS' OWN ENGINE (chess.jsx makeBestLines, in the app since #554's card 100, his q19 C), which reads the position on the board from the
// moment a review is up on an upright phone - under the summary too. Measured on c3d44714 (bundle b9fbddbd7caf, kunal761): the review opened from the store with no engine of its
// own (path cache, 0 workers), the main engine was sent uci and isready and nothing more, and a second one was made, set to MultiPV 3, and asked the start position once. That
// engine alone is set to three lines in Review (the review's are set to two, REV_UCI_SETUP, or to one for a second look; the bar's to one), so three lines is how it is known here.
function recordPos(){try{const RW=window.Worker;if(!RW||window.__ctPos)return;window.__ctPos=[];let n=0;const W=function(url,o){const w=new RW(url,o);if(!/stockfish/i.test(String(url)))return w;const id=++n;let lines=0;const pm=w.postMessage.bind(w);
  w.postMessage=function(m){try{const t=String(m),v=/^setoption name MultiPV value (\d+)/.exec(t),x=/^position fen (\S+)/.exec(t);if(v)lines=+v[1];if(x)window.__ctPos.push({b:x[1],w:id,lines});}catch(e){}return pm.apply(null,arguments);};return w;};W.prototype=RW.prototype;window.Worker=W;}catch(e){}}
// every card in the list, as it is drawn
const cards=(b)=>b.page.evaluate(()=>{const T=(e)=>e?(e.innerText||'').replace(/\s+/g,' ').trim():null;const box=(e)=>{if(!e)return null;const r=e.getBoundingClientRect();return {l:r.left,t:r.top,r:r.right,b:r.bottom,w:r.width,h:r.height};};
  const whole=(e)=>!e||(e.scrollWidth<=e.clientWidth+1);
  return [...document.querySelectorAll('[data-ct="game-row"]')].filter(c=>c.getBoundingClientRect().height>0).map(c=>{const q=(s)=>c.querySelector('[data-ct="'+s+'"]');const small=[],clip=[];
    for(const e of c.querySelectorAll('span,button'))if([...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim())&&e.getBoundingClientRect().width>0){const f=parseFloat(getComputedStyle(e).fontSize);if(f<12)small.push(T(e)+' '+f);if(!whole(e)&&getComputedStyle(e).overflowX!=='visible')clip.push(T(e));}
    const n=(s)=>{const e=q('gstat-'+s);return e?(e.getAttribute('data-known')==='1'?+(/(\d+)$/.exec(T(e))||[])[1]:null):undefined;};
    return {names:T(q('game-opp')),src:T(q('game-src')),res:T(q('game-badge')),date:T(q('game-date')),counts:{bril:n('bril'),best:n('best'),great:n('great'),blun:n('blun')},text:T(c),box:box(c),pageY:c.getBoundingClientRect().top+(document.getElementById('root')||{scrollTop:0}).scrollTop,ask:T(q('game-ask')),
      bin:box(q('game-remove')),depth:box(q('game-depth')),keep:box(q('game-keep')),yes:box(q('game-remove-yes')),small,clip};});});
const stores=(b)=>b.page.evaluate(()=>{const g=(k)=>{try{return JSON.parse(localStorage.getItem(k)||'null');}catch(e){return null;}};const len=(x)=>Array.isArray(x)?x.length:0;const s=g('ct_gamestats')||{};return {tallies:Object.keys(s).sort(),mistakes:len(g('ct_mymistakes')),bril:len(g('ct_mybrilliancies')),follow:len(g('ct_followbril')),pasted:len(g('ct_pasted'))};});
const review=(b)=>b.page.evaluate(()=>{const rv=window.__ctReview;const T=(s)=>{const e=document.querySelector(s);return e?(e.innerText||'').replace(/\s+/g,' ').trim():null;};if(!rv)return null;
  const c=(k)=>['w','b'].reduce((a,s)=>a+((rv.summary[s].counts||{})[k]||0),0);const pos=(rv.positions||[]).map(p=>{const rows=[];for(let r=0;r<8;r++){let row='',e=0;for(let k=0;k<8;k++){const x=p.board[r][k];if(x){if(e){row+=e;e=0;}row+=x.c==='w'?x.t.toUpperCase():x.t;}else e++;}if(e)row+=e;rows.push(row);}return rows.join('/');});
  const asked=(window.__ctPos||[]).map(x=>({i:pos.indexOf(x.b),cards:x.lines===3}));
  return {plies:rv.plies.length,acc:[rv.summary.w.accuracy,rv.summary.b.accuracy],path:rv.engine&&rv.engine.path,players:T('[data-ct="sum-players"]'),key:rv.meta&&rv.meta.key||null,count:{bril:c('Brilliant'),best:c('Best'),great:c('Great'),blun:c('Blunder')},mist:c('Mistake')+c('Blunder'),
    searched:asked.filter(x=>!x.cards&&x.i>=0).length,other:asked.filter(x=>!x.cards&&x.i<0).length,cards:asked.filter(x=>x.cards).map(x=>x.i)};});   // searched: positions of the game asked of the review's engines or the bar's; other: any other position asked of them; cards: what the three line cards' engine was asked, by the game's position (-1: not one of the game's)
const back=async(b)=>{await b.tapCt('rev-summary-back');await b.page.locator('[data-ct="add-games-toggle"],textarea').first().waitFor({state:'visible',timeout:20000});await b.settle(700);};
const reload=async(b)=>{await b.page.reload();await b.settle(2600);await b.tile('Review');await b.settle(900);};
// a tap box: its size, and whether its middle and its four corners belong to it
const hit=(b,ct,i)=>b.page.evaluate(([ct,i])=>{const c=[...document.querySelectorAll('[data-ct="game-row"]')].filter(x=>x.getBoundingClientRect().height>0)[i];const e=c&&c.querySelector('[data-ct="'+ct+'"]');if(!e)return null;e.scrollIntoView({block:'center'});const r=e.getBoundingClientRect();
  const at=(x,y)=>{const h=document.elementFromPoint(x,y);return !!h&&(h===e||e.contains(h));};return {w:r.width,h:r.height,centre:at(r.left+r.width/2,r.top+r.height/2),corners:[at(r.left+3,r.top+3),at(r.right-3,r.top+3),at(r.left+3,r.bottom-3),at(r.right-3,r.bottom-3)]};},[ct,i||0]);
const tapOn=async(b,ct,i)=>{const e=b.page.locator('[data-ct="game-row"]').nth(i||0).locator('[data-ct="'+ct+'"]');if(await e.count()===0)return false;await e.scrollIntoViewIfNeeded();await e.click({timeout:5000});await b.settle(350);return true;};
const apart=(p,q)=>!!p&&!!q&&(p.r<=q.l+.5||q.r<=p.l+.5||p.b<=q.t+.5||q.b<=p.t+.5);
const big=(x)=>!!x&&x.w>=43.5&&x.h>=43.5&&x.centre&&x.corners.every(Boolean);
L.run(async()=>{const ONLY=process.env.CT_G448_ONLY||'';const on=(k)=>!ONLY||ONLY.split(',').includes(k);   // CT_G448_ONLY=node,kunal761,card,acct,refresh runs some blocks (controls; never the graded run)
  // -- node: which pastes are one game, and what is kept of a text --
  if(on('node')){const E=require('../engine-extract.js');const row=(t,at)=>{const st=E.pgnStart(t),r=E.loadSANs(E.parsePGN(t),st.game);return E.pasteRow(t,E.parsePGNHeaders(t),r,st.fen||'',E.pgnCut(r,st.plyBase||0),at);};const list=(...rs)=>rs.reduce((a,r)=>E.pasteAdd(a,r),[]);const say=(ok,t,x)=>L.say(ok,'node: TC-RV57-m '+t,x);
    const A=()=>row(PLAYED,1000),C=()=>row(TYPO,900);const names=(l)=>l.map(r=>(r.white||'-')+(r.cut?' half':'')).join(', ');
    say(names(list(A(),A()))==='Anna'&&list(A(),{...A(),at:5000})[0].at===5000,'the same game twice is one row, at the time of the last paste',names(list(A(),A())));
    say(names(list(row(MATE,1),row(MATE.replace('#',''),2)))==='Zoe Lindqvist','and so it is when the second text leaves out its check marks');
    say(names(list(C(),A()))==='Anna'&&list(C(),A())[0].cut===undefined,'the corrected text takes the place of the half-read one',names(list(C(),A())));
    say(names(list(A(),C()))==='Anna half, Anna','a half-read text after the whole one is its own row: the whole game keeps its place',names(list(A(),C())));
    say(names(list(A(),{...A(),white:'Zoe'}))==='Zoe, Anna'&&new Set(list(A(),{...A(),white:'Zoe'}).map(r=>r.id)).size===2,'the same moves under other names are another game, with its own key');
    const bare=PLAYED.slice(PLAYED.indexOf('1. e4'));say(names(list(A(),row(bare,2000)))==='Anna'&&names(list(row(bare,900),A()))==='Anna','the moves alone, with no names, are the game that has them, and take its names when they come later');
    const TWO=PLAYED+'\n\n[Event "2"]\n[White "Zoe"]\n[Black "Max"]\n\n1. d4 d5 2. c4 0-1',ONE=PLAYED+' [Event "2"] [White "Zoe"]\n\n1. d4 d5 0-1';say(row(TWO,1).pgn===PLAYED&&row(ONE,1).pgn===PLAYED,'of two games pasted at once the first one\'s text is kept, whole',{two:row(TWO,1).pgn.slice(-30),one:row(ONE,1).pgn.slice(-30)});
    const BOOK=PLAYED.replace('2. Nf3','2. Nf3 {'+'many words '.repeat(2500)+'}');say(BOOK.length>27000&&row(BOOK,1).pgn.length<600&&row(BOOK,1).id===A().id&&row(row(BOOK,1).pgn,1).mv===A().mv&&row(BOOK,1).res==='1-0','of a text with a book\'s worth of notes the game is kept, and reads back the same ('+BOOK.length+' letters, '+row(BOOK,1).pgn.length+' kept)');
    const SET='[White "Ana"]\n[SetUp "1"]\n[FEN "r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4"]\n\n4. Ng5 d5 5. exd5 ',SQ=row(SET+'{'+'x '.repeat(12000)+'} *',1);say(row(SET+'*',1).id!==row(SET.replace(' - 4 4',' - 6 4')+'*',1).id&&SQ.pgn.length<400&&row(SQ.pgn,1).id===SQ.id,'a set-up game keeps its position, in its key and in what is kept of a long text',SQ.pgn);
    say(row(TYPO,1).res===''&&row(row(TYPO,1).pgn,1).mv===row(TYPO,1).mv&&!!row(row(TYPO,1).pgn,1).cut,'a half-read game has no result, and its kept text stops at the same move');
    const D=[['2026.12.20','Dec 20'],['2025.12.20','Dec 20, 2025'],['1858.11.02','Nov 2, 1858'],['1858.11.??','Nov 1858'],['1858.??.??','1858'],['????.??.??',''],['',''],['2026-12-05','Dec 5']].map(([d,w])=>[d,E.pasteDay(d,Date.UTC(2026,11,23)),w]);say(D.every(x=>x[1]===x[2]),'the dates, with as much as the PGN has: '+D.map(x=>x[1]||'none').join('; '),D.filter(x=>x[1]!==x[2]));
    const acct=[{src:'cc',white:'anna',black:'BORIS',date:1,pgn:PLAYED.replace(/\[Date[^\n]*\n/,'')}];say(E.pasteShown([A()],acct).length===0&&E.pasteShown([row(MATE,1)],acct).length===1&&E.pasteShown([{...A(),white:'Zoe'}],acct).length===1,'a pasted game that an account\'s list holds is not shown beside it; others are');}
  // -- the whole story on his phone --
  if(on('kunal761')){const T='kunal761: TC-RV57';R.shareAnalysis(true);const b=await L.launch({geo:'kunal761',name:'g448-kunal761',store:{ct_pool:'3'}});await b.page.addInitScript(recordPos);await b.open();const st0=await stores(b);
    let c1=null,c2=null,r2=null,c3=null,r3=null,st3=null,c4=null,r5=null,ms=null,c6=null;const step=async(w,f)=>{try{return await f();}catch(e){L.note(T+' '+w+': '+String(e).replace(/\s+/g,' ').slice(0,200));return null;}};
    await step('half-read',async()=>{await R.importPgn(b,TYPO);await back(b);c1=await cards(b);});
    L.say(!!c1&&c1.length===1&&/^Anna vs Boris$/.test(c1[0].names||'')&&c1[0].src==='Pasted'&&!/1-0|won/i.test(c1[0].text),T+'-b a game read only part of the way is one card, "'+(c1&&c1[0]&&c1[0].text)+'", with no result',c1&&c1.map(c=>c.text));
    await step('whole',async()=>{await R.importPgn(b,PLAYED,240000);r2=await review(b);await back(b);c2=await cards(b);await b.shot('448-kunal761-list');});
    L.say(!!c2&&c2.length===1&&c2[0].res==='1-0',T+'-b pasting its corrected text leaves one card, the whole game\'s ('+(c2&&c2.length)+', "'+(c2&&c2[0]&&c2[0].text)+'")',c2&&c2.map(c=>c.text));
    L.say(!!c2&&!!c2[0]&&c2[0].names==='Anna vs Boris'&&c2[0].src==='Pasted'&&c2[0].res==='1-0'&&c2[0].date==='Nov 30'&&!!r2&&['bril','best','great','blun'].every(k=>c2[0].counts[k]===r2.count[k]),T+'-a a pasted game is a card in Your games: its names, Pasted, its result, its date and its review\'s counts ("'+(c2&&c2[0]&&c2[0].text)+'")',{card:c2&&c2[0]&&c2[0].counts,review:r2&&r2.count});
    await step('the Opera game',async()=>{await R.importPgn(b,OPERA,240000);r3=await review(b);st3=await stores(b);await back(b);c3=await cards(b);});
    L.say(!!c3&&c3.length===2&&/DukeKarl/.test(c3[0].names||'')&&c3[1].names==='Anna vs Boris',T+'-c the newest paste is the first card ('+(c3&&c3.map(c=>c.names).join(' | '))+')',c3&&c3.map(c=>c.names));
    L.say(!!r3&&r3.count.bril>0&&r3.mist>0,T+'-g PRECONDITION the Opera game has Brilliant moves ('+(r3&&r3.count.bril)+') and mistakes ('+(r3&&r3.mist)+')',r3&&r3.count);
    L.say(!!st3&&st3.pasted===2&&JSON.stringify(st3.tallies)===JSON.stringify(st0.tallies)&&st3.mistakes===st0.mistakes&&st3.bril===st0.bril&&st3.follow===st0.follow,T+'-g and nothing of his grew: tallies '+(st3&&st3.tallies.length)+', drill cards '+(st3&&st3.mistakes)+', Brilliant moves '+(st3&&st3.bril)+', as before ('+(st3&&st3.pasted)+' pasted games kept)',{before:st0,after:st3});
    await step('reload',async()=>{await reload(b);c4=await cards(b);await b.shot('448-kunal761-reload');});
    L.say(!!c4&&!!c3&&c4.length===2&&c4.every((c,i)=>c.text===c3[i].text),T+'-d after a reload the same cards are there, word for word ('+(c4&&c4.length)+')',{after:c4&&c4.map(c=>c.text),before:c3&&c3.map(c=>c.text)});
    await step('open it',async()=>{const t0=Date.now();await b.page.locator('[data-ct="game-row"]').nth(1).click();await b.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:60000});ms=Date.now()-t0;
      await b.page.waitForFunction(()=>(window.__ctPos||[]).some(x=>x.lines===3),null,{timeout:20000}).catch(()=>{});   /* the cards' engine is made at the open and asked when it is ready: the reading waits for that, then for anything a review would start */
      await b.settle(2500);r5=await review(b);await b.shot('448-kunal761-opened');});
    L.say(!!r5&&r5.cards.length>=1,T+'-e PRECONDITION the recorder is alive on the opened page: it sees an engine asked a position there, the three line cards\' own ('+(r5&&r5.cards.length)+' asked)',r5&&r5.cards);   // without it a count of 0 below could be a recorder that sees nothing
    L.say(!!r5&&!!r2&&r5.plies===50&&r5.path==='cache'&&r5.searched===0&&r5.other===0&&r5.cards.every(i=>i===0)&&JSON.stringify(r5.acc)===JSON.stringify(r2.acc)&&/Anna vs Boris/.test(r5.players||''),T+'-e a tap opens the kept review in '+ms+' ms: '+(r5&&r5.acc)+' as at first ('+(r2&&r2.acc)+'), nothing analysed again: '+(r5&&r5.searched)+' positions of the game and '+(r5&&r5.other)+' others asked of the review\'s engines or the bar\'s; the line cards\' engine read the position on the board and no other (the game\'s position '+(r5&&r5.cards.join(','))+')',r5);
    await step('again',async()=>{await back(b);await R.importPgn(b,PLAYED,240000);await back(b);c6=await cards(b);});
    L.say(!!c6&&c6.length===2&&c6[0].names==='Anna vs Boris',T+'-f pasting the same game again does not list it twice ('+(c6&&c6.length)+' cards, it is the first now)',c6&&c6.map(c=>c.names));
    // the bin asks on the card, and nothing moves
    let q1=null,q2=null,q3=null,q4=null;await step('bin',async()=>{await tapOn(b,'game-remove',0);q1=await cards(b);await b.shot('448-kunal761-ask');await tapOn(b,'game-keep',0);q2=await cards(b);await tapOn(b,'game-remove',0);await tapOn(b,'game-remove-yes',0);await b.settle(500);q3=await cards(b);await reload(b);q4=await cards(b);});
    L.say(!!q1&&!!c6&&q1.length===2&&/^Remove this game\?$/.test(q1[0].ask||'')&&!!q1[0].keep&&!!q1[0].yes&&q1.every((c,i)=>Math.abs(c.box.h-c6[i].box.h)<=.5)&&Math.abs((q1[1].pageY-q1[0].pageY)-(c6[1].pageY-c6[0].pageY))<=.5,T+'-h the bin asks on the card itself ("'+(q1&&q1[0]&&q1[0].ask)+'"), its height the same and no card moved',{ask:q1&&q1.map(c=>[c.box.h,c.pageY]),before:c6&&c6.map(c=>[c.box.h,c.pageY])});
    L.say(!!q2&&!!c6&&q2.length===2&&q2[0].text===c6[0].text,T+'-h Keep puts the card back as it was',q2&&q2.map(c=>c.text));
    L.say(!!q3&&q3.length===1&&/DukeKarl/.test(q3[0].names||''),T+'-i Remove takes the card away ('+(q3&&q3.map(c=>c.names).join(', '))+')',q3&&q3.map(c=>c.names));
    L.say(!!q4&&q4.length===1&&/DukeKarl/.test(q4[0].names||''),T+'-i and it is still gone after a reload ('+(q4&&q4.map(c=>c.names).join(', '))+')',q4&&q4.map(c=>c.names));
    L.say(b.errs.length===0,T+'-m zero app errors',b.errs.slice(0,3));await b.close();}
  // -- the card itself, at three sizes --
  for(const geo of ['kunal761','se','w812h375']){if(!on('card')&&!on(geo+'-card'))continue;const T=geo+' card: TC-RV57';const b=await L.launch({geo,name:'g448c-'+geo,store:{ct_pool:'3'}});await b.open();let c=null,h=[],a=null,ha=[];
    try{await R.importPgn(b,MATE);await back(b);h=[await hit(b,'game-remove',0),await hit(b,'game-depth',0)];c=await cards(b);await b.shot('448-'+geo+'-card');await tapOn(b,'game-remove',0);ha=[await hit(b,'game-keep',0),await hit(b,'game-remove-yes',0)];a=await cards(b);await b.shot('448-'+geo+'-card-ask');}catch(e){L.note(T+' '+String(e).slice(0,200));}
    const k=c&&c[0],q=a&&a[0];
    L.say(!!k&&k.names==='Zoe Lindqvist vs Max Okafor'&&k.src==='Pasted'&&k.date==='Dec 5'&&k.res==='1-0'&&k.small.length===0&&k.clip.filter(t=>t!==k.names).length===0,T+'-j its words are whole and at least 12 points: "'+(k&&k.text)+'"',k&&{small:k.small,clip:k.clip});
    L.say(!!k&&h.every(big)&&apart(k.bin,k.depth),T+'-j the bin ('+(h[0]&&Math.round(h[0].w)+'x'+Math.round(h[0].h))+') and the depth button ('+(h[1]&&Math.round(h[1].w)+'x'+Math.round(h[1].h))+') take a finger, neither over the other',{hits:h,bin:k&&k.bin,depth:k&&k.depth});
    L.say(!!q&&ha.length===2&&ha.every(big)&&apart(q.keep,q.yes)&&q.small.length===0&&q.clip.filter(t=>t!==q.names).length===0,T+'-j asked, Keep and Remove take a finger too ('+ha.map(x=>x&&Math.round(x.w)+'x'+Math.round(x.h)).join(', ')+')',{hits:ha,ask:q&&q.ask,small:q&&q.small,clip:q&&q.clip});
    L.say(b.errs.length===0,T+'-m zero app errors',b.errs.slice(0,3));await b.close();}
  // -- beside an account's games --
  if(on('acct')){const T='kunal761 account: TC-RV57';const OPP=['Boris','Carl','Dana','Emil','Fay','Gus','Hana','Ivo'];const G=OPP.map((o,i)=>({src:'cc',acct:'anna',pgn:i===0?PLAYED:'[White "Anna"]\n[Black "'+o+'"]\n[Result "1-0"]\n\n1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Be7 6. Re1 b5 1-0',white:'Anna',black:o,wr:'win',tc:'blitz',date:Date.UTC(2026,11,20-i,12)}));
    const b=await L.launch({geo:'kunal761',name:'g448-acct',store:{ct_pool:'3',ct_acctask_swept:'1',ct_acctasked:{'cc:anna':1},ct_accts:['cc:anna'],ct_acctgames:{'cc:anna':G}}});await b.open();let n0=null,c1=null,c2=null,st=null,chips=null,f1=null,f2=null;
    const count=()=>b.page.evaluate(()=>{const e=document.querySelector('[data-ct="glist-count"]');return e?(e.innerText||'').trim():null;});
    try{await b.tile('Review');await b.settle(1200);n0=await count();await R.importPgn(b,PLAYED,240000);await back(b);c1={n:await count(),cards:(await cards(b)).map(c=>c.names+' '+c.src)};
      await R.importPgn(b,MATE);await back(b);c2={n:await count(),cards:(await cards(b)).map(c=>c.names+' '+c.src)};st=await stores(b);await b.shot('448-acct-list');
      await b.tapCt('gf-toggle');await b.settle(400);chips=await b.page.evaluate(()=>[...document.querySelectorAll('[data-ct^="gf-acct-"],[data-ct="gf-pasted"]')].map(e=>(e.innerText||'').trim()));await b.shot('448-acct-filter');if(chips.includes('Pasted')){await b.tapCt('gf-pasted');await b.settle(500);f1=(await cards(b)).map(c=>c.names);await b.tapCt('gf-pasted');await b.settle(300);}
      await b.page.locator('[data-ct="glist-search"]').fill('pasted');await b.settle(500);f2=(await cards(b)).map(c=>c.names);}catch(e){L.note(T+' '+String(e).replace(/\s+/g,' ').slice(0,220));}
    L.say(n0==='8 loaded'&&!!c1&&c1.n==='8 loaded'&&!c1.cards.some(x=>/Pasted$/.test(x))&&!!st&&st.pasted===2,T+'-k a pasted game that the account\'s list holds is not shown a second time ('+n0+', then '+(c1&&c1.n)+')',c1);
    L.say(!!c2&&c2.n==='9 loaded'&&c2.cards[0]==='Zoe Lindqvist vs Max Okafor Pasted',T+'-k another pasted game is one card more, the first ('+(c2&&c2.n)+', "'+(c2&&c2.cards[0])+'")',c2);
    L.say(!!st&&st.tallies.length>0&&st.tallies.every(k=>/^cc:/.test(k)),T+'-g the stored tallies are the account\'s games only ('+(st&&st.tallies.length)+')',st&&st.tallies);
    L.say(!!chips&&chips.join('|')==='anna|Pasted'&&!!f1&&f1.join('|')==='Zoe Lindqvist vs Max Okafor',T+'-l Filter has a Pasted chip beside the account\'s ('+(chips&&chips.join(', '))+'), and it leaves the pasted game ('+(f1&&f1.join(', '))+')',{chips,f1});
    L.say(!!f2&&f2.join('|')==='Zoe Lindqvist vs Max Okafor',T+'-l and the name box finds it by the word pasted',f2);
    L.say(b.errs.length===0,T+'-m zero app errors',b.errs.slice(0,3));await b.close();}
  // -- a refresh with a pasted game in the list --
  if(on('refresh')){const T='kunal761 refresh: TC-RV57';const t0=Date.now();const SHORT='1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Be7 6. Re1 b5 7. Bb3 d6 1-0';
    const mk=(k,t,pgn)=>({src:'cc',acct:'anna',pgn:pgn||'[Event "Live Chess"]\n[White "Anna"]\n[Black "'+k+'"]\n[Result "1-0"]\n\n'+SHORT,white:'Anna',black:k,wr:'win',tc:'blitz',date:t});
    const games=Array.from({length:30},(_,i)=>mk('opp'+(100+i),t0-(i+1)*12*3600e3));const HELD=games.slice();let asked=0,skew=0;
    const api=(g)=>({url:'https://www.chess.com/game/live/'+Math.floor(g.date/1000),pgn:g.pgn,white:{username:g.white,result:'win'},black:{username:g.black,result:'checkmated'},time_class:g.tc,rules:'chess',end_time:Math.floor(g.date/1000)});
    const ym=(t)=>{const d=new Date(t);return d.getUTCFullYear()+'/'+String(d.getUTCMonth()+1).padStart(2,'0');};
    const b=await L.launch({geo:'kunal761',name:'g448-refresh',store:{ct_pool:'3',ct_acctask_swept:'1',ct_acctasked:{'cc:anna':1},ct_ccuser:'anna',ct_liuser:'',ct_accts:['cc:anna'],ct_acctcap:{'cc:anna':'all'},ct_acctgames:{'cc:anna':HELD}}});
    await b.ctx.addInitScript(()=>{try{const n=Date.now.bind(Date);Date.now=()=>n()+(+localStorage.getItem('g448_skew')||0);}catch(e){}});
    // every frame while __g448k names a card: where that card stands and whether the Add games row is open (the tab road of -p)
    await b.ctx.addInitScript(()=>{window.__g448f=[];const tick=()=>{try{const k=window.__g448k;if(k){const r=[...document.querySelectorAll('[data-ct="game-row"]')].find(c=>{const q=c.querySelector('[data-ct="game-opp"]');return q&&q.textContent===k&&c.getBoundingClientRect().height>0;});const tg=document.querySelector('[data-ct="add-games-toggle"]');
      if(r)window.__g448f.push([Math.round(r.getBoundingClientRect().top*10)/10,tg?tg.getAttribute('aria-expanded'):null,Math.round(document.getElementById('root').scrollTop)]);}}catch(e){}requestAnimationFrame(tick);};requestAnimationFrame(tick);});
    await b.ctx.route(/api\.chess\.com/,(route)=>{const u=route.request().url();asked++;const j=(o)=>route.fulfill({status:200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify(o)}).catch(()=>{});
      if(/\/games\/archives$/.test(u))return j({archives:[...new Set(games.map(g=>ym(g.date)))].sort().map(m=>'https://api.chess.com/pub/player/anna/games/'+m)});const m=/games\/(\d{4}\/\d{2})$/.exec(u);return j({games:m?games.filter(g=>ym(g.date)===m[1]).map(api):[]});});
    await b.open();const names=async()=>(await cards(b)).map(c=>c.names+(c.src==='Pasted'?' (Pasted)':''));const count=()=>b.page.evaluate(()=>{const e=document.querySelector('[data-ct="glist-count"]');return e?(e.innerText||'').trim():null;});
    const mid=()=>b.page.evaluate(()=>{const el=document.elementFromPoint(Math.round(innerWidth*.4),Math.round(innerHeight*.62));const m=el&&el.closest&&el.closest('[data-ct="game-row"]');const o=m&&m.querySelector('[data-ct="game-opp"]');const nb=[...document.querySelectorAll('button')].find(x=>/^\d+ new games?$/.test((x.textContent||'').trim())&&x.getBoundingClientRect().height>0);
      const tg=document.querySelector('[data-ct="add-games-toggle"]'),bx=tg&&tg.closest('[data-ct="add-games"]')&&tg.closest('[data-ct="add-games"]').parentElement;   // the Add games row: open or folded, and how tall its box is
      return {k:o?o.textContent:null,y:m?Math.round(m.getBoundingClientRect().top*10)/10:null,btn:nb?nb.textContent.trim():null,st:Math.round(document.getElementById('root').scrollTop),open:tg?tg.getAttribute('aria-expanded'):null,box:bx?Math.round(bx.getBoundingClientRect().height*10)/10:null};});
    const again=async(want)=>{skew+=6*60000;await b.home();await b.page.evaluate((s)=>localStorage.setItem('g448_skew',String(s)),skew);const was=asked;await b.tile('Review');for(let i=0;i<60&&asked===was;i++)await b.settle(150);for(let i=0;i<60;i++){const A=await L.acctGames(b.page);if(((A.map||{})['cc:anna']||[]).length>=want)break;await b.settle(150);}await b.settle(900);};
    // -p THE TAB ROAD: the row opened again by hand at the top, 700 down, the Puzzles tab and back. noHold: the browser's own holding of a scroll position is switched off for it.
    const tabRoad=async(noHold)=>{await b.page.evaluate((off)=>{const id='g448-nohold',e=document.getElementById(id);if(off&&!e){const x=document.createElement('style');x.id=id;x.textContent='#root,#root *{overflow-anchor:none !important}';document.head.appendChild(x);}if(!off&&e)e.remove();document.getElementById('root').scrollTop=0;},noHold);await b.settle(400);
      if((await mid()).open!=='true'){await b.tapCt('add-games-toggle');await b.settle(500);}await b.page.mouse.move(150,470);await b.page.mouse.wheel(0,700);await b.settle(700);const p0=await mid();
      await b.tab('Puzzles');await b.settle(600);await b.page.evaluate((k)=>{window.__g448f=[];window.__g448k=k;},p0.k);await b.tab('Review');await b.settle(1500);
      const f=await b.page.evaluate(()=>{const a=window.__g448f||[];window.__g448k=null;window.__g448f=[];return a;});const p1=await mid();const hold=await b.page.evaluate(()=>getComputedStyle(document.getElementById('root')).overflowAnchor);
      return {p0,p1,hold,n:f.length,open:f.filter(x=>x[1]==='true').length,off:f.filter(x=>Math.abs(x[0]-p0.y)>1).length,ys:[...new Set(f.map(x=>x[0]))].slice(0,6),sts:[...new Set(f.map(x=>x[2]))].slice(0,6)};};
    let a0=null,m0=null,m1=null,n1=null,c1=null,n2=null,c2=null,st=null,t1=null,t2=null;
    try{await b.tile('Review');await b.settle(1500);await R.importPgn(b,PLAYED,240000);await back(b);await R.importPgn(b,MATE);await back(b);a0={c:await count(),n:(await names()).slice(0,3)};
      await b.page.mouse.move(150,470);await b.page.mouse.wheel(0,700);await b.settle(600);m0=await mid();
      games.unshift(mk('newopp',Date.now()+skew+7*60000-60000));await again(31);m1=await mid();await b.shot('448-refresh-waits');
      if(m1.btn){await b.page.locator('button',{hasText:/^1 new game$/}).first().click();await b.settle(700);}n1=await names();c1=await count();await b.shot('448-refresh-landed');
      games.unshift(mk('Boris',Date.now()+skew+7*60000-60000,PLAYED));await again(32);n2=await names();c2=await count();st=await stores(b);
      t1=await tabRoad(false);t2=await tabRoad(true);await b.shot('448-back-from-a-tab');}catch(e){L.note(T+' '+String(e).replace(/\s+/g,' ').slice(0,240));}
    const once=(a,f)=>!!a&&a.filter(f).length;
    L.say(!!a0&&a0.c==='32 loaded'&&a0.n[0]==='Zoe Lindqvist vs Max Okafor (Pasted)'&&a0.n[1]==='Anna vs Boris (Pasted)',T+'-n PRECONDITION two pasted games stand first, before his account\'s thirty ('+(a0&&a0.c)+', "'+(a0&&a0.n.slice(0,2).join('" and "'))+'")',a0);
    // [B10, 24 Dec 2026] THE WAY BACK CROSSES A FOLD. He has just pasted, so the Add games row stands open above the list when he goes down it, and RV70 folds it when he leaves Review: the box is
    // 159 shorter then (205 and 46 here). The list came back at the same scroll of the page and so 159 higher (the red of 23 Dec on c3d44714: opp103 at 435.6, then opp104 at 408.6); his place
    // goes with the fold now (chess.jsx glSettle). This line holds the next one to that road: a paste that left the row folded would let it pass without crossing anything.
    L.say(!!m0&&!!m1&&m0.open==='true'&&m1.open==='false'&&m0.box>m1.box+40,T+'-n PRECONDITION the Add games row is open above him when he goes down the list (its box '+(m0&&m0.box)+' tall) and folded when he is back from Home ('+(m1&&m1.box)+')',{before:m0&&{open:m0.open,box:m0.box,st:m0.st},after:m1&&{open:m1.open,box:m1.box,st:m1.st}});
    L.say(!!m0&&!!m1&&!!m0.k&&m0.st>300&&m1.k===m0.k&&Math.abs(m1.y-m0.y)<=1&&m1.btn==='1 new game',T+'-n a new game comes in while he is '+(m0&&m0.st)+' points down the list: "'+(m1&&m1.k)+'" stays under his eye ('+(m0&&m0.y)+' and '+(m1&&m1.y)+'), and the button says "'+(m1&&m1.btn)+'"',{before:m0,after:m1});
    L.say(!!n1&&n1[0]==='newopp'&&n1[1]==='Zoe Lindqvist vs Max Okafor (Pasted)'&&n1[2]==='Anna vs Boris (Pasted)'&&once(n1,x=>/Pasted/.test(x))===2&&c1==='33 loaded',T+'-n after the tap the new game is first and each pasted one is there once ('+(n1&&n1.slice(0,3).join(' | '))+'; '+c1+')',n1&&n1.slice(0,4));
    L.say(!!n2&&once(n2,x=>x==='Anna vs Boris (Pasted)')===0&&once(n2,x=>x==='Boris')===1&&once(n2,x=>/Pasted/.test(x))===1&&c2==='33 loaded'&&!!st&&st.pasted===2,T+'-o his account brings the pasted game itself: one card, the account\'s ('+(n2&&n2.slice(0,3).join(' | '))+'; '+c2+')',{names:n2&&n2.slice(0,5),count:c2,kept:st&&st.pasted});
    for(const [r,how] of [[t1,'the browser as it is'],[t2,'the browser\'s own holding of a scroll switched off']]){const W=T+'-p by a tab ('+how+'): ';
      L.say(!!r&&!!r.p0.k&&r.p0.st>300&&r.p0.open==='true'&&r.p1.open==='false'&&r.p0.box>r.p1.box+40&&r.n>=10&&r.open>=1&&r.open<r.n&&r.hold===(how==='the browser as it is'?'auto':'none'),W+'PRECONDITION '+(r&&r.p0.st)+' down with the row open (its box '+(r&&r.p0.box)+'), the Puzzles tab and back: '+(r&&r.n)+' frames read, the row still open in the first '+(r&&r.open)+' and folded after ('+(r&&r.p1.box)+'); overflow-anchor '+(r&&r.hold),r&&{n:r.n,open:r.open,hold:r.hold,st:[r.p0.st,r.p1.st]});
      L.say(!!r&&!!r.p0.k&&r.n>=10&&r.off===0&&r.p1.k===r.p0.k&&Math.abs(r.p1.y-r.p0.y)<=1,W+'"'+(r&&r.p0.k)+'" stands where it stood ('+(r&&r.p0.y)+') in '+(r?(r.n-r.off)+' of '+r.n:'no')+' frames after the return, and at rest ('+(r&&r.p1.y)+'); the page\'s scroll went '+(r&&r.sts.join(', then ')),r&&{ys:r.ys,sts:r.sts,before:r.p0,after:r.p1});}
    L.say(b.errs.length===0,T+'-m zero app errors',b.errs.slice(0,3));await b.close();}
},'448');
