'use strict';
// THE ENGINE BRANCH: the screen half launches with ct_pool '3'; the single-worker path and the engineFail 'pool'|'all'|'review' fallbacks are not visited. Its assertions read the Ask why sheet and the askWhy function, not an engine number, so they do not depend on the branch.
// gates/regress/348-review-ask-why.js - REVIEW'S ASK WHY: A BUTTON OPENS A SHEET WITH A QUESTION BOX AND THIS GAME'S EARLIER QUESTIONS AND
// ANSWERS; THE askWhy FUNCTION CHECKS, LIMITS AND ASKS. TC-R555aw1..aw9.
//
// WHY [#555 B2, jobs/review-ask-why-opens-a-sheet-with-a-question-box-and-this-games-questions-2026-12-01; his Desk pick C on card 109, 1 Dec
// 2026]: in Review, the grade sheet (opened by the why chip on an upright phone) carries an Ask why button; it opens a bottom sheet with the
// question box and this game's earlier questions and answers, kept on the device per game (ct_askwhy). A question goes through
// window.CTCloud.askWhy to the Cloud Function 'askWhy' (functions/index.js; its checks and prompt in functions/askwhy.js), which holds the
// model's key and a per-account daily limit. Kunal deploys the function; nothing here reaches a network.
// RE-KEYED batch 18 SC7 (jobs/ask-why-runs-on-claude-for-players-of-18-and-over-2026-12-23): Claude answers in place of Gemini, for an account that said it is 18 or older. So every account
// here carries that yes, the reply comes in the shape of Anthropic's Messages API and the question is read out of its one message; and the app opens the sheet for somebody signed in (signed out
// the tap is the small sign-in pop-up). What is asked of the function and of the sheet is what it was. The yes, the window and the caps are gate 571's.
// WHAT IT READS:
//  SERVER, in plain Node: functions/index.js with firebase-functions and firebase-admin replaced by stand-ins (gate 126's route: onCall
//   returns its handler, the _limits counter is an in-memory map) and fetch replaced by a stand-in that records the request and answers in
//   Claude's shape. TC-R555aw1 signed out refused; aw2 an empty question and a bad position refused with a sentence; aw3 the 21st question of
//   a day refused with the limit's sentence and the 20 before it answered (a second account is not limited by the first); aw4 the request
//   carries the key, the question inside its tags, the position, the move, its better move and at most four earlier questions and answers;
//   aw5 the answer is the reply's text with thought parts skipped.
//  CLIENT, the bundle under test (CT_APP) with window.CTCloud._askWhy replaced by a stand-in (gate 28's seam for the scan: the bridge's
//   facade delegates to _askWhy, and the harness blocks the module that would set the real one), the Opera Game at ply 10 at kunal761
//   and 320x568: aw6 the grade sheet carries Ask why (44 tall) and it opens the sheet with its box and an empty list, the board not moved;
//   aw7 two questions: each is sent with the position on the board, the move and (the second) the first question and answer as history, and
//   both questions and answers are listed in order; aw8 they are still listed after the sheet is closed and after a reload (ct_askwhy);
//   aw9 a signed-out answer, a missing function and the function's own limit sentence each show their words, and nothing is added.
// CONTROL-RECORD: dbf1286d 2026-12-10 total=37 red=6 scope=trial:40b6fa63a811 how=(run at 02048355) #555 B2 job 37, from the grading machine (pairs break failures-say-nothing: askErrText returns 'The answer did not come' for every failure) - TC-R555aw9 unauth, none and limit red at kunal761 and at 320x568; history-not-sent reddens TC-R555aw7's second-question line at both (trial 7308879e66e6, 2 of 37) and no-daily-limit TC-R555aw3 (trial e99daf258731, 1 of 37); the head 37/0 on trial c6750356854a
// SELECTOR-OPENED: ask-sheet reading=presence B6 batch 17: TC-R555aw6 needs the sheet's box on screen; the closed read (TC-R555aw8, !x3.sheet) sits behind that presence
// SELECTOR-OPENED: ask-input reading=presence B6 batch 17: TC-R555aw6 needs the question box 44 tall; it is also filled (nav), which throws on absence
// SELECTOR-OPENED: ask-send reading=presence B6 batch 17: TC-R555aw6 needs the Ask button 44 tall; it is also tapped (nav)
// SELECTOR-OPENED: ask-q reading=presence B6 batch 17: TC-R555aw7 needs two questions with their words read through this hook; the opening qs.length===0 sits behind it
// SELECTOR-OPENED: ask-a reading=presence B6 batch 17: TC-R555aw7 needs both answers' words read through this hook
// SELECTOR-OPENED: ask-empty reading=presence B6 batch 17: TC-R555aw6 needs the empty note present (r1.empty); the later !x2.empty sits behind that presence
// SELECTOR-OPENED: ask-msg reading=presence B6 batch 17: TC-R555aw9 compares the message's exact words read through this hook
// SELECTOR-OPENED: ask-close reading=nav B6 batch 17: tapped; on absence tapCt throws and TC-R555aw8 never passes
// SELECTOR-OPENED: rev-ask-open reading=presence B6 batch 17: TC-R555aw6 needs the Ask why button 44 tall in the grade sheet; it is also tapped (nav)
// KNOW ITS LIMIT: whether the model's answers are good chess is his look after his deploy; the prompt is held to its parts, not its quality.
const L=require('../lib');const RV=require('../drive/review');
const path=require('path'),Module=require('module');
const FN=path.join(__dirname,'..','..','functions','index.js');
const ONLY=process.env.CT_G991AW_ONLY||'server,client';
L.run(async()=>{
 if(ONLY.includes('server')){
  // ── SERVER ────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
  const orig=Module._load;const lim=new Map();let H=null,ex=null;
  Module._load=function(r,...a){if(r.startsWith('firebase-functions'))return {onRequest:(o,f)=>f,onCall:(o,f)=>({opts:o,fn:f}),onDocumentWritten:(o,f)=>({opts:o,fn:f}) /* #555 B2 job 51: index.js defines reviewRun on a Firestore write */,onSchedule:(o,f)=>({opts:o,fn:f}) /* ON7: and alertStreak on the clock */,
    HttpsError:class extends Error{constructor(c,m){super(m);this.code=c;}},defineSecret:()=>({value:()=>'test-key'}),defineString:()=>({value:()=>''}),info(){},warn(){},error(){}};
    if(r==='firebase-admin')return {apps:[],initializeApp(){},auth:()=>({verifyIdToken:async()=>({uid:'u'})}),
      // batch 18 SC7: askWhy answers for an account that has said yes and reads users/{uid} for it, so every account this half calls with has (ask18 true), the count
      // for each account apart as before. Who is refused, and that nothing is counted or sent for them, is gate 571's.
      firestore:()=>({collection:(c)=>({doc:(id)=>({id,get:async()=>({exists:c==='users',data:()=>(c==='users'?{ask18:true}:{})})})}),runTransaction:async f=>f({get:async(ref)=>({exists:lim.has(ref.id),data:()=>lim.get(ref.id)||{}}),set(ref,v){lim.set(ref.id,Object.assign({},lim.get(ref.id)||{},v));}})})};
    return orig.call(this,r,...a);};
  try{delete require.cache[require.resolve(FN)];ex=require(FN);}catch(e){L.note('functions/index.js did not load: '+e.message);}finally{Module._load=orig;}
  H=ex&&ex.askWhy&&ex.askWhy.fn;
  L.say(typeof H==='function','TC-R555aw1 PRECONDITION functions/index.js exports the askWhy callable',{exports:ex?Object.keys(ex):null});
  if(H){
   const reqs=[];const realFetch=global.fetch;
   global.fetch=async(url,o)=>{reqs.push({url,o,body:JSON.parse(o.body)});return {ok:true,json:async()=>({type:'message',role:'assistant',stop_reason:'end_turn',content:[{type:'thinking',thinking:'(thinking about the knight)',signature:'x'},{type:'text',text:'Because 10.Nxb5 '},{type:'text',text:'opens the b-file.'}],usage:{input_tokens:900,output_tokens:300}}),text:async()=>''};};
   const call=async(data,uid)=>{try{return {r:await H({auth:uid===null?null:{uid:uid||'gate-uid'},data})};}catch(e){return {e:{code:e.code,msg:e.message}};}};
   const FEN='r3kb1r/p2nqppp/5n2/1B2p1B1/4P3/1Q6/PPP2PPP/2KR3R b kq - 1 11';
   const base={question:'Why was this good?',fen:FEN,move:'11.Bxb5',grade:'Best',best:'Nxb5',pgn:'1. e4 e5 2. Nf3 d6',history:[]};
   try{
    const a1=await call(base,null);
    L.say(!!a1.e&&a1.e.code==='unauthenticated'&&reqs.length===0,'TC-R555aw1 a signed-out call is refused (unauthenticated) and nothing is sent to the model',a1);
    const a2=await call({...base,question:' '}),a2b=await call({...base,fen:'not a position'});
    L.say(!!a2.e&&a2.e.code==='invalid-argument'&&/^Type a question first\.$/.test(a2.e.msg)&&!!a2b.e&&a2b.e.code==='invalid-argument'&&/position/.test(a2b.e.msg)&&reqs.length===0,
      'TC-R555aw2 an empty question and an unreadable position are refused with a sentence the app shows, before anything is sent',{a2,a2b});
    const hist=[1,2,3,4,5,6].map(i=>({q:'q'+i,a:'a'+i}));
    const first=await call({...base,history:hist,question:'x'.repeat(400)});
    const B=reqs[0]&&reqs[0].body,T=B&&B.messages&&B.messages[0].content||'';
    L.say(!!first.r&&reqs.length===1&&reqs[0].o.headers['x-api-key']==='test-key'&&/^https:\/\/api\.anthropic\.com\//.test(reqs[0].url),'TC-R555aw4 the first good question goes to the model once, with the key in its header',{url:reqs[0]&&reqs[0].url});
    const qm=T.match(/<question>([\s\S]*)<\/question>/);
    L.say(!!qm&&qm[1]==='x'.repeat(300)&&T.includes(FEN)&&/11\.Bxb5/.test(T)&&/better move there was: Nxb5/.test(T)&&/graded it Best/.test(T)&&T.includes('1. e4 e5'),
      'TC-R555aw4 the prompt carries the question in its tags (cut to 300), the position, the move and its grade, the better move and the game',{len:qm&&qm[1].length,head:T.slice(0,120)});
    L.say(/Q: q3[\s\S]*Q: q6/.test(T)&&!/Q: q2\b/.test(T)&&(T.match(/^Q: /gm)||[]).length===4,'TC-R555aw4 and only the last four earlier questions and answers of the game ('+((T.match(/^Q: /gm)||[]).length)+')');
    L.say(!!first.r&&first.r.answer==='Because 10.Nxb5 opens the b-file.','TC-R555aw5 the answer is the reply\'s text with the thought part skipped: '+JSON.stringify(first.r&&first.r.answer));
    let n=1,lastOk=null,refused=null;for(let i=0;i<25;i++){const x=await call(base);if(x.r){n++;lastOk=i;}else{refused=x.e;break;}}
    const other=await call(base,'second-account');
    L.say(n===20&&!!refused&&refused.code==='resource-exhausted'&&/^That is enough questions for today\. Ask again tomorrow\.$/.test(refused.msg)&&!!other.r,
      'TC-R555aw3 one account is answered 20 times in a day and the 21st is refused with the limit sentence; another account is still answered ('+n+' answered)',{refused,other:!!other.r});
   }finally{global.fetch=realFetch;}
  }
 }
 if(ONLY.includes('client')){
  // ── CLIENT ────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
  RV.shareAnalysis();
  for(const geo of ['kunal761','se']){
   const b=await L.launch({geo,name:'g991aw-'+geo,store:{ct_pool:'3'}});await b.open();
   L.note(geo+': bundle stamp '+(await b.stamp()));
   const stub=(mode)=>b.page.evaluate((mode)=>{const C=window.CTCloud;window.__askCalls=window.__askCalls||[];
     if(mode==='none'){delete C._askWhy;return;}
     C._askWhy=function(d){window.__askCalls.push(JSON.parse(JSON.stringify(d)));
       if(mode==='unauth'){const e=new Error('unauthenticated');e.code='functions/unauthenticated';return Promise.reject(e);}
       if(mode==='limit'){const e=new Error('That is enough questions for today. Ask again tomorrow.');e.code='functions/resource-exhausted';return Promise.reject(e);}
       return new Promise(r=>setTimeout(()=>r({answer:'Answer '+window.__askCalls.length+': '+d.question.split('').reverse().join('')}),300));};},mode);
   // batch 18 SC7: the sheet opens for somebody who is signed in. The page's own bridge says so (its _emit, as gates/drive/scan.js signs in); its account has said the yes of SC7 (18 or
   // older); gate 571 reads the window an account without it gets
   const signIn=async()=>{await b.page.evaluate(()=>{const C=window.CTCloud;if(C){const l=C.load;C.load=async()=>Object.assign({ctProgress:{}},(l&&await l.call(C).catch(()=>null))||{},{ask18:true});/* with progress in it: an account seen before that has none any more counts as deleted (AC15), and signs him out */}if(C&&C._emit)C._emit({uid:'gate-uid',name:'Gate',email:'gate@example.test',photo:null});});await b.settle(250);};
   const rd=()=>b.page.evaluate(()=>{const q=s=>document.querySelector(s);const R=e=>{if(!e)return null;const r=e.getBoundingClientRect();return {top:Math.round(r.top*10)/10,bottom:Math.round(r.bottom*10)/10,h:Math.round(r.height*10)/10,w:Math.round(r.width*10)/10};};
     return {sheet:R(q('[data-ct="ask-sheet"]')),input:R(q('[data-ct="ask-input"]')),send:R(q('[data-ct="ask-send"]')),open:R(q('[data-ct="rev-ask-open"]')),
       qs:[...document.querySelectorAll('[data-ct="ask-q"]')].map(e=>e.innerText),as:[...document.querySelectorAll('[data-ct="ask-a"]')].map(e=>e.innerText),
       empty:!!q('[data-ct="ask-empty"]'),msg:(q('[data-ct="ask-msg"]')||{}).innerText||'',vh:innerHeight,calls:(window.__askCalls||[]).slice()};});
   // RE-KEYED batch 18 SC4 (jobs/gemini-serves-the-owners-account-only-2026-12-23) for RV64 (jobs/upright-reviews-why-opens-in-the-white-bubble-2026-12-23): it was b.tapCt, the middle
   // of the button's box wherever that is. In the white bubble at 375x761 the button follows the text in the part that scrolls and that middle lies on Previous move, under the bubble's
   // foot. gradeTap scrolls the bubble as a finger does and throws when what is under the press is not the button, so a press on something else is a red, never a pass.
   const openAsk=async(wait)=>{try{await RV.gradeTap(b,'rev-ask-open',wait);}catch(e){L.note(geo+': '+e.message);}};
   let ok=true;try{await RV.states['moves-ply10'](b);await signIn();await RV.gradeSheet(b,true);}catch(e){ok=false;L.note(geo+': reaching ply 10 threw '+e.message);}
   const bd0=await b.board();const r0=await rd();
   L.say(ok&&!!r0.open&&r0.open.h>=44,geo+': TC-R555aw6 the grade sheet at ply 10 carries the Ask why button, '+(r0.open&&r0.open.h)+' tall',r0.open);
   if(!r0.open){L.note(geo+': no Ask why button - the rest of this geometry is NOT RUN');await b.close();continue;}
   await stub('ok');await openAsk(500);const r1=await rd();const bd1=await b.board();
   L.say(!!r1.sheet&&!!r1.input&&r1.empty&&r1.qs.length===0,geo+': TC-R555aw6 it opens the Ask why sheet with its question box and no questions yet',{sheet:r1.sheet,empty:r1.empty});
   L.say(!!r1.sheet&&r1.sheet.top>=0&&r1.sheet.bottom<=r1.vh+0.5&&!!r1.send&&r1.send.h>=44&&r1.input.h>=44,geo+': TC-R555aw6 the sheet is on screen ('+(r1.sheet&&r1.sheet.top)+'..'+(r1.sheet&&r1.sheet.bottom)+' of '+r1.vh+'), the box and the Ask button 44 tall or more',{input:r1.input,send:r1.send});
   L.say(!!bd0&&!!bd1&&bd0.w===bd1.w&&bd0.y===bd1.y,geo+': TC-R555aw6 the board does not move or shrink under the sheet ('+(bd0&&bd0.w)+' at '+(bd0&&bd0.y)+')',{bd0,bd1});
   const ask=async(q)=>{await b.page.fill('[data-ct="ask-input"]',q);await b.tapCt('ask-send',200);for(let i=0;i<30;i++){await b.settle(150);const x=await rd();if(!x.msg&&x.as.length&&x.as[x.as.length-1].includes(q.split('').reverse().join('')))return x;if(x.msg)return x;}return rd();};
   const x1=await ask('Why is Nxb5 good here?');
   const c1=x1.calls[0]||{};
   const want=await b.page.evaluate(()=>{const r=window.__ctReview;return r&&r.plies&&r.plies[9]?r.plies[9].san:null;});
   L.say(x1.calls.length===1&&c1.question==='Why is Nxb5 good here?'&&/^[pnbrqkPNBRQK1-8\/]+ [wb] /.test(c1.fen||'')&&!!want&&(c1.move||'').endsWith(' '+want)&&Array.isArray(c1.history)&&c1.history.length===0&&/e4/.test(c1.pgn||''),
     geo+': TC-R555aw7 the first question is sent with the position, the move on the board ('+c1.move+', ply 10 is '+want+'), the game and no history',{fen:c1.fen,move:c1.move,grade:c1.grade,best:c1.best,hist:c1.history&&c1.history.length});
   const x2=await ask('And what if Black takes back?');const c2=x2.calls[1]||{};
   L.say(x2.calls.length===2&&Array.isArray(c2.history)&&c2.history.length===1&&c2.history[0].q==='Why is Nxb5 good here?'&&/^Answer 1/.test(c2.history[0].a||''),geo+': TC-R555aw7 the second is sent with the first question and its answer as history',c2.history);
   L.say(x2.qs.length===2&&/Why is Nxb5 good here\?/.test(x2.qs[0])&&/what if Black takes back/.test(x2.qs[1])&&/^Answer 1/.test(x2.as[0])&&/^Answer 2/.test(x2.as[1])&&!x2.empty,geo+': TC-R555aw7 both questions and answers are listed in order',{qs:x2.qs,as:x2.as});
   const inp=await b.page.evaluate(()=>(document.querySelector('[data-ct="ask-input"]')||{}).value);
   L.say(inp==='',geo+': TC-R555aw7 the box is empty again after an answer',inp);
   await b.tapCt('ask-close',300);const x3=await rd();await openAsk(400);const x4=await rd();
   L.say(!x3.sheet&&x4.qs.length===2&&x4.as.length===2,geo+': TC-R555aw8 closed and opened again, the sheet lists this game\'s two questions and answers',{closed:!x3.sheet,qs:x4.qs.length});
   await b.page.reload();await b.settle(1200);let ok2=true;try{await RV.states['moves-ply10'](b);await signIn();await RV.gradeSheet(b,true);await openAsk(400);}catch(e){ok2=false;}
   const x5=await rd();
   L.say(ok2&&x5.qs.length===2&&/Why is Nxb5/.test(x5.qs[0]),geo+': TC-R555aw8 after a reload the same game\'s questions are still there ('+x5.qs.length+')',x5.qs);
   // the failures: each shows its words and adds nothing
   const tries=[['unauth','Sign in first to ask a question.'],['none','Ask why is not available yet.'],['limit','That is enough questions for today. Ask again tomorrow.']];
   for(const [m,want] of tries){await stub(m);await b.page.fill('[data-ct="ask-input"]','Is this a fork?');await b.tapCt('ask-send',200);let y=null;for(let i=0;i<20;i++){await b.settle(150);y=await rd();if(y.msg)break;}
     L.say(!!y&&y.msg===want&&y.qs.length===2,geo+': TC-R555aw9 '+m+': the sheet says "'+(y&&y.msg)+'" and lists no new question',{msg:y&&y.msg,want,qs:y&&y.qs.length});}
   L.say(b.errs.length===0,geo+': TC-R555aw6 zero app errors',b.errs.slice(0,3));
   await b.close();
  }
 }
},'348-review-ask-why');
