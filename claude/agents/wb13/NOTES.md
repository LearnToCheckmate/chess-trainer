# The age group the app stores send: the rules, and how the two apps keep to them

WB13, build #557 (batch 18). Job: the-store-apps-read-the-age-the-store-sends-2026-12-23. His answer to question 301, 23 December 2026: the United States first.
Read on 24 December 2026. "Opened" means the page itself was read here. "Search" means its words came through a web search, because the page could not be opened from this computer.

## The rules, each with its source and its date

| Where | The rule | From when | What it asks of an app | Source |
|---|---|---|---|---|
| Texas | SB 2420, App Store Accountability Act (Business and Commerce Code, chapter 121) | In force again since about 4 June 2026. A court had stopped it on 23 December 2025; the case still runs. | Read the age group and a parent's yes that the store sends, use it only to keep to the law, delete it afterwards. Give the app an age rating. | Google and Apple below (opened); the law's text by search |
| California | AB 1043, Digital Age Assurance Act, with the changes of AB 1856 | 1 January 2027 | Ask the store for the signal when the app is downloaded and opened. What it says counts as knowing the age. Give it to nobody else. | Google and Apple below (opened); the law's text by search |
| Alabama | HB 161 | 1 January 2027 by the law; Google sends the signal only if the user agrees until the Attorney General's rules are there, expected by the middle of 2027. Apple has paused it. | As Texas | Google and Apple below (opened); the law's text by search |
| Utah | SB 142, as changed by HB 498 of 2026 | 6 May 2027 for app makers | As Texas | Search. Apple's page says "Coming soon" (opened) |
| Louisiana | HB 977 (Act 185 of 2026) | 1 July 2027 | As Texas | Search. Apple's page says "Coming soon" (opened) |
| Google Play | Play Age Signals, version 0.0.6, November 2026 | Answers for all users by 11 December 2026 | Ask first which rules hold for this user. Use the answer only to give people what fits their age and to keep to laws: not for advertising, marketing, profiles or counting. | developer.android.com/google/play/age-signals (overview, request, responses, errors, test; opened 2026) |
| Google Play | Which place has which rule | Read 24 December 2026 | Texas now, California and Brazil from January 2027, Alabama only if the user agrees; elsewhere only if the user agrees | developer.android.com/distribute/age-appropriate-experiences/regional-protections (opened 2026) |
| Apple | Age assurance: "In those regions, you must check the age of the people using your app" | Texas since 4 June 2026, California from 1 January 2027 | Ask Apple which rules hold (iOS 26.4), then for the age group. A parent who takes the yes back: Apple itself no longer opens the app. | developer.apple.com/support/age-assurance (opened 2026) |
| Apple | DeclaredAgeRange, the part of iOS that answers | iOS 26.0; the question which rules hold, iOS 26.4 | The project needs the entitlement com.apple.developer.declared-age-range | developer.apple.com/documentation/declaredagerange, DeclaredAgeRange (opened 2026) |

Brazil's rule (from January 2027 on Google's page) does not bind an app that is offered in the United States only.
The website is not touched: no store stands behind it. California's text is said to leave websites and browsers out; that was read by search and not in the law's own text.

## What the apps do

The store is asked one thing first: does a rule that makes you send the age group hold for this user? If not, nothing more is asked and nothing changes.
Only the age group and a parent's answer are read. Google's other fields (how the age was checked, the number of the install) are not.

| The store says | What the app does |
|---|---|
| Under 13 | No account: no online games, chat, calls, friends or tournaments. Lessons, puzzles and games against the computer go on. |
| 13 to 15, 16 to 17 | No Ask why. All else as it is. |
| 18 and over | As it is. |
| A parent has not said yes to a change of the app, or said no | No account until they do, and one sentence that says where. |
| Not shared, or not known yet, where the rule holds | No account until it is, and one sentence that says where. |
| No answer: no network, an old store, an old phone | As it is. |

The answer becomes one word in a variable of the open page (chess.jsx, AGE). It is in no storage, no request and no log. When the page is loaded again the app tells it again.
Android: Age.java asks, and speaks to the page over the browser's own channel between an app and its website, in the website's own name and only to it. It is not put in the address: the browser would keep that in its history.
iPhone: ShellPlugin.swift asks, and ios/shell/shell.js tells the page once it has loaded, by the same kind of message, so the website's files know nothing of the iPhone app.
Where the sentence sends him: the Android app sends its store's name with the answer, and the sentence names it. The iPhone app sends none, and the sentence names the iPhone or its Settings. The web app names no store itself: Apple's rule 2.3.10 takes no other store's name in an iPhone app, and the files are the same.

One choice in it, made the simple way: Apple also says how an age was given. An adult who typed it in without a check (selfDeclared) counts as 18 and over here, as Apple sends it. The laws let an app rely on what the store sends. Apple's own example (developer.apple.com/documentation/declaredagerange/implementing-age-assurance-and-permissions) holds such a person back, but only when the app has a significant change to tell. Google holds an unchecked adult back itself: its answer is then "not known yet".

## Before the switches go on

Both are off: "ageSignals" in android/switches.json, "ageRange" in ios/switches.json. They go on with the first build that is made for the stores.

1. Android: put the ownership file (android/assetlinks.json) on the website first. It now also lets the app speak in the website's name; without that nothing is said.
2. Android: try each row of the table with Google's own test tools: a test account in the Play Console (Age signals), or FakeAgeSignalsManager from the same library (developer.android.com/google/play/age-signals/test-age-signals-api). First of all, look whether the second question is answered: the app hands Google the start screen, which has closed by then. Google says it shows no window where the rule holds.
3. iPhone: tick Declared Age Range for the app at Apple (Apple's page on the entitlement says to add the capability; the list to tick could not be seen from here), add com.apple.developer.declared-age-range to App.entitlements (node ios/check.js is red until it is there), and try each row with a Sandbox Apple Account on an iPhone with iOS 26.4 or newer (developer.apple.com/documentation/storekit/testing-age-assurance-in-sandbox).
4. store/forms: Apple's question on Age Assurance becomes Yes. The page says so under "later".
5. Each time this app changes in a way the laws call significant (its age rating, what it collects, a new way to pay), tell both stores first; a parent is then asked again. The first version has nothing to tell. On the iPhone the app would have to ask by itself, and that part is not built.

## What could not be read from here

support.google.com, capitol.texas.gov, developer.chrome.com and dl.google.com are blocked by this session's network settings. So the laws' own texts, Google's help page on age sharing and Chrome's page on the channel were not opened, and Google's library was not run: the Android code was compiled and run against stand-ins made from Google's reference pages (gates/drive/play-store.js).
