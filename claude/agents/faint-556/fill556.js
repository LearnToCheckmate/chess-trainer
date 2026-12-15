// fill556.js AFTER_IN AFTER_OUT : writes the readings rows556.js took (rows-556.jsonl, 4 Dec 15 2026, bundle 292011995a53, kunal761) into the NOT FOUND rows of after-556.tsv.
// Each entry names the task that measured it; a row is filled from that task's matching item (the lowest 'min', as match556.js does), or marked NOT DRAWN with the reason.
const fs=require('fs');const d=__dirname;
const R=fs.readFileSync(d+'/rows-556.jsonl','utf8').split('\n').filter(Boolean).map(JSON.parse);
const get=(skin,mod,state,pro,tgt,pick)=>{const r=R.find(x=>x.ok&&x.task.skin===skin&&x.task.mod===mod&&x.task.state===state&&(pro===undefined?x.task.pro===undefined:x.task.pro===pro)&&!x.task.tap&&x.res[tgt]);if(!r)return null;const its=r.res[tgt].items.filter(pick||(()=>true));its.sort((a,b)=>a.min-b.min);return its[0]?{it:its[0],st:mod+'.'+state}:null;};
const SK={Classic:'1',Playful:'0'};
const RULES={ // text -> skin name -> reader or a NOT DRAWN reason
 'Hint':{any:'NOT DRAWN: no DOM text node containing Hint or hint in play.pp-1 (the control is the icon button named Hint since batch 13, so there is no text to read)'},
 'by checkmate':{any:s=>get(SK[s],'review','moves-last',undefined,'~heckmate',i=>/Checkmate/.test(i.t)),note:'the text is now "Checkmate. White wins, 1-0" (the row\'s old string no longer exists)'},
 'Student':{any:s=>get(SK[s],'puzzles','roadmap',undefined,'Student'),note:'below the fold (top 790), scrolled to the centre; ancestor opacity 0.6 (a possible fade caught at 500 ms: a lower bound)'},
 'G':{Classic:null,Playful:'NOT DRAWN: Playful is the Pro stand-in, signed in, so the signed-out Sign in sheet that draws the Google G is never shown; the signed-in Account sheet draws no G (rows556 task home.home + Account tap: only Gate Pro and Gambits contain a G)'},
 'pairs you with anyone else searching':{Classic:()=>get('1','play','online-continue',true,'~searching'),Playful:()=>get('0','play','online-continue',undefined,'~searching'),note:'Classic read signed in (the Pro stand-in with ct_skin 1): signed out the lobby shows the sign-in card, where this line is not drawn'},
 'Sync your Elo, theme & lesson settings across all your devic':{Classic:null,Playful:'NOT DRAWN: Playful is signed in, and this line is the signed-out sync prompt (0 DOM hits in menu.menu-discover)'},
 'FUNDAMENTALS':{any:s=>get(SK[s],'review','summary-scrolled',undefined,'FUNDAMENTALS'),note:'off screen at arrival (top -24.6), scrolled to the centre'},
 'Rd8# !':{any:s=>get(SK[s],'review','moves-last',undefined,'~#',i=>/d8#/.test(i.t)),note:'the text node is now "d8#" (the R is a piece figure and the ! a separate mark); read as that node'},
};
const L=fs.readFileSync(process.argv[2],'utf8').split('\n').filter(Boolean).map(l=>l.split('\t'));const out=[L[0].join('\t')];let filled=0,nd=0;
for(const r of L.slice(1)){
 if(!/NOT FOUND/.test(r[5])){out.push(r.join('\t'));continue;}
 const rule=RULES[r[1]];const sk=r[3];let v=rule&&(rule[sk]!==undefined?rule[sk]:rule.any);if(typeof v==='function')v=v(sk);
 if(!v){out.push(r.join('\t'));continue;}   // Classic G and Classic Sync were found by the sweep, so they never reach here
 if(typeof v==='string'){r[5]='NOT FOUND ('+v+')';nd++;out.push(r.join('\t'));continue;}
 const i=v.it;r[4]=v.st;r[5]='found by rows556 ('+rule.note+')';r[6]=i.flat;r[7]=i.min;r[9]=i.fg+(i.op<1?' op'+i.op:'');r[10]=i.bg;r[11]=i.fs;r[12]=i.min>=parseFloat(r[8])?'yes':'NO';filled++;out.push(r.join('\t'));}
fs.writeFileSync(process.argv[3],out.join('\n')+'\n');console.log('filled',filled,'not drawn',nd,'still NOT FOUND',out.filter(l=>/NOT FOUND/.test(l.split('\t')[5])).length-nd);
