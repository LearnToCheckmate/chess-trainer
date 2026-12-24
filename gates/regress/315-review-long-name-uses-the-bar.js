'use strict';
// gates/regress/315-review-long-name-uses-the-bar.js - A LONG PLAYER NAME IN REVIEW IS WHOLE WHERE THE BAR HAS ROOM, AND CUT (AT ITS SMALLEST
// STEP, WITH AN ELLIPSIS) ONLY WHERE IT HAS NONE. AUD-R05, jobs/the-review-top-player-name-is-cut-while-its-bar-has-room-aud-r05-2026-12-01,
// #554 seat B5. TC-R566a..f.
// THE DEFECT, MEASURED ON b413437a's TREE BEFORE (6464ef4c's bundle de6b994922db, the same bar): the Opera game with Black pasted as
// 'Duke Karl of Brunswick / Count Isouard' needs 309px at 14px; the top bar showed 276 of it at kunal761, 218 at kunal730, 163 at 320x568 and
// 184 at 375x568, always with an ellipsis, while the bar's second line (the captured pieces, 311 / 253 / 198 / 219 wide) used 0-102px. The
// rating (28.9px) sat beside the name on the first line. THE FIX: in the upright Review the rating moves to the END of the captured-pieces
// line, and the name steps down from its size (clamp(14px,3.2vw,16px)) one pixel at a time to 14 at the least before the ellipsis may cut it.
// The bars keep their heights and the board does not move.
// WHAT IT READS: the bundle under test (CT_APP), the Opera game with that pasted Black name, the moves view at plies 0, 16 and 31, at
// kunal761, kunal730, 320x568 (se) and 375x568 (short375). Black is the top bar and White the bottom one.
//  TC-R566a at kunal761 (his phone) the long name is WHOLE (scrollWidth <= clientWidth) in the top bar at every ply.
//  TC-R566b at kunal730, 320x568 and 375x568, where the name's line is narrower than the name even with the rating gone (253, 198 and 219
//           against 309 needed: at kunal730 the top bar also holds back and the menu), the name IS cut (so the case is not vacuous) and only
//           at its smallest step: font 14px, text-overflow ellipsis.
//  TC-R566c each bar's rating is on its captured-pieces line, uncut, inside the bar and the screen, and clear of the pieces and the +N count.
//  TC-R566d the bars keep their heights and the board its width and top - the figures of the tree before, read from de6b994922db.
//  TC-R566e a name that fits is whole at its full step: the bottom bar's short White name ('Jsmiller1112').
//  TC-R566f zero app errors.
//  TC-R566g [batch 18 B4, Thu 24 Dec 2026: the finished screens laid beside his pictures, and B3's store picture at 360x640] where the bar under the board is a low one (32 at 320x568 and 375x568, 38 at
//           360x640) two lines reach from edge to edge, and the board cut the top of the name: there the lower player's name, the pieces he took and his rating stand in ONE line, the name's ink inside
//           the bar with nothing painted over it, every piece whole or under the next one, and TC-R566d still holds the bars' heights and the board's place. The bar above keeps two closer lines beside
//           Back, More and the menu where one would crowd the pieces; its pieces overlap closer and none is cut. No control has run for it yet.
// KNOW ITS LIMIT: clamp(14px,3.2vw,16px) is already 14 at every width under 438, so on a phone the step-down has nothing to do and TC-R566b
// passes on the tree before too (it pins that the cut, where it stays, is at 14 with an ellipsis). What moves a phone is the rating.
// CONTROL-RECORD: b413437a 2026-12-02 total=29 red=9 scope=trial:0a3f1d3fcd5b how=#554 AUD-R05 (seat B5): b413437a's chess.jsx, before the change (the rating on the name's line) - TC-R566a red at kunal761 (276 of 309 shown) and TC-R566c red for both bars at all four geometries (the rating on the name line); TC-R566b, d, e and f green
// CONTROL-RECORD: b99f9465 2026-12-08 total=29 red=9 scope=trial:6e86332712d5 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16): the tree its old record meant (b413437a's chess.jsx, before the gate existed): the long name is cut in the review bar and the rating sits on the name line - red: TC-R566a, TC-R566c; run against the trial bundle with CT_SRC that tree's chess.jsx
// CONTROL-RECORD: 01505d20 2026-12-11 total=29 red=1 scope=trial:73eff6f2a05f how=#555 B2x, THE SUBJECT REMOVED: the tree before the one board height (a33b4ddf's chess.jsx) - the re-keyed TC-R566d kunal761 line red (375@118 at plies 0, 16 and 31 against 225.5), every other line green; the #555 bundle c8766586b794 29/0
const L=require('../lib');const R=require('../drive/review');
const LONG='Duke Karl of Brunswick / Count Isouard';
// the tree before's figures, read from de6b994922db (6464ef4c's chess.jsx; b413437a's bar is the same): bar heights top/bottom and the board
// #555 RE-KEYED at kunal761 ONLY, TO THE ONE BOARD HEIGHT [jobs/the-board-starts-at-one-height-on-every-screen-with-a-board-2026-12-09, his q18;
// gate 344]: Review's board now starts at 225.5 there (was 118), MEASURED at plies 0, 16 and 31 on the #555 bundle c8766586b794, bars still
// 46/46; the 118 reads on a trial of a33b4ddf's chess.jsx (73eff6f2a05f, the tree before that job). kunal730, se and short375 read their old
// figures on that bundle and are unchanged. The question is the same - the rating's move does not move the bars or the board.
const BEFORE={kunal761:{bt:46,bb:46,w:375,top:225.5},kunal730:{bt:46,bb:46,w:375,top:72},se:{bt:32,bb:32,w:320,top:58},short375:{bt:32,bb:32,w:341,top:58},w360:{bt:38,bb:38,w:360,top:64} /* batch 18 B4: 360x640, a common small Android; as in B3's store picture of the tree before */};
const read=(b)=>b.page.evaluate(()=>{
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];const gr=g&&g.getBoundingClientRect();
  const bar=(k)=>{const e=document.querySelector('[data-ct="pbar-'+k+'"]');if(!e)return null;const br=e.getBoundingClientRect();
    const nm=[...e.querySelectorAll('span')].find(s=>s.children.length===0&&/Duke|Karl|Jsmiller/.test(s.textContent||''));
    const ra=e.querySelector('[data-ct^="pbar-rating-"]');const tk=e.querySelector('[data-ct^="pbar-taken-"]');
    const rr=ra&&ra.getBoundingClientRect();const tkr=tk&&tk.getBoundingClientRect();
    const others=tk?[...tk.children].filter(c=>c!==ra).map(c=>c.getBoundingClientRect().right):[];
    const ink=nm?(()=>{const g=document.createRange();g.selectNodeContents(nm);const q=g.getBoundingClientRect();return {l:q.left,t:q.top,r:q.right,b:q.bottom};})():null;
    const over=ink?[0.1,0.5,0.9].filter(f=>{const h=document.elementFromPoint(ink.l+(ink.r-ink.l)*f,ink.t+1.5);return !(h&&e.contains(h));}).length:null;   // how many of three points along the name's top belong to something else
    const men=[...e.querySelectorAll('[data-ct^="pbar-takenpc-"]>span')].map(x=>x.getBoundingClientRect());
    return {h:Math.round(br.height*10)/10,l:br.left,r:br.right,t:br.top,b:br.bottom,ink,over,takenR:tkr?tkr.right:null,line:tkr?{t:tkr.top,b:tkr.bottom}:null,men:men.map(q=>({l:q.left,r:q.right})),
      name:nm?{txt:nm.textContent,cw:nm.clientWidth,sw:nm.scrollWidth,fs:parseFloat(getComputedStyle(nm).fontSize),to:getComputedStyle(nm).textOverflow}:null,
      rating:ra?{txt:(ra.textContent||'').trim(),inTaken:!!(tk&&tk.contains(ra)),cw:ra.clientWidth,sw:ra.scrollWidth,l:rr.left,r:rr.right,t:rr.top,b:rr.bottom,
        tkl:tkr&&tkr.left,tkr:tkr&&tkr.right,otherR:others.length?Math.max(...others):null}:null};};
  return {top:bar('top'),bottom:bar('bottom'),board:gr?{w:+gr.width.toFixed(1),top:+gr.top.toFixed(1)}:null,vw:innerWidth,vh:innerHeight};});
