// gates/engine-extract.js  —  #443
// Load the PURE chess engine out of chess.jsx into plain Node, with no browser and no React.
//
// WHY THIS EXISTS, and why it is not another copy of the engine. The brilliancy measurement
// (jobs/brilliant-gate-cannot-fire-on-a-non-sacrifice-only-move-2026-09-30) has to run the SHIPPED
// brilliantGate over real games and compare it against a candidate. Re-implementing the gate in the
// harness would measure the harness; this reads the real declarations out of chess.jsx by balanced
// braces, exactly as gates/unit-drill-why.js does, so the thing under test IS the thing that ships.
//
// THE RULE IT OBEYS, from CLAUDE.md: "a harness that substitutes the thing under test silently will be
// believed." So this module exports `SOURCE_MD5` and every caller prints it. If a run's output does
// not say which chess.jsx it read, it is not evidence.
'use strict';
const fs=require('fs'),path=require('path'),crypto=require('crypto');
const SRC_PATH=process.env.CT_SRC||path.join(__dirname,'..','chess.jsx');
const src=fs.readFileSync(SRC_PATH,'utf8');
const SOURCE_MD5=crypto.createHash('md5').update(src).digest('hex').slice(0,12);

// Split chess.jsx into top-level declaration blocks: a block starts at a line beginning with
// [async] function/const/let/var at column 0 and runs to the line before the next such line.
// #545 item (91) [jobs/the-grading-helpers-moved-and-the-extraction-instrument-did-not-so-e-classify-throws-on-main-
// 2026-10-08]: `async function` did not start a block, so a top-level async function was absorbed into the body of the
// declaration above it (the job measured analyzeGameCounts swallowed into isBrilliant's block).
const lines=src.split('\n');
const starts=[];
for(let i=0;i<lines.length;i++) if(/^(async\s+function|function|const|let|var)\s/.test(lines[i])) starts.push(i);
const blocks=new Map();   // name -> {text, order}
for(let s=0;s<starts.length;s++){
  const a=starts[s], b=(s+1<starts.length?starts[s+1]:lines.length);
  const m=/^(?:async\s+function|function|const|let|var)\s+([A-Za-z_$][\w$]*)/.exec(lines[a]);
  if(!m) continue;
  if(!blocks.has(m[1])) blocks.set(m[1],{text:lines.slice(a,b).join('\n'),order:a});
}
function need(names){
  const miss=names.filter(n=>!blocks.has(n));
  if(miss.length) throw new Error('engine-extract: not found in '+SRC_PATH+': '+miss.join(', '));
  return names.map(n=>blocks.get(n)).sort((x,y)=>x.order-y.order).map(b=>b.text).join('\n');
}

