'use strict';
// gates/regress/314-rank-up-card-names-the-next-rank.js - THE RANK-UP CARD SAYS WHAT THE NEXT RANK IS AND HOW MANY SOLVES IT NEEDS. US-R147 / TC-R564a..b.
//
// WHY [#554 seat B4; jobs/the-rank-up-card-does-not-say-what-the-next-rank-is-aud-l19-2026-12-01, AUD-L19 (P3) of docs/app-audit-2026-11-11,
// needsHisPick false; the record's own example, 'Apprentice in 10']: after the 10th Novice solve the card read 'RANK UP! Novice You've climbed
// to a new rank. Keep solving to reach the next one!' and Continue - no next rank, no count. It now reads 'Next: ♟️ Apprentice in 10 solves.'
// WHAT IT READS: the bundle under test (CT_APP) at kunal761 and 320x568, gate 39's TC-PZ-RANKUP drive (nine Novice solves seeded, PZ[9]
// solved: Rd8+ Rxd8). The card's line is found by its words ('Next:' inside the full-screen layer that says 'RANK UP!'), never by the
// data-ct this build adds (CLAUDE.md, #432), and it is checked against the RANK TABLE AS THE APP SHOWS IT ELSEWHERE: the roadmap after
// Continue (each node '<icon> <rank> <done>/<need>', read from PZ_TIERS by the roadmap's own code), so the card and the table must agree.
//  TC-R564a with no Apprentice puzzle solved yet: the card names the next rank and its count, and both equal the roadmap's (need - done).
//  TC-R564b with three of the next rank's puzzles already solved (seeded): the count is what is LEFT, not the rank's whole need.
// ON THE REAL TREE: 17 pass, 0 fail on trial 3fe53f305714 (chess.jsx 0a302b613142, commit d7bcc834), 2 Dec 2026 about 1:20am ET.
// CONTROL-RECORD: d7bcc834 2026-12-02 total=17 red=4 scope=trial:83b3b9824587 how=#554 seat B4 AUD-L19: THE TREE BEFORE (0c3bd99e's chess.jsx, 661477f2facb) - TC-R564a and b red at kunal761 and 320x568 (the card reads 'Keep solving to reach the next one!', no next-rank line), while the roadmap reads Apprentice 0/10 and 3/10; the PRECONDITIONs and error lines green on both
const L=require('../lib');const Z=require('../drive/puzzles');
const CASES=[['a',[]],['b',['g111','g112','g113']]];   // g111.. are the first puzzles of the second tier (PZ_TIERS[1].start = round(890*1/8))
const card=(b)=>b.page.evaluate(()=>{const leaf=[...document.querySelectorAll('div')].find(d=>d.children.length===0&&/^RANK UP!$/.test((d.textContent||'').trim()));
  if(!leaf)return null;let e=leaf;while(e&&getComputedStyle(e).position!=='fixed')e=e.parentElement;if(!e)return null;const t=(e.innerText||'').replace(/\s+/g,' ');
  const m=/Next: (\S+) (\S+) in (\d+) solves?\./.exec(t);return {txt:t.slice(0,200),icon:m&&m[1],name:m&&m[2],left:m?+m[3]:null};});
// THE RANK TABLE AS THE ROADMAP SHOWS IT (drawn from PZ_TIERS by the roadmap's own code): each node reads '<icon> [🔒] <rank> [<done>/<need>]';
// the rank to reach next is the first node that is unlocked and not complete
const road=async(b)=>{await b.home();await b.tile('Puzzles');await b.settle(800);return b.page.evaluate(()=>{const r=document.querySelector('[data-ct="pz-road"]');const t=r?(r.innerText||''):'';
  const nodes=[];const re=/(\S+)\n(?:🔒\n)?([A-Z][a-z]+)(?:\n(\d+)\/(\d+))?/g;let m;while((m=re.exec(t)))nodes.push({icon:m[1],name:m[2],locked:/🔒/.test(m[0]),done:m[3]!=null?+m[3]:null,need:m[4]!=null?+m[4]:null});
  const next=nodes.find(n=>!n.locked&&n.need!=null&&n.done<n.need)||null;return {next,nodes:nodes.slice(0,3)};});};
L.run(async()=>{
  for(const gk of ['kunal761','se'])for(const [cid,extra] of CASES){const b=await L.launch(L.geoOpts({geo:gk,name:'g314-'+cid+'-'+gk,store:{}}));await b.open();let ok=true,c=null,h=null;
    try{await Z.seedSolved(b,Z.FIRST9.concat(extra));await Z.startTraining(b);await b.settle(500);
      const goal=await b.page.evaluate(()=>{const t=document.querySelector('[data-ct="pz-top"]');return t?(t.innerText||''):'';});
      if(!/mate in 2/.test(goal))throw new Error('expected PZ[9], got '+goal.replace(/\s+/g,' ').slice(0,80));
      await b.move('d5','d8',0);await Z.waitMsg(b,/^✓/,3000);await b.settle(900);await b.move('d1','d8',0);await b.settle(1600);
      c=await card(b);await Z.tapBtn(b,/^Continue$/,800);await b.settle(600);const R=await road(b);h=R.next;if(!h)L.note(gk+' '+cid+': roadmap nodes '+JSON.stringify(R.nodes));
    }catch(e){ok=false;L.note(gk+' '+cid+': drive threw: '+String(e.message).slice(0,140));}
    L.say(ok&&!!c,'TC-R564 '+gk+' case '+cid+' PRECONDITION the 10th Novice solve raised the RANK UP card ('+(c?c.txt.slice(0,90):'none')+')',c);
    L.say(!!h&&!!h.name&&h.name!=='Novice','TC-R564 '+gk+' case '+cid+' PRECONDITION after Continue the roadmap shows the next rank unlocked with its count, from the app\'s own table ('+JSON.stringify(h)+')',h);
    const want=h&&h.need!=null?h.need-h.done:null;
    L.say(!!c&&!!c.name&&!!h&&c.name===h.name&&c.icon===h.icon&&c.left===want&&(cid!=='b'||want<h.need),'TC-R564'+cid+' '+gk+' the card names the next rank and the solves it still needs, as the roadmap does: card "'+(c&&c.name?(c.icon+' '+c.name+' in '+c.left):'no next-rank line')+'", roadmap '+(h&&h.name?(h.icon+' '+h.name+' '+h.done+'/'+h.need):'-'),{c,h});
    const bad=b.errs.filter(e=>!/RuntimeError: unreachable/.test(e));L.say(bad.length===0,'TC-R564 '+gk+' case '+cid+' no app error beyond the allowed engine trap',bad.slice(0,2));await b.close();}
});
