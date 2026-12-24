'use strict';
// gates/drive/plain-page.js - a plain page of the repository (a steps page, a list of rules) read as a phone shows it. [WB5, WB7; batch 18 #557, B16]
// open(b, file) opens <site>/<file> beside the app, without the app; read(page) gives what a reader of the page would trip over:
//   vw, sw     the screen's width and the page's: a page wider than the screen scrolls sideways
//   out        the elements that reach past either side of the screen
//   cut        the words cut off inside their own box
//   small      the words drawn under 14 points
//   marks      a mark that was never filled in ({{name}}), "undefined" or "null" where a word should stand
//   links      [address, words, height] of every link
const open=async(b,file)=>{const p=await b.ctx.newPage();await p.goto(b.url+file,{waitUntil:'load',timeout:20000});await p.waitForTimeout(200);return p;};
const read=(p)=>p.evaluate(()=>{const vw=document.documentElement.clientWidth,shown=(e)=>{const s=getComputedStyle(e);return s.display!=='none'&&s.visibility!=='hidden';};
  const out=[],cut=[],small=[];for(const e of document.body.querySelectorAll('*')){if(!shown(e))continue;const q=e.getBoundingClientRect();if(!q.width)continue;const t=(e.textContent||'').trim().replace(/\s+/g,' ').slice(0,40);
    if(q.right>vw+0.5||q.left<-0.5)out.push(e.tagName+' "'+t+'" '+Math.round(q.left)+' to '+Math.round(q.right));if(e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).overflowX!=='visible')cut.push(e.tagName+' "'+t+'"');}
  const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n,words=0;while((n=w.nextNode())){const t=n.data.trim();if(!t||!n.parentElement||!shown(n.parentElement)||/^(SCRIPT|STYLE)$/.test(n.parentElement.tagName))continue;words+=t.split(/\s+/).length;
    const r=document.createRange();r.selectNodeContents(n);const q=r.getBoundingClientRect();if(q.right>vw+0.5||q.left<-0.5)out.push('the words "'+t.slice(0,40)+'" '+Math.round(q.left)+' to '+Math.round(q.right));if(parseFloat(getComputedStyle(n.parentElement).fontSize)<14)small.push(t.slice(0,40));}
  const text=document.body.innerText;return {vw,sw:document.documentElement.scrollWidth,h:document.documentElement.scrollHeight,title:document.title,words,out:out.slice(0,6),cut:cut.slice(0,6),small:small.slice(0,6),marks:(document.documentElement.outerHTML.match(/\{\{[^}]*\}\}|\bundefined\b|\bnull\b/g)||[]).slice(0,6),
    links:[...document.querySelectorAll('a')].map(a=>[a.getAttribute('href'),a.textContent.trim().slice(0,60),Math.round(a.getBoundingClientRect().height)]),text};});
module.exports={open,read};
