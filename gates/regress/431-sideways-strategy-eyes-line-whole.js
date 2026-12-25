'use strict';
// gates/regress/431-sideways-strategy-eyes-line-whole.js - SIDEWAYS, STRATEGY'S BLUE EYES LINE IS NEVER CUT: ON ALL 18 IDEAS EVERY LINE OF ITS OWN
// INK IS INSIDE EVERY BOX THAT CLIPS IT, OR A SCROLLER A FINGER CAN MOVE BRINGS THAT LINE IN (SCROLLED, THEN MEASURED AGAIN). TC-TS3i..p.
//
// WHY [batch 18 #557 B8; jobs/sideways-tactics-gets-the-one-line-header-chips-icons-and-the-motif-row-2026-12-20, its field auditGap_2026_12_23]:
// the app audit of Wed 23 Dec 2026 found Strategy's blue eyes line cut sideways on his phone - "No text is cut" is his standing rule. Measured
// on the tree before (b6eb08c4, trial 32bdcdfefcff): the line sat in the card with the chips and the title; the card and the text box under it
// both gave way in the column, and the card is overflow:hidden with nothing to scroll, so the line ran past the card's foot on 11 of the 18
// ideas at 812x375 with his insets (by 1.7 to 17.9; idea 8 through the middle of its second line), on 3 at 761x375, on 12 at 667x375 and on
// all 18 at 568x320 (idea 8's line wholly hidden). Gate 405 read Strategy on idea 1 only - its header, chips and row - and never measured the
// line's ink on any idea, and it launches every sideways size bare (no real insets), as gate 398 did when it missed the lesson footer.
// THE FIX IT HOLDS: the eyes line is the first line of the scrolling text box (as upright has it) and the card - the chips and the idea's
// title - no longer gives way; the board, the icon row and the count row are where the tree before had them.
// THE ENGINE BRANCH: every launch passes ct_pool '3'; nothing asserted depends on the engine.
// WHAT IT READS: the bundle under test (CT_APP), Tactics & strategy by drive/lesson 'tactics', each motif by Next motif, Strategy by a tap on its
// chip, each idea by Next idea. THE EYES LINE IS FOUND BY WHAT IT SAYS (the smallest element whose words start with the eyes), never by a hook
// this change added (#432). ITS INK is one box per printed line, from a Range over its text nodes - not the element's own rectangle (CLAUDE.md:
// a container is not its contents; a clamp and a clip are two different boxes). A line counts as shown only when it lies inside the padding box
// of EVERY ancestor that clips (overflow not visible), inside the window, and above the faded foot of a box that fades its last lines (the
// app's mask). Where it does not at rest, each ancestor A FINGER CAN SCROLL (overflow-y auto or scroll with a real scroll range - never an
// overflow:hidden box, which script can scroll and a finger cannot) is scrolled so the line starts at its top, the page is left to settle,
// and THE LINE IS MEASURED AGAIN: the verdict is the second measurement ("below the fold is not unreachable", and a scroller that does not
// move this line proves nothing).
// SIZES: w812h375 WITH THE REAL INSETS 0,21,47,47 (his phone held sideways; the line says 812x375+insets), the same size bare, w761h375,
// w667h375 and w568h320.
//  TC-TS3i PRECONDITION sideways Strategy is up (the board beside the column) and DENOMINATOR all 18 ideas were read in order, each with its
//          eyes line found by its words and at least one line of ink.
//  TC-TS3j on all 18 ideas every line of the eyes line is whole: inside every box that clips it at rest, or brought in whole by a scroller
//          a finger can move (the ideas that needed the scroll are counted; the ones that fail are named with their overrun).
//  TC-TS3k on all 18 ideas the idea's title is whole inside its card (no line of it past the card's edge).
//  TC-TS3l the lesson's last line is in the white bubble that opens by itself, at rest or after a scroll a finger can make, on every idea, and the
//          box under the card, folded, has room for two lines of its text or more. TWO AGAIN [#557 B36, 24 Dec 2026]: with TS9 the line asked for one, since the lesson was in the
//          bubble; the box still has two at every size, and the bubble itself is held to two whole lines before a scroll, so what is there at rest is never less than it was.
//  TC-TS3m the board is the same rectangle on all 18 ideas and is the tree before's (it never moves or shrinks).
//  TC-TS3n the icon row (Flip) and the count row (Previous idea, Next idea) are at the same place on all 18 ideas, and at the tree before's.
//  TC-TS3o Tactics, the same instrument: on all 13 motifs every line of the motif's idea is whole in its box or scrolls in whole.
//  TC-TS3p zero app errors.
// RE-KEYED batch 18 TS9 (jobs/a-strategy-lesson-opens-whole-in-the-white-bubble-2026-12-23, his pick A on question 273, sideways as his picture H2): the lesson opens by
// itself, whole, in the white bubble over the card and this box, and its x folds it to one line under the eyes line with a more tap. So each idea is read twice: the
// bubble's words first (TC-TS3l read the box scrolled to its end), then, folded, the card, the title and the eyes line. On the short phone (568x320) the box shows the whole
// lines that fit and the more tap; there the eyes line is read, whole, in the bubble that the tap opens (its own words say so, never a hook). Gate 504 holds the rest.
// RE-KEYED batch 18 TS12 (jobs/strategy-your-turn-the-first-five-ideas-2026-12-23; his answer A on question 278, Wed 23 Dec 2026: 'all 18 ideas end with your turn'), ON THE IDEAS THAT HAVE A TURN
// AND ON NO OTHER, told by what the folded card shows (its first line is the turn's goal, with the goal mark): the lesson's x starts the turn there, so the goal line stands where the eyes line stood.
// The goal line is held to the same rule (every line of it whole), and the eyes line is read with the lesson open again by the more tap: in the card under it, or in the bubble where the card
// cannot show it whole. An idea whose card shows neither line is red as before (TC-TS3i counts the eyes lines found). The turn itself is gate 585's.
// KNOW ITS LIMIT. Ink is the line box of the text (its font's rise and fall), not the painted pixels: a line reads cut when its box loses more
// than half a point, which is stricter than the eye. Headless DejaVu, not his fonts: lines wrap earlier here than on his phone. Sideways only:
// upright, the eyes line has always been inside the one scrolling box (gate 175 reads its words there).
// CT_G431_GEOS=<a,b> narrows the sizes (a scoped run is never the whole gate).
// CONTROL-RECORD: 1a285998 2026-12-23 total=41 red=6 scope=trial:32bdcdfefcff how=batch 18 B8, THE TREE BEFORE (b6eb08c4's chess.jsx, the run head the audit read): TC-TS3j red at all five sizes - the eyes line cut by the card on 11 of 18 ideas at 812x375 with the real insets (by 1.7 to 17.9), on 2 at 812x375 bare and 3 at 761x375 (0.6 to 8.5), on 12 at 667x375 (to 26.4) and on all 18 at 568x320 - and TC-TS3k red at 568x320 (the title cut on 7 ideas); the board, the rows, the text box, Tactics and zero errors green; 35/6. The fixed tree (trial c171533aba7e) 41/0.
// CONTROL-RECORD: a7c29be4 2026-12-23 total=9 red=2 scope=env:CT_G431_GEOS=w568h320,trial:f13c4bddec33 how=batch 18 B8, A TREE WHOSE SIDEWAYS TEXT BOX A FINGER CANNOT SCROLL (8cd23e92's chess.jsx with tactics-strat-text's overflow-y hidden in the sideways branch, the fade kept): TC-TS3j red at 568x320 - the eyes line reads cut on 13 of 18 ideas at the box's faded foot, the ideas the fixed tree brings in by a scroll, so the scroll arm can fail (script can scroll a hidden box, a finger cannot) - and TC-TS3l red (the last line of the text does not scroll in on any idea); 7/2.
const L=require('../lib');const D=require('../drive/lesson');const {foldLesson,tapName}=require('../drive/bubble');
const INS={w812h375i:'0,21,47,47'};
const SIDE=(process.env.CT_G431_GEOS||'w812h375i,w812h375,w761h375,w667h375,w568h320').split(',').filter(Boolean);
// the tree before (b6eb08c4's chess.jsx, trial 32bdcdfefcff), measured: the board [left, top, width], the top of the icon row and of the count row
// RE-KEYED batch 18 TS11 (B14, 24 Dec 2026; gate 543 TC-TS11q): the board's left 47 -> 50 with his insets and 0 -> 3 without: 3 inside the left edge, where every other board stands sideways. The rest as it was.
const BEFORE={w812h375i:{board:[50,0,375],row:260,crow:310},w812h375:{board:[3,0,375],row:281,crow:331},w761h375:{board:[3,0,375],row:281,crow:331},w667h375:{board:[3,0,375],row:281,crow:331},w568h320:{board:[3,0,320],row:226,crow:276}};
// RE-KEYED batch 18 WB6 (B5, 24 Dec 2026): 568x320 was [3,0,312] with the rows at 218 and 268; the column gives the board its last 8, and both rows stand on the window's edge.
// ---- in the page ----
// what: {lead:<the words it starts with>, say:1 in a dialog, else outside every dialog} or {ct:<data-ct>} ; bring: a line number to scroll to its scroller's top first (or null)
const LINE_FNS=`
  const r1=v=>Math.round(v*10)/10;
  const find=(what)=>what.ct?document.querySelector('[data-ct="'+what.ct+'"]'):([...document.querySelectorAll('div,span')].filter(e=>{const tx=(e.textContent||'').trim();return !!e.closest('[role=dialog]')===!!what.say&&tx.indexOf(what.lead)===0&&[...e.childNodes].some(x=>x.nodeType===3&&x.textContent.trim());}).sort((p,q)=>(p.textContent||'').length-(q.textContent||'').length)[0]||null);
  const linesOf=(el)=>{const rs=[];const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let tn;while((tn=w.nextNode())){if(!tn.nodeValue.trim())continue;const rg=document.createRange();rg.selectNodeContents(tn);for(const q of rg.getClientRects()){if(q.width<0.01&&q.height<0.01)continue;rs.push({l:q.left,t:q.top,r:q.right,b:q.bottom});}}
    rs.sort((a,c)=>a.t-c.t||a.l-c.l);const out=[];for(const r of rs){const z=out[out.length-1];if(z&&Math.abs((r.t+r.b)/2-(z.t+z.b)/2)<=3){z.l=Math.min(z.l,r.l);z.r=Math.max(z.r,r.r);z.t=Math.min(z.t,r.t);z.b=Math.max(z.b,r.b);}else out.push({l:r.l,t:r.t,r:r.r,b:r.b});}return out;};
  /* the box an ancestor clips to: its padding box, from the rectangle and the computed borders - NOT clientHeight, which is a whole number and
     reads a 87.3 tall box as 87 (the first draft of this gate read a 1.7 cut as 2, and would have read a 0.8 cut under a 87.6 box as 0.4) */
  const clipOf=(x)=>{const q=x.getBoundingClientRect();const cs=getComputedStyle(x);return {l:q.left+(parseFloat(cs.borderLeftWidth)||0),t:q.top+(parseFloat(cs.borderTopWidth)||0),r:q.right-(parseFloat(cs.borderRightWidth)||0),b:q.bottom-(parseFloat(cs.borderBottomWidth)||0)};};
  const name=(x)=>x.getAttribute('data-ct')||x.id||x.tagName.toLowerCase();
  const fingerScrolls=(x)=>{const cs=getComputedStyle(x);return /(auto|scroll)/.test(cs.overflowY)&&x.scrollHeight>x.clientHeight+1;};
  const clips=(x)=>{const cs=getComputedStyle(x);return cs.overflowY!=='visible'||cs.overflowX!=='visible';};
`;
const BRING=new Function('arg',LINE_FNS+`
  const el=find(arg.what);if(!el)return null;const moved=[];
  for(let x=el;x&&x!==document.documentElement;x=x.parentElement){if(!fingerScrolls(x))continue;const ln=linesOf(el)[arg.i];if(!ln)break;const c=clipOf(x);const pad=parseFloat(getComputedStyle(x).paddingTop)||0;const before=x.scrollTop;x.scrollTop=before+(ln.t-c.t)-pad;moved.push(name(x)+' '+r1(before)+'->'+r1(x.scrollTop));}
  return moved;`);
