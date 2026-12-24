/* ios/shell/shell.js - what the iPhone app adds to the web app. The first script of the page, before the app. [WB7, batch 18 #557, builder seat B16]
   The app itself is the website's, byte for byte; everything that is different inside an iPhone app is in this file, in auth.js beside it and in
   ShellPlugin.swift. window.CTShellSwitch, written in front of this by ios/build-web.js, holds ios/switches.json.

   1. The app takes itself for the one on the Home Screen, which it is like in every way that counts: full screen, no browser around it. So nothing in
      it speaks of adding it to the Home Screen.
   2. A link that leads out of the app opens in the phone's own browser sheet over the app, with Done to come back. A page of the app's own (privacy,
      terms) opens in a sheet here, from the copy inside the app, so it reads with no network too.
   3. An address the app gives out (Share, an invite link) is the website's: whoever gets it may not have the app.
   4. A lesson's YouTube video plays in the browser sheet: YouTube's player takes no page that is not on a website (its error 153).
   5. Signing in goes through the phone's own sheet, Google's and Apple's. While both are off the app says that sign in is not available, as it does
      wherever it is not. Google's is on when its number for this app stands in ios/switches.json. Apple's has ONE switch for the website and the
      apps together, appleSignIn in the website's index.html; ios/build-web.js reads it from there and writes it into CTShellSwitch. [WB8]
   6. Where a US state asks for it, the page is given the age group Apple shares, by the message the app listens for from any store's app, so nothing in the
      website's files knows this one. Off while "ageRange" in ios/switches.json is false. [WB13] */
