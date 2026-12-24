'use strict';
// THE ENGINE BRANCH, STATED: every launch passes ct_pool '3'. Nothing asserted here reads an engine number.
// gates/regress/311-account-remove-behind-the-gear.js - AN IMPORTED ACCOUNT IS REMOVED ONLY FROM THE ACCOUNTS SHEET, AND ONLY AFTER IT
// ASKS. TC-R570a..h.
//
// WHY [#554 B2; jobs/review-list-account-chip-remove-button-is-20-points-beside-the-mine-toggle-aud-r11-2026-12-01, AUD-R11 P2]: on the
// Review list each Imported account chip carried a 20x20 remove x 6pt from its 44x20 mine toggle, and the x deleted the account and
// its games at once - one slip lost them. Kunal's q26 pick B (11:09 and 11:13pm ET, 1 Dec 2026): the x comes off the chips and the
// chips keep their size; an icon-only gear on the Review list (44pt target, accessible name 'Manage accounts') opens an Accounts sheet
// listing each account with its game count, a Remove at least 44 tall, and Done; Remove asks 'Remove <user> and its N games?' with
// Keep and Remove and says it is removed on his other devices too, and only Remove deletes.
// WHAT IT ASSERTS, at kunal761, 320x568 and 390x844, two seeded accounts (jfiddler1112 with 3 games, kunal2023 with 5). Controls are found
// by WHAT THEY SAY (aria-label, role, text), and a chip by the mine toggle it already carried, so the tree before reddens for the
// defect and not for a missing hook:
//  a  no control labelled 'Remove ...' is on screen with the sheet closed, and nothing in a chip is a button but its mine toggle;
//  b  the chips keep their size: each chip is 30 tall and its mine toggle 44x20, as on the tree before (measured on d741002ebec5);
//  c  one button labelled 'Manage accounts', icon only (no text, an svg), its target 44x44 by hit test at nine points across the 44x44
//     box centred on it, and no other control's box inside that target; and it costs the page nothing: no hooked element after it moves
//     when it is hidden;
//  d  the gear opens a dialog 'Accounts' listing both accounts by name with their game counts as the store holds them ('3 games',
//     '5 games'), each with a Remove at least 44 tall, and a Done;
//  e  Remove asks 'Remove jfiddler1112 and its 3 games?', says other devices, offers Keep and Remove (each at least 44 tall), and has
//     deleted nothing yet;
//  f  Keep deletes nothing: the account is still listed, on ct_accts and its 3 games in the store;
//  g  Remove deletes: off ct_accts, no games in the store, gone from the sheet and the chips, and kunal2023 untouched with its 5;
//  h  Done closes the sheet; Escape closes it too.
// KNOW ITS LIMIT: headless Chromium; the board is not on this screen and is not read. The other-device removal is the existing SYN-04
// tombstone (acctForget's syncMark), not re-tested here; the sentence saying so is.
// CONTROL-RECORD: 9ef6c6f0 2026-12-02 total=79 red=66 scope=trial:c1fafe63e407 how=#554 B2 AUD-R11, on the merge of lead 6464ef4c: the tree before (6464ef4c's chess.jsx: the x on every chip, no gear, no sheet) - TC-R570a (Remove jfiddler1112 and Remove kunal2023 on screen, a second button in each chip) and every c..h line red at kunal761, 320x568 and 390x844; b and the chip denominator green; the fix 79/0 on trial 2b7c21a3137e
// CONTROL-RECORD: 9ef6c6f0 2026-12-02 total=79 red=24 scope=trial:6d5d538e1c9c how=#554 B2 AUD-R11 break, on the merge: the sheet's Remove calls acctForget at once (no question) - TC-R570e x4, f, g x3 red at all three sizes
// CONTROL-RECORD: 9ef6c6f0 2026-12-02 total=79 red=1 scope=trial:ea7c59b555a7 how=#554 B2 AUD-R11 break, on the merge: ct-hit44 taken off the gear - TC-R570c at 320x568 (drawn 44x36, 7 of 9 points; at 44 tall elsewhere the drawing is the target)
const L=require('../lib');
const GEOS=(process.env.CT_G311_GEOS||'kunal761,se,390').split(',');
const MOVES='1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 1-0';
const pg=(w,b)=>['[Event "Live Chess"]','[Site "Chess.com"]','[Date "2026.09.01"]','[White "'+w+'"]','[Black "'+b+'"]','[Result "1-0"]','[TimeControl "180"]',''].join('\n')+MOVES+'\n';
const rows=(a,n,d0)=>Array.from({length:n},(_,i)=>({src:'cc',acct:a,white:a,black:'opp'+i,wr:'win',tc:'blitz',date:d0+i*1000,pgn:pg(a,'opp'+i)}));
const U1='jfiddler1112',U2='kunal2023',ID1='cc:'+U1,ID2='cc:'+U2,N1=3,N2=5;
const STORE={ct_pool:'3',ct_ccuser:'',ct_liuser:'',ct_acctask_swept:'1',ct_accts:[ID1,ID2],ct_acctgames:{[ID1]:rows(U1,N1,1757000001000),[ID2]:rows(U2,N2,1757100001000)},ct_acctasked:{[ID1]:1,[ID2]:1}};
L.run(async()=>{
  for(const geo of GEOS){const T=geo+': ';
    const b=await L.launch({geo,name:'g311-'+geo,store:STORE});await b.open();
    if(geo===GEOS[0])L.note('bundle on the page: '+(await b.stamp()));
    await b.tile('Review');await b.settle(1500);await require('../drive/review').openAdd(b);   /* RV41 (#557): the account chips are folded into Add games with games stored */
    const RD=()=>b.page.evaluate(()=>{const R=e=>{const q=e.getBoundingClientRect();return {x:q.left,y:q.top,w:q.width,h:q.height};};
      const vis=e=>{const q=e.getBoundingClientRect();return q.width>0&&q.height>0;};
      const dlg=[...document.querySelectorAll('[role="dialog"]')].find(e=>e.getAttribute('aria-label')==='Accounts'&&vis(e))||null;
      const toggles=[...document.querySelectorAll('[data-ct="acct-mine"]')].filter(vis);
      const chips=toggles.map(t=>{const c=t.parentElement;return {text:(c.innerText||'').replace(/\s+/g,' ').trim(),r:R(c),tog:R(t),
        btns:[...c.querySelectorAll('button')].filter(vis).map(x=>x.getAttribute('aria-label')||(x.innerText||'').trim())};});
      const rmOut=[...document.querySelectorAll('button')].filter(e=>vis(e)&&/^Remove /.test(e.getAttribute('aria-label')||'')&&!(dlg&&dlg.contains(e))).map(e=>e.getAttribute('aria-label'));
      const gears=[...document.querySelectorAll('button[aria-label="Manage accounts"]')].filter(vis);
      let accts=null;try{accts=JSON.parse(localStorage.getItem('ct_accts')||'null');}catch(e){}
      const dRows=dlg?[...dlg.querySelectorAll('button')].filter(e=>vis(e)&&/^Remove /.test(e.getAttribute('aria-label')||'')).map(e=>({l:e.getAttribute('aria-label'),r:R(e),row:(e.parentElement.innerText||'').replace(/\s+/g,' ').trim()})):[];
      const ask=dlg?[...dlg.querySelectorAll('[role="alertdialog"]')].find(vis)||null:null;
      const askBtns=ask?[...ask.querySelectorAll('button')].filter(vis).map(e=>({t:(e.innerText||'').trim(),r:R(e)})):[];
      const done=dlg?[...dlg.querySelectorAll('button')].filter(e=>vis(e)&&(e.innerText||'').trim()==='Done').map(R):[];
      return {chips,rmOut,gears:gears.length,dlg:!!dlg,dlgText:dlg?(dlg.innerText||'').replace(/\s+/g,' ').trim():null,dRows,ask:ask?(ask.innerText||'').replace(/\s+/g,' ').trim():null,askBtns,done,accts};});
    const r0=await RD();
    // a
    L.say(r0.chips.length===2,T+'TC-R570a DENOMINATOR the two Imported chips are on screen, found by their mine toggles ('+r0.chips.length+')',r0.chips.map(c=>c.text));
    L.say(r0.rmOut.length===0,T+'TC-R570a AUD-R11 no control labelled Remove is on screen with the sheet closed (found: '+(r0.rmOut.join(', ')||'none')+')',r0.rmOut);
    L.say(r0.chips.length===2&&r0.chips.every(c=>c.btns.length===1&&/^Mark /.test(c.btns[0])),T+'TC-R570a and nothing in a chip is a button but its mine toggle',r0.chips.map(c=>c.btns));
    // b
    L.say(r0.chips.length===2&&r0.chips.every(c=>Math.abs(c.r.h-30)<0.6&&Math.abs(c.tog.w-44)<0.6&&Math.abs(c.tog.h-20)<0.6),T+'TC-R570b the chips keep their size: 30 tall, each mine toggle 44x20, as on the tree before',r0.chips.map(c=>({h:c.r.h,tog:[c.tog.w,c.tog.h]})));
    // c
    // THE TARGET IS THE 44x44 BOX CENTRED ON THE BUTTON (or the button, where it is larger), and it is read by HIT TEST, so a tap area
    // drawn by a pseudo-element (the app's ct-hit44) counts exactly as far as it reaches and a box with no such area counts as drawn.
    // Five points reach the 44 box's edges (3% in, mid-edge, so a 36-tall drawing with no tap area misses them) and four sit 15% in
    // from the corners (6.6 of 44), inside a 12-radius corner: Chromium hit-tests the rounded shape, not its box.
    // ITS COST IS READ BELOW IT, not from its own row: every hooked element after it on the page must sit where it sits with the gear
    // hidden (display none) - which is what a row that grew would move.
    const g=await b.page.evaluate(()=>{const e=[...document.querySelectorAll('button[aria-label="Manage accounts"]')].find(x=>x.getBoundingClientRect().width>0);if(!e)return null;
      const q=e.getBoundingClientRect(),cx=q.left+q.width/2,cy=q.top+q.height/2,W=Math.max(44,q.width),H=Math.max(44,q.height);
      const box={l:cx-W/2,t:cy-H/2,r:cx+W/2,b:cy+H/2};
      let hits=0;const pts=[];for(const [fx,fy] of [[0.5,0.03],[0.5,0.97],[0.03,0.5],[0.97,0.5],[0.5,0.5],[0.15,0.15],[0.85,0.15],[0.15,0.85],[0.85,0.85]]){const x=box.l+W*fx,y=box.t+H*fy;const h=document.elementFromPoint(x,y);const ok=!!h&&(h===e||e.contains(h));if(ok)hits++;else pts.push([Math.round(x),Math.round(y),h?h.tagName+'.'+(h.getAttribute('data-ct')||''):null]);}
      const others=[...document.querySelectorAll('button,input,select,a,[role="button"]')].filter(o=>o!==e&&!e.contains(o)).map(o=>({o,q:o.getBoundingClientRect()})).filter(({q})=>q.width>0&&q.height>0&&q.left<box.r-0.5&&q.right>box.l+0.5&&q.top<box.b-0.5&&q.bottom>box.t+0.5).map(({o})=>o.getAttribute('aria-label')||(o.innerText||'').trim().slice(0,30));
      const after=[...document.querySelectorAll('[data-ct]')].filter(x=>x!==e&&!x.contains(e)&&!e.contains(x)&&(e.compareDocumentPosition(x)&Node.DOCUMENT_POSITION_FOLLOWING)&&x.getBoundingClientRect().height>0);
      const top0=after.map(x=>x.getBoundingClientRect().top);e.style.display='none';const top1=after.map(x=>x.getBoundingClientRect().top);e.style.display='';
      let moved=0,which=null;top0.forEach((t,k)=>{const d=Math.abs(t-top1[k]);if(d>moved){moved=d;which=after[k].getAttribute('data-ct');}});
      return {w:W,h:H,drawn:[q.width,q.height],hits,miss:pts,others,text:(e.innerText||'').trim(),svg:!!e.querySelector('svg'),below:after.length,moved,which};});
    L.say(r0.gears===1&&!!g,T+'TC-R570c one button labelled Manage accounts is on the Review list ('+r0.gears+')',{gears:r0.gears});
    L.say(!!g&&g.text===''&&g.svg,T+'TC-R570c it is icon only: no text, an svg',g&&{text:g.text,svg:g.svg});
    L.say(!!g&&g.hits===9,T+'TC-R570c its target is 44x44: all nine hit-test points across the 44x44 box centred on it land on it ('+(g?g.hits+'/9, drawn '+g.drawn.map(v=>v.toFixed(1)).join('x'):'absent')+')',g&&{drawn:g.drawn,miss:g.miss});
    L.say(!!g&&g.others.length===0,T+'TC-R570c no other control\'s box lies inside its target',g&&g.others);
    L.say(!!g&&g.below>0,T+'TC-R570c DENOMINATOR hooked elements follow the gear on the page ('+(g?g.below:0)+')',g&&{below:g.below});
    L.say(!!g&&g.below>0&&g.moved<0.6,T+'TC-R570c it costs the page no height: nothing after it moves when it is hidden (most '+(g?g.moved.toFixed(1)+(g.which?' at '+g.which:''):'absent')+')',g&&{moved:g.moved,which:g.which});
    // d
    let opened=false;
    if(r0.gears===1){await b.page.locator('button[aria-label="Manage accounts"]').first().click();await b.settle(500);opened=true;}
    const r1=await RD();
    L.say(opened&&r1.dlg,T+'TC-R570d the gear opens a dialog named Accounts',{dlg:r1.dlg});
    const rowOf=(r,u)=>r.dRows.find(x=>x.l==='Remove '+u)||null;
    const d1=rowOf(r1,U1),d2=rowOf(r1,U2);
    L.say(!!d1&&!!d2&&r1.dRows.length===2,T+'TC-R570d it lists both accounts, one Remove each ('+r1.dRows.length+')',r1.dRows.map(x=>x.row));
    L.say(!!d1&&new RegExp('\\b'+N1+' games\\b').test(d1.row)&&!!d2&&new RegExp('\\b'+N2+' games\\b').test(d2.row),T+'TC-R570d each row says its game count as the store holds it ('+N1+' and '+N2+')',[d1&&d1.row,d2&&d2.row]);
    L.say(r1.dRows.length===2&&r1.dRows.every(x=>x.r.h>=43.9&&x.r.w>=43.9),T+'TC-R570d each Remove is at least 44 tall and 44 wide',r1.dRows.map(x=>[x.r.w,x.r.h]));
    L.say(r1.done.length===1&&r1.done[0].h>=43.9,T+'TC-R570d the sheet has a Done at least 44 tall',r1.done);
    // e
    const tapIn=async(sel,txt)=>{const loc=b.page.locator(sel).filter({hasText:txt}).last();if(await loc.count()===0)return false;await loc.click();await b.settle(500);return true;};
    let asked=false;if(d1){await b.page.locator('[role="dialog"] button[aria-label="Remove '+U1+'"]').click();await b.settle(500);asked=true;}
    const r2=await RD();const AG2=await L.acctGames(b.page);
    L.say(asked&&!!r2.ask&&r2.ask.indexOf('Remove '+U1+' and its '+N1+' games?')>=0,T+'TC-R570e Remove asks first: "Remove '+U1+' and its '+N1+' games?"',{ask:r2.ask});
    L.say(!!r2.ask&&/other devices/i.test(r2.ask),T+'TC-R570e and says it is removed on his other devices too',{ask:r2.ask});
    const kb=r2.askBtns.find(x=>x.t==='Keep'),rb=r2.askBtns.find(x=>x.t==='Remove');
    L.say(!!kb&&!!rb&&r2.askBtns.length===2&&kb.r.h>=43.9&&rb.r.h>=43.9,T+'TC-R570e it offers Keep and Remove, each at least 44 tall',r2.askBtns);
    L.say(Array.isArray(r2.accts)&&r2.accts.indexOf(ID1)>=0&&((AG2.map||{})[ID1]||[]).length===N1,T+'TC-R570e asking has deleted nothing',{accts:r2.accts,held:((AG2.map||{})[ID1]||[]).length});
    // f
    const kept=!!kb&&await tapIn('[role="alertdialog"] button','Keep');
    const r3=await RD();const AG3=await L.acctGames(b.page);
    L.say(kept&&!r3.ask&&!!rowOf(r3,U1)&&Array.isArray(r3.accts)&&r3.accts.indexOf(ID1)>=0&&((AG3.map||{})[ID1]||[]).length===N1,T+'TC-R570f Keep deletes nothing: the question closes and '+U1+' is still listed with its '+N1+' games',{ask:r3.ask,accts:r3.accts,held:((AG3.map||{})[ID1]||[]).length});
    // g
    let removed=false;
    if(rowOf(r3,U1)){await b.page.locator('[role="dialog"] button[aria-label="Remove '+U1+'"]').click();await b.settle(500);removed=await tapIn('[role="alertdialog"] button',/^Remove$/);}
    await b.settle(600);
    const r4=await RD();const AG4=await L.acctGames(b.page);
    L.say(removed&&Array.isArray(r4.accts)&&r4.accts.indexOf(ID1)<0&&((AG4.map||{})[ID1]||[]).length===0,T+'TC-R570g Remove deletes: '+U1+' is off ct_accts and its games are out of the store',{accts:r4.accts,held:((AG4.map||{})[ID1]||[]).length});
    L.say(removed&&!rowOf(r4,U1)&&!r4.chips.some(c=>c.text.indexOf(U1)===0),T+'TC-R570g and it is gone from the sheet and from the chips',{rows:r4.dRows.map(x=>x.l),chips:r4.chips.map(c=>c.text)});
    L.say(removed&&Array.isArray(r4.accts)&&r4.accts.indexOf(ID2)>=0&&((AG4.map||{})[ID2]||[]).length===N2&&!!rowOf(r4,U2),T+'TC-R570g and '+U2+' is untouched, with its '+N2+' games',{accts:r4.accts,held:((AG4.map||{})[ID2]||[]).length});
    // h
    const closed=r4.dlg&&await tapIn('[role="dialog"] button',/^Done$/);
    const r5=await RD();
    L.say(closed&&!r5.dlg&&r5.chips.length===1,T+'TC-R570h Done closes the sheet, over the one chip left',{dlg:r5.dlg,chips:r5.chips.map(c=>c.text)});
    let esc=false;if(r5.gears===1){await b.page.locator('button[aria-label="Manage accounts"]').first().click();await b.settle(400);const o=await RD();if(o.dlg){await b.page.keyboard.press('Escape');await b.settle(400);esc=!(await RD()).dlg;}}
    /* batch 18 QA47 (B7): from gate 393, which went with the gallery card it read (TC-R557qa48d): a tap on the dark area outside the sheet closes it and removes nothing. The tap is above the sheet, where nothing but its backdrop is */
    let out=null;if(r5.gears===1){await b.page.locator('button[aria-label="Manage accounts"]').first().click();await b.settle(400);const o=await RD();const top=await b.page.evaluate(()=>{const d=document.querySelector('[role="dialog"][aria-label="Accounts"]');return d?d.getBoundingClientRect().top:null;});if(o.dlg&&top>30){await b.page.mouse.click(Math.round(top/2),Math.round(top/2));await b.settle(400);const z=await RD();out={top:Math.round(top),dlg:z.dlg,ask:z.ask,accts:z.accts,was:r5.accts};}}
    L.say(!!out&&!out.dlg&&!out.ask&&JSON.stringify(out.accts)===JSON.stringify(out.was),T+'TC-R570h a tap outside the sheet closes it too, and removes nothing',out);
    L.say(esc,T+'TC-R570h Escape closes it too',{esc});
    L.say(b.errs.length===0,T+'zero app errors',b.errs.slice(0,3));
    await b.close();
  }
},'311-account-remove-behind-the-gear');
