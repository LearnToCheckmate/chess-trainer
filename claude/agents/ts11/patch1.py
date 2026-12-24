#!/usr/bin/env python3
# patch1.py <chess.jsx> <sets.json> : TS11 in the app. sets.json = {"own":[{f,s,y,r,n?}...],"sets":[[ids]...13]}
import sys,json,re
P,SJ=sys.argv[1],sys.argv[2];s=open(P,encoding='utf8').read();D=json.load(open(SJ))
def rep(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: raise SystemExit('want %d, found %d: %s'%(n,c,a[:140]))
    s=s.replace(a,b)
# ---- the data and what reads it, after the tactics' own table
own=json.dumps(D['own'],separators=(',',':'),ensure_ascii=False)
sets='[\n'+',\n'.join(' '+json.dumps(x,separators=(',',':')) for x in D['sets'])+'];'
many=['forks','pins','skewers','discovered checks','back-rank mates','smothered mates','double attacks','pawn forks','double checks','hanging pieces','deflections','decoys','discovered attacks']
data='''/* batch 18 TS11 (jobs/each-tactic-has-a-practice-set-of-ten-2026-12-23; his pick A on question 276, Wed 23 Dec 2026: 'as the picture'): EACH OF THE 13 TACTICS HAS TEN MORE OF ITS KIND, opened by a button
   once its example is solved and played on the Puzzles screen's own board, card and rows (tacSetOpen in the app). TAC_SETS: the ten of each tactic, in TACTICS' order, easiest first, by id - g and
   c are the library's own puzzles, t is TAC_OWN: positions of our own, where the library has fewer than ten that show the tactic; each has one clearly best move at every step by the engine. THE BOARD
   JUDGES, NOT THE LABEL: gates/tactic-rules.js says what each tactic is and gate 543 walks all 130 with it. No puzzle is in two sets. A SET KEEPS NOTHING OF ITS OWN: a puzzle of it
   is solved when that puzzle is solved (pzSolvedMap), here or in Puzzles, so one solve stands in both places and counts once a day (PZ17), and a set opens at its first one not solved. */
const TAC_OWN='''+own+''';
const TAC_SETS='''+sets+'''
const TAC_MANY='''+json.dumps(many)+''';
const TAC_PZ={};PZ.forEach(p=>{TAC_PZ[p.id]=p;});TAC_OWN.forEach((p,i)=>{const m=TACTICS[TAC_SETS.findIndex(a=>a.indexOf('t'+i)>=0)],k=m?m.motif:'';TAC_PZ['t'+i]={id:'t'+i,fen:p.f,sol:p.s,reply:p.y,rating:p.r,goal:_pzGoal(p.f,p.n),motif:k,level:_pzLevel(p.r),hint:_pzHint(p.n,k),explain:_pzExp(p.n,k)};});
const tacSetPz=(t,i)=>({...TAC_PZ[TAC_SETS[t][i]],motif:TACTICS[t].motif,set:{t,i}});   // the puzzle as the set shows it: its chip names the tactic, and it carries which set it is in
const tacSetN=(solved,t)=>TAC_SETS[t].reduce((n,id)=>n+(solved[id]?1:0),0);
const tacSetAt=(solved,t)=>Math.max(0,TAC_SETS[t].findIndex(id=>!solved[id]));           // where a set opens: its first one not solved; a finished one at its first
function tacSetAfter(solved,t){const n=TAC_SETS.length;for(let k=1;k<n;k++){const j=(t+k)%n;if(tacSetN(solved,j)<TAC_SETS[j].length)return j;}return -1;}   // the next tactic whose set is not done, round to the start; -1: none is left
'''
rep('''/* batch 18 TS9: on a phone each lesson opens whole in the white bubble, whose room over his board''',data+'''/* batch 18 TS9: on a phone each lesson opens whole in the white bubble, whose room over his board''')
# ---- the words of our own positions are read off the board as the library's are
rep('''if(!(p&&typeof p.id==='string'&&p.id[0]==='g'&&p.sol&&p.sol.length))return null;''','''if(!(p&&/^[gt]\\d/.test(p.id)&&p.sol&&p.sol.length))return null;   /* TS11: t, the practice sets' own positions, as g */''')
rep('''if(!(typeof p.id==='string'&&p.id[0]==='g'))return {hint:p.hint,explain:p.explain};''','''if(!/^[gt]\\d/.test(p.id))return {hint:p.hint,explain:p.explain};''')
rep('''const id=/^[cg]\\d+$/.test(String(p.id))?p.id+':'+k:'';''','''const id=/^[cgt]\\d+$/.test(String(p.id))?p.id+':'+k:'';''')
# ---- the white bubble can hold a button as its last line
rep('''function MvBubble({ct,txtCt,label,head,solo,small,ink,onClose,closeLabel,side,sqAt,topAt,botAt,cover,sq,z,children}){''','''function MvBubble({ct,txtCt,label,head,solo,small,ink,onClose,closeLabel,side,sqAt,topAt,botAt,cover,sq,z,foot,children}){''')
rep('''   sqAt() gives the centre of the move's square on the screen, read after layout''','''   foot (TS11): a button, 44 tall, as the bubble's last line: under the words, which scroll above it; where the room is under MVB_FOOT they would have one line, so it is the last line of what scrolls.
   sqAt() gives the centre of the move's square on the screen, read after layout''')
rep('''const MVB_BG='#f5f3ee',MVB_TAIL=8,MVB_INS=8,MVB_SHORT=96,MVB_LN=19,MVB_LN2=18;''','''const MVB_BG='#f5f3ee',MVB_TAIL=8,MVB_INS=8,MVB_SHORT=96,MVB_FOOT=100,MVB_LN=19,MVB_LN2=18;''')
rep('''{(head&&!row)?<b data-ct={ct+'-head'} style={{fontWeight:800,color:MVB_INK[ink]||'#15171c'}}>{head}{' '}</b>:null}{children}</div></div>''','''{(head&&!row)?<b data-ct={ct+'-head'} style={{fontWeight:800,color:MVB_INK[ink]||'#15171c'}}>{head}{' '}</b>:null}{children}{foot&&room<MVB_FOOT&&<div style={{padding:'6px 0 2px'}}>{foot}</div>}</div></div>''')
rep('''bottom:0,height:20,background:'linear-gradient(rgba(245,243,238,0),'+MVB_BG+')',pointerEvents:'none'}}/>}
    </div>''','''bottom:0,height:20,background:'linear-gradient(rgba(245,243,238,0),'+MVB_BG+')',pointerEvents:'none'}}/>}
    </div>
    {foot&&room>=MVB_FOOT&&<div style={{flex:'0 0 auto',padding:'6px 8px 2px 0'}}>{foot}</div>}''')
# ---- Tactics
rep('''function TacticsTrainer({light,dark,demo,onBack,onMenu,land,safeB,guest,onSheet}){''','''/* TS11: the button that opens a tactic's ten more, as his picture draws it - 44 tall, blue, 'Practice 10 forks \\u203a' */
const TacPractice=({t,ct,onClick})=>(<button type="button" data-ct={ct} aria-label={'Practice '+TAC_SETS[t].length+' '+TAC_MANY[t]} onClick={onClick} style={{display:'flex',alignItems:'center',justifyContent:'center',gap:10,width:'100%',height:ACT_H,flexShrink:0,boxSizing:'border-box',margin:0,padding:'0 10px',borderRadius:12,background:'var(--acf)',border:'none',color:'var(--acInk,#0b0d10)',fontFamily:"'Segoe UI',system-ui,sans-serif",fontWeight:800,fontSize:15,lineHeight:1.2,cursor:'pointer',whiteSpace:'nowrap'}}>{'Practice '+TAC_SETS[t].length+' '+TAC_MANY[t]}<span aria-hidden="true">{'\\u203a'}</span></button>);
function TacticsTrainer({light,dark,demo,onBack,onMenu,land,safeB,guest,onSheet,onPractice,takeBack}){''')
rep('''const [_own]=useState(()=>!guest&&!demo);const [_at0]=useState(()=>_own?tacOpenAt(''','''const [_ret]=useState(()=>(!guest&&!demo&&takeBack)?takeBack():null);   /* TS11: back from a practice set - the page opens at that tactic, as he left it */
  const [_own]=useState(()=>!guest&&!demo);const [_at0]=useState(()=>_ret?{...tacOpenAt(tacPlaceRead(),[],TACTICS.length,STRAT.length),tab:'motifs',m:_ret.m}:_own?tacOpenAt(''')
rep('''  const [solved,setSolved]=useState(false);
  const [shown,setShown]=useState(false);
  const [wrong,setWrong]=useState(false);const [wrongTxt''','''  const [solved,setSolved]=useState(()=>!!(_ret&&_ret.sol));
  const [shown,setShown]=useState(()=>!!(_ret&&_ret.sh));
  const [wrong,setWrong]=useState(false);const [wrongTxt''')
rep('''const [leg,setLeg]=useState(0);const [goOpen,setGoOpen]=useState(false);''','''const [leg,setLeg]=useState(()=>(_ret&&_ret.leg)||0);const [goOpen,setGoOpen]=useState(false);''')
rep('''  const [ansHide,setAnsHide]=useState(false);''','''  const [ansHide,setAnsHide]=useState(()=>!!(_ret&&_ret.hide));''')
rep('''const belowRef=useRef(null);const [belowH,setBelowH]=useState(0);const upRef=useRef(null);const [upH,setUpH]=useState(0);''','''const [footH,setFootH]=useState(0);/* TS11: the room left under the count row */const belowRef=useRef(null);const [belowH,setBelowH]=useState(0);const upRef=useRef(null);const [upH,setUpH]=useState(0);''')
rep('''setUpH(Math.max(minUp,Math.min(want,maxUp)));setBelowH(0);return;}''','''const _u=Math.max(minUp,Math.min(want,maxUp));setUpH(_u);setFootH(Math.max(0,maxUp-_u));setBelowH(0);return;}''')
rep('''  const alg=(r,c)=>FILES[c]+(8-r);
  const fromRC=_rc(K.from),toRC=_rc(K.to);''','''  /* TS11 (his picture on question 276): once the example of a tactic is solved - now, or on an earlier visit (its tick) - a button opens ten more of its kind. It stands under the count row where the
     screen has the 50 points for it (his phone), so nothing moves when it comes; elsewhere it is the last line of the white bubble that says the move was right. */
  const mAt=mi%TACTICS.length,prac=!!onPractice&&(solved||(!guest&&mDone.indexOf(mAt)>=0)),pracRow=footH>=ACT_H+6;
  const pracEl=prac?<TacPractice t={mAt} ct="tactics-practice" onClick={()=>onPractice(mAt,{sol:solved,sh:shown,leg,hide:ansHide})}/>:null;
  const alg=(r,c)=>FILES[c]+(8-r);
  const fromRC=_rc(K.from),toRC=_rc(K.to);''')
rep('''sq={K.to} sqAt={_sqAt(toRC)} topAt={_topAt} botAt={_botAt} cover={_cover}>{sanTx(cur.explain,true)}</MvBubble>);''','''sq={K.to} sqAt={_sqAt(toRC)} topAt={_topAt} botAt={_botAt} cover={_cover} foot={(side||!pracRow)?pracEl:null}>{sanTx(cur.explain,true)}</MvBubble>);''')
rep('''midClick={()=>setSPick(true)} mid={_mid}/>))}{/* batch 18 LY21's gap: Strategy's count box opens the idea list (strat-pick) */}''','''midClick={()=>setSPick(true)} mid={_mid}/>))}{tab==='motifs'&&pracRow&&pracEl&&<div style={{marginTop:6}}>{pracEl}</div>/* TS11 */}{/* batch 18 LY21's gap: Strategy's count box opens the idea list (strat-pick) */}''')
rep('''cursor:mEnd.z?'default':'pointer',opacity:mEnd.z?.42:1}}>Next motif →</button>}
      </div>''','''cursor:mEnd.z?'default':'pointer',opacity:mEnd.z?.42:1}}>Next motif →</button>}
      </div>
      {!_bar&&pracEl&&<div style={{marginTop:8}}>{pracEl}</div>/* TS11: an iPad and a computer have the room under the page's own buttons */}''')
rep('''onMenu={(wide&&!tacRail)?undefined:()=>setMenuOpen(true)} onSheet={setNavKid}/>}''','''onMenu={(wide&&!tacRail)?undefined:()=>setMenuOpen(true)} onSheet={setNavKid} onPractice={tacSetOpen} takeBack={tacSetFrom}/>}''')
# ---- the app: a set on the Puzzles screen
rep('''  const loadPuzzle=(idx)=>{
    const n=PZ.length;const i=((idx%n)+n)%n;const p=PZ[i];const g=fromFEN(p.fen);
    pzFresh();
    setPuzIdx(i);setCurPuz(p);''','''  const loadPuzzle=(idx)=>{const n=PZ.length;const i=((idx%n)+n)%n;setPuzIdx(i);pzPut(PZ[i]);};
  const pzPut=(p)=>{   /* TS11: a puzzle of the library by its number, or one of a practice set */
    const g=fromFEN(p.fen);
    pzFresh();
    setCurPuz(p);''')
rep('''{const _k='pz:'+i;pzShownRef.current=''','''{const _k='pz:'+p.id;pzShownRef.current=''')
rep('''  // ── Import + analyze ──
  // Dedicated analysis worker, created lazily''','''  /* batch 18 TS11 (jobs/each-tactic-has-a-practice-set-of-ten-2026-12-23, US-R357): A TACTIC'S PRACTICE SET IS THE PUZZLES SCREEN WITH TEN PUZZLES. The puzzle on it carries its set (curPuz.set: t the
     tactic, i its place in it), so whatever else is put up ends the set and nothing has to be told. The title names the tactic, the count box counts the ten, and Previous, Next, the number box and
     Reset stay in it. Back goes to the tactic's example as he left it (tacFromRef; tacSetFrom hands it to the page once). A finished set says so in the bubble - at the solve that finishes it and when it is opened
     again - and offers the next tactic whose set is not done (pzSetFin). */
  const pzSet=(mode==='puzzle'&&pzView==='browse'&&curPuz&&curPuz.set)||null;
  const tacFromRef=useRef(null);const [pzSetFin,setPzSetFin]=useState(false);
  const tacSetSay=(t,s)=>'All '+TAC_SETS[t].length+' '+TAC_MANY[t]+' are solved. '+(tacSetAfter(s,t)<0?'That was the last of the '+TAC_SETS.length+' sets. ':'');
  const tacSetOpen=(t,from)=>{const s=pzSolvedRef.current;tacFromRef.current={...(from||{}),m:t};
    try{localStorage.setItem(TAC_PLACE,JSON.stringify({...(tacPlaceRead()||{}),t:'motifs',m:t}));}catch(e){}   /* his place in Tactics is the tactic he practises */
    setMistakeMode(false);setHomeScreen(false);setOpenIdx(null);setPzTrainTier(null);pzPut(tacSetPz(t,tacSetAt(s,t)));setMode('puzzle');setPzView('browse');
    if(tacSetN(s,t)>=TAC_SETS[t].length){setPzSetFin(true);setPuzMsg('\\u{1F389} '+tacSetSay(t,s)+'Here they are again, from the first.');}};
  const tacSetBack=()=>{if(tacFromRef.current)tacFromRef.current.go=true;setPzView('roadmap');setMode('learn');setOpenIdx(null);setLearnGroup('tactics');};
  const tacSetFrom=()=>{const b=tacFromRef.current;if(!b||!b.go)return null;tacFromRef.current=null;return b;};

  // ── Import + analyze ──
  // Dedicated analysis worker, created lazily''')
rep('''pzWinRef.current=null;setPzBurst(0);setDrillEnd(null);};''','''pzWinRef.current=null;setPzBurst(0);setDrillEnd(null);setPzSetFin(false);};''')
rep('''setPuzDone(d=>({...d,[puzIdxRef.current]:true}));const ru=recordSolve(p,_shown);''','''setPuzDone(d=>({...d,[puzIdxRef.current]:true}));
            const _s0=pzSolvedRef.current,_fin=!!p.set&&!_shown&&!_prac&&!pzSandboxed()&&!_s0[p.id]&&tacSetN(_s0,p.set.t)===TAC_SETS[p.set.t].length-1;if(_fin)setPzSetFin(true);   /* TS11: this solve is the set's last one */
            const ru=recordSolve(p,_shown);''')
rep('''+(_late?PZ_LATE:'')+pzText(p).explain));}''','''+(_late?PZ_LATE:'')+(_fin?tacSetSay(p.set.t,{..._s0,[p.id]:1}):'')+pzText(p).explain));}''')
rep('''  const pzCountOf=()=>{const _t=''','''  const pzCountOf=()=>{if(pzSet){const M=TAC_SETS[pzSet.t].length;return {N:pzSet.i+1,M,atFirst:pzSet.i<=0,atLast:pzSet.i+1>=M};}   /* TS11 */const _t=''')
rep('''const pzGoPrev=()=>{if(pzCountOf().atFirst)return;loadPuzzle(puzIdx-1);};
  const pzGoNext=()=>{const n=''','''const pzGoPrev=()=>{if(pzCountOf().atFirst)return;if(pzSet)pzPut(tacSetPz(pzSet.t,pzSet.i-1));else loadPuzzle(puzIdx-1);};
  const pzGoNext=()=>{if(pzSet){const A=TAC_SETS[pzSet.t],s=pzSolvedRef.current;if(pzSet.i+1<A.length){const k=A.findIndex((id,j)=>j>pzSet.i&&!s[id]);pzPut(tacSetPz(pzSet.t,k<0?pzSet.i+1:k));}return;}   /* TS11: PZ14's rule, inside the set */
    const n=''')
rep('''loadPuzzle(n);};   /* PZ14 */''','''loadPuzzle(n);};   /* PZ14 */
  const pzAgain=()=>pzSet?pzPut(tacSetPz(pzSet.t,pzSet.i)):loadPuzzle(puzIdx);   /* Reset: this puzzle again */
  const pzName=pzSet?TACTICS[pzSet.t].motif:'Puzzle',pzTitle=pzSet?TAC_MANY[pzSet.t][0].toUpperCase()+TAC_MANY[pzSet.t].slice(1):'Puzzles';   /* 'Fork 3 of 10' under 'Forks' */
  const pzSetLine=pzSet?(()=>{const n=tacSetN(pzSolvedMap,pzSet.t),M=TAC_SETS[pzSet.t].length;return n>=M?('all '+M+' solved \\u2713'):(n+' solved');})():'';''')
rep('''setPzGo(null);loadPuzzle((_t?_t.start:0)+n-1);};''','''setPzGo(null);if(pzSet)pzPut(tacSetPz(pzSet.t,n-1));else loadPuzzle((_t?_t.start:0)+n-1);};''')
rep('''loadPuzzle(puzIdx)}><RowIcon name="reset"/></RowBtn>''','''pzAgain()}><RowIcon name="reset"/></RowBtn>''')
rep('''<button onClick={()=>loadPuzzle(puzIdx)} aria-label="Reset"''','''<button onClick={()=>pzAgain()} aria-label="Reset"''')
# the top row, the count box, the sideways line
rep('''<div data-ct="top-title" style={TOP_TITLE}>Puzzles</div>''','''<div data-ct="top-title" style={TOP_TITLE}>{pzTitle}</div>''',2)
rep('''<TopBack ct="pz-back" label="Back to Journey" onClick={()=>setPzView('roadmap')}/>''','''<TopBack ct="pz-back" label={pzSet?'Back to Tactics':'Back to Journey'} onClick={()=>pzSet?tacSetBack():setPzView('roadmap')}/>''')
rep('''const L=[['Puzzle '+N+' of '+M,base],''','''const L=[[pzName+' '+N+' of '+M,base],''')
rep('''aria-label={'Puzzle '+N+' of '+M} role="button"''','''aria-label={pzName+' '+N+' of '+M} role="button"''')
rep('''{pzCntLvl===0?('Puzzle '+N+' of '+M):''','''{pzCntLvl===0?(pzName+' '+N+' of '+M):''')
rep('''fontWeight:700,color:'rgba(255,255,255,.62)',maxWidth:'100%'}}>{pzTrainTier!=null?((vw<=340?'':''','''fontWeight:700,color:'rgba(255,255,255,.62)',maxWidth:'100%'}}>{pzSet?((pzCntLvl>0?pzName+' \\u00b7 ':'')+pzSetLine):pzTrainTier!=null?((vw<=340?'':''')
rep('''{(!_pzS&&vw>340)&&<span data-ct="pz-count-rating"''','''{(!_pzS&&vw>340&&!pzSet)&&<span data-ct="pz-count-rating"''')
rep('''minWidth:0,overflow:'hidden',textOverflow:'ellipsis'}}>{pzTrainTier!=null?(PZ_TIERS[pzTrainTier].icon+' '+PZ_TIERS[pzTrainTier].name+' '+Math.min(pzSolvedInTier(pzSolvedMap,pzTrainTier),PZ_TIERS[pzTrainTier].need)+'/'+PZ_TIERS[pzTrainTier].need):('Free play \\u00b7 \\u2713 '+pzTotalSolved(pzSolvedMap))}</span>}<span aria-hidden="true"/>''','''minWidth:0,overflow:'hidden',textOverflow:'ellipsis'}}>{pzSet?pzSetLine:pzTrainTier!=null?(PZ_TIERS[pzTrainTier].icon+' '+PZ_TIERS[pzTrainTier].name+' '+Math.min(pzSolvedInTier(pzSolvedMap,pzTrainTier),PZ_TIERS[pzTrainTier].need)+'/'+PZ_TIERS[pzTrainTier].need):('Free play \\u00b7 \\u2713 '+pzTotalSolved(pzSolvedMap))}</span>}<span aria-hidden="true"/>''')
rep('''(' \\u00b7 #'+(puzIdx+1)):''}</span>''','''(' \\u00b7 '+(pzSet?(pzSet.i+1)+' of '+TAC_SETS[pzSet.t].length:'#'+(puzIdx+1))):''}</span>''')
rep('''<span data-ct="pz-count-txt" data-full={_N+'/'+_M}''','''<span data-ct="pz-count-txt" data-full={(pzSet?pzName+' ':'')+_N+'/'+_M}''')
rep('''(_N+' of '+_M):('Puzzle '+_N+' of '+_M)}{_pzW?''','''(_N+' of '+_M):(pzName+' '+_N+' of '+_M)}{_pzW?''')
rep('''<span data-ct="pz-count-tier" data-full={(pzTrainTier!=null?''','''<span data-ct="pz-count-tier" data-full={pzSet?pzSetLine:(pzTrainTier!=null?''')
rep('''textOverflow:'ellipsis',maxWidth:'100%'}}>{pzTrainTier!=null?((((!wide&&pzStreak>=2)''','''textOverflow:'ellipsis',maxWidth:'100%'}}>{pzSet?pzSetLine:pzTrainTier!=null?((((!wide&&pzStreak>=2)''')
rep('''{!wide&&(pzTierLvl<1||(pzStreak>=2&&pzTierLvl<3))&&<span data-ct="pz-count-rating"''','''{!wide&&!pzSet&&(pzTierLvl<1||(pzStreak>=2&&pzTierLvl<3))&&<span data-ct="pz-count-rating"''')
# the bubble's offer
rep('''    return(<MvBubble key="pz-say" ct="pz-msg"''','''    const _nx=(pzSetFin&&pzSet)?tacSetAfter(pzSolvedMap,pzSet.t):-1;   /* TS11: the finished set's offer */
    return(<MvBubble key="pz-say" foot={_nx>=0?<TacPractice t={_nx} ct="pz-set-next" onClick={()=>tacSetOpen(_nx)}/>:null} ct="pz-msg"''')
rep('''?PZ_TIERS[pzTrainTier].name:'free play';''','''?PZ_TIERS[pzTrainTier].name:pzSet?'the '+TAC_MANY[pzSet.t]:'free play';''')
# Back of the browser (HM16)
rep(''':mode==='puzzle'?(mistakeMode?'analyze/drill':pzView==='roadmap'?'puzzle':'puzzle/play')''',''':mode==='puzzle'?(mistakeMode?'analyze/drill':pzView==='roadmap'?'puzzle':pzSet?'learn/tactics/play'/* TS11 */:'puzzle/play')''')
rep('''else if(p==='puzzle/play')setPzView('roadmap');''','''else if(p==='puzzle/play')setPzView('roadmap');
    else if(p==='learn/tactics/play')tacSetBack();''')
rep('''/^game$|^learn\\/(tactics|notation)$|^puzzle\\/play$|''','''/^game$|^learn\\/(tactics(\\/play)?|notation)$|^puzzle\\/play$|''')
open(P,'w',encoding='utf8').write(s);print('patched',len(s))
