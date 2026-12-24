# writes site/look-c.html: the score sheet of the example game, a printed diagram, plain columns
import base64,json,sys,os
S='/tmp/claude-0/-home-user-chess-trainer/b6e970b2-dd05-5460-9815-e9766458d6a3/scratchpad/b3wb/'
W='/home/user/chess-trainer/.claude/worktrees/agent-acea97fecb5cb5c5d/site/'
import re
fen='rn1qkbnr/ppp2p1p/3p2p1/4N3/2B1P1b1/2N5/PPPP1PPP/R1BQK2R'
pc={}
def cls(ch):
    k=('w' if ch.isupper() else 'b')+ch.lower();pc[k]=1;return k
cells=[]
for r,row in enumerate(fen.split('/')):
    c=0
    for ch in row:
        if ch.isdigit():
            for _ in range(int(ch)):cells.append((r,c,''));c+=1
        else:cells.append((r,c,cls(ch)));c+=1
grid=''.join('<i'+(' class="'+' '.join(x for x in(('h' if (r+c)%2 else ''),p) if x)+'"' if (r+c)%2 or p else '')+'></i>' for r,c,p in cells)
css=''.join('.'+k+'{--p:url("data:image/svg+xml;base64,'+base64.b64encode(open(S+'pieces/classic/'+k+'.svg','rb').read()).decode()+'")}' for k in pc)
moves=[('e4','e5'),('Nf3','d6'),('Bc4','Bg4'),('Nc3','g6'),('Nxe5','Bxd1'),('Bxf7+','Ke7'),('Nd5#','')]
marks={(5,0):('br','Brilliant'),(5,1):('bl','Blunder')}
rows=''
for n,(w,b) in enumerate(moves,1):
    t=[]
    for k,m in enumerate((w,b)):
        mk=marks.get((n,k));t.append('<td>'+('<b class="'+mk[0]+'">'+m+'</b>' if mk else m)+'</td>')
    rows+='<tr><th>%d</th>%s</tr>'%(n,''.join(t))
