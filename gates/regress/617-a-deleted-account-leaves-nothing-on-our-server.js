'use strict';
// gates/regress/617-a-deleted-account-leaves-nothing-on-our-server.js - WHEN HE DELETES HIS ACCOUNT, WHAT ONLY OUR SERVER MAY REMOVE GOES TOO, BY ITSELF. TC-AC23a..n, US-R434.
//
// WHY [batch 18 #557 B2, AC23; jobs/what-a-deleted-account-leaves-behind-goes-by-itself-2026-12-24; behind his answer 302 A]: the app removes every document a player may write himself. His daily
// counts (_limits), what the payments wrote about his subscription (customers) and a note that gave him Pro (ownerGrants) he may not, so they stayed. Firebase's tool "Delete User Data" was to do it:
// Google shuts the service it is installed with on 31 March 2027, and the paths written down for it missed five of the eight counts. Now a small function of our own does it, accountLeftovers, and
// the endings of the counts are ONE list that the counters themselves take their names from.
//
// PLAIN NODE, no browser, no network, no live service: functions/index.js runs over a database in memory (gates/drive/server.js). The walk of a whole deletion, with the function there, not deployed
// and slow, and the sentence he reads then, is gate 596's (TC-AC23o to s).
//  fn      (a) DENOMINATOR the file loads and exports the callable, in us-central1; (b) signed out it refuses before it asks the database anything; (c) another player's ID cannot be named, in any
//          field: only the caller's own documents go; (d) every one of them goes: customers with all that lies under it, the note, the eight counts; another player's, and the whole app's counts, stand
//          letter for letter; (e) a second call does no harm; (f) while his progress is still in the account it refuses and removes nothing, so nobody can set his daily limits back; (g) when one
//          removal fails the others are made, and the answer is an error whose log line names no ID.
//  limits  [SS3 of batch 18's final read, B43: one player set his twenty questions back to nothing as often as he liked, and used up the two hundred of everybody] (t) the way he did it, on our own rules: twenty
//          questions, his progress deleted, accountLeftovers, his progress written again - the next question is refused, that day; the next day he has his twenty; (u) the account itself deleted and made again
//          with the same Google sign-in, ten times: twenty questions in all, and the next player's first one is answered; another Google account has its own twenty, one made with Apple too, and neither that
//          number nor our ID stands in the count's name; (v) at night every count older than yesterday goes, of accounts that are gone too, and nothing else is read or touched.
//  counts  (h) each function that counts is called for one player: the counts they write are exactly the eight on the list, and accountLeftovers removes every one; (i) read in the source: every counter
//          takes its document's name from the list, and no ending is written by hand (THE LINE THAT IS RED FOR A NEW COUNTER THAT IS NOT ON THE LIST); (j) a name that is not on the list makes no count.
//  page    (k) index.html asks for this function by its name, where it is deployed, and sends no ID; only a clear yes counts as gone; (l) the two stores that are switched off in the app today, the
//          server's reviews and the notes of the feedback box, are removed by the function before their switch goes on.
//  words   (m) the by-hand list for his sitting names each count and each place the app and the function clear, his games before the document that lists them, the sign-in account last; (n) the deploy
//          command he types is in the two papers, and nothing tells him to install Google's tool any more. (What the pages say is held to the code by gate 518, the forms' answers by gate 522.)
// CT_G617_ONLY=fn,counts,limits,page,words takes some of the parts. CT_ROOT=<a tree> reads another tree's files (a control).
// KNOW ITS LIMIT: the database, the push service and the callable's own frame are stand-ins; that Google's recursiveDelete takes what lies under a document is its documentation, not seen here. That the
// deployed function answers is seen at his sitting (claude/agents/wb-b15/console-steps.md, step 2).
// CONTROL-RECORD: 0f7c8729 2026-12-24 total=14 red=13 scope=env:CT_ROOT=b18-int@a67e4fcc how=AC23 (batch 18, B2), THE TREE BEFORE (functions, page, app and papers of a67e4fcc): no such function, no list, ten counters that write their endings by hand, the papers with Google's tool; only TC-AC23l is green (both switches are off); this tree 14/0
// CONTROL-RECORD: 0f7c8729 2026-12-24 total=14 red=2 scope=env:CT_ROOT=the-tree+617-a-count-is-not-on-the-list.diff how=AC23 (batch 18, B2), the break a-count-is-not-on-the-list: TC-AC23h (a ninth count is written and stays) and TC-AC23i (read in the source) red
// CONTROL-RECORD: 0f7c8729 2026-12-24 total=14 red=1 scope=env:CT_ROOT=the-tree+617-another-player-can-be-named.diff how=AC23 (batch 18, B2), the break another-player-can-be-named: TC-AC23c red (none of the other player's 14 documents is left)
// CONTROL-RECORD: 0f7c8729 2026-12-24 total=14 red=1 scope=env:CT_ROOT=the-tree+617-it-answers-while-the-account-is-in-use.diff how=AC23 (batch 18, B2), the break it-answers-while-the-account-is-in-use: TC-AC23f red
// CONTROL-RECORD: 0f7c8729 2026-12-24 total=14 red=6 scope=env:CT_ROOT=the-tree+617-what-lies-under-the-customer-stays.diff how=AC23 (batch 18, B2), the break what-lies-under-the-customer-stays: TC-AC23c, d, e, f, g and k red (the subscriptions, their invoices, the payments and the checkouts stay)
const L=require('../lib'),S=require('../drive/server'),fs=require('fs'),path=require('path');
const ONLY=(process.env.CT_G617_ONLY||'').split(',').filter(Boolean),on=k=>!ONLY.length||ONLY.includes(k);
const ROOT=process.env.CT_ROOT||path.join(__dirname,'..','..'),FN=path.join(ROOT,'functions'),rd=(f)=>{try{return fs.readFileSync(path.join(ROOT,f),'utf8');}catch(e){return '';}},J=JSON.stringify;
const ME='uG617meAbCdEfGhIjKlMnOpQrSt',HE='uG617heAbCdEfGhIjKlMnOpQrSt',DAY=86400000;
let LO={COUNTS:{}};try{LO=require(path.resolve(FN,'leftovers.js'));}catch(e){}
const KINDS=Object.keys(LO.COUNTS),EIGHT=S.EIGHT,kept=S.kept;
const ALL={'_limits/all_ask':{'relay_2026-12-24':7},'_limits/all_alerts':{'relay_2026-12-24':9}},his=(docs,id)=>Object.keys(docs).filter(p=>p.includes(id)||J(docs[p]).includes(id));
const open=(docs,o)=>S.load(FN,S.memory(docs),o);
const errLine=(x)=>x&&x.e?x.e.code+' "'+x.e.msg+'"':J(x&&x.r);

