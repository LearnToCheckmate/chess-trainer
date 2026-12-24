import os
ROOT=os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','..'))   # the repository, wherever it is checked out
# writes store/texts/texts.json: the texts for both stores, in two versions, each line with the claims it makes (WB11)
import json
D='2026-12-23';J='chess.jsx'
C=lambda f,t,w:['code',f,t,w]
def claim(id,say,screen,see=None,proof=(),privacy=(),count=None):
    e=dict(id=id,say=say,screen=screen)
    if see:e['see']=see
    if count:e['count']=count
    if privacy:e['privacy']=list(privacy)
    if proof:e['proof']=[list(p) for p in proof]
    return e
claims=[
 claim('lessons','166 lessons on openings, gambits and endgames','Discover',{'at':'discover','words':['166 lessons','Openings','Gambits & Traps','Endgames']},[C(J,'LIB.push(...OPENINGS,...ENDGAMES,...MORE)','the library the screen lists')],count={'n':166,'of':'lessons'}),
 claim('watch','You watch a line with a note beside it, then you play the moves yourself','A lesson: "Now I\'ll try it"',{'at':'lesson','words':[],'labels':["Now I'll try it"]},[C(J,"const curNote=inDemo&&demoPly>0?(learnNotes[demoPly-1]||''):'';",'the note of the move on the board')]),
 claim('wrong','The app says when a move is wrong, and shows the right one when you ask','A lesson, after a wrong move',{'at':'lesson-wrong','words':['✗']},[C(J,"'The book move is '+line[step]",'with the hint on, the right move is named')]),
 claim('puzzles','890 puzzles, each with a hint','Home, and any puzzle',{'at':'home','words':['890 tactical puzzles']},[C(J,"sub:'890 tactical puzzles'",'the number on Home')],count={'n':890,'of':'puzzles'}),
 claim('hint','Every puzzle has a hint','A puzzle: the light bulb',{'at':'puzzle','words':[],'labels':['Hint']},[C(J,'the 890 puzzles have two or more moves to find and each had one hint','and where a puzzle has more moves, each has its own')]),
 claim('tactics','13 tactics, each shown on a board','Discover, Tactics & strategy',{'at':'tactics','words':['1 of 13']},[C(J,'const TACTICS=[','the list the page goes through')],count={'n':13,'of':'tactics'}),
 claim('strategy','18 ideas of strategy, each shown on a board','Discover, Tactics & strategy, Strategy',{'at':'strategy','words':['1 of 18']},[C(J,'const STRAT=[','the list the page goes through')],count={'n':18,'of':'strategy'}),
 claim('ranks','The puzzles are a road through eight ranks, from Novice to Grandmaster','Puzzles',{'at':'road','words':['Novice']},[C(J,"const _RANKS=[['Novice',",'the ranks')],count={'n':8,'of':'ranks'}),
 claim('paste','You can paste a game','Review, Add games',{'at':'review','words':[],'labels':['Paste a PGN here']},[C(J,'data-ct="paste-box"','the box')]),
 claim('fetch','The app gets your games from Chess.com or Lichess by your username','Review, Add games',{'at':'review','words':['Chess.com','Lichess']},privacy=['q-import']),
 claim('grade','Every move of a game gets a grade','A review: the sheet with the grade',{'at':'review-move','words':[],'ct':['rev-grade-sheet']},[C(J,"const GRADE_LADDER=[['Brilliant',",'the grades')]),
 claim('reason','A mistake gets its reason in words, and the better move','A review: the sheet with the grade',{'at':'review-move','words':['is best'],'ct':['rev-grade-body']},[C(J,'data-ct="rev-grade-body"','the words under the grade')]),
 claim('accuracy','Each side gets a number for how well it played','A review: the summary',{'at':'review-summary','words':['Accuracy']},[C(J,"{d.moves>0?'Accuracy':'Not scored'}",'under the number')]),
 claim('device','The chess engine works on the player\'s own device','A review with no connection',None,[],privacy=['q-review']),
 claim('drill','The positions a player got wrong come back as exercises','Review, Practice your mistakes',{'at':'drill','words':['Practice your mistakes','1 due today']},[C(J,"text:'Practice your mistakes: '",'the Coach leads there too')]),
 claim('bots','Five computer opponents, from beginner to master strength','Play, Computer',{'at':'bots','words':['Pip','Rosa','Milo','Astrid','Viktor','500','2350']},[C(J,"elo:2350,blurb:'Master strength.",'the strongest'),C(J,"elo:500,blurb:'Just learning.",'the weakest')],count={'n':5,'of':'bots'}),
 claim('strength','Or any strength from 400 to 2400','Play, Computer: the slider',{'at':'bots','words':['Strength'],'range':[400,2400]},[C(J,'const ELO_MIN=400, ELO_MAX=2400;','the two ends of the slider')],count={'n':400,'of':'eloMin'}),
 claim('strengthTop','2400 at the top','Play, Computer: the slider',{'at':'bots','words':[],'range':[400,2400]},[C(J,'const ELO_MIN=400, ELO_MAX=2400;','the two ends of the slider')],count={'n':2400,'of':'eloMax'}),
 claim('pass','Two people can play on one device','Play, Pass & Play',{'at':'setup','words':['Pass & Play']},[C(J,"'Pass & Play'",'the tile')]),
 claim('online','A signed-in player can play a friend online','Play, Online',{'at':'online','words':['Sign in with Google','share a code']},privacy=['q-account']),
 claim('noads','No ads','No screen has one',None,privacy=['short-ads','svc-none']),
 claim('noaccount','No account is needed to learn, solve, review or play the computer','Every screen above is opened signed out',{'at':'home','words':['Discover','Puzzles','Review','Play']},privacy=['q-account','short-free']),
 claim('offline','After the first start all of that works with no connection','The app with the network off',None,privacy=['q-offline']),
 claim('sync','Signed in, the progress is on all devices','The Account sheet, signed out',{'at':'account','words':['Sign in to sync your progress']},privacy=['short-account','prog-what']),
]
T=lambda t,*c:dict(t=t,c=list(c))
H=lambda t:dict(t=t,h=True)
good=[H('Good to know:'),
 T('\u2022 No ads','noads'),
 T('\u2022 No account needed to learn, solve puzzles, review games or play the computer','noaccount'),
 T('\u2022 After the first start, all of that works without a connection too','offline'),
 T('\u2022 Sign in to keep your progress on all your devices, and to play a friend online','sync','online')]
