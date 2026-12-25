'use strict';
// gates/drive/calls.js - IS HE TOLD, WHEREVER HE IS IN THE APP? [batch 18 #557, B64, 25 Dec 2026; the last read's O-8]
//
// WHY. A card tells him that a round of his tournament, or his game, has begun. It was drawn at layer 520, and Friends, Play nearby and the list of tournaments are whole pages at 540: the card was in the page's
// tree, in the middle of the screen, with the right words in it, and nobody could see it. So "the card is there" is not the question. THE QUESTION IS WHAT LIES ON TOP at the card's own middle and at the
// middle of each of its buttons (elementFromPoint), and the same for the board once he has gone to the game.
//
//   const C=require('../drive/calls');
//   for(const p of C.PAGES){await p.go(b);if(!await C.up(b,p.mark))...;}   the pages that cover the screen, each opened as he opens it; mark: a data-ct of that page. on: what the store needs for it
//   await C.card(b,'online-call')   -> null, or {t: its words, top: true when it is the thing on top at all of those points, under: what lies over it there, in: whole on the screen, low: its lowest button}
//   await C.board(b)                -> null when the board is on top at eight of its squares, else what is there instead
//   C.layers(source)                -> {pages:[[layer, name]], sheets:[...], card:[over a page, over a sheet]} read off chess.jsx: a page made later is counted by itself
const btn=async(b,re)=>{await b.page.evaluate((s)=>{const r=new RegExp(s),e=[...document.querySelectorAll('button')].filter(x=>r.test((x.innerText||'').replace(/\s+/g,' ').trim())&&x.getBoundingClientRect().width>1).pop();if(!e)throw new Error('no button that says '+s);
    document.querySelectorAll('[data-calls]').forEach(x=>x.removeAttribute('data-calls'));e.scrollIntoView({block:'center'});e.setAttribute('data-calls','1');},re.source);await b.settle(120);await b.page.locator('[data-calls="1"]').last().click({timeout:6000});await b.settle(600);};
/* on a low phone the search for an opponent stands under the board and the page is scrolled to it: up to the house first, as a finger would, or the driver finds no way home and loads the page again, which ends the search */
const home=async(b)=>{await b.page.evaluate(()=>{const e=[...document.querySelectorAll('[data-ct="play-home"]')].pop();if(e&&e.getBoundingClientRect().top<0)e.scrollIntoView({block:'center'});}).catch(()=>{});await b.home().catch(()=>{});};
const play=(re)=>async(b)=>{await home(b);await b.tile('Play');await b.settle(500);await btn(b,re);},menu=async(b)=>{await home(b);await b.tile('Discover');await b.settle(400);await b.tapCt('top-menu',450);};
const PAGES=[{k:'the list of tournaments',mark:'tour-page',go:play(/Tournaments$/)},{k:'Friends',mark:'friends-top',go:play(/Friends$/)},{k:'Play nearby',mark:'nearby-top',go:play(/Play nearby$/)},
  {k:'Alerts',mark:'alerts-page',on:{ct_alertson:'1'},go:async(b)=>{await menu(b);await b.tapCt('menu-alerts',600);}}];
const MENU={k:'the menu',mark:'menu-sheet',go:menu};
const up=(b,mark)=>b.page.evaluate((m)=>{const e=[...document.querySelectorAll('[data-ct="'+m+'"]')].pop();if(!e)return false;const r=e.getBoundingClientRect(),at=document.elementFromPoint(r.left+r.width/2,Math.min(innerHeight-2,r.top+Math.min(r.height/2,200)));return !!at&&(e.contains(at)||at.contains(e));},mark);
const card=(b,ct)=>b.page.evaluate((ct)=>{const e=document.querySelector('[data-ct="'+ct+'"]');if(!e)return null;const q=e.getBoundingClientRect(),keys=[...e.querySelectorAll('button')],mid=(x)=>{const r=x.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2];},under=[];
    for(const x of [e,...keys]){const [a,c]=mid(x),at=document.elementFromPoint(a,c);if(!at||!x.contains(at)){const n=at&&at.closest('[data-ct]');under.push((x===e?'its middle':(x.innerText||'').trim())+' under '+(n?n.getAttribute('data-ct'):at?at.tagName+' '+(at.innerText||'').trim().slice(0,20):'nothing'));}}
    return {t:(e.innerText||'').replace(/\s+/g,' ').trim(),top:keys.length>0&&!under.length,under,in:q.left>=0&&q.right<=innerWidth+0.5&&q.top>=0&&q.bottom<=innerHeight+0.5,low:keys.length?Math.min(...keys.map(k=>{const r=k.getBoundingClientRect();return Math.min(r.width,r.height);})):0};},ct);
const board=(b)=>b.page.evaluate(()=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')&&d.getBoundingClientRect().width>120).sort((x,y)=>y.getBoundingClientRect().width-x.getBoundingClientRect().width)[0];if(!g)return 'no board';
    const kids=[...g.children].slice(0,64),out=[];if(kids.length<64)return 'no 64 squares';for(const i of [0,7,20,27,36,43,56,63]){const r=kids[i].getBoundingClientRect(),at=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);if(!at||!kids[i].contains(at)){const n=at&&at.closest('[data-ct]');out.push('square '+i+' under '+(n?n.getAttribute('data-ct'):at?at.tagName:'nothing'));}}
    return out.length?out.join(', '):null;});
const layers=(src)=>{const pages=[],sheets=[];for(const m of src.matchAll(/style=\{\{position:'fixed',inset:0,zIndex:(\d+)/g)){const z=+m[1],line=src.slice(src.lastIndexOf('\n',m.index)+1,m.index+400),ct=(line.match(/data-ct="([a-z-]+)"[^"]*$/)||line.match(/data-ct="([a-z-]+)"/)||[])[1]||'line '+src.slice(0,m.index).split('\n').length;if(z<=1100)(z<1000?pages:sheets).push([z,ct]);}
  const c=/z:_sheetUp\?(\d+):(\d+)\}/.exec(src);return {pages,sheets,card:c?[+c[2],+c[1]]:null};};
module.exports={PAGES,MENU,btn,up,card,board,layers};
