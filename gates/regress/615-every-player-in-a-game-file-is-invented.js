'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: no engine, no browser and no bundle is used here; ct_pool plays no part. It reads the repository's own text files.
// gates/regress/615-every-player-in-a-game-file-is-invented.js - NOBODY HE PLAYED AGAINST IS NAMED IN THE REPOSITORY. TC-QA52a..g, US-R432.
//
// WHY [#557 batch 18 B19, QA52; jobs/names-of-other-players-leave-the-repository-2026-12-24; Kunal's answer A to question 315, 24 Dec 2026]: since September the repository held his games
// with the account names of the people he played. They are invented names now, the same one in every file. This test keeps it so: a game that comes in with another name in its header is refused.
// THE RULE: gates/fixtures/invented-names.txt lists every name a game's header may hold (made up for his games, his own accounts, the tests' own players, the bots, the players of famous games).
//   A name that is not on it is reported by file, line and length, NEVER written out: this test's own log is kept in the repository too.
// INPUT SPACE: every text file git knows or would add, found with `git grep` (the logs of old runs, the built app.js and this test's own breaks are left out): the White and Black lines of a game's header, also inside a JSON
//   string; the white, black and opponent fields of a JSON file, also a link to a player's page; a "white" with a "black" beside it in a test's row. A place whose name is put in by code ('+nm+') holds
//   no name and is counted apart. NEVER VISITS: a name in running text or in a picture; the tracker; a paper added by a records commit, which the fast tier lets by (the next full run reads it).
//  (a) DENOMINATOR the list is read: 200 names or more, each once; and git finds 200 headers or more in 40 files or more; (b) (must not) no header holds a name that is not on the list;
//  (c) (must not) nor does a field or a test's row; (d) his own games: in each of his 40, and in the 32 with chess.com's counts, one side is his account and the other a name from the list's first part;
//  (e) CONTROL a game file made here with a name nobody listed is refused, as a file, inside a JSON string, as a field, as a link, in a test's row and with a letter written as a \u sign, each found; (f) CONTROL the same files with listed
//  names pass, in capitals too; (g) CONTROL a name put in by code is no name, and a list that is short by one name refuses the games that hold it.
// CONTROLS: gates/pairs/jobs/names-of-other-players-leave-the-repository-2026-12-24.json (three breaks).
// CONTROL-RECORD: eddaa29f 2026-12-24 total=7 red=3 scope=full how=#557 QA49 (batch 18, B17), in Node, no browser: gates/pairs/jobs/names-of-other-players-leave-the-repository-2026-12-24.json, break a-new-game-names-its-player: one of his games comes in with the other player's account in its header - red: TC-QA52b, TC-QA52d, TC-QA52g; the files as they stand 7 of 7
// CONTROL-RECORD: eddaa29f 2026-12-24 total=7 red=1 scope=full how=#557 QA49 (batch 18, B17), in Node, no browser: gates/pairs/jobs/names-of-other-players-leave-the-repository-2026-12-24.json, break a-saved-table-names-one: a name comes back in a field of a JSON file - red: TC-QA52c; the files as they stand 7 of 7
// CONTROL-RECORD: eddaa29f 2026-12-24 total=7 red=4 scope=full how=#557 QA49 (batch 18, B17), in Node, no browser: gates/pairs/jobs/names-of-other-players-leave-the-repository-2026-12-24.json, break a-name-leaves-the-list: a name is used that stands on no list - red: TC-QA52b, TC-QA52c, TC-QA52d, TC-QA52g; the files as they stand 7 of 7
const fs=require('fs'),path=require('path'),os=require('os'),cp=require('child_process');const L=require('../lib');
const ROOT=path.join(__dirname,'..','..'),LIST='gates/fixtures/invented-names.txt',TC='TC-QA52';
// the three shapes, as git grep reads them (a quote may be escaped once or more: a game inside a JSON string), and how a name is taken out of each
const Q='\\\\{0,3}"',N='([^"\\\\]|\\\\+u[0-9a-fA-F]{4})',V=N+'{1,60}';
const KINDS=[{kind:'header',re:'\\[(White|Black) '+Q+N+'*'+Q+'\\]',in:['.']},{kind:'field',re:Q+'(white|black|White|Black|opp|opponent)'+Q+' ?: ?'+Q+V+Q,in:['*.json','*.jsonl']},
  {kind:'row',re:"white: ?['\"`][^'\"`]{1,60}['\"`], ?black: ?['\"`][^'\"`]{1,60}['\"`]",in:['*.js','*.jsx']}];
