<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Apple's rules and the app · {{name}}</title>
<!-- For Kunal, on his phone. Written from apple-rules.html.tpl by node gates/app-settings.js write. Not linked from the app. -->
<style>
:root{--bg:#0f1217;--card:#171c25;--ac:#6ea8fe;--ac2:#9cc1ff;--tx:#e7ecf3;--mut:#a9b4c4;--bd:rgba(255,255,255,.12);--gold:#ffd27a}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--tx);font:17px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif;-webkit-text-size-adjust:100%;overflow-wrap:anywhere}
.wrap{max-width:720px;margin:0 auto;padding:24px 16px 56px}
h1{font-size:27px;line-height:1.2;margin:0 0 6px;color:#fff}
h2{font-size:21px;margin:34px 0 10px;color:var(--ac2)}
p{margin:8px 0}
a{color:var(--ac)}
ul,ol{margin:0;padding-left:1.2em}li{margin:7px 0}
.lead{color:var(--mut)}
.sum{display:grid;grid-template-columns:auto 1fr;gap:8px 14px;background:var(--card);border:1px solid var(--bd);border-radius:14px;padding:14px 16px;margin:16px 0}
.sum b{color:var(--ac2)}
.step{background:var(--card);border:1px solid var(--bd);border-radius:14px;padding:14px 16px;margin:12px 0}
.step h3{display:flex;gap:10px;align-items:flex-start;font-size:19px;line-height:1.3;margin:0 0 8px;color:#fff}
.step h3 i{flex:none;font-style:normal;min-width:28px;height:28px;border-radius:14px;background:var(--ac);color:#0c1a33;font-size:16px;font-weight:800;display:flex;align-items:center;justify-content:center}
.chips{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 8px}
.chips span{font-size:14px;line-height:1.3;border:1px solid var(--bd);border-radius:20px;padding:4px 10px;color:var(--mut)}
.chips .cost{border-color:rgba(255,210,122,.5);color:var(--gold)}
.ph{color:var(--gold);font-weight:600}
.src a{display:inline-flex;align-items:center;min-height:44px}
.src li{margin:0}
.small{font-size:15px;color:var(--mut)}
.rule{background:var(--card);border:1px solid var(--bd);border-radius:14px;padding:12px 16px;margin:10px 0}
.rule h3{font-size:17px;line-height:1.35;margin:0 0 4px;color:#fff}
.rule h3 b{color:var(--ac2);font-weight:700}
.rule p{margin:5px 0}
.rule.no{border-color:rgba(255,210,122,.55)}
</style>
</head>
<body>
<div class="wrap">
<h1>Apple's rules, and where the app stands</h1>
<p class="lead">The App Review Guidelines, as Apple had them on 16 October 2026. Only the ones that matter for this app. Read on Apple's own page on 23 December 2026 and held against build #557 of the app.</p>

<div class="sum">
<b>Missing</b><span>1. It has to be done before the app is sent in.</span>
<b>Yours</b><span>5. They need your word, or a form you fill in.</span>
<b>Met</b><span>25.</span>
</div>

<h2>Missing</h2>
<section class="rule no"><h3><b>4.8</b> Another sign in beside Google's</h3>
<p class="small">Apple asks: Where Google's sign in is offered, one more has to stand beside it that takes only name and email and lets people hide the email.</p>
<p>Sign in with Apple does that. It is built and switched off until your account at Apple exists. Switching it on also needs Apple's own logo file, which you download in step 7 of the steps.</p></section>

<h2>Yours</h2>
<section class="rule"><h3><b>2.1</b> A way in for Apple</h3>
<p class="small">Apple asks: A test account, or a way to see everything without one.</p>
<p>Step 10 of the steps. The note for Apple is written. It stands in the folder store, under forms.</p></section>
<section class="rule"><h3><b>2.3.1, 2.5.19</b> Nothing hidden</h3>
<p class="small">Apple asks: No hidden or sleeping parts. New things are written down in the note for Apple.</p>
<p>Your own tools (the gallery, the readouts, the switches for new features) show for your account only. The note has to say so.</p></section>
<section class="rule"><h3><b>2.3.6</b> The questions about age</h3>
<p class="small">Apple asks: Answer them honestly.</p>
<p>Your answer: the app is for people of 13 and over. The answers to tick are written. They stand in the folder store, under forms. Chat and video calls count.</p></section>
<section class="rule"><h3><b>2.3.3, 2.3.9</b> The pictures</h3>
<p class="small">Apple asks: They show the app in use, with made up names, never a real person's.</p>
<p>They are made by script with example games. You pick the look.</p></section>
<section class="rule"><h3><b>5.2.2</b> Chess.com, Lichess, YouTube</h3>
<p class="small">Apple asks: You have to be allowed to use what comes from them, and to show it if Apple asks.</p>
<p>The app reads a player's own games from the first two, puzzles from Lichess, and leads to videos on YouTube. Read their terms once before you send the app in.</p></section>

<h2>Met</h2>
<section class="rule"><h3><b>1.2</b> Players who can write to each other</h3>
<p class="small">Apple asks: A filter for bad words, a way to report a player, a way to block a player, and an address to reach you.</p>
<p>The app has the first three: a message with an insult from our list is not sent, and Report and Block stand behind the three dots beside the other player's name. For the address see 1.5, below.</p></section>
<section class="rule"><h3><b>1.2</b> Video calls with strangers</h3>
<p class="small">Apple asks: Apps that are mostly used to meet strangers by chance on video do not belong in the store.</p>
<p>Your answer: video only between friends. The app has it so.</p></section>
<section class="rule"><h3><b>1.5</b> An address to reach you</h3>
<p>The support page names {{email|an address that is still empty}}.</p></section>
<section class="rule"><h3><b>1.6</b> Data is protected</h3>
<p>Your progress can be read by you alone; a game by its two players.</p></section>
<section class="rule"><h3><b>2.1</b> Everything finished</h3>
<p class="small">Apple asks: No gaps, no words that only hold a place.</p>
<p>No page of the app has a gap left, and none calls itself a draft. They name the maker today, and the company from the day it exists.</p></section>
<section class="rule"><h3><b>2.3.7</b> A name of 30 letters at most</h3>
<p>{{name}} fits.</p></section>
<section class="rule"><h3><b>2.3.10</b> No other phone makers' names or signs</h3>
<p>The app names none.</p></section>
<section class="rule"><h3><b>2.4.1</b> It runs on the iPad</h3>
<p>It is made for both.</p></section>
<section class="rule"><h3><b>2.5.1</b> Made for today's iPhones</h3>
<p>Built with Xcode 27.1, for iOS 16 and later.</p></section>
<section class="rule"><h3><b>2.5.2</b> Complete in itself</h3>
<p>Every program is inside: the app, the engine, the lessons, the puzzles, Google's sign in files. The build stops if one would come from outside.</p></section>
<section class="rule"><h3><b>2.5.5</b> Works on every kind of network</h3>
<p>No address is written as a number.</p></section>
<section class="rule"><h3><b>2.5.6</b> Web pages the iPhone's own way</h3>
<p>The app runs in the iPhone's own web view; links out open in its own browser sheet.</p></section>
<section class="rule"><h3><b>2.5.14</b> Camera and microphone</h3>
<p>Only for a photo or a call you start or accept. The iPhone asks first, and shows a dot while they are on. Calls are not recorded.</p></section>
<section class="rule"><h3><b>3.1.1</b> Selling</h3>
<p class="small">Apple asks: Inside the app only Apple's own way of paying.</p>
<p>Nothing is for sale today. If Pro is to be sold in the iPhone app, Apple's way of paying has to be built in. Stripe, which the website uses, is not that. Support the app, once the website has it, is not in the iPhone app: the app is made without its links.</p></section>
<section class="rule"><h3><b>4.2</b> More than a website in a frame</h3>
<p>Lessons, puzzles, reviews and games against the computer work with no network. There is no address bar and nothing that belongs to a browser. A person at Apple judges this one.</p></section>
<section class="rule"><h3><b>4.2.3</b> Ready at the first start</h3>
<p>No other app is needed and nothing large is fetched. The app is about 10 MB inside.</p></section>
<section class="rule"><h3><b>4.5.6</b> Emoji</h3>
<p>The iPhone draws them itself. None is stored as a picture.</p></section>
<section class="rule"><h3><b>5.1.1 (i)</b> The privacy page in the app</h3>
<p>Menu, Privacy. It opens with no network.</p></section>
<section class="rule"><h3><b>5.1.1 (ii) to (iv)</b> A reason for each question the iPhone asks</h3>
<p>Camera, microphone and rough place, each with a sentence. Who says no to the place can type a postcode.</p></section>
<section class="rule"><h3><b>5.1.1 (v)</b> Use without an account, and deleting it</h3>
<p>Only online games, friends and syncing need one. Account, Delete account removes it inside the app.</p></section>
<section class="rule"><h3><b>5.1.1 (vii)</b> The browser sheet is always in plain sight</h3>
<p>It opens only when you tap a link.</p></section>
<section class="rule"><h3><b>5.1.2 (i)</b> Ask before something goes to somebody else's AI</h3>
<p class="small">Apple asks: Say clearly what goes to whom, and get a yes first.</p>
<p>A photo of a board is read by the phone itself and goes nowhere. No question of a player goes to an AI; only your own account sends any. The day Ask why opens to players, it first says that Claude, an AI made by Anthropic, answers, and asks for a yes.</p></section>
<section class="rule"><h3><b>5.1.4</b> Children</h3>
<p class="small">Apple asks: A privacy page that also covers them.</p>
<p>Your answer: nobody under 13. The privacy page says so.</p></section>
<section class="rule"><h3><b>5.1.5</b> Your place</h3>
<p>Only while Play nearby is on, and only to about 11 km.</p></section>
<section class="rule"><h3><b>5.2</b> Only what you may use</h3>
<p class="small">Apple asks: You need the right to everything in the app.</p>
<p>The chess engine is Stockfish, free under the GPL version 3. Three styles of pieces, the flags and three small parts of the program are other people's too, all free to use. The privacy page names the engine's and the pieces' makers. The Licenses page has every licence word for word, inside the app.</p></section>

<h2>Where this comes from</h2>
<ul class="src small">
<li><a href="https://developer.apple.com/app-store/review/guidelines/">Apple's App Review Guidelines</a></li>
<li><a href="https://developer.apple.com/support/offering-account-deletion-in-your-app/">Deleting an account inside the app</a></li>
<li><a href="https://github.com/official-stockfish/Stockfish#terms-of-use">Stockfish's terms of use</a></li>
<li><a href="steps.html">Back to the steps</a></li>
</ul>
</div>
</body>
</html>
