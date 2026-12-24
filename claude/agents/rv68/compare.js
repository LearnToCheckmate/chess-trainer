'use strict';
// RV68 compare.js - every review of twice.js against the one-engine numbers of the same game searched in node (Quick: ../brilliant/br11/out/app16.jsonl) and against the other runs of it:
// how many positions hold another number, how many moves another grade.   usage: BR11_DATA=<folder> node compare.js <twice.jsonl>...
const fs=require('fs');const B=require('../brilliant/br8/lib8.js'),E=B.engine(null);const rows=[];for(const f of process.argv.slice(2))for(const l of fs.readFileSync(f,'utf8').split('\n'))if(l.trim())rows.push(JSON.parse(l));
const ref={};for(const g of B.games42(E).games)ref[g.gid]=g;const J=JSON.stringify,T={};const add=(k,o)=>{const t=T[k]=T[k]||{games:0,pos:0,num:0,moves:0,grades:0,l:[]};for(const x of Object.keys(o))if(x==='l')t.l.push(...o.l);else t[x]+=o[x];};
const nums=(a,b,id)=>{let pos=0,num=0;const N=a.evW.length;for(let i=0;i<N;i++){pos++;if(a.evW[i]!==b.evW[i]||(a.ev2W[i]==null?null:a.ev2W[i])!==(b.ev2W[i]==null?null:b.ev2W[i])||(i<N-1&&(a.bU[i]!==b.bU[i]||(a.aU[i]||null)!==(b.aU[i]||null))))num++;}return {pos,num};};
const by={};for(const r of rows){(by[r.id+'|'+r.lv]=by[r.id+'|'+r.lv]||[]).push(r);
  if(r.lv===0&&ref[r.id])add('Quick, '+r.pool+' engine(s) in the app against one engine in node',{games:1,...nums(r,ref[r.id])});}
for(const k in by){const a=by[k];for(let i=1;i<a.length;i++){const x=a[0],y=a[i],l=[];x.labels.forEach((v,j)=>{if(v!==y.labels[j])l.push(x.id+' move '+(Math.floor(j/2)+1)+(j%2?'...':'.')+' '+v+' / '+y.labels[j]);});
    add(['Quick','Deep','Deeper','Deepest'][x.lv]+', '+x.pool+' engine(s) against '+y.pool+' in the app',{games:1,...nums(x,y),moves:x.labels.length,grades:l.length,l});if(J(x.ag)!==J(y.ag))add('second look differs',{games:1,l:[k]});}}
for(const k in T){const t=T[k];console.log(k+': '+t.games+' game(s), '+t.pos+' positions, '+t.num+' with another number'+(t.moves?'; '+t.moves+' moves, '+t.grades+' with another grade':'')+(t.l.length?' ('+t.l.slice(0,6).join('; ')+')':''));}