versions=[
 dict(id='1',title='Learn it, then understand it',forWhom='Speaks to somebody who wants to learn. The lessons come first.',name='{name}',subtitle='Learn chess. Understand why.',
  short='Learn openings, solve puzzles, and see why a move in your game was a mistake.',shortClaims=['lessons','puzzles','reason'],subtitleClaims=['lessons','reason'],
  full=[T('Every move in chess has a reason. {name} shows it to you.','watch','reason'),
   H(''),
   T('Watch an opening move by move, with a short note beside it. Then play the moves yourself. The app tells you when one is wrong.','watch','wrong'),
   H(''),H('What is inside:'),
   T('\u2022 166 lessons on openings, gambits and endgames','lessons'),
   T('\u2022 890 puzzles, each with a hint','puzzles','hint'),
   T('\u2022 13 tactics and 18 ideas of strategy, each shown on a board','tactics','strategy'),
   T('\u2022 Reviews of your own games: a grade for every move, and for a mistake the reason and the better move','grade','reason'),
   T('\u2022 Practice your mistakes: the positions you got wrong come back as exercises','drill'),
   T('\u2022 Five computer opponents, from beginner to master strength, or any strength from 400 to 2400','bots','strength','strengthTop'),
   T('\u2022 Pass & Play for two people on one device','pass'),
   H(''),H('Your games from other places:'),
   T('Paste a game, or type your Chess.com or Lichess username. The app gets your games, and you pick one to review.','paste','fetch'),
   H('')]+good,
  keywords='openings,puzzles,tactics,endgame,lesson,checkmate,gambit,blunder,beginner,practice,review,opponent',
  news='The first version. Lessons on openings and endgames, puzzles, reviews of your own games, and games against the computer or a friend.',newsClaims=['lessons','puzzles','grade','bots','pass']),
 dict(id='2',title='Your own games first',forWhom='Speaks to somebody who plays already and wants to know what went wrong. The review comes first.',name='{name}',subtitle='Learn from your own games',
  short='Review your games: see each mistake, the reason for it, and the better move.',shortClaims=['reason','grade'],subtitleClaims=['reason','drill'],
  full=[T('You lost a game and do not know why? {name} shows you.','reason'),
   H(''),
   T('Paste the game, or type your Chess.com or Lichess username and pick one. A chess engine looks at every move, on your own device.','paste','fetch','device'),
   H(''),H('You see:'),
   T('\u2022 a grade for every move','grade'),
   T('\u2022 for a mistake, the reason in plain words and the better move','reason'),
   T('\u2022 a number for how well each side played','accuracy'),
   H(''),H('Then you train what went wrong:'),
   T('\u2022 Practice your mistakes: the positions you got wrong come back as exercises','drill'),
   T('\u2022 890 puzzles, each with a hint','puzzles','hint'),
   T('\u2022 166 lessons on openings, gambits and endgames: watch first, then play the moves yourself','lessons','watch'),
   T('\u2022 13 tactics and 18 ideas of strategy, each shown on a board','tactics','strategy'),
   H(''),H('And you play:'),
   T('\u2022 Five computer opponents, from beginner to master strength, or any strength from 400 to 2400','bots','strength','strengthTop'),
   T('\u2022 Pass & Play for two people on one device','pass'),
   H('')]+good,
  keywords='review,analysis,mistake,blunder,accuracy,engine,openings,puzzles,tactics,endgame,checkmate,practice',
  news='The first version. Start with a game you lost: paste it, and see which moves were mistakes and what was better.',newsClaims=['paste','grade','reason']),
]
limits=[
 dict(field='name',say='Name',google=30,apple=30,unit='letters',url='https://developer.apple.com/help/app-store-connect/reference/app-information/app-information'),
 dict(field='subtitle',say='Subtitle',apple=30,unit='letters',url='https://developer.apple.com/app-store/product-page/'),
 dict(field='short',say='Short description',google=80,unit='letters',url='https://support.google.com/googleplay/android-developer/answer/9859152'),
 dict(field='full',say='Full description',google=4000,apple=4000,unit='letters',url='https://support.google.com/googleplay/android-developer/answer/9859152'),
 dict(field='keywords',say='Keywords',apple=100,unit='bytes',url='https://developer.apple.com/help/app-store-connect/reference/app-information/platform-version-information'),
 dict(field='news',say='What is new, the first one',google=500,apple=4000,unit='letters',url='https://support.google.com/googleplay/android-developer/answer/9859348'),
]
rules=[
 dict(id='names',store='Apple',say='No names of other apps or companies in the name, the subtitle or the keywords.',url='https://developer.apple.com/app-store/review/guidelines/#accurate-metadata',read=D,how='opened'),
 dict(id='nameonly',store='Apple',say='The name is the name of the app and nothing else: no price, no description.',url='https://developer.apple.com/app-store/review/guidelines/#accurate-metadata',read=D,how='opened'),
 dict(id='keywords',store='Apple',say='Keywords: 100 letters, a comma between them and no space after it, no word twice, no plural beside its singular, no name of a category, not the word "app".',url='https://developer.apple.com/app-store/product-page/',read=D,how='opened'),
 dict(id='metadata',store='Google',say='No "free", "best" or "number one", no price, no emoji, no words in capitals in the name; no list of keywords in the description.',url='https://support.google.com/googleplay/android-developer/answer/9898842',read=D,how='read through the search tool'),
 dict(id='platforms',store='Apple',say='No other phone system and no other app store is named.',url='https://developer.apple.com/app-store/review/guidelines/#accurate-metadata',read=D,how='opened'),
 dict(id='firstnews',store='Apple',say='The first version has no field for what is new. Google\'s has one.',url='https://developer.apple.com/help/app-store-connect/reference/app-information/platform-version-information',read=D,how='opened'),
]
out=os.path.join(ROOT,'store/texts/texts.json')
json.dump({'about':'The texts for Google Play and the App Store, in two versions. WB11, batch 18 #557, B15. {name} comes from app-settings.json. c names the claims a line makes; each claim has the screen it can be seen on (gate 522 opens it) and its proof. A line with h makes no claim: a heading or an empty line.','pick':'1','why':'It says what the app does for somebody new, and most of the app is lessons and puzzles that work from the first minute. Version 2 fits a player who already has games to review.','said':{'what':'Version 1, learn first.','when':'297 A, 23 Dec 2026','so':'Version 1 is the picked one. Version 2 stays in the file as the other. The front page and the share picture take the same headline.'},'nameRoom':16,'nameRoomWhy':'The name is not final (his word of 23 Dec 2026). Every length is held for a name of 16 letters, the longest on his list, as well as for the name app-settings.json holds today. No name is written in this file or in its check.','versions':versions,'claims':claims,'limits':limits,'rules':rules},open(out,'w',encoding='utf-8'),ensure_ascii=False,indent=1)
open(out,'a').write('\n')
for v in versions:
    full='\n'.join(x['t'] for x in v['full']).replace('{name}',json.load(open(os.path.join(ROOT,'app-settings.json'),encoding='utf-8'))['name'])
    print(v['id'],'subtitle',len(v['subtitle']),'short',len(v['short']),'full',len(full),'keywords',len(v['keywords'].encode()),'news',len(v['news']))
