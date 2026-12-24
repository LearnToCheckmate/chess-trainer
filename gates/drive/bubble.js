'use strict';
// gates/drive/bubble.js - one reading of a screen that says something in THE WHITE BUBBLE, and the lines every such bubble gets. Written for gate 433 (batch 18 #557
// LY26: what the app says after a move in Tactics, Puzzles and the mistakes drill) and shared with gate 437 (PZ13 and TS5: a hint) on 23 Dec 2026.
// HOW IT FINDS THINGS (#432: never by a hook a change adds): the bubble is THE BOX THAT SAYS THE WORDS - the smallest painted element whose text holds them, then the
// dialog it stands in (role=dialog), else itself; its colour is its own computed background; its tail is its one child that sticks out of its box; every control is
// found by its NAME (aria-label, else its words); the board is the widest 8-column grid and the 64 squares its children; the task is found by its WORDS and its card is
// the nearest box with a border and round corners round them.
const L=require('../lib');const path=require('path');const fs=require('fs');
const WHITE=/^rgb\(245, 243, 238\)$/;
// One reading of the screen. a.says / a.task / a.gone are regular-expression sources. a.dialog: only a dialog counts as the box that says them (TS9: a Strategy card draws one line of the
// same words under the bubble, and that line is the smaller box).
const READ=(a)=>{const r1=v=>Math.round(v*10)/10;const R=e=>{if(!e)return null;const q=e.getBoundingClientRect();return {l:r1(q.left),t:r1(q.top),r:r1(q.right),b:r1(q.bottom),w:r1(q.width),h:r1(q.height)};};
  const shown=e=>{const q=e.getBoundingClientRect();if(!(q.width>1&&q.height>1))return false;for(let x=e;x&&x.nodeType===1;x=x.parentElement){const cs=getComputedStyle(x);if(cs.visibility==='hidden'||cs.display==='none'||+cs.opacity<0.05)return false;}return true;};
  const norm=s=>(s||'').replace(/\s+/g,' ').trim();const own=e=>[...e.childNodes].filter(x=>x.nodeType===3||(x.nodeType===1&&x.hasAttribute('data-words'))/* batch 18 LS43: a text with dots under its chess words is one inline box in its element */).map(x=>x.textContent).join('');
  const cross=(p,q)=>!!p&&!!q&&p.l<q.r-0.5&&q.l<p.r-0.5&&p.t<q.b-0.5&&q.t<p.b-0.5;
  const hitOf=(x,y)=>(x>=0&&y>=0&&x<innerWidth&&y<innerHeight)?document.elementFromPoint(x,y):null;
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')&&shown(d)).sort((p,q)=>q.getBoundingClientRect().width-p.getBoundingClientRect().width)[0];
  const sqs=g?[...g.children].filter(c=>c.tagName==='DIV').slice(0,64):[];
  const firstLine=(e)=>{for(const n of e.childNodes){if(n.nodeType!==3||!/\S/.test(n.data))continue;const rg=document.createRange();rg.selectNodeContents(n);const f=[...rg.getClientRects()].filter(q=>q.width>1&&q.height>1)[0];if(f)return f;}return null;};   /* the first line of an element's own words, whatever stands beside them */
  /* the box that says the words: the smallest painted element whose text holds them, then the dialog it stands in, else itself */
  let say=null;if(a.says){const re=new RegExp(a.says);let ba=1e12;for(const e of document.querySelectorAll(a.dialog?'[role=dialog]':'div,span,b,p')){if(!shown(e)||!re.test(norm(e.textContent)))continue;const q=e.getBoundingClientRect();if(q.width*q.height<ba){ba=q.width*q.height;say=e;}}}
  const box=say?(say.closest('[role=dialog]')||say):null;const bq=box?box.getBoundingClientRect():null;
  /* the task: the element whose own text is the task's words; its card: the nearest box round it with a border and round corners */
  let task=null,card=null,te=null;if(a.task){const re=new RegExp(a.task);te=[...document.querySelectorAll('div,span')].find(x=>!(box&&box.contains(x))&&!x.closest('[role=dialog]')&&re.test(norm(own(x))))||null;
    for(let e=te&&te.parentElement;e&&e!==document.body;e=e.parentElement){const cs=getComputedStyle(e);if(parseFloat(cs.borderTopWidth)>0&&parseFloat(cs.borderTopLeftRadius)>0){card=e;break;}}
    if(te){const f=firstLine(te);let hit=null;if(f){const h=hitOf(f.left+Math.min(20,f.width/2),f.top+f.height/2);hit=!!h&&(h===te||te.contains(h)||(h.contains(te)&&!(box&&box.contains(h))));}task={...R(te),shown:shown(te),hit,first:f?{l:r1(f.left),t:r1(f.top),r:r1(f.right),b:r1(f.bottom)}:null};}}
  let bub=null;if(box){
    /* a line of the text that is scrolled out of sight inside the bubble is not its tail (PZ23 at 320x568: the label's line under the solved line) */const outOfSight=(e,q)=>{for(let a=e.parentElement;a&&a!==box;a=a.parentElement)if(/auto|scroll|hidden|clip/.test(getComputedStyle(a).overflowY)&&q.top>=a.getBoundingClientRect().bottom-0.5)return true;return false;};
    const tail=[...box.querySelectorAll('*')].find(e=>{const q=e.getBoundingClientRect();return q.width>1&&q.height>1&&!outOfSight(e,q)&&((q.top>=bq.bottom-0.5&&q.bottom>bq.bottom+0.5)||(q.right<=bq.left+0.5&&q.left<bq.left-0.5));})||null;
    const sc=[box,...box.querySelectorAll('*')].find(e=>/auto|scroll/.test(getComputedStyle(e).overflowY))||null;
    /* CAN ALL OF IT BE READ [batch 18 QA49, the final read's T4: 'whole' was true of any box that scrolls, and the box is found by its scrolling]: the first character of its words with the text at its top,
       and the last with the text really scrolled to its end (then put back where it was), each inside everything that cuts it - the scroller, any clipping box between it and the bubble, the bubble's own edge
       and the screen. A figurine piece is read by its own box, a character of two code units whole.
       THE WORDS ARE THE BUBBLE'S, WHEREVER IN IT THEY STAND [batch 18, B14, 24 Dec 2026; gate 433's nine red lines on c3d44714]: a message of one short sentence is the bubble's HEADER, bold beside the
       close, and the box that scrolls under it is empty (the app's `solo`: '✗ Re7 hangs the rook (Rxe7).', '👁 Play Rc1+: squares highlighted.'). QA49 looked for words in the scrolling box alone, so a
       bubble that shows its whole message read NO WORDS IN IT. The words are read in the two parts a finger meets: what stands still (the header: every word outside the scrolling box) and what scrolls (the
       text). EACH part that has words is held to the rule above - its first character with the text at its top, its last with the text scrolled to its end - and a bubble with no word in either part has no
       ends at all, which the line that reads this says. Nothing is asked less than before: a bubble with a header over its text is now also asked that the header is whole inside it.
       THREE THINGS MUST NOT COME BACK (B17, who wrote QA49's line; its control is gates/pairs/breaks/qa49-the-bubble-cuts-its-words-and-does-not-scroll.diff, which must keep turning the b line red):
       (1) 'it scrolls, so it is whole'; (2) 'no words in the scrolling box, so pass' - a bubble with no word anywhere stays red; (3) the last character read without the scroll to the end. */
    let ends=null;{const parts={head:[],text:[]};const tw=document.createTreeWalker(box,NodeFilter.SHOW_TEXT);let n;while((n=tw.nextNode())){if(!/\S/.test(n.data)||n.parentElement.closest('button'))continue;((sc&&sc.contains(n))?parts.text:parts.head).push(n);}
      const at=(n,i)=>{const ic=n.parentElement.closest('[data-san-piece]');let q;if(ic)q=ic.getBoundingClientRect();else{const lo=/[\uDC00-\uDFFF]/.test(n.data[i])?i-1:i,hi=/[\uD800-\uDBFF]/.test(n.data[lo])?lo+2:lo+1;const g=document.createRange();g.setStart(n,lo);g.setEnd(n,hi);q=g.getBoundingClientRect();}
        let t=Math.max(bq.top,0),b=Math.min(bq.bottom,innerHeight);for(let x=n.parentElement;x&&x!==box;x=x.parentElement){if(getComputedStyle(x).overflowY==='visible')continue;const o=x.getBoundingClientRect();t=Math.max(t,o.top);b=Math.min(b,o.bottom);}
        return {t:r1(q.top),b:r1(q.bottom),see:[r1(t),r1(b)],in:q.height>0&&q.top>=t-1&&q.bottom<=b+1};};
      const st0=sc?sc.scrollTop:0;const got={};
      for(const k of ['head','text']){const ns=parts[k];if(!ns.length)continue;const f=ns[0],l=ns[ns.length-1];if(sc)sc.scrollTop=0;const a=at(f,f.data.search(/\S/));if(sc)sc.scrollTop=sc.scrollHeight;let z=at(l,l.data.replace(/\s+$/,'').length-1);
        /* TS11: a bubble may end in a button under its words (the practice set's, 44 tall, the last line of what scrolls). With the text at its very end the last WORD then stands above what shows, though a finger
           brings it back by scrolling up again: where the last character is over the top of what shows, the text is really scrolled back by that much and read once more. A text that cannot be scrolled is not helped by this */
        if(sc&&!z.in&&z.t<z.see[0]){sc.scrollTop=Math.max(0,sc.scrollTop-(z.see[0]-z.t)-1);z=at(l,l.data.replace(/\s+$/,'').length-1);}
        got[k]={first:a,last:z,n:ns.length};}
      if(sc)sc.scrollTop=st0;const ks=Object.keys(got);if(ks.length)ends={parts:got,all:ks.every(k=>got[k].first.in&&got[k].last.in)};}
    const clamps=[box,...box.querySelectorAll('*')].filter(e=>{const v=getComputedStyle(e).webkitLineClamp;return v&&v!=='none';}).length;
    const cl=[...box.querySelectorAll('button')].find(e=>/^Close/.test(e.getAttribute('aria-label')||''))||null;let clHit=null;if(cl){const q=cl.getBoundingClientRect();const h=hitOf(q.left+q.width/2,q.top+q.height/2);clHit=!!h&&cl.contains(h);}
    /* words of the bubble under the close's drawn x (its own box when it draws none): the lines of text, clipped to the part of the bubble they scroll in */
    let clOver=null;if(cl){const x=(cl.querySelector('svg')||cl).getBoundingClientRect(),z=sc?sc.getBoundingClientRect():bq;clOver=0;const tw=document.createTreeWalker(box,NodeFilter.SHOW_TEXT);let n;while((n=tw.nextNode())){if(!/\S/.test(n.data)||cl.contains(n))continue;const r=document.createRange();r.selectNodeContents(n);const inS=!!sc&&sc.contains(n);
      for(const q of r.getClientRects()){const t=inS?Math.max(q.top,z.top):q.top,b=inS?Math.min(q.bottom,z.bottom):q.bottom;if(q.width>0.5&&b-t>1&&q.left<x.right-0.5&&q.right>x.left+0.5&&t<x.bottom-0.5&&b>x.top+0.5)clOver++;}}}
    /* the board under it: every square's centre and four inner corners */
    const on=[];sqs.forEach((c,i)=>{const q=c.getBoundingClientRect();const pts=[[q.left+q.width/2,q.top+q.height/2],[q.left+2,q.top+2],[q.right-2,q.top+2],[q.left+2,q.bottom-2],[q.right-2,q.bottom-2]];
      if(pts.some(([x,y])=>{const h=hitOf(x,y);return !!h&&box.contains(h);}))on.push('abcdefgh'[i%8]+(8-Math.floor(i/8)));});   /* named as the grid's cell, not the square's own name (a flipped board's a8 is its h1): only the count matters */
    /* the lines of the screen round it (a chip or a button by its whole box; the board's own letters aside) that the bubble's edge runs through: upright its top edge, sideways - it stands
       right of the board - its foot, which also passes the line under the card ('Tap the piece to move.') */
    const cut=[];{const rootEl=document.getElementById('root');const side=!!g&&bq.left>=g.getBoundingClientRect().right-1;const edge=side?bq.bottom:bq.top;const tw=document.createTreeWalker(rootEl,NodeFilter.SHOW_TEXT);let n;while((n=tw.nextNode())){if(!/\S/.test(n.data)||!n.parentElement||(g&&g.contains(n.parentElement))||!shown(n.parentElement)||box.contains(n.parentElement))continue;const chip=n.parentElement.closest('button')||(parseFloat(getComputedStyle(n.parentElement).borderTopWidth)>0&&n.parentElement!==card?n.parentElement:null);
      let rs;if(chip)rs=[chip.getBoundingClientRect()];else{const r=document.createRange();r.selectNodeContents(n);rs=[...r.getClientRects()];}
      for(const q of rs)if(q.width>0.5&&q.top<edge-1&&q.bottom>edge+1&&q.left<bq.right&&q.right>bq.left)cut.push(n.data.trim().slice(0,18));}}
    bub={box:R(box),bg:getComputedStyle(box).backgroundColor,dialog:box.getAttribute('role')==='dialog',label:box.getAttribute('aria-label')||'',text:norm(box.textContent),said:(()=>{const c=box.cloneNode(true);c.querySelectorAll('button').forEach(x=>x.remove());return norm(c.textContent);})() /* TS11: its words without those of a button that stands in it (the practice set's, under the answer) */,tail:R(tail),
      sc:sc?{sh:sc.scrollHeight,ch:sc.clientHeight,oy:getComputedStyle(sc).overflowY}:null,ends,clamps,close:cl?{...R(cl),n:cl.getAttribute('aria-label'),hit:clHit,over:clOver}:null,on,cut,
      overBoard:g?(cross(R(box),R(g))||cross(R(tail),R(g))):null};}
  const btns=[...document.querySelectorAll('button,[role=button]')].filter(e=>shown(e)&&!(box&&box.contains(e))).map(e=>{const q=e.getBoundingClientRect();const h=hitOf(q.left+q.width/2,q.top+q.height/2);let op=1;for(let x=e;x&&x.nodeType===1;x=x.parentElement)op*=+getComputedStyle(x).opacity;
    return {n:e.getAttribute('aria-label')||norm(e.textContent).slice(0,40),...R(e),dis:!!e.disabled||e.getAttribute('aria-disabled')==='true',pr:e.getAttribute('aria-pressed'),op:r1(op),off:q.left+q.width/2<0||q.left+q.width/2>=innerWidth,card:!!card&&(card.contains(e)||(q.left>=card.getBoundingClientRect().left-1&&q.right<=card.getBoundingClientRect().right+1&&q.top>=card.getBoundingClientRect().top-1&&q.bottom<=card.getBoundingClientRect().bottom+1)) /* the card's own: in it, or drawn inside its box (the more tap of a folded task) */,hit:!!h&&(h===e||e.contains(h)),under:!!bq&&cross(R(e),R(box))};});
  const gone=a.gone?[...document.querySelectorAll('div,span,b,p')].filter(e=>shown(e)&&new RegExp(a.gone).test(norm(own(e)))).length:null;
  /* any word of a.show drawn and under its own centre (the hint, the end card's words) */
  let show=null;if(a.show){const re=new RegExp(a.show);const e=[...document.querySelectorAll('div,span')].find(x=>shown(x)&&re.test(norm(own(x))));if(e){const f=firstLine(e);const h=f?hitOf(f.left+Math.min(20,f.width/2),f.top+f.height/2):null;show={...R(e),hit:!!h&&(h===e||e.contains(h)||h.contains(e))};}}
  const root=document.getElementById('root');
  const pd=document.querySelector('[data-pad]');
  return {vw:innerWidth,vh:innerHeight,pad:pd?pd.getAttribute('data-pad'):null,root:[root.scrollHeight,root.clientHeight],board:R(g),n64:sqs.length,bub,btns,task,card:R(card),gone,show};};
