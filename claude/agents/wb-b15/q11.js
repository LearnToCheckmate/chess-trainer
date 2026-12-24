'use strict';
// B15: the two versions of the store texts as somebody meets them on a phone, for the question to Kunal. A plain drawing of ours, not a store's own page.
const W=require('path').join(__dirname,'..','..','..')+'/';const L=require(W+'gates/lib');   // the checkout this file stands inconst fs=require('fs');const T=JSON.parse(fs.readFileSync(W+'store/texts/texts.json','utf8'));const S=JSON.parse(fs.readFileSync(W+'app-settings.json','utf8'));const OUT=process.env.OUT;
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');const nm=s=>esc(s.replace(/\{name\}/g,S.name));
const page=(v)=>`<!doctype html><meta charset=utf-8><style>*{box-sizing:border-box}body{margin:0;width:375px;background:#f4f5f7;color:#14181f;font:15px/1.45 'Segoe UI',system-ui,sans-serif}.k{font-size:13px;font-weight:700;color:#5b6675;margin:14px 16px 5px}.c{background:#fff;border-radius:16px;margin:0 12px;padding:13px 14px;box-shadow:0 1px 3px rgba(0,0,0,.12)}.r{display:flex;gap:13px;align-items:center}.r img{width:66px;height:66px;border-radius:15px}.n{font-size:20px;font-weight:800;line-height:1.2}.s{color:#4b5563;margin-top:3px;font-size:15px}.f{white-space:pre-wrap;font-size:14.5px;line-height:1.42}h1{font-size:17px;margin:14px 16px 0}</style>
<h1>Version ${v.id}: ${esc(v.title)}</h1><div class=k>App Store: name and subtitle</div><div class="c r"><img src="${process.env.ICON}"><div><div class=n>${nm(v.name)}</div><div class=s>${nm(v.subtitle)}</div></div></div>
<div class=k>Google Play: name and short description</div><div class="c r"><img src="${process.env.ICON}"><div><div class=n>${nm(v.name)}</div><div class=s>${nm(v.short)}</div></div></div>
<div class=k>Both stores: how the long text begins</div><div class="c f">${v.full.map(x=>nm(x.t)).join('\n')}</div>`;
L.run(async()=>{process.env.ICON='data:image/png;base64,'+fs.readFileSync(W+'icon-192.png').toString('base64');
  const b=await L.launch({geo:'kunal761',name:'b15-q11',store:{}});
  for(const v of T.versions){await b.page.setContent(page(v),{waitUntil:'load'});await b.settle(300);const m=await b.page.evaluate(()=>({sw:document.documentElement.scrollWidth,h:document.documentElement.scrollHeight,min:Math.min(...[...document.querySelectorAll('body *')].filter(e=>[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim())&&!/STYLE/.test(e.tagName)).map(e=>parseFloat(getComputedStyle(e).fontSize)))}));
    const cdp=await b.ctx.newCDPSession(b.page);const r=await cdp.send('Page.captureScreenshot',{format:'png',captureBeyondViewport:true,clip:{x:0,y:0,width:375,height:Math.max(761,Math.ceil(m.h)+12),scale:2}});fs.writeFileSync(OUT+'/q11-version-'+v.id+'.png',Buffer.from(r.data,'base64'));await cdp.detach();
    L.say(m.sw<=375&&m.min>=12,'version '+v.id+' drawn, '+m.h+' tall, smallest letters '+m.min,m);}
  await b.close();
},'b15-q11');
