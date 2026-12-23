'use strict';
// GEOMETRY [batch 18 B10, RV60]: his phone (kunal761, 375x761 with ct_safe 51,31, R19) for the game reviewed from the list and for both looks, the
// Medieval skin there too; the narrowest named phone (se, 320x568) and his phone sideways with its real insets (w812h375, 0,21,47,47) for both looks.
// INPUT SPACE: the audit's own game (the Opera game, stored under an account that played it as White), before and after its review; and five stored games
// side by side: a guess with an opponent's Brilliant in it, the same numbers from a review, a review whose four counts are all 0, a tally from before
// reviews carried a source, and a game nothing can count (its [FEN] header cannot be read), whose counts stay unknown. NEVER VISITS: a review made without
// Stockfish (it is a review to the card, as it was), games in progress (another card).
// THE ENGINE BRANCH, STATED: every launch passes ct_pool '3', so the app runs its pooled Stockfish path; no assertion reads an engine number but the
// summary's own counts, which the card must repeat.
// gates/regress/485-a-guess-looks-like-a-guess.js - A GAME CARD'S FIRST NUMBERS LOOK LIKE THE GUESS THEY ARE. TC-RV60-a..h, US-R296.
//
// WHY [batch 18 RV60; jobs/game-card-first-guess-looks-like-a-guess-2026-12-23, his question 267 answer B at about 11:24am ET Wed 23 Dec 2026, from the
// app audit's finding A3-04]: before a game is reviewed its card shows the background pass's counts, a look two half-moves deep and no engine. On the
// audit's game the card read !! 1, star 5, ! 0, ?? 1 in full colour, the blunder in red, with the mark that says the opponent played a Brilliant; its own
// review then counted !! 3, star 4, ! 4, ?? 0 and no Brilliant for the opponent. Nothing on the card said the first set was a guess.
//  TC-RV60-a PRECONDITION the background pass has counted the audit's game, and its guess holds a Brilliant of the opponent's (without one the next line
//            would prove nothing);
//  TC-RV60-b before its review the card carries no opponent's mark, and its four counts are drawn as a guess: one grey, no grade's colour, no filled box, a
//            lighter weight than a reviewed count;
//  TC-RV60-c after its review the card shows the review's own four counts, equal to the summary's, in the reviewed look;
//  TC-RV60-d nothing else on the card moves: the card, the names, the result, the depth button and the four boxes are where they were;
//  TC-RV60-e side by side: a reviewed count above 0 has its grade's colour, a filled box and the heavier weight, on every reviewed card and on no other; the
//            opponent's mark is on the reviewed cards that hold one, an old tally with no source among them, and on no other;
//  TC-RV60-f a count nobody knows yet looks like a guess, so the look does not change when the guess lands;
//  TC-RV60-g both looks pass the contrast floor (4.5 to 1), the ink laid over the colour that is painted under it, and every count is at least 12 points;
//  TC-RV60-h the guess says so to a screen reader too; and zero app errors.
// CONTROL-RECORD: 307a3665 2026-12-23 total=7 red=4 scope=env:CT_G485_ONLY=looks-kunal761 how=RV60, the tree before (bundle f365bd5d9907) at 375x761: a guess and a review look the same, so e (the colours, and the opponent's mark), f and h are red; the contrast floor and the app errors stay green
const zlib=require('zlib');const L=require('../lib');const R=require('../drive/review');const E=require('../engine-extract.js');
const GV=E.GRADE_VER,DAY=86400000,T0=Date.now();
const OPERA={src:'cc',acct:'jsmiller1112',pgn:R.PGN_OPERA,white:'Jsmiller1112',black:'DukeKarlCountIsouard99',wr:'win',tc:'blitz',date:T0-DAY};
// five games of one account; the moves are the same short ones, the tallies are written by hand
const MV='1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Be7 6. Re1 b5 7. Bb3 d6 1-0';
const G=['Guess','Same','Zeros','Older','Nobody'].map((o,i)=>({src:'cc',acct:'anna',white:'Anna',black:o,wr:'win',tc:'blitz',date:T0-(i+1)*DAY,pgn:'[White "Anna"]\n[Black "'+o+'"]\n[Result "1-0"]\n'+(o==='Nobody'?'[SetUp "1"]\n[FEN "no board here"]\n':'')+'\n'+MV}));
const key=(g)=>'cc:'+g.date+':'+g.white+':'+g.black;const NUM={bril:1,great:7,best:5,grt:2,inacc:0,mist:1,blun:1,obril:1};
const TALLY={[key(G[0])]:{...NUM,src:'est',gv:GV},[key(G[1])]:{...NUM,src:'review',gv:GV,dp:0},[key(G[2])]:{bril:0,great:0,best:0,grt:0,inacc:0,mist:0,blun:0,obril:0,src:'review',gv:GV,dp:0},[key(G[3])]:{...NUM,gv:GV}};
const STORE={ct_pool:'3',ct_bril_reset_v1:'1',ct_acctask_swept:'1',ct_acctasked:{'cc:anna':1},ct_accts:['cc:anna'],ct_acctgames:{'cc:anna':G},ct_gamestats:TALLY};
// one card as it is drawn
const cards=(b)=>b.page.evaluate(()=>{const T=(e)=>e?(e.innerText||e.textContent||'').replace(/\s+/g,' ').trim():null;const box=(e)=>{if(!e)return null;const r=e.getBoundingClientRect();return [r.left,r.top,r.width,r.height].map(x=>Math.round(x*100)/100);};
  const px=(s)=>{const m=/rgba?\(([^)]+)\)/.exec(s||'');if(!m)return null;const p=m[1].split(',').map(Number);return [p[0],p[1],p[2],p.length>3?p[3]:1];};
  return [...document.querySelectorAll('[data-ct="game-row"]')].filter(c=>c.getBoundingClientRect().height>0).map(c=>{const q=(s)=>c.querySelector('[data-ct="'+s+'"]');
    const counts=['bril','best','great','blun'].map(k=>{const e=q('gstat-'+k);if(!e)return null;const s=getComputedStyle(e);const m=/(\d+|-)$/.exec(T(e));return {k,n:m?(m[1]==='-'?null:+m[1]):undefined,ink:px(s.color),fill:px(s.backgroundColor)||[0,0,0,0],w:+s.fontWeight||(s.fontWeight==='bold'?700:400),fs:parseFloat(s.fontSize),box:box(e),aria:e.getAttribute('aria-label'),seen:(()=>{const r=e.getBoundingClientRect(),h=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return !!h&&(h===e||e.contains(h));})()};});
    // the opponent's mark, found by what it says
    const mark=[...c.querySelectorAll('[aria-label]')].filter(e=>/opponent played a brilliant/i.test(e.getAttribute('aria-label'))).length;
    return {opp:T(q('game-opp')),counts,mark,box:box(c),names:box(q('game-opp')),badge:box(q('game-badge')),depth:box(q('game-depth')),y0:document.getElementById('root')?document.getElementById('root').scrollTop:0};});});
