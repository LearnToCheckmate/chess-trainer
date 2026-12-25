'use strict';
// gates/drive/tour.js - MADE-UP TOURNAMENTS, for the tests that look at the Tournaments page and not at a tournament (those are gate 634's). [PL19, batch 18 B56]
//
// The page asks window.CTCloud four things: tourHas (are the new rules there), tourList, tourWatch (one record) and tourGame (his game of the round). put() answers them on whatever stands at window.CTCloud,
// the page's own bridge or a stand-in, with five records in the form index.html's _tourOf hands on:
//   t1 'Friday blitz'     waits, HE is its host, 2 of 8 players          t2 'Sunday rapid'    waits, somebody else's, he is not in it: Join
//   t3 'Office league'    runs, round 2 of 3, his game is not opened     t4 'Thursday three'  over
//   const T=require('../drive/tour');await b.page.evaluate(T.put,{uid:'u-gate-pro',name:'Gate'});      or  T.put as an init script's body, after the stand-in
// open(b, name): from the Tournaments page to that record's own page, by its row.
const put=(me)=>{const C=window.CTCloud,now=Date.now(),P=(uid,name)=>({uid,name,photo:''}),I=P(me.uid,me.name||'Gate'),rec=(o)=>Object.assign({v:2,tc:{kind:'live',label:'5 min',init:300,inc:0},status:'open',round:0,roundAt:0,createdAt:now-60000,endedAt:0,res:{},out:{}},o,{ids:o.players.map(p=>p.uid)});
  const T=window.__tours={t1:rec({id:'t1',name:'Friday blitz',host:me.uid,players:[I,P('u2','Rosa')]}),t2:rec({id:'t2',name:'Sunday rapid',host:'u3',players:[P('u3','Pip'),P('u2','Rosa')]}),
    t3:rec({id:'t3',name:'Office league',host:'u3',players:[P('u3','Pip'),I,P('u2','Rosa'),P('u4','Lee')],status:'live',round:2,roundAt:now-20000,res:{'03':'1-0','12':'1/2-1/2'}}),t4:rec({id:'t4',name:'Thursday three',host:'u2',players:[P('u2','Rosa'),I,P('u4','Lee')],status:'over',round:3,endedAt:now-9e6,res:{'12':'1-0','01':'0-1','20':'1/2-1/2'}})};
  const later=(f)=>{setTimeout(()=>{try{f();}catch(e){}},0);return ()=>{};};
  C.tourHas=async()=>true;C.tourList=(cb)=>later(()=>cb({open:[T.t2],mine:[T.t3,T.t1,T.t4]}));C.tourWatch=(id,cb)=>later(()=>cb(T[id]||null));C.tourGame=(id,cb)=>later(()=>cb(null));};
const open=async(b,name)=>{await b.page.evaluate((n)=>{const e=[...document.querySelectorAll('[data-ct="tour-item"]')].find(x=>(x.innerText||'').trim().indexOf(n)===0);if(!e)throw new Error('no tournament named '+n);e.scrollIntoView({block:'center'});e.click();},name);await b.settle(500);};
module.exports={put,open};
