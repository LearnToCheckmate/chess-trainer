'use strict';
// gates/regress/624-your-week-on-one-page.js - ONE PAGE THAT SAYS HOW THE WEEK WENT AND CLAIMS NOTHING THE NUMBERS DO NOT CARRY. TC-HM25a..z, US-R440.
//
// WHY [#557 HM25, batch 18 B38; jobs/your-week-on-one-page-2026-12-24; the picture on question 326, his yes of 5:11pm ET on 24 Dec 2026: as drawn]: Review tells about one game and Trouble spots about all of
// them; nothing told him whether it gets better. The line Your progress on Review opens a page with the last whole week, Monday to Sunday by the phone's clock, beside the week before it: his games, one thing
// that got better, one thing that is still there with the button of its training, what he practiced and what comes back. The totals and the badges that line opened before stand under it.
//
// THE RISK IS THE WORDS, so most of this gate reads them against numbers of its own: a made-up player whose games were won, thrown away, drawn and lost too fast on purpose (gates/drive/week-games.js), and
// thousands of made-up weeks whose facts are written down first. What a line expects is counted from those facts by this file, never by the function under test.
//
// IN NODE (chess.jsx as it stands in this tree, or CT_SRC; the md5 is printed):
//   TC-HM25a DENOMINATOR the made-up player's two weeks hold what the tables say, and the page finds the picture's numbers: 25 games, 12 won; three pawns ahead in 15 and won 12, the week before 7 of 12.
//   TC-HM25b which week: from Monday 00:00 to Sunday 23:59 of the week after it; over New Year; every week of two years in six zones, those with a change to summer time and back among them (which weeks those are is read from
//            this machine's own time zone data, never named here: countries change their rules, and the data of 2026f keep Cuba on summer time from March 2026 to November 2027); the first and the last second of a week.
//   TC-HM25c a phone that travels: the same game belongs to Sunday in New York and to Monday in London; a game played over midnight belongs to the day it ended; one without a date to no week.
//   TC-HM25d somebody who has nothing from before this Monday sees the days so far, and the page says so; on a Monday, on a Sunday, with no game at all.
//   TC-HM25e no game, one, four, five and forty in a week: what the page says of each, and that neither card stands with fewer than five in either week.
//   TC-HM25f 3000 made-up weeks: the first card's numbers are the facts'; a card "Better" names a thing whose share went up by ten in a hundred and more than a game, with five games behind it in both weeks,
//            and no other went up more; its sentence holds both weeks' own counts, read out of its words.
//   TC-HM25g the same weeks: the other card is what cost most games, never the one that got better; it says "Still there" only where the week before had it too; where nothing went wrong no such card stands.
//   TC-HM25h the same weeks: (must not) no other sentence speaks of a change, no word is unkind, no count of one is written as many, and nothing reads undefined.
//   TC-HM25i while a game of either week is still to be read no count stands, only how many are left.
//   TC-HM25j where the phone does not hold the whole week before, nothing is compared and the page says why.
//   TC-HM25k what he practiced: kept by day, a lesson and a drill once a day, five weeks of it; a week that began before the counting says from which day; a bad store is no trouble; two addresses are put together.
//   TC-HM25l what comes back: the earliest first, today, by its day of the week, and nothing from after this Sunday.
//   TC-HM25m the line on Review is ready from Monday until he has opened the page, and again the next Monday; not for a week with nothing in it, nor in his first week.
//   TC-HM25n the runner prints the page's words for the weeks of a file of games (his forty of the test store, from their stored reviews); this gate prints no number of theirs.
// IN A BROWSER, the made-up player, the page opened by the line on Review:
//   TC-HM25p the full week at every size: the words, the bar, the two cards, the seven days, the totals and the badges, in this order; nothing cut, nothing under 12 points, every tap 44 or more, no scroll sideways.
//   TC-HM25q a week with too few games, a phone with no games and a first week: what stands in the cards' place; and the two headings the full week does not have.
//   TC-HM25r games not read yet: the engine on the phone reads them, the page says how many are read, and then the two cards stand; what stands under them moves by 60 points at the most. The engine's answers
//            wait once three of the ten games are read, until the page has been looked at: a fast machine reads all ten between two looks.
//   TC-HM25s the button opens the training by its own name, for each of the things that can be still there, and its way back is this page.
//   TC-HM25t the line on Review says that the week is ready, opens the page, and says his totals again after it; the line keeps its height. A week later it is ready once more.
//   TC-HM25u what he does by hand is on the page: a puzzle, a lesson and a drill of today, and nothing of it leaves the phone when he is signed in.
//   TC-HM25v Back, the browser's Back and the tab lead where they do from Trouble spots; the badges open and come back.
//   TC-HM25w from this page to Trouble spots, to a spot's games move by move (DR22) and to those games in Review's list, and back the same way, by the arrows and by the browser's Back.
//   TC-HM25z zero app errors.
// SIZES: kunal761 (375x761), se (320x568), w375h667, w667h375 with his side insets, w820h1180; q to w at his phone, q and w at 320x568 too. CT_G624_GEOS narrows the sizes, CT_G624_PARTS the parts: node (a to m, a second), run (n, ten seconds: the engine is asked about 160 positions), p, q, r, s, t, u, v, w.
// THE ENGINE BRANCH: every launch passes ct_pool. Only part r asks the app's own analysis engine, over short games.
// KNOW ITS LIMIT: his own games are read by the orchestrator, with the runner.
// CONTROLS: gates/pairs/jobs/your-week-on-one-page-2026-12-24.json.
// CONTROL-RECORD: 970b551a 2026-12-25 total=27 red=16 scope=env:CT_G624_PARTS=node,trial:src-0e4ee7d6f782 how=#557 HM25 (batch 18, B38), break the-week-begins-on-sunday: the week goes from Sunday to Saturday - red: TC-HM25a, b, c, d, f, g, h, k, l, m; the real code (src fb56c4dbaa6b) has none
// CONTROL-RECORD: 970b551a 2026-12-25 total=27 red=1 scope=env:CT_G624_PARTS=node,trial:src-ad35c91ea89c how=#557 HM25 (batch 18, B38), break two-games-are-enough-for-better: the page says Better of a thing with one or two games behind it - red: TC-HM25f; the real code (src fb56c4dbaa6b) has none
// CONTROL-RECORD: 970b551a 2026-12-25 total=27 red=2 scope=env:CT_G624_PARTS=node,trial:src-b5c554bda0d4 how=#557 HM25 (batch 18, B38), break still-there-though-it-was-not: the page says Still there of a thing the week before did not have - red: TC-HM25f, g; the real code (src fb56c4dbaa6b) has none
// CONTROL-RECORD: 970b551a 2026-12-25 total=27 red=1 scope=env:CT_G624_PARTS=node,trial:src-ed8b82370b6e how=#557 HM25 (batch 18, B38), break the-numbers-stand-while-games-are-read: the cards stand while games of the two weeks are still to be read - red: TC-HM25i; the real code (src fb56c4dbaa6b) has none
// CONTROL-RECORD: d31c711a 2026-12-25 total=21 red=4 scope=env:CT_G624_PARTS=s CT_G624_GEOS=kunal761,trial:8f98d4a2e271 how=#557 HM25 (batch 18, B38), break a-training-leads-back-elsewhere: a training opened from the page says that its Back leads to Trouble spots, where he never was - red: TC-HM25s, four of the five buttons; the real code (bundle cdff8d6ca119) has none
// CONTROL-RECORD: d31c711a 2026-12-25 total=4 red=2 scope=env:CT_G624_PARTS=t CT_G624_GEOS=kunal761,trial:dc5782c6ce25 how=#557 HM25 (batch 18, B38), break the-line-stays-ready: the line on Review goes on saying that the week is ready after he has opened it - red: TC-HM25t; the real code (bundle cdff8d6ca119) has none
process.env.TZ='America/New_York';   // before anything reads a date: this process and the browser it starts
const fs=require('fs'),path=require('path'),cp=require('child_process');
const L=require('../lib'),E=require('../engine-extract.js'),WK=require('../drive/week-games.js');
const ROOT=path.join(__dirname,'..','..'),J=JSON.stringify,A=WK.ADAY,DAYMS=864e5;
const PARTS=(process.env.CT_G624_PARTS||'node,run,p,q,r,s,t,u,v,w').split(','),on=(k)=>PARTS.includes(k);
const GEOS=(process.env.CT_G624_GEOS||'kunal761,se,w375h667,w667h375,w820h1180').split(',').filter(Boolean);
console.log('624: MEASURING '+E.SRC_PATH+' md5 '+E.SOURCE_MD5);
const NOW=A(2026,11,2,9);   // Monday 2 November 2026, nine in the morning: the last whole week is the picture's, 26 October to 1 November
const TUE=A(2026,11,3,9);
const each=(ks,at)=>ks.map((k,i)=>({kind:k,at:at+i*3600000}));
// the picture's two weeks: 25 games, 12 won and 13 lost, three pawns ahead in 15, and in 13 a move that let something through; before it 20, 7 won, three pawns ahead in 12, and 11 such games
const FULL=[{kind:'won',at:A(2026,10,26,10),n:9},{kind:'up',at:A(2026,10,27,10),n:3},{kind:'slip',at:A(2026,10,28,9),n:3},...each(['legal','englund','scholar','fool','caro'],A(2026,10,29,9)),...each(['piece','pieceB','mate','three','two'],A(2026,10,31,9)),
  {kind:'won',at:A(2026,10,19,10),n:4},{kind:'up',at:A(2026,10,20,10),n:3},{kind:'slip',at:A(2026,10,21,9),n:5},...each(['legal','englund','scholar'],A(2026,10,22,9)),...each(['piece','mate','fork','pin','two'],A(2026,10,24,9)),
  {kind:'g6',at:A(2026,9,20,9),n:6},{kind:'quiet',at:A(2026,9,18,9),n:3}];
