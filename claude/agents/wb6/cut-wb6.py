# cut-wb6.py <worktree>: WB6's own breaks, and the ones of other jobs whose lines WB6 rewrote (the same change, made on the new line). Each an exact text change to chess.jsx, written as a -U2 diff and checked.
import subprocess,sys
W=sys.argv[1];p=W+'/chess.jsx';src=open(p,encoding='utf8').read()
B={
 # WB6
 '515-the-low-game-keeps-its-tall-column':[("  const gameLow=landPlay&&vp.h<300;","  const gameLow=false;")],
 '515-a-list-is-no-step':[("    [navKid,null,navKid], ","    [false,null,navKid], ")],
 '515-the-word-stays-in-the-address':[("u.searchParams.delete('open');navRef.current.url","navRef.current.url")],
 '329-home-runs-into-the-strips':[("const _sideL='max(12px,env(safe-area-inset-left,0px))',_sideR='max(12px,env(safe-area-inset-right,0px))';","const _sideL='12px',_sideR='12px';"),
   ("const _sideTop=hSide?('calc('+(TOP_EDGE+2*TOP_SZ+8+8)+'px + env(safe-area-inset-right,0px) - '+_sideR+')'):0;","const _sideTop=hSide?(TOP_EDGE+2*TOP_SZ+8+8-12):0;")],
 '422-home-is-drawn-small-again':[("alignItems:'center',...((hbig&&homeFit.z<1)?{zoom:homeFit.z}:null)}}>","alignItems:'center',...((hbig&&homeFit.z<1)?{zoom:homeFit.z}:vp.w<=320?{zoom:.85}:null)}}>")],
}
OLD={
 '208-the-you-bar-rides-up-onto-the-board':[("data-slim={_slim?'1':undefined} style={{width:landBars?'auto':boardPx,","data-slim={_slim?'1':undefined} style={{...(isTop?null:{position:'relative',top:-6}),width:landBars?'auto':boardPx,")],
 '320-a-tall-phone-never-folds':[("  const pzShort=!wide&&(vp.h<700||pzFold===_pzFoldKey||_pzTopF);","  const pzShort=!wide&&vp.h<700;"),("  const pzNavTop=!wide&&_pzTopF;","  const pzNavTop=false;")],
 '557-408-tactics-count-back-in-the-top-row':[("    const _tShort=tFold&&!land;","    const _tShort=((typeof window!=='undefined'&&window.innerHeight)||800)<700;")],
 '123-drill-short-phone-gap-is-8-again':[("gap:((!wide&&vp.h<700)||pzSideLow)?4:8 /* batch 14 item 3","gap:pzSideLow?4:8 /* batch 14 item 3")],
 '555-bh-tactics-board-narrower':[("const c3=Math.max(176,Math.min(wmax,R-TT_BELOW.phone-ln-_cr));","const c3=Math.max(176,Math.min(wmax,R-TT_BELOW.phone-ln-_cr)-24);")],
 '480-one-column-again':[("  const look2=wide&&vp.h<=560;","  const look2=false;")],
 '502-the-shrunk-column-again':[("  const _setSd=vp.w>vp.h&&vp.h<=560 /* batch 18 WB6: was 500; an open foldable held sideways leaves 505 in Chrome */&&vp.w<=1000&&vp.w>=560;","  const _setSd=false;")],
 'hm13-the-icons-at-the-upright-size':[("const _tf=hSide?(homePh.low?_hs(30,26):30) /* HM13: 58 of the phone's 80 - it was drawn at the 80 square's size, 52 to 59 wide in a 58 square */:_hs(42,36)*","const _tf=_hs(42,36)*"),
   ("fontSize:_tf,lineHeight:1,background:`linear-gradient(150deg,","fontSize:hSide?30:_tf,lineHeight:1,background:`linear-gradient(150deg,")],
}
which=dict(B);which.update(OLD) if '--all' in sys.argv else None
try:
    for n,ch in which.items():
        t=src
        for a,b in ch:
            assert t.count(a)==1,(n,t.count(a),a[:100]);t=t.replace(a,b)
        open(p,'w',encoding='utf8').write(t)
        d=subprocess.run(['git','-C',W,'diff','-U2','--','chess.jsx'],capture_output=True,text=True).stdout
        open(p,'w',encoding='utf8').write(src)
        out=W+'/gates/pairs/breaks/'+n+'.diff'
        if '--dry' not in sys.argv: open(out,'w',encoding='utf8').write(d)
        r=subprocess.run(['git','-C',W,'apply','--check','-'],input=d,capture_output=True,text=True);print(n,'applies' if r.returncode==0 else r.stderr,len(d))
finally:
    open(p,'w',encoding='utf8').write(src)
