'use strict';
// gates/regress/144-readable-everywhere.js - THE ACCENT BUTTONS, THE CLOCKS AND THE PLAYER BARS READ AT 4.5 TO 1 IN EVERY THEME, THE GRAPH'S GRADES
// CARRY A SHAPE, AND THE SMALL CONTROLS HAVE 44PX TAP AREAS. US-R152 / TC-R220a..g.
//
// WHY [#550, readability check docs/readability-check-2026-11-12, Kunal's pick 12 Nov "Batch 10, serious first"; his words on his own screenshot:
// "T on top on the white background with white text is very hard to see. This is the kind of thing Fable should catch."]: A11Y-01 the flag's
// letters inherited the root's white on the cream bar (1.23 to 1); A11Y-02 white text on the accent fill read 2.07 to 3.40 to 1 across the twelve
// colour themes; A11Y-03 the running clock on the cream bar read about 3 to 1 (and the low-time amber 1.35, the red 2.97); A11Y-10 the eval graph's
// grade dots were colour alone; A11Y-11 the rating on the cream bar was faded to 3.51; A11Y-15 tab bar buttons 43 tall, sheet close buttons 30x30,
// strip moves 22 tall; A11Y-16 the strip moves and the graph dots could not be reached by keyboard.
// WHAT IT READS: the bundle under test (CT_APP). CONTRAST IS COMPOSITED, NOT READ OFF ONE LAYER (CLAUDE.md, "a threshold needs the whole stack under
// it"): from the text element up to the first OPAQUE background-color, every background colour and every background-image gradient is composited in
// paint order at three rows of the text's own glyph box (top, middle, bottom); a top-to-bottom linear gradient is sampled at the row, any other
// gradient contributes every stop and the worst decides; the ink's alpha is multiplied by every ancestor's opacity. Each line prints its inputs:
// ink, effective background, opaque base and where it came from, layer and gradient counts. The themes are ENUMERATED FROM THE BUNDLE (THEMES'
// name:"..",light: entries), not from a list written here, and the skins likewise (SKINS' key:".." entries).
// (a) Review list (Analyze Game, Fetch: every visible button whose fill is the accent) in every colour theme, Classic skin, Pro.
// (b) the same in the Playful and Medieval skins, each at its own palette.
// (c) Play vs the computer on a 1-minute clock at kunal761: the running clock on the cream (white) bar and the idle one on the dark bar, then the
//     same cream-bar clock in its amber band (under 30 s) and its red band (under 10 s). About 55 s of wall clock.
// (d) the Opera Game reviewed with seeded countries (AT for White, US for Black, ct_country): both flag pictures load; the alt text, which the
//     browser draws when a picture cannot load, takes the bar's ink (the img's computed colour composited on its bar); the rating on the cream bar.
// (e) the eval graph in the Review ⋯ sheet: every grade mark carries a non-colour shape (data-mark, drawn as its own element), distinct grades have
//     distinct shapes, each is a focusable named button with a 24px hit circle, and Enter on one jumps to its move.
// (f) tap areas at kunal761 and 320x568, measured by elementFromPoint walked outward from the control's centre in half-pixel steps (so a pseudo-
//     element hit area counts and a neighbour on top does not): tab bar buttons, the Play setup scan buttons, the menu sheet's close, rev-back and
//     rev-more >= 44 in both axes; strip moves at least the strip's own inner height (the strip is 36 tall at his phone - 44 would move the board).
// KNOW ITS LIMIT: the dark bar's RUNNING clock is not reached (the computer answers within a second) and its low-time inks are not either; the
// cream-bar inks were chosen so all six are >= 4.5 on both pills by the same arithmetic (CLK_INK in chess.jsx), which this gate does not re-derive.
// Headless DejaVu glyphs, not his iOS fonts: ratios are font-independent, glyph boxes are not. Secondary greys (A11Y-12), placeholders (A11Y-07,
// a global rule), field edges (A11Y-08), the Discover badge (A11Y-04), tallies (A11Y-09) and every P3 are NOT read here.
// CONTROL-RECORD: 4baf00d 2026-11-14 total=48 red=2 scope=trial:9d44bba256e6 how=#550 helper app A, FMT-B-03 follow-up: the tree before the short-phone Review corners change (the 44x44 back and more in a 32 bar) - TC-R220f se rev-back and rev-more red (tap area 44x35, drawn from y -4); the fix's bundle 92b13a5b8746 reads 48/0
// CONTROL-RECORD: 34a4a6d 2026-11-13 total=46 red=31 scope=trial:9812f33cea74 how=the branch tip before the change (white ink on every accent, one-colour clock inks, root-white flag alt text, colour-only graph dots, 43px tabs, 30px close): 2.07..3.40 on the accents, cream clock 3.56 / amber 1.44 / red 3.17, AT 1.17; on a11a610b8f51 46/0
// CONTROL-RECORD: fe8bba27 2026-11-25 total=157 red=18 scope=env:CT_G144_ONLY=i how=#553 B3 q23 part 2a THE SUBJECT REMOVED: 9f95c414's own app (trial d889a3c7d0f6), without part 2a - 18 TC-R440 extra lines red (the Look names 11, the gallery 10-11, the Pro sheet 11.2, 'more' 11.5, '0/10' 10, the menu footer 10, the strength scale 8, the engine label 11.5, the clock help 10.5, 'mine' 11.5, 'YOU' 8.5), the survey lines all green; with part 2a (trial 5208334d3df9) 157/0
// CONTROL-RECORD: 0b995aa9 2026-11-25 total=97 red=28 scope=env:CT_G144_ONLY=i how=#553 B3 q23 THE SUBJECT REMOVED: the tree before (trial f0c66ac8c7d7, 0316f16c) - every TC-R440 screen line red but lesson-practice (which had none), at both geometries in both skins (7/9/2-3/7/5/18/7 texts under 12px); with the change (trial 6f8e140ce146) 97/0
// CONTROL-RECORD: a5ddc8cc 2026-11-25 total=10 red=4 scope=env:CT_G144_ONLY=h how=#553 B3 THE SUBJECT REMOVED: the tree before (trial 98eae81eb01b, the label at 55% black and the boxes at 18% white) - TC-R425a 3.33 and TC-R425b 1.74 red at kunal761 and se; the preconditions, denominators and error lines green
// CONTROL-RECORD: 980dee44 2026-12-02 total=157 red=12 scope=env:CT_G144_ONLY=i how=#554 B3 landing fallout THE SUBJECT REMOVED: the lead's tree 6464ef4c (trial 17a7dde8b85c), rev-line-rank at 11.5px (q19 C) and pz-count's tier line at 11px (item 117) - 10 TC-R440 review lines red (rank digits 1 2 3 at 11.5px, review-moves and review-summary in both skins at kunal761 and se, stored-review at both) and the 2 se puzzle lines; with 980dee44 (trial 903e359f932b) the whole gate 212/2, the 2 left being the pz-count lines held for the lead
// CONTROL-RECORD: e2f24bdc 2026-12-02 total=171 red=8 scope=env:CT_G144_ONLY=i how=#554 B3 landing fallout THE SUBJECT REMOVED: b413437a (trial fc0230a04a40), pz-count's tier line at 11px on one line - TC-R440 classic and playful se puzzle red (11px) and TC-R550e x3 in each skin red ('Grandmaster 10/10' cut, 120 in 112; 'Free play' and 'Apprentice' at 11px); TC-R550f green there by design (one line moves nothing); with e2f24bdc (trial 40efb0030c9b) 171/0, whole gate 228/0
// CONTROL-RECORD: dbbe5779 2026-12-14 total=189 red=6 scope=env:CT_G144_ONLY=i how=batch 17 B4 HM1 (q23 part 2b) THE SUBJECT REMOVED: the #556 bundle 292011995a53 (the tree before: the Layout readout, the Layout overlay and the bank toast's second line at 11.5px) - TC-R440 extra red at kunal761 and se for menu.menu-readout (10 under, 11.5px [menu-more]), menu.menu-overlay-on (1 under [layout-grid]) and the held bank toast (1 under [celebrate]); every other line green. The fix (trial 10ae4f55871e) 189/0
// CONTROL-RECORD: 4bdf740a 2026-12-14 total=9 red=4 scope=env:CT_G144_ONLY=j how=batch 17 B4 LY3 THE SUBJECT REMOVED: the tree before (trial 312e26cb4348, dd4a79c4's chess.jsx: the picker 40 and the username box 38) - TC-R220j 'each at least 44' and 'one top' red at kunal761 and se; its denominator and error lines green; the fix (trial f63acc70b766) 9/0
// CONTROL-RECORD: cfa2aed5 2026-12-14 total=15 red=6 scope=env:CT_G144_ONLY=k how=batch 17 B4 HM1 THE SUBJECT REMOVED: the tree before (trial c445989d172e, 141fff00's chess.jsx, the tournament sheet's 10-11.5px text) - TC-R440 tournaments red in all three views at kunal761 and se; preconditions and error lines green; the fix (trial c7b3d64c24be) 15/0
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#555 B3; jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21]: SOME launches in this file pass ct_pool and the others take the app's own default, so where an engine runs it is the POOLED Stockfish path (or this machine's default) and the single-worker and built-in fallbacks (the harness route is the launch option engineFail 'pool', 'all' or 'review', driven by gates 34, 86, 110 and 146) are NOT exercised here. Whether each assertion depends on that branch was not judged per launch (gates/audit/engine-branch-stated.sh asks for this line on any gate naming ct_pool).
const L=require('../lib');
/* #550 helper A, r19 audit A4 [jobs/r19-phone-geometry-audit-is-red-on-the-branch-and-a4c-reads-short-as-a-dead-geos-key-2026-11-14]:
   a geometry is asked by its ENTRY (w, h), never its key or label, so a renamed GEOS key throws here instead of silently skipping a branch. */
