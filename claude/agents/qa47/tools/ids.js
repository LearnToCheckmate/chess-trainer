// ids.js : every step of the set with its id and its words, from the app's own cards
const fs=require('fs'),vm=require('vm');const W='/home/user/chess-trainer/.claude/worktrees/agent-aaa2cce4f4b197c60/';
const src=fs.readFileSync(W+'chess.jsx','utf8');const a=src.indexOf('const GAL_CARDS=['),b=src.indexOf('\n];',a);const box={GAL_OPERA:'',GAL_LONG:'',GAL_RUY:'',galTall:()=>true,galPad:()=>false};vm.createContext(box);vm.runInContext(src.slice(a,b+3).replace('const GAL_CARDS','var GAL_CARDS'),box);
for(const c of box.GAL_CARDS){console.log('['+c.g+'] '+c.id+' ('+c.jobs+') '+c.c);c.steps.forEach((s,i)=>console.log('   '+c.id+'-'+(i+1)+' '+(typeof s.l==='function'?s.l():s.l)));}
