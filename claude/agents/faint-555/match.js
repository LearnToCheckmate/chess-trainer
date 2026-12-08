const fs=require('fs');
const rows=fs.readFileSync('../claude/BATCH13-PREP/faint-text-to-fix-all.tsv','utf8').split('\n').filter(Boolean).map(l=>l.split('\t'));
const H=rows.shift();const R=rows.map(r=>Object.fromEntries(H.map((h,i)=>[h,r[i]])));
const runs=fs.readFileSync('out-sweep/sweep.jsonl','utf8').split('\n').filter(Boolean).map(JSON.parse);
console.error('runs',runs.length,'ok',runs.filter(r=>r.ok).length);
const hdr=['kind','text','data_ct','skin','state_found','status','ratio_flat','ratio_min','need','fg','bg','font_px','meets','row_old_ratio','in_first_30'];
const out=[hdr.join('\t')];const sum={};
for(const row of R){
 const screens=[...new Set((row.screens||'').split(/;\s*/).map(s=>s.replace(/\s*\(\+\d+ more\)/,'').trim()).filter(Boolean))];
 const statesOf=new Set(screens.map(s=>s.replace('.','|')));
 const t=row.text.trim().replace(/^Build #\d+ .*$/,'Build #');const cts=(row.data_ct||'').split('/').filter(Boolean);
 for(const skin of ['1','0']){
  const name=skin==='1'?'Classic':'Playful';
  const S=sum[name]=sum[name]||{nf:0,pass:0,fail:0};
  const match=it=>{const a=it.t.trim().replace(/^Build #\d+ .*$/,'Build #');
    if(cts.length&&cts.includes(it.ct))return true;
    return a===t||(t.length>=20&&a.startsWith(t.slice(0,40)))||(a.length>=20&&t.startsWith(a.slice(0,40)));};
  const hits=[];let searched=0;
  for(const r of runs){if(!r.ok||r.skin!==skin)continue;searched++;
    const inRow=statesOf.has(r.mod+'|'+r.state);
    for(const it of r.items||[])if(match(it))hits.push({r,it,inRow});}
  const pref=hits.filter(h=>h.inRow);const use=pref.length?pref:hits;
  if(!use.length){S.nf++;out.push([row.kind[0],t,row.data_ct,name,'-','NOT FOUND (searched '+searched+' states, kunal761)','','',row.need,'','','','',row.ratio,row.in_first_30].join('\t'));continue;}
  use.sort((a,b)=>a.it.min-b.it.min);const w=use[0];const meets=w.it.min>=parseFloat(row.need);
  S[meets?'pass':'fail']++;
  out.push([row.kind[0],t,row.data_ct,name,w.r.mod+'.'+w.r.state+(pref.length?'':' (not a listed screen)'),'found x'+use.length,w.it.flat,w.it.min,row.need,w.it.fg+(w.it.op<1?' op'+w.it.op:''),w.it.bg,w.it.fs,meets?'yes':'NO',row.ratio,row.in_first_30].join('\t'));
 }
}
fs.writeFileSync('faint-555.tsv',out.join('\n')+'\n');console.log(JSON.stringify(sum));
