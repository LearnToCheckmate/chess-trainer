#!/usr/bin/env python3
# gates/add-icons.py <sheet> <folder>: ONE MORE SHEET OF HIS CARVED ICONS GOES INTO THE APP. [HM28, batch 18 #557, B53; story US-R448, gate 632]
#   python3 gates/add-icons.py train /path/to/the/six/pictures       copies them into icons/ and writes the program's table and the worker's list; then: node host/build.js accept, a build, gate 632
#   python3 gates/add-icons.py train /path --again                   the sheet was made anew: every picture that is not the same file gets the next number at the end of its name, and the one before goes
# <folder> holds the pictures as they were unpacked, one file each, whose name begins with its place on the sheet: 1-..., 2-... Each must be square, 200 to 480 pixels wide, with clear corners: a tile whose corners are
# round by .235 of its width, or a medal as round as it is wide (the ranks, the badges, the opponents: a 1 behind its color in the table). The order on the sheet is the order of SHEETS.
# The ground, which a place shows until the picture is in, is read out of the picture: the middle value of a band along a tile's edges, or just inside the rim of a medal.
# HIS SMALL SIGNS [HM31, batch 18 #557, B63; story US-R455, gate 639]: ONE MORE SHEET OF THEM IS THE SAME ONE COMMAND, with the sheet's name small:
#   python3 gates/add-icons.py small /path/to/the/pictures           each goes in under its own name, NN-name.webp: the key sm-name in the program's table, the file icons/small-name-1.webp
# Such a picture is a drawing with clear ground around it, 96 to 192 pixels wide, its ink 80 of 100 of its side at least, and has no color of its ground in the table. Which sign in a text it takes the place of is
# read out of table.json beside the pictures ([{"name":"crown","for":"<the sign>"}]): its name goes in front of the stand-in that SIGNS (chess.jsx) has for that sign today, or a new row is written.
import sys,os,re,math,json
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
# the sign a picture stands for, as SIGNS writes it: the character alone, without the mark behind it that asks for its colors. "with ..." in table.json is a word for a reader: the first character counts
def sign_of(w): return (re.sub(r'[\ufe0e\ufe0f]','',w or '').split() or [''])[0]
# a picture for a sign the program does not hold: the bullseye is out of it (gate 632, TC-HM28t). The mountain with a flag stands before a goal by its own name, <Sm n="mountain-flag"/>
NOT_A_SIGN='\U0001f3af'
def small_signs(app,folder,names):
    m=re.search(r'\nconst SIGNS=\{(.*)\};',app); f=os.path.join(folder,'table.json')
    if not m: sys.exit('the table SIGNS in chess.jsx is not as expected')
    if not os.path.exists(f): print('no table.json in the folder: SIGNS is left as it is'); return app
    row=[[k,v.split()] for k,v in re.findall(r"'([^']+)':'([^']*)'",m.group(1))]; at={k:v for k,v in row}
    for r in json.load(open(f,encoding='utf8')):
        c=sign_of(r.get('for'))
        if r['name'] not in names or not c or c[0]=='(' or c.isascii() or c==NOT_A_SIGN or '\u2654'<=c<='\u265f': continue   # a chess piece in a text is a piece, never a sign
        if c not in at: at[c]=[]; row.append([c,at[c]])
        if r['name'] not in at[c]: print('%s  %s, which was: %s'%(c,r['name'],' '.join(at[c]) or 'not in the table')); at[c].insert(0,r['name'])
    return app[:m.start(1)]+','.join("'%s':'%s'"%(k,' '.join(v)) for k,v in row)+app[m.end(1):]
