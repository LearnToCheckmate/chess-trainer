# sheet.py <rec> <geo> <out> <STEP ...> : these steps' pictures side by side, whole height, for one look
import sys
from PIL import Image
S='/tmp/claude-0/-home-user-chess-trainer/b6e970b2-dd05-5460-9815-e9766458d6a3/scratchpad/b7o/q/shots/'
rec,geo,out=sys.argv[1:4]; ids=sys.argv[4:]
im=[Image.open('%s%s-%s/%s-%s-%s.png'%(S,rec,geo,rec,geo,i)).convert('RGB') for i in ids]
w=max(x.width for x in im); h=max(x.height for x in im); cols=6 if h>w else 2
rows=(len(im)+cols-1)//cols; W=Image.new('RGB',(min(len(im),cols)*(w+10)-10,rows*(h+10)-10),(255,255,255))
for k,x in enumerate(im): W.paste(x,((k%cols)*(w+10),(k//cols)*(h+10)))
W.save(S+out+'.png'); print(S+out+'.png',W.size)
