'use strict';
// GEOMETRY [batch 18 B32, RV86]: his phone (kunal761, 375x761 with ct_safe 51,31, R19) for everything the friend's screen does; the narrowest phone (se, 320x568), a short phone (w375h667),
// a phone held sideways (w667h375) and an iPad upright (w820h1180) for how it stands and what it says.
// INPUT SPACE [#555 B2, jobs/widen-the-input-space part 4a: every gate header states the input space it covers AND the part it never visits].
//   VISITS: in Node every game the repository holds (his 40 test games, the audit's, the great games, the famous ones, the texts of gate 447) and 200 made up move by move, with promotions,
//   castling, taking in passing, up to 300 half-moves, set-up starts and positions of more than 64 moves; links cut at every place, with every letter changed, swapped, doubled and left out,
//   of another version, empty, of 20,000 letters, and links with a right check that are no game. In the browser a Brilliant of White's and a slip of Black's, names on and off, the board either
//   way round, the whole review; a clean browser and one with a game against the computer, a mistakes drill and a lesson under way; a link that opens the app and one that comes to an open tab.
//   NEVER VISITS: a real chat app and what it does with a link; a phone's share list; the store apps; his own 196 games (the one line that runs the link over a file of games is at the head of
//   gates/drive/link.js); an online game with a running clock beside a link; larger system text.
// THE ENGINE BRANCH: every launch passes ct_pool '3'. The sender's review is recorded (gates/drive/review.js). The friend's browser asks its own engine for the bar over the board and for the
// reason of a slip, so what is asserted of those is that they come, never a number.
// gates/regress/618-a-shared-game-opens-with-one-tap.js - RV86. TC-RV86a..p. US-R435.
//
// WHY [batch 18, jobs/a-shared-game-opens-with-one-tap-2026-12-24; Kunal's answer A on question 319, Thu 24 Dec 2026, 'yes, as drawn']: a shared picture went out with the app's plain address, so
// the friend who tapped it landed on Home. The moves travel in the link now, behind the #, and the link opens the game at the move that was sent, on Review's own moves screen.
//   a  IN NODE, there and back: every game comes back move for move, position for position, with its result, its half-move, its grade, the way round and its names
//   b  a move's letter is its place among the legal moves in the order the head of the coder gives, worked out here on its own, and it is the same whatever order the app lists its moves in
//   c  THE LINKS OF 24 DEC 2026: links written on that day, kept here as they went out, open today as they did then. If this line is red a link somebody sent has stopped opening
//   d  a link that is cut, changed, empty, of another version, 20,000 letters long or no game is refused, at once
//   e  the letters are the 64 every chat app keeps, the last one is never - or _, names are in it only when they were asked for, and the longest real game stays under 400
//   f  the worker of the app hands out the app for such an address, with and without a network
//   g  the sheet says that the link opens this game, and the share list is handed the app's address with the game behind the #: the move he is on, its grade, his way round; no name without the switch
//   h  the whole review goes out with a link that opens the game at its start
//   i  in a clean browser the link opens the game at that move: the board square by square, the badge, the sentence, the button; the names only when they were sent; the address is clean
//   j  arrows go through the game and the bubble names the move that was sent; nothing jumps
//   k  at five sizes the board has all the room it can, no word is cut or under 12 points, every button takes a tap of 44
//   l  no request holds the game, nor a name: read off the wire, off every request and off what an error report would send
//   m  a cut, a changed and an empty link say so in one line, Home opens and the store is, byte for byte, what a plain opening leaves
//   n  over a game against the computer, a drill and a lesson under way: Back leads to Home, and what he had is still there - also when the link comes to a tab that is open
//   o  Review the whole game reviews it on this phone, and it is then a pasted game of his; before that tap nothing is kept
//   p  zero app errors
// THE INSTRUMENT. The friend's board is read by the picture on each square (gate 584's way) and held to the sender's, never to the link. The controls of the letters are links made worse by hand,
// not by the coder; the order of the moves is worked out from their names in gates/drive/link.js. What goes over the wire is read by a server of this gate's own in front of the harness's, for a
// browser's own list of requests shows the address with its # and cannot say what was sent.
const fs=require('fs'),path=require('path'),http=require('http');
const L=require('../lib'),LK=require('../drive/link'),E=require('../engine-extract');
const K=LK.load(E),ONLY=(process.env.CT_G618_ONLY||'').split(',').filter(Boolean),want=(k)=>!ONLY.length||ONLY.includes(k);
const r1=(v)=>Math.round(v*10)/10;
// ── c: links as they went out on 24 Dec 2026, version A. NEVER CHANGE A LINE OF THIS LIST AND NEVER TAKE ONE AWAY; add one when a new way of writing (another first letter) comes. ──────────────
const SENT=[
 ['AnHBBAfNINHRSiALBLiZaCLEJbAhDDSKRBLoBlAMB',{what:'the Opera game at 16.Qb8+',sans:'e4 e5 Nf3 d6 d4 Bg4 dxe5 Bxf3 Qxf3 dxe5 Bc4 Nf6 Qb3 Qe7 Nc3 c6 Bg5 b5 Nxb5 cxb5 Bxb5+ Nbd7 O-O-O Rd8 Rxd7 Rxd7 Rd1 Qe6 Bxd7+ Nxd7 Qb8+ Nxb8 Rd8#',result:'1-0',ply:31,grade:'Brilliant',turned:false,names:'',fen:''}],
 ['ATHJVAeKU2FtIFJpdmVycwOZXhhbXBsZV9wbGF5ZXININHRSiALBLiZaCLEJbAhDDSKRBLoBlAMK',{what:'the same at 15...Nxd7, with names, from Black\'s side',sans:'e4 e5 Nf3 d6 d4 Bg4 dxe5 Bxf3 Qxf3 dxe5 Bc4 Nf6 Qb3 Qe7 Nc3 c6 Bg5 b5 Nxb5 cxb5 Bxb5+ Nbd7 O-O-O Rd8 Rxd7 Rxd7 Rd1 Qe6 Bxd7+ Nxd7 Qb8+ Nxb8 Rd8#',result:'1-0',ply:30,grade:'Blunder',turned:true,names:'Sam Rivers | example_player',fen:''}],
 ['AO0WBAANINHRSiALBLiZaCLEJbAhDDSKRBLoBlAMA',{what:'the same, the whole game',sans:'e4 e5 Nf3 d6 d4 Bg4 dxe5 Bxf3 Qxf3 dxe5 Bc4 Nf6 Qb3 Qe7 Nc3 c6 Bg5 b5 Nxb5 cxb5 Bxb5+ Nbd7 O-O-O Rd8 Rxd7 Rxd7 Rd1 Qe6 Bxd7+ Nxd7 Qb8+ Nxb8 Rd8#',result:'1-0',ply:0,grade:'',turned:false,names:'',fen:''}],
 ['AGVoGAkLGSICfEdQdSWiLkQmImAHAZAUABVdZcFTDBANWjSefCqDpAdAFC',{what:'a club game with a promotion that takes, at 18...dxc1=Q',sans:'d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 Nbd7 c5 Ne5 Nxe5 Bd7 c6 bxc6 Nd3 c5 Qb3 c4 Qb7 cxd3 Nd1 d2+ Ke2 Rb8 Qxa7 Ra8 Qb7 c5 Bf4 Ne4 Rc1 dxc1=Q h4 Bc8 Qxa8 e5 Qb8 Bg4+ f3 Qxb8 Rh2 Qb5+ Ke1 Qb4+ Ke2 Qcd2#',result:'0-1',ply:36,grade:'Great',turned:true,names:'',fen:''}],
 ['AqgNDASNINPHbEFNjKGoKlFCYG',{what:'both sides castling, a draw',sans:'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Be7 Qe2 Nd6 Bxc6 bxc6 dxe5 Nb7 Nc3 O-O',result:'1/2-1/2',ply:18,grade:'Book',turned:false,names:'',fen:''}],
 ['AMU7QAJAIWm_DqyDmnY4LGCPDUEcDfF',{what:'the long castles, still being played',sans:'d4 d5 Nc3 Nc6 Bf4 Bf5 Qd2 Qd7 O-O-O O-O-O',result:'*',ply:9,grade:'Good',turned:false,names:' | Zoë 李',fen:''}],
 ['ACLtKAC8P6k8888p6K8AAAoIBDMHLD',{what:'pieces made of every kind, from a set-up start',sans:'a8=N a1=R Nb6 Ra7 Nd5 Rg7',result:'0-1',ply:2,grade:'Best',turned:false,names:'',fen:'8/P6k/8/8/8/8/p6K/8 w - - 0 40'}],
 ['AvA9NABr3k2rpppppppp8888PPPPPPPPR3K2RfAAJTGOQNH',{what:'Black to move with castling left, from move 9',sans:'O-O-O O-O h5 d4 g5',result:'1-0',ply:1,grade:'Inaccuracy',turned:true,names:'',fen:'r3k2r/pppppppp/8/8/8/8/PPPPPPPP/R3K2R b KQkq - 0 9'}],
 ['AjhfIABrnbqkbnrppp1pppp883pP38PPPP1PPPRNBQKBNRfFADBNABL',{what:'a pawn that can be taken in passing at the start',sans:'dxe3 Nf3 exd2+ Bxd2',result:'*',ply:1,grade:'Forced',turned:false,names:'',fen:'rnbqkbnr/ppp1pppp/8/8/3pP3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 3'}],
 ['AngPLABR6R3Q41Q4Q14Q32Q4QQ4Q2pp1Q4kBNN1KB1AAABDZI',{what:'a position of 218 moves',sans:'Rhg8',result:'1/2-1/2',ply:1,grade:'Miss',turned:false,names:'',fen:'R6R/3Q4/1Q4Q1/4Q3/2Q4Q/Q4Q2/pp1Q4/kBNN1KB1 w - - 0 1'}]];
