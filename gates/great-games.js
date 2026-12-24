#!/usr/bin/env node
// gates/great-games.js - THE GREAT GAMES, PLAYED OUT BY THE APP'S OWN RULES AND ASKED OF ITS OWN ENGINE. [batch 18 #557, LS45 (B25) and LS46 (B26); question 311]
//
//   node gates/great-games.js [--only <id>]                 plays every game of great-games.js to its last move and checks its entry: a line a game, and what is wrong with it (a second or two)
//   node gates/great-games.js --engine [--only <id>] [--secs 120]
//                                                           asks the engine about each move to find that the file of readings does not hold yet, and writes each answer at once; it stops by
//                                                           itself after --secs and is started again for the rest
//   node gates/great-games.js --ok [--only <id>] [--write]  what the readings say of each move to find: what the played move costs against the best, and which other moves are as good. --write puts
//                                                           that into the file (the ok field), so nobody types it
//   node gates/great-games.js --read [--only <id>]          every sentence beside its position (FEN) and its move, for the second reader
//
// WHAT IS RIGHT BESIDE THE MOVE THAT WAS PLAYED (ok): a move within 0.3 of the engine's best (NEAR), or one that is no worse than the played move where that one is further off. A move that
// is stronger than the played one by more than 0.3 carries a '!', and the app says so. A forced mate is worth the same however long it is; only where the played move mates at once is nothing as
// good but another mate at once (B26: at 41...Rc2# of Byrne against Fischer the engine's five best all mate, three of them later).
// THE READINGS (gates/fixtures/611-engine-depth-18.json, made by B26 for LS46; CT_GREAT_ENGINE names another copy) are the app's own engine, stockfish-18-lite-single, to DEPTH with LINES moves
// side by side and an empty table for each position, so the same position gives the same numbers again. They are kept by position, {FEN: {d, lines: [{u, san, sc, pv}]}}, sc in hundredths of a
// pawn from the side to move and a forced mate in n as 100000 - n: a change of a sentence asks for nothing, a change of the moves to find only for the new ones.
// Gate 610's node half holds the file to all of this (check, okOf).
'use strict';
const fs=require('fs'),path=require('path'),vm=require('vm'),cp=require('child_process');
const E=require('./engine-extract');
const ROOT=path.join(__dirname,'..'),FILE=process.env.CT_GREAT||path.join(ROOT,'great-games.js'),KEPT=process.env.CT_GREAT_ENGINE||path.join(__dirname,'fixtures','611-engine-depth-18.json');
const DEPTH=18,LINES=5,NEAR=30,MATE=99000,ONCE=99999;   // MATE: a score from here on is a forced mate, and one mate is as good as another; ONCE: mate with this very move
const clean=(s)=>E.cleanSAN(String(s||'')),sq=(m)=>E.rc2sq(m.fr,m.fc)+E.rc2sq(m.tr,m.tc)+(m.promo||'');
const load=(file)=>{const w={};vm.runInNewContext(fs.readFileSync(file||FILE,'utf8'),{window:w});return JSON.parse(JSON.stringify(w.CTGAMES||null));};   // plain objects of this process
const key=(g)=>E.toFEN(g),worth=(sc)=>sc>=MATE?100000:sc<=-MATE?-100000:sc;

// a game played out: at[i] is the board before half-move i, sans[i] the move as the app writes it. bad: the first move that is not legal
function play(G){let g=E.initGame();const at=[g],mv=[],sans=[];const M=String(G.moves||'').trim().split(/\s+/);
  for(let i=0;i<M.length;i++){const m=E.findMoveBySAN(g,M[i]);if(!m)return {at,mv,sans,bad:i,san:M[i]};sans.push(E.toSAN(g,m,E.applyMove(g.board,m)));mv.push(m);g=E.makeMove(g,m);at.push(g);}
  return {at,mv,sans,bad:-1,end:E.getStatus(g)};}
const no=(i)=>(Math.floor(i/2)+1)+(i%2?'...':'.');

