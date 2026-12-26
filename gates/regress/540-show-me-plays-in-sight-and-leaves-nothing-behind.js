'use strict';
// GEOMETRY: his phone (kunal761, 375x761 with insets, R19), the shortest named phone (se, 320x568), where the bubble under the board has the least room, and his phone sideways (812x375 with the
// real insets), where the sentence is beside the board. CT_G540_GEOS picks them.
// THE ENGINE BRANCH: every launch passes ct_pool '3'. The game's review is recorded; what the live engine is asked is counted (its timed 'go' messages: a line's search
// is one; the evaluation bar's own 'go depth 12' at each position shown is not), never what it answers.
// gates/regress/540-show-me-plays-in-sight-and-leaves-nothing-behind.js - RV76. TC-RV76a..k. US-R354.
//
// WHY [batch 18, jobs/show-me-plays-where-he-can-see-it-and-leaves-nothing-behind-2026-12-23; run question q27, item 8, the orchestrator's answer A]: on a move where he missed a brilliant one, Show
// me played it behind the grade sheet, waited for a search of its own although the review holds the line, and switched the best move's green arrow on, which stood on the board after the line had
// played, on that move and on every later one.
//   a  the line plays in sight: while it plays nothing stands over the board (since RV64 the words are in the bubble under it)
//   b  it is the review's own line, move for move, twice, and starts at once: no search is asked for from the tap to its end
//   c  when it ends the board is the game's again and there is no arrow of the best move on it; the row under the move still names the line
//   d  stopped by Next in the middle, no arrow is left, there or on the move he goes back to
//   e  a review from before the lines were kept has none: then the engine is asked, and the line plays
// AND THE OTHER LINES A TAP PUTS ON THE BOARD [the second reader's findings 1 and 2, 24 Dec 2026], upright at both sizes:
//   f  one of the three best moves open and stepped into, then More, Show the engine's line (or Hide): the card closes and the board is the game's again. It stayed three moves on in a line nobody
//      had played, with the game's own move marked in the strip
//   g  Best on a slip: its line plays, then its green arrow and the engine's line stand on that move; on the next move that has a better one there is neither, nor on the way back. One tap left
//      the arrow on every later move, and the engine's line with it
//   i  Play in the More sheet, then Back: behind the summary the game stands still and makes no sound (finding 8: it played on to its end, every move's sound with it)
//   j  a Brilliant's own sound comes when the move comes on the board, and not again when he goes from the summary to another tab and back (finding 17). Not read: a deeper pass or the second look that
//      puts the same review back behind him, which goes the same way (chimeRef)
//   k  (kunal761) on the review's analysis board he tries 6.a3, plays the computer from there and makes a move in that game: the tab Review has the board with 6.a3 again. It showed the position
//      the game against the computer had come to: both play on the app's one board
//   h  (must still) the two switches in More are his: Show best move and Show the engine's line stay on from move to move until he turns them off
// THE INSTRUMENT: the chip by its spoken name, the board by the pieces on its squares, the arrow by its colour in the board's own drawing; no hook this change added (#432).
// NOT COVERED: the drill of missed brilliants (gate 185, 413), what Best and Play it out search for (gates 477, 501), the next game (gate 557 TC-RV83f and g), real touch.
// CONTROLS: gates/pairs/jobs/show-me-plays-where-he-can-see-it-and-leaves-nothing-behind-2026-12-23.json.
// CONTROL-RECORD: 0b642105 2026-12-25 total=15 red=6 scope=env:CT_G540_GEOS=kunal761,trial:469b1d22c73d how=#557 QA49 (batch 18, B17), one narrowed run in the browser: gates/pairs/jobs/show-me-plays-where-he-can-see-it-and-leaves-nothing-behind-2026-12-23.json, break the-green-arrow-stays: Show me switches the best move's arrow on again, as before, so it stands on the board when the line has ended - red: TC-RV76a, TC-RV76b, TC-RV76c, TC-RV76d; each of them passes on the code as it stands (37 of 37 in the checks' own run, k6)
process.env.CT_EXTRACT_ALLOW_STALE='1';
const L=require('../lib');const R=require('../drive/review');const E=require('../engine-extract');const fs=require('fs'),path=require('path');
const G=JSON.parse(fs.readFileSync(path.join(__dirname,'..','brilliant-fixed-tests.json'),'utf8')).regrade;   // gate 83's game: 23.bxc6 walks past 23.Reb1
const res=E.loadSANs(E.parsePGN(G.pgn)),sans=res.plies.map(p=>p.san),AT=45;
// the engine's lines at the two positions round 23.bxc6, as a review keeps them (pvU); every other position has none. Made with the app's own engine in Node (functions/sfnode.js, depth 16,
// one engine): PRE is the line from 23.Reb1, the review's own best move there (bU), asked with `searchmoves e1b1` (385) - a free search at that depth on this machine puts 23.Qb2 first (390),
// and a line the review keeps starts with the move it calls best; POST is the free search after 23.bxc6 (-357).
const PRE=['e1b1','h8h7','b5c6','a7c6','a6b7','g7b7','d4e6','d8c8'],POST=['e8c6','d4e6','g7e7','e6d4','e7e5','e2b2','h8h7','a6d3'];
const key=(s)=>{let h=5381;const str=s.join(' ')+'|sf18c';for(let i=0;i<str.length;i++)h=((h<<5)+h+str.charCodeAt(i))>>>0;return 'g'+h.toString(36)+'-'+s.length;};   // chess.jsx evalCacheKey, as gates 82 and 83 have it
const store=(lines)=>{const pvU=Array.from({length:sans.length+1},()=>null);if(lines){pvU[AT-1]=PRE;pvU[AT]=POST;}
  return {ct_ccuser:'kunal2023',ct_acctask_swept:'1',ct_accts:['cc:kunal2023'],ct_acctgames:{'cc:kunal2023':[{src:'cc',acct:'kunal2023',pgn:G.pgn.replace(/\[Black "[^"]*"\]/,'[Black "Opponent"]'),white:'Kunal2023',black:'Opponent',wr:'win',tc:'blitz',date:1793640000000}]},ct_pool:'3',
    ct_evalcache:{[key(sans)]:{...G.cache,...(lines?{pvU}:{}),at:Date.now()}},ct_mybrilliancies:[],ct_bril_rule:'2',ct_missed_bril:'1'};};
const occ=(g)=>g.board.flat().map(p=>p?'x':'.').join('');
const states=(()=>{let g=res.positions[AT-1];const o=[occ(g)];for(const u of PRE.slice(0,5)){g=E.makeMove(g,E.uciToMove(g,u));o.push(occ(g));}return o;})();
const SUMM=()=>({snd:window.__snd,sum:[...document.querySelectorAll('[data-ct="rev-summary"]')].some(e=>e.getBoundingClientRect().width>1)});   // on the summary there is no board to read
const COUNT=()=>{window.__snd=0;for(const k of ['OscillatorNode','AudioBufferSourceNode'])try{const p=window[k].prototype,o=p.start;p.start=function(){window.__snd++;return o.apply(this,arguments);};}catch(e){}window.__go=0;window.__any=0;const pm=Worker.prototype.postMessage;Worker.prototype.postMessage=function(m,...a){if(typeof m==='string'&&/^go\b/.test(m)){window.__any++;if(/^go (?:nodes|movetime) /.test(m))window.__go++;}return pm.call(this,m,...a);};};
// one reading of the screen: the board's men (his way up), what stands over it, the best move's arrow
const READ=()=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')&&getComputedStyle(d).visibility!=='hidden').sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];if(!g)return null;
  const kids=[...g.children].slice(0,64),flip=/h/.test(kids[56].innerText||'');let o=kids.map(k=>k.querySelector('img')?'x':'.');if(flip)o=o.reverse();const b=g.getBoundingClientRect();
  const over=['rev-grade-sheet','rev-side-bubble','rev-line-bubble','rev-sheet'].map(k=>[k,document.querySelector('[data-ct="'+k+'"]')]).filter(([,e])=>{if(!e||getComputedStyle(e).visibility==='hidden')return false;const q=e.getBoundingClientRect();return q.width>1&&q.height>1&&q.left<b.right-1&&q.right>b.left+1&&q.top<b.bottom-1&&q.bottom>b.top+1;}).map(([k])=>k);
  const green=[...document.querySelectorAll('svg *')].filter(e=>/^(#5bd16a|rgb\(91, 209, 106\))$/i.test(e.getAttribute('fill')||e.getAttribute('stroke')||'')).length;
  const row=[...document.querySelectorAll('[data-ct="rev-bestline"]')].find(e=>e.getBoundingClientRect().height>0);
  const cmp=document.querySelector('[data-ct="rev-compact"]');
  return {snd:window.__snd,sum:[...document.querySelectorAll('[data-ct="rev-summary"]')].some(e=>e.getBoundingClientRect().width>1),eng:cmp?cmp.getAttribute('data-eng'):null,card:!!document.querySelector('[data-ct="rev-line-close"]'),occ:o.join(''),over,green,row:row?(row.innerText||'').replace(/\s+/g,' ').trim():null,go:window.__go,any:window.__any,cards:[...document.querySelectorAll('[data-ct="rev-lines"]')].filter(e=>e.getBoundingClientRect().height>0).every(e=>e.getAttribute('data-state')==='ready'),ply:(document.querySelector('[data-ct="rev-compact"]')||{getAttribute(){return null;}}).getAttribute('data-ply'),t:Math.round(performance.now())};};
const CELLS={kunal761:{geo:'kunal761'},se:{geo:'se'},side:{geo:'w812h375',realInsets:'0,21,47,47'}};
L.run(async()=>{
  L.say(PRE[0]==='e1b1'&&states.length===6&&new Set(states).size>=5,'TC-RV76 PRECONDITION the kept line starts with the missed 23.Reb1 and is five legal moves ('+PRE.slice(0,5).join(' ')+')');
  for(const cn of (process.env.CT_G540_GEOS||'kunal761,se,side,old').split(',')){const old=cn==='old',C=old?CELLS.kunal761:CELLS[cn];if(!C)throw new Error('unknown cell '+cn);const P=(old?'kunal761, a review with no lines':cn)+' ';
    const b=await L.launch(Object.assign({},C,{geo:C.geo,name:'g540-'+cn,store:store(!old)}));await b.ctx.addInitScript(COUNT);const rd=()=>b.page.evaluate(READ);
    try{await b.open();await b.tile('Review');await b.settle(1000);await b.page.locator('[data-ct="game-row"]').first().click({timeout:8000});await b.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:120000});await R.startReview(b);await R.goPly(b,AT);await R.gradeSheet(b,true);
      // the engine is let finish what the screen asked of it
      let q=-1,still=0;for(let t=0;t<40000&&still<1500;t+=250){const g=await rd();if(g.any===q&&g.cards)still+=250;else{q=g.any;still=0;}await b.page.waitForTimeout(250);}
      const m0=await rd(),chip=b.page.locator('button[aria-label^="A brilliant move was here: "]').first();const there=await chip.isVisible().catch(()=>false);
      L.say(there&&m0.occ===occ(res.positions[AT])&&m0.green===0&&still>=1500,P+'TC-RV76 DENOMINATOR 23.bxc6 is on the board, Show me is offered, no arrow of the best move is there and the engine is still',{there,green:m0.green,still});
      if(!there){await b.close();continue;}
      /* RE-KEYED batch 18 (RV64): sideways the words of the move stand in the white bubble over the column, and over this row: he closes it with its x first */if(cn==='side'){const x=b.page.locator('[data-ct="rev-side-bubble-close"]').first();if(await x.isVisible().catch(()=>false)){await x.click();await b.settle(500);m0.t=(await rd()).t;/* the time runs from the tap on Show me, not from this one */}}
      const tap1=chip.click(),t0=m0.t,seen=[];let end=null;   // the board is read from before the tap on: on a loaded machine the tap's call can return when the line's first position has gone
      for(let k=0;k<700;k++){const m=await rd();if(!seen.length||seen[seen.length-1].occ!==m.occ||m.over.length||m.green)seen.push(m);const played=seen.filter(x=>x.occ===states[5]).length>=2||seen.length>9;if(played&&m.occ===m0.occ){if(end===null)end=m.t;if(m.t-end>1200)break;}else end=null;await b.page.waitForTimeout(40);}
      await tap1;
      const z=await rd();
      /* sideways there is no row for it (RV42, take 4: the three best moves of the next move have its place in the column): the button that played it, '!! missed Reb1', stands there and names it */if(cn==='side')z.row=await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="rev-missbril"]'),t=e&&e.getBoundingClientRect().width>1?(e.innerText||'').replace(/\s+/g,' ').trim():'',m=/[RrR\u2656\u265c]\s?eb1\b/.exec(t);return m?'best line 23.'+m[0]:'(the button says '+t+')';});
      if(process.env.CT_G540_SHOT&&!old)await b.shot(process.env.CT_G540_SHOT+'-'+cn+'-after-the-line');
      const first=seen.find(x=>x.occ===states[1]);const order=[];for(const x of seen)if(states.includes(x.occ)&&order[order.length-1]!==x.occ)order.push(x.occ);const want=states.filter((s,i)=>i===0||s!==states[i-1]),twice=want.concat(want);
      if(!old){
        L.say(seen.length>4&&seen.every(x=>!x.over.length),P+'TC-RV76a while it plays nothing stands over the board ('+seen.length+' changes read)',seen.filter(x=>x.over.length).slice(0,3).map(x=>x.over));
        L.say(!!first&&[twice,twice.slice(1)].some(w=>w.join()===order.join())/* the line's first piece glides at once, so in the first round its first position stands for one frame and is seen or not */,P+'TC-RV76b the line on the board is the review\'s own, '+want.length+' positions in order, played twice ('+order.length+' seen, the first one stands for a frame)',{got:order.length,want:[twice.length-1,twice.length]});
        L.say(z.go===m0.go&&!!first&&first.t-m0.t<1200,P+'TC-RV76b it starts at once, 23.Reb1 on the board '+(first&&(first.t-m0.t))+' ms after the tap, and no search for a line is asked for ('+(z.go-m0.go)+')',{go:[m0.go,z.go]});
        L.say(z.occ===m0.occ&&z.green===0&&/^best line 23\. ?Reb1\b/.test(String(z.row||'').replace(/[\u2654-\u265f]\s?/g,'R').replace(/RR/g,'R')),P+'TC-RV76c at its end the game\'s own position is back, no arrow of the best move is left ('+z.green+') and the row names the line ("'+String(z.row||'').slice(0,40)+'")',{green:z.green,row:z.row});
        // stopped in the middle: played again, and Next while it plays
        await chip.click();await b.page.waitForTimeout(1500);const mid=await rd();await b.page.locator('[aria-label="Next move"]').first().click();await b.settle(900);const n1=await rd();await b.page.locator('[aria-label="Previous move"]').first().click();await b.settle(900);const n2=await rd();
        L.say(mid.occ!==m0.occ&&n1.occ===occ(res.positions[AT+1])&&n2.occ===m0.occ&&n1.green===0&&n2.green===0,P+'TC-RV76d stopped by Next, the game\'s next position is on the board and no arrow is left, there or back at 23.bxc6 ('+n1.green+', '+n2.green+')',{mid:mid.occ!==m0.occ,ply:[n1.ply,n2.ply]});
        if(cn!=='side'){const more=async(re)=>{await b.tapCt('rev-more',400);await b.tapText(re,{wait:600});},step=async(t,n)=>{for(let i=0;i<n;i++){await b.page.locator('[aria-label="'+t+' move"]').first().click();await b.settle(140);}await b.settle(400);};
          await R.gradeSheet(b,false);await b.page.waitForFunction(()=>document.querySelectorAll('[data-ct="rev-line-card"][role="button"]').length>=2,null,{timeout:20000}).catch(()=>{});
          const f=[];for(const re of [/^Show the engine\u2019s line$/,/^Hide the engine\u2019s line$/]){await b.page.locator('[data-ct="rev-line-card"][role="button"]').first().click({timeout:9000});await b.settle(250);for(let i=0;i<2;i++){await b.page.locator('[data-ct="rev-line-next"]').first().click();await b.settle(250);}const o=await rd();await more(re);const c=await rd();f.push({moved:o.card&&o.occ!==m0.occ,back:!c.card&&c.occ===m0.occ,eng:c.eng});}
          L.say(f.length===2&&f.every(x=>x.moved&&x.back)&&f[0].eng==='1'&&f[1].eng==='0',P+'TC-RV76f a best move open, two steps into its line, then the engine\'s line switched on, and once more switched off: each time the card closes and the game\'s own position is on the board ('+f.map(x=>x.moved+'/'+x.back).join(', ')+')',f);
          const at=await b.page.evaluate(()=>{const A=window.__ctReview.analysis,sl=(a)=>/^(Inaccuracy|Mistake|Blunder)$/.test(a.sel||'')&&a.bestMove&&a.bestSan&&!a.mbril;for(let i=1;i<A.length-1;i++)if(sl(A[i]))for(let j=i+1;j<A.length;j++)if(A[j].bestMove)return [i+1,j+1];return null;});
          await R.goPly(b,at[0]);await R.gradeSheet(b,true);await b.settle(300);const g0=await rd();await R.gradeTap(b,'rev-best',300);let g1=null;for(let t=0;t<24000;t+=300){g1=await rd();if(g1.occ===g0.occ&&g1.green)break;await b.page.waitForTimeout(300);}
          await step('Next',at[1]-at[0]);const g2=await rd();await step('Previous',at[1]-at[0]);const g3=await rd();
          L.say(g0.green===0&&g1.occ===g0.occ&&g1.green>0&&g1.eng==='1'&&+g2.ply===at[1]&&g2.green===0&&g2.eng==='0'&&+g3.ply===at[0]&&g3.green===0&&g3.eng==='0'&&!g3.row,P+'TC-RV76g Best at half move '+at[0]+': its arrow and the engine\'s line stand on that move ('+g1.green+', '+g1.eng+'); at '+at[1]+', which has a better move too, there is neither ('+g2.green+', '+g2.eng+'), nor back at '+at[0]+' ('+g3.green+', '+g3.eng+')',{at,g1:[g1.green,g1.eng],g2:[g2.green,g2.eng],g3:[g3.green,g3.eng,g3.row]});
          // Auto-play, then Back; and a Brilliant's sound
          await R.goPly(b,10);await b.settle(200);await b.tapCt('rev-more',400);await b.tapText(/^Play$/,{wait:0});let i0=await rd();for(let t=0;t<6000&&!(+i0.ply>=11);t+=150){await b.page.waitForTimeout(150);i0=await rd();}
          await b.tapCt('rev-back',250);const i1=await b.page.evaluate(SUMM);await b.page.waitForTimeout(3300);const i2=await b.page.evaluate(SUMM);
          L.say(+i0.ply>=11&&i1.snd>0&&i1.sum&&i2.sum&&i2.snd===i1.snd,P+'TC-RV76i Auto-play had come to half move '+i0.ply+' when he went Back: 3.5 s on the summary, '+(i2.snd-i1.snd)+' sounds were made ('+i1.snd+' before that)',{ply:i0.ply,snd:[i1.snd,i2.snd]});
          await R.startReview(b);const br=await b.page.evaluate(()=>window.__ctReview.analysis.findIndex(a=>a.cls&&a.cls.label==='Brilliant')+1);await R.goPly(b,br-1);await b.settle(300);const j0=await rd();await step('Next',1);await b.settle(700);const j1=await rd();
          await b.tapCt('rev-back',400);const how=await b.page.evaluate(()=>{const c=[...document.querySelectorAll('[data-ct="sum-chip"]')].find(x=>x.getBoundingClientRect().width>1&&/Sharpen/.test(x.textContent||''));if(c)c.click();return c?(c.innerText||'').replace(/\s+/g,' ').trim():'';});await b.settle(600);await b.tab('Review');await b.settle(900);const j2=await b.page.evaluate(SUMM);
          L.say(br>1&&+j1.ply===br&&j1.snd>j0.snd&&!!how&&j2.sum&&j2.snd===j1.snd,P+'TC-RV76j the Brilliant at half move '+br+' is heard as it comes on the board ('+(j1.snd-j0.snd)+' sounds), and '+(j2.snd-j1.snd)+' more come when he goes to Puzzles by the summary\'s "'+how+'" and back to Review',{br,snd:[j0.snd,j1.snd,j2.snd],sum:j2.sum});
          if(cn==='kunal761'){await R.startReview(b);await R.goPly(b,10);await b.tapCt('rev-fab',500);await b.move('a2','a3',300);const k0=await rd();await b.tapCt('rev-more',400);await b.tapCt('rev-play-from-here',600);await b.tapCt('setup-start',700);await b.move('h6','h5',900);const k1=await rd();
            await b.home();await b.settle(300);await b.tile('Review');await b.settle(500);const k2=await rd();
            L.say(k0.occ!==occ(res.positions[10])&&k1.occ!==k0.occ&&k2.occ===k0.occ,P+'TC-RV76k the analysis board with 6.a3 tried, a game against the computer from there and ...h5 in it, then Review again: the board is '+(k2.occ===k0.occ?'the analysis board as he left it':k2.occ===occ(res.positions[10])?'the game he reviews':'ANOTHER POSITION'),{tried:k0.occ!==occ(res.positions[10]),played:k1.occ!==k0.occ,back:k2.occ===k0.occ});}
          await R.exitAnalysis(b);await R.startReview(b);await R.goPly(b,at[0]);await b.settle(300);await more(/^Show best move$/);await more(/^Show the engine\u2019s line$/);const h1=await rd();await step('Next',at[1]-at[0]);const h2=await rd();await more(/^Hide best move$/);await more(/^Hide the engine\u2019s line$/);const h3=await rd();
          L.say(h1.green>0&&h1.eng==='1'&&+h2.ply===at[1]&&h2.green>0&&h2.eng==='1'&&h3.green===0&&h3.eng==='0',P+'TC-RV76h (must still) switched on in More both stay on from half move '+at[0]+' to '+at[1]+' ('+h2.green+', '+h2.eng+') and go when he switches them off ('+h3.green+', '+h3.eng+')',{h1:[h1.green,h1.eng],h2:[h2.green,h2.eng],h3:[h3.green,h3.eng]});}
      }else L.say(!!first&&z.go>0&&z.green===0,P+'TC-RV76e the engine is asked ('+z.go+' searches, '+m0.go+' of them for the three best moves under the board, before the tap: what they found is used again), the line plays from 23.Reb1 and no arrow is left',{go:[m0.go,z.go],first:!!first,green:z.green});
    }catch(e){if(process.env.CT_G540_SHOT)await b.shot(process.env.CT_G540_SHOT+'-'+cn+'-stopped').catch(()=>{});L.say(false,P+'the walk stopped: '+String(e&&e.message||e).replace(/\s+/g,' ').replace(/^(.{90}).*?(<[^>]*> (?:from|intercepts).*)$/,'$1 ... $2').slice(0,420));}
    L.say(b.errs.filter(e=>!/RuntimeError: unreachable/.test(e)).length===0,P+'zero app errors',b.errs.slice(0,3));await b.close();}
},'540-show-me-plays-in-sight-and-leaves-nothing-behind');
