'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: every launch passes ct_pool '3', so the app runs its POOLED Stockfish path; the
// assertions read the layout, not the engine's numbers (the line cards only have to be there to be tapped).
// gates/regress/352-review-board-takes-the-room-at-larger-text.js - REVIEW'S BOARD IS AS WIDE AS THE ROOM ALLOWS ON HIS PHONE, IN THE MOVE
// VIEW AND IN A LINE CARD STEPPED INTO, ON THE GRAPH'S FULL AND HALF SETTINGS, AT HIS TEXT SIZES. TC-R555rb1..rb4.
// WHY [#555 B2, jobs/boards-are-narrower-than-his-screen-on-his-phone-puzzles-329-and-review-313-2026-12-04, the REVIEW half; his rule: the board
// is always as big as it can be, a bar, row or text box gives way to the board]. His Layout overlay of 4 Dec, the installed app on his 375x812
// phone: "Game review with line card 1 stepped to 30.Re1 'board 313x313 at y 169' with 31 point bands each side and about 109 points of plain
// background between the line card and the button row". MEASURED at #555 (seat B2) on the #554 tree (61b1c57e's chess.jsx, trial
// 1b01ed533983), the Opera game at ply 18 with card 1 open: the installed app (gate 252's launch: 375x761 page on the 812 shell, navigator.standalone,
// insets 51/31 after load) reads 375@169 at text x1, 345@169 at x1.5 and 313@169 at x2 - his reading to the pixel, with the line card's box
// ending at 671 and the buttons at 727. kunal761 and L.HOME_SCREEN_APP read 375 at x1 there. On the head (4e3c6dd0, the one-board-height batch,
// trial 46fc4a4e6749) the same cells read 375 at x1 and x1.5 installed, 361@266 at x2 installed (the rows above and below it are full of
// x2 text, no plain band), 375 under L.HOME_SCREEN_APP at x1 and x1.5, and 358 / 326 at kunal761 x1.5 / x2.
// THE INPUT: gates/drive/textscale.js (gate 320's; NOT iOS Larger Text, which no rig here renders). The gate proves the text grew.
// WHAT IT READS, per cell (geometry x text size x graph size) at ply 18 of the Opera game, then with card 1 tapped and stepped on twice:
//  TC-R555rb1 DENOMINATOR the board is on screen, the three cards were there and card 1 opened (the line view reached); at x>1 the text grew.
//  TC-R555rb2 the board takes the room it has: it is the screen's width (>= vw-1), or the PLAIN BACKGROUND in the column - every band of
//             height from the top inset to the button row's top that no painted thing (text, a filled or bordered box, a button, an image, an
//             svg, the board) covers, counting bands 8 or more tall (the 2-6px gaps between rows are the layout's own) - is at most 24 (gate 320's bound): a narrower board with a plain band it could have taken is red.
//  TC-R555rb3 at text x1 on his phone (all three launches) the board is the full 375, in the move view and in the line view.
//  TC-R555rb5 on his phone installed, at a larger text the board is no narrower than the head's layout gives it: the full 375 at x1.5 and at
//             least 350 at x2 (measured 353 to 361 there on 4e3c6dd0). The #554 layout read 345 and 313 (his reading); this is the pin that tree reddens,
//             since there its rows were full of text, not plain background, and TC-R555rb2 alone cannot see it.
//  TC-R555rb4 zero app errors.
//  TC-R555rb6 [batch 17 B4, QA7; jobs/gate-352-catches-its-breaks-only-on-a-quiet-machine-2026-12-11]: THE SHRINK TRANSIENT, DRIVEN. The two
//             pairs breaks (review-never-grows-back, held-on-the-first-shrink) were CAUGHT only when a shrink transient happened on its own
//             at a ply change (it did on a quiet machine and not with a second lane busy). At kunal761, in the move view, the gate now makes
//             one: an 80px block goes in above the button row, the fit loop shrinks the board, and in the same animation frame the block
//             comes out - so the loop's next reading is plain room at a smaller board, which is the case both breaks mishandle. 2.5 s later
//             the board must be back at the width it had (the never-grows-back break leaves it small; the hold-from-the-first-shrink break
//             holds it). Its PRECONDITION line requires the shrink to have happened, so a transient that never moved the board is a red,
//             not a pass. Measured at batch 17 on the head (7c3e24c7a4bd): 375 -> 358 (x1) / 310 (x2) -> 375; both breaks: 350 and 294, held.
// THE CELLS: inst (gate 252/320's installed launch), hsa (L.HOME_SCREEN_APP), kunal761; x1, x1.5 and x2; Full and Half. CT_G990RB_ONLY=<regex on
// the cell tag> runs some cells only (a subset is never the whole gate).
// KNOW ITS LIMIT: rects in Chromium with a text scaler, not his iPhone at Larger Text; one game, one position. A band covered only by text that
// overflows its own box counts as covered (it is painted), which is what he would see.
// CONTROL-RECORD: cb003dc4 2026-12-10 total=105 red=1 scope=trial:46fc4a4e6749 how=(run at 110a23c1) #555 B2 job A: THE TREE BEFORE (4e3c6dd0's chess.jsx, the fit loop held its first shrink) - TC-R555rb2 red at kunal761 text x2 Full, move view: the board 326 at 226 with a 42px plain band (657-699) between the cards and the buttons; the change (trial ea6c81e368f2) 105/0
// CONTROL-RECORD: cb003dc4 2026-12-10 total=105 red=8 scope=trial:1b01ed533983 how=(run at 110a23c1) #555 B2 job A: THE #554 TREE (61b1c57e's chess.jsx, where he read 313) - TC-R555rb5 red installed at x1.5 (345 at 169) and x2 (313 at 169, his reading) in the move and line views on Full and Half; rb2 stays green there (its rows were full of text, not plain background)
// CONTROL-RECORD: 53918a4b 2026-12-14 total=45 red=9 scope=env:CT_G990RB_ONLY=^kunal761 how=batch 17 B4 QA7: the pairs break review-never-grows-back applied to the head's chess.jsx (trial 961ea69d3195), run with the container at load ~22 (a second lane busy) - TC-R555rb6 red at all six kunal761 cells (358 at x1, 334 at x1.5, 294-310 at x2, against 375), plus 3 rb2/rb3 line-view lines left small by the same transient; its PRECONDITION green at all six
// CONTROL-RECORD: 53918a4b 2026-12-14 total=45 red=10 scope=env:CT_G990RB_ONLY=^kunal761 how=batch 17 B4 QA7: the pairs break held-on-the-first-shrink applied to the head's chess.jsx (trial e465cf270e73), same load - TC-R555rb6 red at all six kunal761 cells (the board held at the first shrink), plus 4 rb2/rb3 line-view lines; the head (7c3e24c7a4bd) 45/0 in the same window
const L=require('../lib');const R=require('../drive/review');const TS=require('../drive/textscale');
// ── TWO CELLS AT A TIME, THE PER-FRAME ONES ALONE [batch 18 QA51, #557] ── this gate read 396 s when it last ran: eighteen browsers one after another, the Opera Game analysed again
// in each, the machine idle through most of the rest. The twelve installed cells go on gates/drive/stage.js now, two wide, in the order they always ran in; the six kunal761 cells,
// whose TC-R555rb6 watches the board frame by frame while a block is put in and taken out again, run one after another when the stage is empty (`alone`). The game is analysed once
// and shared (drive/review.js shareAnalysis: the three cards are the live search's, nothing here is about the analysis). A cell at larger text waits for its own x1 cell before the
// two are compared. No L.say line and no wait is changed. CT_STAGE_SERIAL=1 drives one cell at a time, as it was.
const ST=require('../drive/stage')(L,{width:2});R.shareAnalysis();
const ONLY=process.env.CT_G990RB_ONLY?new RegExp(process.env.CT_G990RB_ONLY):null;
const read=(b)=>b.page.evaluate(()=>{
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];
  const tb=document.querySelector('[data-ct="rev-toolbar"]');if(!g||!tb)return null;
  const gr=g.getBoundingClientRect(),tr=tb.getBoundingClientRect();
  const top=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--ct-it'))||0;
  // the top of the column: the root's own padding-top (the top inset, plus 2 or 8) - read off the root, so a fake inset and a real one agree
  const root=document.getElementById('root');const rc=root.firstElementChild;const pt=rc?parseFloat(getComputedStyle(rc).paddingTop)||0:0;
  const y0=Math.max(top,pt),y1=tr.top;
  const ivs=[[gr.top,gr.bottom]];
  for(const e of root.querySelectorAll('*')){if(e===g||g.contains(e))continue;if(e.contains(g))continue;
    const q=e.getBoundingClientRect();if(!(q.width>0&&q.height>0))continue;if(q.bottom<=y0||q.top>=y1)continue;if(q.height>400)continue;
    const cs=getComputedStyle(e);if(cs.visibility!=='visible'||parseFloat(cs.opacity)===0)continue;
    let own=false;for(const c of e.childNodes)if(c.nodeType===3&&c.nodeValue.trim()){own=true;break;}
    const bg=cs.backgroundColor&&!/rgba\(0, 0, 0, 0\)|transparent/.test(cs.backgroundColor)||(cs.backgroundImage&&cs.backgroundImage!=='none');
    const bd=parseFloat(cs.borderTopWidth)>0||parseFloat(cs.borderBottomWidth)>0||parseFloat(cs.borderLeftWidth)>0;
    if(own){const rg=document.createRange();rg.selectNodeContents(e);for(const rr of rg.getClientRects())if(rr.height>0&&rr.width>0)ivs.push([rr.top,rr.bottom]);}
    if(bg||bd||e.tagName==='BUTTON'||e.tagName==='svg'||e.tagName==='IMG'||e.tagName==='CANVAS')ivs.push([q.top,q.bottom]);}
  ivs.sort((a,c)=>a[0]-c[0]);let blank=0,cur=y0;const bands=[];
  for(const [a,c] of ivs){const s=Math.max(a,y0),t=Math.min(c,y1);if(t<=s)continue;if(s-cur>=8){blank+=s-cur;bands.push(Math.round(cur)+'-'+Math.round(s));}cur=Math.max(cur,t);}
  if(y1-cur>=8){blank+=y1-cur;bands.push(Math.round(cur)+'-'+Math.round(y1));}
  const R1=x=>Math.round(x*10)/10;
  return {w:R1(gr.width),top:R1(gr.top),vw:innerWidth,y0:R1(y0),y1:R1(y1),blank:R1(blank),bands,
    cards:document.querySelectorAll('[data-ct="rev-line-card"]').length,state:(document.querySelector('[data-ct="rev-lines"]')||{getAttribute:()=>null}).getAttribute('data-state')};});
