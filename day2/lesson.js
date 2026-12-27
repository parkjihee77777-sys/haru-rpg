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
// 12/25 수업 방식(수업 짜기에서 고름, 오늘 차시 값의 o 로 온다): n = 언어학습 없는 판(낱말 찾기·배우는 말로 바뀌는 낱말·복습 놀이 없음), l = 있는 판, lb = 있는 판 + 끝에 「팡팡이랑 방울 톡톡」 한 번.
// 어느 판이든 만남이 끝날 때마다 집에서 팡팡이가 그 만남 이야기를 들어 준다(저녁 장면). 밤 장면·하루 끝 카드는 없다.
const LS_OPT=LESSON&&LESSON.items[0]&&LESSON.items[0].o||'l',LS_NOLANG=LS_OPT==='n',LS_BUB=LS_OPT==='lb';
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
  // 두 번 한다: 바로 다음(낱말 표를 채우는 index.html 의 DOMContentLoaded 뒤)과 창의 load 때(find 를 그때 덧씌우는 ep_hangyeol.js 뒤). 그래야 맨 바깥이 된다
  const noLang=()=>{
   // 낱말 찾기는 건너뛴다(앞뒤 대사는 그대로 이어진다). 대사 속 낱말은 화면 언어 그대로: 배운 낱말(FOUND)·이 장면의 낱말(teach) 표를 비운다
   FOUND.has=()=>false;
   try{for(const L of Object.values(window.EP||{}))for(const e of(Array.isArray(L)?L:[L]))if(e)markTeach(e,[]);for(const src of[window.D2,window.D3])for(const d of Object.values(src||{}))markTeach(d,[])}catch(e){}
   try{for(const k in REVIEW)delete REVIEW[k]}catch(e){}// 3일째 저녁의 공책 보여 주기(낱말 복습)도 뺀다
   find=function(k,done){setTimeout(()=>{done&&done()},0)};
  };
  if(LS_NOLANG){setTimeout(noLang,0);addEventListener('load',()=>setTimeout(noLang,0))}
  // 저녁 마무리 말: 만남 하나만 하고 왔으므로 「친구가 둘이나」 대신 다른 날의 마무리 말을 쓴다
  {const _sc=scene;scene=function(img,lines,done,keep){return _sc.call(this,img,(lines||[]).map(l=>Array.isArray(l)&&l[2]==='하루 만에 친구가 둘이나 생겼네. 엄마는 그게 제일 좋다.'?[l[0],l[1],'친구 이야기가 점점 많아지네. 엄마도 듣는 게 즐거워.']:l),done,keep)}}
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
   setDay(day);PICKS=[];D2CHOICE={};TALKED.clear();TODAY.clear();CHOICE=null;dinnerDone=false;try{sceneEl.classList.remove('on')}catch(e){}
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
  // 만남이 끝나면(수업·방과 후로 넘어가려 할 때) 집으로: 팡팡이가 이 만남 이야기를 들어 준다
  // (12/25 owner) 팡팡이 저녁은 두 판 모두 붙는다(「언어학습 없는 판에도 팡팡이는 있어야지」). 없는 것은 낱말 놀이 「팡팡이랑 방울 톡톡」
  lessons=function(){busy=true;setGoal('');stage='d2_after';fade(d2Home)};
  // 저녁이 끝나면(밤 장면으로 넘어가려 할 때) 다음 만남, 마지막이면 (lb: 방울 톡톡 한 번 →) 끝
  night2=function(){busy=true;setGoal('');
   const n=(LESSON.i||0)+1;
   if(n>=LESSON.items.length){LESSON.i=0;put();const fin=()=>{try{sceneEl.classList.remove('on')}catch(e){}done()};
    if(LS_BUB&&typeof wordReview==='function'){try{wordReview(fin)}catch(e){fin()}}else fin();return}
   LESSON.i=n;put();
   card(`<h2>${t(W.next)} (${n+1}/${LESSON.items.length})</h2><p>${name(LESSON.items[n])}</p>`,`<button class="big" id="lsNext">${t(W.next)} ▶</button>`);
   document.getElementById('lsNext').onclick=()=>jump(n)};
 });
}
