'use strict';
// gates/drive/aloud.js - WHAT GATE 629 NEEDS TO HEAR THE APP (batch 18 #557 LS47, B49): every sentence a white bubble can hold, a reader of its own for what a voice would say wrongly, and a voice that
// stands in for the phone's, with its habits.
//
//   sources(E,o)   {name: function}: each gives [[where, the text as the app writes it], ...]. The sentences are the APP'S: written ones out of lessons.js, great-games.js and chess.jsx, and made ones by the
//                  functions the app makes them with (gates/engine-extract.js), over his 40 recorded games, every puzzle, every wrong move of Tactics and of Strategy's turns, every tap of First steps.
//                  o.part [from,to] walks those of the 40 games only.
//   wrong(said,text) what a voice would read wrongly in the words said: [] is a clean one. It knows nothing of the function that made them: a sign, a move left as it is written, a lone letter that is not
//                  a file's or a word, the file a told as the word a, a number in no form a voice reads (12, 0.4, 7th, b3 are fine), two stops in a row, the same word twice, a word in capitals.
//   VOICE(o)       a script for the page: speechSynthesis with an iPhone's habits, and what was asked of it in window.__voice. o: see there.
const fs=require('fs'),path=require('path'),vm=require('vm');
const ROOT=path.join(__dirname,'..','..');
const load=(file,name)=>{const w={};vm.runInNewContext(fs.readFileSync(path.join(ROOT,file),'utf8'),{window:w});return JSON.parse(JSON.stringify(w[name]));};
const pack=(E)=>{const S=fs.readFileSync(E.SRC_PATH,'utf8').split('\n'),i=S.findIndex(l=>l.startsWith('const PUZZLES=[')),j=S.findIndex(l=>l.startsWith('const PZ=PZ_CUR.concat('));return Function(S.slice(i,j+1).join('\n')+';return PZ;')();};
const add=(out)=>(w,t)=>{if(typeof t==='string'&&/\S/.test(t))out.push([w,t]);};

