'use strict';
// gates/regress/482-graph-tap-goes-to-the-nearest-mark.js - ON THE REVIEW GRAPH A TAP GOES TO THE MARK NEAREST THE FINGER. TC-RV59a..i.
//
// WHY [batch 18 #557 B8; jobs/graph-tap-goes-to-the-nearest-mark-2026-12-23, his answer B on question 267, 23 Dec 2026; the app audit's finding A3-01]: every graded
// move has a mark on the graph under the review, and every mark had a round target of its own, 24 points across, the later one on top. On the reference game the marks of two
// moves in a row stand 10 points apart, so a tap on the middle of the red blunder mark (15...Nxd7) opened the move after it, 16.Qb8+, and so did 2 more of its 11 marks. What
// he agreed to: "The graph takes a tap as one surface and goes to the marked move nearest the finger; where two marks are closer than 24 points the room between them is split
// half way. Upright and sideways."
// THE ENGINE BRANCH: every launch passes ct_pool '3', and both games are seeded with their kept engine numbers (ct_evalcache), so no search decides which moves are marked.
// WHAT IT READS: the bundle under test (CT_APP). A mark is found by its accessible name ('Blunder, move 15 (Black)'), which also says its move; its place is the middle of the
// shape that is PAINTED, not of its target. A missed Brilliant's hollow ring has no name: its move is read off its place among the named marks. WHERE THE TAP WENT IS READ OFF
// THE BOARD - the pieces on the 64 squares against the game's positions - never off the graph. The nearest mark is worked out here from the marks' places on the screen.
// Taps are real touches (a mouse on the laptop), at whole points; a tap whose two nearest marks are less than a point apart in distance is not asked.
//  TC-RV59a NODE the shipped rule (graphTapMark) on marks and taps worked out by hand: the middle of a mark, either side of the half-way line, a mark above another, twelve
//           points off and a little more, no marks at all.
//  TC-RV59b DENOMINATOR the graph is on the screen with its marks, among them pairs closer than 24 points.
//  TC-RV59c a tap on the middle of every mark opens that mark's own move.
//  TC-RV59d between two marks closer than 24 points a tap goes to the nearer one, three tenths of the way from either.
//  TC-RV59e away from every mark a tap goes to the move under the finger - where the finger was, not where the browser handed the tap over (it moves one to a target nearby).
//  TC-RV59f a finger drawn along the graph changes no move, and (the laptop) a mouse pressed on the graph and let go further along it opens the move where it was let go: both
//           as before.
//  TC-RV59g a press with no finger - a screen reader's click, which carries no place, and Enter on the focused mark - opens that mark's own move, also where the next one is on top.
//  TC-RV59h a tap in the middle of a missed Brilliant's hollow ring opens its move.
//  TC-RV59i the board does not move from the first tap to the last; zero app errors.
// THE GAMES: 'opera', the reference game (33 half-moves, marks 10.8 points apart on his phone), and 'crowd', a stored game of 69 half-moves (5 points apart, with the ring).
// SIZES: kunal761 (his phone), se (320x568: the graph is in the More sheet, which each jump closes), w812h375 (a phone sideways, insets 0,21,47,47), w1280h800 (a laptop).
// KNOW ITS LIMIT: a headless touch is a point; a real finger's place is what the phone says it is. A screen reader itself is not driven, only the click it sends.
// CT_G482_BLOCKS=<rule,opera,crowd> and CT_G482_GEOS=<a,b> narrow the run (a scoped run is never the whole gate).
// CONTROL-RECORD: 5755312f 2026-12-23 total=58 red=5 scope=trial:32f2ea9a3ca2 how=THE TAP READ OFF THE CLICK (RV59 as first merged): Chrome hands a finger's tap to a target up to 10 points away, at that target's edge, so a tap 16 to 22 points from a mark opened the mark or a move beside it - TC-RV59e red at kunal761, se, w812h375 and in both crowded walks, green on the laptop, where a mouse is not moved; the 53 other lines green
const L=require('../lib');const R=require('../drive/review');const fs=require('fs'),path=require('path');
const BLOCKS=(process.env.CT_G482_BLOCKS||'rule,opera,crowd').split(',');
const OG=(process.env.CT_G482_GEOS||'kunal761,se,w812h375,w1280h800').split(',');const CG=(process.env.CT_G482_GEOS||'kunal761,w812h375').split(',');
const INS='0,21,47,47';

