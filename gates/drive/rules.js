'use strict';
// gates/drive/rules.js - FIRESTORE.RULES ITSELF, READ AND RUN IN NODE. [ON8, batch 18 #557, seat B2]
//
// WHY: the rules are the only thing that stops a changed client, and nothing of the full test ran them. Gates 428 and 598 wrote the part they needed out as a function and checked the file's text beside it.
// GOOGLE'S OWN EMULATOR CAN BE FETCHED ON THE BUILD MACHINE and runs there without a network once it is there. LAST RUN: Thu 24 Dec 2026, 10:29pm ET (v1.19.8), on the rules of that day with their one wrong name
// changed: 40 of the 41 cases of rules-test/ green, and the red one by its own fault (a list inside a list, which the SDK refuses before it is sent; it asks for another wrong form since). And 599 different questions
// that gates 570, 622 and 634 ask this reader were put to it as well: the same answer 599 times. It is not part of the full test, which has no network and no Java to count on. [This stood here as "may not be
// fetched" until 25 Dec 2026, and was not so.]
// This reads the file - every match block, function and allow line - and answers a request the way the rules say, on documents kept in memory.
//
//   const R=require('../drive/rules');const X=R.load(fs.readFileSync('firestore.rules','utf8'));
//   X.ask({op:'create'|'update'|'delete'|'get'|'list',path:'games/ABCDE',uid:'u1'|null,cur:<data or null>,next:<data or null>,docs:<Map path -> data>,now:<ms>})
//        -> {ok, lenient, looks, why}
//   X.forBridge({now}) -> the function gates/drive/bridge.js's store asks before each write and each read of one document: index.html's own bridge on the real rules
//   await R.emulatorTests('rules-test/firestore.rules.test.js', text) -> the rules' own test file, written for the emulator, run on this: [{name, ok, why}]
//   R.form(text) -> {bad, fns, lets, args, deep, size}: WHAT GOOGLE'S COMPILER REFUSES, OR MAY, WHERE THIS READER IS LENIENT [B64, 25 Dec 2026; the last read's O-3]. `let is = ...` stood in our file and ran here: a
//        name was any word to this reader, while `is` is an operator of the language, and Google's own parser stopped at that line. LANG is the 32 words of its published grammar (npm @firebase/eslint-plugin-security-
//        rules 0.0.2, FirebaseRulesLexer, read 25 Dec 2026): none can be the name of a function, a value, a path's part or a method, and the reader stops at one, as the compiler does. form() adds what the compiler asks
//        after the syntax. bad: a type or one of the language's own functions as a name; a name or a function that is not known where it is used, or called with another number of values; the same name twice in one
//        function; one that calls itself, also through others; over ten let, seven values, twenty calls deep, 256 KB (Google's limits, as its reference gives them). A file the reader cannot read is bad by that alone.
//        THE LAST WORD BEFORE HE PUBLISHES is that parser itself (it is not in the repository): run it over any change of the two files.
//   STORAGE.RULES TOO [HM27, batch 18 B48, gate 628]: R.load(fs.readFileSync('storage.rules','utf8')).ask({file:true,op,path:'feedback/u1/x.png',uid,cur:null|{size,contentType},next:{size,contentType},now}):
//        the same reader; a file is its size and its kind, and its path is what stands after the bucket's name
//
// THE LANGUAGE, as far as our file uses it (Google's reference of the rules language, held from before; no page of theirs opens from this machine): match with {name} and
// {name=**}, functions with let, allow, || && ! ?: == != < <= > >= in is + - * / %, a[b], maps and lists, paths with $(...), get(), exists(), data.get(k, default),
// keys() values() size() diff().affectedKeys(), hasOnly hasAll hasAny removeAll concat toSet, matches() (the whole string), split lower upper trim, string() int() float(),
// math.floor/ceil/abs, request.time toMillis() year() month() day(). A word it does not know STOPS IT with the line's number: it never guesses.
// A FIELD THAT IS NOT THERE IS AN ERROR, and an error refuses. Whether a true on the other side of || saves it is said in two ways by people who use it, so every request
// is answered both ways: ok is the strict answer (an error refuses at once), lenient the other. A gate asks that the two agree, so none of our rules stands on that point.
// The same with a division of two whole numbers [PL19]: strict keeps the whole part, lenient the fraction.
// looks: how many documents get() and exists() read; the service allows ten for one request. steps: how many expressions were worked out (every one but a plain name or value); the service stops at 1000, by a
// count of its own that is not told, so a gate keeps well under it. X.mostSteps, X.mostOf: the largest seen through forBridge, X.last: the last answer whole, X.read: every document looked at so far (the service bills them). [PL19]
// A QUERY (X.list) IS ALLOWED ONLY WHEN WHAT IT ASKS FOR PROVES THE RULE, as the service has it ("rules are not filters"): the list lines are asked about a document that has the
// fields the query names, with their values, and no others. There the lenient reading counts: where('to','==',me) proves "from is me or to is me".
// WHAT THIS IS NOT: the service. It orders nothing, knows no quota and no index. The emulator is still the last word, and rules-test/ is written for it.
class Refused extends Error{}
const no=(m)=>{throw new Refused(m);};
class RSet{constructor(a){this.a=[];for(const x of a)if(!this.a.some(y=>eq(x,y)))this.a.push(x);}}
class RDiff{constructor(n,o){this.n=n;this.o=o;}}
class RTime{constructor(ms){this.ms=ms;}}
const val=(v)=>v&&typeof v==='object'&&typeof v.__ts==='number'?new RTime(v.__ts):v;   // [PL19, batch 18 B56] a server's time inside a document, as gates/drive/bridge.js keeps it, is a timestamp to a rule
const isMap=(x)=>!!x&&typeof x==='object'&&!Array.isArray(x)&&!(x instanceof RSet)&&!(x instanceof RDiff)&&!(x instanceof RTime);
const has=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
function eq(a,b){if(a===b)return true;if(a instanceof RSet&&b instanceof RSet)return a.a.length===b.a.length&&a.a.every(x=>b.a.some(y=>eq(x,y)));if(a instanceof RTime&&b instanceof RTime)return a.ms===b.ms;
  if(Array.isArray(a)&&Array.isArray(b))return a.length===b.length&&a.every((x,i)=>eq(x,b[i]));if(isMap(a)&&isMap(b)){const k=Object.keys(a),l=Object.keys(b);return k.length===l.length&&k.every(x=>has(b,x)&&eq(a[x],b[x]));}return false;}