const geoOf=(geo)=>{const g=typeof geo==='string'?L.GEOS[geo]:geo;if(!g||!(g.w>0))throw new Error('no geometry '+JSON.stringify(geo));return g;};
const isPhone=(geo)=>{const g=geoOf(geo);return g.w===375&&g.h===761;};   // Kunal's phone, R19
const R=require('../drive/review');
// ── WHERE THIS GATE'S TIME WENT, AND WHAT IS SHARED NOW [batch 18 QA3, #557; jobs/the-slowest-gates-are-made-faster-with-every-check-kept-2026-11-18] ──
// 556g read this gate at 733 s of the suite's 900 and a loaded machine at 873. Three things were paid over and over with nothing checked by them:
// (1) THE OPERA GAME WAS ANALYSED FROM NOTHING FOURTEEN TIMES - by (d)(e)(f) twice, by block (i)'s Review moves and Review summary screens in two
//     skins at two sizes, and by four of its extra states - and no line here is about the analysis: every one of those launches only STANDS on a
//     reviewed game. Those that paste the game now share one (gates/drive/review.js shareAnalysis, batch 13: the first import analyses from nothing
//     and the later ones are seeded with that, so the app takes its own cache path - the one a player takes reopening a game; keyed on the bundle
//     md5, the PGN and the engine settings; filled by this gate itself when the cache is empty, so the gate runs alone). WHAT STAYS ANALYSED FROM
//     NOTHING, so the screen a first review draws is still read: (d)(e)(f) at his phone (the flags, the rating, the graph's marks and the
//     keyboard), block (i)'s Classic pass at his phone (both Review screens: those two browsers carry _ctFreshAnalysis and are never seeded), and
//     both stored-game reviews (a tapped row, which nothing seeds).
// (2) BLOCK (c)'s ONE-MINUTE CLOCK WAS WAITED OUT WITH NOTHING ELSE DRIVEN. It is the app's real clock and is not shortened: the block is driven
//     until its clock is running, then steps off the stage (gates/drive/stage.js) and reads the clock every 900 ms as before while the next
//     blocks are driven. Its readings are the same readings.
// (3) SIXTY-EIGHT BROWSERS WERE LAUNCHED ONE AFTER ANOTHER, AND ABOUT FOUR SECONDS OF EACH IS A FIXED SETTLE WITH THE MACHINE IDLE (open's 900 ms,
//     1200 after it, 1500 before the reading). No settle is shortened. The stage is TWO wide here: two launches are driven at a time, each in its
//     own browser with its own store, through the same steps and the same settles, and each prints the lines it always printed. Block (i) is put
//     on the stage as its 58 launches, in the order they always ran in; the other blocks go on whole.
// No L.say line is changed, added or removed. CT_STAGE_SERIAL=1 runs everything one at a time with no overlap, as it was.
const ST=require('../drive/stage')(L,{width:2});
const fs=require('fs'),path=require('path');
const APP=process.env.CT_APP||path.join(__dirname,'..','..','app.js');
const SRC=fs.readFileSync(APP,'utf8');
const THEMES=[...SRC.matchAll(/name:"([^"]+)",light:"#[0-9a-fA-F]{6}"/g)].map(m=>m[1]);
const SKINS=[...SRC.matchAll(/\{key:"([a-z]+)",name:"([A-Za-z]+)"/g)].map(m=>m[1]);
const PAL={};for(const m of SRC.matchAll(/\{key:"([a-z]+)",name:"[A-Za-z]+",blurb:"[^"]*",pal:(\d+)/g))PAL[m[1]]=+m[2];
const AA=4.5;
// ── the compositor, injected into the page ────────────────────────────────────────────────────────────────────────────────────────────────
const COMP=`(()=>{
const pc=(s)=>{const m=String(s||'').match(/rgba?\\(([^)]+)\\)/);if(!m)return null;const p=m[1].split(/[ ,\\/]+/).filter(Boolean).map(Number);return [p[0],p[1],p[2],p.length>3?p[3]:1];};
const lin=(v)=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4);};
const lum=(c)=>0.2126*lin(c[0])+0.7152*lin(c[1])+0.0722*lin(c[2]);
const cr=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05);};
const over=(bot,top)=>{const a=top[3];return [top[0]*a+bot[0]*(1-a),top[1]*a+bot[1]*(1-a),top[2]*a+bot[2]*(1-a),1];};
const hex=(c)=>'#'+c.slice(0,3).map(v=>Math.round(v).toString(16).padStart(2,'0')).join('');
const grads=(img)=>{const out=[];if(!img||img==='none')return out;let depth=0,start=-1;const parts=[];
  for(let i=0;i<img.length;i++){const ch=img[i];if(ch==='('){if(depth===0)start=img.lastIndexOf(' ',i)+1;depth++;}else if(ch===')'){depth--;if(depth===0)parts.push(img.slice(start,i+1).trim().replace(/^,\\s*/,''));}}
  for(const p of parts){if(/^url\\(/.test(p)){out.push({kind:'url'});continue;}
    const head=p.slice(0,p.indexOf('('));const body=p.slice(p.indexOf('(')+1,-1);
    const stops=[];const re=/(rgba?\\([^)]*\\))\\s*([\\d.]+%)?/g;let m;while((m=re.exec(body)))stops.push({c:pc(m[1]),pos:m[2]?parseFloat(m[2])/100:null});
    if(!stops.length)continue;if(stops[0].pos==null)stops[0].pos=0;if(stops[stops.length-1].pos==null)stops[stops.length-1].pos=1;
    for(let i=1;i<stops.length-1;i++)if(stops[i].pos==null){let j=i;while(stops[j].pos==null)j++;const a=stops[i-1].pos,bb=stops[j].pos;for(let k=i;k<j;k++)stops[k].pos=a+(bb-a)*(k-i+1)/(j-i+1);}
    const first=body.split(/,(?![^(]*\\))/)[0].trim();
    const vert=/^linear/.test(head)&&(/^rgba?\\(/.test(first)||/^to bottom$/.test(first)||/^180deg$/.test(first));
    out.push({kind:vert?'v':'other',stops});}
  return out;};
const at=(g,f)=>{const s=g.stops;if(f<=s[0].pos)return s[0].c;for(let i=1;i<s.length;i++)if(f<=s[i].pos){const a=s[i-1],b=s[i];const t=(f-a.pos)/((b.pos-a.pos)||1);return [0,1,2,3].map(k=>a.c[k]+(b.c[k]-a.c[k])*t);}return s[s.length-1].c;};
const stack=(el)=>{const L=[];let n=el;while(n&&n.nodeType===1){const cs=getComputedStyle(n);const bc=pc(cs.backgroundColor);const gs=grads(cs.backgroundImage);
  L.push({bc,gs,r:n.getBoundingClientRect(),tag:n.tagName.toLowerCase()+(n.getAttribute('data-ct')?'['+n.getAttribute('data-ct')+']':'')});
  if(bc&&bc[3]>=0.999)break;n=n.parentElement;}
  const top=L[L.length-1];const ok=!!(top&&top.bc&&top.bc[3]>=0.999);return {L,base:ok?top.bc:[0,0,0,1],baseFrom:ok?top.tag:'(no opaque layer: black assumed)'};};
const bgAt=(S,y)=>{let cands=[[...S.base]];for(let i=S.L.length-1;i>=0;i--){const l=S.L[i];const next=[];
    for(const c0 of cands){let c=c0;if(l.bc&&l.bc[3]>0&&!(i===S.L.length-1&&l.bc[3]>=0.999))c=over(c,l.bc);let cs=[c];
      for(const g of l.gs){if(g.kind==='url')continue;const f=Math.max(0,Math.min(1,(y-l.r.top)/(l.r.height||1)));
        if(g.kind==='v')cs=cs.map(x=>over(x,at(g,f)));else{const nx=[];for(const x of cs)for(const s of g.stops)nx.push(over(x,s.c));cs=nx;}}
      next.push(...cs);}
    cands=next;}
  return cands;};
window.__ctCR=(el)=>{const cs=getComputedStyle(el);const fg=pc(cs.color);let op=1;for(let n=el;n&&n.nodeType===1;n=n.parentElement)op*=parseFloat(getComputedStyle(n).opacity||'1');
  const S=stack(el);let rr=null;try{const rg=document.createRange();rg.selectNodeContents(el);const rs=[...rg.getClientRects()].filter(r=>r.width>0&&r.height>0);if(rs.length)rr={top:Math.min(...rs.map(r=>r.top)),bottom:Math.max(...rs.map(r=>r.bottom))};}catch(e){}
  if(!rr){const r=el.getBoundingClientRect();rr={top:r.top,bottom:r.bottom};}
  let worst=null;for(const y of [rr.top+1,(rr.top+rr.bottom)/2,rr.bottom-1])for(const bg of bgAt(S,y)){const f=over(bg,[fg[0],fg[1],fg[2],fg[3]*op]);const r=cr(f,bg);
    if(!worst||r<worst.ratio)worst={ratio:Math.round(r*100)/100,ink:cs.color+(op<1?' x opacity '+Math.round(op*1000)/1000:''),inkEff:hex(f),bg:hex(bg),y:Math.round(y)};}
  return Object.assign(worst,{base:hex(S.base),baseFrom:S.baseFrom,layers:S.L.length,gradients:S.L.reduce((a,l)=>a+l.gs.length,0),text:(el.innerText||el.getAttribute('alt')||'').trim().slice(0,24)});};
// the TAP area: elementFromPoint walked outward from the centre in half-pixel steps; a hit on the element or a descendant counts
window.__ctHit=(el)=>{const r=el.getBoundingClientRect();const cx=r.left+r.width/2,cy=r.top+r.height/2;
  const own=(x,y)=>{if(x<0||y<0||x>innerWidth||y>innerHeight)return false;const h=document.elementFromPoint(x,y);return !!h&&(h===el||el.contains(h));};
  if(!own(cx,cy))return {w:0,h:0,drawn:[Math.round(r.width*10)/10,Math.round(r.height*10)/10],centre:false};
  const walk=(dx,dy)=>{let k=0;while(k<40&&own(cx+dx*(k+0.5),cy+dy*(k+0.5)))k+=0.5;return k;};
  return {w:walk(-1,0)+walk(1,0),h:walk(0,-1)+walk(0,1),drawn:[Math.round(r.width*10)/10,Math.round(r.height*10)/10],top:Math.round(r.top*10)/10,bottom:Math.round(r.bottom*10)/10,centre:true};};
})()`;
const fmt=(m)=>m?(m.ratio+':1 "'+m.text+'" ink '+m.ink+' -> '+m.inkEff+' on '+m.bg+' (base '+m.base+' from '+m.baseFrom+', '+m.layers+' layers, '+m.gradients+' gradients, row y'+m.y+')'):'(not measured)';
const ACCENT_BTNS=`(()=>{const pc=(s)=>{const m=String(s||'').match(/rgba?\\(([^)]+)\\)/);return m?m[1].split(/[ ,]+/).filter(Boolean).slice(0,3).map(Number).join(','):null;};
  const host=[...document.querySelectorAll('div')].find(d=>d.style.getPropertyValue('--acf'));const ac=host?host.style.getPropertyValue('--acf').trim():'';
  const t=document.createElement('div');t.style.color=ac;document.body.appendChild(t);const acr=pc(getComputedStyle(t).color);t.remove();
  return {ac,btns:[...document.querySelectorAll('button')].filter(x=>{const r=x.getBoundingClientRect();return r.width>1&&r.height>1&&r.top<innerHeight&&r.bottom>0&&pc(getComputedStyle(x).backgroundColor)===acr;}).map(x=>window.__ctCR(x))};})()`;
async function themed(b,skin,theme){await b.page.evaluate(([s,t])=>{localStorage.setItem('ct_skin',String(s));localStorage.setItem('ct_theme',String(t));},[skin,theme]);
  await b.page.reload({waitUntil:'domcontentloaded'});await b.settle(1500);await b.page.evaluate(COMP);await b.tile('Review');await b.settle(700);await b.page.evaluate(COMP);return b.page.evaluate(ACCENT_BTNS);}
/* (h), measured by itself with CT_G144_ONLY=h (controls; gates.sh never sets it) */
async function blockH(){
  // (h) TC-R425 [#553 B3, jobs/readability-check-2026-11-12, the batch 10 remainder read from the audit's own texts (docs/readability-check-2026-11-12)]:
  // A11Y-14 the Home 'New here? Start here' label (12px bold, 55% black on the light blue card read 3.33) and A11Y-08 the text-box edges on the Review
  // list (18% white read 1.74 against the card; a control edge needs 3:1, WCAG 1.4.11). Amber flags/amber-553-new-here-label-ink and
  // flags/amber-553-text-box-edges. The edge is the border colour composited on the nearest opaque ancestor and compared with that ancestor.
  // KNOW ITS LIMIT: Classic skin only; the other text boxes (Discover's filter, Feedback, the puzzle pin) share the one rule and are not read here.
  for(const geo of ['kunal761','se']){const b=await L.launch(L.geoOpts({geo,name:'a11y553-'+geo}));await b.open();await b.settle(1200);await b.page.evaluate(COMP);
   const nh=await b.page.evaluate(()=>{const el=[...document.querySelectorAll('div')].find(e=>e.childNodes.length===1&&e.firstChild.nodeType===3&&/^New here\? Start here$/i.test(e.textContent.trim()));return el?window.__ctCR(el):null;});
   L.say(!!nh,'TC-R425a '+geo+' PRECONDITION Home shows the New here card on a fresh store');
   L.say(!!nh&&nh.ratio>=AA,'TC-R425a '+geo+' the New here label reads at least 4.5:1 on its card: '+fmt(nh));
   await b.tile('Review');await b.settle(1200);
   const ed=await b.page.evaluate(()=>{const pc=(s)=>{const m=String(s||'').match(/rgba?\(([^)]+)\)/);if(!m)return null;const p=m[1].split(/[ ,\/]+/).filter(Boolean).map(Number);return [p[0],p[1],p[2],p.length>3?p[3]:1];};
     const lin=(v)=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4);};const lum=(c)=>0.2126*lin(c[0])+0.7152*lin(c[1])+0.0722*lin(c[2]);
     const cr=(x,y)=>{const a=lum(x),b=lum(y);return (Math.max(a,b)+0.05)/(Math.min(a,b)+0.05);};
     const over=(bot,top)=>{const a=top[3];return [top[0]*a+bot[0]*(1-a),top[1]*a+bot[1]*(1-a),top[2]*a+bot[2]*(1-a),1];};
     const bgOf=(el)=>{for(let n=el.parentElement;n;n=n.parentElement){const c=pc(getComputedStyle(n).backgroundColor);if(c&&c[3]>0.999)return c;}return [0,0,0,1];};
     return [...document.querySelectorAll('textarea,input,select')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&!/^(range|checkbox|radio|file|hidden)$/.test(e.type||'');}).map(e=>{const cs=getComputedStyle(e);const card=bgOf(e);
       return {tag:e.tagName+(e.placeholder?' "'+e.placeholder.slice(0,20)+'"':''),bw:parseFloat(cs.borderTopWidth)||0,edge:cs.borderTopColor,ratio:+cr(over(card,pc(cs.borderTopColor)||[0,0,0,0]),card).toFixed(2)};});});
   L.say(ed.length>=3,'TC-R425b '+geo+' DENOMINATOR the Review list shows its text boxes and picker ('+ed.length+': '+ed.map(x=>x.tag).join(', ')+')');
   L.say(ed.length>0&&ed.every(x=>x.bw>=1&&x.ratio>=3),'TC-R425b '+geo+' every text box edge reads at least 3:1 against its card: '+ed.map(x=>x.tag+' '+x.ratio+' ('+x.edge+')').join('; '),ed);
   L.say(b.errs.length===0,'TC-R425 '+geo+' zero app errors',b.errs.slice(0,3));await b.close();}
}
/* (i), measured by itself with CT_G144_ONLY=i (controls; gates.sh never sets it) */
// (i) TC-R440 [#553 B3, jobs/readability-check-2026-11-12 A11Y-19; Kunal's q23 pick A (Desk card 95, 24 Nov 2026): "a 12px text minimum everywhere
// except the board letters"]: on the eight screens of the A11Y-19 survey - Home, Discover, Review moves (ply 10), Play vs the computer (4 plies),
// a puzzle, a lesson's practice, the Review summary and Play setup - in Classic and in Playful (the Pro stand-in), at kunal761 and 320x568, no
// visible element with its own text has a computed font-size under 12px (11.95 allows rounding), svg text excluded; the board's file and rank
// letters (a single a-h or 1-8 inside the board) are excluded by his pick and counted apart. Amber flags/amber-553-text-12px-minimum. Counted
// before the change (job field a11y19Count_553): 55 texts on 9 sources at each geometry, the same in both skins.
// KNOW ITS LIMIT: these eight screens and their states only; chess.jsx holds 68 sub-12 font literals at 0316f16c, most on screens not read here.
const BLOCK_I_STATES={home:async()=>{},discover:async b=>{await b.tile('Discover');await b.settle(1000);},'review-moves':async b=>{await R.states['moves-ply10'](b);},
  'play-cpu':async b=>{await require('../drive/play').states['cpu-4ply'](b);},puzzle:async b=>{await require('../drive/puzzles').states['train'](b);},
  'lesson-practice':async b=>{await require('../drive/lesson').states['practice-m0'](b);},'review-summary':async b=>{await R.states['summary'](b);},
  'play-setup':async b=>{await require('../drive/play').states['setup'](b);}};
