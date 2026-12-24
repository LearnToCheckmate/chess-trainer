// gates/drive/switch-names.js - A SWITCH THAT ASKS FOR SOMETHING A TEST DOES NOT HAVE ENDS THE TEST RED (batch 18, #557, seat B23; found by B16 on QA50).
//
// WHY. A test can be run in parts: CT_G172_ONLY=drill-top, CT_U_GEOS=375x761. A name it did not have matched nothing, so nothing was driven, no line was printed and the test ended green: a
// mistyped switch read like a good run. Five were found that way: gates 120, 121, 172, 196 (and 368, which runs 196) and 344. One of the project's own jobs had asked gate 172 for a row that has
// had another name since 10 Dec 2026, and nobody could see it.
//
// WHAT IT DOES. const known=require('../drive/switch-names'); and inside L.run, before a browser starts:
//   if(!known(L,'CT_G172_ONLY',ROWS.map(r=>r[0])))return;
// The switch is not set: true, and nothing is printed. Every name in it is known: the same. One of them is not: a FAIL of one sentence with the switch, what it asked for and what the test knows,
// and false. {starts:true} takes the beginning of a name, as gates 120 and 121 do (375 for both of its columns); {also} is one more way to be known, and more the words for it.
//
//   node gates/drive/switch-names.js --selftest   the rule, then the five tests themselves, each asked for a name it does not have: a red exit and that one sentence, no line of a check, no browser. Two seconds
'use strict';
const and=(a)=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1];
function known(L,name,names,o){const got=process.env[name],x=o||{};if(!got)return true;
  const bad=got.split(',').filter(n=>n&&!names.some(k=>x.starts?k.indexOf(n)===0:k===n)&&!(x.also&&x.also(n)));if(!bad.length)return true;
  L.say(false,name+' asks for '+and(bad.map(n=>'"'+n+'"'))+', and this test knows only '+and(x.more?names.concat(x.more):names)+'.');return false;}
module.exports=known;

if(require.main===module&&process.argv.includes('--selftest')){const cp=require('child_process'),path=require('path'),R=path.join(__dirname,'..','regress');let ok=0,no=0;
  const say=(t,s,d)=>{t?ok++:no++;console.log((t?'PASS ':'FAIL ')+s+(t?'':'  '+JSON.stringify(d)));};
  // the rule
  {const ask=(v,names,o)=>{const out=[],was=process.env.CT_SWITCH_NAMES_TRY;if(v===null)delete process.env.CT_SWITCH_NAMES_TRY;else process.env.CT_SWITCH_NAMES_TRY=v;const r=known({say:(t,m)=>out.push((t?'PASS ':'FAIL ')+m)},'CT_SWITCH_NAMES_TRY',names,o);if(was===undefined)delete process.env.CT_SWITCH_NAMES_TRY;return (r?'goes on':'ends')+(out.length?' | '+out.join(' | '):'');},A=['drill','play','drill-top'];
   const got=[ask(null,A),ask('',A),ask('play',A),ask('play,drill',A),ask('ply',A),ask('play,ply,dril',A),ask('dri',A),ask('dri',A,{starts:true}),ask('w360',A,{also:(n)=>n==='w360',more:'the sizes'}),ask('w361',A,{also:(n)=>n==='w360',more:'the sizes'})];
   const no1='and this test knows only drill, play and drill-top.',want=['goes on','goes on','goes on','goes on','ends | FAIL CT_SWITCH_NAMES_TRY asks for "ply", '+no1,'ends | FAIL CT_SWITCH_NAMES_TRY asks for "ply" and "dril", '+no1,'ends | FAIL CT_SWITCH_NAMES_TRY asks for "dri", '+no1,'goes on','goes on','ends | FAIL CT_SWITCH_NAMES_TRY asks for "w361", and this test knows only drill, play, drill-top and the sizes.'];
   want.forEach((w,i)=>say(got[i]===w,'the rule, '+(i+1)+' of '+want.length+': '+w,got[i]));}
  // the five tests, and gate 368 with gate 196's switch: [file, switch, what is asked, what it knows]
  for(const [f,k,v,has] of [['120-coach-sentence-fits-portrait','CT_U_GEOS','375x71',/ knows only 375x761 and 375x730\.$/],['121-coach-sentence-clamps-small','CT_U_GEOS','375x761',/ knows only 320x568 and 761x375 landscape\.$/],['172-icon-rows-one-style','CT_G172_ONLY','puzle-short',/ knows only play-live, .*strategy-top.* and menu-share\.$/],
    ['196-newest-move-in-view','CT_196_PARTS','drils',/ knows only drill, play and review\.$/],['196-newest-move-in-view','CT_196_GEOS','kunal716',/ knows only kunal761, se and land\.$/],['368-newest-move-in-view-sideways','CT_196_PARTS','reviews',/ knows only drill, play and review\.$/],
    ['344-board-at-one-height','CT_G990_ONLY','q91',/ knows only review, .* q19 and q21\.$/],['344-board-at-one-height','CT_G990_GEOS','kunal716',/ knows only kunal761, app, 390, se and the other sizes of gates\/lib\.js\.$/]]){
    const env=Object.assign({},process.env,{[k]:v}),r=cp.spawnSync(process.execPath,[path.join(R,f+'.js')],{env,encoding:'utf8',timeout:60000}),L=String(r.stdout).split('\n'),bad=L.filter(l=>l.startsWith('FAIL ')).map(l=>l.replace(/\s+\[.*\]$/,'')),good=L.filter(l=>l.startsWith('PASS ')).length;
    say(r.status>0&&bad.length===1&&bad[0].startsWith('FAIL '+k+' asks for "'+v+'", and this test')&&has.test(bad[0])&&good===0&&!/^\s+toolchain: /m.test(r.stdout)/* printed when a browser starts */,f.split('-')[0]+' with '+k+'='+v+' ends with '+r.status+', with no line of a check and no browser: '+(bad[0]||'nothing said').slice(5,170),{status:r.status,bad,good,err:String(r.stderr).slice(0,300)});}
  console.log('switch-names: '+ok+' pass, '+no+' fail');process.exit(no?1:0);}
