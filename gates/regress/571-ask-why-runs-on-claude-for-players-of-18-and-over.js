'use strict';
// gates/regress/571-ask-why-runs-on-claude-for-players-of-18-and-over.js - ASK WHY IS ANSWERED BY CLAUDE, FOR PLAYERS WHO SAY THEY ARE 18 OR OLDER, AND NO PLAYER SEES IT BEFORE IT ANSWERS. TC-SC7a..q, US-R386.
//
// WHY [batch 18 #557 B15, SC7; jobs/ask-why-runs-on-claude-for-players-of-18-and-over-2026-12-23; his answer A to question 292, Wed 23 Dec 2026, with its picture]: Google bars Gemini from an app that
// people under 18 are likely to use, so Ask why had been taken away from everybody but him (SC4). It comes back on Claude: one window before somebody's first question says where the question goes and
// who it is for; the yes is kept with the account and a switch under More settings takes it back; and the function reads the yes itself, so the screen alone does not decide.
//
// FIVE PARTS, CT_G571_ONLY=server,page,app,signin,look picks some (default all). No live service is ever called: Claude is a function in this file that answers in the shape Anthropic's pages give.
//  server (plain Node, no browser): functions/index.js loaded with stand-ins for firebase-functions, firebase-admin and fetch. Every read, count, log line and outbound call is recorded.
//    TC-SC7a  WITHOUT THE YES NO CALL IS MADE: no document, a document without it, false, the text "true", 1, an object, and the owner's own account without it are refused with permission-denied and one
//             plain sentence, before the request is read, with nothing counted and nothing sent; an account that cannot be read is told to try again (not asked for the yes again), nothing sent; a
//             signed-out call is refused before the database is asked.
//    TC-SC7b  WITH IT, ONE CALL: Anthropic's address, his key in its header and nowhere else, the model, one message that holds the question, the position, the move and the game - and no player's
//             name, no clock time, no note of the game, no user ID. The function holds Anthropic's key and not Google's, and no key stands in any file of the repository's app.
//    TC-SC7c  the reply is read as Anthropic describes it: the thinking is skipped, a declined question and an empty reply are one plain sentence, an answer that ran out of room ends at a whole sentence.
//    TC-SC7d  EACH CAP REFUSES IN ONE PLAIN SENTENCE: the 21st question of one player, the 201st of the whole app (a player's own refused questions do not use it up), and the month's money spent, in
//             the three ways Anthropic says so. The first two send nothing.
//    TC-SC7e  every other failure (500, 529, 429, a wrong key, no answer in time, no line) is one plain sentence that names nothing of how the app is built.
//    TC-SC7q  [SS2 of batch 18's final read, B43] however a game is written - on one line, in curly quotes, with a remark behind a semicolon, fourteen ways in all - the names, the event, the place and the remarks
//             stay behind and the moves go whole, by the app's own function and by the server's alone.
//    TC-SC7f  taken back, the very next question is refused, nothing sent; the server's log holds the counts of a question and its price, and neither the question, the answer nor whose it was.
//  page (plain Node): privacy.html and support.html, against the app's own switch.
//    TC-SC7g  the privacy page names Claude and Anthropic for Ask why, what is sent, for whom it is and how the yes is taken back; it says that it is not open to players yet exactly as long as
//             ASK_LIVE_DEFAULT is false; and no sentence of either page sends a question to Gemini.
//  app (a browser, his phone kunal761, the player's view, the page's REAL bridge on gates/drive/cloud.js's stand-in for Google, and behind the callable the function's REAL handler):
//    TC-SC7h  the first tap opens the window and not the sheet, with the drawn words and both buttons 44 tall; the board has not moved; nothing was asked. Not now: nothing kept, nothing asked, and the
//             next tap asks again. The yes: kept on the account, the sheet opens, the question is answered, and the sheet says that an AI answers. The next tap has no window.
//    TC-SC7i  A SECOND PHONE, the same account: no window at all, and it is answered.
//    TC-SC7j  TAKEN BACK on that phone by the switch under More settings: the account says no; the first phone, open all the while, sends its next question, is refused by the function, nothing goes to
//             Claude, and the window comes up with the question still in its box.
//    TC-SC7k  the three caps' sentences stand in the sheet as the function wrote them, and no question is lost from the box.
//    TC-SC7l  with no connection: the sheet and its earlier answers open; a question is told what it needs; a first tap without a yes gets the no-connection sheet and not the window.
//    TC-SC7m  WHO SEES IT TODAY: a signed-in player without the test switch has no Ask why in Review and no row in the menu; the owner has both.
//  signin (a browser, kunal761): the switch on and nobody signed in.
//    TC-SC7n  the tap opens the small sign-in pop-up, over the why bubble and not under it, and so do the Account sheet it leads to and the menu; Not now brings the bubble back.
//  look (a browser, four sizes): the row under More settings and the window it opens.
//    TC-SC7o  the row is 44 tall with its words whole; the window is inside the screen, its words whole and 12 or larger, its two buttons 44 tall and each takes its own tap. A picture of each.
//    TC-SC7p  zero app errors, every launch.
// THE ENGINE BRANCH, STATED: ct_pool '3' and the audit's recorded review of g4-club-b, opened from the store with no search (path 'cache', asserted). No line here reads a grade or an engine's number.
// EVERYTHING IS FOUND BY ITS WORDS OR BY A HOOK OLDER THAN THIS JOB (#432): the window is the dialog that holds the button 'I am 18 or older', the switch the row with its words.
// KNOW ITS LIMIT: Firebase's emulator is not in this container (no firebase-tools, and a build run may not fetch it), so the function is its own handler called in Node, and the rule that lets a player write
// his own yes is firestore.rules' users block, read by rules-test/firestore.rules.test.js ('users: a player says he is 18 or older, and takes it back'; written, not run here). What Claude really answers, how
// good its chess is and what a real question costs are not measured here: that needs his key (claude/agents/sc7/his-steps.md and twenty.js).
// CONTROL-RECORD: 3c82d9f0 2026-12-24 total=32 red=9 scope=blocks:server,page how=the break 571-the-function-does-not-ask-for-the-yes on 3c82d9f0's tree, CT_G571_ONLY=server,page (functions/index.js no longer refuses an account without the yes): the seven accounts of TC-SC7a and its before-the-request line (each was answered, counted and sent), and TC-SC7f (the yes taken back, the next question sent all the same); the real tree 32 of 32
// CONTROL-RECORD: 3c82d9f0 2026-12-24 total=32 red=1 scope=blocks:server,page how=the break 571-the-whole-app-has-no-cap on 3c82d9f0's tree, CT_G571_ONLY=server,page: TC-SC7d's second line red alone (260 questions of thirteen players answered in a day)
// CONTROL-RECORD: 3c82d9f0 2026-12-24 total=32 red=2 scope=blocks:server,page how=the break 571-ask-why-is-open-and-the-pages-say-it-is-not on 3c82d9f0's tree, CT_G571_ONLY=server,page (chess.jsx ASK_LIVE_DEFAULT true): TC-SC7g's line on the switch and its line on the support page. The five breaks of the browser parts (the window, the names, the switch, the bubble, the buttons) have no record yet: they are in gates/pairs/jobs/ask-why-runs-on-claude-for-players-of-18-and-over-2026-12-23.json
const fs=require('fs'),path=require('path'),Module=require('module');const L=require('../lib');
const ROOT=path.join(__dirname,'..','..');
const SRC=process.env.CT_FN_SRC||path.join(ROOT,'functions','index.js'),APP=process.env.CT_SRC||path.join(ROOT,'chess.jsx');
const ONLY=(process.env.CT_G571_ONLY||'server,page,app,signin,look').split(',');
const norm=s=>String(s||'').replace(/\s+/g,' ').trim();const copy=v=>v===undefined?undefined:JSON.parse(JSON.stringify(v));
const FEN='r3kb1r/p2nqppp/5n2/1B2p1B1/4P3/1Q6/PPP2PPP/2KR3R b kq - 1 11';
const PGN='[Event "Live Chess"]\n[Site "Chess.com"]\n[White "NameOfWhite"]\n[Black "NameOfBlack"]\n[Result "1-0"]\n[ECO "C41"]\n[WhiteElo "1234"]\n[Termination "NameOfWhite won by checkmate"]\n[Link "https://www.chess.com/game/live/1"]\n\n1. e4 {[%clk 0:09:59.1]} 1... e5 {[%clk 0:09:58]} 2. Nf3 {a secret note} 2... d6 1-0';
const Q={question:'Why was this good?',fen:FEN,move:'11.Bxb5',grade:'Best',best:'Nxb5',side:'w',pgn:PGN,history:[]};
const YES='Ask why is for players who say they are 18 or older.',MINE='That is enough questions for today. Ask again tomorrow.',ALL='Ask why has answered all it can today. Ask again tomorrow.',MONTH='Ask why has answered all it can this month. It opens again next month.';

