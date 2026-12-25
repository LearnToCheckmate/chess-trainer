#!/usr/bin/env python3
# gates/carved-sets.py <folder>: HIS FOUR CARVED SETS GO INTO THE APP AS FILES. [HM29, batch 18 #557, B57; story US-R451, gate 635]
#   python3 gates/carved-sets.py /path/to/art       copies his pictures into sets/ byte for byte and makes the small pictures of the four chips (one file). Then: node host/build.js accept, a build, gate 635
# <folder> holds pieces-fort, pieces-court, pieces-wood, pieces-marble (wk.webp to bp.webp, 288 by 288 on clear ground) and boards/green, slate, walnut, wine.webp (1280 by 1280, a light square top left).
# A PICTURE THAT CHANGES IS A NEW FILE: raise the set's number in chess.jsx first (CSETS, v; CSET_CHIPS for the chips), this reads it there; the files of the number before are taken away.
import sys,os,re,io
from PIL import Image
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BOARD={'fort':'green','court':'slate','wood':'walnut','marble':'wine'}
MEN=[c+t for c in 'wb' for t in 'kqrbnp']
def main():
    if len(sys.argv)!=2: sys.exit('usage: python3 gates/carved-sets.py <folder>')
    src=sys.argv[1]; app=open(ROOT+'/chess.jsx',encoding='utf8').read(); out=ROOT+'/sets'; os.makedirs(out,exist_ok=True)
    m=re.search(r'\nconst CSETS=\{(.*)\};\n',app); chips=re.search(r"\nconst CSET_CHIPS='\./sets/([\w-]+\.webp)'",app)
    sets=re.findall(r"(\w+):\{name:'[^']*',v:(\d+)",m.group(1)) if m else []
    if [k for k,_ in sets]!=list(BOARD) or not chips: sys.exit('the table CSETS, or CSET_CHIPS, in chess.jsx is not as expected')
    want={}
    for k,v in sets:
        for f,path,size in [(n,'pieces-%s/%s.webp'%(k,n),288) for n in MEN]+[('board','boards/%s.webp'%BOARD[k],1280)]:
            b=open(os.path.join(src,path),'rb').read(); im=Image.open(io.BytesIO(b))
            if im.format!='WEBP' or im.size!=(size,size): sys.exit('%s is %s %s, not a webp of %d by %d'%(path,im.format,im.size,size,size))
            want['%s-%s-%s.webp'%(k,f,v)]=b
    # the chips: two by two of the board's squares, his white knight over all four, 96 by 96 each (a sign of 32 points at three dots a point)
    strip=Image.new('RGB',(96*len(sets),96))
    for i,(k,_) in enumerate(sets):
        strip.paste(Image.open(os.path.join(src,'boards/%s.webp'%BOARD[k])).convert('RGB').crop((0,0,320,320)).resize((96,96),Image.LANCZOS),(96*i,0))
        kn=Image.open(os.path.join(src,'pieces-%s/wn.webp'%k)).convert('RGBA').resize((92,92),Image.LANCZOS); strip.paste(kn,(96*i+2,2),kn)
    b=io.BytesIO(); strip.save(b,'WEBP',quality=90,method=6); want[chips.group(1)]=b.getvalue()
    for f in os.listdir(out):
        if f.endswith('.webp') and f not in want: os.remove(os.path.join(out,f)); print('taken away: '+f)
    for f,b in want.items(): open(os.path.join(out,f),'wb').write(b)
    print('%d files, %d KB; the chips %d bytes'%(len(want),round(sum(map(len,want.values()))/1024),len(want[chips.group(1)])))
main()
