#!/bin/bash
# BR11: once out/app16.jsonl holds every table group (the log ends ALLDONE), regrade and rewrite every report that reads the app-cadence search.
# No engine: node only. usage: bash finish.sh   (in the scripts' folder, with pgns/ and reviews.json beside them or in BR11_DATA)
set -e
cd "$(dirname "$0")"
node grade-app.js
BR11_SRC=app16 BR11_OUT=out/recs-app16.json node h.js 2>&1 | tail -1
node early.js > out/brilliant-quick-app-42.txt
node great.js names > out/great.txt
node great-md.js > out/great-section.txt
node cand.js APP names > out/cand-APP.txt
node eleven.js > out/eleven.txt
node facts33.js APP > out/facts33-APP.txt
node check-app.js > out/app-vs-browser-fixture.txt
head -2 out/brilliant-quick-app-42.txt; head -2 out/great.txt
