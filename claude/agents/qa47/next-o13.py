# next-o13.py: after the first sideways walk (24 Dec, 761x375): New game's opponents and colours are found by their words, Friends' notice and username stand together, SPU-4's words
import sys
F='/tmp/claude-0/-home-user-chess-trainer/b6e970b2-dd05-5460-9815-e9766458d6a3/scratchpad/b7o/q/'
def ed(p,pairs):
    s=open(p,encoding='utf8').read()
    for a,b in pairs:
        if s.count(a)!=1: sys.exit('%s: %d times: %s'%(p,s.count(a),a[:140]))
        s=s.replace(a,b)
    open(p,'w',encoding='utf8').write(s)
T=lambda w:"galBtn(/^(\\S+ )?%s$/)"%w
ed(F+'gal3.jsx',[
 ("on:()=>[galCt('setup-opp-online'),galCt('setup-opp-computer'),galCt('setup-opp-human'),galCt('setup-color-w'),galCt('setup-color-b'),galCt('setup-coach'),galCt('setup-time'),galCt('setup-start')]","on:()=>["+','.join(T(w) for w in ('Online','Computer','Pass & Play','White','Black'))+",galCt('setup-coach'),galCt('setup-time'),galCt('setup-start')]"),
 ("no photo leaves the phone',fn:(A)=>{A.setup();},on:()=>[galCt('setup-opp-computer'),galCt('setup-start')]","no photo leaves the phone',fn:(A)=>{A.setup();},on:()=>["+T('Computer')+",galCt('setup-start')]"),
 ("fn:(A)=>{A.setup();},on:()=>[galCt('setup-start'),galCt('setup-opp-computer')]","fn:(A)=>{A.setup();},on:()=>[galCt('setup-start'),"+T('Computer')+"]"),
 ("fn:(A)=>{A.setup();},on:()=>[galCt('setup-opp-computer'),galCt('setup-time'),galCt('setup-start')]","fn:(A)=>{A.setup();},on:()=>["+T('Computer')+",galCt('setup-time'),galCt('setup-start')]"),
 ("on:()=>[galLeaf(/cannot be reached right now/),...galRoom(galCt('friends-top'))],max:20000}","on:()=>[galLeaf(/cannot be reached right now/),...galRoom(galLeaf(/^@example_player$/))],max:20000}"),
])
g='/home/user/chess-trainer/.claude/worktrees/agent-aaa2cce4f4b197c60/gates/regress/468-gallery-cards-play-on-an-example-copy.js'
B=lambda w:"btn(/^(\\S+ )?%s$/)"%w
ed(g,[
 ("'SPL-1':[ct('setup-opp-online'),ct('setup-opp-computer'),ct('setup-opp-human'),ct('setup-color-w'),ct('setup-color-b'),","'SPL-1':["+','.join(B(w) for w in ('Online','Computer','Pass & Play','White','Black'))+","),
 ("'SOU-1':[ct('setup-opp-computer'),","'SOU-1':["+B('Computer')+","),
 ("'PAD-3':[ct('setup-start',/Start game/),ct('setup-opp-computer')]","'PAD-3':[ct('setup-start',/Start game/),"+B('Computer')+"]"),
 ("const b=(k)=>{const e=document.querySelector('[data-ct=\"'+k+'\"]');return e&&vis(e)?R(e):null;};const lf=['setup-opp-online','setup-opp-computer','setup-opp-human'].map(b),rt=['setup-color-w','setup-color-b','setup-coach','setup-time','setup-start'].map(b);",
  "const b=(k)=>{const e=k.startsWith('setup-')?document.querySelector('[data-ct=\"'+k+'\"]'):[...document.querySelectorAll('button')].find(x=>new RegExp('^(\\\\S+ )?'+k+'$').test((x.innerText||'').replace(/\\s+/g,' ').trim())&&vis(x));return e&&vis(e)?R(e):null;};const lf=['Online','Computer','Pass & Play'].map(b),rt=['White','Black','setup-coach','setup-time','setup-start'].map(b);"),
])
print('ok')
