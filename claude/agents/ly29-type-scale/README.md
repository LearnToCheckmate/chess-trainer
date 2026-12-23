# LY29, one type scale on every screen: set aside until the last day of batch 18

The change touches the size of nearly every text in chess.jsx, so it is made by a script on the last tree of the batch and not merged by hand.
Branch b14-ly29 at 0cf55dbc (it exists only in the build container); this folder holds what is needed to make it again.

On the last day, in this order: `scale.py refresh`; decide the rows marked `?` in scale.tsv; `scale.py apply`; `scale.py breaks` (on the file as it was before apply); `mk9.py`; build; the start check.
Then take the files out of `held/` (gate 497, its pairs file and its breaks; the ending `.held` keeps every gate register from reading them here), and run gate 497, which has never run in a browser.

What was looked at (B14, 23 Dec 2026): 37 pairs of pictures, old and new sizes, 20 upright and 17 sideways: no board moved, no text cut. Not seen: coach-open, wait, walk, the sign-in pop-up, the puzzle number box, accounts and paste help upright; train and walk sideways.
