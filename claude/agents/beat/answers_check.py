#!/usr/bin/env python3
# Beat step (#554, after Kunal's 15:0xZ note): list every docs/run-answers entry not yet acted on.
# usage: answers_check.py <run-answers.json just fetched> <acted.json>
# prints NEW <id> <at> lines (oldest first) and exits 1 if any are new, 0 if none. Never compares version numbers.
import json,sys
ra=json.load(open(sys.argv[1]));acted=set(json.load(open(sys.argv[2])))
e=ra.get('entries',{})
new=sorted([(v.get('at',''),k) for k,v in e.items() if k not in acted])
for at,k in new: print('NEW',k,at)
print('entries',len(e),'acted',len(acted),'new',len(new))
sys.exit(1 if new else 0)
