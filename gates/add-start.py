#!/usr/bin/env python3
# gates/add-start.py [quality]: THE PICTURES OF THE SCENE AT THE START ON HOME, AS THE APP LOADS THEM. [HM30, batch 18 #557, B62; story US-R453, gate 637]
#   python3 gates/add-start.py       gates/fixtures/start-scene (his 26 drawings of the elephant and the pawn, as he saw them) -> icons/start-elephant-<n>.webp, one sheet of 25 and the pawn, and
#                                    icons/start-stands-<n>.webp, the last drawing as it is. A file that changes gets the next number, in chess.jsx (CARVED) and sw.js (ICONS) too, and the one before goes. Then:
#                                    node host/build.js accept, a build, gate 637 (which holds the scene drawn from the sheet against the scene drawn from his drawings)
# THE SHEET: cells of 336 by 256, five in a row, in the order of NAMES; each is the part of its drawing from 32, 16 on, and no ink lies outside it. The trunk's drawing holds little, so the pawn stands in its cell
# too. chess.jsx reads them out by the same numbers (START_PARTS, START_VIEWS). The cuts are whole blocks of 16, so the packer meets the very blocks the drawings were packed in, and hardly changes them.
import sys,os,re,io
import numpy as np
from PIL import Image
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); SRC=ROOT+'/gates/fixtures/start-scene/'
NAMES='0-1-0 0-1-2 0-1-4 0-1-6 1-2-0 1-2-2 1-2-4 1-2-6 2-3-0 2-3-2 2-3-4 2-3-6 3-0-0 3-0-2 3-0-4 3-0-6 3-5-1 3-5-2 3-5-6 3-5-8 5-6-7 5-6-8 7-9-4 trumpet-base trumpet-trunk'.split()
CW,CH,OX,OY,PAWN=336,256,32,16,(1536,1088)
def sheet():
    s=Image.new('RGBA',(CW*5,CH*5),(0,0,0,0)); at={}
    for i,n in enumerate(NAMES):
        im=Image.open(SRC+n+'.webp').convert('RGBA'); x0,y0,x1,y1=im.getchannel('A').getbbox(); w=170 if n=='trumpet-trunk' else CW
        if x0<OX or y0<OY or x1>OX+w or y1>OY+CH: sys.exit('%s has ink outside its cell: %s'%(n,(x0,y0,x1,y1)))
        s.paste(im.crop((OX,OY,OX+w,OY+CH)),(i%5*CW,i//5*CH)); at[n]=(i%5*CW,i//5*CH,w,CH)
    p=Image.open(SRC+'pawn.webp').convert('RGBA'); s.paste(p,PAWN); at['pawn']=(*PAWN,*p.size); return s,at
def lost(a,b,at):   # what the packing cost each drawing, in decibels, over its ink
    f=lambda im:(lambda v:np.concatenate([v[...,:3]*v[...,3:]/255,v[...,3:]],-1))(np.array(im.convert('RGBA')).astype(float)); a,b=f(a),f(b); out=[]
    for n,(x,y,w,h) in at.items(): p,q=a[y:y+h,x:x+w],b[y:y+h,x:x+w]; d=((p-q)**2)[p[...,3]>0][:,:3].mean(); out.append((99. if d==0 else 10*np.log10(65025/d),n))
    return sorted(out)
def put(word,b):
    app=open(ROOT+'/chess.jsx',encoding='utf8').read(); sw=open(ROOT+'/sw.js',encoding='utf8').read(); m=re.search(r"'(start-%s-(\d+))'"%word,app)
    if not m or "'"+m[1]+"'" not in sw: sys.exit('start-%s is not in CARVED (chess.jsx), or not in ICONS (sw.js)'%word)
    old=ROOT+'/icons/'+m[1]+'.webp'; name=m[1]
    if os.path.exists(old):
        if open(old,'rb').read()==b: print('%-20s is the one that is there'%name); return
        name='start-%s-%d'%(word,int(m[2])+1); os.remove(old)
        for p,t in (('chess.jsx',app),('sw.js',sw)): open(ROOT+'/'+p,'w',encoding='utf8').write(t.replace("'"+m[1]+"'","'"+name+"'"))
    open(ROOT+'/icons/'+name+'.webp','wb').write(b); print('%-20s %d bytes'%(name,len(b)))
if __name__=='__main__':
    q=int(sys.argv[1]) if len(sys.argv)>1 else 80
    s,at=sheet(); o=io.BytesIO(); s.save(o,'WEBP',quality=q,method=6,alpha_quality=100); b=o.getvalue(); L=lost(s,Image.open(io.BytesIO(b)),at)
    print('quality %d: %d bytes (his 26 files %d); lost least %s, most %s'%(q,len(b),sum(os.path.getsize(SRC+n+'.webp') for n in NAMES+['pawn']),'%.1f dB in %s'%L[-1],'%.1f dB in %s'%L[0]))
    put('elephant',b); put('stands',open(SRC+'7-9-8.webp','rb').read())
