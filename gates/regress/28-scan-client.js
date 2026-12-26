'use strict';
// regress/28-scan-client.js - NEW GAME'S SCAN CARD WHILE A PICTURE IS READ, AND WHAT IT SAYS WHEN IT CANNOT BE. TC-SC-001..012, 060..066, US-R395.
//
// RE-KEYED batch 18 SC5 [jobs/the-phone-reads-a-photo-of-a-board-itself-2026-12-23; his answer 281 A, 23 Dec 2026]. Built at #408 for the half of board scanning a player saw while a service
// read his photo: the spinner, the row that is held for the message, the service's refusals and its waits of two minutes. No service reads a photo any more. The phone does, with a file of its
// own (board-reader-1.js) that is fetched at the first scan. So the card's own claims stay as they were (its three parts are there, the row under the buttons is held for its line, nothing in the
// sheet moves while a scan runs) and what can go wrong is new: the reader's file does not come, or the picture is no picture. What went with the service: the two calls for one photo, the
// function's own sentences, "Still reading the board", Sign in first (TC-SC-013..051; US-SC-01, US-R134). That the reader reads is gate 580's.
//
// GEOMETRY: his phone (kunal761) and 320x568 (se), where a line of the row has the least room.
// INPUT SPACE: the reader's file held back, refused, broken off and then there; a file that is no picture. NEVER VISITS: a real slow line, the phone's own photo sheet.
// THE ENGINE BRANCH, STATED: ct_pool '3'; no line here reads anything of the engine's.
// THE READER IS THE REAL ONE where it is let through, on a picture this gate takes itself (gates/drive/boardcam.js); its file is answered here by page.route.
//  TC-SC-001  Scan with camera and Upload a photo are on New game, each 44 or more to a finger; TC-SC-002 and TC-SC-003 one file picker each, the camera's asking for the camera.
//  TC-SC-004  at rest the row under the buttons is there, 21 or more tall, and holds the line that says what can be read, in one line, not cut.
//  TC-SC-008  while the reader's file is on its way the row turns a spinner and says 'Finding the board…', and TC-SC-009 both buttons are off.
//  TC-SC-011  the sheet is exactly as tall as at rest, and TC-SC-012 the row stands where it stood.
//  TC-SC-060  a reader's file that is refused: one line says so and to check the connection, the spinner is gone, both buttons are live again.
//  TC-SC-061  an answer that is no reader (an error page with status 200) is said the same way.
//  TC-SC-062  the same picture again, with the file there: Find the board opens, without opening the app again.
//  TC-SC-063  a file that is no picture: 'Could not open that picture. Try another one.', and nothing was asked of the network.
//  TC-SC-064  no line of the row runs past the sheet's side, and nothing can be dragged sideways.
//  TC-SC-066  zero app errors but the failed loads this gate makes.
// CONTROL: none has run on this shape yet; its three breaks are in gates/pairs/jobs/the-phone-reads-a-photo-of-a-board-itself-2026-12-23--the-scan-card.json.
// CONTROL-RECORD: 0b642105 2026-12-26 total=15 red=2 scope=env:CT_G28_GEOS=kunal761,trial:1e908c3518fe how=#557 QA49 (batch 18, B17), one narrowed run in the browser: gates/pairs/jobs/the-phone-reads-a-photo-of-a-board-itself-2026-12-23--the-scan-card.json, break a-refused-reader-says-nothing: the reader's file does not come and the card goes quiet: no word of what went wrong or what to do - red: TC-SC-060, TC-SC-061; each of them passes on the code as it stands (29 of 29 in the checks' own run, 557-subset-all.log)
const L=require('../lib'),P=require('../drive/play'),CAM=require('../drive/boardcam');
const MID='r1bq1rk1/pp2bppp/2n1pn2/3p4/2PP4/2N2N2/PP2BPPP/R1BQ1RK1';
const CARD=()=>{const r1=v=>Math.round(v*10)/10,q=s=>[...document.querySelectorAll(s)].filter(e=>e.getBoundingClientRect().height>0).pop()||null,R=e=>{if(!e)return null;const r=e.getBoundingClientRect();return {l:r1(r.left),t:r1(r.top),r:r1(r.right),b:r1(r.bottom),w:r1(r.width),h:r1(r.height)};};
  const btn=t=>[...document.querySelectorAll('button')].find(e=>(e.innerText||'').includes(t)&&e.getBoundingClientRect().height>0);const finger=e=>{if(!e)return 0;const r=e.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;const hit=yy=>{const h=document.elementFromPoint(x,yy);return !!h&&(h===e||e.contains(h));};if(!hit(y))return 0;let u=0,d=0;while(u<40&&hit(y-u-1))u++;while(d<40&&hit(y+d+1))d++;return u+d+1;};
  const cam=btn('Scan with camera'),up=btn('Upload a photo'),row=q('[data-ct="scan-row"]'),sheet=q('[data-ct="setup-sheet"]'),busy=q('[data-ct="scan-busy"]');
  let ink=null;if(row){const g=document.createRange();g.selectNodeContents(row);const z=g.getBoundingClientRect();ink={l:r1(z.left),r:r1(z.right),h:r1(z.height)};}
  let drag=null;for(let e=row;e&&e.nodeType===1;e=e.parentElement){if(!/auto|scroll/.test(getComputedStyle(e).overflowX)||e.scrollWidth<=e.clientWidth+1)continue;const was=e.scrollLeft;e.scrollLeft=e.scrollWidth;if(e.scrollLeft>0.5)drag=(e.getAttribute('data-ct')||e.tagName)+' by '+r1(e.scrollLeft);e.scrollLeft=was;}
  const line=row?[...row.children].find(e=>e!==busy&&(e.innerText||'').trim()):null;
  return {cam:cam?{h:finger(cam),dis:cam.disabled}:null,up:up?{h:finger(up),dis:up.disabled}:null,row:R(row),text:row?(row.innerText||'').replace(/\s+/g,' ').trim():'',cut:!!line&&line.scrollWidth>line.clientWidth+1,busy:!!busy,ink,drag,vw:innerWidth,
    sheet:sheet?{h:r1(sheet.getBoundingClientRect().height),sh:sheet.scrollHeight}:null,files:[...document.querySelectorAll('input[type=file]')].map(e=>({cap:e.getAttribute('capture'),acc:e.getAttribute('accept')}))};};
