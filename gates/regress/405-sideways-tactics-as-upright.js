// gates/regress/405-sideways-tactics-as-upright.js - SIDEWAYS TACTICS IS BUILT AS UPRIGHT IS (batch 18 TS3, his 'Yes, as drawn' on picture F).
//
// jobs/sideways-tactics-gets-the-one-line-header-chips-icons-and-the-motif-row-2026-12-20: "Sideways Tactics stops being the odd one out: the
// one-line header; Tactics, Strategy and the level become chips in the card, as upright; icons replace the words Hint and Show answer, with
// Flip beside them; the Previous, Motif N of M, Next row sits where picture E puts it." Closes on "a gate on the header, the chips, the icon row
// and the motif row at his insets". So, at every sideways size (his phone held sideways 812x375 with his insets first) on Tactics & strategy:
//  TC-TS3a PRECONDITION sideways Tactics is up (the board beside the column, its card found).
//  TC-TS3b the header is ONE line: Back, the title 'Tactics', the menu - 44 tall, and no Tactics / Strategy switch in it.
//  TC-TS3c the chips are in the card: 'Tactics' and 'Strategy' and the level chip on the card's first line (one row, inside the card; under
//          300 of column a long level takes the line under the switch, at the card's right), the motif's idea under them; nothing reads
//          'Fork · Easy · 1/13' (the old count chip). And over all 13 motifs (Next motif from the row): chips and level inside the card.
//  TC-TS3d the icon row is [Hint, Show answer, Flip], icons (no words drawn), each 44 tall and at least 44 wide, inside the column.
//  TC-TS3e the motif row is under the icon row: [Previous motif, 'Motif 1 of 13' over the motif's name, Next motif], 44 tall, inside the column
//          and the window; the words Previous and Next drawn where the column is 330 wide or more; a tap on the count opens the motif list.
//  TC-TS3f the board did not move: at the tree before's rectangle (0f9ba4d7, trial ea6370048fa3) and the same in every state read here.
//  TC-TS3g after Show answer the answer is up in the column over the card, and the icon row, the motif row and the board are where they were (nothing
//           moves). [RE-KEYED batch 18 LY26, the app audit's item a of 23 Dec 2026 (his pick of 15 Dec, one bottom row on every board screen): it read
//           'the icon row is empty'; the row keeps the same three now - Hint switched off, Show answer and Flip live - in the same places.]
//  TC-TS3h Strategy: the same one-line header (title 'Strategy'), the chips in the card, and Previous, 'Idea 1 of N', Next at the motif row's
//          rectangle.
// Every line names the size; zero app errors per size.
// CT_G405_GEOS=w812h375,... narrows the sizes (a scoped run is never the whole gate).
// CONTROL-RECORD: 162b13c9 2026-12-21 total=67 red=36 scope=trial:ea6370048fa3 how=#557 B6 TS3, THE TREE BEFORE (0f9ba4d7's chess.jsx, the run branch head): TC-TS3c x12 (the switch is its own row above the card and the level is in the old 'Fork · Easy · 1/13' chip, not in the card), d x6 (no icon row: the words Hint and Show answer), e x6 (no motif row), g x6 and h x6 (no row to hold its place; Strategy's '‹ Prev' and 'Next ›') at all six sizes; a, b, f, the count's list and zero-errors green; the TS3 tree (trial 9de9abf48029) 67/0 (run at 3fbcc348 as gate 401; renamed 402 at b2279968 and 405 at 162b13c9 with no assertion changed)
// CONTROL-RECORD: 1a285998 2026-12-23 total=23 red=2 scope=env:CT_G405_GEOS=w812h375,w568h320,trial:32bdcdfefcff how=batch 18 B8, LY21's audit gap 2 (Strategy's count box is a button that opens the list of ideas), the re-key of TC-TS3h to the three-button row: THE TREE BEFORE (b6eb08c4's chess.jsx) - TC-TS3h red at 812x375 and at 568x320 (the row is [Previous idea, Next idea] round a plain box reading 'Idea 1 of 18 Control the center'); 21/2.
const L=require('../lib');const D=require('../drive/lesson');
const SIDE=(process.env.CT_G405_GEOS||'w812h375,w761h375,w667h375,w568h320,w844h390,w1280h720').split(',');
// the board as the tree before (0f9ba4d7's chess.jsx, trial ea6370048fa3) measured it on Tactics sideways, [left, top, width]
// RE-KEYED batch 18 TS11 (B14, 24 Dec 2026; gate 543 TC-TS11q): left 0 -> 3 at the five phone sizes. The board stands 3 inside the left edge now, where Puzzles', the drill's, a lesson's, Review's and a
// game's stand (gate 475 read them all at 50 against Tactics' 47 with his insets), so it does not jump when a practice set opens from its example. Top and width as they were.
const BOARD={w812h375:[3,0,375],w761h375:[3,0,375],w667h375:[3,0,375],w568h320:[3,0,320] /* LY41 (batch 18, B5): was 312 */,w844h390:[3,0,390],w1280h720:[13,0,720] /* LY39: 10 until the board and the column of Tactics stood where every other screen's stand */};
const READ=()=>{const r1=v=>Math.round(v*10)/10;const R=e=>{if(!e)return null;const r=e.getBoundingClientRect();if(r.width<1&&r.height<1)return null;return {l:r1(r.left),t:r1(r.top),r:r1(r.right),b:r1(r.bottom),w:r1(r.width),h:r1(r.height)};};
  const vis=e=>{const r=e.getBoundingClientRect();if(r.width<1||r.height<1)return false;const cs=getComputedStyle(e);return cs.visibility!=='hidden'&&cs.display!=='none';};
  const q=k=>document.querySelector('[data-ct="'+k+'"]');
  const g=q('tactics-board')||[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];
  const btns=el=>el?[...el.querySelectorAll('button')].filter(vis).map(b=>({a:b.getAttribute('aria-label')||(b.innerText||'').trim(),txt:(b.innerText||'').trim(),dis:!!b.disabled,...R(b)})):[];
  const bar=q('tactics-bar');const idea=q('tactics-idea')||q('tactics-strat-text');
  // the card: the box holding the idea (or Strategy's title), found by what it holds rather than by a hook this job adds
  let card=null;if(idea){for(let e=idea.parentElement;e&&e!==document.body;e=e.parentElement){const cs=getComputedStyle(e);if(parseFloat(cs.borderTopWidth)>0&&parseFloat(cs.borderRadius)>0){card=e;break;}}}
  const st=q('tactics-strat-title');if(!card&&st){for(let e=st.parentElement;e&&e!==document.body;e=e.parentElement){const cs=getComputedStyle(e);if(parseFloat(cs.borderTopWidth)>0){card=e;break;}}}
  const sw=[...document.querySelectorAll('button')].filter(b=>vis(b)&&/^(Tactics|Strategy)$/.test((b.innerText||'').trim()));
  const lvl=q('tactics-level');
  const row=q('tactics-row'),crow=q('tactics-count-row'),cnt=q('tactics-count')||q('strat-count');
  const oldChip=[...document.querySelectorAll('button,span')].filter(e=>vis(e)&&/·\s*\d+\/\d+$/.test((e.innerText||'').trim())).map(e=>(e.innerText||'').trim());
  return {vw:innerWidth,vh:innerHeight,board:R(g),bar:R(bar),barBtns:btns(bar),title:(q('top-title')||{}).innerText||null,
    card:R(card),sw:sw.map(b=>({tx:(b.innerText||'').trim(),inBar:!!(bar&&bar.contains(b)),inCard:!!(card&&card.contains(b)),...R(b)})),lvl:lvl?{tx:(lvl.innerText||'').trim(),inCard:!!(card&&card.contains(lvl)),...R(lvl)}:null,
    idea:R(idea),row:R(row),rowBtns:btns(row),crow:R(crow),crowBtns:btns(crow),cntTxt:cnt?(cnt.innerText||'').replace(/\s+/g,' ').trim():null,
    col:R(document.querySelector('[data-ct="tactics-below"]')),ans:R(q('tactics-answer')),oldChip};};
