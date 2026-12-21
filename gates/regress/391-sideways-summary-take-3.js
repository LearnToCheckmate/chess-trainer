'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: every launch here passes ct_pool 3 (the pooled Stockfish path) and shares one analysis of the
// reference game (drive/review shareAnalysis); the subject is the summary's layout, not which engine graded the game.
// gates/regress/391-sideways-summary-take-3.js - THE SIDEWAYS REVIEW SUMMARY AS HE PICKED IT (TAKE 3 A): THE COACH'S TAKE ON TOP IN TWO LINES,
// ONE GRADE TABLE, SKILLS WITH THE COACH'S TWO BUTTONS BESIDE IT, THE WHOLE OF IT ON ONE SIDEWAYS SCREEN. TC-R557st1..st8.
//
// WHY [#557 RV43, batch 18 B6; jobs/sideways-review-summary-take-3-the-coachs-take-on-top-and-one-table-2026-12-20]. His notes on pictures 6 and 6b
// (no two columns; the coach's take on top and smaller; the two buttons too big) and his pick A on 6c ('beside Skills'), Sat 19 Dec: "Sideways
// summary in one flow: the coach's take on top across the whole width in 2 lines (46 points) with a more tap for longer text; then one table with
// the grades across and White and Black down, every count a 44 point tap to that move; Skills at the foot with the coach's two buttons (Train this
// opening, Sharpen with puzzles) beside it. No second column."
//
// WHAT IT READS: the bundle under test (CT_APP), the reference game (the Opera Game, drive/review PGN_OPERA) imported and on its summary, at the
// sideways sizes: 812x375 (his phone turned, the harness has no side insets; the summary pads env() left, right and bottom itself), 844x390,
// 667x375, and 730x375 with ct_safe 51,31 (the suite's inset column: it fakes a 51 top inset no phone has sideways, so the fit is NOT asserted
// there, everything else is). Everything is found by what it is: the coach's take by its words, the counts by the grade table's buttons and their
// accessible names, the two buttons by their words.
// WHAT IT ASSERTS, each line prefixed with its geometry:
//  TC-R557st1 DENOMINATOR the summary is up: the coach's take, the 10 grade names and the 20 counts (buttons whose text is a number), the two
//             coach buttons. (Asserted present on the tree before too, so it is reddened for its layout, not for a missing hook.)
//  TC-R557st2 the coach's take is on top and across the width: first below the top row, at least 90% of the content width, at most 50 tall, its
//             words clamped to two lines (the text box no taller than two lines), and its more tap drawn 44 tall when the words run longer.
//  TC-R557st3 one table, no second column: the table's 20 counts sit in two rows (White and Black, tops within 1px), the 10 grade heads in one row
//             above them, nothing beside the table, the table at least 90% of the content width; the players line and the accuracies above it.
//  TC-R557st4 every count is a 44 point tap: each of the 20 buttons draws at least 44 x 44 (or 44 tall and the full column) and its centre
//             hit-tests to itself.
//  TC-R557st5 Skills at the foot with the two buttons beside it: one row (vertical centres within 4px), all three at least 44 tall, below the table.
//  TC-R557st6 the whole summary fits one sideways screen (812x375, 844x390, 667x375): the Skills row's bottom is on screen, the scroller does not
//             scroll, there is no footer, and Start review sits in the top row, 44 tall, on screen.
//  TC-R557st7 the more tap shows the whole take (taller than two lines, reads 'less'), and tapped again folds it back to two lines.
//  TC-R557st8 a count taps to that move: White's Best count opens the moves view on a move White played that is graded Best.
//  and zero app errors.
// CT_G391_GEOS=w812h375,w844h390,w667h375,w730h375i narrows a run (a subset is never the whole gate).
// CONTROLS: gates/pairs/jobs/sideways-review-summary-take-3-the-coachs-take-on-top-and-one-table-2026-12-20.json.
// CONTROL-RECORD: 5e2f8fc4 2026-12-21 total=36 red=27 scope=trial:d36913e26719 how=THE TREE BEFORE (5e2f8fc4's chess.jsx: the upright summary sideways - the coach's take with its buttons under the players line, the grade card of ten rows, the footer): st2 to st8 red at all four geometries (st6 at the three it runs), st1 and the error lines green
// CONTROL-RECORD: c4a073a8 2026-12-21 total=36 red=15 scope=trial:bc47df7475c2 how=pairs break a-second-column-again (sideways falls back to the upright grade card): st3, st4, st5 and st6 red where they run
// CONTROL-RECORD: c4a073a8 2026-12-21 total=36 red=4 scope=trial:662d08fad12b how=pairs break counts-drawn-under-44 (the table's counts drawn 34 tall): st4 red at all four geometries
// CONTROL-RECORD: c4a073a8 2026-12-21 total=36 red=4 scope=trial:c40c9d70cbd4 how=pairs break the-footer-comes-back (the Back to games / Start review footer sideways): st6 red at the three fit sizes and one more at 730x375
const L=require('../lib');const R=require('../drive/review');
const GEOS=(process.env.CT_G391_GEOS||'w812h375,w844h390,w667h375,w730h375i').split(',');
const FIT={w812h375:1,w844h390:1,w667h375:1};
const near=(a,b,t)=>Math.abs(a-b)<=(t==null?1:t);
function read(){
  const R0=(e)=>{if(!e)return null;const q=e.getBoundingClientRect();if(q.width<1||q.height<1)return null;return {l:q.left,t:q.top,r:q.right,b:q.bottom,w:q.width,h:q.height,cx:q.left+q.width/2,cy:q.top+q.height/2};};
  const sum=document.querySelector('[data-ct="rev-summary"]');if(!sum)return {sum:false};
  const all=[...sum.querySelectorAll('*')];
  const leafTxt=(re)=>all.find(e=>e.children.length===0&&re.test((e.textContent||'').trim()));
  const lab=leafTxt(/^Coach.s take$/);let coach=lab;while(coach&&coach!==sum){const c=getComputedStyle(coach);if(parseFloat(c.borderTopWidth)>0&&c.borderTopStyle!=='none')break;coach=coach.parentElement;}if(coach===sum)coach=null;
  const txt=lab&&lab.parentElement;const lh=txt?parseFloat(getComputedStyle(txt).lineHeight)||19:19;const _ts=txt?getComputedStyle(txt):null;const _pad=_ts?(parseFloat(_ts.paddingTop)+parseFloat(_ts.paddingBottom)):0;
  const btns=[...sum.querySelectorAll('button')];
  const more=coach?[...coach.querySelectorAll('button')].find(b=>/^(more|less)/.test((b.innerText||'').trim())):null;
  const GR=['Brilliant','Great','Best','Excellent','Good','Book','Inaccuracy','Miss','Mistake','Blunder'];
  // the counts BY WHAT THEY ARE (CLAUDE.md #432): the summary's buttons whose whole text is a number - the same 20 on the tree before (two per
  // grade row) and after (one table) - never only by the accessible names this job gave them
  const counts=btns.filter(b=>/^\d+$/.test((b.innerText||'').trim())&&!b.closest('[data-ct="rev-skills"]'));
  const cnt=counts.map((b,i)=>{const q=R0(b);const h=q&&document.elementFromPoint(q.cx,q.cy);return {lab:b.getAttribute('aria-label')||('count '+(i+1)),r:q,hit:!!h&&(h===b||b.contains(h))};}).filter(x=>x.r);
  const own=(e)=>[...e.childNodes].filter(n=>n.nodeType===3).map(n=>n.nodeValue).join('').trim();
  const heads=GR.map(g=>all.find(e=>own(e)===g&&!e.closest('[data-ct="rev-skills"]'))).filter(Boolean).map(e=>R0(e)).filter(Boolean);
  let table=counts[0]?counts[0].parentElement:null;
  const skills=btns.find(b=>/^Skills/.test((b.innerText||'').trim()));
  const train=btns.find(b=>/^Train this opening$/.test((b.innerText||'').trim())),sharpen=btns.find(b=>/^Sharpen with puzzles$/.test((b.innerText||'').trim()));
  const top=document.querySelector('[data-ct="rev-summary-top"]');
  const start=btns.find(b=>/^Start review/.test((b.innerText||'').trim()));
  const foot=document.querySelector('[data-ct="rev-summary-foot"]');
  const players=leafTxt(/ vs /);
  const sc=sum.querySelector('.scroll');const col=sc?sc.firstElementChild:null;
  return {sum:true,vw:innerWidth,vh:innerHeight,coach:R0(coach),txt:R0(txt),lh,txtFull:txt?(txt.scrollHeight>txt.clientHeight+1):null,txtClient:txt?(txt.clientHeight-_pad):null,more:R0(more),moreTxt:more?(more.innerText||'').trim():null,
    cnt,heads,table:R0(table),skills:R0(skills),train:R0(train),sharpen:R0(sharpen),top:R0(top),start:R0(start),startInTop:!!(start&&top&&top.contains(start)),foot:R0(foot),players:R0(players),
    col:R0(col),sc:sc?{sh:sc.scrollHeight,ch:sc.clientHeight}:null};
}
L.run(async()=>{
  R.shareAnalysis(true);
  for(const geo of GEOS){const P=geo+' ';
    const b=await L.launch(L.geoOpts({geo,name:'391-'+geo,store:{ct_pool:'3'}}));await b.open();
    let ok=true;try{await R.ensureReview(b,'opera');await b.settle(1200);}catch(e){ok=false;L.note(P+'review: '+String(e).slice(0,140));}
    const m=ok?await b.page.evaluate(read):{sum:false};
    const den=m.sum&&!!m.coach&&m.cnt&&m.cnt.length===20&&m.heads.length===10&&!!m.train&&!!m.sharpen;
    L.say(den,P+'TC-R557st1 DENOMINATOR the summary is up: the coach\'s take '+!!m.coach+', '+(m.cnt?m.cnt.length:0)+' counts under '+(m.heads?m.heads.length:0)+' grade heads, the Skills row '+!!m.skills+', the two buttons '+!!m.train+'/'+!!m.sharpen,{});
    if(!den){L.say(b.errs.length===0,P+'zero app errors ('+b.errs.length+')',b.errs.slice(0,3));await b.close();continue;}
    const cw=m.col.w;
    const c2=m.coach.t>=m.top.b-0.5&&m.coach.t<(m.players?m.players.t:1e9)&&m.coach.t<m.table.t&&m.coach.w>=cw*0.9&&m.coach.h<=50&&m.txtClient<=2*m.lh+1&&(!m.txtFull||(!!m.more&&m.more.h>=44-0.5));
    L.say(c2,P+'TC-R557st2 the coach\'s take on top across the width: at '+Math.round(m.coach.t)+' under the top row ('+Math.round(m.top.b)+'), '+Math.round(m.coach.w)+' of '+Math.round(cw)+' wide, '+Math.round(m.coach.h)+' tall, its words '+m.txtClient+'px (two lines of '+m.lh+'), more tap '+(m.more?Math.round(m.more.h)+' tall':'(none)')+(m.txtFull?' (the words run longer)':''),{coach:m.coach,more:m.more});
    // two rows of ten, by position: the distinct tops of the 20 counts (within 1px)
    const tops=[];m.cnt.forEach(x=>{if(!tops.some(t=>near(t,x.r.t,1)))tops.push(x.r.t);});tops.sort((a,b)=>a-b);
    const W=m.cnt.filter(x=>near(x.r.t,tops[0],1)).map(x=>x.r),B=m.cnt.filter(x=>tops.length>1&&near(x.r.t,tops[1],1)).map(x=>x.r);
    const rowW=tops.length===2&&W.length===10,rowB=tops.length===2&&B.length===10;
    const headRow=m.heads.length===10&&!!W[0]&&!!B[0]&&m.heads.every(h=>near(h.t,m.heads[0].t,2))&&m.heads.every(h=>h.b<=Math.min(W[0].t,B[0].t)+0.5);
    const beside=m.table.w>=cw*0.9;
    L.say(rowW&&rowB&&headRow&&beside&&!!m.players&&m.players.b<=m.heads[0].t+0.5,P+'TC-R557st3 one table, no second column: the 20 counts on '+tops.length+' row(s) ('+tops.map(Math.round).join(', ')+'), White '+W.length+' and Black '+B.length+', the 10 heads above at '+Math.round(m.heads[0].t)+', the table '+Math.round(m.table.w)+' of '+Math.round(cw)+' wide, the players line above it',{rowW,rowB,headRow,table:m.table});
    const small=m.cnt.filter(x=>!(x.r.h>=44-0.5&&x.r.w>=Math.min(44,x.r.w)-0.5&&x.r.w>=40)||!x.hit).map(x=>x.lab+' '+Math.round(x.r.w)+'x'+Math.round(x.r.h)+(x.hit?'':' (covered)'));
    L.say(small.length===0&&m.cnt.every(x=>x.r.h>=44-0.5),P+'TC-R557st4 every count is a 44 point tap that owns its centre: '+(small.length?small.join('; '):'all 20 at least '+Math.round(Math.min(...m.cnt.map(x=>x.r.w)))+'x'+Math.round(Math.min(...m.cnt.map(x=>x.r.h)))),{small});
    const s5=!!m.skills&&[m.skills,m.train,m.sharpen].every(r=>r.h>=44-0.5&&near(r.cy,m.skills.cy,4))&&m.skills.r<=m.train.l+0.5&&m.skills.t>=Math.max(W[0].b,B[0].b)-0.5;
    L.say(s5,P+'TC-R557st5 Skills at the foot with the two buttons beside it: Skills '+(m.skills?Math.round(m.skills.l)+'..'+Math.round(m.skills.r):'(no row)')+', Train '+Math.round(m.train.l)+', Sharpen '+Math.round(m.sharpen.l)+', centres '+[m.skills,m.train,m.sharpen].map(r=>r?Math.round(r.cy):'-').join('/')+', heights '+[m.skills,m.train,m.sharpen].map(r=>r?Math.round(r.h):'-').join('/'),{});
    if(FIT[geo])L.say(!!m.skills&&m.skills.b<=m.vh+0.5&&m.sharpen.b<=m.vh+0.5&&!!m.sc&&m.sc.sh<=m.sc.ch+1&&!m.foot&&!!m.start&&m.startInTop&&m.start.h>=44-0.5&&m.start.r<=m.vw+0.5,P+'TC-R557st6 the whole summary fits one sideways screen: the Skills row ends at '+(m.skills?Math.round(m.skills.b):'(no Skills row)')+' of '+m.vh+', the scroller '+(m.sc&&m.sc.sh)+' in '+(m.sc&&m.sc.ch)+', footer '+(m.foot?'present':'none')+', Start review in the top row '+m.startInTop+' ('+(m.start?Math.round(m.start.h):'-')+' tall)',{skills:m.skills,sc:m.sc});
    else L.note(P+'TC-R557st6 NOT ASSERTED here: ct_safe 51,31 fakes a 51 top inset a phone does not have sideways (the summary honours it, so 51px of the 375 are gone)');
    // st7: the more tap
    if(m.more){let o=null,c=null;try{await b.page.locator('[data-ct="rev-summary"] button',{hasText:/^more/}).first().click();await b.settle(400);o=await b.page.evaluate(read);await b.page.locator('[data-ct="rev-summary"] button',{hasText:/^less/}).first().click();await b.settle(400);c=await b.page.evaluate(read);}catch(e){L.note(P+'more: '+String(e).slice(0,100));}
      L.say(!!o&&!!c&&o.txtClient>2*o.lh+1&&/^less/.test(o.moreTxt||'')&&c.txtClient<=2*c.lh+1&&/^more/.test(c.moreTxt||''),P+'TC-R557st7 more shows the whole take ('+(o&&o.txtClient)+'px, "'+(o&&o.moreTxt)+'") and less folds it back to two lines ('+(c&&c.txtClient)+'px)',{});}
    else L.say(!m.txtFull&&m.txtClient<=2*m.lh+1,P+'TC-R557st7 the take fits two lines here ('+m.txtClient+'px of '+(2*m.lh)+'), so no more tap is offered and none is needed',{});
    // st8: a count taps to its move - the move it lands on is White's first Best (the app's own rule: the first move of that side and grade)
    {let moved=null;try{await b.page.locator('[data-ct="rev-summary"] button[aria-label^="White Best:"]').first().click();await b.settle(1400);
        moved=await b.page.evaluate(()=>{const rv=window.__ctReview;const sm=!!document.querySelector('[data-ct="rev-summary"]');const strip=!!document.querySelector('[data-ct="strip-row"]');
          const cur=document.querySelector('[data-mstrip] [data-cur="1"]');const S=rv&&rv.summary,an=(rv&&rv.analysis)||[],base=(rv&&rv.plyBase)||0;let want=-1;
          for(let i=0;i<an.length;i++){const white=((i+base)%2)===0;const lab=i<((S&&S.book)||0)?'Book':(an[i]&&an[i].cls&&an[i].cls.label);if(white&&lab==='Best'){want=i;break;}}
          const san=want>=0&&rv.plies[want]?String(rv.plies[want].san||rv.plies[want]):null;
          return {sm,strip,cur:cur?(cur.textContent||'').trim():null,want,san,dest:san?san.replace(/[+#=QRBN]+$/,'').slice(-2):null};});}catch(e){L.note(P+'count tap: '+String(e).slice(0,100));}
      L.say(!!moved&&!moved.sm&&moved.strip&&moved.want>=0&&!!moved.cur&&moved.cur.indexOf(moved.dest)>=0,P+'TC-R557st8 White\'s Best count opens the moves view on White\'s first Best move: summary gone '+(moved&&!moved.sm)+', the move line up '+(moved&&moved.strip)+', current move "'+(moved&&moved.cur)+'" against ply '+(moved&&moved.want+1)+' '+(moved&&moved.san),{moved});}
    L.say(b.errs.length===0,P+'zero app errors ('+b.errs.length+')',b.errs.slice(0,3));
    await b.close();
  }
},'391-sideways-summary-take-3');
