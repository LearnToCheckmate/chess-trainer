# next-o9.py: MOV-4's game: rule 3 no longer calls 23.Reb1 of gate 540's game a Brilliant (that gate asks for rule 2), so the step plays the Opera Game with 16.Qb7 where 16.Qb8+ was mate in two (mkmiss2.js)
import json,re,sys
F='/tmp/claude-0/-home-user-chess-trainer/b6e970b2-dd05-5460-9815-e9766458d6a3/scratchpad/b7o/q/'
M=json.load(open(F+'missb2.json'))
s=' '.join(M['sans'])+'|sf18c|'+M['fen']; h=5381
for ch in s: h=((h<<5)+h+ord(ch))&0xffffffff
d='0123456789abcdefghijklmnopqrstuvwxyz'; x=h; b36=''
while x: b36=d[x%36]+b36; x//=36
key='g%s-%d'%(b36,len(M['sans']))
js=lambda v: re.sub(r'"([a-zA-Z_][a-zA-Z0-9_]*)":',r'\1:',json.dumps(v,ensure_ascii=False,separators=(',',':')))
line='  missb:'+js({'pgn':M['pgn'],'key':key,'en':M['en']})
r=open(F+'rev.jsx',encoding='utf8').read(); a=r.index('  missb:{'); b=r.find('\n',a); tail=r[a:b if b>=0 else len(r)]
end='};' if tail.rstrip().endswith('}}};') or tail.rstrip().endswith('}};') and b<0 else ('};' if tail.rstrip().endswith('};') else (',' if tail.rstrip().endswith(',') else ''))
r=r[:a]+line+end+(r[b:] if b>=0 else ''); open(F+'rev.jsx','w',encoding='utf8').write(r)
g=open(F+'gal3.jsx',encoding='utf8').read(); o="await A.clip('missb',2);"; assert g.count(o)==1; open(F+'gal3.jsx','w',encoding='utf8').write(g.replace(o,"await A.clip('missb',5);")); print(key,len(line),repr(tail[-6:]),repr(end))