const SMALL_TEXT=`(()=>{const bd=[...document.querySelectorAll('div')].filter(d=>/repeat\\(8,/.test(d.style.gridTemplateColumns||''));let seen=0,coords=0;const out=[];
  for(const el of document.querySelectorAll('body *')){if(el.closest('svg'))continue;const txt=[...el.childNodes].filter(c=>c.nodeType===3).map(c=>c.textContent).join('').trim();if(!txt)continue;
    const r=el.getBoundingClientRect();if(r.width<=0||r.height<=0||r.bottom<0||r.right<0||r.left>innerWidth)continue;const cs=getComputedStyle(el);if(cs.visibility==='hidden'||+cs.opacity===0||cs.display==='none')continue;
    seen++;const f=parseFloat(cs.fontSize);if(f>=11.95)continue;if(bd.some(g=>g.contains(el))&&/^[a-h1-8]$/.test(txt)){coords++;continue;}
    out.push(txt.slice(0,24)+' '+(Math.round(f*10)/10)+'px'+((el.closest('[data-ct]')||{getAttribute:()=>null}).getAttribute('data-ct')?' ['+el.closest('[data-ct]').getAttribute('data-ct')+']':''));}
  return {seen,coords,small:out};})()`;
// TC-R440 EXTENDED [#553 B3, q23 part 2a; the lead: his pick A covers the screens outside the survey]: the drive states where the census
// (gates/drive/sweep.js CT_SWEEP_MEASURE=small over all 176 states, job field a11y19Census_553) found player-facing text under 12px, and the
// preview gallery, which he reads on his phone. Classic only (the survey measured the same counts in both skins). NOT HERE: the puzzle hint
// header at 320 wide (an open question to him: 12px needs a fourth line there), and the five screens no drive state reaches (part 2b). The two
// dev readouts still under 12 (menu-readout, menu-overlay-on) joined the list at batch 17 (HM1).
const BLOCK_I_EXTRA=[['home','home-look'],['home','home-gallery'],['home','home-wave'],['lesson','gambit-demo-end'],['menu','menu-puzzles'],
  ['play','setup-bots'],['review','analysis'],['menu','menu-play-live'],['review','list-stored'],['review','stored-review'],
  ['menu','menu-readout'],['menu','menu-overlay-on']];   /* HM1 (batch 17, B4; q23 part 2b item 1): the two developer readouts, the Layout readout's monospace box and the Layout overlay's numbers (data-ct layout-grid), both 11.5px until this build - he reads them on his phone when he sends a layout report */