const same=(p,q)=>!!p&&!!q&&['l','t','w','h'].every(k=>Math.abs(p[k]-q[k])<=0.5);
const byName=(m,re)=>m.btns.filter(x=>re.test(x.n));
const pt=(r)=>r?[r.l,r.t,r.r,r.b].join(','):'none';
const tapName=async(b,name)=>{const p=await b.page.evaluate((n)=>{const sh=e=>{const q=e.getBoundingClientRect();if(!(q.width>1&&q.height>1))return false;for(let x=e;x&&x.nodeType===1;x=x.parentElement){const cs=getComputedStyle(x);if(cs.visibility==='hidden'||cs.display==='none')return false;}return true;};
  const e=[...document.querySelectorAll('button,[role=button]')].filter(x=>sh(x)&&(x.getAttribute('aria-label')||(x.textContent||'').trim()||'')===n).sort((p,q)=>q.getBoundingClientRect().top-p.getBoundingClientRect().top)[0];if(!e)return null;const q=e.getBoundingClientRect();return [q.left+q.width/2,q.top+q.height/2];},name);
  if(!p)return false;await b.page.mouse.click(p[0],p[1]);await b.page.waitForTimeout(500);return true;};
const tapClose=async(b,m)=>{if(!m||!m.bub||!m.bub.close)return false;const c=m.bub.close;await b.page.mouse.click(c.l+c.w/2,c.t+c.h/2);await b.page.waitForTimeout(500);return true;};
/* foldLesson(b) [batch 18 TS9, his pick A on question 273]: on a phone a Strategy lesson opens by itself in the bubble over its card, and the two tabs in the card are under it, as on his picture.
   This taps the bubble's own x, so the card and its tabs can be read and tapped; a screen with no lesson open is left as it is. It says whether one was folded.
   TS12 (his answer A on question 278: 'all 18 ideas end with your turn'): on an idea that has a turn that x starts it, and the turn's own bubble ('Your turn: ...') stands over the same card. That one is
   closed by its x too; the pause before it is for the app's rule that a second tap at one spot within 350 ms is not a new tap (HM14). The card then shows the turn's goal line where the eyes line stood. */
