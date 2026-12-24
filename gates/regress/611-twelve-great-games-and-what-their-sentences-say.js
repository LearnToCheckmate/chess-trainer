'use strict';
// GEOMETRY: none. Node only, no browser: the games, their sentences and the readings are data; how they look on a screen is gate 610's.
// INPUT SPACE [#555 B2, jobs/widen-the-input-space part 4a: every gate header states the input space it covers AND the part it never visits].
//   VISITS: all twelve games of great-games.js, every half-move of each by the app's own rules; every sentence before and after a move to find, against the board it is said over; every reading of the engine
//   that is kept for these games, its five lines played out.
//   NEVER VISITS: a judgement ("has spent time", "far away from him"), which a second reader reads (B8, read.md of the job); whether a better game could have been chosen; the screen.
// THE ENGINE BRANCH, STATED: node only, and no engine runs here. The readings are the app's own engine at depth 18, kept in gates/fixtures/611-engine-depth-18.json (node gates/great-games.js --engine makes them).
// gates/regress/611-twelve-great-games-and-what-their-sentences-say.js - THE TWELVE GREAT GAMES: THE SCORE OF EACH AS TWO SOURCES HAVE IT, AND EVERY SENTENCE TRUE ON ITS BOARD. TC-LS46a..h, US-R428.
//
// WHY [#557 LS46, batch 18 B26; jobs/great-games-six-of-indias-2026-12-24 (and the six of jobs/great-games-the-screen-and-six-classics-2026-12-24, LS45); his yes to question 311, 12:03pm ET, Thu 24 Dec 2026]:
// he plays through a famous game and finds the winner's moves. What he is shown is only worth something when the game is the one that was played and when each sentence is so on the board in front of him.
//  TC-LS46a the twelve games are there, six a shelf, in their order, and each ends as the record has it: the number of half-moves, the last move, mate or given up, who won, and the last board.
//  TC-LS46b each score is the same, move for move, in a second source (gates/fixtures/611-great-games-second-source.json, kept as plain moves), and both sources are named in the game's entry.
//  TC-LS46c the moves to find: 6 to 12 a game, none before the game gets sharp, and no stretch that plays by itself is longer than LONGEST half-moves, but for the two named in FAST, where the engine finds every
//           move as good and nothing can be asked (the screen plays a stretch of more than 12 fast, gate 610).
//  TC-LS46d what each sentence says of the board is so. The claims stand beside the words in gates/fixtures/611-great-games-claims.json: [the words, one fact or more]. The words must be in the sentence, every fact must
//           be true on the board (gates/drive/board-facts.js asks it), and EVERY SQUARE AND EVERY MAN A SENTENCE NAMES must be inside such words, with a fact that names that square - so a sentence cannot be
//           changed without its claim, and a claim cannot be true of another square. "Twenty-five moves later" is counted from the last move that was asked.
//  TC-LS46e the engine: each move to find was read to depth 18 and is the best or within NEAR of it, a forced mate being as good as any other, but for the one named in FAMOUS, which stands 0.31 under a move that the
//           file marks as the stronger one; every line that is kept can be played, and a mate in n ends in mate.
//  TC-LS46f the names: each winner as he or she writes it, British India beside Sultan Khan and nobody else; no flag, no picture, no address on the web; nothing says that a player has to do with this app.
//  TC-LS46g the voice: the winner is "you" and never called by his color, no sentence before a move writes that move down, and no two sentences are the same.
//  TC-LS46h the line at the end of each game has its source on the record, and what it says of the board (what was given up) is so on the last board.
//  TC-LS46r the reader of facts can say no: each form of a fact is asked once where it is true and once where it is not, on a board written by hand and on the Opera Game.
// KNOW ITS LIMIT: a claim is written by the same hand as its sentence. What this gate can see is that the words named are there, that the fact is so, and that no square and no man is left out; that the fact is what the
// words MEAN was read by the second reader.
// CONTROLS: gates/pairs/jobs/great-games-six-of-indias-2026-12-24.json, seven broken copies, one for each of b, d (two), e, f, h and r. a, c and g have none of their own: a game with another move or another end is
//   red in b and a both (the first copy leaves a green, because only the order of two moves differs), and c and g are plain counts and words read off the file.
// CONTROL-RECORD: cffa04e3 2026-12-24 total=70 red=1 scope=trial:c4c593d519d0 how=#557 LS46 (batch 18, B26), in Node, no browser [control-records] gates/pairs/jobs/great-games-six-of-indias-2026-12-24.json, break two-moves-change-places: two moves of the opening of Rotlewi against Rubinstein stand in another order: the game is legal, and its last board and its length are the same, but it is not the game that was played - red: TC-LS46b; the real code (bundle c4c593d519d0) 70 of 70 in the same run
// CONTROL-RECORD: cffa04e3 2026-12-24 total=70 red=1 scope=trial:c4c593d519d0 how=#557 LS46 (batch 18, B26), in Node, no browser [control-records] gates/pairs/jobs/great-games-six-of-indias-2026-12-24.json, break a-sentence-names-another-square: a sentence of the Opera Game says that the knight on f6 keeps the rook away from d8, where it is the one on d7 - red: TC-LS46d; the real code (bundle c4c593d519d0) 70 of 70 in the same run
// CONTROL-RECORD: cffa04e3 2026-12-24 total=70 red=1 scope=trial:c4c593d519d0 how=#557 LS46 (batch 18, B26), in Node, no browser [control-records] gates/pairs/jobs/great-games-six-of-indias-2026-12-24.json, break a-sentence-and-its-claim-are-wrong-together: at the mate of the Immortal Game the sentence and the claim beside it both say that the knight covers d7: the words fit the claim, only the board can say that it is not so - red: TC-LS46d; the real code (bundle c4c593d519d0) 70 of 70 in the same run
// CONTROL-RECORD: cffa04e3 2026-12-24 total=70 red=2 scope=trial:c4c593d519d0 how=#557 LS46 (batch 18, B26), in Node, no browser [control-records] gates/pairs/jobs/great-games-six-of-indias-2026-12-24.json, break a-move-the-engine-does-not-like: 17.Nf6+ of the Evergreen Game is asked for in the place of 19.Rad1: famous, and more than three pawns under the best move - red: TC-LS46d, TC-LS46e; the real code (bundle c4c593d519d0) 70 of 70 in the same run
// CONTROL-RECORD: cffa04e3 2026-12-24 total=70 red=1 scope=trial:c4c593d519d0 how=#557 LS46 (batch 18, B26), in Node, no browser [control-records] gates/pairs/jobs/great-games-six-of-indias-2026-12-24.json, break british-india-is-gone: the row of Sultan Khan's game no longer says British India beside his name - red: TC-LS46f; the real code (bundle c4c593d519d0) 70 of 70 in the same run
// CONTROL-RECORD: cffa04e3 2026-12-24 total=70 red=1 scope=trial:c4c593d519d0 how=#557 LS46 (batch 18, B26), in Node, no browser [control-records] gates/pairs/jobs/great-games-six-of-indias-2026-12-24.json, break a-closing-line-without-a-source: the line at the end of the game of the century says that Fischer was 12; the source that is kept says 13 - red: TC-LS46h; the real code (bundle c4c593d519d0) 70 of 70 in the same run
// CONTROL-RECORD: cffa04e3 2026-12-24 total=70 red=1 scope=trial:c4c593d519d0 how=#557 LS46 (batch 18, B26), in Node, no browser [control-records] gates/pairs/jobs/great-games-six-of-indias-2026-12-24.json, break the-reader-says-yes-to-everything: the reader of facts answers that everything is so: every claim would pass - red: TC-LS46r; the real code (bundle c4c593d519d0) 70 of 70 in the same run
const fs=require('fs'),path=require('path');const L=require('../lib');const E=require('../engine-extract.js');const T=require('../great-games.js');const F=require('../drive/board-facts.js')(E);
const FIX=path.join(__dirname,'..','fixtures'),read=(f)=>JSON.parse(fs.readFileSync(path.join(FIX,f),'utf8')),TWO=read('611-great-games-second-source.json').games,CLAIMS=read('611-great-games-claims.json').games;
console.log('611-twelve-great-games: MEASURING '+T.FILE+' by the rules of '+E.SRC_PATH+' md5 '+E.SOURCE_MD5);
const GAMES=T.load()||[],no=T.no,LONGEST=11,FAST={'sultan-khan-1930':53,'gukesh-2024':49},FAMOUS={'anand-2013 45':['Qh4!',35]},J=JSON.stringify,bare=(s)=>String(s).replace(/[+#]/g,'');
// THE RECORD, written by hand: id, shelf, half-moves, the last move, mate or given up, who won, the last board (White's men in capitals)
const KNOWN=[
 ['anand-2013','india',46,'Be3','given up','b','2r3k1/pb4p1/4p3/1p3p1q/5Pn1/P1NQb2P/1P4P1/R1B2R1K'],
 ['sultan-khan-1930','india',129,'Rb8','given up','w','1R6/7p/1P1pknpP/pB1p4/P2Pp1b1/4P1Bq/3K1P2/2R5'],
 ['gukesh-2024','india',116,'Ke5','given up','b','8/8/8/4kp2/6p1/4K1P1/8/8'],
 ['praggnanandhaa-2024','india',73,'Rxh7','given up','w','5kr1/7R/p4p2/2qppp2/4P3/1Q5P/P5PK/8'],
 ['koneru-2020','india',69,'bxc3','given up','w','r3k3/6Q1/p1q1pp2/1p6/3R1n2/2P1R3/P4PPP/6K1'],
 ['divya-2024','india',55,'Rh3#','mate','w','3r3r/R6p/3b3k/2p2Qp1/1P6/1P2P2R/6PP/6K1'],
 ['opera-1858','classics',33,'Rd8#','mate','w','1n1Rkb1r/p4ppp/4q3/4p1B1/4P3/8/PPP2PPP/2K5'],
 ['immortal-1851','classics',45,'Be7#','mate','w','r1bk3r/p2pBpNp/n4n2/1p1NP2P/6P1/3P4/P1P1K3/q5b1'],
 ['evergreen-1852','classics',47,'Bxe7#','mate','w','1r3kr1/pbpBBp1p/1b3P2/8/8/2P2q2/P4PPP/3R2K1'],
 ['rubinstein-1907','classics',50,'Rh3','given up','b','6k1/5ppp/pb2p3/1p2P3/1P2bPnP/P6r/1B4QP/R4R1K'],
 ['century-1956','classics',82,'Rc2#','mate','b','1Q6/5pk1/2p3p1/1p2N2p/1b5P/1bn5/2r3P1/2K5'],
 ['kasparov-1999','classics',87,'Qa7','given up','w','8/Q6p/6p1/5p2/5P2/2p3P1/3r3P/2K1k3']];
// the winners as they write their own names, and what stands beside one of them alone
const WHO={'anand-2013':['Anand','Viswanathan Anand'],'sultan-khan-1930':['Sultan Khan','Sultan Khan'],'gukesh-2024':['Gukesh','Gukesh Dommaraju'],'praggnanandhaa-2024':['Praggnanandhaa','Praggnanandhaa Rameshbabu'],'koneru-2020':['Humpy','Humpy Koneru'],
 'divya-2024':['Divya','Divya Deshmukh'],'opera-1858':['Morphy','Paul Morphy'],'immortal-1851':['Anderssen','Adolf Anderssen'],'evergreen-1852':['Anderssen','Adolf Anderssen'],'rubinstein-1907':['Rubinstein','Akiba Rubinstein'],'century-1956':['Fischer','Bobby Fischer'],
 'kasparov-1999':['Kasparov','Garry Kasparov']},WOMEN=['koneru-2020','divya-2024'];
const PLAY=Object.fromEntries(GAMES.map(G=>[G.id,T.play(G)])),TEXT=(G)=>(G.find||[]).flatMap(x=>[[x,'ask',(G.ask||{})[x]||''],[x,'why',(G.why||{})[x]||'']]);
L.run(async()=>{
 // ── a: the twelve, and how each ended
 L.say(J(GAMES.map(G=>G.shelf+' '+G.id))===J(KNOWN.map(k=>k[1]+' '+k[0])),'TC-LS46a the twelve games stand in the file, India\'s six first, each on its shelf: '+GAMES.map(G=>G.id).join(', '),GAMES.map(G=>G.shelf+' '+G.id));
 for(const [id,,n,last,how,won,men] of KNOWN){const G=GAMES.find(g=>g.id===id),P=G&&PLAY[id],z=P&&P.bad<0?P.at[n]:null,mate=!!P&&P.end==='checkmate',end=z?E.toFEN(z).split(' ')[0]:'';
  L.say(!!P&&P.bad<0&&P.sans.length===n&&P.sans[n-1]===last&&mate===(how==='mate')&&G.side===won&&end===men&&P.sans.join(' ')===G.moves&&(n%2===1)===(won==='w'),'TC-LS46a '+id+': '+n+' half-moves by the app\'s rules, the last '+no(n-1)+last+', '+how+', won by '+(won==='w'?'White':'Black')+' ('+(G?G.who:'?')+'), and the board stands as the record has it',{bad:P&&P.bad,n:P&&P.sans.length,last:P&&P.sans[P.sans.length-1],end:P&&P.end,side:G&&G.side,men:end});}

 // ── b: the second source
 {const out=[];for(const G of GAMES){const s=TWO[G.id];if(!s){out.push(G.id+': no second source');continue;}const a=G.moves.split(' '),b=String(s.moves).split(' '),k=a.findIndex((m,i)=>m!==b[i]);
   L.say(a.length===b.length&&k<0&&Array.isArray(G.src)&&G.src.length===2&&G.src[1]===s.name&&G.src[0]!==G.src[1]&&String(s.from).length>20&&(s.file===true||String(s.how).length>40),'TC-LS46b '+G.id+': '+b.length+' half-moves of the second source, the same one by one ('+(G.src||[]).join('; ')+')',{first:k<0?null:no(k)+a[k]+' and '+b[k],n:[a.length,b.length],name:s.name,src:G.src});}
  L.say(!out.length&&Object.keys(TWO).length===KNOWN.length,'TC-LS46b '+Object.keys(TWO).length+' scores of a second source are kept, one a game',out);}

 // ── c: the moves to find
 {const row=GAMES.map(G=>{const F0=G.find,gaps=[...F0.map((x,i)=>i?x-F0[i-1]-1:x-G.from),PLAY[G.id].sans.length-1-F0[F0.length-1]];return {id:G.id,n:F0.length,first:F0[0],from:G.from,gap:Math.max(...gaps),gaps};});
  L.say(row.length===KNOWN.length&&row.every(r=>r.n>=6&&r.n<=12&&r.from>=16&&r.first-r.from<=4&&r.gap<=(FAST[r.id]||LONGEST)&&(!FAST[r.id]||r.gaps.filter(g=>g>LONGEST).length===1)),'TC-LS46c '+row.reduce((a,r)=>a+r.n,0)+' moves to find, 6 to 12 a game; each game opens past its eighth move and at most four half-moves before the first of them, and plays at most '+LONGEST+' half-moves by itself, but for one stretch each of '+Object.keys(FAST).join(' and ')+': '+row.map(r=>r.id.replace(/-\d+$/,'')+' '+r.n+' from '+no(r.from).replace(/\.+$/,'')+' ('+r.gap+')').join(', '),row);}

 // ── d: the claims
 {let nS=0,nW=0,nF=0,later=0;const SQ=/\b[a-h][1-8]\b/g,MAN=/\b(?:kings?|queens?|rooks?|bishops?|knights?|pawns?|pieces?)\b/gi;const named={sq:0,man:0};
  for(const G of GAMES){const at=PLAY[G.id].at,C=CLAIMS[G.id]||{},out=[];
   for(const [x,k,t] of TEXT(G)){nS++;const where=no(x)+PLAY[G.id].sans[x]+' '+k,rows=((C[x]||{})[k])||[];if(!rows.length){out.push(where+': no claim stands beside it');continue;}
    const spans=[];for(const [w,...facts] of rows){nW++;const i=t.indexOf(w);if(i<0){out.push(where+': the words "'+w+'" are not in it');continue;}if(!facts.length)out.push(where+': "'+w+'" has no fact');spans.push([i,i+w.length,facts.join(' ')]);
     for(const f of facts){nF++;let m;try{m=F.fact(at,x,f,k==='why'?1:0);}catch(e){m=String(e.message);}if(m)out.push(where+' "'+w+'": '+f+' - '+m);}}
    for(const m of t.matchAll(SQ)){named.sq++;if(!spans.some(([a,b,f])=>m.index>=a&&m.index<b&&f.includes(m[0])))out.push(where+': no fact names '+m[0]);}
    for(const m of t.matchAll(MAN)){named.man++;if(!spans.some(([a,b])=>m.index>=a&&m.index<b))out.push(where+': "'+m[0]+'" at letter '+m.index+' is in no claim');}}
   const LATER={'twenty-five':25,'twenty-seven':27};G.find.forEach((x,i)=>{const m=/\b([a-z-]+) moves later\b/i.exec(G.ask[x]||'');if(m){later++;if(!i||LATER[m[1].toLowerCase()]!==Math.floor(x/2)-Math.floor(G.find[i-1]/2))out.push(no(x)+PLAY[G.id].sans[x]+' ask: '+m[0]+', and it is '+(i?Math.floor(x/2)-Math.floor(G.find[i-1]/2):'the first question'));}else if(i&&x-G.find[i-1]-1>LONGEST)out.push(no(x)+PLAY[G.id].sans[x]+' ask: it does not say how many moves went by');});
   const more=Object.keys(C).filter(x=>x!=='end'&&!G.find.includes(+x));if(more.length)out.push('claims for half-moves that are not to find: '+more.join(', '));
   L.say(at.length>1&&TEXT(G).length>=12&&!out.length,'TC-LS46d '+G.id+': what its '+TEXT(G).length+' sentences say of the board is so'+(out.length?'; not so: '+out.slice(0,4).join('; '):''),out);}
  L.say(GAMES.length===KNOWN.length&&nS>=140&&nF>=nW&&nW>=nS&&named.sq>100&&named.man>200&&later===Object.keys(FAST).length,'TC-LS46d DENOMINATOR '+nS+' sentences, '+nW+' claims with '+nF+' facts; they name '+named.sq+' squares and '+named.man+' men, each inside a claim; '+later+' say how many moves went by',{nS,nW,nF,named,later});}

 // ── e: the engine's readings
 {const K=T.kept()||{};let lines=0,mates=0;for(const G of GAMES){const P=PLAY[G.id],out=[],cost=[];
   for(const x of G.find){const R=K[T.key(P.at[x])],o=T.okOf(G,P,x,K),name=no(x)+P.sans[x];if(!R||!o){out.push(name+' was not read');continue;}const all=E.getLegal(P.at[x]).length;
    if(!(R.d>=T.DEPTH)||R.lines.length<Math.min(T.LINES,all))out.push(name+': depth '+R.d+', '+R.lines.length+' lines');if(R.lines.some((l,i)=>i&&l.sc>R.lines[i-1].sc))out.push(name+': the lines are not best first');
    const star=FAMOUS[G.id+' '+x];if(star&&(o.loss<=T.NEAR||!(G.ok[x]||[]).includes(star[0])))out.push(name+' is named as an exception and is none, or '+star[0]+' is not marked as the stronger move');if(o.played===null||o.loss>(star?star[1]:T.NEAR))out.push(name+' is '+(o.played===null?'not among the best '+T.LINES:(o.loss/100).toFixed(2)+' under the best'));else cost.push(o.loss);
    for(const l of R.lines){lines++;let g=P.at[x],k=0,bad='';for(const u of l.pv.split(' ')){const m=E.uciToMove(g,u);if(!m){bad=u;break;}g=E.makeMove(g,m);k++;}if(bad||l.pv.split(' ')[0]!==l.u||T.sq(E.findMoveBySAN(P.at[x],l.san)||{fr:0,fc:0,tr:0,tc:0})!==l.u)out.push(name+': the line of '+l.san+' cannot be played'+(bad?' ('+bad+')':''));
     else if(l.sc>=T.MATE){const n=2*(100000-l.sc)-1;if(n<=8){mates++;if(k!==n||E.getStatus(g)!=='checkmate')out.push(name+': '+l.san+' is read as mate in '+(100000-l.sc)+' and its line ends after '+k+' half-moves, '+E.getStatus(g));}}}}
   L.say(cost.length===G.find.length&&!out.length,'TC-LS46e '+G.id+': '+cost.filter(c=>c===0).length+' of '+G.find.length+' moves to find are the engine\'s best'+(cost.some(c=>c>0)?', the others at most '+(Math.max(...cost)/100).toFixed(2)+' under it':'')+(out.length?'; not so: '+out.slice(0,4).join('; '):''),out);}
  L.say(lines>=GAMES.length*30&&mates>=10,'TC-LS46e DENOMINATOR '+lines+' lines of the engine were played out, '+mates+' of them to the mate they say',{lines,mates});}

 // ── f: the names
 {const raw=fs.readFileSync(T.FILE,'utf8'),data=raw.slice(raw.indexOf('window.CTGAMES')),out=[];for(const G of GAMES){const w=WHO[G.id]||[];if(G.who!==w[0]||(G.side==='w'?G.white:G.black)!==w[1])out.push(G.id+': '+G.who+', '+(G.side==='w'?G.white:G.black));if(!!G.she!==WOMEN.includes(G.id))out.push(G.id+': she '+G.she);}
  L.say(GAMES.length===KNOWN.length&&!out.length,'TC-LS46f the winners are named as they write their names: '+GAMES.map(G=>G.who).join(', '),out);
  const brit=GAMES.filter(G=>/British India/.test(G.row)).map(G=>G.id);L.say(J(brit)===J(['sultan-khan-1930'])&&GAMES.every(G=>!/British India/.test(TEXT(G).map(t=>t[2]).join(' ')+G.end)),'TC-LS46f British India stands beside Sultan Khan\'s name and nowhere else: "'+((GAMES.find(G=>G.id==='sultan-khan-1930')||{}).row)+'"',brit);
  const words=GAMES.map(G=>[G.name,G.row,G.who,G.white,G.black,G.place,G.end,...TEXT(G).map(t=>t[2]),...G.src].join(' ')).join(' ');
  const pic=/[\u{1F1E6}-\u{1F1FF}\u{1F300}-\u{1FAFF}]|<[a-z]|https?:|www\.|data:|\.(?:png|jpe?g|gif|svg|webp)\b/iu.exec(data),tie=/\b(?:apps?|Learn To Checkmate|endors\w*|approv\w*|partner\w*|sponsor\w*|permission|thanks to|ambassador\w*|coach\w*|teach\w*|recommend\w*)\b/i.exec(words);
  L.say(data.length>5000&&!pic&&!tie,'TC-LS46f no flag, no picture and no address in the file, and nothing that says a player has to do with this app',{pic:pic&&pic[0],tie:tie&&tie[0]});}

 // ── g: the voice
 {const all=GAMES.flatMap(G=>TEXT(G).map(([x,k,t])=>({G,x,k,t}))),out=[];const seen=new Map();for(const {G,x,k,t} of all){const where=G.id+' '+no(x)+PLAY[G.id].sans[x]+' '+k;
   if((G.side==='w'?/\bWhite\b/:/\bBlack\b/).test(t))out.push(where+' calls the winner by his color: '+t);if(k==='ask'&&(t.includes(bare(PLAY[G.id].sans[x]))&&PLAY[G.id].sans[x].length>2||/\b(?:O-O|[KQRBN][a-h]?[1-8]?x?[a-h][1-8]|[a-h]x[a-h][1-8])\b/.test(t)))out.push(where+' writes a move down: '+t);
   if(G.who!=='?'&&new RegExp('\\b'+G.who+'\\b').test(t))out.push(where+' speaks of the winner by name: '+t);if(seen.has(t))out.push(where+' is said at '+seen.get(t)+' too');seen.set(t,where);}
  const you=all.filter(({t})=>/\byou(?:r|rs)?\b/i.test(t)).length;L.say(all.length>=140&&!out.length&&you>all.length/3,'TC-LS46g '+all.length+' sentences: '+you+' speak to him as the winner ("you", "your"), none calls the winner by a color or a name, none before a move writes a move down, and no two are the same',out);}

 // ── h: the line at the end
 for(const G of GAMES){const f=(TWO[G.id]||{}).end||{},P=PLAY[G.id],facts=(CLAIMS[G.id]||{}).end||[],out=facts.map(q=>[q,F.fact(P.at,P.at.length-1,q,0)]).filter(([,m])=>m);
  L.say(f.says===G.end&&String(f.from).length>12&&!out.length&&(!/\bgave up\b/.test(G.end)||facts.some(q=>/^(?:0:)?lost /.test(q))),'TC-LS46h '+G.id+': "'+G.end+'" ('+f.from+')',{says:f.says,out,facts});}

 // ── r: the reader can say no
 {const g=E.fromFEN('r3k2r/pp1n1ppp/2p1bn2/4p3/1b2P3/2N2N2/PPPB1PPP/2KRR3 w kq - 0 1'),opera=GAMES.find(G=>G.id==='opera-1858'),at=opera?PLAY['opera-1858'].at:[];
  const TRUE=['c3=N','b5=-','b4>c3','d2-h6:','b4-d2:c3','none a4 b','bears 2 e4 w','open d','can Kb1','cannot Kb2','runs b1','threat Bxc3','line Kb1 Bxc3','after Kb1 Bxc3 | c3=b','free','men w 5','pawns w 7','lost w qp'],NOT=['c3=n','b4=-','b4>d2','b4-d2:','none a7 b','bears 1 e4 w','open c','can Kb2','cannot Kb1','runs b1,b2','threat Bxe4','threat Bxc3+','line Kb1 Bxc3+','line Kb2','after Kb1 Bxc3 | c3=N','check','mate','men b 5','pawns b 6','lost w qrb','pin c3','safe d5 b','only Kb1','anything else'];
  const yes=[[26,'pin d7'],[31,'only Nxb8'],[33,'mate'],[31,'check'],[33,'d1-d8:'],[33,'safe d5 b'],[18,'line Nxb5 cxb5 Bxb5+'],[18,'after Nxb5 -- Nc7+ | runs d7,d8']],nay=[[25,'pin d7'],[32,'only Rd8#'],[32,'mate'],[33,'free'],[31,'d1-d8:'],[33,'safe b5 b'],[17,'line Nxb5'],[18,'after Nxb5 -- Nc7+ | runs d8']];
  const t1=TRUE.filter(f=>F.ask(g,f)!==''),t0=NOT.filter(f=>F.ask(g,f)===''),o1=yes.filter(([i,f])=>F.fact(at,i,f,0)!==''),o0=nay.filter(([i,f])=>F.fact(at,i,f,0)==='');
  L.say(at.length===34&&!t1.length&&!t0.length&&!o1.length&&!o0.length&&F.fact(at,99,'mate',0)!=='','TC-LS46r the reader of facts was asked '+(TRUE.length+yes.length)+' things that are so and '+(NOT.length+nay.length+1)+' that are not, on a board written by hand and on the Opera Game, and told them apart',{t1:t1.map(f=>f+': '+F.ask(g,f)),t0,o1:o1.map(([i,f])=>i+' '+f+': '+F.fact(at,i,f,0)),o0});}
},'611-twelve-great-games-and-what-their-sentences-say');
