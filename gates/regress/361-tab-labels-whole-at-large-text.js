'use strict';
// GEOMETRY [batch 17 B4, QA9; jobs/harness-names-three-of-seven-geometries-2026-09-27]: his phone (kunal761) only, at very large text (the text scaler): the tab labels' fit is a text-size question asked on his phone.
// THE ENGINE BRANCH, STATED: every launch passes ct_pool '3'; nothing here reads the engine - only the tab bar's labels on Discover.
// gates/regress/361-tab-labels-whole-at-large-text.js (placeholder number; the lead numbers it) - AT VERY LARGE TEXT THE TAB LABELS STOP AT 16
// POINTS AND SHOW WHOLE WORDS; AT NORMAL TEXT NOTHING CHANGES. TC-R555tl1..tl4.
// WHY [#555 B2, item 1 of jobs/antagonist-b-554-p2-set-larger-text-landscape-insets-taps-and-the-result-badge-2026-12-08; his q32 B, 12:08pm EST
// Thu 10 Dec 2026]: at 175% and 200% text the five labels (Home, Discover, Puzzles, Review, Play) grew past their tabs and were cut with an
// ellipsis. They now stop growing at 16, the size where all five fit whole on his 375-wide phone (chess.jsx _tabLabelFit: a label whose text
// reads over 16 is zoomed down to 16).
// THE INPUT IS gates/drive/textscale.js, NOT iOS Larger Text: this Chromium ignores -webkit-text-size-adjust, so no rig here renders his phone's
// own setting. textscale multiplies every text-owning element's font-size by S from the first paint, which is the closest honest input; whether
// his phone's Larger Text reaches the label the same way is his phone check, and this gate cannot say.
// WHAT IT READS: the bundle under test (CT_APP) at kunal761, on Discover (Home draws no tab bar), at S = 1 (normal), 1.75 and 2; and (batch 17 LY5, antagonist A
// #555: 'Discover' ran 65 in 61 at x1.25 and 103 in 92 at x2 on a 320 phone, which this gate did not read) at 320x568 (se) at S = 1, 1.25 and 2.
//  TC-R555tl5 at 320x568 and S>1 each label is drawn between 12 and 16 - a word wider than its tab zoomed down to fit (tl3 reads it whole).
//  TC-R555tl1 DENOMINATOR the tab bar shows five labels and the input moved the quantity: at S>1 the label's own text size reads 12 x S.
//  TC-R555tl2 at S 1.75 and 2 each label is drawn at 16 (15.5 to 16.05: stopped at 16, not shrunk further).
//  TC-R555tl3 at every S each label is whole - its text not wider than its box (no ellipsis) - and inside its tab.
//  TC-R555tl4 at S 1 the labels are drawn at 12, unzoomed: normal text unchanged.
// CONTROL-RECORD: c54ab4ee 2026-12-10 total=13 red=4 scope=trial:3b847e668ab5 how=(run at b8774e6c) #555 B2, the tree before (0cc97027's chess.jsx): the labels grow to 21 and 24 and Discover, Puzzles and Review are cut (90/72 at x1.75) - TC-R555tl2 and tl3 red at x1.75 and x2; x1 green. The tree at b8774e6c (trial 9862c64800d8) reads 13 pass, 0 fail
// CONTROL-RECORD: 2a525346 2026-12-15 total=25 red=3 scope=trial:292011995a53 how=batch 17 LY5 part 2, THE SUBJECT REMOVED: the #556 bundle before the change (app.js) - at 320x568 x1.25 TC-R555tl5 red (every label 15, unzoomed) and TC-R555tl3 red (Discover 65 in 61); at x2 TC-R555tl3 red (Discover 103 in 92); every kunal761 line green. Trial fc4f9c42e11b: 25 pass, 0 fail
const L=require('../lib');const TS=require('../drive/textscale');
const READ=()=>{const bar=document.querySelector('[data-ct="tabbar"]');if(!bar)return null;
  const t=document.createElement('span');t.style.cssText='font-size:20px';t.style.zoom='0.5';document.body.appendChild(t);const zr=Math.abs(parseFloat(getComputedStyle(t).fontSize)-10)<0.5;t.remove();
  return [...bar.querySelectorAll('button')].map(btn=>{const s=[...btn.querySelectorAll('span')].find(x=>(x.innerText||'').trim().length>0);if(!s)return null;
    const z=parseFloat(s.style.zoom)||1;const fs=parseFloat(getComputedStyle(s).fontSize);const own=zr?fs/z:fs;const drawn=own*z;const sb=s.getBoundingClientRect(),bb=btn.getBoundingClientRect();
    return {lab:(s.innerText||'').trim(),own:+own.toFixed(2),drawn:+drawn.toFixed(2),zoom:z,whole:s.scrollWidth<=s.clientWidth+0.5,inside:sb.left>=bb.left-0.5&&sb.right<=bb.right+0.5,sw:s.scrollWidth,cw:s.clientWidth};}).filter(Boolean);};
L.run(async()=>{
  for(const [geo,S] of [['kunal761',1],['kunal761',1.75],['kunal761',2],['se',1],['se',1.25],['se',2]]){const T=geo+' x'+S+': ';const narrow=geo==='se';
    const b=await L.launch({geo,name:'g995-'+geo+'-'+S,store:{ct_pool:'3'}});if(S!==1)await TS.install(b,S);await b.open();try{await b.tile('Discover');}catch(e){L.note(T+'Discover tile: '+String(e).slice(0,80));}await b.settle(1500);
    const m=await b.page.evaluate(READ);
    if(!L.say(!!m&&m.length===5&&m.every(x=>Math.abs(x.own-12*S)<=0.3),T+'TC-R555tl1 DENOMINATOR five tab labels, each with its own text at 12 x '+S+' ('+(m?m.map(x=>x.lab+' '+x.own).join(', '):'no tab bar')+')',m)){await b.close();continue;}
    if(S>1&&narrow)L.say(m.every(x=>x.drawn>=12-0.05&&x.drawn<=16.05)&&m.some(x=>x.zoom<1),T+'TC-R555tl5 on a 320 phone each label is drawn between 12 and 16, a word too wide for its tab zoomed down to fit it, never under normal text ('+m.map(x=>x.lab+' '+x.drawn).join(', ')+')',m);
    else if(S>1)L.say(m.every(x=>x.drawn>=15.5&&x.drawn<=16.05),T+'TC-R555tl2 each label is drawn at 16 ('+m.map(x=>x.lab+' '+x.drawn).join(', ')+')',m);
    else L.say(m.every(x=>Math.abs(x.drawn-12)<=0.05&&x.zoom===1),T+'TC-R555tl4 normal text unchanged: each label drawn at 12, unzoomed ('+m.map(x=>x.lab+' '+x.drawn).join(', ')+')',m);
    L.say(m.every(x=>x.whole&&x.inside),T+'TC-R555tl3 each label is a whole word inside its tab, no ellipsis ('+m.map(x=>x.lab+' '+x.sw+'/'+x.cw).join(', ')+')',m.filter(x=>!x.whole||!x.inside));
    L.say(b.errs.filter(e=>!/RuntimeError: unreachable/.test(e)).length===0,T+'zero app errors',b.errs.slice(0,2));
    await b.close();
  }
},'361-tab-labels-whole-at-large-text');
