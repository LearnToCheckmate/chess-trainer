# cut.py <break name> <old> <new> : a break of the committed chess.jsx, as a unified diff, the tree put back
import sys,subprocess
name,old,new=sys.argv[1:4]
p='chess.jsx'
assert not subprocess.run(['git','diff','--quiet','--',p]).returncode,'chess.jsx has uncommitted changes'
s=open(p,encoding='utf8').read()
c=s.count(old); assert c==1,(c,old[:120])
open(p,'w',encoding='utf8').write(s.replace(old,new))
d=subprocess.run(['git','diff','-U2',p],capture_output=True,text=True).stdout
open('gates/pairs/breaks/'+name+'.diff','w',encoding='utf8').write(d)
subprocess.run(['git','checkout','--',p],check=True)
print(name,len(d))
