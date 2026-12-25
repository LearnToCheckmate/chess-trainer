'use strict';
// GEOMETRY: his phone (kunal761, 375x761, R19) for every part; the two screens' layout again at 320x568 (se), on the phone held sideways with its real insets (w812h375) and on a computer
//   (w1280h800), because the photo, its frame and the buttons share one screen and may not be cut on any of them. What is read out of a picture does not depend on the size.
// INPUT SPACE: the reader's own file in node; the service worker alone in node; the app signed out and signed in as a player, with pictures this gate takes itself (gates/drive/boardcam.js): a
//   phone's screenshot, a photo of a screen at a slant, a printed diagram, each with the app's own pieces or a font's; a picture with no board, a wooden board; no connection before and after
//   the first scan. NEVER VISITS: the phone's camera and its photo sheet, Safari, a real photo (his three stand in the gallery), other makers' pieces (none is in the repository: how the
//   reader does on pieces it has never seen is measured by gates/board-reader/measure.js and stands in gates/board-reader/figures.json, which block R holds to the file that ships).
// THE ENGINE BRANCH, STATED: ct_pool '3'; no line here reads a move or a number of the engine's.
// gates/regress/580-the-phone-reads-a-photo-of-a-board.js - PHOTO TO BOARD IS READ ON THE PHONE, WITH NO OUTSIDE SERVICE. TC-SC5a..w, US-R395.
//
// WHY [batch 18 #557 B18, SC5; jobs/the-phone-reads-a-photo-of-a-board-itself-2026-12-23; his answer 281 A of 23 Dec 2026]: Google does not allow Gemini in an app that people under 18 are
// likely to use, so since SC4 no player could turn a photo into a board. Now the phone reads the picture itself: free, private, with no connection, at any age. The app finds the board and
// shows the photo with its frame; a corner is dragged where the guess is wrong; the 64 squares are named by a small network in a file of its own (board-reader-1.js), and Check the board
// marks the squares it is least sure of. No service reads a photo any more: the outside reading left the app with the day this file met its bar.
//
//  R (plain Node, the reader's file; CT_READER names another copy)
//    TC-SC5a  the file is 2,000,000 bytes or less, holds no word a request is made with, and reads a picture in a place that has none of them (no window, no fetch). Its sums are done two
//             ways, by a small WebAssembly program where the browser can run it (his phone) and in plain JavaScript where it cannot: both give the same chances.
//    TC-SC5b  figures.json is the measurement of this very file (its md5) and meets the bar: 99 of 100 squares on screenshots, 97 on photos of a screen and on printed
//             diagrams, counted on the sets SETS.tsv keeps apart and on none it was trained on. A reader that has not been measured, or is under the bar, does not go in.
//    TC-SC5c  every set trained on may be: none is under a share-alike or copyleft license or under none that can be named (so not Merida: question 310), each is named with its license, its maker and its source, the privacy page's
//             Credits names each maker, and no maker's file is in the repository.
//    TC-SC5d  the board as a whole: two white kings become one, a pawn on an end row goes, a third rook gives way, and a square the network is sure of stays; one of which it cannot tell stays marked; the side is told
//             from the pieces.
//    TC-SC5e  the finder and the frame: a drawn board at a slant is found with every corner within 1.5 hundredths of its side, also with a shadow and a glare across it; corners 2.5 hundredths off are put right; a picture with no board
//             is said to have none. Under a thumb the network does not take a square for empty.
//    TC-SC5u  [SS11 of batch 18's final read, B43] pictures with no board (one grey, a grain, a window frame, soft clouds), read in each of the four ways the app reads them, give no position by the app's own rule:
//             out of a grey wall came a white king on g1 and a black one on g8.
//    TC-SC5v  [SS8] the app's own loop over the four ways (scanFindRead out of chess.jsx, over readings written here): a sure reading is the only one made; one that is not sure is made again up to four times and the
//             surest is taken; none sure enough is no board, and a turned one has to be surer than one read as it lies; Close between two readings ends it. (In the browser: block T.)
//  W (plain Node, sw.js through gates/drive/worker.js; CT_SW names another copy)
//    TC-SC5f  the reader's file is asked for neither at the install nor behind it; once the page has asked for it, it is kept, and it is there with no network.
//  A (the app at his phone, signed out)
//    TC-SC5g  New game has Scan with camera and Upload a photo, 44 to a finger, against all three opponents; the reader's file has not been asked for; a tap asks nobody to sign in.
//    TC-SC5h  a screenshot opens Find the board: the frame lies on the board (every handle within 2 hundredths of its side), the picture is whole.
//    TC-SC5i  Read the board gives the position of the screenshot, square for square, the way the picture shows it, in 2 seconds or less at his phone's speed (the page's processor held to a
//             quarter, gate 147's way; the best of three).
//    TC-SC5j  from the tap to the board, the page made ONE request: the reader's file, from the app's own address; nothing was sent anywhere. The second scan makes none.
//    TC-SC5k  a photo of a screen at a slant and a printed diagram are read, 62 or more of 64 squares right, and at least two of three wrong squares are marked (on these two; over the 288
//             pictures of figures.json 54 of the 119 wrong squares are: the mark is a help, not a promise).
//    TC-SC5l  a wrong guess costs one drag: a corner pulled away stays where it was put; let go near its place it is put right, and the position is read.
//    TC-SC5m  a picture with no board says so and gives the frame to set; read all the same, and a wooden board, it says plainly that wooden boards cannot be read yet and offers to set
//             the board up by hand, which opens an empty Check the board.
//    TC-SC5n  where the pieces do not tell, the app asks which side is at the bottom of the picture, and the answer turns the board.
//  T (the app at his phone) [SS8 of batch 18's final read, B43]
//    TC-SC5v  a picture that lies on its side, or upside down, as a phone held flat over a book stores it: the position is read as from the upright one, a screenshot and a photo of a screen; where the pieces do not
//             tell the side, the picture is stood upright with its frame before the app asks which side is at its bottom.
//  O (the app at his phone, the real service worker, the connection cut)
//    TC-SC5o  after one scan with a connection the app is opened again with none, and a scan works, the reader's file coming out of the worker's keeping.
//    TC-SC5p  a first scan with no connection says in one line that the first one needs it; with the connection back the same picture is read.
//    TC-SC5t  a picture that is ready only after New game was left (the reader's file held back) opens nothing over the page he went to; New game opened again carries nothing of it.
//  P (signed in as a player)
//    TC-SC5q  the same two buttons, no window in between, and the outside reading (a double of the one cloud call) is not asked.
//  S (the two screens at every size)
//    TC-SC5r  Find the board: the picture and its four handles are whole on the screen, each handle and each button 44 or more, nothing under 12 points, no words cut, nothing scrolls, in its
//             three states; the picture stands in one place in all three. Check the board carries its marks.
//    TC-SC5w  [SS10] held sideways, a picture wider than it is high lies between the phone's two side strips with the button beside it, and a handle on its very edge does too.
//    TC-SC5s  zero app errors, every launch.
// CT_G580_ONLY=R,W,A,T,O,P,S picks blocks; CT_G580_GEOS the sizes of block S.
// CONTROL-RECORD: bcf0156f 2026-12-24 total=22 red=1 scope=env:CT_G580_ONLY=R,W how=#557 QA49 (batch 18, B17), in Node, no browser: gates/pairs/jobs/the-phone-reads-a-photo-of-a-board-itself-2026-12-23.json, break the-reader-comes-with-the-app: the service worker fetches the reader's file behind every install, so everybody downloads it and not only who scans - red: TC-SC5f; the code as it stands 22 of 22 in the same scope
// CONTROL-RECORD: ae30ffff 2026-12-25 total=7 red=5 scope=env:CT_G580_ONLY=T,trial:bcd870338a3a how=#557 batch 18, B43, in a browser: the break a-picture-on-its-side-is-read-as-it-lies: TC-SC5v red
// CONTROL-RECORD: ae30ffff 2026-12-25 total=7 red=1 scope=env:CT_G580_ONLY=T,trial:9d2af3ffed53 how=#557 batch 18, B43, in a browser: the break the-picture-is-not-stood-upright: TC-SC5v red
// CONTROL-RECORD: ae30ffff 2026-12-25 total=9 red=2 scope=env:CT_G580_ONLY=S CT_G580_GEOS=w812h375,trial:059613d21916 how=#557 batch 18, B43, in a browser: the break a-wide-picture-lies-under-the-strip: TC-SC5r TC-SC5w red
const fs=require('fs'),path=require('path'),vm=require('vm'),crypto=require('crypto');const L=require('../lib');
const ROOT=path.join(__dirname,'..','..'),READER=process.env.CT_READER||path.join(ROOT,'board-reader-1.js'),SW=process.env.CT_SW||path.join(ROOT,'sw.js'),BR=path.join(ROOT,'gates','board-reader');
const ONLY=(process.env.CT_G580_ONLY||'R,W,A,T,O,P,S').split(',');const one=e=>String(e&&e.message||e).split('\n')[0].slice(0,160);
const BAR={shot:99,photo:97,print:97};
const MID='r1bq1rk1/pp2bppp/2n1pn2/3p4/2PP4/2N2N2/PP2BPPP/R1BQ1RK1',END='8/8/3k4/8/3r4/8/2K5/8',OPERA='r3kb1r/p2nqppp/5n2/1B2p1B1/4P3/1Q6/PPP2PPP/2KR3R',START='rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR';

