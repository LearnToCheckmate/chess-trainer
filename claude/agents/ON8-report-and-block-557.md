# ON8: Report and Block, and what is his to do (batch 18, #557, seat B2, 24 Dec 2026)

Job `report-and-block-beside-the-other-players-name-2026-12-23`, his answer A to question 289 with its four pictures (`claude/agents/shots/557-q-a-*.png`),
story US-R385, gate 570.

## What holds what

| what | where | who makes it hold |
|---|---|---|
| no message, call, challenge, rematch, joined game, friend request or pairing between two players, one of whom blocked the other | `blocks/{blocker}_{blocked}`; every write from one player to the other asks for it | `firestore.rules` (`apart`), for both, whatever the app does |
| he does not see the other's messages, is not called by him and is not paired with him | `ct_blocks` on the phone, joined with his account's list | the app, at once, also before the rules are published |
| a report | `reports/{reporter}_{day}_{1 to 5}`: by, byName, who, whoName, why, code, said, at, build, status | the rules: he writes it once, nobody reads it, the sixth of a day has no number |
| the chat's rules once for each account | `ct_chatok`, a synced value; the text is `terms.html#players` | the app |
| a message with a word of the list is not sent | `rudeWord` in `chess.jsx`: 108 words and 8 sayings, whole words, kept turned by 13 letters | the app only. A client that is not ours can still write such a word; Report and Block are for that |
| only friends call each other | the call button and the ringing in `chess.jsx` | the app only (the rules let a call go to anybody who is not blocked) |

## His, once (OP16, with the other parts of the rules)

1. In the Firebase console: Firestore Database, Rules, paste `firestore.rules` as it is on main, Publish. One time covers alerts, usernames, friends,
   blocks and reports together.
2. A report arrives under Firestore Database, Data, `reports`. `why` is one of words, hate, name, other; `said` has the last ten messages of the game with their
   times (UTC); `code` is the game. Set `status` from open to done when it is dealt with, so the open ones can be found.
3. To take a message away: `games`, the game's code, the field `chat`, remove the entry. To close an account: Authentication, Users, the account's menu, Disable.
   (`by` and `who` in a report are the account ids to look for there.)
4. Somebody has to read them: Apple's guideline 1.2 asks for "timely responses to concerns". The app says "We read every one" and names no time; how often is his to say.

## Until he has published them

- A block holds on the phone of the one who made it: no messages from the other are shown, his calls are turned away, Quick match on that phone passes him over, the
  friendship and the requests are ended. The other can still write, and it lies in the game unseen. The app sends the block again at every start, so it holds for
  both from the first start after the rules are out.
- A report cannot be sent. The box says so, and names the Support page.
- An app that was opened before this build and never loaded again (today's app) has no dots, no rules and no filter, and may call a stranger. A phone with this build
  does not ring for one. After the rules are out, today's app is held to a block like any other: its messages to a player who blocked it are not written. Checked in Node
  on the new rules: its Quick match, moves, chat, resigning, rematch, friend request and Accept all go through as before when nobody is blocked. One thing reads
  worse there: when the first in the queue has blocked him, its Quick match says "Quick match is not available right now"; this build looks for the next player.

## Taken along from the batch's final read (`claude/agents/handover-557/account3.md`)

- ACCOUNT3-6, whole: two players who tap Quick match in the same moment got no game, because each looked before the other was in the queue. The app looks a second time after it has put
  him there; whoever claims the other first takes his own place in the queue away in the same step, so the other's claim fails and there is one game.
- ACCOUNT3-5, the rules' half: nobody can write a game that begins finished, or with moves in it, or hand an old finished game to a player who waits. The app's half is
  left open: a game that both really joined still counts by what the two phones say.

## Left as it is

- A tournament does not look at blocks: it draws up who plays whom, and two players, one of whom blocked the other, cannot open their game there.
- Play nearby: the one who blocked does not see the other in the list. The other still sees him there, and a request to him is refused.

## What was not seen

The service itself. (This said that Google's emulator may not be fetched here. It can. On Thu 24 Dec 2026, 10:29pm ET, the 41 cases of that day ran on it: 40 green, and one red by its own fault, mended since; and it gave the same answer as our reader to all 599 questions of gates 570, 622 and 634. It is not part of the full test.) `gates/drive/rules.js` reads `firestore.rules` and runs the 29 cases of `rules-test/firestore.rules.test.js`,
which had never run; when an emulator is at hand, `npm test` in `rules-test/` runs the same file. Two real phones.

## For the gallery set (QA47)

- Four pieces to show, all from a running online game against a friend: the card under the three dots, the report, the rules before the first message, the page Friends with a
  blocked player at its end.
- CT_G570_SHOT=<path> on gate 570 takes them at 375x761 with stand-in players (Alex, Samantha Longname): `-1-menu`, `-2-report`, `-3-rules`, `-4-friends`.
- Words for his eye are in the hand-over; those of the four pictures are his already.
