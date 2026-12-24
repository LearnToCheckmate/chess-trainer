// BR15, second draft of the reader and the sentences (not in the app yet): node words.js <tree> <file of Brilliants> [1 = print the lines]
const fs=require('fs'),T=require('path').resolve(process.argv[2]||'.');const E=require(T+'/gates/engine-extract');const {SEEVAL,PNAME,uciToMove,applyMove,makeMove,toSAN,getStatus,sacLine,brilGiveTxt,seeSq,opp,rc2sq,fromFEN}=E;
const BRIL_NUM=['no','one','two','three','four','five','six','seven','eight','nine','ten'];
const pts=(a)=>a.reduce((t,x)=>t+(SEEVAL[x]||0),0);
const men=(ts,the)=>{const n={};for(const t of ts)n[t]=(n[t]||0)+1;const a=['q','r','b','n','p'].filter(t=>n[t]).map(t=>n[t]===1?((the||t==='q'?'the ':'a ')+PNAME[t]):(BRIL_NUM[n[t]]||n[t])+' '+PNAME[t]+'s');return a.length<3?a.join(' and '):a.slice(0,-1).join(', ')+' and '+a[a.length-1];};
const matOf=(b,c)=>{let t=0;for(const r of b)for(const p of r)if(p&&p.c===c&&p.t!=='k')t+=SEEVAL[p.t]||0;return t;};
// the pawns in front of a king: on each of its file and the two beside it, one within two squares ahead
const shieldOf=(b,c)=>{let kr=-1,kc=-1,n=0;for(let r=0;r<8;r++)for(let f=0;f<8;f++){const p=b[r][f];if(p&&p.t==='k'&&p.c===c){kr=r;kc=f;}}const d=c==='w'?-1:1;for(let f=Math.max(0,kc-1);f<=Math.min(7,kc+1);f++)for(let i=1;i<=2;i++){const p=b[kr+d*i]&&b[kr+d*i][f];if(p&&p.t==='p'&&p.c===c){n++;break;}}return n;};
const winCap=(g)=>{try{const them=opp(g.turn);for(let r=0;r<8;r++)for(let c=0;c<8;c++){const p=g.board[r][c];if(p&&p.c===them&&p.t!=='k'&&seeSq(g,r,c,g.turn)>0)return true;}}catch(e){}return false;};
function lineRead(pos,ucis,sq){
  const me=pos.turn,them=opp(me);let g=pos,at=sq;const R={sans:[],ucis:[],caps:[],taken:null,mate:false,stop:-1,promo:null,poss:[pos]};
  for(let k=0;k<ucis.length;k++){const m=uciToMove(g,ucis[k]);if(!m)break;const cap=m.epCap?'p':(g.board[m.tr][m.tc]||{}).t||null,fr=rc2sq(m.fr,m.fc),to=rc2sq(m.tr,m.tc);
    R.sans.push(toSAN(g,m,applyMove(g.board,m)).replace(/[+#]/g,''));R.ucis.push(ucis[k]);
    if(cap){R.caps.push({k,mine:g.turn===me,t:cap,at:to});if(g.turn===them&&k>0&&to===at&&!R.taken)R.taken={k,t:cap};}
    else if(g.turn===me&&k>0&&fr===at&&!R.taken)at=to;
    if(m.promo)R.promo={k,mine:g.turn===me,t:String(m.promo).toLowerCase()};
    g=makeMove(g,m);R.poss.push(g);if(getStatus(g)==='checkmate'){R.mate=true;break;}}
  const n=R.sans.length;if(R.mate)R.stop=n-1;else{const cp=new Set(R.caps.map(c=>c.k));for(let k=n-1;k>=0;k--){if(cp.has(k))continue;if(k<n-1?!cp.has(k+1):!winCap(R.poss[k+1])){R.stop=k;break;}}}
  const won=[],lost=[];for(const c of R.caps)if(c.k<=R.stop)(c.mine?won:lost).push(c.t);
  const W=won.slice(),L=[];for(const t of lost){const i=W.indexOf(t);if(i>=0)W.splice(i,1);else L.push(t);}
  const minor=(t)=>t==='n'||t==='b';for(let j=L.length-1;j>=0;j--)if(minor(L[j])){const i=W.findIndex(minor);if(i>=0){W.splice(i,1);L.splice(j,1);}}
  R.W=W;R.L=L;R.net=pts(W)-pts(L);
  const end=R.poss[R.stop+1]||pos;R.ahead=matOf(end.board,me)-matOf(end.board,them);R.sh0=shieldOf(pos.board,them);R.sh1=shieldOf(end.board,them);
  // the piece won back: the mover's first capture of the same value after his piece was taken
  R.back=null;if(R.taken&&R.taken.k<=R.stop){const v=SEEVAL[R.taken.t]||0;for(const c of R.caps)if(c.mine&&c.k>R.taken.k&&c.k<=R.stop&&(SEEVAL[c.t]||0)===v){R.back={...c,san:R.sans[c.k]};break;}}
  return R;}
function words(pos,mv,ucis,g,score,past){
  const me=pos.turn,sc=score==null?null:(me==='w'?1:-1)*score,foe=me==='w'?'Black':'White';
  const stand=sc==null?'':sc>=300?'you are winning':sc>=100?'you keep a clear edge':sc>=-30?'you hold':'you stay in the game';
  const sq=(g&&g.gSq)||rc2sq(mv.tr,mv.tc);const R=lineRead(pos,ucis||[],sq);const S=R.sans;
  if(S.length<2)return ['no line',stand?', and '+stand+'.':'.',R];
  const took=!!R.taken&&R.taken.k===1;let line=[];if(took)line=sacLine(R.poss[2],R.ucis.slice(2)).map(s=>s.replace(/[+#]/g,''));
  if(R.mate&&S.length%2===1){const n=(S.length+1)/2;
    if(n===2)return ['mate in 2',(took?'. If ':'. After ')+S[1]+', '+S[2]+' is mate.',R];
    if(n===3&&took)return ['mate in 3','. If '+S[1]+', '+S[2]+' '+S[3]+', and '+S[4]+' is mate.',R];
    return ['mate in '+n,'. It is mate in '+(BRIL_NUM[n]||n)+', taken or not.',R];}
  const lead=took?'. If '+S[1]+(line.length?', '+line.join(' '):'')+', and ':R.taken?'. ':'. '+foe+' does best to leave it, and ';
  const say=(t)=>lead+(lead==='. '?t[0].toUpperCase()+t.slice(1):t)+'.';
  const pc=(R.taken&&R.taken.t==='q')?'the queen':(R.taken&&R.taken.t==='r')?'the rook':'the piece';
  const pawnsOnly=R.L.every(t=>t==='p');
  if(R.net>=1){if(!R.L.length&&R.back)return ['the piece back and more',say(pc+' comes back with '+men(R.W)+' more'),R];
    if(!R.L.length)return ['wins material',say('you win '+men(R.W)),R];return ['wins more than it gives',say('you win '+men(R.W)+' for '+men(R.L)),R];}
  if(R.back&&pawnsOnly)return ['the piece back',took?say('the piece comes back'+(R.L.length?', at the cost of '+men(R.L):'')):'. The piece comes back: '+R.back.san+' takes '+men([R.back.t])+(R.L.length?', at the cost of '+men(R.L):'')+'.',R];
  const open=R.sh1<=R.sh0-2,king=foe+'’s king is left open';
  if(R.net===0&&R.W.length)return ['pawns for it'+(open?', open king':''),say('you get '+men(R.W)+' for '+men(R.L,true)+(open?'; '+king:'')),R];
  if(open){const first=took&&line.length===1&&R.caps.some(c=>c.k===2&&c.t==='p');return ['open king',first?'. If '+S[1]+', '+line[0]+(g&&g.capT==='p'&&g.arm!=='hang'?' takes another':' takes a pawn too')+', and '+king+'.':say(king),R];}
  if(R.ahead>=3&&sc!=null&&sc>=300)return ['still ahead',say('you are still well ahead'),R];
  return ['by the score',stand?(took?say(stand):', and '+stand+'.'):(took&&line.length?'. If '+S[1]+', '+line.join(' ')+'.':'.'),R];}
module.exports={words,lineRead,men};
if(require.main===module){const D=JSON.parse(fs.readFileSync(process.argv[3]||__dirname+'/out/all42.json','utf8'));const C={};let n=0;
  for(const x of D){const pos=fromFEN(x.fen),mv=uciToMove(pos,x.uci);const [why,t,R]=words(pos,mv,x.line,x.gate,x.score);const k=why.replace(/ in \d+/,'');C[k]=(C[k]||0)+1;n++;
    console.log(n+'. '+x.gid+' '+x.no+(x.side==='w'?'.':'...')+x.san+' '+x.kind+(x.mine?' his':' theirs')+' ['+(x.side==='w'?1:-1)*x.score+'] | '+why+' | '+brilGiveTxt(x.gate,true)+t+' | net '+R.net+' W '+R.W.join('')+' L '+R.L.join('')+' taken '+(R.taken?R.taken.k+R.taken.t:'-')+' back '+(R.back?R.back.san:'-')+' ahead '+R.ahead+' shield '+R.sh0+'>'+R.sh1+' stop '+R.stop+'/'+(R.sans.length-1)+(R.promo?' PROMO':'')+(process.argv[4]?'\n      '+R.sans.join(' '):''));}
  console.log(JSON.stringify(C));}
