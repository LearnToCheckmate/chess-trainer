'use strict';
// one Stockfish process (the repository's own, one thread), asked position after position at a fixed depth
const {spawn}=require('child_process');const path=require('path');
const ROOT=process.env.CT_ROOT||path.resolve(__dirname,'..','..','..','..');
function open(){const p=spawn('node',[path.join(ROOT,'stockfish-18-lite-single.js')],{cwd:ROOT});let buf='',cb=null,ls=[];let ready;const rdy=new Promise(r=>ready=r);
  p.stdout.on('data',d=>{buf+=d;let i;while((i=buf.indexOf('\n'))>=0){const l=buf.slice(0,i).trim();buf=buf.slice(i+1);
    if(l==='uciok'){p.stdin.write('setoption name Threads value 1\nsetoption name Hash value 64\nisready\n');}
    else if(l==='readyok'){ready();}
    else if(/^info .* pv /.test(l)){const m=/multipv (\d+)/.exec(l);ls[(m?+m[1]:1)-1]=l;}
    else if(/^bestmove/.test(l)){const out=ls.filter(Boolean).map(x=>{const s=/score (cp|mate) (-?\d+)/.exec(x),v=/ pv (.+)$/.exec(x),d=/ depth (\d+)/.exec(x);return {m:v[1].split(' ')[0],pv:v[1].split(' '),mate:s[1]==='mate'?+s[2]:null,v:s[1]==='mate'?(+s[2]>0?100:-100):(+s[2])/100,d:+d[1]};});ls=[];const c=cb;cb=null;if(c)c(out);}}});
  p.stdin.on('error',()=>{});p.stdin.write('uci\n');
  // the moves of a position, best first, mover's view. opts: depth, multipv, searchmoves (array of uci)
  const go=async(fen,o)=>{await rdy;o=o||{};return new Promise(res=>{cb=res;ls=[];p.stdin.write('setoption name MultiPV value '+(o.multipv||1)+'\nucinewgame\nposition fen '+fen+(o.moves?' moves '+o.moves.join(' '):'')+'\ngo depth '+(o.depth||18)+(o.searchmoves?' searchmoves '+o.searchmoves.join(' '):'')+'\n');});};
  return {go,close:()=>{try{p.kill();}catch(e){}}};}
module.exports={open,ROOT};