const RESET=new Function('arg',LINE_FNS+`
  const el=find(arg.what);if(!el)return false;for(let x=el;x&&x!==document.documentElement;x=x.parentElement){if(fingerScrolls(x)&&x.scrollTop!==0)x.scrollTop=0;}return true;`);
const READ=new Function('arg',LINE_FNS+`
  const el=find(arg.what);if(!el)return {found:false};const ls=linesOf(el);
  const chain=[];for(let x=el;x&&x!==document.documentElement;x=x.parentElement){if(!clips(x))continue;const c=clipOf(x);const cs=getComputedStyle(x);const mk=(cs.webkitMaskImage&&cs.webkitMaskImage!=='none')?cs.webkitMaskImage:((cs.maskImage&&cs.maskImage!=='none')?cs.maskImage:'');
    let clear=null;if(mk){const m=/(\\d+(?:\\.\\d+)?)%/.exec(mk);const q=x.getBoundingClientRect();if(m)clear=q.top+q.height*(+m[1])/100;}
    chain.push({n:name(x),oy:cs.overflowY,c,clear,scrolls:fingerScrolls(x),st:r1(x.scrollTop),range:x.scrollHeight-x.clientHeight});}
  const lines=ls.map((ln,i)=>{let over=0,by='';for(const k of chain){const o=Math.max(ln.b-k.c.b,k.c.t-ln.t,ln.r-k.c.r,k.c.l-ln.l);if(o>over){over=o;by=k.n+' ('+k.oy+(k.scrolls?', scrolls':', no scroll range')+')';}
      if(k.clear!=null&&ln.b-k.clear>over){over=ln.b-k.clear;by='the faded foot of '+k.n;}}
    const w=Math.max(ln.b-innerHeight,-ln.t,ln.r-innerWidth,-ln.l);if(w>over){over=w;by='the window';}
    return {i,t:r1(ln.t),b:r1(ln.b),over:r1(over),by};});
  return {found:true,txt:(el.textContent||'').trim().slice(0,48),n:ls.length,lines,chain:chain.map(k=>k.n+'['+k.oy+(k.scrolls?' scrolls '+k.range:'')+'] '+r1(k.c.t)+'..'+r1(k.c.b)+(k.clear!=null?' clear to '+r1(k.clear):''))};`);
