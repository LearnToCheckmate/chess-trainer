# SC7: his steps for Ask why at the one console sitting (OP16)

Job: jobs/ask-why-runs-on-claude-for-players-of-18-and-over-2026-12-23 (batch 18, #557). His answer A to question 292, Wed 23 Dec 2026.
About 15 minutes. He needs a card, his computer with the repository, and his phone. Every page and button below was read on Anthropic's own
pages on 24 Dec 2026. No key is ever written into a file or sent to a chat.

## The steps, in order
1. **Make the account (2 minutes).** On the computer open `platform.claude.com` and sign in or create an account. This is the account for
   apps that use Claude. It is apart from a Claude subscription, and a subscription does not pay for it.
2. **Put money on it (2 minutes).** `platform.claude.com/spending/billing`: buy credit. The smallest amount is $5. Leave auto-reload off
   (Credit balance, Manage auto-reload, Turn off), so that it can never charge by itself.
3. **Set the lid for a month (1 minute).** `platform.claude.com/spending/spend-limits`, beside "Monthly spend limit": Set limit, $5. When it
   is reached the app tells players so in one sentence and asks nothing more until the 1st.
4. **Make the key (1 minute).** `platform.claude.com/keys/api-keys`, Create key. If it first offers other ways to connect: Somewhere else.
   Name: ask-why. Expires: Never. Linked account: his own name. Scope: the Default workspace, NOT Organization (a key for the
   organization is refused by our function). Copy the key. It is shown only once.
5. **Give it to Firebase (1 minute).** In the repository's folder: `firebase functions:secrets:set ANTHROPIC_API_KEY`, paste the key, Enter.
   From here on only Google's secret store has it.
6. **Deploy the one function (3 minutes).** First, once in the sitting: `firebase --version` must say 14.26.0 or newer, the first that knows
   Node 24, on which our functions run (it was Node 22). An older one: `npm install -g firebase-tools`. Then
   `firebase deploy --only functions:askWhy`. An older askWhy that asks Gemini is replaced by it.
   If it asks for a value for GH_PAT, a secret of the feedback relay that is not in use: type none, Enter. (Firebase may ask for every
   secret the file names, not only this function's. That is from memory; it could not be tried here.)
7. **One real question (2 minutes).** On his phone, signed in as himself: Review, a game, a move, why, Ask why. The window comes: "I am 18
   or older". Then a question, for example "Why was this a mistake?". An answer in plain words is right.
   What it cost stands in the Firebase console, Functions, askWhy, Logs: "askWhy answered: ... tokens in, ... out, $0.000...".
8. **Twenty questions about his own games (3 minutes, the computer works alone).** In the repository's folder:
   `ANTHROPIC_API_KEY="$(firebase functions:secrets:access ANTHROPIC_API_KEY)" node claude/agents/sc7/twenty.js ask`
   It prints the cost of one question and writes `claude/agents/sc7/answers-claude-haiku-5-5.json`. The build reads each answer against the
   engine. If more than one is wrong, the next model up is tried the same way and he is told what that costs.
9. **Say that it is done.** The next build opens Ask why for players: `claude/agents/sc7/the-day-it-opens.md`.

## If something does not work
- "Ask why is not available yet.": the function is not deployed (step 6).
- "The coach is not answering right now.": Firebase console, Functions, askWhy, Logs. "401" is a wrong key (steps 4 and 5, then 6 again);
  "400 ... not scoped to a workspace" is a key for the Organization (step 4); "404" is the model's name.
- "Ask why has answered all it can this month.": the limit of step 3, or the credit of step 2 is used up.

## What it can cost
- Not measured yet: no build run may ask Claude, so the real figure comes from step 7.
- The estimate: the twenty requests made from his own games are 1,109 to 2,112 letters long (measured), about 400 to 800 tokens in; the
  thinking and the answer are perhaps 300 to 1,500 out. At $0.10 and $0.50 for a million that is 0.02 to 0.08 cents a question, so less than a
  dollar for 1,000. The dearest a question can be is about 0.3 cents (a very long game, four long answers before it, and all 4,000 tokens out).
- The caps: 20 questions a day for one player, 200 a day for the whole app (at the dearest 60 cents a day), and his own limit for the month.
- The next model up, Claude Sonnet 5.6, is $2 in and $10 out: twenty times as much, so 0.4 to 1.7 cents a question.
