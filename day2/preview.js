// 12/09 수업 짜기 「이 편 해 보기」: ?ep=minho:3 = 민호와 3번째 만남(3번째 만남 날 = Day 4)만 바로 해 보기.
// 언어·주인공은 평소처럼 고르고, 고르면 그 만남으로 바로 간다. 이 기기의 저장(haru_save…)은 읽지도 쓰지도 않는다.
// tester.js 보다 먼저 읽는다: 그 동안만 시험 모드(시간표·하루 2명 제한 없음)로 돈다. 반(classroom) 모드는 끈다.
const PREVIEW=(()=>{try{const m=(new URLSearchParams(location.search).get('ep')||'').match(/^([a-z]+):(\d{1,2})$/);if(m)return{id:m[1],k:+m[2]};return new URLSearchParams(location.search).get('try')==='1'?{try:1}:null}catch(e){return null}})();
// (12/21 owner) ?try=1 = 선생님 화면 「학생 화면 미리 보기」: 첫날부터 학생이 하는 그대로 해 본다. 이 기기의 진짜 저장은 건드리지 않고(미리 보기 저장 칸 haru_try_… 을 따로 쓴다),
// 반(classroom)·연구 기록(research)은 PREVIEW 가 있으면 꺼진다. 시험 모드는 켜지 않는다(학생이 지나는 길 그대로).
if(PREVIEW&&PREVIEW.try){
 const S=Storage.prototype,gi=S.getItem,si=S.setItem,ri=S.removeItem,map=k=>/^haru_save/.test(k)?'haru_try_'+k.slice(5):k;
 S.getItem=function(k){if(this===localStorage&&k==='haru_test')return null;if(this===sessionStorage&&/^haru_class/.test(k))return null;return gi.call(this,this===localStorage?map(k):k)};
 S.setItem=function(k,v){if(this===localStorage&&k==='haru_test')return;if(this===sessionStorage&&/^haru_class/.test(k))return;return si.call(this,this===localStorage?map(k):k,v)};
 S.removeItem=function(k){return ri.call(this,this===localStorage?map(k):k)};
 document.addEventListener('DOMContentLoaded',()=>{const b=document.createElement('div');b.textContent='미리 보기 · 기록 안 남음';b.id='pvBadge';b.style.cssText='position:fixed;left:12px;top:'+(innerHeight<=500&&innerWidth>innerHeight?47:60)+'px;z-index:9999;font:700 11px/1 system-ui,sans-serif;color:#fff;background:rgba(60,50,40,.72);border-radius:999px;padding:5px 9px;pointer-events:none';document.body.appendChild(b)});
}
if(PREVIEW&&!PREVIEW.try){
 const S=Storage.prototype,gi=S.getItem,si=S.setItem;
 S.getItem=function(k){if(this===localStorage&&/^haru_save/.test(k))return null;if(this===localStorage&&k==='haru_test')return '1';if(this===sessionStorage&&/^haru_class/.test(k))return null;return gi.apply(this,arguments)};
 S.setItem=function(k){if(this===localStorage&&(/^haru_save/.test(k)||k==='haru_test'))return;if(this===sessionStorage&&/^haru_class/.test(k))return;return si.apply(this,arguments)};
 document.addEventListener('DOMContentLoaded',()=>{
  const {id,k}=PREVIEW;
  {const b=document.createElement('div');b.textContent='미리 보기';b.id='pvBadge';/* (12/12 owner) 오른쪽 아래에서는 대사 창 모서리에 걸쳤다: 왼쪽 위, 🎵 아래로 */if(innerHeight<=500&&innerWidth>innerHeight)b.dataset.low='1';/* 가로로 든 휴대폰은 🎵 바로 밑이 대사 창이다: 🎵 아랫단에 붙인다 */b.style.cssText='position:fixed;left:12px;top:'+(b.dataset.low?47:60)+'px;z-index:9999;font:700 11px/1 system-ui,sans-serif;color:#fff;background:rgba(74,122,82,.85);padding:3px 6px;border-radius:6px;pointer-events:none';document.body.appendChild(b)}
  for(const el of document.body.children)if(el.textContent==='TEST'||el.textContent==='오늘은 여기까지')el.remove();// 시험 모드 표시는 감춘다
  const ok=()=>window.EP&&EP[id]&&EP[id][k-1];
  const card=(html,btns)=>{const m=document.getElementById('modal'),c=document.getElementById('mcard');c.innerHTML=html+`<p style="margin-top:14px">${btns}</p>`;m.classList.add('on');return c};
  const jump=()=>{
   if(!ok()){card(`<h2>${tr('이 편은 아직 따로 해 볼 수 없어요')}</h2>`,`<button class="big" onclick="window.close()">${tr('닫기')}</button>`);return}
   for(const el of [...document.body.children])if(el.textContent==='TEST'||el.textContent==='오늘은 여기까지')el.remove();
   const e=EP[id][k-1],day=k+1;
   HEART_D1={};MEET={[id]:k-1};FLAGS={};FOUND.add('handkerchief');
   if(typeof MORNING_BY!=='undefined')for(let d=4;d<day;d++)if(MORNING_BY[d])FOUND.add(MORNING_BY[d]);
   if(typeof DAYMEET!=='undefined')delete DAYMEET[day];
   for(const x in EPIDX)delete EPIDX[x];for(const x in TODAYEP)delete TODAYEP[x];for(const f of D2IDS)if(EP[f])EPIDX[f]=MEET[f]||0;
   setDay(day);PICKS=[];D2CHOICE={};TALKED.clear();TODAY.clear();CHOICE=null;
   stage='d2_class';bgm('day');
   fade(()=>{load(e.place||'class');setTimeout(()=>d2Talk(id),500)})};
  // 주인공을 고르면 첫날 대신 그 만남으로
  const _ph=pickHero;pickHero=function(){const r=_ph.apply(this,arguments);
   document.getElementById('cont')?.remove();
   document.querySelectorAll('#mcard .pick button').forEach(b=>b.onclick=()=>{HERO=b.dataset.h;document.getElementById('modal').classList.remove('on');chime();jump()});return r};
  // 만남이 끝나면(수업·방과 후로 넘어가려 할 때) 끝 화면
  const _ls=lessons;lessons=function(){busy=true;setGoal('');
   card(`<h2>${tr('이 편이 끝났어요')}</h2><p>${tr(NAME[id]||'')} · ${k}${tr('번째 만남')}</p>`,
    `<button class="big" id="pvAgain">${tr('다시 하기')}</button> <button class="big" onclick="window.close()">${tr('닫기')}</button>`);
   document.getElementById('pvAgain').onclick=()=>location.reload()};
 });
}
