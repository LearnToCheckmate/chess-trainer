'use strict';
// GEOMETRY: the steps page at his phone (kunal761, 375x761, R19) and at 320x568 (se), where its words are widest against the screen. The rest needs no screen.
// INPUT SPACE [#555 B2, jobs/widen-the-input-space part 4a: every gate header states the input space it covers AND the part it never visits].
//   VISITS: the whole android/ folder with today's app-settings.json, whose package name, seller and email are empty; the same folder made for another app
//   (another name with a ' in it, another address, all six values filled) in a trial copy; the steps page in the browser at two widths; the app's own files.
//   NEVER VISITS: Google's build tools (they live on a server this computer may not reach: the workflow android-test-build.yml is what builds it), an Android
//   phone, the Play Console, the pages the steps page links to.
// THE ENGINE BRANCH, STATED: every launch passes ct_pool '3'; the app itself is never opened and no engine is asked.
// gates/regress/519-the-google-play-project-is-ready.js - WB5. TC-WB5a..f.
//
// WHY [batch 18, jobs/google-play-project-ready-to-build-2026-12-23; Kunal's question 217 and his word of 23 Dec 2026: "Is there anything else we can front load for the run to
// build"]: the shell that puts the web app on Google Play, ready to build, with nothing of it in the app he uses. The project's own rules live in android/check.js, read out of
// Bubblewrap 1.28.1's source; this gate runs them and adds what only the whole repository can show.
//  TC-WB5a every rule of android/check.js holds, one line each, and there are at least 30 of them.
//  TC-WB5b the same project for another app: with six other values written by gates/app-settings.js into a trial copy, every rule still holds and no word of today's app is left.
//  TC-WB5c (must not) nothing of it is in the app: the bundle, index.html, the service worker, the manifest and the lessons name no file of android/, store/ or ios/ and no word of the shell.
//  TC-WB5d the steps page fits the phone: no sideways scroll, nothing past an edge, nothing cut, no word under 14 points, no mark left unfilled.
//  TC-WB5e the steps page says what it must: the cost once, what to have ready, Google's two dates of 2027, what is not finished, and which of the values only he can give are
//          still empty. Since his answers of 23 Dec 2026 (run-answers-4: 296 A, 301 A, 304 B) it is written for a COMPANY'S account: the D-U-N-S number, what Google shows of the
//          company, the trader question by 1 February 2027, the United States first, the word under the icon he picked; the test with 12 people for 14 days is named only as what a
//          personal account would need (it was step 9 of eleven before; the page has ten steps now). (must not) no phone number stands on the page.
//  TC-WB5f each source is a whole https address on a page of Google's or GitHub's, tall enough to tap, with the days they were read and which of them could not be opened here.
// CONTROL-RECORD: c870f8df 2026-12-24 total=40 red=3 scope=env:CT_G519_NODE_ONLY=1 how=THE PAIRS BREAK 519-a-long-press-opens-the-wrong-screen applied to the tree (the entry named Puzzles opens New game): TC-WB5a's line about the entries of a long press, TC-WB5a's last line and TC-WB5b went red. The same count and the same two last lines with 519-the-workflow-starts-by-itself. The browser lines (TC-WB5d to f) were not part of this control: no core was free.
// CONTROL-RECORD: 79504708 2026-12-24 total=40 red=3 scope=env:CT_G519_NODE_ONLY=1 how=the same control again on the tree with the final name and the three addresses (batch 18 B3, #557): THE PAIRS BREAK 519-a-long-press-opens-the-wrong-screen, TC-WB5a's line about the entries of a long press, its last line and TC-WB5b red; the same count and the same two last lines with 519-the-workflow-starts-by-itself. The tree itself 40 of 40. The browser lines (TC-WB5d to f) were not part of it.
const fs=require('fs'),path=require('path'),cp=require('child_process'),os=require('os');
const L=require('../lib');const P=require('../drive/plain-page');
const ROOT=path.join(__dirname,'..','..');const read=(f)=>fs.readFileSync(path.join(ROOT,f),'utf8');
const check=(root)=>{const r=cp.spawnSync(process.execPath,[path.join(ROOT,'android/check.js'),'--root',root],{encoding:'utf8'});const l=r.stdout.split('\n');return {code:r.status,rows:l.filter(x=>/^(ok   |NO   )/.test(x)).map(x=>({ok:x.startsWith('ok'),t:x.slice(5)})),last:l.filter(Boolean).pop()||r.stderr.slice(0,200)};};
L.run(async()=>{
  // ── THE PROJECT'S OWN RULES ──
  const c=check(ROOT);for(const r of c.rows)L.say(r.ok,'node TC-WB5a '+r.t);
  L.say(c.rows.length>=30&&c.code===0,'node TC-WB5a android/check.js ran its rules and ends well ('+c.rows.length+' rules)',c.last);
  // ── FOR ANOTHER APP ──
  const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'g519-'));try{
    const other={name:"Rook's Corner",shortName:"Rook's",address:'https://play.example.org/',seller:'Example Seller',email:'help@example.org',package:'org.example.rooks'};
    fs.cpSync(path.join(ROOT,'android'),path.join(tmp,'android'),{recursive:true});for(const f of ['icon-512.png','icon-maskable-512.png','manifest.webmanifest'])fs.copyFileSync(path.join(ROOT,f),path.join(tmp,f));fs.writeFileSync(path.join(tmp,'app-settings.json'),JSON.stringify(other));
    const A=require('../app-settings');for(const r of A.compute(tmp,other))fs.writeFileSync(path.join(tmp,r.file),r.text);
    const o=check(tmp),no=o.rows.filter(r=>!r.ok).map(r=>r.t);L.say(o.code===0&&o.rows.length===c.rows.length,'node TC-WB5b with six other values, a name with a \' in it, every rule holds as well (fail: '+(no.join('; ').slice(0,200)||'none')+')',o.last);
    const today=A.read(path.join(ROOT,'app-settings.json')),left=[];const walk=(d)=>{for(const e of fs.readdirSync(d,{withFileTypes:true})){const f=path.join(d,e.name);if(e.isDirectory())walk(f);else if(!/\.(tpl|png|js)$|LICENSE/.test(e.name)){const t=fs.readFileSync(f,'utf8');if(t.includes(today.name)||t.includes(new URL(today.address).hostname)||t.includes(A.values(today).nextDomain)||t.includes('com.example.app'))left.push(path.relative(tmp,f));}}};walk(path.join(tmp,'android'));
    L.say(!left.length,'node TC-WB5b and no file of the project still says today\'s name or address, or the stand-in for the package name (says it: '+(left.join(', ')||'none')+')',left);
  }finally{fs.rmSync(tmp,{recursive:true,force:true});}
  // ── NOT IN THE APP ──
  const app=process.env.CT_APP||path.join(ROOT,'app.js');const word=/\bandroid\/|\bstore\/(icon|check|steps)|\bios\/|twa-manifest|assetlinks|androidbrowserhelper|steps\.html/;const plain=(t)=>t.replace(/<!--[\s\S]*?-->|\/\*[\s\S]*?\*\/|^\s*\/\/.*$/gm,'');   // a remark in a file is not the app
  const says=[['the bundle',fs.readFileSync(app,'utf8')],...['index.html','sw.js','manifest.webmanifest','lessons.js'].map(f=>[f,plain(read(f))])].filter(([,t])=>word.test(t)).map(([f,t])=>f+': '+word.exec(t)[0]);
  L.say(!says.length,'node TC-WB5c (must not) nothing of the store projects is in the app: no file of it names them (names them: '+(says.join(', ')||'none')+')',says);
  if(process.env.CT_G519_NODE_ONLY){L.note('519 NARROWED by CT_G519_NODE_ONLY: the node lines only - the steps page was NOT opened');return;}
  // ── THE STEPS PAGE ──
  const S=JSON.parse(read('app-settings.json'));
  for(const geo of ['kunal761','se']){const G=geo+' ';const b=await L.launch({geo,store:{ct_pool:'3'},name:'g519-'+geo});const p=await P.open(b,'android/steps.html');const r=await P.read(p);
    await p.screenshot({path:path.join(process.env.CT_SHOTS||path.join(__dirname,'..','shots'),'519-google-play-steps-'+geo+'.png'),fullPage:true}).catch(()=>{});
    L.say(r.words>300&&r.title.includes(S.name),G+'TC-WB5d PRECONDITION the steps page is open and has its words ('+r.words+' words, "'+r.title+'")',r.title);
    L.say(r.sw<=r.vw&&!r.out.length&&!r.cut.length,G+'TC-WB5d it fits: no sideways scroll, nothing past an edge or cut ('+r.sw+' of '+r.vw+' wide; '+([...r.out,...r.cut].join('; ')||'nothing')+')',r.out.concat(r.cut));
    L.say(!r.small.length&&!r.marks.length,G+'TC-WB5d no word under 14 points and no mark left unfilled ('+([...r.small,...r.marks].join('; ')||'none')+')',r.small.concat(r.marks));
    if(geo==='kunal761'){const t=r.text.replace(/\s+/g,' ');const want=[['the test build and the signing key are his to switch on and to make, at the store sitting (run-answers-4, 23 Dec 2026, 11:16pm ET)',/The test build is not switched on yet: that is yours to do, at the store sitting\.[\s\S]*android\/android-test-build\.yml[\s\S]*The signing key is yours alone to make, at the store sitting\./],['the cost',/25 US dollars, once/],['what to have ready',/Have this ready/],['what is not finished',/Not finished yet/],['reporting a player',/report and to block a player/],['the test build',/Android test build/],['the pictures from April 2027',/April 2027\. From then on Google wants three pictures from a folding phone/],['Android 17 from August 2027',/August 2027\. From then on a new app or a new version must be made for Android 17/]].filter(([,q])=>!q.test(t)).map(([k])=>k);
      L.say(!want.length,G+'TC-WB5e it says the cost, what to have ready, how to start the test build, the two dates of 2027 and what is not finished (missing: '+(want.join(', ')||'none')+')',want);
      // his answers of 23 Dec 2026: a company's account (296 A), the United States first (301 A), the word under the icon (321, 24 Dec)
      const firm=[['an account for a company',/Choose organization\. Your answer: a company sells the app\./],['the D-U-N-S number, in what to have ready and in the step',/The company's D-U-N-S number[\s\S]*Give the D-U-N-S number\./],['what Google shows of the company',/Google shows everyone the company's legal name, its address, a phone number, an email and the D-U-N-S number\./],['the trader question, by 1 February 2027',/Google asks every account if it is a trader[^.]*\. Answer by 1 February 2027\./],['the United States first',/Countries: United States only at first\. Your answer\./],['the word under the icon',/The word under the icon is picked too: \S/]].filter(([,q])=>!q.test(t)).map(([k])=>k);
      L.say(!firm.length,G+'TC-WB5e it is written for a company\'s account: the D-U-N-S number, what Google shows of the company, the trader question by 1 February 2027, the United States first, the word under the icon he picked (missing: '+(firm.join(', ')||'none')+')',firm);
      const twelve=t.match(/[^.]*\b12 (?:testers|people)\b[^.]*/g)||[],own=twelve.filter(x=>!/personal account/i.test(x)),steps=(t.match(/\b(?:step|Step) \d+/g)||[]).map(x=>+x.split(' ')[1]),n=await p.evaluate(()=>document.querySelectorAll('section.step').length);
      L.say(twelve.length>=1&&!own.length&&/A company's account has no test with other people to pass first\./.test(t),G+'TC-WB5e (must not) the test with 12 people for 14 days is no step of his: each of its '+twelve.length+' mentions says it is what a personal account would need (says otherwise: '+(own.map(x=>x.trim().slice(0,60)).join('; ')||'none')+')',own);
      L.say(n===10&&steps.length>=5&&steps.every(k=>k>=1&&k<=n),G+'TC-WB5e the page has ten steps and every step it points at is one of them ('+n+' steps; points at '+[...new Set(steps)].join(', ')+')',steps);
      const tel=t.match(/(?:\+?\d[\s().-]?){9,}/g)||[];L.say(!tel.length,G+'TC-WB5e (must not) no phone number stands on the page (stands there: '+(tel.join(', ')||'none')+')',tel);
      const his=[['seller','The seller'],['email','The support email'],['package','The package name']],gap=(t.match(/Now: not filled in/g)||[]).length;L.say(gap===his.filter(([k])=>!S[k]).length,G+'TC-WB5e each of the values only he can give is said to be empty while it is ('+gap+' of 3 empty)',gap);
      const l=r.links,odd=l.filter(([h,,y])=>!/^https:\/\/(support\.google\.com|developer\.android\.com|docs\.github\.com)\//.test(h)||y<44);L.say(l.length>=10&&!odd.length&&/Read on 23 and 24 December 2026\./.test(t)&&/The pages of support\.google\.com could not be opened from here, so their words were read through a web search\./.test(t)&&!/read in full/i.test(t),G+'TC-WB5f its '+l.length+' sources are whole addresses of Google\'s and GitHub\'s, 44 tall or more, with the days they were read and which of them could not be opened here (odd: '+(odd.map(x=>x[1]+' '+x[2]).join(', ')||'none')+')',odd);}
    await b.close();}
},'519-the-google-play-project-is-ready');