// ── reading the file ──
const LANG='allow false function if import in is let null return service match rules_version true arguments break case continue default deny do each else extends for goto not package switch then var while'.split(' ');
function lex(src){const T=[];let i=0,line=1;const op3=['||','&&','==','!=','<=','>=','=**'];
  while(i<src.length){const c=src[i];if(c==='\n'){line++;i++;continue;}if(/\s/.test(c)){i++;continue;}if(src.startsWith('//',i)){while(i<src.length&&src[i]!=='\n')i++;continue;}
    if(src.startsWith('/*',i)){const e=src.indexOf('*/',i);if(e<0)throw new Error('rules.js: a comment without an end, line '+line);line+=src.slice(i,e).split('\n').length-1;i=e+2;continue;}
    if(c==="'"||c==='"'){let j=i+1,s='';while(src[j]!==c){if(j>=src.length||src[j]==='\n')throw new Error('rules.js: a string without an end, line '+line);if(src[j]==='\\'){j++;s+=src[j]==='n'?'\n':src[j]==='t'?'\t':src[j]==="'"||src[j]==='"'||src[j]==='\\'?src[j]:'\\'+src[j];}else s+=src[j];j++;}T.push({k:'str',v:s,line});i=j+1;continue;}
    let m=/^[0-9]+(\.[0-9]+)?/.exec(src.slice(i,i+40));if(m){T.push({k:'num',v:+m[0],line});i+=m[0].length;continue;}
    m=/^[A-Za-z_][A-Za-z0-9_]*/.exec(src.slice(i,i+80));if(m){T.push({k:'id',v:m[0],line});i+=m[0].length;continue;}
    const o=op3.find(x=>src.startsWith(x,i));if(o){T.push({k:'op',v:o,line});i+=o.length;continue;}
    if('{}()[],;:?.<>!+-*/%=$'.indexOf(c)>=0){T.push({k:'op',v:c,line});i++;continue;}throw new Error('rules.js: "'+c+'" is no word of the rules, line '+line);}
  T.push({k:'end',v:'',line});return T;}
