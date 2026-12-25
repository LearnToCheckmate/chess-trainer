<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Your own address, step by step · {{name}}</title>
<!-- For Kunal, on his phone: one line is one thing to do. Written from steps.html.tpl by node gates/app-settings.js write. Not linked from the app. [WB15, batch 18 #557, B29; story US-R431]
     EVERY STEP CARRIES THREE THINGS THAT GATE 614 READS (TC-WB15l, m): the one button it is about (class tap), where the app opens once the step is done (data-opens: former, own), and its way
     back. At no step may the app open nowhere, and the project is closed last, when both addresses have been seen to answer. Beside each step stand the pages it was read against, and how. -->
<style>
:root{--bg:#0f1217;--card:#171c25;--ac:#6ea8fe;--ac2:#9cc1ff;--tx:#e7ecf3;--mut:#a9b4c4;--bd:rgba(255,255,255,.12);--gold:#ffd27a;--ok:#9be0b0}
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
.chips .tap{border-color:rgba(255,210,122,.5);color:var(--gold)}
.where,.back,.look{border-left:3px solid var(--ok);padding:2px 0 2px 10px;margin:10px 0 0;font-size:16px}
.back{border-color:var(--gold)}.look{border-color:var(--ac)}
.where b{color:var(--ok)}.back b{color:var(--gold)}.look b{color:var(--ac2)}
.fields{display:grid;margin:8px 0;padding:10px 12px;border:1px solid var(--bd);border-radius:10px;background:rgba(255,255,255,.03)}
.fields span{font-size:15px;color:var(--mut)}
.fields b{font:600 17px/1.4 ui-monospace,Menlo,Consolas,monospace;color:#fff;overflow-wrap:normal;margin:0 0 8px}
.fields b:last-child{margin:0}
@media(min-width:560px){.fields{grid-template-columns:max-content 1fr;gap:4px 18px}.fields b{margin:0}}
.read{font-size:15px;color:var(--mut);margin:8px 0 0}
.read a{display:inline-flex;align-items:center;min-height:44px;margin-right:12px}
.small{font-size:15px;color:var(--mut)}
/* an address stands in pieces that end at a slash: a line may end there, and nowhere inside a piece */
.ad{white-space:nowrap}
@media(max-width:340px){.ad{font-size:16px}}
</style>
</head>
<body>
<div class="wrap">
<h1>Your own address, step by step</h1>
<p class="lead">What you do, in order. One line is one thing to do. At the end the app comes from Cloudflare at your own address, and only you and Claude can read the code.</p>

<div class="sum">
<b>Cost</b><span>Nothing. Only the address itself costs, once a year.</span>
<b>Time</b><span>You work 15 to 20 minutes. After step 6 Claude builds and tests, which takes some hours. The rest comes after that.</span>
<b>Now</b><span>The address is yours: <span class="ad">{{nextHost}}</span>. Nothing else is done yet. Begin with step 1.</span>
</div>

<p>In this order the app always opens somewhere, and each step says where. If a step fails, stop. The app still opens where the step before it said.</p>

<h2>Have this ready</h2>
<ul>
<li>Your address, <span class="ad">{{nextHost}}</span>. It is in your Cloudflare account since 24 December 2026.</li>
<li>That account at <span class="ad">dash.cloudflare.com</span>, and your sign in at <span class="ad">github.com</span> and at Google.</li>
<li>A computer is easier. A phone works too.</li>
</ul>

<h2>The steps</h2>

<section class="step" data-opens="former"><h3><i>1</i>Connect Cloudflare to the project</h3>
<div class="chips"><span>You</span><span>3 minutes</span><span class="tap">Import an existing Git repository</span></div>
<ul>
<li>At <span class="ad">dash.cloudflare.com</span> open <b>Workers &amp; Pages</b>.</li>
<li>Tap <b>Create application</b>. Cloudflare shows its newer kind first. At the bottom of that page tap <b>Get started</b>, or <b>Continue to Pages</b>.</li>
<li>Tap <b>Import an existing Git repository</b>, then <b>GitHub</b>.</li>
<li>GitHub asks what Cloudflare may read. Choose <b>Only select repositories</b> and pick {{formerFolder}}. Tap <b>Install &amp; Authorize</b>.</li>
<li>Pick {{formerFolder}} in the list and tap <b>Begin setup</b>. Step 2 is on the page that opens.</li>
</ul>
<p class="where"><b>The app opens at</b> <span class="ad">{{formerDomain}}/</span><wbr><span class="ad">{{formerFolder}}</span>, as before.</p>
<p class="back"><b>The way back:</b> close the page. Nothing has changed.</p>
<p class="read">Read in their source text: <a href="https://developers.cloudflare.com/pages/get-started/git-integration/">Cloudflare, Git</a><a href="https://developers.cloudflare.com/pages/configuration/git-integration/github-integration/">Cloudflare, GitHub</a></p></section>

<section class="step" data-opens="former"><h3><i>2</i>Set the folder</h3>
<div class="chips"><span>You</span><span>2 minutes</span><span class="tap">Save and Deploy</span></div>
<ul>
<li>Fill in these four and nothing else:</li>
</ul>
<div class="fields"><span>Production branch</span><b>main</b><span>Build command</span><b>node build.js</b><span>Build output directory</span><b>www</b><span>Root directory (advanced), Path</span><b>host</b></div>
<ul>
<li>Do not leave out the last one. Without it Cloudflare takes a folder of ours for one of its own, and stops.</li>
<li>Tap <b>Save and Deploy</b>. It takes a minute or two.</li>
<li>Cloudflare shows an address that ends in <span class="ad">pages.dev</span>. Open it. You see the app's Home. Signing in does not work there, and that is right.</li>
</ul>
<p class="where"><b>The app opens at</b> <span class="ad">{{formerDomain}}/</span><wbr><span class="ad">{{formerFolder}}</span>, as before. The other one is only for this look.</p>
<p class="back"><b>The way back:</b> in that project at Cloudflare tap Settings, General, Delete project. If it stops in red, send Claude its last lines.</p>
<p class="read">Read in their source text: <a href="https://developers.cloudflare.com/pages/configuration/build-configuration/">Cloudflare, the four fields</a><a href="https://developers.cloudflare.com/pages/functions/get-started/">Cloudflare, the folder it would take</a></p></section>

<section class="step" data-opens="former"><h3><i>3</i>Let it build only what is finished</h3>
<div class="chips"><span>You</span><span>1 minute</span><span class="tap">Branch control</span></div>
<ul>
<li>In the same project tap <b>Settings</b>, then <b>Build</b>, then <b>Branch control</b>.</li>
<li>Set <b>Preview branch</b> to <b>None</b> and save.</li>
<li>Without this, all work in progress gets an address of its own that anybody can open.</li>
</ul>
<p class="where"><b>The app opens at</b> <span class="ad">{{formerDomain}}/</span><wbr><span class="ad">{{formerFolder}}</span>, as before.</p>
<p class="back"><b>The way back:</b> none needed.</p>
<p class="read">Read in its source text: <a href="https://developers.cloudflare.com/pages/configuration/branch-build-controls/">Cloudflare, branches</a></p></section>

<section class="step" data-opens="former"><h3><i>4</i>Set your address</h3>
<div class="chips"><span>You</span><span>3 minutes, then waiting</span><span class="tap">Set up a custom domain</span></div>
<ul>
<li>In the same project tap <b>Custom domains</b>, then <b>Set up a custom domain</b>.</li>
<li>Type <b><span class="ad">{{nextHost}}</span></b> without https:// and tap <b>Continue</b>. It shows you one line, the DNS record. Confirm it.</li>
<li>Then open your address's own page at Cloudflare: <b>SSL/TLS</b>, <b>Edge Certificates</b>. Switch on <b>Always Use HTTPS</b>.</li>
<li>If you do not see that switch, look under <b>SSL/TLS</b>, <b>Overview</b> first. It is not shown while the encryption mode there is <b>Off</b>. Cloudflare advises <b>Full (strict)</b>.</li>
<li>Open your address. You see the app's Home. If not yet, wait and try again.</li>
<li>Bought somewhere else? Then Cloudflare asks for one more thing first. Send Claude a picture of it.</li>
</ul>
<p class="where"><b>The app opens at</b> <span class="ad">{{formerDomain}}/</span><wbr><span class="ad">{{formerFolder}}</span>, as before. Your own address shows a copy that starts empty.</p>
<p class="back"><b>The way back:</b> under Custom domains tap the three dots beside it, then Remove domain.</p>
<p class="read">Read in their source text: <a href="https://developers.cloudflare.com/pages/configuration/custom-domains/">Cloudflare, your address</a><a href="https://developers.cloudflare.com/ssl/edge-certificates/additional-options/always-use-https/">Cloudflare, HTTPS</a><a href="https://developers.cloudflare.com/ssl/origin-configuration/ssl-modes/">Cloudflare, the encryption mode</a></p></section>

<section class="step" data-opens="former"><h3><i>5</i>Allow signing in there</h3>
<div class="chips"><span>You</span><span>3 minutes</span><span class="tap">Add domain</span></div>
<ul>
<li>At <span class="ad">console.firebase.google.com</span> open the app's project.</li>
<li>Tap <b>Authentication</b>, then <b>Settings</b>, then <b>Authorized domains</b>.</li>
<li>Tap <b>Add domain</b>. Type <b><span class="ad">{{nextHost}}</span></b> without https:// and without a / at its end.</li>
<li>Leave the ones that stand there, <span class="ad">{{formerDomain}}</span> above all.</li>
</ul>
<p class="look"><b>Look:</b> open your own address and sign in there. If it says no, stop here and tell Claude. Google's key for the app can have a list of addresses too, and yours then goes on it.</p>
<p class="where"><b>The app opens at</b> <span class="ad">{{formerDomain}}/</span><wbr><span class="ad">{{formerFolder}}</span>, as before.</p>
<p class="back"><b>The way back:</b> take that line out again.</p>
<p class="read">Google's page could not be opened from here. It was read elsewhere on 24 December 2026, and these names were right. If one reads differently, send Claude a picture. <a href="https://firebase.google.com/docs/auth/web/google-signin">Google, signing in</a></p></section>

<section class="step" data-opens="former own"><h3><i>6</i>Give Claude the address</h3>
<div class="chips"><span>You, then Claude</span><span>1 minute, then some hours</span><span class="tap">Open it with my progress</span></div>
<ul>
<li>Send Claude: "The new address opens".</li>
<li>Claude changes two lines in one file, builds, runs every test and lands it.</li>
<li>Then open the app at <span class="ad">{{formerDomain}}/</span><wbr><span class="ad">{{formerFolder}}</span> on your phone. It says <b>We have a new home</b>.</li>
<li>Tap <b>Open it with my progress</b>. Your lessons, puzzles, games and settings are at your own address now. Sign in there once on each device.</li>
<li>From the icon on your Home Screen the app says three steps instead. Follow them.</li>
</ul>
<p class="where"><b>The app opens at</b> your own address, and at <span class="ad">{{formerDomain}}/</span><wbr><span class="ad">{{formerFolder}}</span> too.</p>
<p class="back"><b>The way back:</b> tell Claude. Claude changes the two addresses round, and the same tap brings your progress back.</p>
<p class="read">Nobody else's page: this part is the app's own.</p></section>

<section class="step" data-opens="former own"><h3><i>7</i>Open the small project for today's address</h3>
<div class="chips"><span>You, then Claude, then you</span><span>3 minutes</span><span class="tap">Create repository</span></div>
<ul>
<li>Open <a href="https://github.com/new?owner={{formerAccount}}&amp;name={{formerDomain}}&amp;visibility=public">this page of GitHub</a>. It is filled in: the name is <span class="ad">{{formerDomain}}</span>. Change nothing and tap <b>Create repository</b>.</li>
<li>At <span class="ad">github.com/</span><wbr><span class="ad">settings/</span><wbr><span class="ad">installations</span> tap <b>Configure</b> beside Claude. Under Repository access add the small project and tap <b>Save</b>. If it says All repositories, leave it.</li>
<li>Tell Claude to fill it. The finished app goes in, and nothing else.</li>
<li>In the small project tap <b>Settings</b>, then <b>Pages</b>. Choose <b>Deploy from a branch</b>, then <b>main</b> and <b>/ (root)</b>. Tap <b>Save</b>.</li>
</ul>
<p class="look"><b>Look:</b> wait ten minutes and open <span class="ad">{{formerDomain}}</span>. It says "This page is not here". That is right: the small project answers.</p>
<p class="where"><b>The app opens at</b> your own address, and at <span class="ad">{{formerDomain}}/</span><wbr><span class="ad">{{formerFolder}}</span> too.</p>
<p class="back"><b>The way back:</b> nothing hangs on the small project yet. Leave it, or delete it under its Settings.</p>
<p class="read">Read in their source text: <a href="https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-new-repository">GitHub, a new project</a><a href="https://docs.github.com/en/apps/using-github-apps/reviewing-and-modifying-installed-github-apps">GitHub, who may read it</a><a href="https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site">GitHub, its page</a></p></section>

<section class="step" data-opens="former own"><h3><i>8</i>Close the project</h3>
<div class="chips"><span>You</span><span>2 minutes, then one look</span><span class="tap">Change visibility</span></div>
<p>Do this last, when both addresses of step 6 open.</p>
<ul>
<li>Before all else look at the list of copies that others keep. At <span class="ad">github.com</span> open {{formerFolder}}, then <b>Insights</b>, then <b>Forks</b>.</li>
<li>Each of them stays open to everybody. GitHub says: "Current forks will remain public". If one stands there, tell Claude before you go on.</li>
<li>This page closes with the project. Take a picture of this step first.</li>
<li>In the project tap <b>Settings</b>. At the very bottom, under Danger Zone, tap <b>Change visibility</b>.</li>
<li>GitHub says "Select a visibility". Choose private.</li>
<li>It asks whether this is the right project. If it names {{formerFolder}}, confirm.</li>
<li>Tap <b>I have read and understand these effects</b>, then <b>Make this repository private</b>.</li>
</ul>
<p class="look"><b>Look now:</b> open <span class="ad">{{formerDomain}}/</span><wbr><span class="ad">{{formerFolder}}/</span><wbr><span class="ad">look</span> in a private tab. After ten minutes at most it says "This page is not here", and its button opens the app. Only the small project has that page. Until then GitHub may show a 404 of its own. GitHub's pages do not say in words that the small project takes over, so this look is the proof.</p>
<p class="where"><b>The app opens at</b> your own address all the time, and at <span class="ad">{{formerDomain}}/</span><wbr><span class="ad">{{formerFolder}}</span> from the small project.</p>
<p class="back"><b>The way back,</b> if it says anything else after ten minutes: at the same place tap Change visibility again, choose public, confirm as before, then Make this repository public. Under Settings, Pages, choose Deploy from a branch, main and / (root), and tap Save. Then tell Claude.</p>
<p class="read">Read in their source text: <a href="https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/managing-repository-settings/setting-repository-visibility">GitHub, private</a><a href="https://docs.github.com/en/repositories/viewing-activity-and-data-for-your-repository/understanding-connections-between-repositories">GitHub, the list of copies</a><a href="https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages">GitHub, its pages</a><a href="https://docs.github.com/en/pages/getting-started-with-github-pages/unpublishing-a-github-pages-site">GitHub, a page that comes back</a></p></section>

<h2>What is different after that</h2>
<ul>
<li><b>The address.</b> A new version is at your own address some minutes after Claude lands it. Claude sends the same one to the small project, with one command.</li>
<li><b>GitHub's machines.</b> They build the test apps for the two stores. A private project gets 12 dollars' worth of them a month for free: about 2,000 minutes for Android, or about 190 on the Mac for the iPhone. After that they stop until the next month, unless a card is on file there.</li>
<li><b>Links to the code</b> in Claude's notes open for you when you are signed in at GitHub, and for nobody else.</li>
<li><b>The pages made for you</b>, this one and the steps and forms for the two stores, open at today's address as long as the project is open. After that ask Claude, who puts up the one you need for you alone.</li>
<li><b>Files read by a public address:</b> none. The app, its pages, the gallery, the tests and the stores' forms were searched. A test keeps it so.</li>
<li><b>The chess engine's own code</b> is at its makers' projects. The link on the Licenses page leads there and stays.</li>
<li><b>Stars and followers</b> of the project are gone. What somebody has copied before stays with them, and a copy at GitHub stays open to everybody.</li>
<li><b>Icons on a Home Screen</b> keep opening the address they were made at. That is why today's address stays.</li>
</ul>

<h2>Not finished, or not proven</h2>
<ul>
<li>Nobody has walked these steps yet. The folder was tried here behind a copy of Cloudflare's rules, not at Cloudflare.</li>
<li>That the small project answers at <span class="ad">{{formerDomain}}/</span><wbr><span class="ad">{{formerFolder}}</span> once the large one is private: GitHub does not say it in words. It is tried with a small test project before step 7, and step 8 has the look and the way back.</li>
<li>Cloudflare advises its newer kind of project for new websites. The one in step 1 is still offered, and these steps are for it. If its link is gone, stop and tell Claude. The folder fits the newer kind too.</li>
<li>Leave Cloudflare's counter of visitors (Web Analytics) and its Bot Fight Mode off. The privacy page says there are no trackers.</li>
</ul>

<h2>Where this comes from</h2>
<p class="small">Read on 24 December 2026. The pages of Cloudflare and of GitHub could not be opened from here. Their text was read in the source both publish on <span class="ad">github.com</span> (cloudflare/cloudflare-docs and github/docs). Google's page could not be read from here at all. The same day, elsewhere, every step was read line by line against the live pages of all three. Look at the names of the buttons as you go: they change.</p>
<p class="read"><a href="https://developers.cloudflare.com/pages/configuration/serving-pages/">Cloudflare, how it serves a folder</a><a href="https://developers.cloudflare.com/pages/platform/limits/">Cloudflare, limits</a><a href="https://developers.cloudflare.com/web-analytics/get-started/">Cloudflare, its counter</a><a href="https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits">GitHub, no online business</a><a href="https://docs.github.com/en/billing/concepts/product-billing/github-actions">GitHub's machines</a><a href="https://docs.github.com/en/repositories/creating-and-managing-repositories/renaming-a-repository">GitHub, why nothing is renamed</a></p>
</div>
</body>
</html>
