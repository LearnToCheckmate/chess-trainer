// gates/drive/lay-lines.js - HOW A SENTENCE BREAKS INTO LINES, WITH NO BROWSER (batch 18, B12: gate 565). The harness draws in DejaVu Sans (gates/fonts.conf), so the widths are read out of that
// font's own file and the text is broken as Chromium breaks it: after a space, before and after a piece icon that is not tied to its move. Kerning is left out (DejaVu has next to none at 13 pixels).
// A page's own measurement is the evidence for a screen; this says the same in node, for the many sentences no page is opened for.
//   width(text, px, bold)                       the width of a run of text in pixels
//   lay(text, {px, first, rest, icons, tied})   the lines: first and rest are the room on the first and on every later line; icons: a piece letter of a move is drawn as an icon one em wide
//                                               (chess.jsx sanTx); tied: the icon keeps its move and its number on one line (sanTx's mode 2)
'use strict';
const fs=require('fs');const DIR='/usr/share/fonts/truetype/dejavu/';
function font(file){const b=fs.readFileSync(DIR+file),n=b.readUInt16BE(4),T={};for(let i=0;i<n;i++){const o=12+16*i;T[b.toString('latin1',o,o+4)]=b.readUInt32BE(o+8);}
  const upm=b.readUInt16BE(T.head+18),nh=b.readUInt16BE(T.hhea+34),adv=(g)=>b.readUInt16BE(T.hmtx+4*Math.min(g,nh-1));   // the font's units to an em; the advance of a glyph
  let at=0;const c=T.cmap,m=b.readUInt16BE(c+2);for(let i=0;i<m;i++){const o=c+b.readUInt32BE(c+8+8*i);if(b.readUInt16BE(o)===4&&!at)at=o;}   // the character map in its format 4, which holds every letter used here
  const sc=b.readUInt16BE(at+6)/2,E=at+14,S=E+2*sc+2,D=S+2*sc,R=D+2*sc;
  const gid=(ch)=>{for(let i=0;i<sc;i++)if(ch<=b.readUInt16BE(E+2*i)){const s=b.readUInt16BE(S+2*i);if(ch<s)return 0;const ro=b.readUInt16BE(R+2*i),d=b.readInt16BE(D+2*i);if(!ro)return (ch+d)&0xffff;const g=b.readUInt16BE(R+2*i+ro+2*(ch-s));return g?(g+d)&0xffff:0;}return 0;};
  const memo=new Map();return (t,px)=>{let w=0;for(const ch of String(t)){const k=ch.codePointAt(0);let a=memo.get(k);if(a===undefined){a=adv(gid(k))/upm;memo.set(k,a);}w+=a;}return w*px;};}
let F=null;const fonts=()=>F||(F={r:font('DejaVuSans.ttf'),b:font('DejaVuSans-Bold.ttf')});
const width=(t,px,bold)=>fonts()[bold?'b':'r'](t,px);
const PIECE=/(^|[^A-Za-z0-9])([KQRBN])(?=[a-h]?[1-8]?x?[a-h][1-8](?:=[QRBN])?[+#]?(?![A-Za-z0-9]))/;
function lay(text,o){const px=o.px||13,sp=width(' ',px),units=[];
  for(const word of String(text).split(' ')){const m=o.icons?PIECE.exec(word):null;if(!m){units.push({w:width(word,px),t:word,sp:1});continue;}
    const at=m.index+m[1].length,pre=word.slice(0,at),rest=word.slice(at+1),icon=px*1.01+width(rest,px);   // the icon is one em wide with .03 and -.02 em beside it
    if(o.tied||!pre)units.push({w:width(pre,px)+icon,t:word,sp:1});else units.push({w:width(pre,px),t:pre,sp:0},{w:icon,t:m[2]+rest,sp:1});}
  const lines=[''];let x=0;for(const u of units){const room=lines.length===1?o.first:o.rest;if(x>0&&x+u.w>room){lines.push('');x=0;}lines[lines.length-1]+=u.t+(u.sp?' ':'');x+=u.w+(u.sp?sp:0);}
  return lines.map(l=>l.trim());}
module.exports={width,lay,DIR};
