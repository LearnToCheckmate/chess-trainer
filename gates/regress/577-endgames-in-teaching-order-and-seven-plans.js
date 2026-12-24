'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: every launch passes ct_pool '3'; nothing here reads an engine number.
// gates/regress/577-endgames-in-teaching-order-and-seven-plans.js - LS38. TC-LS38a..m. THE ENDGAMES PAGE GOES FROM EASY TO HARD IN THREE SECTIONS, AND THE COUNT, ITS LIST, PREVIOUS AND NEXT
// GO WITH IT; WHAT IS SAVED STAYS WITH ITS LESSON; THE SEVEN GAMBITS THAT OPENED WITH NO PLAN HAVE ONE, AND EACH SAYS ONLY WHAT ITS BOARD SHOWS.
//
// WHY [batch 18 #557, seat B5; jobs/endgames-in-teaching-order-and-plans-for-seven-gambits-2026-12-23; US-R392]. The second app audit (23 Dec 2026, B2-15): the endgames stood in the order
// they were added - Two Bishops Mate, twelve moves and very rare, was the fourth, Back-Rank Mate the sixth, the two rook endings every player needs the tenth and eleventh, Fool's Mate the
// twentieth and Queen Mate: the Box Method, which teaches the first lesson's method, the last. A beginner goes down the page or taps Next. The order is the auditor's.
//
// THE ORDER IS PINNED HERE, name by name (ORDER below): it is what the job asks for. Gate 456 holds the page, the numbers, Next, Previous and the list to one another, whatever the order is.
//   TC-LS38a (node) DENOMINATOR: every endgame of lessons.js is in ORDER once and every name of ORDER is a lesson; the seven gambits are there, each with a plan of one or two sentences.
//   TC-LS38b the page: three sections, closed, 44 tall, First mates, Pawns and rooks, Mating pictures, each with its count; opened, the rows are ORDER, top to bottom.
//   TC-LS38c the first row opens as Lesson 1, Next walks ORDER to the last, each lesson with its own number, and Previous walks back; off at both ends.
//   TC-LS38d the list under the count is ORDER, numbered.
//   TC-LS38e saved things stay with their lessons: a place half way through Two Bishops Mate, the days of Back-Rank Mate and of Lucena Position, and the last lesson an older build kept by number.
//   TC-LS38f the filter box finds an endgame by its name, under its own section.
//   TC-LS38g each of the seven plans is on its lesson's first card, whole, under the introduction, with the button under the finger, and in the More sheet: at his phone's size and at 320x568.
//   TC-LS38h (node) THE PLANS AGAINST THE BOARD: each is read as a note on the last move of its lesson by gate 526's readers (pins, hits, men, files, counts, moves), and what those cannot
//            read is held by FACTS below, each tied to the words it is for, so a plan that is worded anew without them turns this red.
//   TC-LS38m zero app errors.
// SITUATIONS (the first words of every line): 'node'; '375x761+51,31' his phone in the Home Screen app; '320x568'; '812x375 sideways' (the page only).
// CT_G577_ONLY=<node,order,plans> picks the blocks, CT_LESSONS another lessons.js (a control). NOT COVERED: that a plan is the best one, and how its words read.
// NO CONTROL HAS RUN YET, and the blocks order and plans have not run in a browser: the node part read 9 pass, 0 fail on 24 Dec 2026. The breaks are in
// gates/pairs/jobs/endgames-in-teaching-order-and-plans-for-seven-gambits-2026-12-23.json; a CONTROL-RECORD line goes here once they have been run.
// CONTROL-RECORD: 85130d28 2026-12-24 total=9 red=2 scope=env:CT_G577_ONLY=node how=THE PAIRS BREAK 577-a-gambit-with-no-plan applied to the tree, the lines that need no browser: TC-LS38a and TC-LS38h red; the same lines on the tree as it stands all pass. The browser lines have no record yet: no browser has run them
const L=require('../lib');const D=require('../drive/lesson');const fs=require('fs'),path=require('path'),os=require('os');const E=require('../engine-extract');
const SRC=path.resolve(process.env.CT_LESSONS||path.join(__dirname,'..','..','lessons.js'));const ONLY=(process.env.CT_G577_ONLY||'').split(',').filter(Boolean);const runs=(k)=>!ONLY.length||ONLY.includes(k);
const norm=s=>String(s==null?'':s).replace(/\s+/g,' ').trim();const ex=(a,n)=>a.slice(0,n==null?3:n);const esc=(s)=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');const short=(e)=>String(e&&e.message||e).split('\n')[0].slice(0,180);
const LIB=(()=>{const w={};new Function('window',fs.readFileSync(SRC,'utf8'))(w);const C=w.CTLESSONS;return [].concat(C.OPENINGS||[],C.ENDGAMES||[],C.MORE||[]);})();const op=(n)=>LIB.find(o=>o.name===n);
const HAVE=LIB.filter(o=>/endgame/i.test(o.cat)).map(o=>o.name);
// the auditor's order; the lesson he called Dovetail Mate shows the swallow's tail and has that name since LS36 (batch 18, B11), which put a true Dovetail beside it
const ORDER=[['First mates',["Fool's Mate",'Back-Rank Mate','Queen Mate: the Box Method','King & Queen Mate','Two-Rook Checkmate','King & Rook Mate']],
  ['Pawns and rooks',['Square of the Pawn','King & Pawn: the 6th Rank','Queen vs Pawn (on the 7th)','Rook vs Pawn','Philidor Position (the draw)','Lucena Position']],
  ['Mating pictures',['Arabian Mate','Smothered Mate',"Anastasia's Mate","Boden's Mate",'Epaulette Mate',"Swallow's Tail Mate","Dovetail Mate (Cozio's Mate)",'Two Bishops Mate','Rook & Knight Mate','Bishop & Knight Mate']]];
