import os
ROOT=os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','..'))   # the repository, wherever it is checked out
# writes store/forms/answers.json: what to answer in both stores' forms (WB9). An answer takes its proof from the privacy page's sentences (privacy) or
# brings its own (proof: the same kinds as store/pages/proof.tsv).
import json
D='2026-12-23'
J='chess.jsx';I='index.html';R='firestore.rules';F='functions/index.js'
C=lambda f,t,w:['code',f,t,w]
N=lambda fs,t,w:['none',fs,t,w]
ALLSRC='chess.jsx index.html sw.js functions/index.js'
secs=[]
def sec(id,store,title,where,url,how,intro,answers,**k):
    e=dict(id=id,store=store,title=title,where=where,url=url,read=D,how=how,intro=intro,answers=answers);e.update(k);secs.append(e)
def Q(id,q,a,why,types=(),kinds=(),privacy=(),proof=(),detail='',his='',copy=False,pick=False,buttons=()):
    e=dict(id=id,q=q,a=a,why=why)
    if detail:e['detail']=detail
    if types:e['types']=list(types)
    if kinds:e['kinds']=list(kinds)
    if privacy:e['privacy']=list(privacy)
    if proof:e['proof']=[list(p) for p in proof]
    if his:e['his']=his.split()
    if copy:e['copy']=True
    if pick:e['pick']=True
    if buttons:e['buttons']=list(buttons)
    return e
