// gates/drive/stage.js - THE STAGE: a gate's blocks are driven one at a time, and a block that is only WAITING ON A REAL CLOCK steps off
// it, so the next block is driven while that clock runs. [batch 18 QA3, #557; jobs/the-slowest-gates-are-made-faster-with-every-check-kept-2026-11-18]
//
// WHY. Gate 65 pays NINE real 60-second chess clocks, one after another, and through each of them nothing is driven: the gate polls the
// page every 250 ms for the result card and the machine idles. 556g read that gate at 828 s of its 900 (837 s on a loaded machine). The
// clocks are the test - a real flag, on the app's own timer - so they cannot be shortened or faked. They can be WAITED OUT TOGETHER.
//
// WHAT IT IS. A queue one block wide:
//   const ST=require('../drive/stage')(L);
//   ST.play('A',blockA); ST.play('B',blockB); ST.play('CDE 375x730',()=>blockCDE('kunal730')); ...   // the order of these calls IS the order of the stage
//   await ST.all();                                                                                    // every block has ended, or the gate is red by name
// play() starts nothing by itself: each block takes the stage in the order play() was called and is driven alone, exactly as when the gate
// called its blocks one after another. A block's body is NOT changed to use this - the one line that changes is in the gate's own
// clock wait, which calls ST.stepOff() before it starts polling. From there that block has left the stage for good: the next block is
// driven, and when the first block's clock runs out its remaining lines (the readings after the flag) run straight away, at its flag,
// beside whichever block is on the stage then. So at most ONE block is being driven through its steps at any time, plus the short tail
// of a block whose own clock has just run out.
//
// WHAT IT DOES NOT CHANGE: which blocks run, their code, their waits, their readings, their PASS and FAIL lines. Only WHEN they run:
// a clock block's readings after its flag are still taken at its flag, and everything it did before the wait was done alone on the stage.
// The lines of different blocks therefore interleave in the log; every line names its own block or case, as it always did.
//
// WHAT A FAULT HERE LOOKS LIKE, AND HOW IT IS SEEN (CLAUDE.md, "a missing denominator is reported, never credited"). The risk a queue
// adds is a block that is started and never finishes before the gate reports: its lines after that point simply would not be there, and
// a list of PASS lines does not say what is missing from it. So all() counts: a block that was asked for and has not ENDED when all()
// returns is a FAIL naming it, and a block that threw is a FAIL naming it (the other blocks still run to their ends, where the gate used
// to stop at the first throw). On a healthy run all() prints one note - each block's seconds on the stage, off it and after its clock -
// and no PASS line: the gate's assertion list is exactly what it was.
//
// opts.width (default 1) is how many blocks may be on the stage at once. A gate that sets it above 1 must call `await L.serve()` first:
// two first launches at once would both start the bundle's server (gates/lib.js serve()).
// CT_STAGE_SERIAL=1 is THE GATE AS IT WAS: the same blocks in the same order, and no block ever leaves the stage (stepOff does nothing),
// so each clock is waited out alone. It is for telling a red the overlap causes from one it does not, and for timing the two side by
// side on one tree. gates.sh never sets it, and a suite refuses to start with it set (gates/ct-scoping-vars.sh reads it off this line).
'use strict';
const {AsyncLocalStorage}=require('node:async_hooks');
module.exports=function stage(L,opts){
  const serial=process.env.CT_STAGE_SERIAL==='1';
  const width=serial?1:Math.max(1,(opts&&opts.width)||1);
  const als=new AsyncLocalStorage();const roster=[];const line=[];let on=0;const T0=Date.now();
  const take=()=>new Promise(res=>{if(on<width){on++;res();}else line.push(res);});
  const give=()=>{const next=line.shift();if(next)next();else on--;};
  // every browser a block launches is remembered against it, so a block that throws does not leave its browser running beside the others
  const _launch=L.launch;
  L.launch=async function(o){const b=await _launch.call(L,o);const me=als.getStore();if(me)me.open.push(b);return b;};
  function play(name,fn){
    const me={name,held:false,ended:false,threw:null,open:[],tOn:null,tOff:null,tEnd:null};roster.push(me);
    me.p=als.run(me,async()=>{
      await take();me.held=true;me.tOn=Date.now();
      try{await fn();me.ended=true;}
      catch(e){me.threw=String(e&&e.stack?e.stack.split('\n').slice(0,3).join(' | '):e);
        L.say(false,'harness threw in block '+name+': '+me.threw);
        for(const b of me.open){try{await b.close();}catch(e2){}}}
      finally{me.tEnd=Date.now();if(me.held){me.held=false;give();}}
    });
    return me.p;
  }
  // called from INSIDE a block (the gate's own clock wait): this block leaves the stage for good and the next one is driven. False when
  // the caller is not a block on the stage (a block that already stepped off, or code run outside play()): then nothing changes.
  function stepOff(){const me=als.getStore();if(serial||!me||!me.held)return false;me.held=false;me.tOff=Date.now();give();return true;}
  async function all(){
    await Promise.all(roster.map(r=>r.p));
    const lost=roster.filter(r=>!r.ended&&!r.threw);
    if(lost.length)L.say(false,'STAGE: '+lost.length+' of '+roster.length+' block(s) were started and had NOT ENDED when the gate went to report ('+lost.map(r=>r.name).join(', ')+') - every line they print after that point is missing from this log, so this is a red and not a shorter green');
    const s=(a,b)=>(a==null||b==null)?'-':((b-a)/1000).toFixed(1);
    const onMs=(r)=>(r.tOn==null?0:((r.tOff!=null?r.tOff:(r.tEnd||Date.now()))-r.tOn)),offMs=(r)=>(r.tOff==null?0:((r.tEnd||Date.now())-r.tOff));
    const one=(r)=>r.name+' '+s(T0,r.tOn)+'/'+s(r.tOn,r.tOff!=null?r.tOff:r.tEnd)+'/'+(r.tOff!=null?s(r.tOff,r.tEnd):'-');
    // every block when there are few; with many (a gate that plays each launch) the sums and the ten longest on the stage
    const shown=roster.length<=24?roster:[...roster].sort((a,b)=>onMs(b)-onMs(a)).slice(0,10);
    L.note('STAGE (gates/drive/stage.js, width '+width+(serial?', CT_STAGE_SERIAL=1: no block leaves the stage':'')+'): '+roster.length+' block(s), '+roster.filter(r=>r.ended).length+' ended, '+roster.filter(r=>r.threw).length+' threw, '+s(T0,Date.now())+' s in all; '+
      (roster.reduce((a,r)=>a+onMs(r),0)/1000).toFixed(1)+' s on the stage summed over the blocks, '+(roster.reduce((a,r)=>a+offMs(r),0)/1000).toFixed(1)+' s off it. '+
      (shown===roster?'Per block':'The ten longest on the stage')+', seconds [in line / on the stage / off it waiting on its clock and after]: '+shown.map(one).join('; '));
    return roster;
  }
  return {play,stepOff,all,roster,width};
};