// ── the two games, with their kept engine numbers ──
const OPERA={evW:[41,34,33,38,55,54,81,90,137,139,127,118,210,208,208,204,155,192,281,289,389,496,525,526,529,542,584,602,603,626,99800,99900,99900,99950],
  ev2W:[27,43,21,52,49,63,78,112,80,148,105,125,91,240,152,242,129,202,128,363,61,514,265,549,361,593,217,623,589,1042,295,null,-464,null],
  bU:'e2e4 e7e5 g1f3 b8c6 d2d4 b8d7 c1e3 b8c6 d1f3 d6e5 f3b3 d8f6 f3b3 f8c5 b3b7 c7c6 c1g5 b8a6 c3b5 e7b4 c4b5 b8d7 e1c1 a8b8 d1d7 f6d7 h1d1 e7d6 b5d7 e6d7 b3b8 d7b8 d1d8'.split(' '),
  aU:'d2d4 e7e6 b1c3 g8f6 f1c4 e5d4 d4e5 b8d7 g2f3 b8d7 f1c4 d8d7 e1g1 d8e7 b1c3 e7b4 c1e3 a7a6 g5f6 b8a6 b3b5 e8d8 g5f6 e7c5 d1d5 d8d7 g5f6 g7g6 g5f6 e8e7 b3b7 - a2a3'.split(' ').map(x=>x==='-'?null:x),det:1};
const FXR=JSON.parse(fs.readFileSync(path.join(__dirname,'..','brilliant-fixed-tests.json'),'utf8')).regrade;
const E=require('../engine-extract');
const named=(pgn)=>pgn.replace(/\[White "[^"]*"\]/,'[White "Gateplayer"]').replace(/\[Black "[^"]*"\]/,'[Black "Opponent"]');
const GAMES={opera:{pgn:named(R.PGN_OPERA),cache:OPERA},crowd:{pgn:named(FXR.pgn),cache:FXR.cache}};
const ckey=(s)=>{let h=5381;const str=s.join(' ')+'|sf18c';for(let i=0;i<str.length;i++)h=((h<<5)+h+str.charCodeAt(i))>>>0;return 'g'+h.toString(36)+'-'+s.length;};   // chess.jsx evalCacheKeyOf, as gates 82 and 83 replicate it
for(const g of Object.values(GAMES)){const r=E.loadSANs(E.parsePGN(g.pgn));g.key=ckey(r.plies.map(p=>p.san));g.n=r.plies.length;
  g.at=r.positions.map(p=>{const o=[];for(let i=0;i<8;i++)for(let c=0;c<8;c++){const x=p.board[i][c];o.push(x?x.c+x.t:'');}return o;});}
const store=(g)=>({ct_ccuser:'gateplayer',ct_liuser:'',ct_acctask_swept:'1',ct_accts:['cc:gateplayer'],ct_acctgames:{'cc:gateplayer':[{src:'cc',acct:'gateplayer',pgn:g.pgn,white:'Gateplayer',black:'Opponent',wr:'win',tc:'blitz',date:1793640000000}]},
  ct_pool:'3',ct_bril_reset_v1:'1',ct_bril_rule:'2',ct_missed_bril:'1',ct_mybrilliancies:[],ct_mymistakes:[],ct_evalcache:{[g.key]:{...g.cache,at:Date.now()}}});

