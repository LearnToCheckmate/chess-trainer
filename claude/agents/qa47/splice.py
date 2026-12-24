#!/usr/bin/env python3
# splice.py: pristine.jsx + the drafts -> the worktree's chess.jsx. Every anchor must be found exactly once.
import re,sys
import os
F=os.path.dirname(os.path.abspath(__file__))+'/'   # the drafts stand beside this file; pristine.jsx (the merged tree's chess.jsx) is put here first
W=F+'out-'                                      # it writes out-chess.jsx
rd=lambda n:open(F+n,encoding='utf8').read()
s=rd('pristine.jsx')
def one(a):
    n=s.count(a)
    if n!=1: sys.exit('anchor found %d times: %s'%(n,a[:110]))
    return s.index(a)
def rep(a,b):
    global s
    i=one(a);s=s[:i]+b+s[i+len(a):]
def cut(a,b,new=''):   # from the start of a up to the start of b
    global s
    i=one(a);j=one(b)
    if j<=i: sys.exit('anchors the wrong way round: '+a[:60])
    s=s[:i]+new+s[j:]
rep("const LIVE_REVIEW=(()=>{try{","let LIVE_REVIEW=(()=>{try{")
rep("const ACCT_LOAD_P=(typeof window!=='undefined')","let ACCT_LOAD_P=(typeof window!=='undefined')")
mod=rd('gal1.jsx')+rd('rev.jsx')+rd('gal2.jsx')+rd('gal4.jsx')+rd('gal3.jsx')+rd('gal5.jsx')
rep("export default function App(){useEffect(()=>{const off=[];for(const g of [tapGuard,coverGuard])",mod+"/* the app; a gallery recording mounts it again on the example copy (GAL.remount), under the same two guards */\nexport default function App(){const [n,setN]=useState(0);GAL.remount=()=>setN(k=>k+1);useEffect(()=>{const off=[];for(const g of [tapGuard,coverGuard])")
rep("return()=>{for(const f of off)if(f)f();};},[]);return(<CtErrorBoundary>{MOVE.from&&/^#move/.test(window.location.hash)?<MoveIn/>:<AppMain/>}</CtErrorBoundary>);}","return()=>{for(const f of off)if(f)f();};},[]);return(<CtErrorBoundary key={n}>{MOVE.from&&/^#move/.test(window.location.hash)?<MoveIn/>:<AppMain/>}</CtErrorBoundary>);}")   # WB4 put the moving page beside the app in here; the key that mounts the app again on the example copy stays on the boundary
rep("  const scanOn=devOn||SCAN_PHONE,scanOut=!SCAN_PHONE,askOn=(devOn||ASK_LIVE)&&!ageNoAsk;","  const scanOn=(devOn&&!GAL.on)||SCAN_PHONE,scanOut=!SCAN_PHONE,askOn=((devOn&&!GAL.on)||ASK_LIVE)&&!ageNoAsk;   /* QA47: in a gallery recording the example player is a player, not the owner, so he sees what a player sees: no scan card, no Ask why until they are open to players */")
rep("const rawSet=(k,v)=>{const st=","let GAL_SET=null;   /* QA47: while a gallery recording runs, the store's own setItem is the example copy's: what the app writes past its wrap (the account's pull) stays off his phone */\nconst rawSet=(k,v)=>{if(GAL_SET){GAL_SET(k,v);return;}const st=")
rep("  const devOn=cloudDev||harnessDev;","  const devOn=cloudDev||harnessDev||GAL.on;   /* GAL.on: a gallery recording is running, and only a developer can start one; its stand-in account carries no dev mark */")
rep("  const [preview,setPreview]=useState(false);","  const [preview,setPreview]=useState(()=>{try{if(sessionStorage.getItem('ct_galopen')){sessionStorage.removeItem('ct_galopen');return true;}}catch(e){}return false;});   /* QA47: a recording ends by loading the page again, and it opens here */")
rep("  const [recCap,setRecCap]=useState(null);","  const [recCap,setRecCap]=useState(()=>GAL.cap);GAL.setCap=setRecCap;   /* QA47: mounted under a running recording, the bar is there from the first frame */")
# the finished review's card waits for the step that shows it
rep("_bd.ready=_rdy;else setRevReady(_rdy);}","_bd.ready=_rdy;else if(GAL.on&&!GAL.show)GAL.ready=()=>setRevReady(_rdy);/* QA47: in a recording the card waits for the step that is about it */else setRevReady(_rdy);}")
# the ways a recording may use
k=one("\n  return(\n    <div ref={rootRef} ")   # LY37 put data-pad before its style
s=s[:k]+"\n"+rd('api.jsx')+s[k:]
# the gallery: the old queue, its runners and its helpers go
cut("        const _lesson=(i)=>{const j=i>=0?i:0;","        const _picker=(i,_closeIntro)=>")
cut("        /* QA35 (jobs/gallery-cards-kev-and-lng-never-open-their-games-on-his-phone-2026-12-15): KEV and LNG","        const _OPERA='[White \"Morphy\"]")
new='''        /* THE QUEUE is GAL_CARDS (above App): what the batch asks him to look at, played by the app on an example copy (GAL). It holds only what is owed: a card goes
           when he has given his verdict (claude/agents/qa47-cards-557.md says where each look went). localStorage ct_scmax=<n>, a gate only [#547, item (51)]: the first n
           cards, so the EMPTY queue - the queue's success condition - can be read. A label is numbered by its place, which is how the gates find a card (b.card). */
        const SC=GAL_CARDS.slice();try{const _scm=localStorage.getItem('ct_scmax');if(_scm!=null&&/^\\d+$/.test(_scm))SC.splice(+_scm);}catch(e){}
        const _seg=(a)=>{try{const _f=localStorage.getItem('ct_walkfrom'),_n=localStorage.getItem('ct_walkn');const k=(_f!=null&&/^\\d+$/.test(_f))?+_f:0;return a.slice(k,(_n!=null&&/^\\d+$/.test(_n))?k+(+_n):undefined);}catch(e){return a;}};   /* a gate only: ct_walkfrom and ct_walkn play a part of an item, so a long one is read in parts */
        const ITEMS=GAL_ITEMS.map(x=>({...x,cards:x.cards.filter(c=>SC.indexOf(c)>=0)}));
        const _rec=(run)=>{if(!run.cards.length)return;_sfxCtx();/* the press is the touch iOS wants before a sound */setPreview(false);setDemoBest(null);clearCapTimer();galStart(run);};
        const _recItem=(k)=>{const x=ITEMS.find(y=>y.k===k);_rec({...x,cards:_seg(x.cards)});};
        const _recCard=(c)=>_rec({k:'one',cards:[c],start:'One card: '+c.c+'. Put the phone down.'});
        try{window.__ctGalItems=ITEMS.map(x=>({k:x.k,t:x.t,cards:x.cards.map(c=>c.id),sound:!!x.snd}));window.__ctGalHands=GAL_HANDS.map(h=>({id:h.id,c:h.c,looks:h.looks.split(',')}));window.__ctGallery=SC.map(x=>({id:x.id,g:x.g,jobs:x.jobs.split(','),c:x.c,steps:x.steps.map((t,i)=>({id:x.id+'-'+(i+1),l:galSay(t)}))}));if(!window.__ctGalLog)window.__ctGalLog=JSON.parse(sessionStorage.getItem('ct_gallog')||'[]');}catch(e){}
'''
cut("        /* #451 THE FLUSH AND THE RELOAD","        /* #451: THE EIGHT STATES THE TEST HARNESS DRIVES.",new)
cut("        /* QA38 (batch 17, jobs/gallery-instruction-bar-covers-what-a-step-checks-2026-12-15): scroll the page","        const _runWalk=()=>{")
cut("        /* QA44: THE GROUP RUNNER.","        return(<div data-ct=\"gallery-panel\"")
# the panel's buttons
for k in ('up','sw','pdu','pds','dsk'):
    s=s.replace("onClick={()=>_runGroup('%s')}"%k,"onClick={()=>_recItem('%s')}"%k)
