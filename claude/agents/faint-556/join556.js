// join556.js: per-row before/after for the 110-row list (x 2 skins). usage: node join556.js > faint-556.tsv
// before1 = the 16 Nov sweep ratio (row_old_ratio, from the list); before2 = the 8 Dec #555 reading (faint-555.tsv ratio_min, trial ec5c3e177d45);
// after = this sweep on the #556 head bundle (sweep-556.jsonl via match556.js). A reading with ancestor opacity <1 may be a fade caught at 500 ms.
const fs=require('fs'),d=__dirname;
const rd=f=>fs.readFileSync(f,'utf8').split('\n').filter(Boolean).map(l=>l.split('\t'));
const a=rd(d+'/after-556.tsv'),b=rd('/dev/stdin'.replace('/dev/stdin',d+'/../faint-555/faint-555.tsv'));
const out=['kind\ttext\tdata_ct\tskin\tneed\tbefore_16nov\tbefore_8dec_min\tafter_head_min\tafter_state\tafter_fg\tmeets_after\tverdict'];
for(let i=1;i<a.length;i++){const x=a[i],y=b[i];
  const nf=/NOT FOUND/.test(x[5]);
  out.push([x[0],x[1],x[2],x[3],x[8]||y[8],x[13],y[7]||'-',nf?'-':x[7],x[4],x[9],nf?'not found':x[12],nf?x[5].replace(/^NOT FOUND \((.*)\)$/,'NOT DRAWN on the head: $1'):(x[12]==='NO'?'UNDER the line':(/found by rows556/.test(x[5])?'meets (read by rows556)':'meets'))].join('\t'));}
fs.writeFileSync(d+'/faint-556.tsv',out.join('\n')+'\n');
const c={};for(const r of out.slice(1)){const k=r.split('\t');const s=k[3]+' '+k[11].split(' ')[0];c[s]=(c[s]||0)+1;}console.log(JSON.stringify(c));
