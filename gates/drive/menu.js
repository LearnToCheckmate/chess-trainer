// gates/drive/menu.js - drives the Menu sheet (☰), its settings rows, the Layout readout / overlay, the eval graph
// switch, the sign-in button, the Look and feel picker and the feedback 💬 sheet on the bundle under test. Every
// state function takes a launched+opened `b` from gates/lib.js and puts the app into that state from wherever it is.
//
//   const M=require('./drive/menu');  await M.states['menu-bottom'](b);  const s=await M.sheet(b);
//
// WHERE ☰ IS (measured on #372): the Discover, Puzzles and Review screens carry a ☰ at the right of their header
// (title "Menu & settings", 38x30, position absolute); a live Play game carries data-ct play-menu (34x30) in its top
// bar; a lesson reaches the menu through the bottom bar's ⋯ sheet ("Menu and settings"); a review through its ⋯ sheet
// (rev-more -> "Menu and settings"). Home has NO ☰ on #372 (A-04): the Home overlay (zIndex 500) covers the Discover
// header's ☰. #372 has no data-ct on the sheet: sheet(b) finds the fixed zIndex-1000 backdrop whose text starts
// with "Menu" and takes its first child (data-ct="menu-sheet" on #373+ is the same element).
//
// STATES:
//   home                 Home, fresh store - the ☰ question (A-04): is there a menu button on Home?
//   menu-discover        Discover -> ☰ : the sheet at its top (Account, Appearance, colour chips, 3 skins)
//   menu-puzzles         Puzzles -> ☰
//   menu-review          Review -> ☰
//   menu-play-live       Play -> Pass & Play -> ▶ Start game -> play-menu ☰ (the sheet over a live board)
//   menu-lesson          lesson demo end -> ⋯ -> "Menu and settings"
//   menu-review-more     Opera Game review at ply 10 -> ⋯ (rev-more) -> "Menu and settings" (about 60 s cold)
//   menu-bottom          menu-discover scrolled to its end (Piece style, Coach look, Share, Report a problem, footer links, Build)
//   menu-close           ... ✕ tapped: the sheet is gone, Discover is back
//   menu-backdrop-close  ... a tap on the backdrop (4,4) closes the sheet
//   menu-look            'Look and feel' (menu-look) -> the Look and feel picker (X-12): board, colours, pieces
//   menu-colour-forest   the Forest colour chip tapped in the sheet ('Board colors · Forest')
//   menu-skin-pro        the Playful (PRO) skin row tapped: the account/upgrade sheet opens on top
//   menu-celldepth-on    'Cell depth & texture' toggled ON
//   menu-evalgraph-on    'Evaluation graph' (menu-evalgraph; was 'Eval graph in the player bars') toggled ON ('ON · try it in Review')
//   menu-readout         'Layout readout' toggled: the monospace box (screen / safe / board / mode / eval / tile ink)
//   menu-overlay-on      'Layout overlay' toggled ON ('drawn on screen') - the overlay strip (data-ct layout-grid)
//   overlay-play-live    ... then ✕ and a Pass & Play game: the overlay strip over the live board (board/sq/gap numbers)
//   menu-sound-off       'Sound' toggled OFF
//   menu-signin          'Sign in with Google' tapped (no network here): the message under the button
//   menu-share           '📣 Share Chess Trainer' tapped (clipboard fallback message)
//   feedback-home        Home's button Report a problem -> its sheet (HM26, batch 18: it was the 💬 button and the sheet 'Send feedback')
//   feedback-menu        menu -> 'Report a problem' -> the same sheet from the menu
//   feedback-typed       ... a note typed and 'Copy' pressed (sending is not on in a gate that does not say so: his own account copies or shares)
//   card7                Home -> ☰ with Layout readout shown (was gallery card 7, y3: the tile ink line)
'use strict';
// the menu backdrop (fixed, zIndex 1000, text starts with "Menu") and its sheet (first child). Runs in the page.
const FIND='(()=>{const bd=[...document.querySelectorAll("div")].find(d=>{const st=getComputedStyle(d);return st.position==="fixed"&&st.zIndex==="1000"&&/^Menu\\n/.test(d.innerText||"");});return bd?{bd,s:bd.firstElementChild}:null;})()';
async function sheet(b){return b.page.evaluate((F)=>{const o=eval(F);if(!o)return null;const {bd,s}=o;const r=s.getBoundingClientRect();const ps=getComputedStyle(bd);const ss=getComputedStyle(s);
  return {x:Math.round(r.left*10)/10,y:Math.round(r.top*10)/10,w:Math.round(r.width*10)/10,h:Math.round(r.height*10)/10,bottom:Math.round(r.bottom*10)/10,gapBelow:Math.round((innerHeight-r.bottom)*10)/10,gapAbove:Math.round(r.top*10)/10,sh:s.scrollHeight,ch:s.clientHeight,st:Math.round(s.scrollTop),inner:s.scrollHeight-s.clientHeight,padTop:ps.paddingTop,padBottom:ps.paddingBottom,marginTop:ss.marginTop,marginBottom:ss.marginBottom,maxHeight:ss.maxHeight,vh:innerHeight,vw:innerWidth};},FIND);}