function parse(src){const T=lex(src);let p=0;const at=()=>T[p],is=(v)=>T[p].k!=='str'&&T[p].v===v,take=(v)=>{if(v!==undefined&&!is(v))throw new Error('rules.js: "'+v+'" expected, line '+T[p].line+' has "'+T[p].v+'"');return T[p++];},id=()=>{if(at().k!=='id')throw new Error('rules.js: a name expected, line '+at().line+' has "'+at().v+'"');return take().v;},
    named=(what)=>{const line=at().line,n=id();if(LANG.includes(n))throw new Error('rules.js: "'+n+'" is a word of the rules language and cannot be the name of '+what+', line '+line);return n;};
  const BP={'||':1,'&&':2,'==':3,'!=':3,'in':4,'is':4,'<':5,'<=':5,'>':5,'>=':5,'+':6,'-':6,'*':7,'/':7,'%':7};   // the reference's own order
  const path=()=>{const seg=[];while(is('/')){take('/');if(is('$')){take('$');take('(');seg.push(expr());take(')');}else{let s='';while(at().k==='id'||at().k==='num'||is('-'))s+=take().v;seg.push({t:'val',v:s});}}return {t:'path',seg};};
  const prim=()=>{const x=at();if(x.k==='num'||x.k==='str'){take();return {t:'val',v:x.v};}if(is('(')){take();const e=expr();take(')');return e;}
    if(is('[')){take();const a=[];while(!is(']')){a.push(expr());if(is(','))take();}take(']');return {t:'list',a};}
    if(is('{')){take();const a=[];while(!is('}')){const k=at().k==='str'?take().v:id();take(':');a.push([k,expr()]);if(is(','))take();}take('}');return {t:'map',a};}
    if(is('/'))return path();if(is('!')||is('-')){take();return {t:'un',op:x.v,e:post(prim())};}
    if(x.k==='id'){take();if(x.v==='true'||x.v==='false')return {t:'val',v:x.v==='true'};if(x.v==='null')return {t:'val',v:null};if(LANG.includes(x.v))throw new Error('rules.js: "'+x.v+'" is a word of the rules language and stands where a value is expected, line '+x.line);if(is('(')){return {t:'call',f:x.v,a:args(),line:x.line};}return {t:'name',n:x.v,line:x.line};}
    throw new Error('rules.js: "'+x.v+'" begins no expression, line '+x.line);};
  const args=()=>{take('(');const a=[];while(!is(')')){a.push(expr());if(is(','))take();}take(')');return a;};
  const post=(e)=>{for(;;){if(is('.')){take();const line=at().line,m=T[p+1]&&T[p+1].v==='('&&T[p+1].k==='op',n=m?named('a method'):id();e=m?{t:'meth',o:e,m:n,a:args(),line}:{t:'dot',o:e,n,line};}else if(is('[')){take();const k=expr();take(']');e={t:'idx',o:e,k};}else return e;}};
  const expr=(min)=>{let l=post(prim());for(;;){const v=at().k==='str'?null:at().v,b=BP[v];if(b&&b>(min||0)){take();if(v==='is'){l={t:'is',e:l,ty:id()};continue;}l={t:'bin',op:v,l,r:expr(b)};continue;}
      if(!min&&is('?')){take();const a=expr();take(':');l={t:'if',c:l,a,b:expr()};continue;}return l;}};
  const fn=()=>{take('function');const n=named('a function');take('(');const a=[];while(!is(')')){a.push(named('a value'));if(is(','))take();}take(')');take('{');const lets=[];while(is('let')){take();const x=named('a value');take('=');lets.push([x,expr()]);take(';');}take('return');const e=expr();if(is(';'))take(';');take('}');return [n,{a,lets,e}];};
  const block=()=>{take('match');const pat=[];while(is('/')){take('/');if(is('{')){take();const n=named('a part of a path');let all=false;if(is('=**')){take();all=true;}take('}');pat.push({v:n,all});}else{let s='';while(at().k==='id'||is('-'))s+=take().v;pat.push({s});}}
    take('{');const B={pat,fns:{},allow:[],kids:[]};while(!is('}')){if(is('function')){const [n,f]=fn();B.fns[n]=f;}else if(is('match'))B.kids.push(block());else if(is('allow')){const line=at().line;take();const ops=[id()];while(is(',')){take();ops.push(id());}
          let e={t:'val',v:true};if(is(':')){take(':');take('if');e=expr();}take(';');B.allow.push({ops:ops.flatMap(o=>o==='read'?['get','list']:o==='write'?['create','update','delete']:[o]),e,line});}
        else throw new Error('rules.js: "'+at().v+'" is no part of a match block, line '+at().line);}take('}');return B;};
  if(is('rules_version')){take();take('=');take();take(';');}take('service');id();take('.');id();take('{');const out=[];while(!is('}'))out.push(block());take('}');return out;}