html='''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex, nofollow">
<title data-app="{name}: learn from your own chess games">Chess Trainer: learn from your own chess games</title>
<meta name="theme-color" content="#ffffff">
<!-- WB2 (batch 18): LOOK C, "The score sheet". A drawing for Kunal to choose from, not linked from the app. -->
<style>
:root{--ink:#121417;--soft:#454b53;--rule:#a8c4dd;--pen:#1c3fa8;--red:#c2281a;--teal:#0b7f8c}
*{box-sizing:border-box;margin:0;min-width:0}
html{-webkit-text-size-adjust:100%}
body{background:#fff;color:var(--ink);font:18px/1.55 Charter,"Bitstream Charter","Iowan Old Style",Georgia,"Times New Roman",serif;overflow-x:clip}
a{color:inherit}
.in{max-width:1240px;margin:0 auto;padding-left:max(20px,env(safe-area-inset-left,0px));padding-right:max(20px,env(safe-area-inset-right,0px))}
.name{font-weight:700;font-size:20px;padding:18px 0 16px;border-bottom:2px solid var(--ink)}
.hero{display:grid;gap:34px;padding-top:30px;padding-bottom:44px}
h1{font-size:clamp(42px,11.6vw,52px);line-height:1.02;font-weight:700;letter-spacing:-.02em;text-wrap:balance}
h2{font-size:26px;line-height:1.15;font-weight:700;letter-spacing:-.01em;text-wrap:balance}
p{margin-top:12px;color:var(--soft);max-width:34em}.lead{font-size:20px;margin-top:18px}
.go{display:inline-flex;align-items:center;justify-content:center;min-height:58px;padding:0 34px;margin-top:24px;background:var(--ink);color:#fff;font-size:20px;font-weight:700;text-decoration:none;border-radius:4px}
.go:hover{background:#343a42}.go:focus-visible,a:focus-visible{outline:3px solid var(--pen);outline-offset:3px}
.small{font-size:16px;margin-top:14px}
.stores{display:flex;flex-wrap:wrap;gap:12px;margin-top:14px}.stores a{display:inline-flex;align-items:center;min-height:48px;padding:0 20px;border:2px solid var(--ink);border-radius:4px;font-weight:700;font-size:17px;text-decoration:none}.stores a:not([href]){display:none}
.sheet{position:relative;border:2px solid var(--ink);background:#fff}
.sheet header{display:grid;grid-template-columns:1fr 1fr;border-bottom:2px solid var(--ink)}
.sheet header span{padding:9px 14px 7px;font-size:14px;color:var(--soft)}.sheet header span+span{border-left:1px solid var(--rule)}
.sheet header b{display:block;color:var(--pen);font-size:21px;font-style:italic;font-weight:400;line-height:1.15}
.sheet .row{display:grid;grid-template-columns:minmax(0,1fr)}
table{border-collapse:collapse;width:100%}
th{width:38px;font-weight:400;font-size:15px;color:var(--soft);text-align:right;padding-right:10px}
td{width:42%;border-left:1px solid var(--rule);height:44px;padding-left:16px;font-style:italic;font-size:23px;color:var(--pen)}
tr+tr>*{border-top:1px solid var(--rule)}
td b{position:relative;font-weight:400;display:inline-block}
td b::before{content:"";position:absolute;inset:-7px -13px -8px -14px;border:3px solid currentColor;border-radius:52% 48% 55% 45%/60% 52% 48% 40%;transform:rotate(-4deg)}
td b.br{color:var(--teal)}td b.bl{color:var(--red)}
.notes{padding:14px 16px 16px;border-top:2px solid var(--ink);font-size:17px;line-height:1.4}
.notes p{margin:0;color:var(--ink)}.notes p+p{margin-top:9px}.notes b.br{color:var(--teal)}.notes b.bl{color:var(--red)}
.dia{display:grid;grid-template-columns:repeat(8,1fr);border:2px solid var(--ink);background:#fff}
.dia i{aspect-ratio:1;background:var(--p,none) center/92% no-repeat}
.dia i.h{background:var(--p,none) center/92% no-repeat,repeating-linear-gradient(135deg,#7f8790 0 1px,transparent 1px 4px)}
.figs{display:grid;gap:36px;border-top:2px solid var(--ink);padding-top:30px;padding-bottom:50px}
.fig span{display:block;height:300px;overflow:hidden;border:2px solid var(--ink);background:#111;margin-bottom:16px}
.fig img{display:block;width:100%;height:auto}
.last{background:var(--ink);color:#fff;padding:46px 0 50px}.last p{color:#c9ced4}.last .go{background:#fff;color:var(--ink)}
footer{background:var(--ink);color:#fff;border-top:1px solid #454b53;padding:14px 0 calc(20px + env(safe-area-inset-bottom,0px))}
footer nav{display:flex;flex-wrap:wrap;gap:0 24px}footer nav a{display:inline-flex;align-items:center;min-height:44px;min-width:44px;text-decoration:none}footer nav a:hover{text-decoration:underline}footer p{font-size:15px;color:#a5acb4;margin-top:6px}
@media(max-width:759px){.side{display:none}}
@media(min-width:760px){
 .in{padding-left:40px;padding-right:40px}
 .hero{grid-template-columns:minmax(0,1fr) minmax(0,1.12fr);gap:clamp(28px,4.6vw,72px);padding-top:clamp(28px,4vw,58px);padding-bottom:64px;align-items:start}
 h1{font-size:clamp(42px,5.7vw,84px)}.lead{font-size:clamp(18px,1.6vw,23px);margin-top:24px}
 .go{min-height:64px;font-size:22px;padding:0 42px;margin-top:30px}
 .sheet .row{grid-template-columns:minmax(0,1.25fr) minmax(0,1fr)}
 .side{border-left:2px solid var(--ink);display:flex;flex-direction:column}
 .side .dia{border:0;border-bottom:2px solid var(--ink)}
 .notes{border-top:0;font-size:clamp(15px,1.25vw,18px)}
 .low{display:none}
 td{height:clamp(46px,4.5vw,62px);font-size:clamp(21px,2vw,28px)}
 .figs{grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(18px,2.2vw,32px);padding-top:36px;padding-bottom:70px}
 .fig span{height:auto;aspect-ratio:375/520}.fig p{font-size:17px}h2{font-size:clamp(21px,2vw,28px)}
 .last .in{display:grid;grid-template-columns:1fr auto;align-items:center;gap:40px}.last h2{font-size:clamp(28px,3vw,42px)}.last .go{margin:0}
 footer .in{display:flex;justify-content:space-between;align-items:center}footer p{margin:0}
}
'''+css+'''
</style>
</head>
<body>
<div class="in"><div class="name" data-app="name">Chess Trainer</div></div>
<main>
<div class="in hero">
<div><h1>Learn from your own chess games</h1><p class="lead">Bring in a game you played and see, move by move, what was good, what was not, and why. Then practice the moves you missed.</p><a class="go" href="../">Open the app</a><p class="small">Free to start. No account needed.</p><div class="stores"><a class="store" data-store="google">Get it on Google Play</a><a class="store" data-store="apple">Get it in the App Store</a></div></div>
<div class="sheet" role="img" aria-label="An example game on a score sheet: White's fifth move is marked Brilliant, Black's answer a blunder, and it is mate two moves later">
<header><span>White<b>Robin</b></span><span>Black<b>Sam</b></span></header>
<div class="row"><table>'''+rows+'''</table>
<div class="side"><div class="dia">'''+grid+'''</div><div class="notes">NOTES</div></div></div>
<div class="notes low">NOTES</div>
</div>
</div>
<div class="in figs">
<section class="fig"><span><img src="pics/review.webp" width="750" height="1624" loading="lazy" alt="The app reviewing a game: a queen given up on purpose is marked Brilliant, with the reason in words"></span><h2>Every move explained</h2><p>Paste a game, or fetch your games from chess.com or Lichess. Each move gets a grade and a reason in plain words, and the board shows what was better.</p></section>
<section class="fig"><span><img src="pics/puzzle.webp" width="750" height="1624" loading="lazy" alt="A puzzle in the app: White to move, mate in two"></span><h2>Your mistakes become practice</h2><p>The moves you missed come back as short puzzles, until you find the better one. And there are 890 more, from a first fork to a long attack.</p></section>
<section class="fig"><span><img src="pics/lesson.webp" width="750" height="1624" loading="lazy" alt="A lesson in the app: the move on the board with an arrow, and a note that explains it"></span><h2>Lessons you play on the board</h2><p>Openings, gambits and traps, endgames and tactics. Watch a line with a note on each move, then play it yourself.</p></section>
<section class="fig"><span><img src="pics/play.webp" width="750" height="1624" loading="lazy" alt="A game against the computer in the app"></span><h2>A game when you want one</h2><p>Play the computer at the strength you choose, a friend on the same phone, or a friend online.</p></section>
</div>
</main>
<section class="last"><div class="in"><div><h2>Your first lesson takes two minutes</h2><p>It runs in the browser, on a phone, a tablet or a computer. Put it on your Home Screen and it opens like any other app.</p></div><a class="go" href="../">Open the app</a></div></section>
<footer><div class="in"><nav aria-label="About"><a href="../privacy.html">Privacy</a><a href="../terms.html">Terms</a><a href="../support.html">Support</a><a href="../delete-account.html">Delete account</a></nav><p>© 2026 <span data-app="name">Chess Trainer</span></p></div></footer>
</body>
</html>
'''
notes='<p><b class="br">5. Nxe5, Brilliant.</b> White lets the queen go: if Black takes it, two small pieces give mate.</p><p><b class="bl">5... Bxd1, Blunder.</b> Black takes, and it is mate in two.</p>'
open(W+'look-c.html','w',encoding='utf8').write(html.replace('NOTES',notes))
