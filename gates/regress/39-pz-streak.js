// regress/39-pz-streak.js  Z-04 (Kunal, choice "Streak"). THE ONLY GUARD ON THIS CHANGE.
// CONTROL-RECORD: c39e5681 2026-12-01 total=239 red=4 scope=trial:5af36d16a9ab how=#554 n42 (jobs/puzzle-screen-celebration-overlaps-and-dead-space-2026-09-24): the tree before the fix (burst at zIndex 9500, the short phone's goal card keeping the prompt) - the two new TC-PZ-BURST lines red at se and w375h667 (34 and 33 frames with confetti over pz-overlay; card '🎯 White to move: mate in 2'), the rest green
// CONTROL-RECORD: 75f9025 2026-11-11 total=229 red=2 scope=trial:ae0f65399b7d how=#550 answer a10: the tree before the revealed-finish wording, whose line still reads 'not counted as solved' - R4c red at kunal730 and kunal761, everything else green; the a10 bundle 2f43024ddf91 reads 229 pass, 0 fail
// CONTROL-RECORD: 4b8fd17 2026-11-24 total=233 red=2 scope=trial:d13f5471d778 how=#553 B2, after closing() stopped cutting the line at 120 characters: ' - nicely done.' put back after the a10 prefix of the revealed line - R4b red at kunal730 and kunal761, everything else green (before the widening R4b stayed green on this control, the 15 Nov checker's finding); the tree's bundle 4f79c24f88a7 reads 233 pass 0 fail
// CONTROL-RECORD: 24f4294 2026-11-11 total=227 red=13 scope=trial:851f1d7f8d6e how=#550 item (23): the training card's pz-top given marginTop 40 when solved (the board pushed down on the first solve) - TC-PZ-SOLVED39 red at kunal761 and 320x568 with the board-top lines it moves; every other line green
// CONTROL-RECORD: 04419c4 2026-11-06 total=219 red=4 scope=trial:5f575748b380 how=the HEAD 4637b44 bundle, whose landscape rail held the hint only in puzMsg - TC-R86 'the hint is STILL in the header after the wrong move' and 'and still after a second wrong move' red at 730x375 and 844x390 [#549 item (46)]
//
// THE DEFECT. On a phone, a puzzle hint TAKES THE HEADER ROW - that was Y-03/Z-01, and it is the one row that
// costs the board nothing - and while it is up the counters step aside. But the verdict box below the goal card
// is RESERVED space: a fixed 30px on a phone (74 above 820 tall), held empty so that the verdict can appear
// later without moving the board. So while a hint was showing you had an empty bordered box on screen AND no
// streak readable anywhere, because the only place it was ever shown had just been taken by the hint.
//
// THE ANSWER was one word, "Streak", with no note. So the reserved box is filled with the readout the header
// gives up - the same text, not a new one, and never the hint repeated. The constraint stated with the question
// still binds and is why this is cheap: the box is ALREADY 46px-and-then-30px of reserved space, so whatever
// sits there must be replaceable by the wrong-move verdict instantly, without the board moving.
//
// WHAT IT PROVES, at his phone and at 320x568 and 390x844:
//   1. With a hint up, the box is no longer empty.
//   2. The board does not move when the hint appears - the whole reason the box is reserved rather than collapsed.
//   3. The box does NOT repeat the hint text. Filling it with the hint again was the option he was NOT offered.
//   4. A wrong move takes the same box back for the verdict, and the board STILL does not move. This is the half
//      that would break silently: a fill that changed the box's height would only show itself on the transition.
//   5. BOTH data branches, because a readout that only works on one is half-built:
//        - a live streak (seeded 4, the way the app persists it after four solves) reads "4 in a row"
//        - no streak yet reads the puzzle counter and rating, which is what the header shows in that case
//      Measured: "1 / 890 · 🔥 4 in a row" and "1 / 890 · rating 600".
//   6. The reserved height is unchanged by the fill: 30 at 375x730 and 320x568, 74 at 390x844. The 30-vs-74
//      split is chosen by viewport height (vp.h<820), so it is a branch the DEVICE picks and both are run.
//
// CONTROL-RECORD: 9b89943 2026-11-06 total=131 red=6 scope=trial:31bbe1d9345a how=HEAD's chess.jsx, the chip '<icon> <tier> · ✓ N' - the TC-PZ-CHIP naming line red in all six states (3 states x 375x761, 320x568), every other line green [#549 item (16)]
// RE-KEYED [batch 18 PZ13, his pick A on question 258, 10:12am ET Wed 23 Dec 2026: "the top row stays whole, the hint opens in the white bubble just above the board ... the 1 / 890 line goes, because
// the count box already names the puzzle and its rating"]: the hint no longer takes the counters away, so nothing stands in for them. Points 1, 3, 5 and 6 above became: with a hint up the
// screen carries ONE count - the count box under the buttons, as fresh, with the same values the fill was read for (a real place N of M, the rating, or the streak from 2 up) - and no second
// count is drawn under the task (by its words and by its old hook). Point 2 and 4, the board, are read as before; the hint and the verdict are read in the bubble (drive/puzzles said()).
// NEGATIVE CONTROL: proved against a bundle with the pz-streak block deleted - the box goes back to empty and
// assertion 1 goes red at every geometry. See claude/agents/REGRESSION-LOG.md.
// CONTROL-RECORD: 5e332e7 2026-11-06 total=155 red=3 scope=trial:e824097dfb8e how=#549 item (37) control ncA: HEAD's chess.jsx (no data-ct on the rank-up layer) - TC-PZ-RANKUP hook line red at kunal761, kunal730 and se
// CONTROL-RECORD: 5e332e7 2026-11-06 total=155 red=6 scope=trial:8a52b0ceaa57 how=#549 item (37) control ncB: the rank-up Continue does nothing - TC-PZ-RANKUP layer-gone and verdict-on-top lines red at all three
// CONTROL-RECORD: 2e50b37 2026-11-06 total=221 red=2 scope=full how=#549 item (25) A3-R2 pre-fix bundle, run-branch HEAD 2bea40d (chip sticky inside the rail, over Show), trial md5 f1f932adbd41; red: TC-PZ-LAND2 'at rest the chip covers no control' at 730x375 (110/266) and 844x390 (289/418). Fixed trial 80ae56967728: 221/0.
'use strict';
// CONTROL-RECORD: e6aeb3ac 2026-12-01 total=239 red=10 scope=trial:1ced2b7d3ef6 how=#554 B4b: THE WORDED SIDEWAYS ROWS BACK - the tree before item 59 (e6aeb3ac, '\u2039 Prev' / 'Next \u203a' in words, no icon), CT_SRC its chess.jsx: TC-PZ-LAND's two lines and TC-PZ-LAND2's precondition, fold and on-screen lines red at 730x375 and 844x390 (no hollow triangle with a bar to find); the icon rows on the fix 239/0 (trial a0fb83d523a4), where the lead head 4d56abed read 12 red with the old word finder
const L=require('../lib');
/* #550 helper A, r19 audit A4 [jobs/r19-phone-geometry-audit-is-red-on-the-branch-and-a4c-reads-short-as-a-dead-geos-key-2026-11-14]:
   a geometry is asked by its ENTRY (w, h), never its key or label, so a renamed GEOS key throws here instead of silently skipping a branch. */
const geoOf=(geo)=>{const g=typeof geo==='string'?L.GEOS[geo]:geo;if(!g||!(g.w>0))throw new Error('no geometry '+JSON.stringify(geo));return g;};
const isPhone=(geo)=>{const g=geoOf(geo);return g.w===375&&g.h===761;};   // Kunal's phone, R19
const isSE=(geo)=>geoOf(geo).w===320;   // the 320-wide short upright phone
// CONTROL-RECORD: ef3feab 2026-11-06 total=185 red=10 scope=trial:e824097dfb8e how=the tree before the #549 (16) veto fix (chip minWidth 0, shrinkable) - TC-PZ-CHIP's not-cut lines red for rankup-continue and rank1-train at kunal761 and kunal730 and rankup-continue at 390 [#549 item (16) veto fix]
// CONTROL-RECORD: c33e447 2026-11-11 total=232 red=3 scope=trial:a0832813a26e how=#550 AUD-L18: the tree before the header kept the tick alone (t74, '1 / 890 · ✓ solved') - the three AUD-L18 lines red at kunal761, kunal730 and 390
// CONTROL-RECORD: faa82a9 2026-11-13 total=232 red=6 scope=trial:480bcca1adc1 how=#550 job suite-never-asserts-after-a-success (whatIsLeft: TC-PZ-RANKUP's board-rect lines): the training card's pz-top pushed 40px further down from the moment the rank-up layer first shows, and kept there after Continue (a page-global latch) - the two TC-PZ-RANKUP board-rect lines red at kunal761, kunal730 and se (board top 222.5 -> 242.5 at kunal761; at se 116.5 -> 159 and 320 -> 280 wide), the layer-gone half and every other TC-PZ-RANKUP line green; the tip trial 342f7329901b reads 223/9 and the control 217/15, and the six added reds are exactly these (the tip's nine se reds are the a42 re-key's, not this control's)
const Z=require('../drive/puzzles');
// ── TWO BLOCKS AT A TIME, THE PER-FRAME ONES ALONE [batch 18 QA51, #557] ── this gate read 455 s when it last ran: some sixty browsers one after another, nearly all of it fixed
// settles with the machine idle. Every launch goes on gates/drive/stage.js now, two wide, in the order they always ran in, through the same steps and settles - except the two
// blocks that read the screen FRAME BY FRAME (TC-PZ-BURST, TC-PZ-NOJUMP), which run one after another when the stage is empty (`alone`): a busy machine paints fewer frames,
// and a frame that is not painted cannot be read. No L.say line and no wait is changed. CT_STAGE_SERIAL=1 drives one block at a time, as it was.
const ST=require('../drive/stage')(L,{width:2});
const PZKEY='chesstrainer.progress.v1';

const box=(b)=>b.page.evaluate(()=>{
  const e=document.querySelector('[data-ct="pz-streak"]');
  if(!e)return null;
  const r=e.getBoundingClientRect();
  return {y:Math.round(r.top*10)/10,w:Math.round(r.width*10)/10,h:Math.round(r.height*10)/10,t:(e.innerText||'').replace(/\s+/g,' ').trim()};
});
// #550 #432 sweep (lead): the fill also counted by its WORDS and shape - a box at least 60% of the screen wide whose own text is the
// counter it carries ('N / D · ' and then the streak, a solved tick or the rating) - so the three absence lines below do not read only
// the hook. The header's own puzzle counter carries the same 'N / D ·' but sits in a narrow span, so the width bound keeps it out.
const fillWords=(b)=>b.page.evaluate(()=>[...document.querySelectorAll('div')].filter(x=>{const q=x.getBoundingClientRect();return q.width>=innerWidth*0.6&&q.height>0&&q.height<=80&&/^\d+ \/ \d+ \u00b7 .*(in a row|solved|rating)/.test((x.innerText||'').replace(/\s+/g,' ').trim());}).length);
/* PZ13: the hint is the white bubble's words; the count is the count box's two lines, found by its words ('Puzzle N of M', 'N of M' or 'N/M' over the tier) */
const hintSays=async(b)=>{const w=await Z.said(b);return w&&/^\u{1F4A1}/u.test(w.t)?w.t:null;};
const countBox=(b)=>b.page.evaluate(()=>{const e=[...document.querySelectorAll('[role=button],div')].filter(x=>{const q=x.getBoundingClientRect();return q.height>=40&&q.height<=64&&q.width>60&&q.width<innerWidth*0.7&&/^(?:Puzzle )?\d+ ?(?:of|\/) ?\d+/.test((x.innerText||'').replace(/\s+/g,' ').trim());}).sort((p,q)=>p.getBoundingClientRect().width*p.getBoundingClientRect().height-q.getBoundingClientRect().width*q.getBoundingClientRect().height)[0];
  if(!e)return null;const t=(e.innerText||'').replace(/\s+/g,' ').trim();const m=/^(?:Puzzle )?(\d+) ?(?:of|\/) ?(\d+)/.exec(t);const s=/ \u00b7 \u{1F525} (\d+)(?= |$)/u.exec(t),r=/ \u00b7 (\u2713|level (\d{3,4}))$/u.exec(t);return {t,n:+m[1],d:+m[2],streak:s?+s[1]:null,rating:r?(r[1]==='\u2713'?'solved':+r[2]):null};   /* RE-KEYED batch 18 HM21 (finding B4-03): the number is the puzzle's and says so, 'level 600' */});   /* PZ16: the streak may stand there without the rating */