// ── its form ──
const KINDS='bool bytes constraint duration float int latlng list map number path set string timestamp'.split(' '),
  OWN={get:1,getAfter:1,exists:1,existsAfter:1,string:1,int:1,float:1,bool:1,path:1,debug:1},GLOBAL=['request','resource','math','duration','hashing','latlng','timestamp'];
function form(src){let top;try{top=parse(src);}catch(e){return {bad:[e.message],fns:0,lets:0,args:0,deep:0,size:src.length};}const bad=[],F=[];let lets=0,args=0,deep=0;const named=(n,what)=>{if(KINDS.includes(n)||GLOBAL.includes(n)||has(OWN,n))bad.push(what+' has the name "'+n+'", one of the language\'s own things');};
  const kids=(e)=>{const o=[];const add=(x)=>{if(x&&typeof x==='object'&&x.t)o.push(x);};if(e.t==='list')e.a.forEach(add);else if(e.t==='map')e.a.forEach(([,x])=>add(x));else if(e.t==='path')e.seg.forEach(add);else if(e.t==='call'||e.t==='meth'){add(e.o);e.a.forEach(add);}else ['e','o','k','l','r','c','a','b'].forEach(k=>add(e[k]));return o;};
  const walk=(e,S,vars,at,calls)=>{if(e.t==='name'&&!vars.includes(e.n)&&!GLOBAL.includes(e.n))bad.push(at+': "'+e.n+'" is not known there, line '+e.line);if(e.t==='is'&&!KINDS.includes(e.ty))bad.push(at+': "'+e.ty+'" is no type');
    if(e.t==='call'){let f=null;for(let s=S;s&&!f;s=s.outer)f=has(s.fns,e.f)?s.fns[e.f]:null;if(f){if(f.a.length!==e.a.length)bad.push(at+': '+e.f+'() with '+e.a.length+' values, line '+e.line);if(calls)calls.push(f);}else if(!has(OWN,e.f))bad.push(at+': '+e.f+'() is not known, line '+e.line);}kids(e).forEach(x=>walk(x,S,vars,at,calls));};
  const block=(B,outer,caps)=>{const own=caps.concat(B.pat.filter(p=>p.v!==undefined).map(p=>{named(p.v,'a part of a path');return p.v;})),S={fns:B.fns,outer};
    for(const n of Object.keys(B.fns)){const f=B.fns[n],vars=own.concat(f.a);named(n,'a function');f.name=n;f.calls=[];lets=Math.max(lets,f.lets.length);args=Math.max(args,f.a.length);if(f.lets.length>10)bad.push(n+'() has '+f.lets.length+' let');if(f.a.length>7)bad.push(n+'() takes '+f.a.length+' values');
      const seen=new Set();for(const x of f.a.concat(f.lets.map(l=>l[0]))){named(x,'a value in '+n+'()');if(seen.has(x))bad.push(n+'(): "'+x+'" twice');seen.add(x);}for(const [x,e] of f.lets){walk(e,S,vars,n+'()',f.calls);vars.push(x);}walk(f.e,S,vars,n+'()',f.calls);F.push(f);}
    for(const a of B.allow)walk(a.e,S,own,'the line '+a.line,null);B.kids.forEach(k=>block(k,S,own));};
  top.forEach(B=>block(B,null,[]));const down=(f,on)=>{if(on.includes(f)){bad.push(f.name+'() calls itself');return 0;}return 1+Math.max(0,...f.calls.map(g=>down(g,on.concat(f))));};for(const f of F)deep=Math.max(deep,down(f,[]));if(deep>20)bad.push(deep+' calls deep');if(src.length>=262144)bad.push(src.length+' letters');
  return {bad:[...new Set(bad)],fns:F.length,lets,args,deep,size:src.length};}