const card=b=>b.page.evaluate(CARD);
L.run(async()=>{for(const geo of (process.env.CT_G28_GEOS||'kunal761,se').split(',')){const T=geo+' ';
  const b=await L.launch({geo,name:'g28-'+geo,dev:false,store:{ct_pool:'3'}});
  // the reader's file is answered as the step says: hold it back, refuse it, hand out something else, or let it through
  const S={how:'pass',asked:0,go:null};await b.ctx.route(/board-reader-\d+\.js/,async(r)=>{S.asked++;if(S.how==='hold'){await new Promise(ok=>{S.go=ok;});return S.then==='refuse'?r.abort():r.continue();}if(S.how==='refuse')return r.abort();if(S.how==='page')return r.fulfill({status:200,contentType:'text/html',body:'/* an error page */'});return r.continue();});
  await b.open();await P.states['setup'](b);await b.settle(300);const pic=await CAM.take(b,{kind:'shot',fen:MID});const c0=await card(b);
  L.say(!!c0.cam&&!!c0.up&&c0.cam.h>=43.5&&c0.up.h>=43.5&&!c0.cam.dis&&!c0.up.dis,T+'TC-SC-001 Scan with camera and Upload a photo are on New game, '+(c0.cam&&c0.cam.h)+' and '+(c0.up&&c0.up.h)+' to a finger',c0);
  L.say(c0.files.length===2&&c0.files.every(f=>/image/.test(f.acc||'')),T+'TC-SC-002 each has its own picker of pictures',c0.files);
  L.say(c0.files.length===2&&c0.files[0].cap==='environment'&&!c0.files[1].cap,T+'TC-SC-003 the first asks for the camera, the second for the photos',c0.files);
  L.say(!!c0.row&&c0.row.h>=21&&c0.text==='Reads screenshots, diagrams and screens.'&&!c0.cut&&!c0.busy,T+'TC-SC-004 at rest the row under them is '+(c0.row&&c0.row.h)+' tall and says what can be read, in one line, not cut ("'+c0.text+'")',c0.row);
  // the reader's file on its way
  S.how='hold';S.then='refuse';await CAM.feed(b,pic);const c1=await CAM.until(b,4000,async()=>{const c=await card(b);return c.busy?c:null;})||await card(b);
  L.say(c1.busy&&c1.text==='Finding the board…',T+'TC-SC-008 while the reader\'s file is on its way the row turns its spinner and says "'+c1.text+'"',c1);
  L.say(!!c1.cam&&!!c1.up&&c1.cam.dis&&c1.up.dis,T+'TC-SC-009 both buttons are off meanwhile',{cam:c1.cam,up:c1.up});
  L.say(!!c0.sheet&&!!c1.sheet&&c0.sheet.sh===c1.sheet.sh&&c0.sheet.h===c1.sheet.h,T+'TC-SC-011 the sheet is as tall as at rest ('+(c0.sheet&&c0.sheet.sh)+' and '+(c1.sheet&&c1.sheet.sh)+')',{rest:c0.sheet,busy:c1.sheet});
  L.say(!!c0.row&&!!c1.row&&c0.row.t===c1.row.t&&c0.row.h===c1.row.h,T+'TC-SC-012 and the row stands where it stood ('+(c0.row&&c0.row.t+', '+c0.row.h)+' and '+(c1.row&&c1.row.t+', '+c1.row.h)+')',{rest:c0.row,busy:c1.row});
  // it does not come
  const NO='The board reader did not load. Check your connection and try again.';S.how='refuse';if(S.go)S.go();const said=async()=>await CAM.until(b,8000,async()=>{const c=await card(b);return !c.busy&&c.text!=='Reads screenshots, diagrams and screens.'?c:null;})||await card(b);
  const c2=await said();L.say(S.asked===1&&c2.text===NO&&!c2.busy&&!c2.cam.dis&&!c2.up.dis,T+'TC-SC-060 refused, it says so in one sentence, the spinner is gone and both buttons are live ("'+c2.text+'")',c2);
  S.how='page';await CAM.feed(b,pic);await b.settle(150);const c3=await said();L.say(S.asked===2&&c3.text===NO&&!c3.busy,T+'TC-SC-061 an answer that is no reader is said the same way ("'+c3.text+'")',c3);
  S.how='pass';await CAM.feed(b,pic);const f=await CAM.found(b,15000);L.say(S.asked===3&&!!f&&!!f.find,T+'TC-SC-062 with the file there the same picture opens Find the board, without opening the app again ('+(f&&f.find?'"'+f.find.line+'"':JSON.stringify(f))+')',f&&f.said);
  if(f&&f.find){await CAM.press(b,'Close');await b.settle(400);}
  const n=S.asked;await b.page.locator('input[type=file]').nth(1).setInputFiles({name:'notes.png',mimeType:'image/png',buffer:Buffer.from('this is no picture')});await b.settle(150);const c4=await said();
  L.say(c4.text==='Could not open that picture. Try another one.'&&!c4.busy&&S.asked===n,T+'TC-SC-063 a file that is no picture says so ("'+c4.text+'"), and nothing was asked of the network',{c4,asked:S.asked-n});
  const all=[c0,c1,c2,c3,c4];L.say(all.every(c=>c.ink&&c.row&&c.ink.l>=c.row.l-0.5&&c.ink.r<=c.row.r+0.5&&c.row.r<=c.vw+0.5&&!c.drag),T+'TC-SC-064 in each of the five the line stays inside the row and the row inside the screen, and nothing can be dragged sideways ('+all.map(c=>c.ink&&c.row?c.ink.r+' of '+c.row.r:'-').join(', ')+')',all.map(c=>c.drag));
  const e=b.errs.filter(x=>!/board-reader|ERR_FAILED|Failed to load/.test(x));L.say(e.length===0,T+'TC-SC-066 zero app errors but the failed loads this gate makes',e.slice(0,3));await b.close();}
},'28-scan-client');
