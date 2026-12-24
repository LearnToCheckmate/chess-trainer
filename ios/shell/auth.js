/* ios/shell/auth.js - stands where the website loads Google's sign in file. [WB7, WB8; batch 18 #557, builder seat B16]
   Everything is that file's own (./firebase/firebase-auth.js) but the calls that open a web window: Google refuses its sign in page inside an app, and
   a page inside an app cannot open a window. Here they ask the phone's own sheet for a token (shell.js, ShellPlugin.swift) and go on with that, so the
   app's code is the website's, line for line, whichever way it asks: signing in, confirming before an account is deleted, adding the other way to sign
   in to an account.
   APPLE'S WAY [WB8] differs from the website's in two things, both because the phone hands over less than Apple's web page does:
   - the name. Apple gives it with the first sign in only, and to the phone's sheet only; it is written into the account here, once.
   - the token that is taken back when an account is deleted. The website gets one to hand to the service; the phone's sheet gives a code instead, so
     the service is asked with that code (the request Google's own iPhone files make: RevokeTokenRequest.swift, token type 3, read 24 Dec 2026). */
export * from './firebase/firebase-auth.js';
import {initializeAuth,indexedDBLocalPersistence,browserLocalPersistence,GoogleAuthProvider,OAuthProvider,signInWithCredential,reauthenticateWithCredential,linkWithCredential,updateProfile} from './firebase/firebase-auth.js';

/* the website's getAuth also loads the helper for web windows from Google's server, and waits for it: inside an app it never answers */
let key='';
export function getAuth(app){try{key=String((app&&app.options&&app.options.apiKey)||'');}catch(e){}return initializeAuth(app,{persistence:[indexedDBLocalPersistence,browserLocalPersistence]});}

let appleCode=null;   /* the code of the last Apple sheet, for taking Apple's token back; never stored */
async function ask(provider){
  const kind={'google.com':'google','apple.com':'apple'}[provider&&provider.providerId];
  if(!kind)throw {code:'auth/operation-not-supported-in-this-environment'};
  const t=await window.CTShell.signIn(kind);
  if(kind==='apple'&&t.code)appleCode=t.code;
  return {kind,name:kind==='apple'?String(t.name||'').trim():'',cred:kind==='google'?GoogleAuthProvider.credential(t.idToken,t.accessToken||null):new OAuthProvider('apple.com').credential({idToken:t.idToken,rawNonce:t.nonce})};
}
const named=async(r,x)=>{try{if(x.name&&r&&r.user&&!r.user.displayName)await updateProfile(r.user,{displayName:x.name});}catch(e){}return r;};
const signIn=async(auth,provider)=>{
  try{const x=await ask(provider);return await named(await signInWithCredential(auth,x.cred),x);}
  finally{try{localStorage.removeItem('ct_signin_redirect');}catch(e){}}   /* the website's mark for "left for Google's page": nobody left */
};
export const signInWithPopup=signIn,signInWithRedirect=signIn;
export async function getRedirectResult(){return null;}
export async function reauthenticateWithPopup(user,provider){const x=await ask(provider);return reauthenticateWithCredential(user,x.cred);}
export async function linkWithPopup(user,provider){const x=await ask(provider);return named(await linkWithCredential(user,x.cred),x);}
export async function revokeAccessToken(auth){
  const code=appleCode,u=auth&&auth.currentUser;appleCode=null;
  if(!code||!u||!key)throw {code:'ct/no-apple-code'};
  const r=await fetch('https://identitytoolkit.googleapis.com/v2/accounts:revokeToken?key='+encodeURIComponent(key),{method:'POST',headers:{'Content-Type':'application/json'},referrerPolicy:'no-referrer',
    body:JSON.stringify({providerId:'apple.com',tokenType:'3',token:code,idToken:await u.getIdToken()})});
  if(!r.ok)throw {code:'ct/apple-token-not-taken-back'};
}