// ════════ the reader's file ════════
function load(file){const m={exports:{}};const ctx={module:m,exports:m.exports,Buffer,console};vm.runInNewContext(fs.readFileSync(file,'utf8'),ctx,{filename:file});return m.exports;}   // no window, no fetch, no timers, no require
// a board drawn by arithmetic: squares only, at a slant, on a grey ground, with a soft edge
function drawn(w,h,q){const g=new Float32Array(w*h).fill(118);const inv=(px,py)=>{let u=0.5,v=0.5;for(let k=0;k<12;k++){const P=quad(q,u,v),A=quad(q,u+1e-4,v),B=quad(q,u,v+1e-4);const a=(A[0]-P[0])/1e-4,b=(B[0]-P[0])/1e-4,c=(A[1]-P[1])/1e-4,d=(B[1]-P[1])/1e-4,D=a*d-b*c;const ex=px-P[0],ey=py-P[1];u+=(d*ex-b*ey)/D;v+=(a*ey-c*ex)/D;}return [u,v];};
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){let s=0,n=0;for(const oy of [0.25,0.75])for(const ox of [0.25,0.75]){const [u,v]=inv(x+ox,y+oy);n++;s+=u>=0&&u<1&&v>=0&&v<1?((Math.floor(u*8)+Math.floor(v*8))%2?92:222):118;}g[y*w+x]=s/n;}return g;}
function quad(q,u,v){const [x0,y0]=q[0],[x1,y1]=q[1],[x2,y2]=q[2],[x3,y3]=q[3],dx1=x1-x2,dx2=x3-x2,sx=x0-x1+x2-x3,dy1=y1-y2,dy2=y3-y2,sy=y0-y1+y2-y3,D=dx1*dy2-dx2*dy1,gg=(sx*dy2-dx2*sy)/D,hh=(dx1*sy-sx*dy1)/D,z=gg*u+hh*v+1;return [((x1-x0+gg*x1)*u+(x3-x0+hh*x3)*v+x0)/z,((y1-y0+gg*y1)*u+(y3-y0+hh*y3)*v+y0)/z];}
function R(){
  let text='',size=0,X=null,err='';try{text=fs.readFileSync(READER,'utf8');size=Buffer.byteLength(text);X=load(READER);}catch(e){err=one(e);}
  L.say(!!X&&typeof X.read==='function'&&typeof X.find==='function'&&X.bytes>50000,'TC-SC5a PRECONDITION board-reader-1.js loads in a bare place and carries its weights ('+(X?X.bytes+' weights as bytes, trained: '+JSON.stringify(X.trained):err)+')',{err,size});if(!X)return;
  const asks=['fetch(','XMLHttpRequest','sendBeacon','WebSocket','EventSource','importScripts','import(','new Image','createElement','http:','https:','navigator'].filter(w=>text.includes(w));
  L.say(size>0&&size<=2000000&&asks.length===0,'TC-SC5a the file is '+size+' bytes (2,000,000 or less) and holds no word a request is made with ('+(asks.join(', ')||'none')+')',{size,asks});
  {let live=null;try{live=require('child_process').execFileSync('git',['-C',ROOT,'show','origin/main:board-reader-1.js'],{maxBuffer:1<<24,stdio:['ignore','pipe','ignore']});}catch(e){}
   if(live)L.say(live.toString('utf8')===text,'TC-SC5a the reader the website has under this name is this very one: phones keep the file, so a changed one takes the next number (board-reader-2.js) and never this name',{live:live.length,here:size});
   else L.note('TC-SC5a origin/main has no reader under this name (or there is no git here), so no phone keeps another one');}
  {let sd=7;const rnd=()=>{sd=(sd*1103515245+12345)&0x7fffffff;return sd/0x7fffffff;},C=X.CROP,Q=[];for(let k=0;k<12;k++){const a=rnd(),b=rnd(),q=new Float32Array(C*C);for(let i=0;i<q.length;i++)q[i]=Math.max(-0.2,Math.min(1.2,0.5+0.7*Math.sin((i%C)*a+Math.floor(i/C)*b)+0.2*(rnd()-0.5)));Q.push(q);}
   const go=(on)=>{const u=X.quick(on);return {u,o:Q.map(q=>Array.from(X._answer(q)))};};const p=go(false),q=go(true);let d=0;p.o.forEach((r,i)=>r.forEach((v,c)=>{d=Math.max(d,Math.abs(v-q.o[i][c]));}));
   L.say(p.u===false&&q.u===true&&d<=1e-4,'TC-SC5a the quick sums (WebAssembly) run here and give the same chances as the plain ones: '+d.toExponential(1)+' apart at most (0.0001) over '+Q.length+' squares',{plain:p.u,quick:q.u,d});}
  // TC-SC5b: the figures are this file's, on sets kept apart, and the switch goes by them
  const rows=fs.readFileSync(path.join(BR,'SETS.tsv'),'utf8').split('\n').filter(l=>l&&!l.startsWith('#'));const head=rows[0].split('\t'),sets=rows.slice(1).map(l=>Object.fromEntries(l.split('\t').map((v,i)=>[head[i],v])));const role=r=>sets.filter(s=>s.role===r).map(s=>s.id);
  let F=null;try{F=JSON.parse(fs.readFileSync(path.join(BR,'figures.json'),'utf8'));}catch(e){err=one(e);}const md5=crypto.createHash('md5').update(text).digest('hex');
  const learned=(X.trained&&X.trained.sets)||[];
  const have=!!F&&!!F.reader&&F.reader.md5===md5,seen=F?F.pictures.sets.filter(s=>learned.includes(s)):[],apart=F?F.pictures.sets.filter(s=>role('test').includes(s)):[];
  const g=k=>F&&F.groups['kind:'+k]?F.groups['kind:'+k].percent:null;const under=have?Object.keys(BAR).filter(k=>!(g(k)>=BAR[k])):Object.keys(BAR);const said=have?'screenshots '+g('shot')+', photos of a screen '+g('photo')+', printed diagrams '+g('print')+' of 100 squares right; the bar is 99, 97 and 97'+(under.length?', under it on '+under.join(', '):', met'):(F?'figures.json is of another file ('+F.reader.md5.slice(0,12)+', this one is '+md5.slice(0,12)+')':'this file has not been measured ('+err+')');
  L.say(have&&under.length===0,'TC-SC5b the reader in the app meets the bar: '+said,{have,under});
  if(have)L.say(learned.length>=20&&F.pictures.sets.length>=4&&apart.length===F.pictures.sets.length&&seen.length===0&&F.pictures.n>=200,'TC-SC5b they were counted on '+F.pictures.n+' pictures of sets it was never trained on ('+F.pictures.sets.join(', ')+'; of its '+learned.length+' training sets among them: '+(seen.join(', ')||'none')+')',{seen,apart,learned:learned.length});
  if(have){const b=F.beside,bs=b?b.pictures.sets:[],at=s=>b&&b.groups['set:'+s]?b.groups['set:'+s].percent:null;L.say(!!b&&b.reader===md5&&bs.includes('app-classic')&&bs.every(s=>!learned.includes(s)&&!F.pictures.sets.includes(s)&&role('dev').includes(s)),'TC-SC5b the app\'s Classic and the other sets it may not learn from are measured beside them, in neither the training nor the bar ('+bs.map(s=>s+' '+at(s)).join(', ')+')',{bs,reader:b&&b.reader});}
  if(have){let P=[];try{P=JSON.parse(fs.readFileSync(path.join(BR,'real-pictures.json'),'utf8')).pictures;}catch(e){}const r=F.real,o=r&&r.groups.all;L.say(!!o&&r.reader===md5&&P.length>=5&&o.pics===P.length&&o.percent>=97&&o.notFound===0,'TC-SC5b '+P.length+' real pictures, screenshots and photos of a screen nobody made for this (real-pictures.json), are counted beside them: '+(o?o.right+' of '+o.sq+' squares right, every board found':'not counted'),{o});}
  if(have){const c=F.cannot||{pictures:{n:0}},all=F.groups.all,app=fs.readFileSync(path.join(ROOT,'chess.jsx'),'utf8'),num=(n)=>+((new RegExp('\\b'+n+'=([\\d.]+)')).exec(app)||[])[1],K=num('SCAN_KNOWN'),KT=num('SCAN_TURNED');L.say(c.reader===md5&&c.pictures.n>=50&&c.mostKnown+0.05<=K&&all.leastKnown-0.05>=K&&c.mostTurned+0.1<=KT&&KT>=K,'TC-SC5b the app\'s bound for a board it cannot read ('+K+') lies clear of both sides: the pieces on '+c.pictures.n+' pictures of real boards are named with '+c.mostKnown+' at the most, those on the pictures of the bar with '+all.leastKnown+' at the least; and the one for a picture read turned ('+KT+') clear of the '+c.mostTurned+' that such boards reach in the surest of three more ways',{K,KT,most:c.mostKnown,turned:c.mostTurned,least:all.leastKnown,reader:c.reader});}
  // TC-SC5c: what it was trained on
  const copyleft=/\bA?GPL|\bLGPL|\bSA\b|share.?alike|copyleft|none that can be named/i;const trained=sets.filter(s=>learned.includes(s.id));
  const bad=trained.filter(s=>copyleft.test(s.license)||s.role!=='train').map(s=>s.id+' ('+s.license+')'),bare=trained.filter(s=>!s.license||!s.maker||!s.source).map(s=>s.id);
  L.say(trained.length===learned.length&&learned.length>=20&&bad.length===0&&bare.length===0,'TC-SC5c each of the '+learned.length+' sets it was trained on stands in SETS.tsv with its license, maker and source, and none is under a share-alike or copyleft license or under none that can be named (against the rule: '+(bad.join('; ')||'none')+'; without one of the three: '+(bare.join(', ')||'none')+')',{bad,bare});
  const page=fs.readFileSync(path.join(ROOT,'privacy.html'),'utf8'),credits=page.slice(page.indexOf('<h2>Credits'),page.indexOf('<h2>Contact')).replace(/<!--[\s\S]*?-->|<[^>]*>/g,' '),STOP=/^(the|and|fonts?|team|project|authors|inc|contributors|icons|symbols|line|material)$/i;
  const named=s=>s.maker.split(/[^\p{L}\p{N}.]+/u).filter(w=>w.length>=4&&!STOP.test(w)).some(w=>credits.includes(w)),ours=s=>/^this repository's own/.test(s.license),unnamed=trained.filter(s=>!ours(s)&&!named(s)).map(s=>s.id+' ('+s.maker+')');
  L.say(credits.length>300&&trained.some(s=>!ours(s))&&unnamed.length===0,'TC-SC5c the privacy page\'s Credits names the maker of each of them ('+(unnamed.join('; ')||'none is missing')+')',unnamed);
  const files=fs.readdirSync(BR).filter(f=>/\.(svg|png|jpe?g|ttf|otf|woff2?|npz|gray)$/i.test(f));
  L.say(files.length===0,'TC-SC5c no maker\'s piece, picture or font file stands in gates/board-reader ('+(files.join(', ')||'none')+')',files);
  // TC-SC5d: the board as a whole, on chances written here
  const C=X.CLASSES,at=(sq)=>(8-(+sq[1]))*8+'abcdefgh'.indexOf(sq[0]);const chances=(pl,twist)=>{const p=new Float32Array(832).fill(0.002);let i=0;for(const ch of pl.replace(/\//g,'')){if(/\d/.test(ch)){for(let k=0;k<+ch;k++)p[(i++)*13]=0.976;}else p[(i++)*13+C.indexOf(ch)]=0.976;}
    for(const [sq,o] of Object.entries(twist||{})){const a=at(sq);for(let c=0;c<13;c++)p[a*13+c]=0.002;for(const [ch,v] of Object.entries(o))p[a*13+(ch==='.'?0:C.indexOf(ch))]=v;}return p;};
  const put=(g)=>X.placement(g);const w0=X.whole(chances(MID));
  L.say(put(w0.grid)===MID,'TC-SC5d a board the network is sure of is left as it is ('+put(w0.grid)+')',put(w0.grid));
  const two=X.whole(chances(MID,{d1:{K:0.55,Q:0.42}})),pawn=X.whole(chances(MID,{h8:{p:0.6,'.':0.3}})),third=X.whole(chances(MID,{e2:{R:0.5,B:0.46}})),sure=X.whole(chances(MID,{b1:{Q:0.976}}));
  const get=(w,sq)=>C[w.grid[at(sq)]]||'';const kings=w=>Array.from(w.grid).filter(v=>v===6).length;
  L.say(get(two,'d1')==='Q'&&kings(two)===1&&two.sure[at('d1')]<=0.5,'TC-SC5d two white kings become one: the less sure of them takes its next answer and is marked (d1 '+get(two,'d1')+', '+kings(two)+' white king, sure '+two.sure[at('d1')].toFixed(2)+')',{d1:get(two,'d1'),kings:kings(two)});
  L.say(get(pawn,'h8')===' '&&get(third,'e2')==='B','TC-SC5d a pawn on an end row goes and a third rook gives way to the bishop it nearly was (h8 "'+get(pawn,'h8')+'", e2 '+get(third,'e2')+')',{h8:get(pawn,'h8'),e2:get(third,'e2')});
  {const half={'.':0.5};for(const c of C)if(c.trim())half[c]=0.5/12;const S=['f3','e4','b7','g6','c5','h1','a5','d4','b8','e1'].map(s=>X.whole(chances(MID,{[s]:half})).sure[at(s)]);L.say(S.every(v=>v<0.9),'TC-SC5d a square of which the network cannot tell (half nothing, half any piece) stays marked, whatever the rest of the board says, on all ten squares asked (the surest '+Math.max(...S).toFixed(2)+')',S.map(v=>+v.toFixed(2)));}
  L.say(get(sure,'b1')==='Q','TC-SC5d (must not) a second queen the network is sure of stays, seldom as it is (b1 '+get(sure,'b1')+')',get(sure,'b1'));
  const sd=(pl,turn)=>{const g=Array.from(X.whole(chances(pl)).grid);return X.side(turn?X.turned(g):g).down;};
  L.say(sd(MID)==='w'&&sd(MID,1)==='b'&&sd(START)==='w'&&sd(OPERA,1)==='b'&&sd(END)===null,'TC-SC5d the side at the bottom is told from where the pieces stand, and left open where they do not tell (middlegame '+sd(MID)+', the same turned '+sd(MID,1)+', the first position '+sd(START)+', a rook ending '+sd(END)+')',{mid:sd(MID),turned:sd(MID,1),end:sd(END)});
  // TC-SC5e: the finder and the frame, on squares drawn by arithmetic
  const q=[[92,70],[548,96],[520,498],[64,452]],S=Math.hypot(q[1][0]-q[0][0],q[1][1]-q[0][1]),pic=drawn(620,560,q),far=c=>Math.max(...c.map((p,i)=>Math.hypot(p[0]-q[i][0],p[1]-q[i][1])))/S*100;const f=X.find(pic,620,560);
  L.say(f.found===true&&far(f.corners)<=1.5,'TC-SC5e a board at a slant is found, its corners '+(f.found?far(f.corners).toFixed(2):'NOT FOUND')+' hundredths of its side off at most (1.5)',f.corners);
  const lit=new Float32Array(pic.length);for(let y=0;y<560;y++)for(let x=0;x<620;x++){const d=Math.hypot(x-250,y-330);lit[y*620+x]=Math.min(255,pic[y*620+x]*(x+y*0.6<430?1:0.3)+130*Math.exp(-d*d/33800));}const fl=X.find(lit,620,560);
  L.say(fl.found===true&&far(fl.corners)<=1.5,'TC-SC5e the same board with a shadow over half of it and a lamp\'s glare in its middle is found too, '+(fl.found?far(fl.corners).toFixed(2):'NOT FOUND')+' hundredths off at most (1.5)',{found:fl.found,score:fl.score,inside:fl.inside});
  const rough=[[q[0][0]+10,q[0][1]-8],[q[1][0]-9,q[1][1]+10],[q[2][0]+8,q[2][1]+9],[q[3][0]-11,q[3][1]-6]],r=X.refine(pic,620,560,rough);
  L.say(far(rough)>2&&far(r)<=0.6,'TC-SC5e corners set '+far(rough).toFixed(2)+' hundredths off are put right by the squares themselves, to '+far(r).toFixed(2)+' (0.6)',r);
  const cloud=new Float32Array(620*560);for(let y=0;y<560;y++)for(let x=0;x<620;x++)cloud[y*620+x]=128+60*Math.sin(x/71)*Math.cos(y/57)+30*Math.sin((x+y)/39);const n=X.find(cloud,620,560),nr=X.refine(cloud,620,560,q);
  L.say(n.found===false&&n.corners.length===4&&nr===q,'TC-SC5e (must not) in a picture with no board none is found, four corners to start from are given, and a frame laid on it is left alone',{found:n.found,corners:n.corners});
  // a square under a thumb: nobody can tell what stands there, and the network has to know that. Ovals of a skin's and a glove's greys over a light and a dark square, drawn by arithmetic
  {const Z=X.CROP,m=(Z-1)/2,ask=(own,tone,rx)=>{const s=new Float32Array(Z*Z);for(let y=0;y<Z;y++)for(let x=0;x<Z;x++){let v=(Math.abs(x-m)<16)===(Math.abs(y-m)<16)?own:1-own;const dx=(x-m-1.5)/(rx*32),dy=(y-m)/((rx+0.04)*32);if(tone&&Math.hypot(dx,dy)<1)v=tone*(1.08-0.24*Math.hypot(dx+0.1,dy+0.2)**2);s[y*Z+x]=v-0.5;}return X._answer(s)[0];};
   const lids=[];for(const own of [0.05,0.95])for(const tone of [0.15,0.3,0.4,0.5,0.6,0.7,0.8,0.9])for(const rx of [0.52,0.62])lids.push(ask(own,tone,rx));const under=lids.filter(v=>v<0.7).length,bare=[0.05,0.95].map(o=>ask(o,0,1));
   L.say(under>=20&&bare.every(v=>v>=0.7),'TC-SC5e under a thumb the network does not take a square for empty: its chance for that is under 0.7, where Check the board marks it, on '+under+' of '+lids.length+' ovals over a light and a dark square (20), and '+bare.map(v=>v.toFixed(2)).join(' and ')+' on the two squares with nothing over them (0.7 or more)',{lids:lids.map(v=>+v.toFixed(2)),bare});}
  // TC-SC5u: no board in the picture (SS11). The app's own rule, out of chess.jsx, on what the reader says of it in each of the four ways the app reads a picture it is not sure of
  {const app=fs.readFileSync(process.env.CT_SRC||path.join(ROOT,'chess.jsx'),'utf8'),line=(re)=>(re.exec(app)||[''])[0];let rule=null,no='';try{rule=new Function([/^const SCAN_SURE=.*$/m,/^function scanKnown\(.*$/m,/^function scanPoor\(.*$/m].map(line).join('\n')+'\nreturn {known:scanKnown,poor:scanPoor};')();}catch(e){no=one(e);}
   let sd=7;const rnd=()=>{sd=(sd*1103515245+12345)&0x7fffffff;return sd/0x7fffffff;},W=900,H=680,PICS={'one grey':()=>139,'a grain':()=>120+30*rnd(),'a window frame':(x,y)=>(Math.abs(x-450)<14||Math.abs(y-340)<14)?230:110,'soft clouds':(x,y)=>130+60*Math.sin(x/110)*Math.cos(y/90)},out=[];
   for(const k in PICS){const g=new Float32Array(W*H);for(let y=0;y<H;y++)for(let x=0;x<W;x++)g[y*W+x]=PICS[k](x,y);const c=X.find(g,W,H).corners;let known=0,what='';for(let t=0;t<4&&rule;t++){const r=X.read(g,W,H,c.slice(t).concat(c.slice(0,t))),v=rule.known(r.grid.map(q=>q?X.CLASSES[q]:''),r.top);if(v>=known){known=v;what=put(r.grid);}}out.push({k,known:+known.toFixed(2),what,poor:!!rule&&rule.poor(known,false)});}
   L.say(!!rule&&out.length===4&&out.every(x=>x.poor),'TC-SC5u a picture with no board gives no position: '+(rule?out.map(x=>x.k+' '+(x.poor?'is not a reading':'IS HANDED OUT AS '+x.what)+' ('+x.known+')').join(', '):'THE APP\'S RULE IS NOT FOUND '+no),out);}
}
// ════════ the app's loop over the four ways a picture can lie (SS8) ════════
async function LOOP(){const app=fs.readFileSync(process.env.CT_SRC||path.join(ROOT,'chess.jsx'),'utf8'),line=(re)=>(re.exec(app)||[''])[0],a=app.indexOf('  const scanFindRead=()=>{'),z=app.indexOf('    read(0);};\n',a),out=[];let no='';
  const Q=[[0,0],[9,0],[9,9],[0,9]],go=(name,knowns,side,close)=>new Promise(done=>{const asked=[],was=[];let sf={corners:Q,busy:false};const pic={g:1,w:9,h:9,cv:{}},ref={current:pic};
    const R={CLASSES:' PNBRQKpnbrqk',read:(g,w,h,c)=>{const k=Q.findIndex(p=>p[0]===c[0][0]&&p[1]===c[0][1]);asked.push(k);if(close===asked.length)ref.current=null;const v=knowns[k],grid=new Array(64).fill(0),top=new Array(64).fill(1);grid[0]=6;grid[1]=12;if(v!=='kings')grid[2]=1;top[0]=top[1]=top[2]=v==='kings'?0.7:v;return {grid,top,sure:new Array(64).fill(1)};},side:()=>({down:side})};
    try{new Function('window','scanFind','setScanFind','scanPicRef','scanFindDone','scanLocalFens','scanUpright',[/^const SCAN_SURE=.*$/m,/^function scanKnown\(.*$/m,/^function scanPoor\(.*$/m].map(line).join('\n')+'\n'+app.slice(a,z+15)+'\nscanFindRead();')({CTBoardReader:R},sf,(f)=>{sf=f(sf);if(!sf.busy)was.push(sf.stage+(sf.src?' '+sf.src:''));},ref,(x,flip)=>was.push('board, '+(flip?'Black':'White')+' below'),()=>({w:{},b:{}}),(p,c,k)=>({g:1,w:9,h:9,cv:{toDataURL:()=>'turned '+k},corners:c}));}catch(e){no=no||one(e);}
    setTimeout(()=>{out.push(name+': '+(asked.length||'no')+' read, '+(was.join(' then ')||'nothing'));done();},130);});
  if(a<0||z<0)no='not found in chess.jsx';else{await go('sure at once',[.95,.5,.5,.5],'w');await go('on its side',[.57,.62,.48,.98],'b');await go('upside down',[.63,.49,.98,.58],'w');await go('pieces it knows less, upright',[.72,.5,.6,.5],'w');await go('wood',[.3,.4,.57,.2],'w');await go('turned, and not sure enough',[.63,.5,.72,.5],'w');await go('two bare kings',['kings','kings','kings','kings'],'w');await go('no side told, on its side',[.5,.97,.5,.5],null);await go('no side told, upright',[.97,.5,.5,.5],null);await go('closed after the second',[.5,.5,.97,.5],'w',2);}
  const WANT=['sure at once: 1 read, board, White below','on its side: 4 read, board, Black below','upside down: 3 read, board, White below','pieces it knows less, upright: 4 read, board, White below','wood: 4 read, poor','turned, and not sure enough: 4 read, poor','two bare kings: 4 read, poor','no side told, on its side: 2 read, side turned 1','no side told, upright: 1 read, side','closed after the second: 2 read, nothing'];
  L.say(!no&&out.length===WANT.length&&WANT.every((w,i)=>w===out[i]),'TC-SC5v the app\'s loop: '+(no||out.join('; ')),out.filter((x,i)=>x!==WANT[i]));}
// ════════ the worker ════════
async function W(){const D=require('../drive/worker');const w=D.worker(SW,(a)=>D.file('['+a+']',{etag:'"1"'}));await w.install();await w.activate();await w.keep();const before=w.asked.filter(a=>/board-reader/.test(a)),kept0=w.kept().filter(a=>/board-reader/.test(a));
  L.say(w.asked.length>=8&&before.length===0&&kept0.length===0,'TC-SC5f neither the install nor what comes behind it asks for the reader\'s file ('+w.asked.length+' files asked for, of them the reader: '+before.length+')',w.asked);
  const a=await w.ask('./board-reader-1.js','no-cors');await w.rest();w.net(()=>{throw new TypeError('Failed to fetch');});w.sleep();const n=w.asked.length,c=await w.ask('./board-reader-1.js','no-cors');
  L.say(a.t==='[./board-reader-1.js]'&&w.kept().includes('./board-reader-1.js')&&c.t==='[./board-reader-1.js]'&&w.asked.length===n,'TC-SC5f once the page has asked for it, it is kept, and it is handed out with no network and nothing asked for (first "'+a.t+'", then with no network "'+c.t+'")',{first:a,after:c});}

// ════════ the app ════════
const CAM=require('../drive/boardcam');const web=u=>/^(https?|wss?):/.test(u);
// every request of the page from its first on: address, method and whether it carries anything
const watch=(b)=>{const all=[];b.page.on('request',r=>{const u=r.url();if(web(u)){let body=null;try{body=r.postData();}catch(e){body='?';}all.push({u,m:r.method(),body:body?String(body).length:0});}});return all;};
const own=(b,r)=>r.u.startsWith(b.url);const short=(b,r)=>r.m+' '+(own(b,r)?'./'+r.u.slice(b.url.length):r.u.slice(0,70))+(r.body?' carrying '+r.body:'');
const open=async(geo,name,o)=>{const b=await L.launch(L.geoOpts(Object.assign({geo,name:'g580-'+name,dev:false},o||{},{store:Object.assign({ct_pool:'3'},(o&&o.store)||{})})));b.reqs=watch(b);await b.open();return b;};
const P=()=>require('../drive/play'),S=()=>require('../drive/scan');
const newGame=async(b,st)=>{await P().states[st||'setup'](b);await b.settle(300);};
const zero=(b,geo,tag)=>L.say(b.errs.length===0,geo+' TC-SC5s '+tag+': zero app errors',b.errs.slice(0,3));
const shut=async(b)=>{await b.page.evaluate(()=>{const n=['Find the board','Check the board'];for(const d of document.querySelectorAll('[role="dialog"]'))if(n.includes(d.getAttribute('aria-label'))){const x=[...d.querySelectorAll('button')].find(e=>e.getAttribute('aria-label')==='Close');if(x)x.click();}});await b.settle(450);};
const marks=(b)=>b.page.evaluate(()=>[...document.querySelectorAll('[role="dialog"][aria-label="Check the board"] [data-sq]')].filter(e=>e.getAttribute('data-unsure')==='1').map(e=>e.getAttribute('data-sq')));
const wrongSquares=(got,want)=>{const a=CAM.cells(got),b=CAM.cells(want),o=[];for(let r=0;r<8;r++)for(let c=0;c<8;c++)if((a[r]||[])[c]!==b[r][c])o.push('abcdefgh'[c]+(8-r));return o;};
// a picture is chosen and read: what the find screen showed, what came of the read, and Check the board as painted
const scan=async(b,p,o)=>{await CAM.feed(b,p,o);const f=await CAM.found(b);if(!f||!f.find)return {f,rd:null,c:null};const rd=await CAM.read(b);await b.settle(250);const c=rd.to==='check'?await S().check(b):null;return {f:f.find,said:null,rd,c,off:CAM.off(f.find,p)};};
async function A(){const geo='kunal761',T=geo+' ';const b=await open(geo,'a');L.note(geo+': bundle stamp '+(await b.stamp()));
  // TC-SC5g
  const seen=[];for(const [st,name] of [['setup','the computer'],['setup-passplay','Pass & Play'],['setup-online','online']]){let s=null;try{await newGame(b,st);s=await b.page.evaluate(()=>{const btn=t=>[...document.querySelectorAll('button')].find(e=>(e.innerText||'').includes(t)&&e.getBoundingClientRect().height>0);const box=e=>{if(!e)return null;const r=e.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;const hit=yy=>{const h=document.elementFromPoint(x,yy);return !!h&&(h===e||e.contains(h));};let u=0,d=0;while(u<40&&hit(y-u-1))u++;while(d<40&&hit(y+d+1))d++;return {w:Math.round(r.width),h:hit(y)?u+d+1:0,dis:e.disabled};};return {cam:box(btn('Scan with camera')),up:box(btn('Upload a photo')),files:document.querySelectorAll('input[type=file]').length};});}catch(e){L.note(T+name+': '+one(e));}seen.push({name,s});}
  const okB=x=>!!x&&x.w>=44&&x.h>=43.5&&!x.dis;
  L.say(seen.every(x=>x.s&&okB(x.s.cam)&&okB(x.s.up)&&x.s.files===2),T+'TC-SC5g signed out, New game has Scan with camera and Upload a photo against all three, each 44 or more to a finger ('+seen.map(x=>x.name+': '+(x.s?[x.s.cam,x.s.up].map(v=>v?v.w+'x'+v.h:'none').join(', '):'not read')).join('; ')+')',seen);
  L.say(b.reqs.length>=3&&!b.reqs.some(r=>/board-reader/.test(r.u)),T+'TC-SC5g before the first scan the reader\'s file has not been asked for ('+b.reqs.filter(r=>own(b,r)).length+' files of the app were)',b.reqs.map(r=>short(b,r)).slice(0,12));
  await newGame(b,'setup');const pick=async(n)=>{const wait=b.page.waitForEvent('filechooser',{timeout:4000}).then(()=>true,()=>false);await b.page.locator('button',{hasText:n}).last().click();return wait;};const opened=await pick('Upload a photo');await b.settle(300);const asked=await b.page.evaluate(()=>/Sign in to|needs a connection/.test(document.body.innerText));
  L.say(opened&&!asked,T+'TC-SC5g a tap on Upload a photo opens the phone\'s own sheet for pictures, and nobody is asked to sign in',{opened,asked});
  // TC-SC5h, i, j: the screenshot
  const shot=await CAM.take(b,{kind:'shot',fen:MID,last:['f3','g1']});const at=b.reqs.length;const r1=await scan(b,shot);const during=b.reqs.slice(at);
  L.say(!!r1.off&&Math.max(...r1.off)<=2&&!/No board/.test(r1.f.line),T+'TC-SC5h a screenshot opens Find the board with the frame on the board: its handles lie '+(r1.off?r1.off.join(', '):'-')+' hundredths of the board\'s side off (2 or less), under "'+(r1.f&&r1.f.line)+'"',{off:r1.off,line:r1.f&&r1.f.line,said:r1.f&&r1.f.said});
  L.say(!!r1.c&&r1.c.placement===MID&&r1.c.bottomLeft==='a1',T+'TC-SC5i Read the board gives the screenshot\'s position, square for square, White at the bottom as the picture shows it ('+(r1.c?r1.c.placement+', bottom left '+r1.c.bottomLeft+', wrong: '+(wrongSquares(r1.c.placement,MID).join(', ')||'none'):JSON.stringify(r1.rd))+')',r1.rd);
  L.say(during.length===1&&own(b,during[0])&&during[0].m==='GET'&&!during[0].body&&/^\/?board-reader-1\.js$/.test(during[0].u.slice(b.url.length)),T+'TC-SC5j from the picture to the board the page made one request, for the reader\'s own file at the app\'s own address, and sent nothing anywhere ('+(during.map(r=>short(b,r)).join('; ')||'NO REQUEST: the count is not of this scan')+')',during.map(r=>short(b,r)));
  // the branch of a browser that cannot run the quick sums: the same screenshot, read with the plain ones
  await shut(b);const was=await b.page.evaluate(()=>{const R=window.CTBoardReader;if(!R)return null;const q=R.quick();return [q,R.quick(false)];});const rp=await scan(b,shot);const back=await b.page.evaluate(()=>window.CTBoardReader?window.CTBoardReader.quick(true):null);
  L.say(!!was&&was[0]===true&&was[1]===false&&!!rp.c&&rp.c.placement===MID&&back===true,T+'TC-SC5i the reading above ran on the quick sums ('+(was&&was[0])+'); in a browser without them the same picture gives the same position ('+(rp.c?rp.c.placement:JSON.stringify(rp.rd))+')',{was,back,rd:rp.rd});
  await shut(b);const at2=b.reqs.length;const black=await CAM.take(b,{kind:'shot',fen:OPERA,flip:true,set:'chessnut',light:'#dee3e6',dark:'#8ca2ad'});const r2=await scan(b,black);const again=b.reqs.slice(at2);
  L.say(!!r2.c&&r2.c.placement===OPERA&&r2.c.bottomLeft==='h8',T+'TC-SC5i with Black at the bottom of the picture the board stands that way too ('+(r2.c?r2.c.placement+', bottom left '+r2.c.bottomLeft:JSON.stringify(r2.rd))+')',r2.rd);
  L.say(!!r2.rd&&!!r2.rd.to&&again.length===0,T+'TC-SC5j the second scan asks the network for nothing ('+(again.map(r=>short(b,r)).join('; ')||'nothing')+')',again);
  await shut(b);
  // the time, at a quarter of this machine's speed
  const ms=[];let cdp=null;try{cdp=await b.page.context().newCDPSession(b.page);await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});for(let i=0;i<3;i++){await CAM.feed(b,shot);const f=await CAM.found(b,30000);if(!f||!f.find)break;const r=await CAM.read(b,30000);if(r.to==='check')ms.push(r.ms);await shut(b);}}catch(e){L.note(T+'the time: '+one(e));}finally{try{if(cdp)await cdp.send('Emulation.setCPUThrottlingRate',{rate:1});}catch(e){}}
  L.say(ms.length===3&&Math.min(...ms)<=2000,T+'TC-SC5i at his phone\'s speed (the page held to a quarter) a read takes '+(ms.length?Math.min(...ms):'-')+' ms, from the tap to the board (2,000 or less; three reads: '+ms.join(', ')+')',ms);
  // TC-SC5k: a photo of a screen, a printed diagram
  for(const [what,o] of [['a photo of a screen at a slant',{kind:'photo',fen:MID,set:'classic',light:'#f0d9b5',dark:'#b58863'}],['a printed diagram',{kind:'print',fen:OPERA}]]){const p=await CAM.take(b,o);const r=await scan(b,p);const bad=r.c?wrongSquares(r.c.placement,o.fen):null,mk=r.c?await marks(b):[];const caught=(bad||[]).filter(s=>mk.includes(s));
    L.say(!!r.off&&Math.max(...r.off)<=2,T+'TC-SC5k '+what+': the frame is on the board ('+(r.off?r.off.join(', '):(r.f&&r.f.line)||'no screen')+' hundredths off)',r.off);
    L.say(!!bad&&bad.length<=2&&caught.length*3>=bad.length*2,T+'TC-SC5k '+what+' is read: '+(bad?64-bad.length:0)+' of 64 squares right'+(bad&&bad.length?', wrong '+bad.join(', ')+' of which marked '+(caught.join(', ')||'none'):'')+'; '+mk.length+' squares marked',{rd:r.rd,placement:r.c&&r.c.placement,marks:mk});await shut(b);}
  // TC-SC5l: one drag
  await CAM.feed(b,shot);await CAM.found(b);const f0=await CAM.find(b),f1=await CAM.drag(b,2,-70,-50),d1=CAM.off(f1,shot),f2=await CAM.drag(b,2,66,47),d2=CAM.off(f2,shot);const r3=await CAM.read(b);await b.settle(250);const c3=r3.to==='check'?await S().check(b):null;
  L.say(!!f0&&!!d1&&d1[2]>=15&&Math.max(d1[0],d1[1],d1[3])<=2,T+'TC-SC5l a corner pulled away stays where it was put and the other three stay on the board ('+(d1&&d1.join(', '))+' hundredths off)',d1);
  L.say(!!d2&&Math.max(...d2)<=1&&!!c3&&c3.placement===MID,T+'TC-SC5l let go 4 points from its place it is put right by the squares ('+(d2&&d2.join(', '))+' hundredths off), and the position is read ('+(c3?c3.placement:JSON.stringify(r3))+')',{d2,r3});await shut(b);
  // TC-SC5m: no board, and a wooden one
  const none=await CAM.take(b,{kind:'none'});await CAM.feed(b,none);const n0=(await CAM.found(b)||{}).find;
  L.say(!!n0&&/^No board found\. Drag the four corners onto the board's corners\.$/.test(n0.line)&&n0.handles.every(h=>h&&h.hit),T+'TC-SC5m a picture with no board says so and gives four corners to drag ("'+(n0&&n0.line)+'")',n0&&{line:n0.line});
  const nr=n0?await CAM.read(b):{};await b.settle(150);const n1=await CAM.find(b);const SAYS=/^This board could not be read\. Wooden boards cannot be read yet\.$/;
  L.say(nr.to==='poor'&&!!n1&&SAYS.test(n1.line)&&n1.buttons.some(x=>x.words==='Set up by hand'),T+'TC-SC5m read all the same, it says plainly that it could not, and offers to set the board up by hand ("'+(n1&&n1.line)+'"; '+(n1&&n1.buttons.map(x=>x.name).join(', '))+')',{nr,line:n1&&n1.line});
  await shut(b);const wall=await CAM.take(b,{kind:'wall'});await CAM.feed(b,wall);const g0=(await CAM.found(b)||{}).find,gr=g0?await CAM.read(b):{};await b.settle(150);const g1=await CAM.find(b);
  L.say(!!g0&&gr.to==='poor'&&!!g1&&SAYS.test(g1.line),T+'TC-SC5m a grey wall too: no position with two kings on it (the read ended in '+gr.to+', "'+(g1&&g1.line)+'")',gr);
  const by=g1?await CAM.press(b,'Set up by hand'):'no screen';await b.settle(300);const hand=await S().check(b);
  L.say(by==='ok'&&!!hand&&hand.step===1&&hand.placement==='8/8/8/8/8/8/8/8',T+'TC-SC5m Set up by hand opens Check the board with an empty board ('+(hand?hand.placement:by)+')',hand&&hand.line);await shut(b);
  const wood=await CAM.take(b,{kind:'wood',fen:MID});await CAM.feed(b,wood);const w0=(await CAM.found(b)||{}).find;const wr=w0?await CAM.read(b):{};await b.settle(150);const w1=await CAM.find(b);
  L.say(!!w0&&wr.to==='poor'&&!!w1&&SAYS.test(w1.line),T+'TC-SC5m a wooden board: it says plainly that it cannot be read yet and does not hand out a made up position (the read ended in '+wr.to+', "'+(w1&&w1.line)+'")',{w0:w0&&w0.line,wr});await shut(b);
  // TC-SC5n: the side it cannot tell
  const e=await CAM.take(b,{kind:'shot',fen:END,flip:true});await CAM.feed(b,e);await CAM.found(b);const er=await CAM.read(b);await b.settle(150);const e1=await CAM.find(b);const said=e1?await CAM.press(b,'Black'):'no screen';await b.settle(300);const ec=await S().check(b);
  L.say(er.to==='side'&&!!e1&&/^Which side is at the bottom of the picture\?$/.test(e1.line)&&['White','Black'].every(n=>e1.buttons.some(x=>x.words===n)),T+'TC-SC5n a king, a rook and a king tell no side: the app asks, with the picture in view ("'+(e1&&e1.line)+'")',{er,b:e1&&e1.buttons.map(x=>x.name)});
  L.say(said==='ok'&&!!ec&&ec.placement===END&&ec.bottomLeft==='h8',T+'TC-SC5n Black is answered, and the board stands as the picture shows it, Black at the bottom ('+(ec?ec.placement+', bottom left '+ec.bottomLeft:said)+')',ec&&ec.placement);
  const out=b.reqs.filter(r=>!own(b,r)&&(r.m!=='GET'||r.body));L.say(out.length===0,T+'TC-SC5j in the whole of it nothing was sent to anybody ('+b.reqs.length+' requests since the app opened, of them carrying something: '+(out.map(r=>short(b,r)).join('; ')||'none')+')',out);
  zero(b,geo,'signed out');await b.close();}
// ── a picture that lies on its side ──
async function TURN(){const geo='kunal761',T=geo+' ',HOW=['as it is','a quarter turn clockwise','upside down','a quarter turn the other way'];const b=await open(geo,'t');await newGame(b);
  for(const [turn,o,what] of [[1,{kind:'shot',fen:MID,last:['f3','g1']},'a screenshot'],[2,{kind:'shot',fen:OPERA,flip:true,set:'chessnut',light:'#dee3e6',dark:'#8ca2ad'},'a screenshot with Black at its bottom'],[3,{kind:'photo',fen:MID,set:'classic',light:'#f0d9b5',dark:'#b58863'},'a photo of a screen']]){const p=await CAM.take(b,Object.assign({turn},o)),r=await scan(b,p),bad=r.c?wrongSquares(r.c.placement,o.fen):null;
    L.say(!!r.off&&Math.max(...r.off)<=2&&!!bad&&bad.length<=(o.kind==='shot'?0:2)&&r.c.bottomLeft===(o.flip?'h8':'a1'),T+'TC-SC5v '+what+' that lies '+(turn===2?'':'on its side, ')+HOW[turn]+', is read as the upright one ('+(r.c?r.c.placement+', bottom left '+r.c.bottomLeft+', '+(bad.length?'wrong: '+bad.join(', '):'every square right'):JSON.stringify(r.rd))+'; '+(r.rd?r.rd.ms:'-')+' ms)',{rd:r.rd,off:r.off});await shut(b);}
  const up=await CAM.take(b,{kind:'shot',fen:END,flip:true}),e=await CAM.take(b,{kind:'shot',fen:END,flip:true,turn:1});await CAM.feed(b,e);const f0=(await CAM.found(b)||{}).find,er=await CAM.read(b);await b.settle(300);const e1=await CAM.find(b),off=e1?CAM.off(e1,up):null;await b.shot('557-ss8-stood-upright');
  L.say(!!f0&&f0.img.nw>f0.img.nh&&er.to==='side'&&!!e1&&e1.img.nh>e1.img.nw&&!!off&&Math.max(...off)<=2&&/^Which side is at the bottom of the picture\?$/.test(e1.line),T+'TC-SC5v a picture on its side whose pieces do not tell the side is stood upright, its frame with it, before the app asks which side is at its bottom ('+(f0&&f0.img?f0.img.nw+'x'+f0.img.nh:'-')+' became '+(e1&&e1.img?e1.img.nw+'x'+e1.img.nh:'-')+'; the handles '+(off?off.join(', '):'-')+' hundredths off; "'+(e1&&e1.line)+'")',{er,off});
  const said=e1?await CAM.press(b,'Black'):'no screen';await b.settle(300);const ec=await S().check(b);L.say(said==='ok'&&!!ec&&ec.placement===END&&ec.bottomLeft==='h8',T+'TC-SC5v Black is answered, and the board stands as the upright picture shows it ('+(ec?ec.placement+', bottom left '+ec.bottomLeft:said)+')',ec&&ec.placement);
  zero(b,geo,'a picture on its side');await b.close();}
// ── with no connection ──
const kept=(b)=>b.page.evaluate(async()=>{const n=[];for(const k of await caches.keys())for(const r of await (await caches.open(k)).keys())n.push(new URL(r.url).pathname.split('/').pop());return {ctl:!!navigator.serviceWorker.controller,n};}).catch(()=>({ctl:false,n:[]}));
const settled=(b,f)=>CAM.until(b,40000,async()=>{const k=await kept(b);return k.ctl&&['app.js','lessons.js','index.html'].concat(f||[]).every(x=>k.n.includes(x))?k:null;});
async function O(){const geo='kunal761',T=geo+' ';
  {const b=await open(geo,'o1');const k0=await settled(b);await newGame(b);const shot=await CAM.take(b,{kind:'shot',fen:MID});const r1=await scan(b,shot);const k1=await settled(b,['board-reader-1.js']);
   L.say(!!k0&&!!r1.c&&r1.c.placement===MID&&!!k1,T+'TC-SC5o PRECONDITION the worker keeps the app; one scan with a connection is read, and the reader\'s file is kept behind it ('+(k1?k1.n.length+' files kept':'NOT KEPT')+')',{k0:!!k0,rd:r1.rd,k1});
   await b.ctx.setOffline(true);let err='';try{await b.open();}catch(e){err=one(e);}const at=b.reqs.length;const from=[];b.page.on('response',r=>{if(/board-reader/.test(r.url()))from.push(r.fromServiceWorker());});let r2={rd:null};try{await newGame(b);r2=await scan(b,shot);}catch(e){err=err||one(e);}const net=await b.page.evaluate(()=>navigator.onLine).catch(()=>null);
   L.say(!err&&net===false&&!!r2.c&&r2.c.placement===MID&&from.length===1&&from[0]===true,T+'TC-SC5o opened again with no connection, a scan works: the reader comes out of the worker\'s keeping and the position is read ('+(r2.c?r2.c.placement:JSON.stringify(r2.rd)+' '+err)+'; from the worker: '+JSON.stringify(from)+')',{err,net,rd:r2.rd,asked:b.reqs.slice(at).map(r=>short(b,r))});
   zero({errs:b.errs.filter(x=>!/ERR_INTERNET_DISCONNECTED|Failed to fetch/.test(x))},geo,'with no connection');await b.close();}
  {const b=await open(geo,'o2');await settled(b);await newGame(b);const shot=await CAM.take(b,{kind:'shot',fen:MID});await b.ctx.setOffline(true);await b.settle(200);await CAM.feed(b,shot);const f=await CAM.found(b,12000);
   L.say(!!f&&f.said==='You are offline. The first scan needs a connection, later ones do not.',T+'TC-SC5p a first scan with no connection says so in one line ("'+(f?f.said||'the find screen came up':'nothing in 12 s')+'")',f);
   await b.ctx.setOffline(false);await b.settle(300);const r=await scan(b,shot);L.say(!!r.c&&r.c.placement===MID,T+'TC-SC5p with the connection back the same picture is read, without opening the app again ('+(r.c?r.c.placement:JSON.stringify(r.rd))+')',r.rd);
   zero({errs:b.errs.filter(x=>!/ERR_INTERNET_DISCONNECTED|Failed to (fetch|load)/.test(x))},geo,'a first scan with no connection');await b.close();}
  // the reader's file is held as a slow line would, New game is left, and only then does it come
  {const b=await open(geo,'o3');await newGame(b);const shot=await CAM.take(b,{kind:'shot',fen:MID});await b.page.evaluate(()=>{const h=document.head,put=h.appendChild.bind(h);h.appendChild=(n)=>{if(n&&n.tagName==='SCRIPT'&&/board-reader/.test(n.src)){window.__let=()=>{h.appendChild=put;put(n);};return n;}return put(n);};});
   await CAM.feed(b,shot);await b.settle(400);const look=()=>b.page.evaluate(()=>{const on=(q)=>{const e=document.querySelector(q);if(!e)return false;const r=e.getBoundingClientRect();return r.width>0&&r.height>0;};const say=document.querySelector('[data-ct="scan-msg"]');return {held:typeof window.__let==='function',busy:on('[data-ct="scan-busy"]'),setup:on('[data-ct="setup-home"]'),find:on('[data-ct="scan-find"]'),check:on('[data-ct="scan-check"]'),read:!!window.CTBoardReader,said:say?say.innerText.trim():''};});
   const s0=await look();await b.page.locator('[data-ct="setup-home"]').click();await b.settle(300);const s1=await look();await b.page.evaluate(()=>window.__let());const s2=await CAM.until(b,8000,()=>b.page.evaluate(()=>!!window.CTBoardReader));await b.settle(700);const s3=await look();
   L.say(s0.held&&s0.busy&&s0.setup&&!s1.setup&&!!s2&&s3.read&&!s3.find&&!s3.check&&!s3.setup,T+'TC-SC5t a picture that is ready only after New game was left opens nothing over the page he went to ('+JSON.stringify(s3)+')',{s0,s1,s3});
   await newGame(b);const s4=await look();const r=await scan(b,shot);L.say(s4.setup&&!s4.busy&&s4.said===''&&!!r.c&&r.c.placement===MID,T+'TC-SC5t New game opened again carries nothing of it, and the same picture chosen there is read ('+(r.c?r.c.placement:JSON.stringify(r.rd))+')',{s4,rd:r.rd});
   zero(b,geo,'a late picture');await b.close();}}
// ── signed in as a player ──
async function PL(){const geo='kunal761',T=geo+' ';const b=await open(geo,'p');await newGame(b);await S().signIn(b);await b.settle(400);await b.page.evaluate(()=>{const C=window.CTCloud;window.__out=0;if(C)C.scanBoard=C._scanBoard=function(){window.__out++;return Promise.resolve({ok:true,fen:'8/8/8/8/8/8/8/8 w - - 0 1'});};});
  const who=await b.page.evaluate(()=>!!(window.CTCloud&&window.CTCloud.user));const shot=await CAM.take(b,{kind:'shot',fen:MID});const r=await scan(b,shot,{camera:true});const out=await b.page.evaluate(()=>window.__out);
  L.say(who&&!!r.c&&r.c.placement===MID&&out===0,T+'TC-SC5q signed in as a player, Scan with camera reads the picture on the phone too, with no window in between, and his account is asked to read nothing ('+out+' calls; '+(r.c?r.c.placement:JSON.stringify(r.rd))+')',{who,out,rd:r.rd});zero(b,geo,'signed in as a player');await b.close();}
// ── the two screens at every size ──
const SIZES={kunal761:{},se:{},w812h375:{realInsets:'0,21,47,47'},w1280h800:{}};
async function SC(){for(const g of (process.env.CT_G580_GEOS||'kunal761,se,w812h375,w1280h800').split(',')){const T=g+' ';const b=await open(g,'s-'+g,SIZES[g]);await newGame(b);
  const whole=(f)=>{if(!f)return ['no screen'];const bad=[];const safe=L.GEOS[g].safe?L.GEOS[g].safe.split(',').map(Number):[0,0];const[l,r]=f.side,t=safe[0],bt=f.vh-(g==='w812h375'?21:safe[1]);if(!f.img||f.img.l<l-0.5||f.img.r>r+0.5||f.img.t<t-0.5||f.img.b>bt+0.5)bad.push('the picture leaves the screen');if(f.img&&Math.abs(f.img.w/f.img.h-f.img.nw/f.img.nh)>0.02*f.img.nw/f.img.nh)bad.push('the picture is squeezed');
    f.handles.forEach((h,i)=>{if(!h||h.w<44||h.h<44)bad.push(CAM.HANDLES[i]+' is '+(h?h.w+'x'+h.h:'missing'));else{if(h.l<-0.5||h.r>f.vw+0.5||h.t<-0.5||h.b>f.vh+0.5)bad.push(CAM.HANDLES[i]+' leaves the screen');if(!h.hit)bad.push(CAM.HANDLES[i]+' does not take its tap');}});
    f.buttons.forEach(x=>{if(x.h<44||x.w<44)bad.push(x.name+' is '+x.w+'x'+x.h);if(x.l<l-0.5||x.r>r+0.5||x.b>f.vh+0.5)bad.push(x.name+' leaves the screen');});f.texts.forEach(x=>{if(x.px<12)bad.push('"'+x.t+'" is '+x.px+' points');if(x.cut||x.out)bad.push('"'+x.t+'" is cut');});if(f.scroll)bad.push('it scrolls');return bad;};
  // a phone's screenshot with its board edge to edge; its three states
  const p=await CAM.take(b,{kind:'shot',fen:END});await CAM.feed(b,p);const f=((await CAM.found(b))||{}).find;const w1=whole(f);await b.shot('557-sc5-find-'+g);
  L.say(!!f&&f.texts.length>=2&&w1.length===0,T+'TC-SC5r Find the board, the frame to put right: the picture ('+(f&&f.img?f.img.w+'x'+f.img.h:'-')+') and its four handles are whole on the screen, every target 44 or more, no words under 12 points, none cut, nothing scrolls ('+(w1.join('; ')||'all of it')+')',w1);
  const h=await CAM.drag(b,0,18,22,{hold:true});await b.shot('557-sc5-drag-'+g);await b.page.mouse.up();await b.settle(200);const gl=h&&h.handles[0];L.say(!!gl&&!!f&&Math.abs(gl.x-f.handles[0].x-18)<=1.5&&Math.abs(gl.y-f.handles[0].y-22)<=1.5,T+'TC-SC5r a held corner goes where the finger goes ('+(gl&&f?(gl.x-f.handles[0].x).toFixed(1)+', '+(gl.y-f.handles[0].y).toFixed(1):'-')+' for 18, 22)',gl);
  await shut(b);await CAM.feed(b,p);await CAM.found(b);const rd=await CAM.read(b);await b.settle(200);const f2=await CAM.find(b),w2=whole(f2);await b.shot('557-sc5-side-'+g);
  L.say(rd.to==='side'&&!!f2&&w2.length===0&&['White','Black'].every(n=>f2.buttons.some(x=>x.words===n)),T+'TC-SC5r the side to name: White and Black, whole and 44 or more ('+(w2.join('; ')||'all of it')+')',{rd,w2});
  await shut(b);const none=await CAM.take(b,{kind:'none'});await CAM.feed(b,none);const f3=((await CAM.found(b))||{}).find;const rn=f3?await CAM.read(b):{};await b.settle(200);const f4=await CAM.find(b),w4=whole(f4);await b.shot('557-sc5-cannot-'+g);
  L.say(rn.to==='poor'&&!!f4&&w4.length===0&&f4.buttons.some(x=>x.words==='Set up by hand'),T+'TC-SC5r the reading that was not one: its sentence and Set up by hand, whole and 44 or more ('+(w4.join('; ')||'all of it')+')',{rn,w4});
  const same=(a,c)=>!!a&&!!c&&['l','t','w','h'].every(k=>Math.abs(a[k]-c[k])<=0.5);L.say(!!f&&!!f2&&!!f3&&!!f4&&same(f.img,f2.img)&&same(f3.img,f4.img),T+'TC-SC5r the picture stands in one place in every state ('+[f&&f.img,f2&&f2.img].map(x=>x?x.l+','+x.t+' '+x.w+'x'+x.h:'-').join(' and ')+')',null);
  if(SIZES[g].realInsets){await shut(b);const wp=await CAM.take(b,{kind:'photo',fen:MID});await CAM.feed(b,wp);const fw=((await CAM.found(b))||{}).find,ww=whole(fw);await b.shot('557-ss10-wide-'+g);
    L.say(!!fw&&fw.side[0]>=40&&fw.img.w>fw.img.h&&ww.length===0&&fw.img.l-22>=fw.side[0]-0.5&&fw.buttons.every(x=>x.r<=fw.side[1]+0.5),T+'TC-SC5w a picture wider than it is high ('+(fw?fw.img.w+'x'+fw.img.h:'-')+') lies between the two side strips, with room for a handle on its edge, and the buttons do too (the free part '+(fw?fw.side.join(' to '):'-')+', the picture '+(fw?fw.img.l+' to '+fw.img.r:'-')+', the last button to '+(fw?Math.max(...fw.buttons.map(x=>x.r)):'-')+'; '+(ww.join('; ')||'all of it whole')+')',ww);}
  // a square under a thumb: Check the board marks what the reader is not sure of
  await shut(b);const cv=await CAM.take(b,{kind:'shot',fen:MID,cover:['f3']});await CAM.feed(b,cv);await CAM.found(b);const rc=await CAM.read(b);await b.settle(250);const c=await S().check(b),mk=rc.to==='check'?await marks(b):[];await b.shot('557-sc5-check-'+g);
  L.say(rc.to==='check'&&!!c&&mk.includes('f3')&&mk.length<=8&&/marked square/.test(c.line||'')&&c.lineBox.sh<=c.lineBox.ch+1,T+'TC-SC5r Check the board marks the square under a thumb, and its line says to check it ('+mk.join(', ')+'; "'+(c&&c.line)+'")',{rc,mk});
  zero(b,g,'the screens');await b.close();}}
L.run(async()=>{
  if(ONLY.includes('R')){R();await LOOP();}
  if(ONLY.includes('W'))await W();
  if(ONLY.includes('A'))await A();
  if(ONLY.includes('T'))await TURN();
  if(ONLY.includes('O'))await O();
  if(ONLY.includes('P'))await PL();
  if(ONLY.includes('S'))await SC();
},'580-the-phone-reads-a-photo-of-a-board');
