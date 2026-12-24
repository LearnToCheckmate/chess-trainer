  const evalCacheAll=()=>{try{const o=skMap(skObj)(JSON.parse(localStorage.getItem('ct_evalcache')||'{}'));return o===SK_BAD?{}:o;}catch(e){return {};}};   /* HM12: one bad entry made every later write of this cache fail (its sort by age reads each entry), so no review was kept again */
  const evalCacheGet=(k)=>{try{const all=evalCacheAll();const v=all[k];if(!v)return null;v.at=Date.now();try{localStorage.setItem('ct_evalcache',JSON.stringify(all));}catch(e){}return v;}catch(e){return null;}};
  const evalCacheSet=(k,v)=>{try{const all=evalCacheAll();all[k]={...v,at:Date.now()};
  const anaPartGet=(k)=>{const v=anaPartAll()[k];return (v&&v.r)?v.r:{};};
  const anaPartDrop=(k)=>{try{const all=anaPartAll();if(!all[k])return;delete all[k];localStorage.setItem('ct_anapart',JSON.stringify(all));}catch(e){}};
