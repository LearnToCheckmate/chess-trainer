'use strict';
// GEOMETRY [batch 17 B4, QA9; jobs/harness-names-three-of-seven-geometries-2026-09-27]: its assertions read the app's text colours (contrast), which the screen size does not change, so his phone (kunal761, 375x761, R19) is the one geometry; the layout at other widths is the sweep gates' (26, 35, 177/178).
// gates/regress/338-faint-zeros-and-locked-ranks-readable.js (placeholder number; the lead numbers it)
// TC-R555ft (jobs/the-really-faint-text-made-readable-leaving-the-board-letters-and-switched-off-buttons-2026-11-18, his pick on
// questions/FAINT-TEXT: "Fix the really faint ones; leave the board letters and switched off buttons").
// Two kinds from the measured list (claude/agents/faint-555/faint-555.tsv, measured_555): the Review summary's zero counts and its 'no'
// (rgba white .3, 2.55-2.56 to 1) and a locked puzzle rank's name on the road (rgba white .5 inside the node's opacity .6, 2.62 to 1).
// Each is read as PAINTED: the text colour's alpha times every ancestor's opacity, composited over every translucent background layer down
// to the first opaque one (claude/agents/faint-555/shots555.js's MEASURE, which made the list), against WCAG AA 4.5 (the text is under 18.66
// bold). Both skins (Classic ct_skin 1; Playful ct_skin 0 with Pro), at kunal761. A DENOMINATOR first: each state must show at least one
// such text, or the assertion over the set would pass on nothing.
// CONTROL-RECORD: b38e5f25 2026-12-09 total=9 red=4 scope=trial:7f94a964327a how=(run at 2f1e16d6) #555 B2 seat 4, THE TREE BEFORE (a4f2898a's chess.jsx): the zeros and 'no' at white .3 (2.69-2.7 painted) and the locked ranks at .5 under opacity .6 (2.69-2.7) - both kinds red in both skins, the denominators green; the change (trial e132987050d6) 9/0, lowest 5.72
const L=require('../lib');const R=require('../drive/review');const Z=require('../drive/puzzles');
const MEAS=(sel)=>{const parse=c=>{const m=c&&c.match(/rgba?\(([^)]+)\)/);if(!m)return null;const p=m[1].split(/[ ,\/]+/).filter(Boolean).map(Number);return [p[0],p[1],p[2],p.length>3?p[3]:1];};
  const blend=(t,b)=>{const a=t[3];return [t[0]*a+b[0]*(1-a),t[1]*a+b[1]*(1-a),t[2]*a+b[2]*(1-a),1];};
  const lum=c=>{const f=v=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)};return 0.2126*f(c[0])+0.7152*f(c[1])+0.0722*f(c[2]);};
  const ratio=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05);};
  const out=[];for(const el of document.querySelectorAll(sel.q)){const own=[...el.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join('').trim();
    if(!new RegExp(sel.text).test(own))continue;const r=el.getBoundingClientRect();if(r.width<2||r.height<2)continue;const cs=getComputedStyle(el);
    if(sel.color&&!new RegExp(sel.color).test(cs.color))continue;
    let op=1;for(let e=el;e;e=e.parentElement){const o=parseFloat(getComputedStyle(e).opacity);if(!isNaN(o))op*=o;}
    const fg=parse(cs.color);const layers=[];for(let e=el;e;e=e.parentElement){const bg=parse(getComputedStyle(e).backgroundColor);if(bg&&bg[3]>0){layers.push(bg);if(bg[3]>=0.99)break;}}
    let b=[18,22,28,1];for(let i=layers.length-1;i>=0;i--)b=blend(layers[i],b);const fe=blend([fg[0],fg[1],fg[2],fg[3]*op],b);
    out.push({t:own,fg:cs.color,op:+op.toFixed(2),r:+ratio(fe,b).toFixed(2)});}
  return out;};
const SKINS=[['Classic',{store:{ct_skin:'1'}}],['Playful',{pro:true,store:{ct_skin:'0'}}]];
const CASES=[
  ['the Review summary\'s zero counts and its "no"','summary-scrolled',async(b)=>{await b.page.evaluate(()=>{});},{q:'[data-ct="rev-summary"] button[disabled]',text:'^(0|no)$'}],
  ['a locked rank\'s name on the puzzle road','roadmap-bottom',null,{q:'span',text:'^(Apprentice|Student|Skilled|Expert|Master|Grandmaster)$',color:'^rgba\\(255, 255, 255, 0\\.\\d+\\)$'}],
];
L.run(async()=>{
  for(const [sk,so] of SKINS)for(const [what,st,,sel] of CASES){const tag='kunal761 '+sk+' '+what;
    const b=await L.launch(Object.assign({geo:'kunal761',name:'g991'},so,{store:Object.assign({},R.SEED||{},so.store)}));await b.open();let m=null,err=null;
    try{if(st==='roadmap-bottom'){await Z.states[st](b);}else{await R.states[st](b);}await b.settle(2500);m=await b.page.evaluate(MEAS,sel);}catch(e){err=String(e).slice(0,160);}
    const set=(m||[]).filter(x=>x.op*parseFloat((/,\s*([\d.]+)\)$/.exec(x.fg)||[0,1])[1])<0.9);   /* the dimmed ones: a count he can tap is #fff at full opacity */
    L.say(!err&&set.length>0,tag+': TC-R555ft DENOMINATOR the state shows at least one such text ('+set.length+')',{err,n:set.length});
    const low=set.filter(x=>x.r<4.5);
    L.say(set.length>0&&low.length===0,tag+': TC-R555ft every one paints at 4.5 to 1 or more (lowest '+(set.length?Math.min(...set.map(x=>x.r)):'-')+')',{low:low.slice(0,6),all:set.slice(0,6)});
    await b.close();}
},'338-faint-zeros-and-locked-ranks-readable');
