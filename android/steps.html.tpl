<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Google Play, step by step · {{name}}</title>
<!-- For Kunal, on his phone: one line is one thing to do. Written from steps.html.tpl by node gates/app-settings.js write. Not linked from the app. -->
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
</style>
</head>
<body>
<div class="wrap">
<h1>Google Play, step by step</h1>
<p class="lead">What you do, in order. One line is one thing to do. The project itself is ready in the folder <b>android</b>.</p>

<div class="sum">
<b>Cost</b><span>25 US dollars, once. Everything else is free.</span>
<b>Time</b><span>Count on four to five weeks. You work about four hours; the rest is waiting for testers and for Google.</span>
<b>Now</b><span>You can do step 3 today. The others wait for the name.</span>
</div>

<h2>Have this ready</h2>
<ul>
<li>The app's name, the seller's name and a support email.</li>
<li>Your ID, and a credit or debit card in your own name. Google takes no prepaid card.</li>
<li>An Android phone. A borrowed one is fine.</li>
<li>A computer, for step 6 only.</li>
<li>12 people with an Android phone who keep the test app for 14 days.</li>
</ul>

<h2>The steps</h2>

<section class="step"><h3><i>1</i>Choose what only you can choose</h3>
<div class="chips"><span>You</span><span class="cost">Free</span><span>10 minutes</span></div>
<ul>
<li>The name. Under the icon there is room for 12 letters. Now: {{name}}, {{shortName}}.</li>
<li>The seller: the name people see. Now: <span class="ph">{{seller|not filled in}}</span></li>
<li>The support email. Everyone can see it. Now: <span class="ph">{{email|not filled in}}</span></li>
<li>The package name, such as com.yourname.chess. Nobody sees it, and it can never change once the app is out. Now: <span class="ph">{{package|not filled in}}</span></li>
<li>Send the four to Claude. They stand in one file, and every page and both apps take them from there.</li>
</ul></section>

<section class="step"><h3><i>2</i>Decide on your own web address first</h3>
<div class="chips"><span>You</span><span>Before step 7</span></div>
<ul>
<li>The Android app opens the website. Today that is {{host}}.</li>
<li>If the address changes later, the app needs a new upload.</li>
<li>With an address of your own, step 8 is simpler too.</li>
</ul></section>

<section class="step"><h3><i>3</i>Look at the test app</h3>
<div class="chips"><span>You</span><span class="cost">Free</span><span>10 minutes</span></div>
<ul>
<li>On github.com open the project and tap <b>Actions</b>.</li>
<li>Tap <b>Android test build</b>, then <b>Run workflow</b>.</li>
<li>Wait for the green tick and open that line.</li>
<li>At the bottom, under Artifacts, tap <b>test-app.apk</b> on the Android phone.</li>
<li>Open the file and allow the install.</li>
<li>A bar with the web address shows at the top. That is right for a test. It goes away in step 8.</li>
</ul></section>

<section class="step"><h3><i>4</i>Open your account at Google</h3>
<div class="chips"><span>You</span><span class="cost">25 US dollars, once</span><span>30 minutes, then Google checks your ID</span></div>
<ul>
<li>Go to play.google.com/console/signup and sign in with your Google account.</li>
<li>Choose <b>personal</b> or <b>organization</b>. A personal one can become an organization later, never the other way.</li>
<li>Personal: people see your legal name, your country and your email. You need the 12 testers of step 9.</li>
<li>Organization: you need a D-U-N-S number, a number for companies. No 12 testers.</li>
<li>Google asks if you are a trader, someone who does this as a business. It does not decide that for you. From 1 March 2027 a trader's phone number and address are shown to everyone, also for a personal account.</li>
<li>Pay the 25 dollars and send your ID.</li>
<li>Put Google's Play Console app on the Android phone and sign in there. Personal accounts have to.</li>
</ul></section>

<section class="step"><h3><i>5</i>Fill in the app's page</h3>
<div class="chips"><span>You, with Claude's texts</span><span class="cost">Free</span><span>1 hour</span></div>
<ul>
<li>In the Play Console tap <b>Create app</b>. Give the name, choose free.</li>
<li>Copy the texts, the pictures and the answers to Google's forms from the folder <b>store</b>.</li>
<li>Give the address of the privacy page and of the delete account page.</li>
</ul></section>

<section class="step"><h3><i>6</i>Make the signed file</h3>
<div class="chips"><span>You, on a computer</span><span class="cost">Free</span><span>1 hour the first time</span></div>
<ul>
<li>Install Android Studio from developer.android.com/studio.</li>
<li>On github.com tap <b>Code</b>, then <b>Download ZIP</b>. Unpack it.</li>
<li>In Android Studio open the folder <b>android</b> inside it.</li>
<li>Menu <b>Build</b>, then <b>Generate Signed Bundle / APK</b>, then <b>Android App Bundle</b>.</li>
<li>Under Key store path tap <b>Create new</b>. Pick a password. Set 25 years or more.</li>
<li>Save that key file outside the project, and keep it and its password in your password manager.</li>
<li>Never put the key file on GitHub. The project is public.</li>
<li>Choose <b>release</b> and tap <b>Create</b>. You get app-release.aab.</li>
</ul></section>