// The pure engine, in source order. OPENINGS (chess.jsx:203) is deliberately NOT here: it reads
// window.CTLESSONS and nothing below needs it.
// #549 item (28): the last row (PNAME .. styleBias) is the one brilliant rule's sentence and its regrade, with what they read, so
// gate 82 measures the shipped functions and not copies.
const NAMES=['FLAG_KEYS','flagOf','wrongWhy','replyWhy','lineWinWhy','_matList','bestLineSay','_anaCap','anaSay','FILES','rc2sq','inB','opp','initBoard','initGame','fromFEN','toFEN','cloneB','isAttacked','findKing','isInCheck','pseudoMoves',
  'applyMove','getLegal','getMovesFrom','disambig','toSAN','makeMove','getStatus','VAL','mateW','PST',
  'evaluate','makeFast','orderMoves','QDEPTH','quiesce','minimax','evalPawns','cleanSAN','parsePGN',
  'PGN_TAG','PGN_WORD','PGN_DOUBT','PGN_NEXT','PGN_FIRST','PGN_LONG','PGN_HID','pgnMove','pgnScan','matchSanLenient','loadSteps','loadSANs','rankSteps','rankMoves','classify','SEEVAL','seeSq','BRIL_FLOOR','BRIL_NEEDED','BRIL_RULE_DEFAULT','BRIL_RULE','BRIL_A','BRIL_A_LINE','BRIL_CAP_WAIVE','brilHangAge','brilCheckArm','brilTakeFree','brilSqNet','brilHasEscape','brilNewThreat','brilCounterHolds','brilClaimCheck','brilPlainTxt','brilShowTxt','sq2rc','brilliantGate','isBrilliant','nextBestW','missedBrilliant','MISSED_BRIL_DEFAULT','MISS_CLEAR','MISSED_BRIL',
  // #545 item (91): the eleven grading helpers #440 and #491 added. classify reads CLS_BANDS, so without them E.classify()
  // threw "CLS_BANDS is not defined" on every call.
  'winPct','winDrop','classifyByLoss','CLS_BANDS','GRADES2_DEFAULT','GRADES2','GRADE_VER','CLS_BANDS2','FORCED_CLS','BEST_CLS','classifyMove','clsByName','matesMover','mateLadder','DRILL_GRADES','drillGrade','ACC_RATE','ACC_CAP','ACC_CURVE','ACC_ANY','accCost','gameAcc',
  'PNAME','brilGiveTxt','forkTargets','forkTxt','brilCardWhy','uciToMove','moveMotifs','moveGist','REV_TBLK','REVIEW_HASH_MB','REV_DCAP','REV_UCI_SETUP','revGoCmds','revStoreOf','revQ16At','revQuickOf','revQ16Plan','revQ16Fill','revQ16Want','revLossWinQ','REV_FORCED','REV_AGAIN','REV_ALONE','REV_AGAIN_DX','REV_AGAIN_NODES','_moveU','revBack','revHolds','revPairs','revAfter','revOver','onlyMoves','onlyBack','revLineAt','holdFirst','revGradePly','REV_AHEAD','revTen','revDoubt','REV_SEV','revSev','revAgainAsk','revAt','revRead','revGot','revEndLook','revLookAgain','revAskOn','sfGradePly','brilliantV1ok','_tallyBucket','_tallySplit','BOOK_CLS','effCls','effLabel','BOOK_BREAKS','bookBreaks','bookSound','gradeHist','START_PLACEMENT','evCacheWhole','regradeGame','moveHits','bestMove','styleBias',
  // #549 item (97): the mistakes-drill grader and its two sentences, so gate 17 and the disagreement measurement of job (106) run the
  // shipped functions (whyShape is the generator the accept sentence reuses).
  'whyShape','findMoveBySAN','whyBand','DRILL_RANK_DEPTH','_drillRankMax','_drillRank','_drillRankStore','ownRankWarm','DRILL_ACCEPT','drillAcceptMsg',
  // #549 item (35): the brilliancy motif tagger, read by gates/measure-brilliancy-motifs.js and gate 89.
  'BRIL_MOTIF_ORDER','brilBears','brilBetween','brilMotifs','BRIL_LIB_DEFAULT','BRIL_LIB','BRIL_LIB_MAX','BRIL_KIND_NAME','BRIL_KIND_MEANING','_brilCardMemo','brilCardGate','_brilKindMemo','brilKind','brilTradeCard','brilCardsTidy','BRIL_CLASSICS','BRIL_CLASSIC_CARDS','_brilKindsMemo','brilKinds',
  // batch 13 q4: the followed players shelf of the Brilliant library (their cards, the sentence in the third person, the merge), so gate 179 runs the shipped functions (no apostrophe here, gate 79 X1)
  'FOLLOW_BRIL_K','FOLLOW_BRIL_MAX','brilWhyOf','followWho','followBrilCards','followBrilMerge',
  // #549 item (98): the opening book - the named-position table, its key, and the Book count the review reads, so gate 87 and
  // gates/opening-book/build.js run the shipped functions (lessonBookPlies takes the lesson list as an argument; the stub window has none).
  'BOOK_TABLE_DEFAULT','BOOK_TABLE','bookKey','_bookSet','bookIdx','bookHas','bookTablePlies','lessonBookPlies','openingBookPlies','BOOK_POS',
  // batch 18 PL13 (gate 486): the name of a named position, and the opening a game is called by (gates/opening-book/build.js writes the tables)
  'BOOK_NAMES','BOOK_NAME','bookLabel','OPEN_PLIES','OPEN_AT','openingLessons','nameOpening','openingAt','_openGame','openingLive',
  // batch 18 DR12, first part (gate 566): the one question of his games - a row, the game played out, the question itself and its warm-up
  'pgnSans','gamesRow','gamesChess','ccKind','gamesPos','gamesReps','GAMES_LOOK','gamesId','gamesMv','gamesLook','gamesFar','gamesAsk','gamesWarm',
  'SPOT_MIN','SPOT_UNDER','SPOT_BEHIND','SPOT_BIG','SPOT_MAX','SPOT_READ','SPOT_MEN','spotAtHome','SPOT_LESSONS','SPOT_OPEN','spotLessons','LESSON_FOE','lessonFoe','gameLesson','spotOpening','spotOwn','LESSON_FEW','LESSON_MET','lessonPlace','lessonMet','lessonRows','lessonGames','lessonGamesSay','gamesFirst','usualScore','weakGroup','gamesPlayed','WEAK_FEW','weakSpot','spotTally','spotMid','spotTakes','SPOT_SHORT','spotShort','spotPawn','spotName','spotGroups','spotFind',
  '_mvUci','SPOT_FROM','SPOT_TO','SPOT_NEAR','SPOT_OUT','SPOT_WORTH','spotAims','spotRead','SPOT_LEVEL','SPOT_MISS','spotCame','spotMisses','spotSlip','spotCount','SPOT_MAN','spotPawns','spotWhen','spotLine',
  // batch 18 DR13 (gate 567): the positions a spot is practiced from, the run that is played on, the sentences read off the board, and what he is asked today (no apostrophe here)
  '_glDay','SPOT_DEAL','SPOT_SAME','SPOT_ONE','SPOT_DEEP','SPOT_REPLIES','spotFen','spotSan','spotHis','spotNear','spotDeal','spotProve','spotReply','spotRun','spotPin','spotIdea','spotAskTxt','SPOT_ASK','SPOT_ASK2','spotAskLow','spotFrom','spotOnTxt','spotWon','SPOT_LOST','spotPoor','spotOrder','spotEight','spotQueue','spotMark','SPOT_CARD','spotWalk','spotWorkTidy','spotWorkJoin','SPOT_LAST','SPOT_SINCE','SPOT_HOLD','spotHeld','spotSince','spotSinceTxt','spotDueTxt','spotSay','spotTell','drillEndTxt',
  // batch 18 DR22 (gate 626): the map of his own games - one position out of the rows, the ways to an opening and to a trouble spot, the lesson for a position, and the words (no apostrophe here, gate 79 X1)
  'GMAP_FEW','GMAP_END','GMAP_START','gmapPos','gmapBones','gmapCould','gmapHits','gmapNew','gmapSee','gmapPlay','gmapOn','gmapCame','gmapStood','gmapRoad','gmapPlace','gmapOpening','gmapSpot','GMAP_LINES','gmapSame','gmapBook','gmapMay','gmapOnLine','gmapMan','gmapLesson','gmapLessonTxt','gmapNo','gmapGames','gmapName','gmapWay','gmapEnds','gmapCount','gmapHead','gmapAsk','gmapOver','gmapOnly','GMAP_NONE','gmapStand','gmapLikes',
  // #550 item (51): the second move a review rated, on a drill card - its switch, so the E0 line of gate 52 reads the shipped default.
  // (No apostrophe in a comment inside this array: gate 79 X1 reads the names between quote marks, and one read a fragment of this line as a name.)
  'REVIEW_TWO_DEFAULT','REVIEW_TWO',
  // #550 hint audit: the concrete reading and the two drill texts it feeds
  'concreteRead','_cheapAttacker','_pinsTo','_takerOn','_mateInOne','missWhy','_bestCapNet','drillThreatSay','drillVerdict','drillFx','drillFxRead','mistakeHint','WHY_DRILL_MAXW','PZ_END','PZ_THEN','pzWon','_pzFork','_pzForkOver','pzText','PZ_LABEL','PZ_TEACH','pzLabelOf','TACTICS','_themeLabel','pzHintAt','PZ_FINISH','pzMissNote','PZ_BAND','pzLetsGo','_pzMat','answerStands','winsBack','_had','_newWin','_checkWin','_drawByChecks','_backFor','theyTake','_checkBy','_mvCapNet','_bearing','IN_CHECK','_crOut','CARD_HINTS','cardHint','_pzMate','_pzMateIn','_pzQuiet','_pzPromo','sameReply','_sanDesc','_pzTxtC','gistInContext','RT_PW','rtV','rtCap','rtSq','rtN','rtRun','rtFirst','rtGist','rtForkT','rtTwo','rtStand','rtLadder','rtLadder0','ladderClaimCheck','FX_THREAT_MIN','FX_MATE_WORD','fxN','FX_MATE_SAY_MAX','fxMateIn','fxMateOf','fxLine','fxU','factSheet','fxThreatReal','ladderEngineCheck','fxPlain','rtQuiet','reviewText0','reviewText','dropTxt','brilHint','mistakeWhy',
  // #550 HEX-T-08: the review sacrifice pieces (the taker and the sentence of the Brilliant card went with batch 18 BR15, which reads the review line); no apostrophes in this list, gate 79 reads its names by quote marks
  'SAC_LINE_MAX','sacTaker','sacLine','sacKeep','refuteTxt',
  // #553 jobs/when-the-app-says-mate-in-n-show-the-moves-on-the-board-2026-11-19: what a message claims, the one check a mate line passes, and its words (gate 187)
  'MATE_WORDS','mateClaim','mateLineCheck','mateLineSans','mateLineSay','brilLineCheck','brilLineSay',
  // #551 batch 12: the engine is repeatable under test (localStorage ct_engdet); bestMove reads engDet for its jitter
  'ENGDET_NODES_PER_MS','engDet','engDetSearch',
  // batch 13: the three good-move readings of the Review line, the words of the why pill, the engine line in words and the summary coach line, so gate 169 runs the shipped functions (no apostrophe here, gate 79 X1)
  'rtRead','playWhyTxt','explainLine','revBase','revNo','revChain',
  // batch 13: the pure pieces of the scan steps (the grid of a scanned board, its problems, the FEN a game starts from), so gate 174 runs the shipped functions (no apostrophe here, gate 79 X1)
  'scanGridOf','scanPlacement','scanBoardProblem','scanFenFor','scanTurnProblem',
  // batch 13, Desk answers q7 and q9: the one place a quoted move loses its sign, and the summary bubble with the toughest-moment rule it shares with Coach s take, so gate 169 runs the shipped functions (no apostrophe here, gate 79 X1)
  'rtSay','revMover','revToughI',
  // batch 14, jobs/tactics-strategy-wrong-chess-and-messages-2026-11-12: the line a wrong try on a Tactics card shows, so gate 175 TC-R246f runs the shipped function over every legal wrong move in node and TC-R246g holds the screen to it (no apostrophe here, gate 79 X1)
  'tacWrongLine',
  // batch 18 LS30 and LS31 (gates 544 and 545): First steps - the rules its right squares, its fewest moves and its lines for a wrong tap come from. FSTEPS is EMPTY here: the positions and words are in lessons.js (window.CTFIRST) and gates/drive/first-steps.js copies them in, as libFill does in the app (no apostrophe here, gate 79 X1)
  'FSTEPS','FS_N','FS_PLACE','fsGame','fsWhite','fsAt','fsMoves','FS_SQ','fsLine','fsMen','fsKing','fsHit','fsRight','fsDoes','fsWay','fsBetween','fsLight','fsWhy','FS_NOT','fsTapSay','fsMoveSay','fsDoneSay','fsTidy' /* LS44 */,'fsPlaceRead','fsOpenAt','fsOn',
  // batch 14, jobs/brilliancy-library-and-motif-coverage-2026-09-23: the account merge, so gate 181 TC-R250l runs the shipped rule for the followed players store (no apostrophe here, gate 79 X1)
  'SYNC_SETS','syncItemId','syncAlive','syncMetaRead','syncMetaMerge','syncIsDefault','SYNC_PREF_DEFAULT','RATING_START','COACH_KEEP','capMistakes','MISTAKES_CAP','MISTAKE_TYPE_CAP','syncMerge',
  // #555 B2 job 38 (jobs/saved-mistakes-grouped-by-type-the-cards-first-need-a-type-2026-12-01): the type every saved mistake card carries, so gate 990-mistake-types runs the shipped function over real cards (no apostrophe here, gate 79 X1)
  'MISTAKE_TYPES','MISTAKE_TYPES_V','MISTAKE_TYPE_OF','mistakeType','mistakeUntyped','typeMistakes',
  // RV49 and RV50 (batch 18, B4): the captures on one square counted as one exchange, what the review callers hand reviewText about the move before, and the material standing of a board, so gate 442 runs the shipped functions
  'revRun','revPrev','exchRead','_matWords','matStand','rtExch',
  // RV51 (batch 18, B4): whether the engine line takes a piece where it stands, and the cheapest piece that can take it, read by the mistake ladder
  'rtTakenOn','rtLefts','rtTaker','rtLostQ','fxWon','fxSure','fxThreatSay','rtNewHit','rtCheck','rtPoint','rtGuard','rtLast','fxNames','fxQuiet','_crKept','rtConcrete',
  // RV53 (batch 18, B12): the toughest moment of a game and who won it, so gate 444 reads whole takes in node (no apostrophe here, gate 79 X1)
  'TOUGH_GRADES','revWinner',
  // RV84 (batch 18, B12): the part of a game read off one board, and off every board of a review, which Coach s take names its part by (gate 564; no apostrophe here, gate 79 X1)
  'PART_NAME','boardPart','revParts',
  // RV69 (batch 18, B8): the words of the summary second box, part of Coach s take now, and the take as the summary prints it, so gates 169 and 201 run them in node (no apostrophe here, gate 79 X1)
  'coachTake',
  // RV85 (batch 18, B12): the three parts of Coach s take - the slips with the reasons the review gives them, what one cost, the best moment of a won game, what the slips had in common and the one thing to do (gate 565; no apostrophe here, gate 79 X1)
  'TAKE_TIMES','takeTimes','takeSan','takeSlip','takeSlips','takeCross','takeSum','takeNames','takeLine','takeOwed','takeDid','rtRep','sayBare','takeLost','takeWide','takeFits','takePick','takeCost','takeBest','takeCommon','TAKE_DO','takeDo','takeStale','takeHow','takeEnd','takeParts',
  // DR1 (batch 17, B4): the version-2 re-key of a version-1 card, which typeMistakes now calls, so gate 347 TC-R556dr runs it in node
  'MISTAKE_V1_DEF','mistakeMigrate','mistakeMigrateList',
  // DR7 (batch 18, B8): when a saved mistake is dealt again after a right answer, so gate 464 runs the shipped rule in node (no apostrophe here, gate 79 X1)
  'AGAIN_MIN','AGAIN_MAX','dayNo','againDays','againState','mistakesDue','againAt','mistakeRight','mistakeWrong',
  // batch 18 RV55 (gate 446): the PGN reader whole - the tags, the first game of a paste, the set-up start - and where a half-read game stopped, with its words (no apostrophe here, gate 79 X1)
  'parsePGNHeaders','START_FEN_PLACEMENT','readSetupFen','pgnStart','CUT_SAN_MAX','pgnCut','cutHead','cutWhy','cutNote',
  // batch 18 RV57: the row a pasted game has in Your games (gate 448)
  'coachClean','pgnMovesFrom','PASTE_LONG','pasteBare','pasteId','pasteNamed','pasteSame','pasteRow','pasteAdd','_pdFmt','pasteDay','_gameMv','gameMv','pasteShown','glWhen',
  // batch 18 AC12 and AC13: what a pull does to one value, whole (the kinds it accepts, the form the app writes, the merge, the cut of the followed accounts), so gate 498 runs the shipped rules over thousands of pairs of phones (no apostrophe here, gate 79 X1)
  'COACHES' /* HM28: the coaches and coachOf, which stands in the same statement and which syncIsDefault asks */,'NOTES_K' /* HM26: the names of the players notes, and in the same line NOTES_DB, which ctDeviceWipe asks */,'ACCT_K','WELCOME_ELO','lvlGuess','syncList','planSide','dateNo','acctsCut','tacTicks','syncForm','syncOne','syncTooBig','storeFit','STORE_KIND','SK_BAD','skObj','skStr','skNum','skId','skList','skMap','skRec','SK_CARD','SK_GAME','SK_TALLY','ELO_MIN','migLearnProg','migTrain','migSlate','migVarKey','LIB_RENAMED','VAR_RENAMED','LIB','coachTierRead',
  'brilTidy','mistakesTidy','cardRuns','cardRunFollows','_cardRunMemo','brilRunKey','mistakeRunKey',
  // batch 18 PZ25 (gate 612): his best in 3 minutes, of two phones the higher one, which syncForm and syncMerge ask (no apostrophe here, gate 79 X1)
  'runBestTidy','runBestOf','runMissTxt',
  // batch 18 LS41 (gate 588): the sections of a lesson page and the order of the lessons in each, so the gate asks the shipped function where a lesson stands (no apostrophe here, gate 79 X1)
  'groupOf','LIB_POP','LIB_END','libGroups',
  // batch 18 LS42 (gate 590): the lessons that are a line of another now, and everything that finds a lesson by a name or a number an older build stored (no apostrophe here, gate 79 X1)
  'LIB_FOLDED','libNow','libLineKey','libHit','libOld','libGuest','_libFold','lplNow','lessonPlaceAt','lessonIsFree','LIB_IDX_MOVED','LIB_IDX_550','LIB_IDX_557','shiftIdx','shiftLastLesson','shiftLastLesson550','shiftLastLesson557','migLastLesson','migPulledLastLesson','RELATED','COACH_PICKS','COACH_SOUND',
  // batch 18, the last read (gate 589): what a store of clean days says of a lesson, the marks that stay when a lesson gets more lines, and what a clean run writes (no apostrophe here, gate 79 X1)
  'LEARN_GOAL','LINES_BEFORE','lpMarks','linesOf','lpDays','lpStats','newLines','lpSay','lpMastered','lpTick','lpPut',
  // batch 18 RV71: the games of one paste, the corrected text of a half-read one, the account row of a pasted game, and what a refused write does (gate 528)
  'pgnSplit','pasteWords','pasteFix','pasteTwin','STORE_OWN_SET','GAL_SET','rawSet','storeFull','STORE_OWN_ROOM','storeRoom','storePut',
  // batch 18 RV47, the red on the drill bar: what the drill bar writes for a reading and what the play-on line says of a losing move, both from the White side, so gate 414 runs the shipped functions (no apostrophe here, gate 79 X1)
  'mateLbl','drillBarVal','drillBarLbl','playOnRateTxt',
  // batch 18 AC18 (gate 574): the mark of an account a phone brought back, and the rule that a phone keeps the name in its own box, both read by the cut and the merge (no apostrophe here, gate 79 X1)
  'acctBack','acctsKeepOwn','acctOutNames',
  // batch 18 BR15 (gate 541): what a Brilliant card says the sacrifice wins, read off the review line - the reader of the line and the closing words (no apostrophe here, gate 79 X1)
  'BRIL_NUM','brilMen','_brilPts','_brilMat','_brilShield','_brilWinCap','brilLineRead','brilWinTxt','brilStand','BRIL_BARE','brilLineOf','brilKeep','brilCardOf','brilHasLine','brilMergeWords','brilWant','brilWordsTake','brilSameLine','brilWhyTidy','followBrilTidy','brilMateLine',
  // batch 18 RV73 part 2 (gate 534): what the look at a review he already has would ask, the grades it may bring, the moves it changed and the line that says so, and what his saved cards do then (no apostrophe here, gate 79 X1)
  '_bandOf','GRADE_LADDER','revOwes','gradeRank','revWorse','revEndKeeps','revMoved','_gradeA','revAgainTxt','mistakesFollow','evalCacheKeyOf',
  // batch 18 WB4 (gate 514): the move to a new address - what a store handed over is, whether it came whole, and how it is joined with the store that is there, so the join runs in node as it ships (no apostrophe here, gate 79 X1)
  'syncMark','syncStamp','syncMetaLoad','syncMetaSave','syncMetaPut','syncGet', /* batch 18 B44, AO-11 (gate 574): the marks a pull throws away, and a mark he makes himself */ 'moveKey','moveSum','moveRead','moveObj','moveMap','moveList','gsReal','gsJoin','gsTold','moveStats','MOVE_JOIN','moveOwn','moveJoin','moveTrim','STORE_ASIDE','EVAL_CACHE_MAX','KEEP_PHONE','KEEP_HIS','CT_WIPE_KEEP','ctWipeKeep','SYNC_LOOK','SYNC_META','acctId','syncMetaPrune','acctMergeRows','ACCT_GMAX_STORE','acctRowKey',
  // batch 18 AC16 (gate 542): his pasted and played games in the account - the name a row has there, two lists put together, what goes up and with which reviews (no apostrophe here, gate 79 X1)
  'PASTE_ACCT','PASTE_REV_ROOM','pasteKind','pasteSyncId','pasteFull','pasteByAge','pasteTold','pasteJoin','pasteMerge','pasteReview','utf8Len','pasteReviewsOf','pasteWith','pasteForSync','REV_DEPTHS','revCacheKey','revLevel',
  // batch 18 AC20, second part (gate 599): clear the phone and start the page again, the one function for it, with the clearing it calls (no apostrophe here, gate 79 X1)
  'NAV_LIVE','_startOver','ctStartOver','storeFreeze','ctDeviceWipe','ctDeviceWipeKeys','acctIdbOpen','_acctIdbP','syncUnkept','LEFT_K',
  // batch 18 RV83: the key a review keeps its second sentences under (gate 557; evalCacheKeyOf, the key of the review store it is made of, is in the list above; no apostrophe here, gate 79 X1)
  'sacKeyOf',
  // batch 18 RV79 (gate 561): the row of a game played here, the two numbers the list keeps, and an online game text from its record (no apostrophe here, gate 79 X1)
  'PASTE_K','HERE_MAX','hereDay','hereRow','pasteCap','onlinePgn','mateLeft','MATE_LEFT_WORDS',
  // batch 18 PZ26 (gate 613): In your head - the puzzles whose last move is clear, a line of them, its moves in words, what the bubble says of a wrong answer and why the right one works, and the steps (no apostrophe here, gate 79 X1)
  'HEAD_TEN','HEAD_SEEN','HEAD_TOP','HEAD_WORD','HEAD_PZ','headKey','headFound','headOpen','headList','headKind','headLine','headTrack','headSay','headTold','headMan','headMoved','headNew','headNow','headFrom','headHas','headGone','headLeft','headWay','headThink','headTapSay','headCantSay','headNotSay','headOk','headWhy','headAim','headAsk',
  // batch 18 ON8 (gate 570): the words a chat message is not sent with, a players blocks, and what goes with a report (no apostrophe here, gate 79 X1)
  'rudeTurn','RUDE_WORDS','RUDE_SAYINGS','RUDE_AS','rudeWord','BLOCKS_K','blocksRead','blocksJoin','reportSaid','REPORT_WHY',
  // batch 18 TS12 (gate 585): the turn an idea of Strategy ends with - its rows, the exact table of king and pawn against king, the judge of a move, the move Show me plays and a kept place (no apostrophe here, gate 79 X1)
  'STRAT','STRAT_TURN','turnOf','turnUci','turnAt','turnNode','kpkTable','KPK','kpkNow','kpkMen','kpkPlies','kpkLook','turnJudge','turnShow','turnKept',
  // batch 18 LS43 (gate 560): the list of chess words and the reader that finds them in a text, so the gate reads every use the app marks (no apostrophe here, gate 79 X1)
  'CHESS_WORDS','WORD_RE','wordSeen','wordMarks',
  // batch 18 DR18 (gate 608): Look twice - what a slip is and a fine move that looks like one, the sentence of each, the ten of a round and what a round leaves behind (no apostrophe here, gate 79 X1)
  'LOOK_N','LOOK_FEW','LOOK_SLIP','LOOK_CLEAR','LOOK_FINE','LOOK_FROM','LOOK_GAME','LOOK_KEEP','LOOK_WAIT','LOOK_BUB','lookV','lookGot','lookTake','lookName','lookBad','lookBait','lookFine','lookSteps','lookScan','LOOK_BTN','lookRead','lookHead','lookOrd','lookDeal','lookBegin','lookMark','lookLine','LOOK_K','LOOK_GAMES','lookTidy','lookLoad','lookSave','lookRow','lookOwnLoad','lookOwnSave','LOOK_READY','lookReady','LOOK_G','LOOK_V',
  // batch 18 DR15 and DR19 (gates 606 and 609): what a whole game says of a win that got away and of a level ending, the counts and the lists of both (no apostrophe here, gate 79 X1)
  'AWAY_LEAD','AWAY_RUN','AWAY_HOLD','AWAY_MIN','AWAY_GONE','AWAY_NEAR','AWAY_SMALL','END_SIDE','END_BOTH','END_LEVEL','END_MIN','AWAY_STOP','wholeKeep','awayTimed','awayCost','endMen','endFrom','wholeRead','awayRes','awayNew','awayTally','awayList','endTally','endList','evTxt','awayCard','endCard','awayRate','awayClock','awaySay','endSay','wholePicks','wholeIs','wholeSay','awayNum','halfNo','wholeRow',
  // batch 18 DR16 and DR19 (gates 607 and 609): a win that got away and a level ending played again - how a try stands, the move that did it, what is dealt today, what a finished one leaves behind, and the words (no apostrophe here, gate 79 X1)
  'insufficientMaterial','deadPosition','repKey','TRY_SET','TRY_GONE','TRY_SAFE','TRY_RUN','TRY_LOST','TRY_LEVEL','TRY_HOLD','TRY_MUTE','tryKey','tryId','tryDraw','tryQueens','tryEnd','tryFault','tryBack','tryDeal','tryMark','TRY_DEPTH','TRY_NODES','TRY_DEEP','TRY_WARN','TRY_SAME','TRY_HEAD','tryMan','trySide','trySan','tryDid','tryDay','tryAsk','tryGoal','tryOn','tryPawns','tryFalls','tryWhy','tryIdea','TRY_DRAW','tryLost','trySlip','tryTold','TRY_RED','tryLong','tryDoor','tryNone','tryEndTxt',
  // batch 18 DR20 (gate 616): the clock in a game text, the time a move took, the moves made too fast in a review and over his lost games, the count, the list, what a practice deals and the words (no apostrophe here, gate 79 X1)
  'FAST_COST','FAST_UNDER','FAST_PART','FAST_MIN','FAST_SET','CLK_AT','clkCtl','clkMay','clkAll','clkTimes','fastIs','_revTimes','revTimes','fastOf','takeFast','fastSecs','clkTxt','fastTxt','fastRead','fastKeep','fastRow','fastTally','fastList','FAST_NO','fastWord','fastCard','fastCount','fastAbout','fastLeft','fastSay','fastPicks','FAST_RULE','fastGame','fastDeal','fastDoor','FAST_NAME','fastPut','fastAsk',
  // batch 18 DR21 (gate 625): what he let through - which of his moves let the other side win something at once, by what, the count and the list (no apostrophe here, gate 79 X1)
  'LET_COST','LET_NEAR','LET_GAIN','LET_MATE','LET_MIN','letPin','letShape','letFree','letKind','letRead','letKeep','letSort','letWaits','letTally','SPOT_K','SPOT_V','spotLoad','spotSave','letList','LET_NAME','LET_LINE','LET_DOOR','letCard','letPicks','letIs','letSay','letWhat','letGame','letLook','letLooks','letBad',
  // batch 18 HM25 (gate 624): the page of a week - which week it is, what is counted in it, what got better and what is still there, the words, what he practiced by day, what comes back (no apostrophe here, gate 79 X1)
  'WEEK_MIN','WEEK_UP','WEEK_GAIN','WEEK_DAYS','WEEK_MONTHS','weekMon','weekDay','weekDate','weekKey','weekOf','weekIn','weekWaits','weekUnread','weekCount','weekGain','weekBetter','weekStill','weekN','weekEnded','weekPart','WEEK_NAME','weekSaid','DAYS_K','DAYS_KEEP','DAYS_IS','daysFit','daysTrim','daysAdd','daysJoin','weekDid','weekDidSay','WEEK_BACK','weekBack','weekPage','weekReady',
  // batch 18 RV88 (gate 630): you and one opponent - who somebody is, which games are his with them, what they play, where it turns, the words and the page (no apostrophe here, gate 79 X1)
  'RIVAL_MIN','RIVAL_ROW','RIVAL_ROWS','RIVAL_LAST','RIVAL_SAY','RIVAL_WAY','RIVAL_NONE','rivalId','rivalPaste','rivalAt','rivalOf','rivalBy','rivalAll','rivalSay','rivalSide','rivalSince','rivalOpen','rivalTurn','rivalPage',
  // batch 18 LY41 (gate 604): a piece style that is gone is Classic - the rule, and what the start does to a store that still names it (no apostrophe here, gate 79 X1)
  'pieceOf','pieceGone',
  // batch 18, the final read AO-E and AO-Q (gate 622): an online game as one phone counts it - the flag, the end of a position, a move as the fields of the record, and the hand that knows whose clock runs since when, so the gate plays both phones with the shipped functions (no apostrophe here, gate 79 X1)
  'FLAG_GRACE_MS','ctOffline','flagEnd','onlineFlagEnd','onlineOut','onlineClocked','onlineAt','onlineOver','onlineGameAt','onlinePush','ONLINE_LATE_MS','onlineHand','REMATCH_MS','onlineAsks','onlineCounts','onlineRatedKey','onlineBack','ONLINE_ROWS','onlineRows','onlineEndSay','onlineTakeBack','TOUR_MIN','TOUR_MAX','TOUR_COME_MS','TOUR_START_MS','TOUR_STALE_MS','tourLast','tourWhite','tourPairs','tourBye','tourKey','tourOfGame','tourRes','TOUR_PTS','tourPoints','tourRoundNow','tourTable','tourWinners','tourStale','tourMayStart','tourMe','tourTime','tourSay','tourStep','tourLong','tourAbsent','TOUR_GUESS','tourDue','tourHand',
  // batch 18 LS45 (gate 610): the great games - a game played out, what the bubble says before and after each move to find and at the end, the right end of a row, and where he is in each game (no apostrophe here, gate 79 X1)
  'greatList','GREAT_LONG','greatWalk','greatMove','greatWho','greatAsk','greatOk','greatSaid','greatThen','greatFast','greatFound','greatEndTxt','greatRowTxt','greatWorkTidy','greatWorkJoin',
  // batch 18 LS47 (gate 629): a sentence of the app in the words a voice says, with the names of the men, and which of a phone s voices reads them (no apostrophe here, gate 79 X1)
  '_SAN_NAME','SPOKEN_FOR','SPOKEN_ALSO','SPOKEN_AT','SPOKEN_MV','spokenFile','spoken','voiceWords','VOICE_TOY','voicePick','VOICE_LIVE','voiceLive','VOICE_K','voiceMode','VOICE_WAIT','VOICE_AGAIN','VOICE_LATE','VOICE_SETTLE','VOICE_RATE','VOX','voxTell','voxApi','voxVoice','voxShown','voxStop','voxHush','voxSay','voxOpen','voxMind','voxThen'];

