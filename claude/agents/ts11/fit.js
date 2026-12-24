// fit(E,T,rec): which of the 13 tactics the engine's best line shows at its first move, with a line that ends on the move that cashes it in
const VAL=(l)=>l.mate!==undefined?(l.mate>0?100000-l.mate*100:-100000-l.mate*100):l.cp;
function sans(E,fen,pv){let g=E.fromFEN(fen);const o=[];for(const u of pv){const m=E.uciToMove?find(E,g,u):null;if(!m)break;const g2=E.makeMove(g,m);const s=E.toSAN(g,m,g2.board);if(!s)break;o.push(s);g=g2;if(E.getStatus(g)==='checkmate')break;}return o;}
function find(E,g,u){const fc='abcdefgh'.indexOf(u[0]),fr=8-+u[1],tc='abcdefgh'.indexOf(u[2]),tr=8-+u[3],pr=u[4];return E.getLegal(g).find(m=>m.fr===fr&&m.fc===fc&&m.tr===tr&&m.tc===tc&&(!pr?!m.promo||m.promo==='q':m.promo===pr))||null;}
function fit(E,T,rec,names){const L=rec.L;if(!L||!L.length)return [];const a=VAL(L[0]),b=L[1]?VAL(L[1]):-99999;const S=sans(E,rec.fen,L[0].pv);if(!S.length)return [];const out=[];
  for(const n of names||T.ORDER){for(let len=1;len<=4;len++){const sol=[],reply=[];for(let i=0;i<len;i++){if(S[2*i]===undefined)break;sol.push(S[2*i]);if(i<len-1)reply.push(S[2*i+1]);}if(sol.length!==len||reply.some(x=>x===undefined))break;const w=T.walk(E,{fen:rec.fen,sol,reply});if(!w)break;const mates=n==='Back-rank mate'||n==='Smothered mate';if(mates&&!w.mate)continue;let y=null;try{y=mates?T.KIND[n](w,w.length-1):T.KIND[n](w,0);}catch(e){}
      if(y){ // the double check and the discovered check need something won at the end: a mate, or a piece taken by the last move
        if((n==='Double check'||n==='Discovered check')&&!w.mate&&!(len>1&&T.took(w[len-1])&&T.took(w[len-1]).t!=='p'))continue;out.push({n,fen:rec.fen,sol,reply,a,b,gap:a-b,why:y,mate:w.mate});break;}}}
  return out;}
module.exports={fit,sans,find,VAL};
