'use strict';
// gates/regress/569-gemini-serves-the-owners-account-only.js - PHOTO TO BOARD REACHES GOOGLE'S GEMINI FROM THE OWNER'S ACCOUNT AND FROM NO OTHER, AND ASK WHY FROM NONE. TC-SC4a..i, US-R384.
//
// WHY [batch 18 #557 B15, SC4; jobs/gemini-serves-the-owners-account-only-2026-12-23; his answers 281 A and 292 A of 23 Dec 2026; the run's q29]: Google's terms do not allow
// Gemini in an app that people under 18 are likely to use, and until this job every signed-in player reached it through Photo to board (the scanBoard function is live).
// Now the two functions that call Gemini refuse every account but the owner's, first of all; the app draws the two scan buttons and Ask why for the owner's account
// alone, so no player meets a refusal; and the privacy page says the same.
// RE-KEYED batch 18 SC7 (jobs/ask-why-runs-on-claude-for-players-of-18-and-over-2026-12-23): Ask why is Claude's now, for an account that said it is 18 or older, so its half of TC-SC4a and TC-SC4b
// asks one thing here: that it sends nothing to Gemini, for a player, for one with the yes and for the owner. Who it refuses and what it sends is gate 571's. No player sees it yet, so the app half
// stands as it was; the owner's stand-in account has said yes.
// WHO THE OWNER IS, in the function and in the app: the account whose own document users/{uid} carries dev exactly true - the mark that gives that one account the
// developer tools (#550, his "Only you"), set by hand in the Firebase console, which no client can write (firestore.rules; rules-test 'users: a client can never set or
// change dev').
//
// FIVE HALVES, CT_G569_ONLY=reader,server,page,app,look picks some (default all; CT_G569_WHO=out,player,owner picks the app half's accounts, CT_G569_GEOS the look half's sizes):
//  reader (plain Node): the one reader of this file that takes a number out of a line of the app's, tried on lines it must take and lines it must refuse.
//    TC-SC4h  the why bubble's move line ends in its count, 'ply/plies' (1. e4 ... 1/33). The reader takes that last word whole and asks for one half-move
//             exactly: a sheet that stayed on move 11, 21 or 31 is not on the first move, 110/120 is not the tenth, a count that is not the last word, a count
//             past its own total and a line with no count are refused. (It was /1\/\d+/ at first, which 11/33 satisfies: B17's finding, 24 Dec.)
//  server (plain Node, no browser, no network, no key): functions/index.js loaded with stand-ins for firebase-functions and firebase-admin (gate 126's route: onCall
//         hands back its handler) and for fetch. The stand-in database holds eight accounts; every read, every write of a daily count and every outbound call is recorded.
//    TC-SC4a  every account that is not the owner (a player's document without the mark, no document at all, dev "true" as text, dev 1, dev false, dev an object, and a
//             read that fails) is refused by scanBoard with permission-denied and one plain sentence, with nothing counted and nothing sent; the refusal comes before
//             the request is read (a player's empty request is refused the same way); a signed-out call is refused before the database is asked; and no callable the file
//             exports reaches Gemini for a player.
//    TC-SC4b  the owner is answered as today, with one call to Gemini and one count; and Ask why reaches Gemini for nobody, its one call goes to Anthropic.
//  page (plain Node): privacy.html (CT_PRIVACY names another copy).
//    TC-SC4c  it names Photo to board and Ask why as the developer's own account's alone, every sentence that names Gemini says so, and the two old sentences that sent a
//             player's photo and question to Gemini are gone.
//  app (a browser, the bundle under test, his phone kunal761, THE PLAYER'S VIEW - launched with dev:false, so the harness's developer stand-in is off and the owner is
//       whoever the stand-in account's own document says): signed out; signed in as a player whose document carries dev "true" as text; signed in as the owner.
//    TC-SC4d  signed out and as the player: New game has no scan button, no file picker and no word of either, against the computer, Pass & Play and online; Review's
//             why bubble has no Ask why at the tenth half-move and at the first move (a book move, which has no button of its own), where no empty row is left under the text;
//             and the app did ask the account for its document.
//    TC-SC4e  the owner: both scan buttons, 44 to a finger; a photo is read twice and lands on Check the board with the position sent back; Ask why opens its sheet and
//             a question gets its answer. Each through a double of the one cloud call (gates/drive/scan.js; gate 348's seam). Ask why is pressed with gates/drive/review.js
//             gradeTap: at his size the bubble has 89 of room, so its buttons follow the text in the part that scrolls, and the middle of the button's box lies under the
//             bubble's foot, on Previous move. (The lead's run of 24 Dec pressed there, went back to the start position, and no sheet opened: the press, not the app.)
//  look (a browser, New game only, the player's view and the owner's, at his phone, 320x568, his phone sideways with its insets, and a computer):
//    TC-SC4f  without the card the Opponent row stands straight under the top row, no two controls overlap, nothing the sheet draws passes the screen's sides (less the
//             insets) and nothing can be dragged sideways, Start game is on screen and takes its tap; sideways the six tiles have the left half down to its foot; the
//             owner's sheet still holds the card clear of the tiles. One picture each.
//    TC-SC4i  the control of that side reading, on the sheet as it stands at each size: Start game moved until it ends 6 past the screen's side is named, at the place it
//             was put; moved until it ends 2 short of it, it is not; put back, nothing is named.
//    TC-SC4g  zero app errors, every launch.
// THE ENGINE BRANCH, STATED: ct_pool '3', the review on the pooled path; no line here reads a grade or a number of the engine's, only which buttons the bubble holds.
// EVERYTHING IS FOUND BY ITS WORDS OR BY A HOOK OLDER THAN THIS JOB (#432): the job adds no hook, so the tree before is read for what it draws.
// KNOW ITS LIMIT: the Functions emulator is not in this container (no firebase-tools, and a build run may not fetch it), so "the function" here is its own handler called in
// Node with the three stand-ins - its logic and its order, not Google's runtime. That a real second account is refused by the deployed function is seen the day he deploys
// it (his steps: claude/agents/sc4/his-steps.md). The camera and the phone's own file sheet are not exercised. What Google keeps is not the app's to read.
// CONTROL-RECORD: 371839ed 2026-12-24 total=27 red=23 scope=blocks:server,page how=THE TREE BEFORE (c3d44714's functions/index.js 9d0b604cb495 by CT_FN_SRC and its privacy.html 38e28c9cf1e5 by CT_PRIVACY, CT_G569_ONLY=server,page): every refusal of TC-SC4a (each account was answered, counted and sent to Gemini), its one-sentence line, its before-the-request line, its no-callable line and its line on the file's text; both owner lines of TC-SC4b (nobody was asked whose account it is); and the three sentences of TC-SC4c. The load, the signed-out refusal, the owner's own bad request and the page's denominator stay green. The two browser halves have no record yet: their controls are the breaks of gates/pairs/jobs/gemini-serves-the-owners-account-only-2026-12-23.json
const fs=require('fs'),path=require('path'),Module=require('module');const L=require('../lib');
const ROOT=path.join(__dirname,'..','..');
const SRC=process.env.CT_FN_SRC||path.join(ROOT,'functions','index.js'),PAGE=process.env.CT_PRIVACY||path.join(ROOT,'privacy.html');
const ONLY=(process.env.CT_G569_ONLY||'reader,server,page,app,look').split(',');
const norm=s=>String(s||'').replace(/\s+/g,' ').trim();