/* [QA3] block (i) no longer drives its launches one after another itself: it puts each of its 58 launches on the stage, in the order they
   always ran in, and the stage drives two at a time (see the note at the top). Each launch's lines are the lines it always printed. */
function blockI(){
  const iOne=async(sk,geo,st)=>{
    const tag='TC-R440 '+sk+' '+geo+' '+st;const b=await L.launch(L.geoOpts({geo,name:'small144-'+sk+'-'+geo+'-'+st,store:{ct_pool:'3',ct_skin:String(SKINS.indexOf(sk))},pro:sk!=='classic'}));
    b._ctFreshAnalysis=(sk==='classic'&&isPhone(geo));   /* [QA3] the Classic pass at his phone reviews from nothing, as every pass used to; the other three are seeded (see the note at the top) */
    let ok=true;try{await b.open();await b.settle(1200);await BLOCK_I_STATES[st](b);await b.settle(1500);}catch(e){ok=false;L.note(tag+' did not reach the screen: '+String(e.message||e).split('\n')[0].slice(0,140));}
    const m=ok?await b.page.evaluate(SMALL_TEXT):{seen:0,coords:0,small:[]};const skinNow=await b.page.evaluate(()=>localStorage.getItem('ct_skin')).catch(()=>null);
    L.say(ok&&m.seen>=5&&skinNow===String(SKINS.indexOf(sk)),tag+' PRECONDITION the screen is reached in its skin and shows text ('+m.seen+' texts, ct_skin '+skinNow+')');
    L.say(ok&&m.seen>=5&&m.small.length===0,tag+' no text under 12px but the board letters ('+m.coords+' excluded): '+(m.small.length?m.small.length+' under: '+m.small.join('; '):'none'),m.small);
    if(ok&&st==='puzzle'&&geo==='se'){   // #554 B3 landing fallout: the tier line under 'Puzzle N of M' at 12px, read with the widest strings it can hold
      const W=await b.page.evaluate(()=>{const pc=document.querySelector('[data-ct="pz-count"]');const sp=pc&&pc.children[1];if(!sp)return null;const row=pc.parentElement;
        const bd=()=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];const r=g.getBoundingClientRect();return Math.round(r.top*100)/100+'/'+Math.round(r.width*100)/100;};
        const rh=()=>Math.round(row.getBoundingClientRect().height*10)/10;const orig=sp.textContent;const b0=bd(),h0=rh(),out=[];
        for(const t of ['Grandmaster 10/10','Free play \u00b7 \u2713 2400','Apprentice 10/10']){sp.textContent=t;const rr=row.getBoundingClientRect(),sr=sp.getBoundingClientRect();
          out.push({t,fs:parseFloat(getComputedStyle(sp).fontSize),sw:sp.scrollWidth,cw:sp.clientWidth,psw:pc.scrollWidth,pcw:pc.clientWidth,psh:pc.scrollHeight,pch:pc.clientHeight,tb:Math.round(sr.bottom*10)/10,rb:Math.round(rr.bottom*10)/10,rh:rh(),bd:bd()});}
        sp.textContent=orig;return {b0,h0,out};});
      L.say(!!W&&W.out.length===3,tag+' TC-R550e PRECONDITION the tier line under the count is found and the three widest strings are set into it');
      for(const w of (W?W.out:[])){
        L.say(w.fs>=12&&w.sw<=w.cw&&w.psw<=w.pcw&&w.psh<=w.pch&&w.tb<=w.rb+0.5,tag+' TC-R550e "'+w.t+'" whole at '+w.fs+'px: width '+w.sw+' in '+w.cw+' (box '+w.psw+' in '+w.pcw+'), height '+w.psh+' in '+w.pch+', its foot '+w.tb+' inside the row\'s '+w.rb+' - no cut',w);
        L.say(w.rh===W.h0&&w.bd===W.b0,tag+' TC-R550f "'+w.t+'" the row stays '+W.h0+' tall ('+w.rh+') and the board at top/width '+W.b0+' ('+w.bd+')',w);}}
    L.say(b.errs.length===0,tag+' zero app errors',b.errs.slice(0,3));await b.close();}
  for(const sk of ['classic','playful'])for(const geo of ['kunal761','se'])for(const st of Object.keys(BLOCK_I_STATES))ST.play('i '+sk+' '+geo+' '+st,()=>iOne(sk,geo,st));
  const xOne=async(geo,[mod,st])=>{
    const tag='TC-R440 extra '+geo+' '+mod+'.'+st;const M=require('../drive/'+mod);const b=await L.launch(L.geoOpts({geo,name:'small144x-'+geo+'-'+st,store:{ct_pool:'3'}}));
    let ok=true;try{await b.open();await b.settle(1200);await M.states[st](b);await b.settle(1500);}catch(e){ok=false;L.note(tag+' did not reach the state: '+String(e.message||e).split('\n')[0].slice(0,140));}
    const m=ok?await b.page.evaluate(SMALL_TEXT):{seen:0,coords:0,small:[]};
    L.say(ok&&m.seen>=5,tag+' PRECONDITION the state is reached and shows text ('+m.seen+' texts)');
    L.say(ok&&m.seen>=5&&m.small.length===0,tag+' no text under 12px but the board letters ('+m.coords+' excluded): '+(m.small.length?m.small.length+' under: '+m.small.join('; '):'none'),m.small);
    L.say(b.errs.length===0,tag+' zero app errors',b.errs.slice(0,3));await b.close();}
  for(const geo of ['kunal761','se'])for(const x of BLOCK_I_EXTRA)ST.play('i extra '+geo+' '+x[0]+'.'+x[1],()=>xOne(geo,x));
  /* HM1 (batch 17, B4; q23 part 2b item 2, one of the five screens no drive state reached): the 'Line learned' bank toast, held up with the
     ct_celebrate_ms '0' seam (gate 105 TC-LS-060d's) after a flawless practice line - its second line ('Italian Game · 1/4 lines') was 11.5px.
     The toast is found by its hook and the small-text census is read with it on screen. */
  const cOne=async(geo)=>{
    const tag='TC-R440 extra '+geo+' celebrate (bank toast held)';const b=await L.launch(L.geoOpts({geo,name:'small144c-'+geo,store:{ct_pool:'3',ct_celebrate_ms:'0'}}));
    let ok=true;try{await b.open();await b.settle(1200);await require('../drive/lesson').states['practice-complete'](b);await b.settle(1500);}catch(e){ok=false;L.note(tag+' did not reach the state: '+String(e.message||e).split('\n')[0].slice(0,140));}
    const up=ok?await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="celebrate"]');return !!e&&e.getBoundingClientRect().height>0&&/\S/.test(e.innerText||'');}):false;
    const m=ok?await b.page.evaluate(SMALL_TEXT):{seen:0,coords:0,small:[]};
    L.say(ok&&up&&m.seen>=5,tag+' PRECONDITION the bank toast is up with its words ('+m.seen+' texts on screen)');
    L.say(ok&&up&&m.small.length===0,tag+' no text under 12px but the board letters ('+m.coords+' excluded): '+(m.small.length?m.small.length+' under: '+m.small.join('; '):'none'),m.small);
    L.say(b.errs.length===0,tag+' zero app errors',b.errs.slice(0,3));await b.close();}
  for(const geo of ['kunal761','se'])ST.play('i celebrate '+geo,()=>cOne(geo));
}
/* (j) TC-R220j [batch 17 B4, LY3; jobs/formatting-audit-p2-p3-2026-11-12, FMT-B-06 'Review games list': the site picker 40 and the username box
   38 tall beside the 44 Fetch]: at kunal761 and 320x568, on the Review list, the import row's site picker, username box and Fetch are each at least
   44 tall (their own boxes - a select and an input take the tap over their whole box) and share one top, so the row is one 44 line.
   CT_G144_ONLY=j runs this block alone. */