async function launch(c){
  const st={ct_pool:'3',ct_graphsize:c.size,ct_evalgraph:'1'};const name='g990rb-'+c.g+'-'+c.S+'-'+c.size;let b;
  if(c.g==='kunal761')b=await L.launch({geo:'kunal761',name,store:st});
  else if(c.g==='hsa')b=await L.launch(L.geoOpts(Object.assign({},L.HOME_SCREEN_APP,{name,store:Object.assign({},L.HOME_SCREEN_APP.store,st)})));
  else{b=await L.launch({geo:L.geoKey({w:375,h:761,safe:''}),screen:{w:375,h:812},name,store:st});
    await b.ctx.addInitScript(()=>{try{Object.defineProperty(Navigator.prototype,'standalone',{get(){return true;},configurable:true});}catch(e){}});}
  await TS.install(b,c.S);await b.open();
  if(c.g==='inst'){const cdp=await b.ctx.newCDPSession(b.page);await cdp.send('Emulation.setSafeAreaInsetsOverride',{insets:{top:51,bottom:31,left:0,right:0}});await b.settle(900);}
  return b;
}
L.run(async()=>{
  await L.serve();const alone=[],atOne={};   // two first launches at once would each start the bundle's server; atOne: the x1 cell of each phone and size, once it has ended
  const base={};
  for(const g of ['inst','hsa','kunal761'])for(const S of [1,1.5,2])for(const size of ['full','half']){
    const c={g,S,size};const tag=g+' text x'+S+' '+size;if(ONLY&&!ONLY.test(tag))continue;
    const cell=async()=>{
    const b=await launch(c);let err='',m=null,l=null;
    try{await R.ensureReview(b,'opera');await R.startReview(b);await R.goPly(b,18);await b.settle(800);
      for(let i=0;i<30;i++){await b.page.waitForTimeout(300);m=await read(b);if(m&&m.state==='ready')break;}
      if(g==='kunal761'){const w0=m?m.w:null;
        const d=await b.page.evaluate(()=>new Promise(res=>{const bd=()=>[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];
          const x0=bd().getBoundingClientRect().width;const tb=document.querySelector('[data-ct="rev-toolbar"]');const blk=document.createElement('div');blk.style.cssText='flex-shrink:0;height:80px';tb.parentElement.insertBefore(blk,tb);
          let n=0;const tick=()=>{n++;const w=bd().getBoundingClientRect().width;if(w<x0-0.5){blk.remove();res({x0:Math.round(x0*10)/10,shrunk:Math.round(w*10)/10,frames:n});return;}if(n>240){blk.remove();res({x0:Math.round(x0*10)/10,shrunk:null,frames:n});return;}requestAnimationFrame(tick);};requestAnimationFrame(tick);}));
        await b.settle(2500);const after=await read(b);
        L.say(!!d&&d.shrunk!=null,'TC-R555rb6 PRECONDITION '+tag+': the driven transient (80px above the button row, out again in the frame the board shrank) shrank the board: '+(d&&d.x0)+' -> '+(d&&d.shrunk)+' in '+(d&&d.frames)+' frame(s)',d);
        L.say(!!d&&d.shrunk!=null&&!!after&&w0!=null&&Math.abs(after.w-w0)<=0.6,'TC-R555rb6 '+tag+': and 2.5 s after the transient the board is back at its width - '+(after&&after.w)+' against '+w0+' (a board left at '+(d&&d.shrunk)+' is a fit loop that never grows back, or holds the first shrink)',{d,after:after&&after.w,w0});}
      await b.page.locator('[data-ct="rev-line-card"][data-rank="1"]').click();await b.settle(700);
      for(let k=0;k<2;k++){await b.page.click('[data-ct="rev-line-next"]');await b.settle(450);}
      await b.settle(600);l=await read(b);}catch(e){err=String(e.message||e).slice(0,140);}
    if(S>1)await atOne[g+'|'+size];
    const st=await TS.stats(b);const bk=g+'|'+size;if(S===1)base[bk]=st.textHeight;
    L.say(!!m&&m.cards===3&&!!l&&l.state==='open'&&l.cards===1&&st.scaled>=10,'TC-R555rb1 DENOMINATOR '+tag+': the board is on screen ('+(m&&m.w)+'), three cards, card 1 opened ('+(l&&l.state)+'), the scaler reached '+st.scaled+(err?' - '+err:''),{m,l});
    if(S>1){if(base[bk])L.say(st.textHeight>=base[bk]*(1+(S-1)*0.3),'TC-R555rb1 PRECONDITION '+tag+': the larger text moved the quantity - text height '+base[bk]+' -> '+st.textHeight);
      else L.say(st.scale===S&&st.scaled>=10,'TC-R555rb1 PRECONDITION '+tag+': the scaler is at x'+st.scale+' over '+st.scaled+' elements (no x1 cell in this run to compare the text height with)');}
    for(const [v,r] of [['move view',m],['line view',l]]){if(!r)continue;
      L.say(r.w>=r.vw-1||r.blank<=24,'TC-R555rb2 '+tag+' '+v+': the board takes the room it has - '+r.w+' wide of '+r.vw+' at '+r.top+', '+Math.round(r.blank)+'px of plain background between '+r.y0+' and the buttons at '+r.y1+(r.bands.length?' ('+r.bands.join(', ')+')':''),r);
      if(S===1)L.say(r.w>=374.5,'TC-R555rb3 '+tag+' '+v+': at text x1 the board is the full width ('+r.w+' of '+r.vw+')');
      if(g==='inst'&&S>1){const fl=S===1.5?374.5:350;L.say(r.w>=fl,'TC-R555rb5 '+tag+' '+v+': on his phone installed the board is at least '+fl+' wide at this text size, the one-board-height tree\'s figure ('+r.w+' at '+r.top+'; the #554 tree read 345 at x1.5 and 313 at x2, his 313)');}}
    L.say(b.errs.length===0,'TC-R555rb4 '+tag+': zero app errors',b.errs.slice(0,3));
    await b.close();};
    if(g==='kunal761')alone.push(cell);else{const p=ST.play(tag,cell);if(S===1)atOne[g+'|'+size]=p;}}
  await ST.all();
  for(const cell of alone)await cell();   // the kunal761 cells, x1 first: one browser on the machine, as before
},'352-review-board-takes-the-room-at-larger-text');
