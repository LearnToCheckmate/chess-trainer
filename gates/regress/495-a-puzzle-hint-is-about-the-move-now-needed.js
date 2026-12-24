'use strict';
// gates/regress/495-a-puzzle-hint-is-about-the-move-now-needed.js - FROM THE SECOND MOVE OF A PUZZLE ON, HINT SPEAKS OF THE MOVE HE IS ASKED FOR NOW, READ FROM THE POSITION ON THE BOARD;
// NO HINT NAMES A PIECE THAT IS GONE OR A MATE LENGTH THAT NO LONGER HOLDS. TC-PZ15a..m.
//
// WHY [batch 18 #557 B14; jobs/a-puzzle-hint-is-about-the-move-now-needed-2026-12-23 (PZ15), the app audit's A4-02, his B on question 267, Wed 23 Dec 2026]: "The first hint stays in the top row
// after the right first move, and Hint on move 2 gives the same words: 'There is mate in two, and it starts with a check.' By then the check has been played and it is mate in one. The app
// writes one hint per puzzle, for its first move only, and 799 of the 890 puzzles have two or more moves to find." What he agreed to: "The hint clears when its move has been played. On a
// later move, Hint writes a new one from the position on the board, by the same reading the app makes for the first move. If none can be written it says 'Good. Now finish it: look for the
// next forcing move.'" Its close: "(1) After the right first move the old hint is gone, and Hint on the second move does not repeat it; (2) read over every puzzle with more than one move: no
// hint names a piece that has been taken or a mate length that no longer holds; (3) in the white bubble, as PZ13 builds it."
// THE ENGINE BRANCH: no engine is asked anywhere; every launch passes ct_pool '3'.
// WHAT IT READS. Block 'hints' (node, no browser): the shipped pzHintAt, lifted out of chess.jsx by its name (gates/engine-extract.js), at every later move of every puzzle of the pack, the
// stored line walked to it. EACH SENTENCE IS THEN CHECKED BY THIS GATE'S OWN READING OF THE BOARD, never by the function that wrote it: the pieces come from the FEN, what a piece attacks from
// a few lines here, a mate from playing the moves out. A sentence this gate does not know fails it. Block 'screen': the bundle under test (CT_APP), driven as he plays; the hint is found by
// its words and the bubble is read as gate 437 reads it (gates/drive/bubble.js).
//  TC-PZ15a DENOMINATOR the pack has 890 puzzles, more than 750 with two or more moves to find, more than 1100 later moves, and every stored line replays to its end.
//  TC-PZ15b on the second move no hint is the first move's again.
//  TC-PZ15c every piece a hint names stands on the square it names, in the colour it names, at that moment.
//  TC-PZ15d every mate length a hint names holds: the move needed mates; or no move mates at once and the move needed mates against every reply.
//  TC-PZ15e every hint is about the move needed: the piece to take is the one it takes, the check is the one it gives, the piece to move out or to promote is the one it moves, 'You are in
//           check' is said in check and names the right way out, a mate threat named is there, and 'Look after it' stands only beside a quiet move whose piece guards the named one (PZ19).
//  TC-PZ15f every hint is a sentence this gate knows, and at least 1000 of them are read from the position; the rest are his sentence.
//  TC-PZ15g PRECONDITION the first training puzzle is up and its hint says mate in two.
//  TC-PZ15h after the right first move that hint is nowhere on screen.
//  TC-PZ15i Hint then says what the move now needed has to do, in the white bubble (RE-KEYED batch 18 PZ21: 'Their king on h8 can still go to g8. Look for a check that takes that square away.';
//           it was 'There is mate in one.', which only counted the task down): whole, over no square, no button and no row, with no tail, the board where it was (gate 433's lines b, c, d, e, g).
//  TC-PZ15j a wrong second move says why and keeps THAT hint under it.
//  TC-PZ15k where no reading is to be had (a king and pawn ending: h4, h3, h2, h1=Q) the hint calls the move quiet, and one step from the queen it names the pawn. RE-KEYED batch 18 PZ20: it was
//           his sentence, "look for the next forcing move", which 120 times of 122 stood before a quiet move.
//  TC-PZ15l a puzzle of the Daily or an online pack - a position and no FEN, an id of its own - gets the same later hints (40 of the pack's puzzles handed over that way).
//  TC-PZ15m zero app errors.
// KNOW ITS LIMIT: the Daily puzzle and the online packs come over the network and are not driven on the screen; TC-PZ15l hands their kind of puzzle to the function. His fonts are not here.
// CT_G495_BLOCKS=hints,screen, CT_G495_GEOS=kunal761,se,side-ins,laptop and CT_G495_PART=<i>/<n> (a slice of the pack) narrow a run (a subset is never the whole gate); CT_G495_SHOTS=<dir> also
// writes a picture of each state.
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=52 red=19 scope=trial:2c28433154b1 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/a-puzzle-hint-is-about-the-move-now-needed-2026-12-23.json, break one-hint-for-the-whole-puzzle: every move gets the first move's hint again, as before this change: 'mate in two' with mate in one left, a piece already taken - red: TC-PZ15b, TC-PZ15c, TC-PZ15d, TC-PZ15e, TC-PZ15f, TC-PZ15i, TC-PZ15j, TC-PZ15k; the real code (bundle b485e68b8b15) 52 of 52 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=52 red=1 scope=trial:fe5dda050e2d how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/a-puzzle-hint-is-about-the-move-now-needed-2026-12-23.json, break a-hint-about-another-piece: the reading of the board is taken as it comes, so 'Look after it' names another of his pieces beside a capture, a check or a new queen - red: TC-PZ15e; the real code (bundle b485e68b8b15) 52 of 52 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=52 red=15 scope=trial:c00bef77f13f how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/a-puzzle-hint-is-about-the-move-now-needed-2026-12-23.json, break his-sentence-for-every-later-move: no later hint is read from the position: every one is 'Good. Now finish it: look for the next forcing move.' - red: TC-PZ15f, TC-PZ15i, TC-PZ15j, TC-PZ15k; the real code (bundle b485e68b8b15) 52 of 52 in the same run
const L=require('../lib');const Z=require('../drive/puzzles');const E=require('../engine-extract');const fs=require('fs');
const {READ,byName,pt,same,tapName,shots,launch,until,bubble}=require('../drive/bubble');
const INS='0,21,47,47';const ALLG=[{k:'kunal761',geo:'kunal761'},{k:'se',geo:'se'},{k:'side-ins',geo:'w812h375',ins:INS,side:true},{k:'laptop',geo:'w1280h800',wide:true}];   /* the laptop's page is another layout with a Hint button of its own: lines g, h, i and j there */
const ONLYG=(process.env.CT_G495_GEOS||'').split(',').filter(Boolean),ONLYB=(process.env.CT_G495_BLOCKS||'').split(',').filter(Boolean),PART=/^(\d+)\/(\d+)$/.exec(process.env.CT_G495_PART||'');
const shot=shots(process.env.CT_G495_SHOTS||'');const HIS='Good. Now finish it: look for the next forcing move.';
// ---- this gate's own reading of a position
const NM={k:'king',q:'queen',r:'rook',b:'bishop',n:'knight',p:'pawn'};const ix=(q)=>(8-(+q[1]))*8+'abcdefgh'.indexOf(q[0]);const nm=(i)=>'abcdefgh'[i%8]+(8-Math.floor(i/8));
const cells=(f)=>{const o=[];for(const c of f.split(' ')[0]){if(c==='/')continue;if(/\d/.test(c)){for(let k=0;k<+c;k++)o.push('');}else o.push(c);}return o;};
const white=(p)=>p!==p.toLowerCase();
const attacks=(a,from,t)=>{const F=ix(from),T=ix(t),p=a[F];if(!p||F===T)return false;const r=Math.floor(F/8),c=F%8,dr=Math.floor(T/8)-r,dc=T%8-c,k=p.toLowerCase();const clear=()=>{const sr=Math.sign(dr),sc=Math.sign(dc);let x=r+sr,y=c+sc;while(x!==r+dr||y!==c+dc){if(a[x*8+y])return false;x+=sr;y+=sc;}return true;};
  return k==='n'?Math.abs(dr*dc)===2:k==='k'?Math.max(Math.abs(dr),Math.abs(dc))===1:k==='p'?Math.abs(dc)===1&&dr===(white(p)?-1:1):((k!=='b'&&(dr===0||dc===0)&&clear())||(k!=='r'&&Math.abs(dr)===Math.abs(dc)&&clear()));};