const foldLesson=async(b,ms)=>{const xOf=(a)=>b.page.evaluate((a)=>{const d=[...document.querySelectorAll('[role=dialog]')].find(e=>e.getBoundingClientRect().height>1&&(a.name?e.getAttribute('aria-label')===a.name:(e.textContent||'').replace(/\s+/g,' ').trim().startsWith(a.words)));const c=d&&[...d.querySelectorAll('button')].find(e=>/^Close/.test(e.getAttribute('aria-label')||''));if(!c)return null;const r=c.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2];},a);
  const q=await xOf({name:'The lesson'});if(!q)return false;await b.page.mouse.click(q[0],q[1]);await b.page.waitForTimeout(ms==null?200:ms);
  const t=await xOf({words:'Your turn: '});if(t){await b.page.waitForTimeout(400);await b.page.mouse.click(t[0],t[1]);await b.page.waitForTimeout(ms==null?200:ms);}return true;};
/* shots(dir) gives shot(b,tag): a numbered picture of the screen in dir, or nothing where no dir was asked for */
const shots=(dir)=>{let n=0;if(dir)fs.mkdirSync(dir,{recursive:true});return async(b,tag)=>{if(!dir)return;try{await b.page.screenshot({path:path.join(dir,String(++n).padStart(2,'0')+'-'+tag.replace(/[^a-z0-9+]+/gi,'-')+'.png')});}catch(e){}};};
const launch=(G,name,store)=>L.launch(Object.assign({geo:G.geo,name,store:Object.assign({ct_pool:'3'},store||{})},G.ins?{realInsets:G.ins}:{}));
/* the square a move went to, on the screen: counted off the board's own squares (the grid's cells run from the top-left as drawn) */
const sqOf=async(b,sq)=>{const c=await b.sqCenter(sq);return {x:c.x,y:c.y,half:c.bd.sq/2};};
/* wait until the words are on screen (the app writes them within a frame or two of the move; the reading settles past any reply on the board) */
const until=async(b,re,ms)=>{const t0=Date.now();while(Date.now()-t0<(ms||4000)){if(await b.page.evaluate((s)=>new RegExp(s).test((document.getElementById('root').textContent||'').replace(/\s+/g,' ')),re))return true;await b.page.waitForTimeout(60);}return false;};
// The lines every bubble gets. P: the line prefix; m: the reading with the bubble open; m0: the fresh screen; at: the move's square on screen, or null for a
// message about no move (a hint: then the line says there is NO tail); id: the lines' own case id, the letter follows it.
const bubble=(P,what,m,m0,at,G,words,id='TC-LY26')=>{const u=m&&m.bub;
  const whole=(e)=>e?Object.keys(e.parts).map(k=>'its '+(k==='head'?'header':'text')+' '+['first','last'].map(j=>{const c=e.parts[k][j];return j+' character '+c.t+'..'+c.b+(c.in?' in ':' NOT IN ')+c.see.join('..');}).join(', ')).join('; '):'NO WORDS IN IT';
  L.say(!!u&&u.dialog&&WHITE.test(u.bg)&&(words.test(u.text)||words.test(u.said))&&!!u.sc&&!!u.ends&&u.ends.all&&u.clamps===0&&!!u.close&&u.close.hit===true&&u.close.w>=43.5&&u.close.h>=43.5&&u.close.over===0,P+id+'b '+what+': the words are in a white bubble and whole - '+(u?('"'+u.text.slice(0,70)+'" in a '+(u.dialog?'dialog':'box that is no dialog')+' of '+u.bg+', its text box '+(u.sc?(u.sc.sh+' of '+u.sc.ch+' ('+u.sc.oy+')'):'is NO scroller')+', '+whole(u.ends)+', '+u.clamps+' clamps, its close '+(u.close?(u.close.w+'x'+u.close.h+(u.close.hit?'':' NOT under its own centre')+' over '+u.close.over+' lines of it'):'MISSING')):'no box says them'),u&&{box:u.box,bg:u.bg,text:u.text,sc:u.sc,ends:u.ends,close:u.close});
  L.say(!!u&&u.on.length===0&&u.overBoard===false&&m.n64===64,P+id+'c '+what+': never the board - '+(u?(u.on.length+' of the '+m.n64+' squares hit-test into the bubble'+(u.on.length?' ('+u.on.slice(0,10).join(' ')+')':'')+', its box '+pt(u.box)+(u.tail?' and tail '+pt(u.tail):'')+(u.overBoard?' OVERLAP':' clear of')+' the board '+pt(m.board)):'no bubble'),u&&{on:u.on,box:u.box,tail:u.tail,board:m.board});
  {const out=m?m.btns.filter(x=>x.n&&x.h>=20&&!x.card&&!x.off):[];const bad=out.filter(x=>x.under||!x.hit);const need=G.need||[];const miss=need.filter(re=>!out.some(x=>re.test(x.n)));
    L.say(!!u&&out.length>=need.length&&miss.length===0&&bad.length===0,P+id+'d '+what+': never a button or the row - '+out.length+' controls outside the card ('+out.map(x=>x.n.replace(/[:,].*/,'')).join(', ')+'), '+bad.length+' under the bubble or not under their own centre'+(bad.length?' ('+bad.map(x=>x.n.replace(/[:,].*/,'')+(x.under?' UNDER':'')+(x.hit?'':' NOT HIT')).join(', ')+')':'')+(miss.length?'; MISSING '+miss.map(String).join(' '):''),{bad,miss:miss.map(String)});}
  if(at===null)L.say(!!u&&!u.tail,P+id+'e '+what+': it is about no move, so the bubble has no tail'+(u&&u.tail?' - IT HAS ONE at '+pt(u.tail):''),u&&{tail:u.tail});
  else{const t=u&&u.tail;let ok=false,how='no tail';
    if(t&&at){if(!G.side){const c=Math.round((t.l+t.r)*5)/10;ok=c>=at.x-at.half-0.5&&c<=at.x+at.half+0.5&&t.t>=u.box.b-0.5;how='its centre '+c+(ok?' in':' NOT in')+' the move\'s file ('+Math.round((at.x-at.half)*10)/10+'..'+Math.round((at.x+at.half)*10)/10+'), under the bubble\'s foot';}
      else{const c=(t.t+t.b)/2;const inRow=c>=at.y-at.half-0.5&&c<=at.y+at.half+0.5;const above=at.y<u.box.t+at.half,below=at.y>u.box.b-at.half;const atEnd=(above&&t.t-u.box.t<=28)||(below&&u.box.b-t.b<=28);ok=(inRow||atEnd)&&t.r<=u.box.l+0.5;how='its centre '+c+(inRow?' in the move\'s rank row ('+(at.y-at.half)+'..'+(at.y+at.half)+')':atEnd?' at the bubble\'s end nearest the move\'s row ('+(at.y-at.half)+'..'+(at.y+at.half)+', the bubble '+u.box.t+'..'+u.box.b+')':' NOT at the move\'s row ('+(at.y-at.half)+'..'+(at.y+at.half)+')')+', on the bubble\'s left edge';}}
    L.say(ok,P+id+'e '+what+': the tail points at the move - '+how,{tail:t,at,box:u&&u.box});}
  L.say(!!m&&!!m0&&same(m.board,m0.board)&&m.root[0]<=m.root[1],P+id+'g '+what+': the board is where the fresh screen had it ('+pt(m&&m.board)+', was '+pt(m0&&m0.board)+') and the screen does not scroll ('+(m&&m.root.join(' of '))+')',{open:m&&m.board,fresh:m0&&m0.board});
  /* 320x568 leaves the card one line under its chips: a finished card's state ('Answer: Nf6+') takes it, and the task is behind the more tap beside it (LY21's third gap) */
  const more=!!m&&m.btns.some(x=>x.card&&x.n==='Show the whole task');
  /* RE-KEYED [#557 LY37, B20, Thu 24 Dec 2026; the lead's word on B3's store pictures, gate 591 TC-LY37o]: on an upright iPad the card stands under the top row while the bubble is open, so the bubble never lies on
     the task there: the card is as wide as it was and its task's first line is under its own centre. Everywhere else the card is where the fresh screen had it */
  const up=!!m&&m.pad==='up',kept=!!m&&!!m0&&!!m.card&&!!m0.card&&(up?(Math.abs(m.card.l-m0.card.l)<=0.5&&Math.abs(m.card.w-m0.card.w)<=0.5&&m.card.t>=44&&m.card.t<=66&&!!m.task&&m.task.hit===true):same(m.card,m0.card));
  L.say(!!m&&!!m.task&&(m.task.shown||more)&&kept,P+id+'j '+what+': the task stays in its card - its words are '+(m&&m.task?(m.task.shown?'drawn':more?'one tap away, behind the more tap in the card':'NOT DRAWN'):'NOT THERE')+(up?(m.task&&m.task.hit===true?' and uncovered':' and COVERED')+', the card under the top row':'')+', the card '+pt(m&&m.card)+' (fresh '+pt(m0&&m0.card)+')',{task:m&&m.task,card:m&&m.card});
  L.say(!!u&&!!m.card&&u.cut.length===0&&(!G.side||u.box.b>=m.card.b-1),P+id+'l '+what+': no line of the card, nor any beside it, is cut by the bubble\'s edge - '+(u?(u.cut.length?('CUT: '+u.cut.join(' | ')):'none')+(G.side?', its foot '+u.box.b+' against the card\'s '+(m.card&&m.card.b):', its top '+u.box.t+', the card from '+(m.card&&m.card.t)):'no bubble'),u&&{cut:u.cut,box:u.box,card:m.card});};