P=lambda k:"ITEMS.find(x=>x.k==='%s').cards"%k
s=s.replace("disabled={!GUP.length}","disabled={!%s.length}"%P('up')).replace("disabled={!GSW.length}","disabled={!%s.length}"%P('sw'))
s=s.replace("({GUP.length} card{GUP.length===1?'':'s'}, about {Math.round(GUP.reduce((a,x)=>a+Math.max(5000,x.h||5000),0)/60000)} min)","({%s.length} card{%s.length===1?'':'s'}, about {galMin(%s)} min)"%((P('up'),)*3))
s=s.replace("({GSW.length} card{GSW.length===1?'':'s'}, about {Math.round(GSW.reduce((a,x)=>a+Math.max(5000,x.h||5000),0)/60000)} min)","({%s.length} card{%s.length===1?'':'s'}, about {galMin(%s)} min)"%((P('sw'),)*3))
for k in ('pdu','pds','dsk'):
    o="ITEMS.find(x=>x.k==='%s').G"%k
    s=s.replace("({%s.length} card{%s.length===1?'':'s'}, about {Math.round(%s.reduce((a,x)=>a+Math.max(5000,x.h||5000),0)/60000)} min)"%(o,o,o),"({%s.length} card{%s.length===1?'':'s'}, about {galMin(%s)} min)"%((P(k),)*3))
    s=s.replace("disabled={!%s.length}"%o,"disabled={!%s.length}"%P(k))
