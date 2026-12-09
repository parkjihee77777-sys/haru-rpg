// ---------- computer-room screens (12/02 owner: children may play on school PCs) ----------
// The game was laid out for phones and tablets: on a 1920x1080 monitor the talk panel, choices and word cards stayed phone-size.
// Only on a wide screen with a mouse (html.pc): the panels grow with the screen height (--z, up to 1.45x), the talk panel keeps
// one size so scene pictures keep one size, and the word cards sit in one row. Phones and tablets are not touched.
{
const mq=matchMedia('(min-width:1100px) and (min-height:700px) and (hover:hover) and (pointer:fine)');
const root=document.documentElement;
window.PCZ=1; // the zoom of the panels (1 off a PC); index.html's talk-panel slide divides by it
function setPC(){const on=mq.matches;root.classList.toggle('pc',on);PCZ=on?Math.max(1,Math.min(1.45,innerHeight/780)):1;root.style.setProperty('--z',PCZ);if(typeof fitScene==='function')fitScene()}
const st=document.createElement('style');
st.textContent=`
html.pc #talk,html.pc #goal,html.pc #modal .card{zoom:var(--z,1)}
html.pc #talk{width:min(900px,calc(100% - 24px));min-height:150px}
html.pc #talk.asking #face{display:none}
html.pc #line{font-size:19px}
html.pc #goal{font-size:18px}
html.pc #goal.mini{font-size:17px;max-width:min(calc(100% - 120px),560px)}
html.pc #choices.on{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px 12px}
html.pc #choices .okpick{grid-column:1/-1;justify-self:center;min-width:240px}
html.pc #modal .card:has(.pick){max-width:min(860px,calc(100% - 8px))}
html.pc #modal .card:has(.pick.places),html.pc #modal .card:has(.heroes){max-width:min(700px,calc(100% - 8px))}
html.pc #modal .card:has(.ztray){max-width:min(790px,calc(100% - 8px))}
html.pc .zit{width:130px;height:130px}
html.pc .pick button{width:140px}
html.pc .pick.places button{width:120px}
html.pc .heroes button{width:170px}
`;
document.head.appendChild(st);
// scene pictures: always the room left above a talk panel of its usual height, so a taller panel (the choices) lies over the
// picture's bottom edge instead of shrinking the picture
const _fs=fitScene;
fitScene=function(){_fs();if(!root.classList.contains('pc')||!sceneEl.classList.contains('on')||innerHeight>innerWidth)return;
 const band=(150+12)*PCZ+12,availH=innerHeight-band,w=Math.min(innerWidth,availH*16/9),hh=w*9/16;
 sceneEl.style.backgroundSize=`${w}px ${hh}px`;sceneEl.style.backgroundPosition=`center ${Math.max(0,(availH-hh)/2)}px`};
mq.addEventListener('change',setPC);addEventListener('resize',setPC);setPC();
}