// ── in Node ────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const START=['8/P6k/8/8/8/8/p6K/8 w - - 0 40','r3k2r/pppppppp/8/8/8/8/PPPPPPPP/R3K2R b KQkq - 3 9','R6R/3Q4/1Q4Q1/4Q3/2Q4Q/Q4Q2/pp1Q4/kBNN1KB1 w - - 0 1','rnbqkbnr/ppp1pppp/8/8/3pP3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 3','4k3/1P6/8/3pP3/8/8/6p1/4K3 w - d6 0 71'];
function games(){const out=[],add=(src,pgn)=>{const G=LK.game(E,pgn);if(G)out.push(Object.assign(G,{src}));},R=(f)=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
  for(const p of LK.split(E,R('fixtures/kunal/kunal-40.pgn')))add('his test games',p);
  for(const f of fs.readdirSync(path.join(__dirname,'..','fixtures','audit-2026-12-22')).filter(f=>/\.pgn$/.test(f)))add('the audit\'s',R('fixtures/audit-2026-12-22/'+f));
  const W={};new Function('window',fs.readFileSync(path.join(L.ROOT,'great-games.js'),'utf8'))(W);for(const g of W.CTGAMES)add('the great games','[Result "'+(g.side==='w'?'1-0':'0-1')+'"]\n\n'+g.moves);
  const C=JSON.parse(R('fixtures/brilliancy-classics-games.json')).games;for(const g of Object.values(C)){const m=Array.isArray(g.moves)?g.moves.join(' '):String(g.moves||g.pgn||'');if(m)add('the famous ones',(g.fen?'[SetUp "1"]\n[FEN "'+g.fen+'"]\n\n':'\n')+m);}
  for(const t of require('../drive/pgn-texts').TEXTS)if(!t.cut)add('gate 447\'s texts',t.pgn);
  return out;}