// the screen around it: the count's words, the board, the rows, the title, the text box
const AROUND=()=>{const r1=v=>Math.round(v*10)/10;const R=e=>{if(!e)return null;const q=e.getBoundingClientRect();if(q.width<1&&q.height<1)return null;return {l:r1(q.left),t:r1(q.top),r:r1(q.right),b:r1(q.bottom),w:r1(q.width),h:r1(q.height)};};
  const vis=e=>{const q=e.getBoundingClientRect();return q.width>1&&q.height>1&&getComputedStyle(e).visibility!=='hidden';};
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((p,q)=>q.getBoundingClientRect().width-p.getBoundingClientRect().width)[0];
  const cnt=[...document.querySelectorAll('span,div')].filter(e=>vis(e)&&/^(?:Idea |Motif )?\d+ of \d+\s*\u25be?$/.test((e.textContent||'').trim())).map(e=>(e.textContent||'').replace(/\s*\u25be\s*$/,'').trim())[0]||null;
  const btn=re=>[...document.querySelectorAll('button')].filter(e=>vis(e)&&re.test(e.getAttribute('aria-label')||'')).map(R)[0]||null;
  const tb=document.querySelector('[data-ct="tactics-strat-text"]');const tcs=tb?getComputedStyle(tb):null;
  return {vw:innerWidth,vh:innerHeight,cnt,board:R(g),flip:btn(/^Flip$/),prev:btn(/^Previous (idea|motif)$/),next:btn(/^Next (idea|motif)$/),menu:btn(/^Menu and settings$/),
    box:tb?{h:tb.clientHeight,room:r1(tb.clientHeight-(parseFloat(tcs.paddingTop)||0)-(parseFloat(tcs.paddingBottom)||0)),lh:parseFloat(tcs.lineHeight)||0,range:tb.scrollHeight-tb.clientHeight}:null};};
