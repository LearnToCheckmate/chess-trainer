// the four legal pages before (e0687c1f) and now, whole pages, at 375x761, 320x568, 820x1180 and 1280x800: the same picture, byte for byte (WB1's close line 3)
const W='/home/user/chess-trainer/.claude/worktrees/agent-acea97fecb5cb5c5d',D=__dirname;const fs=require('fs'),path=require('path'),crypto=require('crypto');
process.env.FONTCONFIG_FILE=W+'/gates/fonts.conf';const pw=require('/opt/node22/lib/node_modules/playwright');const md5=b=>crypto.createHash('md5').update(b).digest('hex').slice(0,12);
(async()=>{const T0=Date.now();const br=await pw.chromium.launch({headless:true});let same=0,diff=0;
  for(const [w,h] of [[375,761],[320,568],[820,1180],[1280,800]]){const ctx=await br.newContext({viewport:{width:w,height:h},isMobile:w<900,hasTouch:w<900});const p=await ctx.newPage();
    for(const f of ['privacy','terms','refund','delete-account']){const r=[];for(const d of [path.join(D,'before'),W]){await p.goto('file://'+path.join(d,f+'.html'));await p.evaluate(()=>document.fonts.ready);const b=await p.screenshot({fullPage:true});r.push([md5(b),await p.evaluate(()=>document.title+document.body.innerText)]);
        fs.writeFileSync(path.join(D,'px','legal-'+w+'-'+f+'-'+(d===W?'after':'before')+'.png'),b);}
      const ok=r[0][0]===r[1][0]&&r[0][1]===r[1][1];ok?same++:diff++;console.log((ok?'SAME ':'DIFF ')+w+'x'+h+' '+f+'  picture '+r[0][0]+' '+r[1][0]+'  words '+(r[0][1]===r[1][1]?'equal':'NOT equal'));}
    await ctx.close();}
  await br.close();console.log('legal pages the same, before and after: '+same+' of '+(same+diff)+' ('+Math.round((Date.now()-T0)/1000)+' s)');process.exit(diff?1:0);})().catch(e=>{console.error(e);process.exit(2);});