def main():
    a=[x for x in sys.argv[1:] if not x.startswith('--')]
    if len(a)!=2 or a[0] not in list(SHEETS)+['small']: sys.exit('usage: python3 gates/add-icons.py <%s> <folder> [--again]'%'|'.join(list(SHEETS)+['small']))
    sheet,folder=a; small=sheet=='small'; again='--again' in sys.argv
    keys=[('sm-'+w,w) for w in (re.sub(r'^\d+-|\.webp$','',f) for f in sorted((f for f in os.listdir(folder) if re.match(r'\d+-.*\.webp$',f)),key=lambda f:int(f.split('-')[0])))] if small else SHEETS[sheet]
    src=sorted((f for f in os.listdir(folder) if re.match(r'\d+-.*\.webp$',f)),key=lambda f:int(f.split('-')[0]))
    if not src or (not small and [int(f.split('-')[0]) for f in src]!=list(range(1,len(keys)+1))): sys.exit('%s has %d places, and the folder holds: %s'%(sheet,len(keys),', '.join(src) or 'no picture'))
    app=open(ROOT+'/chess.jsx',encoding='utf8').read(); sw=open(ROOT+'/sw.js',encoding='utf8').read()
    m=re.search(r'\nconst CARVED=\{(.*)\};\n',app); w=re.search(r"\nconst ICONS = \[(.*)\]\.map",sw)
    if not m or not w: sys.exit('the table CARVED in chess.jsx, or the list ICONS in sw.js, is not as expected')
    table=re.findall(r"'?([\w-]+)'?:\['([\w-]+)'(?:,'(#[0-9a-f]{6})'(,1)?)?\]",m.group(1)); had={k:(f,g,o) for k,f,g,o in table}   # a small sign has its file alone
    for (key,word),f in zip(keys,src):
        b=open(os.path.join(folder,f),'rb').read(); im=Image.open(os.path.join(folder,f))
        W=im.size[0]
        lo,hi=(96,192) if small else (200,480)
        if im.format!='WEBP' or im.size[1]!=W or not lo<=W<=hi: sys.exit('%s is %s %s, not a square webp of %d to %d'%(f,im.format,im.size,lo,hi))
        al=im.convert('RGBA').getchannel('A'); z=W-1; ring=al.getpixel((W//10,W//10))==0
        ink=al.point(lambda v:255 if v>24 else 0).getbbox() or (0,0,0,0)
        if small and (any(al.getpixel(p) for p in [(0,0),(z,0),(0,z),(z,z)]) or max(ink[2]-ink[0],ink[3]-ink[1])<.8*W): sys.exit(f+': its corners are not clear, or its drawing is smaller than 80 of 100 of its side')
        if not small and (any(al.getpixel(p) for p in [(0,0),(z,0),(0,z),(z,z)]) or min(al.getpixel(p) for p in [(W//2,2),(2,W//2),(z-2,W//2),(W//2,z-2)])<200): sys.exit(f+': its corners are not clear, or it does not reach its edge')
        n=1
        if key in had:
            old=ROOT+'/icons/'+had[key][0]+'.webp'
            if open(old,'rb').read()==b: print('%-12s %-28s is the one that is there'%(key,had[key][0])); continue
            if not again: sys.exit('%s has a picture already (%s): --again puts this one in its place, under the next number'%(key,had[key][0]))
            n=int(had[key][0].rsplit('-',1)[1])+1; os.remove(old)
        name='%s-%s-%d'%(sheet,word,n); os.makedirs(ROOT+'/icons',exist_ok=True); open(ROOT+'/icons/'+name+'.webp','wb').write(b)
        g='' if small else ground(im,ring); had[key]=(name,g,',1' if ring and not small else ''); print('%-14s %-28s %d %s %5d bytes   from %s'%(key,name,W,'a small sign' if small else ('round  ground ' if ring else 'tile   ground ')+g,len(b),f))
    order=[k for s in SHEETS for k,_ in SHEETS[s] if k in had]+[k for k in had if not any(k==q for s in SHEETS for q,_ in SHEETS[s])]
    q=lambda k:k if re.match(r'^[a-z][a-z0-9]*$',k) else "'%s'"%k
    app=app[:m.start(1)]+','.join("%s:['%s'%s]"%(q(k),had[k][0],(",'%s'%s"%(had[k][1],had[k][2])) if had[k][1] else '') for k in order)+app[m.end(1):]
    if small: app=small_signs(app,folder,[w for _,w in keys])
    sw=sw[:w.start(1)]+', '.join("'%s'"%had[k][0] for k in order)+sw[w.end(1):]
    open(ROOT+'/chess.jsx','w',encoding='utf8').write(app); open(ROOT+'/sw.js','w',encoding='utf8').write(sw)
    print('%d pictures in the table and on the worker\'s list. Now: node host/build.js accept (with --app <bundle> for a trial), gates/build.sh, gate %s'%(len(order),'639' if small else '632'))
main()
