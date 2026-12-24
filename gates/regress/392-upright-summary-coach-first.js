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
//  TC-R557su3 the more tap: drawn 44 tall when there is more to read (there is for this game at every size here); tapped, the take
//             shows every line and reads 'less'; tapped again, two lines. RE-KEYED RV85 (batch 18): the first part of the take is made to fit the two lines, and what is behind
//             the tap is the parts after it, so the tap no longer waits for words that run over. AS STRONG AGAIN [#557 B36, 24 Dec 2026]: with that the line stopped asking whether there
//             was anything behind the tap at all. It asks now for what RV85 made of it: closed, the words are the first part, whole in the two lines from 375 wide on (at 320 they may end in
//             three dots); opened, the same words come first and more words after them, every line shown; closed again, the first part alone.
//  TC-R557su4 the first screen at 375x761: at least SIX grade rows lie whole above the footer (four before his pick; three in this harness).
//             At 320x568 and 390x844 the count is printed, and the first grade row must be whole above the footer.
//  TC-R557su5 the two buttons sit just above Skills: below the last grade row, above the Skills panel, the gap to Skills at most 24px, each 44 tall.
//  TC-R557su6 every count stays a 44 point tap (each grade row's two cells at least 44 tall).
//  and zero app errors.
//
// HIS OWN GAMES, ADDED BY RV69 [#557 batch 18, B8; the finding of Wed 23 Dec 2026, story US-R337]. The Opera Game is PASTED above, and a pasted game has no side. For every game of
// his own the summary drew one more box, 63 to 83 tall, between the opening and the grades: four whole grade rows on his first screen, not the six he picked, one at 320x568, and
// this gate was green. So the same lines now also run on four games of a listed account (drive/review OWN_GAMES: won and lost, as White and as Black), at the three sizes and in the
// Home Screen app (375x812, insets 51 and 31):
//  TC-RV69e DENOMINATOR it is his own game: the side he played, and only that one, is marked YOU over its accuracy.
//  TC-RV69f one box of words: no text stands between the opening's line and the accuracies (read by where text is painted, never by the old box's hook).
//  TC-RV69g his own game shows as many whole grade rows on the first screen as the pasted one does, at every size: six at 375x761 and in the Home Screen app.
// CT_G392_OWN=kunal761,app,se,390 narrows the own games' sizes ('none' leaves them out).
// CT_G392_GEOS=kunal761,app,se,390 narrows a run ('none' leaves the pasted game out; a subset is never the whole gate).
// CONTROLS: gates/pairs/jobs/the-upright-review-summary-puts-the-coachs-take-first-2026-12-20.json.
// CONTROL-RECORD: 5e2f8fc4 2026-12-21 total=22 red=11 scope=trial:d36913e26719 how=THE TREE BEFORE (5e2f8fc4's chess.jsx: the coach's take under the players line, four lines with its buttons inside it): su2, su3, su5 red at all three sizes, su4 at 375x761 (3 rows) and 320x568 (0 rows)
// CONTROL-RECORD: c4a073a8 2026-12-21 total=22 red=3 scope=trial:e0034b5bc42b how=pairs break coach-take-below-the-grades: su2 red at all three sizes
// CONTROL-RECORD: c4a073a8 2026-12-21 total=22 red=4 scope=trial:a17d224893bb how=pairs break buttons-back-in-the-coach-take: su5 red at all three sizes, su4 at 375x761
// CONTROL-RECORD: c4a073a8 2026-12-21 total=22 red=7 scope=trial:978dd1e5f84c how=pairs break coach-take-not-clamped: su2 and su3 at all three sizes, su4 at 375x761
const L=require('../lib');const R=require('../drive/review');
const only=(v,d)=>v==='none'?[]:(v||d).split(',');
const GEOS=only(process.env.CT_G392_GEOS,'kunal761,app,se,390'),OWNGEOS=only(process.env.CT_G392_OWN,'kunal761,app,se,390');   // app and his own games: RV69
const LBL={kunal761:'375x761',se:'320x568','390':'390x844',app:'the Home Screen app 375x812'};
const SIX={kunal761:1,app:1};   // his phone, in the browser and as the app: six whole rows, his pick
const wholeRows={};   // the pasted game's count at each size, which his own games are held to (TC-RV69g)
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
  // RV69: the side marked his, by the word YOU beside White or Black over the accuracies; and every line of text painted between the opening's line and the accuracies
  const nameOf=(n)=>all.filter(e=>e.children.length===0&&(e.textContent||'').trim()===n&&e.parentElement&&/^(White|Black)(\s*YOU)?$/.test((e.parentElement.innerText||'').replace(/\s+/g,' ').trim())&&e.getBoundingClientRect().width>1).sort((p,q)=>p.getBoundingClientRect().top-q.getBoundingClientRect().top)[0]||null;
  const hw=nameOf('White'),hb=nameOf('Black');const you=[hw,hb].map(e=>!!e&&/YOU/.test(e.parentElement.innerText||''));
  const own=(e)=>[...e.childNodes].filter(n=>n.nodeType===3).map(n=>n.nodeValue).join('').trim();
  const open=all.filter(e=>/^\u{1F4D6}/u.test((e.textContent||'').trim())).sort((p,q)=>p.textContent.length-q.textContent.length)[0]||players;   // the opening's line starts with the book
  const from=open?open.getBoundingClientRect().bottom:null,to=hw?hw.getBoundingClientRect().top:null;
  const between=(from!=null&&to!=null)?all.filter(e=>own(e)).map(e=>({t:own(e),q:e.getBoundingClientRect()})).filter(x=>x.q.width>1&&x.q.height>1&&x.q.top>=from-1&&x.q.bottom<=to+1).map(x=>x.t):null;
  return {you,between,take:txt?((txt.innerText||'').replace(/\s+/g,' ').replace(/^\s*Coach.s take\s*/,'').trim()):null,sum:true,vh:innerHeight,coach:R0(coach),txtH:txt?txt.clientHeight-pad:null,lh,over:txt?txt.scrollHeight>txt.clientHeight+1:null,more:R0(more),moreTxt:more?(more.innerText||'').trim():null,
    rows:rows.map(d=>({r:R0(d),cells:[...d.querySelectorAll(':scope > button')].map(R0)})),train:R0(train),sharpen:R0(sharpen),skills:R0(sk),foot:R0(foot),top:R0(top),players:R0(players)};
}
L.run(async()=>{
  R.shareAnalysis(true);
  // one summary, line by line: the pasted game's (own null), or one of his own (own a row of drive/review OWN_GAMES)
  const cell=async(b,geo,P,ok,own)=>{
    const m=ok?await b.page.evaluate(read):{sum:false};
    const noLesson=!!own&&own.game!=='opera';   /* RV69: his long endgame's opening has no lesson, so the summary offers Sharpen with puzzles alone */
    const den=m.sum&&!!m.coach&&m.rows.length===10&&(!!m.train||noLesson)&&!!m.sharpen&&!!m.skills&&!!m.foot;
    L.say(den,P+'TC-R557su1 DENOMINATOR the summary is up: the coach\'s take '+!!m.coach+', '+(m.rows?m.rows.length:0)+' grade rows, the two buttons '+!!m.train+'/'+!!m.sharpen+', Skills '+!!m.skills+', the footer '+!!m.foot,{});
    if(!den)return;
    if(own){
      L.say(m.you[own.side==='w'?0:1]&&!m.you[own.side==='w'?1:0],P+'TC-RV69e DENOMINATOR it is his own game: the side marked YOU is '+(m.you[0]&&!m.you[1]?'White':m.you[1]&&!m.you[0]?'Black':'neither or both')+', and he played '+(own.side==='w'?'White':'Black'),m.you);
      L.say(!!m.between&&m.between.length===0,P+'TC-RV69f one box of words: '+(m.between?(m.between.length?'between the opening and the accuracies stands "'+m.between.join(' ').slice(0,140)+'"':'nothing stands between the opening and the accuracies'):'the opening or the accuracies were not read')+'; the take reads "'+(m.take||'').slice(0,90)+'"',m.between);
    }
    L.say(m.coach.t>=m.top.b-0.5&&m.coach.t-m.top.b<=16&&!!m.players&&m.coach.b<=m.players.t+0.5&&m.coach.h<=50&&m.txtH<=2*m.lh+1,P+'TC-R557su2 the coach\'s take comes first: at '+Math.round(m.coach.t)+' under the top row ('+Math.round(m.top.b)+'), above the players line ('+(m.players?Math.round(m.players.t):'-')+'), '+Math.round(m.coach.h)+' tall, its words '+m.txtH+'px (two lines of '+m.lh+')',{coach:m.coach});
    {let o=null,c=null;if(m.more){try{await b.page.locator('[data-ct="rev-summary"] button',{hasText:/^more/}).first().click();await b.settle(400);o=await b.page.evaluate(read);await b.page.locator('[data-ct="rev-summary"] button',{hasText:/^less/}).first().click();await b.settle(400);c=await b.page.evaluate(read);}catch(e){L.note(P+'more: '+String(e).slice(0,100));}}
      const wd=(x)=>x?x.split(' ').length:0,first=m.take||'',after=o&&(o.take||'').startsWith(first)?wd(o.take.slice(first.length).trim()):0;
      L.say(!!m.more&&m.more.h>=44-0.5&&!!o&&o.txtH>2*o.lh+1&&/^less/.test(o.moreTxt||'')&&!!c&&c.txtH<=2*c.lh+1&&/^more/.test(c.moreTxt||'')&&wd(first)>=3&&(!m.over||geo==='se')&&after>=3&&!o.over&&c.take===first,
        P+'TC-R557su3 the more tap: closed, "'+first+'"'+(m.over?' runs over its two lines':' is whole in its two lines')+', more drawn '+(m.more?Math.round(m.more.h):'-')+' tall; tapped, '+(o&&o.txtH)+'px reading "'+(o&&o.moreTxt)+'", '+after+' words more after them'+(o&&o.over?', NOT ALL SHOWN':', every line shown')+'; again, '+(c&&c.txtH)+'px and the first words alone',{closed:m.take,open:o&&o.take,again:c&&c.take});}
    const whole=m.rows.filter(x=>x.r.t>=0&&x.r.b<=m.foot.t+0.5).length;
    if(!own)wholeRows[geo]=whole;
    else if(wholeRows[geo]!=null)L.say(whole>=wholeRows[geo],P+'TC-RV69g his own game shows as many whole grade rows on the first screen as the pasted one: '+whole+' against '+wholeRows[geo],{whole});
    else L.note(P+'TC-RV69g NOT READ: the pasted game was not run at this size in this narrowed run ('+whole+' whole rows here)');
    if(SIX[geo])L.say(whole>=6,P+'TC-R557su4 the first screen holds '+whole+' whole grade rows above the footer at '+Math.round(m.foot.t)+' (six or more; the sixth ends at '+(m.rows[5]?Math.round(m.rows[5].r.b):'-')+')',{whole,bottoms:m.rows.map(x=>Math.round(x.r.b))});
    else L.say(whole>=1&&m.rows[0].r.b<=m.foot.t+0.5,P+'TC-R557su4 the first grade row is whole above the footer ('+whole+' whole rows on the first screen here)',{whole});
    const last=m.rows[m.rows.length-1].r;const bt=[m.train,m.sharpen].filter(Boolean);const gap=m.skills.t-Math.max(...bt.map(x=>x.b));
    L.say(bt.every(x=>x.t>=last.b-0.5&&x.h>=44-0.5)&&gap>=-0.5&&gap<=24,P+'TC-R557su5 '+(m.train?'the two buttons sit':'the one button there is (no lesson of this opening) sits')+' just above Skills: below the last grade row ('+Math.round(last.b)+'), at '+Math.round(bt[0].t)+', '+Math.round(gap)+'px above Skills, '+bt.map(x=>Math.round(x.h)).join('/')+' tall',{gap});
    const small=m.rows.filter(x=>x.cells.some(c=>!c||c.h<44-0.5)).length;
    L.say(small===0,P+'TC-R557su6 every count stays a 44 point tap: '+(small?small+' rows with a cell under 44':'all 20 cells 44 tall or more'),{small});
  };
  const launch=(geo,name,store)=>L.launch(L.geoOpts(geo==='app'?Object.assign({},L.HOME_SCREEN_APP,{name,store:Object.assign({},L.HOME_SCREEN_APP.store,store)}):{geo,name,store}));
  for(const geo of GEOS){const P=(LBL[geo]||geo)+' ';const b=await launch(geo,'392-'+geo,{ct_pool:'3'});await b.open();
    let ok=true;try{await R.ensureReview(b,'opera');await b.settle(1200);}catch(e){ok=false;L.note(P+'review: '+String(e).slice(0,140));}
    await cell(b,geo,P,ok,null);
    L.say(b.errs.length===0,P+'zero app errors ('+b.errs.length+')',b.errs.slice(0,3));
    await b.close();
  }
  for(const geo of OWNGEOS){const b=await launch(geo,'392-own-'+geo,R.ownStore());await b.open();
    for(const o of R.OWN_GAMES){const P=(LBL[geo]||geo)+' '+o.say+': ';let ok=true;try{await R.openOwn(b,o.id);await b.settle(400);}catch(e){ok=false;L.note(P+'review: '+String(e).slice(0,140));}
      if(ok&&process.env.CT_G392_SHOT)await b.shot('392-own-'+o.id+'-'+geo);
      await cell(b,geo,P,ok,o);}
    L.say(b.errs.length===0,(LBL[geo]||geo)+' his own games: zero app errors ('+b.errs.length+')',b.errs.slice(0,3));
    await b.close();
  }
},'392-upright-summary-coach-first');
