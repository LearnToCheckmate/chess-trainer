#!/bin/bash
# B5's next short turn, two streams, on the newest build (wb6-8). One: Home on his phone held sideways with its real edges, before and after; gate 26's readings of Home; gate 475's list of
# small controls on two of its board screens. Two: Home at every size that matters, with the pictures kept at 68; then the board screens that changed, on the twelve Android pages.
W=/home/user/chess-trainer/.claude/worktrees/agent-a049d9ea570b99802; F=/tmp/claude-0/-home-user-chess-trainer/b6e970b2-dd05-5460-9815-e9766458d6a3/scratchpad/f-b5n; t0=$(date +%s); el(){ echo $(( $(date +%s)-t0 )); }
N=$F/wb6-9.js; mkdir -p $F/wb6/s329b $F/wb6/s329a $F/wb6/w5 $F/wb6/home3
one(){ CT_APP=$F/wb6-b.js CT_SHOTS=$F/wb6/s329b CT_G329_GEOS=w812h375 node $W/gates/regress/329-home-sideways-one-screen.js > $F/look2-329b.txt 2>&1; echo "329 before done $(el) s"
 CT_APP=$N CT_SHOTS=$F/wb6/s329a CT_G329_GEOS=w812h375,w667h375 node $W/gates/regress/329-home-sideways-one-screen.js > $F/look2-329a.txt 2>&1; echo "329 after done $(el) s"
 AFTER=1 NEW=wb6-9.js node $F/inv-home.js > $F/look2-inv.txt 2>&1; echo "inv done $(el) s"
 CT_APP=$N CT_G475_BLOCKS=coach,review,lesson CT_G475_GEOS=se,w812h375 node $W/gates/regress/475-every-control-reaches-44-points.js > $F/look2-475.txt 2>&1; echo "475 done $(el) s"; }
two(){ OUT=$F/wb6/home3 CT_APP=$N TAG=after DEVGEOS=se,kunal730 SIZES=320x568,360x512,360x568,360x672,375x667,592x280,752x280,568x320,841x505,1280x600,1366x648 node $F/home-look.js > $F/look2-home.txt 2>&1; echo "home done $(el) s"
 OUT=$F/wb6/w5 CT_APP=$N CONC=1 MORE=568x320 ONLY='^(a game|a review|a puzzle|Tactics|Strategy|two players|its analysis board|the drill|a lesson|a game over)$' BUDGET=$(( 126-$(el) )) node $F/wb6-walk2.js 2>&1 | grep WALK; echo "walk done $(el) s"; }
one & two & wait; echo "all done $(el) s"
