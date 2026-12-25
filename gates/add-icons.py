#!/usr/bin/env python3
# gates/add-icons.py <sheet> <folder>: ONE MORE SHEET OF HIS CARVED ICONS GOES INTO THE APP. [HM28, batch 18 #557, B53; story US-R448, gate 632]
#   python3 gates/add-icons.py train /path/to/the/six/pictures       copies them into icons/ and writes the program's table and the worker's list; then: node host/build.js accept, a build, gate 632
#   python3 gates/add-icons.py train /path --again                   the sheet was made anew: every picture that is not the same file gets the next number at the end of its name, and the one before goes
# <folder> holds the pictures as they were unpacked, one file each, whose name begins with its place on the sheet: 1-..., 2-... Each must be square, 200 to 480 pixels wide, with clear corners: a tile whose corners are
# round by .235 of its width, or a medal as round as it is wide (the ranks, the badges, the opponents: a 1 behind its color in the table). The order on the sheet is the order of SHEETS.
# The ground, which a place shows until the picture is in, is read out of the picture: the middle value of a band along a tile's edges, or just inside the rim of a medal.
import sys,os,re,math
from PIL import Image
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# the key a place asks for in chess.jsx (Carved, CarvedTile), and the word in the file's name
SHEETS={
 'home':[('discover','discover'),('puzzles','puzzles'),('review','review'),('play','play'),('coach','coach'),('streak','streak')],
 'learn':[('openings','openings'),('gambits','gambits'),('endgames','endgames'),('tactics','tactics'),('first','first-steps'),('notation','notation')],
 'learn2':[('great','great-games'),('yours','your-openings')],
 'train':[('mistakes','mistakes'),('brilliant','brilliant'),('spots','trouble-spots'),('twice','look-twice'),('head','in-your-head'),('three','three-minutes'),('week','your-week'),('opponent','one-opponent')],
 'ranks':[('rank%d'%i,n) for i,n in enumerate(['novice','apprentice','student','adept','skilled','expert','master','grandmaster'])],
 'badges':[('badge-'+k,n) for k,n in [('pz1','first-solve'),('pz25','sharp-eye'),('pz100','tactician'),('streak10','on-a-roll'),('day3','habit-forming'),('op1','student'),('op5','theorist'),('rv1','self-aware'),('rv10','analyst'),('br1','brilliant')]],
 'bots':[('bot-'+k,k) for k in ['pip','rosa','milo','astrid','viktor','computer']],
 # the second cuts of 432 pixels (their key ends with -l), for the places that draw more than 288: the four doors of Home and the four large cards of Discover
 'home-large':[(k+'-l',k) for k in ['discover','puzzles','review','play']],
 'learn-large':[(k+'-l',k) for k in ['openings','gambits','endgames','tactics']],
 'coach':[('coach-'+k,k) for k in ['elephant','professor','teacher','trainer','owl']]+[('nophoto','no-photo')],
 'newgame':[('game-'+k,n) for k,n in [('online','online'),('computer','computer'),('human','pass-and-play'),('friends','friends'),('nearby','nearby'),('tourney','tournaments')]],
}
def ground(im,ring):
    s=im.convert('RGBA').resize((48,48),Image.BOX)
    at=[(24+19*math.cos(math.pi*(i+.5)/8),24+19*math.sin(math.pi*(i+.5)/8)) for i in range(16)] if ring else [(4,10),(4,16),(4,24),(3,32),(43,10),(43,16),(44,24),(44,32),(10,3),(16,3),(24,2),(32,3),(38,3)]
    P=[s.getpixel((int(x),int(y)))[:3] for x,y in at]
    return '#%02x%02x%02x'%tuple(sorted(p[i] for p in P)[len(P)//2] for i in range(3))
def main():
    a=[x for x in sys.argv[1:] if not x.startswith('--')]
    if len(a)!=2 or a[0] not in SHEETS: sys.exit('usage: python3 gates/add-icons.py <%s> <folder> [--again]'%'|'.join(SHEETS))
    sheet,folder=a; keys=SHEETS[sheet]; again='--again' in sys.argv
    src=sorted((f for f in os.listdir(folder) if re.match(r'\d+-.*\.webp$',f)),key=lambda f:int(f.split('-')[0]))
    if [int(f.split('-')[0]) for f in src]!=list(range(1,len(keys)+1)): sys.exit('%s has %d places, and the folder holds: %s'%(sheet,len(keys),', '.join(src) or 'no picture'))
    app=open(ROOT+'/chess.jsx',encoding='utf8').read(); sw=open(ROOT+'/sw.js',encoding='utf8').read()
    m=re.search(r'\nconst CARVED=\{(.*)\};\n',app); w=re.search(r"\nconst ICONS = \[(.*)\]\.map",sw)
    if not m or not w: sys.exit('the table CARVED in chess.jsx, or the list ICONS in sw.js, is not as expected')
    table=re.findall(r"'?([\w-]+)'?:\['([\w-]+)','(#[0-9a-f]{6})'(,1)?\]",m.group(1)); had={k:(f,g,o) for k,f,g,o in table}
    for (key,word),f in zip(keys,src):
        b=open(os.path.join(folder,f),'rb').read(); im=Image.open(os.path.join(folder,f))
        W=im.size[0]
        if im.format!='WEBP' or im.size[1]!=W or not 200<=W<=480: sys.exit('%s is %s %s, not a square webp of 200 to 480'%(f,im.format,im.size))
        al=im.convert('RGBA').getchannel('A'); z=W-1; ring=al.getpixel((W//10,W//10))==0
        if any(al.getpixel(p) for p in [(0,0),(z,0),(0,z),(z,z)]) or min(al.getpixel(p) for p in [(W//2,2),(2,W//2),(z-2,W//2),(W//2,z-2)])<200: sys.exit(f+': its corners are not clear, or it does not reach its edge')
        n=1
        if key in had:
            old=ROOT+'/icons/'+had[key][0]+'.webp'
            if open(old,'rb').read()==b: print('%-12s %-28s is the one that is there'%(key,had[key][0])); continue
            if not again: sys.exit('%s has a picture already (%s): --again puts this one in its place, under the next number'%(key,had[key][0]))
            n=int(had[key][0].rsplit('-',1)[1])+1; os.remove(old)
        name='%s-%s-%d'%(sheet,word,n); os.makedirs(ROOT+'/icons',exist_ok=True); open(ROOT+'/icons/'+name+'.webp','wb').write(b)
        g=ground(im,ring); had[key]=(name,g,',1' if ring else ''); print('%-14s %-28s %d %s ground %s  %5d bytes   from %s'%(key,name,W,'round ' if ring else 'tile  ',g,len(b),f))
    order=[k for s in SHEETS for k,_ in SHEETS[s] if k in had]+[k for k in had if not any(k==q for s in SHEETS for q,_ in SHEETS[s])]
    q=lambda k:k if re.match(r'^[a-z][a-z0-9]*$',k) else "'%s'"%k
    app=app[:m.start(1)]+','.join("%s:['%s','%s'%s]"%(q(k),had[k][0],had[k][1],had[k][2]) for k in order)+app[m.end(1):]
    sw=sw[:w.start(1)]+', '.join("'%s'"%had[k][0] for k in order)+sw[w.end(1):]
    open(ROOT+'/chess.jsx','w',encoding='utf8').write(app); open(ROOT+'/sw.js','w',encoding='utf8').write(sw)
    print('%d pictures in the table and on the worker\'s list. Now: node host/build.js accept (with --app <bundle> for a trial), gates/build.sh, gate 632'%len(order))
main()
