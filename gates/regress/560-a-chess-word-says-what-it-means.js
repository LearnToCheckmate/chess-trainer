'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: every launch passes ct_pool '3'; a lesson's note, Strategy, the notation page and the list use no engine number here, and the one review that is
// opened (block take) opens from recorded numbers.
// gates/regress/560-a-chess-word-says-what-it-means.js - LS43. TC-LS43a..z. THE CHESS WORDS A NEWCOMER DOES NOT KNOW HAVE DOTS UNDER THEM; A TAP SHOWS ONE PLAIN LINE IN THE WHITE BUBBLE,
// THE X OR A SECOND TAP BRINGS THE NOTE BACK, AND READ CHESS NOTATION HAS THE WHOLE LIST IN A FOURTH TAB, WORDS.
//
// WHY [batch 18 #557, seat B3; jobs/tap-a-chess-word-to-see-what-it-means-2026-12-23; his answer A on question 288, 4:43pm ET Wed 23 Dec 2026, 'yes, in the lessons and in a Words tab', and its
// picture; US-R375]. The second app audit (B4-12): fianchetto stood in 85 lesson texts, tempo in 47 and the initiative in 20, and no page said what any of them is.
// ITS CLOSE: (1) each word is found wherever it is used in those texts, and only as that word, checked by a gate; (2) the tap area is 44 points tall and does not take a tap meant for the note;
// (3) each line is true and under 90 letters; (4) no text moves on his phone; (5) his look in the gallery set (the gallery job's, not read here).
//
// HOW IT READS. In node, the app's own list and reader (CHESS_WORDS, wordMarks, by gates/engine-extract.js) over every text of lessons.js, of Strategy and of its turns, against THIS FILE'S OWN
// READING: a table of the words' stems, written by hand, and the few uses that are something else (below: OTHER). On the screen nothing is found by a hook this job adds (#432): a marked word is
// running text drawn with dots under it, the bubble is the white box a finger meets, the list is found by its words (gates/drive/words.js).
//  in node (CT_G560_ONLY=files runs these alone):
//  TC-LS43a DENOMINATOR and the list: 25 to 30 words, A to Z, each once, each with one line of its own under 90 letters that ends as a sentence, and each used at least twice in the texts.
//  TC-LS43b EACH USE IS FOUND: wherever a word's stem stands in the 3,130 texts (3,186 until LS42, #557, took fourteen lessons out that were another one's line, and wrote seven anew: 733 marks) it is
//           marked as that word, once - but for the uses that are something else.
//  TC-LS43c ONLY AS THAT WORD: every mark stands on a stem of its own word, whole, from its first letter to its last; nothing else is marked. No text has more than six.
//  TC-LS43d the words Strategy explains lead to the idea with that name; what the list says of the board is true of it (the four squares of a fianchetto lie on the two long diagonals), and a text that
//            speaks of two bishops on the long diagonals has two there.
//  TC-LS43e Coach's take: 'stronger opposition' is about players and has no dots; the kings' opposition has.
//  on the screen, at his phone in the Home Screen app, 320 by 568, his phone held sideways and an iPad upright:
//  TC-LS43f a lesson's note: the word is drawn with dots, in another colour than the words round it, in type of 12 or more, and nothing else in that note is.
//  TC-LS43g its tap is 44 by 44: a press in the middle and one just inside each edge of the 44 round it, kept inside the bubble, opens its line; a press just outside keeps the note.
//  TC-LS43h the line opens IN THE SAME BUBBLE: the word in the bubble's blue where the move stood, its line whole under it, an x of 44; the bubble's foot and sides where they were, as tall as it was
//           (taller only where the line needs it, on a short phone); the board, the men on it and the moves line as they were.
//  TC-LS43i a second tap brings the note back word for word, in the same box; so does the x.
//  TC-LS43j a tap on a word never plays a move: on a demo that is playing the line stays and the board waits, through the time of two moves; and the next note comes with its own words.
//  TC-LS43k NO TEXT MOVES: taken off and put back, the dots move no letter of the note (0.05 at most); and every text of the lessons that has a mark, set in this bubble's width and type, breaks its
//           lines at the same words with the marks and without them, letter by letter.
//  TC-LS43l the lesson's first card: its words have dots; a press opens the line in the white bubble over the card; a tap beside it, Escape and the x close the line and not the card.
//  TC-LS43m a word that Strategy explains ends with the way there: it opens that idea over the lesson, with its board; the browser's Back and the page's own arrow return to the same card; his place in
//           Tactics and Strategy has not moved.
//  TC-LS43n Read chess notation: four tabs, 44 tall, each word whole; under Words the whole list in its order, every line word for word, the last one whole at the end of the scroll; from it Strategy opens
//           too, and Back returns to the list where he was.
//  TC-LS43o Strategy: a word of the lesson opens its line - in the lesson's own bubble on a phone, in a white bubble over the card on an iPad - and it goes again; the board does not move.
//  TC-LS43p Coach's take (his phone and sideways; the page is served with one word more in its sentence, '15...Nxd7 allowed a pin and mate in two' [RE-KEYED RV85: it was 'The pin, the toughest moment'], because the take of this game holds no word of
//           the list): the word has dots, a press opens its line over the summary, and more still opens the rest.
//  TC-LS43q nothing in a bubble that shows a line is under 12 points, cut or scrolled.
//  TC-LS43z zero app errors.
// SITUATIONS (the first words of every line): '375x761+51,31' his phone in the Home Screen app (L.HOME_SCREEN_APP), '320x568', '812x375 sideways' (his phone, real insets), '820x1180' an iPad upright.
// CT_G560_GEOS=<app,se,side,pad> and CT_G560_BLOCKS=<note,card,list,strategy,take> narrow a run (a scoped run is never the whole gate). CT_SHOTS=<dir> writes pictures.
// KNOW ITS LIMIT: whether a line is plain, and true of chess, is read by people; the file reads its length, its form and what it says of squares. TC-LS43k sets the moves of a note as letters, where the
// app draws their pieces: the same letters stand on both sides of the comparison.
// CONTROLS: gates/pairs/jobs/tap-a-chess-word-to-see-what-it-means-2026-12-23.json.
// CONTROL-RECORD: c5058945 2026-12-24 total=5 red=1 scope=env:CT_G560_ONLY=files how=the break 560-a-name-is-marked-too (names get dots as well): TC-LS43c red with 84 marks on names, the other four green. The lines that need a browser, and the other three breaks, are the pairs run's.
const path=require('path');const L=require('../lib');const D=require('../drive/lesson');const W=require('../drive/words');const E=require('../engine-extract.js');
const TC='TC-LS43',FILES=process.env.CT_G560_ONLY==='files',SHOTS=process.env.CT_SHOTS||'';
const pick=(env,all)=>{const w=(process.env[env]||'').split(',').filter(Boolean);return w.length?all.filter(x=>w.includes(x)):all;};
const norm=s=>String(s==null?'':s).replace(/\s+/g,' ').trim();const ex=(a,n)=>a.slice(0,n||4);
console.log('560-a-chess-word-says-what-it-means: MEASURING chess.jsx '+E.SRC_PATH+' md5 '+E.SOURCE_MD5+' (node lines); bundle '+(process.env.CT_APP||'app.js')+' (screen lines)');
const LIST=E.CHESS_WORDS||[],marksOf=E.wordMarks||(()=>[]);const at=(w)=>LIST.findIndex(x=>x.w===w);
// ── the words' stems, by hand: every place one of these stands is a use of the word, whatever its ending
const STEM={'Back rank':/\bback[- ]ranks?\b/gi,'Bishop pair':/\bbishop pairs?\b/gi,'Blockade':/\bblockad\w*/gi,'Compensation':/\bcompensat\w*/gi,'Development':/\bdevelopment\w*/gi,'Doubled pawns':/\bdoubled (?:[a-h]-)?pawns?\b/gi,
 'Fianchetto':/\bfianchett\w*/gi,'Fork':/\bfork\w*/gi,'Gambit':/\bgambit\w*/gi,'Good or bad bishop':/\b(?:good|bad) (?:\S+ )?bishops?\b/gi,'Half-open file':/\b(?:half|semi)-open\b/gi,'Hypermodern':/\bhyper-?modern\w*/gi,
 'Initiative':/\binitiative\w*/gi,'Isolated pawn':/\bisolat\w*|\bisolani\b|\bIQP\b/gi,'Long diagonal':/\blong[- ]diagonals?\b/gi,'Majority':/\bmajorit\w*/gi,'Open file':/\bopen (?:[^\s.,;:!?]+[ ,]+){0,4}?(?:\S+-)?files?\b/gi,
 'Opposition':/\bopposition\w*/gi,'Outpost':/\boutpost\w*/gi,'Passed pawn':/\bpassed (?:\S+-)?pawns?\b|\bpassers?\b/gi,'Pawn break':/\bbreaks?\b/gi,'Pawn chain':/\bchains?\b/gi,'Pawn structure':/\bstructur\w*/gi,
 'Pin':/\b(?:un)?pin(?:s|ned|ning)?\b/gi,'Tempo':/\btempos?\b|\btempi\b/gi,'Theory':/\btheor\w*/gi,'Transpose':/\btranspos\w*/gi};
