'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#554 B2 item 62; jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21]: every launch in this file passes ct_pool (recounted at #554 by reading every L.launch's store), so the app runs its POOLED Stockfish path and the single-worker and built-in fallbacks (the harness route is the launch option engineFail 'pool', 'all' or 'review', driven by gates 34, 86, 110 and 146) are NOT exercised here. Its assertions do NOT depend on that branch: it reads the feedback picture.
// gates/regress/266-feedback-sends-a-picture-of-the-screen.js - THE FEEDBACK SHEET TAKES A PICTURE OF THE SCREEN UNDER IT AND SHARE SENDS IT
// WITH THE NOTE; A DEVICE THAT CANNOT SHARE A FILE IS TOLD SO. TC-R463a..f.
//
// WHY [#554; decisions/the-feedback-button-sends-a-picture-of-the-screen-with-the-note-2026-11-27, jobs/feedback-button-a-picture-of-the-
// screen-goes-with-the-note-2026-12-01]. He tested the button on #553 and his note arrived as text only, under a line saying "I auto-attach
// which screen you are on", which reads as a picture and attached only the screen's name. He picked: the button also captures a picture of
// the screen, and note and picture reach the orchestrator together.
// WHAT IT ASSERTS, at kunal761, the sheet opened from Home by the menu drive (feedback-home):
//  a  a picture was taken (window.__ctFbShot): a PNG of the page's own size (375x761), decoded, with more than 30 distinct colours in a
//     sample - a real picture, not a blank;
//  b  it is the screen UNDER the sheet: its copy carries Home's words and not the sheet's own sentence 'Tell us what you love' (Home's
//     dev row itself says 'Send feedback', so the title cannot tell them apart);
//  c  with a share sheet that takes files (navigator.share and canShare stubbed, as a phone has them) the sheet shows 'Share with a
//     picture', and its line says exactly what is sent (a picture of this screen, the line below);
//  d  a tap on Share hands the share sheet ONE file, image/png, the same size as the picture, and text holding the note and 'screen=home'
//     with no 'phase=' or 'step=' (on Home the note read 'phase=demo, step=0' - the orchestrator's addition to the decision);
//  f  opened from the menu on the Review board, the picture is the board screen, not the menu over it;
//  e  on a device with no file sharing (headless Chromium's own navigator) there is no Share button and the line says a picture cannot be
//     shared from here; Copy is still there.
// KNOW ITS LIMIT: a stubbed share sheet, and Chromium's rendering of the foreignObject. iOS Safari may refuse the PNG (then the picture is
// the SVG); his phone check after the landing is the proof the decision asks for.
// CONTROL-RECORD: 21ca5a7e 2026-12-01 total=11 red=8 scope=trial:a70f058b866b how=#554 n80: the tree before (no picture, no Share, the old line) - every picture line, TC-R463c, TC-R463d, both TC-R463f lines and TC-R463e's line red; the zero-errors and no-share precondition lines green
// CONTROL-RECORD: a47d3a9d 2026-12-08 total=11 red=8 scope=trial:c65cafd75ee8 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/feedback-button-a-picture-of-the-screen-goes-with-the-note-2026-12-01.json, CHECKED at base 52c47fe5; the real tree bundle c46df0f01a7b): break no-picture-is-taken, opening the sheet takes no picture, so there is nothing to share - the gate's one run over every situation
// SELECTOR-OPENED: fb-attach reading=presence B6 batch 17: TC-R463c matches the attach note's exact words read through this hook
// SELECTOR-OPENED: fb-share reading=presence B6 batch 17: TC-R463c needs the Share button present (sh.share) and taps it
const L=require('../lib');const M=require('../drive/menu');
const STUB=()=>{window.__shareCalls=[];const f=(o)=>{window.__shareCalls.push({text:o&&o.text,files:(o&&o.files||[]).map(x=>({name:x.name,type:x.type,size:x.size}))});return Promise.resolve();};
  try{Object.defineProperty(Navigator.prototype,'share',{value:f,configurable:true,writable:true});Object.defineProperty(Navigator.prototype,'canShare',{value:(o)=>!!(o&&o.files&&o.files.length),configurable:true,writable:true});}catch(e){}};
const shotInfo=(b)=>b.page.evaluate(async()=>{const s=window.__ctFbShot;if(!s)return null;let dim=null,colours=0;
  if(s.png){try{const bm=await createImageBitmap(s.png);dim=[bm.width,bm.height];const c=document.createElement('canvas');c.width=bm.width;c.height=bm.height;const g=c.getContext('2d');g.drawImage(bm,0,0);
    const d=g.getImageData(0,0,bm.width,bm.height).data;const set=new Set();for(let i=0;i<d.length;i+=4*97)set.add(d[i]+','+d[i+1]+','+d[i+2]);colours=set.size;}catch(e){dim='ERR '+e.message;}}
  return {w:s.w,h:s.h,png:s.png?s.png.size:0,dim,colours,svgHome:/Discover/.test(s.svg)&&/Puzzles/.test(s.svg),svgSheet:/Tell us what you love/.test(s.svg)};});
