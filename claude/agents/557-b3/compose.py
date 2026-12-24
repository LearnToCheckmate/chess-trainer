# one picture a look: the computer's first screen and the phone's side by side, and under them the whole page of both, for reading on a phone (WB2's question)
import sys
from PIL import Image,ImageDraw,ImageFont
D='/tmp/claude-0/-home-user-chess-trainer/b6e970b2-dd05-5460-9815-e9766458d6a3/scratchpad/b3wb/looks/'
O='/home/user/chess-trainer/.claude/worktrees/agent-acea97fecb5cb5c5d/claude/agents/shots/'
F='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
names={'a':'A. At night','b':'B. The board','c':'C. The score sheet'}
def fit(p,w):
    im=Image.open(p).convert('RGB');return im.resize((w,round(im.height*w/im.width)),Image.LANCZOS)
def rounded(im,r):
    m=Image.new('L',im.size,0);ImageDraw.Draw(m).rounded_rectangle([0,0,im.width-1,im.height-1],r,fill=255);return m
for k in sys.argv[1:] or 'abc':
    W=1500;pad=36;pw=330;cw=W-pad*3-pw
    c=fit(D+k+'-computer-first.png',cw);p=fit(D+k+'-phone-first.png',pw);h=max(c.height,p.height)
    top=96;im=Image.new('RGB',(W,top+h+pad),'#c9ced4');d=ImageDraw.Draw(im);d.text((pad,28),names[k],font=ImageFont.truetype(F,40),fill='#14181d')
    y=top+(h-c.height)//2;d.rounded_rectangle([pad-6,y-6,pad+cw+5,y+c.height+5],14,fill='#14181d');im.paste(c,(pad,y),rounded(c,8))
    y=top+(h-p.height)//2;x=pad*2+cw;d.rounded_rectangle([x-8,y-8,x+pw+7,y+p.height+7],42,fill='#14181d');im.paste(p,(x,y),rounded(p,34))
    im.save(O+'557-wb2-look-'+k+'.png',optimize=True);print(k,im.size)
    # the whole page: computer left, phone right
    c=fit(D+k+'-computer-whole.png',760);p=fit(D+k+'-phone-whole.png',300);H=max(c.height,p.height);im=Image.new('RGB',(760+300+pad*3,H+pad*2),'#c9ced4');im.paste(c,(pad,pad));im.paste(p,(pad*2+760,pad));im.save(O+'557-wb2-look-'+k+'-whole-page.png',optimize=True);print(k,'whole',im.size)
