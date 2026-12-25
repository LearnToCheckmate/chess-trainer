# ON6: alerts when a friend moves, challenges you or sends a request (build #557, batch 18, seat B19)

Job: `alerts-when-a-friend-moves-or-challenges-you-2026-12-23`. His answer A to question 279 on the Desk, 3:43pm ET Wed 23 Dec 2026, with its picture
(the lock screen and the Alerts page). NOT LIVE: the page is hidden (chess.jsx `ALERTS_DEFAULT` false) and the functions send nothing (`ALERTS` 'off').
His steps are in `functions/README.md` under "Alerts". The test is gate 582, story US-R397.

## 1. The road, and what the browsers allow

The road is Firebase Cloud Messaging through the app's own service worker (sw.js), which #555 B2 began for the server review: the phone's address is an
FCM token made with the Web Push key pair from the Firebase console, kept in `pushTokens/{uid}`, and the functions send with the admin SDK. The other
road, plain Web Push with a key pair of our own, would let an iPhone show an alert without the worker (Apple's newer "Declarative Web Push"), but he
would have to make and keep a private key himself, and the job asks for the console's pair.

| where | works? | from what I read |
|---|---|---|
| iPhone | only when the app is on the Home Screen and opened from there, iOS 16.4 or later; the permission has to be asked from a tap | Apple's developer page "Sending web push notifications in web apps and browsers", read 23 Dec 2026 |
| Mac | Safari 16 on macOS 13 or later, in a tab | the same page |
| iPad | as the iPhone | held from before; WebKit's own post could not be opened |
| Android, and Chrome, Edge and Firefox on a computer | in a tab or installed | held from before, not checked on 23 Dec |

Not read on 23 Dec 2026, because the hosts do not resolve from the build machine: webkit.org, firebase.google.com, firebase.blog. So Firebase's own
page on Safari, and its console's wording in step 1 of his steps, are from memory.

Two things on Apple's page decided the design:

- "Safari doesn't support invisible push notifications ... If you don't, Safari revokes the push notification permission for your site." So the worker
  shows something for EVERY push, and whether an alert is wanted is decided where it is sent: the function does not send for a screen that is open in
  front of him, rather than the phone dropping it.
- "Provide a method for the user to grant permission with a gesture ... call the push subscription method immediately from the gesture's event handler
  code." So the app asks for the permission inside the tap on the switch, before it waits for anything (gate 582 TC-ON6-18 reads that).

The app's manifest already says `"display": "standalone"`, which an iPhone needs for this.

## 2. How it is built

- **The page** (chess.jsx): with the flag on, Alerts sits beside Sign out in the menu's account card (the menu is no taller, so it still fits one
  screen) and opens the page of his picture: one switch for each kind, all off, "Off until you turn them on." The header is the app's one header (back,
  title, menu); his picture's header has no menu button.
- **The switches are a phone's own** (index.html): `pushTokens/{uid}` = `{tokens, move, ask, at}`. `move` and `ask` are the phones that turned that
  kind on, so two phones of one account each have their own switches. Every change is one transaction.