L.run(async()=>{
  // ════════ the function ════════
  if(on('fn')){const T='fn ',p0=open({}),X=p0.ex.accountLeftovers;
    L.say(!p0.err&&!!X&&X.kind==='call'&&X.opts.region==='us-central1'&&X.opts.timeoutSeconds>=10,T+'TC-AC23a DENOMINATOR functions/index.js loads'+(p0.err?' (NO: '+p0.err.message+')':'')+' and exports accountLeftovers, a callable in '+((X&&X.opts)||{}).region,X&&X.opts);
    {const docs=Object.assign({},kept(ME),kept(HE),ALL),was=J(docs),f=open(docs),r=await f.call('accountLeftovers',null,{uid:ME});
      L.say(!!r.e&&r.e.code==='unauthenticated'&&r.e.kind===true&&f.asked.length===0&&J(docs)===was,T+'TC-AC23b signed out it refuses ('+errLine(r)+') before it asks the database anything ('+f.asked.length+' asked), and nothing is gone',{r,asked:f.asked});}
    {const bad=[],NAMES=['uid','id','user','userId','owner','path','customer','of'];
      for(const k of NAMES){const docs=Object.assign({},kept(ME),kept(HE),ALL),he=J(kept(HE)),f=open(docs),r=await f.call('accountLeftovers',ME,{[k]:HE,data:{uid:HE}});const left=his(docs,HE);if(!(r.r&&r.r.ok&&his(docs,ME).length===0&&J(Object.fromEntries(left.map(p=>[p,docs[p]])))===he&&!f.asked.some(a=>a.includes(HE))))bad.push(k+': '+errLine(r)+', of the other player '+left.length+' of '+Object.keys(kept(HE)).length+' left');}
      const g=open(Object.assign({},kept(HE),ALL)),r2=await g.call('accountLeftovers',ME,HE);
      L.say(bad.length===0&&!!r2.r&&his(g.db.docs,HE).length===Object.keys(kept(HE)).length,T+'TC-AC23c another player cannot be named: with his ID in '+NAMES.length+' fields of the request, or as the whole request, only the caller\'s own documents go ('+(bad.join('; ')||'each time')+')',bad);}
    {const docs=Object.assign({},kept(ME),kept(HE),ALL),rest=J(Object.assign({},kept(HE),ALL)),n=his(docs,ME).length,f=open(docs),r=await f.call('accountLeftovers',ME,{}),left=his(docs,ME);
      L.say(n===14&&!!r.r&&r.r.ok===true&&left.length===0&&J(docs)===rest,T+'TC-AC23d of the '+n+' documents under his ID none is left ('+(left.join(' ')||'none')+'): customers with its subscriptions, their invoices, payments and checkouts, the note that gave him Pro, eight counts; the other player\'s and the whole app\'s counts stand letter for letter',{r,left});
      const r2=await f.call('accountLeftovers',ME,{}),same=J(docs)===rest,g=open(Object.assign({},ALL)),r3=await g.call('accountLeftovers',ME,{});
      L.say(!!r2.r&&r2.r.ok===true&&same&&!!r3.r&&r3.r.ok===true,T+'TC-AC23e a second call does no harm ('+errLine(r2)+', '+(same?'nothing else touched':'SOMETHING ELSE IS GONE')+'), nor one for an account that never had any of it ('+errLine(r3)+')',{r2,r3});}
    {const docs=Object.assign({['users/'+ME]:{theme:1}},kept(ME),kept(HE)),was=J(docs),f=open(docs),r=await f.call('accountLeftovers',ME,{}),stood=J(docs)===was;delete docs['users/'+ME];const r2=await f.call('accountLeftovers',ME,{});
      L.say(!!r.e&&r.e.code==='failed-precondition'&&stood&&!f.asked.slice(0,1).some(a=>/^(tree|delete)/.test(a))&&!!r2.r&&his(docs,ME).length===0,T+'TC-AC23f while his progress is still in the account it refuses ('+errLine(r)+') and removes nothing, so nobody can set his own daily limits back to nothing; once it is gone it answers ('+errLine(r2)+')',{r,r2,stood});}
    {const out=[];for(const [w,re] of [['the customer',/^tree customers/],['the first count',new RegExp('^delete _limits/'+ME+'$')],['the last count',/_review_deepest$/]]){const docs=Object.assign({},kept(ME)),f=open(docs,{fail:(what,p)=>re.test(what+' '+p)?{code:14}:null}),r=await f.call('accountLeftovers',ME,{}),left=his(docs,ME);
        out.push({w,code:r.e&&r.e.code,left:left.length,ok:!!r.e&&r.e.code==='internal'&&left.length===(w==='the customer'?5:1)&&f.logs.some(l=>l[0]==='error')&&!J(f.logs).includes(ME)&&!J(r.e).includes(ME)});}
      L.say(out.every(x=>x.ok),T+'TC-AC23g when one removal fails the others are made all the same and the answer is an error, and neither it nor our log names his ID ('+out.map(x=>x.w+': '+x.code+', '+x.left+' left').join('; ')+')',out);}}

  // ════════ the counts ════════
  if(on('counts')){const T='counts ',EVE=Date.parse('2026-12-25T00:30:00Z'),OFF=-300;   // half past seven in the evening five hours west of UTC
    const docs={['users/'+ME]:{dev:true,ask18:true,ctProgress:{ct_daily:J({date:'2026-12-23',streak:12})}},['pushTokens/'+ME]:{tokens:['TOK-ME'],ask:['TOK-ME'],streak:['TOK-ME'],off:OFF},['pushTokens/'+HE]:{tokens:['TOK-HE'],ask:['TOK-HE']},['ownerGrants/'+ME]:{pro:true}};
    const web=async(url,o)=>/api\.github\.com/.test(url)?((o.method==='PUT')?{ok:true,status:200,json:async()=>({}),text:async()=>''}:{ok:false,status:404,json:async()=>({}),text:async()=>''})
      :/anthropic/.test(url)?{ok:true,status:200,text:async()=>'',json:async()=>({type:'message',stop_reason:'end_turn',content:[{type:'text',text:'Because it wins a pawn.'}]})}
      :{ok:true,status:200,text:async()=>'',json:async()=>({candidates:[{content:{parts:[{text:J({confident:false,fen:'',orientation:'unknown',reason:'blur'})}]}}]})};
    const f=open(docs,{fetch:web,value:{INBOX_REPO:'somebody/inbox',ALERTS:'on',SERVER_REVIEW:'on'}}),ran=[];const ran1=async(n,p)=>{let r;try{r=await p();}catch(e){r={e:{code:e&&e.code,msg:e&&e.message}};}ran.push([n,r&&r.e?errLine(r):'ran']);};
    const res={status(c){this.code=c;return this;},json(x){this.said=x;return this;}},was=Date.now;const written=(d)=>({exists:true,data:()=>d}),not={exists:false,data:()=>undefined};
    await f.run(async()=>{
      await ran1('feedbackRelay',()=>f.ex.feedbackRelay({method:'POST',get:(h)=>/^authorization$/i.test(h)?'Bearer '+ME:'10',body:{kind:'feedback',note:'hello'}},res));
      await ran1('scanBoard',()=>f.ex.scanBoard.fn({auth:{uid:ME},data:{image:'QUJD'}}));
      await ran1('askWhy',()=>f.ex.askWhy.fn({auth:{uid:ME},data:{question:'Why was this good?',fen:'r3kb1r/p2nqppp/5n2/1B2p1B1/4P3/1Q6/PPP2PPP/2KR3R b kq - 1 11',move:'11.Bxb5',grade:'Best',best:'Nxb5',pgn:'1. e4 e5 2. Nf3 d6',history:[]}}));
      await ran1('alertRequest, his own',()=>f.ex.alertRequest.fn({params:{id:'r1'},data:{before:not,after:written({from:ME,to:HE,fromName:'Me',status:'pending'})}}));
      await ran1('alertRequest, to him',()=>f.ex.alertRequest.fn({params:{id:'r2'},data:{before:not,after:written({from:HE,to:ME,fromName:'He',status:'pending'})}}));
      Date.now=()=>EVE+20000;try{await ran1('alertStreak',()=>f.ex.alertStreak.fn({scheduleTime:new Date(EVE).toISOString()}));}finally{Date.now=was;}
      await ran1('reviewQueue at Deepest',()=>f.ex.reviewQueue.fn({auth:{uid:ME},data:{pgn:'[White "A"]\n[Black "B"]\n\n1. e4 e5 2. Nf3 Nc6 *',lv:3}}));});
    const of=(id)=>Object.keys(docs).filter(p=>p.startsWith('_limits/'+id)).map(p=>p.slice(('_limits/'+id).length)).sort(),mine=of(ME),want=EIGHT.slice().sort(),list=Object.values(LO.COUNTS).slice().sort(),other=of(HE);
    /* RE-KEYED by SS3 (B43): what was counted today stays when he deletes his account, or he could begin the day anew; two nights later it is gone */
    delete docs['users/'+ME];const r=await f.call('accountLeftovers',ME,{}),today=of(ME);const n0=Date.now;Date.now=()=>n0()+2*DAY;try{await f.run(()=>f.ex.nightly.fn({}));}catch(e){ran.push(['nightly','threw '+(e&&e.message)]);}finally{Date.now=n0;}const after=of(ME);
    L.say(res.code===200&&ran.every(x=>x[1]==='ran')&&J(mine)===J(want)&&J(list)===J(want)&&!!r.r&&today.length>=7&&after.length===0&&other.length>=2,
      T+'TC-AC23h six functions, each called for one player, write '+mine.length+' counts under his ID ('+mine.map(x=>x||'no ending').join(' ')+'), the same as on the list; when he deletes his account those of that day stand until the night ('+today.length+'), and two nights later none is left ('+(after.join(' ')||'none left')+')',{ran,said:res.said,mine,list,after,r});
    // every counter by its text: what stands where the name of a count belongs
    const bare=(s)=>s.replace(/\/\*[\s\S]*?\*\//g,'').replace(/(^|[^:"'`\\])\/\/[^\n]*/g,'$1'),files=fs.readdirSync(FN).filter(x=>/\.js$/.test(x)&&!/\.gen\.js$/.test(x)).map(x=>['functions/'+x,bare(rd('functions/'+x))]).concat([['telemetry/logReport.js',bare(rd('telemetry/logReport.js'))]]);
    const arg=(s,i)=>{let d=0,q='',o='';for(;i<s.length;i++){const c=s[i];if(q){if(c===q&&s[i-1]!=='\\')q='';}else if(/["'`]/.test(c))q=c;else if(/[([{]/.test(c))d++;else if(/[)\]}]/.test(c)){if(!d)break;d--;}else if(c===','&&!d)break;o+=c;}return o.trim();};
    const fine=(a)=>{const m=/^countOf\("([a-z]+)", (?:[A-Za-z.]+|personOf\([A-Za-z.]+\))\)$/.exec(a);return m?KINDS.includes(m[1]):/^"all_[a-z]+"$/.test(a);},isName=(a)=>/^(key|uid|id)$/.test(a);/* RE-KEYED by SS3 (B43): Ask why counts the person (personOf); id: a count's whole name, handed to removePast by leftovers.js */const calls=[],bad=[];
    for(const [n,s] of files){for(const re of [/\bunderLimit\(/g,/\bonce\(/g,/collection\("_limits"\)\.doc\(/g]){let m;while((m=re.exec(s))){const a=arg(s,re.lastIndex),passes=isName(a);if(!passes)calls.push(a);if(!passes&&!fine(a))bad.push(n+': '+a);}}
      let m;const by=/\+\s*(["'`])_[a-z]/g;while((m=by.exec(s)))bad.push(n+' writes an ending by hand: '+s.slice(Math.max(0,m.index-24),m.index+24).replace(/\s+/g,' '));
      const named=(s.match(/_limits/g)||[]).length,known=(s.match(/collection\("_limits"\)\.(?:doc\(|where\("day", "<", )/g)||[]).length;if(n!=='functions/leftovers.js'&&named!==known)bad.push(n+' reaches _limits by another road ('+(named-known)+')');}
    L.say(calls.length>=9&&KINDS.length>=8&&bad.length===0,T+'TC-AC23i read in the source: each of the '+calls.length+' counters takes its name from the one list in functions/leftovers.js, or is the whole app\'s; none writes an ending of its own (not so: '+(bad.join('; ')||'none')+')',{calls,bad});
    const thrown=['photos','','toString','__proto__'].map(k=>{try{return LO.countOf(k,ME);}catch(e){return null;}});let ok=null;try{ok=LO.countOf('scan',ME);}catch(e){}
    L.say(thrown.every(x=>x===null)&&ok===ME+'_scan',T+'TC-AC23j a name that is not on the list makes no count: the counter stops there ('+thrown.map(x=>x===null?'stops':x).join(', ')+')',{thrown,ok});}

  // ════════ nobody begins a day's limits anew (SS3) ════════
  if(on('limits')){const T='limits ',RU=require('../drive/rules').load(rd('firestore.rules')),Q={question:'Why was this good?',fen:'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',pgn:'1. e4 e5',history:[]};let sent=0;
    const web=async()=>{sent++;return {ok:true,status:200,text:async()=>'',json:async()=>({type:'message',stop_reason:'end_turn',content:[{type:'text',text:'Because it wins a pawn.'}],usage:{input_tokens:600,output_tokens:400}})};},who=(uid,g,by)=>({uid,token:g?{firebase:{identities:{[by||'google.com']:[g]}}}:{}});
    const ask=(f,a)=>f.run(async()=>{try{return (await f.ex.askWhy.fn({auth:a,data:Q})).answer?'answered':'?';}catch(e){return e.code+' "'+e.message+'"';}}),many=async(f,a,k)=>{let n=0,no='';for(let i=0;i<k;i++){const r=await ask(f,a);if(r==='answered')n++;else no=r;}return {n,no};},MINE=/^resource-exhausted "That is enough questions for today/;
    {const docs={['users/'+ME]:{ask18:true,updatedAt:1}},f=open(docs,{fetch:web}),me=who(ME,'10987654321'),may=(op,next)=>RU.ask({op,path:'users/'+ME,uid:ME,cur:docs['users/'+ME]||null,next:next||null,docs:new Map(Object.entries(docs)),now:Date.now()}).ok,a=await many(f,me,22),out=[];
      for(const auth of [me]){const was=docs['users/'+ME],d=may('delete');delete docs['users/'+ME];const l=await f.run(()=>f.ex.accountLeftovers.fn({auth,data:{}})).then(x=>x.ok===true,()=>false),c=may('create',was);docs['users/'+ME]=was;out.push({d,l,c,then:(await many(f,auth,3))});}
      const n0=Date.now;let next=null,past=null;const his=()=>Object.keys(docs).filter(p=>/^_limits\/p-/.test(p)).length;try{Date.now=()=>n0()+DAY;next=await many(f,me,22);const day1=his();delete docs['users/'+ME];Date.now=()=>n0()+2*DAY;await f.run(()=>f.ex.accountLeftovers.fn({auth:me,data:{}}));past=[day1,his()];}finally{Date.now=n0;}
      L.say(a.n===20&&MINE.test(a.no)&&out.every(x=>x.d&&x.l&&x.c)&&out[0].then.n===0&&MINE.test(out[0].then.no)&&next.n===20&&J(past)==='[1,0]',T+'TC-AC23t he asks his twenty ('+a.n+'), deletes what he has here, has the server clear up, and writes it again, all of which he may: the next question is refused ('+(out[0].then.no||out[0].then.n+' MORE ANSWERED')+'); the day after he has his twenty ('+next.n+'), and a day later his count goes with the account at once ('+J(past)+')',{a,out,next,past});
      const g=open({['users/'+ME]:{ask18:true}},{fetch:web}),b=await many(g,who(ME),22);delete g.db.docs['users/'+ME];await g.call('accountLeftovers',ME,{});g.db.docs['users/'+ME]={ask18:true};const b2=await many(g,who(ME),3);
      L.say(b.n===20&&b2.n===0&&MINE.test(b2.no),T+'TC-AC23t the same where nothing but our own ID is known of him ('+b.n+' answered, then '+(b2.no||b2.n+' MORE')+')',{b,b2});}
    {const docs={['users/'+HE]:{ask18:true}},f=open(docs,{fetch:web});sent=0;let n=0,no='';for(let i=0;i<11;i++){const uid='uMadeAgain'+i+'AbCdEfGhIjKlMnOpQr';docs['users/'+uid]={ask18:true};const r=await many(f,who(uid,'10987654321'),21);n+=r.n;no=r.no||no;delete docs['users/'+uid];await f.call('accountLeftovers',uid,{});}
      const he=await ask(f,who(HE,'222')),ap=await many(f,who('uApple'+ME,'000123.abc','apple.com'),1);docs['users/uApple'+ME]={ask18:true};const ap2=await many(f,who('uApple'+ME,'000123.abc','apple.com'),21),names=Object.keys(docs).filter(p=>/^_limits\//.test(p)&&!/all_/.test(p));
      L.say(n===20&&MINE.test(no)&&he==='answered'&&ap.n===0/* no yes yet */&&ap2.n===20&&names.length===3&&names.every(p=>/^_limits\/p-[0-9a-f]{40}_ask$/.test(p))&&!J(docs).includes('10987654321')&&!J(docs).includes('000123'),
        T+'TC-AC23u an account deleted and made again with the same Google sign-in, eleven times over, has twenty questions a day in all ('+n+', then '+no+'), and the next player\'s first question is answered ('+he+'); an account made with Apple has its own twenty ('+ap2.n+'); the count\'s name holds neither that sign-in\'s number nor our ID ('+names[0]+')',{n,no,he,ap2,names});}
    {const d0=(k)=>new Date(Date.now()-k*DAY).toISOString().slice(0,10),docs={'users/u1':{day:d0(9),x:1},'_limits/a_ask':{day:d0(0),n:3},'_limits/b_ask':{day:d0(1),n:3},'_limits/c_ask':{day:d0(2),n:20},'_limits/all_ask':{day:d0(5),n:200},'_limits/d_streak':{day:d0(3)},'_limits/e_streak':{day:d0(-1)},'_limits/f_scan':{['relay_'+d0(9)]:4}},f=open(docs);for(let i=0;i<230;i++)docs['_limits/old'+i+'_ask']={day:d0(30),n:1};let e0='';try{await f.run(()=>f.ex.nightly.fn({}));}catch(e){e0=String(e&&e.message);}
      const left=Object.keys(docs).sort().join(' '),other=f.asked.filter(a=>!/ (nearby|_limits)(\/| |$)/.test(a)),X=f.ex.nightly;
      L.say(!e0&&!!X&&X.kind==='clock'&&left==='_limits/a_ask _limits/b_ask _limits/e_streak _limits/f_scan users/u1'&&!other.length,T+'TC-AC23v once a day ('+((X&&X.opts)||{}).schedule+') every count older than yesterday goes, 233 here, those of accounts that are gone and the whole app\'s too; today\'s and yesterday\'s stay, and one of the old kind with no day in it (it goes with its account); nothing else is read or touched (left: '+left+(e0?'; '+e0:'')+')',{left,other,e0});}}

  // ════════ the page ════════
  if(on('page')){const T='page ',html=rd('index.html'),line=(/\n[ \t]*(C\._leftovers=async function\(\)\{[^\n]*)\n/.exec(html)||[])[1]||'',f=open(Object.assign({},kept(ME)));
    const door=(answer)=>{const said=[];const C={};if(line)new Function('C','app','getFunctions','httpsCallable',line)(C,'APP',(a,region)=>{said.push(['functions of',a,region||'us-central1']);return 'FNS';},(fns,name,opt)=>async(d)=>{said.push(['asked',name,opt,d]);return answer(name,d);});return {C,said};};
    const a=door(async(name)=>{const x=await f.call(name,ME,{});if(x.e)throw new Error(x.e.code);return {data:x.r};}),r=line?await a.C._leftovers():null,q=a.said.find(x=>x[0]==='asked')||[],g=a.said.find(x=>x[0]==='functions of')||[];
    const others=[];if(line)for(const v of [{data:{ok:false}},{data:{}},{data:null},null,{data:{ok:'yes'}}])others.push(await door(async()=>v).C._leftovers());
    L.say(!!line&&r===true&&his(f.db.docs,ME).length===0&&!!f.ex[q[1]]&&g[2]===f.ex[q[1]].opts.region&&J(q[3])==='{}'&&(q[2]||{}).timeout<=10000&&others.length===5&&others.every(x=>x===false),
      T+'TC-AC23k index.html asks for '+(q[1]||'nothing')+' in '+(g[2]||'-')+', where it is deployed, sends no ID ('+J(q[3])+') and gives up after '+(((q[2]||{}).timeout||0)/1000)+' seconds; its yes is taken ('+r+'), and nothing less than a yes ('+others.join(' ')+')',{r,q,g,others});
    const app=rd('chess.jsx'),sw=(re)=>(re.exec(app)||[])[1],OFF=[['the server\'s reviews','reviewJobs',sw(/const SRV_REVIEW_DEFAULT\s*=\s*(true|false)/)],['the notes of the feedback box','feedback',sw(/const FB_CLOUD_SEND\s*=\s*(true|false)/)]],lo=rd('functions/leftovers.js').replace(/\/\/[^\n]*/g,'');
    const owed=OFF.filter(([,c,v])=>v!=='false'&&!new RegExp('["\']'+c+'["\']').test(lo));
    L.say(OFF.every(x=>x[2]!==undefined)&&owed.length===0,T+'TC-AC23l '+OFF.map(x=>x[0]+' ('+x[1]+') '+(x[2]==='false'?'are switched off in the app':'are on')).join(', ')+': before one is switched on, functions/leftovers.js removes it too (owed: '+(owed.map(x=>x[1]).join(' ')||'none')+')',OFF);}

  // ════════ the words ════════
  if(on('words')){const T='words ',steps=rd('claude/agents/wb-b15/console-steps.md'),readme=rd('functions/README.md'),html=rd('index.html'),CMD='firebase deploy --only functions:accountLeftovers';
    const i=html.indexOf('C._deleteAccount = async function(){'),body=html.slice(i,html.indexOf('\n      onAuthStateChanged(',i)),hand=(steps.split(/\n## /).slice(1).find(x=>/by hand/i.test(x.split('\n')[0]))||'');
    const places=[...new Set((body.match(/(?:doc|collection)\(db,\s*'[A-Za-z_]+'/g)||[]).map(x=>x.split("'")[1]).concat(['customers','ownerGrants','_limits']))],lost=places.filter(c=>!new RegExp('`'+c+'`').test(hand)),counts=EIGHT.filter(e=>!hand.includes('`UID'+e+'`'));
    const at=(re)=>{const m=re.exec(hand);return m?m.index:-1;},codes=at(/\n\d+\. [^\n]*`users`[^\n]*`games`/),games=at(/\n\d+\. For each code, `games`/),users=at(/\n\d+\. `users`[^\n]*: delete it now/),last=at(/\n\d+\. [^\n]*Authentication[^\n]*[Dd]elete account/),nums=(hand.match(/\n(\d+)\. /g)||[]).length;
    L.say(i>0&&places.length>=13&&!!hand&&lost.length===0&&counts.length===0&&codes>0&&games>codes&&users>games&&last>users&&nums<=10,T+'TC-AC23m the list of what to remove by hand ('+nums+' lines) names each of the '+places.length+' places the app and the function clear (missing: '+(lost.join(' ')||'none')+') and each of the 8 counts (missing: '+(counts.map(x=>'UID'+x).join(' ')||'none')+'); his games come before the document that lists them, the sign-in account last',{places,lost,counts,codes,games,users,last});
    const papers=[['claude/agents/wb-b15/console-steps.md',steps],['functions/README.md',readme]],no=papers.filter(([,t])=>!t.includes(CMD)).map(x=>x[0]),old=[['claude/agents/wb-b15/console-steps.md',steps],['store/forms/answers.json',rd('store/forms/answers.json')],['store/pages/asks.json',rd('store/pages/asks.json')]].filter(([,t])=>/_limits\/\{UID\}|ten clicks|search "Delete User Data"/.test(t)).map(x=>x[0]);
    L.say(no.length===0&&!!open({}).ex.accountLeftovers&&old.length===0,T+'TC-AC23n the command he types, '+CMD+', stands in both papers (not in: '+(no.join(', ')||'none')+') and names a function there is; no paper sends him to install Google\'s tool any more ('+(old.join(', ')||'none')+')',{no,old});}
},'617-a-deleted-account-leaves-nothing-on-our-server');