// the count box's second line, and the room it has: `need` is the width of the tier in words and the streak alone, in that line's own type, the least the streak asks for
const roomFor=(b,streak)=>b.page.evaluate((streak)=>{const vis=x=>{const q=x.getBoundingClientRect();return q.width>1&&q.height>1;};const e=[...document.querySelectorAll('span')].filter(x=>vis(x)&&/(Novice|Apprentice|Student|Adept|Skilled|Expert|Master|Grandmaster) \d+\/\d+/.test(x.textContent||'')&&/^(?:Puzzle )?\d+ ?(?:of|\/) ?\d+/.test(((x.parentElement||{}).innerText||'').trim()))[0];if(!e)return null;
  const tier=/(Novice|Apprentice|Student|Adept|Skilled|Expert|Master|Grandmaster) \d+\/\d+/.exec(e.textContent)[0];const c=document.createElement('span'),cs=getComputedStyle(e);c.textContent=tier+' \u00b7 \u{1F525} '+streak;c.style.cssText='position:fixed;left:0;top:0;visibility:hidden;white-space:nowrap;font:'+cs.font+';letter-spacing:'+cs.letterSpacing;document.body.appendChild(c);const need=c.getBoundingClientRect().width;c.remove();
  return {line:(e.textContent||'').trim(),need:Math.round(need*10)/10,room:e.parentElement.clientWidth,cut:e.scrollWidth>e.clientWidth+0.5};},streak);
const tapBtn=async(b,re)=>b.page.evaluate((src)=>{const r=new RegExp(src[0],src[1]);const el=[...document.querySelectorAll('button')].filter(x=>r.test((x.innerText||'').trim())||(!/[A-Za-z]/.test(x.innerText||'')&&/^(Show move|Hint|Reset)$/.test(x.getAttribute('aria-label')||'')&&r.test({'Show move':'\u{1F441} Show','Hint':'\u{1F4A1} Hint','Reset':'\u21ba Reset'}[x.getAttribute('aria-label')])))[0];   /* batch 13: the phone puzzle row is icons only; its buttons are matched by aria-label mapped to the words this gate's patterns name */if(el){el.scrollIntoView({block:'center'});el.click();return true;}return false;},[re.source,re.flags]);