// ── and what is something else: a name; an act ('break the pin', 'hard to break down'); a word made from the word; a verb ('open the f-file'); the half-open file, which is a word of its own; other players
const NAME=(t,i,m)=>/[A-Z]/.test(m[0])&&m!=='IQP'&&!/(?:^|[.!?:;]\s+["'\u2018\u201c(]?|^["'\u2018\u201c(])$/.test(t.slice(0,i));
const OTHER={'Pawn break':(t,i,m)=>/^\s+(?:the|down|up|free|open|through|out|away)\b/i.test(t.slice(i+m.length)),'Pawn structure':(t,i,m)=>/^structurally$/i.test(m),'Theory':(t,i,m)=>/^theoretic/i.test(m),
 'Open file':(t,i,m)=>/(?:half|semi)-$/i.test(t.slice(0,i))||/^open (?:the|a|an|up|his|her|your|their|that|its) /i.test(m),'Opposition':(t,i)=>/stronger $/.test(t.slice(0,i)),'Isolated pawn':(t,i,m)=>/^isolat/i.test(m)&&!/^[- ](?:(?:queen's|[a-h])[- ])?pawns?\b/i.test(t.slice(i+m.length))};
const LEADS={'Bishop pair':/bishop pair/i,'Doubled pawns':/doubled pawns/i,'Good or bad bishop':/good bishop, bad bishop/i,'Open file':/open files/i,'Opposition':/the opposition/i,'Outpost':/outposts/i,'Passed pawn':/passed pawns must/i};
const TEXTS=(()=>{const had=global.window;global.window={};const f=path.resolve(process.env.CT_LESSONS||path.join(__dirname,'../../lessons.js'));delete require.cache[require.resolve(f)];require(f);const C=global.window.CTLESSONS||{};if(had===undefined)delete global.window;else global.window=had;
  const out=[],add=(w,t)=>{if(typeof t==='string'&&t)out.push([w,t]);};
  for(const k of ['OPENINGS','ENDGAMES','MORE'])for(const o of (C[k]||[])){if(!o||!Array.isArray(o.line))continue;for(const x of [o,...(o.vars||[]),...(o.fails||[])]){const n=o.name+(x===o?'':': '+x.name);add(n+', introduction',x.idea);add(n+', plan',x.plans);add(n+', why',x.why);(x.notes||[]).forEach((t,i)=>add(n+', note '+(i+1),t));}
    (o.stages||[]).forEach(s=>Object.keys(s).forEach(q=>add(o.name+', stage '+s.name+' '+q,s[q])));}
  const les=out.length;(E.STRAT||[]).forEach((s,i)=>{add('Strategy '+(i+1),s.text);add('Strategy '+(i+1)+', the eyes line',s.look);});for(const n of Object.keys(E.STRAT_TURN||{})){add('Strategy '+n+', the turn',E.STRAT_TURN[n].say);add('Strategy '+n+', the turn won',E.STRAT_TURN[n].won);}
  return {all:out,les};})();

function node(){
  const T=TEXTS.all,used={};let marks=0,most=0;const miss=[],twice=[],wrong=[];
  for(const [w,t] of T){const ms=marksOf(t);marks+=ms.length;most=Math.max(most,ms.length);const took=new Set();
    for(const k of Object.keys(STEM)){const i=at(k);STEM[k].lastIndex=0;let m;while((m=STEM[k].exec(t))){if(NAME(t,m.index,m[0])||(OTHER[k]&&OTHER[k](t,m.index,m[0])))continue;
        const hit=ms.filter(q=>q.i===i&&q.at<m.index+m[0].length&&q.end>m.index);if(!hit.length)miss.push(k+' in '+w+': "...'+t.slice(Math.max(0,m.index-20),m.index+m[0].length+16)+'..."');else if(hit.length>1)twice.push(k+' in '+w);for(const q of hit)took.add(q);used[k]=(used[k]||0)+1;}}
    for(const q of ms){const whole=!/[A-Za-z\u00c0-\u024f]/.test(t[q.at-1]||' ')&&!/[A-Za-z\u00c0-\u024f]/.test(t[q.end]||' ');if(!took.has(q)||!whole)wrong.push((LIST[q.i]||{}).w+' on "'+t.slice(q.at,q.end)+'" in '+w+': "...'+t.slice(Math.max(0,q.at-20),q.end+16)+'..."');}}
  const names=LIST.map(x=>x.w),az=names.every((x,i)=>!i||names[i-1].toLowerCase()<x.toLowerCase()),bad=LIST.filter(x=>!(typeof x.t==='string'&&x.t.length<90&&x.t.length>=25&&/^[A-Z][^\u2013\u2014]*\.$/.test(x.t)));
  const few=names.filter(n=>!((used[n]||0)>=2)),lines=new Set(LIST.map(x=>x.t)).size;
  L.say(LIST.length>=25&&LIST.length<=30&&new Set(names).size===LIST.length&&lines===LIST.length&&az&&bad.length===0&&few.length===0&&names.every(n=>STEM[n]),'files '+TC+'a the list has '+LIST.length+' words (25 to 30), '+(az?'A to Z':'NOT IN ORDER')+', each with one line of its own under 90 letters (the longest '+Math.max(0,...LIST.map(x=>x.t.length))+'), and each stands in the texts twice or more'+(bad.length||few.length?': '+bad.map(x=>x.w+' "'+x.t+'"').concat(few.map(n=>n+' '+(used[n]||0)+' times')).join('; '):''),{bad,few});
  L.say(TEXTS.les>=3040&&marks>=700&&miss.length===0&&twice.length===0,'files '+TC+'b each use is found: '+T.length+' texts ('+TEXTS.les+' of lessons), '+marks+' marks, '+(miss.length?miss.length+' USES NOT MARKED: '+ex(miss).join(' | '):'none missed')+(twice.length?'; MARKED TWICE: '+ex(twice).join(' | '):''),{miss:ex(miss,12),twice:ex(twice)});
  L.say(marks>=700&&wrong.length===0&&most<=6,'files '+TC+'c only as that word: '+(wrong.length?wrong.length+' MARKS ON SOMETHING ELSE: '+ex(wrong).join(' | '):'all '+marks+' marks stand on their own word, whole')+'; no text has more than '+most,{wrong:ex(wrong,12)});
  const lead=LIST.filter(x=>x.card),off=lead.filter(x=>!(LEADS[x.w]&&E.STRAT[x.card-1]&&LEADS[x.w].test(E.STRAT[x.card-1].title))).map(x=>x.w+' leads to '+x.card+' '+((E.STRAT[x.card-1]||{}).title||'nothing')),un=Object.keys(LEADS).filter(n=>!lead.some(x=>x.w===n));
  const sq=(s)=>[s.charCodeAt(0)-97,+s[1]-1],long=(s)=>{const [f,r]=sq(s);return f===r||f+r===7;},fi=((LIST[at('Fianchetto')]||{}).t||'').match(/[a-h][1-8]/g)||[],ld=((LIST[at('Long diagonal')]||{}).t||'').match(/[a-h][1-8]/g)||[];
  L.say(lead.length===Object.keys(LEADS).length&&off.length===0&&un.length===0&&fi.length===4&&fi.every(long)&&ld.join(' ')==='a1 h8 h1 a8','files '+TC+'d the '+lead.length+' words Strategy explains lead to the idea of that name'+(off.length||un.length?': '+off.concat(un.map(n=>n+' LEADS NOWHERE')).join('; '):'')+'; the squares of a fianchetto ('+fi.join(', ')+') lie on the long diagonals, which are '+ld.join(', '),{off,un,fi,ld});
  // and the word is used of bishops that stand on one (the last read's lessons-9, 24 Dec 2026, B42: the Danish Gambit spoke of two bishops on the long diagonals, and one of them stood on a2 to g8)
  {const G=require('./526-lesson-notes-say-what-the-board-shows.js'),on=(b)=>{let n=0;for(let r=0;r<8;r++)for(let c=0;c<8;c++){const p=b[r][c];if(p&&p.t==='b'&&(r===c||r+c===7))n++;}return n;},LD=/long[- ](?:light |dark )?diagonals?\b/i,uses=[],few=[];
    const read=(at,t,b)=>{for(const q of G.sentences(t||''))if(LD.test(q)){const many=/\bbishops\b[^.]*long[- ]/i.test(q);uses.push(many);if(many&&(!b||on(b)<2))few.push(at+': "'+q.slice(0,110)+'", with '+(b?on(b):'no')+' there');}};
    for(const n of G.NOTES)read(n.at,n.s,n.z.board);for(const c of G.CARDS){const P=(c.l&&c.l.r&&c.l.r.positions)||[];read(c.name+', '+c.f,c.s,P.length?P[P.length-1].board:null);}
    L.say(uses.length>=40&&uses.some(Boolean)&&!few.length,'files '+TC+'d of the '+uses.length+' times a lesson says long diagonal, '+uses.filter(Boolean).length+' speak of bishops, two or more, and as many stand on one there'+(few.length?' - NOT: '+few.join('; '):''),few);}
  const src=require('fs').readFileSync(E.SRC_PATH,'utf8'),S='Try a stronger opponent next.',n0=marksOf(S).length,n1=marksOf('Keep testing yourself against stronger opposition.').length,n2=marksOf('White holds the opposition.').length;   /* RE-KEYED RV85 (batch 18): the take's words for a clean win; the old ones ('... against stronger opposition.') are read still, in case they come back */
  L.say(src.includes(S)&&n0===0&&n1===0&&n2===1,'files '+TC+'e Coach\'s take: "'+S+'" '+(src.includes(S)?'is one of its sentences':'IS NO LONGER ONE OF ITS SENTENCES')+' and has '+n0+' marks, as "stronger opposition" has '+n1+' (none: it is about players); "White holds the opposition." has '+n2,{n0,n1,n2});
}

const SIZES={app:{label:'375x761+51,31',phone:true,go:(name,st)=>L.launch(L.geoOpts(Object.assign({},L.HOME_SCREEN_APP,{name,store:Object.assign({},L.HOME_SCREEN_APP.store,{ct_pool:'3'},st||{})})))},
  se:{label:'320x568',phone:true,go:(name,st)=>L.launch({geo:'se',name,store:Object.assign({ct_pool:'3'},st||{})})},
  side:{label:'812x375 sideways',phone:true,side:true,go:(name,st)=>L.launch({geo:'w812h375',realInsets:'0,21,47,47',name,store:Object.assign({ct_pool:'3'},st||{})})},
  pad:{label:'820x1180',go:(name,st)=>L.launch({geo:'w820h1180',name,store:Object.assign({ct_pool:'3'},st||{})})}};
const GEOS=pick('CT_G560_GEOS',Object.keys(SIZES)),BLOCKS=pick('CT_G560_BLOCKS',['note','card','list','strategy','take']);
const same=(a,b,k,d)=>!!a&&!!b&&(k||['l','t','w','h']).every(x=>Math.abs(a[x]-b[x])<=(d==null?0.5:d));const bx=(r)=>r?r.l+','+r.t+' '+r.w+'x'+r.h:'nowhere';
const lineOf=(w)=>(LIST[at(w)]||{t:'NOT IN THE LIST'}).t;const shot=async(b,n)=>{if(SHOTS)await b.page.screenshot({path:path.join(SHOTS,'560-'+n+'.png')});};
// the white bubble that says a word's line
const bubOf=(s,w)=>s.bubs.find(x=>x.head===w&&x.says.indexOf(lineOf(w))>=0)||null;
const well=[];   // TC-LS43q: every bubble that showed a line, in all the blocks of a size
const keep=(s,w,where)=>{const q=bubOf(s,w);if(q)well.push({where,small:q.small,cut:q.cut,in:q.box.l>=-0.5&&q.box.t>=-0.5&&q.box.r<=s.vw+0.5&&q.box.b<=s.vh+0.5});return q;};

async function note(b,P,G){
  await D.openLesson(b,'Openings',/^King's Indian Defense$/);await D.startDemoPaused(b);await D.fwd(b,4);await b.settle(250);const A={in:{ct:'lesson-bubble'}};
  const s0=await W.see(b,A),m=(s0.marks||[])[0],WORD='Fianchetto';await shot(b,G.k+'-note');
  L.say(!!m&&s0.marks.length===1&&/^fianchetto$/i.test(m.t)&&m.ink!==m.round&&m.fs>=12,P+TC+'f a lesson\'s note: '+(s0.marks||[]).length+' word with dots under it ("'+(m?m.t:'none')+'", '+(m?m.fs:'-')+' points, '+(m&&m.ink!==m.round?'in another colour than the words round it':'NO COLOUR OF ITS OWN')+') in "'+(s0.says||'no note').slice(0,90)+'"',{marks:s0.marks,says:s0.says});
  if(!m){return;}
  // the 44 round it, by this file's own arithmetic
  const a=W.area(m,s0.box),pts=[['the middle',a.cx,a.cy],['its top edge',a.cx,a.t+1],['its foot',a.cx,a.b-1],['its left edge',a.l+1,a.cy],['its right edge',a.r-1,a.cy]];const no=[];let s1=null;
  for(let i=0;i<pts.length;i++){const [n,x,y]=pts[i];await W.press(b,x,y);const s=await W.see(b,A);const q=keep(s,WORD,'a lesson\'s note');if(!q)no.push(n);else{if(!s1)s1=s;await W.press(b,q.box.l+q.box.w*0.4,q.box.b-6);}}   /* a second tap, on the line, brings the note back */
  const out=[],took=[];for(const o of [['3 above it',a.cx,a.t-3],['3 under it',a.cx,a.b+3],['6 to its right',a.r+6,a.cy],['6 to its left',a.l-6,a.cy]])if(o[1]>s0.box.l+2&&o[1]<s0.box.r-2&&o[2]>s0.box.t+2&&o[2]<s0.box.b-2&&!(await W.onButton(b,o[1],o[2])))out.push(o);   /* on the bubble, and not on its x or its more tap */
  for(const [n,x,y] of out){await W.press(b,x,y);const s=await W.see(b,A);if(bubOf(s,WORD)){took.push(n);await W.press(b,s.box.l+s.box.w*0.4,s.box.b-6);}}
  L.say(no.length===0&&out.length>=2&&took.length===0&&a.b-a.t>=44&&a.r-a.l>=44,P+TC+'g its tap is '+Math.round(a.r-a.l)+' by '+Math.round(a.b-a.t)+': a press in the middle and just inside each edge opens the line'+(no.length?' BUT NOT AT '+no.join(', '):'')+'; '+out.length+' presses just outside it ('+out.map(x=>x[0]).join(', ')+') keep the note'+(took.length?', BUT '+took.join(', ')+' OPENED IT':''),{a,no,took});
  await shot(b,G.k+'-note-back');
  if(!s1){L.say(false,P+TC+'h the line did not open: no white bubble says "'+lineOf(WORD)+'"',{bubs:s0.bubs});return;}
  const q=bubOf(s1,WORD),x=q.bt.find(z=>/back to the note/i.test(z.n));const foot=same(s0.box,s1.box,['l','w'])&&(G.side?Math.abs(s0.box.t-s1.box.t)<=0.5:Math.abs(s0.box.b-s1.box.b)<=0.5),tall=G.k==='app'?Math.abs(s0.box.h-s1.box.h)<=0.5:s1.box.h>=s0.box.h-0.5;
  const none=!s0.line&&!s1.line&&!!G.side,line=none||same(s0.line,s1.line);   /* his phone held sideways shows no moves line beside the board (B60: the line asked for one there and found none, before and after) */
  L.say(foot&&tall&&!!x&&x.w>=43.5&&x.h>=43.5&&x.top&&/^rgb\(29, 79, 145\)$/.test(q.headInk)&&same(s0.board,s1.board)&&line&&s0.men===s1.men&&s0.men.length>60,P+TC+'h the line opens in the same bubble: "'+q.head+'" over "'+lineOf(WORD)+'"; the bubble '+bx(s0.box)+' and '+bx(s1.box)+'; its x '+(x?x.w+' by '+x.h:'MISSING')+'; the board '+(same(s0.board,s1.board)&&s0.men===s1.men?'and its men as they were':'MOVED')+', '+(none?'no moves line on this screen':'the moves line '+(line?'too':'MOVED')),{s0:s0.box,s1:s1.box,x,ink:q.headInk,line:[s0.line,s1.line],board:[s0.board,s1.board]});
  // back: once by a second tap (done five times above), once by the x
  const s2=await W.see(b,A);await W.press(b,a.cx,a.cy);const s3=await W.see(b,A),x3=(bubOf(s3,WORD)||{bt:[]}).bt.find(z=>/back to the note/i.test(z.n));if(x3)await W.press(b,(x3.l+x3.r)/2,(x3.t+x3.b)/2);const s4=await W.see(b,A);
  L.say(s2.says===s0.says&&same(s0.box,s2.box)&&!!x3&&s4.says===s0.says&&same(s0.box,s4.box)&&(s4.marks||[]).length===1,P+TC+'i a second tap brings the note back, and so does the x: "'+(s4.says||'nothing').slice(0,60)+'" in '+bx(s4.box),{s0:s0.says,s2:s2.says,s4:s4.says});
  const far=await b.page.evaluate(W.LINES,{ct:'lesson-bubble'});const T=TEXTS.all.slice(0,TEXTS.les).map(([w,t])=>[t,marksOf(t).map(q=>[q.at,q.end])]).filter(x=>x[1].length);const many=await b.page.evaluate(W.MANY,{ct:'lesson-bubble-txt',texts:T});
  L.say(!!far&&far.marks===1&&far.letters>30&&far.far<=0.05&&!!many&&many.texts===T.length&&many.texts>=530&&many.marks>=710/* 539 such texts with 722 marks on 25 Dec 2026; they were 577 and 786 when this line was written, before LS35, LS41 and LS42 */&&many.letters>=50000&&many.bad.length===0&&many.side<=1,P+TC+'k no text moves: the dots taken off and put back, the note\'s '+(far?far.letters:0)+' letters move '+(far?far.far:'-')+' at most; '+(many?many.texts:0)+' texts with '+(many?many.marks:0)+' marks ('+(many?many.letters:0)+' letters) break their lines at the same words with them and without (sideways by '+(many?many.side:'-')+' at most)'+(many&&many.bad.length?', BUT FOR '+many.bad.length+': '+ex(many.bad).join(' | '):''),{far,side:many&&many.side,bad:many&&ex(many.bad)});
  // a demo that plays by itself: from the move before, until the word is on the screen
  await D.tapBtn(b,/^Back a move$/,200);await D.tapBtn(b,/^Play or pause$/,0);let up=null;for(let i=0;i<60&&!up;i++){const s=await W.see(b,A);if((s.marks||[]).length===1&&/fianchetto/i.test(s.marks[0].t))up=s;else await b.page.waitForTimeout(80);}
  let p1=null,p2=null,p3=null;if(up){const z=W.area(up.marks[0],up.box);await W.press(b,z.cx,z.cy,200);p1=await W.see(b,A);await b.page.waitForTimeout(3200);p2=await W.see(b,A);await D.tapBtn(b,/^Forward a move$/,400);p3=await W.see(b,A);}
  /* the board is held to the one of this note as it stood at the start (s0): right after the tap the pawn of the last move is still on its way */const stay=!!p2&&p2.men===s0.men;
  L.say(!!up&&!!p1&&!!bubOf(p1,WORD)&&!!bubOf(p2,WORD)&&stay&&p3.men!==p2.men&&!bubOf(p3,WORD)&&p3.says!==s0.says,P+TC+'j a tap on a word never plays a move: on a demo that was playing the line '+(p2&&bubOf(p2,WORD)?'is still up 3.2 seconds later':'IS GONE')+' and the board '+(stay?'waited':'WENT ON')+'; Forward then brings the next note: "'+((p3||{}).says||'').slice(0,50)+'"',{up:!!up,p1:p1&&p1.says,p2:p2&&p2.says,p3:p3&&p3.says,s0:s0.men.length,stay});
}
// a marked word in a box, brought into view and pressed
const pressWord=async(b,A,re)=>{await W.bring(b,A,re);const s=await W.see(b,A);const m=(s.marks||[]).find(x=>re.test(x.t)&&x.rs.length);if(!m)return {s,m:null};const a=W.area(m,s.box);await W.press(b,a.cx,a.cy);return {s,m,a,o:await W.see(b,A)};};
const CARD={in:{ct:'lesson-intro'}};
async function card(b,P,G){
  await b.page.evaluate(()=>localStorage.setItem('ct_tacplace',JSON.stringify({t:'motifs',m:2,s:6})));   // his place: motif 3, idea 7
  await D.openLesson(b,'Openings',/^London System$/);await b.settle(200);
  const WORD='Good or bad bishop';const r=await pressWord(b,CARD,/^good bishop$/i);await shot(b,G.k+'-card-line');const got=(s)=>!!bubOf(s,WORD),up=(s)=>!!s.box&&/Watch the moves/.test(s.says);const q=r.o&&keep(r.o,WORD,'a first card');
  const ways=[];if(q){await W.press(b,q.box.l>12?q.box.l-4:r.o.vw/2,q.box.t>60?q.box.t-30:r.o.vh-6);let s=await W.see(b,CARD);ways.push(['a tap beside it',!got(s)&&up(s)]);
    let z=await pressWord(b,CARD,/^good bishop$/i);await b.page.keyboard.press('Escape');await b.settle(250);s=await W.see(b,CARD);ways.push(['Escape',!!z.o&&got(z.o)&&!got(s)&&up(s)]);
    z=await pressWord(b,CARD,/^good bishop$/i);const x=z.o&&(bubOf(z.o,WORD)||{bt:[]}).bt.find(k=>/^close$/i.test(k.n));if(x)await W.press(b,(x.l+x.r)/2,(x.t+x.b)/2);s=await W.see(b,CARD);ways.push(['the x',!!x&&x.w>=43.5&&x.h>=43.5&&!got(s)&&up(s)]);}
  L.say((r.s.marks||[]).length>=2&&!!q&&ways.length===3&&ways.every(x=>x[1]),P+TC+'l the first card: '+(r.s.marks||[]).length+' words with dots; "'+(r.m?r.m.t:'NOT FOUND')+'" opens "'+(q?q.head:'NOTHING')+'" over the card, and it goes by '+ways.map(x=>x[0]+(x[1]?'':' (NO)')).join(', ')+' while the card stays',{marks:(r.s.marks||[]).map(x=>x.t),ways});
  // the way to Strategy
  const place=()=>b.page.evaluate(()=>localStorage.getItem('ct_tacplace'));const p0=await place();let ok=[],title='',way='';
  for(const by of ['the arrow','the browser\'s Back']){const z=await pressWord(b,CARD,/^good bishop$/i);const k=z.o&&(bubOf(z.o,WORD)||{links:[]}).links[0];if(!k){ok.push([by,false]);continue;}way=k.n;await W.press(b,(k.l+k.r)/2,(k.t+k.b)/2,900);const o=await W.see(b,CARD);await shot(b,G.k+'-strategy-over');title=o.title;
    const words=await b.page.evaluate(()=>{const h=document.elementFromPoint(innerWidth/2,innerHeight/2);let e=h;while(e&&e.parentElement&&e.parentElement.id!=='root'&&e.parentElement!==document.body)e=e.parentElement;return ((e&&e.innerText)||'').replace(/\s+/g,' ');});const there=/^Strategy$/.test(o.title)&&/Good bishop, bad bishop/.test(words)&&/14 of 18/.test(words)&&o.men.split(' ').filter(c=>c!=='.').length===10&&o.board.l>=-0.5&&o.board.r<=o.vw+0.5&&o.board.b<=o.vh+0.5;
    if(by==='the arrow')await D.tapBtn(b,/^Back$/,600);else{try{await b.page.goBack({waitUntil:'commit',timeout:4000});}catch(e){}await b.settle(600);}const s=await W.see(b,CARD);ok.push([by,there&&up(s)&&s.title!=='Strategy'&&s.says===r.s.says,o.title,words.slice(0,80)]);}
  const p1=await place();
  L.say(ok.length===2&&ok.every(x=>x[1])&&/Strategy \u203a$/.test(way)&&p1===p0&&!!p0,P+TC+'m "'+(way||'NO WAY THERE')+'" opens the idea Good bishop, bad bishop over the card ('+(title||'nothing')+'), and '+ok.map(x=>x[0]+(x[1]?' returns to the card':' DOES NOT')).join('; ')+'; his place in Tactics and Strategy '+(p1===p0?'has not moved':'MOVED: '+p0+' and '+p1),{ok,p0,p1});
}
// the list, by its words: for each word of the list the bold line that is that word and nothing else, with its line right under it
const ROWS=(list)=>{const norm=s=>(s||'').replace(/\s+/g,' ').trim(),r1=v=>Math.round(v*10)/10;const leaf=[...document.querySelectorAll('div,span,b')].filter(e=>e.children.length===0&&e.getBoundingClientRect().width>1);let sc=null;const out=list.map(([w,t])=>{const e=leaf.find(x=>norm(x.textContent)===w&&parseInt(getComputedStyle(x).fontWeight)>=700&&norm((x.parentElement||{}).textContent).indexOf(w+t)===0);if(!e)return {w,no:1};if(!sc)for(let p=e.parentElement;p&&p!==document.body;p=p.parentElement)if(/auto|scroll/.test(getComputedStyle(p).overflowY)){sc=p;break;}
    const q=e.parentElement.getBoundingClientRect(),d=e.nextElementSibling,g=document.createRange();g.selectNodeContents(e.parentElement);const k=g.getBoundingClientRect();return {w,t:r1(q.top),b:r1(q.bottom),l:r1(q.left),r:r1(q.right),inkR:r1(k.right),fs:Math.min(parseFloat(getComputedStyle(e).fontSize),d?parseFloat(getComputedStyle(d).fontSize):0),way:/See it in Strategy/.test(norm(e.parentElement.textContent))};});
  const v=sc?sc.getBoundingClientRect():null;return {out,sc:v?{t:r1(v.top),b:r1(v.bottom),l:r1(v.left),r:r1(v.right),st:r1(sc.scrollTop),sh:sc.scrollHeight,ch:sc.clientHeight}:null};};
const TABS=()=>['Squares','Pieces','Symbols','Words'].map(k=>{const e=[...document.querySelectorAll('button')].filter(x=>(x.innerText||'').trim()===k&&x.getBoundingClientRect().width>1).pop();if(!e)return null;const q=e.getBoundingClientRect(),g=document.createRange();g.selectNodeContents(e);const i=g.getBoundingClientRect(),h=document.elementFromPoint(q.left+q.width/2,q.top+2);return {k,l:q.left,t:q.top,h:Math.round(q.height*10)/10,w:Math.round(q.width*10)/10,ink:Math.round(i.width*10)/10,whole:i.left>=q.left-0.5&&i.right<=q.right+0.5,met:!!h&&(h===e||e.contains(h)),fs:parseFloat(getComputedStyle(e).fontSize)};});
async function list(b,P,G){
  await b.home();await b.tile('Discover');await b.settle(500);await b.tapText('Read chess notation');await b.settle(500);const tabs=await b.page.evaluate(TABS);await D.tapBtn(b,/^Words$/,450);await shot(b,G.k+'-words');const A=LIST.map(x=>[x.w,x.t]);const r=await b.page.evaluate(ROWS,A);
  const lost=r.out.filter(x=>x.no).map(x=>x.w),order=r.out.filter(x=>!x.no).every((x,i,a)=>!i||x.t>=a[i-1].b-0.5),out=r.out.filter(x=>!x.no&&(x.inkR>(r.sc?r.sc.r:x.r)+0.5||x.fs<12)).map(x=>x.w),ways=r.out.filter(x=>x.way).length;
  await b.page.evaluate((w)=>{const e=[...document.querySelectorAll('div')].find(x=>x.children.length===0&&x.textContent.trim()===w);for(let p=e;p;p=p.parentElement)if(/auto|scroll/.test(getComputedStyle(p).overflowY)){p.scrollTop=p.scrollHeight;break;}},A.length?A[A.length-1][0]:'');await b.settle(200);await shot(b,G.k+'-words-end');const e=await b.page.evaluate(ROWS,A),last=e.out[e.out.length-1]||{no:1};
  L.say(tabs.every(x=>x&&x.h>=43.95&&x.whole&&x.met&&x.fs>=12)&&tabs.every((x,i)=>!i||x.t>tabs[i-1].t+1||x.l>tabs[i-1].l)&&A.length>=25&&lost.length===0&&order&&out.length===0&&ways===Object.keys(LEADS).length&&!last.no&&last.b<=e.sc.b+0.5&&last.b<=innerH(G)+0.5,P+TC+'n Read chess notation has four tabs ('+tabs.map(x=>x?x.k+' '+x.w+' by '+x.h+(x.whole?'':' CUT'):'MISSING').join(', ')+'); under Words all '+A.length+' words stand in order with their lines'+(lost.length?', BUT FOR '+ex(lost).join(', '):'')+(out.length?', CUT OR SMALL: '+ex(out).join(', '):'')+', '+ways+' with the way to Strategy, and the last one is whole at the end of the scroll ('+(last.no?'NOT FOUND':last.b)+' of '+(e.sc?e.sc.b:'-')+')',{tabs,lost,out,sc:r.sc});
  // and from the list to Strategy and back to where he was: by the last of these ways, brought into view as a finger would (B60: at 320x568 and sideways the end of the list shows none, and nothing was tapped)
  const k=await b.page.evaluate(()=>{const v=[...document.querySelectorAll('span')].filter(x=>/^See it in Strategy/.test((x.textContent||'').trim())&&x.children.length===0&&x.getBoundingClientRect().width>1).pop();if(!v)return null;v.scrollIntoView({block:'center'});const q=v.getBoundingClientRect(),h=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);return h&&(h===v||v.contains(h)||h.contains(v))?{x:q.left+q.width/2,y:q.top+q.height/2}:null;});
  let there=null,ret=null,was=null;if(k){await b.settle(200);was=(await b.page.evaluate(ROWS,A)).sc;await W.press(b,k.x,k.y,900);there=(await W.see(b,{})).title;await D.tapBtn(b,/^Back$/,600);ret=await b.page.evaluate(ROWS,A);}
  L.say(!!k&&!!was&&was.st>0&&there==='Strategy'&&!!ret&&ret.sc&&Math.abs(ret.sc.st-was.st)<=1&&ret.out.every(x=>!x.no),P+TC+'n the way in the list opens '+(there||'NOTHING')+' and Back returns to the list where he was (scrolled '+(ret&&ret.sc?ret.sc.st:'-')+' of '+(was?was.st:'-')+')',{k,there});
}
const innerH=(G)=>G.k==='app'?812:G.k==='se'?568:G.k==='side'?375:1180;
async function strategy(b,P,G){
  await b.page.evaluate(()=>localStorage.removeItem('ct_tacplace'));await b.home();await b.tile('Discover');await b.settle(400);await b.tapText(/^Tactics( & strategy)?$/);await b.settle(500);await b.tapText(/^Strategy$/);await b.settle(400);await b.page.locator('button[aria-label^="Idea "]').last().click();await b.settle(400);await b.page.locator('button[aria-label^="11. "]').last().click();await b.settle(700);
  const A={in:{ct:G.phone?'tactics-lesson':'tactics-strat-text'}},WORD='Pawn chain';const r=await pressWord(b,A,/^chain$/i);await shot(b,G.k+'-strategy-line');const q=r.o&&keep(r.o,WORD,'Strategy');const mine=!!q&&!!r.o.box&&(G.phone?same(q.box,r.o.box):!same(q.box,r.o.box));
  if(q){const x=q.bt[0];await W.press(b,(x.l+x.r)/2,(x.t+x.b)/2);}const s=await W.see(b,A);
  L.say(!!r.m&&(r.s.marks||[]).length>=1&&!!q&&mine&&!bubOf(s,WORD)&&s.says===r.s.says&&same(s.box,r.s.box)&&same(s.board,r.s.board)&&same(r.o.board,r.s.board)&&s.men===r.s.men,P+TC+'o Strategy, idea 11: "'+(r.m?r.m.t:'NO WORD WITH DOTS')+'" opens "'+(q?q.head:'NOTHING')+'" '+(G.phone?'in the lesson\'s own bubble':'in a white bubble over the card')+(q&&!mine?' (NOT SO)':'')+', and the x brings the lesson back; the board '+(r.o&&same(r.o.board,r.s.board)?'does not move':'MOVED'),{marks:(r.s.marks||[]).map(x=>x.t),box:r.s.box,bub:q&&q.box});
}
async function take(G,P){
  const R=require('../drive/review');const b=await G.go('g560-take-'+G.k,R.ownStore(null,['lostB']));let swapped=0,err=null;const WORD='Pin';
  try{await b.ctx.route(u=>/\/app\.js$/.test(u.pathname),async(route)=>{const res=await route.fetch();const t=await res.text();const n=t.replace(/"allowed "/g,()=>{swapped++;return '"allowed a pin and "';});await route.fulfill({response:res,body:n});});
    await b.open();b._ctOwn=['lostB'];await R.openOwn(b,'lostB');await b.settle(500);const A={in:{ct:'sum-coach'}};const r=await pressWord(b,A,/^pin$/i);await shot(b,G.k+'-take');const q=r.o&&keep(r.o,WORD,'Coach\'s take');if(q){const x=q.bt.find(k=>/^close$/i.test(k.n))||q.bt[0];await W.press(b,(x.l+x.r)/2,(x.t+x.b)/2);}
    const s=await W.see(b,A);const had=await D.hasBtn(b,/coach.s take|^more/i);if(had)await b.tapCt('sum-coach-more',350);const m=await W.see(b,A);
    L.say(swapped>0&&!!r.m&&!!q&&!bubOf(s,WORD)&&s.says===r.s.says&&same(s.box,r.s.box)&&(!had||m.box.h>s.box.h+5||m.says!==s.says),P+TC+'p Coach\'s take (served with "allowed a pin and"): "'+(r.m?r.m.t:'NO WORD WITH DOTS')+'" opens "'+(q?q.head:'NOTHING')+'" over the summary and it closes'+(had?', and more still opens the rest':'')+' ('+swapped+' places changed in the served page)',{says:r.s.says,swapped,had});
  }catch(e){err=String(e&&e.message||e).split('\n')[0].slice(0,220);L.say(false,P+TC+'p Coach\'s take could not be read: '+err,err);}
  L.say(b.errs.length===0,P+TC+'z zero app errors in the review',b.errs.slice(0,3));await b.close();
}
const BLK={note,card,list,strategy};
L.run(async()=>{node();if(FILES)return;
  for(const k of GEOS){const G=Object.assign({k},SIZES[k]),P=G.label+' ';well.length=0;const b=await G.go('g560-'+k);await b.open();
    for(const n of BLOCKS){if(!BLK[n])continue;try{await BLK[n](b,P,G);}catch(e){L.say(false,P+TC+' the block '+n+' stopped: '+String(e&&e.message||e).split('\n')[0].slice(0,220),n);}}
    L.say(b.errs.length===0,P+TC+'z zero app errors',b.errs.slice(0,3));await b.close();
    if(BLOCKS.includes('take')&&(k==='app'||k==='side'))await take(G,P);
    const bad=well.filter(x=>x.small<12||x.cut.length||!x.in);if(BLOCKS.some(n=>BLK[n]&&n!=='list'))L.say(well.length>=1&&bad.length===0,P+TC+'q '+well.length+' readings of a line in the white bubble: '+(bad.length?bad.length+' CUT, SCROLLED, OFF THE SCREEN OR UNDER 12 POINTS: '+ex(bad).map(x=>x.where+' '+x.small+' '+x.cut.join('/')).join('; '):'each whole on the screen, in type of 12 points or more'),{bad:ex(bad)});}
},'560-a-chess-word-says-what-it-means');