<section class="step"><h3><i>7</i>Upload it as a closed test</h3>
<div class="chips"><span>You</span><span class="cost">Free</span><span>30 minutes</span></div>
<ul>
<li>In the Play Console open <b>Closed testing</b> and make a release.</li>
<li>Upload app-release.aab.</li>
<li>Leave App signing as it is: Google keeps the key that counts. If you lose yours, Google can give you a new one.</li>
<li>Add the email addresses of your 12 testers.</li>
</ul></section>

<section class="step"><h3><i>8</i>Tie the website and the app together</h3>
<div class="chips"><span>You, then Claude</span><span class="cost">Free</span><span>10 minutes</span></div>
<ul>
<li>In the Play Console open <b>App signing</b>.</li>
<li>Copy the code called <b>SHA-256 certificate fingerprint</b> of the app signing key.</li>
<li>Send it to Claude. It goes into the file assetlinks.json, which has to stand at {{domain}}/.well-known/assetlinks.json.</li>
<li>With today's address that is another GitHub project, named {{domain}}. With an address of your own it is this one.</li>
<li>Open the test app again. The bar with the address is gone.</li>
</ul></section>

<section class="step"><h3><i>9</i>Let 12 people test for 14 days</h3>
<div class="chips"><span>Your testers</span><span class="cost">Free</span><span>14 days in a row</span></div>
<ul>
<li>Send them the link from the Play Console.</li>
<li>Each one says yes to the test and installs the app.</li>
<li>At least 12 have to stay in for 14 days without a break. Ask 15, in case some leave.</li>
<li>Only personal accounts need this step. Google asks it of every one opened after 13 November 2023.</li>
</ul></section>

<section class="step"><h3><i>10</i>Ask to go public</h3>
<div class="chips"><span>You</span><span class="cost">Free</span><span>30 minutes, then up to a week, sometimes more</span></div>
<ul>
<li>On the Dashboard tap <b>Apply for production</b> and answer the questions about the test.</li>
<li>Google writes back, usually within seven days.</li>
<li>Then choose the countries and send the release in.</li>
<li>Google looks at it once more. For new accounts that can take seven days or longer.</li>
</ul></section>

<section class="step"><h3><i>11</i>After that</h3>
<div class="chips"><span>Claude</span></div>
<ul>
<li>A new version of the website is in the Android app at once. Nothing to upload.</li>
<li>A new upload is needed when the name, the icon, the colours or the address change.</li>
<li>Google also raises the Android version it asks for. Since 31 August 2026 that is Android 16, which this project has.</li>
</ul></section>

<h2>Two dates to know</h2>
<ul>
<li><b>April 2027.</b> From then on Google wants three pictures from a folding phone with every new app and every new version, beside two from a normal phone. Before you upload anything after that date, add them from the folder <b>store</b>.</li>
<li>From then on the app must also fill every screen, and keep its place when the phone is folded, turned or resized. The project lets the app turn and resize. Ask Claude if the screens have passed that test.</li>
<li><b>August 2027.</b> From then on a new app or a new version must be made for Android 17. This project is made for Android 16. Before you upload anything after that date, ask Claude for the change and a new test build.</li>
</ul>

<h2>Not finished yet</h2>
<ul>
<li>Nobody has seen it build. The first run of step 3 shows that.</li>
<li>Google asks every app where players can write to each other for a way to report and to block a player. The app has a chat in online games and no such button yet.</li>
<li>Pro is not on sale. If you sell it inside the Android app, Google asks for its own way of paying.</li>
<li>Holding the icon offers Play, Puzzles, Review and Discover. Each opens its screen once the app knows these four addresses. Until then they open Home.</li>
</ul>

<h2>Where this comes from</h2>
<p class="small">Read on 23 December 2026. The pages of support.google.com could not be opened from here, so their words were read through a web search. Look at them again before you pay.</p>
<ul class="src small">
<li><a href="https://support.google.com/googleplay/android-developer/answer/6112435">The account, the 25 dollars, the ID</a></li>
<li><a href="https://support.google.com/googleplay/android-developer/answer/13634885">Personal or organization</a></li>
<li><a href="https://support.google.com/googleplay/android-developer/answer/10788890">What people see about you</a></li>
<li><a href="https://support.google.com/googleplay/android-developer/answer/17594752">Traders, from 1 March 2027</a></li>
<li><a href="https://support.google.com/googleplay/android-developer/answer/14151465">12 testers for 14 days</a></li>
<li><a href="https://support.google.com/googleplay/android-developer/answer/9859751">How long Google looks at an app</a></li>
<li><a href="https://support.google.com/googleplay/android-developer/answer/9876937">Reporting and blocking players</a></li>
<li><a href="https://support.google.com/googleplay/android-developer/answer/9858738">Google's own way of paying</a></li>
<li><a href="https://developer.android.com/studio/publish/app-signing">Signing and the key (read in full)</a></li>
<li><a href="https://developer.android.com/training/app-links/configure-assetlinks">The ownership file (read in full)</a></li>
<li><a href="https://developer.android.com/google/play/requirements/target-sdk">Android 16 (read in full)</a></li>
<li><a href="https://developer.android.com/blog/posts/google-play-adaptive-quality-standards">Folding phones and Android 17, the two dates (read in full)</a></li>
<li><a href="https://docs.github.com/en/billing/concepts/product-billing/github-actions">GitHub's free machines (its source, read in full)</a></li>
</ul>
</div>
</body>
</html>
