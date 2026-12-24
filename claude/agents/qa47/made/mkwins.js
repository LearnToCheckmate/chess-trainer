// mkwins.js <what> <first seed> <seconds> <openings: a.b.c of OPEN below, or all> : made-up games in which a win got away, was won, or an ending stood level (24 Dec 2026; nobody's games).
//   The app's own engine plays both sides with weaker picks. One side goes wrong early; the other stands three pawns ahead for a while and then
//     slip    plays a natural move (a capture, or a move of the piece it just played) that loses the game                        star   the same, and at that very moment it had a forced mate: every answer the only legal move
//     draw    plays one that lets the other side draw by the same position three times
//     won     goes on and wins                                                                                                    ends   an ending comes level, and one side loses it
//   Every game found is written at once, one line of JSON a game, to <what>.txt beside this file's caller (CT_OUT names another place): {what, seed, side, sans, at}
process.env.CT_EXTRACT_ALLOW_STALE='1';const W=require('path').join(__dirname,'..','..','..','..')+'/';const E=require(W+'gates/engine-extract'),fs=require('fs');
const [what,s0,secs,ops]=process.argv.slice(2),T0=Date.now(),END=(+secs||100)*1000,OUT=process.env.CT_OUT||('./'+what+'.txt');
const OPEN={scotch:'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 Nc3 Bb4',scan:'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 c6',caro:'e4 c6 d4 d5 exd5 cxd5 Bd3 Nc6 c3 Nf6',slav:'d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5',qgd:'d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Be7',phil:'e4 e5 Nf3 d6 d4 exd4 Nxd4 Nf6 Nc3 Be7',petr:'e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5',four:'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O O-O',fren:'e4 e6 d4 d5 exd5 exd5 Nf3 Nf6 Bd3 Bd6',vien:'e4 e5 Nc3 Nf6 Bc4 Nc6 d3 Bb4',engl:'c4 e5 Nc3 Nf6 Nf3 Nc6 g3 d5 cxd5 Nxd5',
 /* the queens go early in these */ berl:'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Qf6 Nxc6 Qxc6 Bd3 Bb4+ c3 Bc5',exq:'d4 d5 c4 dxc4 e4 e5 dxe5 Qxd1+ Kxd1 Be6',phq:'e4 e5 Nf3 d6 d4 Nf6 dxe5 Nxe4 Qd5 Nc5 Bg5 Qd7 exd6 Bxd6',cenq:'e4 e5 d4 exd4 Qxd4 Nc6 Qe3 Nf6 Nc3 Bb4 Bd2 O-O'};