const first=e=>String(e&&e.message||e).split('\n')[0].slice(0,160);
// every line of `what` shown whole? at rest first; then each line that is not, after the scroll a finger could make
async function shown(b,what){
  let m=await b.page.evaluate(READ,{what});if(!m.found||!m.n)return {found:false,n:0,bad:[{i:0,over:null,by:'not on the screen'}],scrolled:false,chain:m.chain};
  const bad=[];let scrolled=false;const n=m.n;
  for(let i=0;i<n;i++){let ln=m.lines[i];
    if(ln&&ln.over<=0.5)continue;
    scrolled=true;const mv=await b.page.evaluate(BRING,{what,i});
    /* the fade at a box's foot goes when the box is scrolled to its end, one render after the scroll: settle past it, and read again (twice at
       most) before calling the line cut, so a slow frame is not read as a cut (CLAUDE.md: settle past the thing you are racing) */
    for(let tries=0;tries<3;tries++){await b.settle(tries?260:140);const m2=await b.page.evaluate(READ,{what});ln=m2.lines[i];if(ln&&ln.over<=0.5)break;}
    if(!ln||ln.over>0.5)bad.push({i:i+1,over:ln?ln.over:null,by:ln?ln.by:'the line is gone',moved:mv});}
  if(scrolled){await b.page.evaluate(RESET,{what});await b.settle(120);}
  return {found:true,n,bad,scrolled,chain:m.chain,txt:m.txt};}
