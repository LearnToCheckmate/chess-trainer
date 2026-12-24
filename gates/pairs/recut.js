#!/usr/bin/env node
'use strict';
// gates/pairs/recut.js - RE-CUTS A STALE BREAK WITH THE SAME MUTATION. A break is a patch on the app; a later merge that moves or edits a line
// beside it makes the patch stop applying, so its job reads ERROR instead of being graded (jobs/pairs-break-patches-go-stale-as-later-merges-move-
// their-context-2026-11-24, QA18: 100 to 124 stale breaks a batch). This finds where the mutated text stands now, makes the same change there and
// writes the patch again. It never invents a change: what a break takes out and puts in is copied from the old patch, piece by piece, and every
// piece must be found in exactly one place, or the break is left alone and named for a person.
//
//   node gates/pairs/recut.js                   every break of every job in gates/pairs/jobs/: which are stale and how each would be re-cut (writes nothing)
//   node gates/pairs/recut.js --write           the same, and writes the re-cut patches
//   node gates/pairs/recut.js --only a,b        only the breaks whose file name contains one of these
//   node gates/pairs/recut.js --selftest        its own test on a scratch repository (about 3 seconds)
//
// HOW EACH PIECE IS FOUND, in this order; the report says which:
//   line      the lines the break removes stand in the file as they were, once (or once beside the same neighbours)
//   words     the line has been edited since: the break's change inside the line is found by the words on both sides of it, in one place only
//             (every change of one line in the SAME line of the file as it stood, or the break is left for a person: one line's change is never written into two)
//             and that line must be the old line's own successor: it holds more of the old line's words than any other line does (a line split in two leaves the break for a person)
//   between   a break that only adds lines: the line before and the line after it still stand together, or one of them stands once
// Anything else reads BY HAND. `words` changes the text the patch removes (the line is new), never the change itself; read those before you trust them.
// AFTER IT: node gates/pairs/run-pairs.js --apply-check must read OK, and each re-cut break is graded again by its job's own run.
// Exit 0: nothing stale is left (with --write) or nothing was stale. Exit 1: breaks are left for a person. Exit 2: could not run.
const fs=require('fs'),path=require('path'),cp=require('child_process'),os=require('os');
const sh=(a,cwd,input)=>cp.spawnSync('git',a,{cwd,encoding:'utf8',maxBuffer:256*1024*1024,input});

