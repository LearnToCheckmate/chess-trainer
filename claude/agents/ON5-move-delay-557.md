# ON5: how long an online move takes to reach the opponent (build #557, batch 18, seat B3)

Job: `online-play-measure-how-long-a-move-takes-to-reach-the-opponent-2026-12-20`. His report, 20 Dec 2026: about 10 seconds at
first, a little better as the game went on, still about 5 seconds, on Wi-Fi, against a friend (Sam Rivers here, an invented name).

This build MEASURES. It changes nothing about how a move is sent or received. The fix is a later job, after his two-phone look.

## 1. The path a move takes (read from the code at d68e8cac, not guessed)

| step | where | what happens | can it take seconds? |
|---|---|---|---|
| 1 | `chess.jsx`, `doMove`, the `opponentRef.current==='online'` branch | the mover's phone replays the synced move list, applies the move, shows it at once (`setGame`), and builds `push = {moves:[...moves,san], drawBy:null, moveAt:Date.now()}` plus `clk` in a live game and `result/status/endBy` at a game end | no: synchronous |
| 2 | `index.html`, `C._gamePush` | one `updateDoc(games/{code}, {...push, updatedAt:Date.now()})`. Video-call keys (`rtc`, `rtcC_w`, `rtcC_b`) go to `games/{code}/call/signal` instead; a move has none | this is the network: the write goes up Firestore's write stream |
| 3 | `firestore.rules`, `match /games/{code}`, `isPlayerUpdate()` | the rule compares seats, code, createdAt, status and chat on the document itself. It makes NO `get()` of another document | no |
| 4 | the server | commits the document. No Cloud Function is on this path: `functions/index.js` has one Firestore trigger, `reviewRun` on `reviewJobs/{id}` | no |
| 5 | `index.html`, `C._gameWatch` | the receiver's `onSnapshot(games/{code})` fires, the bridge merges the call document's keys and calls the app | this is the network: the change comes down the listen stream |
| 6 | `chess.jsx`, `onlineCreate` / `onlineJoin` / `onlineQuickMatch`: `C.gameWatch(id, d=>setOnlineGame(...))` | state is set | no |
| 7 | `chess.jsx`, the effect "Online: rebuild the board from the authoritative synced move list" | replays `onlineGame.moves`, `setGame`, the move sound. No timer, no animation queue, no wait | no |

So between the tap and the opponent's board there is no wait in the app's own code on either phone. Whatever takes 5 to 10
seconds is in step 2 (the mover's write reaching the server), step 5 (the server's change reaching the receiver), or the
receiver's phone not running (screen locked or the app in the background, where iOS stops its network). The readout tells these
apart.

## 2. The flag's guesses, checked

| guess | verdict | evidence |
|---|---|---|
| "a move's push sends {moves, drawBy, moveAt, clk}, the whole moves array but not chat, so payload size is an unlikely cause" | HOLDS | `doMove`'s online branch builds exactly that (plus `result/status/endBy` on a game-ending move), and `_gamePush` adds `updatedAt`. `updateDoc` sends only those fields; chat is written by `_gameChat` with `arrayUnion`. A 40-move game is about 40 short strings. What the RECEIVER is sent is the whole changed document (chat included), still small |
| "Firebase 10.12.2 may already auto-detect long polling by default" | HOLDS, with a limit | `index.html` uses `getFirestore(app)` with no settings, so every default applies. Auto-detect long polling has been on by default in the web SDK since 9.22.0 (May 2023), and 10.12.2 is later. NOT VERIFIED HERE: gstatic.com is blocked on the build machine, so the SDK's own source was not read on this run - this is the release notes from memory, and the two-phone readout is what settles whether the transport is the cause. So "turn on long-polling detection" is not a fix; it is already on. Whether auto-detect picks a slow transport on his phones (it can fall back to long polling, where a change can wait on the open request) is exactly what step 5's number will show |

Two things the flag did not guess, which the code shows:

- The mover's screen proves nothing about delivery. Firestore shows a local write to its own listener at once, so `d4` is on the
  mover's board before the server has it. His screenshot (d4 played, Sam to move) is consistent with a slow step 2 as much as a
  slow step 5.
- Every Firestore write from one phone goes up ONE ordered write stream. The app's progress backup (`syncSave`,
  `C.save({ctProgress:...})`, up to `SYNC_DOC_MAX` = 900,000 bytes) uses the same stream as a move. If a backup is in flight when a
  move is made, the move waits behind it. NOT MEASURED: I did not establish that a backup fires at the start of an online game.
  The mover's `ack` number is what would show it (a long ack on the first move, short later - which is the shape he described).

## 3. The readout

Where: Menu, the foot line, **Layout readout** (the developer switch the ply log already uses; a player never has it). The lines
print inside that block in the menu sheet, under "what THIS device computes". Nothing is drawn on the game screen, so the board
and every row stay where they are (gate 426, TC-ON5-06: the board's rect is identical with the switch on and off, at 375x761 and
320x568).

With the switch OFF: no field is added to a move, no probe is made, nothing is kept (TC-ON5-01).

With it ON, in an online game:

- **`move delay  this clock is 7.3s behind the server (within 26ms)`** - this phone's clock against the server's.
- A MOVE YOU SENT: **`2.Nf3 sent: ack 553ms, to server 301ms`**. `ack` is this phone's own stopwatch from handing the move to the
  cloud to the cloud's acknowledgement (no clock involved). `to server` is the server's commit time less the send time.
