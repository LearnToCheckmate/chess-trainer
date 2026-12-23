'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: every launch here passes ct_pool 3 (the pooled Stockfish path) and shares one analysis of the
// reference game (drive/review shareAnalysis); the subject is the summary's layout, not which engine graded the game.
// gates/regress/392-upright-summary-coach-first.js - THE UPRIGHT REVIEW SUMMARY PUTS THE COACH'S TAKE FIRST, IN TWO LINES WITH A MORE TAP, ITS TWO
// BUTTONS JUST ABOVE SKILLS, AND SIX GRADE ROWS ON THE FIRST SCREEN. TC-R557su1..su7.
//
// WHY [#557 RV44, batch 18 B6; jobs/the-upright-review-summary-puts-the-coachs-take-first-2026-12-20]. His pick "Yes, as drawn" on picture D, Sat 19
// Dec: "Upright summary in the same order as sideways take 3: the coach's take first in 2 lines with a more tap; its two buttons move down to sit
// just above Skills. 6 grade rows show on the first screen instead of 4; every count stays a 44 point tap." (Measured before: 3 rows whole above
// the footer at 375x761 in this harness, the coach's take 165px tall with its buttons inside it.)
//
// WHAT IT READS: the bundle under test (CT_APP), the reference game (the Opera Game) imported and on its summary, at 375x761 (his phone, insets
// 51/31), 320x568 and 390x844. Found by what it is: the coach's take by its words, the grade rows by their labels, the two buttons by their words,
// Skills by its heading.
// WHAT IT ASSERTS, each line prefixed with its geometry:
//  TC-R557su1 DENOMINATOR the summary is up: the coach's take, 10 grade rows, the two coach buttons, the Skills panel, the footer.
//  TC-R557su2 the coach's take comes first: directly under the top row and above the players line, at most 50 tall, its words two lines at most.
//  TC-R557su3 the more tap: drawn 44 tall when the words run longer than two lines (they do for this game at every size here); tapped, the take
//             shows every line and reads 'less'; tapped again, two lines.
//  TC-R557su4 the first screen at 375x761: at least SIX grade rows lie whole above the footer (four before his pick; three in this harness).
//             At 320x568 and 390x844 the count is printed, and the first grade row must be whole above the footer.
//  TC-R557su5 the two buttons sit just above Skills: below the last grade row, above the Skills panel, the gap to Skills at most 24px, each 44 tall.
//  TC-R557su6 every count stays a 44 point tap (each grade row's two cells at least 44 tall).
//  and zero app errors.
// CT_G392_GEOS=kunal761,se,390 narrows a run (a subset is never the whole gate).
// CONTROLS: gates/pairs/jobs/the-upright-review-summary-puts-the-coachs-take-first-2026-12-20.json.
// CONTROL-RECORD: 5e2f8fc4 2026-12-21 total=22 red=11 scope=trial:d36913e26719 how=THE TREE BEFORE (5e2f8fc4's chess.jsx: the coach's take under the players line, four lines with its buttons inside it): su2, su3, su5 red at all three sizes, su4 at 375x761 (3 rows) and 320x568 (0 rows)
// CONTROL-RECORD: c4a073a8 2026-12-21 total=22 red=3 scope=trial:e0034b5bc42b how=pairs break coach-take-below-the-grades: su2 red at all three sizes
// CONTROL-RECORD: c4a073a8 2026-12-21 total=22 red=4 scope=trial:a17d224893bb how=pairs break buttons-back-in-the-coach-take: su5 red at all three sizes, su4 at 375x761
// CONTROL-RECORD: c4a073a8 2026-12-21 total=22 red=7 scope=trial:978dd1e5f84c how=pairs break coach-take-not-clamped: su2 and su3 at all three sizes, su4 at 375x761
const L=require('../lib');const R=require('../drive/review');
const GEOS=(process.env.CT_G392_GEOS||'kunal761,se,390').split(',');
const LBL={kunal761:'375x761',se:'320x568','390':'390x844'};
function read(){
  const R0=(e)=>{if(!e)return null;const q=e.getBoundingClientRect();if(q.width<1||q.height<1)return null;return {l:q.left,t:q.top,r:q.right,b:q.bottom,w:q.width,h:q.height};};
  const sum=document.querySelector('[data-ct="rev-summary"]');if(!sum)return {sum:false};
  const all=[...sum.querySelectorAll('*')];const leafTxt=(re)=>all.find(e=>e.children.length===0&&re.test((e.textContent||'').trim()));
  const lab=leafTxt(/^Coach.s take$/);let coach=lab;while(coach&&coach!==sum){const c=getComputedStyle(coach);if(parseFloat(c.borderTopWidth)>0&&c.borderTopStyle!=='none')break;coach=coach.parentElement;}if(coach===sum)coach=null;
  const txt=lab&&lab.parentElement;const ts=txt?getComputedStyle(txt):null;const lh=ts?parseFloat(ts.lineHeight)||19:19;const pad=ts?parseFloat(ts.paddingTop)+parseFloat(ts.paddingBottom):0;
  const more=coach?[...coach.querySelectorAll('button')].find(b=>/^(more|less)/.test((b.innerText||'').trim())):null;
  const GR=/^(Brilliant|Great|Best|Excellent|Good|Book|Inaccuracy|Miss|Mistake|Blunder)$/;
  const rows=[...sum.querySelectorAll('div')].filter(d=>getComputedStyle(d).display==='grid'&&d.querySelectorAll(':scope > button').length===2&&GR.test(((d.firstElementChild&&d.firstElementChild.textContent)||'').trim()));
  const btns=[...sum.querySelectorAll('button')];
  const train=btns.find(b=>/^Train this opening$/.test((b.innerText||'').trim())),sharpen=btns.find(b=>/^Sharpen with puzzles$/.test((b.innerText||'').trim()));
  const skH=leafTxt(/^Skills$/);let sk=skH;while(sk&&sk!==sum){const c=getComputedStyle(sk);if(parseFloat(c.borderTopWidth)>0&&c.borderTopStyle!=='none')break;sk=sk.parentElement;}if(sk===sum)sk=null;
  const foot=document.querySelector('[data-ct="rev-summary-foot"]');const top=document.querySelector('[data-ct="rev-summary-top"]');
  const players=all.filter(e=>/\S vs \S/.test(e.textContent||'')).sort((p,q)=>p.textContent.length-q.textContent.length||(p.contains(q)?1:-1))[0];   /* RE-KEYED batch 18 RV62: each name has a box of its own now, so the line is the smallest box that holds both names and the 'vs' (it was one leaf) */
  return {sum:true,vh:innerHeight,coach:R0(coach),txtH:txt?txt.clientHeight-pad:null,lh,over:txt?txt.scrollHeight>txt.clientHeight+1:null,more:R0(more),moreTxt:more?(more.innerText||'').trim():null,
    rows:rows.map(d=>({r:R0(d),cells:[...d.querySelectorAll(':scope > button')].map(R0)})),train:R0(train),sharpen:R0(sharpen),skills:R0(sk),foot:R0(foot),top:R0(top),players:R0(players)};
}
L.run(async()=>{
  R.shareAnalysis(true);
  for(const geo of GEOS){const P=(LBL[geo]||geo)+' ';
    const b=await L.launch(L.geoOpts({geo,name:'392-'+geo,store:{ct_pool:'3'}}));await b.open();
    let ok=true;try{await R.ensureReview(b,'opera');await b.settle(1200);}catch(e){ok=false;L.note(P+'review: '+String(e).slice(0,140));}
    const m=ok?await b.page.evaluate(read):{sum:false};
    const den=m.sum&&!!m.coach&&m.rows.length===10&&!!m.train&&!!m.sharpen&&!!m.skills&&!!m.foot;
    L.say(den,P+'TC-R557su1 DENOMINATOR the summary is up: the coach\'s take '+!!m.coach+', '+(m.rows?m.rows.length:0)+' grade rows, the two buttons '+!!m.train+'/'+!!m.sharpen+', Skills '+!!m.skills+', the footer '+!!m.foot,{});
    if(!den){L.say(b.errs.length===0,P+'zero app errors ('+b.errs.length+')',b.errs.slice(0,3));await b.close();continue;}
    L.say(m.coach.t>=m.top.b-0.5&&m.coach.t-m.top.b<=16&&!!m.players&&m.coach.b<=m.players.t+0.5&&m.coach.h<=50&&m.txtH<=2*m.lh+1,P+'TC-R557su2 the coach\'s take comes first: at '+Math.round(m.coach.t)+' under the top row ('+Math.round(m.top.b)+'), above the players line ('+(m.players?Math.round(m.players.t):'-')+'), '+Math.round(m.coach.h)+' tall, its words '+m.txtH+'px (two lines of '+m.lh+')',{coach:m.coach});
    {let o=null,c=null;if(m.more){try{await b.page.locator('[data-ct="rev-summary"] button',{hasText:/^more/}).first().click();await b.settle(400);o=await b.page.evaluate(read);await b.page.locator('[data-ct="rev-summary"] button',{hasText:/^less/}).first().click();await b.settle(400);c=await b.page.evaluate(read);}catch(e){L.note(P+'more: '+String(e).slice(0,100));}}
      L.say(m.over&&!!m.more&&m.more.h>=44-0.5&&!!o&&o.txtH>2*o.lh+1&&/^less/.test(o.moreTxt||'')&&!!c&&c.txtH<=2*c.lh+1&&/^more/.test(c.moreTxt||''),P+'TC-R557su3 the more tap: the words run longer '+m.over+', more drawn '+(m.more?Math.round(m.more.h):'-')+' tall; tapped, '+(o&&o.txtH)+'px reading "'+(o&&o.moreTxt)+'"; again, '+(c&&c.txtH)+'px',{});}
    const whole=m.rows.filter(x=>x.r.t>=0&&x.r.b<=m.foot.t+0.5).length;
    if(geo==='kunal761')L.say(whole>=6,P+'TC-R557su4 the first screen holds '+whole+' whole grade rows above the footer at '+Math.round(m.foot.t)+' (six or more; the sixth ends at '+(m.rows[5]?Math.round(m.rows[5].r.b):'-')+')',{whole,bottoms:m.rows.map(x=>Math.round(x.r.b))});
    else L.say(whole>=1&&m.rows[0].r.b<=m.foot.t+0.5,P+'TC-R557su4 the first grade row is whole above the footer ('+whole+' whole rows on the first screen here)',{whole});
    const last=m.rows[m.rows.length-1].r;const gap=m.skills.t-Math.max(m.train.b,m.sharpen.b);
    L.say(m.train.t>=last.b-0.5&&m.sharpen.t>=last.b-0.5&&gap>=-0.5&&gap<=24&&m.train.h>=44-0.5&&m.sharpen.h>=44-0.5,P+'TC-R557su5 the two buttons sit just above Skills: below the last grade row ('+Math.round(last.b)+'), at '+Math.round(m.train.t)+', '+Math.round(gap)+'px above Skills, '+Math.round(m.train.h)+'/'+Math.round(m.sharpen.h)+' tall',{gap});
    const small=m.rows.filter(x=>x.cells.some(c=>!c||c.h<44-0.5)).length;
    L.say(small===0,P+'TC-R557su6 every count stays a 44 point tap: '+(small?small+' rows with a cell under 44':'all 20 cells 44 tall or more'),{small});
    L.say(b.errs.length===0,P+'zero app errors ('+b.errs.length+')',b.errs.slice(0,3));
    await b.close();
  }
},'392-upright-summary-coach-first');