const chroma=(c)=>c?Math.max(c[0],c[1],c[2])-Math.min(c[0],c[1],c[2]):null;
const guessLook=(x)=>!!x&&chroma(x.ink)<=6&&x.fill[3]<=.02&&x.w<=500;           // one grey, a hollow box, the lighter weight
const reviewedLook=(x)=>!!x&&x.w>=700&&x.fill[3]>=.03&&(x.n>0?chroma(x.ink)>=40&&x.fill[3]>=.1:true);   // a count above 0 in its grade's colour on its tint; a 0 plain, as #554 item 119 set it
const show=(c)=>c?c.counts.map(x=>x&&({bril:'!!',best:'\u2605',great:'!',blun:'??'})[x.k]+' '+(x.n==null?'-':x.n)).join(' '):null;
// the colour painted under a count: the commonest pixel of its box (the PNG reader is gate 36's)
const pngPx=(png)=>{let i=8,idat=[],w=0,h=0,ct=2;while(i<png.length){const ln=png.readUInt32BE(i),t=png.toString('ascii',i+4,i+8),c=png.slice(i+8,i+8+ln);i+=12+ln;if(t==='IHDR'){w=c.readUInt32BE(0);h=c.readUInt32BE(4);ct=c[9];}if(t==='IDAT')idat.push(c);}
  const raw=zlib.inflateSync(Buffer.concat(idat)),bpp=ct===6?4:3,st=w*bpp;let prev=Buffer.alloc(st),p=0;const out=[];for(let y=0;y<h;y++){const f=raw[p++];const row=Buffer.from(raw.slice(p,p+st));p+=st;
    for(let x=0;x<st;x++){const a=x>=bpp?row[x-bpp]:0,b=prev[x],c=x>=bpp?prev[x-bpp]:0;let v=row[x];if(f===1)v+=a;else if(f===2)v+=b;else if(f===3)v+=(a+b)>>1;else if(f===4){const pa=Math.abs(b-c),pb=Math.abs(a-c),pc=Math.abs(a+b-2*c);v+=(pa<=pb&&pa<=pc)?a:(pb<=pc?b:c);}row[x]=v&255;}
    for(let x=0;x<w;x++)out.push([row[x*bpp],row[x*bpp+1],row[x*bpp+2]]);prev=row;}return out;};
