// (12/21 owner) 팡팡이 간식 찾기: 집에서 이것저것 누르다 보면 그날 정해진 한 곳에서 간식이 튀어나온다.
// 찾은 간식은 주인공 머리 위에 뜨고, 팡팡이를 누르면 팡팡이에게 준다. 미션에서 찾는 물건(FIND)에서는 나오지 않는다.
// 하트 점수(HEART)는 건드리지 않는다 — 점수 글자도 띄우지 않고, 팡팡이 머리 위로 하트만 뿅뿅뿅 떠오른다.
(function(){
const L1='(어? 팡팡이 간식이다!)',L2='내 간식! 어디서 찾았어? 고마워!',L3='킁킁… 어디선가 간식 냄새가 나. 같이 찾아볼래?';
const TR={
 en:['(Huh? It’s Pangpang’s snack!)','My snack! Where did you find it? Thank you!','Sniff, sniff… I smell a snack somewhere. Will you look for it with me?'],
 ja:['(あれ？ パンパンのおやつだ！)','ぼくのおやつ！ どこで見つけたの？ ありがとう！','くんくん… どこかからおやつのにおいがする。いっしょにさがしてくれる？'],
 zh:['（咦？是砰砰的零食！）','我的零食！你在哪儿找到的？谢谢你！','嗅嗅……哪儿有零食的味道。跟我一起找找好吗？'],
 vi:['(Ơ? Đồ ăn vặt của Pangpang này!)','Đồ ăn vặt của tớ! Cậu tìm thấy ở đâu thế? Cảm ơn cậu!','Khịt khịt… Có mùi đồ ăn vặt ở đâu đó. Cậu tìm cùng tớ nhé?'],
 ru:['(Ой? Это же лакомство Пханпхана!)','Моё лакомство! Где ты его нашёл? Спасибо!','Нюх-нюх… Где-то пахнет лакомством. Поищешь вместе со мной?'],
 id:['(Eh? Ini camilan Pangpang!)','Camilanku! Ketemu di mana? Makasih!','Endus, endus… Ada bau camilan di suatu tempat. Mau cari bareng aku?']};
window.T=window.T||{};for(const k in TR){T[k]=T[k]||{};T[k][L1]=TR[k][0];T[k][L2]=TR[k][1];T[k][L3]=TR[k][2]}
// 러시아어: 주인공이 여자일 때 「нашла」
T.ru_f=T.ru_f||{};T.ru_f[L2]='Моё лакомство! Где ты его нашла? Спасибо!';

const SPOT1=['shoes','box','flowerpot','ball','bookshelf'],// 1일차(이삿짐 상자가 있는 그림)
      SPOT2=['pillow','shoes','blanket','doll','ball','flowerpot','towel','bookshelf','bag'];
const home=()=>MAP==='home_am'||MAP==='home_pm';
const sceneKey=()=>DAY+':'+MAP;
const done={};let hold=false,el=null,timer=null;
function spotKey(){const L=(DAY>=2?SPOT2:SPOT1).filter(k=>(OBJ[MAP]||[]).some(o=>o[0]===k));if(!L.length)return null;return L[(DAY*3+(MAP==='home_pm'?1:0))%L.length]}
function clear(){if(timer){clearInterval(timer);timer=null}if(el){el.remove();el=null}}
function overHero(){if(!el||!me)return;const h=me.h||KID;el.style.left=me.x+'px';el.style.top=(me.y-h-18)+'px'}
function pop(x,y){done[sceneKey()]=true;hold=true;clear();
 el=document.createElement('img');el.src='items/pang_treat.svg';el.className='item pangtreat';
 el.style.cssText=`position:absolute;width:64px;left:${x}px;top:${y}px;transform:translate(-50%,-100%);z-index:9000;pointer-events:none;filter:drop-shadow(0 3px 0 rgba(0,0,0,.25))`;world.appendChild(el);
 try{el.animate([{transform:'translate(-50%,-40%) scale(.2)'},{transform:'translate(-50%,-260%) scale(1.5)',offset:.45},{transform:'translate(-50%,-100%) scale(1)'}],{duration:700,easing:'ease-out'})}catch(e){}
 try{chime()}catch(e){}
 setTimeout(()=>{try{speak('snack')}catch(e){}},900);
 setTimeout(()=>{if(!hold||!el)return;el.style.transition='left .5s,top .5s';overHero();setTimeout(()=>{if(el)el.style.transition='';timer=setInterval(overHero,60)},520);
  sayWhenFree([['think','smile',L1]])},1100)}
// 알림 띠가 아니라 다른 대사처럼 말풍선으로 띄운다. 미션 중(FIND)에도 띄우고, 다른 대사가 나오는 중이면 끝나기를 잠깐 기다린다.
function sayWhenFree(lines,n){n=n||0;if(!home())return;if(busy||(sayEl&&talkOn)){if(n<40)setTimeout(()=>sayWhenFree(lines,n+1),250);return}say(lines)}
function give(){hold=false;if(timer){clearInterval(timer);timer=null}const e=el;el=null;
 if(e){e.style.transition='left .45s,top .45s,opacity .45s .35s';e.style.left=PANG_AT[0]+'px';e.style.top=(PANG_AT[1]-PANG_H*.55)+'px';e.style.opacity='0';setTimeout(()=>e.remove(),900)}
 setTimeout(()=>{if(pangEl){pangEl.src='pang/happy.png';setTimeout(()=>{if(pangEl)pangEl.src='pang/sit.png'},2000)}try{chime()}catch(e){}hearts()},400)}
// 점수 글자 대신 팡팡이 머리 위로 하트가 뿅뿅뿅 떠오른다
function hearts(){for(let i=0;i<6;i++)setTimeout(()=>{const h=document.createElement('div');h.className='item pangheart';h.textContent='♥';const dx=(i%2?1:-1)*(14+Math.random()*34),sz=30+Math.random()*18;
  h.style.cssText=`position:absolute;left:${PANG_AT[0]+dx}px;top:${PANG_AT[1]-PANG_H-6}px;font-size:${sz}px;line-height:1;color:#ff5c8a;text-shadow:0 2px 0 #fff,0 -2px 0 #fff,2px 0 0 #fff,-2px 0 0 #fff;transform:translate(-50%,-50%);z-index:9001;pointer-events:none`;world.appendChild(h);
  try{h.animate([{transform:'translate(-50%,-50%) scale(.2)',opacity:0},{transform:'translate(-50%,-90%) scale(1.25)',opacity:1,offset:.25},{transform:`translate(${-50+dx}%,-330%) scale(1)`,opacity:0}],{duration:1300,easing:'ease-out'}).onfinish=()=>h.remove()}catch(e){setTimeout(()=>h.remove(),1300)}},i*170)}

{const _tt=tapThing;tapThing=function(k,x,y){const r=_tt.apply(this,arguments);
  try{if(home()&&!hold&&!done[sceneKey()]&&k!==FIND&&k===spotKey()){let o=null,bd=1e9;for(const p of OBJ[MAP]||[]){if(p[0]!==k)continue;const d=Math.hypot(p[1]-x,p[2]-y);if(d<bd){bd=d;o=p}}if(o)pop(o[1],o[2])}}catch(e){console.warn('[pang_treat]',e)}
  return r}}
{const _tp=tapPang;tapPang=function(){
  try{if(hold&&home()){give();if(FIND)return _tp.apply(this,arguments);// 미션 중(팡팡이에게 인사하기 등)이면 미션은 그대로 이어진다
     pangSaid[MAP]=true;speak('dog');setTimeout(()=>sayWhenFree([['pang','',L2]]),1900);/* 하트가 다 떠오른 뒤에 말한다(말풍선이 하트를 가리지 않게) */return}
   if(home()&&!FIND&&!busy&&!done[sceneKey()]&&!pangSaid[MAP]&&spotKey()&&Math.random()<.5){pangSaid[MAP]=true;speak('dog');pangEl.src='pang/happy.png';setTimeout(()=>{if(pangEl)pangEl.src='pang/sit.png'},1400);chime();say([['pang','',L3]]);return}
  }catch(e){console.warn('[pang_treat]',e)}
  return _tp.apply(this,arguments)}}
{const _l=load;load=function(){hold=false;clear();return _l.apply(this,arguments)}}
window.PANG_TREAT={spot:spotKey,holding:()=>hold};
})();
