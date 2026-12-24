// gates/drive/in-time.js - A COMMAND THAT DRAWS THE APP'S SCREENS STOPS WHEN A PICTURE DOES NOT COME, AND SAYS WHICH ONE. [batch 18 #557, seat B3; jobs/store-pictures-made-by-script-2026-12-23]
// Used by store/pictures.js, site/pictures.js and store/forms/draw.js. A screen that never comes to rest answers nothing: its own script runs without end and every call to the
// page waits for ever, so the command stood still and said nothing (Puzzles on a 13-inch iPad, 24 Dec 2026, until the run line's limit ended it). A picture takes 20 seconds at most.
// USE: inTime(<the picture's file>) when a picture is begun: its minute starts and the one before ends. inTime() when the browser is closed. CT_DRAW_SECS gives another number of seconds.
'use strict';
const SECS=+process.env.CT_DRAW_SECS||60;let t=null;
module.exports=(what)=>{clearTimeout(t);if(!what)return;
  t=setTimeout(()=>{console.log('STOPPED at '+what+': no picture after '+SECS+' seconds. The screen never came to rest and answers nothing, or this machine is very busy. Nothing after it was drawn.');
    process.on('exit',()=>{process.exitCode=1;});process.exit(1);},SECS*1000);t.unref();};
module.exports.SECS=SECS;