const sheet=(b)=>b.page.evaluate(()=>{const a=document.querySelector('[data-ct="fb-attach"]');const sh=document.querySelector('[data-ct="fb-share"]');
  const copy=[...document.querySelectorAll('button')].find(x=>/^Copy for Claude$/.test((x.innerText||'').trim()));return {attach:a?a.textContent:'',share:!!sh,copy:!!copy};});
const waitShot=async(b)=>{for(let i=0;i<40;i++){if(await b.page.evaluate(()=>!!window.__ctFbShot))return true;await b.page.waitForTimeout(150);}return false;};
L.run(async()=>{
  {const b=await L.launch({geo:'kunal761',name:'266-share',store:{ct_pool:'1'}});await b.ctx.addInitScript(STUB);let ok=true;
    try{await b.open();await M.states['feedback-home'](b);}catch(e){ok=false;L.note('feedback-home: '+String(e).slice(0,140));}
    const got=ok&&await waitShot(b);const s=got?await shotInfo(b):null;
    L.say(got&&!!s,'kunal761: TC-R463 PRECONDITION the sheet opened and a picture was taken',s);
    L.say(!!s&&s.png>1000&&Array.isArray(s.dim)&&s.dim[0]===375&&s.dim[1]===761&&s.colours>30,'kunal761: TC-R463a the picture is a PNG of the page\'s size ('+(s&&s.dim)+', '+(s&&s.png)+' bytes, '+(s&&s.colours)+' colours in the sample)',s);
    L.say(!!s&&s.svgHome&&!s.svgSheet,'kunal761: TC-R463b it is the screen under the sheet: Home\'s words in it ('+(s&&s.svgHome)+'), the sheet\'s own sentence not ('+(s&&s.svgSheet)+')',s);
    await b.settle(300);const sh=await sheet(b);
    L.say(sh.share&&sh.copy&&/^Share sends your note with a picture of this screen and the line below\. Copy copies the note and the line below, with no picture\.$/.test(sh.attach),'kunal761: TC-R463c with file sharing the sheet shows Share and says what it sends: "'+sh.attach+'"',sh);
    let calls=[];try{await b.page.locator('textarea').first().fill('gate 266 note');await b.page.locator('[data-ct="fb-share"]').click({timeout:5000});await b.settle(600);calls=await b.page.evaluate(()=>window.__shareCalls||[]);}catch(e){L.note('share tap: '+String(e).slice(0,140));}
    const c0=calls[0]||{};const f0=(c0.files||[])[0]||{};
    L.say(calls.length===1&&(c0.files||[]).length===1&&f0.type==='image/png'&&!!s&&f0.size===s.png&&/note: gate 266 note/.test(c0.text||'')&&/screen=home/.test(c0.text||'')&&!/phase=|step=/.test(c0.text||''),'kunal761: TC-R463d Share hands over one PNG ('+f0.type+', '+f0.size+' bytes) with the note and the screen line, and no lesson phase or step on Home (the decision\'s added part)',{calls});
    L.say(b.errs.length===0,'kunal761: TC-R463 zero app errors',b.errs.slice(0,3));
    await b.browser.close();}
  // TC-R463f: opened from the MENU over Review (drive menu-review), the picture is the Review screen and not the menu over it
  {const b=await L.launch({geo:'kunal761',name:'266-menu',store:{ct_pool:'3'}});await b.ctx.addInitScript(STUB);let ok=true;
    try{await b.open();await M.states['menu-review'](b);await b.settle(500);
      const fb=b.page.locator('[data-ct="menu-feedback"]');await fb.scrollIntoViewIfNeeded();await fb.click({timeout:5000});}catch(e){ok=false;L.note('menu feedback: '+String(e).slice(0,160));}
    const got=ok&&await waitShot(b);const sv=got?await b.page.evaluate(()=>{const s=window.__ctFbShot.svg;return {board:/Game review|data-ct="rev-/.test(s),menu:/data-ct="menu-sheet"/.test(s)};}):null;
    L.say(got&&!!sv,'kunal761 Review: TC-R463f PRECONDITION the sheet opened from the menu and a picture was taken',sv);
    L.say(!!sv&&sv.board&&!sv.menu,'kunal761 Review: TC-R463f the picture is the Review screen (its words or hooks in it: '+(sv&&sv.board)+') without the menu over it ('+(sv&&sv.menu)+')',sv);
    await b.browser.close();}
  {const b=await L.launch({geo:'kunal761',name:'266-noshare',store:{ct_pool:'1'}});let ok=true;
    try{await b.open();await M.states['feedback-home'](b);}catch(e){ok=false;}
    const has=await b.page.evaluate(()=>typeof navigator.share==='function'&&typeof navigator.canShare==='function');await waitShot(b);await b.settle(300);const sh=await sheet(b);
    L.say(ok&&!has,'kunal761 no file sharing: TC-R463e PRECONDITION this browser has no navigator.share/canShare ('+has+')',{has});
    L.say(!sh.share&&sh.copy&&/cannot share a picture from here/.test(sh.attach),'kunal761 no file sharing: TC-R463e no Share button, Copy stays, and the line says so: "'+sh.attach+'"',sh);
    await b.browser.close();}
});