// ════════ the server half ════════
const USERS={owner:{dev:true,handle:'owner',ask18:true},yes:{handle:'said-yes',ask18:true},player:{handle:'player',theme:'green'},text:{dev:'true'},one:{dev:1},no:{dev:false},obj:{dev:{}},broken:{__throw:true}};   // 'nodoc' has no document at all
const OTHERS=[['player','a player (a document without the mark)'],['nodoc','an account with no document'],['text','dev "true" as text'],['one','dev 1'],['no','dev false'],['obj','dev an object'],['broken','an account whose document cannot be read']];
function loadFn(rec,lim){const orig=Module._load;let ex=null,err=null;
  Module._load=function(r,...a){
    if(r.startsWith('firebase-functions'))return {onRequest:(o,f)=>f,onCall:(o,f)=>({opts:o,fn:f}),onDocumentWritten:(o,f)=>({opts:o,fn:f,doc:true}),onSchedule:(o,f)=>({opts:o,fn:f,clock:true}) /* ON7: alertStreak */,
      HttpsError:class extends Error{constructor(c,m){super(m);this.code=c;}},defineSecret:()=>({value:()=>'test-key'}),defineString:()=>({value:()=>''}),info(){},warn(){},error(){}};
    if(r==='firebase-admin')return {apps:[],initializeApp(){},auth:()=>({verifyIdToken:async()=>({uid:'u'})}),
      firestore:()=>({collection:(c)=>({doc:(id)=>({id,col:c,get:async()=>{rec.reads.push(c+'/'+id);if(c!=='users')return {exists:false,data:()=>undefined};const u=USERS[id];if(u&&u.__throw)throw new Error('unavailable');return {exists:u!==undefined,data:()=>u};}})}),
        runTransaction:async f=>f({get:async(ref)=>({exists:lim.has(ref.id),data:()=>lim.get(ref.id)||{}}),set(ref,v){rec.writes.push(ref.col+'/'+ref.id);lim.set(ref.id,Object.assign({},lim.get(ref.id)||{},v));}})})};
    return orig.call(this,r,...a);};
  try{delete require.cache[require.resolve(SRC)];ex=require(SRC);}catch(e){err=e;}finally{Module._load=orig;}
  return {ex,err};}