const inside=(x,o,s)=>!!x&&!!o&&x.l>=o.l-(s||0.5)&&x.r<=o.r+(s||0.5)&&x.t>=o.t-(s||0.5)&&x.b<=o.b+(s||0.5);
const sameR=(a,c)=>!!a&&!!c&&Math.abs(a.l-c.l)<=0.5&&Math.abs(a.t-c.t)<=0.5&&Math.abs(a.w-c.w)<=0.5&&Math.abs(a.h-c.h)<=0.5;
const overlap=(bs)=>{for(let i=0;i<bs.length;i++)for(let j=i+1;j<bs.length;j++){const a=bs[i],c=bs[j];if(a.l<c.r-0.5&&c.l<a.r-0.5&&a.t<c.b-0.5&&c.t<a.b-0.5)return a.a+' / '+c.a;}return null;};
L.run(async()=>{
  for(const geo of SIDE){const PAD=geo==='w1280h720',ROWH=PAD?50:44,BARH=PAD?48:44;   /* RE-KEYED batch 18 LY39 (B20; his A on question 284, 'yes, one right column on every screen with a board'; gate 593): in a window 600 or more tall, an iPad's or a computer's, the title line is 48 tall and the two rows 50 */
    const b=await L.launch({geo,name:'g405-'+geo});let m=null,err=null;
    try{await b.open();await D.states['tactics'](b);await b.settle(1200);m=await b.page.evaluate(READ);}catch(e){err=String(e).slice(0,200);}
    const P=geo.replace(/^w(\d+)h(\d+)$/,'$1x$2')+' tactics: ';
    const up=!!m&&!!m.board&&!!m.bar&&!!m.idea&&m.board.w>=m.vh*0.8&&m.board.r<=(m.idea&&m.idea.l);
    L.say(up,P+'TC-TS3a PRECONDITION sideways Tactics is up, the board ('+(m&&m.board&&m.board.w)+' wide) beside the column and the motif\'s idea found'+(err?' ('+err+')':''),m&&{board:m.board,idea:m.idea,bar:m.bar});
    if(!up){L.say(b.errs.length===0,P+'TC-TS3 zero app errors',b.errs.slice(0,3));await b.close();continue;}
    // (b) the header
    {const a=m.barBtns.map(x=>x.a);const sz=m.barBtns.every(x=>Math.abs(x.h-44)<=0.5);
      L.say(JSON.stringify(a)===JSON.stringify(['Back','Menu and settings'])&&m.title==='Tactics'&&Math.abs(m.bar.h-BARH)<=0.5&&sz&&m.sw.every(x=>!x.inBar),P+'TC-TS3b the header is one line: ['+a.join(', ')+'] around the title "'+m.title+'", '+m.bar.h+' tall, the switch not in it ('+m.sw.filter(x=>x.inBar).length+' in it)',{bar:m.bar,a,title:m.title});}
    // (c) the chips in the card
    {const t=m.sw.find(x=>x.tx==='Tactics'),s=m.sw.find(x=>x.tx==='Strategy'),l=m.lvl;const line=t&&s&&l?[t,s,l]:[];
      // the level is on the switch's line, or - where the column is too narrow for it (568x320, 'Medium') - on the line under it at the card's right
      const sameRow=x=>Math.abs((x.t+x.b)/2-(t.t+t.b)/2)<=4;const lvlOk=!!l&&(sameRow(l)||(l.t>=t.b-0.5&&Math.abs(m.card.r-l.r)<=12));
      const oneRow=line.length===3&&sameRow(s)&&lvlOk;const first=!!m.card&&line.length===3&&t.t-m.card.t<=12&&!!m.idea&&m.idea.t>=Math.max(...line.map(x=>x.b))-0.5;
      const inC=line.length===3&&t.inCard&&s.inCard&&l.inCard&&line.every(x=>inside(x,m.card));
      L.say(inC&&oneRow&&first&&(l.l>=s.r||l.t>=s.b-0.5)&&m.oldChip.length===0,P+'TC-TS3c the chips are on the card\'s first line: Tactics, Strategy and "'+(l&&l.tx)+'" in the card ('+(m.card&&[m.card.l,m.card.t,m.card.r,m.card.b].join(','))+'), the idea under them (from '+(m.idea&&m.idea.t)+'); old count chip: '+(m.oldChip.join('|')||'none'),{card:m.card,sw:m.sw,lvl:m.lvl,idea:m.idea,oldChip:m.oldChip});}
    // (c2) every motif: the chips stay in the card and the window (the level's width varies: Easy, Medium, Hard), the motif row reads N of M
    {const bad=[];let n=0;for(let k=0;k<13;k++){const w=await b.page.evaluate(READ);n++;const lv=w.lvl;const ok=!!w.card&&w.sw.length===2&&w.sw.every(x=>x.inCard&&inside(x,w.card))&&(!lv||!lv.tx||(lv.inCard&&inside(lv,w.card)&&lv.r<=w.vw))&&new RegExp('^Motif '+(k+1)+' of ').test(w.cntTxt||'');
        if(!ok)bad.push((k+1)+': '+(lv&&lv.tx)+' '+(lv&&[lv.l,lv.r].join('-'))+' card '+(w.card&&[w.card.l,w.card.r].join('-'))+' "'+w.cntTxt+'"');
        await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="tactics-next"]');e&&e.click();});await b.settle(350);}
      L.say(n===13&&bad.length===0,P+'TC-TS3c every motif ('+n+' read, Next motif from the motif row): the chips and the level inside the card and the window - '+(bad.join(' | ')||'all 13'),bad);
      // thirteen Nexts go round to motif 1 again, which is what (d) to (h) read
      }
    // (d) the icon row
    {const a=m.rowBtns.map(x=>x.a);const ok=JSON.stringify(a)===JSON.stringify(['Hint','Show answer','Flip'])&&m.rowBtns.every(x=>x.txt===''&&Math.abs(x.h-ROWH)<=0.5&&x.w>=43.5&&inside(x,m.col?{l:m.col.l,r:m.col.r,t:0,b:m.vh}:null))&&!overlap(m.rowBtns);
      L.say(ok,P+'TC-TS3d the icon row is ['+m.rowBtns.map(x=>x.a+(x.txt?' "'+x.txt+'"':'')+' '+x.w+'x'+x.h).join(', ')+'] - icons, no words, '+ROWH+' tall, at least 44 wide, in the column',m.rowBtns);}
    // (e) the motif row
    const words=!!m.col&&m.col.w>=330;
    {const c=m.crowBtns;const okA=c.length===3&&c[0].a==='Previous motif'&&/^Motif 1 of \d+, .+: choose a motif$/.test(c[1].a)&&c[2].a==='Next motif';
      const sz=c.every(x=>Math.abs(x.h-ROWH)<=0.5&&x.w>=43.5)&&!overlap(c);const under=!!m.row&&!!m.crow&&m.crow.t>=m.row.b-0.5&&m.crow.b<=m.vh+0.5&&m.crow.r<=m.vw+0.5&&!!m.col&&m.crow.l>=m.col.l-0.5&&m.crow.r<=m.col.r+0.5;
      const wd=c.length===3&&(words?(/Previous/.test(c[0].txt)&&/Next/.test(c[2].txt)):(c[0].txt===''&&c[2].txt===''));
      L.say(okA&&sz&&under&&wd&&/^Motif 1 of \d+/.test(m.cntTxt||''),P+'TC-TS3e the motif row ['+c.map(x=>x.a.replace(/:.*/,'')+' '+x.w+'x'+x.h).join(', ')+'] reads "'+m.cntTxt+'", under the icon row ('+(m.crow&&m.crow.t)+' after '+(m.row&&m.row.b)+'), words '+(words?'drawn':'not drawn')+' (column '+(m.col&&m.col.w)+')',{c,row:m.row,crow:m.crow,col:m.col});
      let pick=null;try{await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="tactics-count"]');e&&e.click();});await b.settle(500);
        pick=await b.page.evaluate(()=>{const p=document.querySelector('[data-ct="tactics-pick"]');return p?{open:true,rows:[...p.querySelectorAll('button')].length}:{open:false};});
        await b.page.evaluate(()=>{const p=document.querySelector('[data-ct="tactics-pick"]');p&&p.click();});await b.settle(400);}catch(e){}
      L.say(!!pick&&pick.open&&pick.rows>=10,P+'TC-TS3e a tap on the count opens the motif list ('+JSON.stringify(pick)+')',pick);}
    // (f) the board
    {const want=BOARD[geo];const at=want?(Math.abs(m.board.l-want[0])<=0.5&&Math.abs(m.board.t-want[1])<=0.5&&Math.abs(m.board.w-want[2])<=0.5):true;
      L.say(at,P+'TC-TS3f the board at '+m.board.l+','+m.board.t+' '+m.board.w+' wide'+(want?' (the tree before: '+want.join(',')+')':' (no pin at this size)'),{board:m.board,want});}
    // (g) Show answer
    {let s=null;try{await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="tactics-show"]');e&&e.click();});await b.settle(800);s=await b.page.evaluate(READ);}catch(e){}
      L.say(!!s&&!!s.ans&&s.ans.h>=30&&s.rowBtns.length===3&&s.rowBtns.every((x,i)=>x.a===m.rowBtns[i].a&&sameR(x,m.rowBtns[i]))&&s.rowBtns[0].dis===true&&s.rowBtns[1].dis===false&&s.rowBtns[2].dis===false&&sameR(s.crow,m.crow)&&sameR(s.board,m.board)&&inside(s.ans,{l:s.col.l,r:s.col.r,t:0,b:s.row.t}),P+'TC-TS3g after Show answer the answer is up in the column ('+(s&&s.ans&&[s.ans.t,s.ans.b].join('-'))+'), the icon row ['+(s&&s.rowBtns.map(x=>x.a+(x.dis?' (off)':'')).join(', '))+'] in its places, Hint off, the motif row and the board where they were',s&&{ans:s.ans,rowBtns:s.rowBtns,row:s.row,crow:s.crow,board:s.board});}
    // (h) Strategy
    {let s=null;try{await b.page.evaluate(()=>{const e=[...document.querySelectorAll('button')].find(x=>/^Strategy$/.test((x.innerText||'').trim()));e&&e.click();});await b.settle(800);s=await b.page.evaluate(READ);}catch(e){}
      const c=s?s.crowBtns:[];const t=s&&s.sw.find(x=>x.tx==='Tactics'),st=s&&s.sw.find(x=>x.tx==='Strategy');
      const ok=!!s&&s.title==='Strategy'&&JSON.stringify(s.barBtns.map(x=>x.a))===JSON.stringify(['Back','Menu and settings'])&&!!t&&!!st&&t.inCard&&st.inCard&&c.length===3&&c[0].a==='Previous idea'&&/^Idea 1 of \d+, .+: choose an idea$/.test(c[1].a)&&c[2].a==='Next idea'&&c.every(x=>Math.abs(x.h-ROWH)<=0.5&&x.w>=43.5)&&!overlap(c) /* RE-KEYED batch 18 #557 B8 (LY21's gap, the app audit of 23 Dec 2026): Strategy's count is a button that opens the idea list, as Tactics' count opens the motif list (gate 430 taps it); WAS two buttons round plain words ('Strategy has no list') */&&/^Idea 1 of \d+/.test(s.cntTxt||'')&&sameR(s.crow,m.crow)&&sameR(s.board,m.board);
      L.say(ok,P+'TC-TS3h Strategy: header ['+(s&&s.barBtns.map(x=>x.a).join(', '))+'] "'+(s&&s.title)+'", the chips in the card ('+(t&&t.inCard)+','+(st&&st.inCard)+'), the row ['+c.map(x=>x.a.replace(/:.*/,'')).join(', ')+'] reads "'+(s&&s.cntTxt)+'" at the motif row\'s rectangle ('+(s&&s.crow&&s.crow.t)+' against '+(m.crow&&m.crow.t)+')',s&&{crow:s.crow,cnt:s.cntTxt,sw:s.sw});}
    L.say(b.errs.length===0,P+'TC-TS3 zero app errors',b.errs.slice(0,3));await b.close();}
},'G405');