// ---- TC-PZ-STREAKROOM [batch 18 PZ16]: AT EVERY PHONE WIDTH THE STREAK IS THERE, OR THERE IS TRULY NO ROOM FOR IT. A streak of 4 in Novice, and the widest line it can be: 12 in a row in
// Grandmaster (its road node opens with the tiers unlocked). It is read with the hint up and without it, and where it is absent the line's own type has to need more than the box has. CT_G39_ONLY=streakroom runs this block alone (for its pairs; a subset is never the whole gate).
async function streakRoom(){
  for(const geo of ['kunal761','390','430','w360','se'])for(const [tier,streak] of [['Novice',4],['Grandmaster',12]])ST.play('TC-PZ-STREAKROOM '+geo+' '+tier,async()=>{const G=geoOf(geo),at=G.w+'x'+G.h;
    const b=await L.launch({geo:L.geoKey(geo),name:'pzstreak-room-'+geo+'-'+tier,store:{[PZKEY]:{solved:{},streak,best:streak+2,xp:40,online:0,onlineIds:{}},'chesstrainer.unlock.v1':'1'}});await b.open();
    await b.tile('Puzzles');await b.settle(600);let way='';await Z.tapBtn(b,new RegExp(tier+'\\s*\\d+/\\d+$') /* the rank's name and its count are two lines of its button */,900).catch(e=>{way=String(e.message||e).slice(0,90);});const said=[];
    for(const hint of [false,true]){if(hint){await tapBtn(b,/^\u{1F4A1} Hint$/u);await b.settle(700);}said.push({hint:hint?!!(await hintSays(b)):null,box:await countBox(b),room:await roomFor(b,streak)});}
    L.say(!way&&said.every(x=>!!x.room&&!!x.box),at+': TC-PZ-STREAKROOM DENOMINATOR '+tier+' was opened from its place on the road and its puzzle\'s count box read, the hint down and up'+(way?': '+way:''),said.map(x=>x.box&&x.box.t));
    const R=said[0].room,shown=said.every(x=>x.box&&x.box.streak===streak),noRoom=!!R&&R.need>R.room;
    L.say(said.every(x=>!!x.room&&!x.room.cut&&new RegExp(tier).test(x.room.line))&&said[1].hint===true&&(shown||(noRoom&&said.every(x=>x.box&&x.box.streak===null))),
      at+': TC-PZ-STREAKROOM '+tier+' with '+streak+' in a row, the hint down and up: "'+(R?R.line:'no line')+'" - '+(shown?'the streak is there':noRoom?'no room for it: the tier and the streak need '+R.need+' and the box has '+R.room:'the streak is missing, and '+(R?R.need+' would fit in '+R.room:'the line was not read')),said);
    if(isPhone(geo)&&tier==='Novice')L.say(shown,at+': TC-PZ-STREAKROOM on his phone the streak is there',said.map(x=>x.box&&x.box.t));
    await b.close();});
}
L.run(async()=>{
  await L.serve();const alone=[];   // two first launches at once would each start the bundle's server; `alone`: the blocks that read every frame, driven after the others
  if(process.env.CT_G39_ONLY==='streakroom'){await streakRoom();await ST.all();return;}
  const SHOWN=process.env.CT_G39_ONLY==='shown';if(SHOWN){const p0=ST.play;ST.play=(n,f)=>/^R /.test(n)?p0(n,f):undefined;}   // the finish without and with the answer shown (R0 to R5) alone, for its pairs: a part, never the whole gate
  for(const [geo,wantH] of [['kunal730',30],['se',30],['390',74]]){ST.play('no streak yet '+geo,async()=>{
    // ---- no streak yet: the fresh-store case, which is what a new user sees
    const b=await L.launch({geo:L.geoKey(geo),name:'pzstreak-'+geo,store:{}});await b.open();
    await Z.states['train'](b);await b.settle(400);
    const before=await b.metrics();
    const empty=await box(b);const emptyW=await fillWords(b);
    L.say(empty===null&&emptyW===0,geo+': with no hint up the streak fill is absent (by hook, and by its words: '+emptyW+') - it exists only in the branch where the box would otherwise be empty, so it never competes with a verdict',empty);

    await Z.states['train-hint'](b);await b.settle(500);
    const hh=await hintSays(b);
    L.say(!!hh,geo+': the hint is up, in the white bubble, which is the state this whole item is about',hh&&hh.slice(0,60));
    const filled=await box(b);const afterHint=await b.metrics();
    const filledW=await fillWords(b);const cnt=await countBox(b);const SHORT=isSE(geo);
    /* PZ13: one count. The fill ('1 / 890 \u00b7 rating 600', his answer 'Streak' of #381) stood in for the counters a hint displaced; they are not displaced now */
    L.say(filled===null&&filledW===0,geo+': no second count stands under the task with the hint up (by the old hook, and by its words: '+filledW+')',{filled,filledW});
    L.say(!!cnt&&cnt.n===Z.place('g0').n&&cnt.d>=100&&(SHORT||(cnt.rating>=400&&cnt.rating<=3200&&cnt.streak===null)),geo+': the one count, under the buttons, names the puzzle with the hint up - a real place N of D'+(SHORT?' (at 320 wide the rating yields first)':' and the rating, never a streak of zero')+' ("'+(cnt&&cnt.t)+'")',cnt);
    L.say(!!before.board&&!!afterHint.board&&Math.abs(before.board.w-afterHint.board.w)<0.6&&Math.abs(before.board.top-afterHint.board.top)<0.6,
          geo+': the board does not move when the hint appears (w '+(before.board&&before.board.w)+' -> '+(afterHint.board&&afterHint.board.w)+', top '+(before.board&&before.board.top)+' -> '+(afterHint.board&&afterHint.board.top)+')');
    // #384 (derived test-lane item 6): the board-movement assertion nearby compares two MEASURED values and
    // nothing else, so it is true of a board that has been the wrong size since before the first sample. That is
    // exactly what left 10-gameover passing 12 of 12 on a board 16px wrong. Pinned for the same reason; measured on #383.
    const WANTB={kunal730:375,se:320,'390':390};   /* #550 short upright (BSA-L-16): 259 -> 277 at 320x568; then a42 (1603f06) took the reserved box away on short upright phones, so the board is full width there: 277 -> 320, measured on 342f7329901b */
    if(WANTB[geo]!=null)L.say(!!afterHint.board&&Math.abs(afterHint.board.w-WANTB[geo])<0.6,geo+': the puzzle board is '+WANTB[geo]+' wide with the hint up - the measured size, not merely unmoved',{measured:afterHint.board&&afterHint.board.w,want:WANTB[geo]});
    // ---- a wrong move with the hint up: the bubble says why, still one count, and the board does not move
    await b.move('e1','e7',900);await b.settle(600);
    const afterWrong=await b.metrics();
    const gone=await box(b);const goneW=await fillWords(b);
    const verdict=await Z.said(b).then(w=>w&&/^✗/.test(w.t)?w.t.slice(0,44):null);
    L.say(!!verdict,geo+': a wrong move produces the verdict',verdict);
    L.say(gone===null&&goneW===0,geo+': and no second count is drawn beside it (by the old hook, and by its words: '+goneW+')',{gone,goneW});
    L.say(!!afterHint.board&&!!afterWrong.board&&Math.abs(afterHint.board.w-afterWrong.board.w)<0.6&&Math.abs(afterHint.board.top-afterWrong.board.top)<0.6,
          geo+': the board does not move when the verdict takes the hint\'s bubble - the transition is the half that would break silently');
    await b.shot('pzstreak-'+geo);
    const bad=b.errs.filter(e=>!/RuntimeError: unreachable/.test(e));
    L.say(bad.length===0,geo+': no app error beyond the allowed engine trap',bad.slice(0,2));
    await b.close();
    });

    // ---- a real streak: the branch his one-word answer actually names
    ST.play('a live streak '+geo,async()=>{
    const b2=await L.launch({geo:L.geoKey(geo),name:'pzstreak-live-'+geo,store:{}});await b2.open();
    await b2.page.evaluate((k)=>localStorage.setItem(k,JSON.stringify({solved:{},streak:4,best:6,xp:40,online:0,onlineIds:{}})),PZKEY);
    await b2.open();
    await b2.tile('Puzzles');await b2.settle(600);
    await tapBtn(b2,/^(Start training|Solve the next puzzle)$/);await b2.settle(900);
    const pre=await b2.metrics();const bare=await countBox(b2);
    await tapBtn(b2,/^\u{1F4A1} Hint$/u);await b2.settle(700);
    const hs2=await hintSays(b2),live=await countBox(b2);const post=await b2.metrics();
    // THE STREAK, NOT ANY 4 [#545, item (50)]: the seed carries streak 4 and best 6, so the pin is the streak's own mark and number; the branches the one seed never reaches
    // (1, and two digits) are driven once, after this loop. PZ13: read in the count box with the hint up, where it was in the fill under the task.
    // RE-KEYED [batch 18 PZ16, the lead's word on the tests reader's T3, 23 Dec 2026]: THE STREAK STAYS AND THE RATING GIVES WAY. Since LY24 put both in the count box they went together, so at 375
    // and 390 wide '... Novice 0/10' stood there alone with a streak of 4, and this line accepted none. His own answer to Z-04 was one word, "Streak", so it is asked for here with the hint up and
    // without it; the sizes where a longer tier truly leaves no room are measured in TC-PZ-STREAKROOM below.
    for(const [w,x] of [['before any hint',bare],['with the hint up',live]])L.say((w[0]==='b'||!!hs2)&&!!x&&x.n===1&&x.streak===4,geo+': with a live streak '+w+' the count box says the streak the store carries (4), never best (6) ("'+(x&&x.t)+'")',{hint:!!hs2,x});
    L.say(!!pre.board&&!!post.board&&Math.abs(pre.board.w-post.board.w)<0.6&&Math.abs(pre.board.top-post.board.top)<0.6,geo+': the board does not move on the streak branch either');
    await b2.close();
    });
  }
  await streakRoom();
  // ---- THE OTHER STREAK BRANCHES, at one column [#545, item (50)]: chess.jsx shows a streak only at pzStreak>=2, so a
  // streak of 1 must fall back to the rating, and a two-digit streak must print whole. One geometry, because this is the
  // value under test, not the layout, which the loop above already pins at three. PZ13: an upright tablet, where the count
  // box's second line has the room for the streak and the rating (a phone's gives them up), and the streak of 4 with it.
  for(const [streak,best,want] of [[4,6,4],[1,9,null],[11,3,11]])ST.play('a streak of '+streak,async()=>{
    const b3=await L.launch({geo:'w820h1180',name:'pzstreak-v'+streak,store:{}});await b3.open();
    await b3.page.evaluate(([k,st,be])=>localStorage.setItem(k,JSON.stringify({solved:{},streak:st,best:be,xp:40,online:0,onlineIds:{}})),[PZKEY,streak,best]);
    await b3.open();
    await b3.tile('Puzzles');await b3.settle(600);
    await tapBtn(b3,/^(Start training|Solve the next puzzle)$/);await b3.settle(900);
    await tapBtn(b3,/^\u{1F4A1} Hint$/u);await b3.settle(700);
    const v=await countBox(b3);const t=(v&&v.t)||'';
    if(want)L.say(!!v&&v.streak===want,'820x1180: a streak of '+streak+' (best '+best+') prints '+want+' whole with the hint up, and not best ("'+t+'")',v);
    else L.say(!!v&&v.streak===null&&v.rating>=400,'820x1180: a streak of 1 is below the display floor (pzStreak>=2), so the count box shows the rating and no streak, not 1 and not best ('+best+') ("'+t+'")',v);
    await b3.close();
  });
  // ---- R: A REVEALED ANSWER FINISHES THE PUZZLE BUT DOES NOT RANK IT [#547, item (66), TC-PZ-03;
  // jobs/show-the-answer-credits-a-full-puzzle-solve-2026-09-30; Kunal chose "show-no-rank"]. Puzzle 1, Back-rank mate in 2
  // (Re8+ Rf8 Rxf8#), on a fresh store at 375x730 and at 375x761 with insets. Unaided: the solved map gains the puzzle. With
  // Show tapped before the mating move: no solved entry (so no solved count, no rank, no tier step), the streak still +1, XP
  // and the Daily 3 puzzle step still credited, and the closing line is not "Solved!" and says the answer was shown.
  const prog=(b)=>b.page.evaluate((k)=>{let p=null,d=null;try{p=JSON.parse(localStorage.getItem(k)||'null');}catch(e){}try{d=JSON.parse(localStorage.getItem('ct_daily3')||'null');}catch(e){}
    return {solved:p&&p.solved?Object.keys(p.solved).length:0,streak:p?p.streak:null,xp:p?p.xp:null,puz:d?d.puz:null};},PZKEY);
  /* RE-KEYED [batch 18 LY26, his 'Yes, as drawn' on picture H]: the closing line is the white bubble's words, read whole (its bold first sentence and the text after it) */
  const closing=async(b)=>{const w=await Z.said(b);return w&&/^(\u{1F389}|\u{1F441})/u.test(w.t)&&w.t.length>12?w.t:null;};   /* #553 B2: read WHOLE - the 120-character cap made R4b vacuous once a10's 108-character prefix took most of it (checker, 15 Nov); gate 218 holds the full line against the store */
  for(const geo of ['kunal730','kunal761']){
    for(const shown of [false,true])ST.play('R '+geo+(shown?' shown':' unaided'),async()=>{
      const tag=geo+(shown?' shown':' unaided');
      const b=await L.launch({geo:L.geoKey(geo),name:'pzreveal-'+geo+(shown?'-shown':'-plain'),store:{}});await b.open();
      await Z.states['train'](b);await b.settle(500);
      const p0=await prog(b);
      await b.move('e1','e8',1300);await b.settle(500);
      if(shown){const ok=await tapBtn(b,/^\u{1F441} Show( move)?$/u) /* the compact row (375x730) labels it '👁 Show', the wide one '👁 Show move' */;await b.settle(500);
        const msg=await b.page.evaluate(()=>[...document.querySelectorAll('div,span')].map(x=>(x.innerText||'').trim()).find(t=>/^\u{1F441} Play /u.test(t))||null);
        L.say(!!msg,tag+': R0 PRECONDITION Show was tapped and printed its "Play ..." line, so the finish below is a revealed one',{tapped:ok,msg});}
      await b.move('e8','f8',1300);await b.settle(900);
      const p1=await prog(b), line=await closing(b);
      L.say(p0.solved===0&&p1.streak===((p0.streak||0)+1),tag+': R1 ARRIVAL the puzzle was finished - the streak went '+(p0.streak||0)+' -> '+p1.streak,{p0,p1});
      if(!shown){
        L.say(p1.solved===1&&!!line&&/Solved!/.test(line),tag+': R2 unaided, TC-PZ-03 the solved map gains the puzzle and the closing line says Solved!',{p1,line});
      } else {
        L.say(p1.solved===0,tag+': R2 TC-PZ-03 after a reveal the solved map is UNCHANGED - no solved count, no rank, no tier step',{p1});
        L.say((p1.xp||0)>(p0.xp||0)&&(p1.puz||0)>=1,tag+': R3 and the XP and the Daily 3 puzzle step are still credited',{xpBefore:p0.xp,xpAfter:p1.xp,daily3puz:p1.puz});
        L.say(!!line&&!/Solved!/.test(line)&&/You saw the answer/.test(line),tag+': R4 the closing line is not "Solved!" and says the answer was shown',{line});
        // R4b [#548 item (153); jobs/puzzle-finished-with-answer-shown-pays-streak-and-xp-2026-11-03]: and it does not PRAISE in the same
        // breath - the line read '... not counted as solved. Mate in 2 — nicely done.' The streak and XP half of that job is Kunal's
        // 'show-no-rank' (R3 above) and is not changed.
        L.say(!!line&&/You saw the answer/.test(line)&&!/nicely done/i.test(line),tag+': R4b TC-PZ-SHOWN the revealed finish does not say "nicely done" beside "not counted as solved"',{line});
        // R4c [#550, the orchestrator's a10 on questions build__1794388896663-q10, from Kunal's show-no-rank of 11 Oct 2026]: the line
        // says plainly what a revealed finish earns - no rank - and what it still counts for - XP and the streak - matching R2 and R3.
        L.say(!!line&&/^\u{1F441} You saw the answer, so this one does not count toward your rank\. It does keep your streak\.(?: |$)/u.test(line.replace(/\s+/g,' '))&&!/\bXP\b/.test(line) /* RE-KEYED batch 18 HM21, row 56: the sentence no longer names the XP. [#557 B36, 24 Dec 2026] the two sentences that took its place are asked for word for word: with 'streak' anywhere in the line, one that said the streak was lost passed */,tag+': R4c TC-PZ-SHOWN the revealed finish says that it does not count toward his rank and that it keeps his streak, in those words ("'+String(line).slice(0,110)+'")',{line});
      }
      L.say(b.errs.filter(e=>!/RuntimeError: unreachable/.test(e)).length===0,tag+': R5 no app error beyond the allowed engine trap',b.errs.slice(0,2));
      await b.close();
    });
    // R6 [#547 antagonist A on item (66)]: SHOW, THEN RESET, THEN PLAY IT. Reset reloads the same puzzle, and it used to clear the
    // reveal with it, so a revealed answer replayed from the start earned a full solve. The reveal belongs to the PUZZLE.
    ST.play('R6 '+geo,async()=>
    {
      const tag=geo+' shown-then-reset';
      const b=await L.launch({geo:L.geoKey(geo),name:'pzreveal-reset-'+geo,store:{}});await b.open();
      await Z.states['train'](b);await b.settle(500);
      const p0=await prog(b);
      const okS=await tapBtn(b,/^\u{1F441} Show( move)?$/u);await b.settle(400);
      const okR=await tapBtn(b,/^\u21ba Reset$/u);await b.settle(500);
      L.say(okS&&okR,tag+': R6 PRECONDITION Show and then Reset were both tapped',{show:okS,reset:okR});
      await b.move('e1','e8',1300);await b.settle(500);await b.move('e8','f8',1300);await b.settle(900);
      const p1=await prog(b), line=await closing(b);
      L.say(p1.streak===((p0.streak||0)+1),tag+': R6 ARRIVAL the puzzle was finished after the Reset',{p0,p1,line});
      L.say(p1.solved===0&&!!line&&/You saw the answer/.test(line),tag+': R6 a reveal survives Reset of the same puzzle - no solved count, and the closing line says the answer was shown',{p1,line});
      await b.close();
    }
    );
  }
  // ════════ TC-R86 (US-R82), #547 item (123): A WRONG MOVE DOES NOT DELETE THE HINT, AND THE SECOND ONE POINTS AT SHOW ════════
  // jobs/pz-one-message-slot-overwrites-the-hint-2026-09-28. Pre-fix the hint and the ✗ line shared one slot: after 💡 Hint then a
  // wrong move (Re7) the header lost the hint, and every wrong move printed the same sentence. Phones only (the header carries
  // the hint below the iPad width); 375x730 and 320x568.
  // [PZ13, 23 Dec 2026: the hint moved from the header into the white bubble, his pick A on question 258; the promise is the same - a wrong move does not take it away.]
  // TC-R86b [#549, item (46); same job, amber flags/amber-549-pz-hint-rail]: AND IN LANDSCAPE. On HEAD before #549 the wide rail held
  // the hint only in puzMsg, so at 730x375 and 844x390 the first wrong move replaced it (measured: the verdict box read the hint, then
  // '✗ Re7 isn't it...', and no pz-hint-head existed). The hint now takes the rail's counter row. Same drive, same assertions, plus the
  // board's rect read before the hint and after the second wrong move at every geometry.
  for(const cell of ['kunal730','se',{w:730,h:375,safe:''},{w:844,h:390,safe:''}])ST.play('TC-R86 '+(cell.w?cell.w+'x'+cell.h:cell),async()=>{for(const g0 of [cell]){   // one round: the lines below are as they were, `continue` and all
    const geo=typeof g0==='object'?(g0.w+'x'+g0.h):g0;
    const b=await L.launch({geo:L.geoKey(g0),name:'pz-hint-keep-'+geo});await b.open();
    /* RE-KEYED [batch 18 LY26, his 'Yes, as drawn' on picture H; PZ13, his pick A on question 258]: the ✗ line is in the white bubble over the card, and so is the hint - alone when it
       is asked for, under the ✗ line after a wrong move (drive/puzzles said()). head: the hint's words wherever the bubble carries them; x: the ✗ line without them */
    const rd=async()=>{const w=await Z.said(b);const t=w?w.t:'';const k=t.lastIndexOf('\u{1F4A1} ');const hint=k>=0&&t.length-k>14?t.slice(k).trim():null;const line=hint?t.slice(0,k).trim():t;return {head:hint,x:/^✗/.test(line)?[line]:[]};};
    let ok=true,m0=null;try{await Z.states['train'](b);await b.settle(400);m0=await b.metrics();await Z.tapBtn(b,/^(💡 Hint|Hint)$/,600);await b.settle(400);}catch(e){ok=false;}
    const r0=await rd();
    if(!L.say(ok&&!!r0.head&&/^\u{1F4A1}/u.test(r0.head),geo+': TC-R86 PRECONDITION the hint was asked for and is in the bubble',r0)){await b.close();continue;}
    await b.move('e1','e7',0);try{await Z.waitMsg(b,/^✗/,3000);}catch(e){}await b.settle(500);const r1=await rd();
    L.say(r1.x.length===1,geo+': TC-R86 PRECONDITION the wrong move printed its ✗ line',r1);
    L.say(r1.head===r0.head,geo+': TC-R86 the hint is STILL on screen after the wrong move, under the line in the one bubble - it is state, not an event the next message overwrites',{before:r0.head,after:r1.head});
    await b.move('e1','e7',0);await b.settle(900);const r2=await rd();
    L.say(r2.head===r0.head,geo+': TC-R86 and still after a second wrong move',{after:r2.head});
    L.say(r2.x.length===1&&r2.x[0]!==r1.x[0]&&/\u{1F441}/u.test(r2.x[0]),geo+': TC-R86 the second wrong move says something new: it points at 👁 Show instead of repeating the first sentence',{first:r1.x[0],second:r2.x[0]});
    // TC-R86c [#550 HEX-T-06, jobs/puzzles-hints-and-explanations-concrete-2026-11-12]: and it gives a REASON, not "isn't it either": the
    // board's (wrongWhy) or, where the board has none, the stored line's (pzMissNote, gate 133 TC-R209k). Re7 in this back-rank puzzle.
    L.say(r2.x.length===1&&!/isn.t it either/.test(r2.x[0])&&/^✗ Re7 \S.+\. Tap \u{1F441}/u.test(r2.x[0]),geo+': TC-R86c the second wrong move names a reason and still points at 👁 ("'+(r2.x[0]||'')+'")',{second:r2.x[0]});
    const m2=await b.metrics();
    L.say(!!m0&&!!m0.board&&!!m2&&!!m2.board&&Math.abs(m0.board.top-m2.board.top)<0.6&&Math.abs(m0.board.left-m2.board.left)<0.6&&Math.abs(m0.board.w-m2.board.w)<0.6,geo+': TC-R86b the board has the same rect (top, left, width) before the hint and after the second wrong move',{before:m0&&m0.board,after:m2&&m2.board});
    L.say(b.errs.length===0,geo+': TC-R86 no console errors',{errs:b.errs.slice(0,2)});
    await b.close();
  }});
  // TC-PZ-BURST [#548, item (21); jobs/puzzle-screen-celebration-overlaps-and-dead-space-2026-09-24, acceptance A]: THE SOLVE
  // BURST NEVER PAINTS OVER THE TOP BOX. Puzzle 1 (Re8+ Rf8 Rxf8#) is solved, and every animation frame for 1.4s the confetti
  // pieces of the burst layer (found by structure: the fixed, zIndex 9500, pointer-events none layer) are read against [data-ct=pz-top] and against the board. Arrival first (#385): the burst was
  // sampled, non-empty, in its own L.say, so an absent burst cannot pass the overlap check over nothing (R18's empty-denominator
  // rule). Then: no piece intersects the top box, and every piece lies inside the board's rect (the layer is clipped to it).
  // Control: main's c7f6a1228e43, whose burst is viewport-wide from 16% of the height, reddens the overlap line here.
  for(const geo of ['se','w375h667','430'])alone.push(async()=>{
    const b=await L.launch({geo:L.geoKey(geo),name:'pz-burst-'+geo});await b.open();let ok=true;
    try{await Z.states['train-step1'](b);}catch(e){ok=false;}
    await b.page.evaluate(()=>{window.__bs=[];window.__bstop=false;const R=(e)=>{const r=e.getBoundingClientRect();return [r.left,r.top,r.right,r.bottom];};
      const tick=()=>{if(window.__bstop)return;const L=[...document.querySelectorAll('div')].find(d=>d.style.position==='fixed'&&d.style.pointerEvents==='none'&&d.children.length>=8&&[...d.children].every(c=>c.tagName==='SPAN'&&/ctFall/.test(c.style.animation||'')));   /* by STRUCTURE (the burst's own fixed layer of falling spans), not by the data-ct #548 adds (#432); #554: no longer by zIndex 9500, which the fix moved under pz-overlay */
        if(L){const top=document.querySelector('[data-ct="pz-top"]');const bd=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).map(R).sort((a,b)=>(b[2]-b[0])-(a[2]-a[0]))[0];
          const vis=[...L.querySelectorAll('span')].map(R).map(r=>{const c=L.getBoundingClientRect();return [Math.max(r[0],c.left),Math.max(r[1],c.top),Math.min(r[2],c.right),Math.min(r[3],c.bottom)];}).filter(r=>r[2]-r[0]>0.5&&r[3]-r[1]>0.5);
          /* RE-KEYED [batch 18 LY26, his 'Yes, as drawn' on picture H]: the verdict is the white bubble over the card, on every phone; found by its colour and its mark */
          const ov=[...document.querySelectorAll('[role=dialog]')].find(e=>e.getBoundingClientRect().height>1&&getComputedStyle(e).backgroundColor==='rgb(245, 243, 238)'&&/^\u{1F389}/u.test((e.textContent||'').trim()))||null;const ovz=ov?(+getComputedStyle(ov).zIndex||0):null;const lz=+getComputedStyle(L).zIndex||0;
          window.__bs.push({top:top?R(top):null,board:bd||null,p:vis,ov:ov?R(ov):null,ovAbove:ov?(ovz>lz):null});}
        requestAnimationFrame(tick);};requestAnimationFrame(tick);});
    if(ok){await b.move('e8','f8',0);await b.settle(1400);}
    const S=await b.page.evaluate(()=>{window.__bstop=true;return window.__bs;});
    const pieces=S.reduce((n,f)=>n+f.p.length,0);
    L.say(ok&&S.length>0&&pieces>0,geo+': TC-PZ-BURST DENOMINATOR the puzzle was solved and the burst was sampled on screen ('+S.length+' frames, '+pieces+' painted pieces)',{frames:S.length,pieces});
    const hit=(a,c)=>a&&c&&a[0]<c[2]-0.5&&a[2]>c[0]+0.5&&a[1]<c[3]-0.5&&a[3]>c[1]+0.5;
    const over=S.filter(f=>f.p.some(p=>hit(p,f.top)));
    L.say(S.length>0&&over.length===0,geo+': TC-PZ-BURST no painted confetti piece intersects the top box (prompt and verdict text) in any frame',{framesOverTop:over.length,frames:S.length,first:over[0]||null});
    const out=S.filter(f=>f.board&&f.p.some(p=>p[0]<f.board[0]-1||p[1]<f.board[1]-1||p[2]>f.board[2]+1||p[3]>f.board[3]+1));
    L.say(S.length>0&&out.length===0,geo+': TC-PZ-BURST every painted piece lies inside the board rect - the layer is the board\'s size and clips at its edges',{framesOutside:out.length,first:out[0]||null});
    // #554 (jobs/puzzle-screen-celebration-overlaps-and-dead-space-2026-09-24, the orchestrator's 15 Nov gap (2)): on a short phone the verdict
    // showed in pz-overlay over the board's foot, inside the board rect, so the burst could paint on it (zIndex 9500 over 60). RE-KEYED [batch 18 LY26]: the
    // verdict is the bubble over the card now, off the board, so no painted piece may meet it in any frame; and (gap (1)) once solved on a short phone the
    // goal card no longer reads the puzzle's prompt beside the bubble's 'Solved!'.
    const ovMet=S.filter(f=>f.ov&&f.p.some(p=>hit(p,f.ov)));
    if(geo!=='430'){
      L.say(S.some(f=>f.ov),geo+': TC-PZ-BURST DENOMINATOR the verdict bubble was on screen during the burst ('+S.filter(f=>f.ov).length+' frames)',{frames:S.length});
      L.say(ovMet.length===0,geo+': TC-PZ-BURST no confetti paints on the verdict: '+ovMet.length+' frame(s) where a piece meets the bubble',{bad:ovMet.length,first:ovMet[0]||null});
      const card=await b.page.evaluate(()=>{const e=[...document.querySelectorAll('div')].filter(d=>/^(Solved$|Answer shown$|(White|Black) to move)/.test((d.textContent||'').trim()) /* RE-KEYED batch 18 HM28: the bullseye before the goal is gone, the words stay */&&!d.querySelector('div')&&!d.closest('[role=dialog]'))[0];return e?(e.textContent||'').trim():null;});
      L.say(!!card&&/^Solved$/.test(card),geo+': TC-PZ-BURST once solved on a short phone the goal card says Solved, not the prompt ("'+card+'")',{card});
    }
    L.say(b.errs.length===0,geo+': TC-PZ-BURST no console errors',{errs:b.errs.slice(0,2)});
    await b.close();
  });
  // TC-PZ-TIER [#548, item (133); jobs/pz-rank-up-announces-a-rank-the-screen-already-showed-2026-09-28, Kunal's choice
  // questions/B8B-RANK-UP (wording, candidate (a))]: BEFORE THE RANK UP THE ROADMAP NAMES THE TIER, NOT THE PLAYER. Fresh store: the
  // card's heading - found by its position as the card's first bold line, not by the hook #548 adds (#432) - reads 'Novice puzzles ·
  // 0 of 10'. After Novice is earned (roadmap-rank1) it names the next tier the same way. main's heading is the bare 'Novice', which
  // is what made 'you reached Novice' at the 10th solve announce a rank the screen had shown from the first puzzle.
  for(const [st,want] of [['roadmap',/^Novice puzzles( ·)? 0 of 10$/],['roadmap-rank1',/^\S+ puzzles( ·)? \d+ of \d+$/]])ST.play('TC-PZ-TIER '+st,async()=>{
    const b=await L.launch({geo:'kunal730',name:'pz-tier-'+st});await b.open();let ok=true;
    try{await Z.states[st](b);await b.settle(400);}catch(e){ok=false;}
    const h=await b.page.evaluate(()=>{const btn=[...document.querySelectorAll('button')].find(x=>/^(Start training|Solve the next puzzle)$/.test((x.innerText||'').trim()));if(!btn)return null;
      const card=btn.parentElement;/* RE-KEYED batch 18 (PZ25's second part): the words of the heading stand in parts that are never broken inside, and where the count goes on a line of its own the dot before it is left out */const bolds=[...card.querySelectorAll('div')].filter(d=>!d.querySelector('div')&&parseInt(getComputedStyle(d).fontWeight)>=800&&(d.innerText||'').trim());return bolds.length?(bolds[0].innerText||'').replace(/\s+/g,' ').trim():null;});
    L.say(ok&&!!h,'TC-PZ-TIER '+st+' PRECONDITION the roadmap card is on screen and its heading was read',{h});
    L.say(!!h&&want.test(h)&&!/^(Novice|Apprentice)$/.test(h),'TC-PZ-TIER '+st+': the roadmap heading names the TIER and the progress into it ("'+h+'"), not a bare rank name',{h});
    await b.close();
  });
  // TC-PZ-CHIP [#549, item (16); the same job's remainder after the orchestrator's PARTLY on #548, amber
  // flags/amber-549-pz-chip-tier-progress]: THE PUZZLE SCREEN'S HEADER CHIP NAMES THE TIER AND THE PROGRESS INTO IT, NOT THE
  // PLAYER. #548 fixed the roadmap heading and put the chip back to '<icon> Novice · ✓ <total>' (9e4ff22, ' puzzles' clipped it),
  // so before the first RANK UP the chip still called the player Novice. The chip is found BY STRUCTURE - the last child of the
  // pz-top header row, the row gate 40's Z-06 pin walks - never by a new hook (#432). Three inputs: a fresh store (Novice 0/10),
  // the 10th Novice solve after Continue (Novice 10/10, the tier the RANK UP just completed), and Start training once Novice is
  // earned (the next tier at 0/10). Each at 375x761 (his phone) and 320x568, and the chip must not be cut (scrollWidth vs clientWidth), because
  // fitting at both widths is the condition the orchestrator wrote into whatIsLeft.
  // #549 item (16) VETO FIX (antagonist A1-R1): the first version asserted the cut arm only where the row "had room" - chosen by
  // comparing the geometry NAME, which r19-phone-geometry.sh A4 rightly refuses - and wrote an L.note where the fraction WAS cut
  // ('🌱 Novice 10/1…' 111/103 after RANK UP, '♟️ Apprentice 0/1…' 132/126 at 375x761, 111/110 at 390x844). The chip now does not
  // shrink and the counter beside it yields, so not-cut is ASSERTED at every geometry and in every state, no exception list: a fresh
  // store, the first solve (Novice 1/10, the counter at its widest 'n / 890 · ✓ solved'), RANK UP then Continue (Novice 10/10) and
  // Start training once Novice is earned (Apprentice 0/10; its counter reads a 3-digit rating, 800 - a 4-digit one only widens the counter, which is the child that yields). Two readings per state, never a conjunct: the
  // chip's own scrollWidth against its clientWidth, and a Range over the n/need text, whose right edge must sit inside the chip's box
  // and the viewport - the INK of the fraction, not only the box around it (#395).
  // Negative control (#549 (16) veto fix): a trial of the tree before the fix (chip minWidth 0, shrinkable), md5 e824097dfb8e.
  const chipStates=[['train',/^🌱 Novice 0\/10$/],['train-solved',/^🌱 Novice 1\/10$/],['rankup-continue',/^🌱 Novice 10\/10$/],
    ['rank1-train',/^\S+ Apprentice 0\/10$/]];
  for(const geo of ['kunal761','kunal730','390','se']){
    for(const [st,want] of chipStates)ST.play('TC-PZ-CHIP '+geo+' '+st,async()=>{
      const b=await L.launch({geo:L.geoKey(geo),name:'pz-chip-'+geo+'-'+st});await b.open();let ok=true;
      try{if(st==='rank1-train'){await Z.states['roadmap-rank1'](b);await Z.tapBtn(b,/^(Start training|Solve the next puzzle)$/,900);}else await Z.states[st](b);await b.settle(500);}catch(e){ok=false;}
      const c=await b.page.evaluate(()=>{const top=document.querySelector('[data-ct="pz-top"]');
        /* RE-KEYED batch 18 LY24 (jobs/one-header-pattern-on-every-screen-take-2-2026-12-20, his A2 'Novice 10/10 moves to the row under the buttons'):
           700 tall and over the tier line is in the count box of the count row under the buttons, and the top row is one line (Back, Puzzles, Menu);
           there the chip is read in that row. Under 700 tall it is in the top row as before. */
        const crow=document.querySelector('[data-ct="pz-count-row"]');const tallRow=!!crow&&crow.getBoundingClientRect().height>0;   /* RE-KEYED batch 18 #557 B2, LY24's short-phone part (his Desk 227 answer): under 700 tall too the tier is in the count row's box under the buttons, so the chip is read there wherever that row is drawn (was &&innerHeight>=700) */
        let r=tallRow?crow:(top&&top.querySelector('div'));let k=tallRow?crow.querySelector('[data-ct="pz-count-tier"]'):(r&&[...r.children].filter(x=>(x.getAttribute('aria-label')||'')!=='Menu and settings').pop());   /* re-keyed by formatting audit FMT-A-02, Kunal's pick 12 Nov: the row now ends in the 44x44 menu, so the chip is the last child that is not the menu (was lastElementChild) */
        /* #554 item 117 (the lead's ruling of 1 Dec): on a short phone (under 700 tall) the row's middle is Previous puzzle, the count over the
           chip, Next puzzle - so the last child is the Next puzzle triangle, and the chip is found by its words inside the row (the tier's
           'n/need', or Free play's), still by structure and not by a hook */
        if(!tallRow&&k&&k.tagName==='BUTTON'){k=r.querySelector('[data-ct="pz-count-tier"]')/* #555 B2 seat 4: the tier line (since #554) - with the rating inside it on a tall phone it is no longer a leaf */||[...r.querySelectorAll('span')].find(x=>(typeof __ctLeaf==='function'?__ctLeaf(x):x.children.length===0)&&/(\d+\/\d+|Free play · ✓ \d+)( · .*)?$/.test((x.innerText||'').trim()))||null;}   /* RE-KEYED [#555 B2 seat 4, part (c) of jobs/lessons-the-moves-on-one-line-and-the-icon-row-under-them-as-in-game-review-2026-11-18, his q17 with q13 A]: the count is in the top row on every upright phone now and the rating follows the tier on its line wider than 340 (pz-count-rating, inside the tier line), so the chip's words may end with ' · <rating>'; WAS: the row drawn on every frame */
        if(!k)return null;const q=k.getBoundingClientRect();
        // the fraction's ink: a Range over the 'n/need' characters of the chip's text node
        let fr=null;const w=document.createTreeWalker(k,NodeFilter.SHOW_TEXT);let tn;while((tn=w.nextNode())){const m=/\d+\/\d+$/.exec(tn.data);if(m){const rg=document.createRange();rg.setStart(tn,m.index);rg.setEnd(tn,tn.data.length);const rr=rg.getBoundingClientRect();fr={txt:m[0],left:Math.round(rr.left*100)/100,right:Math.round(rr.right*100)/100,w:Math.round(rr.width*100)/100};}}
        const cn=k.previousElementSibling;   // #550 AUD-L18: the counter, the chip's left neighbour
        return {cnt:cn&&cn!==k?{t:(cn.innerText||'').replace(/\s+/g,' ').trim(),sw:cn.scrollWidth,cw:cn.clientWidth}:null,t:(k.innerText||'').replace(/\s+/g,' ').trim(),sw:k.scrollWidth,cw:k.clientWidth,left:Math.round(q.left*100)/100,right:Math.round(q.right*100)/100,h:Math.round(r.getBoundingClientRect().height*100)/100,vw:innerWidth,fr};});
      if(c&&c.t){const _rt=/ · (.*)$/.exec(c.t);c.rating=_rt?_rt[1]:null;c.t=c.t.replace(/ · .*$/,'');}   /* the tier and progress, the rating set aside (#555 B2 seat 4) */
      L.say(ok&&!!c&&!!c.t,'TC-PZ-CHIP '+geo+' '+st+' PRECONDITION the puzzle header row is on screen and its last chip was read',{c});
      /* #554 item 117: at 320x568 the chip sits under 'Puzzle N of M' in the top row and drops its icon to stay whole (112 wide); the tier and the progress are still asserted */
      const want2=new RegExp(want.source.replace(/^\^(\\S\+|🌱) /,'^(?:\\S+ )?'));   /* RE-KEYED batch 18 HM28: at every size now - the sign of the rank is his carved picture, not a letter */
      L.say(!!c&&want2.test(c.t)&&!/✓/.test(c.t),'TC-PZ-CHIP '+geo+' '+st+': the header chip names the TIER and the progress into it ("'+(c&&c.t)+'"), not the tier name beside the all-time solved count',{c});
      L.say(!!c&&c.sw<=c.cw+0.5,'TC-PZ-CHIP '+geo+' '+st+': chip not cut - scrollWidth '+(c&&c.sw)+' <= clientWidth '+(c&&c.cw),{c});
      L.say(!!c&&!!c.fr&&c.fr.w>0&&c.fr.right<=c.right+0.5&&c.right<=c.vw+0.5,'TC-PZ-CHIP '+geo+' '+st+': the fraction "'+(c&&c.fr&&c.fr.txt)+'" is painted inside the chip - ink right '+(c&&c.fr&&c.fr.right)+' <= chip right '+(c&&c.right)+' <= viewport '+(c&&c.vw)+' (header row '+(c&&c.h)+'px)',{c});
      // #550 AUD-L18 (P2): the audit measured '1 / 890 · ✓ solv…' cut (139 in 121) after a solve; at this state on the pre-fix t74 it read
      // '1 / 890 · ✓ solved' at 129 in 129, so the cut did not reproduce here - the word, which the green verdict already says, is what goes
      /* RE-KEYED [#555 B2 seat 4, part (c)]: the old counter left the top row with the count; the rating that follows the tier is what carries the tick after a solve */
      if(st==='train-solved'&&!isSE(geo))L.say(!!c&&c.rating==='✓'&&c.sw<=c.cw+0.5,'TC-PZ-CHIP '+geo+' train-solved: AUD-L18 after a solve the rating after the tier carries the tick alone - the word the green verdict already says is gone - and the tier line is not cut ("'+(c&&c.rating)+'", scrollWidth '+(c&&c.sw)+' <= clientWidth '+(c&&c.cw)+')',c);
      await b.close();
    });
  }
  // TC-PZ-LBL [#548, item (134); jobs/a-file-label-under-a-highlight-falls-to-1-58-to-1-contrast-2026-10-04, Kunal's default
  // questions/B8-SMALL-DEFAULTS (3)]: THE BOARD'S LETTERS KEEP THEIR OWN CONTRAST ON HIGHLIGHTED SQUARES. Puzzle 1's Show
  // highlights e1 (a rank-1 square, so it carries the 'e' file label). Every file and rank label is found BY STRUCTURE (a
  // one-character absolutely placed span inside the board), never by the hook #548 adds (#432), and its PAINTED contrast is read
  // off a screenshot of its own box: background = the commonest pixel, ink = the pixel farthest from it in luminance. The job
  // measured 1.58:1 under a highlight and 3.37:1 as the plain baseline; the assertion is that no label falls under 3.0 in either
  // state, and the denominator (labels read, and at least one of them on a highlighted square) is its own line.
  // MEASURED at #548: main c7f6a1228e43 reads the 'e' label on the highlighted e1 at 1.98:1 at 375x730 (red here) and the fix
  // reads 4.24:1; at 320x568 the same scan reads 10.59 on main (the letter's box there also takes in piece ink), so 320x568 is
  // not a discriminating arm and is kept only as a second reading.
  for(const geo of ['kunal730','se']){
    for(const st of ['train-show'])ST.play('TC-PZ-LBL '+geo,async()=>{   // train-hint highlights no labelled square on puzzle 1 (measured: 0 of 16 at both geometries), so only Show is a real input
      const b=await L.launch({geo:L.geoKey(geo),name:'pz-lbl-'+geo+'-'+st});await b.open();let ok=true;
      try{await Z.states[st](b);await b.settle(500);}catch(e){ok=false;}
      const labs=ok?await b.page.evaluate(()=>{const gr=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,b)=>b.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];if(!gr)return [];
        const _over=[...document.querySelectorAll('body *')].filter(e=>{if(gr.contains(e)||e.contains(gr))return false;const cs=getComputedStyle(e);if(cs.position!=='fixed'||cs.display==='none'||cs.visibility==='hidden'||+cs.opacity<0.05)return false;const bg=cs.backgroundColor;return bg&&bg!=='rgba(0, 0, 0, 0)';}).map(e=>{const q=e.getBoundingClientRect();return {l:q.left,r:q.right,t:q.top,b:q.bottom};}).filter(q=>q.r>q.l&&q.b>q.t);
        return [...gr.querySelectorAll('span')].filter(x=>getComputedStyle(x).position==='absolute'&&/^[a-h1-8]$/.test((x.textContent||'').trim())).map(x=>{const r=x.getBoundingClientRect();const sqd=x.parentElement;const _sw=sqd.getBoundingClientRect().width;const hl=[...sqd.children].some(c=>{if(c===x||c.tagName!=='DIV')return false;const cs=getComputedStyle(c);return cs.position==='absolute'&&cs.backgroundColor!=='rgba(0, 0, 0, 0)'&&c.getBoundingClientRect().width>=_sw*0.9;});const cov=_over.some(o=>o.l<r.right&&o.r>r.left&&o.t<r.bottom&&o.b>r.top);return {t:(x.textContent||'').trim(),x:r.left,y:r.top,w:r.width,h:r.height,hl,cov};});}):[];
      const out=[];
      for(const l of labs){const buf=await b.page.screenshot({clip:{x:Math.max(0,l.x),y:Math.max(0,l.y),width:Math.max(1,l.w),height:Math.max(1,l.h)}});
        const cr=await b.page.evaluate(async(b64)=>{const im=new Image();im.src='data:image/png;base64,'+b64;await im.decode();const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const g=c.getContext('2d');g.drawImage(im,0,0);const d=g.getImageData(0,0,c.width,c.height).data;
          const lum=(r,gg,bb)=>{const f=v=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4);};return 0.2126*f(r)+0.7152*f(gg)+0.0722*f(bb);};
          const cnt=new Map();for(let i=0;i<d.length;i+=4){const k=d[i]+','+d[i+1]+','+d[i+2];cnt.set(k,(cnt.get(k)||0)+1);}
          const bg=[...cnt.entries()].sort((a,b)=>b[1]-a[1])[0][0].split(',').map(Number);const Lb=lum(...bg);let Lt=Lb;
          for(let i=0;i<d.length;i+=4){const L2=lum(d[i],d[i+1],d[i+2]);if(Math.abs(L2-Lb)>Math.abs(Lt-Lb))Lt=L2;}
          return Math.round(((Math.max(Lb,Lt)+0.05)/(Math.min(Lb,Lt)+0.05))*100)/100;},buf.toString('base64'));
        out.push({t:l.t,hl:l.hl,cr,cov:l.cov});}
      const tag=geo+' '+st;
      L.say(ok&&out.length>=15&&out.some(o=>o.hl),tag+': TC-PZ-LBL DENOMINATOR the puzzle state was reached, '+out.length+' board labels were read off the screen, and '+out.filter(o=>o.hl).length+' of them sit on a highlighted square',{n:out.length,onHighlight:out.filter(o=>o.hl)});
      // #550 a42 (1603f06): on a short upright phone Show's note is an overlay over the top of the board, so a label UNDER it is not
      // painted at all - its screenshot reads the overlay, not the board. A covered label is found by hit test (its box intersects a painted position:fixed element that is neither
      // inside nor around the board grid - a hit test cannot see the note, which is pointer-events:none; measured at #550: the '7' at 320x568 is HALF under Show's note, 2.57:1 - structure, not a42's hook), counted, and kept out of the contrast floor.
      const covered=out.filter(o=>o.cov);if(covered.length)L.note(tag+': TC-PZ-LBL '+covered.length+' label(s) sit under something drawn over the board and are not read for contrast: '+covered.map(o=>o.t+'@'+o.cr).join(' '));
      const low=out.filter(o=>o.cr<3.0&&!o.cov);
      L.say(covered.length<=4,tag+': TC-PZ-LBL at most 4 of the '+out.length+' labels are excused as covered ('+covered.length+') - the excusal cannot empty the floor',covered.map(o=>o.t));
      L.say(out.length>0&&low.length===0,tag+': TC-PZ-LBL no board label is painted under 3.0:1 against what is behind it - a highlight cannot take a letter down to the 1.58:1 the job measured (lowest '+Math.min(...out.map(o=>o.cr))+')',{low,onHighlight:out.filter(o=>o.hl)});
      L.say(b.errs.length===0,tag+': TC-PZ-LBL no console errors',{errs:b.errs.slice(0,2)});
      await b.close();
    });
  }
  // TC-PZ-LAND [#548, item (161); jobs/landscape-puzzle-prev-next-unnamed-and-under-the-tab-bar-2026-11-03]: IN LANDSCAPE THE PUZZLE
  // PREV/NEXT PAIR HAS THE SAME ACCESSIBLE NAMES AS IN PORTRAIT. Found by their visible text ('‹ Prev', 'Next ›'), then their
  // aria-label read; on main the landscape pair carried none, so the puzzles driver's tapAria states failed there.
  for(const g of [{w:730,h:375,safe:''},{w:844,h:390,safe:''}])ST.play('TC-PZ-LAND '+g.w+'x'+g.h,async()=>{
    const b=await L.launch({geo:L.geoKey(g),name:'pz-land-'+g.w});await b.open();let ok=true;
    try{await Z.states['train'](b);await b.settle(400);}catch(e){ok=false;}
    /* RE-KEYED [#554 B4b; item 59, his q1 pick A (30 Nov): a phone held sideways takes the upright row's icons, so the pair no longer paints
       '‹ Prev' / 'Next ›']: the pair is found by WHAT IT DRAWS - card 70's item symbol, the hollow triangle with a bar at its outer end,
       its direction read from which side the bar is on - never by the name under test. Visible buttons only. */
    const r=await b.page.evaluate(()=>{const navOf=(x)=>{const sv=x.querySelector('svg');if(!sv)return null;const pg=sv.querySelector('polygon'),rc=sv.querySelector('rect');if(!pg||!rc)return null;const cs=getComputedStyle(pg);if(!(cs.fill==='none'||/rgba\(0, 0, 0, 0\)/.test(cs.fill)))return null;const pb=pg.getBBox(),rb=rc.getBBox();return (rb.x+rb.width/2)<(pb.x+pb.width/2)?'left':'right';};const bs=[...document.querySelectorAll('button')].filter(x=>{const q=x.getBoundingClientRect();return q.width>0&&q.height>0;});const f=(d)=>bs.filter(x=>navOf(x)===d);
      return {prev:f('left').map(x=>x.getAttribute('aria-label')),next:f('right').map(x=>x.getAttribute('aria-label'))};});
    L.say(ok&&r.prev.length===1&&r.next.length===1,g.w+'x'+g.h+': TC-PZ-LAND PRECONDITION the landscape puzzle screen shows one previous-item and one next-item triangle (hollow, with a bar)',r);
    L.say(r.prev[0]==='Previous puzzle'&&r.next[0]==='Next puzzle',g.w+'x'+g.h+': TC-PZ-LAND the landscape pair is named "Previous puzzle" / "Next puzzle", as in portrait',r);
    // TC-PZ-LAND2 [#549, item (25); same job]: THE '▾ More below' CHIP SITS AT THE BOTTOM OF THE RAIL, NOT THE TOP, AND TAPPING IT
    // BRINGS THE PAIR ON SCREEN. The pair starts below the rail's fold here (the rail clips at 296.5, the pair at 329.5 at 730x375),
    // so the chip is the only thing at rest saying the pane moves. On HEAD before #549 the chip's wrapper had flex order 0 against the
    // puzzle children's 1 and 3, so it painted at the TOP (30-55) pointing down at the board's top rank.
    /* #550 answer a8 (Kunal, Option A of docs/mockup-q8-sideways-2026-11-11): THE PROBLEM THE CHIP POINTED AT IS GONE. The tabs became a rail on
       the right and the board took the height, so the puzzle panel FITS - nothing is below its fold, there is no 'More below' chip to show,
       and Prev and Next are on screen at rest. The four TC-PZ-LAND2 lines now assert that, on the same states; the chip's own position
       (its #549 subject) can no longer arise here and is not asserted. */
    const rc=await b.page.evaluate(()=>{const navOf=(x)=>{const sv=x.querySelector('svg');if(!sv)return null;const pg=sv.querySelector('polygon'),rc=sv.querySelector('rect');if(!pg||!rc)return null;const cs=getComputedStyle(pg);if(!(cs.fill==='none'||/rgba\(0, 0, 0, 0\)/.test(cs.fill)))return null;const pb=pg.getBBox(),rb=rc.getBBox();return (rb.x+rb.width/2)<(pb.x+pb.width/2)?'left':'right';};const m=document.querySelector('[data-ct="rail-more"]');const vis=x=>{const r=x.getBoundingClientRect();return r.width>0&&r.height>0;};const f=(re)=>[...document.querySelectorAll('button')].find(x=>vis(x)&&(re.test((x.innerText||'').trim())||re.test((x.getAttribute('aria-label')||'').trim())));
      const nb=(d)=>[...document.querySelectorAll('button')].find(x=>vis(x)&&navOf(x)===d);const prev=nb('left'),next=nb('right');let sc=prev&&prev.parentElement;while(sc&&!/auto|scroll/.test(getComputedStyle(sc).overflowY))sc=sc.parentElement;
      const R=sc?sc.getBoundingClientRect():null;const self=(e)=>{if(!e)return null;const r=e.getBoundingClientRect();const h=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return {y:[r.top,r.bottom],self:!!h&&(h===e||e.contains(h)),inView:r.top>=0&&r.bottom<=innerHeight+0.5&&(!R||r.bottom<=R.bottom+0.5)};};
      const sh=f(/^(👁 )?Show( move)?$/);   /* the icon row's Show has no words; its name, as the row's other gates read it */let show=null;
      if(sh){const s=sh.getBoundingClientRect();const hc=document.elementFromPoint(s.left+s.width/2,s.top+s.height/2);let n=0,ok=0;
        for(let x=s.left+1;x<s.right-1;x+=4)for(let y=s.top+1;y<s.bottom-1;y+=4){n++;const h=document.elementFromPoint(x,y);if(h&&(h===sh||sh.contains(h)))ok++;}
        show={rect:[s.left,s.right,s.top,s.bottom],centreSelf:!!hc&&(hc===sh||sh.contains(hc)),n,ok};}
      const chipVis=!!m&&m.getBoundingClientRect().height>0;
      return {chip:chipVis,prev:self(prev),next:self(next),scroll:sc?sc.scrollHeight-sc.clientHeight:null,show};});
    L.say(!!(rc.prev&&rc.next&&rc.scroll!=null),g.w+'x'+g.h+': TC-PZ-LAND2 PRECONDITION the puzzle panel and its ‹ Prev / Next › pair are found',rc);
    L.say(!rc.chip&&rc.scroll!=null&&rc.scroll<=1,g.w+'x'+g.h+': TC-PZ-LAND2 nothing is below the panel\'s fold and no More-below chip is shown (#550 a8: the tabs went to a right rail, so the panel fits; scroll '+rc.scroll+')',rc);
    L.say(!!(rc.show&&rc.show.n>=20&&rc.show.centreSelf&&rc.show.ok>=0.95*rc.show.n),g.w+'x'+g.h+': TC-PZ-LAND2 at rest nothing covers Show move: its centre and >= 95% of its sample points hit-test to it',rc.show);
    L.say(!!(rc.prev&&rc.prev.self&&rc.prev.inView&&rc.next&&rc.next.self&&rc.next.inView),g.w+'x'+g.h+': TC-PZ-LAND2 ‹ Prev and Next › are on screen AT REST, each hit-testing to itself at its centre (it took a tap on the chip before #550 a8)',{prev:rc.prev,next:rc.next});
    // CONTROL-RECORD: 9fb0aa5 2026-11-06 total=137 red=2 scope=full how=pre-fix bundle 9dca31cd3621 (rail-more wrapper without order:99, chip at the top of the puzzle rail); red: TC-PZ-LAND2 chip-position assertion at 730x375 and 844x390. Good trial b48b6d6b2582 reads 137 PASS 0 FAIL.
    await b.close();
  });
  // TC-PZ-RANKUP [#549, item (37); jobs/suite-never-asserts-after-a-success-2026-09-27 theFix (2) and (4)]: AFTER THE 10TH NOVICE
  // SOLVE (state 'rankup': PZ[9] with nine solves seeded) THE RANK-UP LAYER MAY COVER THE SCREEN, BUT IT MUST NOT MOVE THE BOARD, AND
  // ONCE IT IS DISMISSED NOTHING CELEBRATING MAY BE LEFT OVER THE VERDICT THAT SAYS WHAT I DID. The layer is found by WHAT IT SAYS
  // ('RANK UP!' inside a position:fixed ancestor), never only by the data-ct hook this build adds, so the hook check is its own line
  // and a bundle without the hook still has its overlap and board assertions measured. train-solved's verdict hit test and board
  // pin are gate 57's G and A (TC-PZ-01); the card's no-timer rule is gate 57's TC-R82; this block is the rankup half of the job.
  const pzLayer=(b)=>b.page.evaluate(()=>{const leaf=[...document.querySelectorAll('div')].find(d=>(typeof __ctLeaf==='function'?__ctLeaf(d):d.children.length===0)&&/^RANK UP!$/.test((d.textContent||'').trim()));
    if(!leaf)return null;let e=leaf;while(e&&getComputedStyle(e).position!=='fixed')e=e.parentElement;if(!e)return {fixed:false};
    const r=e.getBoundingClientRect();return {fixed:true,ct:e.getAttribute('data-ct'),z:getComputedStyle(e).zIndex,cover:r.width>=innerWidth-1&&r.height>=innerHeight-1};});
  /* RE-KEYED [batch 18 LY26, his 'Yes, as drawn' on picture H]: the verdict is in the white bubble over the card: found by its colour and its mark, its first two lines hit-tested */
  const pzVerdictHit=(b)=>b.page.evaluate(()=>{const bub=[...document.querySelectorAll('[role=dialog]')].find(e=>e.getBoundingClientRect().height>1&&getComputedStyle(e).backgroundColor==='rgb(245, 243, 238)'&&/^\u{1F389}/u.test((e.textContent||'').trim()));if(!bub)return {found:false};
    const rs=[];const w=document.createTreeWalker(bub,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())){if(!/\S/.test(n.data))continue;const rg=document.createRange();rg.selectNodeContents(n);for(const r of rg.getClientRects())if(r.width>2&&r.height>2&&!rs.some(q=>Math.abs(q.top-r.top)<8))rs.push(r);}
    const hits=rs.slice(0,2).map(r=>{const x=r.left+Math.min(8,r.width/2),y=r.top+r.height/2;const h=document.elementFromPoint(x,y);return {x:Math.round(x),y:Math.round(y),self:!!h&&bub.contains(h),got:h?(h.getAttribute('data-ct')||h.tagName):null};});
    return {found:true,news:/⬆ Rank up/.test(bub.textContent||''),hits};});
  for(const geo of ['kunal761','kunal730','se'])ST.play('TC-PZ-RANKUP '+geo,async()=>{
    const b=await L.launch({geo:L.geoKey(geo),name:'pz-rankup-'+geo,store:{}});await b.open();let ok=true,m0=null,m1=null,lay=null,m2=null,vh=null,gone=null;
    try{await Z.seedSolved(b,Z.FIRST9);await Z.startTraining(b);await b.settle(500);m0=await b.metrics();
      await Z.tenth(b);   /* RE-KEYED batch 18 PZ24: the first puzzle left is the ladder, one move; it was PZ[9], g9 */
      m1=await b.metrics();lay=await pzLayer(b);
      if(lay&&lay.fixed){await Z.tapBtn(b,Z.RANK_STAY,800);}
      await b.settle(600);m2=await b.metrics();gone=await pzLayer(b);vh=await pzVerdictHit(b);
    }catch(e){ok=false;L.note(geo+': TC-PZ-RANKUP drive threw: '+String(e.message).slice(0,120));}
    L.say(ok&&!!m0&&!!m0.board&&!!lay&&lay.fixed&&lay.cover,geo+': TC-PZ-RANKUP PRECONDITION the unsolved card was measured and the 10th solve raised the full-screen RANK UP layer',{board0:m0&&m0.board,lay});
    L.say(!!lay&&lay.ct==='pz-celebrate',geo+': TC-PZ-RANKUP the rank-up layer carries data-ct="pz-celebrate", so a gate can name it',lay);
    const same=(a,c)=>!!a&&!!c&&!!a.board&&!!c.board&&Math.abs(a.board.top-c.board.top)<0.6&&Math.abs(a.board.left-c.board.left)<0.6&&Math.abs(a.board.w-c.board.w)<0.6;
    L.say(same(m0,m1),geo+': TC-PZ-RANKUP the board under the rank-up layer has the unsolved card\'s rect (top, left, width) - celebrating does not move it',{before:m0&&m0.board,under:m1&&m1.board});
    L.say(ok&&gone===null&&same(m0,m2),geo+': TC-PZ-RANKUP after Continue the layer is gone and the board is still where the unsolved card had it',{after:m2&&m2.board,layerAfter:gone});
    L.say(!!vh&&vh.found&&vh.news&&vh.hits.length>0&&vh.hits.every(h=>h.self),geo+': TC-PZ-RANKUP the verdict carrying the rank-up news is on top at its first lines - nothing that celebrated is left over the text that says what I did',vh);
    const bad=b.errs.filter(e=>!/RuntimeError: unreachable/.test(e));
    L.say(bad.length===0,geo+': TC-PZ-RANKUP no app error beyond the allowed engine trap',bad.slice(0,2));
    await b.close();
  });
  // TC-PZ-SOLVED39 [#550 item (23); jobs/suite-never-asserts-after-a-success-2026-09-27 theFix (2), the half batch 9's checker found left to
  // gate 57]: THE ORDINARY SOLVE IN THIS GATE TOO. After the first training puzzle is solved (state 'train-solved'), the board keeps the
  // unsolved card's rect and the verdict is on top at its first lines - the same two readings as TC-PZ-RANKUP, on the common success.
  const pzSolvedHit=pzVerdictHit;   /* the same reading of the bubble's first lines */
  for(const geo of ['kunal761','se'])ST.play('TC-PZ-SOLVED39 '+geo,async()=>{
    const b=await L.launch({geo:L.geoKey(geo),name:'pz-solved39-'+geo,store:{}});await b.open();let ok=true,m0=null,m1=null,vh=null;
    try{await Z.states['train-step1'](b);await b.settle(400);m0=await b.metrics();await b.move('e8','f8',0);await Z.waitMsg(b,/^🎉/,3000);await b.settle(1600);m1=await b.metrics();vh=await pzSolvedHit(b);}
    catch(e){ok=false;L.note(geo+': TC-PZ-SOLVED39 drive threw: '+String(e.message).slice(0,120));}
    L.say(ok&&!!m0&&!!m0.board&&!!vh&&vh.found,geo+': TC-PZ-SOLVED39 PRECONDITION the first training puzzle was measured before its last move and solved (a verdict starting with the party mark)',{board0:m0&&m0.board,vh});
    const same=(a,c)=>!!a&&!!c&&!!a.board&&!!c.board&&Math.abs(a.board.top-c.board.top)<0.6&&Math.abs(a.board.left-c.board.left)<0.6&&Math.abs(a.board.w-c.board.w)<0.6;
    L.say(same(m0,m1),geo+': TC-PZ-SOLVED39 the board after the solve keeps the rect it had before it (top, left, width)',{before:m0&&m0.board,after:m1&&m1.board});
    L.say(!!vh&&vh.found&&vh.hits.length>0&&vh.hits.every(h=>h.self),geo+': TC-PZ-SOLVED39 the verdict is on top at its first lines - nothing celebrating is left over it',vh);
    await b.close();
  });
  // TC-PZ-NOJUMP [#554 seat B4; RE-KEYED to the lead's ruling on gate 222: f2's count-row move is reverted (Kunal's card 133 pick A lands
  // #554 without the top-row move, batch 16's first job), and the before-paint stack measure stays]:
  // FROM THE FIRST ANIMATION FRAME AFTER THE PUZZLE OPENS, AND ON EVERY FRAME FOR ONE SECOND, THE BOARD'S WIDTH NEVER CHANGES - at kunal761
  // (the count row, board 375) and at 427x757 (320x568 at 75%: the count row is drawn under the buttons, as on f4cfdbf8, and the board is
  // height-limited by it - the known cost his pick accepts until batch 16, pinned for gate 178). The board is sized from the stack
  // measurement, so a build that measured after paint draws the first frame from a stale stack (0 on opening) and the board shrinks in front
  // of the player a frame later - 427 -> 395 at 427x757, measured on f4cfdbf8. The board is the widest 8-column grid; its width is read in a requestAnimationFrame loop started the moment Start training is
  // tapped. And THE SCREEN SETTLES: the board's and the two puzzle stacks' mutations are counted per frame, and none may fall in the last
  // half second - a count that keeps climbing means the rule and the measurement feed each other. The count form and width are printed.
  for(const [gk,vs] of [['kunal761',null],['se',{width:427,height:757}]])alone.push(async()=>{
    const b=await L.launch(L.geoOpts({geo:gk,name:'pz-nojump-'+gk}));await b.open();if(vs){await b.page.setViewportSize(vs);await b.settle(600);}
    let ok=true,r=null;
    try{await b.home();await b.tile('Puzzles');await b.settle(500);
      await b.page.evaluate(()=>{window.__nj=[];window.__njMut=[];const T0=performance.now();
        const bw=()=>{const g=[...document.querySelectorAll('div')].filter(d=>(d.getAttribute('style')||'').indexOf('repeat(8')>=0&&d.getBoundingClientRect().width>0).sort((a,b)=>b.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];return g?+g.getBoundingClientRect().width.toFixed(2):null;};
        const mo=new MutationObserver(ms=>{const t=performance.now()-T0;for(const m of ms){const e=m.target.nodeType===1?m.target:m.target.parentElement;if(e&&e.closest&&e.closest('[data-ct="pz-top"],[data-ct="pz-bottom"]'))window.__njMut.push(t);else if(e&&(e.getAttribute&&(e.getAttribute('style')||'').indexOf('repeat(8')>=0))window.__njMut.push(t);}});
        mo.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['style']});
        /* QA12 (batch 17, B6; jobs/an-assertion-keyed-to-a-selector-its-own-build-adds-cannot-control-2026-09-29): "NO count row under the buttons"
           read the hook ONLY (pz-count-row) and no line here asserts that hook present, so a build that renamed it and drew the row passed. The row
           is now also found by its WORDS: a visible "Puzzle N of M" whose top is below the board's top is the count drawn under the board. */
        const cBelow=()=>{const g=[...document.querySelectorAll('div')].filter(d=>(d.getAttribute('style')||'').indexOf('repeat(8')>=0&&d.getBoundingClientRect().width>0).sort((a,b)=>b.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];if(!g)return false;const bt=g.getBoundingClientRect().top;
          return [...document.querySelectorAll('span,div')].some(e=>e.childElementCount===0&&/^Puzzle \d+ of \d+$/.test((e.textContent||'').trim())&&(r=>r.width>0&&r.height>0&&r.top>bt)(e.getBoundingClientRect()));};
        const loop=()=>{const t=performance.now()-T0;const w=bw();if(w!=null)window.__nj.push([Math.round(t),w,!!document.querySelector('[data-ct="pz-count-row"]')||cBelow()]);if(t<3000)requestAnimationFrame(loop);};requestAnimationFrame(loop);});
      await Z.tapBtn(b,/^(Start training|Solve the next puzzle)$/,0);await b.page.waitForTimeout(3400);
      r=await b.page.evaluate(()=>{const f=window.__nj||[];const i0=f.findIndex(x=>x[1]>=150);const fs=i0<0?[]:f.filter(x=>x[0]>=f[i0][0]&&x[0]<=f[i0][0]+1000);
        const tEnd=fs.length?fs[fs.length-1][0]:0;const late=(window.__njMut||[]).filter(t=>t>tEnd-500&&t<=tEnd).length;
        const ser=[];for(const x of fs){const l=ser[ser.length-1];if(l&&l[1]===x[1])l[2]++;else ser.push([x[0]-fs[0][0],x[1],1]);}
        return {frames:fs.length,widths:[...new Set(fs.map(x=>x[1]))],rows:[...new Set(fs.map(x=>x[2]))],late,mut:(window.__njMut||[]).length,series:ser.map(x=>x[0]+'ms '+x[1]+' x'+x[2]).join(' -> '),wFirst:fs.length?fs[0][1]:null,wLast:fs.length?fs[fs.length-1][1]:null};});
    }catch(e){ok=false;L.note('TC-PZ-NOJUMP '+gk+': '+String(e).slice(0,140));}
    L.say(ok&&!!r&&r.frames>=20,'TC-PZ-NOJUMP '+gk+' PRECONDITION the board was read on '+(r&&r.frames)+' animation frames over the first second after the puzzle opened',r);
    /* RE-PINNED [#554 seat B4, the lead's ruling on the kunal761 residual]: the line asserts what the before-paint measure owns - no width
       change LARGER THAN THE STACK MEASUREMENT'S OWN 2px RESOLUTION, from the first frame through one second. The 2 is not a new threshold: it
       is the margin the stack measure documents, setPzStackH(x=>Math.abs(x-h)>2?h:x) (chess.jsx:11496 at this writing). A build that measures
       the stack after paint moves the board by the row's cost (427 -> 395 at 427x757, 32px) and goes red here. The 2px change at kunal761 is
       a separate, pre-existing residual of the fit loop's rAF trim (the over<-24 growth branch, chess.jsx:8135 at this writing, clamped at
       sqTrimFloorRef = min(heightCap,hardCap)-widthCap = 373-375 = -2): it is printed below as a NOTE, never a PASS. */
    const NJ_RES=2;const span=r&&r.widths.length?Math.max(...r.widths)-Math.min(...r.widths):null;
    L.say(!!r&&r.frames>0&&span!==null&&span<=NJ_RES+0.005,'TC-PZ-NOJUMP '+gk+' the board\'s width never moves by more than the stack measurement\'s 2px resolution from the first frame on (span '+(span===null?'-':span.toFixed(2))+'; '+(r?r.widths.join(' -> '):'-')+'; count row '+(r?r.rows.join('/'):'-')+')',r);
    if(!vs)L.note('TC-PZ-NOJUMP '+gk+' SERIES (NOTE, not a PASS): '+(r?r.series:'-')+(span>0?' - pre-existing 2px fit-loop '+(r.wLast>r.wFirst?'growth':'dip and recovery (not the filed growth: the board starts at its width and comes back to it)')+' one frame after paint, present on head4 (f4cfdbf8); the fit loop\'s rAF trim (its over<-24 growth branch); filed for batch 16':' - no change this run'));
    {const wEnd=r&&r.wLast!=null?r.wLast:0;
     /* kunal761: the board ends the second at the full width with the row drawn (it costs nothing there). 427x757: the row is drawn on every
        frame (never added or taken away), and the board ends at the width it had on the FIRST frame - its height-limited size is the known
        cost pinned in gates/fixtures/177-layout-pins.json, so this line does not ask it to fill the width. */
     /* RE-KEYED [#555 B2 seat 4, part (c) of jobs/lessons-the-moves-on-one-line-and-the-icon-row-under-them-as-in-game-review-2026-11-18, his q17 with q13 A]: the count is in the top row on every upright phone now and no count row is drawn under the buttons; WAS: the row drawn on every frame */
     /* RE-KEYED batch 18 LY24 (jobs/one-header-pattern-on-every-screen-take-2-2026-12-20, his A2): on these tall phones the count row is under the
        buttons again, by design, so the line holds it there on EVERY frame (it never comes or goes, so it moves nothing) - as before #555 B2 seat 4 */
     if(!vs)L.say(!!r&&span!==null&&span<=NJ_RES+0.005&&wEnd>=375-0.5&&r.rows.length===1&&r.rows[0]===true,'TC-PZ-NOJUMP '+gk+' the board ends the second at the full width (375) with the count row under the buttons on every frame (batch 18 LY24): '+(r?r.widths.join('/')+', row '+r.rows.join('/'):'-'),r);
     else L.say(!!r&&span!==null&&span<=NJ_RES+0.005&&Math.abs(wEnd-r.wFirst)<=NJ_RES+0.005&&r.rows.length===1&&r.rows[0]===true,'TC-PZ-NOJUMP '+gk+' 427x757 the count row under the buttons on every frame (batch 18 LY24) and the board ends the second at the width it had on the first ('+(r?r.wFirst+' -> '+r.wLast:'-')+'; row '+(r?r.rows.join('/'):'-')+')',r);}
    L.say(!!r&&r.late===0,'TC-PZ-NOJUMP '+gk+' the screen settles: no board or stack mutation in the last half of that second ('+(r&&r.late)+' late of '+(r&&r.mut)+')',r);
    L.say(b.errs.length===0,'TC-PZ-NOJUMP '+gk+' zero app errors',b.errs.slice(0,2));await b.close();}
  );
  await ST.all();
  for(const block of SHOWN?[]:alone)await block();   // TC-PZ-BURST and TC-PZ-NOJUMP: one browser on the machine, as before
},'PZ-STREAK');
// SELECTOR-OPENED: pz-celebrate reading=presence round 4: the layer is found by structure and this hook must be its name
// CONTROL-RECORD: e34f295 2026-11-13 total=229 red=20 scope=trial:fd8ef12dfdf0 how=#550 #432 sweep (lead): c39, pz-streak renamed AND the fill shown with any message (so it stays beside the wrong-move verdict) - the old gate passed 'the streak fill steps back out of the box for it' at kunal730 and 390 (211/16); the re-keyed line, which also counts the fill by its words and width, red at both (209/20), with the new PRECONDITION red where the hook is gone. NOT SHOWN ABLE TO FAIL BY THIS CONTROL: the no-hint line and the se a42 line, which use the same count but whose states this control leaves without a fill; on t183 d3fde42f0182 229/0
// CONTROL-RECORD: 1a6ab41 2026-11-14 total=233 red=4 scope=trial:c638b795f1ee how=#550 helper lessons HEX-T-06: the tip before the second-wrong-move reason - TC-R86c red at all four geometries (the second line read 'isn't it either'); on 971a642f4b4b 233/0
// CONTROL-RECORD: 288418b7 2026-12-03 total=249 red=2 scope=trial:e788a34c4995 how=#554 seat B4 TC-PZ-NOJUMP (the lead's ruling): f2's tree with the stack measure as a plain useEffect (measured after paint) - the se (427x757, 320x568 @75) cell red on both lines, 427.03 -> 395.03 for one frame (span 32, the row's cost); kunal761's 2px late-build dip (375.03 -> 373.03 -> 375.03) NO LONGER reddens, it is inside the stack measure's 2px resolution and is printed as the SERIES note; fix3 (df1f251cdd46, = 3cdd81a9's chess.jsx) 249/0
// CONTROL-RECORD: 288418b7 2026-12-03 total=249 red=2 scope=trial:e41690824d3a how=#554 seat B4 TC-PZ-NOJUMP: head f4cfdbf8 (no f2) - the se cell red on both lines, 427.03 -> 395.03 from the second frame on (the count row costs 32 there); kunal761 green with its 2px dip as the NOTE (375.03 x1 -> 373.03 x1 -> 375.03 x59)
// CONTROL-RECORD: 93eed090 2026-12-03 total=249 red=2 scope=trial:e41690824d3a how=#554 seat B4 TC-PZ-NOJUMP re-keyed to the restored count row (f2's move reverted): head f4cfdbf8, the stack measured in a plain effect - the se (427x757) cell red on both lines, 427.03 -> 395.03 from the second frame; the reverted tree (trial:10ac9fe340c3) 249/0, 419.03 on all 61 frames there
// CONTROL-RECORD: 93eed090 2026-12-03 total=249 red=2 scope=trial:fcf0f81b4010 how=#554 seat B4 TC-PZ-NOJUMP: the reverted tree with only the stack measure put back to a plain useEffect - the se cell red on both lines, 427.03 -> 395.03; kunal761 green with its 2px NOTE
// CONTROL-RECORD: 677503bd 2026-12-09 total=249 red=5 scope=trial:7f94a964327a how=#555 B2 seat 4, the part (c) re-key, THE TREE BEFORE (a4f2898a's chess.jsx: the count row under the buttons on a tall phone, the rating in the old counter): TC-PZ-NOJUMP red at kunal761 and 427x757 (the row drawn), AUD-L18 red at kunal761, kunal730 and 390 (no rating after the tier); the change (trial 063351072c99) 249/0
// SELECTOR-OPENED: pz-streak control=e34f295 the three absence lines also count the fill by its words and width; c39 renamed the hook and kept the fill beside the verdict, the wrong-move line red (the other two lines not reached by that control, see its record)
// CONTROL-RECORD: 471dc738 2026-12-14 total=249 red=2 scope=trial:d27a163eb528 how=QA12 (batch 17, B6), the hook renamed AND the defect planted: pz-count-row renamed (pz-count-rox) and the count row drawn under the board on every phone (its pzRail&&vp.h<500 condition made true) - both TC-PZ-NOJUMP NO-count-row lines red (kunal761 and 427x757) on the count's words; the real tree 249/0 on trial c43eebae6bcb
// SELECTOR-OPENED: pz-count-row control=471dc738 QA12: the row is also found by its words (a visible Puzzle N of M below the board's top); the recorded control renamed the hook and drew the row, and both NO-count-row lines went red