const DAYS={from:'2026-10-01',d:{'2026-10-26':{p:9,l:['Italian Game'],t:['drill:mistake']},'2026-10-27':{p:6,l:[],t:[]},'2026-10-29':{p:8,l:[],t:['drill:mistake','look:3']},'2026-10-31':{p:3,l:['Colle System'],t:[]},'2026-11-01':{p:5,l:[],t:['drill:great']}}};
const SHOWN={date:'Monday 26 October to Sunday 1 November',games:'25 games',ended:'12 won, 13 lost',before:'The week before: 20 games, 7 won, 13 lost.',better:'Better: wins you kept',betterSay:'You were three pawns ahead in 15 games and won 12 of them. The week before it was 7 of 12.',
  still:'Still there: moves that let something through',stillSay:'In 13 games a move let the other side win something at once. The week before in 11.',did:'5 days. 31 puzzles, 2 lessons, 4 drills.'};
const may=(P)=>{const by=new Map(P.games.map(g=>[(g.src||'cc')+':'+g.date+':'+g.white+':'+g.black,g.pgn]));return (r)=>E.clkMay(by.get(r.k));};
const page=(P,o)=>E.weekPage(Object.assign({now:NOW,had:true,any:true,rows:P.rows,cut:0,days:DAYS,back:[],R:{w:P.W,t:P.X,l:P.V,may:may(P),spots:[]}},o||{}));
const ymd=(t)=>{const d=new Date(t);return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()+' '+d.getHours()+':'+d.getMinutes();};

/* ---- made-up weeks: the facts first (of each game: its result, whether he was three pawns ahead, whether it came to a level ending, whether the move that cost most was made too fast, whether a move of his let the
   other side win something, which trouble spot it belongs to), then what the app keeps of such a game ---- */
