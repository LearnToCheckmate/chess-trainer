'use strict';
// gates/drive/board-facts.js - WHAT A SENTENCE SAYS OF THE BOARD, ASKED OF THE BOARD. Written for gate 611 (batch 18 #557, LS46: the sentences of the twelve great games); it reads any game played out
// by the app's own rules (gates/engine-extract.js), so another test may use it too.
//   const F=require('../drive/board-facts')(E); F.fact(at,x,'b5>c4') -> '' when it is so, else what is wrong in a few words.
// at: the boards of a game, at[i] the one before half-move i; x: the half-move the sentence stands with. A fact may begin with '0:' '+1:' '+2:' '-1:' ... for another board of the game (0: the board
// before the move, +1: the one after it); without it the board is the one the caller says (k).
//   'b5=B'          a white bishop stands on b5 ('b' a black one); 'b5=-' the square is empty
//   'b5>c4'         the man on b5 bears on c4: it attacks what stands there or guards it (the way between is empty; a pinned man still bears)
//   'c1-g5:f4'      on the straight line from c1 to g5 only the man on f4 stands between ('c1-g5:' nothing does)
//   'pin e6'        the man on e6 is pinned to its own king
//   'none e7 w'     no white man bears on e7 (his king neither) ; 'none' for a side that has no guard there
//   'bears 2 d7 w'  two white men bear on d7
//   'open d'        no pawn stands on the d-file
//   'safe d5 b'     no black pawn can ever attack d5: none stands behind it on the files beside it
//   'only Kd8'      it is the only legal reply there ; 'can Nxb8' it is one of them ; 'cannot exd5' it is none
//   'runs d8'       the squares the side to move's king can legally go to are exactly these, joined by commas ('runs -' none)
//   'threat Qxh3#'  if the side to move passed, the other side would have this move (the mark # or + must come true)
//   'line cxb5 Bxb5+'  these moves can be played one after another from there, the marks + and # come true
//   'after cxb5 Bxb5+ | pin d7'  these moves can be played from there, and then the fact behind the bar is so
//                   in both, -- is a side that lets its move go: 'after -- Rh3+ | only Qh4'
//   'check' 'mate' 'free'  the side to move is in check, is mated, is not in check
//   'men w 5'       White has five men beside his king and pawns ; 'pawns b 3' Black has three pawns
//   'lost w qrb'    of the first sixteen White has lost at least a queen, a rook and a bishop (letters may repeat)
module.exports=(E)=>{
 const rc=(s)=>[8-(+s[1]),'abcdefgh'.indexOf(s[0])],nm=(r,c)=>'abcdefgh'[c]+(8-r),SQ=/^[a-h][1-8]$/;
 const man=(g,s)=>{const [r,c]=rc(s);return g.board[r][c];},put=(p)=>p?(p.c==='w'?p.t.toUpperCase():p.t):'-';
 const between=(a,b)=>{const [r1,c1]=rc(a),[r2,c2]=rc(b),dr=Math.sign(r2-r1),dc=Math.sign(c2-c1);if(!(r1===r2||c1===c2||Math.abs(r1-r2)===Math.abs(c1-c2))||a===b)return null;const o=[];for(let r=r1+dr,c=c1+dc;r!==r2||c!==c2;r+=dr,c+=dc)o.push(nm(r,c));return o;};
 const bears=(g,a,b)=>{const p=man(g,a);if(!p||a===b)return false;const [r1,c1]=rc(a),[r2,c2]=rc(b),x=Math.abs(c1-c2),y=Math.abs(r1-r2);
   if(p.t==='n')return (x===1&&y===2)||(x===2&&y===1);if(p.t==='k')return Math.max(x,y)===1;if(p.t==='p')return x===1&&r2-r1===(p.c==='w'?-1:1);
   const straight=x===0||y===0,slant=x===y;if(p.t==='r'&&!straight||p.t==='b'&&!slant||!(straight||slant))return false;return between(a,b).every(s=>!man(g,s));};
 const all=(g,c)=>{const o=[];g.board.forEach((row,r)=>row.forEach((p,f)=>{if(p&&p.c===c)o.push(nm(r,f));}));return o;};
 const onto=(g,s,c)=>all(g,c).filter(a=>bears(g,a,s));
 const king=(g,c)=>all(g,c).find(s=>man(g,s).t==='k');
 const pinned=(g,s)=>{const p=man(g,s);if(!p||p.t==='k')return false;const k=king(g,p.c),b=E.cloneB(g.board),[r,c]=rc(s);b[r][c]=null;const foe=p.c==='w'?'b':'w',was=onto(g,k,foe),now=onto({...g,board:b},k,foe);return now.some(a=>!was.includes(a));};
 const legal=(g)=>E.getLegal(g),sanOf=(g,m)=>E.makeMove(g,m).history.slice(-1)[0].san,bare=(s)=>s.replace(/[+#]/g,'');
 const pass=(g)=>({...g,turn:g.turn==='w'?'b':'w',ep:null});
 const step=(g,san)=>{if(san==='--')return {g:pass(g)};const m=E.findMoveBySAN(g,bare(san));if(!m)return {err:san+' is not legal'};const h=E.makeMove(g,m),st=E.getStatus(h),is=st==='checkmate'?'#':st==='check'?'+':'',want=(/[+#]$/.exec(san)||[''])[0];if(want!==is)return {err:san+' '+(is==='#'?'is mate':is==='+'?'is a check':'gives no check')};return {g:h};};
 const count=(g,c,f)=>all(g,c).filter(s=>f(man(g,s).t)).length;
 const ask=(g,f)=>{let m;
   if((m=/^([a-h][1-8])=([KQRBNPkqrbnp-])$/.exec(f)))return put(man(g,m[1]))===m[2]?'':m[1]+' holds '+put(man(g,m[1]));
   if((m=/^([a-h][1-8])>([a-h][1-8])$/.exec(f)))return !man(g,m[1])?m[1]+' is empty':bears(g,m[1],m[2])?'':'the man on '+m[1]+' does not bear on '+m[2];
   if((m=/^([a-h][1-8])-([a-h][1-8]):((?:[a-h][1-8],?)*)$/.exec(f))){const b=between(m[1],m[2]);if(!b)return 'no line from '+m[1]+' to '+m[2];const on=b.filter(s=>man(g,s)).join(',');return on===m[3]?'':'between them stands '+(on||'nothing');}
   if((m=/^pin ([a-h][1-8])$/.exec(f)))return pinned(g,m[1])?'':'the man on '+m[1]+' is not pinned to its king';
   if((m=/^none ([a-h][1-8]) ([wb])$/.exec(f))){const o=onto(g,m[1],m[2]);return o.length?o.join(', ')+' bears on '+m[1]:'';}
   if((m=/^bears (\d) ([a-h][1-8]) ([wb])$/.exec(f))){const o=onto(g,m[2],m[3]);return o.length===+m[1]?'':o.length+' bear on '+m[2]+': '+o.join(', ');}
   if((m=/^open ([a-h])$/.exec(f))){const c='abcdefgh'.indexOf(m[1]);return g.board.some(r=>r[c]&&r[c].t==='p')?'a pawn stands on the '+m[1]+'-file':'';}
   if((m=/^(only|can|cannot) (\S+)$/.exec(f))){const L=legal(g).map(x=>bare(sanOf(g,x))),has=L.includes(bare(m[2]));return m[1]==='cannot'?(has?m[2]+' is legal':''):!has?m[2]+' is not legal':m[1]==='only'&&L.length!==1?'there are '+L.length+' replies: '+L.slice(0,6).join(' '):'';}
   if((m=/^runs (\S+)$/.exec(f))){const k=king(g,g.turn),L=legal(g).filter(x=>nm(x.fr,x.fc)===k&&!x.castle).map(x=>nm(x.tr,x.tc)).sort().join(',')||'-';return L===(m[1]==='-'?'-':m[1].split(',').sort().join(','))?'':'the king can go to '+L;}
   if((m=/^threat (\S+)$/.exec(f))){if(E.getStatus(g)==='check')return 'the side to move is in check and cannot pass';const r=step(pass(g),m[1]);return r.err||'';}
   if((m=/^line (.+)$/.exec(f))){let h=g;for(const s of m[1].split(' ')){const r=step(h,s);if(r.err)return r.err;h=r.g;}return '';}
   if((m=/^safe ([a-h][1-8]) ([wb])$/.exec(f))){const [r,c]=rc(m[1]),o=all(g,m[2]).filter(s=>{const [y,x]=rc(s);return man(g,s).t==='p'&&Math.abs(x-c)===1&&(m[2]==='b'?y<r:y>r);});return o.length?'the pawn on '+o.join(', ')+' could still attack '+m[1]:'';}
   if((m=/^after (.+?) \| (.+)$/.exec(f))){let h=g;for(const s of m[1].split(' ')){const r=step(h,s);if(r.err)return r.err;h=r.g;}return ask(h,m[2]);}
   if(f==='check'||f==='mate'||f==='free'){const s=E.getStatus(g),is=s==='checkmate'?'mate':s==='check'?'check':'free';return is===f?'':'it is '+is;}
   if((m=/^men ([wb]) (\d+)$/.exec(f))){const n=count(g,m[1],t=>t!=='k'&&t!=='p');return n===+m[2]?'':'there are '+n;}
   if((m=/^pawns ([wb]) (\d+)$/.exec(f))){const n=count(g,m[1],t=>t==='p');return n===+m[2]?'':'there are '+n;}
   if((m=/^lost ([wb]) ([qrbnp]+)$/.exec(f))){const full={q:1,r:2,b:2,n:2,p:8},want={};for(const t of m[2])want[t]=(want[t]||0)+1;for(const t in want){const gone=full[t]-count(g,m[1],x=>x===t);if(gone<want[t])return 'only '+gone+' of '+t+' are gone';}return '';}
   return 'no such fact: '+f;};
 const fact=(at,x,f,k)=>{const m=/^([+-]?\d+):(.+)$/.exec(f),i=x+(m?+m[1]:k||0),g=at[i];if(!g)return 'the game has no board '+i;return ask(g,(m?m[2]:f).trim());};
 return {fact,ask,bears,between,onto,pinned,king,man,step,pass};};