const lum=(c)=>{const f=(v)=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4);};return 0.2126*f(c[0])+0.7152*f(c[1])+0.0722*f(c[2]);};
const ratio=(a,b)=>{const x=lum(a),y=lum(b);return Math.round((Math.max(x,y)+0.05)/(Math.min(x,y)+0.05)*100)/100;};
async function contrasts(b){const out=[];const n=await b.page.locator('[data-ct="game-row"]').count();for(let i=0;i<n;i++){await b.page.evaluate((i)=>{const e=document.querySelectorAll('[data-ct="game-row"]')[i];if(e)e.scrollIntoView({block:'center'});},i);await b.settle(200);const c=(await cards(b))[i];for(const x of (c?c.counts:[])){const [l,t,w,h]=x.box;if(!x.seen)continue;const p=pngPx(await b.page.screenshot({clip:{x:l+2,y:t+2,width:Math.max(4,w-4),height:Math.max(4,h-4)}}));const N=new Map();p.forEach(q=>{const k=q.join(',');N.set(k,(N.get(k)||0)+1);});
    const bg=[...N].sort((a,z)=>z[1]-a[1])[0][0].split(',').map(Number);const ink=[0,1,2].map(i=>x.ink[i]*x.ink[3]+bg[i]*(1-x.ink[3]));out.push({card:c.opp,k:x.k,n:x.n,r:ratio(ink,bg),bg,ink:ink.map(Math.round)});}}return out;}
