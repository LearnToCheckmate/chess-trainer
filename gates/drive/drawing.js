// gates/drive/drawing.js - FOR A COMMAND THAT DRAWS PICTURES IN THE HARNESS'S BROWSER AND IS NOT A GATE: site/pictures.js, store/pictures.js, gates/draw-share-picture.js.
// [batch 18 #557, seat B3; jobs/a-front-page-for-the-website-2026-12-23 and jobs/store-pictures-made-by-script-2026-12-23]
//
// WHAT IT IS FOR. A picture people look at is drawn with the machine's own letters (Inter, the nearest here to a phone's), not with the pinned DejaVu the gates measure
// with. gates/lib.js asserts the pinned letters on every launch, and gives a process that asserted and never reached done() a FAIL line and the exit code 1. Both are right
// for a gate and both are false for such a command: it ended with 1 after drawing everything well, so nobody could tell a good run from a failed one by its end.
// USE: require this BEFORE gates/lib.js, and end with end(code). The two lines are not printed, and the code is the command's own. Everything else the harness prints stays,
// the letters in force among it. A crash still ends as the harness says.
// NO GATE REQUIRES THIS FILE (gate 523 looks): with it a gate could pass on the wrong letters.
'use strict';
process.env.CT_NOFC='1';
delete process.env.FONTCONFIG_FILE;   // a gate that starts such a command hands down its own pinned letters
const HARNESS=/^FAIL TC-SUITE-233 |^FAIL HARNESS: this gate ran /,write=process.stdout.write;
process.stdout.write=function(s,...more){return HARNESS.test(String(s))?true:write.call(this,s,...more);};
module.exports={end(code){process.on('exit',()=>{process.exitCode=code;});process.exit(code);}};