// ── Claude, and the function behind the callable ────────────────────────────────────────────────────────────────────────────────────────────────────────────
// what Anthropic's Messages API answers: a thinking block first, its text empty, then the answer (platform.claude.com/docs/en/api/messages, read 24 Dec 2026)
const MSG=(text,o)=>Object.assign({id:'msg_1',type:'message',role:'assistant',model:'claude-haiku-5-5',content:[{type:'thinking',thinking:'',signature:'c2ln'},{type:'text',text}],stop_reason:'end_turn',stop_sequence:null,usage:{input_tokens:1180,output_tokens:640}},o||{});
const NO=(status,type,message,details)=>({status,body:{type:'error',error:Object.assign({type,message},details?{details}:{}),request_id:'req_1'}});
// one server: its documents (a Map, the stand-in cloud's own where there is one), the function's handler, and everything it did
function world(docs){const W={docs:docs||new Map(),reads:[],writes:[],sent:[],log:[],secrets:{},answer:()=>MSG('Because it wins a pawn.')};
  const ref=(p)=>({p,get:async()=>{W.reads.push(p);const d=W.docs.get(p);if(d&&d.__throw)throw new Error('unavailable');return {exists:d!==undefined,data:()=>copy(d)};}});
  const log=(k)=>(...a)=>W.log.push(k+' '+a.map(x=>x instanceof Error?x.message:typeof x==='string'?x:JSON.stringify(x)).join(' '));
  const orig=Module._load;let ex=null,err=null;
  Module._load=function(r,...a){
    if(r.startsWith('firebase-functions'))return {onRequest:(o,f)=>f,onCall:(o,f)=>({opts:o,fn:f}),onDocumentWritten:(o,f)=>({opts:o,fn:f,doc:true}),onSchedule:(o,f)=>({opts:o,fn:f,clock:true}) /* ON7: alertStreak */,HttpsError:class extends Error{constructor(c,m){super(m);this.code=c;}},
      defineSecret:(name)=>({name,value:()=>{W.secrets[name]=(W.secrets[name]||0)+1;return 'the-secret-'+name;}}),defineString:()=>({value:()=>''}),info:log('info'),warn:log('warn'),error:log('error')};
    if(r==='firebase-admin')return {apps:[],initializeApp(){},auth:()=>({verifyIdToken:async()=>({uid:'u'})}),firestore:()=>({collection:c=>({doc:id=>ref(c+'/'+id)}),
      runTransaction:async f=>f({get:x=>x.get(),set:(x,v,o)=>{W.writes.push(x.p);W.docs.set(x.p,Object.assign({},o&&o.merge?W.docs.get(x.p)||{}:{},v));}})})};
    return orig.call(this,r,...a);};
  try{delete require.cache[require.resolve(SRC)];ex=require(SRC);}catch(e){err=e;}finally{Module._load=orig;}
  W.ex=ex;W.err=err;W.H=ex&&ex.askWhy&&ex.askWhy.fn;
  const line=async(url,o)=>{W.sent.push({url:String(url),method:o&&o.method,headers:o&&o.headers||{},body:JSON.parse(o.body)});const a=await W.answer(W.sent.length,o);if(a instanceof Error)throw a;const no=!!(a&&a.status);
    return {ok:!no,status:no?a.status:200,json:async()=>no?a.body:a,text:async()=>JSON.stringify(no?a.body:a)};};
  // one question from one account, and what the function did for it
  W.ask=async(uid,data)=>{const at=[W.reads.length,W.writes.length,W.sent.length,W.log.length],real=global.fetch;global.fetch=line;let out;
    try{out={r:await W.H({auth:uid===null?null:{uid},data})};}catch(e){out={e:{code:e.code,msg:e.message}};}finally{global.fetch=real;}
    return Object.assign(out,{reads:W.reads.slice(at[0]),writes:W.writes.slice(at[1]),sent:W.sent.slice(at[2]),log:W.log.slice(at[3])});};
  return W;}
