'use strict';
// gates/regress/368-newest-move-in-view-sideways.js - GATE 196 AT THE SIDEWAYS GEOMETRY (761x375), RUN AS ITS OWN GATE.
// Split from gates/regress/196-newest-move-in-view.js at #555 (wrap-up, 12 Dec 2026) because the three geometries together took
// about 975 s against the suite's 900 s per-gate limit (kunal761 330 s, se 345 s, land about 300 s on 0512391370cd), and 196 timed
// out in the 01:55Z final suite. Same assertions, same code: this file sets CT_196_GEOS=land (unless the caller already chose) and
// runs 196, which reads it. TC-R294..R297 at 761x375. THE ENGINE BRANCH: as gate 196 (every launch passes ct_pool; the
// single-worker path and the engineFail fallbacks are not visited; the Review part's engine line depends on the pooled review).
process.env.CT_196_GEOS = process.env.CT_196_GEOS || 'land';
process.env.CT_196_LABEL = '368-newest-move-in-view-sideways';   // its COVERAGE and pass/fail lines name this gate, not 196
require('./196-newest-move-in-view.js');