const made=()=>{const out=[];for(let n=0;n<200;n++)out.push(LK.random(E,1000+n,{plies:n%20===0?300:20+(n*7)%140,fen:n%4===3?START[(n>>2)%START.length]:''}));return out;};
const sum=(t)=>t[0]+K.linkSum(t[0]+t.slice(4))+t.slice(4);   // the same letters with a check that is right for them: a link nobody's app wrote
function nodeBlock(){const P='node TC-RV86';if(!L.say(!!K&&typeof K.linkWrite==='function'&&typeof K.linkRead==='function',P+'a PRECONDITION the app\'s source holds the coder and the reader of the link (LINK_ABC to linkPgn in '+path.basename(E.SRC_PATH)+')'))return;
  const real=games(),rand=made(),t0=Date.now(),links=[],bad=[],by={};let i=0;
  for(const G of real.concat(rand)){i++;const N=G.plies.length,o={ply:i%3===0?N:i%3===1?1:Math.ceil(N/2),grade:K.LINK_GRADES[1+i%11],turned:i%2===0,names:i%5===0?{w:'Sam Rivers',b:'example_player'}:null},r=LK.trip(E,K,G,o);if(r.bad)bad.push((G.src||'made up '+i)+': '+r.bad);else links.push({t:r.t,G,o});if(G.src)by[G.src]=(by[G.src]||0)+1;}
  const all=rand.flatMap(G=>G.plies.map(p=>p.move)),n=(f)=>all.filter(f).length,many=rand.concat(real).flatMap(G=>G.positions).filter((p,k)=>k%3===0&&E.getLegal(p).length>64).length,longest=Math.max(...rand.map(G=>G.plies.length));
  L.say(real.length>=60&&Object.keys(by).length===5&&!bad.length,P+'a '+real.length+' games of the repository come back move for move ('+Object.entries(by).map(([k,v])=>v+' of '+k).join(', ')+')',bad.slice(0,4));
  L.say(rand.length===200&&!bad.length&&n(m=>m.castle)>=50&&n(m=>m.promo)>=50&&n(m=>m.promo&&m.promo!=='q')>=20&&n(m=>m.epCap)>=20&&longest===300&&rand.filter(G=>G.set).length===50&&many>=5,P+'a and 200 made up: '+all.length+' moves with '+n(m=>m.castle)+' castlings, '+n(m=>m.promo)+' promotions, '+n(m=>m.epCap)+' pawns taken in passing, '+longest+' half-moves the longest, 50 from a set-up start, positions of more than 64 moves among them ('+Math.round((Date.now()-t0)/100)/10+' s)',bad.slice(0,4));
  const len=real.map(G=>K.linkWrite(Object.assign({},G,{ply:1,grade:'Best',names:null})).length).sort((a,b)=>a-b),top=links.filter(x=>x.G.src).reduce((a,b)=>a.t.length>b.t.length?a:b);
  L.say(len.length===real.length&&len[0]>8&&len[len.length-1]<400&&K.linkWrite(Object.assign({},top.G,{ply:1,grade:'Best',names:{w:'M'.repeat(40),b:'W'.repeat(40)}})).length<400,P+'e the letters after the address: '+len[len.length>>1]+' in the middle, '+len[len.length-1]+' for the longest real game, under 400 also with two names of 40 letters');
  // b: the order
  const ord=[];let looked=0;for(const G of real.slice(0,12).concat(rand.filter(g=>g.set).slice(0,10))){const t=K.linkBody(G);let at=0;G.plies.forEach((p,k)=>{const w=LK.place(E,G.positions[k],p.move),a=K.LINK_ABC.indexOf(t[at++]),v=w.of>64?a*64+K.LINK_ABC.indexOf(t[at++]):a;looked++;if(v!==w.n)ord.push(p.san+' is written '+v+', its place is '+w.n+' of '+w.of);});if(at!==t.length)ord.push('letters left over');}
  L.say(looked>800&&!ord.length,P+'b each of '+looked+' moves is written as its place by square left, square gone to and piece made, one letter up to 64 moves and two above',ord.slice(0,4));
  const other=[(l)=>l.slice().reverse(),(l)=>{const R=LK.rnd(7);return l.map(m=>[R(),m]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);}].map(f=>LK.load(E,{getLegal:(g)=>f(E.getLegal(g))})),dif=[];
  for(const x of links.slice(0,40))for(const O of other){if(O.linkWrite(Object.assign({},x.G,x.o))!==x.t)dif.push('written differently');const r=O.linkRead(x.t);if(!r||r.plies.map(p=>p.san).join(' ')!==K.linkRead(x.t).plies.map(p=>p.san).join(' '))dif.push('read differently');}
  L.say(links.length>=40&&!dif.length,P+'b with the app listing its moves backwards, or in any order, 40 links are written and read the same',dif.slice(0,3));
  // c: the links that went out
  const old=SENT.map(([t,w])=>{const r=K.linkRead(t);if(!r)return w.what+': refused';const got={sans:r.plies.map(p=>p.san).join(' '),result:r.result,ply:r.ply,grade:r.grade,turned:r.turned,names:r.names?r.names.w+' | '+r.names.b:'',fen:r.fen};return Object.keys(got).filter(k=>got[k]!==w[k]).map(k=>w.what+': '+k+' is '+got[k]).join('; ');}).filter(Boolean);
  L.say(SENT.length>=8&&!old.length,P+'c '+SENT.length+' links written on 24 Dec 2026 open as they did then: '+SENT.map(x=>x[1].what).join(', '),old.slice(0,4));
  // d: damage
  const refuse=(t)=>{try{return K.linkRead(t)===null;}catch(e){return false;}},few=links.filter((x,k)=>k%37===0).concat(links.filter(x=>x.G.set).slice(0,2)),miss=[];let cuts=0,changes=0,swaps=0;
  for(const x of links)for(let k=0;k<x.t.length;k+=x.G.src?1:7){cuts++;if(!refuse(x.t.slice(0,k)))miss.push('cut at '+k+' of '+x.t.length);}
  for(const x of few)for(let k=0;k<x.t.length;k++){for(let v=0;v<64;v+=k<12?1:5){const c=K.LINK_ABC[v];if(c===x.t[k])continue;changes++;if(!refuse(x.t.slice(0,k)+c+x.t.slice(k+1)))miss.push('letter '+k+' made '+c);}
    for(const y of [x.t.slice(0,k)+x.t.slice(k+1),x.t.slice(0,k)+x.t[k]+x.t.slice(k)].concat(k&&x.t[k]!==x.t[k-1]?[x.t.slice(0,k-1)+x.t[k]+x.t[k-1]+x.t.slice(k+1)]:[]))if(y!==x.t){swaps++;if(!refuse(y))miss.push('left out, doubled or swapped at '+k);}}
  L.say(cuts>4000&&changes>5000&&swaps>1000&&!miss.length,P+'d cut at every place ('+cuts+'), with a letter changed ('+changes+'), left out, doubled or swapped with its neighbor ('+swaps+'): each is refused',miss.slice(0,4));
  const g0=links[0].t,odd=[['nothing',''],['one letter','A'],['another version','B'+g0.slice(1)],['a small a','a'+g0.slice(1)],['signs that are no letters',g0.slice(0,12)+'%20'+g0.slice(12)],['20,000 letters',g0+'A'.repeat(20000-g0.length)],['20,000 letters with a right check',sum('AAAA'+'AAA'+'M'.repeat(19992)+'B')],
    ['a move that is no place',sum('AAAA'+'AAB'+'_'+'B')],['a move after mate',(()=>{const G=LK.game(E,'1. f3 e5 2. g4 Qh4#'),t=K.linkWrite(Object.assign({},G,{ply:4,grade:'Best'}));return sum(t.slice(0,-1)+'A'+t.slice(-1));})()],['a half-move behind the last',sum('AAAA'+'AAJ'+'NIN'+'B')],['a grade that is none',sum('AAAA'+'AAB'+'NIN'+'z')],['flags nobody sets',sum('AAAA'+'gAB'+'NIN'+'B')],
    ['a start with two white kings',sum('AAAA'+'IAB'+'KK5k88888884'.slice(0,12)+'AABAN'+'B')],['a start that never ends',sum('AAAA'+'IAB'+'1111'+'B')],['a name longer than it can be',sum('AAAA'+'QAB'+'_'+'A'.repeat(90)+'B')]];
  const T=Date.now(),kept=odd.filter(([,t])=>!refuse(t)).map(x=>x[0]);L.say(odd.length>=14&&!kept.length&&Date.now()-T<1500,P+'d and refused at once, all in '+(Date.now()-T)+' ms: '+odd.map(x=>x[0]).join(', '),kept);
  // e: the letters
  const sg=links.filter(x=>!/^A[\w-]+[A-L]$/.test(x.t)).length,nm=links[1].G,no=K.linkWrite(Object.assign({},nm,{ply:1,grade:'Best',names:null})),yes=K.linkWrite(Object.assign({},nm,{ply:1,grade:'Best',names:{w:'Sam Rivers',b:'example_player'}})),wild=['Zoë \u{1F600} "x" [y]\\','\u674e\u5c0f\u9f99'.repeat(9),''];
  const w=wild.map(x=>{const r=K.linkRead(K.linkWrite(Object.assign({},nm,{ply:1,grade:'Best',names:{w:x,b:'b'}})));return r&&r.names.w;});
  L.say(links.length>200&&!sg&&K.linkRead(no).names===null&&K.linkRead(yes).names.w==='Sam Rivers'&&yes.length>no.length+30&&w[0]==='Zoë \u{1F600} x y'&&w[1]==='\u674e\u5c0f\u9f99'.repeat(9).slice(0,20)&&w[2]==='',P+'e '+links.length+' links hold only the 64 letters and end in a plain one; without the switch no name is in it; a name with other signs comes back without the marks a game\'s text cannot hold, a long one cut at a whole sign',{sg,w});}
async function workerBlock(){const P='node TC-RV86f ',W=require('../drive/worker'),ver={'./index.html':'PAGE','./app.js':'APP','./lessons.js':'LESSONS'};let up=true;
  const w=W.worker(path.join(L.ROOT,'sw.js'),(a)=>{if(!up)throw new TypeError('no network');const u=a.split('#')[0],k=u==='./'?'./index.html':u;return W.file(ver[k]||'x',{etag:'"'+(ver[k]||'x')+'"'});});
  await w.install();await w.activate();const at='./#g='+(SENT[0]?SENT[0][0]:'A'),a=await w.ask(at,'navigate');await w.rest();up=false;const b=await w.ask(at,'navigate');await w.rest();
  L.say(a.t==='PAGE'&&b.t==='PAGE'&&w.kept().every(u=>!/#g=/.test(u)),P+'the worker hands out the app\'s page for the address of a game, with a network ("'+a.t+'") and without one ("'+b.t+'"), and keeps nothing under that address',{kept:w.kept().filter(u=>/#/.test(u))});}
L.run(async()=>{if(want('node')){nodeBlock();await workerBlock();}
  if(ONLY.length)L.note('CT_G618_ONLY='+ONLY.join(',')+': a part, never the suite');
});
