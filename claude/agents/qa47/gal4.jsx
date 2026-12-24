const galBoard=()=>GAL.api&&GAL.api.board();
const galLeaf=(re)=>[...document.querySelectorAll('span,div,b,button')].filter(e=>e.children.length===0&&!e.closest('[data-ct="rec-cap"]')/* never the bar's own words */&&galHas(e)&&re.test(galTxt(e)))[0]||null;
const galCoachDoor=()=>{const l=galLeaf(/^Your coach: today.s plan$/);return galCt('home-coach-door')||(l&&l.closest('button'))||null;};   /* LS27: the line where Home has room for it, the button in the foot row where it has none */
/* one move from mate, and long enough (thirteen half moves at its end) for the app to keep it in Your games */
const GAL_MATE=()=>galKept(null,['e2e4','e7e5','g1f3','d7d6','f1c4','c8g4','b1c3','g7g6','f3e5','g4d1','c4f7','e8e7'],{w:231000,b:204000,run:true},{label:'5 min',init:300,inc:0});