const anyOf=(a,isW,t)=>a.some((p,i)=>p&&white(p)===isW&&attacks(a,nm(i),t));
const mates=(g,m)=>E.getStatus(E.makeMove(g,m))==='checkmate';
/* what is wrong with a hint, or null: h the sentence, g the position now, m the move needed, S its stored words */
const wrongWith=(h,g,m,S)=>{const f=E.toFEN(g),a=cells(f),W=/ w /.test(f),from=E.rc2sq(m.fr,m.fc),to=E.rc2sq(m.tr,m.tc),g2=E.makeMove(g,m),b=cells(E.toFEN(g2));const mover=NM[a[ix(from)].toLowerCase()],check=/[+#]$/.test(S),cap=!!a[ix(to)]||(mover==='pawn'&&from[0]!==to[0]),took=a[ix(to)]?NM[a[ix(to)].toLowerCase()]:cap?'pawn':null,promo=/=/.test(S);
  const inChk=E.isInCheck(g.board,g.turn);const at=(kind,sq,mine)=>{const p=a[ix(sq)];return !!p&&NM[p.toLowerCase()]===kind&&(white(p)===W)===mine;};let x;
  const need=(ok,c,why)=>ok?null:{c,why};const all=(...l)=>l.find(Boolean)||null;
  if(h===HIS)return null;
  if(/^There is mate in one\.$/.test(h))return need(mates(g,m),'d','the move needed does not mate');
  /* batch 18 PZ21: the sentences a mate hint, a player in check and a discovered check have now; gate 549 holds each to the whole board, first moves and the drill's too */
  if((x=/^You are in check\. The right way out (is mate|mates in two)\.$/.exec(h)))return need(inChk&&(x[1]==='is mate')===mates(g,m),'d','he is not in check, or that is not what the way out does');
  if((x=/^You are in check\. Their (\w+) on ([a-h][1-8]) can be taken: take it with the (\w+)\.$/.exec(h)))return all(need(at(x[1],x[2],false),'c','no such piece there'),need(inChk&&cap&&x[3]===mover&&(to===x[2]||(mover==='pawn'&&!a[ix(to)]&&x[2]===to[0]+from[1])),'e','the way out is '+S));
  if((x=/^Your (\w+) on ([a-h][1-8]) is attacked by the (\w+) on ([a-h][1-8])\. (?:Put a piece in the way|Pin the (\w+) to the king)\.$/.exec(h)))return all(need(at(x[1],x[2],true)&&at(x[3],x[4],false)&&attacks(a,x[4],x[2])&&(!x[5]||x[5]===x[3]),'c','no such piece there'),need(!check&&!cap&&!promo&&!inChk,'e','it stands beside '+(inChk?'a way out of check':promo?'a new queen':cap?'a capture':'a check')),need(x[5]?attacks(b,to,x[4])&&attacks(b,x[4],x[2]):!attacks(b,x[4],x[2]),'e',x[5]?'the piece that moves does not pin it':'it is not in the way') /* DR13's second reader (batch 18, B13): against a smaller piece a guard is no help */);
  if((x=/^Move your (\w+): the (\w+) behind it gives check(?:, and the \w+ hits the (\w+) on ([a-h][1-8]))?\.$/.exec(h)))return all(need(!x[3]||at(x[3],x[4],false),'c','no such piece there'),need(x[1]===mover&&check&&!attacks(b,to,nm(b.indexOf(W?'k':'K'))),'e','that is not who gives the check'));
  if((x=/^Their (\w+) on ([a-h][1-8]) can be attacked(?: by a smaller piece)?\.$/.exec(h)))return all(need(at(x[1],x[2],false),'c','no such piece there'),need(anyOf(b,W,x[2]),'e','it is not attacked after the move'));
  if((x=/^Their king on ([a-h][1-8]) (?:has no free square|can still go to [a-h1-8, or]+|still has \S+ squares? to go to)\. (?:Look for a check .+|Move a piece out of the way of your \w+)\.$/.exec(h)))return all(need(at('king',x[1],false),'c','their king is not there'),need(mates(g,m),'d','the move needed does not mate'));
  if((x=/^(Your|A new) (\w+) gives the mate( when the piece in front of it moves away)?\.$/.exec(h)))return all(need(mates(g,m),'d','the move needed does not mate'),need(x[3]||x[1]==='A new'||x[2]===mover,'e','the '+mover+' gives it'));
  if((x=/^There is mate in two(, and it starts with a check)?\.$/.exec(h)))return all(need(!E.getLegal(g).some(v=>mates(g,v)),'d','there is mate in one'),need(E.getLegal(g2).length>0&&E.getLegal(g2).every(r=>{const g3=E.makeMove(g2,r);return E.getLegal(g3).some(v=>mates(g3,v));}),'d','the move needed does not mate in two'),need(!!x[1]===check,'e','the check'));
  if((x=/^Their (\w+) on ([a-h][1-8]) can be taken(?:\. Take it with the (\w+)\.|: take it, even though it can be taken back\.)$/.exec(h))){const ep=mover==='pawn'&&cap&&!a[ix(to)];return all(need(at(x[1],x[2],false),'c','no such piece there'),need(cap&&(to===x[2]||(ep&&x[2]===to[0]+from[1])),'e','the move needed takes on '+to),need(!x[3]||x[3]===mover,'e','it is taken with the '+mover));}
  if((x=/^Now take the (\w+)\.$/.exec(h)))return need(cap&&took===x[1],'e','the move needed takes '+(took||'nothing'));
  if((x=/^Your (\w+) has a check that also hits the (\w+) on ([a-h][1-8])\.$/.exec(h)))return all(need(at(x[2],x[3],false),'c','no such piece there'),need(x[1]===mover&&check,'e','the check is not that piece\'s'),need(attacks(b,to,x[3]),'e','it does not hit it'));
  if((x=/^There is a safe check with your (\w+)\.$/.exec(h)))return need(x[1]===mover&&check,'e','the move needed is no check with it');
  if((x=/^A check works here(?:, even though it gives up your (\w+))?\.$/.exec(h)))return all(need(check,'e','the move needed is no check'),need(!x[1]||x[1]===mover,'e','it gives up the '+mover));
  if((x=/^Their (\w+) on ([a-h][1-8]) is short of defenders\. Attack it\.$/.exec(h)))return all(need(at(x[1],x[2],false),'c','no such piece there'),need(anyOf(b,W,x[2]),'e','it is not attacked after the move'));
  if((x=/^One move sets up a mate threat on ([a-h][1-8])\.$/.exec(h))){const gT={...g2,turn:g.turn,ep:null};return need(!E.isInCheck(gT.board,g.turn)&&E.getLegal(gT).some(v=>E.rc2sq(v.tr,v.tc)===x[1]&&mates(gT,v)),'d','no mate on that square is threatened');}
  if((x=/^They threaten (\S+) mate\. Stop that first\.$/.exec(h))){const gN={...g,turn:g.turn==='w'?'b':'w',ep:null};const same=(q,v)=>E.toSAN(q,v,E.applyMove(q.board,v)).replace(/[+#]$/,'')===x[1]&&mates(q,v);return all(need(!inChk&&E.getLegal(gN).some(v=>same(gN,v)),'d','they do not threaten it'),need(!E.getLegal(g2).some(v=>same(g2,v)),'e','the move needed does not stop it'));}
  if((x=/^Your (\w+) on ([a-h][1-8]) is under attack from the (\w+) on ([a-h][1-8])\. Move it away\.$/.exec(h)))return all(need(at(x[1],x[2],true)&&at(x[3],x[4],false),'c','no such piece there'),need(attacks(a,x[4],x[2]),'c','it does not attack it'),need(from===x[2],'e','the move needed moves another piece'));
  if((x=/^Your (\w+) on ([a-h][1-8]) is attacked(?: by the (\w+) on ([a-h][1-8]))?\. Look after it\.$/.exec(h)))return all(need(at(x[1],x[2],true)&&(!x[3]||at(x[3],x[4],false)),'c','no such piece there'),need(!check&&!cap&&!promo&&!inChk,'e','it stands beside '+(inChk?'a way out of check':promo?'a new queen':cap?'a capture':'a check')),need(attacks(b,to,x[2])||(!!x[4]&&attacks(a,x[4],x[2])&&!attacks(b,x[4],x[2])),'e','the piece that moves does not guard it, nor stand in the attacker\'s way') /* batch 18 PZ19: said only where the answer looks after that piece; PZ21: a piece put in the way does */);
  if((x=/^Your pawn on ([a-h][1-8]) can become a (\w+)\.$/.exec(h)))return all(need(at('pawn',x[1],true),'c','no pawn there'),need(from===x[1]&&promo&&NM[/=(\w)/.exec(S)[1].toLowerCase()]===x[2],'e','the move needed is '+S));
  if((x=/^Your (\w+) can pin their (\w+) on ([a-h][1-8]) to the (\w+)\.$/.exec(h)))return all(need(at(x[2],x[3],false),'c','no such piece there'),need(x[1]===mover&&attacks(b,to,x[3]),'e','the pin is not that piece\'s'));
  if((x=/^Your (\w+) can attack the (\w+) on ([a-h][1-8]) and the (\w+) on ([a-h][1-8]) at once\.$/.exec(h)))return all(need(at(x[2],x[3],false)&&at(x[4],x[5],false),'c','no such pieces there'),need(x[1]===mover&&attacks(b,to,x[3])&&attacks(b,to,x[5]),'e','it does not attack both'));
  if((x=/^You are in check(?: again)?\. (Find the right square for the king|Put a piece in the way)\.$/.exec(h)))return need(inChk&&!cap&&(mover==='king')===/king/.test(x[1]),'e',inChk?'the way out is '+S:'he is not in check');
  if((x=/^(?:Now a|Another) quiet (\w+) move(?: that threatens mate)?\.$/.exec(h)))return need(!check&&!cap&&!promo&&!inChk&&x[1]===mover,'e','the move needed is '+S);   /* batch 18 PZ20: where nothing else can be read a quiet move is called one; 'threatens mate' is gate 546's */
  return {c:'f',why:'a sentence this gate does not know'};};

const hints=()=>{L.note('source: '+E.SRC_PATH+'  md5 '+E.SOURCE_MD5);const src=fs.readFileSync(E.SRC_PATH,'utf8').split('\n');let PZ=[];
  try{const i=src.findIndex(l=>l.startsWith('const PUZZLES=[')),j=src.findIndex(l=>l.startsWith('const PZ=PZ_CUR.concat('));PZ=Function(src.slice(i,j+1).join('\n')+';return PZ;')();}catch(e){L.note('the pack could not be read: '+e.message);}   /* the pack as the app builds it: its own lines, run as they stand */
  const say=typeof E.pzHintAt==='function'?E.pzHintAt:(p)=>E.pzText(p).hint;   /* a tree from before this change has one hint a puzzle */
  let multi=0,later=0,again=[],own=0,his=0,broken=[];const bad={c:[],d:[],e:[],f:[]};
  const pack=PART?PZ.filter((p,i)=>i%(+PART[2])===(+PART[1])-1):PZ;
  for(const p of pack){if(!p.sol||p.sol.length<2)continue;multi++;let g=E.fromFEN(p.fen);const first=say(p,0);
    for(let k=0;k<p.sol.length;k++){const m=E.findMoveBySAN(g,p.sol[k]);if(!m){broken.push(p.id+' '+p.sol[k]);break;}
      if(k>0){later++;let h='';try{h=say(p,k);}catch(e){h='THREW '+e.message;}if(k===1&&h===first)again.push(p.id+' "'+h+'"');if(h===HIS)his++;else own++;
        const w=wrongWith(h,g,m,p.sol[k]);if(w)bad[w.c].push(p.id+' move '+(k+1)+' ('+p.sol[k]+'): "'+h+'" - '+w.why);}
      g=E.makeMove(g,m);const r=p.reply&&p.reply[k];if(r){const rm=E.findMoveBySAN(g,r);if(!rm){broken.push(p.id+' '+r);break;}g=E.makeMove(g,rm);}}}
  const n=PART?+PART[2]:1,few=(l)=>l.length?': '+l.slice(0,3).join('; '):'';
  L.say((PART||PZ.length===890)&&multi>750/n&&later>1100/n&&broken.length===0,'every puzzle: TC-PZ15a DENOMINATOR the pack has '+PZ.length+' puzzles'+(PART?' (part '+PART[0]+' read)':'')+', '+multi+' of them with two or more moves to find, '+later+' later moves, and every stored line replays ('+broken.length+' do not'+few(broken)+')',{n:PZ.length,multi,later});
  L.say(later>0&&again.length===0,'every puzzle: TC-PZ15b on the second move no hint is the first move\'s again ('+again.length+' of '+multi+few(again)+')',again.length);
  L.say(later>0&&bad.c.length===0,'every puzzle: TC-PZ15c every piece a hint names stands where it says, in the colour it says ('+bad.c.length+' of '+later+' wrong'+few(bad.c)+')',bad.c.length);
  L.say(later>0&&bad.d.length===0,'every puzzle: TC-PZ15d every mate length and every mate threat a hint names holds ('+bad.d.length+' of '+later+' wrong'+few(bad.d)+')',bad.d.length);
  L.say(later>0&&bad.e.length===0,'every puzzle: TC-PZ15e every hint is about the move needed ('+bad.e.length+' of '+later+' are not'+few(bad.e)+')',bad.e.length);
  L.say(later>0&&bad.f.length===0&&own>=1000/n&&own+his===later,'every puzzle: TC-PZ15f '+own+' of the '+later+' hints are read from the position and '+his+' are his sentence; '+bad.f.length+' are unknown to this gate'+few(bad.f),{own,his});
  const O=pack.filter(p=>p.sol&&p.sol.length>1).slice(0,40);const off=[];let read=0;for(const p of O){const q={pos:E.fromFEN(p.fen),id:'lichess:'+p.id,sol:p.sol,reply:p.reply,goal:p.goal,motif:p.motif,level:p.level,hint:say(p,0),explain:'Solved!'};
    for(let k=1;k<p.sol.length;k++){read++;let a='',b='';try{a=say(q,k);b=say(p,k);}catch(e){a='THREW '+e.message;}if(a!==b||!a)off.push(p.id+' move '+(k+1)+': "'+a+'" and "'+b+'"');}}
  L.say(read>=40&&off.length===0,'every puzzle: TC-PZ15l '+O.length+' puzzles handed over as the Daily and the packs hand theirs (a position, no FEN) get the same later hints: '+(read-off.length)+' of '+read+few(off),read);};

const H1='There is mate in two, and it starts with a check\\.',H2='Their king on h8 can still go to g8\\. Look for a check that takes that square away\\.';const TASK='(White to move: mate in 2|Solved)$';const PRE='(Back-rank mate · Easy: )?';   /* a short upright phone writes the puzzle's motif and level before its hint (#550 a42) */
const NEEDP=[/^Back to Journey$/,/^Menu and settings$/,/^Hint$/,/^Show move$/,/^Reset$/,/^Flip$/,/^Previous puzzle$/,/^Next puzzle$/,/^(Puzzle )?\d+ of \d+/];   /* RE-KEYED batch 18 PZ24: this puzzle is number 15 of Novice now, it was the first */
const text=(m)=>m&&m.bub?m.bub.text:null;
const screen=async(G)=>{const P=G.k+': ';const b=await launch(G,'g495-'+G.k);let err=null;const r={};const rd=(says,show,task)=>b.page.evaluate(READ,{says,show,task:task===undefined?TASK:task});
  try{await b.open();await Z.states['train'](b);await b.settle(900);r.m0=await rd(H1);await tapName(b,'Hint');await b.settle(300);r.h1=await rd(H1);await shot(b,G.k+'-1-first-hint');
    await b.move('e1','e8',0);r.ok=await until(b,'✓ Re8\\+: good!');await b.settle(1100);r.r=await rd('✓ Re8\\+: good!',H1);r.gone=!(await b.page.evaluate((s)=>new RegExp(s).test((document.getElementById('root').textContent||'').replace(/\s+/g,' ')),H1));await shot(b,G.k+'-2-first-move-played');   /* Black's reply comes 450ms later */
    await tapName(b,'Hint');await b.settle(300);r.h2=await rd('^💡');await shot(b,G.k+'-3-second-hint');
    await b.move('e8','e7',0);await until(b,'✗ Re7 ');await b.settle(500);r.w=await rd('✗ Re7 ');await shot(b,G.k+'-4-wrong-second-move');
    await b.move('e8','f8',900);r.end=await until(b,'Solved!',2500);
    if(G.wide)throw 0;
    /* a puzzle of the first tier (g35, by its place in the pack: 36 until PZ24; Black: h4 a4, h3 a5, h2 Kb8, h1=Q), by the count's own number box */
    const c=await b.page.evaluate(()=>{const e=[...document.querySelectorAll('button,[role=button]')].find(x=>/^(Puzzle )?\d+ of \d+/.test(x.getAttribute('aria-label')||(x.textContent||'').trim())&&x.getBoundingClientRect().height>1);if(!e)return null;const q=e.getBoundingClientRect();return [q.left+q.width/2,q.top+q.height/2];});
    if(c){await b.page.mouse.click(c[0],c[1]);await b.settle(400);const i=b.page.locator('input[aria-label^="Puzzle number"]');if(await i.count()){await i.first().fill(String(Z.place('g35').n));await tapName(b,'Go');await b.settle(900);r.k0=await b.page.evaluate(READ,{says:'^💡',task:'^Black to move'});
      const step=async(a,z)=>{await b.move(a,z,900);await b.settle(700);await tapName(b,'Hint');await b.settle(300);const m=await b.page.evaluate(READ,{says:'^💡'});return m;};
      r.k1=await step('h5','h4');r.k2=await step('h4','h3');r.k3=await step('h3','h2');await shot(b,G.k+'-5-one-step-from-a-queen');}}
  }catch(e){if(e!==0)err=String(e&&e.message||e).split('\n')[0].slice(0,200);}
  L.say(!err&&!!r.m0&&!!r.m0.board&&!r.m0.bub&&new RegExp('^💡 '+PRE+H1+'$').test(text(r.h1)||''),P+'TC-PZ15g PRECONDITION the first training puzzle is up and Hint says "'+text(r.h1)+'"'+(err?' ('+err+')':''),{board:r.m0&&r.m0.board});
  L.say(r.ok===true&&!!r.r&&!r.r.show&&r.gone===true,P+'TC-PZ15h after Re8+ the first move\'s hint is '+(r.gone?'gone':'STILL ON SCREEN')+' and the bubble says "'+text(r.r)+'"',{t:text(r.r)});
  L.say(new RegExp('^💡 '+PRE+H2+'$').test(text(r.h2)||''),P+'TC-PZ15i Hint on the second move says "'+text(r.h2)+'"',{want:H2});
  if(!G.wide&&r.h2&&r.h2.bub&&r.m0)bubble(P,'the second hint',r.h2,r.m0,null,Object.assign({},G,{need:NEEDP}),new RegExp('^💡 '+PRE+H2+'$'),'TC-PZ15i/');
  L.say(/^✗ Re7 /.test(text(r.w)||'')&&new RegExp('💡 '+PRE+H2+'$').test(text(r.w)||'')&&!/mate in two/.test(text(r.w)||''),P+'TC-PZ15j a wrong second move says why and keeps that hint: "'+text(r.w)+'"',{t:text(r.w)});
  if(!G.wide)L.say(!!r.k0&&!!r.k0.board&&/^💡 Now a quiet pawn move\.$/.test(text(r.k1)||'')&&/^💡 Another quiet pawn move\.$/.test(text(r.k2)||'')&&/Your pawn on h2 can become a queen\.$/.test(text(r.k3)||'')&&same(r.k3.board,r.k0.board),P+'TC-PZ15k the pawn ending: "'+text(r.k1)+'", "'+text(r.k2)+'", and one step from the queen "'+text(r.k3)+'"; the board '+(r.k3&&r.k0&&same(r.k3.board,r.k0.board)?'has not moved':'MOVED or was not read'),{end:r.end});
  L.say(b.errs.length===0,P+'TC-PZ15m zero app errors',b.errs.slice(0,3));await b.close();};

L.run(async()=>{const on=(k)=>!ONLYB.length||ONLYB.includes(k);
  if(on('hints'))hints();
  if(on('screen'))for(const G of ALLG){if(ONLYG.length&&!ONLYG.includes(G.k))continue;await screen(G);}
},'495-a-puzzle-hint-is-about-the-move-now-needed');