const label=geo=>geo.replace(/^w(\d+)h(\d+)(i?)$/,(s,w,h,i)=>w+'x'+h+(i?'+insets':''));

L.run(async()=>{
  for(const geo of SIDE){const P=label(geo)+' ';const g=INS[geo]?geo.replace(/i$/,''):geo;const want=BEFORE[geo]||null;
    const b=await L.launch(Object.assign({geo:g,name:'g431-'+geo,store:{ct_pool:'3'}},INS[geo]?{realInsets:INS[geo]}:{}));let ok=true,why='';
    try{await b.open();await D.states['tactics'](b);await b.settle(1000);}catch(e){ok=false;why=first(e);}
    // ── Tactics first: every motif's idea line, by the same instrument ──
    const tac=[];let a0=ok?await b.page.evaluate(AROUND):null;
    if(ok&&a0&&/^Motif 1 of 13$/.test(a0.cnt||'')){
      for(let k=0;k<13;k++){const a=await b.page.evaluate(AROUND);const s=await shown(b,{ct:'tactics-idea'});tac.push({k:k+1,cnt:a.cnt,s});
        await b.page.evaluate(()=>{const e=[...document.querySelectorAll('button')].find(x=>/^Next motif$/.test(x.getAttribute('aria-label')||'')&&x.getBoundingClientRect().width>1);e&&e.click();});await b.settle(300);}}
    {const read=tac.filter((o,i)=>o.cnt==='Motif '+(i+1)+' of 13'&&o.s.found&&o.s.n>=1).length;const bad=tac.filter(o=>o.s.bad.length);const sc=tac.filter(o=>o.s.scrolled&&!o.s.bad.length).map(o=>o.k);
      L.say(ok&&read===13&&bad.length===0,P+'tactics: TC-TS3o on all 13 motifs ('+read+' read in order, each with its idea line) every line of the motif\'s idea is whole in its box - '+(bad.length?'CUT on '+bad.map(o=>o.k+' (line '+o.s.bad.map(x=>x.i+' by '+x.over+' at '+x.by).join(', ')+')').join(' | '):'none cut')+'; scrolled in by a finger on '+(sc.join(',')||'none')+(why?' - '+why:''),bad.slice(0,3));}
    // ── Strategy ──
    let up=false,s0=null;
    try{await b.tapText(/^Strategy$/,{wait:700});await b.settle(500);s0=await b.page.evaluate(AROUND);up=!!s0&&!!s0.board&&s0.board.w>=s0.vh*0.8&&/^Idea 1 of 18$/.test(s0.cnt||'')&&!!s0.prev&&s0.prev.l>=s0.board.r-0.5;}catch(e){why=first(e);}
    const ideas=[];
    if(up){for(let k=0;k<18;k++){
        // the lesson's last line in the bubble that opened by itself, after the scroll a finger could make to its end
        const last=await b.page.evaluate(new Function(LINE_FNS+`const dl=[...document.querySelectorAll('[role=dialog]')].find(e=>e.getAttribute('aria-label')==='The lesson');const tb=dl&&[...dl.querySelectorAll('*')].find(e=>/auto|scroll/.test(getComputedStyle(e).overflowY));if(!tb)return null;const c0=clipOf(tb),rest=linesOf(tb).filter(z=>z.t>=c0.t-0.5&&z.b<=c0.b+0.5).length;if(fingerScrolls(tb))tb.scrollTop=tb.scrollHeight;const ls=linesOf(tb);const ln=ls[ls.length-1];const c=clipOf(tb);const r={n:ls.length,rest,over:ln?r1(Math.max(ln.b-c.b,c.t-ln.t)):null};tb.scrollTop=0;return r;`));
        const folded=await foldLesson(b);const a=await b.page.evaluate(AROUND);let eyes=await shown(b,{lead:'\uD83D\uDC40'});const title=await shown(b,{ct:'tactics-strat-title'});
        /* TS12: an idea on its turn, told by the goal line in the eyes line's place; its eyes line is read with the lesson open again */
        let goal=null;if(!eyes.found&&folded){const z=await shown(b,{ct:'strat-goal'} /* RE-KEYED batch 18 HM28: the bullseye before the goal is gone, the words stay */);if(z.found)goal=z;}
        if(goal){if(await tapName(b,'Show the whole lesson')){eyes=await shown(b,{lead:'\uD83D\uDC40'});if(eyes.bad.length){const z=await shown(b,{lead:'\uD83D\uDC40',say:1});if(z.found)eyes=Object.assign(z,{inBubble:true});}}}
        // a card too short for the whole eyes line ends in the more tap: the line is read in the bubble it opens
        else if(eyes.bad.length&&folded&&await tapName(b,'Show the whole lesson')){const z=await shown(b,{lead:'\uD83D\uDC40',say:1});if(z.found)eyes=Object.assign(z,{inBubble:true});}
        ideas.push({k:k+1,a,eyes,title,last,goal});
        await b.page.evaluate(()=>{const e=[...document.querySelectorAll('button')].find(x=>/^Next idea$/.test(x.getAttribute('aria-label')||'')&&x.getBoundingClientRect().width>1);e&&e.click();});await b.settle(300);}}
    const inOrder=ideas.filter((o,i)=>o.a.cnt==='Idea '+(i+1)+' of 18').length;const withEyes=ideas.filter(o=>o.eyes.found&&o.eyes.n>=1).length;
    L.say(ok&&up&&ideas.length===18&&inOrder===18&&withEyes===18,P+'strategy: TC-TS3i PRECONDITION sideways Strategy is up (the board '+(s0&&s0.board&&s0.board.w)+' wide beside the column, "'+(s0&&s0.cnt)+'") and DENOMINATOR '+ideas.length+' ideas were read, '+inOrder+' in order, '+withEyes+' with the eyes line found by its words and its ink'+(why?' - '+why:''),s0&&{board:s0.board,cnt:s0.cnt});
    if(ideas.length){
      {const bad=ideas.filter(o=>o.eyes.bad.length||(o.goal&&o.goal.bad.length)).map(o=>o.eyes.bad.length?o:({...o,eyes:o.goal}));const onTurn=ideas.filter(o=>o.goal).map(o=>o.k);const sc=ideas.filter(o=>o.eyes.scrolled&&!o.eyes.bad.length).map(o=>o.k),ib=ideas.filter(o=>o.eyes.inBubble).map(o=>o.k);
        L.say(ideas.length===18&&withEyes===18&&bad.length===0,P+'strategy: TC-TS3j on all 18 ideas every line of the eyes line is whole in a box that shows it'+(ib.length?' (on '+ib.join(',')+' in the bubble behind the card\'s more tap)':'')+(onTurn.length?', and so is the goal line that stands in its place on the '+onTurn.length+' ideas on their turn ('+onTurn.join(',')+')':'')+' - '+(bad.length?'CUT on '+bad.length+': '+bad.map(o=>o.k+' (line '+o.eyes.bad.map(x=>x.i+' of '+o.eyes.n+' by '+x.over+' at '+x.by).join(', ')+')').join(' | '):'none cut')+'; brought in by a scroll a finger can make on '+(sc.join(',')||'none')+'; the boxes round it on idea 1: '+((ideas[0].eyes.chain||[]).slice(0,2).join(' ; ')),bad.slice(0,4).map(o=>({k:o.k,bad:o.eyes.bad,chain:o.eyes.chain&&o.eyes.chain.slice(0,3)})));}
      {const bad=ideas.filter(o=>!o.title.found||o.title.bad.length);
        L.say(ideas.length===18&&bad.length===0,P+'strategy: TC-TS3k on all 18 ideas the idea\'s title is whole inside its card - '+(bad.length?'CUT on '+bad.map(o=>o.k+' ('+(o.title.bad.map(x=>'line '+x.i+' by '+x.over+' at '+x.by).join(', '))+')').join(' | '):'none cut'),bad.slice(0,3).map(o=>({k:o.k,bad:o.title.bad})));}
      {const thin=ideas.filter(o=>!o.a.box||!(o.a.box.room>=2*o.a.box.lh-0.5)),few=ideas.filter(o=>!o.last||!(o.last.rest>=Math.min(2,o.last.n)));const lost=ideas.filter(o=>!o.last||o.last.over==null||o.last.over>0.5);const rooms=ideas.map(o=>o.a.box?o.a.box.room:0);
        L.say(ideas.length===18&&thin.length===0&&few.length===0&&lost.length===0,P+'strategy: TC-TS3l folded, the text box has room for two lines of its text on every idea (the least room '+Math.min(...rooms)+', a line '+(ideas[0].a.box&&ideas[0].a.box.lh)+'; too thin on '+(thin.map(o=>o.k).join(',')||'none')+'), the bubble that opened by itself shows two whole lines or more before anybody scrolls (the least '+Math.min(...ideas.map(o=>o.last?o.last.rest:0))+'; fewer on '+(few.map(o=>o.k).join(',')||'none')+'), and the lesson\'s last line is in it, at rest or after a scroll (not on '+(lost.map(o=>o.k+':'+(o.last&&o.last.over)).join(',')||'none')+')',{rooms,lost:lost.map(o=>o.k)});}
      {const b0=ideas[0].a.board;const moved=ideas.filter(o=>!o.a.board||Math.abs(o.a.board.l-b0.l)>0.5||Math.abs(o.a.board.t-b0.t)>0.5||Math.abs(o.a.board.w-b0.w)>0.5||Math.abs(o.a.board.h-b0.h)>0.5);
        const at=!!want&&!!b0&&Math.abs(b0.l-want.board[0])<=0.5&&Math.abs(b0.t-want.board[1])<=0.5&&Math.abs(b0.w-want.board[2])<=0.5&&Math.abs(b0.h-want.board[2])<=0.5;
        L.say(ideas.length===18&&moved.length===0&&at,P+'strategy: TC-TS3m the board is the same rectangle on all 18 ideas ('+(b0&&[b0.l,b0.t,b0.w+'x'+b0.h].join(' '))+'; moved on '+(moved.map(o=>o.k).join(',')||'none')+') and is the tree before\'s ('+(want?want.board.join(','):'NO PIN FOR THIS SIZE')+')',{b0,want,moved:moved.map(o=>o.k)});}
      {const f0=ideas[0].a.flip,p0=ideas[0].a.prev,n0=ideas[0].a.next;const eq=(x,y)=>!!x&&!!y&&Math.abs(x.l-y.l)<=0.5&&Math.abs(x.t-y.t)<=0.5&&Math.abs(x.w-y.w)<=0.5&&Math.abs(x.h-y.h)<=0.5;
        const moved=ideas.filter(o=>!eq(o.a.flip,f0)||!eq(o.a.prev,p0)||!eq(o.a.next,n0));
        const at=!!want&&!!f0&&!!p0&&!!n0&&Math.abs(f0.t-want.row)<=0.5&&Math.abs(p0.t-want.crow)<=0.5&&Math.abs(n0.t-want.crow)<=0.5&&Math.abs(f0.h-44)<=0.5&&Math.abs(p0.h-44)<=0.5&&n0.b<=ideas[0].a.vh+0.5;
        L.say(ideas.length===18&&moved.length===0&&at,P+'strategy: TC-TS3n the icon row (Flip at '+(f0&&f0.t)+') and the count row (Previous idea and Next idea at '+(p0&&p0.t)+', '+(n0&&n0.t)+', 44 tall, their foot '+(n0&&n0.b)+' of '+ideas[0].a.vh+') are in the same place on all 18 ideas (moved on '+(moved.map(o=>o.k).join(',')||'none')+') and at the tree before\'s ('+(want?want.row+' and '+want.crow:'NO PIN FOR THIS SIZE')+')',{f0,p0,n0,want});}
      /* NOT ASSERTED HERE, printed: what of the column stands inside the right strip. It was a question for him while this gate was written (the page
         ended 8 from the window's edge); he answered it on Wed 23 Dec 2026 (question 263, pick B) and batch 18 LY30 ends the page 8 before the strip, so
         this reads 'nothing' now. Gate 466 TC-LY30b, c and g judge it, on every motif and idea. */
      if(INS[geo]){const ir=+INS[geo].split(',')[3]||0;const a=ideas[0].a;const edge=a.vw-ir;const in_=[['Menu',a.menu],['Flip',a.flip],['Next idea',a.next]].filter(x=>x[1]&&x[1].r>edge+0.5).map(x=>x[0]+' to '+x[1].r+' ('+Math.round((x[1].r-edge)*10)/10+' inside)');
        L.note(P+'strategy: NOT ASSERTED - the right inset is '+ir+' (the band '+edge+'..'+a.vw+'); inside it: '+(in_.join(', ')||'nothing'));}
    }
    L.say(b.errs.length===0,P+'TC-TS3p zero app errors',b.errs.slice(0,3));await b.close();}
},'431-sideways-strategy-eyes-line-whole');