async function hasSheet(b){return !!(await sheet(b));}
// every button / link / textarea inside the sheet with its rect (viewport coordinates; y can be off-screen)
async function rows(b){return b.page.evaluate((F)=>{const o=eval(F);if(!o)return [];return [...o.s.querySelectorAll('button,a,textarea,input')].map(x=>{const q=x.getBoundingClientRect();const st=getComputedStyle(x);return {t:(x.innerText||x.title||x.placeholder||'').replace(/\s+/g,' ').trim().slice(0,44),tag:x.tagName,x:Math.round(q.left),y:Math.round(q.top*10)/10,w:Math.round(q.width),h:Math.round(q.height*10)/10,dis:!!x.disabled,fs:st.fontSize};});},FIND);}
// the text leaves inside the sheet (section labels, the readout lines, the build line) with font sizes
async function leaves(b){return b.page.evaluate((F)=>{const o=eval(F);if(!o)return [];return [...o.s.querySelectorAll('div,span')].filter(d=>(typeof __ctLeaf==='function'?__ctLeaf(d):d.children.length===0)&&(d.innerText||'').trim()).map(d=>{const q=d.getBoundingClientRect();const st=getComputedStyle(d);return {t:(d.innerText||'').trim().slice(0,90),y:Math.round(q.top),h:Math.round(q.height),w:Math.round(q.width),fs:st.fontSize,sw:d.scrollWidth,cw:d.clientWidth};});},FIND);}
async function scrollSheet(b,where){await b.page.evaluate(([F,w])=>{const o=eval(F);if(!o)return;o.s.scrollTop=w==='end'?o.s.scrollHeight:(typeof w==='number'?w:0);},[FIND,where]);await b.page.waitForTimeout(300);}
// the smallest visible button/link INSIDE the sheet whose text matches; scrolled into the sheet's view first
async function tapRow(b,re,wait){
  const h=await b.page.evaluateHandle(([F,src])=>{const o=eval(F);if(!o)return null;const re=new RegExp(src[0],src[1]);let best=null,ba=1e12;for(const el of o.s.querySelectorAll('button,a,[role=button]')){const t=(el.innerText||'').replace(/\s+/g,' ').trim();if(!re.test(t)&&!re.test(el.title||''))continue;const r=el.getBoundingClientRect();if(r.width<2||r.height<2)continue;const a=r.width*r.height;if(a<ba){ba=a;best=el;}}if(best)best.scrollIntoView({block:'center'});return best;},[FIND,[re.source,re.flags]]);
  const el=h.asElement();if(!el)throw new Error('tapRow: nothing in the sheet matches '+re);
  await b.page.waitForTimeout(200);const box=await el.boundingBox();await b.page.mouse.click(box.x+box.width/2,box.y+box.height/2);await b.page.waitForTimeout(wait==null?500:wait);return box;
}
async function closeSheet(b){if(await hasSheet(b)){await tapRow(b,/^✕$/,400);}}
// the header ☰ (Discover / Puzzles / Review): title "Menu & settings"
async function tapHeaderMenu(b){const el=b.page.locator('button[title="Menu & settings"]:visible, button[aria-label="Menu and settings"]:visible').last()   /* #550 re-keyed (formatting audit FMT-A-02/B-03, Kunal's pick 12 Nov): the header ☰ is the standard top-row button, named by its aria-label */;await el.waitFor({state:'visible',timeout:8000});const box=await el.boundingBox();await b.page.mouse.click(box.x+box.width/2,box.y+box.height/2);await b.page.waitForTimeout(600);return box;}
async function menuBtnRects(b){return b.page.evaluate(()=>[...document.querySelectorAll('button')].filter(x=>/^☰$/.test((x.innerText||'').trim())||x.getAttribute('data-ct')==='play-menu'||x.getAttribute('data-ct')==='home-menu').map(x=>{const r=x.getBoundingClientRect();const vis=r.width>1&&r.height>1;const hit=vis?document.elementFromPoint(r.left+r.width/2,r.top+r.height/2):null;return {ct:x.getAttribute('data-ct')||x.title||'',x:Math.round(r.left),y:Math.round(r.top),w:Math.round(r.width),h:Math.round(r.height),vis,covered:vis?!(hit===x||x.contains(hit)):null,coveredBy:hit&&!(hit===x||x.contains(hit))?(hit.tagName+'.'+(hit.getAttribute('data-ct')||(hit.innerText||'').trim().slice(0,14))):''};}));}
async function fromTile(b,tile){await closeOverlays(b);await b.home();await b.tile(tile);await b.settle(500);await tapHeaderMenu(b);}
// the Look and feel picker (data-ct look) and the feedback / account sheets (fixed zIndex 1100)
async function overlay1100(b,re){return b.page.evaluate((src)=>{const re=new RegExp(src);const bd=[...document.querySelectorAll('div')].find(d=>{const st=getComputedStyle(d);return st.position==='fixed'&&st.zIndex==='1100'&&re.test(d.innerText||'');});if(!bd)return null;const s=bd.firstElementChild;const r=s.getBoundingClientRect();return {x:Math.round(r.left*10)/10,y:Math.round(r.top*10)/10,w:Math.round(r.width*10)/10,h:Math.round(r.height*10)/10,bottom:Math.round(r.bottom*10)/10,gapBelow:Math.round((innerHeight-r.bottom)*10)/10,sh:s.scrollHeight,ch:s.clientHeight,inner:s.scrollHeight-s.clientHeight,text:(s.innerText||'').replace(/\s+/g,' ').slice(0,400),vh:innerHeight};},re.source);}
// any zIndex-1100 sheet (feedback, account, look) covers the Home tiles and hides the gallery button: close it first
async function closeOverlays(b){for(let i=0;i<3;i++){if(!(await overlay1100(b,/./)))break;await b.tapText(/^✕$/,{wait:300}).catch(()=>b.page.mouse.click(4,4));}}
// the layout overlay strip (data-ct layout-grid): its printed numbers
async function overlayText(b){return b.page.evaluate(()=>{const g=document.querySelector('[data-ct="layout-grid"]');if(!g)return null;const r=g.getBoundingClientRect();const txt=(g.innerText||'').replace(/\s+/g,' ').trim();const leaf=[...g.querySelectorAll('div,span')].filter(d=>(typeof __ctLeaf==='function'?__ctLeaf(d):d.children.length===0)&&(d.innerText||'').trim()).map(d=>{const q=d.getBoundingClientRect();return {t:(d.innerText||'').trim().slice(0,80),x:Math.round(q.left),y:Math.round(q.top),w:Math.round(q.width),h:Math.round(q.height)};});return {w:Math.round(r.width),h:Math.round(r.height),text:txt.slice(0,600),leaf};});}
// the readout box text (the monospace lines) inside the sheet
async function readoutText(b){return b.page.evaluate((F)=>{const o=eval(F);if(!o)return null;const cands=[...o.s.querySelectorAll('div')].filter(d=>/what THIS device computes/.test(d.innerText||'')&&d.children.length>3);cands.sort((a,c)=>a.getBoundingClientRect().height-c.getBoundingClientRect().height);const box=cands[0];if(!box)return null;const r=box.getBoundingClientRect();return {text:(box.innerText||'').trim(),lines:(box.innerText||'').trim().split('\n').map(x=>x.trim()),y:Math.round(r.top),h:Math.round(r.height),w:Math.round(r.width),fs:getComputedStyle(box).fontSize,sw:box.scrollWidth,cw:box.clientWidth};},FIND);}
// the smallest element inside the sheet whose text matches (labels with child spans are not leaves)
async function sheetText(b,re){return b.page.evaluate(([F,src])=>{const o=eval(F);if(!o)return null;const re=new RegExp(src);let best=null,bh=1e9;for(const d of o.s.querySelectorAll('div,span')){const t=(d.innerText||'').replace(/\s+/g,' ').trim();if(!re.test(t))continue;const h=d.getBoundingClientRect().height;if(h<bh){bh=h;best=t;}}return best;},[FIND,re.source]);}
// the share / copy toast (fixed, zIndex 9998)
async function toast(b){return b.page.evaluate(()=>{const t=[...document.querySelectorAll('div')].find(d=>getComputedStyle(d).position==='fixed'&&getComputedStyle(d).zIndex==='9998'&&(d.innerText||'').trim());if(!t)return null;const r=t.getBoundingClientRect();return {text:(t.innerText||'').trim().slice(0,120),y:Math.round(r.top),h:Math.round(r.height),bottom:Math.round(r.bottom)};});}
async function setStore(b,obj){await b.page.evaluate((o)=>{for(const k in o){if(o[k]==null)localStorage.removeItem(k);else localStorage.setItem(k,typeof o[k]==='string'?o[k]:JSON.stringify(o[k]));}},obj);}
// a toggle row: tap it only when its pill does not already read `want` (the settings persist across reloads, so a
// plain tap would flip a value the previous state left behind). Returns the row text after.
async function setToggle(b,rowRe,want){const txt=async()=>b.page.evaluate(([F,src])=>{const o=eval(F);if(!o)return null;const re=new RegExp(src);const el=[...o.s.querySelectorAll('button')].find(x=>re.test((x.innerText||'').replace(/\s+/g,' ').trim()));return el?(el.innerText||'').replace(/\s+/g,' ').trim():null;},[FIND,rowRe.source]);
  let t=await txt();if(t==null&&await openMore(b))t=await txt();if(t==null)throw new Error('setToggle: no row '+rowRe);if(!want.test(t)){await tapRow(b,rowRe,500);t=await txt();}return t;}
