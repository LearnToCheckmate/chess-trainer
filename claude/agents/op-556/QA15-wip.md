# QA15 work in progress (B4, stopped 05:00Z 15 Dec on Kunal's one-worker word)

`QA15-wip.patch` is uncommitted work from seat B4, saved so the one worker (B2) can finish it. Not applied on the run branch.

Measured on trial 6f98563e3985: in gate 63 block F's vs-Computer mate game, two plies back from the end, the status slot
`[data-ct=play-opening]` reads "▲ Strength now ~850 Elo" at kunal730, se, land730 and land730i - a won-game note over a
position from before the mate.

The patch: chess.jsx `_fin` shows the strength note only when not stepped back (`&&!_pvLive`), reading Kunal's B8B
"final-only" as covering the strength note; gate 63 block F gains F11a (at the last move the slot shows the strength
note or the result), F11 (two plies back it shows neither), F11c (both patterns match every strength/result wording and
no opening name), and `CT_G63_F_ONLY=1`; negated-regex-guards.tsv row 57 updated (audit 172/0 with it).

Left: apply; run `CT_G63_F_ONLY=1` on a fix trial (B4's was 759f12c1db2f) and on 6f98563e3985 as the control (F11 should
go red at all four geometries); full gate 63 and gate 16; commit; control record; and possibly confirm with Kunal that the
strength note counts as "the result".
