<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>The App Store, step by step · {{name}}</title>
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
<h1>The App Store, step by step</h1>
<p class="lead">What you do, in order. One line is one thing to do. The project itself is ready in the folder <b>ios</b>.</p>

<div class="sum">
<b>Cost</b><span>99 US dollars a year, from step 5 on. The four steps before it are free.</span>
<b>Time</b><span>You work about five hours. The company's D-U-N-S number can take a week if it has none yet. How long Apple checks a company, Apple does not say. Apple looks at most apps within two days.</span>
<b>Now</b><span>Nothing yet. The steps wait for the name, and the test build of step 2 is switched on with you, at the store sitting.</span>
</div>

<h2>Have this ready</h2>
<ul>
<li>The app's name, the seller and a support email: the same as for Google Play.</li>
<li>Your Apple Account, with your real first and last name in it and signing in with two factors switched on.</li>
<li>The company's D-U-N-S number, a number for companies. Dun &amp; Bradstreet gives it for free. Allow 5 working days for it, and 2 more until Apple has it.</li>
<li>A website of the company that everybody can open, and your email address at that same web address.</li>
<li>The right to sign contracts for the company. If you are not its owner, Apple asks for someone who confirms it.</li>
<li>A credit or debit card.</li>
<li>Your iPhone. You do not need a Mac.</li>
</ul>

<h2>The steps</h2>

<section class="step"><h3><i>1</i>Choose what only you can choose</h3>
<div class="chips"><span>You</span><span class="cost">Free</span><span>10 minutes</span></div>
<ul>
<li>The name, 30 letters at most. Now: {{name}}.</li>
<li>The word under the icon. Your pick: the whole name, once the name is final. A phone may cut a long word. Now: {{shortName}}.</li>
<li>The seller. Apple shows the legal name of the company. No other name is taken.</li>
<li>The support email. Everyone can see it. Now: <span class="ph">{{email|not filled in}}</span></li>
<li>The package name, such as com.yourname.chess. Apple calls it bundle ID. For Apple it has no underscore ( _ ) in it. It can never change once the app is uploaded. Now: <span class="ph">{{package|not filled in}}</span></li>
<li>Send them to Claude. They stand in one file, and every page and both apps take them from there.</li>
</ul></section>

<section class="step"><h3><i>2</i>Look at the app on a test iPhone</h3>
<div class="chips"><span>You</span><span class="cost">Free</span><span>5 minutes, then the machine works</span></div>
<ul>
<li>The test build is not switched on yet: that is yours to do, at the store sitting. Its file stands ready beside the project, as ios/iphone-test-build.yml, and goes into the folder .github/workflows then.</li>
<li>On github.com open the project and tap <b>Actions</b>.</li>
<li>Tap <b>iPhone test build</b>, then <b>Run workflow</b>.</li>
<li>Wait for the green tick and open that line.</li>
<li>At the bottom, under Artifacts, tap <b>iphone-pictures.html</b> and open the file.</li>
<li>You see the main screens on an iPhone, on the folding iPhone and on an iPad.</li>
<li>These are pictures. The app itself comes onto your own iPhone in step 9.</li>
</ul></section>

<section class="step"><h3><i>3</i>Read what Apple would say no to</h3>
<div class="chips"><span>You</span><span class="cost">Free</span><span>10 minutes</span></div>
<ul>
<li>Open the <a href="apple-rules.html">list of Apple's rules</a>. It says how the app meets each one, or what is missing.</li>
<li>Give Claude your answers to the ones marked <b>yours</b>.</li>
<li>Let Claude build the ones marked <b>missing</b>. Send nothing in before that.</li>
</ul></section>

<section class="step"><h3><i>4</i>Get the number for Google's sign in</h3>
<div class="chips"><span>You, then Claude</span><span class="cost">Free</span><span>10 minutes</span><span>Needs the package name</span></div>
<ul>
<li>On a computer go to console.firebase.google.com and open the app's project.</li>
<li>Tap the gear, then <b>Project settings</b>. Under <b>Your apps</b> tap <b>Add app</b> and choose Apple's sign.</li>
<li>Type the package name and tap <b>Register app</b>.</li>
<li>Download the file GoogleService-Info.plist. Send Claude the line after <b>CLIENT_ID</b> in it.</li>
<li>That number is no secret. Every copy of the app carries it.</li>
</ul></section>

<section class="step"><h3><i>5</i>Open the company's account at Apple</h3>
<div class="chips"><span>You</span><span class="cost">99 US dollars a year</span><span>30 minutes, then Apple checks the company</span></div>
<ul>
<li>Do this when the four steps before it are done. The year starts when you pay.</li>
<li>Go to developer.apple.com/programs/enroll and tap <b>Start your enrollment</b>.</li>
<li>Choose the company. Your answer: a company sells the app.</li>
<li>In your Apple Account your own legal first and last name stand. A nickname or the company's name there causes a delay.</li>
<li>Give the company's legal name and its D-U-N-S number. People see that legal name as the seller. Apple takes no trade name.</li>
<li>Give the company's website and your email address there.</li>
<li>Apple checks the company and writes to you. It may ask for papers of the company.</li>
<li>Then agree to Apple's terms and pay. If no mail has come 24 hours after paying, write to Apple.</li>
</ul></section>

