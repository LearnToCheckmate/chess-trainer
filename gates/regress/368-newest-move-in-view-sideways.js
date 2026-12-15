'use strict';
// gates/regress/368-newest-move-in-view-sideways.js - GATE 196 AT THE SIDEWAYS GEOMETRY (761x375), RUN AS ITS OWN GATE.
// Split from gates/regress/196-newest-move-in-view.js at #555 (wrap-up, 12 Dec 2026) because the three geometries together took
// about 975 s against the suite's 900 s per-gate limit (kunal761 330 s, se 345 s, land about 300 s on 0512391370cd), and 196 timed
// out in the 01:55Z final suite. Same assertions, same code: this file sets CT_196_GEOS=land (unless the caller already chose) and
// runs 196, which reads it. TC-R294..R297 at 761x375. THE ENGINE BRANCH: as gate 196 (every launch passes ct_pool; the
// single-worker path and the engineFail fallbacks are not visited; the Review part's engine line depends on the pooled review).
// CONTROL-RECORD: 2d428769 2026-12-12 total=21 red=2 scope=env:CT_196_PARTS=drill how=(run at 2d428769) #555 wrap-up, the grading machine's break newest-not-scrolled (gates/pairs/breaks/196-newest-move-not-scrolled-into-view.diff: the drill box lists his moves and no longer scrolls to the current one), trial ce40844ef37e, graded through this gate at 761x375 - 2 red of 21; box-not-listing (86be6f1def83) 4 red and engine-line-runs-off (7f894652ad5e) 1 red the same run; the real tree (bf1a79c54f65) 21/0 - pairs job ...-2026-11-19--368 ALL CHECKED
// CONTROL-RECORD: 50936589 2026-12-15 total=29 red=2 scope=trial:9a4936dd9706 how=QA17 (batch 17, B6), the first control the audit can match to this wrapper (its assertions are gate 196's, declared above): 50936589's chess.jsx with the pairs break newest-not-scrolled (gates/pairs/breaks/196-newest-move-not-scrolled-into-view.diff, the drill box's current move never scrolled into view) - both TC-R294 box lines red at 761x375; the real tree 29/0 (trial d837557114f2)
// QA17 (batch 17, B6): this file is a wrapper with no L.say( of its own, so the control audit could match no record to it ("the gate
// carried no L.say( line") and it stayed uncovered for ever. The line below is the audit's own declaration for a gate whose assertions
// live in another file: gate 196's L.say( lines count as this gate's, read at each record's sha.
// CONTROL-ASSERTIONS-IN: gates/regress/196-newest-move-in-view.js
process.env.CT_196_GEOS = process.env.CT_196_GEOS || 'land';
process.env.CT_196_LABEL = '368-newest-move-in-view-sideways';   // its COVERAGE and pass/fail lines name this gate, not 196
require('./196-newest-move-in-view.js');