// ── reads, in the page ──
const GRAPH=()=>{const mid=(q)=>[q.left+q.width/2,q.top+q.height/2];const NAME=/^(.+), move (\d+) \((White|Black)\)$/;
  const svgs=[...document.querySelectorAll('svg')].filter(s=>[...s.querySelectorAll('[role="button"]')].some(e=>NAME.test(e.getAttribute('aria-label')||'')));
  // painted, not merely mounted: a point in its middle hit-tests to it (the app keeps screens mounted under one another)
  const s=svgs.find(s=>{const q=s.getBoundingClientRect(),[x,y]=mid(q);if(!(q.width>1&&q.height>1)||x<0||y<0||x>innerWidth||y>innerHeight)return false;const h=document.elementFromPoint(x,y);return !!h&&(h===s||s.contains(h));});if(!s)return null;
  const q=s.getBoundingClientRect();const marks=[...s.querySelectorAll('[role="button"]')].map(e=>{const m=NAME.exec(e.getAttribute('aria-label')||'');if(!m)return null;
    const kids=[...e.children].filter(c=>c.tagName!=='title').map(c=>({c,f:getComputedStyle(c).fill,k:getComputedStyle(c).stroke})).filter(x=>!(/rgba\(0, 0, 0, 0\)|transparent|none/.test(x.f)&&/none/.test(x.k)));   // the shape, not the see-through target
    const rs=kids.map(x=>x.c.getBoundingClientRect());if(!rs.length)return null;const l=Math.min(...rs.map(r=>r.left)),r=Math.max(...rs.map(r=>r.right)),t=Math.min(...rs.map(r=>r.top)),b=Math.max(...rs.map(r=>r.bottom));
    return {name:e.getAttribute('aria-label'),ply:(+m[2]-1)*2+(m[3]==='Black'?2:1),x:(l+r)/2,y:(t+b)/2};}).filter(Boolean);
  const rings=[...s.querySelectorAll('circle')].filter(c=>{const z=getComputedStyle(c);return /none|rgba\(0, 0, 0, 0\)/.test(z.fill)&&/rgb\(34, 211, 238\)/.test(z.stroke);}).map(c=>{const [x,y]=mid(c.getBoundingClientRect());return {name:'missed Brilliant',ring:true,x,y};});
  return {l:q.left,t:q.top,r:q.right,b:q.bottom,marks,rings};};
const CELLS=()=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')&&!d.closest('[data-ct="ana-wait"]')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];if(!g)return null;
  const seen=new Map();const c=[...g.children].slice(0,64).map(x=>{const im=x.querySelector('img');const s=im?(im.getAttribute('src')||''):'';if(!s)return 0;if(!seen.has(s))seen.set(s,seen.size+1);return seen.get(s);});const r=g.getBoundingClientRect();
  return {c,box:[r.left,r.top,r.width].map(v=>Math.round(v*10)/10).join(',')};};
// which position of the game is on the board: one picture for one piece, either way up
const fits=(c,f)=>{const a=new Map(),b=new Map();for(let i=0;i<64;i++){if(!c[i]!==!f[i])return false;if(!c[i])continue;if(a.has(c[i])&&a.get(c[i])!==f[i])return false;if(b.has(f[i])&&b.get(f[i])!==c[i])return false;a.set(c[i],f[i]);b.set(f[i],c[i]);}return true;};
const where=(g,r)=>{if(!r||r.c.length!==64)return null;const rev=r.c.slice().reverse();const hit=[];g.at.forEach((f,i)=>{if(fits(r.c,f)||fits(rev,f))hit.push(i);});return hit.length===1?hit[0]:null;};
const san=(g,p)=>p==null?'none':p===0?'the start':Math.ceil(p/2)+(p%2?'.':'...')+E.loadSANs(E.parsePGN(g.pgn)).plies[p-1].san;