// #550 jobs/build-menu-one-screen: the Evaluation graph and the developer rows (Layout readout, Layout overlay, New features) sit
// behind the sheet's foot line ([data-ct="menu-foot"]), and the Coach look portraits behind their row ([data-ct="menu-coach"]).
// Each opener taps only when its fold is closed, and returns whether it changed anything.
async function openFold(b,ct){const st=await b.page.evaluate((c)=>{const e=document.querySelector('[data-ct="menu-sheet"] [data-ct="'+c+'"]');return e?e.getAttribute('aria-expanded'):null;},ct);
  if(st!=='false')return false;await b.page.evaluate((c)=>{const e=document.querySelector('[data-ct="menu-sheet"] [data-ct="'+c+'"]');if(e)e.click();},ct);await b.page.waitForTimeout(350);return true;}
async function openMore(b){return openFold(b,'menu-foot');}
async function openCoach(b){return openFold(b,'menu-coach');}
// the Look and feel picker's own controls, by data-ct or by text, inside [data-ct="look"]
async function lookTap(b,sel,wait){const ok=await b.page.evaluate((q)=>{const r=document.querySelector('[data-ct="look"]');if(!r)return false;let el=null;
  if(q[0]==='@')el=r.querySelector(q.slice(1));else el=[...r.querySelectorAll('button')].find(x=>new RegExp(q).test((x.innerText||'').replace(/\s+/g,' ').trim()));if(!el)return false;el.click();return true;},sel);
  if(!ok)throw new Error('lookTap: nothing on the Look screen matches '+sel);await b.page.waitForTimeout(wait==null?500:wait);}
