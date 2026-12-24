#!/bin/bash
# jids.sh <up|sw|pdu|pds|dsk> <CARD,...> [seconds] : named cards in the light harness, a step gives up after 2.5 s
S=/tmp/claude-0/-home-user-chess-trainer/b6e970b2-dd05-5460-9815-e9766458d6a3/scratchpad; F=$S/b7o/q; cd /home/user/chess-trainer/.claude/worktrees/agent-aaa2cce4f4b197c60
geo=kunal761; case $1 in sw) geo=w761h375;; pdu) geo=w820h1180;; pds) geo=w1180h820;; dsk) geo=w1440h900;; esac
B=$F/w-jids.js; python3 - $S/b7o/q47.js $B <<'P'
import re,sys
s=open(sys.argv[1],encoding='utf8').read(); r=re.findall(r'(\w+)=>\{try\{(?:let|const|var) \w+=localStorage\.getItem\("ct_walkfrom"\)',s); assert len(r)==1,r
v=r[0]; a=v+'=>{try{'; i=s.index('localStorage.getItem("ct_walkfrom")'); i=s.rindex(a,0,i)
s=s[:i]+v+'=>{try{const w_=localStorage.getItem("ct_walkids");if(w_)return w_.split(",").map(k=>'+v+'.find(c=>c.id===k)).filter(Boolean);'+s[i+len(a):]
s=re.sub(r'(\w+)=(\w+)\.max\|\|15e3',r'\1=2500',s); s=re.sub(r'(34\. Rxb5 Ra6) 35\. Nc5 .*? 52\. Nd8 1-0',r'\1 1-0',s); open(sys.argv[2],'w',encoding='utf8').write(s)
P
WG=$1 WGEO=$geo WFROM=0 WN=99 WIDS=$2 WX=${WX:-10} WLIM=${3:-30} WDUMP=1 timeout $(( ${3:-30} + 10 )) bash $F/jw.sh $B $F/out/j-$1.words; rm -f $B
grep -E " ok  | MISS |tap missed|text:|THREW|^end|\"err\"" $F/out/j-$1.words | cut -c1-${W:-420}
