// section 2 of claude/agents/qa47-cards-557.md, written from the app's own cards
const fs=require('fs'),vm=require('vm');const W='/home/user/chess-trainer/.claude/worktrees/agent-aaa2cce4f4b197c60/';
const src=fs.readFileSync(W+'chess.jsx','utf8');const a=src.indexOf('const GAL_CARDS=['),b=src.indexOf('\n];',a);const box={GAL_OPERA:'',GAL_LONG:'',GAL_RUY:'',galTall:()=>true,galPad:()=>false};vm.createContext(box);vm.runInContext(src.slice(a,b+3).replace('const GAL_CARDS','var GAL_CARDS'),box);
const say=(s)=>typeof s.l==='function'?s.l():s.l;let o='';let T={};try{T=JSON.parse(fs.readFileSync(process.argv[2]||'','utf8'));}catch(e){}
for(const [g,t] of [['up','iPhone upright'],['sw','iPhone sideways'],['pd','iPad upright, played first there'],['wd','iPad sideways and the computer, played first there']]){const C=box.GAL_CARDS.filter(c=>c.g===g);o+='\n### '+t+' ('+C.length+(C.length===1?' card, ':' cards, ')+C.reduce((x,c)=>x+c.steps.length,0)+' steps)\n\n| card | steps, in the words on the bar | jobs |\n|---|---|---|\n';
  for(const c of C)o+='| '+c.id+' '+c.c+' | '+c.steps.map((s,i)=>(i+1)+'. '+say(s).replace(/\|/g,'/')).join(' ')+' | '+c.jobs.split(',').join(' ')+' |\n';}
process.stdout.write(o);
