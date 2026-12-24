# the picture for Kunal: python3 ly36sheet.py out.png "heading|line|file" ...   (1624 wide, two points a pixel)
import sys
from PIL import Image,ImageDraw,ImageFont
D='/tmp/claude-0/-home-user-chess-trainer/b6e970b2-dd05-5460-9815-e9766458d6a3/scratchpad/f-b7q/ly36/'
B=ImageFont.truetype('/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf',58); R=ImageFont.truetype('/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf',40)
W=1624; P=28; rows=[]; H=0
def wrap(d,t,f,w):
    out=[];cur=''
    for x in t.split():
        n=(cur+' '+x).strip()
        if d.textlength(n,font=f)<=w: cur=n
        else: out.append(cur); cur=x
    return out+[cur]
tmp=ImageDraw.Draw(Image.new('RGB',(10,10)))
for a in sys.argv[2:]:
    h,l,f=a.split('|'); im=Image.open(D+f).convert('RGB') if f else None
    if im and im.width!=W: im=im.resize((W,round(im.height*W/im.width)),Image.LANCZOS)
    hl=wrap(tmp,h,B,W-2*P) if h else []; ll=wrap(tmp,l,R,W-2*P) if l else []
    t=(34 if (h or l) else 0)+len(hl)*68+len(ll)*50+(20 if (h or l) else 14)
    rows.append((hl,ll,im,t)); H+=t+(im.height+4 if im else 0)
o=Image.new('RGB',(W,H+20),(245,243,238)); d=ImageDraw.Draw(o); y=0
for hl,ll,im,t in rows:
    q=y+(34 if (hl or ll) else 0)
    for x in hl: d.text((P,q),x,font=B,fill=(20,24,32)); q+=68
    for x in ll: d.text((P,q),x,font=R,fill=(60,66,80)); q+=50
    y+=t
    if im: d.rectangle((0,y,W,y+im.height+3),fill=(20,24,32)); o.paste(im,(0,y+2)); y+=im.height+4
o.save(sys.argv[1]); print(o.size)