async function server(){
  const rec={reads:[],writes:[],sent:[]},lim=new Map();const {ex,err}=loadFn(rec,lim);
  const scan=ex&&ex.scanBoard&&ex.scanBoard.fn,ask=ex&&ex.askWhy&&ex.askWhy.fn;
  L.say(typeof scan==='function'&&typeof ask==='function','TC-SC4a PRECONDITION functions/index.js loads and exports the two callables, scanBoard and askWhy'+(err?' ('+String(err.message).slice(0,120)+')':''),ex&&Object.keys(ex));
  if(typeof scan!=='function'||typeof ask!=='function')return;
  const FEN='rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR';const realFetch=global.fetch;
  global.fetch=async(url,o)=>{rec.sent.push(String(url));let body={};try{body=JSON.parse(o.body);}catch(e){}const img=(((body.contents||[])[0]||{}).parts||[]).some(p=>p&&p.inline_data);
    if(/api\.anthropic\.com/.test(url))return {ok:true,text:async()=>'',json:async()=>({type:'message',stop_reason:'end_turn',content:[{type:'text',text:'Because it wins a pawn.'}]})};
    return {ok:true,text:async()=>'',json:async()=>({candidates:[{content:{parts:[{text:img?JSON.stringify({confident:true,fen:FEN,orientation:'white-bottom',reason:''}):'Because it wins a pawn.'}]}}]})};};
  const IMG={image:'QUJD'},Q={question:'Why was this good?',fen:'r3kb1r/p2nqppp/5n2/1B2p1B1/4P3/1Q6/PPP2PPP/2KR3R b kq - 1 11',move:'11.Bxb5',grade:'Best',best:'Nxb5',pgn:'1. e4 e5 2. Nf3 d6',history:[]};
  const call=async(fn,uid,data)=>{const at={r:rec.reads.length,w:rec.writes.length,s:rec.sent.length};let out;try{out={r:await fn({auth:uid===null?null:{uid},data})};}catch(e){out={e:{code:e.code,msg:e.message}};}
    return Object.assign(out,{reads:rec.reads.slice(at.r),writes:rec.writes.slice(at.w),sent:rec.sent.slice(at.s)});};
  try{
    // TC-SC4a: everybody who is not the owner
    const said={scan:new Set()};
    for(const [uid,who] of OTHERS)for(const [name,fn,data] of [['scanBoard',scan,IMG]]){const a=await call(fn,uid,data);if(a.e)said.scan.add(a.e.msg);
      L.say(!!a.e&&a.e.code==='permission-denied'&&a.sent.length===0&&a.writes.length===0&&a.reads.join()==='users/'+uid,'TC-SC4a '+name+' refuses '+who+': '+(a.e?a.e.code+' "'+a.e.msg+'"':'ANSWERED '+JSON.stringify(a.r).slice(0,80))+', '+a.sent.length+' sent to Gemini, '+a.writes.length+' counted, asked the database for '+(a.reads.join(', ')||'nothing'),a);}
    const one=s=>s.size===1?[...s][0]:null;const sS=one(said.scan);
    const plain=s=>!!s&&/^[A-Z][^.!?\n]{10,78}\.$/.test(s)&&!/Gemini|Google|server|function|deploy|console|permission/i.test(s);
    L.say(plain(sS)&&/photo/i.test(sS),'TC-SC4a scanBoard has ONE plain sentence for all of them - one sentence, 80 characters or fewer, its own thing named, nothing about how the app is built ('+JSON.stringify([...said.scan])+')',{scan:[...said.scan]});
    {const a=await call(scan,'player',{}),c=await call(scan,'player',{image:'x'.repeat(20)+'!!'});
     L.say([a,c].every(x=>!!x.e&&x.e.code==='permission-denied'&&x.sent.length===0&&x.writes.length===0),'TC-SC4a the refusal comes before the request is read: a player\'s empty photo and unreadable photo get the same refusal, not a word about the request ('+[a,c].map(x=>x.e?x.e.code:'answered').join(', ')+')',{a,c});}
    {const a=await call(scan,null,IMG),b=await call(ask,null,Q);
     L.say([a,b].every(x=>!!x.e&&x.e.code==='unauthenticated'&&x.e.msg==='unauthenticated'&&x.sent.length===0&&x.writes.length===0&&x.reads.length===0),'TC-SC4a a signed-out call is refused as before (unauthenticated), before the database is asked anything ('+[a,b].map(x=>x.e?x.e.code+', '+x.reads.length+' reads':'answered').join('; ')+')',{a,b});}
    {const calls=Object.keys(ex).filter(k=>ex[k]&&typeof ex[k].fn==='function'&&!ex[k].doc&&!ex[k].clock/* ON7: a function on the clock is called by nobody */);const bad=[];
     for(const k of calls)for(const data of [IMG,Q,{}]){const a=await call(ex[k].fn,'player',data);if(a.sent.some(u=>/generativelanguage|gemini/i.test(u)))bad.push(k);}
     L.say(calls.length>=2&&calls.includes('scanBoard')&&calls.includes('askWhy')&&bad.length===0,'TC-SC4a no callable the file exports reaches Gemini for a player ('+calls.join(', ')+' each called with a photo, a question and nothing; reached it: '+(bad.join(', ')||'none')+')',{calls,bad});}
    // and by the text: every place the file calls Gemini stands inside a function that asked who it is first, and no other file of the folder names Gemini's address
    {const s=fs.readFileSync(SRC,'utf8');const blocks=s.split(/\nexports\./).slice(1);const calling=blocks.filter(x=>/fetch\(\s*GEMINI_URL/.test(x));
     const unasked=calling.filter(x=>{const i=x.search(/fetch\(\s*GEMINI_URL/),j=x.search(/await isOwner\(req\.auth\.uid\)/);return !(j>=0&&j<i);}).map(x=>x.slice(0,x.indexOf(' ')));
     const dir=path.dirname(SRC);const elsewhere=fs.readdirSync(dir).filter(f=>/\.js$/.test(f)&&path.join(dir,f)!==SRC&&/generativelanguage/.test(fs.readFileSync(path.join(dir,f),'utf8')));
     const total=(s.match(/fetch\(\s*GEMINI_URL/g)||[]).length,outside=(s.split(/\nexports\./)[0].match(/fetch\(\s*GEMINI_URL/g)||[]).length;
     L.say(calling.length>=1&&outside===0&&unasked.length===0&&elsewhere.length===0,'TC-SC4a in the file every call to Gemini ('+total+', in '+calling.map(x=>x.slice(0,x.indexOf(' '))).join(' and ')+') comes after that function asked whose account it is (not so in: '+(unasked.join(', ')||'none')+'; outside any function of its own: '+outside+'), and no other file of the folder names Gemini\'s address ('+(elsewhere.join(', ')||'none')+')',{total,outside,unasked,elsewhere});}
    // TC-SC4b: the owner, as today
    {const a=await call(scan,'owner',IMG);
     L.say(!!a.r&&a.r.ok===true&&a.r.fen===FEN+' w KQkq - 0 1'&&a.sent.length===1&&/generativelanguage\.googleapis\.com/.test(a.sent[0])&&a.writes.join()==='_limits/owner_scan'&&a.reads[0]==='users/owner','TC-SC4b scanBoard answers the owner as today: the position read ('+(a.r?a.r.fen:a.e&&a.e.code+' '+a.e.msg)+'), one call to Gemini, one count under the owner\'s scans ('+a.writes.join(', ')+')',a);
     const who=[['player','a player'],['yes','a player who said yes'],['owner','the owner, who said yes']],got=[];for(const [uid,w] of who)got.push([w,await call(ask,uid,Q)]);const gem=got.filter(([,x])=>x.sent.some(u=>/generativelanguage|gemini/i.test(u)));
     L.say(got.length===3&&gem.length===0&&got[0][1].sent.length===0&&got.slice(1).every(([,x])=>!!x.r&&x.sent.length===1&&/^https:\/\/api\.anthropic\.com\//.test(x.sent[0])),'TC-SC4b askWhy asks Gemini for nobody ('+got.map(([w,x])=>w+': '+(x.r?'answered':x.e.code)+', '+(x.sent.join(', ')||'nothing sent')).join('; ')+')',got.map(([w,x])=>[w,x.sent]));
     const c=await call(scan,'owner',{}),d=await call(ask,'owner',{question:' '});
     L.say(!!c.e&&c.e.code==='invalid-argument'&&!!d.e&&d.e.code==='invalid-argument'&&/^Type a question first\.$/.test(d.e.msg)&&c.sent.length+d.sent.length===0,'TC-SC4b and the owner\'s own bad request is still told what is wrong with it (no photo: '+(c.e&&c.e.code)+'; an empty question: "'+(d.e&&d.e.msg)+'")',{c,d});}
  }finally{global.fetch=realFetch;}
}

// ════════ the page ════════
function page(){
  let h='';try{h=fs.readFileSync(PAGE,'utf8').replace(/<!--[\s\S]*?-->/g,'');}catch(e){}
  // a block's end is kept as a mark (\u0001) so a heading and the paragraph under it are never read as one sentence
  const text=norm(h.replace(/<(script|style)[\s\S]*?<\/\1>/g,' ').replace(/<\/(p|li|h[1-6]|div|td|th|summary)>|<(ul|ol)\b[^>]*>/g,' \u0001 ').replace(/<[^>]*>/g,' ').replace(/&amp;/g,'&').replace(/&#39;|&rsquo;/g,"'").replace(/&nbsp;/g,' '));
  const sents=text.split(/\u0001|(?<=[.!?])\s+(?=[A-Z"(])/).map(norm).filter(Boolean);
  L.say(text.length>2000&&sents.length>40,'TC-SC4c DENOMINATOR the privacy page was read ('+text.length+' characters, '+sents.length+' sentences)',{len:text.length,n:sents.length});
  const OWN=/developer's own account/;
  const scan=sents.filter(s=>/Photo to board/i.test(s)&&OWN.test(s)),ask=sents.filter(s=>/Ask why/.test(s)&&OWN.test(s));
  L.say(scan.length>=1&&ask.length>=1,'TC-SC4c the page says Photo to board and Ask why are on the developer\'s own account only ('+JSON.stringify((scan[0]||ask[0]||'NOT SAID').slice(0,160))+')',{scan,ask});
  const gem=sents.filter(s=>/Gemini/.test(s)),loose=gem.filter(s=>!OWN.test(s));
  L.say(gem.length>=1&&loose.length===0,'TC-SC4c every sentence of the page that names Gemini says it is for the developer\'s own account ('+gem.length+' name it; without those words: '+(loose.length?JSON.stringify(loose.map(s=>s.slice(0,110))):'none')+')',loose);
  const old=sents.filter(s=>/If you photograph a board, the photo is sent|the question goes to our server function and to Google|goes to Google's Gemini service to be read/i.test(s));
  const yours=sents.filter(s=>OWN.test(s)&&/\bno photo\b/i.test(s)&&/\bno question\b/i.test(s)&&/\byour|\byou\b/i.test(s));
  L.say(old.length===0&&yours.length>=1,'TC-SC4c it no longer sends a player\'s photo or question to Gemini (the old sentences left: '+old.length+'), and says in one sentence that no photo and no question of the reader\'s goes there ('+JSON.stringify((yours[0]||'NOT SAID').slice(0,170))+')',{old,yours});
}

// ════════ the reader of the bubble's count ════════
// The why bubble's move line is the move, its grade and then its count, each a word of its own: '5… dxe5 ★ Best 10/33' (chess.jsx, rev-move-line; the count is
// {ply}/{review.plies.length}). COUNT takes the LAST word whole, as ply/plies, and AT asks for one half-move exactly. Nothing may stand before the 1 of '1/33' but
// the space that ends the word before it: 11/33 is move 11.
const COUNT=line=>{const m=/(?:^|\s)([1-9]\d*)\/([1-9]\d*)$/.exec(norm(line));return m?{at:+m[1],of:+m[2]}:null;};
const AT=(line,n)=>{const c=COUNT(line);return !!c&&c.at===n&&c.of>=n;};
const READS=[   // the line as the bubble writes it, the half-move asked for, and whether the reader must take it
  ['1. e4 \u2261 Book 1/33',1,true],['1/33',1,true],['1. e4 \u2261 Book 1/1',1,true],['5\u2026 dxe5 \u2605 Best 10/33',10,true],['5\u2026 dxe5 \u2605 10/33',10,true],
  ['6. Bc4 \u2605 Best 11/33',1,false],['11. Bxb5+ \u2605 Best 21/33',1,false],['16. Qb8+ \u2605 Best 31/33',1,false],['5\u2026 dxe5 \u2605 Best 10/33',1,false],['51. Kg2 \u2605 Best 101/120',1,false],
  ['55\u2026 Kg7 \u2605 Best 110/120',10,false],['50\u2026 Kg7 \u2605 Best 100/120',10,false],['1. e4 \u2261 Book 1/33 and more',1,false],['1. e4 \u2261 Book',1,false],['',1,false],
  ['1. e4 \u2261 Book1/33',1,false],['1. e4 \u2261 Book 2/1',2,false],['1. e4 \u2261 Book 1/0',1,false]];
function reader(){
  const take=READS.filter(r=>r[2]===true),refuse=READS.filter(r=>r[2]===false),eleven=refuse.filter(r=>r[1]===1&&COUNT(r[0])&&COUNT(r[0]).at===11);
  L.say(take.length>=4&&refuse.length>=10&&eleven.length>=1,'TC-SC4h DENOMINATOR the reader of the bubble\'s count is tried on '+take.length+' lines it must take and '+refuse.length+' it must refuse, '+eleven.length+' of them a sheet that stayed on move 11',{take:take.length,refuse:refuse.length,eleven:eleven.map(r=>r[0])});
  for(const [line,n,want] of READS)L.say(AT(line,n)===want,'TC-SC4h the count\'s reader '+(want?'takes':'refuses')+' '+JSON.stringify(line)+' as half-move '+n+' (it reads '+JSON.stringify(COUNT(line))+')',{line,n,want,read:COUNT(line)});
}

// ════════ the app ════════
// the account the page meets: null is signed out (the page's own bridge, nobody signed in); otherwise a stand-in cloud signed in as `uid` whose own document is `doc`
// (what CTCloud.load answers - the app reads the mark from it and from nothing else). scanBoard is the bridge's own line (it hands on to _scanBoard, which
// gates/drive/scan.js doubles); askWhy answers one sentence and records the question. No live service is ever called.
// IT KEEPS WHAT THE APP SAVES, over a reload too (24 Dec 2026). It threw every save away and answered each read with `doc` alone. Since AC15 and AC19 the app takes an account
// that holds nothing of his, after a save of his progress has reached it, for one that was deleted on another phone, and signs him out: on the merged tree the owner was signed
// out half way (the next read came on the way back to New game), New game had no scan card any more, and the photo waited 30 seconds for a file picker. The account's document
// is `doc` with everything saved since laid over it, his progress name by name, as Firestore's merge does.
const CLOUD=(cfg)=>{window.__sc4={loads:0,asks:[],who:cfg?cfg.uid:null};if(!cfg)return;
  const KEY='__sc4_doc_'+cfg.uid,held=()=>{let d=null;try{d=JSON.parse(sessionStorage.getItem(KEY)||'null');}catch(e){}return d||(cfg.doc==null?null:JSON.parse(JSON.stringify(cfg.doc)));};
  const keep=(v)=>{const d=held()||{},n=JSON.parse(JSON.stringify(v||{}));for(const k of Object.keys(n))d[k]=(k==='ctProgress'&&d[k]&&n[k]&&typeof n[k]==='object')?Object.assign({},d[k],n[k]):n[k];try{sessionStorage.setItem(KEY,JSON.stringify(d));}catch(e){}};
  const me={uid:cfg.uid,name:'Test Player',email:'test.player@example.test',photo:''};
  const base={ready:true,user:me,onAuth(cb){setTimeout(()=>{try{cb(me);}catch(e){}},40);return ()=>{};},proWatch(cb){setTimeout(()=>{try{cb(false);}catch(e){}},50);return ()=>{};},
    load:async()=>{window.__sc4.loads++;return held();},save:async(d)=>{keep(d);},
    scanBoard(img){return this._scanBoard?this._scanBoard(img):Promise.reject(new Error('cloud-not-ready'));},
    askWhy:async(d)=>{window.__sc4.asks.push(String(d&&d.question));return new Promise(r=>setTimeout(()=>r({answer:'Because it wins a pawn.'}),200));},
    signIn(){return Promise.reject(new Error('closed'));},signOut:async()=>{},gameList:async()=>[],friendId(){return me.uid;},friendsWatch(){return ()=>{};},gameWatch(){return ()=>{};},nearbyList(){return ()=>{};},tourList(){return ()=>{};},tourWatch(){return ()=>{};},gameLeave(){},mmCancel(){}};
  const stub=new Proxy(base,{get(t,k){if(k in t)return t[k];if(k==='then')return undefined;return async()=>null;}});
  Object.defineProperty(window,'CTCloud',{configurable:false,get(){return stub;},set(v){}});};
const WHO={out:{tag:'signed out',cfg:null},player:{tag:'a signed-in player',cfg:{uid:'u-sc4-player',doc:{dev:'true',handle:'someone'}}},fresh:{tag:'a new account with no document',cfg:{uid:'u-sc4-new',doc:null}},owner:{tag:'the owner',cfg:{uid:'u-sc4-owner',doc:{dev:true,ask18:true /* SC7: Ask why opens its sheet for an account that has said yes; the window before that is gate 571's */}}}};
// New game as it is painted: the scan card by its two hooks (older than this job) AND by its words, every file picker on the page, the Opponent row by its word, the
// controls a finger can meet, and where each stands
const SETUP=()=>{const r1=v=>Math.round(v*10)/10,norm=s=>(s||'').replace(/\s+/g,' ').trim();
  const vis=e=>{if(!e)return false;const q=e.getBoundingClientRect();if(!(q.width>1&&q.height>1))return false;for(let x=e;x&&x.nodeType===1;x=x.parentElement){const c=getComputedStyle(x);if(c.visibility==='hidden'||c.display==='none')return false;}return true;};
  const R=e=>{if(!e)return null;const q=e.getBoundingClientRect();return {l:r1(q.left),t:r1(q.top),r:r1(q.right),b:r1(q.bottom),w:r1(q.width),h:r1(q.height)};};
  const sheet=document.querySelector('[data-ct="setup-sheet"]');if(!sheet)return null;
  const words=norm(sheet.innerText);const cam=sheet.querySelector('[data-ct="scan-camera"]'),up=sheet.querySelector('[data-ct="scan-upload"]');
  const label=[...sheet.querySelectorAll('div')].find(e=>e.children.length===0&&norm(e.textContent)==='Opponent');const opp=label?label.parentElement:null;
  const top=sheet.querySelector('[data-ct="setup-top"]'),start=sheet.querySelector('[data-ct="setup-start"]'),time=sheet.querySelector('[data-ct="setup-time"]');
  const ctl=[...sheet.querySelectorAll('button,label[data-ct="setup-time"],input[type=range]')].filter(vis);
  const name=e=>(norm(e.innerText)||e.getAttribute('aria-label')||e.getAttribute('data-ct')||e.tagName).slice(0,24);
  // OFF THE SIDE IS MEASURED AGAINST THE SCREEN, NOT AGAINST THE SHEET. The first reading asked whether the sheet's scrollWidth passed its own clientWidth, and it
  // does, by 4, on every sheet since #550: the standard top row stands 8 from the screen's edge (TOP_EDGE) inside a sheet whose gutter is 12, by a side margin of -4.
  // So it reaches 4 into each gutter by design and ends 8 short of the screen's edge, and the sheet neither clips nor scrolls. What is asked instead: (1) every thing the
  // sheet draws, a control or not, lies between the screen's two sides less their insets (his phone held sideways: env(safe-area-inset-left/right), read from a box of
  // its own); (2) no box from the sheet up to the page can be dragged sideways, found by its computed overflow-x and then by scrolling it and reading it back.
  const pr=document.createElement('div');pr.style.cssText='position:fixed;top:0;height:1px;left:env(safe-area-inset-left,0px);right:env(safe-area-inset-right,0px);visibility:hidden;pointer-events:none';document.body.appendChild(pr);const sq=pr.getBoundingClientRect();pr.remove();
  const sideL=sq.left,sideR=sq.right;const things=[sheet,...sheet.querySelectorAll('*')].filter(vis);const out=new Set();let minL=Infinity,maxR=-Infinity,widest=null;
  const over=[],off=[],drag=[];
  for(const e of things){const a=e.getBoundingClientRect();if(a.left<minL)minL=a.left;if(a.right>maxR){maxR=a.right;widest=e;}
    if(a.left<sideL-0.5||a.right>sideR+0.5){out.add(e);if(!(e.parentElement&&out.has(e.parentElement)))off.push(name(e)+' '+r1(a.left)+'..'+r1(a.right));}}
  for(let x=sheet;x&&x.nodeType===1;x=x.parentElement){if(!/auto|scroll/.test(getComputedStyle(x).overflowX)||x.scrollWidth<=x.clientWidth+1)continue;const was=x.scrollLeft;x.scrollLeft=x.scrollWidth;const went=x.scrollLeft;x.scrollLeft=was;if(went>0.5)drag.push((x.getAttribute('data-ct')||x.id||x.tagName.toLowerCase())+' moves '+r1(went)+' sideways under a finger');}
  for(let i=0;i<ctl.length;i++){const a=ctl[i].getBoundingClientRect();
    for(let j=i+1;j<ctl.length;j++){if(ctl[i].contains(ctl[j])||ctl[j].contains(ctl[i]))continue;const b=ctl[j].getBoundingClientRect();const w=Math.min(a.right,b.right)-Math.max(a.left,b.left),h=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top);if(w>1&&h>1)over.push(name(ctl[i])+' / '+name(ctl[j])+' by '+r1(w)+'x'+r1(h));}}
  let hit=false;if(start&&vis(start)){const q=start.getBoundingClientRect();const x=q.left+q.width/2,y=q.top+q.height/2;const e=x>=0&&y>=0&&x<innerWidth&&y<innerHeight?document.elementFromPoint(x,y):null;hit=!!e&&(e===start||start.contains(e));}
  const reach=e=>{if(!e||!vis(e))return null;const q=e.getBoundingClientRect(),cx=q.left+q.width/2,cy=q.top+q.height/2;const at=(x,y)=>{if(!(x>=0&&y>=0&&x<innerWidth&&y<innerHeight))return false;const h=document.elementFromPoint(x,y);return !!h&&(h===e||e.contains(h));};
    if(!at(cx,cy))return {w:0,h:0};const walk=(dx,dy)=>{let n=0;while(n<200&&at(cx+dx*(n+1)*0.5,cy+dy*(n+1)*0.5))n++;return n*0.5;};return {w:r1(walk(-1,0)+walk(1,0)),h:r1(walk(0,-1)+walk(0,1))};};
  return {up:vis(sheet),sheet:R(sheet),cam:!!cam,upl:!!up,camR:R(cam),uplR:R(up),camReach:reach(cam),uplReach:reach(up),byWord:/Scan with camera|Upload a photo|Point at a board/.test(words),
    files:document.querySelectorAll('input[type=file]').length,row:!!sheet.querySelector('[data-ct="scan-row"]'),tiles:opp?[...opp.querySelectorAll('button')].filter(vis).map(e=>norm(e.innerText)):[],
    opp:R(opp),label:R(label),top:R(top),start:R(start),startHit:hit,startWords:start?norm(start.innerText):'',time:R(time),over,off,drag,n:ctl.length,things:things.length,span:[r1(minL),r1(maxR)],side:[r1(sideL),r1(sideR)],widest:widest?name(widest):'',vw:innerWidth,vh:innerHeight,loads:(window.__sc4||{}).loads||0,who:(window.__sc4||{}).who||null};};
// Review's why bubble as it is painted: its move line, every button in it but its own cross, and a row that holds nothing (a flex row with a margin over it, no
// child, no words and no name: what the button row is when its last button has gone and the row has not)
const BUBBLE=()=>{const r1=v=>Math.round(v*10)/10,norm=s=>(s||'').replace(/\s+/g,' ').trim();const s=document.querySelector('[data-ct="rev-grade-sheet"]');if(!s)return null;const q=s.getBoundingClientRect();
  const line=s.querySelector('[data-ct="rev-move-line"]');const btns=[...s.querySelectorAll('button')].filter(e=>e.getAttribute('data-ct')!=='rev-grade-close'&&e.getAttribute('data-ct')!=='rev-why-graph').map(e=>({ct:e.getAttribute('data-ct')||'',x:norm(e.innerText),h:r1(e.getBoundingClientRect().height)}));
  const hollow=[...s.querySelectorAll('div')].filter(e=>{if(e.closest('[aria-hidden="true"]')||e.hasAttribute('data-ct')||e.children.length||e.textContent.trim())return false;const c=getComputedStyle(e);return c.display==='flex'&&parseFloat(c.marginTop)>=5;}).length;
  const a=s.querySelector('[data-ct="rev-ask-open"]');
  return {up:getComputedStyle(s).visibility!=='hidden'&&q.height>20,move:line?[...line.children].map(e=>norm(e.innerText||e.textContent)).filter(Boolean).join(' '):'',ask:!!a,askH:a?r1(a.getBoundingClientRect().height):0,askWords:/Ask why/.test(norm(s.innerText)),btns,hollow,h:r1(q.height),pageAsk:/Ask why/.test(norm(document.body.innerText)),sheet:!!document.querySelector('[data-ct="ask-sheet"]')};};
async function app(){
  const P=require('../drive/play'),RV=require('../drive/review'),S=require('../drive/scan');RV.shareAnalysis();
  const geo='kunal761';
  for(const k of (process.env.CT_G569_WHO||'out,player,owner').split(',')){const w=WHO[k];const T=geo+' '+(k==='owner'?'TC-SC4e ':'TC-SC4d ')+w.tag+': ';
    const b=await L.launch({geo,name:'g569-'+k,dev:false,store:{ct_pool:'3'}});await b.ctx.addInitScript(CLOUD,w.cfg);await b.open();await b.settle(1500);
    if(k==='out')L.note(geo+': bundle stamp '+(await b.stamp()));
    // ── New game, against each of the three ──
    const seen=[];let s0=null;
    for(const [st,name] of [['setup','the computer'],['setup-passplay','Pass & Play'],['setup-online','online']]){let s=null;try{await P.states[st](b);await b.settle(300);s=await b.page.evaluate(SETUP);}catch(e){L.note(T+'New game against '+name+' threw '+String(e.message).split('\n')[0].slice(0,140));}
      seen.push({name,s});if(st==='setup')s0=s;}
    const upAll=seen.every(x=>x.s&&x.s.up&&x.s.tiles.length===6&&!!x.s.start);
    L.say(upAll&&(k==='out'?s0.who===null:(s0.who===w.cfg.uid&&s0.loads>=1)),T+'DENOMINATOR New game is up against the computer, Pass & Play and online, each with its six opponent tiles and Start game'+(k==='out'?', and nobody is signed in':', and the app asked the account for its document ('+(s0&&s0.loads)+' times)'),seen.map(x=>x.s&&{up:x.s.up,tiles:x.s.tiles.length,start:!!x.s.start,loads:x.s.loads,who:x.s.who}));
    if(k!=='owner'){
      const bad=seen.filter(x=>!x.s||x.s.cam||x.s.upl||x.s.byWord||x.s.files>0||x.s.row).map(x=>x.name+(x.s?' (camera '+x.s.cam+', upload '+x.s.upl+', words '+x.s.byWord+', file pickers '+x.s.files+', its line '+x.s.row+')':' (not read)'));
      L.say(upAll&&bad.length===0,T+'New game has no Scan with camera, no Upload a photo, no file picker anywhere on the page and no word of either, against all three ('+(bad.join('; ')||'none found')+')',bad);
      if(k==='player'){const f=await L.launch({geo,name:'g569-fresh',dev:false,store:{ct_pool:'3'}});await f.ctx.addInitScript(CLOUD,WHO.fresh.cfg);await f.open();await f.settle(1500);let s=null;try{await P.states['setup'](f);await f.settle(300);s=await f.page.evaluate(SETUP);}catch(e){}
        L.say(!!s&&s.up&&s.loads>=1&&s.tiles.length===6&&!s.cam&&!s.upl&&!s.byWord&&s.files===0,geo+' TC-SC4d '+WHO.fresh.tag+': New game is up with its six tiles and has no scan button and no file picker either',s&&{up:s.up,loads:s.loads,cam:s.cam,upl:s.upl,files:s.files});
        L.say(f.errs.length===0,geo+' TC-SC4g '+WHO.fresh.tag+': zero app errors',f.errs.slice(0,3));await f.close();}
    }else{
      const ok=seen.every(x=>x.s&&x.s.cam&&x.s.upl&&x.s.files===2&&x.s.row);
      L.say(upAll&&ok&&!!s0.camReach&&!!s0.uplReach&&s0.camReach.h>=43.5&&s0.uplReach.h>=43.5&&s0.camReach.w>=44&&s0.uplReach.w>=44,T+'New game has both scan buttons, their two file pickers and their line against all three, each button 44 or more to a finger (camera '+(s0&&s0.camReach&&s0.camReach.w+'x'+s0.camReach.h)+', upload '+(s0&&s0.uplReach&&s0.uplReach.w+'x'+s0.uplReach.h)+')',seen.map(x=>x.s&&{cam:x.s.cam,upl:x.s.upl,files:x.s.files,row:x.s.row}));
    }
    // ── Review: the why bubble at the tenth half-move of the Opera game (gate 348's place) and at the first move, a book move with no button of its own ──
    let b10=null,b1=null,thrown='';
    try{await RV.states['moves-ply10'](b);await RV.gradeSheet(b,true);await b.settle(300);b10=await b.page.evaluate(BUBBLE);await RV.goPly(b,1);await RV.gradeSheet(b,true);await b.settle(300);b1=await b.page.evaluate(BUBBLE);}catch(e){thrown=String(e.message).split('\n')[0].slice(0,160);}
    const c10=COUNT(b10&&b10.move),c1=COUNT(b1&&b1.move);   // each count read whole (TC-SC4h): the tenth half-move and the first of the same game
    L.say(!!b10&&b10.up&&AT(b10.move,10)&&!!b1&&b1.up&&AT(b1.move,1)&&c1.of===c10.of,T+'DENOMINATOR Review\'s why bubble is up at the tenth half-move ('+(b10&&b10.move)+') and at the first move ('+(b1&&b1.move)+'), each read from the whole count that ends its line'+(thrown?' - THREW '+thrown:''),{b10,b1,c10,c1});
    if(k!=='owner'){
      L.say(!!b10&&!!b1&&!b10.ask&&!b1.ask&&!b10.askWords&&!b1.askWords&&!b10.pageAsk&&!b1.pageAsk,T+'the bubble has no Ask why, at either move, and nothing on the screen says it (the tenth half-move: its buttons '+JSON.stringify(b10&&b10.btns.map(x=>x.x))+'; the first move: '+JSON.stringify(b1&&b1.btns.map(x=>x.x))+')',{b10:b10&&b10.btns,b1:b1&&b1.btns});
      L.say(!!b10&&!!b1&&b10.hollow===0&&b1.hollow===0&&b10.btns.length<=1&&b1.btns.length<=1,T+'and no empty row is left where it stood: the bubble holds the move\'s own button or none (rows that hold nothing: '+(b10&&b10.hollow)+' at the tenth half-move, '+(b1&&b1.hollow)+' at the first move; the bubble is '+(b10&&b10.h)+' and '+(b1&&b1.h)+' tall)',{b10,b1});
    }else{
      L.say(!!b10&&!!b1&&b10.ask&&b1.ask&&b10.askH>=44&&b1.askH>=44,T+'the bubble carries Ask why at both moves, '+(b10&&b10.askH)+' and '+(b1&&b1.askH)+' tall',{b10:b10&&b10.btns,b1:b1&&b1.btns});
      let a=null,how='';try{how=(await RV.gradeTap(b,'rev-ask-open',500)).how;await b.page.locator('[data-ct="ask-sheet"]').waitFor({state:'visible',timeout:4000});await b.page.fill('[data-ct="ask-input"]','Why this move?',{timeout:4000});await b.tapCt('ask-send',200);for(let i=0;i<30;i++){await b.settle(150);a=await b.page.evaluate(()=>({as:[...document.querySelectorAll('[data-ct="ask-a"]')].map(e=>e.innerText),msg:(document.querySelector('[data-ct="ask-msg"]')||{}).innerText||'',sheet:!!document.querySelector('[data-ct="ask-sheet"]'),asks:(window.__sc4||{}).asks||[]}));if(a.as.length||a.msg)break;}}catch(e){L.note(T+'asking threw '+String(e.message).split('\n')[0].slice(0,140));}
      L.say(!!a&&a.sheet&&a.asks.length===1&&a.asks[0]==='Why this move?'&&a.as.length===1&&/Because it wins a pawn\./.test(a.as[0])&&!a.msg,T+'a tap on Ask why ('+(how||'not pressed')+') opens its sheet, the question goes out once and its answer is shown ('+JSON.stringify(a&&a.as)+(a&&a.msg?', and it says "'+a.msg+'"':'')+')',a);
      try{await b.tapCt('ask-close',300);}catch(e){}
      // ── and a photo, read as today ──
      const F='4k3/8/8/8/8/8/4P3/4K3';let c=null,calls=null;try{await S.scan(b,{fen:F+' w - - 0 1'});c=await S.check(b);calls=await b.page.evaluate(()=>(window.__scan||{}).calls);}catch(e){const s=await b.page.evaluate(SETUP).catch(()=>null);
        L.note(T+'the scan threw '+String(e.message).split('\n')[0].slice(0,140)+' - '+(s?'New game is up with '+s.files+' file pickers and '+(s.cam?'the':'no')+' scan card'+(s.cam?'':': the app no longer has the owner signed in'):'New game is not up'));}
      L.say(!!c&&c.step===1&&c.placement===F&&calls===2,T+'a photo is read twice (as shot and turned: '+calls+' calls) and lands on Check the board with the position that came back ('+(c&&c.placement)+')',{step:c&&c.step,placement:c&&c.placement,calls});
    }
    L.say(b.errs.length===0,geo+' TC-SC4g '+w.tag+': zero app errors',b.errs.slice(0,3));
    await b.close();
  }
}

// ════════ the look of New game without the card ════════
const SIZES={kunal761:{geo:'kunal761'},se:{geo:'se'},w812h375:{geo:'w812h375',realInsets:'0,21,47,47'},w1280h800:{geo:'w1280h800'}};
async function look(){
  const P=require('../drive/play');
  for(const g of (process.env.CT_G569_GEOS||'kunal761,se,w812h375,w1280h800').split(',')){const side=L.GEOS[g].w>L.GEOS[g].h&&L.GEOS[g].h<=500;
    for(const k of ['player','owner']){const w=WHO[k];const T=g+' TC-SC4f '+w.tag+': ';
      const b=await L.launch(L.geoOpts(Object.assign({name:'g569-look-'+k+'-'+g,dev:false,store:{ct_pool:'3'}},SIZES[g])));await b.ctx.addInitScript(CLOUD,w.cfg);await b.open();await b.settle(1500);
      const got=[];for(const [st,name] of [['setup','the computer'],['setup-passplay','Pass & Play'],['setup-online','online']]){let s=null;try{await P.states[st](b);await b.settle(300);s=await b.page.evaluate(SETUP);}catch(e){L.note(T+name+' threw '+String(e.message).split('\n')[0].slice(0,140));}got.push({name,s});
        if(st==='setup')await b.shot('557-sc4-newgame-'+k+'-'+g);}
      const all=got.every(x=>x.s&&x.s.up&&x.s.tiles.length===6&&!!x.s.start&&!!x.s.opp&&!!x.s.top&&x.s.things>=20&&x.s.side[1]-x.s.side[0]>=300);
      L.say(all&&got[0].s.loads>=1&&got.every(x=>x.s.cam===(k==='owner')),T+'DENOMINATOR New game is up against all three with its six tiles and Start game, '+(k==='owner'?'with':'without')+' the scan card; '+got.map(x=>x.s?x.s.things:'-').join(', ')+' things of the sheet are drawn, measured against the screen\'s sides '+(got[0].s?got[0].s.side.join('..'):'-'),got.map(x=>x.s&&{up:x.s.up,tiles:x.s.tiles.length,cam:x.s.cam,n:x.s.n,things:x.s.things,side:x.s.side}));
      if(!all){L.say(b.errs.length===0,g+' TC-SC4g '+w.tag+' (the look): zero app errors',b.errs.slice(0,3));await b.close();continue;}
      const over=got.flatMap(x=>x.s.over.map(o=>x.name+': '+o)),off=got.flatMap(x=>x.s.off.map(o=>x.name+': '+o)),drag=got.flatMap(x=>x.s.drag.map(o=>x.name+': '+o));
      L.say(over.length===0&&off.length===0&&drag.length===0,T+'no two controls of the sheet overlap, nothing runs off the side and nothing can be dragged sideways, against all three ('+got.map(x=>x.s.n).join(', ')+' controls; what the sheet draws reaches '+got.map(x=>x.s.span.join('..')).join(', ')+' between the screen\'s sides '+got[0].s.side.join('..')+', widest '+JSON.stringify(got[0].s.widest)+'; overlapping: '+(over.join('; ')||'none')+'; off the side: '+(off.slice(0,6).join('; ')||'none')+(off.length>6?' and '+(off.length-6)+' more':'')+'; dragged sideways: '+(drag.join('; ')||'none')+')',{over,off:off.slice(0,12),drag});
      if(k==='player'){
        const start=got.filter(x=>!(x.s.startHit&&x.s.start.b<=x.s.vh+0.5&&x.s.start.h>=43.5)).map(x=>x.name+' (ends at '+x.s.start.b+' of '+x.s.vh+', '+x.s.start.h+' tall, takes its tap '+x.s.startHit+')');
        L.say(start.length===0,T+'Start game is on the screen, 44 tall and takes its tap, against all three ('+(start.join('; ')||got.map(x=>x.s.start.b).join(', ')+' of '+got[0].s.vh)+')',start);
        const gap=got.map(x=>Math.round((x.s.label.t-x.s.top.b)*10)/10);
        L.say(gap.every(v=>v>=-0.5&&v<=16),T+'the Opponent row stands straight under the top row, with no gap where the card was ('+gap.join(', ')+' under it; 16 or less)',gap);
        if(side){const foot=got.map(x=>({name:x.name,gap:Math.round((x.s.sheet.b-x.s.opp.b)*10)/10,h:x.s.opp.h}));
          L.say(foot.every(f=>f.gap>=-0.5&&(f.gap<=12||f.h>=271)),T+'sideways the six tiles have the left half down to its foot: no empty band beside Start game ('+foot.map(f=>f.name+' ends '+f.gap+' over the foot, '+f.h+' tall').join('; ')+'; 12 or less over it, or their full 272)',foot);}
        else L.note(T+'the Opponent block is '+got[0].s.opp.w+'x'+got[0].s.opp.h+' at '+got[0].s.opp.l+','+got[0].s.opp.t+'; the Time row at '+(got[0].s.time?got[0].s.time.l+','+got[0].s.time.t:'-'));
        // TC-SC4i: the same reading, on the same sheet, with one control put past the edge and then short of it
        const put=async(gap)=>{await b.page.evaluate((gap)=>{const e=document.querySelector('[data-ct="setup-start"]');if(!e)return;e.style.position='';e.style.left='';if(gap===null)return;
          const pr=document.createElement('div');pr.style.cssText='position:fixed;top:0;height:1px;left:0;right:env(safe-area-inset-right,0px);visibility:hidden';document.body.appendChild(pr);const side=pr.getBoundingClientRect().right;pr.remove();
          e.style.position='relative';e.style.left=(side+gap-e.getBoundingClientRect().right)+'px';},gap);await b.settle(150);return b.page.evaluate(SETUP);};
        let past=null,short=null,back=null;try{past=await put(6);short=await put(-2);back=await put(null);}catch(e){L.note(g+' TC-SC4i threw '+String(e.message).split('\n')[0].slice(0,140));}
        const named=s=>s?s.off.filter(o=>o.startsWith(s.startWords.slice(0,10))):[];const edge=past?past.side[1]:0;
        L.say(!!past&&!!short&&!!back&&named(past).length===1&&Math.abs(past.start.r-(edge+6))<=1&&Math.abs(short.start.r-(edge-2))<=1&&short.off.length===0&&back.off.length===0&&back.start.r===got[2].s.start.r,
          g+' TC-SC4i the side reading\'s control: Start game put 6 past the screen\'s side is named ('+(named(past)[0]||'NOT NAMED')+', the side '+edge+'), put 2 short of it nothing is ('+(short?short.start.r+': '+(short.off.join('; ')||'none'):'-')+'), put back nothing is ('+(back?back.start.r+': '+(back.off.join('; ')||'none'):'-')+')',{past:past&&{start:past.start,off:past.off,drag:past.drag},short:short&&{start:short.start,off:short.off},back:back&&{start:back.start,off:back.off}});
      }else{
        const clear=got.map(x=>({name:x.name,cam:x.s.camR,opp:x.s.opp,ok:!!x.s.camR&&((side||g==='w1280h800') /* a computer too since batch 18 LY39 (B20, gate 593): the scan buttons stand under the six tiles in the left half */?x.s.opp.b<=x.s.camR.t+0.5:(x.s.camR.b<=x.s.opp.t+0.5||x.s.camR.l>=x.s.opp.r-0.5))}));
        L.say(clear.every(c=>c.ok),T+'the scan card and the six tiles stand clear of each other as before ('+clear.map(c=>c.name+': the buttons '+(c.cam&&c.cam.t+'..'+c.cam.b)+', the tiles '+c.opp.t+'..'+c.opp.b).join('; ')+')',clear);
      }
      L.say(b.errs.length===0,g+' TC-SC4g '+w.tag+' (the look): zero app errors',b.errs.slice(0,3));
      await b.close();}
  }
}
L.run(async()=>{
  if(ONLY.includes('reader'))reader();
  if(ONLY.includes('server'))await server();
  if(ONLY.includes('page'))page();
  if(ONLY.includes('app'))await app();
  if(ONLY.includes('look'))await look();
},'569-gemini-serves-the-owners-account-only');