const SPOTS=[{id:'w|reply|Colle System|e6',name:'Colle against e6'},{id:'b|reply|Englund Gambit|dxe5',name:'Englund Gambit: takes e5'}];
function made(seed){let s=seed*7919+17;const r=()=>{s=(s*1103515245+12345)&0x7fffffff;return s/0x7fffffff;},F=[],size=()=>[0,1,2,3,4,5,5,6,7,8,10,12,14,20,25,40][Math.floor(r()*16)],q=()=>({win:.2+.6*r(),three:.1+.6*r(),keep:.2+.8*r(),level:.1+.5*r(),hold:.2+.8*r(),fast:r(),let:.8*r(),spot:.5*r()});
  for(const [from,n,z] of [[A(2026,10,19),size(),q()],[A(2026,10,26),size(),q()]])for(let i=0;i<n;i++){const three=r()<z.three,level=r()<z.level,res=three?(r()<z.keep?'win':r()<.25?'draw':'loss'):level?(r()<z.hold?(r()<.4?'draw':'win'):'loss'):r()<z.win?'win':r()<.1?'draw':'loss',clock=r()<.93;
    F.push({k:'g'+F.length,at:from+Math.floor(r()*7*DAYMS*.99),res,side:r()<.5?'w':'b',three,level,fast:res==='loss'&&clock?(r()<z.fast?1:0):null,clock,let:r()<z.let,spot:r()<z.spot?Math.floor(r()*2):null});}
  const by=new Map(F.map(g=>[g.k,g])),w={},t={},l={};for(const g of F){l[g.k]=g.let?[[30,'free',25,'e2e4',['d8g5'],0,'x']]:0;w[g.k]={n:60,h:g.three?(g.res==='win'?[20]:[20,'slip',30,400,20,'e2e4','Kh1','x']):0,o:0,e:g.level?[40,10,'x',[]]:0};if(g.res==='loss')t[g.k]=g.fast===null?0:[30,g.fast?30:40,g.fast?3:20,200,190,'e2e4',20,'Kh1','fen'+g.k,300,0,null];}
  const R={w,t,l,may:(x)=>by.get(x.k).clock,spots:SPOTS.map((x,i)=>Object.assign({},x,{keys:new Set(F.filter(g=>g.spot===i).map(g=>g.k))}))};
  return {F,rows:F.map(g=>({k:g.k,at:g.at,res:g.res,side:g.side})),R};}
// this file's own count of the same facts: of each thing how many games, how many good, how many bad, how many he lost with it (a draw half)
function counted(G){const n=(f)=>G.filter(f).length,L0=(f)=>n(g=>f(g)&&g.res==='loss'),D=(f)=>n(g=>f(g)&&g.res==='draw'),o={};
  const three=(g)=>g.three,level=(g)=>g.level,times=(g)=>g.fast!==null,lets=(g)=>g.let;
  o.wins={n:n(three),good:n(g=>g.three&&g.res==='win')};o.wins.bad=o.wins.n-o.wins.good;o.wins.cost=L0(three)+D(three)/2;
  o.ends={n:n(level),bad:L0(level)};o.ends.good=o.ends.n-o.ends.bad;o.ends.cost=o.ends.bad;
  o.fast={n:n(times),bad:n(g=>g.fast===1)};o.fast.good=o.fast.n-o.fast.bad;o.fast.cost=o.fast.bad;
  o.let={n:G.length,bad:n(lets)};o.let.good=o.let.n-o.let.bad;o.let.cost=L0(lets)+D(lets)/2;
  SPOTS.forEach((x,i)=>{const f=(g)=>g.spot===i;o['spot|'+x.id]={n:n(f),good:n(g=>f(g)&&g.res==='win')+D(f)/2,bad:L0(f)+D(f)/2,cost:L0(f)+D(f)/2,w:n(g=>f(g)&&g.res==='win'),d:D(f),l:L0(f)};});return o;}
const KEYS={'wins you kept':'wins','wins that got away':'wins','level endings you held':'ends','level endings you lost':'ends','taking your time':'fast','moves made too fast':'fast','what you let through':'let','moves that let something through':'let','Colle against e6':'spot|'+SPOTS[0].id,'Englund Gambit: takes e5':'spot|'+SPOTS[1].id};
const words=(n)=>n==='none'?0:n==='one'?1:+n,num='(\\d+|none|one)';
const ended3=(x)=>[[x.w,'won'],[x.d,'drawn'],[x.l,'lost']].filter(q=>q[0]).map(q=>q.join(' ')).join(', ');
/* a card's sentence read back into the counts it states: {x: {n, v}, y: {n, v} or null} - n the games, v how many of them the sentence speaks of - or null where it is none of the forms the page has */
function readBack(k,say,good){let m;const G=(t)=>+t;
  if(k==='wins'){m=new RegExp('^You were three pawns ahead in (\\d+) games? and (?:won (?:(them all)|(\\d+) of them)|(?:(it|all of them|one of them|\\d+ of them) got away))\\. (?:The week before it was '+num+' of (\\d+)\\.|The week before there was no such game\\.)$').exec(say);if(!m)return null;const n=G(m[1]);
    return {x:{n,v:good?(m[2]?n:G(m[3])):/^(it|all)/.test(m[4]||'')?n:words((m[4]||'').split(' ')[0])},y:m[6]?{n:G(m[6]),v:words(m[5])}:null};}
  if(k==='ends'){m=new RegExp('^(\\d+) games? came to a level ending and you (?:held|lost) (?:(them all|it)|(\\d+) of them)\\. (?:The week before it was '+num+' of (\\d+)\\.|The week before there was no such game\\.)$').exec(say);if(!m)return null;const n=G(m[1]);return {x:{n,v:m[2]?n:G(m[3])},y:m[5]?{n:G(m[5]),v:words(m[4])}:null};}
  if(k==='fast'){m=new RegExp('^The move that cost most was made too fast in (?:(the game you lost)|(both games you lost)|all (\\d+) games you lost|'+num+' of the (\\d+) games you lost|'+num+' of (\\d+) lost games? with clock times)\\. (?:The week before in '+num+' of (\\d+)\\.|The week before there was no such game\\.)$').exec(say);if(!m)return null;
    const x=m[1]?{n:1,v:1}:m[2]?{n:2,v:2}:m[3]?{n:G(m[3]),v:G(m[3])}:m[5]?{n:G(m[5]),v:words(m[4])}:{n:G(m[7]),v:words(m[6])};return {x,all:!m[7],y:m[9]?{n:G(m[9]),v:words(m[8])}:null};}
  if(k==='let'){m=good?/^In (?:(\d+) of (\d+)|your (\d+)) games (?:a|no) move let the other side win something at once\. The week before it was (\d+) of (\d+)\.$/.exec(say):new RegExp('^In (\\d+) games? a move let the other side win something at once\\. The week before in '+num+'\\.$').exec(say);if(!m)return null;
    return good?{x:m[3]?{n:G(m[3]),v:0}:{n:G(m[2]),v:G(m[1])},y:{n:G(m[5]),v:G(m[4])}}:{x:{n:null,v:G(m[1])},y:{n:null,v:words(m[2])}};}
  m=/^(\d+) games?: ([^.]+)\. The week before (?:(\d+) games?: ([^.]+)|none)\.$/.exec(say);return m?{x:{n:G(m[1]),t:m[2]},y:m[3]?{n:G(m[3]),t:m[4]}:null}:null;}

