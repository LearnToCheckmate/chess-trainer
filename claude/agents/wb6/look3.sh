#!/bin/bash
# WB6's looks, ONE AT A TIME, each a run of under two minutes for the short lane (the lead's rule of 23 Dec, 10:37pm ET: one run at a time, everything through the line).
# It replaces look2.sh, which ran two streams at once on the seat before's paths.
#   bash claude/agents/wb6/look3.sh <step> <new bundle> [<before bundle>]     OUT=<folder for what it writes> (default: the scratch folder f-b5wb6/out)
#   steps, in the order the job needs them:
#     home-new    Home for a new player at the sizes that matter, and with the developer's tools at 320x568 and 375x730 (gate 49 opens it so)
#     home-rest   Home for a returning player and with a game in progress, the same sizes
#     home-all    the two above and inv in one run (24 s was read for the first)
#     inv         what gate 26 reads on Home at the four sizes it pins (its ICON_PIN and rows)
#     49          gate 49's blocks A, B, C and E: what it pins on Home at its four sizes
#     329         gate 329 on his phone held sideways with its real edges, before (if a before bundle is given) and after
#     475         gate 475's list of small controls on its coach, review and lesson blocks at 320x568 and 812x375 (its STAY list)
#     walk        the walk of the screens on the Android pages, 120 seconds of it; a screen with its answer on disk is not done again (ONLY=<re> narrows it)
#     back        the Back probe, 120 seconds of it (what stands in front after each press: `under` and `n` of gates/drive/back.js)
#   read a walk with:  node claude/agents/wb6/wb6-show.js <OUT>/walk
# Start it through the line:  RUNSLOT_SHORT=1 bash <scratchpad>/runslot.sh bash claude/agents/wb6/look3.sh <step> <bundle> > <file> 2>&1
set -u
W="$(cd "$(dirname "$0")/../../.." && pwd)"; step="${1:?step}"; N="${2:?the new bundle}"; B="${3:-}"
OUT="${OUT:-/tmp/claude-0/-home-user-chess-trainer/b6e970b2-dd05-5460-9815-e9766458d6a3/scratchpad/f-b5wb6/out}"; mkdir -p "$OUT"; cd "$W" || exit 2
SIZES=320x568,360x512,360x568,360x672,375x667,592x280,752x280,568x320,841x505,1280x600,1366x648
case "$step" in
  home-new)  OUT="$OUT/home" CT_APP="$N" TAG=after DEVGEOS=se,kunal730 WHO=new SIZES=$SIZES node claude/agents/wb6/home-look.js ;;
  home-rest) OUT="$OUT/home" CT_APP="$N" TAG=after WHO=returning,kept SIZES=$SIZES node claude/agents/wb6/home-look.js ;;
  home-all)  OUT="$OUT/home" CT_APP="$N" TAG=after DEVGEOS=se,kunal730 WHO=new,knows,returning,kept SIZES=$SIZES node claude/agents/wb6/home-look.js; env NEW="$N" node claude/agents/wb6/inv-home.js ;;
  inv)       env NEW="$N" ${B:+BEFORE="$B"} node claude/agents/wb6/inv-home.js ;;
  49)        CT_APP="$N" CT_HM_BLOCKS=A,B,C,E node gates/regress/49-home.js ;;
  329)       if [ -n "$B" ]; then CT_APP="$B" CT_SHOTS="$OUT/s329-before" CT_G329_GEOS=w812h375 node gates/regress/329-home-sideways-one-screen.js; fi
             CT_APP="$N" CT_SHOTS="$OUT/s329-after" CT_G329_GEOS=w812h375,w667h375 node gates/regress/329-home-sideways-one-screen.js ;;
  475)       CT_APP="$N" CT_G475_BLOCKS=home,coach,review,lesson CT_G475_GEOS=se,w812h375 node gates/regress/475-every-control-reaches-44-points.js ;;
  walk)      OUT="$OUT/walk" CT_APP="$N" CONC=1 BUDGET=120 node claude/agents/wb6/wb6-walk2.js ;;
  back)      OUT="$OUT/back.json" CT_APP="$N" BUDGET=120 node claude/agents/wb6/wb6-back2.js ;;
  *) echo "no such step: $step"; exit 2 ;;
esac
