'use strict';
// gates/regress/504-a-strategy-lesson-opens-whole-in-the-white-bubble.js - ON A PHONE EACH OF THE 18 STRATEGY LESSONS OPENS BY ITSELF, WHOLE, IN THE WHITE BUBBLE OVER ITS
// CARD, NEVER OVER THE TOP ROW OR THE BOARD; THE X FOLDS IT TO ONE LINE UNDER THE EYES LINE, WITH A MORE TAP THAT OPENS IT AGAIN. TC-TS9a..k.
//
// WHY [batch 18 #557 B14]: jobs/a-strategy-lesson-opens-whole-in-the-white-bubble-2026-12-23 (the app audit's A6-02), his answer on question 273, 1:54pm ET Wed 23 Dec 2026, with
// its picture: A, "It opens by itself on each idea, and the x folds it to one line". Until then all 18 lessons sat in the small card over the board: about one line showed, the
// next one half drawn under a fade, and the rest was a scroll inside that box. His picture's words: "The whole lesson opens in the white bubble, as in your lessons. The x folds
// it to one line." The job: on his phone all 18 with nothing to scroll; the board's box and the top row untouched at every size; folded, the eyes line whole and one line of
// the lesson that ends in more; held sideways over the card in the right column, as his picture H2.
// HOW IT FINDS THINGS: the 18 lessons are read out of the bundle under test; the bubble is the dialog that says the lesson's first words (gates/drive/bubble.js); the card is the box
// round the eyes line, found by its words; every control by its name. Never by a hook this change adds (#432).
// THE ENGINE BRANCH: every launch passes ct_pool '3'; nothing asserted depends on an engine.
// WHAT IT ASSERTS, on every one of the 18 ideas, at his phone as he opens it (the Home Screen app: 375x812 with the real insets, where the room over the board is the 119 points his answer
// speaks of), 375x761, held sideways 812x375 with the real insets, 320x568 and 568x320, and the tablet 820x1180:
//  TC-TS9a PRECONDITION the bundle carries 18 lessons, Strategy is up beside its board and all 18 ideas were read in order.
//  TC-TS9b the lesson is open by itself in the white bubble, every word of it, in type of 14 points or more: on his phone and held sideways nothing scrolls; on a shorter phone whole lines
//          show and the last line is one scroll away inside it. Only where the card under it cannot show the eyes line and a line of the lesson does the bubble start with the eyes line.
//  TC-TS9c it is never over the top row, any of the 64 squares, the icon row or the count row.
//  TC-TS9d the board, the top row, the icon row and the count row are the same boxes on all 18 ideas, open and folded, and as on Tactics; the page does not scroll.
//  TC-TS9e its tail is on the board's edge: upright over the fourth file, sideways beside the third row down.
//  TC-TS9f the x folds it: the bubble is gone, the eyes line is whole and ONE line of the lesson is drawn, ending in dots before the more tap; nothing in the card is drawn in part, fades or
//          scrolls. On a shorter phone the card shows the whole lines that fit and the tap ends the last of them.
//  TC-TS9g more takes a tap over 44 by 44 points and opens the whole lesson again.
//  TC-TS9h folding is for that idea only: the next idea opens by itself, and the folded one opens again when he comes back to it - from another idea, the list, the other tab, or the page
//          opened again; a Flip leaves it folded.
//  TC-TS9i no line of the card, nor a chip, is cut by the bubble's edge, and its x is 44 by 44 and over no word.
//  TC-TS9j on the tablet nothing opens by itself: the card holds the whole lesson with nothing to scroll and no more tap.
//  TC-TS9k zero app errors.
// KNOW ITS LIMIT: the test browser's type (DejaVu Sans) is wider than an iPhone's, so a lesson that fits here fits there, and one that does not may still fit there. Whether each lesson is TRUE
// of its board is gate 175's.
// TWO TAPS HERE ARE 400 MS APART: the more tap can stand under the finger that has just tapped the x, and a second tap at one spot within 350 ms is dropped by the app (HM14), as it should be.
// RE-KEYED batch 18 TS12 (jobs/strategy-your-turn-the-first-five-ideas-2026-12-23; his answer A on question 278, Wed 23 Dec 2026: 'all 18 ideas end with your turn'), ON THE IDEAS THAT HAVE A
// TURN AND ON NO OTHER (read out of the bundle, TURN): (1) the lesson's bubble ends with the words of its Your turn tap; (2) its x starts the turn, so a bubble that says 'Your turn: ' is up, and
// the fold is read after that bubble's own x; (3) the folded card's first line is then the turn's goal line, where the eyes line stands on an idea without a turn. Everything else is as it was:
// the lesson's own line under it, the more tap that opens the lesson again, the boxes that do not move. Upright, where the card has no room for the lesson's line under the goal (320 wide), the goal
// line is whole and the more tap ends the chips' line. The turn itself is gate 585's.
// CT_G504_GEOS=<app,kunal761,side-ins,se,side-568,tablet> and CT_G504_IDEAS=<1,8,15> narrow a run (a subset is never the whole gate); CT_G504_SHOTS=<dir> writes pictures of ideas 1, 3, 7, 8, 14, 15, 16.
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=31 red=24 scope=trial:4e563f765ffa how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/a-strategy-lesson-opens-whole-in-the-white-bubble-2026-12-23.json, break a-lesson-opens-only-on-a-tap: his option B, not taken: each idea opens folded and the lesson is behind more - red: TC-TS9b, TC-TS9c, TC-TS9d, TC-TS9e, TC-TS9f, TC-TS9g, TC-TS9h, TC-TS9i; the real code (bundle d63e6f3d074d) 31 of 31 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=31 red=24 scope=trial:98fc7ad73b4f how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/a-strategy-lesson-opens-whole-in-the-white-bubble-2026-12-23.json, break a-closed-lesson-stays-closed: the x closes every lesson from then on, as a lesson's own note does: the next idea does not open by itself - red: TC-TS9b, TC-TS9c, TC-TS9d, TC-TS9e, TC-TS9f, TC-TS9g, TC-TS9h, TC-TS9i; the real code (bundle d63e6f3d074d) 31 of 31 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=31 red=1 scope=trial:ca3f105171fd how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/a-strategy-lesson-opens-whole-in-the-white-bubble-2026-12-23.json, break lesson-8-in-its-old-words: the longest lesson with the words it had: a line more than the room over the board of his phone, so it scrolls - red: TC-TS9b; the real code (bundle d63e6f3d074d) 31 of 31 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=31 red=4 scope=trial:a3349cf14c57 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/a-strategy-lesson-opens-whole-in-the-white-bubble-2026-12-23.json, break the-eyes-line-of-14-in-its-old-words: an eyes line of three lines: the folded card has no room for the lesson's one line - red: TC-TS9b, TC-TS9f, TC-TS9c, TC-TS9e; the real code (bundle d63e6f3d074d) 31 of 31 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=31 red=3 scope=trial:60aaf8508831 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/a-strategy-lesson-opens-whole-in-the-white-bubble-2026-12-23.json, break the-lesson-has-no-tail: the bubble stands loose over the card: nothing ties it to the board - red: TC-TS9e; the real code (bundle d63e6f3d074d) 31 of 31 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=31 red=1 scope=trial:f7bb94c43e84 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/a-strategy-lesson-opens-whole-in-the-white-bubble-2026-12-23.json, break the-eyes-line-is-lost-on-a-short-phone: where the card cannot show the eyes line with a line of the lesson, the bubble does not say it either - red: TC-TS9b; the real code (bundle d63e6f3d074d) 31 of 31 in the same run
const L=require('../lib');const D=require('../drive/lesson');const fs=require('fs');const path=require('path');
const {WHITE,READ,same,byName,pt,shots,launch}=require('../drive/bubble');
const APP=process.env.CT_APP||path.join(__dirname,'..','..','app.js');
const ALLG=[{k:'app',app:true,whole:true},{k:'kunal761',geo:'kunal761',whole:true},{k:'side-ins',geo:'w812h375',ins:'0,21,47,47',side:true,whole:true},{k:'se',geo:'se'},{k:'side-568',geo:'w568h320',side:true},{k:'tablet',geo:'w820h1180',card:true}];
const ONLYG=(process.env.CT_G504_GEOS||'').split(',').filter(Boolean),ONLYI=(process.env.CT_G504_IDEAS||'').split(',').filter(Boolean).map(Number);
const shot=shots(process.env.CT_G504_SHOTS||'');const PICS=[1,3,7,8,14,15,16];
const esc=(s)=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');const flat=(s)=>String(s||'').replace(/\s+/g,'');
// the lessons, out of the bundle: title, position, words, eyes line
const src=fs.readFileSync(APP,'utf8');const STR=[];{const R=/\{title:"/g;let m;while((m=R.exec(src))){let i=m.index+1;const o={};
  for(;;){const k=/^([A-Za-z_$][\w$]*):"/.exec(src.slice(i,i+40));if(!k)break;i+=k[0].length;let j=i;while(src[j]!=='"'){if(src[j]==='\\')j++;j++;}try{o[k[1]]=JSON.parse('"'+src.slice(i,j)+'"');}catch(e){o[k[1]]=src.slice(i,j);}i=j+1;if(src[i]===',')i++;else break;}
  if(o.fen&&o.text&&o.look)STR.push(o);}}
const EYES='\u{1F440} ';
// TS12: the ideas that have a turn, with the head of the turn's bubble and its goal line, out of the bundle (a row reads N:{fen:"..",head:"..",say:"..",goal:".."})
const TURN={};{const R=/[{,](\d+):\{fen:"[^"]+",head:"((?:[^"\\]|\\.)*)",say:"(?:[^"\\]|\\.)*",goal:"((?:[^"\\]|\\.)*)"/g;let m;while((m=R.exec(src)))TURN[+m[1]]={head:JSON.parse('"'+m[2]+'"'),goal:JSON.parse('"'+m[3]+'"')};}
const GOALMARK='',TAPSAYS='Yourturn';   /* the goal line has no mark since batch 18 HM28 took the bullseye away; the Your turn tap's words with no space, as flat() reads them */
// one reading of the lesson on the screen: the bubble's words line by line, and the card under it
const LOOK=(a)=>{const r1=v=>Math.round(v*10)/10;const R=e=>{const q=e.getBoundingClientRect();return {l:r1(q.left),t:r1(q.top),r:r1(q.right),b:r1(q.bottom),w:r1(q.width),h:r1(q.height)};};const norm=s=>(s||'').replace(/\s+/g,' ').trim();
  const shown=e=>{const q=e.getBoundingClientRect();if(!(q.width>1&&q.height>1))return false;for(let x=e;x&&x.nodeType===1;x=x.parentElement){const c=getComputedStyle(x);if(c.visibility==='hidden'||c.display==='none'||+c.opacity<0.05)return false;}return true;};
  const own=e=>norm([...e.childNodes].filter(x=>x.nodeType===3||(x.nodeType===1&&x.hasAttribute('data-words'))/* RE-KEYED batch 18 LS43 (jobs/tap-a-chess-word-to-see-what-it-means-2026-12-23): the lesson's chess words have dots under them, so its text is one inline box in its element */).map(x=>x.textContent).join(''));
  /* the printed lines of an element's words: one box a line, and whether the boxes round it draw it whole, in part or not at all (its letters' height, not the line's) */
  const lines=(e)=>{const rs=[];const w=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())){if(!/\S/.test(n.data)||(n.parentElement&&n.parentElement.closest('button')))continue;const fs=parseFloat(getComputedStyle(n.parentElement).fontSize)||14;const g=document.createRange();g.selectNodeContents(n);
      let ct=-1e9,cb=1e9;for(let x=n.parentElement;x&&x!==document.documentElement;x=x.parentElement){const c=getComputedStyle(x);if(c.overflowY!=='visible'){const q=x.getBoundingClientRect();ct=Math.max(ct,q.top+(parseFloat(c.borderTopWidth)||0));cb=Math.min(cb,q.bottom-(parseFloat(c.borderBottomWidth)||0));}}
      for(const q of g.getClientRects())if(q.width>0.5&&q.height>0.5)rs.push({l:q.left,r:q.right,t:q.top,b:q.bottom,fs,ct,cb});}
    rs.sort((p,q)=>p.t-q.t||p.l-q.l);const out=[];for(const q of rs){const z=out[out.length-1];if(z&&Math.abs((q.t+q.b)/2-(z.t+z.b)/2)<=4){z.l=Math.min(z.l,q.l);z.r=Math.max(z.r,q.r);}else out.push(q);}
    return out.map(q=>{const it=q.t+(q.b-q.t-q.fs)/2,ib=q.b-(q.b-q.t-q.fs)/2,vis=Math.min(ib,q.cb)-Math.max(it,q.ct);return {t:r1(q.t),b:r1(q.b),l:r1(q.l),r:r1(q.r),fs:q.fs,s:vis<=0.5?'gone':(it>=q.ct-0.6&&ib<=q.cb+0.6)?'whole':'part'};});};
  const painted=(e,ln)=>{if(!e||!ln)return false;const h=document.elementFromPoint(ln.l+Math.min(30,(ln.r-ln.l)/2),(ln.t+ln.b)/2);return !!h&&(h===e||e.contains(h));};
  const dl=[...document.querySelectorAll('[role=dialog]')].find(e=>shown(e)&&getComputedStyle(e).backgroundColor==='rgb(245, 243, 238)')||null;let bub=null;
  if(dl){const sc=[dl,...dl.querySelectorAll('*')].find(e=>/auto|scroll/.test(getComputedStyle(e).overflowY))||null;const rest=lines(dl);let end=rest;const st0=sc?sc.scrollTop:0;
    if(sc&&sc.scrollHeight>sc.clientHeight+1){sc.scrollTop=sc.scrollHeight;end=lines(dl);sc.scrollTop=st0;}
    bub={name:dl.getAttribute('aria-label')||'',text:norm(dl.textContent),fs:Math.min(...rest.map(x=>x.fs)),n:rest.length,rest:rest.map(x=>x.s),last:end.length?end[end.length-1].s:null,sh:sc?sc.scrollHeight:0,ch:sc?sc.clientHeight:0,oy:sc?getComputedStyle(sc).overflowY:'',
      fade:[...dl.querySelectorAll('*')].some(e=>/gradient/.test(getComputedStyle(e).backgroundImage)&&e.getBoundingClientRect().height>4),box:R(dl)};}
  const find=(t)=>[...document.querySelectorAll('div,span')].find(e=>!e.closest('[role=dialog]')&&own(e)===norm(t))||null;
  const E=find(a.look),T=find(a.text);let card=null;for(let e=E&&E.parentElement;e&&e!==document.body;e=e.parentElement){const c=getComputedStyle(e);if(parseFloat(c.borderTopWidth)>0&&parseFloat(c.borderTopLeftRadius)>0){card=e;break;}}
  const part=(e)=>{if(!e)return null;const ls=lines(e);const c=getComputedStyle(e);return {n:ls.length,s:ls.map(x=>x.s),first:ls[0]||null,lastOn:ls.filter(x=>x.s==='whole').pop()||null,on:painted(e,ls[0]),box:R(e),dots:c.textOverflow==='ellipsis'&&c.whiteSpace==='nowrap'&&e.scrollWidth>e.clientWidth+1};};
  const mb=[...document.querySelectorAll('button')].find(e=>shown(e)&&(e.getAttribute('aria-label')||'')==='Show the whole lesson')||null;let more=null;
  if(mb){const pill=[...mb.querySelectorAll('*'),mb].filter(e=>/^more/.test(norm(e.textContent))).sort((p,q)=>p.getBoundingClientRect().width*p.getBoundingClientRect().height-q.getBoundingClientRect().width*q.getBoundingClientRect().height)[0]||mb;const q=mb.getBoundingClientRect(),cx=q.left+q.width/2,cy=q.top+q.height/2;
    const hit=(x,y)=>{const h=document.elementFromPoint(x,y);return !!h&&(h===mb||mb.contains(h));};const walk=(dx,dy)=>{let k=0;while(k<100&&hit(cx+dx*(k+1)*0.5,cy+dy*(k+1)*0.5))k++;return k*0.5;};const met=hit(cx,cy);
    more={says:norm(pill.textContent),pill:R(pill),fs:parseFloat(getComputedStyle(pill).fontSize),met,rw:met?r1(walk(-1,0)+walk(1,0)):0,rh:met?r1(walk(0,-1)+walk(0,1)):0,x:r1(cx),y:r1(cy)};}
  const cc=card?getComputedStyle(card):null;const mask=cc?((cc.webkitMaskImage&&cc.webkitMaskImage!=='none')||(cc.maskImage&&cc.maskImage!=='none')):null;
  return {bub,eyes:part(E),one:part(T),more,card:card?R(card):null,mask,scr:card?card.scrollHeight-card.clientHeight:null,scrolls:cc?/auto|scroll/.test(cc.overflowY)&&card.scrollHeight>card.clientHeight+1:null};};
const NAMES=[/^Back$/,/^Menu and settings$/,/^Flip$/,/^Previous (idea|motif)$/,/^Next (idea|motif)$/,/^(Idea|Motif) \d+ of \d+/];
const sig=(m)=>m?NAMES.map(re=>byName(m,re)[0]||null):[];
const eq=(p,q)=>!!p&&!!q&&p.length===q.length&&p.every((x,i)=>same(x,q[i]));

const go=async(G)=>{const P=G.k+': ';const b=G.app?await L.launch(L.geoOpts(Object.assign({},L.HOME_SCREEN_APP,{name:'g504-'+G.k,store:Object.assign({},L.HOME_SCREEN_APP.store,{ct_pool:'3'})}))):await launch(G,'g504-'+G.k);let err=null,t0=null;const rows=[],back={};
  const ids=(ONLYI.length?ONLYI:STR.map((_,i)=>i+1));
  const rd=(r,dialog)=>b.page.evaluate(READ,{says:'^(\u{1F440} .*)?'+esc(r.text.slice(0,24)),dialog:true,task:'^'+esc((EYES+r.look).replace(/\s+/g,' '))+'$'});
  const lk=(r,goal)=>b.page.evaluate(LOOK,{look:goal?(GOALMARK+goal):(EYES+r.look),text:r.text});   /* TS12: goal - the card's first line while his turn is on */
  const wait=(ms)=>b.page.waitForTimeout(ms);
  const tap=async(re,ms)=>{const p=await b.page.evaluate((s)=>{const re=new RegExp(s,'u');const e=[...document.querySelectorAll('button,[role=button]')].find(x=>{const q=x.getBoundingClientRect();return q.width>1&&q.height>1&&q.left>=0&&q.left<innerWidth&&getComputedStyle(x).visibility!=='hidden'&&re.test((x.getAttribute('aria-label')||(x.textContent||'')).replace(/\s+/g,' ').trim());});if(!e)return null;const q=e.getBoundingClientRect();return [q.left+q.width/2,q.top+q.height/2];},re);
    if(!p)throw new Error('no control says '+re);await b.page.mouse.click(p[0],p[1]);await wait(ms==null?170:ms);};
  const count=()=>b.page.evaluate(()=>{for(const e of document.querySelectorAll('button,[aria-label]')){const m=/^Idea (\d+) of 18, /.exec(e.getAttribute('aria-label')||'');if(m)return +m[1];}return null;});
  const isOpen=async(r)=>{const u=await lk(r);const t=u.bub?flat(u.bub.text):'';return !!u.bub&&(t.endsWith(flat(r.text))||t.endsWith(flat(r.text)+TAPSAYS));};   /* TS12: with or without the Your turn tap's words */
  try{await b.open();await D.states['tactics'](b);await b.settle(900);t0=await b.page.evaluate(READ,{});await tap('^Strategy$',500);await b.settle(400);
    for(let k=1;k<=18;k++){const r=STR[k-1];if(ids.includes(k)){const n=await count();const m=await rd(r),u=await lk(r);if(PICS.includes(k))await shot(b,G.k+'-'+k+'-open');const row={k,n,m,u};
        if(u.bub&&m.bub&&m.bub.close){const c=m.bub.close;await b.page.mouse.click(c.l+c.w/2,c.t+c.h/2);await wait(400);
          if(TURN[k]){const t=await b.page.evaluate(READ,{says:'^Your turn: ',dialog:true});row.turn=t.bub?t.bub.text:'';if(t.bub&&t.bub.close){const z=t.bub.close;await b.page.mouse.click(z.l+z.w/2,z.t+z.h/2);await wait(400);}}   /* TS12: the x started the turn; its own bubble is closed before the fold is read */
          row.fm=await rd(r);row.fu=await lk(r,TURN[k]&&TURN[k].goal);if(PICS.includes(k))await shot(b,G.k+'-'+k+'-folded');
          if(row.fu.more){await b.page.mouse.click(row.fu.more.x,row.fu.more.y);await wait(400);row.again=await lk(r);
            /* folded again, so that the next idea is reached with this one closed: it must open by itself all the same */
            if(row.again.bub){await b.page.mouse.click(c.l+c.w/2,c.t+c.h/2);await wait(120);}}}
        rows.push(row);}
      if(k<18)await tap('^Next idea$');}
    if(!G.card){const r=STR[17],q=STR[16];back.at=await count();back.closed=!(await isOpen(r));await tap('^Flip$');back.flip=!(await isOpen(r));await tap('^Flip$');
      await tap('^Previous idea$');back.prev=await isOpen(q);await tap('^Next idea$');back.again=await isOpen(r);
      const x=async()=>{const m=await rd(r);const c=m.bub&&m.bub.close;if(c){await b.page.mouse.click(c.l+c.w/2,c.t+c.h/2);await wait(400);}const shut=!(await isOpen(r));
        /* TS13: idea 18 has a turn too, and its bubble stands over the card, on a short phone and sideways over the two tabs as well: it is closed by its own x before a tab is tapped, as a finger does */
        const t=await b.page.evaluate(READ,{says:'^Your turn: ',dialog:true});if(t.bub&&t.bub.close){const z=t.bub.close;await b.page.mouse.click(z.l+z.w/2,z.t+z.h/2);await wait(400);}return shut;};
      back.x1=await x();await tap('^Idea 18 of 18, ',500);await tap('^18\\. .+, this idea$',400);back.list=await isOpen(r);
      back.x2=await x();await tap('^Tactics$',400);back.tac=!(await lk(r)).bub;await tap('^Strategy$',400);back.tab=await isOpen(r);
      back.x3=await x();await tap('^Back$',700);await b.tapText(/^Tactics( & strategy)?$/,{wait:700});await b.settle(600);back.n=await count();back.page=await isOpen(r);}
  }catch(e){err=String(e&&e.message||e).split('\n')[0].slice(0,220);}
  const f0=rows[0]&&rows[0].m;const N=rows.length;
  L.say(STR.length===18&&N===ids.length&&N>0&&rows.every(r=>r.n===r.k)&&!!t0&&!!t0.board&&!!f0&&f0.n64===64&&same(t0.board,f0.board)&&!err,P+'TC-TS9a PRECONDITION the bundle carries '+STR.length+' lessons, Strategy is up with its board ('+pt(f0&&f0.board)+', on Tactics '+pt(t0&&t0.board)+') and '+N+' ideas were read in order'+(err?' ('+err+')':''),{n:rows.map(r=>r.n)});
  if(!N||!f0||!t0||!f0.board||!t0.board){L.note(P+'no board to measure against: the lines b to j were not judged');L.say(b.errs.length===0,P+'TC-TS9k zero app errors',b.errs.slice(0,3));await b.close();return;}
  const say=(ok,id,what,bad,ev)=>L.say(ok&&bad.length===0,P+'TC-TS9'+id+' '+what+(bad.length?'; NOT on '+bad.map(x=>x.k+(x.w?' ['+x.w+']':'')).join(' '):''),ev||bad.slice(0,4));
  const ideas=N===18?'all 18 ideas':N+' ideas ('+ids.join(', ')+')';
  if(G.card){   /* the tablet: the card holds it whole */
    const bad=rows.filter(r=>!!r.u.bub||!!r.u.more||!r.u.one||!r.u.one.s.every(x=>x==='whole')||!r.u.eyes||!r.u.eyes.s.every(x=>x==='whole')||r.u.scrolls||r.u.mask||r.u.one.dots).map(r=>({k:r.k,w:(r.u.bub?'a bubble; ':'')+(r.u.more?'a more tap; ':'')+(r.u.one?r.u.one.s.join(','):'no lesson')}));
    say(true,'j','on '+ideas+' nothing opens by itself: the card under the top row holds the eyes line and the whole lesson ('+[...new Set(rows.map(r=>r.u.one?r.u.one.n:0))].sort().join(' or ')+' lines), nothing to scroll, no more tap',bad);
    L.say(b.errs.length===0,P+'TC-TS9k zero app errors',b.errs.slice(0,3));await b.close();return;}
  const board=f0.board,foot=Math.max(...[byName(f0,/^Back$/)[0],byName(f0,/^Menu and settings$/)[0]].filter(Boolean).map(x=>x.b)),flip=byName(f0,/^Flip$/)[0];
  // b
  {const bad=[];let nLines=0,scr=0,led=0;for(const r of rows){const t=STR[r.k-1],u=r.u.bub;if(!u){bad.push({k:r.k,w:'no bubble'});continue;}const full=flat(t.text),lead=flat(EYES+t.look)+full;let txt=flat(u.text);const w=[];
      if(TURN[r.k]){if(txt.endsWith(TAPSAYS))txt=txt.slice(0,-TAPSAYS.length);else w.push('does not end with the Your turn tap');}   /* TS12: on an idea with a turn the bubble ends with the tap's words - and only there (an idea without one is compared whole, below) */
      const cd=TURN[r.k]?r.u:r.fu;   /* TS12: the card while the lesson is open - on an idea with a turn the folded card is the turn's (a goal line of one line), so what the card under the lesson can show is read under it */
      const both=!!cd&&!!cd.eyes&&!!cd.one&&cd.eyes.s.every(x=>x==='whole')&&cd.one.s.every(x=>x==='whole');
      if(txt!==full&&txt!==lead)w.push('says "'+u.text.slice(0,40)+'..."');else if((txt===lead)===both)w.push(both?'starts with the eyes line, which the card shows whole':'does not start with the eyes line, which the card cannot show with a line of the lesson');if(txt===lead)led++;
      if(!WHITE.test(r.m.bub?r.m.bub.bg:''))w.push('not white');if(u.fs<14)w.push(u.fs+' points');const sc=u.sh>u.ch+1;if(sc)scr++;nLines=Math.max(nLines,u.n);
      if(G.whole&&(sc||!u.rest.every(x=>x==='whole')))w.push('scrolls: '+u.sh+' in '+u.ch+', '+u.n+' lines');
      if(sc&&(u.rest.includes('part')||!u.rest.includes('whole')||u.last!=='whole'||!u.fade||!/auto|scroll/.test(u.oy)))w.push('lines at rest '+u.rest.join(',')+', the last after the scroll '+u.last+(u.fade?'':', no fade'));if(w.length)bad.push({k:r.k,w:w.join('; ')});}
    say(true,'b','on '+ideas+' the whole lesson is open by itself in the white bubble, in '+Math.min(...rows.map(r=>r.u.bub?r.u.bub.fs:99))+' point type, '+nLines+' lines at most; '+(scr?scr+' scroll inside it, whole lines at rest and the last one a scroll away under a fade':'nothing scrolls')+(led?'; '+led+' start with the eyes line, where the card cannot show it with a line of the lesson':''),bad);}
  // c
  {const bad=[];let top=1e9,bot=-1e9;for(const r of rows){const u=r.m.bub;if(!u){bad.push({k:r.k,w:'no bubble'});continue;}const w=[];top=Math.min(top,u.box.t);bot=Math.max(bot,u.box.b);if(u.on.length)w.push('over '+u.on.length+' squares');if(u.overBoard!==false)w.push('its box '+pt(u.box)+' crosses the board');
      if(u.box.t<foot-0.5)w.push('over the top row: '+u.box.t+' above '+foot);if(G.side?!(u.box.l>=board.r-0.5&&flip&&u.box.b<=flip.t+0.5):!(u.box.b<=board.t+0.5))w.push('box '+pt(u.box));
      const out=r.m.btns.filter(x=>x.n&&!x.card&&!x.off&&x.h>=20&&!/^(Tactics|Strategy)$/.test(x.n));const hid=out.filter(x=>x.under||!x.hit);if(out.length<6||hid.length)w.push('controls '+out.length+', covered '+hid.map(x=>x.n).join(', '));if(w.length)bad.push({k:r.k,w:w.join('; ')});}
    say(true,'c','on '+ideas+' it is never over the top row (its foot '+foot+'), a square of the board ('+pt(board)+'), the icon row or the count row: it stands between '+top+' and '+bot,bad);}
  // d
  {const s0=sig(f0),st=sig(t0);const bad=[];for(const r of rows){const w=[];for(const [n,m] of [['open',r.m],['folded',r.fm]]){if(!m){w.push(n+' not read');continue;}if(!same(m.board,board))w.push(n+': the board '+pt(m.board));if(!eq(sig(m),s0))w.push(n+': '+sig(m).map((x,i)=>same(x,s0[i])?'':String(NAMES[i])+' '+pt(x)).filter(Boolean).join(', '));if(m.root[0]>m.root[1])w.push(n+': the page scrolls '+m.root.join(' of '));}if(w.length)bad.push({k:r.k,w:w.join('; ')});}
    say(s0.every(Boolean)&&eq(s0,st),'d','the board, Back, the menu, Flip, Previous, Next and the count are in the same places on '+ideas+', open and folded, and as on Tactics ('+(eq(s0,st)?'yes':'NO: '+s0.map((x,i)=>same(x,st[i])?'':String(NAMES[i])+' '+pt(x)+' was '+pt(st[i])).filter(Boolean).join(', '))+'); the page does not scroll',bad);}
  // e
  {const sq=board.w/8;const bad=[];for(const r of rows){const t=r.m.bub&&r.m.bub.tail;if(!t){bad.push({k:r.k,w:'no tail'});continue;}const x=(t.l+t.r)/2,y=(t.t+t.b)/2;const ok=G.side?(t.l>=board.r-0.5&&t.l<=board.r+8&&y>=board.t+2*sq-0.5&&y<=board.t+3*sq+0.5):(Math.abs(t.b-board.t)<=1&&x>=board.l+3*sq&&x<=board.l+4*sq);if(!ok)bad.push({k:r.k,w:pt(t)});}
    const t=f0.bub&&f0.bub.tail;say(true,'e','on '+ideas+' its tail is on the board\'s edge, '+(G.side?'beside the third row down':'over the fourth file')+' (idea '+rows[0].k+': '+pt(t)+', the board '+pt(board)+')',bad);}
  // f
  {const bad=[];let both=0;for(const r of rows){const v=r.fu;const w=[];if(!v){bad.push({k:r.k,w:'not folded'});continue;}if(v.bub)w.push('the bubble is STILL up');if(TURN[r.k]&&!String(r.turn||'').startsWith('Your turn: '+TURN[r.k].head))w.push('the x did not start the turn: "'+String(r.turn).slice(0,30)+'"');   /* TS12 */const E=v.eyes,T=v.one,M=v.more;if(!E||!E.on)w.push('the eyes line is not on the screen');if(!M)w.push('no more tap');const all=[...(E?E.s:[]),...(T?T.s:[])];if(all.includes('part'))w.push('a line is drawn in part');if(v.mask)w.push('the card fades');if(v.scrolls)w.push('the card scrolls');
      const full=!!E&&!!T&&E.s.every(x=>x==='whole')&&T.n===1&&T.s[0]==='whole';if(full)both++;if(G.whole&&!full)w.push('eyes '+(E?E.s.join(','):'none')+' / lesson '+(T?T.s.join(','):'none'));
      if(full&&M&&!(T.dots&&T.on&&T.box.r<=M.pill.l+0.5&&Math.abs((M.pill.t+M.pill.b)/2-(T.first.t+T.first.b)/2)<=2))w.push('the lesson\'s line ends at '+T.box.r+(T.dots?' in dots':' with NO dots')+', more from '+M.pill.l);
      if(!full&&E&&M&&TURN[r.k]&&!G.side){const c=r.fm&&byName(r.fm,/^Strategy$/)[0];   /* TS12: upright, a card with room for the goal line alone says it whole, and the tap ends the chips' line over it */
        if(!E.s.every(x=>x==='whole'))w.push('the goal line is not whole');if(!c||Math.abs((M.pill.t+M.pill.b)/2-(c.t+c.b)/2)>2||M.pill.l<c.r+0.5)w.push('more is not at the end of the chips\' line');}
      else if(!full&&E&&M){const z=E.lastOn;if(!z||Math.abs((M.pill.t+M.pill.b)/2-(z.t+z.b)/2)>2)w.push('more is not on the last line shown');}
      if(M&&v.card&&!(M.pill.l>=v.card.l&&M.pill.r<=v.card.r&&M.pill.t>=v.card.t&&M.pill.b<=v.card.b))w.push('more is not inside the card');if(w.length)bad.push({k:r.k,w:w.join('; ')});}
    say(true,'f','the x folds it'+(rows.some(r=>TURN[r.k])?' (on '+rows.filter(r=>TURN[r.k]).length+' ideas it starts the turn, whose own x then leaves the goal line in the eyes line\'s place)':'')+': on '+both+' of '+N+' the card shows the eyes line whole and one line of the lesson that ends in dots before "'+(rows[0].fu&&rows[0].fu.more?rows[0].fu.more.says:'')+'"'+(both<N?', on the others the whole lines of the eyes line that fit, the tap at the end of the last':'')+'; no line drawn in part, no fade, no scroll',bad);}
  // g
  {const bad=[];let w0=1e9,h0=1e9;for(const r of rows){const M=r.fu&&r.fu.more;if(!M){bad.push({k:r.k,w:'no more tap'});continue;}w0=Math.min(w0,M.rw);h0=Math.min(h0,M.rh);const w=[];if(!M.met||M.rw<43.5||M.rh<43.5)w.push('a tap of '+M.rw+'x'+M.rh);if(M.fs<12)w.push(M.fs+' points');if(!/^more/.test(M.says))w.push('reads "'+M.says+'"');if(!r.again||!r.again.bub||flat(r.again.bub.text)!==flat(r.u.bub&&r.u.bub.text))w.push('the lesson did not open again');if(w.length)bad.push({k:r.k,w:w.join('; ')});}
    say(true,'g','more takes a tap over '+w0+' by '+h0+' points and opens the same lesson again on '+ideas,bad);}
  // h
  {const B=back;const got=[['the idea before',B.prev],['back on it',B.again],['the list',B.list],['the other tab and back',B.tab],['the page opened again',B.page&&B.n===18]];const bad=got.filter(x=>x[1]!==true).map(x=>x[0]);const late=rows.filter((r,i)=>i>0&&!r.u.bub).length;
    L.say(B.at===18&&B.closed===true&&B.flip===true&&B.x1===true&&B.x2===true&&B.x3===true&&B.tac===true&&bad.length===0&&late===0,P+'TC-TS9h folded is for that idea only: each next idea opened by itself ('+(N-1-late)+' of '+(N-1)+'), and idea 18, folded, stays folded on a Flip ('+(B.flip?'yes':'NO')+') and opens again from '+got.map(x=>x[0]+(x[1]===true?'':' NO')).join(', '),B);}
  // i
  {const bad=[];for(const r of rows){const u=r.m.bub;if(!u){bad.push({k:r.k,w:'no bubble'});continue;}const w=[];if(u.cut.length)w.push('cuts '+u.cut.join(' | '));const c=u.close;if(!c||!c.hit||c.w<43.5||c.h<43.5||c.over)w.push('the x '+(c?(c.w+'x'+c.h+(c.hit?'':' covered')+', over '+c.over+' lines'):'is missing'));if(w.length)bad.push({k:r.k,w:w.join('; ')});}
    say(true,'i','on '+ideas+' its edge runs through no line and no chip, and its x is 44 by 44 and over no word',bad);}
  L.say(b.errs.length===0,P+'TC-TS9k zero app errors',b.errs.slice(0,3));await b.close();};

L.run(async()=>{for(const G of ALLG){if(ONLYG.length&&!ONLYG.includes(G.k))continue;await go(G);}},'504-a-strategy-lesson-opens-whole-in-the-white-bubble');
