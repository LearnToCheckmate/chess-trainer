// every step's words against gate 468's SAY and WANT, read from the app's own source (Node, no browser)
const fs=require('fs'),vm=require('vm');const W='/home/user/chess-trainer/.claude/worktrees/agent-aaa2cce4f4b197c60/';
const src=fs.readFileSync(W+'chess.jsx','utf8');const a=src.indexOf('const GAL_CARDS=['),b=src.indexOf('\n];',a);const it=src.indexOf('const GAL_HANDS=['),ib=src.indexOf("}];",it);
const box={galSay:(s,x)=>typeof s.l==='function'?s.l(x):s.l,GAL_OPERA:'',GAL_LONG:'',GAL_RUY:'',galTall:()=>true,galPad:()=>false,console};vm.createContext(box);
vm.runInContext(src.slice(a,b+3).replace('const GAL_CARDS','var GAL_CARDS'),box);vm.runInContext(src.slice(it,ib+3).replace('const GAL_HANDS','var GAL_HANDS'),box);
const g=fs.readFileSync(W+'gates/regress/468-gallery-cards-play-on-an-example-copy.js','utf8');const i=g.indexOf('const ct=('),j=g.indexOf('/* his phone: every kind');vm.runInContext(g.slice(i,j).replace(/^const (\w+)=/gm,'var $1=').replace('const btn=','var btn=').replace('const board=','var board=').replace('const NOINTRO=','var NOINTRO='),box);
let n=0,sec=0;const by={};for(const c of box.GAL_CARDS){c.steps.forEach((s,k)=>{n++;const id=c.id+'-'+(k+1),say=box.galSay(s,'4.2');by[c.g]=(by[c.g]||0)+(s.t||5000)+1500;
  if(!box.SAY[id])console.log('NO SAY',id);else if(!box.SAY[id].test(say))console.log('MISMATCH',id,String(box.SAY[id]),'|',say);if(!box.WANT[id])console.log('NO WANT',id);if(say.length>125)console.log('long',id,say.length,say);if(/\u2014/.test(say))console.log('dash',id);});}
for(const k of Object.keys(box.WANT)){const c=box.GAL_CARDS.find(c=>k.startsWith(c.id+'-'));if(!c||+k.slice(4)>c.steps.length)console.log('GONE',k);}
for(const k of Object.keys(box.SAY)){if(!box.WANT[k])console.log('SAY only',k);}
const jobs=new Set(box.GAL_CARDS.flatMap(c=>c.jobs.split(','))),hands=new Set(box.GAL_HANDS.flatMap(h=>h.looks.split(',')));console.log('owed without a place:',box.OWED.filter(j=>!jobs.has(j)&&!hands.has(j)).join(' ')||'none');console.log('in a card, not owed:',[...jobs].filter(j=>!box.OWED.includes(j)).join(' ')||'none');
console.log(box.GAL_CARDS.map((c,i)=>(i+1)+' '+c.id).join('|'));console.log(n,'steps;',Object.keys(by).map(k=>k+' '+(by[k]/60000).toFixed(1)+' min, '+box.GAL_CARDS.filter(c=>c.g===k).length+' cards, '+box.GAL_CARDS.filter(c=>c.g===k).reduce((a,c)=>a+c.steps.length,0)+' steps').join('; '));
for(const h of box.GAL_HANDS)if(h.c.length<60||h.c.length>260)console.log('hands caption',h.id,h.c.length);
{const t=fs.readFileSync(W+'gates/regress/377-gallery-two-record-buttons.js','utf8');const i=t.indexOf('const OWED={up:'),j=t.indexOf('/* every #556 card, flushed');const b2={};vm.createContext(b2);vm.runInContext(t.slice(i,j).replace('const OWED','var OWED'),b2);
 for(const g of ['up','sw','pd','wd']){const have=new Set(box.GAL_CARDS.filter(c=>c.g===g).flatMap(c=>c.jobs.split(',')));console.log('377',g,'missing:',b2.OWED[g].filter(x=>!have.has(x)).join(' ')||'none','| in the wrong group:',[...have].filter(x=>!b2.OWED[g].includes(x)).join(' ')||'none');}
 const all=new Set(Object.values(b2.OWED).flat());console.log('in 468, not in 377:',box.OWED.filter(x=>!all.has(x)).join(' ')||'none');}
