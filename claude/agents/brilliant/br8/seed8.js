'use strict';
// BR8 seed8.js - his 42 reviewed games as the app would hold them on his phone: the games list, and each game's Quick review in ct_evalcache
// (BR11's numbers: evW, ev2W, bU, aU and the engine's lines pvU, the five things a review stores), so a review opens from its cache and the marker
// runs on exactly the numbers missed.js reads. Nothing is searched. Used by inapp.js and shots.js.
const B=require('./lib8.js');
const ckey=(sans)=>{let h=5381;const s=sans.join(' ')+'|sf18c';for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))>>>0;return 'g'+h.toString(36)+'-'+sans.length;};   // chess.jsx evalCacheKeyOf (a missing key would show at once: the review would search, engine.path is read below)
const wrOf=(g)=>g.result==='1-0'?(g.uc==='w'?'win':'resigned'):g.result==='0-1'?(g.uc==='b'?'win':'resigned'):'agreed';
const NN=(g,s)=>g.opp?s.split(g.opp).join('Opponent'):s;   // no opponent's name on a picture or in a store: they read Opponent
function rowsOf(games){return games.map((g,k)=>({src:'cc',acct:'kunal2023',pgn:NN(g,g.pgn),white:NN(g,g.white),black:NN(g,g.black),wr:wrOf(g),tc:g.tc||'blitz',date:1797000000000-k*86400000}));}   // one day apart, newest first: row k is game k
function store(games,extra){const cache={};for(const g of games)cache[ckey(g.sans)]={evW:g.evW,ev2W:g.ev2W,bU:g.bU,aU:g.aU,pvU:g.pv,thU:{},at:1797000000000};
  return Object.assign({ct_ccuser:'kunal2023',ct_acctask_swept:'1',ct_accts:['cc:kunal2023'],ct_acctgames:{'cc:kunal2023':rowsOf(games)},ct_pool:'3',ct_evalcache:cache,ct_mybrilliancies:[],ct_bril_reset_v1:'1'},extra||{});}
module.exports={ckey,store,rowsOf};
