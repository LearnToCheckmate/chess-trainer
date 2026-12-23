// what a walk found: node wb6-show.js <folder> [re on a screen]
const fs=require('fs'),path=require('path');const [,,dir,r]=process.argv;const re=r?new RegExp(r):null;const A=require('/home/user/chess-trainer/.claude/worktrees/agent-a049d9ea570b99802/gates/drive/android');
for(const f of fs.readdirSync(dir).filter(x=>/\.json$/.test(x))){const j=JSON.parse(fs.readFileSync(path.join(dir,f),'utf8'));if(re&&!re.test(j.k))continue;const s=A.SCREENS.find(x=>x.k===j.k);console.log('== '+j.k+(j.errs&&j.errs.length?' ERRS '+JSON.stringify(j.errs):''));
  for(const n in j.cells){const c=j.cells[n],p=A.PAGES.find(q=>q.n===n)||{n,w:c.vw,h:c.vh,upright:c.vh>c.vw};const g=A.judge(s,p,c);const o=[];for(const k of ['board','cut','under','small'])if(g[k].length)o.push(k+': '+g[k].slice(0,6).map(x=>x.slice(0,150)).join(' ; ')+(g[k].length>6?' +'+(g[k].length-6):''));
    console.log('  '+n+(c.board?' board '+c.board.w+'@'+c.board.x+','+c.board.y:'')+(o.length?'\n      '+o.join('\n      '):'  ok'));}}
