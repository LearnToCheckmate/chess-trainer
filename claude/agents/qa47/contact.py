# contact.py <dir> <out-prefix> [cols] [scale] : the walk's pictures in sheets, in the order the steps were played, each under its step's name
import sys,os,glob
from PIL import Image,ImageDraw,ImageFont
d,out=sys.argv[1],sys.argv[2]; cols=int(sys.argv[3]) if len(sys.argv)>3 else 6; sc=float(sys.argv[4]) if len(sys.argv)>4 else 0.5
fs=sorted(glob.glob(d+'/*.png'),key=os.path.getmtime)
if not fs: sys.exit('no pictures in '+d)
f=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',15)
im0=Image.open(fs[0]); w=int(im0.width*sc); h=int(im0.height*sc); per=cols*(3 if h>w else 4)
for k in range(0,len(fs),per):
    part=fs[k:k+per]; rows=(len(part)+cols-1)//cols
    s=Image.new('RGB',(cols*(w+6),rows*(h+26)),(70,70,70)); dr=ImageDraw.Draw(s)
    for i,p in enumerate(part):
        x=(i%cols)*(w+6); y=(i//cols)*(h+26); s.paste(Image.open(p).convert('RGB').resize((w,h),Image.LANCZOS),(x,y+22)); dr.text((x+4,y+3),os.path.basename(p).split('-')[-2]+'-'+os.path.basename(p).split('-')[-1][:-4],font=f,fill=(255,255,120))
    o='%s-%d.png'%(out,k//per+1); s.save(o); print(o,s.size,len(part))