<section class="step"><h3><i>6</i>Make the app's place at Apple</h3>
<div class="chips"><span>You</span><span class="cost">Free</span><span>30 minutes</span></div>
<ul>
<li>At developer.apple.com/account open <b>Identifiers</b>, tap the plus and choose <b>App IDs</b>.</li>
<li>Choose <b>Explicit</b> and type the package name.</li>
<li>Tick <b>Sign in with Apple</b>. Tap <b>Continue</b>, then <b>Register</b>.</li>
<li>At appstoreconnect.apple.com open <b>Apps</b>, tap the plus, then <b>New App</b>.</li>
<li>Choose iOS. Give the name, the language and that bundle ID.</li>
<li>Under SKU type any word of your own. Nobody sees it.</li>
<li>Tell Claude. Step 7 comes before the two ways to sign in are switched on.</li>
</ul></section>

<section class="step"><h3><i>7</i>Let Apple's sign in work on the website too</h3>
<div class="chips"><span>You, then Claude</span><span class="cost">Free</span><span>20 minutes</span></div>
<ul>
<li>An account opened with Apple on the iPhone has to open on the website and on Android too. So Apple's sign in goes on everywhere at once, with one switch.</li>
<li>At developer.apple.com/account open <b>Identifiers</b>, tap the plus and choose <b>Services IDs</b>. Give it a name and an identifier of its own.</li>
<li>Open it, tick <b>Sign in with Apple</b>, tap <b>Configure</b> and choose the app of step 6.</li>
<li>Under <b>Website URLs</b> give the website's address, and this return address: https://chess-trainer-d3664.firebaseapp.com/__/auth/handler</li>
<li>Open <b>Keys</b>, tap the plus, tick <b>Sign in with Apple</b> and choose the same app. Download the key. That works only once. Keep it in your password manager.</li>
<li>At console.firebase.google.com open <b>Authentication</b>, then <b>Sign-in method</b>, and switch on <b>Apple</b>. Type the Services ID, your team ID, the key's ID and the key itself.</li>
<li>Never put the key in a file of the project or in a chat. Nobody else may have it.</li>
<li>Download Apple's own logo for its button: at developer.apple.com/design/resources, under Sign in with Apple, the logo files. Apple allows no other logo there, and nobody may draw one.</li>
<li>Give Claude the black logo for a button with a title, as an SVG file. It goes beside the app's icons under the name siwa-logo-black.svg.</li>
<li>Tell Claude. Claude then switches both ways to sign in on.</li>
</ul></section>

<section class="step"><h3><i>8</i>Have it signed and uploaded</h3>
<div class="chips"><span>You, then Claude</span><span class="cost">Free</span><span>15 minutes of yours</span></div>
<ul>
<li>GitHub's free Mac can do this. For a private project it is free for about 190 minutes a month. It needs a key from you. You set the signing keys yourself, at the store sitting.</li>
<li>In App Store Connect open <b>Users and Access</b>, then <b>Integrations</b>. The first time you ask for access, and Apple looks at that.</li>
<li>Tap <b>Generate API Key</b> and choose the role Claude names.</li>
<li>Download the key. That works only once. Keep it in your password manager.</li>
<li>On github.com put it where Claude shows you, under <b>Settings</b>, <b>Secrets</b>. Nobody can read it there.</li>
<li>Never put the key in a file of the project or in a chat. Nobody else may have it.</li>
<li>This part is not written yet. It can only be tried once the account is there.</li>
</ul></section>

<section class="step"><h3><i>9</i>Try it on your own iPhone</h3>
<div class="chips"><span>You</span><span class="cost">Free</span><span>An evening</span></div>
<ul>
<li>Get Apple's app <b>TestFlight</b> from the App Store.</li>
<li>In App Store Connect open the app, then <b>TestFlight</b>, and add yourself under <b>Internal Testing</b>.</li>
<li>Up to 100 people of your own team can test like this before Apple has looked at it.</li>
<li>Open the invitation on the iPhone and tap <b>Install</b>.</li>
<li>The iPhone app starts empty. Sign in, and your progress comes from your account.</li>
<li>Try: signing in with Google and with Apple, a YouTube link and back, a photo of a board, a game against a friend, and everything once more in airplane mode.</li>
</ul></section>