const S={};
S['home']=async(b)=>{await b.home();};
S['menu-discover']=async(b)=>{await fromTile(b,'Discover');};
S['menu-puzzles']=async(b)=>{await fromTile(b,'Puzzles');};
S['menu-review']=async(b)=>{await fromTile(b,'Review');};
S['menu-play-live']=async(b)=>{const P=require('./play');await P.states['pp-m0'](b);await b.tapCt('play-menu',600);};
// batch 18 (B3, #557): the 'Menu and settings' ROW of a More sheet, tapped as the row and never through b.tapText. Since LY24 q3
// (040417da) the review move screen has a wordless top-row menu button whose aria-label is the same words, and tapText (smallest
// match, a wordless button answers to its name) chose that 44x44 button under the open sheet: the click hit the sheet's backdrop,
// the sheet shut and no menu opened. This finds the button whose own WORDS are the label, on screen and not covered, and throws
// when there is none (a missing row is the caller's red, not a silent tap elsewhere).
// A row below its sheet's fold (the lesson's sheet at 375x761) is scrolled into view first, as tapText does, and must then be the
// element under its own centre.
async function tapSheetMenuRow(b,wait){const p=await b.page.evaluate(()=>{for(const e of document.querySelectorAll('button')){if((e.innerText||'').trim()!=='Menu and settings')continue;let r=e.getBoundingClientRect();if(r.width<2||r.height<2)continue;if(r.top<0||r.bottom>innerHeight){e.scrollIntoView({block:'center'});r=e.getBoundingClientRect();}const x=r.left+r.width/2,y=r.top+r.height/2;const h=document.elementFromPoint(x,y);if(h&&(h===e||e.contains(h)))return {x,y};}return null;});
  if(!p)throw new Error("tapSheetMenuRow: no 'Menu and settings' row is on screen and uncovered");await b.page.mouse.click(p.x,p.y);await b.page.waitForTimeout(wait==null?600:wait);return p;}
