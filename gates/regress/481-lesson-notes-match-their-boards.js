'use strict';
// THE ENGINE BRANCH: every launch passes ct_pool '3'; nothing here reads an engine number.
// gates/regress/481-lesson-notes-match-their-boards.js - LS21. TC-LS21a..TC-LS21h. TWO LESSON NOTES MATCH THEIR BOARDS, AND GAMBITS & TRAPS HAS ONE NAME.
//
// WHY [batch 18, jobs/two-lesson-notes-and-one-name-for-gambits-2026-12-23; Kunal's answer B on question 267, 23 Dec 2026; the app audit's A8-12 and A5-13]. The
// Caro-Kann: Classical lesson said "Recapture toward the center." at 3.Nc3, before anything had been taken; the Marshall Gambit said 9.Bd6 stops ...O-O-O, and the
// bishop covers f8, so it is castling SHORT that it stops. And Discover's tile read Gambits while the page it opens and the lesson's count box read Gambits & Traps.
//
//   TC-LS21a node  DENOMINATOR every lesson line replays and every note has a move under it (215 lines, 2,259 notes on the day).
//   TC-LS21b node  A NOTE THAT BEGINS WITH "Recapture" OR "Take" SITS ON A CAPTURE, over every note.
//   TC-LS21c node  THE CASTLING SIDE A NOTE NAMES IS THE SIDE THE BOARD ALLOWS, over every note that names one: a side that will castle or has castled still can or
//                  did, there; a note that says a move stops castling names a side that could castle there before it and has a square of the king's way hit after it.
//   TC-LS21d       DISCOVER'S TILE reads "Gambits & Traps", whole inside its tile - on one line upright, on no more lines than "Tactics & strategy" where five
//                  tiles share a row - 12 or larger, and the four tiles keep one size.
//   TC-LS21e       the page it opens is titled the same, and so is the count box of a lesson in it.
//   TC-LS21f       ON SCREEN 3.Nc3 of the Caro-Kann: Classical reads "Defend e4 and develop."
//   TC-LS21g       ON SCREEN 9.Bd6 of the Marshall Gambit says Black cannot castle short, in words (an O-O at a line's end broke in two), and never names the long side.
//   TC-LS21h       zero app errors.
// SITUATIONS: his phone 375x761 and 320x568 (every line), sideways 812x375 with his insets and a laptop window 1280x800 (the three names). NOT covered: what a note says of a plan or a
// square (gates 84, 95 and 136 read other claims), the words' tone.
// CONTROL-RECORD: d3c3a868 2026-12-23 total=3 red=2 scope=env:CT_G481_GEOS=node how=LS21 (#557, seat B6): lessons.js as it was at 4e9da39c, before the two notes were mended - TC-LS21b names 3.Nc3 of the Caro-Kann: Classical ("Recapture toward the center." with nothing taken) and TC-LS21c names 9.Bd6 of the Marshall Gambit (it named the castling side Black no longer had); the screen half's control is the break 481-the-tile-keeps-its-short-name
const L=require('../lib');const D=require('../drive/lesson');const E=require('../engine-extract.js');const path=require('path');
const GEOS=(process.env.CT_G481_GEOS||'node,kunal761,se,side,w1280h800').split(',');
const NAME='Gambits & Traps';
const LIB=(()=>{const had=global.window;global.window={};delete require.cache[require.resolve(path.join(__dirname,'../../lessons.js'))];require(path.join(__dirname,'../../lessons.js'));const C=global.window.CTLESSONS;if(had===undefined)delete global.window;else global.window=had;
  const out=[];const add=(o,p)=>{if(o.line&&o.notes)out.push({name:p?p+' > '+o.name:o.name,line:o.line,notes:o.notes.map(String),start:o.fen||o.start||null});for(const v of (o.vars||[]))add(v,o.name);};for(const k of ['OPENINGS','ENDGAMES','MORE'])for(const o of (C[k]||[]))add(o,null);
  for(const l of out)l.r=l.start?E.loadSANs(l.line,E.fromFEN(l.start)):E.loadSANs(l.line);return out;})();