L.run(async()=>{const Wk=await WK.weeks(E);
 if(on('node')){
  // ── a: the picture's week
  {const P=await Wk.build(FULL),G=(a,b)=>P.facts.filter(g=>g.at>=a&&g.at<b),a=G(A(2026,10,26),A(2026,11,2)),b=G(A(2026,10,19),A(2026,10,26)),n=(l,f)=>l.filter(f).length,X=page(P);
   L.say(a.length===25&&n(a,g=>g.res==='win')===12&&n(a,g=>g.three)===15&&n(a,g=>g.three&&g.res==='win')===12&&b.length===20&&n(b,g=>g.res==='win')===7&&n(b,g=>g.three)===12&&n(b,g=>g.three&&g.res==='win')===7&&n(a,g=>g.let)===13&&n(b,g=>g.let)===11,'TC-HM25a DENOMINATOR the made-up player: 25 games in the week, 12 won, three pawns ahead in 15 and won 12 of those, 13 with a move that let something through; the week before 20, 7 won, 12 and 7, and 11',{a:a.length,b:b.length});
   L.say(X.state==='on'&&X.date===SHOWN.date&&X.games===SHOWN.games&&X.ended===SHOWN.ended&&X.before===SHOWN.before&&!!X.better&&'Better: '+X.better.name===SHOWN.better&&X.better.say===SHOWN.betterSay,'TC-HM25a the page says it in the words of the picture: "'+X.date+'", "'+X.games+'", "'+X.ended+'", "'+X.before+'", "'+(X.better?X.better.name+'. '+X.better.say:'no card')+'"',{X:{better:X.better,state:X.state}});
   L.say(!!X.still&&X.still.was&&'Still there: '+X.still.name===SHOWN.still&&X.still.say===SHOWN.stillSay&&X.didSay===SHOWN.did&&X.did.on.map(Number).join('')==='1101011'&&X.say==='','TC-HM25a and "'+(X.still?X.still.name+'. '+X.still.say:'no card')+'", "'+X.didSay+'" on Monday, Tuesday, Thursday, Saturday and Sunday',{still:X.still,did:X.did});}

  // ── b: which week
  {const W=(t,had)=>E.weekOf(t,had!==false),two=(w)=>ymd(w.mon)+' to '+ymd(w.end),at=[A(2026,11,2,0,0),A(2026,11,2,9),A(2026,11,5,23,59),A(2026,11,8,23,59)].map(t=>two(W(t)));
   L.say(at.every(x=>x==='2026-10-26 0:0 to 2026-11-2 0:0')&&two(W(A(2026,11,9,0,0)))==='2026-11-2 0:0 to 2026-11-9 0:0'&&two(W(A(2026,11,1,23,59)))==='2026-10-19 0:0 to 2026-10-26 0:0','TC-HM25b from the first minute of Monday 2 November to the last of Sunday the 8th the page shows 26 October to 1 November; a minute earlier the week before, a minute later the next',{at});
   const ny=W(A(2027,1,4,8)),nx=E.weekPage({now:A(2027,1,4,8),had:true,any:true,rows:[{k:'a',at:A(2026,12,31,23,50),res:'win',side:'w'},{k:'b',at:A(2027,1,1,0,10),res:'loss',side:'w'}],days:null,back:[],cut:0,R:{w:{},t:{},l:{},may:()=>false}});
   L.say(two(ny)==='2026-12-28 0:0 to 2027-1-4 0:0'&&nx.date==='Monday 28 December to Sunday 3 January'&&nx.games==='2 games'&&nx.ended==='1 won, 1 lost','TC-HM25b over New Year: "'+nx.date+'", with the game of ten to twelve and the one of ten past',{ny:two(ny)});
   // how far a zone is ahead of UTC at a moment, in minutes, and a calendar day's midnight there: read from Intl, that is from the data this machine has, not from the page's own reckoning
   const YEARS=[2026,2027],ZONES=['America/New_York','Europe/Berlin','Asia/Beirut','America/Havana','Australia/Sydney','Asia/Kathmandu'],F={},ahead=(z,t)=>{const o={};for(const x of (F[z]=F[z]||new Intl.DateTimeFormat('en-US',{timeZone:z,hourCycle:'h23',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',second:'numeric'})).formatToParts(t))o[x.type]=+x.value;return Math.round((Date.UTC(o.year,o.month-1,o.day,o.hour,o.minute,o.second)-t)/60000);},
     night=(z,d)=>{const t=d-ahead(z,d)*60000;return d-ahead(z,t)*60000;},MON=[];for(let d=Date.UTC(YEARS[0],0,5);new Date(d).getUTCFullYear()<=YEARS[1];d+=7*DAYMS)MON.push(d);   // 5 January 2026 is a Monday; each a calendar Monday, written as its midnight in UTC
   const Z=[];for(const z of ZONES){process.env.TZ=z;const q={z,weeks:0,on:0,off:0,wrong:[]};for(const d of MON){const want=(night(z,d+7*DAYMS)-night(z,d))/3600000,n=new Date(d+9*DAYMS),w=E.weekOf(new Date(n.getUTCFullYear(),n.getUTCMonth(),n.getUTCDate(),12).getTime(),true),m=new Date(w.mon),e=new Date(w.end),is=(w.end-w.mon)/3600000;   // asked on the Wednesday after it
       q.weeks++;if(want===167)q.on++;if(want===169)q.off++;if(is!==want||w.mon!==night(z,d)||m.getDay()!==1||e.getDay()!==1||m.getHours()||e.getHours()||!E.weekDate(E.weekDay(w.mon,6)).startsWith('Sunday'))q.wrong.push('the week of Monday '+new Date(d).toISOString().slice(0,10)+' begins '+ymd(w.mon)+' and has '+is+' hours, where '+want+' are right');}Z.push(q);}process.env.TZ='America/New_York';
   L.say(MON.length===104&&Z.some(q=>q.on>0&&q.off>0)&&Z.some(q=>!q.on&&!q.off),'TC-HM25b DENOMINATOR the machine\'s own time zone data ('+process.versions.tz+') have the clock go forward and back in '+Z.filter(q=>q.on&&q.off).map(q=>q.z).join(', ')+', and never in '+Z.filter(q=>!q.on&&!q.off).map(q=>q.z).join(', ')+', in the '+MON.length+' weeks of 2026 and 2027',{Z});
   L.say(Z.length===6&&Z.every(q=>q.weeks===MON.length&&!q.wrong.length),'TC-HM25b in every one of those weeks, in each of the '+Z.length+' zones, the page\'s week goes from Monday midnight to Monday midnight: 168 hours, 167 where the clock goes forward in it and 169 where it goes back'+(Z.some(q=>q.wrong.length)?' - not so: '+Z.filter(q=>q.wrong.length).map(q=>q.z+' '+q.wrong[0]).join('; '):''),{Z:Z.map(q=>q.wrong.slice(0,4))});
   const edge=E.weekPage({now:NOW,had:true,any:true,rows:[A(2026,10,26,0,0)-1,A(2026,10,26,0,0),A(2026,11,2,0,0)-1,A(2026,11,2,0,0)].map((t,i)=>({k:'e'+i,at:t,res:'win',side:'w'})),days:null,back:[],cut:0,R:{w:{},t:{},l:{},may:()=>false}});
   L.say(edge.a.n===2&&edge.b.n===1,'TC-HM25b the last thousandth of a second before a Monday belongs to the week before, the first of it to the week: '+edge.a.n+' games and '+edge.b.n,{});}

  // ── c: a phone that travels, midnight, no date
  {const t=Date.UTC(2026,10,2,3,30),rows=[{k:'x',at:t,res:'win',side:'w'}],says=(z)=>{process.env.TZ=z;const P=E.weekPage({now:Date.UTC(2026,10,3,15),had:true,any:true,rows,days:null,back:[],cut:0,R:{w:{},t:{},l:{},may:()=>false}});return P.a.n+' in '+P.date;},ny=says('America/New_York'),ln=says('Europe/London');process.env.TZ='America/New_York';
   L.say(ny==='1 in Monday 26 October to Sunday 1 November'&&ln==='0 in Monday 26 October to Sunday 1 November','TC-HM25c a game that ended at half past ten on Sunday evening in New York is one of that week there; in London it was Monday, and it belongs to the next: "'+ny+'", "'+ln+'"',{ny,ln});
   const none=E.weekPage({now:NOW,had:true,any:true,rows:[{k:'n',at:0,res:'win',side:'w'},{k:'m',at:A(2026,10,27),res:'loss',side:'w'}],days:null,back:[],cut:0,R:{w:{},t:{},l:{},may:()=>false}});
   L.say(none.a.n===1&&none.b.n===0&&none.games==='1 game'&&none.ended==='1 lost','TC-HM25c a game without a date is in no week: "'+none.games+'", "'+none.ended+'"',{});}

  // ── d: the days so far
  {const S=(now,rows,o)=>E.weekPage(Object.assign({now,had:false,any:rows.length>0,rows,days:{from:'2026-11-02',d:{'2026-11-02':{p:3,l:[],t:[]}}},back:[],cut:0,R:{w:{},t:{},l:{},may:()=>false}},o||{})),g=(k,t,r)=>({k,at:t,res:r,side:'w'}),a=S(TUE,[g('a',A(2026,11,2,18),'win'),g('b',A(2026,11,3,8),'loss')]),m=S(A(2026,11,2,20),[g('a',A(2026,11,2,18),'win')]),z=S(NOW,[]),su=S(A(2026,11,8,22),[g('a',A(2026,11,2,18),'win')]);
   L.say(a.state==='so far'&&a.date==='This week so far: Monday 2 November to today'&&a.games==='2 games so far'&&a.ended==='1 won, 1 lost'&&a.before===''&&!a.better&&!a.still&&a.didSay==='1 day. 3 puzzles.'&&/two whole weeks/.test(a.say),'TC-HM25d nothing from before this Monday: "'+a.date+'", "'+a.games+'", "'+a.say+'"',{a});
   L.say(m.date==='This week so far: Monday 2 November'&&m.games==='1 game so far'&&su.date==='This week so far: Monday 2 November to today'&&z.state==='none'&&z.games==='No games yet'&&/^Add your Chess\.com or Lichess name/.test(z.say)&&z.ended===''&&z.before==='','TC-HM25d on the Monday itself "'+m.date+'"; with no game at all "'+z.games+'", "'+z.say+'"',{m:m.games,z});}

  // ── e: no game, one, four, five, forty
  {const of=(n,from)=>Array.from({length:n},(x,i)=>({k:from+'-'+i,at:from+i*3600000,res:i%2?'loss':'win',side:'w'})),wk=(a,b)=>{const rows=[...of(a,A(2026,10,26,8)),...of(b,A(2026,10,19,8))];return E.weekPage({now:NOW,had:true,any:true,rows,days:DAYS,back:[],cut:0,R:{w:Object.fromEntries(rows.map(r=>[r.k,{n:9,h:0,o:0,e:0}])),t:{},l:Object.fromEntries(rows.map(r=>[r.k,0])),may:()=>false}});};
   const T=[[0,20],[1,20],[4,20],[20,4],[20,0],[0,0]].map(([a,b])=>[a,b,wk(a,b)]),ok=T.every(([a,b,x])=>x.state==='few'&&!x.better&&!x.still&&x.say==='To say what got better this page needs five games in each of the two weeks. This one has '+(a||'none')+', the week before '+(b||'none')+'.'&&x.games===(a===0?'No games':a===1?'1 game':a+' games')&&x.before===(b===0?'The week before: no games.':'The week before: '+b+' games, '+Math.ceil(b/2)+' won, '+Math.floor(b/2)+' lost.'));
   L.say(ok,'TC-HM25e with 0, 1 and 4 games in the week and 20 before it, with 20 and then 4 or none, and with none at all, neither card stands: "'+T[2][2].say+'"',T.map(x=>x[2].say));
   const f=wk(5,5),g=wk(40,40);L.say(f.state==='on'&&g.state==='on'&&g.games==='40 games'&&!f.better&&!f.still&&f.say==='Nothing that this page counts cost you a game.','TC-HM25e with five in each the page compares, and where nothing it counts went wrong it says so: "'+f.say+'"',{f:f.say,g:g.games});}

  // ── f, g, h: three thousand made-up weeks
  {const N=3000,bad={f:[],g:[],h:[]},cnt={on:0,better:0,still:0,cost:0,none:0,quiet:0},kinds=new Set(),SAY=new Set();
   for(let s=1;s<=N;s++){const {F,rows,R}=made(s),P=E.weekPage({now:NOW,had:true,any:true,rows,days:DAYS,back:[],cut:0,R}),a=F.filter(g=>g.at>=A(2026,10,26)),b=F.filter(g=>g.at<A(2026,10,26)),ca=counted(a),cb=counted(b),res=(l)=>({w:l.filter(g=>g.res==='win').length,d:l.filter(g=>g.res==='draw').length,l:l.filter(g=>g.res==='loss').length}),ra=res(a),rb=res(b),few=a.length<5||b.length<5,oh=(w,t)=>{if(bad[w].length<6)bad[w].push('#'+s+' '+t);else bad[w].n=(bad[w].n||6)+1;};
     if(P.games!==(a.length?a.length+(a.length===1?' game':' games'):'No games')||P.ended!==ended3(ra)||P.before!=='The week before: '+(b.length?b.length+(b.length===1?' game, ':' games, ')+ended3(rb):'no games')+'.')oh('f','the first card: '+P.games+' | '+P.ended+' | '+P.before);
     if(few){if(P.better||P.still||P.state!=='few')oh('f','a card with '+a.length+' and '+b.length+' games');continue;}cnt.on++;
     const share=(x)=>100*x.good/x.n,able=Object.keys(ca).filter(k=>ca[k].n>=5&&cb[k].n>=5&&share(ca[k])-share(cb[k])>=10-1e-9&&ca[k].good-ca[k].n*cb[k].good/cb[k].n>=1.5-1e-9),top=Math.max(...able.map(k=>share(ca[k])-share(cb[k])));let kb=null;
     if(P.better){cnt.better++;kb=KEYS[P.better.name];kinds.add('+'+(kb||P.better.name).split('|')[0]);const x=ca[kb],y=cb[kb],q=kb&&readBack(kb,P.better.say,true);SAY.add(P.better.say.replace(/\d+/g,'9'));
       if(!kb||!able.includes(kb)||share(x)-share(y)<top-1e-6)oh('f','better '+P.better.name+' though '+J({x,y,able}));
       else if(!q||!q.y||(q.x.t!==undefined?q.x.n!==x.n||q.y.n!==y.n||q.x.t!==ended3(x)||q.y.t!==ended3(y):q.x.n!==x.n||q.y.n!==y.n||q.x.v!==(kb==='wins'||kb==='ends'?x.good:x.bad)||q.y.v!==(kb==='wins'||kb==='ends'?y.good:y.bad)))oh('f','the sentence "'+P.better.say+'" beside '+J({x,y}));
       if(kb==='fast'&&q&&q.all!==(x.n===ra.l))oh('f','"the games you lost" of '+ra.l+' lost and '+x.n+' with times: '+P.better.say);}
     else if(able.length)oh('f','no card though '+able.join(', ')+' went up');
     const cost=Object.keys(ca).filter(k=>k!==kb&&ca[k].cost>0),most=Math.max(0,...cost.map(k=>ca[k].cost));
     if(P.still){const k=KEYS[P.still.name],x=ca[k],y=cb[k],q=k&&readBack(k,P.still.say,false);cnt[P.still.was?'still':'cost']++;kinds.add('-'+(k||P.still.name).split('|')[0]);SAY.add(P.still.say.replace(/\d+/g,'9'));
       if(!k||!cost.includes(k)||x.cost<most-1e-9)oh('g',P.still.name+' cost '+(x&&x.cost)+' and the most is '+most);else if(P.still.was!==(y.bad>0))oh('g','still there: '+P.still.was+' though the week before had '+y.bad);
       else if(!q||(q.x.t!==undefined?q.x.n!==x.n||q.x.t!==ended3(x)||(q.y?q.y.n!==y.n||q.y.t!==ended3(y):y.n!==0):(q.x.n!==null&&q.x.n!==x.n)||q.x.v!==x.bad||(q.y?(q.y.n!==null&&q.y.n!==y.n)||q.y.v!==y.bad:y.n!==0)))oh('g','the sentence "'+P.still.say+'" beside '+J({x,y}));
       if(k==='fast'&&q&&q.all!==(x.n===ra.l))oh('g','"the games you lost" of '+ra.l+' lost and '+x.n+' with times: '+P.still.say);}
     else{cnt.none++;if(cost.length)oh('g','no card though '+cost.join(', ')+' cost games');}
     const say=P.better?'':P.still?'Nothing got clearly better this time.':'Nothing that this page counts cost you a game.';if(P.say!==say)oh('h','the line: "'+P.say+'"');else if(say)cnt.quiet++;
     const all=[P.date,P.games,P.ended,P.before,P.better&&P.better.name,P.better&&P.better.say,P.still&&P.still.name,P.still&&P.still.say,P.say,P.didSay,P.foot].filter(Boolean).join(' ');
     if(/undefined|NaN|null|\b1 (games|days|puzzles|lessons|drills)\b|\b0 |[^.a-z0-9 ,:'A-Z]/.test(all))oh('h','reads '+all);if(/\b(worse|worst|bad|poor|weak|fail|only|unfortunately|sadly|terrible|should|again)\b/i.test(all))oh('h','unkind: '+all);
     if(!P.better&&/\b(better|up|more|fewer|less|improv\w*)\b/i.test(all.replace('Nothing got clearly better this time.','')))oh('h','a change nobody claimed: '+all);}
   const t=(k)=>bad[k].length?' - '+(bad[k].n||bad[k].length)+' wrong: '+bad[k].slice(0,2).join(' || '):'';
   L.say(cnt.on>1200&&cnt.better>300&&cnt.still>800&&cnt.cost>20&&cnt.none>5&&kinds.size===10,'TC-HM25f DENOMINATOR of '+N+' made-up weeks '+cnt.on+' have five games in both; '+cnt.better+' say what got better, '+(cnt.still+cnt.cost)+' what is still there or cost most, '+cnt.none+' neither lost a game to it; all five things come up on both cards, in '+SAY.size+' forms of words',{cnt,kinds:[...kinds]});
   L.say(!bad.f.length,'TC-HM25f every first card has the counts of the games; every "Better" went up by ten in a hundred and more than a game, with five games behind it in both weeks, the most of all, and its sentence states both weeks\' own counts'+t('f'),bad.f);
   L.say(!bad.g.length,'TC-HM25g every other card is what cost him most games besides, "Still there" exactly where the week before had it too, and its sentence states both weeks\' own counts'+t('g'),bad.g);
   L.say(!bad.h.length,'TC-HM25h no other sentence speaks of a change, no word is unkind, one is written as one, and nothing reads undefined'+t('h'),bad.h);}

  // ── i, j: still to be read; a week before that is not all here
  {const P=await Wk.build(FULL),keys=Object.keys(P.W),w1={...P.W},x1={...P.X};for(const k of P.facts.filter(g=>g.at>=A(2026,10,19)).slice(0,7).map(g=>g.k))delete w1[k];const f=P.facts.find(g=>g.fast===1&&g.at>=A(2026,10,26)),v1={...P.V};delete x1[f.k];delete v1[f.k];
   const Q=(w,t,l)=>page(P,{R:{w,t,l,may:may(P),spots:[]}}),a=Q(w1,P.X,P.V),b=Q(P.W,x1,P.V),c=Q(P.W,P.X,v1);
   const w=page(P,{wait:true}),w2=page(P,{wait:true,now:A(2026,10,12,9)});L.say(w.state==='reading'&&w.say==='Looking through your games\u2026'&&!w.better&&!w.still&&w2.state==='few','TC-HM25i nor while his trouble spots are still being found: "'+w.say+'"',{w:w.state,w2:w2.state});
   L.say(keys.length===54&&a.state==='reading'&&a.need===7&&a.say==='Reading your games: 38 of 45.'&&!a.better&&!a.still&&b.state==='reading'&&b.need===1&&c.state==='reading'&&c.need===1&&a.games==='25 games','TC-HM25i seven games not read to their end, one whose dearest move is still to come, one not yet read for what he let through: no count stands, "'+a.say+'"',{a:a.say,b:b.need,c:c.need});
   const d=page(P,{cut:A(2026,10,20)}),e=page(P,{cut:A(2026,10,18)});L.say(d.state==='cut'&&d.before==='The week before is not all on this phone.'&&!d.better&&!d.still&&d.say===''&&e.state==='on','TC-HM25j his games on this phone go back to Tuesday of the week before: "'+d.before+'", and nothing is compared; to the Sunday before it, and all is',{d:d.before});}

  // ── k: what he practiced
  {let D=null;const put=(day,kind,id)=>{D=E.daysAdd(D,day,kind,id);};put('2026-10-26','puz','p1');put('2026-10-26','puz','p2');put('2026-10-26','puz','fen:x');put('2026-10-26','lesson','Italian Game');put('2026-10-26','lesson','Italian Game');put('2026-10-26','puz','drill:mistake');put('2026-10-26','puz','look:4');put('2026-10-26','puz','look:4');put('2026-10-27','puz','strat2');put('2026-10-27','lesson','First steps 3');
   const W=E.weekOf(NOW,true),x=E.weekDid(D,W);L.say(x.p===3&&x.l===2&&x.t===3&&x.days===2&&x.on.map(Number).join('')==='1100000'&&!x.since&&E.weekDidSay(x,true)==='2 days. 3 puzzles, 2 lessons, 3 drills.','TC-HM25k three puzzles, a lesson finished twice, a drill, a round of Look twice, then a turn in Strategy and a lesson of First steps: "'+E.weekDidSay(x,true)+'"',{x,D});
   const s=(from,d)=>E.weekDidSay(E.weekDid({from,d:d||{}},W),true),one={'2026-10-30':{p:1,l:[],t:[]}};
   L.say(s('2026-10-29',one)==='1 day. 1 puzzle. Counted from Thursday on.'&&s('2026-10-29')==='No puzzle, lesson or drill. Counted from Thursday on.'&&s('2026-11-02')==='The app counts this from Monday 2 November on.'&&s('2026-10-26')==='No puzzle, lesson or drill.'&&s('')==='No puzzle, lesson or drill yet.','TC-HM25k a week that began before the counting says so: "'+s('2026-10-29',one)+'", "'+s('2026-11-02')+'"',{});
   let old=null;for(let i=0;i<60;i++)old=E.daysAdd(old,E.weekKey(E.weekDay(A(2026,9,1),i)),'puz','p');const fit=E.daysFit({from:7,seen:{},d:{'2026-10-26':{p:'x',l:'y',t:[1,'a','a']},bad:{p:1},'2026-10-27':null}});
   let far=E.daysAdd({from:'2026-10-01',d:{'2030-01-01':{p:9,l:[],t:[]},'2026-10-31':{p:1,l:[],t:[]}}},'2026-10-30','puz','p');
   L.say(Object.keys(old.d).length===36&&!!old.d['2026-10-30']&&!!old.d['2026-09-25']&&!old.d['2026-09-24']&&J(far.d)==='{"2026-10-31":{"p":1,"l":[],"t":[]},"2026-10-30":{"p":1,"l":[],"t":[]}}'&&J(fit)==='{"from":"2026-10-26","seen":"","d":{"2026-10-26":{"p":0,"l":[],"t":["a"]}}}'&&[null,7,'x',[],{d:[]}].every(v=>J(E.daysFit(v))==='{"from":"","seen":"","d":{}}'),'TC-HM25k of sixty days the last 36 stay; a day of 2030, written while the clock was wrong, goes; a store with bad entries keeps the good one, and one that is no record at all counts as empty',{fit,n:Object.keys(old.d).length});
   const j=E.daysJoin({from:'2026-10-20',seen:'2026-10-19',d:{'2026-10-26':{p:4,l:['a'],t:['drill:mistake']}}},{from:'2026-10-12',seen:'2026-10-26',d:{'2026-10-26':{p:2,l:['b'],t:['drill:mistake']},'2026-10-27':{p:1,l:[],t:[]}}},'2026-10-28');L.say(J(j)==='{"from":"2026-10-12","seen":"2026-10-26","d":{"2026-10-26":{"p":4,"l":["a","b"],"t":["drill:mistake"]},"2026-10-27":{"p":1,"l":[],"t":[]}}}','TC-HM25k the days of two addresses of the app are put together: '+J(j),{j});}

  // ── l: what comes back
  {const t=E.dayNo(TUE),B=(items)=>E.weekBack(items,TUE).join(' '),mk=['One of your mistakes','of your mistakes'];
   L.say(B([{day:t+1,n:2,name:'Colle against g6'},{day:t-3,n:3,what:mk}])==='3 of your mistakes are back today. The Colle against g6 is back on Wednesday.'&&B([{day:t+5,n:1,what:mk}])==='One of your mistakes is back on Sunday.'&&B([{day:t+6,n:1,what:mk}])===''&&B([{day:t,n:0,what:mk}])===''&&B(null)===''&&B([{day:t+2,n:1,name:'Englund Gambit: takes e5'}])==='Englund Gambit: takes e5 is back on Thursday.','TC-HM25l the earliest first, today or by its day, up to this Sunday and not after it: "'+B([{day:t+1,n:2,name:'Colle against g6'},{day:t-3,n:3,what:mk}])+'"',{});
   L.say(E.weekBack([1,2,3].map(i=>({day:t+i,n:1,name:'S'+i})),TUE).length===2,'TC-HM25l two lines at the most',{});}

  // ── m: ready
  {const R=(now,o)=>E.weekReady(Object.assign({now,had:true,some:true,days:DAYS},o||{})),seen=(s)=>({days:Object.assign({},DAYS,{seen:s})});
   L.say(R(A(2026,11,2,0,1))&&R(A(2026,11,8,23))&&!R(A(2026,11,2,9),seen('2026-10-26'))&&!R(A(2026,11,8,23),seen('2026-10-26'))&&R(A(2026,11,9,0,1),seen('2026-10-26'))&&!R(NOW,{some:false,days:null})&&R(NOW,{some:false})&&!R(NOW,{had:false}),'TC-HM25m ready from the first minute of Monday, not any more once he has opened it, ready again the next Monday; with days he practiced and no game too; not for an empty week and not in his first',{});}

 }
 if(on('run')){
  // ── n: the runner, over his forty games (their figures are not printed)
  {const r=cp.spawnSync(process.execPath,[path.join(ROOT,'gates/trouble-spots.js'),path.join(ROOT,'gates/fixtures/kunal/kunal-40.pgn'),'--week','--weeks','3','--reviews',path.join(ROOT,'gates/fixtures/kunal/kunal-40-evals.json')],{encoding:'utf8',maxBuffer:32*1024*1024,timeout:90000}),o=String(r.stdout||''),w=(o.match(/^Monday \d+ \w+ to Sunday \d+ \w+$/gm)||[]).length;
   L.say(r.status===0&&w===3&&/YOUR WEEK, by the clock of America\/New_York/.test(o)&&(o.match(/^ {2}counts, this week: /gm)||[]).length===3&&!/undefined|NaN/.test(o),'TC-HM25n the runner prints three weeks of a file of games, by the clock it is started with ('+w+' weeks)',{status:r.status,err:String(r.stderr||'').slice(0,300)});}
 }
 if(PARTS.some(k=>k!=='node'&&k!=='run'))await require('../drive/week-page.js')({L,E,WK,Wk,on,GEOS,A,NOW,FULL,DAYS,SHOWN,each});
},'624-your-week-on-one-page');
