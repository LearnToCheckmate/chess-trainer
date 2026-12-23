'use strict';
// BR8 shots.js - THE PICTURES, FROM THE APP. Each marked miss is opened in the built app at his phone's size from its stored review (seed8.js):
//   board-<n>.png  the board before his move, his move drawn in red and the missed one in the app's own Brilliant blue (the arrows are this script's)
//   phone-<n>.png  the review playing the missed line after "Show me" is tapped (with BR8_PHONE=1)
// usage: CT_APP=<bundle> BR11_DATA=<folder> CT_SHOTS=<folder> node shots.js <list.json> [from] [to]     list: [{n,gid,i,uci,played,missed}]
const fs=require('fs'),path=require('path');const B=require('./lib8.js'),S8=require('./seed8.js');const L=require(path.join(B.W,'gates/lib.js')),D=require(path.join(B.W,'gates/drive/review.js'));
const list=JSON.parse(fs.readFileSync(process.argv[2],'utf8')).slice(+(process.argv[3]||0),+(process.argv[4]||999));const O=process.env.CT_SHOTS;fs.mkdirSync(O,{recursive:true});const E=B.engine(null);const PHONE=process.env.BR8_PHONE==='1';
const ids=[...new Set(list.map(x=>x.gid))],games=B.games42(E,ids).games,at=Object.fromEntries(games.map((g,k)=>[g.gid,k]));
const RED='#ff5a4f',CYAN='#22d3ee';
const draw=(b,bd,arrows)=>b.page.evaluate(({bd,arrows})=>{const old=document.getElementById('br8ov');if(old)old.remove();if(!arrows.length)return;const NS='http://www.w3.org/2000/svg',s=document.createElementNS(NS,'svg');s.id='br8ov';s.setAttribute('width',bd.w);s.setAttribute('height',bd.h);s.style.cssText='position:fixed;left:'+bd.x+'px;top:'+bd.y+'px;z-index:2147483000;pointer-events:none;overflow:visible';
  const xy=(q)=>{const f=q.charCodeAt(0)-97,r=+q[1]-1,c=bd.flip?7-f:f,w=bd.flip?r:7-r;return [(c+0.5)*bd.sq,(w+0.5)*bd.sq];};const u=bd.sq;
  for(const a of arrows){const [x1,y1]=xy(a.from),[x2,y2]=xy(a.to),L=Math.hypot(x2-x1,y2-y1),ux=(x2-x1)/L,uy=(y2-y1)/L,h=u*0.34,ex=x2-ux*u*0.12,ey=y2-uy*u*0.12,bx=ex-ux*h,by=ey-uy*h,sx=x1+ux*u*0.18,sy=y1+uy*u*0.18;
    const mk=(n,o)=>{const e=document.createElementNS(NS,n);for(const k in o)e.setAttribute(k,o[k]);s.appendChild(e);};
    for(const [c,w] of [['rgba(10,12,16,.75)',u*0.2],[a.color,u*0.13]])mk('line',{x1:sx,y1:sy,x2:bx,y2:by,stroke:c,'stroke-width':w,'stroke-linecap':'round'});
    const p=(k)=>[ex+ux*k,ey+uy*k].join(',')+' '+[bx-uy*(h*0.62+k),by+ux*(h*0.62+k)].join(',')+' '+[bx+uy*(h*0.62+k),by-ux*(h*0.62+k)].join(',');mk('polygon',{points:p(1.6),fill:'rgba(10,12,16,.75)'});mk('polygon',{points:p(0),fill:a.color});}
  document.body.appendChild(s);},{bd,arrows});
// wait for the frame where the piece has left `fr` and stands on `to` (the cells of the board grid, read as the page draws them)
const landed=(b,bd,fr,to,ms)=>b.page.waitForFunction(({flip,fr,to})=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((p,q)=>q.getBoundingClientRect().width-p.getBoundingClientRect().width)[0];if(!g)return false;const c=[...g.children].slice(0,64);
  const at=(q)=>{const f=q.charCodeAt(0)-97,r=+q[1]-1,col=flip?7-f:f,row=flip?r:7-r;return c[row*8+col];};const has=(q)=>{const e=at(q);return !!e&&!!e.querySelector('svg,img');};return !has(fr)&&has(to);},{flip:bd.flip,fr,to},{timeout:ms||9000,polling:50}).then(()=>true).catch(()=>false);
