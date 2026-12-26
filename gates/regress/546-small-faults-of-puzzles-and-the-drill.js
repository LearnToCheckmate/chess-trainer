'use strict';
// gates/regress/546-small-faults-of-puzzles-and-the-drill.js - EIGHT SMALL FAULTS OF PUZZLES AND THE DRILL. TC-PZ20a..r.
//
// WHY [batch 18 #557 B8, PZ20; jobs/eight-small-faults-of-puzzles-and-the-drill-2026-12-23; the final read of batch 18, readers' report 'puzzles'; US-R360]. What a player met:
//  (1) on 54 puzzles the first hint said "Find the forcing move: a check, capture, or strong threat" and the answer is a quiet move; on 121 later moves it said "look for the next forcing move";
//  (2) on a phone under 700 tall the second hint began with the puzzle's name, "Mate in 2 · Easy: There is mate in one." (155 hints of 116 puzzles);
//  (3) Show move, Next, Previous and then the shown move gave a full "Solved!" and the step of the rank that Show should cost;
//  (4) the drill's last words were "That was the only card: you found it." with the popper for a card he finished with Show move, or for one solved under another kind; and with that card up the
//      board still took a move, saved it as answered and said nothing;
//  (5) once he had played on from a brilliant move and jumped to another card by the count, the next brilliant move he found had no "!!" on it;
//  (6) Online puzzles had no title, only "Lichess, 0 solved" between Back and the menu;
//  (7) the drill's evaluation bar counted from his side, not White's [since the merge of 24 Dec 2026 the bar is RV47's, B1's, and gate 414 holds its rule: PZ20's own change to those
//      lines is gone, and TC-PZ20o and p read RV47's bar - by a name that starts "Evaluation" and by the width of its light part, whichever end that part stands on];
//  (8) the row of kinds said "8 more: none yet" of kinds whose cards wait for their day.
// (The record's first fault, a puzzle finished with the answer shown that could not be solved for real the same day, is gate 500's.)
// THE ENGINE BRANCH, STATED: ct_pool '3'. Only block 'bar' needs an engine's number (a queen against a bare king); the other blocks ask for none, and block 'line' uses a stored line.
// WHAT IT READS. Block 'words' (node, no browser): the shipped hint functions over all 890 puzzles, each first and later hint against the answer it stands before, by this gate's own reading of
// the board. The other blocks: the bundle under test (CT_APP) played as he plays it; words are found by their words, never by a hook this job added.
//  TC-PZ20a DENOMINATOR 890 puzzles, their first hints and more than 1100 later ones, each stored line replayed to its end.
//  TC-PZ20b no hint asks for a forcing move unless the answer is a check or a capture.
//  TC-PZ20c a hint that calls the answer quiet is right: no check, no capture, no new queen, he is not in check, and the piece it names is the one that moves.
//  TC-PZ20d "threatens mate" is said exactly where passing the turn would allow a mate in one.
//  TC-PZ20e every other first and second hint names what its answer is: the check, the piece taken, the pawn that becomes a queen, the way out of check, the mate; and every piece it names stands
//           on the square it says.
//  TC-PZ20f 320x568: the first hint of a "Mate in 2" puzzle begins with its name; the second, after the right first move, is "Their king on g1 can still go to f1 or h1. Look for a check that takes
//           those squares away." and nothing before it (RE-KEYED batch 18 PZ21; it was "There is mate in one.").
//  TC-PZ20g HIS PHONE: Show move, Next, Previous, then the shown moves: "Finished with the answer shown", no step of the rank.
//  TC-PZ20h after that finish, Back to Journey and Train next puzzle open the same puzzle, and solved by himself it counts (gate 500 comes back to it by Next and Previous).
//  TC-PZ20i the drill, one card, Show move and then the move, Next: "That was the only card: not this time.", no popper, no green.
//  TC-PZ20j the drill's end card over a card he passed: a move on the board does nothing, Hint and Show move are switched off, and Reset brings the card back, where the move counts.
//  TC-PZ20k a card solved under All is not counted for the kind he then passes.
//  TC-PZ20l one kind due and one kind waiting: the faded chip says "8 more: none due", which is so of them all, no button, 12 points or more; with nothing waiting "8 more: none yet" (must still).
//           RE-KEYED 24 Dec 2026 (DR9, the final read): it was two chips, and his pick on question 272 is one; two ran the row past his screen (gate 505, TC-DR9j).
//  TC-PZ20m a brilliant move found carries "!!"; after a move played on from it and a jump to another card, the next one found carries it too.
//  TC-PZ20n Online puzzles: one title in white, "Online puzzles"; the number of solved ones is in the Lichess Daily Puzzle button.
//  TC-PZ20o a Black card, won for Black: both numbers of the bar are below zero, and less than half of it is light. TC-PZ20p a White card: above zero, more than half (must still).
//  TC-PZ20r zero app errors.
// SIZES: his phone (kunal761, R19); 320x568 for f; Online puzzles at both and on his phone held sideways with its real insets (812x375, 0,21,47,47).
// CT_G546_BLOCKS=<words,short,show,end,kinds,line,online,bar> and CT_G546_PART=<i>/<n> (a slice of the pack) narrow the run (a scoped run is never the whole gate).
// CONTROL-RECORD: c77f21c3 2026-12-26 total=5 red=3 scope=env:CT_G546_BLOCKS=words how=#557 QA49 (batch 18, B17), in Node, no browser: gates/pairs/jobs/eight-small-faults-of-puzzles-and-the-drill-2026-12-23.json, break the-hints-as-they-were: a quiet answer is announced as a check, capture or strong threat, or as the next forcing move; and on a short phone the puzzle's name stands before every hint - red: TC-PZ20b, TC-PZ20c, TC-PZ20d; the code as it stands 5 of 5 in the same scope
const L=require('../lib');const E=require('../engine-extract');const Z=require('../drive/puzzles');const fs=require('fs');
const BLOCKS=(process.env.CT_G546_BLOCKS||'words,short,show,end,kinds,line,online,bar').split(',');const on=(k)=>BLOCKS.includes(k);
const PART=/^(\d+)\/(\d+)$/.exec(process.env.CT_G546_PART||'');   // <i>/<n>: a slice of the pack
const few=(l)=>l.length?': '+l.slice(0,3).join('; '):'';
// ── the words ──
const NM={k:'king',q:'queen',r:'rook',b:'bishop',n:'knight',p:'pawn'};const ix=(q)=>(8-(+q[1]))*8+'abcdefgh'.indexOf(q[0]);
const cells=(f)=>{const o=[];for(const c of f.split(' ')[0]){if(c==='/')continue;if(/\d/.test(c)){for(let k=0;k<+c;k++)o.push('');}else o.push(c);}return o;};
const pack=()=>{const src=fs.readFileSync(E.SRC_PATH,'utf8').split('\n');try{const i=src.findIndex(l=>l.startsWith('const PUZZLES=[')),j=src.findIndex(l=>l.startsWith('const PZ=PZ_CUR.concat('));return Function(src.slice(i,j+1).join('\n')+';return PZ;')();}catch(e){L.note('the pack could not be read: '+e.message);return [];}};
function words(){L.note('source: '+E.SRC_PATH+'  md5 '+E.SOURCE_MD5);const ALL=pack(),n=PART?+PART[2]:1,PZ=PART?ALL.filter((p,i)=>i%n===(+PART[1])-1):ALL;let first=0,later=0,quiet=0,threat=0;const broken=[],force=[],unq=[],mt=[],kind=[];
  for(const p of PZ){let g;try{g=E.fromFEN(p.fen);}catch(e){broken.push(p.id);continue;}const written=!/^g\d/.test(p.id);   /* the hand-written puzzles' own first hints are their authors' */
    for(let k=0;k<p.sol.length;k++){const S=p.sol[k],m=E.findMoveBySAN(g,S);if(!m){broken.push(p.id+' '+S);break;}
      let h='';try{h=E.pzHintAt(p,k)||'';}catch(e){h='THREW '+e.message;}if(k)later++;else first++;
      const f=E.toFEN(g),a=cells(f),W=/ w /.test(f),F=ix(E.rc2sq(m.fr,m.fc)),T=ix(E.rc2sq(m.tr,m.tc)),g2=E.makeMove(g,m);const mover=NM[a[F].toLowerCase()],check=/[+#]$/.test(S),mate=/#$/.test(S),cap=!!a[T]||(mover==='pawn'&&F%8!==T%8),took=a[T]?NM[a[T].toLowerCase()]:cap?'pawn':null,promo=/=/.test(S),inChk=E.isInCheck(g.board,g.turn);
      const at=p.id+' move '+(k+1)+' ('+S+'): "'+h+'"';let x;
      if(/forcing|check, capture, or strong threat/i.test(h)&&!check&&!cap)force.push(at);
      if((x=/quiet (\w+) move/.exec(h))){quiet++;if(check||cap||promo||inChk||x[1]!==mover)unq.push(at);
        const t={...g2,turn:g.turn,ep:null},can=E.getLegal(t).some(v=>E.getStatus(E.makeMove(t,v))==='checkmate');if(can)threat++;if(can!==/threatens mate/.test(h))mt.push(at);}
      else if(k<2&&!(written&&k===0)){let bad='';
        for(const q of h.matchAll(/\b(Your|Their|the) (king|queen|rook|bishop|knight|pawn) on ([a-h][1-8])/g)){const c=a[ix(q[3])];if(!c||NM[c.toLowerCase()]!==q[2]||(q[1]==='Your'&&(c!==c.toLowerCase())!==W)||(q[1]==='Their'&&(c!==c.toLowerCase())===W))bad='no such piece on '+q[3];}
        if(/^(It is mate in \d+\. )?Start with a check\.|starts with a check|safe check|has a check|A check works here/.test(h)&&!check)bad='the answer is no check';
        if((x=/taking the (\w+)|Now take the (\w+)|Their (\w+) on [a-h][1-8] can be taken/.exec(h))&&(!cap||took!==(x[1]||x[2]||x[3])))bad='the answer takes '+(took||'nothing');
        if((x=/Your pawn on ([a-h][1-8]) can become a (\w+)/.exec(h))&&!(promo&&ix(x[1])===F))bad='the answer is no new '+x[2];
        if(/You are in check/.test(h)&&(!inChk||(/can be taken/.test(h)?!cap:/right way out/.test(h)?false:cap||/king/.test(h)!==(mover==='king'))))bad=inChk?'the way out is '+S:'he is not in check';
        if(!mate&&/mate in one|gives the mate|way out is mate|^Their king on /.test(h))bad='the mate it names is not the answer\'s';   /* RE-KEYED batch 18 PZ21: a mate in one that the task names has other words now, and gate 549 holds them to the board */
        if(bad)kind.push(at+' - '+bad);}
      g=g2;const r=p.reply&&p.reply[k];if(r){const rm=E.findMoveBySAN(g,r);if(!rm){broken.push(p.id+' '+r);break;}g=E.makeMove(g,rm);}}}
  L.say(ALL.length===890&&first===PZ.length&&later>1100/n*0.8&&(PART||later>1100)&&broken.length===0,'every puzzle: TC-PZ20a DENOMINATOR '+ALL.length+' puzzles'+(PART?' (part '+PART[0]+' read)':'')+', '+first+' first hints and '+later+' later ones read, every line replayed ('+broken.length+' do not'+few(broken)+')',{first,later});
  L.say(first>0&&force.length===0,'every puzzle: TC-PZ20b no hint asks for a forcing move where the answer is neither a check nor a capture ('+force.length+' do'+few(force)+')',force.length);
  L.say(quiet>=100/n&&unq.length===0,'every puzzle: TC-PZ20c '+quiet+' hints call the answer quiet, and it is, made by the piece they name ('+unq.length+' are wrong'+few(unq)+')',{quiet,wrong:unq.length});
  L.say(quiet>=100/n&&(PART||threat>=1)&&mt.length===0,'every puzzle: TC-PZ20d "threatens mate" stands on '+threat+' of them, on each one that does and on no other ('+mt.length+' wrong'+few(mt)+')',{threat,wrong:mt.length});
  L.say(first>0&&kind.length===0,'every puzzle: TC-PZ20e the other first and second hints name what the answer is ('+kind.length+' do not'+few(kind)+')',kind.length);}

// ── the screen ──
const DAY=(()=>{const d=new Date();return Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5);})();
const launch=async(geo,name,store,ins)=>{const b=await L.launch(L.geoOpts(Object.assign({geo,dev:false,name:'g546-'+name+'-'+geo,store:Object.assign({ct_pool:'3',ct_acctask_swept:'1',ct_bril_reset_v1:'1',ct_bril_lib:'0'},store||{})},ins?{realInsets:ins}:{})));return b;};
const said=async(b)=>String(((await Z.msg(b))||{}).text||'');
const errs=(b,t)=>L.say(b.errs.length===0,t+'TC-PZ20r zero app errors',b.errs.slice(0,3));
const run=async(geo,name,store,f,o)=>{let b,err=null;try{b=await launch(geo,name,store,o&&o.ins);if(o&&o.before)await o.before(b);await b.open();await f(b);}catch(e){err=String(e&&e.message||e).split('\n')[0].slice(0,170);}
  if(err)L.say(false,geo+': TC-PZ20 '+name+' DENOMINATOR the way there ('+err+')');if(b){errs(b,geo+' '+name+': ');await b.close().catch(()=>{});}};