const ALL=ORDER.flatMap(s=>s[1]),N=ALL.length;
const SEVEN=['Milner-Barry Gambit','Portuguese Gambit','Marshall Gambit (Semi-Slav)','Nakhmanson Gambit','Fajarowicz Gambit','Frankenstein-Dracula Gambit','Wing Gambit (French)'];
const sentences=(s)=>s.split(/(?<=[.!?])\s+(?=[A-Z\u2026])/);

// ── the plans against the board: each fact is [the words of the plan it is for, what it says, the test on the last board of the line] ──
const turnTo=(g,c)=>g.turn===c?g:{...g,turn:c,ep:null};const opp=c=>c==='w'?'b':'w';const rc=s=>[8-(+s[1]),'abcdefgh'.indexOf(s[0])];
const play=(g,c,san)=>{if(!g)return null;const h=turnTo(g,c);if(E.isInCheck(h.board,opp(c)))return null;let m=null;try{m=E.findMoveBySAN(h,san);}catch(e){}return m?E.makeMove(h,m):null;};
const his=(g,c,...sans)=>sans.reduce((x,s)=>play(x,c,s),g);                                       // moves of one side, one after the other, the other side passing
const man=(g,q)=>{const [r,c]=rc(q),p=g&&g.board[r][c];return p?p.c+p.t:'';};
const pawns=(g,c,f)=>g.board.reduce((n,row)=>{const p=row['abcdefgh'.indexOf(f)];return n+(p&&p.t==='p'&&p.c===c?1:0);},0);
const count=(g,c,t)=>g.board.reduce((n,row)=>n+row.filter(p=>p&&p.c===c&&p.t===t).length,0);
const castles=(g,c,san)=>{const h=turnTo(g,c);return !E.isInCheck(h.board,opp(c))&&E.getLegal(h).some(m=>{const x=E.makeMove(h,m);return x.history[x.history.length-1].san.replace(/[+#]/,'')===san;});};
const FACTS=(looks)=>{const sees=(g,q,to)=>{const [r,c]=rc(q);return !!g&&!!g.board[r][c]&&looks(g.board,r,c,true).has(to);};
  const W=(g,...m)=>his(g,'w',...m),B=(g,...m)=>his(g,'b',...m),mid=(g,c)=>{const q=c==='w'?'e1':'e8';return man(g,q)===c+'k';},open=(g,f)=>!pawns(g,'w',f)&&!pawns(g,'b',f);
  return {
   'Milner-Barry Gambit':[['Nb5 hits the queen','a knight on b5 looks at the queen on d4',g=>sees(W(g,'Nb5'),'b5','d4')&&man(g,'d4')==='bq'],['stops it with \u2026a6','with the pawn on a6 the knight on b5 can be taken',g=>!!play(W(B(g,'a6'),'Nb5'),'b','axb5')],
     ['guard e5 with Qe2','a queen on e2 looks at the pawn on e5',g=>sees(W(g,'Qe2'),'e2','e5')&&man(g,'e5')==='wp'],['the open c-file','no pawn stands on the c-file',g=>open(g,'c')],['lead in development','White has castled and Black has not',g=>man(g,'g1')==='wk'&&mid(g,'b')],['still in the middle','the black king is on e8',g=>mid(g,'b')]],
   'Portuguese Gambit':[['Your knight on d7 is pinned, so \u2026c6 hits the b5-bishop at once','the knight on d7 cannot move; a pawn on c6 looks at the bishop on b5, and then the knight can',g=>man(g,'b5')==='wb'&&sees(B(g,'c6'),'c6','b5')&&man(g,'d7')==='bn'&&!play(g,'b','Nb6')&&!!B(g,'c6','Nb6')],
     ['if White has pushed d5, step back with \u2026Bf5 first and then play \u2026a6','White can push d5, and then the pawn looks at the bishop on e6; that bishop can go to f5, and then a pawn on a6 looks at the bishop on b5',g=>{const h=W(g,'d5');return !!h&&sees(h,'d5','e6')&&man(h,'e6')==='bb'&&sees(B(h,'Bf5','a6'),'a6','b5');}],['castle, and a rook takes the open e-file','no pawn stands on the e-file, and after castling a rook can go to e8',g=>open(g,'e')&&!!B(g,'Be7','O-O','Re8')]],
   'Marshall Gambit (Semi-Slav)':[['Black cannot castle short','with the knight away from g8 he still cannot castle short, for the bishop looks at f8',g=>man(g,'d6')==='wb'&&!castles(B(g,'Nf6'),'b','O-O')&&sees(g,'d6','f8')],['Nf3, castle and aim for Ne5','after Nf3 White can castle short, and the knight can go on to e5',g=>!!W(g,'Nf3','O-O','Ne5')],
     ['if the queen takes on g2, hit her with Bf3','the queen can take on g2, and then a bishop on f3 looks at her',g=>{const h=W(B(g,'Qxg2'),'Bf3');return !!h&&man(h,'g2')==='bq'&&sees(h,'f3','g2');}]],
   'Nakhmanson Gambit':[['a piece down','White has one piece less',g=>['n','b','r','q'].reduce((n,t)=>n+count(g,'b',t)-count(g,'w',t),0)===1],['the last rook with Rae1','the rook of a1 can go there, and stands behind the one on e4',g=>!!W(g,'Rae1')&&man(g,'a1')==='wr'&&man(g,'e4')==='wr'],
     ['aim at e7','the bishop on g5 and the rook on e4 look at the bishop on e7',g=>sees(g,'g5','e7')&&sees(g,'e4','e7')&&man(g,'e7')==='bb'],['the king behind it, who cannot castle any more','the king is on e8 and has lost the right to castle',g=>mid(g,'b')&&!g.castling.bK&&!g.castling.bQ],
     ['The pawn on c3 can wait','a black pawn is on c3 and White can take it',g=>man(g,'c3')==='bp'&&!!play(g,'w','bxc3')]],
   'Fajarowicz Gambit':[['a second time with \u2026Qe7','the knight looks at e5 now, and after \u2026Qe7 the queen does too',g=>sees(g,'c6','e5')&&sees(B(g,'Qe7'),'e7','e5')&&man(g,'e5')==='wp'],['castle short and play \u2026Re8','he can castle short, and then the rook can go to e8 behind the queen',g=>castles(g,'b','O-O')&&!!B(g,'Qe7','O-O','Re8')],
     ['\u2026b6 and \u2026Bb7 bring out your c8-bishop','the bishop is on c8, and after \u2026b6 it can go to b7',g=>man(g,'c8')==='bb'&&!!B(g,'b6','Bb7')]],
   'Frankenstein-Dracula Gambit':[['\u2026Bb7: it hits the knight on a8','from b7 the bishop looks at the knight on a8',g=>man(g,'a8')==='wn'&&sees(B(g,'Bb7'),'b7','a8')],['\u2026Nd4 then opens its way to the queen on d5','with the knight on d4 the way from b7 to the queen on d5 is free',g=>man(g,'c6')==='bn'&&man(g,'d5')==='wq'&&!sees(B(g,'Bb7'),'b7','d5')&&sees(B(g,'Bb7','Nd4'),'b7','d5')],
     ['a knight for a rook','with the a8-knight taken Black has the two bishops, one rook and two knights to White\'s two bishops, two rooks and one knight',g=>{const h=B(g,'Bb7','Bxa8');return !!h&&count(h,'b','r')===1&&count(h,'w','r')===2&&count(h,'b','n')===2&&count(h,'w','n')===1&&count(h,'b','b')===2&&count(h,'w','b')===2&&count(h,'w','p')===count(h,'b','p');}],
     ["White's king is still at home",'the white king is on e1',g=>mid(g,'w')],['attack with \u2026f4','the pawn can go there',g=>!!B(g,'f4')]],
   'Wing Gambit (French)':[['c3 and d4','both pawns can go there',g=>!!W(g,'c3','d4')],['play Bd3 and castle','he can',g=>!!W(g,'c3','d4','Bd3','O-O')],['down the a- and b-files','no white pawn stands on either',g=>!pawns(g,'w','a')&&!pawns(g,'w','b')],['keeps a knight off f6','the pawn on e5 looks at f6',g=>man(g,'e5')==='wp'&&sees(g,'e5','f6')]]};};

function node(){
  const twice=ALL.filter((n,i)=>ALL.indexOf(n)!==i),miss=HAVE.filter(n=>!ALL.includes(n)),none=ALL.filter(n=>!HAVE.includes(n)),bad=SEVEN.filter(n=>{const o=op(n);const k=o&&o.plans?sentences(norm(o.plans)).length:0;return k<1||k>2;});
  L.say(HAVE.length>=22&&!twice.length&&!miss.length&&!none.length,'node TC-LS38a DENOMINATOR the '+HAVE.length+' endgames of lessons.js each have one place in the order, in sections of '+ORDER.map(s=>s[1].length).join(', ')+(miss.length?': WITHOUT A PLACE '+miss.join(', '):'')+(none.length?': NOT IN THE LIBRARY '+none.join(', '):''),{twice,miss,none});
  L.say(!bad.length,'node TC-LS38a the seven gambits that had no plan have one, each of one or two sentences'+(bad.length?': NOT '+bad.join(', '):''),SEVEN.map(n=>[n,op(n)&&op(n).plans]));
  // each plan as a note on the last move of its line, read by gate 526's readers: a lessons.js with the plans in the place of those seven notes
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'g577-')),f=path.join(dir,'lessons.js');let T=null,looks=null,err=null;
  try{const w={};new Function('window',fs.readFileSync(SRC,'utf8'))(w);const C=w.CTLESSONS;for(const k of ['OPENINGS','ENDGAMES','MORE'])C[k]=(C[k]||[]).filter(o=>SEVEN.includes(o.name)&&o.plans).map(o=>({...o,notes:o.notes.map((n,i)=>i===o.notes.length-1?o.plans:''),vars:undefined}));
    fs.writeFileSync(f,'window.CTLESSONS='+JSON.stringify(C)+';');const had=process.env.CT_LESSONS;process.env.CT_LESSONS=f;try{const R=require('./526-lesson-notes-say-what-the-board-shows.js');T=R.T;looks=R.looks;}finally{if(had===undefined)delete process.env.CT_LESSONS;else process.env.CT_LESSONS=had;}}catch(e){err=short(e);}
  fs.rmSync(dir,{recursive:true,force:true});
  const read=T?Object.keys(T).flatMap(k=>T[k].map(x=>({k,...x}))):[],wrong=read.filter(x=>!x.ok),F=looks?FACTS(looks):{};
  for(const n of SEVEN){const o=op(n),plan=norm(o&&o.plans),l=o&&E.loadSANs(o.line),g=l&&l.ok?l.positions[l.positions.length-1]:null,mine=read.filter(x=>x.at.indexOf(n)===0),off=wrong.filter(x=>x.at.indexOf(n)===0),fs_=(F[n]||[]);
    const no=fs_.filter(([w,say,test])=>{let ok=false;try{ok=plan.includes(w)&&!!g&&!!test(g);}catch(e){}return !ok;}).map(([w,say])=>say+(plan.includes(w)?'':' (the plan does not say "'+w+'" any more)'));
    L.say(!err&&!!g&&plan.length>0&&fs_.length>=2&&!off.length&&!no.length,'node TC-LS38h '+n+': "'+plan+'" - '+fs_.length+' facts of its last board hold ('+fs_.map(x=>x[1]).join('; ')+') and '+mine.length+' claims read by gate 526\'s readers'+(no.length?': NOT TRUE '+no.join('; '):'')+(off.length?': NOT TRUE '+off.map(x=>x.why).join('; '):''),{err,no,off:off.map(x=>x.why),fen:g&&E.toFEN(g)});}
}

// ── the page and the lesson ──
const read=(b)=>b.page.evaluate(()=>{const vis=e=>{const r=e.getBoundingClientRect();return r.width>1&&r.height>1;};const tx=e=>e?(e.innerText||'').replace(/\s+/g,' ').trim():'';
  const secs=[...document.querySelectorAll('[data-ct="lib-sec"]')].filter(vis).map(e=>{const n=e.querySelector('[data-ct="lib-sec-n"]'),r=e.getBoundingClientRect();const w=[...e.querySelectorAll('span')].map(x=>x.children.length?'':(x.textContent||'').trim()).find(t=>/[A-Za-z]{3}/.test(t));
    return {w,n:n?+n.innerText:null,open:e.getAttribute('aria-expanded'),h:Math.round(r.height*10)/10,rows:[...e.parentElement.querySelectorAll('button[data-lib-row]')].filter(vis).map(x=>{const nm=x.querySelector('span[style*="block"]'),t=nm&&[...nm.childNodes].find(c=>c.nodeType===3),mk=nm&&nm.querySelector('span');return {name:(t?t.data:tx(nm)).trim(),mark:mk?tx(mk):'',y:Math.round(x.getBoundingClientRect().top)};})};});
  const g=document.querySelector('[data-ct="lib-group-n"]');return {secs,badge:tx(g),rows:[...document.querySelectorAll('button[data-lib-row]')].filter(vis).length};});
const SEE=()=>{const vis=s=>[...document.querySelectorAll('[data-ct="'+s+'"]')].find(x=>x.getBoundingClientRect().height>0)||null;const t=e=>e?(e.innerText||'').replace(/\s+/g,' ').trim():'';const p=vis('lesson-prev-lesson'),n=vis('lesson-next-lesson');
  return {name:t(vis('lesson-name')),cnt:t(vis('lesson-count-txt')).replace(/\s*\u25be$/,''),pv:p?p.disabled:null,nx:n?n.disabled:null,card:[...document.querySelectorAll('button')].some(x=>/^Watch the moves$/.test(t(x)))};};
const openPage=async(b)=>{await b.home();await b.tile('Discover');await b.settle(400);await b.tapText(/^Endgames$/,{wait:600});await b.settle(200);};
const gotIt=async(b)=>{if(await D.hasBtn(b,/^Watch the moves$/))await D.tapBtn(b,/^Watch the moves$/,200);};   // the first card's button (HM21; it read Got it, play)
const secsOk=(p,open)=>!!p&&p.secs.length===ORDER.length&&p.secs.every((s,i)=>s.w===ORDER[i][0]&&s.n===ORDER[i][1].length&&s.h>=43.5&&s.open===(open?'true':'false')&&JSON.stringify(s.rows.map(r=>r.name))===JSON.stringify(open?ORDER[i][1]:[]));
const PHONE=(name,st)=>L.launch(L.geoOpts(Object.assign({},L.HOME_SCREEN_APP,{name,store:Object.assign({},L.HOME_SCREEN_APP.store,{ct_pool:'3'},st||{})})));

async function order(){
  const T='375x761+51,31 ',days=(n)=>Array.from({length:n},(_,i)=>'2026-11-'+String(i+1).padStart(2,'0')),TB='Two Bishops Mate',PLY=5,LAST='Rook vs Pawn';
  const b=await PHONE('g577-order',{ct_learnprog:JSON.stringify({'Back-Rank Mate':{learned:true,days:days(2),bseq:1},'Lucena Position':{learned:true,days:days(10),bseq:1}}),ct_lessonplace:JSON.stringify({[TB]:{p:'d',v:'',k:PLY}}),ct_lastlesson:String(LIB.findIndex(o=>o.name===LAST))});
  try{await b.open();let p0=null,p1=null,err=null;try{await openPage(b);p0=await read(b);await D.openSections(b);await b.settle(150);p1=await read(b);}catch(e){err=short(e);}
    if(process.env.CT_SHOTS){await openPage(b).catch(()=>{});await b.shot('557-ls38-endgames-375x761');await D.openSections(b);await b.settle(200);await b.shot('557-ls38-endgames-open-375x761');}
    L.say(!err&&secsOk(p0,false)&&p0.rows===0&&secsOk(p1,true)&&p1.badge===String(N)&&p1.secs.flatMap(s=>s.rows).every((r,i,a)=>!i||r.y>a[i-1].y),T+'TC-LS38b the page has three closed sections ('+(p0?p0.secs.map(s=>s.w+' '+s.n).join(', '):'none')+'), and opened its '+N+' rows are in teaching order, '+ALL[0]+' first, '+ALL[N-1]+' last',{err,closed:p0,open:p1&&p1.secs.map(s=>s.rows.map(r=>r.name))});
    // the walk, in the page: press Next until it is off, then Previous
    let down=[],up=[],list=[];err=null;
    try{await openPage(b);await D.openSections(b);await D.openRow(b,new RegExp('^'+esc(ALL[0])+'$'),{keep:true});await gotIt(b);
      const step=async(ct)=>{const out=[await b.page.evaluate(SEE)];for(let i=0;i<60;i++){const was=out[out.length-1].name;const did=await b.page.evaluate((ct)=>{const k=[...document.querySelectorAll('[data-ct="'+ct+'"]')].find(x=>x.getBoundingClientRect().height>0);if(!k||k.disabled)return false;k.click();return true;},ct);if(!did)break;let s=null;for(let j=0;j<40;j++){await b.page.waitForTimeout(25);s=await b.page.evaluate(SEE);if(s.name!==was)break;}out.push(s);if(s.name===was)break;}return out;};
      down=await step('lesson-next-lesson');await gotIt(b);await b.page.locator('[data-ct="lesson-count"]').first().click({timeout:5000});await b.settle(400);
      list=await b.page.evaluate(()=>[...document.querySelectorAll('[data-ct="lesson-pick-row"]')].map(e=>e.getAttribute('aria-label')||''));await b.page.locator('[data-ct="lesson-pick-close"]').first().click({timeout:5000});await b.settle(250);up=await step('lesson-prev-lesson');}catch(e){err=short(e);}
    const wrong=(got,want)=>got.map((s,i)=>s.name===want[i]&&s.cnt==='Lesson '+(ALL.indexOf(want[i])+1)+' of '+N?null:'step '+(i+1)+' is '+s.name+' "'+s.cnt+'", not '+want[i]).filter(Boolean),wd=wrong(down,ALL),wu=wrong(up,[...ALL].reverse());
    L.say(!err&&down.length===N&&!wd.length&&down[0].pv===true&&down[N-1].nx===true&&up.length===N&&!wu.length,T+'TC-LS38c Next walks the '+N+' from '+(down[0]?down[0].name+' "'+down[0].cnt+'"':'nothing')+' to '+(down.length?down[down.length-1].name+' "'+down[down.length-1].cnt+'"':'nothing')+', and Previous walks back'+(wd.length?': NOT '+ex(wd).join('; '):'')+(wu.length?': BACK NOT '+ex(wu).join('; '):''),{err,steps:[down.length,up.length]});
    const lw=list.map((t,i)=>t.replace(/, this lesson$/,'')===(i+1)+'. '+ALL[i]?null:t).filter(Boolean);L.say(!err&&list.length===N&&!lw.length,T+'TC-LS38d the list under the count has them in the same order, numbered 1 to '+N+(lw.length?': NOT '+ex(lw).join('; '):''),{err,n:list.length});
    // what was saved
    let marks=null,at=null;err=null;try{await openPage(b);await D.openSections(b);const p=await read(b);marks=p.secs.flatMap(s=>s.rows).filter(r=>r.mark).map(r=>r.name+' '+r.mark).join(', ');}catch(e){err=short(e);}
    L.say(!err&&marks==='Back-Rank Mate \u2713 2/10, Lucena Position \u2605',T+'TC-LS38e the days and the star are on their own rows ('+marks+')',{err});
    err=null;try{await b.page.evaluate(([k,v,p])=>localStorage.setItem('ct_lessonplace',JSON.stringify({[k]:{p:'d',v:'',k:p}})),[TB,'',PLY]);await openPage(b);await D.openSections(b);await D.openRow(b,new RegExp('^'+esc(TB)+'$'),{keep:true});await b.settle(400);const s=await b.page.evaluate(SEE);at={name:s.name,cnt:s.cnt,card:s.card,ply:await D.demoPly(b)};}catch(e){err=short(e);}
    L.say(!err&&!!at&&at.name===TB&&at.ply===PLY&&!at.card&&at.cnt==='Lesson '+(ALL.indexOf(TB)+1)+' of '+N,T+'TC-LS38e '+TB+', left at its move '+PLY+', opens there, as '+(at&&at.cnt),{err,at});
    // the filter
    let f=null;err=null;try{await openPage(b);await b.page.fill('[data-ct="lib-filter"]','lucena');await b.settle(400);f=await read(b);await b.page.fill('[data-ct="lib-filter"]','');}catch(e){err=short(e);}
    L.say(!err&&!!f&&f.secs.length===1&&f.secs[0].w==='Pawns and rooks'&&f.secs[0].rows.length===1&&f.secs[0].rows[0].name==='Lucena Position',T+'TC-LS38f "lucena" leaves its one row, under Pawns and rooks',{err,f});
  }finally{L.say(b.errs.length===0,T+'TC-LS38m zero app errors',b.errs.slice(0,3));await b.close();}
  // the last lesson, kept by its number in the library by an older build
  {const c=await PHONE('g577-last',{ct_lastlesson:String(LIB.findIndex(o=>o.name===LAST)),ct_learnprog:JSON.stringify({[LAST]:{learned:true,days:days(1),bseq:1}})});let home='',s=null,err=null;
    try{await c.open();home=await c.page.evaluate(()=>{const e=document.querySelector('[data-ct="home-today"]');return e?(e.innerText||'').replace(/\s+/g,' '):'';});await c.page.locator('[data-ct="home-today"]').first().click({timeout:5000});await c.settle(900);await gotIt(c);s=await c.page.evaluate(SEE);}catch(e){err=short(e);}
    L.say(!err&&home.includes('Continue: '+LAST)&&!!s&&s.name===LAST&&s.cnt==='Lesson '+(ALL.indexOf(LAST)+1)+' of '+N,T+'TC-LS38e the last lesson, kept by its number, is still '+LAST+' (Home: "'+(/Continue: [^.]{0,40}/.exec(home)||[''])[0]+'"), as '+(s&&s.cnt),{err,s});L.say(c.errs.length===0,T+'TC-LS38m zero app errors',c.errs.slice(0,3));await c.close();}
  // the page on the small phone and on its side
  for(const [t,o] of [['320x568 ',{geo:'se'}],['812x375 sideways ',{geo:'w812h375',realInsets:'0,21,47,47'}]]){const c=await L.launch({...o,name:'g577-'+t.trim().replace(/\W+/g,'-'),store:{ct_pool:'3'}});let p0=null,p1=null,err=null;
    try{await c.open();await openPage(c);p0=await read(c);await D.openSections(c);await c.settle(150);p1=await read(c);}catch(e){err=short(e);}
    L.say(!err&&secsOk(p0,false)&&secsOk(p1,true),t+'TC-LS38b the three sections, closed, and opened the rows in teaching order',{err,closed:p0&&p0.secs.map(s=>[s.w,s.n,s.open,s.h]),open:p1&&p1.secs.map(s=>s.rows.map(r=>r.name))});L.say(c.errs.length===0,t+'TC-LS38m zero app errors',c.errs.slice(0,3));await c.close();}
}

// the first card of each of the seven, and the plan in the More sheet
const CARD=(plan)=>{const t=e=>(e.innerText||'').replace(/\s+/g,' ').trim();const b=[...document.querySelectorAll('button')].find(x=>t(x)==='Watch the moves'&&x.getBoundingClientRect().height>1);if(!b)return null;const c=b.parentElement,p=[...c.children].find(e=>t(e)===plan);if(!p)return {plan:false,says:t(c).slice(0,120)};
  const r=b.getBoundingClientRect(),h=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2),q=p.getBoundingClientRect(),cr=c.getBoundingClientRect(),i=[...c.children].indexOf(p);
  return {plan:true,after:t(c.children[i-1]||p).slice(0,30),hidden:p.scrollHeight-p.clientHeight,in:q.top>=cr.top-0.5&&q.bottom<=cr.bottom+0.5&&cr.top>=-0.5&&cr.bottom<=innerHeight+0.5,fs:parseFloat(getComputedStyle(p).fontSize),lines:Math.round((q.height-14)/parseFloat(getComputedStyle(p).lineHeight)),btn:Math.round(r.height*10)/10,hit:!!h&&(h===b||b.contains(h))};};
async function plans(){for(const [t,go] of [['375x761+51,31 ',()=>PHONE('g577-plans')],['320x568 ',()=>L.launch({geo:'se',name:'g577-plans-se',store:{ct_pool:'3'}})]]){const b=await go();const bad=[],got=[];
    try{await b.open();for(const n of SEVEN){const o=op(n),plan=norm(o&&o.plans);let c=null,s='',err=null;try{await D.openLesson(b,'Gambits',new RegExp('^'+esc(n)+'$'));await b.settle(200);c=await b.page.evaluate(CARD,plan);if(process.env.CT_SHOTS&&(n===SEVEN[0]||n===SEVEN[3]))await b.shot('557-ls38-plan-'+n.split(' ')[0].toLowerCase()+'-'+t.trim().split('+')[0]);
          await gotIt(b);await D.tapBtn(b,/^More for this lesson$/,500);s=await b.page.evaluate(()=>{const n=document.querySelector('[data-ct="lesson-sheet-nav"]');return n?(n.parentElement.innerText||'').replace(/\s+/g,' '):'';});await D.closeSheet(b);}catch(e){err=short(e);}
        got.push([n.split(' ')[0],c&&c.lines]);if(err||!plan||!c||!c.plan||c.after!==norm(o.idea).slice(0,30)||c.hidden>1||!c.in||c.fs<12||c.btn<43.5||!c.hit||!s.includes(plan))bad.push(n+' ('+(err||(!plan?'no plan':!c?'no card':!c.plan?'the plan is not on the card: "'+c.says+'"':!s.includes(plan)?'not in the More sheet':JSON.stringify(c)))+')');}
    }catch(e){bad.push(short(e));}
    L.say(got.length===SEVEN.length&&!bad.length,t+'TC-LS38g each of the seven first cards has its plan under the introduction, whole, the button under the finger, and the More sheet has it ('+got.map(x=>x[0]+' '+x[1]+' lines').join(', ')+')'+(bad.length?': NOT '+ex(bad,2).join('; '):''),ex(bad,7));
    L.say(b.errs.length===0,t+'TC-LS38m zero app errors',b.errs.slice(0,3));await b.close();}}

L.run(async()=>{if(runs('node'))node();if(runs('order'))await order();if(runs('plans'))await plans();},'577-endgames-in-teaching-order-and-seven-plans');