L.run(async()=>{const ONLY=process.env.CT_G485_ONLY||'';const on=(k)=>!ONLY||ONLY.split(',').includes(k);   // CT_G485_ONLY=story,looks runs one half; looks-se and the like one size (never the graded run)
  // -- the audit's game, reviewed from the list --
  if(on('story')){const T='kunal761: TC-RV60';R.shareAnalysis(true);const b=await L.launch({geo:'kunal761',name:'g485-story',store:{ct_pool:'3',ct_bril_reset_v1:'1',ct_acctask_swept:'1',ct_acctasked:{'cc:jsmiller1112':1},ct_accts:['cc:jsmiller1112'],ct_acctgames:{'cc:jsmiller1112':[OPERA]}}});await b.open();
    const tally=()=>b.page.evaluate(()=>{try{const g=JSON.parse(localStorage.getItem('ct_gamestats')||'{}');const k=Object.keys(g)[0];return k?g[k]:null;}catch(e){return null;}});let est=null,c1=null,c2=null,sum=null,st=null;
    try{await b.tile('Review');await b.settle(700);for(let i=0;i<80&&!est;i++){const t=await tally();if(t&&t.src==='est')est=t;else await b.settle(400);}await b.settle(500);c1=(await cards(b))[0];await b.shot('485-kunal761-before');}catch(e){L.note('before: '+String(e).slice(0,160));}
    try{await b.page.locator('[data-ct="game-row"]').first().click();await b.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:180000});await b.settle(1500);
      sum=await b.page.evaluate(()=>{const rv=window.__ctReview;if(!rv)return null;const w=rv.summary.w.counts,k=rv.summary.b.counts;return {bril:w.Brilliant||0,best:w.Best||0,great:w.Great||0,blun:w.Blunder||0,opp:k.Brilliant||0};});await b.tapCt('rev-summary-back');await b.settle(1200);c2=(await cards(b))[0];st=await tally();await b.shot('485-kunal761-after');}catch(e){L.note('after: '+String(e).slice(0,160));}
    L.say(!!est&&est.obril>0,T+'-a PRECONDITION the background pass has counted the audit\'s game ('+JSON.stringify(est&&{bril:est.bril,best:est.best,great:est.grt,blun:est.blun})+') and its guess holds a Brilliant of the opponent\'s ('+(est&&est.obril)+')',est);
    L.say(!!c1&&c1.mark===0,T+'-b before its review the card carries no opponent\'s mark ('+(c1&&c1.mark)+')',c1&&c1.mark);
    L.say(!!c1&&c1.counts.every(guessLook)&&!!est&&['bril','best','grt','blun'].every((k,i)=>c1.counts[i].n===est[k]),T+'-b and its four counts, '+show(c1)+', are drawn as a guess: one grey, no filled box, the lighter weight',c1&&c1.counts.map(x=>({k:x.k,n:x.n,ink:x.ink,fill:x.fill,w:x.w})));
    L.say(!!c2&&!!sum&&['bril','best','great','blun'].every((k,i)=>c2.counts[i].n===sum[k])&&c2.counts.every(reviewedLook)&&c2.counts.some(x=>x.n>0),T+'-c after its review the card shows the review\'s own counts, '+show(c2)+', the summary\'s ('+JSON.stringify(sum)+'), in the reviewed look',c2&&c2.counts.map(x=>({k:x.k,n:x.n,ink:x.ink,fill:x.fill,w:x.w})));
    L.say(!!c2&&!!sum&&c2.mark===(sum.opp>0?1:0)&&!!st&&st.src==='review',T+'-c and the opponent\'s mark is what the review found ('+(sum&&sum.opp)+' Brilliant for the opponent, '+(c2&&c2.mark)+' mark)',{mark:c2&&c2.mark,sum,src:st&&st.src});
    const same=(p,q)=>!!p&&!!q&&p.every((v,i)=>Math.abs(v-q[i])<=.5);L.say(!!c1&&!!c2&&same(c1.box,c2.box)&&same(c1.names,c2.names)&&same(c1.badge,c2.badge)&&same(c1.depth,c2.depth)&&c1.counts.every((x,i)=>same(x.box,c2.counts[i].box)),T+'-d nothing else on the card moves: the card, the names, the result, the depth button and the four boxes are where they were',{before:c1&&[c1.box,c1.names,c1.badge,c1.depth,...c1.counts.map(x=>x.box)],after:c2&&[c2.box,c2.names,c2.badge,c2.depth,...c2.counts.map(x=>x.box)]});
    L.say(b.errs.length===0,T+'-h zero app errors',b.errs.slice(0,3));await b.close();}
  // -- the looks side by side --
  for(const [geo,sk] of [['kunal761',''],['kunal761','medieval'],['se',''],['w812h375','']]){if(!on('looks')&&!on('looks-'+geo+(sk?'-'+sk:'')))continue;const T=geo+(sk?' '+sk:'')+': TC-RV60';const med=sk==='medieval';
    const b=await L.launch({geo,name:'g485-'+geo+sk,...(med?{pro:true}:{}),...(geo==='w812h375'?{realInsets:'0,21,47,47'}:{}),store:{...STORE,...(med?{ct_skin:'2'}:{})}});await b.open();let cs=[],cr=[];
    try{await b.tile('Review');await b.settle(1500);await b.page.evaluate(()=>{const g=document.querySelector('[data-ct="game-row"]');if(g)g.scrollIntoView({block:'start'});});await b.settle(400);cs=await cards(b);await b.shot('485-'+geo+(sk?'-'+sk:'')+'-looks');cr=await contrasts(b);}catch(e){L.note(T+' '+String(e).replace(/\s+/g,' ').slice(0,200));}
    const by=(o)=>cs.find(c=>c.opp===o);const [g,s,z,o,n]=['Guess','Same','Zeros','Older','Nobody'].map(by);
    L.say(!!g&&!!s&&g.counts.every(guessLook)&&s.counts.every(reviewedLook)&&show(g)===show(s)&&!!z&&z.counts.every(reviewedLook)&&!!o&&o.counts.filter(x=>x.n!=null).every(reviewedLook),T+'-e the same four counts, '+show(g)+', are drawn as a guess on the card nobody has reviewed and in their grades\' colours on the one that has a review; so are the older review\'s, and a review\'s zeros are not a guess\'s',[g,s,z,o].map(c=>c&&{opp:c.opp,c:c.counts.map(x=>[x.n,x.ink,x.fill,x.w])}));
    L.say(!!g&&!!s&&!!z&&!!o&&g.mark===0&&s.mark===1&&z.mark===0&&o.mark===1,T+'-e the opponent\'s mark is on the two reviewed cards that hold one and on no other ('+[g,s,z,o].map(c=>c&&c.opp+' '+c.mark).join(', ')+')',null);
    L.say(!!n&&n.counts.every(x=>x.n===null&&guessLook(x)),T+'-f counts nobody knows yet, '+show(n)+', look like a guess',n&&n.counts);
    const low=cr.filter(x=>x.r<4.5);L.say(cr.length===20&&low.length===0&&cs.every(c=>c.counts.every(x=>x.fs>=12)),T+'-g both looks pass the contrast floor: '+cr.length+' of 20 counts read, the lowest '+(cr.length?Math.min(...cr.map(x=>x.r)):'-')+' to 1 (a guess '+[...new Set(cr.filter(x=>x.card==='Guess').map(x=>x.r))].join(', ')+')',low.length?low:cr.slice(0,8));
    L.say(!!g&&!!s&&g.counts.every(x=>/first guess/.test(x.aria||''))&&s.counts.every(x=>!/guess/.test(x.aria||'')),T+'-h the guess says so to a screen reader too ("'+(g&&g.counts[3].aria)+'"), the review\'s count does not ("'+(s&&s.counts[3].aria)+'")',null);
    L.say(b.errs.length===0,T+'-h zero app errors',b.errs.slice(0,3));await b.close();}
},'485');
