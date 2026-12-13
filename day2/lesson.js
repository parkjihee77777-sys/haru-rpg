// 12/09 오늘 차시: 선생님이 수업 짜기에서 고른 만남 1~3개를 반 아이들이 차례로 한다.
// classroom.js 가 반 서버에서 today 를 받으면 sessionStorage haru_lesson 을 놓고 페이지를 다시 연다 → 여기서 그 만남들로 바로 간다.
// 그동안 이 기기의 게임 저장(haru_save…)은 읽지도 쓰지도 않는다(아이의 원래 진도는 그대로). 시험 모드(하루 2명 제한 없음)로 돈다.
// tester.js 보다 먼저 읽는다. ?ep= 미리 보기(preview.js)와 같은 방식으로 만남에 들어간다.
const LESSON=(()=>{try{if(new URLSearchParams(location.search).get('ep'))return null;const o=JSON.parse(sessionStorage.getItem('haru_lesson')||'null');
 // (12/12) 반 주소를 사람이 다시 연 때(새로 고침·같은 탭에서 다시 열기·되살아난 탭 = 게임이 놓는 표 haru_class_mode·haru_class_keep 이 없음)는 「누구예요?」부터 다시 하므로(classroom.js) 차시를 여기서 접는다.
 //  접지 않으면 「누구예요?」 밑에서 만남이 먼저 시작되고, 동물을 고른 뒤 주인공 카드가 그 위에 떴다. 하던 차시는 haru_lesson_held 에 맡겨 두고, 같은 동물이 같은 차시로 돌아오면 classroom.js 가 하던 만남부터 잇는다. 표는 읽기만 한다(지우는 것은 classroom.js)
 if(o&&new URLSearchParams(location.search).get('c')&&!sessionStorage.getItem('haru_class_mode')&&!sessionStorage.getItem('haru_class_keep')){sessionStorage.removeItem('haru_lesson');sessionStorage.setItem('haru_lesson_held',JSON.stringify(o));return null}
 return o&&Array.isArray(o.items)&&o.items.length?o:null}catch(e){return null}})();
window.LESSON=LESSON;
if(LESSON){
 const S=Storage.prototype,gi=S.getItem,si=S.setItem,ri=S.removeItem;
 const mine=(st,k)=>st===localStorage&&(/^haru_save/.test(k)||k==='haru_test');
 S.getItem=function(k){if(this===localStorage&&k==='haru_test')return '1';if(mine(this,k))return null;return gi.apply(this,arguments)};
 S.setItem=function(k){if(mine(this,k))return;return si.apply(this,arguments)};
 S.removeItem=function(k){if(mine(this,k))return;return ri.apply(this,arguments)};
 const W={
  next:{ko:'다음 만남',vi:'Cuộc gặp tiếp theo',zh:'下一次见面',ja:'つぎの であい',ru:'Следующая встреча',en:'Next meeting',id:'Pertemuan berikutnya'},
  end:{ko:'오늘 수업 끝!',vi:'Hết giờ học hôm nay!',zh:'今天的课结束了！',ja:'きょうの じゅぎょうは おしまい！',ru:'Урок на сегодня окончен!',en:"Today's lesson is done!",id:'Pelajaran hari ini selesai!'},
  again:{ko:'다시 하기',vi:'Làm lại',zh:'再来一次',ja:'もう いちど',ru:'Ещё раз',en:'Play again',id:'Main lagi'},
 };
 const ui=()=>{try{return UI}catch(e){return 'ko'}};
 const t=o=>{const l=ui();return o[l]&&l!=='ko'?o[l]+' · '+o.ko:o.ko};
 const put=()=>{try{sessionStorage.setItem('haru_lesson',JSON.stringify(LESSON))}catch(e){}};
 document.addEventListener('DOMContentLoaded',()=>{
  const clean=()=>{for(const el of [...document.body.children])if(el.textContent==='TEST'||el.textContent==='오늘은 여기까지')el.remove()};
  clean();
  const card=(html,btns)=>{const m=document.getElementById('modal'),c=document.getElementById('mcard');c.innerHTML=html+`<p style="margin-top:14px">${btns}</p>`;m.classList.add('on');return c};
  const name=x=>{try{return tr(NAME[x.cid]||x.cid)}catch(e){return x.cid}};
  const jump=i=>{
   LESSON.i=i;put();clean();
   const x=LESSON.items[i],id=x.cid,k=x.k;
   if(!(window.EP&&EP[id]&&EP[id][k-1])){return i+1<LESSON.items.length?jump(i+1):done()}
   const e=EP[id][k-1],day=k+1;
   document.getElementById('modal').classList.remove('on');
   HEART_D1={};MEET={[id]:k-1};FLAGS={};FOUND.add('handkerchief');
   if(typeof MORNING_BY!=='undefined')for(let d=4;d<day;d++)if(MORNING_BY[d])FOUND.add(MORNING_BY[d]);
   if(typeof DAYMEET!=='undefined')delete DAYMEET[day];
   for(const f in EPIDX)delete EPIDX[f];for(const f in TODAYEP)delete TODAYEP[f];for(const f of D2IDS)if(EP[f])EPIDX[f]=MEET[f]||0;
   setDay(day);PICKS=[];D2CHOICE={};TALKED.clear();TODAY.clear();CHOICE=null;
   stage='d2_class';bgm('day');
   fade(()=>{load(e.place||'class');setTimeout(()=>d2Talk(id),500)})};
  const done=()=>{busy=true;setGoal('');
   card(`<h2>${t(W.end)}</h2><p>${LESSON.items.map(name).join('<br>')}</p>`,`<button class="big" id="lsAgain">${t(W.again)}</button>`);
   document.getElementById('lsAgain').onclick=()=>jump(0)};
  // 주인공: 저장에 있던 주인공이면 바로, 없으면 고르고 나서
  const _ph=pickHero;pickHero=function(){const r=_ph.apply(this,arguments);
   document.getElementById('cont')?.remove();
   if(LESSON.hero){HERO=LESSON.hero;try{chime()}catch(e){}jump(LESSON.i||0);return r}
   document.querySelectorAll('#mcard .pick button').forEach(b=>b.onclick=()=>{HERO=b.dataset.h;LESSON.hero=HERO;put();try{chime()}catch(e){}jump(LESSON.i||0)});return r};
  // 만남이 끝나면(수업·방과 후로 넘어가려 할 때) 다음 만남 또는 끝
  const _ls=lessons;lessons=function(){busy=true;setGoal('');
   const n=(LESSON.i||0)+1;
   if(n>=LESSON.items.length){LESSON.i=0;put();return done()}
   LESSON.i=n;put();
   card(`<h2>${t(W.next)} (${n+1}/${LESSON.items.length})</h2><p>${name(LESSON.items[n])}</p>`,`<button class="big" id="lsNext">${t(W.next)} ▶</button>`);
   document.getElementById('lsNext').onclick=()=>jump(n)};
 });
}