<section class="step"><h3><i>10</i>Fill in the app's page</h3>
<div class="chips"><span>You, with Claude's texts</span><span class="cost">Free</span><span>1 hour</span></div>
<ul>
<li>Copy the texts, the pictures and the answers to Apple's questions from the folder <b>store</b>.</li>
<li>Under App Review Information give Apple a way to see every part: a test account, or how to do without one.</li>
<li>Countries: United States only at first. Your answer.</li>
<li>Apple still asks once if you are a trader, someone who does this as a business. Apple does not decide that for you. Its page says: who sells only outside the European Union does not act as a trader on the App Store.</li>
<li>A trader's address, phone number and email are shown in the European Union. Not needed until a country there is added.</li>
</ul></section>

<section class="step"><h3><i>11</i>Send it in</h3>
<div class="chips"><span>You</span><span class="cost">Free</span><span>10 minutes, then a day or two</span></div>
<ul>
<li>Tap <b>Add for Review</b>, then <b>Submit</b>.</li>
<li>Apple looks at half of all apps within 24 hours and at nine of ten within 48 hours.</li>
<li>If the answer is no, it names the rule. Send that to Claude.</li>
<li>If the answer is yes, choose the day it comes out.</li>
</ul></section>

<section class="step"><h3><i>12</i>After that</h3>
<div class="chips"><span>Claude, and you once a year</span></div>
<ul>
<li>The whole app is inside the iPhone app. A new version of the website does not reach it by itself: Claude uploads a new one, and Apple looks at it again.</li>
<li>The 99 dollars come back every year. If you stop, nobody can download the app any more. Who has it keeps it.</li>
<li><b>April 2027.</b> From then on Apple wants pictures of the folding iPhone (iPhone Duo) too, its outside and its inside. Before you upload anything after that date, add them from the folder <b>store</b>.</li>
</ul></section>

<h2>Not finished yet</h2>
<ul>
<li>Nobody has seen it build. The first run of step 2 shows that, once the test build is switched on.</li>
<li>What Apple's rules still ask for stands in the <a href="apple-rules.html">list</a>.</li>
<li>Signing in is switched off inside the iPhone app until steps 4, 6 and 7 are done. Until then it has no account and no online games.</li>
<li>Apple's sign in is built and switched off. Apple allows no logo on its button but its own file. You download it in step 7, and the switch stays off until it is there.</li>
<li>Texas, and California from January 2027, make Apple tell the app the age group of its user. The part that reads it is built and switched off. It needs <b>Declared Age Range</b> ticked beside Sign in with Apple in step 6. Claude switches it on after that, and you try it in step 8.</li>
<li>An invite link opens the website, not the iPhone app. Changing that needs your account.</li>
<li>Without an account the progress stands only in the app on that phone. Who deletes the app deletes it.</li>
</ul>

<h2>Where this comes from</h2>
<p class="small">Read on 23 and 24 December 2026. Apple's pages were opened and read here. GitHub's page was read in its own source text on github.com. The last two lines, Google's pages, could not be opened from here, so their words were read through a web search. Look at the prices again before you pay.</p>
<ul class="src small">
<li><a href="https://developer.apple.com/programs/enroll/">The account, the 99 dollars, whose name people see</a></li>
<li><a href="https://developer.apple.com/help/account/membership/program-enrollment/">How Apple checks a company</a></li>
<li><a href="https://developer.apple.com/support/D-U-N-S/">The D-U-N-S number</a></li>
<li><a href="https://developer.apple.com/help/account/identifiers/register-an-app-id/">The bundle ID</a></li>
<li><a href="https://developer.apple.com/help/account/capabilities/configure-sign-in-with-apple-for-the-web/">Apple's sign in on a website</a></li>
<li><a href="https://developer.apple.com/help/account/keys/create-a-private-key/">The key for Apple's sign in</a></li>
<li><a href="https://developer.apple.com/design/human-interface-guidelines/sign-in-with-apple">The look of Apple's button</a></li>
<li><a href="https://developer.apple.com/help/app-store-connect/create-an-app-record/add-a-new-app/">The app's place at Apple</a></li>
<li><a href="https://developer.apple.com/help/app-store-connect/get-started/app-store-connect-api/">The key for uploading</a></li>
<li><a href="https://developer.apple.com/testflight/">TestFlight</a></li>
<li><a href="https://developer.apple.com/distribute/app-review/">How long Apple looks at an app</a></li>
<li><a href="https://developer.apple.com/help/app-store-connect/manage-compliance-information/manage-european-union-digital-services-act-trader-requirements/">Traders in the European Union</a></li>
<li><a href="https://developer.apple.com/support/renewal/">When you stop paying</a></li>
<li><a href="https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications/">Pictures, and the folding iPhone from April 2027</a></li>
<li><a href="https://docs.github.com/en/billing/concepts/product-billing/github-actions">GitHub's free machines</a></li>
<li><a href="https://firebase.google.com/docs/auth/ios/google-signin">The number for Google's sign in</a></li>
<li><a href="https://firebase.google.com/docs/auth/web/apple">Apple's sign in at Google's service</a></li>
</ul>
</div>
</body>
</html>