// what is wrong with an entry, as plain lines; none is a good one. It asks nothing of the engine
const TXT=/^[A-Z][^\n]*[.?!]$/,SAN=/(?:^|[\s(])(?:[KQRBN][a-h]?[1-8]?x?[a-h][1-8]|O-O|[a-h]x[a-h][1-8])/;
function check(G){const out=[],say=(x)=>out.push(x),P=play(G),N=(P.bad>=0?String(G.moves).trim().split(/\s+/).length:P.sans.length),F=Array.isArray(G.find)?G.find:[];
  if(!/^[a-z0-9-]+$/.test(G.id||''))say('the id is not plain letters, digits and dashes');if(!['india','classics'].includes(G.shelf))say('the shelf is neither india nor classics');
  for(const k of ['name','row','white','black','place','who','end'])if(typeof G[k]!=='string'||!G[k].trim())say('no '+k);
  if(!(Number.isInteger(G.year)&&G.year>1500&&G.year<2100))say('no year');if(G.year&&!String(G.row).includes(String(G.year)))say('the row does not say the year');
  if(!['w','b'].includes(G.side))say('no side');
  if(P.bad>=0){say('move '+no(P.bad)+' '+P.san+' is not legal');return {out,P};}
  P.sans.forEach((s,i)=>{const w=String(G.moves).trim().split(/\s+/)[i];if(clean(s)!==clean(w))say('move '+no(i)+' is written '+w+' and is '+s);});
  if(F.length<6||F.length>12)say(F.length+' moves to find, not 6 to 12');
  if(F.some((x,i)=>!Number.isInteger(x)||x<0||x>=N||(i&&x<=F[i-1])))say('the moves to find are not in their order inside the game');
  else if(F.some(x=>(x%2===0)!==(G.side==='w')))say('a move to find is not the winner\'s: '+F.filter(x=>(x%2===0)!==(G.side==='w')).map(x=>no(x)+P.sans[x]).join(', '));
  if(!(Number.isInteger(G.from)&&G.from>=8&&G.from<=F[0]))say('the board starts at half-move '+G.from+(G.from<8?', in the opening':', after the first move to find'));
  for(const k of ['ask','why']){const o=G[k]||{},ks=Object.keys(o).map(Number);const miss=F.filter(x=>!TXT.test(o[x]||'')),more=ks.filter(x=>!F.includes(x));
    if(miss.length)say('no whole sentence in '+k+' for '+miss.map(x=>no(x)+P.sans[x]).join(', '));if(more.length)say(k+' has a sentence for a half-move that is not to find: '+more.join(', '));}
  if(Object.keys(G.ok||{}).some(x=>!F.includes(+x)))say('ok names a half-move that is not to find');
  for(const x of Object.keys(G.ok||{}))for(const s of G.ok[x]){const m=E.findMoveBySAN(P.at[x],String(s).replace(/!$/,''));if(!m)say('ok: '+s+' is not a move at '+no(+x));else if(sq(m)===sq(P.mv[x]))say('ok: '+s+' is the played move itself at '+no(+x));}
  if(!Array.isArray(G.src)||G.src.length<2||G.src.some(s=>!String(s||'').trim())||new Set(G.src).size<2)say('two sources are not named');
  if(!TXT.test(G.end||''))say('the end is no whole sentence');
  return {out,P};}

// ── the engine ──
const kept=()=>{try{return JSON.parse(fs.readFileSync(KEPT,'utf8'));}catch(e){return null;}};
function engine(){const p=cp.spawn(process.execPath,[path.join(ROOT,'stockfish-18-lite-single.js')],{stdio:['pipe','pipe','ignore']});let buf='',on=null;
  p.stdout.on('data',d=>{buf+=d;let k;while((k=buf.indexOf('\n'))>=0){const l=buf.slice(0,k).trim();buf=buf.slice(k+1);if(on)on(l);}});
  const send=(s)=>p.stdin.write(s+'\n'),until=(f)=>new Promise(r=>{on=(l)=>{if(f(l)){on=null;r();}};});
  return {async start(){send('uci');await until(l=>l==='uciok');send('setoption name Hash value 64');send('isready');await until(l=>l==='readyok');},
    // one position as the file of readings holds it: the best n moves, best first
    ask(g,n){const fen=E.toFEN(g),got={};send('setoption name MultiPV value '+n);send('ucinewgame');
      return new Promise(r=>{on=(l)=>{const m=/^info .*? multipv (\d+) score (cp|mate) (-?\d+) (?!lowerbound|upperbound).*? pv (.+)$/.exec(l);if(m){const pv=m[4].trim().split(/\s+/),mv=E.uciToMove(g,pv[0]);
            got[m[1]]={u:pv[0],san:E.toSAN(g,mv,E.applyMove(g.board,mv)),sc:m[2]==='mate'?(+m[3]>0?100000-(+m[3]):-100000-(+m[3])):+m[3],pv:pv.slice(0,8).join(' ')};return;}
          if(l.startsWith('bestmove')){on=null;r({d:DEPTH,lines:Object.keys(got).map(Number).sort((a,b)=>a-b).map(k=>got[k])});}};
        send('position fen '+fen);send('go depth '+DEPTH);});},
    stop(){try{send('quit');}catch(e){}setTimeout(()=>{try{p.kill();}catch(e){}},200);}};}

// what the readings say of move x of a game: {best, played (null: not among the lines), loss, ok: ['Bxb5','Qe2!'], full: every line read is as good, so there may be more, mate}. null: not read
function okOf(G,P,x,K){const R=K&&K[key(P.at[x])];if(!R||!Array.isArray(R.lines)||!R.lines.length)return null;const L=R.lines,u=sq(P.mv[x]),v=(l)=>worth(l.sc),best=v(L[0]),me=L.find(l=>l.u===u)||(R.real&&R.real.u===u?R.real:null);
  const played=me?v(me):null,loss=me?best-played:null,floor=Math.min(best-NEAR,me?played:best-NEAR),now=!!me&&me.sc===ONCE,good=L.filter(l=>now?l.sc===ONCE:v(l)>=floor);
  const ok=good.filter(l=>l.u!==u).map(l=>{const m=E.uciToMove(P.at[x],l.u);return clean(E.toSAN(P.at[x],m,E.applyMove(P.at[x].board,m)))+(me&&v(l)-played>NEAR?'!':'');});
  return {best,played,loss,ok,full:!now&&good.length>=L.length&&L.length<E.getLegal(P.at[x]).length,mate:best>=MATE};}
const okText=(o)=>'{'+Object.keys(o).filter(x=>o[x].length).map(x=>x+':['+o[x].map(s=>"'"+s+"'").join(',')+']').join(',')+'}';
module.exports={load,play,check,okOf,okText,key,kept,no,clean,sq,DEPTH,LINES,NEAR,MATE,FILE,KEPT,E};

if(require.main===module)(async()=>{
  const a=process.argv.slice(2),val=(k)=>{const i=a.indexOf(k);return i<0?null:a[i+1];},only=val('--only'),ALL=load();
  if(!Array.isArray(ALL)||!ALL.length){console.log('no games in '+FILE);process.exit(1);}
  const GS=ALL.filter(G=>!only||G.id===only),f2=(c)=>c>=MATE?'mate':c<=-MATE?'mated':(c>=0?'+':'')+(c/100).toFixed(2);let bad=0;
  if(only&&!GS.length){console.log('no game '+only+': '+ALL.map(G=>G.id).join(', '));process.exit(1);}
  if(a.includes('--engine')){const secs=+(val('--secs')||120),t0=Date.now(),K=kept()||{};
    const todo=[];for(const G of GS){const P=play(G);if(P.bad>=0){console.log(G.id+': move '+no(P.bad)+' '+P.san+' is not legal');continue;}for(const x of G.find)if(P.at[x]&&!K[key(P.at[x])])todo.push([G,P,x]);}
    console.log(todo.length+' positions to read');if(!todo.length)return;const Q=engine();await Q.start();let n=0,long=0;
    for(const [G,P,x] of todo){const t=Date.now();if(t-t0+long*1.3>secs*1000&&n)break;K[key(P.at[x])]=await Q.ask(P.at[x],LINES);
      fs.writeFileSync(KEPT,'{\n'+Object.keys(K).sort().map(k=>JSON.stringify(k)+':'+JSON.stringify(K[k])).join(',\n')+'\n}\n');
      n++;long=Math.max(long,Date.now()-t);const o=okOf(G,P,x,K);console.log(G.id+' '+no(x)+P.sans[x]+': '+(o.played===null?'not among the best '+LINES:'costs '+(o.loss/100).toFixed(2))+', best '+f2(o.best)+' ('+((Date.now()-t)/1000).toFixed(1)+' s)');}
    Q.stop();console.log(n+' read, '+(todo.length-n)+' left');return;}
  if(a.includes('--ok')){const K=kept();let text=fs.readFileSync(FILE,'utf8');for(const G of GS){const {P,out}=check(G);if(P.bad>=0){console.log(G.id+': '+out.join('; '));bad++;continue;}const ok={};let left=0;console.log(G.id);
      for(const x of G.find){const o=okOf(G,P,x,K);if(!o){left++;console.log('  '+no(x)+P.sans[x]+': not read yet');continue;}ok[x]=o.ok;
        console.log('  '+no(x)+P.sans[x]+': '+(o.played===null?'NOT AMONG THE BEST '+LINES+' (best '+f2(o.best)+')':f2(o.played)+(o.loss>0?', '+(o.loss/100).toFixed(2)+' under the best':', the best'))+(o.ok.length?'; as good: '+o.ok.join(', '):'')+(o.full?'; EVERY LINE READ IS AS GOOD, so there may be more':''));}
      if(a.includes('--write')&&!left){const i=text.indexOf("{id:'"+G.id+"'"),j=text.indexOf('ok:{',i),k=text.indexOf('}',j);const next=text.indexOf("{id:'",i+5);if(i<0||j<0||(next>0&&j>next)){console.log('  its ok field was not found');bad++;}else text=text.slice(0,j)+'ok:'+okText(ok)+text.slice(k+1);}}
    if(a.includes('--write')){fs.writeFileSync(FILE,text);console.log('written into '+path.relative(ROOT,FILE));}process.exit(bad?1:0);}
  if(a.includes('--read')){for(const G of GS){const P=play(G);console.log('\n'+G.name+' | '+G.row+' | '+G.white+' - '+G.black+', '+G.place+' '+G.year);if(P.bad>=0){console.log('  move '+no(P.bad)+' '+P.san+' is not legal');bad++;continue;}
      for(const x of G.find)console.log('  '+E.toFEN(P.at[x])+'\n    before  '+((G.ask||{})[x]||'-')+'\n    '+no(x)+P.sans[x]+'  '+((G.why||{})[x]||'-')+(G.ok&&G.ok[x]?'\n    as good  '+G.ok[x].join(', '):'')+(P.sans[x+1]?'\n    then    '+P.sans[x+1]:''));
      console.log('  end     '+G.end);}process.exit(bad?1:0);}
  for(const G of GS){const {out,P}=check(G);console.log((out.length?'BAD  ':'ok   ')+G.id+': '+(P.bad>=0?'':P.sans.length+' half-moves, '+(P.end==='checkmate'?'mate':'the last is '+no(P.sans.length-1)+P.sans[P.sans.length-1])+'; '+(G.find||[]).length+' to find: '+(G.find||[]).map(x=>no(x)+P.sans[x]).join(' '))+(out.length?'\n       '+out.join('\n       '):''));if(out.length)bad++;}
  process.exit(bad?1:0);
})();