// ── answering ──
const FNS={string:(x)=>x===null?'null':typeof x==='object'?no('string() of a list or a map'):String(x),int:(x)=>{const n=Math.trunc(+x);return isNaN(n)?no('int()'):n;},float:(x)=>isNaN(+x)?no('float()'):+x};
const MATH={floor:Math.floor,ceil:Math.ceil,abs:Math.abs,round:Math.round};
const TYPES={string:(x)=>typeof x==='string',number:(x)=>typeof x==='number',int:(x)=>Number.isInteger(x),float:(x)=>typeof x==='number'&&!Number.isInteger(x),bool:(x)=>typeof x==='boolean',list:Array.isArray,map:isMap,timestamp:(x)=>x instanceof RTime};
function method(o,m,a,where){const list=(x)=>x instanceof RSet?x.a:Array.isArray(x)?x:no(where+m+'() wants a list');
  if(typeof o==='string'){if(m==='size')return [...o].length;if(m==='matches')return new RegExp('^(?:'+a[0]+')$','u').test(o);if(m==='lower')return o.toLowerCase();if(m==='upper')return o.toUpperCase();if(m==='trim')return o.trim();if(m==='split')return o.split(new RegExp(a[0]));}
  if(o instanceof RTime){const d=new Date(o.ms);if(m==='toMillis')return o.ms;if(m==='year')return d.getUTCFullYear();if(m==='month')return d.getUTCMonth()+1;if(m==='day')return d.getUTCDate();}
  if(o instanceof RDiff){const n=Object.keys(o.n),b=Object.keys(o.o),add=n.filter(k=>!has(o.o,k)),gone=b.filter(k=>!has(o.n,k)),ch=n.filter(k=>has(o.o,k)&&!eq(o.n[k],o.o[k]));
    if(m==='affectedKeys')return new RSet([...add,...gone,...ch]);if(m==='addedKeys')return new RSet(add);if(m==='removedKeys')return new RSet(gone);if(m==='changedKeys')return new RSet(ch);if(m==='unchangedKeys')return new RSet(n.filter(k=>has(o.o,k)&&eq(o.n[k],o.o[k])));}
  if(Array.isArray(o)||o instanceof RSet){const s=list(o);if(m==='size')return s.length;if(m==='hasOnly')return s.every(x=>list(a[0]).some(y=>eq(x,y)));if(m==='hasAll')return list(a[0]).every(x=>s.some(y=>eq(x,y)));if(m==='hasAny')return list(a[0]).some(x=>s.some(y=>eq(x,y)));
    if(m==='removeAll'&&Array.isArray(o))return s.filter(x=>!list(a[0]).some(y=>eq(x,y)));if(m==='concat'&&Array.isArray(o))return s.concat(list(a[0]));if(m==='toSet')return new RSet(s);if(m==='join'&&Array.isArray(o))return s.join(a[0]);}
  if(isMap(o)){if(m==='get'){let v=o;for(const k of Array.isArray(a[0])?a[0]:[a[0]]){if(!isMap(v)||!has(v,k))return a[1];v=v[k];}return val(v);}if(m==='keys')return Object.keys(o);if(m==='values')return Object.values(o);if(m==='size')return Object.keys(o).length;if(m==='diff')return isMap(a[0])?new RDiff(o,a[0]):no(where+'diff() wants a map');}
  if(o===null||o===undefined)no(where+m+'() of nothing');no(where+'no '+m+'() there');}
