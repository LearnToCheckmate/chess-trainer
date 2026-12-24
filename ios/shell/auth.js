/* ios/shell/auth.js - stands where the website loads Google's sign in file. [WB7, batch 18 #557, builder seat B16]
   Everything is that file's own (./firebase/firebase-auth.js) but the four calls that open a web window: Google refuses its sign in page inside an app, and
   a page inside an app cannot open a window. Here they ask the phone's own sheet for a token (shell.js, ShellPlugin.swift) and sign in with that, so the
   app's code is the website's, line for line, whichever way it asks. */
export * from './firebase/firebase-auth.js';
import {initializeAuth,indexedDBLocalPersistence,browserLocalPersistence,GoogleAuthProvider,OAuthProvider,signInWithCredential,reauthenticateWithCredential} from './firebase/firebase-auth.js';

/* the website's getAuth also loads the helper for web windows from Google's server, and waits for it: inside an app it never answers */
export function getAuth(app){return initializeAuth(app,{persistence:[indexedDBLocalPersistence,browserLocalPersistence]});}

async function token(provider){
  const kind={'google.com':'google','apple.com':'apple'}[provider&&provider.providerId];
  if(!kind)throw {code:'auth/operation-not-supported-in-this-environment'};
  const t=await window.CTShell.signIn(kind);
  return kind==='google'?GoogleAuthProvider.credential(t.idToken,t.accessToken||null):new OAuthProvider('apple.com').credential({idToken:t.idToken,rawNonce:t.nonce});
}
const signIn=async(auth,provider)=>{
  try{return await signInWithCredential(auth,await token(provider));}
  finally{try{localStorage.removeItem('ct_signin_redirect');}catch(e){}}   /* the website's mark for "left for Google's page": nobody left */
};
export const signInWithPopup=signIn,signInWithRedirect=signIn;
export async function getRedirectResult(){return null;}
export async function reauthenticateWithPopup(user,provider){return reauthenticateWithCredential(user,await token(provider));}
