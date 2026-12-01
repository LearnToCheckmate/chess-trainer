'use strict';
// gates/regress/256-play-transport-tap-44.js - THE PLAY MOVES PANEL'S FOUR TRANSPORT BUTTONS TAKE A TAP OVER AT LEAST 44, SIDEWAYS.
// US-R260 / TC-R471a..c.
//
// WHY [#554 B2, jobs/sideways-play-moves-panel-transport-buttons-are-30-tall-with-a-30-tap-2026-11-25, filed by #553 seat B2]: in the sideways Play rail
// the moves panel's First move, Previous move, Next move and Last move buttons are drawn 30 tall (minHeight 30) and a hit test down each one's centre
// line found the button over only 30.5 of height - no ct-hit44 tap area, where Review's Back and More are drawn 30 and tapped over 44.5. A finger on a
// 30-tall target is the small target on his phone. The fix gives them a tap area (ct-hitmv: 10 above, 6 below - the move list under them starts 6 down
// and sits over them, so 6 is all the room there is) and, in the sideways-with-graph panel (a 30-tall scroller that clipped it), pads that panel's own box to 46 with
// an equal negative margin (ct-hitmv2: 9 above, 7 below); it draws nothing different and moves nothing.
// WHAT IT READS: the bundle under test (CT_APP). Play against the computer after 2.Nf3 and its reply (cpu-4ply: four plies, the eval graph up) and
// Pass & Play after 1.f3 (pp-1), each rotated to 812x375, 730x375, 844x390 and 667x375 (gate 64's sideways set; CT_G256_GEOS=812x375,... overrides).
// The buttons are found by aria-label and must be on screen. A hit test is elementFromPoint down each button's centre line, one pixel at a time, from
// 40 above its drawn box to 40 below it: the tap height is the number of rows that answer as the button (or something inside it).
//  TC-R471a PRECONDITION the four buttons are on screen and drawn 30 tall (the panel is up, sideways, in the state read).
//  TC-R471b each button's tap height is at least 44 and the rows that answer as it are one unbroken run containing its drawn box.
//  TC-R471c a real tap 4 below the drawn bottom edge of Previous move steps back one move (the panel's 'Move n/m' reading changes), a real tap 6 above
//           the drawn top edge of Next move steps forward again to LIVE, and the board's top and width are the same before and after.
// CONTROL-RECORD: 1a6f7234 2026-12-01 total=73 red=40 scope=trial:96c417628f2c how=#554 B2, the tree before the fix (no tap area on the four buttons, the sideways-with-graph panel a 30-tall scroller): the TC-R471b tap-height lines red at all four sideways geometries in both states (31 rows in the graph panel, the drawn 30 plus a border pixel in Pass and Play) and the TC-R471c step-back lines red; on the fix ebe3967aa058 73/0
const L=require('../lib');const P=require('../drive/play');
const PORT={w:375,h:730,safe:''};
const ALL={'812x375':{w:812,h:375},'730x375':{w:730,h:375},'844x390':{w:844,h:390},'667x375':{w:667,h:375}};
const GEOS=(process.env.CT_G256_GEOS||Object.keys(ALL).join(',')).split(',').filter(Boolean);
const STATES=[['cpu-4ply','cpu-4ply'],['pp-1','pp-1']];
const LABELS=['First move','Previous move','Next move','Last move'];
const read=(b)=>b.page.evaluate((labels)=>{
  const out={};const vis=(e)=>{const r=e.getBoundingClientRect();const cs=getComputedStyle(e);return r.width>2&&r.height>2&&cs.visibility!=='hidden'&&cs.display!=='none'&&r.bottom>0&&r.top<innerHeight;};
  for(const lab of labels){
    const els=[...document.querySelectorAll('button[aria-label="'+lab+'"]')].filter(vis);const e=els[els.length-1];
    if(!e){out[lab]=null;continue;}
    const r=e.getBoundingClientRect();const cx=r.left+r.width/2;const rows=[];
    for(let y=Math.floor(r.top)-40;y<=Math.ceil(r.bottom)+40;y++){if(y<0||y>=innerHeight)continue;const h=document.elementFromPoint(cx,y+0.5);if(h&&(h===e||e.contains(h)))rows.push(y);}
    const run=rows.length?rows[rows.length-1]-rows[0]+1:0;
    out[lab]={w:+r.width.toFixed(1),h:+r.height.toFixed(1),top:+r.top.toFixed(1),bottom:+r.bottom.toFixed(1),cx:+cx.toFixed(1),tapRows:rows.length,tapRun:run,tapTop:rows.length?rows[0]:null,tapBottom:rows.length?rows[rows.length-1]+1:null,
      contiguous:run===rows.length,dis:e.disabled};
  }
  const live=[...document.querySelectorAll('span')].filter(vis).map(s=>(s.textContent||'').trim()).find(t=>/^(● LIVE|Move \d+\/\d+)$/.test(t))||null;
  return {btn:out,reading:live};
},LABELS);
L.run(async()=>{
  for(const gk of GEOS){
    const g=ALL[gk];if(!g){L.note(gk+': not a sideways geometry this gate knows (812x375, 730x375, 844x390, 667x375) - NOT CHECKED');continue;}
    for(const [sname,state] of STATES){
      const tag=gk+' '+sname;
      const b=await L.launch({geo:L.geoKey(PORT),name:'g256-'+gk+'-'+sname});await b.open();let ok=true;
      try{await P.states[state](b);await b.page.setViewportSize({width:g.w,height:g.h});await b.settle(1400);}catch(e){ok=false;L.say(false,tag+': TC-R471a the state was reached',String(e).slice(0,160));}
      if(ok){
        const s=await read(b);const bd0=await b.board();
        const all4=LABELS.every(l=>!!s.btn[l]);
        L.say(all4&&LABELS.every(l=>Math.abs(s.btn[l].h-30)<=1),tag+': TC-R471a PRECONDITION the four transport buttons are on screen, drawn 30 tall ('+LABELS.map(l=>s.btn[l]?s.btn[l].w+'x'+s.btn[l].h:'absent').join(', ')+'), reading '+s.reading,s);
        if(all4){
          for(const l of LABELS){const x=s.btn[l];
            L.say(x.tapRun>=44&&x.contiguous&&x.tapTop<=x.top+0.5&&x.tapBottom>=x.bottom-0.5,tag+': TC-R471b '+l+' takes a tap over '+x.tapRun+' (rows '+x.tapTop+' to '+x.tapBottom+' against its drawn '+x.top+' to '+x.bottom+', '+x.tapRows+' rows answer, unbroken '+x.contiguous+')',x);}
          const prev=s.btn['Previous move'],next=s.btn['Next move'];
          await b.page.mouse.click(prev.cx,prev.bottom+4);await b.settle(400);const s1=await read(b);
          L.say(s.reading==='● LIVE'&&!!s1.reading&&/^Move \d+\/\d+$/.test(s1.reading),tag+': TC-R471c a tap 4 below Previous move steps back one move (reading '+s.reading+' -> '+s1.reading+')',{s:s.reading,s1:s1.reading});
          const next1=s1.btn['Next move']||next;
          await b.page.mouse.click(next1.cx,next1.top-6);await b.settle(400);const s2=await read(b);const bd1=await b.board();
          L.say(s2.reading==='● LIVE',tag+': TC-R471c a tap 6 above Next move steps forward again to LIVE (reading '+s1.reading+' -> '+s2.reading+')',{s1:s1.reading,s2:s2.reading});
          L.say(!!bd0&&!!bd1&&Math.abs(bd0.y-bd1.y)<0.5&&Math.abs(bd0.w-bd1.w)<0.5&&Math.abs(bd0.x-bd1.x)<0.5,tag+': TC-R471c the board is where it was after both taps (top '+(bd1&&bd1.y)+' against '+(bd0&&bd0.y)+', width '+(bd1&&bd1.w)+')',{bd0,bd1});
        }
      }
      L.say(b.errs.filter(e=>!/RuntimeError: unreachable/.test(e)).length===0,tag+': TC-R471 zero app errors',b.errs.slice(0,3));
      await b.close();
    }
  }
});