function sources(E,o){o=o||{};
  const LES=()=>load(process.env.CT_LESSONS?path.relative(ROOT,process.env.CT_LESSONS):'lessons.js','CTLESSONS'),FST=()=>load(process.env.CT_LESSONS?path.relative(ROOT,process.env.CT_LESSONS):'lessons.js','CTFIRST');
  const san=(g,m)=>E.toSAN(g,m,E.applyMove(g.board,m)),plain=(s)=>String(s).replace(/[+#]$/,'');
  return {
    /* the lessons: what each says before it plays, of each move, its plan, and the header its bubble writes over a note */
    lessons(){const out=[],A=add(out),C=LES();for(const k of ['OPENINGS','ENDGAMES','MORE'])for(const x of C[k]||[]){if(!x||!Array.isArray(x.line))continue;for(const v of [x,...(x.vars||[]),...(x.fails||[])]){const n=x.name+(v===x?'':': '+v.name);
        A(n+', its name',n);A(n+', introduction',v.idea);A(n+', plan',v.plans);A(n+', why',v.why);const L=v.line||x.line;
        (v.notes||[]).forEach((t,i)=>{if(!L[i])return;const no=Math.ceil((i+1)/2)+((i+1)%2===1?'.':'\u2026')+' '+L[i];A(n+', note '+(i+1),no+': '+t);});}
        (x.stages||[]).forEach(s=>Object.keys(s).forEach(q=>A(x.name+', stage '+q,s[q])));}return out;},
    /* First steps: its words, every wrong tap on every step, every move that does not do it, and the last line */
    first(){const out=[],A=add(out),F=FST();if(!E.FSTEPS.length)E.FSTEPS.push(...F);F.forEach((l,li)=>{A('First steps '+(li+1),l.name);l.steps.forEach((st,si)=>{const at='First steps '+(li+1)+'.'+(si+1)+' ';
        const asks=st.k==='sq'?st.ask:[null];for(const q of asks){const f=(t)=>q&&typeof t==='string'?t.replace('{sq}',q).replace('{f}',q[0]).replace('{r}',q[1]):t;for(const k of ['head','txt','hint','then','say','done'])A(at+k,f(st[k]));}
        const boards=st.k==='tell'?st.boards.map((b,i)=>[E.fsGame(b+' b - - 0 1'),i]):st.fen?[[E.fsGame(st.fen),0]]:[];
        for(const [g,i] of boards){for(const s of E.FS_SQ){for(let q=0;q<(Array.isArray(st.ask)?st.ask.length:1);q++){let t='';try{t=E.fsTapSay(st,g,s,st.k==='tell'?i:q,li);}catch(e){t='';}A(at+'a tap on '+s,t);}}
          for(const m of E.getLegal({...g,turn:'w'})){let t='',d='';try{t=E.fsMoveSay(st,g,m);d=E.fsDoneSay(st,g,m);}catch(e){}A(at+'the move '+san({...g,turn:'w'},m),t);A(at+'done',d);}}});});return out;},
    /* Tactics, Strategy and its turns, the chess words, the labels, the grades */
    cards(){const out=[],A=add(out);E.TACTICS.forEach((c,i)=>{for(const k of ['name','idea','hint','explain','miss','goal'])A('Tactics '+(i+1)+' '+k,c[k]);const g=E.fromFEN(c.fen);if(g)for(const m of E.getLegal(g))A('Tactics '+(i+1)+' wrong '+san(g,m),E.tacWrongLine(c,g,m.fr,m.fc,m.tr,m.tc));});
      E.STRAT.forEach((s,i)=>{for(const k of ['title','text','look'])A('Strategy '+(i+1)+' '+k,s[k]);});for(const n of Object.keys(E.STRAT_TURN))for(const k of ['head','say','goal','hint','won'])A('Strategy '+n+', the turn, '+k,E.STRAT_TURN[n][k]);
      E.CHESS_WORDS.forEach(w=>{A('the word '+w.w,w.w);A('the word '+w.w,w.t);});for(const [k,t] of Object.entries(E.PZ_LABEL||{}))A('the label '+k,k+': '+t);for(const [k,t] of Object.entries(E.BRIL_KIND_MEANING||{}))A('the kind '+k,t);
      for(const [k,t] of Object.entries(E.GRADE_SAY||{}))A('the grade '+k,k+'. '+t);return out;},
    /* every move of a turn of Strategy that lets the goal slip, as the bubble says it */
    turns(){const out=[],A=add(out);const tb=E.kpkNow();for(const n of Object.keys(E.STRAT_TURN)){const T=E.STRAT_TURN[n],seen=new Set(),q=[[]];let k=0;while(q.length&&k<(o.turns||14)){const mv=q.shift(),g=E.turnAt(T,mv);if(!g)continue;const key=E.toFEN(g).split(' ').slice(0,2).join(' ');if(seen.has(key))continue;seen.add(key);k++;
        for(const m of E.getLegal(g)){if(m.promo&&m.promo!=='q')continue;const j=E.turnJudge(T,T.kpk?tb:null,mv,m);if(!j.ok){A('Strategy '+n+', a slip',j.head+' '+j.body);continue;}if(!j.done&&j.reply)q.push([...mv,j.u,j.reply]);}}}return out;},
    /* the puzzles: the task, every hint, the solved line, and a wrong move of each step with its reason */
    puzzles(){const out=[],A=add(out),P=pack(E),[a,b]=o.puz||[0,P.length];for(const p of P.slice(a,b)){let g=E.fromFEN(p.fen);const me=g.turn;A('puzzle '+p.id+' task',p.goal);let ex='';try{ex=E.pzText({...p}).explain;}catch(e){}A('puzzle '+p.id+' solved',ex);
        for(let k=0;k<p.sol.length;k++){const m=E.findMoveBySAN(g,p.sol[k]);if(!m)break;let h='';try{h=E.pzHintAt(p,k)||'';}catch(e){}A('puzzle '+p.id+' hint '+(k+1),'\u{1F4A1} '+h);A('puzzle '+p.id+' shown','\u{1F441} Play '+p.sol[k]+'. The two squares are lit.');
          if(k<p.sol.length-1)A('puzzle '+p.id+' right','\u2713 '+p.sol[k]+': good! Now finish it.');
          const rest={...p,sol:p.sol.slice(k),reply:(p.reply||[]).slice(k)},no=E.getLegal(g).filter(x=>!(x.fr===m.fr&&x.fc===m.fc&&x.tr===m.tr&&x.tc===m.tc)),step=o.every||9;
          for(let i=(p.id.length+k)%step;i<no.length;i+=step){const s=san(g,no[i]);let w=null,u='';try{w=E.wrongWhy(g,no[i],rest);}catch(e){}try{u=E.pzMissNote(rest,g,no[i]);}catch(e){}A('puzzle '+p.id+' wrong','\u2717 '+s+(w?' '+w.text+'. Try again.':' isn\'t it. Try again, or tap \u{1F4A1}.'));if(u)A('puzzle '+p.id+' wrong again','\u2717 '+s+' '+u+'. Tap \u{1F441} to see the move.');}
          g=E.makeMove(g,m);const r=p.reply&&p.reply[k];if(r){const rm=E.findMoveBySAN(g,r);if(!rm)break;g=E.makeMove(g,rm);}}
        void me;}return out;},
    /* the great games: the question, the answer in each way it can be given, what they did then, the end */
    great(){const out=[],A=add(out);for(const G of load('great-games.js','CTGAMES')){const W=E.greatWalk(G);A(G.id+', its name',G.name);A(G.id+', its row',G.row);A(G.id+', the end',E.greatEndTxt(G,'1'.repeat(G.find.length)));A(G.id+', the end',E.greatEndTxt(G,'10'));
        G.find.forEach((x,i)=>{A(G.id+', the question '+(i+1),E.greatAsk(G,x));for(const how of ['it','also','best','mate','shown','next'])A(G.id+', the answer '+(i+1)+' '+how,E.greatSaid(G,W,x,how,W.sans[x])+'\n'+(E.greatThen(W,x)||'')+' Your move again.');A(G.id+', the next moves',E.greatFast(x,G.find[i+1]||x));});}return out;},
    /* In your head: the moves told, what is asked, a wrong tap on every square of some lines, the reason */
    head(){const out=[],A=add(out),P=pack(E);for(let n=2;n<=E.HEAD_TOP;n++){const L=E.headList(n,P).filter((p,i)=>i%(o.heads||6)===0);for(const p of L){const H=E.headLine(p,n);if(!H)continue;const at='In your head '+p.id+' ('+n+') ';A(at+'told',E.headTold(H).join(' '));A(at+'ask',E.headAsk(H));A(at+'why',E.headWhy(H,H.m));
        for(const s of E.FS_SQ){const x=E.headTapSay(H,s);A(at+'a tap on '+s,x&&x.txt);}for(const m of E.getLegal(H.g).filter((x,i)=>i%5===0)){if(E.headOk(H,m))continue;const x=E.headNotSay(H,m);A(at+'not '+san(H.g,m),x&&x.txt);}}}return out;},
    /* Look twice: the looks that come with the app */
    look(){const out=[],A=add(out);for(const r of (E.lookReady||[])){const x=E.lookRead(r);if(!x)continue;A('Look twice, the look',x.ask+' '+x.q);for(const right of [true,false])A('Look twice, the answer',E.lookHead(x,right)+' '+x.say);if(x.use)A('Look twice, the move','The move is '+x.use+'.');}
      if(E.letLook)for(const [,fen,mv,line] of require('./let-games').LONG){const x=E.lookRead(E.letLook({gid:'z',ply:0,fen,mv,line:line.split(' '),mate:0}));if(x)A('Look twice, what he let through',E.lookHead(x,false)+' '+x.say);}return out;},
    /* Review over his 40 recorded games: the head of each bubble, its sentence and what is behind more, in the three voices; the take; the engine's line in words */
    review(){const out=[],A=add(out),T=require('../explain-truth'),R=T.walk(E,{part:o.part,voices:o.voices||['mine','theirs',null]}),seen=new Set();for(const r of R.rows){const at=r.id+' '+r.mv+' '+r.label+(r.voice?' '+r.voice:'');for(const k of ['line','more','coach'])if(r[k]&&!seen.has(r[k])){seen.add(r[k]);A(at+' '+k,r[k]);}
        const h=r.mv.replace('...','\u2026')+' '+r.label;if(!seen.has(h)){seen.add(h);A(at+' head',h);}
        if(r.voice===null||(o.voices&&r.voice===o.voices[0])){const pv=r.eng&&r.eng.raw&&r.eng.raw.pre&&r.eng.raw.pre.pv;if(pv&&r.i%4===0){let L=[];try{L=E.explainLine(E.toFEN(r.pos),pv,4)||[];}catch(e){}for(const x of L)A(at+' the line',x.san+' '+x.why);}}}
      sources.last={games:R.games,plies:R.plies};return out;},
    /* the drill of his mistakes: the hint, the verdict and a wrong try's reason on the slips of the 40 games */
    drill(){const out=[],A=add(out),D=JSON.parse(fs.readFileSync(path.join(ROOT,'gates/fixtures/kunal/kunal-40-evals.json'),'utf8')).games,by={};for(const u of Object.keys(D))by[D[u].gi]=D[u].entry;
      fs.readFileSync(path.join(ROOT,'gates/fixtures/kunal/kunal-40.pgn'),'utf8').split(/\n\n(?=\[Event )/).filter(s=>s.trim()).forEach((p,gi)=>{const R=E.loadSANs(E.parsePGN(p)),e=by[gi];if(!R.ok||!e)return;for(let i=0;i<R.plies.length;i++){const w=(j)=>E.winPct(e.evW[j]),s=R.positions[i].turn==='w'?1:-1,u=e.bU[i];if(!(s*(w(i)-w(i+1))>=10)||!u)continue;const g=R.positions[i],bm=E.uciToMove(g,u),pm=R.plies[i].move;if(!bm)continue;
          const at='drill '+gi+' ply '+i+' ';let h='',v='',a='';try{h=E.mistakeHint(g,bm,pm,null)||'';}catch(x){}try{v=E.drillVerdict(g,bm,pm,san(g,bm)+' was stronger. '+san(g,pm)+' left you worse.',null)||'';}catch(x){}try{a=E.missWhy(g,pm,bm);a=a&&a.text;}catch(x){}
          A(at+'hint','\u{1F4A1} '+h);A(at+'solved',v);if(a)A(at+'wrong','\u2717 '+san(g,pm)+' '+a+'. Try again.');}});return out;}
  };}

/* WHAT A VOICE READS WRONGLY, read off the words alone; text: what the app wrote, for the one thing the words cannot show (the a of the a-file) */
function wrong(said,text){const s=String(said),out=[];let m;const near=(i,n)=>'"'+s.slice(Math.max(0,i-n),i+n)+'"';
  if(!/[a-z]/i.test(s))out.push('nothing is said');
  if((m=/[^A-Za-z\u00c0-\u024f0-9 .,;:?'-]/.exec(s)))out.push('a sign, '+JSON.stringify(m[0])+' in '+near(m.index,12));
  if((m=/(?:^|[^A-Za-z\u00c0-\u024f0-9])-|-(?:$|[^A-Za-z\u00c0-\u024f0-9])|\d-|-\d/.exec(s)))out.push('a stroke in '+near(m.index,12));
  if((m=/\b[KQRBN][a-h]?[1-8]?x?[a-h][1-8]\b|\b[a-h]x[a-h][1-8]\b|\bO-O|\b0-0\b|\b[a-h][18][QRBN]\b/.exec(s)))out.push('a move as it is written, '+m[0]);
  const lone=/(^|[^A-Za-z\u00c0-\u024f0-9'-])([A-Za-z])(?=$|[^A-Za-z\u00c0-\u024f0-9'-])/g;while((m=lone.exec(s))){const l=m[2],to=s.slice(m.index+m[0].length),be=s.slice(0,m.index+m[1].length);
    if(l==='a'&&/^ [A-Za-z\u00c0-\u024f0-9]/.test(to)&&!/^ (?:(?:and|or) [b-h]|to)\b/.test(to))continue;if(l==='I')continue;if(l==='A'&&/^ [A-Za-z\u00c0-\u024f0-9]/.test(to))continue;   /* A piece ..., the A file, from A to d1 */
    if(/[b-hA]/.test(l)&&(/^ (?:files?|pawns?|to|at|and|or)\b/.test(to)||/^(?:, [A-h]\b|[.,?]|$)/.test(to)||/\b(?:from|the|letter|and|or|with) $/.test(be)))continue;if(l==='L'&&/\b(?:an|One) $/.test(be))continue;out.push('a lone letter, '+l+' in '+near(m.index,14));}
  const files=(x,re)=>(String(x).match(re)||[]).length;const fa=files(text,/(?:^|[^A-Za-z0-9])a-(?=\s|file|pawn)|\ba\/[b-h](?![\w-])/g);if(fa&&files(s,/\bA\b/g)<fa)out.push('the file a is said as the word a');
  const num=/[A-Za-z0-9]*\d[A-Za-z0-9]*(?:[.:/]\d+)*/g;while((m=num.exec(s))){const w=m[0];if(!/^(?:[a-h][1-8]|\d+(?:st|nd|rd|th)|\d{1,4}(?:\.\d+)?|\d0s)$/.test(w))out.push('a number no voice reads, '+w);}
  if((m=/[.,;:?] *[.,;:?]| [.,;:?]/.exec(s)))out.push('two stops in a row in '+near(m.index,10));
  if((m=/\b([a-z]+[0-9]?) \1\b/i.exec(s))&&!/^(?:that|had|is)$/i.test(m[1]))out.push('a word said twice, "'+m[0]+'"');
  if((m=/, (check(?:mate)?)\b[.,:]? (?:it is |is |gives |and )?\1\b/i.exec(s)))out.push('a check said twice in '+near(m.index,16));
  if((m=/\b(?!ICBM\b)[A-Z]{2,}\b/.exec(s)))out.push('a word in capitals, '+m[0]);
  return out;}

/* THE VOICE. o.voices: none (the browser has the door and no voice), late:ms (no list at first, then voiceschanged), remote (its only English voice is a server's), hang (asked while something was said and not
   cancelled, it says nothing more), silent (it takes the words and never begins), lost:n (the first n texts are lost, as some browsers lose what is asked right after a cancel), start:ms (it begins so late), noend (it begins and never says that it is through), ms: how long a word takes. window.__voice: asked [{text, voice, lang,
   rate, volume, at, tap (the page was in a tap)}], cancels, spoken [the texts that began], done, now */
const VOICE=(o)=>'('+String(function(o){const t0=Date.now(),V=window.__voice={asked:[],cancels:0,spoken:[],done:[],now:null,o,tap:0};const q=[];let cur=null,tm=0,hung=false;
  const list=o.none?[]:[{name:'Anna',lang:'de-DE',localService:true,default:!o.remote,voiceURI:'anna'},{name:'Zarvox',lang:'en-US',localService:true,default:false,voiceURI:'zarvox'},{name:'Server English',lang:'en-US',localService:false,default:false,voiceURI:'server'}].concat(o.remote?[]:[{name:'Daniel',lang:'en-GB',localService:true,default:false,voiceURI:'daniel'},{name:'Samantha',lang:'en-US',localService:true,default:false,voiceURI:'samantha'}]).filter(v=>!o.remote||v.name!=='Zarvox');
  let ready=!o.late;const fire=(u,k,x)=>{const f=u['on'+k];const e={type:k,utterance:u,charIndex:0,elapsedTime:0,name:'',error:x||''};if(typeof f==='function')f.call(u,e);(u.__l||[]).filter(l=>l[0]===k).forEach(l=>l[1].call(u,e));};
  class Utt{constructor(t){this.text=t===undefined?'':String(t);this.lang='';this.voice=null;this.rate=1;this.pitch=1;this.volume=1;}addEventListener(k,f){(this.__l=this.__l||[]).push([k,f]);}removeEventListener(k,f){this.__l=(this.__l||[]).filter(l=>l[1]!==f);}}
  const next=()=>{if(cur||hung||!q.length)return;cur=q.shift();const u=cur;if(o.silent&&u.text.trim())return;tm=setTimeout(()=>{if(cur!==u)return;fire(u,'start');if(u.text.trim()){V.spoken.push(u.text);V.now=u.text;}if(o.noend)return;tm=setTimeout(()=>{if(cur!==u)return;cur=null;V.now=null;if(u.text.trim())V.done.push(u.text);fire(u,'end');next();},Math.max(60,u.text.split(/\s+/).filter(Boolean).length*(o.ms||40)));},o.start||30);};
  const on={};const S={get speaking(){return !!cur;},get pending(){return q.length>0;},paused:false,onvoiceschanged:null,getVoices(){return ready?list.slice():[];},
    speak(u){V.asked.push({text:u.text,voice:u.voice&&u.voice.name,lang:u.lang,rate:u.rate,volume:u.volume,at:Date.now()-t0,tap:!!(navigator.userActivation&&navigator.userActivation.isActive)});if(o.gate&&!V.open){if(!(navigator.userActivation&&navigator.userActivation.isActive))return;V.open=true;}
      if(o.lost&&u.text.trim()&&V.asked.filter(x=>x.text.trim()).length<=o.lost)return;if(o.hang&&(cur||q.length))hung=true;q.push(u);next();},
    cancel(){V.cancels++;hung=false;const a=(cur?[cur]:[]).concat(q.splice(0));clearTimeout(tm);cur=null;V.now=null;a.forEach(u=>fire(u,'error','canceled'));},pause(){},resume(){},
    addEventListener(k,f){(on[k]=on[k]||[]).push(f);},removeEventListener(k,f){on[k]=(on[k]||[]).filter(x=>x!==f);}};
  if(o.late)setTimeout(()=>{ready=true;const e={type:'voiceschanged'};if(typeof S.onvoiceschanged==='function')S.onvoiceschanged(e);(on.voiceschanged||[]).forEach(f=>f(e));},o.late);
  Object.defineProperty(window,'speechSynthesis',{configurable:true,get(){return S;}});Object.defineProperty(window,'SpeechSynthesisUtterance',{configurable:true,writable:true,value:Utt});})+')('+JSON.stringify(o||{})+')';
/* a browser with no voice at all: the two names are not there */
const MUTE='(function(){for(const k of ["speechSynthesis","SpeechSynthesisUtterance"])try{delete window[k];Object.defineProperty(window,k,{configurable:true,writable:true,value:undefined});}catch(e){}})()';

module.exports={sources,wrong,VOICE,MUTE,load,pack,ROOT};