const told=a=>a.e?a.e.code+' "'+a.e.msg+'"':'ANSWERED '+JSON.stringify(a.r);
// SS2 (batch 18, the final read; B43): THE NAMES STAY BEHIND HOWEVER THE GAME IS WRITTEN. Each way below is one the app reads as a game, so its review stands and the question can be asked; five of them took the names
// along, for the filter took away whole lines of one shape and let the rest through. Asked of the app's own function (it writes the game anew from what the review read) and of the server's alone, which is what holds
// for whatever else calls it. The words of the tags are ones no chess text has, so a word of them that goes along is found.
function shapes(){const E=require('../engine-extract'),ASK=require(path.join(path.dirname(SRC),'askwhy.js')),L0=fs.readFileSync(APP,'utf8').split('\n');
  const lift=(n)=>{const i=L0.findIndex(l=>new RegExp('^(?:function '+n+'\\(|const '+n+'=)').test(l));if(i<0)return '';let e=i+1;while(!/^(?:async\s+function|function|const|let|var|\/\*|\/\/)\s?/.test(L0[e]))e++;return L0.slice(i,e).join('\n');};
  let send=null,err='';try{send=new Function(['openingAt','revBase','revMover','revNo','ASK_TAGS','pgnForAsk'].map(lift).join('\n')+';return pgnForAsk;')();}catch(e){err=e.message;}
  const heads=E.parsePGNHeaders,W='[White "Zed Quillon"]',B='[Black "Yolanda Vrooom"]',R='[Result "1-0"]',ALL='[Event "Kloosterzaal"] [Site "Wijkdorp"] [Date "2026.12.01"] '+W+' '+B+' '+R,M='1. e4 e5 2. Nf3 Nc6 3. Bb5 1-0';
  const WAYS=[['an ordinary export','[Event "Kloosterzaal"]\n'+W+'\n'+B+'\n'+R+'\n[ECO "C60"]\n[TimeControl "600+5"]\n\n1. e4 {[%clk 0:10:00]} e5 {[%clk 0:09:58]} 2. Nf3! (2. f4 {Quillon likes this} exf4 (2... d5)) 2... Nc6 $1 3. Bb5?? 1-0'],
    ['one line, tags and moves',ALL+' '+M],['the tags on one line, the moves on the next',ALL+'\n\n'+M],['the result first, all tags on one line',R+' '+W+' '+B+'\n\n'+M],['the first move behind the last tag',W+'\n'+B+' '+M],['a quote nobody closed','[White "Zed Quillon]\n'+B+'\n\n'+M],
    ['a tag\'s name with a space','[White Name "Zed Quillon"]\n\n'+M],['an iPhone\'s curly quotes','[White \u201cZed Quillon\u201d]\n[Black \u201cYolanda Vrooom\u201d]\n\n'+M],['a remark behind a semicolon',W+'\n\n1. e4 e5 ; Vrooom said this was a joke\n2. Nf3 Nc6 3. Bb5 1-0'],
    ['a remark with a brace inside',W+'\n\n1. e4 {a {Quillon} joke by Vrooom} e5 2. Nf3 Nc6 3. Bb5 1-0'],['a remark nobody closed at the end',W+'\n\n1. e4 e5 2. Nf3 Nc6 3. Bb5 1-0 {Vrooom resigned here'],['Windows line ends',W+'\r\n'+B+'\r\n\r\n'+M],['an opening with a player\'s name in it',W+'\n[Opening "Quillon Gambit"]\n\n'+M],
    ['a set-up game',W+'\n[SetUp "1"]\n[FEN "4k3/P7/8/8/8/8/8/4K3 b - - 0 40"]\n\n40... Kd7 {Vrooom} 41. a8=Q+ 1-0']];
  const LEAK=/quillon|yolanda|vrooom|kloosterzaal|wijkdorp|joke|likes|said|%clk|0:09|2026/i,bare=(t)=>t.replace(/\[[^\]]*\]/g,' ').split(/\s+/).map(w=>w.replace(/^\d+\.+/,'')).filter(w=>w&&!/^(1-0|0-1|1\/2-1\/2|\*)$/.test(w)).join(' '),out=[];
  for(const [how,t] of WAYS){const sans=E.parsePGN(t),h=heads(t),f=h.FEN?h.FEN.split(' '):null,rv={headers:h,plies:sans.map(s=>({san:s})),plyBase:f?2*(+f[5]-1)+(f[1]==='b'?1:0):0,openingName:{name:'Spanish Game'}};
    const alone=ASK.cleanAsk({question:'Why?',fen:FEN,pgn:t}).pgn,app=send?send(rv):'',twice=ASK.askGame(app),want=sans.join(' ');
    out.push({how,n:sans.length,server:LEAK.test(alone)?'LEAKS':bare(alone)===want?'ok':'OTHER MOVES',app:LEAK.test(app)?'LEAKS':bare(app)===want&&/\[Opening "Spanish Game"\]/.test(app)?'ok':'OTHER MOVES',same:app===twice,alone,sent:app});}
  const bad=out.filter(x=>x.n<2||x.server!=='ok'||x.app!=='ok'||!x.same);
  L.say(!err&&out.length>=14&&!bad.length,'TC-SC7q the two players\' names, the event, the place, the date, the clock times and every remark stay behind, and the moves go whole, however the game is written ('+out.length+' ways, asked of the app and of the server alone'+(err?'; NO '+err:'')+(bad.length?'; NOT: '+bad.map(x=>x.how+' (server '+x.server+', app '+x.app+')').join('; '):'')+')',bad.slice(0,3));
  const o=out[0]||{},s0=out[13]||{};L.say(/^\[Result "1-0"\]\n\[ECO "C60"\]\n\[TimeControl "600\+5"\]\n\[Opening "Spanish Game"\]\n\n1\. e4 e5 2\. Nf3 Nc6 3\. Bb5 1-0$/.test(o.sent||'')&&/^\[Result "1-0"\]\n\[FEN "4k3\/P7\/8\/8\/8\/8\/8\/4K3 b - - 0 40"\]\n\[SetUp "1"\]\n[\s\S]*\n\n40\.\.\. Kd7 41\. a8=Q\+ 1-0$/.test(s0.sent||''),'TC-SC7q what is sent of a game reads '+JSON.stringify(o.sent)+', and of one from a set-up position its position and its own numbers',{o:o.sent,s0:s0.sent});
  const deep=['{'.repeat(30000)+'}'.repeat(30000),'{('.repeat(15000)+'})'.repeat(15000),'[x "'.repeat(15000),'(['.repeat(30000)],t0=Date.now();for(const x of deep)ASK.askGame(x);const ms=Date.now()-t0;L.say(ms<3000,'TC-SC7q sixty thousand brackets, one inside the other, do not hold the server up ('+ms+' ms for four such texts)',ms);}
const plain=s=>/^[A-Z][^.!?\n]{8,80}[.!?]( [A-Z][^.!?\n]{4,60}[.!?])?$/.test(s||'')&&!/Gemini|Google|Anthropic|server|function|deploy|console|permission|\bkey\b|HTTP|error|limit reached|\d{3}/i.test(s);