const shows=(b)=>b.page.evaluate(()=>(document.body.innerText||'').replace(/\s+/g,' ').trim());
const solvedMap=(b)=>b.page.evaluate((k)=>{try{return Object.keys((JSON.parse(localStorage.getItem(k)||'{}')||{}).solved||{}).length;}catch(e){return -1;}},Z.PZKEY);
const goto=async(b,n)=>{const c=await b.page.evaluate(()=>{const e=[...document.querySelectorAll('button,[role=button]')].find(x=>/^(Puzzle )?\d+ of \d+/.test(x.getAttribute('aria-label')||(x.textContent||'').trim())&&x.getBoundingClientRect().height>1);if(!e)return null;const q=e.getBoundingClientRect();return [q.left+q.width/2,q.top+q.height/2];});
  if(!c)throw new Error('no puzzle count to tap');await b.page.mouse.click(c[0],c[1]);await b.settle(400);await b.page.locator('input[aria-label^="Puzzle number"]').first().fill(String(n));await Z.tapBtn(b,/^Go$/,900);};

async function short(){const PZ=pack();
  // the first puzzle of the first rank that is named after its mate's length and has two moves to find
  const i=PZ.findIndex(p=>/^Mate in 2$/.test(p.motif||'')&&p.sol.length===2&&p.reply&&p.reply.length>=1),p=PZ[i];
  await run('se','the second hint',null,async(b)=>{await Z.states['train'](b);await b.settle(400);await goto(b,i+1);await Z.tapBtn(b,/^(💡 Hint|Hint)$/,500);const h1=await said(b);
    const g=E.fromFEN(p.fen),m=E.findMoveBySAN(g,p.sol[0]);await b.move(E.rc2sq(m.fr,m.fc),E.rc2sq(m.tr,m.tc),0);await Z.waitMsg(b,/^✓/,3500);await b.settle(1100);await Z.tapBtn(b,/^(💡 Hint|Hint)$/,500);const h2=await said(b);await b.shot('557-pz20-second-hint-se');
    L.say(new RegExp('^💡 '+p.motif+' · \\w+: ').test(h1)&&h2==='💡 '+E.pzHintAt(p,1)&&/^Their king on g1 can still go to f1 or h1\./.test(E.pzHintAt(p,1)),'320x568: TC-PZ20f puzzle '+(i+1)+', '+p.sol.join(' ')+': the first hint begins with its name, "'+h1.slice(0,90)+'"; the second is "'+h2+'"',{h1,h2});});}

