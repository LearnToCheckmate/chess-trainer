# switch.py <before.jsx> <out.jsx> : one source that can be drawn with the old or the new sizes: each changed value becomes (window.__ls?new:old). For measuring only.
import json,os,re,sys
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));import scale
src=open(sys.argv[1],encoding='utf-8').read();rows=scale.load();now=scale.sites(src);res,used=scale.pair(rows,now)
SP=json.load(open(scale.SPACING,encoding='utf-8'))
tok=re.compile(r"([A-Za-z]+):('[^']*'|[\d.]+)")
# the spacing first, on the file with the old sizes: put the old sizes back into find and put, then every value that differs becomes a switch
ed=[]
for u_i,(r,j) in enumerate(zip(rows,res)):
    if r['new'] in '=?':continue
    ed.append((now[j]['s'],now[j]['e'],r['new'],r['x'],r['id']))
new=src
for s,e,n,o,i in sorted(ed,key=lambda t:-t[0]):new=new[:s]+'(window.__ls?('+n+'):('+o+'))/*'+i+'*/'+new[e:]
strip=lambda c:re.sub(r'\s*/\*.*?\*/','',c,flags=re.S)
done=0
for sp in SP:
    f,p=sp['find'],strip(sp['put'])
    a,b=tok.findall(f),tok.findall(p)
    extra=[x for x in b if x[0] not in [y[0] for y in a]];b=[x for x in b if x not in extra]
    assert [x[0] for x in a]==[x[0] for x in b],(sp['id'],a,b)
    # find the place: the text with any fontSize value
    pat=re.escape(f);pat=re.sub(r"fontSize:(?:'[^']*'|\\?'[^']*\\?'|[\d.\\]+)",'\0',pat)
    pat=re.sub(r"fontSize:(?:'(?:[^'])*'|[\d.\\]+)",'\0',pat).replace('\0',r"fontSize:(?:\(window\.__ls\?\((?:'[^']*'|[\d.]+)\):\((?:'[^']*'|[\d.]+)\)\)/\*F\d+\*/|'[^']*'|[\d.]+)")
    ms=list(re.finditer(pat,new));assert len(ms)==1,(sp['id'],len(ms),pat[:200])
    t=ms[0].group(0)
    for (k,x),(k2,y) in zip(a,b):
        if x!=y:
            assert t.count(k+':'+x)==1,(sp['id'],k,x,t.count(k+':'+x));t=t.replace(k+':'+x,k+':(window.__ls?'+y+':'+x+')');done+=1
    for k,y in extra:t=re.sub(r',color:',','+k+':(window.__ls?'+y+':"normal"),color:',t,count=1);done+=1
    new=new[:ms[0].start()]+t+new[ms[0].end():]
open(sys.argv[2],'w',encoding='utf-8').write(new);print(len(ed),'sizes and',done,'spacing values switch')