S='read through the search tool';O='opened'
# ── Kunal's words: one line each ──
his=[
 dict(id='email',ask='Your support email, and the name of the seller. Both stores show them.',pick='',where='app-settings.json, "email" and "seller"',covers=['who-we-are','del-ask','cho-rights','contact','s-reach','s-reach-for']),
 dict(id='age',ask='The youngest age the app is meant for.',pick='13',where='the privacy page, Google\'s target audience, Apple\'s age rating',covers=['kids']),
 dict(id='account',ask='A Google account for the stores\' reviewers only, without two-step sign-in: its name and password.',pick='',where='the notes for the reviewers. Never write it in this folder: everybody can read it',covers=[]),
 dict(id='contact',ask='Your name and a phone number for Apple\'s reviewers. Only Apple sees them.',pick='',where='App Store Connect, App Review Information',covers=[]),
 dict(id='billing',ask='Is billing on for your Gemini key? A free project shows "Set up billing" in Google AI Studio, API keys.',pick='Yes',where='Google\'s data safety form. With billing off, photos and questions count as "shared"',covers=[]),
 dict(id='trader',ask='Are you a trader in the European Union? The store there shows a trader\'s address, phone and email.',pick='No, as long as nothing is sold',where='your account in both stores',covers=[]),
 dict(id='promise',ask='Do you stand by this: you sell no data, and Google and Stripe protect it as well as our page says?',pick='Yes',where='the privacy page. Apple asks you to confirm the second half',covers=['short-ads','svc-none','svc-protect','s-send-nopass']),
 dict(id='leftover',ask='Shall Firebase\'s "Delete User Data" clear what a deleted account leaves behind? Both stores ask for it.',pick='Yes, before the first store opens',where='the Firebase console, about ten clicks, in the sitting after this build is live. Until then you do it by hand when somebody asks',covers=['cnt-remove','pay-remove','k-counts','k-pro']),
 dict(id='days',ask='Within how many days do you delete an account when somebody asks by email?',pick='30',where='the delete page',covers=['d-ask']),
 dict(id='chat',ask='Report and Block, the yes before Gemini, and Gemini under 18: the three questions of 23 December.',pick='',where='the answers below that wait for this line',covers=['q-rude']),
]
# ── Google Play: Data safety ──
GT='Data safety'
GU='https://support.google.com/googleplay/android-developer/answer/10787469'
YES=''
g=[
 Q('g-collect','Does your app collect or share any of the required user data types?','Yes','An account keeps data in the cloud. Without an account nothing is collected.',privacy=['prog-what','short-free']),
 Q('g-transit','Is all of the user data collected by your app encrypted in transit?','Yes','Every address the app talks to is asked by https.',privacy=['sec-https']),
 Q('g-create','Which methods of account creation does your app support?','OAuth','The only way in is Sign in with Google.',privacy=['acct-choice']),
 Q('g-delurl','Delete account URL','{address}delete-account.html','The page has the steps, what is deleted, and what is kept and for how long.',privacy=['del-how'],copy=True),
 Q('g-partial','Do you provide a way for users to request that some or all of their data is deleted, without requiring them to delete their account?','Yes','The same page has a part "Remove something and keep your account".',privacy=['dev-remove','near-remove'],proof=[C(J,'aria-label="Manage accounts"','an account and its games are removed in Review')]),
 Q('g-loc','Location: Approximate location','Yes',YES+'Purpose: App functionality.',types=['Approximate location'],kinds=['nearby'],privacy=['near-what','near-where'],detail='Only when a player turns on Play nearby. Other players see it because the player chose to be found.'),
 Q('g-locp','Location: Precise location','No','The position is rounded to about 11 km on the device, before anything is sent.',types=['Precise location'],kinds=['nearby'],privacy=['near-what']),
 Q('g-name','Personal info: Name','Yes',YES+'Purposes: App functionality, Account management.',types=['Name'],kinds=['identity','games','quickmatch','tournaments','friends','nearby'],privacy=['id-what','id-seen','game-what','mm-what','to-what','fr-seen','near-what'],detail='The name of the Google account. The people a player meets see it.'),
 Q('g-mail','Personal info: Email address','Yes',YES+'Purpose: Account management.',types=['Email address'],kinds=['identity'],privacy=['id-what','id-seen'],detail='From Google at sign-in. No other player sees it.'),
 Q('g-uid','Personal info: User IDs','Yes',YES+'Purposes: App functionality, Account management.',types=['User IDs'],kinds=['identity','friends','progress','counts'],privacy=['id-what','fr-what','sync-handle','sync-names','cnt-what'],detail='The account\'s ID, the username, and the linked Chess.com and Lichess usernames.'),
 Q('g-pers','Personal info: Address, Phone number, Race and ethnicity, Political or religious beliefs, Sexual orientation, Other info','No','The app never asks for any of these.',types=['Address','Phone number','Race and ethnicity','Political or religious beliefs','Sexual orientation','Other info'],proof=[N('chess.jsx index.html','type="tel"|navigator.contacts|street-address|birthdate','no box and no permission for them')]),
 Q('g-fin','Financial info: User payment info, Purchase history, Credit score, Other financial info','No','Nothing is on sale. This changes on the day Pro goes on sale.',types=['User payment info','Purchase history','Credit score','Other financial info'],kinds=['payments'],privacy=['pay-now','pay-what']),
 Q('g-health','Health and fitness: Health info, Fitness info','No','The app has nothing to do with health.',types=['Health info','Fitness info'],proof=[N('chess.jsx index.html','HealthKit|DeviceMotionEvent|googlefit','no such data is read')]),
 Q('g-msg','Messages: Other in-app messages','Yes',YES+'Purpose: App functionality.',types=['Other messages'],kinds=['games'],privacy=['game-what','game-seen'],detail='The chat of an online game. Only the two players can read it.',his='chat'),
 Q('g-msgno','Messages: Emails, SMS or MMS','No','The app reads neither.',types=['Emails','SMS or MMS'],proof=[N('chess.jsx index.html','sms:|OTPCredential','no such data is read')]),
 Q('g-photo','Photos and videos: Photos','Yes',YES+'Purpose: App functionality.',types=['Photos'],kinds=['photos','identity','games','quickmatch','tournaments'],privacy=['scan-what','scan-where','scan-long','id-what','game-what','mm-what','to-what'],detail='A photo of a board that a player sends to be read, and the profile photo from Google. The board photo goes to Google\'s Gemini, which works for us: "Shared" stays no only while billing is on for the key.',his='billing'),
 Q('g-video','Photos and videos: Videos. Audio files: Voice or sound recordings','No','A video call goes straight from one player\'s device to the other\'s, encrypted between the two, and is not recorded. Nobody else can see or hear it.',types=['Videos','Voice or sound recordings'],kinds=['calls'],privacy=['call-what','call-ip']),
 Q('g-files','Audio files: Music files, Other audio files. Files and docs. Calendar','No','The app reads none of them.',types=['Music files','Other audio files','Files and docs','Calendar'],proof=[N('chess.jsx index.html','showOpenFilePicker|accept="audio|text/calendar','the only file a player can pick is a picture')]),
 Q('g-contacts','Contacts','Yes',YES+'Purpose: App functionality.',types=['Contacts'],kinds=['friends'],privacy=['fr-what','fr-seen'],detail='The careful answer: the phone\'s address book is never read, but the app keeps who a player\'s friends in the app are.'),
 Q('g-act','App activity: App interactions','Yes',YES+'Purposes: App functionality, Personalization.',types=['App interactions'],kinds=['progress','counts'],privacy=['sync-lessons','sync-daily','cnt-what'],detail='The lessons finished, the days in a row, and how many photos and questions were sent on a day.'),
 Q('g-ugc','App activity: Other user-generated content','Yes',YES+'Purpose: App functionality.',types=['Other user-generated content'],kinds=['progress','questions','tournaments'],privacy=['sync-coachgames','ask-what','to-what'],detail='Notes on coach games, Ask why questions, names of tournaments. Questions go to Google\'s Gemini, as photos do.',his='billing'),
 Q('g-other','App activity: Other actions','Yes',YES+'Purposes: App functionality, Personalization.',types=['Other actions'],kinds=['progress','games'],privacy=['sync-puzzles','sync-stats','sync-cards','game-what'],detail='Game play: puzzles solved, game statistics, saved positions, the moves of online games.'),
 Q('g-actno','App activity: In-app search history, Installed apps. Web browsing','No','What a player types in a search box is not kept. The other two are not read.',types=['In-app search history','Installed apps','Web browsing'],proof=[N('chess.jsx index.html','getInstalledRelatedApps','installed apps are not read')]),
 Q('g-perf','App info and performance: Crash logs, Diagnostics, Other app performance data','No','No report leaves the device.',types=['Crash logs','Diagnostics','Other app performance data'],proof=[C(J,'const LOG_ENDPOINT = "";','the place such reports would go to is empty'),N(ALLSRC,'firebase-analytics|firebase-performance|crashlytics|sentry','no tool that would send them')]),
 Q('g-ids','Device or other IDs','No','The app reads no device ID and no advertising ID.',types=['Device or other IDs'],proof=[N('chess.jsx index.html','AdvertisingId|getInstallations|firebase-installations|navigator.usb','no ID of a device is made or read')]),
]
sec('google-data','Google Play',GT,'Play Console, your app, App content, Data safety',GU,S,'Go through the form from top to bottom. Every kind of data that says Yes gets the same four answers: collected, yes; shared, no; processed ephemerally, no; and users can choose whether it is collected. Only the purpose differs, and it stands beside each.',g)
# ── Google Play: App content ──
gc=[
 Q('gc-privacy','Privacy policy URL','{address}privacy.html','A public page, open to everyone.',privacy=['intro'],proof=[C(J,"[['Privacy','./privacy.html']",'linked at the foot of the app\'s menu too')],copy=True),
 Q('gc-access','App access','All or some functionality is restricted','Most of the app works without signing in. Online play, friends, nearby, tournaments, the board scan and Ask why need a Google account. Give the reviewers\' account and the review notes below.',privacy=['meet-signedin'],proof=[C(J,"const SIGN_ASK={scan:'Sign in to scan a board'",'what asks for a sign-in')],his='account'),
 Q('gc-ads','Ads: does your app contain ads?','No','The app shows no ads. A lesson\'s video is YouTube\'s own player, and only after a tap.',privacy=['svc-none','svc-youtube']),
 Q('gc-adid','Advertising ID: does your app use it?','No','Nothing in the app reads it.',proof=[N('chess.jsx index.html','AdvertisingId','not in the app')]),
 Q('gc-target','Target audience: age groups','13 to 15, 16 to 17, 18 and over','A learning app for everyone from 13. With a younger group Google\'s Families rules would apply.',privacy=['kids'],proof=[['page','https://support.google.com/googleplay/android-developer/answer/9867159','13-15, 16-17 and 18 and over are three of the groups to choose from','read through the search tool on 23 Dec 2026'],N('chess.jsx index.html','birthdate|DeclaredAgeRange','the app asks nobody for an age')],his='age chat',pick=True,detail='While Gemini is in the app, Google\'s own terms for it say 18 and over. That is the third of the three questions.'),
 Q('gc-rate','Content rating: the facts to answer from','Players can talk to each other: yes, in the chat and in video calls. Players can share where they are: yes, a rough area, if they turn it on. Players can buy digital things: no. It is a web browser: no. Violence, fear, sex, bad language, drugs, gambling: none.','The questions themselves can only be read in the Play Console.',privacy=['game-what','call-what','near-what','pay-now'],his='chat',copy=True),
 Q('gc-cat','Type and category','Game, Board','My pick. "Education" is the other fit.',proof=[C('manifest.webmanifest','"games",\\n    "education"','what the app says about itself today')],pick=True),
 Q('gc-none','News app, Government app, Financial features, Health features','No to each','The app is about chess.',proof=[N('chess.jsx index.html','loan|cryptocurrency|newsletter','nothing of the kind')]),
]
sec('google-content','Google Play','App content and store settings','Play Console, your app, App content','https://support.google.com/googleplay/android-developer/answer/9859455',S,'The other questions Google asks before the first release.',gc)
# ── Apple: App Privacy ──
L='Purpose: App Functionality.'
LP='Purposes: App Functionality, Product Personalization.'
a=[
 Q('a-first','Do you or your third-party partners collect data from this app?','Yes, we collect data from this app','An account keeps data in the cloud.',privacy=['prog-what']),
 Q('a-track','Tracking, for every kind','No','Nothing is joined with data of other companies, and there are no ads.',privacy=['short-ads','svc-none']),
 Q('a-name','Contact Info: Name','Yes',L,types=['Name'],kinds=['identity','games','quickmatch','tournaments','friends','nearby'],privacy=['id-what','id-seen','game-what','mm-what','to-what','fr-seen','near-what']),
 Q('a-mail','Contact Info: Email Address','Yes',L,types=['Email Address'],kinds=['identity'],privacy=['id-what']),
 Q('a-cno','Contact Info: Phone Number, Physical Address, Other User Contact Info','No','The app never asks for them.',types=['Phone Number','Physical Address','Other User Contact Info'],proof=[N('chess.jsx index.html','type="tel"|street-address','no box for them')]),
 Q('a-hf','Health & Fitness: Health, Fitness','No','The app has nothing to do with health.',types=['Health','Fitness'],proof=[N('chess.jsx index.html','HealthKit|DeviceMotionEvent','no such data is read')]),
 Q('a-fin','Financial Info: Payment Info, Credit Info, Other Financial Info','No','Nothing is on sale. And where a payment service takes the card outside the app, Apple says it is not collected.',types=['Payment Info','Credit Info','Other Financial Info'],kinds=['payments'],privacy=['pay-now','pay-what']),
 Q('a-locp','Location: Precise Location','No','Apple calls a position precise from three decimal places. The app sends one.',types=['Precise Location'],kinds=['nearby'],privacy=['near-what']),
 Q('a-loc','Location: Coarse Location','Yes',L,types=['Coarse Location'],kinds=['nearby'],privacy=['near-what','near-where'],detail='Only when a player turns on Play nearby.'),
 Q('a-sens','Sensitive Info','No','The app never asks for it.',types=['Sensitive Info'],proof=[N('chess.jsx index.html','religion|ethnicity|FaceDetector','nothing of the kind')]),
 Q('a-cont','Contacts','Yes',L,types=['Contacts'],kinds=['friends'],privacy=['fr-what','fr-seen'],detail='The careful answer: the phone\'s contacts are never read, but Apple counts a "social graph", and the app keeps who a player\'s friends are.'),
 Q('a-msg','User Content: Emails or Text Messages','Yes',L,types=['Emails or Text Messages'],kinds=['games'],privacy=['game-what'],detail='The chat of an online game.',his='chat'),
 Q('a-photo','User Content: Photos or Videos','Yes',L,types=['Photos or Videos'],kinds=['photos','identity','games','quickmatch','tournaments'],privacy=['scan-what','scan-where','scan-long','id-what','game-what','mm-what','to-what'],detail='The profile photo from Google, and a photo of a board that a player sends to be read. We do not keep that one, but Google keeps it for 55 days, which Apple counts.'),
 Q('a-audio','User Content: Audio Data','No','A video call goes straight from one device to the other and is not recorded.',types=['Audio Data'],kinds=['calls'],privacy=['call-what','call-ip']),
 Q('a-game','User Content: Gameplay Content','Yes',LP,types=['Gameplay Content'],kinds=['progress','games','quickmatch'],privacy=['sync-puzzles','sync-stats','sync-cards','sync-coachgames','game-what','mm-what'],detail='Puzzles solved, statistics, saved positions, coach games, online games, and the waiting list of Quick match.'),
 Q('a-supp','User Content: Customer Support','No','There is no support form in the app. People write an email.',types=['Customer Support'],proof=[C(J,'const FB_CLOUD_SEND = false;','the feedback box sends nothing')]),
 Q('a-ucont','User Content: Other User Content','Yes',L,types=['Other User Content'],kinds=['questions','tournaments','progress'],privacy=['ask-what','ask-long','to-what','sync-coachgames'],detail='Ask why questions, names of tournaments, notes on coach games.'),
 Q('a-hist','Browsing History. Search History','No','The app sees no other website, and what a player types in a search box is not kept.',types=['Browsing History','Search History'],proof=[N('chess.jsx index.html','document.referrer','not read')]),
 Q('a-uid','Identifiers: User ID','Yes',L,types=['User ID'],kinds=['identity','friends','progress','counts'],privacy=['id-what','fr-what','sync-handle','sync-names','cnt-what'],detail='The account\'s ID, the username, and the linked Chess.com and Lichess usernames.'),
 Q('a-did','Identifiers: Device ID','No','The app reads no ID of the device.',types=['Device ID'],proof=[N('chess.jsx index.html','AdvertisingId|identifierForVendor|firebase-installations','no ID of a device is made or read')]),
 Q('a-pur','Purchases: Purchase History','No','Nothing is on sale. This changes on the day Pro goes on sale.',types=['Purchase History'],kinds=['payments'],privacy=['pay-now']),
 Q('a-use','Usage Data: Product Interaction','Yes',LP,types=['Product Interaction'],kinds=['progress','counts'],privacy=['sync-lessons','sync-daily','cnt-what'],detail='Apple counts a "saved place in a game". The app keeps the lessons finished and the last one opened, the days in a row, and how many photos and questions were sent on a day.'),
 Q('a-useno','Usage Data: Advertising Data, Other Usage Data','No','There are no ads, and nothing else is counted.',types=['Advertising Data','Other Usage Data'],privacy=['svc-none']),
 Q('a-diag','Diagnostics: Crash Data, Performance Data, Other Diagnostic Data','No','No report leaves the device.',types=['Crash Data','Performance Data','Other Diagnostic Data'],proof=[C(J,'const LOG_ENDPOINT = "";','the place such reports would go to is empty'),N(ALLSRC,'firebase-performance|crashlytics|sentry','no tool that would send them')]),
 Q('a-rest','Surroundings: Environment Scanning. Body: Hands, Head. Other Data Types','No','The app reads none of these.',types=['Environment Scanning','Hands','Head','Other Data Types'],proof=[N('chess.jsx index.html','XRSession|requestSession','no such sensor is used')]),
]
sec('apple-privacy','Apple','App Privacy','App Store Connect, your app, App Privacy','https://developer.apple.com/app-store/app-privacy-details/',O,'Tick every kind that says Yes. Apple then asks three things about each. Two answers are always the same: it is linked to the user, and it is not used for tracking. The purpose stands beside each.',a)
# ── Apple: age rating ──
NO='None'
ag=[
 Q('r-ctrl','In-App Controls: Parental Controls, Age Assurance','No to both','The app has neither.',proof=[N('chess.jsx index.html','DeclaredAgeRange|parental','not in the app')]),
 Q('r-web','Capabilities: Unrestricted Web Access','No','The app opens only its own links.',proof=[N('chess.jsx index.html','webview|<browser','no browser in the app')]),
 Q('r-ugc','Capabilities: User-Generated Content','Yes','Every signed-in player can see usernames and the names of tournaments, which players write.',privacy=['fr-seen','to-where'],his='chat'),
 Q('r-social','Capabilities: Social Media, Social Media Disabled for Users Under 13','No to both','There is no feed, and nothing can be liked or passed on.',proof=[N('chess.jsx index.html','likeCount|repost|newsfeed','no feed')]),
 Q('r-chat','Capabilities: Messaging and Chat','Yes','The chat and the video call of an online game.',privacy=['game-what','call-what'],his='chat'),
 Q('r-share','Capabilities: Shared Location','Yes','Play nearby shows a player to others in the same rough area.',privacy=['near-what','near-where']),
 Q('r-ads','Capabilities: Advertising','No','There are no ads.',privacy=['svc-none']),
 Q('r-mature','Mature Themes: all four','None','Chess lessons, puzzles and games.',proof=[N('lessons.js','whisky|cigarette|heroin','nothing of the kind in the lessons')]),
 Q('r-med','Medical or Wellness: both','None','Not in the app.',proof=[N('chess.jsx index.html','medication|calorie','nothing of the kind')]),
 Q('r-sex','Sexuality or Nudity: all three','None','Not in the app.',proof=[N('lessons.js','nude|erotic','nothing of the kind in the lessons')]),
 Q('r-viol','Violence: all four','None','Pieces are taken off the board. No fighting is shown.',proof=[N('lessons.js','blood|shotgun','nothing of the kind in the lessons')]),
 Q('r-gamb','Chance-Based Activities: Gambling, Simulated Gambling, Loot Boxes','No, None, No','There is nothing to bet and nothing to buy.',privacy=['pay-now']),
 Q('r-cont','Chance-Based Activities: Contests','Frequent','Rated games and tournaments are always open. Apple then gives the app 13+, which fits the youngest age I propose. With "Infrequent" it gives 4+.',privacy=['to-what','sync-rating'],his='age',pick=True),
 Q('r-over','Age Categories and Override','Not Applicable','The answers already give 13+. Made for Kids: no, it cannot be taken back once approved.',privacy=['kids'],proof=[['page','https://developer.apple.com/help/app-store-connect/manage-app-information/set-an-app-age-rating','you may choose a higher age category than the answers give','opened on 23 Dec 2026']],pick=True),
]
sec('apple-age','Apple','Age Rating','App Store Connect, your app, App Information, Age Ratings','https://developer.apple.com/help/app-store-connect/reference/app-information/age-ratings-values-and-definitions',O,'In the order Apple asks. The words are those of Apple\'s list.',ag)
# ── Apple: the other fields ──
ai=[
 Q('i-privacy','Privacy Policy URL','{address}privacy.html','The same page as for Google.',privacy=['intro'],proof=[C(J,"[['Privacy','./privacy.html']",'linked at the foot of the app\'s menu too')],copy=True),
 Q('i-choices','User Privacy Choices URL (may stay empty)','{address}delete-account.html','What a player can remove, and how.',privacy=['del-how'],copy=True),
 Q('i-support','Support URL','{address}support.html','How to reach us, and common questions. It counts only when your email is on it.',privacy=['s-reach'],proof=[C('support.html','data-s="s-reach"','the place for your email and name')],copy=True,his='email'),
 Q('i-enc','Export compliance: does the app use encryption?','Only encryption that is exempt','The app uses https and the system\'s own video call, nothing of its own. In the project file: ITSAppUsesNonExemptEncryption = NO.',privacy=['sec-https'],proof=[N('chess.jsx index.html','crypto.subtle|CryptoJS|sodium','the app does no encryption itself')]),
 Q('i-rights','Content Rights: does the app contain third-party content?','Yes, and I have the rights to it','Puzzles from the Lichess database, which is free for everyone (CC0), and YouTube\'s own player for lesson videos.',proof=[C('terms.html','published under the Creative Commons CC0 dedication','said on our terms page'),C(J,'https://www.youtube-nocookie.com/embed/','the player'),C('stockfish-18-lite-single.js',' * License: GPLv3','the chess engine, whose file names its licence and its source')],detail='The chess engine is Stockfish, under the GPL 3 licence. Still missing: a page of ours that names the licences of the engine and of the piece sets. Have that page before you say yes here.'),
 Q('i-cat','Category','Games, Board; second: Education','My pick.',proof=[C('manifest.webmanifest','"games",\\n    "education"','what the app says about itself today')],pick=True),
 Q('i-copy','Copyright','2026 {seller}','Apple adds the sign itself.',proof=[C('app-settings.json','"seller":','your name or company goes here')],copy=True,his='email'),
 Q('i-contact','App Review contact: name, email, phone number','Yours','Only Apple sees it. The phone number starts with + and the country code.',proof=[['page','https://developer.apple.com/help/app-store-connect/reference/app-information/platform-version-information','Information for the contact person in your organization if the App Review team needs additional information.','opened on 23 Dec 2026']],his='contact'),
 Q('i-signin','Sign-in required?','Yes, with the reviewers\' account','Only a part of the app needs it. Without an account the reviewer cannot see online play. Apple asks that the account does not expire.',privacy=['meet-signedin'],his='account'),
 Q('i-trader','Are you a trader under the EU\'s Digital Services Act?','No, as long as nothing is sold','Only you can say this. Apple shows a trader\'s address, phone and email in the European Union.',proof=[['page','https://developer.apple.com/help/app-store-connect/manage-compliance-information/manage-european-union-digital-services-act-trader-requirements','You must assess whether you\'re a trader for EU law purposes','opened on 23 Dec 2026']],his='trader',pick=True),
]
sec('apple-info','Apple','The other fields','App Store Connect, your app, App Information and the version page','https://developer.apple.com/help/app-store-connect/reference/app-information/platform-version-information',O,'Links to paste, and the questions beside them.',ai)
notes='''This is an app to learn chess: lessons, puzzles, a review of your own games, and play against the computer or other people. It is the same app as on our website, {address}

MOST OF IT NEEDS NO ACCOUNT. Please try, signed out:
1. Discover: open any opening and play its moves on the board.
2. Puzzles: tap Start training.
3. Review: tap Add games, paste the game below where it says "Paste a PGN", and tap the lightning button beside it (Analyze game). The chess engine runs on the device. A quick review takes about 20 seconds.
[White "Ann"]
[Black "Ben"]
[Result "1-0"]

1. e4 e5 2. Nf3 d6 3. Bc4 Bg4 4. Nc3 g6 5. Nxe5 Bxd1 6. Bxf7+ Ke7 7. Nd5# 1-0
4. Play: a game against the computer at any strength, or Pass & Play for two people on one device.

WHAT NEEDS AN ACCOUNT (Sign in with Google): online games, Quick match, Friends, Play nearby, Tournaments, scanning a board from a photo, and Ask why in a review.
Test account: name [ ], password [ ]. It has no two-step sign-in.
If you would rather not sign in, this page shows each of these parts with a picture: {address}store/forms/reviewers.html
To see an online game you need two devices and two accounts. On the first: Play, Online, Start game, As White. It shows a code. On the second: Play, Online, Start game, type the code, Join.

GOOD TO KNOW
- Nothing is for sale. The app says that Pro is coming, and nothing can be bought.
- There are no ads, no analytics and no tracking.
- The camera and the microphone are used only in a video call that a player starts or answers. A photo is used only to read a chess position. The rough position is used only for Play nearby, when a player turns it on.
- A photo of a board and an Ask why question go to Google's Gemini service, which reads them.
- To delete an account: the round Account button at the top of Home, Delete account, Delete my account. The steps are also on {address}delete-account.html
- Contact: {email}'''
BUTTONS=['Discover','Start training','Add games','Paste a PGN','Analyze game','Pass & Play','Sign in with Google','Quick match','Friends','Play nearby','Tournaments','Ask why','Online','Start game','As White','Join','Delete account','Delete my account']
rn=[Q('n-notes','Notes for the reviewers (both stores)',notes,'Fill in the test account where you paste it, not here. Apple allows 4,000 bytes.',privacy=['short-free','meet-signedin','pay-now','svc-none','cho-perm','scan-where','del-how'],proof=[C(J,'data-ct="pz-train"','Puzzles'),C(J,'>Add games</span>','Review'),C(J,"const SIGN_ASK={scan:'Sign in to scan a board'",'what needs an account')],copy=True,his='account',buttons=BUTTONS)]
sec('notes','Both stores','Notes for the reviewers','Google: App access. Apple: App Review Information, Notes','https://developer.apple.com/help/app-store-connect/reference/app-information/platform-version-information',O,'With a way to see every part of the app that needs no account, and what needs one.',rn)
later=[
 'The day Pro goes on sale: "Purchase History" becomes Yes in both stores, and each store asks for its own way of paying inside its app. Read both payment rules then.',
 'When you have answered the question on Report and Block: the answers on chat and user-generated content, and the notes, get the new buttons.',
 'When you have answered the questions on Gemini: the answers on photos and questions name the service that reads them.',
 'When a new kind of data goes to the cloud: the privacy page first, then this page. A check goes red when the two differ.',
]
types={'google':['Approximate location','Precise location','Name','Email address','User IDs','Address','Phone number','Race and ethnicity','Political or religious beliefs','Sexual orientation','Other info','User payment info','Purchase history','Credit score','Other financial info','Health info','Fitness info','Emails','SMS or MMS','Other messages','Photos','Videos','Voice or sound recordings','Music files','Other audio files','Files and docs','Calendar','Contacts','App interactions','In-app search history','Installed apps','Other user-generated content','Other actions','Web browsing','Crash logs','Diagnostics','Other app performance data','Device or other IDs'],
 'apple':['Name','Email Address','Phone Number','Physical Address','Other User Contact Info','Health','Fitness','Payment Info','Credit Info','Other Financial Info','Precise Location','Coarse Location','Sensitive Info','Contacts','Emails or Text Messages','Photos or Videos','Audio Data','Gameplay Content','Customer Support','Other User Content','Browsing History','Search History','User ID','Device ID','Purchase History','Product Interaction','Advertising Data','Other Usage Data','Crash Data','Performance Data','Other Diagnostic Data','Environment Scanning','Hands','Head','Other Data Types']}