const taken=(kind,m)=>kind==='header'?[/"((?:[^"\\]|\\+u[0-9a-fA-F]{4})*)/.exec(m)[1]]:kind==='field'?[/: ?\\*"((?:[^"\\]|\\+u[0-9a-fA-F]{4})*)/.exec(m)[1]]:[...m.matchAll(/(?:white|black): ?['"`]([^'"`]*)/g)].map(x=>x[1]);
const plain=(n)=>n.replace(/\\+u([0-9a-fA-F]{4})/g,(m,h)=>String.fromCharCode(parseInt(h,16))).replace(/^https?:\/\/[^\s]*\/(?:player|member)\/([^\s\/]+)$/,'$1'),literal=(n)=>/^[\p{L}\p{N}][\p{L}\p{N} ._()\/-]*$/u.test(n),key=(n)=>n.trim().toLowerCase();
function readList(text){const parts=[];for(const l of text.split('\n')){const t=l.trim();if(/^##/.test(t))parts.push({head:t.replace(/^#+\s*/,''),names:[]});else if(t&&t[0]!=='#'&&parts.length)parts[parts.length-1].names.push(key(t));}
  const of=(re)=>new Set((parts.find(p=>re.test(p.head))||{names:[]}).names),all=parts.flatMap(p=>p.names);return {all,set:new Set(all),mine:of(/^made up for the games he played/),his:of(/^his own accounts/)};}
// every place in the repository (or in a folder made here) where a player is named: {kind,name,at}
function places(dir,made){const out=[];for(const k of KINDS){const r=cp.spawnSync('git',['grep',...(made?['--no-index']:['--untracked']),'-noIE',k.re,'--',...k.in,...(made?[]:[':!claude/agents/gatelogs',':!app.js',':!gates/pairs/breaks/615-*'])],{cwd:dir,maxBuffer:1<<28,encoding:'utf8'});
    if(r.status!==0&&r.status!==1)throw new Error('git grep did not run: '+String(r.stderr||r.error).slice(0,200));
    for(const l of r.stdout.split('\n')){const m=/^([^:]+):(\d+):(.*)$/.exec(l);if(m)for(const n of taken(k.kind,m[3]))out.push({kind:k.kind,name:plain(n),at:m[1]+':'+m[2],file:m[1]});}}
  return out;}
function ask(ps,list){const r={header:0,field:0,row:0,code:0,files:new Set(),bad:[]};for(const p of ps){if(!literal(p.name)){r.code++;continue;}r[p.kind]++;r.files.add(p.file);if(!list.set.has(key(p.name)))r.bad.push({kind:p.kind,at:p.at,file:p.file,letters:p.name.length});}return r;}
const say=(b)=>b.length+(b.length?': '+[...new Set(b.map(x=>x.at+' (a name of '+x.letters+' letters)'))].slice(0,8).join(', '):'');
L.run(async()=>{
  const list=readList(fs.readFileSync(path.join(ROOT,LIST),'utf8')),R=ask(places(ROOT),list),twice=list.all.length-list.set.size;
  L.say(list.all.length>=200&&!twice&&list.mine.size>=140&&R.header>=200&&R.files.size>=40,TC+'a DENOMINATOR '+LIST+' has '+list.all.length+' names, '+list.mine.size+' of them made up for his games, '+twice+' twice; '+R.files.size+' files hold '+R.header+' headers, '+R.field+' fields and '+R.row+' names in rows ('+R.code+' more are put in by code)');
  const h=R.bad.filter(b=>b.kind==='header'),p=R.bad.filter(b=>b.kind!=='header');
  L.say(R.header>0&&!h.length,TC+'b (must not) a game\'s header holds a name that is not on the list ('+say(h)+'). A new game: give the other player an invented name and write it in '+LIST);
  L.say(R.field>0&&R.row>0&&!p.length,TC+'c (must not) a field or a test\'s row holds one ('+say(p)+')');
  // ── HIS OWN GAMES ──
  const sides=(s)=>{const n=[...s.matchAll(/^\[(?:White|Black) "([^"]*)"\]/gm)].map(m=>key(m[1])),g=[];for(let i=0;i+1<n.length;i+=2)g.push([n[i],n[i+1]]);return g;},own=(g)=>g.filter(([a,b])=>(list.his.has(a)&&list.mine.has(b))||(list.his.has(b)&&list.mine.has(a))).length;
  const forty=sides(fs.readFileSync(path.join(ROOT,'gates/fixtures/kunal/kunal-40.pgn'),'utf8')),panels=JSON.parse(fs.readFileSync(path.join(ROOT,'gates/fixtures/chesscom-panels.json'),'utf8')).rows.filter(r=>r.pgn).map(r=>sides(r.pgn)[0]);
  L.say(forty.length===40&&own(forty)===40&&panels.length>=30&&own(panels)===panels.length,TC+'d his own games: '+own(forty)+' of '+forty.length+' in kunal-40.pgn and '+own(panels)+' of '+panels.length+' with chess.com\'s counts have his account on one side and an invented name on the other');
  // ── CONTROLS ── files made here; the names are put together so that this file holds no header of its own
  const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'g615-'));try{
    const W='['+'White "',B='['+'Black "',good=[...list.mine][0],his=[...list.his][0],odd='nobody'+'_listed_9';
    const make=(d,n)=>{const g=W+n+'"]\n'+B+his+'"]\n\n1. e4 e5 1-0\n',w=(f,s)=>fs.writeFileSync(path.join(tmp,d,f),s);fs.mkdirSync(path.join(tmp,d));
      w('a.pgn',g);w('b.json',JSON.stringify({pgn:g}));w('c.json',JSON.stringify({deep:JSON.stringify({pgn:g})}));w('d.json','{"white":"'+n+'",\n"black":"'+his+'"}');w('e.json','{"black":"https://api.chess.com/pub/player/'+n+'"}');w('f.js','const r={'+"white:'"+n+"',black:'"+his+"'};");w('g.json','{"white":"'+[...n].map((c,i)=>i===1?'\\u'+c.charCodeAt(0).toString(16).padStart(4,'0'):c).join('')+'"}');return ask(places(path.join(tmp,d),true),list);};
    const bad=make('bad',odd),ok=make('ok',good.toUpperCase());
    L.say(bad.bad.length===7&&new Set(bad.bad.map(b=>b.file)).size===7&&bad.bad.every(b=>b.letters===odd.length)&&!say(bad.bad).includes(odd),TC+'e CONTROL a new game with a name nobody listed is refused as a file, inside a JSON string, inside a string in a string, as a field, as a link, in a test\'s row and with a letter written as a \\u sign ('+say(bad.bad)+'), and the name itself is not written out');
    L.say(ok.header===6&&ok.field===4&&ok.row===2&&!ok.bad.length,TC+'f CONTROL the same seven files with listed names pass, in capitals too ('+ok.header+' headers, '+ok.field+' fields and '+ok.row+' names in rows read, '+ok.bad.length+' refused)');
    fs.mkdirSync(path.join(tmp,'c'));fs.writeFileSync(path.join(tmp,'c/a.js'),'const g='+"'"+W+"'+nm+'"+'"]\\n'+B+"'+(w?me:o)+'"+'"]'+"';");const code=ask(places(path.join(tmp,'c'),true),list),first=forty.map(([a,b])=>list.mine.has(a)?a:b)[0],less=Object.assign({},list,{set:new Set([...list.set].filter(n=>n!==first))});
    const cut=ask(places(ROOT).filter(x=>x.file==='gates/fixtures/kunal/kunal-40.pgn'),less),many=forty.filter(([a,b])=>a===first||b===first).length;
    L.say(code.code===2&&code.header===0&&!code.bad.length&&many>=1&&cut.bad.length===many,TC+'g CONTROL a name put in by code is no name ('+code.code+' counted apart), and with one name taken off the list the '+many+' of his 40 that hold it '+(many===1?'is':'are')+' refused ('+cut.bad.length+')');
  }finally{fs.rmSync(tmp,{recursive:true,force:true});}
},'615-every-player-in-a-game-file-is-invented');