// ---- reading a patch
function parse(text){
  const L=text.split('\n');const files=[];let pre=[],f=null,h=null,i=0;
  for(;i<L.length;i++){const l=L[i];
    if(/^diff --git /.test(l)){h=null;f=null;continue;}
    if(/^--- /.test(l)&&/^\+\+\+ /.test(L[i+1]||'')){const a=l.slice(4).split('\t')[0],b=L[i+1].slice(4).split('\t')[0];
      f={a,b,path:b.replace(/^b\//,''),hunks:[]};files.push(f);h=null;i++;continue;}
    const m=/^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@/.exec(l);
    if(m&&f){h={at:+m[1],left:m[2]===undefined?1:+m[2],right:m[4]===undefined?1:+m[4],lines:[]};f.hunks.push(h);continue;}
    if(h&&(h.left>0||h.right>0)){const t=l[0]===undefined?' ':l[0];
      if(t==='\\')continue;
      if(t===' '||l===''){h.lines.push([' ',l.slice(1)]);h.left--;h.right--;}
      else if(t==='-'){h.lines.push(['-',l.slice(1)]);h.left--;}
      else if(t==='+'){h.lines.push(['+',l.slice(1)]);h.right--;}
      else return {bad:'line '+(i+1)+' is no patch line'};
      continue;}
    if(!f)pre.push(l);
  }
  return {pre:pre.filter(l=>!/^(index |old mode|new mode|similarity)/.test(l)).join('\n').replace(/\n+$/,''),files};
}
// a hunk as its separate changes: lines out, lines in, and the unchanged lines on both sides
function groups(h){
  const G=[];let k=0;const X=h.lines;
  while(k<X.length){if(X[k][0]===' '){k++;continue;}
    const s=k;const out=[],inn=[];while(k<X.length&&X[k][0]!==' '){(X[k][0]==='-'?out:inn).push(X[k][1]);k++;}
    const before=[],after=[];for(let q=s-1;q>=0&&X[q][0]===' ';q--)before.unshift(X[q][1]);for(let q=k;q<X.length&&X[q][0]===' ';q++)after.push(X[q][1]);
    G.push({out,inn,before,after});}
  return G;
}
// the changes inside a line, word by word: [{before, old, now, after}] with the old line's text around each
function words(r,a){
  const T=s=>s.match(/[A-Za-z0-9_$]+|\s+|[^A-Za-z0-9_$\s]/g)||[];const R=T(r),A=T(a);
  let p=0;while(p<R.length&&p<A.length&&R[p]===A[p])p++;let q=0;while(q<R.length-p&&q<A.length-p&&R[R.length-1-q]===A[A.length-1-q])q++;
  const x=R.slice(p,R.length-q),y=A.slice(p,A.length-q),n=x.length,m=y.length;
  const at=k=>R.slice(0,k).join('').length;
  if(n*m>4e6)return [{i:at(p),old:x.join(''),now:y.join('')}];
  const D=Array.from({length:n+1},()=>new Uint32Array(m+1));
  for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)D[i][j]=x[i]===y[j]?D[i+1][j+1]+1:Math.max(D[i+1][j],D[i][j+1]);
  const E=[];let i=0,j=0,c=null;
  while(i<n||j<m){if(i<n&&j<m&&x[i]===y[j]){c=null;i++;j++;continue;}
    if(!c){c={i:at(p+i),old:'',now:''};E.push(c);}
    if(j>=m||(i<n&&D[i+1][j]>=D[i][j+1]))c.old+=x[i++];else c.now+=y[j++];}
  // changes closer than 12 characters are one change: a lone comma or bracket between them would be looked for on its own
  const M=[];for(const e of E){const l=M[M.length-1];if(l&&e.i-(l.i+l.old.length)<12){const mid=r.slice(l.i+l.old.length,e.i);l.old+=mid+e.old;l.now+=mid+e.now;}else M.push(e);}
  return M;
}
const count=(t,s)=>{let n=0,i=-1;while((i=t.indexOf(s,i+1))>=0){n++;if(n>1)break;}return n;};
// [batch 18 QA49, B9's finding of 24 Dec] IS THE LINE FOUND THE OLD LINE'S OWN SUCCESSOR? A later merge can SPLIT the line a break was cut on: a new statement takes its
// first words and the break's own statement goes on the line under it (LS31 and 453-forgets-the-lesson-to-go-on-with: `const goNext=()=>{if(!L&&!_cont&&` now opens the
// course's test, and the test the break turned stands under it). The break's words on their left side are then found in ONE place, and it is the wrong statement. So the
// line a change was found in must hold more of the old line's words than any other line of the file does, and half of them at the least; otherwise a person cuts it.
const toks=s=>s.match(/[A-Za-z0-9_$]+|[^A-Za-z0-9_$\s]/g)||[];
function successor(r,lines,q){
  const R=toks(r);if(R.length<8)return null;const cnt=new Map();for(const t of R)cnt.set(t,(cnt.get(t)||0)+1);
  const share=(line)=>{const have=new Map(cnt);let n=0;for(const t of toks(line)){const c=have.get(t);if(c){have.set(t,c-1);n++;}}return n/R.length;};
  const mine=share(lines[q]);let best=-1,at=-1;
  for(let y=0;y<lines.length;y++){if(y===q||lines[y].length<r.length*0.3)continue;const v=share(lines[y]);if(v>best){best=v;at=y;}}
  const pc=v=>Math.round(v*100)+' in 100';
  if(best>mine+0.05)return 'the change was found in line '+(q+1)+', which holds '+pc(mine)+' of the words of the line the break was cut on, but line '+(at+1)+' holds '+pc(best)+': the line was split or its statement moved, and a new statement may stand where the words were found';
  if(mine<0.5)return 'the change was found in line '+(q+1)+', which holds only '+pc(mine)+' of the words of the line the break was cut on';
  return null;
}
// one change group put into the file's lines; returns how it was found, or null
function place(cur,g){
  const near=(p,len)=>{let s=0;for(let k=1;k<=g.before.length&&k<=3;k++)if(cur[p-k]===g.before[g.before.length-k])s++;for(let k=0;k<g.after.length&&k<3;k++)if(cur[p+len+k]===g.after[k])s++;return s;};
  const one=c=>{if(c.length===1)return c[0];if(!c.length)return null;const s=c.map(x=>[near(x,g.out.length),x]).sort((a,b)=>b[0]-a[0]);return s[0][0]>s[1][0]?s[0][1]:null;};
  if(g.out.length){
    const hit=[];for(let p=0;p+g.out.length<=cur.length;p++){let k=0;while(k<g.out.length&&cur[p+k]===g.out[k])k++;if(k===g.out.length)hit.push(p);}
    const p=one(hit);if(p!==null){cur.splice(p,g.out.length,...g.inn);return {how:'line',at:p+1};}
    if(hit.length)return {fail:'the removed line stands in '+hit.length+' places with the same neighbours'};
    // the line was edited since: every change inside it, by the words on both sides
    if(g.out.length!==g.inn.length)return {fail:'the removed line is not in the file any more, and the break changes the number of lines'};
    // [batch 18 QA49, 24 Dec] ONE REMOVED LINE IS ONE LINE OF THE FILE. Each change inside it is looked for in the file AS IT STOOD, not as an earlier change of the same
    // line had left it, and all of them must be found in the same line; then they are made there together. Before this each change was looked for on its own in the file as
    // the change before it had left it: the first one took its text out of the right line, so the second one's left side (cut from the old line) was only to be found in a
    // sister line that still carried it, and one line's change was written into two lines - a patch that applies and is no program (413-show-says-only-squares at 9dd1c17a:
    // the drill's Show button and the plain Show button under it carry the same call). Two lines of one break are never put into the same line of the file either.
    const done=[];const save=cur.slice();const taken=new Set();
    const back=(why)=>{for(let q=0;q<save.length;q++)cur[q]=save[q];cur.length=save.length;return {fail:why};};
    for(let k=0;k<g.out.length;k++){if(g.out[k]===g.inn[k])continue;
      const r=g.out[k];const ed=[];
      for(const e of words(r,g.inn[k])){
        let ok=null;
        for(const n of [120,80,60,45,34,26,20,15])if(!ok)for(const [x,y] of [[n,n],[n,0],[0,n]]){
          if((x===0||y===0)&&n<26)continue;
          const b=r.slice(Math.max(0,e.i-x),e.i),a=r.slice(e.i+e.old.length,e.i+e.old.length+y);const s=b+e.old+a;if(s.length<12)continue;
          if(!e.old&&(x===0||y===0))continue;   // an insertion needs both sides
          const at=[];for(let q=0;q<save.length;q++){const c=count(save[q],s);if(c)at.push([q,c]);if(at.length>1)break;}
          if(at.length===1&&at[0][1]===1){ok={q:at[0][0],p:save[at[0][0]].indexOf(s)+b.length,n:e.old.length,t:e.now};break;}
        }
        if(!ok)return back('the change "'+e.old.slice(0,40)+'" to "'+e.now.slice(0,40)+'" is not found in one place');
        ed.push(ok);
      }
      if(!ed.length)continue;
      const qs=[...new Set(ed.map(x=>x.q))];
      if(qs.length>1)return back('the '+ed.length+' changes of one line are found in '+qs.length+' different lines of the file ('+qs.map(q=>q+1).join(', ')+'): one line\'s change is never written into two');
      if(taken.has(qs[0]))return back('two lines of the break are found in the same line of the file ('+(qs[0]+1)+')');
      {const why=successor(r,save,qs[0]);if(why)return back(why);}
      taken.add(qs[0]);ed.sort((x,y)=>y.p-x.p);
      for(let i=0;i+1<ed.length;i++)if(ed[i+1].p+ed[i+1].n>ed[i].p)return back('two changes of one line are found over each other in line '+(qs[0]+1));
      let t=save[qs[0]];for(const x of ed)t=t.slice(0,x.p)+x.t+t.slice(x.p+x.n);cur[qs[0]]=t;done.push(qs[0]+1);
    }
    return {how:'words',at:done[0]};
  }
  const b=g.before[g.before.length-1],a=g.after[0];
  if(b!==undefined&&a!==undefined){const c=[];for(let p=0;p+1<cur.length;p++)if(cur[p]===b&&cur[p+1]===a)c.push(p);if(c.length===1){cur.splice(c[0]+1,0,...g.inn);return {how:'between',at:c[0]+2};}}
  for(const [t,add] of [[b,1],[a,0]]){if(t===undefined||t.trim().length<12)continue;const c=[];for(let p=0;p<cur.length;p++)if(cur[p]===t)c.push(p);if(c.length===1){cur.splice(c[0]+add,0,...g.inn);return {how:'between',at:c[0]+add+1};}}
  return {fail:'the neighbours of the added line are not found in one place'};
}
function recut(tree,file){
  const text=fs.readFileSync(file,'utf8');const P=parse(text);if(P.bad)return {fail:P.bad};if(!P.files.length)return {fail:'no file in the patch'};
  const how=[];const edits=[];
  for(const f of P.files){if(f.a==='/dev/null'||f.b==='/dev/null')return {fail:'it adds or removes a whole file'};
    const full=path.join(tree,f.path);if(!fs.existsSync(full))return {fail:f.path+' is gone'};
    const cur=fs.readFileSync(full,'utf8').split('\n');
    for(const h of f.hunks)for(const g of groups(h)){const r=place(cur,g);if(!r||r.fail)return {fail:(r&&r.fail)||'not found'};how.push(r.how+' '+f.path+':'+r.at);}
    edits.push([f.path,cur.join('\n')]);}
  // the new patch, from git itself, against the committed file
  const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'recut-'));let out='';
  try{for(const [p,t] of edits){const A=path.join(tmp,'a',p),B=path.join(tmp,'b',p);for(const x of [A,B])fs.mkdirSync(path.dirname(x),{recursive:true});
      fs.copyFileSync(path.join(tree,p),A);fs.writeFileSync(B,t);
      const d=sh(['diff','--no-index','--no-color','-U1','a/'+p,'b/'+p],tmp);if(d.status!==1)return {fail:'the change leaves '+p+' as it is'};
      out+=d.stdout.replace(/^diff --git .*$/m,'diff --git a/'+p+' b/'+p).replace(/^--- .*$/m,'--- a/'+p).replace(/^\+\+\+ .*$/m,'+++ b/'+p);}
  }finally{fs.rmSync(tmp,{recursive:true,force:true});}
  const c=sh(['apply','--check','--whitespace=nowarn','-'],tree,out);if(c.status!==0)return {fail:'the new patch does not apply: '+(c.stderr||'').split('\n')[0]};
  return {how,text:(P.pre?P.pre+'\n':'')+out};
}
function breaksOf(root){const dir=path.join(root,'gates','pairs','jobs');const S=new Map();
  for(const f of fs.readdirSync(dir).filter(f=>f.endsWith('.json')).sort()){let j;try{j=JSON.parse(fs.readFileSync(path.join(dir,f),'utf8'));}catch(e){continue;}
    for(const b of j.breaks||[]){if(!b.patch)continue;const p=path.isAbsolute(b.patch)?b.patch:path.resolve(root,'gates','pairs',b.patch);if(!S.has(p))S.set(p,[]);S.get(p).push(f.replace(/\.json$/,'')+' / '+b.name);}}
  return S;}
