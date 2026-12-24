// node claude/agents/ts11/put-sets.js : writes TAC_OWN and TAC_SETS into chess.jsx from sets.json (TS11, batch 18, B14). The order of sets.json's `own` is the app's t number.
const fs=require('fs'),path=require('path');const ROOT=path.join(__dirname,'..','..','..');const J=JSON.parse(fs.readFileSync(path.join(__dirname,'sets.json'),'utf8'));
const ORDER=['Fork','Pin','Skewer','Discovered check','Back-rank mate','Smothered mate','Double attack','Pawn fork','Double check','Hanging piece','Deflection','Decoy','Discovered attack'];
const ix={};J.own.forEach((o,i)=>{if(ix[o.k]!==undefined)throw new Error('twice in own: '+o.k);ix[o.k]=i;});
const own=J.own.map(o=>{const r={f:o.f,s:o.s,y:o.y,r:o.r};if(o.n2)r.n=o.n2;return r;});
const sets=ORDER.map(n=>{const a=J.sets[n];if(!Array.isArray(a)||a.length!==10)throw new Error(n+': not ten');return a.map(id=>{if(id[0]!=='@')return id;if(ix[id.slice(1)]===undefined)throw new Error('no such own position: '+id);return 't'+ix[id.slice(1)];});});
const p=path.join(ROOT,'chess.jsx');let s=fs.readFileSync(p,'utf8');
const a=s.indexOf('\nconst TAC_OWN='),b=s.indexOf('\nconst TAC_MANY=');if(a<0||b<a)throw new Error('TAC_OWN or TAC_MANY not found');
const text='\nconst TAC_OWN=[\n'+own.map(o=>' '+JSON.stringify(o)).join(',\n')+'];\nconst TAC_SETS=[\n'+sets.map(x=>' '+JSON.stringify(x)).join(',\n')+'];';
s=s.slice(0,a)+text+s.slice(b);fs.writeFileSync(p,s);console.log('written: '+own.length+' positions of our own, '+sets.length+' sets');