// #545 item (91), the part that stops this recurring: a STALE LIST IS A RED, NOT A SILENCE. For every exported block, any
// identifier that is a top-level declaration of chess.jsx and is NOT in NAMES is a reference this module cannot satisfy,
// so it throws HERE, at require time, naming it - instead of a ReferenceError on first call in whatever caller hits it.
// Comments and string literals are stripped first so a name merely mentioned does not count. Measured at #545: 0 stale
// references with the 51 names below; the pre-#545 list of 40 gives classify -> CLS_BANDS (measured), and a list missing only CLS_BANDS throws naming classify and clsByName.
const strip=t=>t.replace(/\/\*[\s\S]*?\*\//g,'').replace(/\/\/[^\n]*/g,'')
  .replace(/'(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*"|`(?:\\.|[^`\\])*`/g,'""');
// REDS (batch 18, B60): AND A NAME THAT STANDS SECOND IN ITS LINE (const COACHES=[..],coachOf=..). It starts no block, so the check could not see that its line was not taken: HM28's coachOf,
// which syncIsDefault asks, passed here and threw at test 514's first merge of two phones. SECOND says for each such name the first name of its line, which is the one to add.
const SECOND=new Map();
for(const [first,b] of blocks) if(/^(const|let|var)\s/.test(b.text)){
  const t=strip(b.text).replace(/(^|[=(,:[!&|?{};\n]\s*)\/(?![*/])(?:[^\/\\\n[]|\\.|\[(?:[^\]\\\n]|\\.)*\])+\/[a-z]*/g,'$1""');
  for(let i=0,d=0;i<t.length;i++){const c=t[i]; if('([{'.includes(c)) d++; else if(')]}'.includes(c)) d--; else if(d===0&&c===';') break;
    else if(d===0&&c===','){const m=/^,\s*([A-Za-z_$][\w$]*)\s*=(?![=>])/.exec(t.slice(i,i+80)); if(m&&!blocks.has(m[1])) SECOND.set(m[1],first);}}
}
function staleRefs(names){
  const top=new Set(blocks.keys()), inN=new Set(names), out=[];
  for(const n of names){const b=blocks.get(n); if(!b) continue;
    for(const id of new Set(strip(b.text).match(/[A-Za-z_$][\w$]*/g)||[])) if(id!==n){
      if(top.has(id)){if(!inN.has(id)) out.push(n+' -> '+id);} else if(SECOND.has(id)&&SECOND.get(id)!==n&&!inN.has(SECOND.get(id))) out.push(n+' -> '+id+' (in the line of '+SECOND.get(id)+')');}}
  return out;
}
// A CONTROL SOURCE MAY PREDATE A HELPER, AND THAT IS NOT THE SAME AS A STALE LIST [#546, item (16);
// jobs/gate-68-publishes-a-negative-control-against-half-its-current-size-2026-10-07]. Since #545 item (91) took the
// eleven grading helpers, a pre-fix CT_SRC (gate 68's own control is df79fb7's chess.jsx, which has none of them) threw
// at require, so a gate's documented control could not run at all. So: with CT_SRC set, a name the control source does
// not DECLARE is left out of the export and named on stderr - a caller that uses it then fails loudly on its first call,
// which is the honest answer for a control that does not have it. WITHOUT CT_SRC NOTHING CHANGES: the shipped
// chess.jsx must declare every name and need() still throws on a missing one.
const ABSENT=process.env.CT_SRC?NAMES.filter(n=>!blocks.has(n)):[];
if(ABSENT.length) process.stderr.write('engine-extract: CT_SRC '+SRC_PATH+' declares none of '+ABSENT.join(', ')+' - not exported (a control source older than those helpers)\n');
const TAKE=NAMES.filter(n=>!ABSENT.includes(n));
const STALE=staleRefs(TAKE);
// AND THE SAME FOR A REFERENCE THE CONTROL SOURCE MAKES TO SOMETHING THE SHIPPED LIST DELIBERATELY LEAVES OUT [#555 B2, batch 16;
// jobs/control-audit-exists-is-red-and-nothing-runs-it]. df79fb7's openingBookPlies reads the global OPENINGS (today's takes the
// openings as an argument), and OPENINGS is not taken on purpose (it reads window.CTLESSONS, see NAMES above), so gate 68's
// documented control threw here at require from #549 on - the #546 repair one step later. With CT_SRC set a stale reference is
// named on stderr and left dangling: a caller that reaches it fails on that call with a ReferenceError naming it, which is the
// honest answer for a control source; nothing that never calls it is affected. WITHOUT CT_SRC IT STILL THROWS, as #545 item (91)
// requires of the shipped chess.jsx.
if(STALE.length&&process.env.CT_SRC&&!process.env.CT_EXTRACT_ALLOW_STALE) process.stderr.write('engine-extract: CT_SRC '+SRC_PATH+' - exported blocks reference top-level declarations not taken (left dangling; a call to one throws): '+STALE.join('; ')+'\n');
else if(STALE.length&&!process.env.CT_EXTRACT_ALLOW_STALE) throw new Error('engine-extract: NAMES is stale against '+SRC_PATH+' - exported blocks reference top-level declarations it does not take: '+STALE.join('; ')+'. Add them to NAMES.');
const code=need(TAKE)+'\nmodule.exports={'+TAKE.join(',')+'};';
const mod={exports:{}};
// `window` is referenced by declarations we did not take; give the sandbox a stub so a stray
// reference throws a clear error rather than a ReferenceError from nowhere. A test of what the app does to its page gives a window of its own, before it requires this file
// (globalThis.__extractWindow; gate 599's part again); without one the stub is empty, as before.
new Function('module','window',code)(mod,globalThis.__extractWindow||{});
module.exports=Object.assign({},mod.exports,{SOURCE_MD5,SRC_PATH,NAMES:NAMES.slice(),ABSENT:ABSENT.slice(),staleRefs});