const playIt=async(b)=>{await b.move('b6','b8',0);   /* the first puzzle: Rb8 mate, the ladder. RE-KEYED batch 18 PZ24 (jobs/novice-opens-with-the-simplest-boards-2026-12-23); it was Re8+ Rf8 Rxf8 mate */
  const w=await Z.waitMsg(b,/^(🎉|👁 (You saw the answer|Practice))/,4000);await b.settle(500);return w?w.text:'';};
async function show(){await run('kunal761','show and leave',null,async(b)=>{await Z.states['train-first'](b);await b.settle(400);
    await Z.tapBtn(b,/^(👁 Show|👁 Show move|Show move)$/,500);const s0=await said(b);await Z.tapAria(b,'Next puzzle',600);await Z.tapAria(b,'Previous puzzle',700);const t=await playIt(b),n=await solvedMap(b);await b.shot('557-pz20-shown-and-left-kunal761');
    L.say(/^👁 Play /.test(s0)&&/^👁 You saw the answer, so this one does not count toward your rank/.test(t)&&n===0,'his phone: TC-PZ20g Show move, Next, Previous and the shown moves: "'+t.slice(0,70)+'", '+n+' solved',{show:s0.slice(0,40),said:t.slice(0,160),solved:n});
    await Z.tapAria(b,'Back to Journey',800);await Z.tapBtn(b,/^(Start training|Solve the next puzzle)$/,900);const t2=await playIt(b),n2=await solvedMap(b);
    L.say(/^🎉 Solved!/.test(t2)&&n2===1,'his phone: TC-PZ20h back to the Journey, Solve the next puzzle opens it again, and solved by himself it counts: "'+t2.slice(0,70)+'", '+n2+' solved',{said:t2.slice(0,160),solved:n2});});}