L.run(async()=>{
  // ════════ the rule ════════
  if(BLOCKS.includes('rule')){
    const src=fs.readFileSync(process.env.CT_SRC||path.join(__dirname,'..','..','chess.jsx'),'utf8').split('\n');const line=(s)=>src.find(l=>l.startsWith(s))||'';
    let f=null,err='';try{const a=line('function graphTapMark(');if(a)f=Function(line('const GRAPH_TAP=')+a+';return graphTapMark;')();}catch(x){err=String(x).slice(0,120);}
    // marks as [half-move index, x, y]; the wanted mark for each tap worked out by hand
    const ROW=[[11,100,20],[12,110.8,30],[13,121.6,18]],T=[[ROW,100,20,11],[ROW,110.8,30,12],[ROW,121.6,18,13],[ROW,105,24.6,11],[ROW,106,25.6,12],[ROW,116,24.1,12],[ROW,117,23.1,13],[ROW,88,20,11],[ROW,87.9,20,-1],[ROW,100,7.9,-1],[ROW,160,20,-1],
      [[[3,50,8],[4,55,30]],52,14,3],[[[3,50,8],[4,55,30]],53,24,4],[[[3,50,8],[4,90,8]],70,8,-1],[[],10,10,-1]];
    const bad=f?T.map(([m,x,y,w])=>[x,y,w,f(m,x,y)]).filter(q=>q[2]!==q[3]):['no rule'];
    L.say(!!f&&!err&&bad.length===0,'TC-RV59a NODE the shipped rule names the nearest mark within 12 points, and none when none is that near ('+T.length+' taps worked out by hand)'+(f?'':' (the app has no such rule)'),{err,bad});
  }
  const run=async(geo,which)=>{const G=GAMES[which],g=geo+': '+(which==='crowd'?'the crowded game, ':'');const lap=geo==='w1280h800',side=/^w812/.test(geo);
    const b=await L.launch(L.geoOpts({geo,dev:false,name:'b482-'+which+'-'+geo,...(side?{realInsets:INS}:{}),store:store(G)}));await b.open();const boards=[];let e='';
    const at=async()=>{const r=await b.page.evaluate(CELLS);if(r)boards.push(r.box);return where(G,r);};
    const sheet=async()=>{if(await b.page.evaluate(GRAPH))return true;try{await b.tapCt('rev-more',450);}catch(x){return false;}return !!(await b.page.evaluate(GRAPH));};   // 320x568: each jump closes the sheet the graph is in
    const hit=async(x,y)=>{if(lap)await b.page.mouse.click(x,y);else await b.page.touchscreen.tap(x,y);};
    let now=null;
    try{
      await b.tile('Review');await b.settle(900);await b.page.locator('[data-ct="game-row"]').first().click({timeout:6000});await b.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:90000});await b.settle(500);
      await R.startReview(b);await b.settle(500);now=await at();
      // the graph as it stands NOW: its marks with their moves, and what lies where. Read again before every tap: the More sheet of a short phone is as tall as the move's words
      const G1=async()=>{await sheet();const m=await b.page.evaluate(GRAPH);if(!m||m.marks.length<2)return null;const marks=m.marks.slice().sort((p,q)=>p.ply-q.ply),f=marks[0],z=marks[marks.length-1],step=(z.x-f.x)/(z.ply-f.ply);
        for(const r of m.rings){const p=Math.round(f.ply+(r.x-f.x)/step),k=marks.find(q=>q.ply===p);if(k)k.alsoRing=true;else marks.push({...r,ply:p});}marks.sort((p,q)=>p.ply-q.ply);
        const dist=(k,x,y)=>Math.hypot(k.x-x,k.y-y);
        const near=(x,y)=>{const o=marks.map(k=>({k,d:dist(k,x,y)})).sort((p,q)=>p.d-q.d);if(o[0].d<=11.5&&(!o[1]||o[1].d-o[0].d>=1))return o[0].k.ply;return (o[0].d>12.5)?Math.round(f.ply+(x-f.x)/step):null;};   // null: too close to call at whole points
        return {m,marks,step,dist,near,xOf:(p)=>f.x+(p-f.ply)*step,mid:Math.round((m.t+m.b)/2),of:(p)=>marks.find(k=>k.ply===p)};};
      const g0=await G1();const marks=g0?g0.marks:[];const pairs=g0?marks.map((k,i)=>[k,marks[i+1]]).filter(([p,q])=>q&&g0.dist(p,q.x,q.y)<24):[];
      const blun=marks.find(k=>/^Blunder, move 15 \(Black\)$/.test(k.name)),aft=marks.find(k=>k.ply===31);
      L.say(marks.length>=8&&pairs.length>=4&&g0.step>0&&(which!=='opera'||(!!blun&&!!aft)),g+'TC-RV59b DENOMINATOR the graph is on the screen with '+marks.length+' marks, '+pairs.length+' pairs of them closer than 24 points, '+(g0?g0.step.toFixed(1):'-')+' points a half-move'+(which==='opera'?', among them the blunder 15...Nxd7 and 16.Qb8+ beside it':''),{marks:marks.map(k=>k.ply+' '+k.name),box:g0&&[g0.m.l,g0.m.t,g0.m.r,g0.m.b]});
      // a tap at the place `where` gives for the graph as it stands; never asked of the move that is already up. where returns [x, y, the half-move it must open] or null
      const tapTo=async(where)=>{let n=await G1();let w=n&&where(n);if(!w)return null;if(now===w[2]){try{await b.page.locator('button[aria-label="Previous move"]:visible').last().click({timeout:3000});}catch(z){}await b.settle(250);n=await G1();w=n&&where(n);if(!w)return null;}
        // A TAP IS NOT THE SECOND HALF OF A DOUBLE TAP [batch 18 #557, 24 Dec]: HM14 drops a tap that comes within 350 ms of the last one and within 24 points of it, which is
        // where the next mark of a crowd lies; without this pause every dropped tap read as "opened the move of the tap before it" (48 of 58 on 2f2179ff, 58 of 58 with it on ccbe0df9).
        await b.page.waitForTimeout(450);
        await hit(w[0],w[1]);let p=null;for(let i=0;i<14;i++){await b.page.waitForTimeout(60);p=await at();if(p===w[2])break;}now=p;return {want:w[2],got:p};};
      if(marks.length){
        const onMark=(k)=>(n)=>{const q=n.of(k.ply);return q?[Math.round(q.x),Math.round(q.y),k.ply]:null;};
        // c: the middle of every mark
        const wrong=[];for(const k of marks){const r=await tapTo(onMark(k));if(!r||r.got!==k.ply)wrong.push(k.name+' opened '+san(G,r&&r.got));if(k===blun&&(geo==='kunal761'||side))await b.shot('rv59-blunder-mark-tapped-'+geo);}
        L.say(wrong.length===0,g+'TC-RV59c a tap on the middle of each of the '+marks.length+' marks opens its own move'+(wrong.length?': '+wrong.length+' opened another ('+wrong.slice(0,4).join('; ')+')':''),{wrong});
        // d: between two marks
        const off=[];let n=0;for(const [p,q] of pairs)for(const s of [0.7,0.3]){const r=await tapTo(v=>{const a=v.of(p.ply),c=v.of(q.ply);if(!a||!c)return null;const x=Math.round(a.x+(c.x-a.x)*s),y=Math.round(a.y+(c.y-a.y)*s),w=v.near(x,y);return w==null?null:[x,y,w];});if(!r)continue;n++;if(r.got!==r.want)off.push('between '+p.name+' and '+q.name+' at '+s+': wanted '+san(G,r.want)+', opened '+san(G,r.got));}
        L.say(n>=6&&off.length===0,g+'TC-RV59d between two marks closer than 24 points a tap goes to the nearer one ('+n+' taps'+(off.length?', '+off.length+' went elsewhere: '+off.slice(0,3).join('; '):'')+')',{n,off});
        // e: away from every mark
        const free=[];for(let p=1;p<=G.n;p++){const x=Math.round(g0.xOf(p));if(marks.every(k=>Math.abs(k.x-x)>13)&&x>g0.m.l+2&&x<g0.m.r-2)free.push(p);}
        const some=free.length>4?[free[0],free[Math.floor(free.length/3)],free[Math.floor(2*free.length/3)],free[free.length-1]]:free;const miss=[];for(const p of some){const r=await tapTo(v=>[Math.round(v.xOf(p)),v.mid,p]);if(!r||r.got!==p)miss.push([san(G,p),san(G,r&&r.got)]);}
        L.say(some.length>=2&&miss.length===0,g+'TC-RV59e away from every mark a tap goes to the move under the finger ('+some.map(q=>san(G,q)).join(', ')+')',{miss,free:free.length});
        // f: along the graph
        if(some.length>=2){const pa=some[0],pb=some[some.length-1];
          if(lap){await tapTo(v=>[Math.round(v.xOf(pb)),v.mid,pb]);const v=await G1();const xa=Math.round(v.xOf(pa)),xb=Math.round(v.xOf(pb));await b.page.mouse.move(xb,v.mid);await b.page.mouse.down();for(let i=1;i<=10;i++)await b.page.mouse.move(xb+(xa-xb)*i/10,v.mid);await b.page.mouse.up();await b.settle(400);now=await at();
            L.say(now===pa,g+'TC-RV59f a mouse pressed on the graph at '+san(G,pb)+' and let go at '+san(G,pa)+' opens the move where it was let go (read: '+san(G,now)+')',{now,pa,pb});}
          else{const v=await G1();const was=await at();const cdp=await b.page.context().newCDPSession(b.page);const x0=v.m.l+(v.m.r-v.m.l)*0.8,x1=v.m.l+(v.m.r-v.m.l)*0.2,y=v.mid;
            await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:x0,y}]});for(let i=1;i<=12;i++){await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:x0+(x1-x0)*i/12,y}]});await b.page.waitForTimeout(16);}await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
            await b.settle(700);now=await at();const up=!!(await b.page.evaluate(GRAPH));L.say(was!=null&&now===was&&up,g+'TC-RV59f a finger drawn along the graph from right to left changes no move: '+san(G,was)+' before and '+san(G,now)+' after, the graph still up',{was,now,up});}}
        // g: a press that carries no place, on the earlier of two marks that overlap
        const pr=pairs.find(([p])=>!p.ring)||null;if(pr){const press=async(how)=>{const k=pr[0];if(now===k.ply)await tapTo(onMark(pr[1]));await sheet();
            await b.page.evaluate(([n,h])=>{const s=[...document.querySelectorAll('svg [role="button"]')].filter(e=>e.getAttribute('aria-label')===n).find(e=>{const q=e.ownerSVGElement.getBoundingClientRect();const x=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);return !!x&&e.ownerSVGElement.contains(x);});if(!s)return;if(h==='click')s.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,view:window}));else s.focus();},[k.name,how]);
            if(how==='enter')await b.page.keyboard.press('Enter');await b.settle(350);now=await at();return now;};
          const c1=await press('click'),c2=await press('enter');L.say(c1===pr[0].ply&&c2===pr[0].ply,g+'TC-RV59g a press with no finger behind it opens the mark\'s own move, '+pr[0].name+': a screen reader\'s click '+san(G,c1)+', Enter '+san(G,c2),{want:pr[0].ply,c1,c2});}
        else L.say(false,g+'TC-RV59g no two marks overlap here, so the press could not be asked',{});
        if(which==='crowd'){const k=marks.find(q=>q.ring||q.alsoRing);const r=k?await tapTo(onMark(k)):null;L.say(!!k&&!!r&&r.got===k.ply&&k.ply===45,g+'TC-RV59h a tap in the middle of the missed Brilliant\'s hollow ring opens its move, 23.bxc6 (read: '+san(G,r&&r.got)+')',{ring:k,r});}
      }
    }catch(x){e=String(x&&x.message||x).split('\n')[0].slice(0,200);}
    L.say(!e,g+'TC-RV59 the walk over the graph reached its end'+(e?' ('+e+')':''),e);
    L.say(boards.length>20&&new Set(boards).size===1,g+'TC-RV59i the board is where it was at all '+boards.length+' readings',[...new Set(boards)]);
    L.say(b.errs.length===0,g+'TC-RV59i zero app errors',b.errs.slice(0,3));await b.close();
  };
  if(BLOCKS.includes('opera'))for(const geo of OG)await run(geo,'opera');
  if(BLOCKS.includes('crowd'))for(const geo of CG)await run(geo,'crowd');
},'482-graph-tap-goes-to-the-nearest-mark');