S['menu-lesson']=async(b)=>{const D=require('./lesson');await D.states['demo-more'](b);await tapSheetMenuRow(b);};
S['menu-review-more']=async(b)=>{const R=require('./review');await R.states['more-sheet'](b);await tapSheetMenuRow(b);};
S['menu-bottom']=async(b)=>{await S['menu-discover'](b);await openCoach(b);await openMore(b);await scrollSheet(b,'end');};   // #550: with the Coach look portraits and the rows behind the foot line OPEN, so every row the sheet holds is on it
S['menu-close']=async(b)=>{await S['menu-discover'](b);await tapRow(b,/^✕$/,500);};
S['menu-backdrop-close']=async(b)=>{await S['menu-discover'](b);await b.page.mouse.click(4,4);await b.settle(400);};
S['menu-look']=async(b)=>{await S['menu-discover'](b);await b.tapCt('menu-look',700);};
S['menu-colour-forest']=async(b)=>{await S['menu-look'](b);await lookTap(b,'@button[title="Forest"]',400);};   // #550: the colour chips live on the Look screen only
S['menu-skin-pro']=async(b)=>{await S['menu-look'](b);await lookTap(b,'^Style',600);await b.page.locator('button',{hasText:'Bright, rounded and friendly'}).first().click();await b.page.waitForTimeout(600);};   // #550: Look -> Style -> the Playful card (PRO), since the sheet's own skin cards are gone
S['menu-celldepth-on']=async(b)=>{await S['menu-look'](b);const on=await b.page.evaluate(()=>{const r=document.querySelector('[data-ct="look"]');const x=r&&[...r.querySelectorAll('button')].find(e=>/^Raised squares/.test((e.innerText||'').trim()));return x?/ON$/.test((x.innerText||'').trim()):null;});if(on===false)await lookTap(b,'^Raised squares',400) /* HM21: the row read Cell depth & texture */;};   // #550: on the Look screen
S['menu-evalgraph-on']=async(b)=>{await S['menu-discover'](b);await setToggle(b,/^(Evaluation graph|Eval graph in the player bars)/,/(ON|FULL)( ·|$)/);   /* #554 his q14: the row reads FULL, HALF or OFF; 'on' is FULL */};   // #550: renamed at TXT-08, behind the foot line since build-menu-one-screen
S['menu-readout']=async(b)=>{await S['menu-discover'](b);await setToggle(b,/^Layout readout/,/shown$/);await b.page.evaluate((F)=>{const o=eval(F);const cands=[...o.s.querySelectorAll('div')].filter(d=>/what THIS device computes/.test(d.innerText||'')&&d.children.length>3);cands.sort((a,c)=>a.getBoundingClientRect().height-c.getBoundingClientRect().height);if(cands[0])cands[0].scrollIntoView({block:'center'});},FIND);await b.settle(200);};
S['menu-overlay-on']=async(b)=>{await S['menu-discover'](b);await setToggle(b,/^Layout overlay/,/drawn on screen$/);};
S['overlay-play-live']=async(b)=>{await S['menu-overlay-on'](b);await tapRow(b,/^✕$/,400);const P=require('./play');await P.states['pp-m0'](b);await b.settle(400);};
S['menu-sound-off']=async(b)=>{await S['menu-discover'](b);await setToggle(b,/^Sound/,/OFF$/);};
S['menu-signin']=async(b)=>{await S['menu-discover'](b);await tapRow(b,/Sign in with Google|Sign-in unavailable/,1500);};
S['menu-share']=async(b)=>{await S['menu-discover'](b);await tapRow(b,/^(📣 )?Share\b/,900);};   // batch 13: an icon-only RowBtn, matched by its title (= its aria-label)
S['feedback-home']=async(b)=>{await b.home();await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="home-problem"]');if(e)e.scrollIntoView({block:'center'});});await b.tapCt('home-problem',600);};
S['feedback-menu']=async(b)=>{await S['menu-discover'](b);await tapRow(b,/Report a problem$/,600);};
S['feedback-typed']=async(b)=>{await S['feedback-home'](b);await b.page.locator('[data-ct="problem-text"]').fill('audit note');await b.tapText(/^Copy$/,{wait:700});};
S['card7']=async(b)=>{await closeOverlays(b);await closeSheet(b);await b.home();await b.tapCt('home-menu',700);await setToggle(b,/^Layout readout/,/shown$/);await b.settle(300);};   // #550 jobs/five-gates-enter-their-state-by-tapping-a-dev-gallery-card: was b.card(7,2500) (y3: Home with the menu open and Layout readout shown) - now Home -> ☰ -> the Layout readout toggle, the way a player gets there

