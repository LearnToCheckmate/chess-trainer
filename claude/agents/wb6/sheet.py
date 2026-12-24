# sheet.py <out.png> <columns> <cell width> "label=path" ...: a sheet of pictures, each with its name over it, readable on a phone
import sys
from PIL import Image,ImageDraw,ImageFont
out,cols,cw=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);items=[a.split('=',1) for a in sys.argv[4:]]
try:font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',max(16,cw//16))
except Exception:font=ImageFont.load_default()
lab=max(16,cw//16)+16;pad=18;cells=[]
for n,p in items:
    im=Image.open(p).convert('RGB');h=round(im.height*cw/im.width);cells.append((n,im.resize((cw,h),Image.LANCZOS)))
rows=[cells[i:i+cols] for i in range(0,len(cells),cols)];hs=[max(c[1].height for c in r)+lab for r in rows]
W=pad+cols*(cw+pad);H=pad+sum(h+pad for h in hs);sheet=Image.new('RGB',(W,H),(238,240,244));d=ImageDraw.Draw(sheet);y=pad
for r,h in zip(rows,hs):
    x=pad
    for n,im in r:
        d.text((x+2,y),n,fill=(20,22,28),font=font);sheet.paste(im,(x,y+lab));d.rectangle([x-1,y+lab-1,x+im.width,y+lab+im.height],outline=(150,155,165));x+=cw+pad
    y+=h+pad
sheet.save(out,optimize=True);print(out,sheet.size)
