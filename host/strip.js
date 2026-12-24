// host/strip.js - TAKES OUR OWN REMARKS OUT OF THE FILES A PHONE LOADS. [WB15, batch 18 #557, builder seat B29]
//
// The page, the worker, the lessons and the legal pages carry remarks beside their lines: which job a line is from, what Kunal said, which test holds it. They are for us. The folder that
// goes to the host (host/build.js) holds none of them: js(), css() and html() give the same file without its remarks.
// NOT FOR app.js AND THE ENGINE: the bundler has taken our remarks out of app.js already, and what is left in these two are other people's license lines, which have to stay.
// THE SAME PROGRAM, SHOWN AND NOT HOPED: this reads a program as far as it must to tell a remark from a "/" in a text, a pattern or a division. Whether it did is not taken on trust: gate 614
// (TC-WB15c) gives the file before and the file after to the bundler, which drops remarks in its own way, and the two results have to be the same, letter for letter. host/build.js itself
// only asks that the result still reads as a program, for the machine that runs it has no bundler.
'use strict';
const WORD=/[A-Za-z0-9_$\u0080-\uffff]/;
// a "/" after one of these words, or after one of these signs, begins a pattern; after a name, a number, ")" or "]" it divides
const BEFORE=new Set('return typeof case in of delete void throw new instanceof else do yield await'.split(' '));
function js(src){
  let out='',own=0,prev='',i=0;const n=src.length,deep=[];   // own: from where on in out the last stretch of plain code stands; prev: the last word or sign of code; deep: the braces open inside each ${ }
  const lit=(t)=>{out+=t;own=out.length;};
  const line=()=>{let e=out.length;while(e>own&&(out[e-1]===' '||out[e-1]==='\t'||out[e-1]==='\r'))e--;out=out.slice(0,e);if(out.length&&!(out[out.length-1]==='\n'&&out.length>own))out+='\n';};   // ends a line: no space before it, no empty line after another
  const template=()=>{let j=i;for(;;){const c=src[j];if(c===undefined)throw new Error('a text in ` ` is never closed');if(c==='\\'){j+=2;continue;}
      if(c==='`'){lit(src.slice(i,j+1));i=j+1;prev='`';return;}if(c==='$'&&src[j+1]==='{'){lit(src.slice(i,j+2));i=j+2;prev='{';deep.push(0);return;}j++;}};
  while(i<n){const c=src[i],d=src[i+1];
    if(c==='/'&&d==='/'){while(i<n&&src[i]!=='\n')i++;continue;}
    if(c==='/'&&d==='*'){const e=src.indexOf('*/',i+2);if(e<0)throw new Error('a remark is never closed');const broke=src.slice(i,e).includes('\n');i=e+2;
      if(broke){if(out&&out[out.length-1]!=='\n')line();}else if(out&&WORD.test(out[out.length-1])&&i<n&&WORD.test(src[i]))out+=' ';continue;}
    if(c==='"'||c==="'"){let j=i+1;while(j<n&&src[j]!==c){if(src[j]==='\\')j++;else if(src[j]==='\n')throw new Error('a text in quotes goes over the end of its line');j++;}lit(src.slice(i,j+1));i=j+1;prev=c;continue;}
    if(c==='`'){lit('`');i++;template();continue;}
    if(c==='/'&&(prev===''||BEFORE.has(prev)||/^[(,=:[!&|?{};+\-*%~^<>]$/.test(prev))){let j=i+1,set=false;for(;;){const x=src[j];if(x===undefined||x==='\n')throw new Error('a pattern is never closed');if(x==='\\'){j+=2;continue;}if(x==='[')set=true;else if(x===']')set=false;else if(x==='/'&&!set)break;j++;}
      j++;while(j<n&&/[a-z]/.test(src[j]))j++;lit(src.slice(i,j));i=j;prev=')';continue;}
    if(c==='\n'){line();i++;continue;}
    if(c===' '||c==='\t'||c==='\r'){out+=c;i++;continue;}
    if(WORD.test(c)){let j=i+1;while(j<n&&WORD.test(src[j]))j++;prev=src.slice(i,j);out+=prev;i=j;continue;}
    if(deep.length){if(c==='{')deep[deep.length-1]++;else if(c==='}'){if(deep[deep.length-1]===0){deep.pop();lit('}');i++;template();continue;}deep[deep.length-1]--;}}
    prev=c;out+=c;i++;}
  if(deep.length)throw new Error('a text in ` ` is never closed');
  return out.replace(/^\n+/,'');}
const css=(src)=>src.replace(/"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|\/\*[\s\S]*?\*\//g,(m)=>m.startsWith('/*')?'':m).replace(/[ \t]+$/gm,'').replace(/\n{2,}/g,'\n');
// a page: its remarks go, and those in its own programs and styles; a line that held nothing but a remark goes with it. The words of the page are not touched.
function html(src){const parts=[];
  const t=src.replace(/<!--[\s\S]*?-->|(<script\b[^>]*>)([\s\S]*?)(<\/script\s*>)|(<style\b[^>]*>)([\s\S]*?)(<\/style\s*>)/gi,(m,a,b,c,d,e,f)=>{
    if(a!==undefined)m=a+(/\ssrc\s*=/.test(a)||/\stype\s*=\s*["']?(?!module|text\/javascript|application\/javascript)/i.test(a)?b:js(b))+c;else if(d!==undefined)m=d+css(e)+f;else m='';
    parts.push(m);return '\u0001'+(parts.length-1)+'\u0002';});
  return t.replace(/\n[ \t]*(\u0001(\d+)\u0002[ \t]*)+(?=\n)/g,(m)=>[...m.matchAll(/\u0001(\d+)\u0002/g)].every(x=>parts[+x[1]]==='')?'':m).replace(/\u0001(\d+)\u0002/g,(m,k)=>parts[+k]);}
module.exports={js,css,html};