const clip=(bd)=>({x:Math.floor(bd.x),y:Math.floor(bd.y),width:Math.ceil(bd.w)+1,height:Math.ceil(bd.h)+1});
(async()=>{const b=await L.launch({geo:'kunal761',name:'br8-shots',dpr:2,store:S8.store(games)});await b.open();await b.tile('Review');await b.settle(1000);let cur=null;
  await b.page.addStyleTag({content:'.br8-nobadge div[style*="z-index: 7"][style*="pointer-events: none"]{visibility:hidden!important}'});
  for(const x of list){if(cur!==x.gid){await D.toList(b);await b.settle(250);await b.page.evaluate(()=>{window.__ctReview=null;});await b.page.locator('[data-ct="game-row"]').nth(at[x.gid]).click();
      await b.page.waitForFunction(()=>!!(window.__ctReview&&window.__ctReview.analysis),null,{timeout:60000});await b.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:30000}).catch(()=>{});await b.settle(250);await b.tapText(/^Start review/,{wait:500}).catch(()=>{});cur=x.gid;}
    const mb=await b.page.evaluate((i)=>{const a=window.__ctReview.analysis[i];return a&&a.mbril?a.mbril.san:null;},x.i);
    const g=games[at[x.gid]],pl=g.res.plies[x.i].move,his={from:E.rc2sq(pl.fr,pl.fc),to:E.rc2sq(pl.tr,pl.tc),color:RED},mi={from:x.uci.slice(0,2),to:x.uci.slice(2,4),color:CYAN};
    if(x.i>0){await D.goPly(b,x.i);}else await D.goPly(b,0);await D.gradeSheet(b,false).catch(()=>{});await b.settle(350);
    const bd=await b.board();await b.page.evaluate(()=>document.body.classList.add('br8-nobadge'));await draw(b,bd,[his,mi]);await b.page.screenshot({path:path.join(O,'board-'+x.n+'.png'),clip:clip(bd)});await draw(b,bd,[]);await b.page.evaluate(()=>document.body.classList.remove('br8-nobadge'));
    let note='';
    if(PHONE){await D.goPly(b,x.i+1);await b.settle(500);await b.shot('marked-'+x.n);await D.gradeSheet(b,true);await b.settle(350);const chip=b.page.locator('button[aria-label^="A brilliant move was here: "]').first();const c=await chip.count();note=c?await chip.getAttribute('aria-label'):'NO CHIP';await b.shot('sheet-'+x.n);
      if(c){await chip.click();const fr=x.uci.slice(0,2),to=x.uci.slice(2,4);const f=await landed(b,bd,fr,to);await b.shot('phone-'+x.n);note+=(f?'':' | FRAME NOT SEEN')+' | '+await b.page.evaluate(()=>{const q=document.querySelector('[data-ct="rev-bestline"]');return q?q.innerText.replace(/\s+/g,' ').trim():'no line';});
        const sh=await b.page.evaluate(()=>{const q=document.querySelector('[data-ct="rev-grade-sheet"]');return q?Math.round(q.getBoundingClientRect().top*10)/10:null;});note+=' | sheet top '+sh+', board bottom '+Math.round((bd.y+bd.h)*10)/10;
        if(x.last){await landed(b,bd,x.last.slice(0,2),x.last.slice(2,4),6000);await b.shot('last-'+x.n);}}
      await D.gradeSheet(b,false).catch(()=>{});}
    console.log(x.n+' '+x.gid+' '+x.played+' > '+x.missed+' | the app: '+mb+(mb===x.missed?'':' DIFFERS')+' | flip '+bd.flip+' board '+bd.w+(note?' | '+note:''));}
  console.log('errs '+b.errs.length+' '+b.errs.slice(0,2).join(' | '));await b.close();console.log('SHOTS-DONE');process.exit(0);})().catch(e=>{console.log('SHOTS-FAILED '+(e&&e.stack||e));process.exit(1);});