function run(root,opt){
  const S=breaksOf(root);let n=0,stale=0,cut=0,hand=0;const words=[];
  for(const [p,jobs] of S){const name=path.basename(p);if(opt.only&&!opt.only.some(o=>name.includes(o)))continue;n++;
    if(!fs.existsSync(p)){console.log('MISSING '+name+'  ('+jobs[0]+')');hand++;continue;}
    if(sh(['apply','--check','--whitespace=nowarn',p],root).status===0)continue;
    stale++;const r=recut(root,p);
    if(r.fail){hand++;console.log('BY HAND '+name+': '+r.fail+'  ('+jobs[0]+')');continue;}
    cut++;if(r.how.some(x=>/^words/.test(x)))words.push(name);
    console.log((opt.write?'RE-CUT  ':'WOULD   ')+name+': '+r.how.join(', '));if(opt.write)fs.writeFileSync(p,r.text);}
  console.log('RE-CUT: '+n+' breaks read, '+stale+' stale, '+cut+(opt.write?' re-cut':' can be re-cut')+' ('+words.length+' of them on an edited line: read those), '+hand+' by hand');
  return {n,stale,cut,hand,words};
}
function selftest(){
  const T=fs.mkdtempSync(path.join(os.tmpdir(),'recut-self-'));let ok=0,bad=0;const say=(c,t)=>{c?ok++:bad++;console.log((c?'PASS ':'FAIL ')+t);};
  try{const w=(p,t)=>{fs.mkdirSync(path.dirname(path.join(T,p)),{recursive:true});fs.writeFileSync(path.join(T,p),t);};
    // [batch 18 QA49] two lines that each have a sister line carrying the same call (a row's button and the plain button under it): the break changes the first of each in TWO places
    const A0='<Row ct="show" dis={done} onClick={()=>{reveal(true);shown.current=true;say(p);msg(\'Play \'+((p.brill&&step===0)?tell(p,p.pos,p.sol[0]):(p.sol[step]+\': squares highlighted.\')));/* a card says what the move does */}}><Icon name="show"/></Row>';
    const B0='<button disabled={!p} onClick={()=>{reveal(true);shown.current=true;say(p);msg(\'Play \'+((p.brill&&step===0)?tell(p,p.pos,p.sol[0]):(p.sol[step]+\': squares highlighted.\')));}} style={plain}>Show move</button>';
    const C0='<Tab ct="hint" onPress={()=>{open(1);note(\'Try \'+((q.deep&&turn===0)?hintFor(q,q.pos,q.line[0]):(q.line[turn]+\': a square is lit.\')));/* the tab says what to look at */}}/>';
    const D0='<a href="#" onPress={()=>{open(1);note(\'Try \'+((q.deep&&turn===0)?hintFor(q,q.pos,q.line[0]):(q.line[turn]+\': the square is lit.\')));}}>Hint</a>';
    const A1=A0.replace('dis={done}','dis={done||!!end}');   // the later merge edits the row's button, far from the break's two changes
    const C1='<Tab ct="hint" onPress={()=>{open(1);note((\'Try \'+(pick(q,turn)+\': a square is lit.\')));/* the tab says what to look at */}}/>';   // and rewrites the tab's call: the break's first change is not in it any more
    const cutTwo=(l,a,z)=>l.replace(a,'').replace(z+'))',z);   // the break: the choice goes, the plain words stay
    // [B9's finding] a line the later merge SPLITS: a new statement takes its first words, and the statement the break was cut on stands on the line under it
    const S0='const goNext=()=>{if(!L&&!cont&&(first||!started())){openFirst();return;}   /* with no lesson started the day\'s lesson is his first one, not the list */';
    const S1a='const goNext=()=>{if(!L&&!cont&&fsOn){openSteps();return;}   /* for a brand new player the day\'s lesson is the one the course is on */';
    const S1b='  if(!L&&!cont&&(first||!started())){openFirst();return;}   /* with no lesson started the day\'s lesson is his first one, not the list */';
    const base=['const top=1;','function a(){ return big(3, "left", true); }','// a note that stands before the size','const size=(vw<=340?12.5:13.5), tone="dark", wide=vw>360;','let k=0;','k=k+1;','let m=0;','k=k+1;','done();',A0,B0,C0,D0,S0,'goNext();',''];
    sh(['init','-q'],T);w('app.js',base.join('\n'));sh(['add','-A'],T);sh(['-c','user.name=t','-c','user.email=t@t','-c','commit.gpgsign=false','commit','-q','-m','base'],T);
    const mk=(name,f)=>{w('app.js',f(base.slice()).join('\n'));const d=sh(['diff','-U1'],T).stdout;sh(['checkout','--','app.js'],T);w('gates/pairs/breaks/'+name+'.diff',d);};
    mk('line',b=>{b[1]=b[1].replace('"left"','"right"');return b;});mk('words',b=>{b[3]=b[3].replace('12.5','11');return b;});mk('add',b=>{b.splice(3,0,'return;');return b;});
    mk('twice',b=>{b[7]='k=k+2;';return b;});mk('gone',b=>{b[8]='undone();';return b;});
    mk('both',b=>{b[9]=cutTwo(b[9],'((p.brill&&step===0)?tell(p,p.pos,p.sol[0]):(',"highlighted.'");return b;});mk('apart',b=>{b[11]=cutTwo(b[11],'((q.deep&&turn===0)?hintFor(q,q.pos,q.line[0]):(',"lit.'");return b;});
    mk('split',b=>{b[13]=b[13].replace('!cont&&','');return b;});
    w('gates/pairs/jobs/j.json',JSON.stringify({job:'j',breaks:['line','words','add','twice','gone','both','apart','split'].map(n=>({name:n,patch:'breaks/'+n+'.diff'}))}));
    // the later merge: lines moved down, a neighbour changed, the mutated line itself edited, one line gone
    const now=['const top=1;','const more=2;','const evenMore=3;','function a(){ return big(3, "left", true); }','// a note that stands before the size','const size=(vw<=340?12.5:13.5), tone="light", wide=vw>380;','let kk=0;','k=k+1;','let mm=0;','k=k+1;','finished();',A1,B0,C1,D0,S1a,S1b,'goNext();',''];
    w('app.js',now.join('\n'));sh(['add','app.js'],T);sh(['-c','user.name=t','-c','user.email=t@t','-c','commit.gpgsign=false','commit','-q','-m','merge'],T);
    const log=console.log;const out=[];console.log=s=>out.push(s);let r;try{r=run(T,{write:true});}finally{console.log=log;}
    const after=n=>{const p=path.join(T,'gates/pairs/breaks/'+n+'.diff');const a=sh(['apply','--whitespace=nowarn',p],T);const t=fs.readFileSync(path.join(T,'app.js'),'utf8').split('\n');sh(['checkout','--','app.js'],T);return a.status===0?t:null;};
    const l=after('line'),x=after('words'),d=after('add');
    say(!!l&&l[3]==='function a(){ return big(3, "right", true); }'&&l.length===now.length,'a moved line gets the same change where it stands now');
    say(!!x&&x[5]==='const size=(vw<=340?11:13.5), tone="light", wide=vw>380;','an edited line keeps its edit and gets the break\'s own change, nothing else');
    say(!!d&&d[5]==='return;'&&d[4]==='// a note that stands before the size'&&d.length===now.length+1,'an added line goes in after the same neighbour');
    say(out.some(s=>/^BY HAND twice/.test(s)),'a line that stands twice with changed neighbours is left for a person  ['+(out.find(s=>/twice/.test(s))||'not named')+']');
    say(out.some(s=>/^BY HAND gone/.test(s)),'a line that is gone is left for a person  ['+(out.find(s=>/gone/.test(s))||'not named')+']');
    const bo=after('both');const want=cutTwo(A1,'((p.brill&&step===0)?tell(p,p.pos,p.sol[0]):(',"highlighted.'");
    say(want!==A1&&!!bo&&bo[11]===want&&bo[12]===B0,'two changes of one edited line are both made in that line, and its sister line that carries the same call is left as it is  ['+(bo?(bo[11]===want?'the line is right':'the line is NOT the break\'s')+(bo[12]===B0?'':', and the SISTER LINE WAS CHANGED'):'the new patch does not apply')+']');
    say(out.some(s=>/^BY HAND apart.*different lines/.test(s)),'changes of one line that are only to be found in two different lines are left for a person  ['+(out.find(s=>/apart/.test(s))||'not named')+']');
    say(out.some(s=>/^BY HAND split.*but line \d+ holds/.test(s)),'a change whose words are found in a new statement, while the statement the break was cut on stands on the line under it, is left for a person  ['+(out.find(s=>/split/.test(s))||'not named').slice(0,230)+']');
    say(r.stale===8&&r.cut===4&&r.hand===4,'the counts say so: 8 stale, 4 re-cut, 4 by hand  ['+JSON.stringify([r.stale,r.cut,r.hand])+']');
  }finally{fs.rmSync(T,{recursive:true,force:true});}
  console.log('SELFTEST '+(bad?'RED':'OK')+': '+ok+' pass, '+bad+' fail');return bad?1:0;
}
const av=process.argv.slice(2);
if(av.includes('--selftest'))process.exit(selftest());
const o=av.indexOf('--only'),t=av.indexOf('--tree');
const root=t>=0?path.resolve(av[t+1]):path.resolve(__dirname,'..','..');
if(!fs.existsSync(path.join(root,'gates','pairs','jobs'))){console.error('no gates/pairs/jobs under '+root);process.exit(2);}
if(sh(['diff','--quiet','HEAD','--','chess.jsx','index.html','sw.js','gates/regress','functions'],root).status!==0){console.error('REFUSED: the app or a gate has changes that are not committed; a patch is cut against the committed tree');process.exit(2);}
const res=run(root,{write:av.includes('--write'),only:o>=0?av[o+1].split(','):null});
process.exit(res.hand?1:(res.stale&&!av.includes('--write')?1:0));