// #554 (jobs/the-sweep-reaches-the-9-screens-it-missed-2026-11-17): the Sign in row exists only for a signed-out player; sweep.js reads this list
// (its header names the menu's Sign in row as the example) and reports the signed-in Playful runs N/A - but nothing exported it, so they failed.
const signedOut=['menu-signin'];
module.exports={signedOut,states:S,openMore,openCoach,lookTap,sheetText,toast,setToggle,closeOverlays,sheet,hasSheet,rows,leaves,scrollSheet,tapRow,closeSheet,tapHeaderMenu,tapSheetMenuRow,menuBtnRects,fromTile,overlay1100,overlayText,readoutText,setStore,FIND,
  notes:'The menu is a fixed backdrop (zIndex 1000, padding max(10px,safe) 12px) with a scrolling sheet inside (on #372: margin-top 5vh, max-height 88vh, margin-bottom 24px; on #373 the sheet takes the padded viewport). Entries: the header ☰ of Discover/Puzzles/Review (title "Menu & settings"), data-ct play-menu in a live game, "Menu and settings" in the lesson ⋯ sheet and the review ⋯ sheet. Home has no ☰ on #372. The sheet: Account (Sign in with Google), Appearance (menu-look, 12 colour chips, SKIN x3, Cell depth, Evaluation bar, Eval bar sits, menu-evalgraph, Layout readout, Layout overlay, Sound, Piece style x5, Coach look x4), Share, Report a problem, Privacy/Terms/Refunds/Delete account, Build line. The Look and feel picker (data-ct look), the feedback sheet and the account sheet are fixed zIndex-1100 overlays. The layout overlay is data-ct layout-grid (fixed, pointer-events none) and persists in ct_layoutgrid.'};