s=s.replace("Hands-on, one at a time ({HANDS.length})","Hands-on, one at a time ({GAL_HANDS.length})").replace("{HANDS.map(h=>","{GAL_HANDS.map(h=>")
a="{SC.map((x,i)=>(<button key={i} data-ct=\"ask-card\""
i=one(a);j=s.index("</button>))}",i)
s=s[:i]+"{SC.map((x,i)=>(<button key={i} data-ct=\"ask-card\" onClick={()=>_recCard(x)} style={{textAlign:'left',padding:'13px 15px',borderRadius:12,background:'rgba(255,255,255,.06)',border:'1px solid rgba(255,255,255,.14)',cursor:'pointer'}}><div style={{fontSize:14,fontWeight:700,color:'#fff'}}>{(i+1)+' \\u00b7 '+x.id+' \\u00b7 '+x.c}</div><div data-ct=\"ask-mode\" style={{fontSize:12,fontWeight:800,letterSpacing:.3,marginTop:3,color:'#9fe8b4'}}>{({sw:'\\u21bb SIDEWAYS',pd:'iPad, UPRIGHT',wd:'iPad SIDEWAYS, AND THE COMPUTER'}[x.g]||'\\u21bb UPRIGHT')+' \\u00b7 it plays itself, '+x.steps.length+' looks'}</div><div style={{fontSize:12,color:'rgba(255,255,255,.62)',marginTop:2}}>{x.steps.map(t=>galSay(t)).join('. ')}</div>"+s[j:]
# the words over the list: every card plays itself now
i=one("          {(vp.h<640&&!galBlurb)?<button data-ct=\"gallery-blurb-more\"");j=one("          {/* QA44: TWO BUTTONS, and nothing else for him to press")
s=s[:i]+"          {(vp.h<640&&!galBlurb)?<button data-ct=\"gallery-blurb-more\" onClick={()=>setGalBlurb(true)} style={{display:'block',width:'100%',textAlign:'left',background:'none',border:'none',padding:'2px 0',minHeight:44 /* a full-width control is a 44px target (gate 15 F1) */,fontSize:12,color:'rgba(255,255,255,.62)',marginBottom:8,lineHeight:1.4,cursor:'pointer'}}>Press a Record button and put the phone down · <span style={{color:'var(--ac2)',fontWeight:700}}>how it works ▾</span></button>\n          :<div style={{fontSize:12,color:'rgba(255,255,255,.62)',marginBottom:14,lineHeight:1.4}}>Start your screen recording, press a Record button and put the phone down: it plays itself and says RECORDING COMPLETE at the end. It plays on example games and an example account; your own games, progress and settings are not read or changed. Stop, on the bar, ends it at any time. What needs YOUR HANDS is in the hands-on list.</div>}\n"+s[j:]
# the bar: its box, and Stop while a recording runs
rep("fontSize:13,fontWeight:800,lineHeight:1.3,boxShadow:'0 6px 20px rgba(0,0,0,.5)',pointerEvents:'none',...(recCap.pos==='r'?","fontSize:13,fontWeight:800,lineHeight:1.3,boxShadow:'0 6px 20px rgba(0,0,0,.5)',pointerEvents:'none',...(recCap.pos==='r'?")
a="{maxWidth:'92vw',width:'92vw'}),textAlign:'center'}}>{recCap.hold&&<button data-ct=\"rec-cap-back\""
rep(a,"{maxWidth:'92vw',width:'92vw'}),textAlign:'center',...(recCap.run?{padding:'7px 62px 7px 12px',minHeight:54,textAlign:'left'}:null),...(recCap.box?{left:recCap.box.x,top:recCap.box.y,right:'auto',bottom:'auto',transform:'none',width:recCap.box.w,maxWidth:recCap.box.w}:null) /* QA47: a recording's bar carries Stop at its right end and stands where galPlace found room */}}>{recCap.run&&<button data-ct=\"rec-cap-stop\" aria-label=\"Stop the recording\" onClick={galStop} style={{position:'absolute',top:'50%',transform:'translateY(-50%)',right:4,width:54,height:44,borderRadius:12,border:'1px solid rgba(255,255,255,.45)',background:'rgba(10,12,18,.98)',color:'#fff',fontSize:14,fontWeight:800,cursor:'pointer',pointerEvents:'auto',lineHeight:1}}>Stop</button>}{recCap.hold&&<button data-ct=\"rec-cap-back\"")
# QA36's box in memory goes: a card's review runs on the example copy now, so importGame and the cache helpers are as they were before QA36
b0=rd('base-lines.jsx').split('\n')   # the five helper lines as they were before QA36's box
L=s.split('\n');out=[]
i=0
def old(prefix):
    m=[x for x in b0 if x.startswith(prefix)]
    if len(m)!=1: sys.exit('base line %s: %d'%(prefix,len(m)))
    return m[0]