// the drill's cards: a rook takes a queen nothing guards; a queen reaches the seventh
const TAKE={fen:'6k1/5ppp/8/3q3R/8/8/5PPP/3R2K1 w - - 0 1',uci:'d1d5',label:'Mistake',played:'Kf1',ts:1791000000003,last:null,why:'It wins the queen.',hint:'Look at what stands undefended.',wc:{g:'Mistake',drop:15,v:1},type:'material',typeV:2};
const Q=(f,x)=>Object.assign({fen:'4k3/8/8/8/8/8/'+({b:'1Q6',c:'2Q5',d:'3Q4',f:'5Q2'})[f]+'/4K3 w - - 0 1',uci:f+'2'+f+'7',label:'Blunder',played:'Kd1',ts:1791000000000-f.charCodeAt(0),last:null,why:'the queen gets behind the king',hint:'look up the file',wc:{g:'Blunder',drop:25},type:'quiet',typeV:2},x||{});
const drill=async(b)=>{await b.tile('Review');await b.settle(800);await b.tapText(/^Practice mistakes/,{wait:1000}); /* RE-KEYED batch 18 DR12 (his answer to question 309, 24 Dec 2026): the box says 'Practice mistakes' */await b.page.locator('[data-ct="pz-top"]').waitFor({state:'visible',timeout:15000});await b.settle(700);};
const END=()=>{const box=[...document.querySelectorAll('div')].filter(e=>/Go again/.test(e.textContent||'')&&/(only card|That's all \d)/i.test(e.textContent||'')&&e.getBoundingClientRect().height>1).sort((p,q)=>p.textContent.length-q.textContent.length)[0];if(!box)return null;let card=box;while(card&&!(parseFloat(getComputedStyle(card).borderLeftWidth)>2))card=card.parentElement;
  const t=(box.textContent||'').replace(/\s+/g,' ').replace(/↻ Go again.*$/,'').trim();return {t,green:!!card&&/123, 216, 143/.test(getComputedStyle(card).borderLeftColor+' '+getComputedStyle(card).backgroundImage)};};
const mist=(b)=>b.page.evaluate(()=>{try{return JSON.parse(localStorage.getItem('ct_mymistakes')||'[]').map(c=>[c.uci,!!(c.again&&c.again.due>0)]);}catch(e){return [];}});
const off=(b)=>b.page.evaluate(()=>['Hint','Show move'].map(n=>{const e=[...document.querySelectorAll('button')].find(x=>x.getAttribute('aria-label')===n&&x.getBoundingClientRect().width>1);return e?e.disabled===true:null;}));
async function end(){
  await run('kunal761','the only card, shown',{ct_mymistakes:[TAKE]},async(b)=>{await drill(b);await Z.tapAria(b,'Show move',500);await b.move('d1','d5',900);await b.settle(700);await Z.tapAria(b,'Next card',700);const e=await b.page.evaluate(END);await b.shot('557-pz20-end-shown-kunal761');
    L.say(!!e&&e.t==='That was the only card: not this time.'&&!e.green,'his phone: TC-PZ20i one card finished with the answer shown, then Next: "'+(e&&e.t)+'"'+(e&&e.green?', in the green of a win':''),e);});
  await run('kunal761','under the end card',{ct_mymistakes:[TAKE]},async(b)=>{await drill(b);const s0=await Z.sig(b);await Z.tapAria(b,'Next card',700);const e=await b.page.evaluate(END);await b.move('d1','d5',500);await b.settle(400);const s1=await Z.sig(b),m1=await mist(b),o=await off(b),e1=await b.page.evaluate(END);await b.shot('557-pz20-under-the-end-card-kunal761');
    await Z.tapAria(b,'Reset',600);const e2=await b.page.evaluate(END);await b.move('d1','d5',900);await b.settle(700);const m2=await mist(b);
    L.say(!!e&&/not this time/.test(e.t)&&s1===s0&&m1.length===1&&!m1[0][1]&&!!e1&&o.every(x=>x===true)&&!e2&&m2.length===1&&m2[0][1]===true,'his phone: TC-PZ20j under the end card a move on the board '+(s1===s0?'does nothing':'IS PLAYED')+(m1[0]&&m1[0][1]?' AND SAVED AS ANSWERED':'')+', Hint and Show move are '+(o.every(x=>x===true)?'switched off':'on')+'; Reset brings the card back and the move counts there ('+(m2[0]&&m2[0][1])+')',{moved:s1!==s0,saved:m1,off:o,after:m2});});
  await run('kunal761','another kind',{ct_mymistakes:[TAKE,Q('b')]},async(b)=>{await drill(b);await b.move('d1','d5',900);await b.settle(700);await Z.sayClose(b);await b.settle(500);/* the row of the kinds stands where the bubble opens (LY26): he closes the bubble first */await Z.tapBtn(b,/^Calm move\s*1$/,900);await Z.tapAria(b,'Next card',700);const e=await b.page.evaluate(END);
    L.say(!!e&&e.t==='That was the only card: not this time.'&&!e.green,'his phone: TC-PZ20k a card solved under All, then the kind Calm move, passed: "'+(e&&e.t)+'"',e);});}

const CHIPS=()=>[...document.querySelectorAll('span,div,button')].filter(e=>e.children.length===0&&/^\d+ more: /.test((e.textContent||'').trim())&&e.getBoundingClientRect().width>1).map(e=>({t:e.textContent.trim(),ctl:!!e.closest('button,[role=button]'),fs:parseFloat(getComputedStyle(e).fontSize)}));
async function kinds(){const w=(k)=>({type:'fork',again:{at:1,day:DAY-1,due:DAY+3+k}});
  await run('kunal761','kinds that wait',{ct_mymistakes:[Object.assign({},TAKE,{type:'pin'}),Q('b',w(0)),Q('c',w(1)),Q('d',w(2))]},async(b)=>{await drill(b);const c=await b.page.evaluate(CHIPS);await b.shot('557-pz20-kinds-kunal761');
    L.say(c.length===1&&c[0].t==='8 more: none due'&&c.every(x=>!x.ctl&&x.fs>=12),'his phone: TC-PZ20l one pin due and three forks that wait for their day: '+c.map(x=>'"'+x.t+'"').join(' and '),c);});
  await run('kunal761','one kind only',{ct_mymistakes:[Object.assign({},TAKE,{type:'pin'})]},async(b)=>{await drill(b);const c=await b.page.evaluate(CHIPS);L.say(c.length===1&&c[0].t==='8 more: none yet','his phone: TC-PZ20l (must still) one pin and nothing else: '+c.map(x=>'"'+x.t+'"').join(' and '),c);});}

const MARKS=()=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')&&d.getBoundingClientRect().width>1).sort((p,q)=>q.getBoundingClientRect().width-p.getBoundingClientRect().width)[0];if(!g)return null;return [...g.parentElement.querySelectorAll('*')].filter(e=>/^(!!|\?\?)$/.test([...e.childNodes].filter(n=>n.nodeType===3).map(n=>n.data).join('').trim())&&e.getBoundingClientRect().width>0).map(e=>e.textContent.trim());};
async function line(){const C=E.BRIL_CLASSIC_CARDS.slice(0,2).map((c,i)=>({fen:c.fen,uci:c.uci,label:'Brilliant',why:c.why,no:c.no,line:c.line,ts:1791000000000-i,last:null}));   /* two cards of his own with a stored line: Nxb5 (cxb5, ...) and Rxd7 */
  await run('kunal761','played on',{ct_mybrilliancies:C},async(b)=>{await b.tile('Review');await b.settle(800);await b.tapText(/can you spot them again\?/,{wait:1200});await b.page.locator('[data-ct="pz-top"]').waitFor({state:'visible',timeout:15000});await b.settle(700);
    await b.move('c3','b5',900);await b.settle(700);const m1=await b.page.evaluate(MARKS);await Z.tapAria(b,'Next move of the line',700);await b.move('h2','h3',0);await b.page.waitForTimeout(150);
    const c=await b.page.evaluate(()=>{const e=[...document.querySelectorAll('button')].find(x=>/^Card 1 of 2/.test(x.getAttribute('aria-label')||'')&&x.getBoundingClientRect().width>1);if(!e)return null;const q=e.getBoundingClientRect();return [q.left+q.width/2,q.top+q.height/2];});if(!c)throw new Error('no count of the cards');await b.page.mouse.click(c[0],c[1]);await b.settle(400);await Z.tapBtn(b,/^2$/,900);
    const at=await shows(b),m2=await b.page.evaluate(MARKS);await b.move('d1','d7',900);await b.settle(700);const m3=await b.page.evaluate(MARKS);await b.shot('557-pz20-next-brilliant-kunal761');
    L.say(/!!/.test((m1||[]).join())&&/Card 2 of 2|2 of 2/.test(at)&&!(m2||[]).length&&/!!/.test((m3||[]).join())&&!/\?\?/.test((m3||[]).join()),'his phone: TC-PZ20m Nxb5 found carries "'+(m1||[]).join(' ')+'"; h3 played on, card 2 by the count, Rxd7 found carries "'+(m3||[]).join(' ')+'"',{first:m1,card2:m2,next:m3});});}

const TOP=()=>{const menu=[...document.querySelectorAll('button')].filter(e=>/^Menu/.test(e.getAttribute('aria-label')||'')&&e.getBoundingClientRect().width>1).map(e=>({e,q:e.getBoundingClientRect()})).filter(x=>{const h=document.elementFromPoint(x.q.left+x.q.width/2,x.q.top+x.q.height/2);return !!h&&x.e.contains(h);})[0];if(!menu)return null;const a=menu.q.top-4,z=menu.q.bottom+4;
  /* sideways the board stands beside the top row, and the numbers of its rows are no title */const G=[...document.querySelectorAll('div')].filter(x=>/repeat\(8,/.test(x.style.gridTemplateColumns||'')).sort((x,y)=>y.getBoundingClientRect().width-x.getBoundingClientRect().width)[0];
  const t=[];for(const e of document.querySelectorAll('div,span')){if(e.closest('button,[role=button]')||(G&&G.contains(e)))continue;const own=[...e.childNodes].filter(n=>n.nodeType===3&&n.data.trim()).map(n=>n.data.trim()).join(' ');const q=e.getBoundingClientRect();if(!own||q.width<=2||q.height<=2||q.top<a||q.bottom>z)continue;const c=getComputedStyle(e);if(c.visibility==='hidden')continue;t.push({t:own,ink:c.color,ff:c.fontFamily.split(',')[0]});}
  const d=[...document.querySelectorAll('button')].find(x=>/Lichess Daily Puzzle/.test(x.innerText||'')&&x.getBoundingClientRect().width>1);const g=[...document.querySelectorAll('div')].filter(x=>/repeat\(8,/.test(x.style.gridTemplateColumns||'')).map(x=>x.getBoundingClientRect()).sort((p,q)=>q.width-p.width)[0];
  return {row:t,daily:d?(d.innerText||'').replace(/\s+/g,' ').trim():null,dh:d?Math.round(d.getBoundingClientRect().height*10)/10:null,cut:d?d.scrollWidth>d.clientWidth+1:null,board:g&&g.width>100?[g.left,g.top,g.width].map(v=>Math.round(v*10)/10):null};};
const DAILY={status:200,contentType:'application/json',body:JSON.stringify({game:{pgn:'e4 e5 Bc4 Nc6 Qh5 Nf6'},puzzle:{id:'g546a',initialPly:5,solution:['h5f7'],rating:900,themes:['mateIn1']}})};   // gate 72's daily puzzle: Qxf7 mate
async function online(){for(const [geo,ins,say] of [['kunal761',null,'his phone'],['se',null,'320x568'],['w812h375','0,21,47,47','sideways']])
  await run(geo,'online',{[Z.PZKEY]:{solved:{},streak:0,best:0,xp:0,online:12,onlineIds:{}}},async(b)=>{await b.home();await b.tile('Puzzles');await b.settle(700);await Z.tapBtn(b,Z.ONLINE,1400);const m=await b.page.evaluate(TOP);await b.shot('557-pz20-online-'+geo);
    L.say(!!m&&m.row.length===1&&m.row[0].t==='Online puzzles'&&/^rgb\(255, 255, 255\)$/.test(m.row[0].ink),say+': TC-PZ20n the top row has one title: '+(m?m.row.map(x=>'"'+x.t+'" '+x.ink).join(', '):'not read'),m&&m.row);
    L.say(!!m&&/^📅 Lichess Daily Puzzle ✓ 12 solved$/.test(m.daily||'')&&m.cut===false&&m.dh>=40,say+': TC-PZ20n the number of solved ones is in the button under it, whole: "'+(m&&m.daily)+'" ('+(m&&m.dh)+' tall; the board at '+(m&&m.board||[]).join(', ')+')',m);},
    {ins,before:(b)=>b.ctx.route(/lichess\.org\/api\/puzzle/,r=>r.fulfill(DAILY))});}

const BAR=()=>{const e=[...document.querySelectorAll('[aria-label^="Evaluation"]')].find(x=>x.getBoundingClientRect().width>40&&/→/.test(x.textContent||''));if(!e)return null;const r=e.getBoundingClientRect();const f=[...e.children].map(x=>({q:x.getBoundingClientRect(),i:getComputedStyle(x).backgroundImage})).find(x=>/gradient/.test(x.i));
  const n=(e.textContent||'').replace(/−/g,'-').split('→').map(s=>s.trim());const v=(s)=>/^#/.test(s)?99:/^-#/.test(s)?-99:/^-M/.test(s)?-50:/^M/.test(s)?50:parseFloat(s);return {txt:(e.textContent||'').trim(),v:n.map(v),light:f?Math.round(f.q.width/r.width*100):null,label:e.getAttribute('aria-label')};};
async function bar(){const C=[{fen:'4k3/1q6/8/8/8/8/8/4K3 b - - 0 1',uci:'b7b2',label:'Brilliant',ts:1791000000001,last:null,why:'Black card.'},{fen:'4k3/8/8/8/8/8/1Q6/4K3 w - - 0 1',uci:'b2b7',label:'Brilliant',ts:1791000000000,last:null,why:'White card.'}];
  await run('kunal761','the bar',{ct_mybrilliancies:C},async(b)=>{await b.tile('Review');await b.settle(800);await b.tapText(/can you spot them again\?/,{wait:1200});await b.page.locator('[data-ct="pz-top"]').waitFor({state:'visible',timeout:15000});await b.settle(700);
    const wait=async()=>{let m=null;for(let k=0;k<40;k++){m=await b.page.evaluate(BAR);if(m&&m.v.length===2&&m.v.every(x=>isFinite(x)))return m;await b.page.waitForTimeout(500);}return m;};
    await b.move('b7','b2',900);const y=await wait();await b.shot('557-pz20-bar-black-kunal761');
    L.say(!!y&&y.v.length===2&&y.v.every(x=>x<=-5)&&y.light<50,'his phone: TC-PZ20o a card won for Black: the bar reads "'+(y&&y.txt)+'", '+(y&&y.light)+' percent of it light',y);
    await Z.tapAria(b,'Next card',900);await b.move('b2','b7',900);const w=await wait();
    L.say(!!w&&w.v.length===2&&w.v.every(x=>x>=5)&&w.light>50,'his phone: TC-PZ20p (must still) a card won for White: "'+(w&&w.txt)+'", '+(w&&w.light)+' percent of it light',w);});}

L.run(async()=>{const B={words,short,show,end,kinds,line,online,bar};for(const k of Object.keys(B))if(on(k))await B[k]();},'546-small-faults-of-puzzles-and-the-drill');
