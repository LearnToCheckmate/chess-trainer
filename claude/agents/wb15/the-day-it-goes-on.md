# WB15: the day the app gets its own place

Job the-app-is-served-from-its-own-place-and-the-code-goes-private-2026-12-24, his answer A to question 315 (private, together with the new address). Story US-R431, gate 614.
Batch 18, #557, builder seat B29, 24 Dec 2026. HIS steps are the page `host/steps.html`; this file is for whoever builds on that day.

## What stands, all of it off

| what | where | made by |
|---|---|---|
| the folder for the host, 294 files, 12 MB | `host/www` (not in git) | `node host/build.js`; Cloudflare runs the same line in the folder `host` |
| the list of its files, with sizes | `host/files.tsv` | every real build writes the sizes; a new name only `node host/build.js accept`, by somebody who has looked |
| what the host is told | `_headers` in that folder | `host/build.js`, which says why each line is there |
| the files of the small public repository | sent, never kept here | `node host/build.js old` |
| his page, accepted 24 Dec: the orchestrator read it line by line against the live pages of Cloudflare, GitHub and Firebase | `host/steps.html` from `steps.html.tpl` | `node gates/app-settings.js write` |

ONE SWITCH: `app-settings.json`, `address` and `formerAddress` (WB4's pair). `nextAddress` holds the address he bought on 24 Dec 2026; the forms and the Android project for the stores and his own page of steps
name it already, the app and its pages do not. Today nothing in the app or on a page a player opens names another host, and `old` refuses to run.

## On the day, in this order

"Step 7" and "step 8" are always the steps of HIS page.

1. He does steps 1 to 5 of his page. At the end his address answers with the app, as a copy that starts empty, and he has signed in there once.
2. `app-settings.json`: `address` = what `nextAddress` says, `formerAddress` = `https://learntocheckmate.github.io/chess-trainer/`; `nextAddress` stays as it is. The seller too, if the company exists. A file
   that mixes the three up is refused by the build and by gate 516 (TC-WB1r).
3. Build. It writes the pages, `app.js` and `host/files.tsv`. Commit all of it.
4. Nothing to draw: the picture a shared link shows (`og-card.jpg`) carries the name and no address since WB17. If the build says that it is old all the same, `node gates/draw-share-picture.js`, then
   `node host/build.js list`: the picture has another size.
5. The suite, then the landing. Both places are served from that one landing: Cloudflare builds the folder, GitHub's page of this repository serves the root as it does today.
6. He opens today's address: "We have a new home", one tap. That is step 6 of his page. THE CODE IS STILL OPEN then, and so is the new address in it; from here on that is no secret.
7. BEFORE STEP 7, best on a day before: THE TRIAL. Kunal or the orchestrator does it, NOT this machine, which has no account there and changes nothing at GitHub. GitHub does not say who answers at a folder
   that two of its pages could serve, nor that the account's own page serves it once the project's page is gone (see "What GitHub does not say in words"). A small test project shows both:
   - WHERE: a free organization made for this and deleted after it. Its pages work as an account's do, and nothing is switched on beside the app's own address.
   - Two open projects in it: `place-test`, whose `index.html` says "the project", and `<organization>.github.io` with a folder `place-test`, whose `index.html` says "the folder". Both get their page
     under Settings, Pages: Deploy from a branch, main, / (root).
   - LOOK 1, both open: `<organization>.github.io/place-test/` in a private tab. "The project" is expected.
   - LOOK 2, after `place-test` was made private (that is step 8): "the folder" is expected, after ten minutes at most, for so long GitHub hands out the page it had. Write down how many it took.
   - If it does not come: rename `place-test` and look again. That tells whether the name alone stands in the way.
   - LOOK 3, after `place-test` has its old name, is open again and has its page switched on again: "the project". That is the way back beside step 8.
   - Write here what was seen, and change step 8's sentence "GitHub's pages do not say in words" with it. IF LOOK 2 NEVER SHOWS THE FOLDER, steps 7 and 8 are not taken as they stand: the lead decides anew.
8. He makes the small repository (step 7) and gives Claude access to it. A session adds it first, with the right to push (`add_repo`). Then `node host/build.js old`: it takes a copy, writes the finished app, commits and pushes. It refuses a repository that holds our code.
9. He closes this repository (step 8). First of all he looks at its list of forks: "Current forks will remain public", so what stands there stays open whatever he clicks. GitHub then takes this repository's page
   down, and the small one answers there. HIS LOOK IS AN ADDRESS THAT ONLY THE SMALL ONE KNOWS, `/chess-trainer/look`, where it says "This page is not here". The app itself would prove nothing: GitHub
   may hand out this repository's copy for ten minutes more, and with GitHub's paid plan the page of a private repository stays up. If GitHub's own 404 is still there after ten minutes, that is the
   way back, or, on a paid plan, Settings, Pages, the three dots, Unpublish site.

AFTER EVERY LANDING FROM THEN ON: `node host/build.js old`. Without it today's address goes on with the build before; nothing breaks, and the two addresses differ by one build. This line belongs in
`prompts/build-run`, which is the orchestrator's.

Not urgent, but on the list of that day:
- The functions go on working as they are deployed: the app calls them in a way that is open to every address. An alert leads to `address` in `functions/index.js`, so until they are deployed again a tapped alert
  opens the former address, which works.
- `telemetry/logReport.js` has the address typed in (`ORIGINS`). The app never calls it (`LOG_ENDPOINT` in chess.jsx is empty). If it is ever used, both addresses go in.
- `android/assetlinks.json` goes into the folder by itself, as `/.well-known/assetlinks.json`, once it has his package name and the code of the signing key.

## What stops working when the repository is private

| what | what happens | where it was found |
|---|---|---|
| GitHub's page of this repository | goes down at once (free plan). The small repository takes over; step 8 has the look and the way back | GitHub, "What is GitHub Pages", "Setting repository visibility" |
| GitHub's machines | free for an open repository. Private: 12 dollars' worth a month for free, about 2,000 minutes on Linux (the Android test build) or about 190 on a Mac (the iPhone test build). With no card on file they then stop, they do not charge | GitHub, "GitHub Actions" billing and "Actions runner pricing", read in source 24 Dec 2026 |
| links to commits and files in our records | open for him and Claude, signed in; a 404 for everybody else. Only `claude/agents/PROVENANCE-486.md` and the logs have any | search of the tree |
| THE PAGES MADE FOR HIM: `host/steps.html`, `android/steps.html`, `ios/steps.html`, `ios/apple-rules.html`, `store/forms/index.html`, `store/texts/index.html`, `store/pages/index.html`, `chess-tracker.html`, three pages of drawings in `claude/agents/shots` | they open today at the app's address, because the whole repository is served there. After step 8 nowhere. Put up what he still needs as a page of his own BEFORE it, this page of steps first: it has the way back on it | every page of the tree that is not in the folder |
| the page for the stores' reviewers, `store/forms/reviewers.html` with seven pictures | GOES ON: the notes for the reviewers give its address, so it is in the folder, and in the small repository too. It was not, until this list was made | the addresses in `store/forms/answers.json` |
| files of ours that something reads by a public address | none. No page, test, form or gallery card reads one (gate 614, TC-WB15m), and every address we give away is answered (TC-WB15f). NOT SEARCHED: the pages of the tracker, which are not in the repository. A picture shown there by an address of the app goes dark | search for raw.githubusercontent.com, github.com/<account>, <account>.github.io |
| four small pictures `android/twa-manifest.json` names by address (`android/shortcut-icons/*.png`) | they are not in the folder for the host. Only Bubblewrap would fetch them, when somebody makes the Android project anew; the build does not | search of the tree |
| `deploy.py` and every push | go on: they sign in | |
| stars, watchers and copies | stars and watchers are lost. A copy at GitHub (a fork) stays open to everybody, cut off from ours: step 8 begins with the list of them, and it can be looked at on any day before | GitHub, "Setting repository visibility" |
| the engine's own code | stays where it is, at its makers; the link on `licenses.html` leads there | |

STILL OPEN, not this job's: Classic's drawings stand under the GPL on our licenses page until LY41's twelve pages are read (`claude/agents/LY41-557.md`). With the code closed that answer matters more than before.

## Where our words said that the code is open to all

Mended with words that are true on both days: `android/.gitignore`, `ios/.gitignore`, `android/steps.html.tpl` (steps 6 and 8), `ios/steps.html.tpl` (steps 7 and 8), `store/forms/answers.json` and `check.js`,
`functions/index.js` (four remarks), `gates/trouble-spots.js`, gate 589's header, `claude/agents/DR12-trouble-spots-557.md`, `claude/agents/LS40-557.md`, `claude/agents/wb-b15/forms.py`; and, come in from other jobs of this batch, twenty lines in the records of BR8, BR11, BR14, DR17, RV3 and RV66, in gate 605 and in
`gates/audit/cited-not-run.sh`. Behind the switch: the
privacy page's line on who serves the app (`servedBy` in `gates/app-settings.js`). Left alone, because they are the days as they were: RUN-LOG, FEEDBACK-INBOX, DECISIONS-LOG, HANDOFF, CLAUDE.md, the
backlog, the process log, the gate logs. `telemetry/README.md` says that an open repository would publish the reports: true on both days, about another repository.

## What the app needs of a host, and where it comes from

| what | why | GitHub's pages today | Cloudflare |
|---|---|---|---|
| an ETag | the worker sees by it that nothing is new (`sw.js`, `tag`) | yes | yes, the file's own md5; lost when anything on the way changes the page, so our pages carry `no-transform` |
| the right kind for `.wasm` and `.js` | the engine is read while it comes in; a page takes a program only as a program | yes | yes |
| no `Cross-Origin-Opener-Policy` | with it the new page cannot reach the old one that hands the progress over, nor Google's window the app | none | none unless we write it. We do not |
| no `Cross-Origin-Embedder-Policy` | it would shut out Google's files. The engine runs on one thread and never asks for shared memory | none | none unless we write it |
| a page at its own address | Cloudflare sends `/privacy.html` on to `/privacy`, and `/index.html` on to `/` | both answer | sent on (308). A BROWSER OPENS NO PAGE FROM A KEPT ANSWER THAT WAS SENT ON, so the app would not have opened a second time there. The worker keeps a plain copy now (`sw.js`, `plain`), with a mark of its own, and looks for a page without its ending only where it finds that mark. GitHub sends nothing on, so there it does what it did: 255 answers beside today's worker, none differs (`same-as-today.js` in this folder) |
| its own 404 page | without one Cloudflare answers every missing address with the app | ours is in the small repository | `404.html` |

How long: the pages and the app are asked for every time (the worker does the keeping), the engine, the reader and the front page's pictures for a year. The pages of text also say that no program may run in
them, so Cloudflare's own counter could not run there even if somebody switched it on.

ITS LIMITS, free plan: 500 builds a month (one for each landing, none for a branch once his step 3 is done), 20,000 files, 25 MB a file; ours are 294 and 7 MB. A build that stops, because a file is not on the
list, changes nothing: Cloudflare goes on serving the folder it has, and its page of the project shows the maker's last line.

CLOUDFLARE'S OWN PROGRAM AGREES WITH OUR STAND-IN. `compare-with-cloudflare.js` in this folder gave the folder and 328 requests to the program Cloudflare publishes (github.com/cloudflare/workers-sdk, wrangler
4.177.0) and to `gates/drive/place.js`: 328 of 328 the same in status, place, headers and bytes, and `_headers` read the same, 14 blocks. Two controls went red (307 for 308; the 404's no-store left out).

Read 24 Dec 2026, in the source both publish on github.com, because developers.cloudflare.com and docs.github.com cannot be opened from the build machine. Cloudflare, under
developers.cloudflare.com/pages/: configuration/serving-pages, configuration/headers, configuration/build-configuration, configuration/branch-build-controls, configuration/custom-domains,
configuration/git-integration/github-integration, get-started/git-integration, functions/get-started, platform/limits; and ssl/edge-certificates/additional-options/always-use-https,
ssl/origin-configuration/ssl-modes, web-analytics/get-started, waf/tools/scrape-shield/email-address-obfuscation, waf/analytics/security-analytics. GitHub: the pages his steps name. Google's page on
signing in could not be read here at all. The orchestrator then read the steps against the live pages of all three, the same day. From that come: in step 4 the DNS record, and where to look when Always Use
HTTPS is not shown (it is not while the encryption mode is Off); in step 8 the list of forks, "Select a visibility" and the question whether it is the right project; and the trial above.

## What GitHub does not say in words

That a folder `chess-trainer` in the account's own repository, `learntocheckmate.github.io`, answers at `learntocheckmate.github.io/chess-trainer/` once the project of that name has no page any more. Its
pages say that the account's own site is served at the root and each project's at its folder, and that a page goes down when its repository goes private. The rest follows and is not written. Nor do they say
which of the two answers while both could; people report that the project's page does as long as it stands. The orchestrator found no word on either in the live pages (24 Dec). So it is tried before (7
above), and step 8 has the look right after the click, and beside it the way back: make the repository public again and switch its page on. The way he was first to go, renaming this repository, was dropped (the lead's
answer B, 24 Dec): a renamed repository's redirects end as soon as the old name is used again, and every clone, link and record would have had to follow.

## Not proven

- Nothing of this has met Cloudflare, GitHub or Firebase. The page half of gate 614 and Cloudflare's rules in `place.js` are the nearest this machine gets.
- Cloudflare advises Workers for new projects; Pages, which his steps use, is still offered. The folder fits both: Workers reads `_headers` and `404.html` too, with a file of settings beside it.
- A Home Screen icon and Safari on his phone.