- **Who is sent what** (functions/alerts.js): the other player of a game over days whose move list grew; the friend a new game was made for (the
  Friends list's Challenge now writes that friend on the game, as `invite`, when the alerts are on), only when the two are friends; the player a new
  friend request is addressed to.
- **Whose words stand on his lock screen** (the final read's AO-16, seat B44, 24 Dec 2026): nobody's but the app's. A game's document, a request and a move are written by the other
  player's app, and a changed one could write any sentence there. So: a move is told only when the two are friends or when his own app has the game in his list; nothing is told when one of
  the two has blocked the other; a friend is called by the first word of the name in the friendship, anybody else "Your opponent"; a request says the sender's @username, which our rules
  keep, or "A player"; a move is printed when it has the form of one (firestore.rules asks for the same form), otherwise "Sam has moved."; a clock's label only when it reads like 10 min or 3+1.
- **Nothing for a screen in front of him**: while a game over days is the board in front and the app is being looked at, the app writes
  `games/{code}/call/here_<uid>` with the number of moves it shows, again at each move, and deletes it on leaving. The function reads it. A screen that
  was closed without saying so costs a wait of 6 seconds and the alert is still sent, so none is lost. The rules let only that player write it: the
  other player could otherwise silence his alerts.
- **One alert a game**: the alert's tag is its game; the worker closes the one still waiting before it shows the newer one, and the push service is
  told the same (the Topic header), so a phone that was off gets only the newest.
- **A tap** opens `./?g=<code>` (the invite link's own road) or `./?friends=1`; an open app is told by the worker and goes there from wherever it is.
- **Ending them**: a switch off takes the phone out of that kind, and the last one off takes its address out of the account too, at once (AC22, 24 Dec; gate 602);
  a sign-out takes it out of every list, tells the push service to forget the address
  and tells the worker nobody is signed in, so even a sign-out without a connection leaves nothing coming (the worker then shows one neutral line and
  takes the phone off the push service); deleting the account deletes the document.

## 3. Words for his eye (nobody picked these)

| where | words | why |
|---|---|---|
| a move that ends the game | "Game over" / "Sam played 34...Qh4#. Checkmate." or "... The game is a draw." | "Your move" would be false there |
| a friend request | "@sam_carter sent you a friend request" / "Tap to accept or decline."; "A player sent you a friend request" where he has no username | the job gives no words for a request; the name was the one the sender's app wrote (AO-16) |
| a move in a game with somebody who is no friend | "Your move" / "Your opponent played 14...Nf6. You have 3 days left." | the name in the seat is the other app's word (AO-16) |
| a move that is not written as one | "Your move" / "Sam has moved. You have 3 days left." | it could be any text (AO-16) |
| a challenge with a live clock or none | "A 3+1 game. You play Black." / "A game with no clock. You play Black." | the picture shows a game over days only |
| a phone signed out without a connection, at its next alert | "Alerts are off on this phone" / "Sign in and turn them on again under Menu, Alerts." | an iPhone must be shown something; the alert itself is not shown |
| the page, a switch that cannot be turned on | "On an iPhone or iPad, alerts work once the app is on your Home Screen. In Safari, tap Share, then Add to Home Screen, and open the app from there." / "This browser cannot show alerts." / "Alerts are not allowed for this app. Allow notifications for it in your phone's settings, then turn the switch on again." / "That did not go through. Check your connection and try again." / "Alerts are not ready yet. Try again later." | the page says why |
| a tap on an alert during a live game whose clock is running | "Your clock is running in this game. The other game waits under Play, Online." | the live game is not left |
| the menu and offline | "Alerts" (the button), "Alerts need a connection" | new |

One of his picture's own lines deserves a look: "A friend has moved / In an online game" is kept as drawn, though the alert comes for games over days only
(a live game sends none, by the job). The row for the streak came with ON7 (section 6).

## 4. The calls a month (for the job's record; worked out, NOT measured)

What one player is assumed to cause in a day: 40 writes of online game documents (his moves and chat in live games; each calls `alertGame` once, which
returns at once for a live game), 2 moves against him in games over days (2 alerts), and a challenge or a request every tenth day. An alert costs one
call, about 7 document reads (since AO-16 the friendship and the two possible blocks are asked as well; about 4 before) and 2 counter writes; the open screen's word costs about 5 small writes a day for a player who looks at his day games.

| players | function calls a month | alerts a month | reads a month | writes a month |
|---|---|---|---|---|
| 10 | about 12,600 | about 630 | about 4,400 | about 2,800 |
| 100 | about 126,000 | about 6,300 | about 44,000 | about 28,000 |
| 1,000 | about 1,260,000 | about 63,000 | about 441,000 | about 276,000 |

Sending through FCM is free. The functions' free allowance is 2 million calls a month and the database's is 50,000 reads and 20,000 writes a day, as
I hold them (not read again on 23 Dec), so 1,000 players stay inside it on these assumptions. The number that matters most is the 40: a player with
twice the live games doubles the calls, and at 1,000 players that passes the free 2 million by about 0.5 million calls, which is cents.
The caps in the function bound the worst case whatever the players do: at most 20,000 alerts a day for the whole project.

## 5. What only his phones can show

That FCM delivers; that the iPhone shows the alert on the lock screen and replaces an older one of the same game; that a tap opens the Home Screen app
at the game; that the deployed triggers fire. None of it can run on the build machine. Gate 582 proves the function's choices and words, the worker's
handling, the rules' text, and the app's side against stand-ins.

## 6. ON7: the evening alert that keeps a day streak (batch 18, seat B6, 24 Dec 2026)

Job: `an-evening-alert-that-keeps-your-streak-2026-12-23`, the third kind of the same answer and the third row of the same picture. The test is gate 583,
story US-R398. It stands on everything above and is switched off by the same flag and the same parameter.

**How it finds whose evening it is.** While an account has the switch on at a phone, `pushTokens/{uid}` also says `off`: how many minutes east of UTC that
phone's clock is. `alertStreak` runs every quarter of an hour (every time zone is a whole number of quarters from UTC) and asks for the accounts whose
`off` makes it half past seven there now. So it reads the accounts that have the switch on, once a day each, and nobody else's. The clock that counts is the
one of the phone he opened last among those that have the switch on: each time such a phone opens the app or comes back to it, it reads the account's clock
and writes its own when they differ. A streak that ends tonight means the app was opened yesterday, so `off` is at most a day old: on the one evening after
the clocks change the alert can come at half past six or half past eight. With two phones in two time zones both are told at half past seven of the one he
opened last. (Found by B2, 24 Dec: until then a phone compared its clock with what it had written itself, so another phone's clock stayed for good.)

**Who gets one**: the account's own day streak (`ct_daily`, as the phone sent it: the last day that counted, by his calendar, and the number Home shows) is
two or more and its last day was yesterday. Not twice in one of his days (a counter is taken before it is sent). Never at nine or later: a late run sends
nothing, and the push service gives an undelivered one up at nine. Not when the app is in front of him then: an app being looked at at 7:29 says so
(`here`), because Home says the same thing. A tap opens Home from wherever he is; only a live game whose clock is running is not left.

**One rule for a day that is done.** The evening run and Home read the same value: `ct_daily`, the last day that counted and the number. One function in the
app writes it (`bumpDaily`), and Home's three dots with it. It is written after a finished lesson (First steps too), a puzzle (on the Journey, in Free play, in
a Tactics set, in 3 minutes, with or without the answer shown), an online puzzle, a line of In your head, a round of Look twice and a new turn of Strategy.
A card of a drill (his mistakes, his brilliant moves, his trouble spots, what he missed in 3 minutes) and a great game count for no day (#460), on Home and
here alike: an evening on which he did only those still says "One puzzle keeps it going", as Home's card does. Gate 583 TC-ON7-22.

**What it cannot know**: a puzzle solved with no connection reaches the account when the phone is online again. On such an evening the alert comes for a
day that already counted. With a connection the first practice of a day goes to the account at once and not with the backup 2.5 seconds later, so an app
closed on the heels of a puzzle does not bring one (TC-ON7-21, 24 Dec).

**Words**: "Keep your streak" / "Day 12. One puzzle keeps it going." and the row "Keep your streak" / "One in the evening, if today is empty" are the
picture's. New: "Your clock is running in this game. Your streak waits on Home." (a tap on the alert during a live game).

**The calls a month (worked out, NOT measured).** The timer runs 96 times a day whatever the number of players. Assumed: three players in ten turn the
switch on, on three evenings in ten the day is still empty and a streak is at stake, and a phone opens the app or comes back to it three times a day.

| players | function calls a month | alerts a month | reads a month | writes a month |
|---|---|---|---|---|
| 10 | 2,880 | about 27 | about 3,400 | about 80 |
| 100 | 2,880 | about 270 | about 8,200 | about 800 |
| 1,000 | 2,880 | about 2,700 | about 56,000 | about 8,100 |

(One read for every run that finds nobody, two for each account with the switch on each evening, three reads and three writes for each alert sent, and one
read for each opening of the app on a phone with the switch on.) All of
it is far inside the free allowances named in section 4. The timer itself is free, as I hold it: Cloud Scheduler gives three a month for nothing.