L.run(async()=>{
  for(const geo of ['kunal761','kunal730','se','short375','w360']){
    R.operaBlack(LONG);
    const b=await L.launch(L.geoOpts({geo,store:R.SEED,name:'g315-'+geo}));await b.open();let ok=true;const rs=[];
    try{await R.ensureReview(b,'opera');await R.startReview(b);}catch(e){ok=false;L.note(geo+': review not reached: '+String(e).slice(0,120));}
    if(ok)for(const ply of [0,16,31]){try{await R.goPly(b,ply);await b.settle(500);const r=await read(b);r.ply=ply;rs.push(r);}catch(e){L.note(geo+' ply '+ply+': '+String(e).slice(0,120));}}
    const nm=rs.map(r=>r.top&&r.top.name);const fig=rs.map(r=>r.top&&r.top.name&&(r.top.name.cw+'/'+r.top.name.sw+'@'+r.top.name.fs)).join(', ');
    L.say(rs.length===3&&nm.every(n=>n&&n.txt===LONG),'TC-R566 '+geo+': the top bar carries the pasted long name at plies 0, 16 and 31 ('+rs.length+' read)');
    if(geo==='kunal761')
      L.say(rs.length===3&&nm.every(n=>n&&n.sw<=n.cw),'TC-R566a '+geo+': the long name is whole in the top bar at every ply (shown/needed@px: '+fig+')');
    else
      L.say(rs.length===3&&nm.every(n=>n&&n.sw>n.cw&&n.fs===14&&n.to==='ellipsis'),'TC-R566b '+geo+': the name is cut only at its smallest step, 14px with an ellipsis (shown/needed@px: '+fig+')');
    for(const side of ['top','bottom']){
      const ra=rs.map(r=>r[side]&&r[side].rating);
      const good=(r,a)=>!!a&&a.inTaken&&/^\d{3,4}$/.test(a.txt)&&a.sw<=a.cw&&a.l>=r[side].l-0.5&&a.r<=r[side].r+0.5&&a.t>=r[side].t-0.5&&a.b<=r[side].b+0.5&&a.l>=0&&a.r<=r.vw+0.5&&a.b<=r.vh+0.5&&(a.otherR==null||a.l>=a.otherR+0.5);
      L.say(rs.length===3&&rs.every((r,k)=>good(r,ra[k])),'TC-R566c '+geo+' '+side+': the rating sits on the captured-pieces line, uncut, inside the bar and the screen, clear of the pieces ('+ra.map(a=>a&&(a.txt+(a.inTaken?' on the pieces line':' on the name line')+' '+Math.round(a.l)+'-'+Math.round(a.r)+(a.otherR!=null?' after '+Math.round(a.otherR):''))).join('; ')+')');
    }
    const B=BEFORE[geo];
    L.say(rs.length===3&&rs.every(r=>r.top&&r.bottom&&Math.abs(r.top.h-B.bt)<0.6&&Math.abs(r.bottom.h-B.bb)<0.6&&r.board&&Math.abs(r.board.w-B.w)<0.6&&(B.top==null||Math.abs(r.board.top-B.top)<0.6)),
      'TC-R566d '+geo+': the bars keep their heights ('+B.bt+'/'+B.bb+') and the board its place ('+B.w+' wide'+(B.top!=null?' at '+B.top:'')+') - read '+rs.map(r=>(r.top&&r.top.h)+'/'+(r.bottom&&r.bottom.h)+' '+(r.board&&(r.board.w+'@'+r.board.top))).join(', '));
    const wn=rs.map(r=>r.bottom&&r.bottom.name);
    L.say(rs.length===3&&wn.every(n=>n&&n.sw<=n.cw&&n.fs===Math.max(14,Math.min(16,rs[0].vw*0.032))),'TC-R566e '+geo+': a name that fits stays whole at its full step ('+wn.map(n=>n&&(n.txt+' '+n.cw+'/'+n.sw+'@'+n.fs)).join(', ')+')');
    if(['se','short375','w360'].includes(geo)){const lo=rs.map(r=>r.bottom);const mid=(x)=>(x.t+x.b)/2;
      L.say(rs.length===3&&lo.every(x=>x&&x.ink&&x.line&&x.ink.t>=x.t-0.5&&x.ink.b<=x.b+0.5&&x.over===0&&Math.abs(mid(x.ink)-mid(x.line))<=2&&x.line.t>=x.t&&x.line.b<=x.b&&x.name.sw<=x.name.cw)&&lo.some(x=>x&&x.men.length>=2)&&lo.every(x=>x.men.every((q,k)=>q.l>=x.ink.r+4&&q.r<=(x.rating?x.rating.l:x.r)&&(k===0||q.l>x.men[k-1].l+3))),
        'TC-R566g '+geo+': the lower player\'s name, pieces and rating are one line inside the bar, nothing over the name ('+lo.map((x,k)=>'ply '+rs[k].ply+': the name '+(x&&x.ink&&(Math.round(x.ink.t*10)/10+'..'+Math.round(x.ink.b*10)/10))+' in a bar '+(x&&(Math.round(x.t*10)/10+'..'+Math.round(x.b*10)/10))+', the pieces\' line '+(x&&x.line&&(Math.round(x.line.t*10)/10+'..'+Math.round(x.line.b*10)/10))+', '+(x&&x.men.length)+' pieces, '+(x&&x.over)+' of 3 points covered').join('; ')+')');}
    if(['se','short375','w360'].includes(geo)){const up=rs.map(r=>r.top);L.say(up.length===3&&up.some(x=>x&&x.men.length>=2)&&up.every(x=>x&&x.ink&&x.ink.t>=x.t-0.5&&x.men.every(q=>x.takenR==null||q.r<=x.takenR+0.5)),
        'TC-R566g '+geo+': in the bar above no piece is cut beside the menu and the name is inside the bar ('+up.map((x,k)=>'ply '+rs[k].ply+': '+(x&&x.men.length)+' pieces to '+(x&&x.men.length?Math.round(x.men[x.men.length-1].r):'-')+' of '+(x&&x.takenR&&Math.round(x.takenR))).join('; ')+')');}
    L.say(b.errs.length===0,'TC-R566f '+geo+': zero app errors',b.errs.slice(0,3));
    R.operaBlack(null);await b.close();
  }
},'315-review-long-name-uses-the-bar');