function load(src){const top=parse(src);
  // run(e, S): the value of an expression; S {vars, fns: the functions in reach, outer: the scope around, X: the request}
  const look=(S,n)=>{for(let s=S;s;s=s.outer)if(has(s.vars,n))return s.vars[n];return undefined;},known=(S,n)=>{for(let s=S;s;s=s.outer)if(has(s.vars,n))return true;return false;},func=(S,n)=>{for(let s=S;s;s=s.outer)if(s.fns&&has(s.fns,n))return [s.fns[n],s];return null;};
  function run(e,S){const X=S.X;if(e.t!=='val'&&e.t!=='name')X.steps++;switch(e.t){
    case 'val':return e.v;case 'list':return e.a.map(x=>run(x,S));case 'map':return Object.fromEntries(e.a.map(([k,x])=>[k,run(x,S)]));
    case 'name':if(known(S,e.n))return look(S,e.n);if(e.n==='math')return MATH;throw new Error('rules.js: "'+e.n+'" is not known, line '+e.line);
    case 'path':return e.seg.map(x=>{const v=run(x,S);return typeof v==='string'?v:no('a path of something that is no text');}).join('/');
    case 'un':{const v=run(e.e,S);if(e.op==='!')return typeof v==='boolean'?!v:no('! of no yes or no');return typeof v==='number'?-v:no('- of no number');}
    case 'if':{const c=run(e.c,S);if(typeof c!=='boolean')no('? of no yes or no');return run(c?e.a:e.b,S);}
    case 'is':{const f=TYPES[e.ty];if(!f)throw new Error('rules.js: the type "'+e.ty+'" is not known');return f(run(e.e,S));}
    case 'dot':{const o=run(e.o,S);if(o===null||o===undefined)no('.'+e.n+' of nothing, line '+e.line);if(isMap(o)&&has(o,e.n))return val(o[e.n]);return no('no '+e.n+' there, line '+e.line);}
    case 'idx':{const o=run(e.o,S),k=run(e.k,S);if(Array.isArray(o))return typeof k==='number'&&k>=0&&k<o.length?val(o[k]):no('nothing at ['+k+']');if(isMap(o)&&has(o,k))return val(o[k]);return no('nothing at ['+k+']');}
    case 'meth':{const o=run(e.o,S);if(o===MATH){if(!has(MATH,e.m))throw new Error('rules.js: math.'+e.m+' is not known, line '+e.line);return MATH[e.m](run(e.a[0],S));}return method(o,e.m,e.a.map(x=>run(x,S)),'line '+e.line+': ');}
    case 'call':{if(e.f==='get'||e.f==='exists'){const p=run(e.a[0],S).replace(/^databases\/[^/]*\/documents\//,'');X.looks.add(p);const d=X.docs.has(p)?X.docs.get(p):null;if(e.f==='exists')return d!==null;return d===null?no('get() of a document that is not there: '+p):{data:d,id:p.split('/').pop()};}
      const f=func(S,e.f);if(f){const [d,home]=f,vars={};if(d.a.length!==e.a.length)throw new Error('rules.js: '+e.f+'() wants '+d.a.length+' values, line '+e.line);d.a.forEach((n,i)=>{vars[n]=run(e.a[i],S);});const In={vars,outer:home,X};for(const [n,x] of d.lets)vars[n]=run(x,In);return run(d.e,In);}
      if(has(FNS,e.f))return FNS[e.f](run(e.a[0],S));throw new Error('rules.js: '+e.f+'() is not known, line '+e.line);}
    case 'bin':{const op=e.op;if(op==='||'||op==='&&'){const stop=op==='||';let l,err=null;const yes=(v)=>typeof v==='boolean'?v:no(op+' of no yes or no');try{l=yes(run(e.l,S));}catch(x){if(!(x instanceof Refused)||!X.lenient)throw x;err=x;}
          if(!err&&l===stop)return stop;const r=yes(run(e.r,S));if(err&&r!==stop)throw err;return r;}
      const a=run(e.l,S),b=run(e.r,S);if(op==='==')return eq(a,b);if(op==='!=')return !eq(a,b);if(op==='in'){if(Array.isArray(b))return b.some(x=>eq(x,a));if(b instanceof RSet)return b.a.some(x=>eq(x,a));if(isMap(b))return has(b,a);return no('in of no list');}
      if(op==='+'&&typeof a==='string'&&typeof b==='string')return a+b;if(typeof a==='string'&&typeof b==='string'&&'<=>='.indexOf(op)>=0)return op==='<'?a<b:op==='<='?a<=b:op==='>'?a>b:a>=b;
      if(typeof a!=='number'||typeof b!=='number')no(op+' of two values that are no numbers');switch(op){case '<':return a<b;case '<=':return a<=b;case '>':return a>b;case '>=':return a>=b;case '+':return a+b;case '-':return a-b;case '*':return a*b;case '%':return b?a%b:no('% 0');case '/':return b?(!X.lenient&&Number.isInteger(a)&&Number.isInteger(b)?Math.trunc(a/b):a/b):no('/ 0');}}}
    throw new Error('rules.js: '+e.t);}
  // every allow line that speaks for this path, with the names its path gives
  const lines=(B,seg,S,out)=>{const vars={};let i=0;for(const s of B.pat){if(s.all){vars[s.v]=seg.slice(i).join('/');i=seg.length;break;}if(i>=seg.length)return;if(s.s!==undefined){if(s.s!==seg[i])return;}else vars[s.v]=seg[i];i++;}
    const In={vars,fns:B.fns,outer:S,X:S.X};if(i===seg.length)for(const a of B.allow)out.push([a,In]);if(i<seg.length)for(const k of B.kids)lines(k,seg.slice(i),In,out);else for(const k of B.kids)if(k.pat.length===1&&k.pat[0].all)lines(k,[],In,out);};
  const once=(q,lenient)=>{const X={docs:q.docs||new Map(),looks:new Set(),lenient,steps:0},data=(d)=>d===null||d===undefined?null:q.file?d:{data:d,id:q.path.split('/').pop()};let why='no line allows it';
    const S={vars:{request:{auth:q.uid?{uid:q.uid,token:{}}:null,resource:data(q.next),time:new RTime(q.now||Date.now()),method:q.op},resource:data(q.cur)},fns:{},outer:null,X},out=[];
    for(const B of top)lines(B,(q.file?['b','the-bucket','o']:['databases','(default)','documents']).concat(q.path.split('/')),S,out);
    for(const [a,In] of out){if(a.ops.indexOf(q.op)<0)continue;try{const v=run(a.e,In);if(v===true)return {ok:true,looks:X.looks.size,steps:X.steps,why:'line '+a.line};}catch(e){if(!(e instanceof Refused))throw e;why=e.message;}}
    return {ok:false,looks:X.looks.size,steps:X.steps,why};};
  const ask=(q)=>{const s=once(q,false),l=once(q,true);return {ok:s.ok,lenient:l.ok,looks:Math.max(s.looks,l.looks),steps:Math.max(s.steps,l.steps),why:s.why};};
  // odd: requests the two readings of an error answer differently; most: the most documents one request looked at
  const X={ask,odd:[],most:0,mostSteps:0,read:0,
    list:(q)=>{const d={};for(const w of q.wh||[])d[w.f]=w.op==='array-contains'?[w.v]:w.op==='in'?w.v[0]:w.v;return ask({op:'list',path:q.path+'/(any)',uid:q.uid,cur:d,next:null,docs:q.docs,now:q.now}).lenient;},
    forBridge:(o)=>(op,path,cur,next,uid,docs)=>{const r=ask({op,path,cur,next,uid:uid&&uid!=='(signed out)'?uid:null,docs,now:o&&o.now?o.now():undefined});if(r.ok!==r.lenient)X.odd.push(op+' '+path+': '+r.why);X.most=Math.max(X.most,r.looks);X.read+=r.looks;if(r.steps>X.mostSteps){X.mostSteps=r.steps;X.mostOf=op+' '+path;}X.last=r;return r.ok;}};
  return X;}
// ── the rules' own test file, on this ──
async function emulatorTests(file,text){const fs=require('fs'),path=require('path'),X=load(text),B=require('./bridge');let S=null,T=Date.now();const ask=X.forBridge({now:()=>T}) /* PL19: a request has one time, and serverTimestamp() in it is that time */,tests=[],hooks={before:[],after:[],beforeEach:[]};
  const DEL={__op:'delete'},db=(uid,off)=>({uid,off}),idOf=(p)=>p.split('/').pop();
  const check=(d,op,p,cur,next)=>{if(!d.off&&!ask(op,p,cur,next,d.uid,S.docs))throw Object.assign(new Error('Missing or insufficient permissions.'),{code:'permission-denied'});},cur=(p)=>S.docs.has(p)?S.docs.get(p):null;
  const clean=(o)=>{const x={};for(const k of Object.keys(o))if(!(o[k]&&o[k].__op==='delete'))x[k]=o[k];return x;},drop=(o,d)=>{for(const k of Object.keys(d))if(d[k]&&d[k].__op==='delete')delete o[k];return o;};
  const plan=(w)=>{const c=cur(w.p);if(w.k==='delete')return {op:'delete',p:w.p,c,n:null};if(w.k==='update'&&!c)throw Object.assign(new Error('not found'),{code:'not-found'});const n=drop(S.merged(c,clean(w.d),w.k==='update'||(w.o&&w.o.mergeFields)?'update':!!(w.o&&w.o.merge)),w.d);return {op:c?'update':'create',p:w.p,c,n};};
  // the SDK refuses a list directly inside a list before anything is sent, with a code of its own, and assertFails (below, as the real one) takes no other refusal than the rules' [B64, 25 Dec 2026: a case of the test
  // file asked for one, and was green here and red on Google's emulator]
  const nested=(v,inList)=>Array.isArray(v)?!!inList||v.some(x=>nested(x,true)):isMap(v)&&Object.keys(v).some(k=>nested(v[k]));
  const commit=async(d,ws)=>{const w=ws.find(w=>w.d&&nested(w.d));if(w)throw Object.assign(new Error('Function called with invalid data. Nested arrays are not supported (found in document '+w.p+')'),{code:'invalid-argument'});T=Date.now();S.at(T);const ps=ws.map(plan);for(const x of ps)check(d,x.op,x.p,x.c,x.n);for(const x of ps){if(x.op==='delete')S.docs.delete(x.p);else S.docs.set(x.p,JSON.parse(JSON.stringify(x.n)));}};
  const snap=(p,d)=>({id:idOf(p),ref:{path:p,db:d},exists:()=>S.docs.has(p),data:()=>S.docs.has(p)?JSON.parse(JSON.stringify(S.docs.get(p))):undefined}),get=async(r)=>{check(r.db,'get',r.path,cur(r.path),null);return snap(r.path,r.db);};
  const sdk={doc:(d,...p)=>{const c=d&&d.path?d:null,x=(c?[c.path]:[]).concat(p).join('/');return {path:x,id:idOf(x),db:c?c.db:d};},collection:(d,...p)=>({path:p.join('/'),coll:true,wh:[],db:d}),where:(f,op,v)=>({f,op,v}),query:(c,...w)=>({...c,wh:c.wh.concat(w)}),
    arrayUnion:(...items)=>({__op:'union',items}),arrayRemove:(...items)=>({__op:'remove',items}),deleteField:()=>DEL,serverTimestamp:()=>({__op:'now'}),Timestamp:{fromMillis:(ms)=>({__ts:ms})},getDoc:get,
    getDocs:async(q)=>{if(!q.db.off&&!X.list({path:q.path,wh:q.wh,uid:q.db.uid,docs:S.docs}))throw Object.assign(new Error('Missing or insufficient permissions.'),{code:'permission-denied'});const ps=S.match(q);const ds=ps.map(p=>snap(p,q.db));return {docs:ds,size:ds.length,empty:!ds.length,forEach:(f)=>ds.forEach(f)};},
    setDoc:(r,d,o)=>commit(r.db,[{k:'set',p:r.path,d,o}]),updateDoc:(r,d)=>commit(r.db,[{k:'update',p:r.path,d}]),deleteDoc:(r)=>commit(r.db,[{k:'delete',p:r.path}]),addDoc:async(c,d)=>{const p=c.path+'/'+S.newId();await commit(c.db,[{k:'set',p,d}]);return {path:p,id:idOf(p),db:c.db};},
    runTransaction:async(d,fn)=>{const ws=[],tx={get,set:(r,x,o)=>{ws.push({k:'set',p:r.path,d:x,o});return tx;},update:(r,x)=>{ws.push({k:'update',p:r.path,d:x});return tx;},delete:(r)=>{ws.push({k:'delete',p:r.path});return tx;}};const out=await fn(tx);await commit(d,ws);return out;}};
  const env={authenticatedContext:(uid)=>({firestore:()=>db(uid)}),unauthenticatedContext:()=>({firestore:()=>db(null)}),withSecurityRulesDisabled:async(f)=>f({firestore:()=>db(null,true)}),clearFirestore:async()=>{S=B.store({});},cleanup:async()=>{}};
  const unit={initializeTestEnvironment:async()=>{S=B.store({});return env;},assertSucceeds:async(p)=>{try{return await p;}catch(e){throw new Error('refused, and should go through: '+(e&&e.message));}},assertFails:async(p)=>{let v;try{v=await p;}catch(e){if(e&&e.code==='permission-denied')return e;throw new Error('refused, but not by the rules: '+(e&&e.message));}throw new Error('went through, and should be refused');}};
  const runner={test:(n,f)=>tests.push([n,f]),before:(f)=>hooks.before.push(f),after:(f)=>hooks.after.push(f),beforeEach:(f)=>hooks.beforeEach.push(f)},src=fs.readFileSync(file,'utf8');
  new Function('require','__dirname',src)((n)=>n==='node:test'?runner:n==='firebase/firestore'?sdk:n==='@firebase/rules-unit-testing'?unit:require(n),path.dirname(path.resolve(file)));
  const out=[];for(const f of hooks.before)await f();for(const [name,f] of tests){try{for(const h of hooks.beforeEach)await h();await f();out.push({name,ok:true,why:''});}catch(e){out.push({name,ok:false,why:String(e&&e.message||e).split('\n')[0].slice(0,200)+((/firestore\.rules\.test\.js:\d+|<anonymous>:(\d+)/.exec(e&&e.stack||'')||[])[0]?' at '+(/<anonymous>:(\d+)/.exec(e.stack||'')||['',''])[1]:'')});}}
  out.odd=X.odd;out.most=X.most;return out;}
module.exports={load,emulatorTests,parse,form};
