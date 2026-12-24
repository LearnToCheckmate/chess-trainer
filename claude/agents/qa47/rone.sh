#!/bin/bash
# rone.sh <up|sw|pdu|pds|dsk> <card id> [seconds] [geo] : one card of a recording in the real browser, its pictures kept, a short piece
S=/tmp/claude-0/-home-user-chess-trainer/b6e970b2-dd05-5460-9815-e9766458d6a3/scratchpad; F=$S/b7o/q; cd /home/user/chess-trainer/.claude/worktrees/agent-aaa2cce4f4b197c60
geo=kunal761; case $1 in sw) geo=w761h375;; pdu) geo=w820h1180;; pds) geo=w1180h820;; dsk) geo=w1440h900;; esac; geo=${4:-$geo}
i=$(node -e "
const fs=require('fs'),vm=require('vm');const s=fs.readFileSync('chess.jsx','utf8');const a=s.indexOf('const GAL_CARDS=['),b=s.indexOf('\n];',a);const c={galTall:()=>true,galPad:()=>false,GAL_OPERA:'',GAL_LONG:'',GAL_RUY:''};vm.createContext(c);vm.runInContext(s.slice(a,b+3).replace('const GAL_CARDS','var C'),c);const g='$1',no=['WAI','RDY','SWP','GIP'];const G=(k)=>c.C.filter(x=>x.g===k);const L=g==='up'?G('up'):g==='sw'?G('sw'):g==='pdu'?G('pd').concat(G('up')):g==='pds'?G('wd').concat(G('sw')):G('wd').concat(G('up')).filter(x=>!no.includes(x.id));console.log(L.findIndex(x=>x.id==='$2'));")
[ "$i" -ge 0 ] 2>/dev/null || { echo "no card $2 in $1"; exit 1; }
O=$F/shots/$1-$geo; mkdir -p $O; B=$F/w-r$1$2.js; cp ${WB:-$S/b7o/q47.js} $B
CT_APP=$B WG=$1 WGEO=$geo WFROM=$i WN=1 WX=${WX:-6} WLIM=${3:-25} WDUMP=1 WSHOT=$O timeout $(( ${3:-25} + 12 )) node $F/p/walk.js > $F/out/r-$1-$geo-$2.txt 2>&1; rm -f $B
grep -E " ok  | MISS |tap missed|cts:|text:|THREW|^end|\"err\"|HIS STORE" $F/out/r-$1-$geo-$2.txt | cut -c1-${W:-520}