async function server(){
  const W=world();L.say(typeof W.H==='function','TC-SC7a PRECONDITION functions/index.js loads and exports the askWhy callable'+(W.err?' ('+String(W.err.message).slice(0,140)+')':''),W.ex&&Object.keys(W.ex));if(typeof W.H!=='function')return;
  // ── without the yes ──
  const WITHOUT=[['nodoc','an account with no document'],['player','a player who has not been asked'],['no','a player who took it back'],['text','the text "true"'],['one','the number 1'],['obj','an object'],['owner','the owner\'s own account without it']];
  for(const [id,d] of Object.entries({player:{handle:'someone'},no:{ask18:false},text:{ask18:'true'},one:{ask18:1},obj:{ask18:{}},owner:{dev:true},yes:{ask18:true,handle:'handle-of-yes'},broken:{__throw:true}}))W.docs.set('users/'+id,d);
  for(const [uid,who] of WITHOUT){const a=await W.ask(uid,Q);L.say(!!a.e&&a.e.code==='permission-denied'&&a.e.msg===YES&&a.sent.length===0&&a.writes.length===0&&a.reads.join()==='users/'+uid,'TC-SC7a without the yes no call is made: '+who+' - '+told(a)+', '+a.sent.length+' sent, '+a.writes.length+' counted',a);}
  L.say(plain(YES),'TC-SC7a and that sentence is a plain one ('+YES+')');
  {const a=await W.ask('player',{question:' '}),b=await W.ask('player',null);L.say([a,b].every(x=>x.e&&x.e.code==='permission-denied'&&x.sent.length+x.writes.length===0),'TC-SC7a the refusal comes before the request is read: an empty question and no question at all get the same one ('+told(a)+'; '+told(b)+')',{a,b});}
  {const a=await W.ask('broken',Q);L.say(!!a.e&&a.e.code==='internal'&&plain(a.e.msg)&&a.e.msg!==YES&&a.sent.length+a.writes.length===0,'TC-SC7a an account that cannot be read is told to try again, not asked for the yes again, and nothing is sent ('+told(a)+')',a);}
  {const a=await W.ask(null,Q);L.say(!!a.e&&a.e.code==='unauthenticated'&&a.reads.length+a.writes.length+a.sent.length===0,'TC-SC7a a signed-out call is refused before the database is asked ('+told(a)+')',a);}
  // ── with it: one call, and what is in it ──
  const a=await W.ask('yes',Object.assign({},Q,{history:[1,2,3,4,5,6].map(i=>({q:'q'+i,a:'a'+i}))}));const s=a.sent[0]||{headers:{},body:{}},body=JSON.stringify(s.body),say=((s.body.messages||[])[0]||{}).content||'';
  L.say(!!a.r&&a.r.answer==='Because it wins a pawn.'&&a.sent.length===1&&s.url==='https://api.anthropic.com/v1/messages'&&s.method==='POST','TC-SC7b with the yes the question is answered, by one call to Anthropic ('+told(a)+'; '+a.sent.map(x=>x.url).join(', ')+')',a.sent.map(x=>x.url));
  L.say(s.headers['x-api-key']==='the-secret-ANTHROPIC_API_KEY'&&/^20\d\d-\d\d-\d\d$/.test(s.headers['anthropic-version']||'')&&s.headers['content-type']==='application/json'&&!body.includes('the-secret')&&!W.secrets.GEMINI_API_KEY&&(W.ex.askWhy.opts.secrets||[]).map(x=>x.name).join()==='ANTHROPIC_API_KEY',
    'TC-SC7b his key goes in its own header and nowhere else, with the version of the API it is written for ('+s.headers['anthropic-version']+'); the function is given '+(W.ex.askWhy.opts.secrets||[]).map(x=>x.name).join(', ')+' alone',{headers:Object.keys(s.headers),secrets:W.secrets});
  const known=['model','max_tokens','output_config','messages'];
  L.say(s.body.model==='claude-haiku-5-5'&&Object.keys(s.body).every(k=>known.includes(k))&&s.body.max_tokens>=2000&&s.body.max_tokens<=8000&&['low','medium','high'].includes((s.body.output_config||{}).effort)&&(s.body.messages||[]).length===1&&s.body.messages[0].role==='user',
    'TC-SC7b the request is one the model takes: '+s.body.model+', '+s.body.max_tokens+' tokens for its thinking and its answer, effort '+(s.body.output_config||{}).effort+', one message, and nothing Haiku 5.5 refuses (sampling settings, a thinking budget, a started answer)',Object.keys(s.body));
  L.say(/<question>Why was this good\?<\/question>/.test(say)&&say.includes(FEN)&&/11\.Bxb5/.test(say)&&/better move there was: Nxb5/.test(say)&&/The player had the white pieces/.test(say)&&/1\. e4 .*2\. Nf3/.test(say.replace(/\n/g,' '))&&(say.match(/^Q: /gm)||[]).length===4,'TC-SC7b it holds the question in its tags, the position, the move and the better one, his side, the game and the last four questions',{say:say.slice(-900)});
  const leak=['NameOfWhite','NameOfBlack','0:09:59','%clk','secret note','1234','chess.com','handle-of-yes'].filter(x=>body.toLowerCase().includes(x.toLowerCase()));
  L.say(say.length>400&&leak.length===0,'TC-SC7b and no player\'s name, clock time, rating, link, note or account goes along ('+(leak.join(', ')||'none of them is in it')+')',leak);
  shapes(W);
  {const files=['functions/index.js','functions/askwhy.js','functions/README.md','chess.jsx','index.html','app-settings.json','claude/agents/sc7/his-steps.md','claude/agents/sc7/twenty.js'].filter(f=>fs.existsSync(path.join(ROOT,f)));const bad=files.filter(f=>/sk-ant-[A-Za-z0-9_-]{8,}/.test(fs.readFileSync(path.join(ROOT,f),'utf8')));
   L.say(files.length>=5&&bad.length===0,'TC-SC7b no key of Anthropic\'s stands in any of '+files.length+' files ('+(bad.join(', ')||'none')+')',bad);}
  // ── what is read out of the reply ──
  const say1=async(m)=>{W.answer=()=>m;const x=await W.ask('yes',Q);W.docs.delete('_limits/yes_ask');W.docs.delete('_limits/all_ask');return x;};
  {const x=await say1(MSG('**Good move.** It attacks the knight on f6.')),d=await say1(MSG('I cannot help with that.',{stop_reason:'refusal'})),n=await say1(MSG('',{content:[{type:'thinking',thinking:'',signature:'x'}],stop_reason:'max_tokens'})),c=await say1(MSG('It attacks the knight on f6. After 14. Nd4 the',{stop_reason:'max_tokens'}));
   L.say(!!x.r&&x.r.answer==='Good move. It attacks the knight on f6.','TC-SC7c the thinking is skipped and the stars of bold type go: '+told(x),x);
   L.say(!!d.e&&!!n.e&&d.e.msg===n.e.msg&&plain(d.e.msg)&&!/cannot help/.test(told(d)),'TC-SC7c a declined question and a reply with no words in it are one plain sentence, never the model\'s own refusal ('+told(d)+')',{d,n});
   L.say(!!c.r&&c.r.answer==='It attacks the knight on f6.','TC-SC7c an answer that ran out of room ends at its last whole sentence, and a move number ends none: '+told(c),c);}
  // ── the caps ──
  {W.answer=()=>MSG('Yes.');let n=0,no=null;for(let i=0;i<26;i++){const x=await W.ask('yes',Q);if(x.r)n++;else if(!no)no=x;}
   L.say(n===20&&!!no&&no.e.code==='resource-exhausted'&&no.e.msg===MINE&&plain(MINE)&&no.sent.length===0,'TC-SC7d one player is answered 20 times a day and the 21st is refused, nothing sent ('+n+' answered; '+(no&&told(no))+')',no);
   const all=()=>(W.docs.get('_limits/all_ask')||{}).n||0,at=all();   // RE-KEYED by SS3 (B43): a count is {day, n}, of one day
   for(let p=0;p<12;p++)W.docs.set('users/p'+p,{ask18:true});let m=n,last=null;for(let p=0;p<12&&!last;p++)for(let i=0;i<20;i++){const x=await W.ask('p'+p,Q);if(x.r)m++;else{last=x;break;}}
   L.say(at===20&&m===200&&!!last&&last.e.code==='resource-exhausted'&&last.e.msg===ALL&&plain(ALL)&&last.sent.length===0,'TC-SC7d the whole app is answered 200 times a day and the 201st is refused, nothing sent ('+m+' answered; '+(last&&told(last))+'); the six questions one player was refused were not counted against everybody ('+at+' counted after his 20)',{at,m,last});}
  {const W2=world();W2.docs.set('users/yes',{ask18:true});const seen=[];
   for(const [nm,no] of [['his own monthly limit',NO(400,'invalid_request_error','You have reached your specified API usage limits. You will regain access on 2027-01-01 at 00:00 UTC.')],['the account\'s monthly cap',NO(429,'rate_limit_error','You have reached your API usage limits.',{error_code:'enforced_spend_limit_reached'})],['trouble with the payment',NO(402,'billing_error','There is an issue with your billing or payment information.')]]){
     W2.answer=()=>no;const x=await W2.ask('yes',Q);seen.push(nm+': '+told(x));if(!(x.e&&x.e.code==='resource-exhausted'&&x.e.msg===MONTH))seen.push('NOT SO');}
   L.say(!seen.includes('NOT SO')&&seen.length===3&&plain(MONTH),'TC-SC7d the month\'s money spent is told as such, in each way Anthropic answers it ('+seen.join('; ')+')',seen);
   // ── every other failure ──
   const F=[['500',NO(500,'api_error','Internal server error')],['529',NO(529,'overloaded_error','Overloaded')],['429 of the pace',NO(429,'rate_limit_error','Too many requests')],['a wrong key',NO(401,'authentication_error','invalid x-api-key')],['a wrong model name',NO(404,'not_found_error','model: claude-nothing')],['a request it does not take',NO(400,'invalid_request_error','max_tokens: too large')],['no line',Object.assign(new TypeError('fetch failed'))],['no answer in time',Object.assign(new Error('This operation was aborted'),{name:'AbortError'})]];
   const bad=[],words=new Set();for(const [nm,no] of F){W2.answer=()=>no;const x=await W2.ask('yes',Q);words.add(x.e&&x.e.msg);if(!(x.e&&plain(x.e.msg)&&/again/.test(x.e.msg)&&x.e.msg!==MONTH&&['internal','deadline-exceeded'].includes(x.e.code)))bad.push(nm+': '+told(x));}
   L.say(F.length===8&&bad.length===0&&words.size===2,'TC-SC7e each of '+F.length+' other failures is told in one plain sentence, with nothing of how the app is built in it ('+[...words].join(' / ')+(bad.length?'; NOT: '+bad.join('; '):'')+')',bad);
   // ── taken back, and the log ──
   W2.docs.set('users/yes',{ask18:true});W2.answer=()=>MSG('The knight was free.');const y=await W2.ask('yes',Object.assign({},Q,{question:'a question nobody else should read'}));W2.docs.set('users/yes',{ask18:false});const z=await W2.ask('yes',Q);
   L.say(!!y.r&&!!z.e&&z.e.code==='permission-denied'&&z.sent.length===0&&z.writes.length===0,'TC-SC7f answered with the yes, and with the yes taken back the very next question is refused and nothing is sent ('+told(y)+'; then '+told(z)+')',{y,z});
   const t=y.log.join('\n');L.say(y.log.length===1&&/1180/.test(t)&&/640/.test(t)&&/\$0\.000438/.test(t)&&!/nobody else|knight was free|\byes\b|users\//.test(t),'TC-SC7f the log keeps what the question cost and nothing of it or of whose it was ('+t+')',y.log);}
}

// ════════ the pages ════════
function page(){
  const src=fs.readFileSync(APP,'utf8'),m=/const ASK_LIVE_DEFAULT=(true|false);/.exec(src),live=m?m[1]==='true':null;
  const sents=f=>{let h='';try{h=fs.readFileSync(process.env['CT_'+f.split('.')[0].toUpperCase()]||path.join(ROOT,f),'utf8').replace(/<!--[\s\S]*?-->/g,'');}catch(e){}
    return norm(h.replace(/<(script|style)[\s\S]*?<\/\1>/g,' ').replace(/<\/(p|li|h[1-6]|div|td|th|summary)>|<(ul|ol)\b[^>]*>/g,' \u0001 ').replace(/<[^>]*>/g,' ').replace(/&amp;/g,'&').replace(/&#39;|&rsquo;/g,"'").replace(/&nbsp;/g,' ')).split(/\u0001|(?<=[.!?])\s+(?=[A-Z"(])/).map(norm).filter(Boolean);};
  const P=sents('privacy.html'),S=sents('support.html');L.say(live!==null&&P.length>40&&S.length>20,'TC-SC7g DENOMINATOR the app\'s switch was read ('+(m&&m[0])+') and both pages ('+P.length+' and '+S.length+' sentences)',{P:P.length,S:S.length});
  const has=(l,...re)=>l.filter(s=>re.every(r=>r.test(s)));
  const who=has(P,/Ask why/,/Claude/,/Anthropic/),what=has(P,/question/,/position/,/moves/),age=has(P,/18 or older/),back=has(P,/More settings/,/Ask why|18/),names=has(P,/names/,/never|not sent|leave out|left out/i,/question|game/);
  L.say(who.length>=1&&what.length>=1&&age.length>=1&&back.length>=1&&names.length>=1,'TC-SC7g the privacy page says who answers Ask why, what is sent and what is not, for whom it is, and how the yes is taken back ('+JSON.stringify((who[0]||'NOT SAID').slice(0,150))+')',{who,what,age,back,names});
  const shut=has(P,/Ask why/,/not open to players yet/);L.say(live===false?shut.length>=1:shut.length===0,'TC-SC7g and '+(live?'no longer says':'says')+' that it is not open to players yet, as the app\'s switch has it ('+JSON.stringify((shut[0]||'nothing').slice(0,150))+')',{live,shut});
  const gem=[...P,...S].filter(s=>/Gemini/.test(s)&&/Ask why|\bquestions?\b/.test(s)&&!/\bno question\b|\bnot\b|\bnever\b/i.test(s));L.say(gem.length===0,'TC-SC7g no sentence of either page sends a question to Gemini ('+(gem.map(s=>JSON.stringify(s.slice(0,110))).join('; ')||'none')+')',gem);
  const help=has(S,/Ask why/);L.say(live?has(S,/Ask why/,/Claude/).length>=1:help.every(s=>/Claude|not open|18/.test(s)),'TC-SC7g the support page agrees ('+(help.length?JSON.stringify(help[0].slice(0,140)):'it does not name Ask why'+(live===false?', which no player sees yet':''))+')',help);
}

// ════════ the app ════════
const UID='uid-asker',OWNER='uid-owner';
// the window as it is painted, found by the button only it has; the small sign-in pop-up; the Ask why sheet; the row of the menu; and what a finger would meet on each button
const READ=()=>{const r1=v=>Math.round(v*10)/10,norm=s=>(s||'').replace(/\s+/g,' ').trim();const vis=e=>{if(!e)return false;const q=e.getBoundingClientRect();if(!(q.width>1&&q.height>1))return false;for(let x=e;x&&x.nodeType===1;x=x.parentElement){const c=getComputedStyle(x);if(c.visibility==='hidden'||c.display==='none')return false;}return true;};
  const R=e=>{if(!e)return null;const q=e.getBoundingClientRect(),x=q.left+q.width/2,y=q.top+q.height/2,h=x>=0&&y>=0&&x<innerWidth&&y<innerHeight?document.elementFromPoint(x,y):null;
    return {t:norm(e.innerText)||e.getAttribute('aria-label')||'',l:r1(q.left),top:r1(q.top),r:r1(q.right),b:r1(q.bottom),w:r1(q.width),h:r1(q.height),hit:!!h&&(h===e||e.contains(h)),cut:e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1};};
  const by=(re,s)=>[...(s||document).querySelectorAll('button')].filter(vis).find(e=>re.test(norm(e.innerText)))||null;
  const yes=by(/^I am 18 or older$/),win=yes&&yes.closest('[role="dialog"]');const leaf=win?[...win.querySelectorAll('*')].filter(e=>vis(e)&&[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim())):[];
  const sg=[...document.querySelectorAll('[role="dialog"]')].filter(vis).find(e=>/^Sign in to /.test(e.getAttribute('aria-label')||''))||null;
  const sheet=[...document.querySelectorAll('[role="dialog"][aria-label="Ask why"]')].filter(vis)[0]||null,net=[...document.querySelectorAll('[data-ct="net-ask"]')].filter(vis)[0]||null;
  const row=by(/^Ask why: I am 18 or older\b/),lab=row&&row.querySelector('span');const bub=document.querySelector('[data-ct="rev-grade-sheet"]');
  return {vw:innerWidth,vh:innerHeight,win:win?{box:R(win),words:norm(win.innerText),yes:R(yes),no:R(by(/^Not now$/,win)),fs:Math.min(...leaf.map(e=>parseFloat(getComputedStyle(e).fontSize))),cut:leaf.filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>norm(e.innerText)),n:leaf.length}:null,
    sign:sg?{box:R(sg),words:norm(sg.innerText),go:R(by(/^Sign in$/,sg)),no:R(by(/^Not now$/,sg))}:null,net:net?norm(net.innerText):'',
    sheet:sheet?{words:norm(sheet.innerText),qs:[...sheet.querySelectorAll('[data-ct="ask-q"]')].map(e=>norm(e.innerText)),as:[...sheet.querySelectorAll('[data-ct="ask-a"]')].map(e=>norm(e.innerText)),box:(sheet.querySelector('textarea')||{}).value||'',msg:norm((sheet.querySelector('[role="status"]')||{}).innerText)}:null,
    row:row?Object.assign(R(row),{on:row.getAttribute('aria-checked'),lab:R(lab),fs:lab?parseFloat(getComputedStyle(lab).fontSize):0}):null,why:!!by(/Ask why$/,bub),bub:!!bub&&vis(bub),page:norm(document.body.innerText)};};
function tools(){const C=require('../drive/cloud'),AG=require('../drive/audit-games'),RV=require('../drive/review');return {C,AG,RV};}
// one phone on the stand-in cloud: who is signed in there, whether Ask why is open to players, and the function behind the callable
async function phone(T,cloud,W,o){const {C,AG}=T;const store=Object.assign({ct_pool:'3',ct_evalcache:AG.cache(['g4-club-b'])},o.live===false?{}:{ct_asklive:'1'},o.uid?{__fb_uid:o.uid,ct_owner:o.uid}:{},o.store||{});
  const b=await L.launch(Object.assign({geo:'kunal761',name:'g571-'+o.name,dev:false,store},o.launch||{}));await C.route(b.ctx);const line={off:false};   // the stand-in is not on the network, so it has to be told when this phone has none
  await C.attach(b.ctx,{devices:cloud.devices,ask:async(op,a)=>{if(line.off)return {no:{code:op==='call'?'functions/internal':'unavailable',message:'internal'}};if(op!=='call'||a.name!=='askWhy')return cloud.ask(op,a);W.calls.push({uid:o.uid||null,d:a.d});const x=await W.ask(o.uid||null,a.d);return x.r?{ok:{data:x.r}}:{no:{code:'functions/'+x.e.code,message:x.e.msg}};}});
  const rd=()=>b.page.evaluate(READ);const until=async(f,ms)=>{let v=null;for(let i=0;i<Math.ceil((ms||6000)/150);i++){v=await rd();if(f(v))return v;await b.settle(150);}return v;};
  return {b,rd,until,offline:async(v)=>{line.off=v;await b.ctx.setOffline(v);}};}
async function toWhy(T,p){const {AG,RV}=T,b=p.b;await RV.importPgn(b,AG.pgn('g4-club-b'),90000);await RV.startReview(b);await RV.goPly(b,21);await RV.gradeSheet(b,true);await b.settle(300);return b.page.evaluate(()=>{const r=window.__ctReview;return r&&r.engine?r.engine.path:null;});}
const press=async(p,re)=>{const at=await p.b.page.evaluate((src)=>{const re=new RegExp(src),norm=s=>(s||'').replace(/\s+/g,' ').trim();for(const e of [...document.querySelectorAll('button')].reverse()){if(!re.test(norm(e.innerText)))continue;let q=e.getBoundingClientRect();if(q.width<2||q.height<2)continue;if(q.top<0||q.bottom>innerHeight){e.scrollIntoView({block:'center'});q=e.getBoundingClientRect();}const x=q.left+q.width/2,y=q.top+q.height/2,h=document.elementFromPoint(x,y);if(h&&(h===e||e.contains(h)))return {x,y};}return null;},re.source);
  if(!at)throw new Error('nothing on the screen a finger can press says '+re);await p.b.page.mouse.click(at.x,at.y);await p.b.settle(350);};
const openAsk=async(T,p)=>{await T.RV.gradeTap(p.b,'rev-ask-open',500);};
const type=async(p,q)=>{await p.b.page.fill('[role="dialog"][aria-label="Ask why"] textarea',q,{timeout:4000});await press(p,/^Ask$/);};
const moreSettings=async(p)=>{const b=p.b;if(!(await p.rd()).row&&await b.page.evaluate(()=>!document.querySelector('[data-ct="menu-foot"]')))await b.page.evaluate(()=>{const e=[...document.querySelectorAll('button')].filter(x=>x.getAttribute('aria-label')==='Menu and settings'&&x.getClientRects().length).pop();if(e)e.click();});await b.settle(500);
  await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="menu-foot"]');if(e&&e.getAttribute('aria-expanded')==='false')e.click();});await b.settle(300);await b.page.evaluate(()=>{const e=[...document.querySelectorAll('button')].find(x=>/^Ask why: I am 18/.test((x.innerText||'').trim()));if(e)e.scrollIntoView({block:'center'});});await b.settle(200);};
const doc=(W,uid)=>W.docs.get('users/'+(uid||UID))||{};
async function app(){
  const T=tools(),cloud=T.C.server(),W=world(cloud.docs);W.calls=[];cloud.users[UID]={uid:UID,name:'Test Player',email:'test.player@example.test',photo:null,providers:{}};cloud.users[OWNER]={uid:OWNER,name:'Test Owner',email:'test.owner@example.test',photo:null,providers:{}};
  cloud.docs.set('users/'+UID,{handle:'someone',updatedAt:1});cloud.docs.set('users/'+OWNER,{dev:true,updatedAt:1});W.answer=(n)=>MSG('Answer number '+n+'.');
  L.say(typeof W.H==='function','TC-SC7h PRECONDITION the function\'s own handler stands behind the callable',W.err&&W.err.message);if(typeof W.H!=='function')return;
  const one=await phone(T,cloud,W,{name:'first',uid:UID});let up='';await one.b.open();await one.b.settle(1200);try{up=await toWhy(T,one);}catch(e){L.note('the first phone threw '+String(e.message).slice(0,160));}
  const v0=await one.rd(),bd0=await one.b.board();L.note('bundle stamp '+(await one.b.stamp()));
  L.say(up==='cache'&&v0.bub&&v0.why&&cloud.count(/^get users\/uid-asker/)>=1,'TC-SC7h DENOMINATOR a player\'s Review stands on a move with its why bubble and Ask why in it (the review is '+up+'), and the app read his account',{up,bub:v0.bub,why:v0.why});if(!v0.why){await one.b.close();return;}
  // ── the window, Not now, and the window again ──
  await openAsk(T,one);const v1=await one.rd(),bd1=await one.b.board();await one.b.shot('557-sc7-window-in-review');
  L.say(!!v1.win&&!v1.sheet&&W.calls.length===0&&W.sent.length===0,'TC-SC7h his first tap on Ask why opens the window and not the sheet, and nothing is asked of anybody ('+W.calls.length+' calls, '+W.sent.length+' to Claude)',{win:!!v1.win,sheet:!!v1.sheet});
  L.say(!!v1.win&&v1.win.words.replace(/olderNot/,'older Not')==='Claude answers this Your question and this game go to Claude, an AI made by Anthropic. It is for players of 18 and over. I am 18 or older Not now','TC-SC7h with the words of the picture he picked: '+JSON.stringify(v1.win&&v1.win.words),v1.win&&v1.win.words);
  L.say(!!v1.win&&!!bd0&&!!bd1&&bd0.x===bd1.x&&bd0.y===bd1.y&&bd0.w===bd1.w,'TC-SC7h and the board under it has not moved ('+(bd1&&[bd1.x,bd1.y,bd1.w].join(', '))+')',{bd0,bd1});
  await press(one,/^Not now$/);const v2=await one.rd();
  L.say(!v2.win&&!v2.sheet&&v2.why&&doc(W).ask18===undefined&&W.calls.length===0,'TC-SC7h Not now closes it: no sheet, nothing kept on the account, nothing asked',{doc:doc(W).ask18,win:!!v2.win});
  await openAsk(T,one);const v3=await one.rd();L.say(!!v3.win&&!v3.sheet,'TC-SC7h and the next tap asks again, because nobody has said yes');
  // ── the yes ──
  await press(one,/^I am 18 or older$/);const v4=await one.until(v=>!!v.sheet&&!v.win);
  L.say(!!v4.sheet&&!v4.win&&doc(W).ask18===true&&doc(W).handle==='someone','TC-SC7h "I am 18 or older" is kept on his account (ask18 '+JSON.stringify(doc(W).ask18)+', the rest of it as it was) and the sheet opens',{ask18:doc(W).ask18,handle:doc(W).handle});
  L.say(!!v4.sheet&&/Claude, an AI, answers\. It can be wrong\./.test(v4.sheet.words),'TC-SC7h the sheet itself says that an AI answers and can be wrong',v4.sheet&&v4.sheet.words.slice(0,160));await one.b.shot('557-sc7-sheet');
  await type(one,'Why was this bad?');const v5=await one.until(v=>v.sheet&&(v.sheet.as.length||v.sheet.msg));const sent=W.sent[0]&&W.sent[0].body.messages[0].content||'';
  L.say(!!v5.sheet&&v5.sheet.as.join()==='Answer number 1.'&&W.calls.length===1&&W.sent.length===1&&/<question>Why was this bad\?<\/question>/.test(sent)&&/11\. ?Qb3/.test(sent),'TC-SC7h his question goes to Claude once, with the move on the board, and the answer stands in the sheet ('+JSON.stringify(v5.sheet&&v5.sheet.as)+')',{calls:W.calls.length,sent:W.sent.length,msg:v5.sheet&&v5.sheet.msg});
  {const d=(W.calls[0]||{}).d||{},g=String(d.pgn||''),own=T.AG.pgn('g4-club-b'),names=[/\[White "([^"]*)"/,/\[Black "([^"]*)"/].map(r=>(r.exec(own)||[])[1]).filter(Boolean);const bad=names.filter(n=>JSON.stringify(d).includes(n));
   L.say(names.length===2&&bad.length===0&&/1\. ?\S+/.test(g)&&!/\{|\[White|\[Black|\[Site|\[Date/.test(g)&&d.move==='11. Qb3'&&!!d.fen,'TC-SC7h what leaves the phone is the question, the position, the move and the game\'s moves; the two names in the game he pasted ('+names.join(', ')+') and its notes stay on it',{head:g.slice(0,120),move:d.move,side:d.side,bad});}
  await one.b.tapCt('ask-close',300);await openAsk(T,one);const v6=await one.rd();L.say(!v6.win&&!!v6.sheet&&v6.sheet.as.length===1,'TC-SC7h asked once: the next tap has no window, and his first answer is there');await one.b.tapCt('ask-close',300);
  // ── the second phone ──
  const two=await phone(T,cloud,W,{name:'second',uid:UID});await two.b.open();await two.b.settle(1200);let up2='';try{up2=await toWhy(T,two);await openAsk(T,two);}catch(e){L.note('the second phone threw '+String(e.message).slice(0,160));}
  const w1=await two.rd();L.say(up2==='cache'&&!w1.win&&!!w1.sheet,'TC-SC7i on his second phone, signed in to the same account, the tap opens the sheet and no window: the yes holds',{win:!!w1.win,sheet:!!w1.sheet});
  if(w1.sheet){await type(two,'And here?');const w2=await two.until(v=>v.sheet&&(v.sheet.as.length||v.sheet.msg));L.say(!!w2.sheet&&w2.sheet.as.join()==='Answer number 2.'&&W.sent.length===2,'TC-SC7i and it is answered there too ('+JSON.stringify(w2.sheet&&w2.sheet.as)+')',{sent:W.sent.length});await two.b.tapCt('ask-close',300);}
  // ── taken back on the second phone, by the switch ──
  await moreSettings(two);const m1=await two.rd();L.say(!!m1.row&&m1.row.on==='true'&&/ON$/.test(m1.row.t)&&m1.row.hit,'TC-SC7j under More settings the switch stands on ('+(m1.row&&m1.row.t)+')',m1.row);await two.b.shot('557-sc7-switch-on');
  if(m1.row){await press(two,/^Ask why: I am 18 or older/);const m2=await two.until(v=>v.row&&v.row.on==='false');L.say(!!m2.row&&m2.row.on==='false'&&/OFF$/.test(m2.row.t)&&!m2.win&&doc(W).ask18===false,'TC-SC7j a tap takes the yes back: the switch is off and the account says '+JSON.stringify(doc(W).ask18),m2.row);}
  const n0=W.sent.length;await openAsk(T,one);const k0=await one.rd();if(k0.sheet)await type(one,'One more, then?');const k1=await one.until(v=>!!v.win||!!(v.sheet&&v.sheet.msg));
  L.say(!!k0.sheet&&!!k1.win&&W.sent.length===n0&&!!k1.sheet&&k1.sheet.box==='One more, then?','TC-SC7j the first phone, open all the while, sends its next question: the function refuses it, nothing goes to Claude ('+(W.sent.length-n0)+'), and the window comes up with the question still in its box',{win:!!k1.win,box:k1.sheet&&k1.sheet.box,msg:k1.sheet&&k1.sheet.msg});
  if(k1.win){await press(one,/^I am 18 or older$/);const k2=await one.until(v=>!v.win);L.say(!k2.win&&!!k2.sheet&&k2.sheet.box==='One more, then?'&&doc(W).ask18===true,'TC-SC7j a yes there is kept again and he is back at his question',{box:k2.sheet&&k2.sheet.box});}
  // ── the caps as he reads them ──
  const day=new Date().toISOString().slice(0,10);
  const caps=[['his own twenty',MINE,()=>{W.docs.set('_limits/'+UID+'_ask',{day,n:20});}],['the whole app\'s',ALL,()=>{W.docs.delete('_limits/'+UID+'_ask');W.docs.set('_limits/all_ask',{day,n:200});}],['the month\'s',MONTH,()=>{W.docs.delete('_limits/all_ask');W.answer=()=>NO(400,'invalid_request_error','You have reached your specified API usage limits. You will regain access on 2027-01-01 at 00:00 UTC.');}]];
  for(const [nm,words,set] of caps){set();let c=null;try{await type(one,'Is this a fork?');c=await one.until(v=>v.sheet&&!!v.sheet.msg&&v.sheet.msg===words,3000);}catch(e){L.note('the cap threw '+String(e.message).slice(0,140));}
    L.say(!!c&&!!c.sheet&&c.sheet.msg===words&&c.sheet.box==='Is this a fork?'&&!c.win,'TC-SC7k '+nm+' cap stands in the sheet in one sentence, and his question stays in the box: '+JSON.stringify(c&&c.sheet&&c.sheet.msg),c&&c.sheet);if(nm==='his own twenty')await one.b.shot('557-sc7-refused');}
  // ── no connection ──
  W.answer=(n)=>MSG('Answer number '+n+'.');await one.b.tapCt('ask-close',300);await one.offline(true);await openAsk(T,one);const o1=await one.rd(),off0=W.calls.length;if(o1.sheet)await type(one,'Offline?');const o2=await one.until(v=>v.sheet&&!!v.sheet.msg,9000);
  L.say(!!o1.sheet&&o1.sheet.as.length>=1&&!!o2.sheet&&o2.sheet.msg==='You are offline. Ask why needs a connection.'&&o2.sheet.box==='Offline?'&&W.calls.length===off0,'TC-SC7l with no connection the sheet and its earlier answers open, and a question is told what it needs ('+JSON.stringify(o2.sheet&&o2.sheet.msg)+')',{as:o1.sheet&&o1.sheet.as.length,msg:o2.sheet&&o2.sheet.msg});
  await one.offline(false);L.say(one.b.errs.length===0,'TC-SC7p the first phone: zero app errors',one.b.errs.slice(0,3));await one.b.close();
  if(m1.row){await two.b.page.mouse.click(4,4);await two.b.settle(400);
    await two.offline(true);let n2=null;try{await openAsk(T,two);n2=await two.rd();}catch(e){L.note('the second phone, offline, threw '+String(e.message).slice(0,140));}
    L.say(!!n2&&!n2.win&&!n2.sheet&&/Ask why needs a connection/.test(n2.net),'TC-SC7l and where no yes stands, the first tap with no connection says that it needs one, before the window ('+JSON.stringify(n2&&n2.net)+')',n2&&{win:!!n2.win,sheet:!!n2.sheet});await two.offline(false);}
  L.say(two.b.errs.length===0,'TC-SC7p the second phone: zero app errors',two.b.errs.slice(0,3));await two.b.close();
  // ── who sees it today ──
  for(const [uid,who,want] of [[UID,'a signed-in player',false],[OWNER,'the owner',true]]){const p=await phone(T,cloud,W,{name:'today-'+(want?'owner':'player'),uid,live:false});await p.b.open();await p.b.settle(1200);let ok='';try{ok=await toWhy(T,p);}catch(e){L.note(who+' threw '+String(e.message).slice(0,140));}const r=await p.rd();
    await moreSettings(p);const m=await p.rd();const more=/Fewer settings/.test(m.page);
    L.say(ok==='cache'&&r.bub&&more&&r.why===want&&!!m.row===want&&(want||!/Ask why/.test(r.page+m.page)),'TC-SC7m as the app is today '+who+' has '+(want?'':'no ')+'Ask why in Review and '+(want?'the':'no')+' switch under More settings ('+r.why+', '+!!m.row+')',{ok,bub:r.bub,more,why:r.why,row:m.row});
    L.say(p.b.errs.length===0,'TC-SC7p '+who+' today: zero app errors',p.b.errs.slice(0,3));await p.b.close();}
}
async function signin(){
  const T=tools(),cloud=T.C.server(),W=world(cloud.docs);W.calls=[];const p=await phone(T,cloud,W,{name:'signed-out'});await p.b.open();await p.b.settle(1200);let ok='';try{ok=await toWhy(T,p);await openAsk(T,p);}catch(e){L.note('signed out threw '+String(e.message).slice(0,160));}
  const v=await p.rd();await p.b.shot('557-sc7-signed-out');
  L.say(ok==='cache'&&!!v.sign&&!v.win&&!v.sheet&&/^Sign in to ask a question Sign in ?Not now$/.test(v.sign.words)&&v.sign.go.hit&&v.sign.no.hit&&v.sign.go.h>=44&&v.sign.no.h>=44&&W.calls.length===0,'TC-SC7n with nobody signed in the tap opens the small sign-in pop-up, both its buttons 44 tall and under the finger, and nothing is asked ('+JSON.stringify(v.sign&&v.sign.words)+')',v.sign);
  if(v.sign){await press(p,/^Not now$/);const v2=await p.rd();L.say(!v2.sign&&v2.bub&&v2.why,'TC-SC7n Not now brings the why bubble back');await openAsk(T,p);await press(p,/^Sign in$/);const v3=await p.rd();
    const top=await p.b.page.evaluate(()=>{const e=[...document.querySelectorAll('button')].filter(x=>/Google/.test((x.innerText||'').trim())&&x.getClientRects().length)[0];if(!e)return null;const q=e.getBoundingClientRect(),h=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);return {hit:!!h&&(h===e||e.contains(h)),t:(e.innerText||'').trim()};});
    L.say(!!top&&top.hit&&!v3.bub,'TC-SC7n Sign in leads to the Account sheet, and the bubble does not stand over it ('+JSON.stringify(top)+')',{top,bub:v3.bub});}
  L.say(p.b.errs.length===0,'TC-SC7p signed out: zero app errors',p.b.errs.slice(0,3));await p.b.close();
  const q=await phone(T,cloud,W,{name:'menu-over-bubble'});await q.b.open();await q.b.settle(1200);let on=false;try{await toWhy(T,q);on=(await q.rd()).bub;await moreSettings(q);}catch(e){L.note('the menu threw '+String(e.message).slice(0,160));}
  const m=await q.b.page.evaluate(()=>{const s=document.querySelector('[data-ct="menu-sheet"]');if(!s)return null;const bad=[];let n=0;for(const e of s.querySelectorAll('button')){const r=e.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;if(r.height<2||y<0||y>innerHeight)continue;const box=s.getBoundingClientRect();if(y<box.top||y>box.bottom)continue;n++;const h=document.elementFromPoint(x,y);if(!(h&&(h===e||e.contains(h)||s.contains(h))))bad.push((e.innerText||e.getAttribute('aria-label')||'').trim().slice(0,24));}return {n,bad};});
  L.say(on&&!!m&&m.n>=5&&m.bad.length===0,'TC-SC7n the menu opened from there stands over the bubble too: '+(m&&m.n)+' of its buttons in view, none under it ('+(m&&(m.bad.join(', ')||'none'))+')',m);
  L.say(q.b.errs.length===0,'TC-SC7p the menu over the bubble: zero app errors',q.b.errs.slice(0,3));await q.b.close();
}
const SIZES={kunal761:{geo:'kunal761'},se:{geo:'se'},w812h375:{geo:'w812h375',realInsets:'0,21,47,47'},w1280h800:{geo:'w1280h800'}};
async function look(){
  const T=tools();for(const g of (process.env.CT_G571_GEOS||Object.keys(SIZES).join(',')).split(',')){const cloud=T.C.server(),W=world(cloud.docs);W.calls=[];cloud.users[UID]={uid:UID,name:'Test Player',email:'test.player@example.test',photo:null,providers:{}};cloud.docs.set('users/'+UID,{handle:'someone',updatedAt:1});
    const p=await phone(T,cloud,W,{name:'look-'+g,uid:UID,launch:L.geoOpts(SIZES[g])});await p.b.open();await p.b.settle(1500);await moreSettings(p);const r=await p.until(v=>v.row&&v.row.on==='false');await p.b.shot('557-sc7-switch-'+g);
    L.say(!!r.row&&r.row.h>=44&&r.row.hit&&!!r.row.lab&&!r.row.lab.cut&&r.row.fs>=12&&/^Ask why: I am 18 or older OFF$/.test(r.row.t)&&r.row.l>=0&&r.row.r<=r.vw,g+' TC-SC7o the row under More settings is '+(r.row&&r.row.w+' by '+r.row.h)+', its words whole at '+(r.row&&r.row.fs)+' ('+(r.row&&r.row.t)+')',r.row);
    if(r.row){await press(p,/^Ask why: I am 18 or older/);const v=await p.until(x=>!!x.win);const w=v.win;await p.b.shot('557-sc7-window-'+g);
      L.say(!!w&&w.box.l>=0&&w.box.top>=0&&w.box.r<=v.vw&&w.box.b<=v.vh&&w.box.w<=320.5&&w.fs>=12&&w.n>=4&&w.cut.length===0,g+' TC-SC7o the window is inside the screen ('+(w&&[w.box.l,w.box.top,w.box.r,w.box.b].join(', '))+' of '+v.vw+' by '+v.vh+'), its words whole, the smallest '+(w&&w.fs),w);
      L.say(!!w&&!!w.no&&[w.yes,w.no].every(e=>e.h>=44&&e.hit&&!e.cut)&&w.no.top>=w.yes.b,g+' TC-SC7o its two buttons are '+(w&&w.yes.h)+' and '+(w&&w.no&&w.no.h)+' tall, one under the other, and each takes its own tap',w&&{yes:w.yes,no:w.no});
      if(w){await press(p,/^I am 18 or older$/);const d=await p.until(x=>!x.win&&x.row&&x.row.on==='true');L.say(!d.win&&!!d.row&&d.row.on==='true'&&!d.sheet&&doc(W).ask18===true,g+' TC-SC7o the yes said there turns the switch on and opens nothing else ('+(d.row&&d.row.t)+')',d.row);}}
    L.say(p.b.errs.length===0,g+' TC-SC7p zero app errors',p.b.errs.slice(0,3));await p.b.close();}
}
L.run(async()=>{
  if(ONLY.includes('server'))await server();
  if(ONLY.includes('page'))page();
  if(ONLY.includes('app'))await app();
  if(ONLY.includes('signin'))await signin();
  if(ONLY.includes('look'))await look();
},'571-ask-why-runs-on-claude-for-players-of-18-and-over');
