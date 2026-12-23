'use strict';
// BR11: print a position (FEN) as a small board, for reading the extras by eye. usage: node board.js "<fen>" ...
const show=(fen)=>{const rows=fen.split(' ')[0].split('/');let s='';rows.forEach((r,i)=>{let l=(8-i)+' ';for(const ch of r){if(/\d/.test(ch))l+='. '.repeat(+ch);else l+=ch+' ';}s+=l+'\n';});return s+'  a b c d e f g h   '+(fen.split(' ')[1]==='w'?'White':'Black')+' to move';};
if(require.main===module)for(const f of process.argv.slice(2))console.log(show(f)+'\n');
module.exports={show};