async function blockJ(){
  for(const geo of ['kunal761','se']){const b=await L.launch({geo,name:'imp144-'+geo,store:{ct_pool:'3'}});await b.open();let ok=true;try{await R.toList(b);await b.settle(800);}catch(e){ok=false;}
    const m=ok?await b.page.evaluate(()=>{const q=(s)=>{const e=document.querySelector(s);if(!e)return null;const r=e.getBoundingClientRect();return r.width>0?{t:Math.round(r.top*10)/10,h:Math.round(r.height*10)/10,w:Math.round(r.width)}:null;};
      return {sel:q('select[aria-label="Choose site"]'),inp:q('input[placeholder$="username"]'),fx:q('[data-ct="import-fetch"]')};}):null;
    const all=m&&m.sel&&m.inp&&m.fx;
    L.say(!!all,'TC-R220j '+geo+' DENOMINATOR the Review list shows its import row: the site picker, the username box and Fetch',m);
    L.say(!!all&&m.sel.h>=43.5&&m.inp.h>=43.5&&m.fx.h>=43.5,'TC-R220j '+geo+' each is at least 44 tall (picker '+(m&&m.sel&&m.sel.h)+', username box '+(m&&m.inp&&m.inp.h)+', Fetch '+(m&&m.fx&&m.fx.h)+')',m);
    L.say(!!all&&Math.abs(m.sel.t-m.fx.t)<0.6&&Math.abs(m.inp.t-m.fx.t)<0.6,'TC-R220j '+geo+' and the three share one top, one 44 row ('+(all?[m.sel.t,m.inp.t,m.fx.t].join(', '):'-')+')',m);
    L.say(b.errs.length===0,'TC-R220j '+geo+' zero app errors',b.errs.slice(0,3));await b.close();}
}
/* (k) TC-R440 tournaments [batch 17 B4, HM1; jobs/readability-check-2026-11-12, q23 part 2b item 2 - one of the five screens no drive state
   reached]: the Tournaments sheet (Play -> Online -> Tournaments, signed in) with a stand-in cloud list of one live round-robin of three, read in
   its three views - the list, the tournament's own page (players, HOST, the rounds) and Create - at kunal761 and 320x568: no text under 12px but
   the board letters (the SMALL_TEXT census). Before HM1 the status, the joined count, each format's clock and blurb, the start-time help, HOST,
   ROUND n and 'vs' were 10 to 11.5px. CT_G144_ONLY=k runs this block alone. */
