#!/bin/bash
# one place in the line for the drawings of WB3 and WB9: the seven pictures of the reviewers' page (they are committed), then the pages for my own eyes (they are not)
# usage: CT_APP=<bundle> OUT=<folder for the look> bash claude/agents/wb-b15/draws.sh      under two minutes; run it through the line (S/runslot.sh or S/tryrun.sh)
HERE="$(cd "$(dirname "$0")" && pwd)"; W="$(cd "$HERE/../../.." && pwd)"; cd "$W" || exit 2
timeout 85 node store/forms/draw.js; echo "draw exit $?"
OUT="${OUT:-$W/gates/shots/wb-look}" timeout 50 node claude/agents/wb-b15/look.js; echo "look exit $?"
