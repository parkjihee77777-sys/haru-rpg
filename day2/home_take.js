// (12/21 owner) 2일차부터 집 물건은 집 그림 안에 그려져 있어, 챙겨도 그대로 보였다.
// 물건이 없는 집 그림(maps/home3_am_x.jpg, home3_pm_x.jpg)을 따로 두고, 오늘 챙긴 물건(TODAY)의 자리만 그 그림으로 덮는다. 다음 날 아침에는 다시 제자리에 있다.
(()=>{
 // 덮을 자리 [x0,y0,x1,y1] (지도 좌표 1672×941). 물병은 깨끗한 그림이 없어 뺐다
 const R={handkerchief:[366,278,447,326],tissue:[389,309,465,368],pcase:[238,307,309,349],umbrella:[144,280,215,525],shoes:[100,466,194,531],sock:[238,520,309,568],
  apple:[1093,451,1150,510],bread:[1051,518,1143,585],cup:[1158,495,1221,577],milk:[1225,466,1300,594],spoon:[1260,614,1327,665],apron:[1356,508,1459,763],banana:[1055,201,1129,240],bag:[874,652,1014,811]};
 const home=()=>typeof MAP!=='undefined'&&(MAP==='home_am'||MAP==='home_pm')&&typeof DAY!=='undefined'&&DAY>=2;
 function refresh(){try{
  const w=document.getElementById('world');if(!w)return;w.querySelectorAll('.takenP').forEach(e=>e.remove());if(!home())return;
  const src='maps/home3_'+(MAP==='home_pm'?'pm':'am')+'_x.jpg';
  for(const k in R){if(!TODAY.has(k))continue;const [x0,y0,x1,y1]=R[k],m=12,e=document.createElement('div');e.className='takenP';
   const mk='linear-gradient(90deg,transparent,#000 '+m+'px,#000 calc(100% - '+m+'px),transparent),linear-gradient(180deg,transparent,#000 '+m+'px,#000 calc(100% - '+m+'px),transparent)';
   e.style.cssText='position:absolute;left:'+(x0-m)+'px;top:'+(y0-m)+'px;width:'+(x1-x0+2*m)+'px;height:'+(y1-y0+2*m)+'px;background:url('+src+') -'+(x0-m)+'px -'+(y0-m)+'px/1672px 941px no-repeat;z-index:1;pointer-events:none;-webkit-mask-image:'+mk+';mask-image:'+mk+';-webkit-mask-composite:source-in;mask-composite:intersect';
   w.appendChild(e)}
  // 챙긴 물건은 누르는 자리와 🔊 도 같이 없앤다(지도를 다시 열면 placeD2Item 이 목록을 새로 만든다)
  if(OBJ[MAP]&&OBJ[MAP].some(o=>R[o[0]]&&TODAY.has(o[0]))){OBJ[MAP]=OBJ[MAP].filter(o=>!(R[o[0]]&&TODAY.has(o[0])));if(typeof soundMarks==='function')soundMarks()}}catch(e){}}
 window.addEventListener('load',()=>{
  if(typeof load==='function'){const _l=load;load=function(){const r=_l.apply(this,arguments);setTimeout(refresh,0);setTimeout(refresh,400);return r}}
  try{const _a=TODAY.add.bind(TODAY);TODAY.add=function(k){const r=_a(k);setTimeout(refresh,0);return r};const _c=TODAY.clear.bind(TODAY);TODAY.clear=function(){const r=_c();setTimeout(refresh,0);return r}}catch(e){}
  for(const s of ['maps/home3_am_x.jpg','maps/home3_pm_x.jpg']){const i=new Image();i.src=s}
 });
 window.HOME_TAKE={refresh,R};
})();
