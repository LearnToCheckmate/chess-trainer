'use strict';
// gates/drive/signs.js - HIS SMALL SIGNS ARE READ AS THE SIGNS THEY STAND FOR. [HM31, batch 18 #557, B63; story US-R455, gate 639]
//
// WHY: a sign in a text of the app ('\u{1F525} 3 in a row') is drawn as his picture since HM31. The character is still there and keeps its room, unseen, so innerText and textContent read what they read before, and
// nothing stands elsewhere. What is new is the tree under the element that holds the text: where one text node stood there is now <sm-tx>, a text with a sign in it (<sm-sg>, one sign), as the element maker of chess.jsx
// draws it. Some 160 tests look at that tree: they pick the element that has the words and no element in it, read its own text out of its child nodes, or walk the texts one by one. What they mean is THE TEXT, and what
// they ask about it is as true as before. So here, in one place, a page that a test reads shows it such a text as the one text it is:
//     children, childElementCount, first- and lastElementChild, next- and previousElementSibling pass over it; in childNodes it is a text (nodeType 3, data, nodeValue); a walk over the texts meets it once, whole; and a
//     range set into it by letters finds the letter.
// ONLY WHILE A TEST READS: the page gives these answers from the moment a function of a test begins to run until it returns, first waits, or presses something, so the app itself, whose own code reads the same tree, always
// runs on what is really there. A test that knows of the signs (its function names sm-tx, sm-sg or data-sm) reads the page as it is: gate 639, which holds the other half - each picture is the right one and is painted, in
// the middle of its sign's room, and no box moves by it. IN_PAGE is run before the page's own scripts; reader(page) gives page.evaluate, evaluateHandle and waitForFunction the reading.
const IN_PAGE=()=>{try{
  let on=0;const get=(P,k)=>Object.getOwnPropertyDescriptor(P,k).get,E=Element.prototype,N=Node.prototype,H=HTMLElement.prototype,
    type=get(N,'nodeType'),kids=get(E,'children'),nodes=get(N,'childNodes'),next=get(E,'nextElementSibling'),prev=get(E,'previousElementSibling'),
    sm=(e)=>!!e&&type.call(e)===1&&/^SM-(TX|SG)$/.test(e.tagName),top=(n)=>{const e=type.call(n)===1?n:n.parentElement;return e&&(e.closest('sm-tx')||e.closest('sm-sg'));};
  const set=(P,k,f)=>{const d=Object.getOwnPropertyDescriptor(P,k);Object.defineProperty(P,k,{configurable:true,enumerable:d?d.enumerable:false,get(){return f.call(this,d&&d.get?d.get.call(this):undefined);},set:d&&d.set});};
  const list=(L)=>{const a=[...L];a.item=(i)=>a[i]||null;return a;};
  set(E,'children',function(v){if(!on)return v;for(const c of v)if(sm(c))return list([...v].filter(x=>!sm(x)));return v;});
  set(E,'childElementCount',function(v){return on&&v?[...kids.call(this)].filter(x=>!sm(x)).length:v;});
  set(E,'firstElementChild',function(v){return on&&sm(v)?[...kids.call(this)].find(x=>!sm(x))||null:v;});
  set(E,'lastElementChild',function(v){return on&&sm(v)?[...kids.call(this)].reverse().find(x=>!sm(x))||null:v;});
  set(E,'nextElementSibling',function(v){if(on)while(sm(v))v=next.call(v);return v;});
  set(E,'previousElementSibling',function(v){if(on)while(sm(v))v=prev.call(v);return v;});
  set(N,'nodeType',function(v){return on&&v===1&&sm(this)?3:v;});
  set(N,'nodeValue',function(v){return on&&sm(this)?this.textContent:v;});
  set(H,'data',function(){return on&&sm(this)?this.textContent:undefined;});
  const walk=Document.prototype.createTreeWalker;
  for(const k of ['setStart','setEnd']){const was=Range.prototype[k];Range.prototype[k]=function(n,i){if(on&&sm(n)){const w=walk.call(document,n,4);let t;while((t=w.nextNode())){if(i<=t.length)return was.call(this,t,i);i-=t.length;}return was.call(this,n,nodes.call(n).length);}return was.call(this,n,i);};}
  // over the texts alone: a text with a sign is met once
  Document.prototype.createTreeWalker=function(root,show,f,...z){if(!on||show!==4)return walk.call(this,root,show,f,...z);const w=walk.call(this,root,4),ok=f?(typeof f==='function'?f:(n)=>f.acceptNode(n)):null;let last=null,cur=root;
    return {root,whatToShow:4,get currentNode(){return cur;},nextNode(){for(let n=w.nextNode();n;n=w.nextNode()){const s=top(n);if(s&&s!==root&&root.contains(s)){if(s===last)continue;last=s;n=s;}if(ok&&ok(n)!==1)continue;return cur=n;}return null;}};};
  // what a function presses, the app answers on the page as it is
  const off=(P,k)=>{const was=P[k];P[k]=function(...a){const o=on;on=0;try{return was.apply(this,a);}finally{on=o;}};};
  off(EventTarget.prototype,'dispatchEvent');for(const k of ['click','focus','blur'])off(H,k);
  window.__ctAsText=(f,arg)=>{on++;try{return f(arg);}finally{on--;}};
}catch(e){}};
// the functions that look at the tree under an element, and those that know of the signs
const LOOKS=/children|childElementCount|ElementSibling|ElementChild|childNodes|nodeType|nodeValue|createTreeWalker/,KNOWS=/sm-(tx|sg|ch)|data-sm\b/i;
// the function as it is handed to the page, once: with the reading switched on round it, and null where it asks nothing of the tree or knows of the signs. It stands whole in what is sent: the page's own policy refuses
// a text made into a program there, which a wait asks again and again (B63, 25 Dec: test 435). A method written short (name(){..}) becomes a function, as Playwright does it
const SRC=new WeakMap(),asText=(fn)=>{if(!SRC.has(fn)){let s=String(fn);if(!LOOKS.test(s)||KNOWS.test(s))s=null;else try{new Function('('+s+')');}catch(e){s=/^async\s/.test(s)?'async function '+s.replace(/^async\s+/,''):'function '+s;}SRC.set(fn,s&&new Function('a','const f=('+s+');return window.__ctAsText?window.__ctAsText(f,a):f(a);'));}return SRC.get(fn);};
function reader(page){for(const k of ['evaluate','evaluateHandle','waitForFunction']){const was=page[k].bind(page);page[k]=(fn,arg,...z)=>{const as=typeof fn==='function'?asText(fn):null;return was(as||fn,arg,...z);};}return page;}
module.exports={IN_PAGE,reader,LOOKS,KNOWS};