skip=0
for x in L:
    if x.startswith('    const _gb=(meta&&meta.gal)||null;'): continue
    if x.startswith('  const evalCacheAll=(g)=>'): out.append(old('  const evalCacheAll='));skip=1;continue
    if skip: skip-=1;continue
    for pre in ('  const evalCacheGet=','  const evalCacheSet=','  const anaPartGet=','  const anaPartDrop='):
        if x.startswith(pre): x=old(pre)
    if x.startswith('  const anaPartPut='):   # RV72 gave it a fourth argument (whose review it is); only the box goes
        _a="(k,rs,g,w)=>{if(g){const c=(g.pt[k]&&g.pt[k].r)||{};for(const i of Object.keys(rs))c[i]=rs[i];g.pt[k]={r:c,at:Date.now()};return;}try{"
        if x.count(_a)!=1: sys.exit('anaPartPut has moved')
        x=x.replace(_a,'(k,rs,w)=>{try{')
    for _a,_b in ((',_gb,_whose)',',_whose)'),('ck:_ck0,gb:_gb}','ck:_ck0}'),('r.ck===_ck0&&r.gb===_gb)','r.ck===_ck0)'),('d.ck!==ck&&!d.gb)','d.ck!==ck)')): x=x.replace(_a,_b)   # RV72: the handle of a running review names its box too
    out.append(x.replace('evalCacheAll(_gb)','evalCacheAll()').replace(',_gb)',')').replace('if(!_quiet&&!_gb&&!(meta&&meta.live)','if(!_quiet&&!(meta&&meta.live)'))   # RV73 part 2 left a gallery card's box out of its second look; there is no box any more: a card's review is a player's review, on the example copy