const closed=(P,what,c,m0,id='TC-LY26')=>{
  const more=!!c&&c.btns.find(x=>x.card&&x.n==='Show the whole task');
  L.say(!!c&&!c.bub&&!!c.task&&(c.task.hit===true||(!c.task.shown&&!!more&&more.hit)),P+id+'f '+what+': x closes it and the task card is back - '+(c?(c.bub?'the words are STILL in a box ("'+c.bub.text.slice(0,40)+'")':'the words are gone')+', the task\'s first line '+(c.task?(c.task.shown?((c.task.hit?'is under its own centre':'is NOT under its own centre')+' ('+(c.task.first&&[c.task.first.l,c.task.first.t].join(','))+')'):(more?'is behind the more tap, which '+(more.hit?'is under its own centre':'is NOT under its own centre'):'is NOT DRAWN')):'NOT FOUND'):'not read'),c&&{bub:c.bub&&c.bub.box,task:c.task});
  L.say(!!c&&!!m0&&same(c.board,m0.board)&&c.root[0]<=c.root[1],P+id+'g '+what+', closed: the board is where the fresh screen had it ('+pt(c&&c.board)+')',{closed:c&&c.board,fresh:m0&&m0.board});};
module.exports={WHITE,READ,same,byName,pt,tapName,tapClose,foldLesson,shots,launch,sqOf,until,bubble,closed};
