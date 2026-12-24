# seg.py <break ...> : what each break changes, old (HEAD) against new (tree), in short
import sys,subprocess
def segs(t):
    L=t.split('\n'); m=[l[1:] for l in L if l.startswith('-') and not l.startswith('---')]; p=[l[1:] for l in L if l.startswith('+') and not l.startswith('+++')]; o=[]
    for a,b in zip(m,p):
        i=0
        while i<min(len(a),len(b)) and a[i]==b[i]: i+=1
        j=0
        while j<min(len(a),len(b))-i and a[-1-j]==b[-1-j]: j+=1
        o.append((a[i:len(a)-j][:140],b[i:len(b)-j][:140]))
    return o,len(m)-len(p)
for n in sys.argv[1:]:
    f='gates/pairs/breaks/'+n+'.diff'; a=segs(subprocess.run(['git','show','HEAD:'+f],capture_output=True,text=True).stdout); b=segs(open(f,encoding='utf8').read())
    print(n,'SAME' if a==b else 'DIFFERS'); 
    if a!=b: print('   was',a); print('   now',b)