needs=[['online games','online-start',''],['Quick match','online-start',''],['Friends','friends','friends'],['Play nearby','nearby','nearby'],['Tournaments','tournaments','tourney'],['scanning a board','scan','scan'],['Ask why','ask-why','']]
same=[['Approximate location','Coarse Location'],['Precise location','Precise Location'],['Name','Name'],['Email address','Email Address'],['User IDs','User ID'],['Address','Physical Address'],['Phone number','Phone Number'],['Other info','Sensitive Info'],['User payment info','Payment Info'],['Purchase history','Purchase History'],['Credit score','Credit Info'],['Other financial info','Other Financial Info'],['Health info','Health'],['Fitness info','Fitness'],['Other messages','Emails or Text Messages'],['Photos','Photos or Videos'],['Voice or sound recordings','Audio Data'],['Contacts','Contacts'],['App interactions','Product Interaction'],['In-app search history','Search History'],['Web browsing','Browsing History'],['Other user-generated content','Other User Content'],['Other actions','Gameplay Content'],['Crash logs','Crash Data'],['Other app performance data','Performance Data'],['Diagnostics','Other Diagnostic Data'],['Device or other IDs','Device ID']]
out=os.path.join(ROOT,'store/forms/answers.json')
json.dump({'about':'What to answer in the forms of Google Play and the App Store, with the code that makes each answer true. WB9, batch 18 #557, B15. {address}, {email} and {seller} come from app-settings.json. An answer takes its proof from the sentences of the privacy page it names (store/pages/proof.tsv), or brings its own.','typesFrom':{'google':'https://developer.android.com/privacy-and-security/declare-data-use','apple':'https://developer.apple.com/app-store/app-privacy-details/'},'his':his,'sections':secs,'later':later,'needs':needs,'types':types,'same':same},open(out,'w',encoding='utf-8'),ensure_ascii=False,indent=1)
open(out,'a').write('\n')
print(sum(len(s['answers']) for s in secs),'answers in',len(secs),'parts;',len(his),'lines for him; notes',len(notes.encode()),'bytes')
