#!/bin/bash
# rids.sh <up|sw|pdu|pds|dsk> <CARD,CARD,...> [seconds] [geo] : the named cards of a recording in the real browser, one after the other, their pictures kept (the bundle's own picker is told the names; a trial copy only)
S=/tmp/claude-0/-home-user-chess-trainer/b6e970b2-dd05-5460-9815-e9766458d6a3/scratchpad; F=$S/b7o/q; cd /home/user/chess-trainer/.claude/worktrees/agent-aaa2cce4f4b197c60
[ "$2" = RDY,TRB ] && set -- "$1" RDY,MIS,TRB "${@:3}"   # queued before the drill's card had to be read behind the review
exec 9>$F/walk.lock; flock -n 9 || { echo 'another walk of mine is running'; exit 75; }   # one walk at a time: rq.sh asks again
geo=kunal761; case $1 in sw) geo=w761h375;; pdu) geo=w820h1180;; pds) geo=w1180h820;; dsk) geo=w1440h900;; esac; geo=${4:-$geo}
O=$F/shots/$1-$geo; mkdir -p $O; B=$F/w-ids-$1.js; T=$(echo $2 | tr , -)
python3 - $S/b7o/q47.js $B <<'P'
import re,sys
s=open(sys.argv[1],encoding='utf8').read(); r=re.findall(r'(\w+)=>\{try\{(?:let|const|var) \w+=localStorage\.getItem\("ct_walkfrom"\)',s); assert len(r)==1,r
import os
if os.environ.get('WSHORT'):   # the long review's game cut at move 15: a walk alone need not wait two minutes for 104 positions
    s,k=re.subn(r'(15\. Nxg6 hxg6) 16\. f4 .*? 52\. Ka3 1-0',r'\1 1-0',s); assert k==1,k
v=r[0]; a=v+'=>{try{'; i=s.index('localStorage.getItem("ct_walkfrom")'); i=s.rindex(a,0,i)
s=s[:i]+v+'=>{try{const w_=localStorage.getItem("ct_walkids");if(w_)return w_.split(",").map(k=>'+v+'.find(c=>c.id===k)).filter(Boolean);'+s[i+len(a):]; open(sys.argv[2],'w',encoding='utf8').write(s)
P
CT_APP=$B WG=$1 WGEO=$geo WFROM=0 WN=99 WIDS=$2 WX=${WX:-6} WLIM=${3:-90} WDUMP=1 WSHOT=$O timeout $(( ${3:-90} + 12 )) node $F/p/walk.js > $F/out/r-$1-$geo-$T.txt 2>&1; rm -f $B
grep -E " ok  | MISS |tap missed|cts:|text:|THREW|^end|\"err\"|HIS STORE" $F/out/r-$1-$geo-$T.txt | cut -c1-${W:-520}