s='\n'.join(out)
i=one("  /* QA36 (batch 18, B7; jobs/gallery-analysis-wait-steps-skip-on-his-phone-2026-12-15): A GALLERY CARD REVIEWS ITS GAME IN MEMORY.")
j=one("  /* a phone that left a #556 card half way may still hold a review in ct_galaside: it goes back at the next load */")
s=s[:i]+s[j:]
rep("display:'flex',flexDirection:'column',padding:'calc(env(safe-area-inset-top,0px) + 16px) 12px 16px' /* #550 FMT-A-08: the 12 gutter */}}>","display:'flex',flexDirection:'column',padding:'calc(env(safe-area-inset-top,0px) + 16px) 12px 16px' /* #550 FMT-A-08: the 12 gutter */,...(vp.h<640?{overflowY:'auto'}:{}) /* QA47: on a short screen, and on a phone sideways, the whole panel scrolls, so the hands-on list can be reached */}}>")
rep("<div style={{display:'flex',flexDirection:'column',gap:8,overflowY:'auto'}}><div data-ct=\"gal-line\"","<div style={{display:'flex',flexDirection:'column',gap:8,overflowY:vp.h<640?'visible':'auto'}}><div data-ct=\"gal-line\"")
s=s.replace("guest={!!recCap}","guest={!!recCap&&!GAL.on}") if s.count("guest={!!recCap}")==5 else sys.exit('guest: not five times')   # Tactics, First steps, Read chess notation (its page and the layer over a lesson) and LS43's idea opened over another page: on the example copy the place is the copy's own, so it is kept and read as his is
rep("onSkip={(fsNew()&&!recCap)?","onSkip={(fsNew()&&(!recCap||GAL.on))?")   # LS31's small line on lesson 1: a player on the copy gets it as a player does
rep("            {learnGroup==='first'?<FirstSteps ","            {/* QA47: guest is a gallery bar over his own app; on the example copy (GAL.on) the place is the copy's own, kept and read as his is */learnGroup==='first'?<FirstSteps ")
# what only the old cards used goes with them: the puzzle card's sandbox, and the fixed places a step could give the bar (galPlace finds the place now)
cut("  /* #555 B2, jobs/puzzles-icon-buttons-previous-and-next-puzzle-triangles-and-the-solved-banner-glow-and-sound-2026-11-18 (its gap: the Preview","  const pzKeyRef=useRef('');")
i=one("    if(pzSandboxed()){pzSandboxRef.current.solves++;return null;}");s=s[:i]+s[s.index("\n",i)+1:]
rep("if(pzSandboxed()||pzPractice(curPuzRef.current))return;","if(pzPractice(curPuzRef.current))return;")
rep("if(!p||p.mine||pzSandboxed())return false;","if(!p||p.mine)return false;")
rep("if(!_shown&&!_prac&&!pzSandboxed())setPuzDone","if(!_shown&&!_prac)setPuzDone")
rep("_fin=!!p.set&&!_shown&&!_prac&&!pzSandboxed()&&","_fin=!!p.set&&!_shown&&!_prac&&")   # TS11's practice sets
cut("  /* QA38 (batch 18, B1; jobs/gallery-instruction-bar-covers-what-a-step-checks-2026-12-15, the steps his #556 recording still found under the bar)","  /* #549 item (88), jobs/a-held-gallery-instruction-hides-the-home-dev-row")
# the bar's first line stays one line: where the bar is narrow the screen's size, its last part, gives way
rep("<div style={{fontSize:12,color:recCap.done?'#e6ffe9':'#9fc4ff'}}>🎬 {BUILD_INFO?BUILD_INFO.split(' ')[0]:''}{recCap.i>0?(' · '+recCap.i+'/'+recCap.n):''}{recCap.id?(' · '+recCap.id):''} · {vp.w}x{vp.h}</div>",
 "<div style={{fontSize:12,color:recCap.done?'#e6ffe9':'#9fc4ff',...(recCap.run?{display:'flex',flexWrap:'wrap',whiteSpace:'pre',lineHeight:'16px',height:16,overflow:'hidden'}:null) /* QA47: one line always - where the bar is narrow the screen's size gives way */}}><span>🎬 {BUILD_INFO?BUILD_INFO.split(' ')[0]:''}{recCap.i>0?(' · '+recCap.i+'/'+recCap.n):''}{recCap.id?(' · '+recCap.id):''}</span><span> · {vp.w}x{vp.h}</span></div>")
rep("<div data-ct=\"rec-cap\" ref={recCapRef} style={{position:'fixed',","<div data-ct=\"rec-cap\" style={{position:'fixed',")
i=one("...(recCap.pos==='b'?{bottom:");j=s.index("/* #550, jobs/the-gallery-held-bars-hide-control",i);s=s[:i]+"top:'calc(env(safe-area-inset-top,0px) + 56px)' "+s[j:]
i=one("...(recCap.pos==='r'?{left:'auto',");e="{left:'50%',transform:'translateX(-50%)'})";j=s.index(e,i);s=s[:i]+"left:'50%',transform:'translateX(-50%)'"+s[j+len(e):]
i=one("...(recCap.pos==='r'?{maxWidth:");e="{maxWidth:'92vw',width:'92vw'})";j=s.index(e,i);s=s[:i]+"maxWidth:'92vw',width:'92vw'"+s[j+len(e):]
rep("{...p,id:st.id||p.id,l:st.l||p.l,pos:st.bp}:{i:0,n:0,id:st.id||'',l:st.l||'',hold:!!sc.m,pos:st.bp}","{...p,id:st.id||p.id,l:st.l||p.l}:{i:0,n:0,id:st.id||'',l:st.l||'',hold:!!sc.m}")
open(W+'chess.jsx','w',encoding='utf8').write(s)
for w in ('GUP','GSW','_runGroup','_gPlay','_glog','_gx(','_runAll','_scrollTo','_rveStop','_cpugame','_stub(','_KEVG','_LNGG','_RE1G','_re1ok','_opera(','_lesson(','HANDS.','galMeta','_opera=','_gb','pzSandbox','recCapRef','recCap.pos','st.bp'):
    n=len(re.findall(re.escape(w),s))
    if n: print('left:',w,n)
    if n and w not in ('HANDS.',): sys.exit('SPLICE LEFT A NAME THAT IS GONE: %s (%d): the app would stop where it is used'%(w,n))
print('written',len(s))