(function(){ 'use strict';
  if(window.CTShell)return;
  var SW=window.CTShellSwitch||{},phone=function(){var c=window.Capacitor;return (c&&c.Plugins&&c.Plugins.Shell)||null;};

  // 1. the Home Screen app's own sign, and a screen that is exactly the app's window: the index page's repair for a page that stops short of the
  //    screen (html.ct-fullh) has nothing to repair here, also in a window on an iPad
  var is=function(o,k,f){try{Object.defineProperty(o,k,{configurable:true,get:f});}catch(e){}};
  is(navigator,'standalone',function(){return true;});
  is(window.screen,'width',function(){return window.innerWidth;});is(window.screen,'height',function(){return window.innerHeight;});

  // 2. links
  var at=function(u){try{return new URL(u,document.baseURI);}catch(e){return null;}};
  var ours=function(x){return x.protocol===location.protocol&&x.host===location.host;};
  var outside=function(u){var x=at(u);return x&&(x.protocol==='https:'||x.protocol==='http:')&&!ours(x)?x.href:null;};
  var ownPage=function(u){var x=at(u);return x&&ours(x)&&/\/[\w-]+\.html$/.test(x.pathname)&&!/\/index\.html$/.test(x.pathname)?x.href:null;};
  function open(url){var p=phone();if(!p||!p.open)return Promise.reject(new Error('no phone'));return Promise.resolve(p.open({url:url}));}
  function go(url){open(url).catch(function(){});}

  var sheet=null;
  function closePage(){if(!sheet)return;var s=sheet;sheet=null;document.removeEventListener('keydown',s.key,true);s.box.remove();try{if(s.back&&s.back.isConnected)s.back.focus({preventScroll:true});}catch(e){}}
  function page(url){closePage();var safe=[0,0];try{var o=(localStorage.getItem('ct_safe')||'').split(',').map(Number);if(o.length===2&&o[0]>=0&&o[1]>=0)safe=o;}catch(e){}   /* ct_safe: the tests' stand-in for the phone's insets */
    var box=document.createElement('div'),bar=document.createElement('div'),name=document.createElement('div'),done=document.createElement('button'),frame=document.createElement('iframe');
    box.setAttribute('data-ct','shell-page');box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-label','Page');
    box.style.cssText='position:fixed;inset:0;z-index:2147483000;display:flex;flex-direction:column;box-sizing:border-box;background:#0f1217;padding:max(env(safe-area-inset-top,0px),'+safe[0]+'px) env(safe-area-inset-right,0px) 0 env(safe-area-inset-left,0px)';
    bar.style.cssText='flex:none;display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:52px;padding:0 8px 0 16px;border-bottom:1px solid rgba(255,255,255,.14);color:#fff;font:600 17px/1.2 -apple-system,BlinkMacSystemFont,system-ui,sans-serif';
    name.style.cssText='min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap';
    done.type='button';done.textContent='Done';done.setAttribute('data-ct','shell-page-done');done.style.cssText='flex:none;min-width:64px;min-height:44px;border:none;background:transparent;color:#6ea8fe;font:700 17px/1 -apple-system,BlinkMacSystemFont,system-ui,sans-serif;cursor:pointer';
    frame.title='Page';frame.style.cssText='flex:1;min-height:0;width:100%;border:0;background:#0f1217';
    done.onclick=closePage;
    /* the page's own links: back to the app closes the sheet, a link out opens the browser sheet, an address for mail is the phone's */
    frame.onload=function(){try{var d=frame.contentDocument;name.textContent=(d.title||'').replace(/\s*[\u00b7|].*$/,'');box.setAttribute('aria-label',name.textContent||'Page');d.documentElement.style.paddingBottom='max(env(safe-area-inset-bottom,0px),'+safe[1]+'px)';
        d.addEventListener('click',function(e){var a=e.target&&e.target.closest?e.target.closest('a[href]'):null;if(!a)return;var h=a.getAttribute('href'),x=null;try{x=new URL(h,d.baseURI);}catch(_e){return;}
          if(ours(x)&&/\/(index\.html)?$/.test(x.pathname)){e.preventDefault();closePage();}
          else if(outside(x.href)){e.preventDefault();go(x.href);}
          else if(x.protocol==='mailto:'||x.protocol==='tel:'){e.preventDefault();location.href=x.href;}},true);}catch(e){}};
    bar.appendChild(name);bar.appendChild(done);box.appendChild(bar);box.appendChild(frame);
    var key=function(e){if(e.key==='Escape'){e.preventDefault();e.stopPropagation();closePage();}};
    sheet={box:box,back:document.activeElement,key:key};document.addEventListener('keydown',key,true);document.body.appendChild(box);frame.src=url;done.focus({preventScroll:true});}

  document.addEventListener('click',function(e){if(e.defaultPrevented||(sheet&&sheet.box.contains(e.target)))return;var a=e.target&&e.target.closest?e.target.closest('a[href]'):null;if(!a||a.hasAttribute('download'))return;
    var h=a.getAttribute('href'),o=outside(h),p=o?null:ownPage(h);if(o){e.preventDefault();go(o);}else if(p){e.preventDefault();page(p);}},true);
  var open0=window.open;
  window.open=function(u){var o=u?outside(u):null,p=u&&!o?ownPage(u):null;if(o){go(o);return null;}if(p){page(p);return null;}return open0?open0.apply(window,arguments):null;};

  // 3. addresses that leave the app
  var here=location.protocol+'//'+location.host+'/',site=SW.site||'';
  var give=function(t){return site&&typeof t==='string'?t.split(here+'index.html').join(site).split(here).join(site):t;};
  try{var c=navigator.clipboard,w0=c&&c.writeText;if(w0)c.writeText=function(t){return w0.call(c,give(t));};}catch(e){}
  if(navigator.share){var s0=navigator.share;try{navigator.share=function(d){d=Object.assign({},d);if(d.url)d.url=give(new URL(d.url,location.href).href);if(d.text)d.text=give(d.text);return s0.call(navigator,d);};}catch(e){}}

  // 4. a YouTube box holds one button instead of the player
  var tube=/^https:\/\/www\.youtube(?:-nocookie)?\.com\/embed\/([\w-]+)/;
  function video(f){if(f.srcdoc||!tube.test(f.getAttribute('src')||''))return;
    f.addEventListener('load',function(){try{var b=f.contentDocument.querySelector('button');if(b)b.onclick=function(){var id=tube.exec(f.getAttribute('src')||'');if(id)go('https://www.youtube.com/watch?v='+id[1]);};}catch(e){}});
    f.srcdoc='<!doctype html><meta charset="utf-8"><style>body{margin:0;height:100vh;display:grid;place-items:center;background:#000}button{min-height:48px;padding:0 22px;border:0;border-radius:12px;background:#fff;color:#111;font:700 17px -apple-system,BlinkMacSystemFont,system-ui,sans-serif}</style><button type="button">Play on YouTube</button>';}
  new MutationObserver(function(l){l.forEach(function(m){m.addedNodes.forEach(function(n){if(n.nodeType!==1)return;if(n.tagName==='IFRAME')video(n);else n.querySelectorAll('iframe').forEach(video);});});}).observe(document.documentElement,{childList:true,subtree:true});

  // 5. signing in: {idToken, accessToken, nonce} from the phone's own sheet, or a refusal with a code the app has words for
  var CODES={cancelled:'auth/popup-closed-by-user',offline:'auth/network-request-failed'};
  function signIn(kind){var p=phone(),f=p&&p[kind],o=kind==='google'?{clientId:SW.googleClientId}:{};
    if(!f||!on(kind))return Promise.reject({code:'ct/sign-in-off'});
    return Promise.resolve(f.call(p,o)).catch(function(e){throw {code:CODES[e&&e.code]||'ct/sign-in-failed',message:String((e&&e.message)||'')};});}
  function on(kind){return kind==='google'?!!SW.googleClientId:kind==='apple'?SW.appleSignIn===true:false;}
  /* asked by the page where it gets ready to fetch Google's files, before the app starts: with no way to sign in there is no account, no sync and no
     online game. The account is taken away here, the page asks for none of Google's files, and the app says itself that sign in is not available. */
  function cloudOn(){if(on('google')||on('apple')){try{window.CTCloud.appleSignIn=on('apple');}catch(e){}return true;}try{delete window.CTCloud;}catch(e){}window.CTCloud=undefined;return false;}
  // 6. the age group Apple shares, where a law makes an app read it: handed to the page as it comes, kept nowhere here. The page has loaded, so the app listens (chess.jsx, AGE)
  function age(){var p=phone();return SW.ageRange===true&&p&&p.age?Promise.resolve(p.age()):Promise.resolve(null);}
  window.addEventListener('load',function(){age().then(function(m){if(!m)return;var c=new MessageChannel();window.dispatchEvent(new MessageEvent('message',{origin:location.origin,ports:[c.port2]}));c.port1.postMessage(JSON.stringify(m));}).catch(function(){});});
  window.CTShell={app:'ios',open:go,page:page,closePage:closePage,signIn:signIn,signInOn:on,cloudOn:cloudOn};
})();