- A MOVE YOU RECEIVED: **`2...Nc6 got: 705ms after server`**: the time it arrived here less the time the server committed it.
- `got: no server time (sender's readout is off)` when the other phone's switch is off (or its first probe had not finished).

How the two phones' different clocks are handled: they are never compared with each other. Each phone measures its own offset to
the SERVER's clock. When the game connects (and the switch is on) the phone writes a server timestamp to
`games/{code}/call/clock_<uid>`, reads the committed value back and takes it against the midpoint of the write's round trip; it
does this three times, 0.9 seconds apart. Every move the phone sends is one more reading (send time, ack time, server commit
time). The reading with the SHORTEST round trip is kept, because its error is at most half its round trip - the number printed
as "within N ms". The server's commit time travels on the move itself as `dbg:{n, at:<server timestamp>}`, and the receiver
checks `n` is the move it just got, so a stale stamp from an earlier move is never used.

The limit, said plainly: if every reading a phone ever gets is slow (the probe and every ack take seconds), its offset is only
known to within half that, and "within N ms" will say so. One fast round trip at any point in the game fixes it for every row,
because rows are recomputed from the best offset each time the menu opens.

What the switch adds to the wire while ON (and only then): one `dbg` map on each move this phone sends; three small writes and
reads of `games/{code}/call/clock_<uid>` at connect (deleted after). The opponent's game listener does not watch that document.
No rules change: `match /call/{docId}` already lets the two players write any document there.

`serverTimestamp` is deliberately NOT added to `index.html`'s import list. Gates 171 and 313 serve a stand-in Firebase SDK with a
fixed list of exports, and a name missing from it stops the whole bridge script (found the hard way on this seat: the first draft
imported it and would have reddened both). The same would happen to every player if the real SDK ever lacked the name. So the
probe loads it on first use (`await import(...)` of the module the page already has, as the feedback note does with Storage).
Until the first probe has run, a move is sent with no `dbg`, exactly as with the switch off, and the receiver's row says
"no server time".

## 4. What the build machine can show, and what only his phones can

Shown here (gate `gates/regress/426-online-move-delay-readout.js`): two browsers, one per player, with a stand-in cloud whose
server is the gate's own process. White's clock runs 7.3 seconds behind and Black's 41.7 seconds ahead. The gate sets a different
delay on each move, the stand-in server records what actually happened on its own clock, and every number the readout prints is
within 250 ms of that record (in the runs here, within 6 ms).

NOT shown here, and only his phones can show it:

- `index.html`'s `_clockProbe` and `_srvStamp` have never run. Firestore is blocked on the build machine, so the server timestamp
  write, the read-back and the `dbg.at` round trip through the real SDK are unexercised. If the header line stays at
  "server clock not measured yet" on his phone, that is this code failing, not the network.
- Every real delay: Wi-Fi, the transport Firestore picks on iOS, the write stream, a locked screen.

## 5. The two-phone step (for QA47's hands-on item)

One online game, both phones signed in to accounts with the developer tools, both on this build.

1. On BOTH phones: Menu, tap the foot line, tap **Layout readout** so it reads "shown". Close the menu. Do not reload the page
   after this (a reload switches it off).
2. Phone A: Play, Online, create a live game. Phone B: join with the code.
3. Before the first move, on both phones open the Menu and look for the line starting **move delay**. It should say how far this
   phone's clock is from the server's. If it says "server clock not measured yet" after ten seconds, screenshot it and stop: the
   probe is not working and the rest cannot be read.
4. Play six moves each, both phones awake and on the game screen. Leave about ten seconds before the first move and take one move
   after a wait of more than a minute.
5. On BOTH phones open the Menu and screenshot the Layout readout block (the last eight moves are listed).
6. Read: on the phone that MADE a move, `ack` and `to server`; on the phone that RECEIVED it, `after server`.
   - `ack` and `to server` in seconds: the delay is the mover's phone getting the move to the server.
   - `ack` short and `after server` in seconds: the delay is the server's change reaching the receiver.
   - both short while the move still looked late: the receiving phone was not showing what it had (say so; that is a different job).

## 6. The follow-up job this points at

File after his recording, because the code does not show the cause: there is no wait in the app's own path (section 1).

Proposed id: `online-play-fix-the-move-delay-the-two-phone-readout-located-2026-12-23`. Its three branches, one of which his
numbers will pick:

- receiver's `after server` is the seconds: the listen transport. Try `initializeFirestore` with long polling forced off and on
  in turn against the default, read with this same readout.
- mover's `ack` is the seconds, worst on the first move: the write stream. Check whether a progress backup (`syncSave`) is in
  flight at the start of a game, and whether the first write after the stream has gone idle pays a reconnect.
- neither: the receiving phone was asleep or the app was in the background; the job is then a "your opponent moved" notification
  and a catch-up on return, not the transport.

## 7. Temporary code: the row for CLAUDE.md's table (the lead adds it; this seat may not edit that file)

| what | where | comes out when |
|---|---|---|
| the online move delay readout: per-move send-to-ack and server-to-arrival times behind the Layout readout switch | `chess.jsx`, search `odRef` (and `odNote`, `odSend`); `index.html`, search `_clockProbe` and `_srvStamp` (and the `serverTimestamp` import); gate `gates/regress/426-online-move-delay-readout.js`; pairs `gates/pairs/jobs/online-play-measure-how-long-a-move-takes-to-reach-the-opponent-2026-12-20.json` | the follow-up fix job for the online move delay is closed by Kunal on his own two phones (ON5, #557, 2026-12-23) |