async function blockK(){
  for(const geo of ['kunal761','se']){const b=await L.launch(L.geoOpts({geo,name:'tour144-'+geo,store:{ct_pool:'3'}}));await b.open();let ok=true;
    try{await b.page.evaluate(()=>{const C=window.CTCloud;const now=Date.now();C._tourList=(cb)=>{cb([{id:'t1',name:'Friday blitz',format:'roundrobin',tc:{init:300,inc:3},startAt:now+3600000,status:'live',host:'gate-uid',
        players:[{uid:'gate-uid',name:'Gate'},{uid:'u2',name:'Rosa'},{uid:'u3',name:'Pip'}],schedule:[[['gate-uid','u2']],[['u3','gate-uid']]]}]);return ()=>{};};C._emit({uid:'gate-uid',name:'Gate',email:'g@example.test',photo:null});});
      await require('../drive/play').states['setup-online'](b);await b.settle(500);
      await b.page.evaluate(()=>{const e=[...document.querySelectorAll('button')].find(x=>/Tournaments/.test(x.innerText||''));if(e)e.click();});await b.settle(800);}catch(e){ok=false;L.note('TC-R440 tournaments '+geo+': not reached: '+String(e.message||e).slice(0,140));}
    const views=[['list',null],['tournament page',/Friday blitz/],['create',/Create/i]];
    for(const [v,re] of views){
      if(re){await b.page.evaluate((src)=>{const re=new RegExp(src[0],src[1]);const e=[...document.querySelectorAll('button')].find(x=>re.test(x.innerText||''));if(e)e.click();},[re.source,re.flags]);await b.settle(600);}
      const on=await b.page.evaluate((v)=>{const t=(document.body.innerText||'');return /Tournaments/.test(t)&&(v==='list'?/Friday blitz/.test(t)&&/joined/.test(t):v==='create'?/Round robin/.test(t)&&/Knockout/.test(t):/ROUND 1|Round 1/i.test(t)&&/Rosa/.test(t));},v);
      const m=ok?await b.page.evaluate(SMALL_TEXT):{seen:0,coords:0,small:[]};
      L.say(ok&&on&&m.seen>=5,'TC-R440 tournaments '+geo+' '+v+' PRECONDITION the view is up with its words ('+m.seen+' texts)');
      L.say(ok&&on&&m.small.length===0,'TC-R440 tournaments '+geo+' '+v+': no text under 12px ('+(m.small.length?m.small.length+' under: '+m.small.join('; '):'none')+')',m.small);
      if(v==='tournament page')await b.page.evaluate(()=>{/* batch 18 LY24: a tournament's page goes back by the header's arrow, named 'Back to all tournaments' (it was a '‹ All tournaments' pill in the page) */const e=[...document.querySelectorAll('button')].find(x=>/all tournaments$/i.test((x.getAttribute('aria-label')||x.innerText||'').trim()));if(e)e.click();});
    }
    L.say(b.errs.length===0,'TC-R440 tournaments '+geo+' zero app errors',b.errs.slice(0,3));await b.close();}
}
L.run(async()=>{
  R.shareAnalysis(true);   // [QA3] every import of the Opera Game below shares one analysis, but for the passes named at the top of this file
  await L.serve();         // [QA3] the stage is two wide: the bundle's server is started once, before two first launches could each start it
  if(process.env.CT_G144_ONLY==='k'){L.note('CT_G144_ONLY=k: block (k) alone - a control or a probe, never the suite');ST.play('k',blockK);await ST.all();return;}
  if(process.env.CT_G144_ONLY==='j'){L.note('CT_G144_ONLY=j: block (j) alone - a control or a probe, never the suite');ST.play('j',blockJ);await ST.all();return;}
  if(process.env.CT_G144_ONLY==='i'){L.note('CT_G144_ONLY=i: block (i) alone - a control or a probe, never the suite');blockI();await ST.all();return;}
  if(process.env.CT_G144_ONLY==='h'){L.note('CT_G144_ONLY=h: block (h) alone - a control or a probe, never the suite');ST.play('h',blockH);await ST.all();return;}
  L.say(THEMES.length>=12&&SKINS.indexOf('classic')>=0&&SKINS.indexOf('playful')>=0&&SKINS.indexOf('medieval')>=0,'TC-R220 PRECONDITION the bundle names '+THEMES.length+' colour themes ('+THEMES.join(', ')+') and the skins '+SKINS.join(', '),{THEMES,SKINS,PAL});
  // ── (a)(b) the accent buttons ──
  const blockAB=async()=>{
  {const b=await L.launch({geo:'kunal761',name:'ac144',pro:true});await b.open();await b.settle(800);
   const CL=SKINS.indexOf('classic');let seen=0;
   for(let th=0;th<THEMES.length;th++){let r=null;try{r=await themed(b,CL,th);}catch(e){r={ac:'?',btns:[],err:e.message};}
     seen+=r.btns.length;const w=r.btns.reduce((a,x)=>(!a||x.ratio<a.ratio)?x:a,null);
     L.say(r.btns.length>=2&&r.btns.every(x=>x.ratio>=AA),'TC-R220a theme '+th+' '+THEMES[th]+' (accent '+r.ac+'): '+r.btns.length+' accent-filled buttons on the Review list, worst '+fmt(w),r.btns.map(x=>x.text+' '+x.ratio));}
   L.say(seen>=2*THEMES.length,'TC-R220a DENOMINATOR '+seen+' accent-filled buttons measured over '+THEMES.length+' themes (at least 2 each)');
   for(const sk of ['playful','medieval']){const si=SKINS.indexOf(sk),th=PAL[sk]!=null?PAL[sk]:2;let r=null;try{r=await themed(b,si,th);}catch(e){r={ac:'?',btns:[]};}
     const w=r.btns.reduce((a,x)=>(!a||x.ratio<a.ratio)?x:a,null);
     L.say(r.btns.length>=2&&r.btns.every(x=>x.ratio>=AA),'TC-R220b skin '+sk+' at its palette '+th+' '+(THEMES[th]||'?')+' (accent '+r.ac+'): '+r.btns.length+' accent-filled buttons, worst '+fmt(w),r.btns.map(x=>x.text+' '+x.ratio));}
   L.say(b.errs.length===0,'TC-R220a zero app errors over the theme walk',b.errs.slice(0,3));await b.close();}
  };
  // ── (c) the clocks ──
  const blockC=async()=>{
  {const b=await L.launch({geo:'kunal761',name:'clk144'});await b.open();await b.settle(800);let ok=true;
   try{await b.tile('Play');await b.settle(600);await b.tapText(/^Computer$/).catch(()=>{});await b.settle(500);
     /* #550 q44: the Computer tile opens 'Choose your opponent' and the time control is one dropdown */const _P=require('../drive/play');await _P.botBack(b);
     ok=await _P.selectTime(b,'1 min').then(()=>true,()=>false);await b.settle(400);
     await b.page.evaluate(()=>{const s=[...document.querySelectorAll('button')].find(x=>/Start game/.test(x.innerText));s.scrollIntoView();s.click();});await b.settle(1500);}catch(e){ok=false;}
   await b.page.evaluate(COMP);
   const read=()=>b.page.evaluate(()=>[...document.querySelectorAll('[data-ct="pbar-clock"]')].map(e=>{const bar=e.closest('[data-ct="pbar-top"],[data-ct="pbar-bottom"]');const bb=getComputedStyle(bar).backgroundImage;return {light:/241, 240, 232|#f1f0e8/.test(bb),low:e.getAttribute('data-low')||'',t:e.innerText,m:window.__ctCR(e)};}));
   const c0=ok?await read():[];const lt=c0.find(x=>x.light),dk=c0.find(x=>!x.light);
   L.say(!!lt&&!!dk,'TC-R220c PRECONDITION a 1-minute game vs the computer shows a clock on the cream bar and one on the dark bar',c0.map(x=>(x.light?'cream ':'dark ')+x.t));
   L.say(!!lt&&lt.m.ratio>=AA,'TC-R220c the RUNNING clock on the cream (white) bar: '+fmt(lt&&lt.m));
   L.say(!!dk&&dk.m.ratio>=AA,'TC-R220c the idle clock on the dark bar: '+fmt(dk&&dk.m));
   try{await b.move('e2','e4');await b.settle(2500);}catch(e){}   // a clock starts on the first move; after the computer answers, White's runs
   ST.stepOff();   /* [QA3] from here this block only watches its own 1-minute clock run down (a reading every 900 ms): it leaves the stage and the next block is driven meanwhile */
   let amber=null,red=null;const t0=Date.now();
   while(Date.now()-t0<62000&&!(amber&&red)){await b.settle(900);const cs=await read();const l=cs.find(x=>x.light);if(!l)break;if(l.low==='amber'&&!amber)amber=l;if(l.low==='red'&&!red&&l.t!=='0:00')red=l;}
   L.say(!!amber&&amber.m.ratio>=AA,'TC-R220c the cream-bar clock in its AMBER band (under 30 s): '+(amber?amber.t+' ':'not reached ')+fmt(amber&&amber.m));
   L.say(!!red&&red.m.ratio>=AA,'TC-R220c the cream-bar clock in its RED band (under 10 s): '+(red?red.t+' ':'not reached ')+fmt(red&&red.m));
   L.say(b.errs.length===0,'TC-R220c zero app errors',b.errs.slice(0,3));await b.close();}
  };
  // ── (d)(e)(f-review) the Review move screen ──
  const blockDEF=async()=>{
  for(const geo of ['kunal761','se']){
   const b=await L.launch(L.geoOpts({geo,name:'rev144-'+geo,store:{ct_pool:'3',ct_country:JSON.stringify({'cc:jsmiller1112':'AT','cc:dukekarlcountisouard99':'US'})}}));await b.open();await b.settle(800);
   let ok=true;try{await R.ensureReview(b,'opera');await R.startReview(b);await R.goPly(b,10);await b.settle(1200);}catch(e){ok=false;}
   await b.page.evaluate(COMP);
   if(isPhone(geo)){
     const d=await b.page.evaluate(()=>({flags:[...document.querySelectorAll('[data-ct^="pbar-flag-"]')].map(e=>({ct:e.getAttribute('data-ct'),nw:e.naturalWidth,m:window.__ctCR(e)})),
       rating:(()=>{const e=document.querySelector('[data-ct="pbar-rating-w"]');return e?window.__ctCR(e):null;})()}));
     const fw=d.flags.find(x=>x.ct==='pbar-flag-w'),fb=d.flags.find(x=>x.ct==='pbar-flag-b');
     L.say(ok&&!!fw&&!!fb&&fw.nw>0&&fb.nw>0,'TC-R220d PRECONDITION both flags are on the bars and their pictures loaded ('+d.flags.map(x=>x.ct+' '+x.nw+'px').join(', ')+')');
     L.say(!!fw&&fw.m.ratio>=AA,'TC-R220d the cream bar flag\'s alt text (drawn when the picture cannot load) takes the bar\'s ink: '+fmt(fw&&fw.m));
     L.say(!!fb&&fb.m.ratio>=AA,'TC-R220d the dark bar flag\'s alt text likewise: '+fmt(fb&&fb.m));
     L.say(!!d.rating&&d.rating.ratio>=AA,'TC-R220d the rating on the cream bar: '+fmt(d.rating));
     // (e) the graph's grade marks, in the ⋯ sheet
     let sh=true;try{await b.tapCt('rev-more',600);}catch(e){sh=false;}
     const g=await b.page.evaluate(()=>{const sheet=document.querySelector('[data-ct="rev-sheet"]');if(!sheet)return null;
       const dots=[...sheet.querySelectorAll('[data-ct="eval-graph-dot"]')];const circles=[...sheet.querySelectorAll('svg circle')].length;
       return {circles,dots:dots.map(e=>{const hit=e.querySelector('[data-ct="eval-graph-hit"]');const hr=hit?hit.getBoundingClientRect():null;const drawn=[...e.children].filter(c=>c!==hit&&c.tagName!=='title');
         return {g:e.getAttribute('data-grade'),mark:e.getAttribute('data-mark'),drawn:drawn.map(c=>c.tagName+(c.tagName==='g'?'('+[...c.children].map(x=>x.tagName).join('+')+')':'')).join(','),tab:e.getAttribute('tabindex'),role:e.getAttribute('role'),name:e.getAttribute('aria-label')||'',hit:hr?Math.round(Math.min(hr.width,hr.height)*10)/10:0};})};});
     const dots=(g&&g.dots)||[];
     L.say(sh&&dots.length>=3,'TC-R220e PRECONDITION the ⋯ sheet\'s eval graph draws '+dots.length+' grade marks (grades '+[...new Set(dots.map(x=>x.g))].join(', ')+'; svg circles in the sheet '+(g?g.circles:'-')+')');
     L.say(dots.length>0&&dots.every(x=>x.mark&&x.drawn),'TC-R220e every grade mark carries a non-colour SHAPE drawn as its own element',dots.map(x=>x.g+':'+x.mark+'='+x.drawn));
     const byG={};for(const x of dots){(byG[x.g]=byG[x.g]||new Set()).add(x.mark+'|'+x.drawn);}
     const sig=Object.entries(byG).map(([k,v])=>k+'->'+[...v].join('/'));const all=Object.values(byG).map(v=>[...v][0]);
     L.say(Object.keys(byG).length>=2&&Object.values(byG).every(v=>v.size===1)&&new Set(all).size===all.length,'TC-R220e distinct grades have distinct shapes ('+sig.join('; ')+')');
     L.say(dots.length>0&&dots.every(x=>x.tab==='0'&&x.role==='button'&&x.name.indexOf(x.g)===0&&x.hit>=23.9),'TC-R220e every mark is a focusable button named by its grade and move, with a 24px hit circle (smallest '+(dots.length?Math.min(...dots.map(x=>x.hit)):'-')+')',dots.slice(0,4).map(x=>x.name+' tab '+x.tab+' hit '+x.hit));
     const before=await b.page.evaluate(()=>[...document.querySelectorAll('[data-mstrip] span[style*="cursor: pointer"]')].findIndex(x=>x.style.boxShadow&&x.style.boxShadow!=='none')+1);
     let target=null;if(dots.length){target=await b.page.evaluate(()=>{const ds=[...document.querySelectorAll('[data-ct="rev-sheet"] [data-ct="eval-graph-dot"]')];const d=ds[ds.length-1];d.focus();return {name:d.getAttribute('aria-label'),focused:document.activeElement===d};});await b.page.keyboard.press('Enter');await b.settle(900);}
     const after=await b.page.evaluate(()=>({ply:[...document.querySelectorAll('[data-mstrip] span[style*="cursor: pointer"]')].findIndex(x=>x.style.boxShadow&&x.style.boxShadow!=='none')+1,sheet:!!document.querySelector('[data-ct="rev-sheet"]')}));
     L.say(!!target&&target.focused&&after.ply!==before&&after.ply>0,'TC-R220e the keyboard reaches a mark and Enter jumps to its move ('+(target?target.name:'-')+': ply '+before+' -> '+after.ply+', sheet '+(after.sheet?'open':'closed')+')');
     // strip moves reach the keyboard too
     const sk=await b.page.evaluate(()=>{const s=[...document.querySelectorAll('[data-mstrip] span[style*="cursor: pointer"]')];return {n:s.length,focusable:s.filter(x=>x.tabIndex===0&&x.getAttribute('role')==='button').length};});
     L.say(sk.n>0&&sk.focusable===sk.n,'TC-R220e every move in the strip is a focusable button ('+sk.focusable+' of '+sk.n+')');
   }
   // (f) tap areas on the Review move screen
   if(await b.page.evaluate(()=>!!document.querySelector('[data-ct="rev-sheet"]'))){await b.page.mouse.click(8,8);await b.settle(400);}
   const ht=await b.page.evaluate(()=>{const o={};for(const k of ['rev-back','rev-more']){const e=document.querySelector('[data-ct="'+k+'"]');o[k]=e?window.__ctHit(e):null;}
     const s=[...document.querySelectorAll('[data-mstrip] span[style*="cursor: pointer"]')];const strip=document.querySelector('[data-mstrip]');const cur=s.find(x=>{const r=x.getBoundingClientRect();return r.left>strip.getBoundingClientRect().left+30&&r.right<strip.getBoundingClientRect().right-30;});
     o.strip=cur?window.__ctHit(cur):null;o.stripInner=strip?strip.clientHeight:0;return o;});
   for(const k of ['rev-back','rev-more']){const t='TC-R220f '+geo+' '+k+' tap area '+(ht[k]?ht[k].w+'x'+ht[k].h+' (drawn '+ht[k].drawn.join('x')+')':'absent');
     // #550 helper app A, FMT-B-03 follow-up: at 320x568 this was a NOTE ('drawn from y-4 and the horizontal eval bar paints over its last
     // 5px'); the corners now draw 30 tall inside the 32 bar with a 44 tap area, so it is asserted at both geometries, with the drawn box
     // inside the screen (top >= 0) - the walk counts no point above y 0, so a button drawn off the top cannot reach 44 by this measure.
     L.say(!!ht[k]&&ht[k].w>=44&&ht[k].h>=44&&ht[k].top>=0,t+', drawn from y '+(ht[k]?ht[k].top:'-')+' (inside the screen, >= 0)');}
   L.say(!!ht.strip&&ht.strip.h>=ht.stripInner-1,'TC-R220f '+geo+' a strip move\'s tap area is the strip\'s full inner height '+ht.stripInner+' (KNOWN LIMIT: not 44 - the strip is that tall and growing it moves the board): '+(ht.strip?ht.strip.w+'x'+ht.strip.h+' drawn '+ht.strip.drawn.join('x'):'absent'));
   // the Review list: the tab bar (on Play setup it sits UNDER the setup layer, so it is read here, where it is on top)
   let rl=true;try{await R.toList(b);}catch(e){rl=false;}
   await b.page.evaluate(COMP);
   const tbh=await b.page.evaluate(()=>{const tb=[...document.querySelectorAll('[data-ct="tabbar"]')].find(t=>t.getBoundingClientRect().height>0);return tb?[...tb.querySelectorAll('button')].map(x=>({t:(x.innerText||'').trim(),h:window.__ctHit(x)})):[];});
   L.say(rl&&tbh.length===5&&tbh.every(x=>x.h.w>=44&&x.h.h>=44),'TC-R220f '+geo+' the five tab bar buttons (Review list) have 44px tap areas: '+tbh.map(x=>x.t+' '+x.h.w+'x'+x.h.h+' (drawn '+x.h.drawn.join('x')+')').join(', '));
   // Play setup: scan buttons, the menu sheet's close
   let ps=true;try{await b.home();await b.tile('Play');await b.settle(600);await b.tapText(/^Computer$/).catch(()=>{});await b.settle(500);await require('../drive/play').botBack(b);}catch(e){ps=false;}   // #550 q44: back from 'Choose your opponent' to the sheet
   await b.page.evaluate(COMP);
   const pt=await b.page.evaluate(()=>({sc:['scan-camera','scan-upload'].map(k=>{const e=document.querySelector('[data-ct="'+k+'"]');return {t:k,h:e?window.__ctHit(e):null};})}));
   L.say(ps&&pt.sc.every(x=>x.h&&x.h.w>=44&&x.h.h>=44),'TC-R220f '+geo+' the scan buttons: '+pt.sc.map(x=>x.t+' '+(x.h?x.h.w+'x'+x.h.h+' (drawn '+x.h.drawn.join('x')+')':'absent')).join(', '));
   let mo=true;try{await b.page.evaluate(()=>{const m=[...document.querySelectorAll('button')].filter(x=>(x.innerText||'').trim()==='☰'&&x.getBoundingClientRect().width>0);m[0].click();});await b.settle(600);}catch(e){mo=false;}
   const mc=await b.page.evaluate(()=>{const c=[...document.querySelectorAll('button')].filter(x=>(x.innerText||'').trim()==='✕'&&x.getBoundingClientRect().width>0&&x.getBoundingClientRect().top<innerHeight);return c.map(x=>({name:x.getAttribute('aria-label')||'',h:window.__ctHit(x)}));});
   L.say(mo&&mc.length>=1&&mc.every(x=>x.name==='Close'&&x.h.w>=44&&x.h.h>=44),'TC-R220f '+geo+' the menu sheet\'s close button is named and has a 44px tap area: '+mc.map(x=>'"'+x.name+'" '+x.h.w+'x'+x.h.h+' (drawn '+x.h.drawn.join('x')+')').join(', '));
   L.say(b.errs.length===0,'TC-R220g '+geo+' zero app errors',b.errs.slice(0,3));await b.close();}
  };
  // THE ORDER OF THE STAGE [QA3]: the clock block (c) first, so its 1-minute clock runs while the others are driven; then the gate's old order,
  // block (i) as its 58 launches. Two are driven at a time.
  ST.play('c clocks',blockC);
  ST.play('a,b accents',blockAB);
  ST.play('d,e,f review',blockDEF);
  ST.play('h',blockH);
  blockI();
  ST.play('j',blockJ);
  ST.play('k',blockK);
  await ST.all();
},'144-readable-everywhere');
// SELECTOR-OPENED: eval-graph-dot reading=precondition round 2: PRECONDITION dots at least 3
// SELECTOR-OPENED: eval-graph-hit reading=precondition round 2: read inside the dots the precondition requires
// SELECTOR-OPENED: pz-count reading=presence B6 batch 17: TC-R550e's precondition needs the count's tier line read through this hook (W non-null, three strings set)