let sd=1;const rnd=()=>{sd=(sd*1103515245+12345)%2147483648;return sd/2147483648;};
(async()=>{const SF=require(W+'functions/sfnode.js');const e=await SF.openEngine();let L=[],done=null;e.onLine(l=>{L.push(l);if(/^bestmove/.test(l)&&done)done();});
 /* the best few moves of a position, the best first: {v: hundredths for the side to move, m, pv} */
 const go=(fen,mpv,d)=>new Promise(r=>{L=[];done=()=>{done=null;const R={};for(const x of L){const q=/^info .*\bdepth (\d+) .*multipv (\d+) .*score (cp|mate) (-?\d+).* pv (.*)$/.exec(x);if(q&&!/bound/.test(x))R[q[2]]={v:q[3]==='cp'?+q[4]:(+q[4]>0?1:-1)*(100000-100*Math.abs(+q[4])),m:q[5].split(' ')[0],pv:q[5].trim().split(' ')};}r(Object.keys(R).sort((a,b)=>a-b).map(k=>R[k]));};e.send('setoption name MultiPV value '+mpv);e.send('position fen '+fen);e.send('go depth '+d);});
 e.send('uci');e.send('isready');await new Promise(r=>setTimeout(r,300));
 const F=(g)=>E.toFEN(g),san=(g,u)=>{const m=E.uciToMove(g,u);return m&&E.toSAN(g,m,E.applyMove(g.board,m));},play=(g,u)=>E.makeMove(g,E.uciToMove(g,u)),st=(g)=>E.getStatus(g),four=(g)=>F(g).split(' ').slice(0,4).join(' ');
 /* is there a forced mate whose every answer is the only legal move? its moves, or null */
 const only=async(g)=>{const [b]=await go(F(g),1,12);if(!b||b.v<99500)return null;let h=g;const line=[];for(let i=0;i<b.pv.length;i++){if(i%2&&E.getLegal(h).length!==1)return null;line.push(san(h,b.pv[i]));h=play(h,b.pv[i]);}return st(h)==='checkmate'&&line.length>=3?line:null;};
 const write=(o)=>{fs.appendFileSync(OUT,JSON.stringify(o)+'\n');console.log(((Date.now()-T0)/1000).toFixed(0)+'s',o.what,o.seed,o.open,o.side,'at',o.at,o.slip||'',o.star?('mate '+o.star.join(' ')):'',o.sans.length+' plies');};
 let seed=+s0||1,games=0;const names=ops&&ops!=='all'?ops.split('.'):Object.keys(OPEN).filter(k=>what==='ends'?/q$|berl/.test(k):!/q$|berl/.test(k));
 while(Date.now()-T0<END){sd=seed*7919+13;for(let i=0;i<5;i++)rnd();const open=names[seed%names.length],he=rnd()<0.5?'w':'b',sans=OPEN[open].split(' ');let g=E.loadSANs(sans).positions[sans.length];const seen={},from=sans.length,wrong=from+4+Math.floor(rnd()*8);let run=0,gone=0;games++;
  for(let i=from;i<(what==='ends'?70:64)&&Date.now()-T0<END;i++){const s=st(g);if(s!=='playing'&&s!=='check')break;const k4=four(g);seen[k4]=(seen[k4]||0)+1;if(seen[k4]>2)break;
   const me=g.turn,mine=me===he,A=await go(F(g),mine&&run>=3?30:8,8);if(!A.length)break;const b=A[0].v;run=(mine?b:-b)>=300?run+1:0;
   if(what!=='ends'&&mine&&run>=3){   /* he is three pawns ahead for the third half-move: does this position have what is looked for? */
     const last=sans[i-2]||'',bad=A.filter(x=>x.v<=-250&&b-x.v>=600).map(x=>({...x,s:san(g,x.m)})).filter(x=>x.s&&(/x/.test(x.s)||/\+/.test(x.s)||x.s[0]===last[0]));
     if((what==='slip'||what==='star')&&bad.length){const star=await only(g);if(what==='slip'?i>=from+10:!!star){const x=bad.find(y=>/x/.test(y.s))||bad[0];let h=play(g,x.m);const line=sans.concat(x.s);for(let j=0;j<12;j++){const t=st(h);if(t!=='playing'&&t!=='check')break;const B=await go(F(h),1,11);if(!B.length)break;const v=h.turn===he?B[0].v:-B[0].v;if(j>=3&&h.turn===he&&v<=-600)break;line.push(san(h,B[0].m));h=play(h,B[0].m);}
        write({what,seed,open,side:he,at:i,slip:x.s,lead:b,after:x.v,star,sans:line,end:st(h)});break;}}
     if(what==='draw'){const zero=A.filter(x=>Math.abs(x.v)<=15&&b-x.v>=300).map(x=>({...x,s:san(g,x.m)})).filter(x=>/x|\+/.test(x.s||'')||(x.s||'')[0]===last[0]);if(zero.length){const x=zero[0];let h=play(g,x.m);const line=sans.concat(x.s),c={};let ok=false;for(let j=0;j<16;j++){const t=st(h);if(t==='stalemate'){ok=true;break;}if(t!=='playing'&&t!=='check')break;const k=four(h);c[k]=(c[k]||0)+1;if(c[k]>=3){ok=true;break;}const B=await go(F(h),1,12);if(!B.length)break;line.push(san(h,B[0].m));h=play(h,B[0].m);}
        if(ok){write({what,seed,open,side:he,at:i,slip:x.s,lead:b,after:x.v,sans:line,end:st(h)});break;}}}
     if(what==='won'&&run>=9&&b>=700){write({what,seed,open,side:he,at:i,sans});break;}}
   if(what==='ends'&&!gone){const at=E.endFrom(E.loadSANs(sans).positions);if(at>=0&&at<=i&&Math.abs(b)<120&&i-at>=4&&mine){const bad=A.filter(x=>b-x.v>=180&&b-x.v<=700&&x.v>-900).map(x=>({...x,s:san(g,x.m)}));if(bad.length){const x=bad.find(y=>/x/.test(y.s))||bad[0];let h=play(g,x.m);const line=sans.concat(x.s);for(let j=0;j<14;j++){const t=st(h);if(t!=='playing'&&t!=='check')break;const B=await go(F(h),1,11);if(!B.length)break;const v=h.turn===he?B[0].v:-B[0].v;if(j>=5&&h.turn===he&&v<=-450)break;line.push(san(h,B[0].m));h=play(h,B[0].m);}
        write({what,seed,open,side:he,at:i,from:at,slip:x.s,lead:b,after:x.v,sans:line,end:st(h)});gone=1;break;}}}
   let c=A.filter(x=>b-x.v<=60);
   if(what!=='ends'&&!mine&&i>=wrong&&b>-150&&!/x/.test(sans[i-1]||'')){const w=(await go(F(g),30,8)).filter(x=>b-x.v>=320&&b-x.v<=560&&x.v>-700);if(w.length)c=[w[Math.floor(rnd()*w.length)]];}
   if(what==='ends'){const off=A.filter(x=>b-x.v<=70&&/x/.test(san(g,x.m)||''));if(off.length)c=off;}   // an ending is wanted: take what can be taken evenly
   const pick=c[Math.min(c.length-1,Math.floor(rnd()*rnd()*c.length))];const s1=san(g,pick.m);if(!s1)break;sans.push(s1);g=play(g,pick.m);}
  seed++;}
 console.log('games tried',games,'next seed',seed);e.quit&&e.quit();process.exit(0);})().catch(x=>{console.log('THREW',x);process.exit(1);});