const nm=(l,i)=>l.name+' '+(Math.floor(i/2)+1)+(l.r.positions[i].turn==='w'?'.':'...')+l.r.plies[i].san;
// the castling sides a note names: {k:'K'|'Q', who, stop}
const sides=(s,me)=>{const t=s.replace(/\.\.\./g,'…'),o=[];const re=/(…)?\s*(O-O-O|O-O|0-0-0|0-0)|castl\w*\s+(kingside|queenside|long|short)|(long|short|kingside|queenside)\s+castling/gi;let m;
  while((m=re.exec(t))){const k=m[2]?(/^(O-O-O|0-0-0)$/i.test(m[2])?'Q':'K'):(/queenside|long/i.test(m[3]||m[4])?'Q':'K');const stop=/(\bstop\w*|\bnever\b|\bcan't\b|\bcannot\b|\bprevent\w*)[^.;]*$/i.test(t.slice(0,m.index+1));
    /* batch 18 B8 (red on de8e6a38: 8...Be7 of the Rousseau says that Black, who moved, cannot castle short): the side the sentence names last before the castling is the one it speaks of; with none named, the other side, as before */
    const said=[...t.slice(0,m.index+1).split(/[.;:!?]/).pop().matchAll(/\b(Black|White)\b/g)].pop();
    const who=stop?(said?(said[1]==='Black'?'b':'w'):(me==='w'?'b':'w')):(m[1]?'b':(m[2]?'w':me));o.push({k,who,stop});if(/long or short/i.test(m[0]+t.slice(m.index+m[0].length,m.index+m[0].length+9)))o.push({k:k==='Q'?'K':'Q',who,stop});}return o;};
const TILES=()=>{const g=document.querySelector('[data-ct="discover-tiles"]');if(!g)return null;const r1=v=>Math.round(v*10)/10;return [...g.querySelectorAll('button')].map(b=>{const r=b.getBoundingClientRect();const lab=[...b.querySelectorAll('div')].filter(d=>!d.querySelector('div')&&/[A-Za-z]{4}/.test(d.textContent||'')&&!/^\d+ lessons$|^New$/.test((d.textContent||'').trim()))[0];if(!lab)return {txt:null};
    const g=document.createRange();g.selectNodeContents(lab);const q=[...g.getClientRects()];return {txt:(lab.textContent||'').trim(),lines:new Set(q.map(x=>Math.round(x.top))).size,fs:parseFloat(getComputedStyle(lab).fontSize),l:r1(Math.min(...q.map(x=>x.left))),r:r1(Math.max(...q.map(x=>x.right))),b:r1(Math.max(...q.map(x=>x.bottom))),tile:{l:r1(r.left),r:r1(r.right),t:r1(r.top),b:r1(r.bottom),w:r1(r.width),h:r1(r.height)},cut:lab.scrollWidth>lab.clientWidth+1};});};
const seen=(b,re)=>b.page.evaluate((src)=>{const re=new RegExp(src);const vis=e=>{const r=e.getBoundingClientRect(),c=getComputedStyle(e);return r.width>0&&r.height>0&&c.visibility!=='hidden'&&c.display!=='none';};return [...document.querySelectorAll('body *')].filter(e=>![...e.children].some(c=>/\S/.test(c.textContent||''))&&re.test((e.textContent||'').trim())&&vis(e)).map(e=>(e.textContent||'').trim());},re.source);
const count=async(b)=>{const rd=()=>b.page.evaluate(()=>{const e=document.querySelector('[data-ct="lesson-count"]');const r=e&&e.getBoundingClientRect();return e&&r.width>0?(e.innerText||'').replace(/[\u25be\s]+/g,' ').trim():null;});let t=await rd();if(!t){await b.page.click('button[aria-label="More for this lesson"]',{timeout:4000}).catch(()=>{});await b.settle(500);t=await rd();await D.closeSheet(b);}return t;};
const note=(b)=>b.page.evaluate(()=>{const t=k=>{const e=document.querySelector('[data-ct="'+k+'"]');return e?(e.innerText||'').replace(/\s+/g,' ').trim():null;};return {move:t('lesson-bubble-move'),text:t('lesson-bubble-txt')||t('lesson-note')};});

L.run(async()=>{
  if(GEOS.includes('node')){
    const n=LIB.reduce((s,l)=>s+l.notes.length,0),bad=LIB.filter(l=>!l.r.ok||l.r.plies.length!==l.line.length||l.notes.length>l.r.plies.length).map(l=>l.name);
    L.say(LIB.length>=215&&n>=2259&&!bad.length,'TC-LS21a node DENOMINATOR '+LIB.length+' lesson lines replay to their end and each of their '+n+' notes has a move under it',bad.slice(0,5));
    const cap=[],cas=[];for(const l of LIB)l.notes.forEach((s,i)=>{const p=l.r.plies[i];if(!p)return;const me=l.r.positions[i].turn;if(/^(?:…|\.\.\.)?\s*(Recaptur\w*|Take\w*)\b/i.test(s))cap.push({at:nm(l,i),ok:/x/.test(p.san),s});
      for(const x of sides(s,me)){const a=l.r.positions[i],z=l.r.positions[i+1],row=x.who==='w'?7:0,way=x.k==='K'?[4,5,6]:[4,3,2],by=x.who==='w'?'b':'w';const did=l.r.plies.slice(0,i+1).some((q,j)=>l.r.positions[j].turn===x.who&&q.move.castle===x.k);const hit=way.some(c=>E.isAttacked(z.board,row,c,by));
        cas.push({at:nm(l,i),x,ok:x.stop?(!!a.castling[x.who+x.k]&&(!z.castling[x.who+x.k]||hit)):(did||!!z.castling[x.who+x.k]),s});}});
    const b1=cap.filter(x=>!x.ok),b2=cas.filter(x=>!x.ok);
    L.say(cap.length>=60&&!b1.length,'TC-LS21b node all '+cap.length+' notes that begin with "Recapture" or "Take" sit on a move that takes something'+(b1.length?': NOT '+b1.map(x=>x.at+' ("'+x.s.slice(0,60)+'")').join('; '):''),b1.slice(0,4));
    L.say(cas.length>=13&&cas.filter(x=>x.x.stop).length>=2&&!b2.length,'TC-LS21c node all '+cas.length+' castling sides named in the notes are the side the board allows, '+cas.filter(x=>x.x.stop).length+' of them stopped by the move'+(b2.length?': NOT '+b2.map(x=>x.at+' ("'+x.s.slice(0,80)+'")').join('; '):''),b2.slice(0,4));
  }
  for(const geo of GEOS.filter(g=>g!=='node')){const T=geo+' ',up=geo==='kunal761'||geo==='se';const b=await L.launch(L.geoOpts({geo:geo==='side'?'w812h375':geo,name:'g481-'+geo,store:geo==='side'?{ct_pool:'3',ct_safe:'0,21,47,47'}:{ct_pool:'3'}}));
    try{await b.open();await D.states.discover(b);const t=((await b.page.evaluate(TILES))||[]).slice(0,4),g=t.find(x=>/^Gambits/.test(x.txt||'')),tac=t.find(x=>/^Tactics/.test(x.txt||''));if(process.env.CT_SHOTS)await b.shot('557-ls21-discover-'+geo);
      L.say(t.length===4&&!!g&&!!tac&&g.txt===NAME&&(up?g.lines===1:g.lines<=tac.lines)&&!g.cut&&g.fs>=12&&g.l>=g.tile.l-0.5&&g.r<=g.tile.r+0.5&&g.b<=g.tile.b+0.5,'TC-LS21d '+T+'Discover\'s tile reads "'+(g&&g.txt)+'", on '+(g&&g.lines)+' line(s), '+(g&&g.fs)+' points, whole inside its tile ('+(g&&(g.l+' to '+g.r+' in '+g.tile.l+' to '+g.tile.r))+')',g);
      L.say(t.length===4&&t.every(x=>x.tile&&Math.abs(x.tile.w-t[0].tile.w)<=0.5&&Math.abs(x.tile.h-t[0].tile.h)<=0.5),'TC-LS21d '+T+'and the four tiles keep one size ('+t.map(x=>x.tile&&(x.tile.w+'x'+x.tile.h)).join(', ')+')',t.map(x=>x.txt));
      await D.openLesson(b,'Gambits',/^Marshall Gambit/).catch(e=>L.note(T+'Marshall: '+String(e).slice(0,160)));
      if(await b.page.locator('button',{hasText:/^Watch the moves/}).count())await D.startDemoPaused(b);const c=await count(b);
      if(up){await D.fwd(b,17);await b.settle(600);const m=await note(b);if(process.env.CT_SHOTS)await b.shot('557-ls21-marshall-9-Bd6-'+geo);L.say(/Bd6/.test(m.move||'')&&/Black cannot castle short\b/.test(m.text||'')&&!/O-O-O|long|queenside/i.test(m.text||''),'TC-LS21g '+T+'at 9.Bd6 the note says Black cannot castle short ("'+m.move+'": "'+m.text+'")',m);}
      await D.states.discover(b);await b.tapText(/^Gambits( & Traps)?$/,{wait:600});const h=await seen(b,/^Gambits( & Traps)?$/);
      L.say(h.length>0&&h.every(x=>x===NAME)&&new RegExp('^Lesson \\d+ of \\d+ '+NAME+'$').test(c||''),'TC-LS21e '+T+'the page it opens is titled "'+h.join('", "')+'" and a lesson in it counts "'+c+'"',{h,c});
      if(up){await D.openLesson(b,'Openings',/^Caro-Kann: Classical/);await D.startDemoPaused(b);await D.fwd(b,5);await b.settle(600);const m=await note(b);if(process.env.CT_SHOTS)await b.shot('557-ls21-caro-kann-3-Nc3-'+geo);L.say(/^3\S*\s*Nc3$/.test(m.move||'')&&/^Defend e4 and develop\.$/.test((m.text||'').replace(/^3\S*\s*Nc3\s*:?\s*/,'')),'TC-LS21f '+T+'at 3.Nc3 of the Caro-Kann: Classical the note reads "'+m.text+'" ("'+m.move+'")',m);}
      L.say(b.errs.length===0,'TC-LS21h '+T+'zero app errors ('+b.errs.length+')',b.errs.slice(0,3));
    }catch(e){L.say(false,'TC-LS21h '+T+'the walk reached its end ('+String(e&&e.message||e).slice(0,200)+')');}finally{await b.close();}}
},'481-lesson-notes-match-their-boards');
