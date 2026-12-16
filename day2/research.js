// (12/09 owner) 연구용 익명 선택 기록. 보내는 것은 딱 10칸: ts·src·pid·grade·day·char·scene·choice·lang·mode.
// 이름·별명·성별·생년·자유 입력 글은 절대 보내지 않는다. 실패해도 게임은 그대로 간다(모두 try/catch, 결과 안 기다림).
// 서버(/api/choice-log)는 play.cloudladder.co.kr 에만 있다. GitHub Pages 에서는 아무것도 하지 않는다.
{
const ON=!/github\.io$/.test(location.hostname)&&!(typeof PREVIEW!=='undefined'&&PREVIEW);
const LOGURL='/api/choice-log';
const ls=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){}return null};
const pid=()=>{let p=ls('haru_pid');if(!p){try{p=crypto.randomUUID()}catch(e){p=''}if(!p)return 'anon';ls('haru_pid',p)}return p};
const src=()=>{try{const f=(new URLSearchParams(location.search).get('from')||'').replace(/[^\w.-]/g,'').slice(0,40);if(f&&!ls('haru_src'))ls('haru_src',f)}catch(e){}
 const s=ls('haru_src');if(s)return s;
 try{const c=JSON.parse(ls('haru_class')||'null');if(c&&c.c)return 'class:'+c.c}catch(e){}return 'direct'};
// (12/09) 반 주소로 들어온 아이는 학년을 동물(자리)마다 따로 기억한다(한 기기를 번갈아 써도 안 섞이게). 반 없이 하는 게임은 기기당 한 번(haru_grade).
const CLASSURL=(()=>{try{return !!(new URLSearchParams(location.search).get('c')||'').replace(/[^A-Za-z0-9]/g,'')}catch(e){return false}})();
const seatKey=()=>{try{const c=JSON.parse(ls('haru_class')||'null');if(c&&c.c&&c.s)return 'haru_grade@'+c.c+':'+c.s}catch(e){}return ''};
const grade=()=>{const g=parseInt(ls(seatKey()||'haru_grade'),10);return g>=1&&g<=6?g:null};
function sendChoice(o){if(!ON)return;try{
 const body=JSON.stringify({ts:new Date().toISOString(),src:src(),pid:pid(),grade:grade(),day:o.day,char:o.char,scene:o.scene,choice:o.choice,lang:o.lang,mode:o.mode});
 let ok=false;try{ok=!!(navigator.sendBeacon&&navigator.sendBeacon(LOGURL,new Blob([body],{type:'text/plain'})))}catch(e){}
 if(!ok)fetch(LOGURL,{method:'POST',headers:{'Content-Type':'text/plain'},body,keepalive:true}).catch(()=>{})}catch(e){}}
src();// 첫 방문 때 from= 을 남겨 둔다

// 어느 장면인지: 마지막으로 띄운 장면 그림 이름
let SC='';
if(ON&&typeof scene==='function'){const _sc=scene;scene=function(img){try{SC=String(img||'')}catch(e){}return _sc.apply(this,arguments)}}
// 관계 선택(점수 있는 보기)이 끝나 점수가 들어간 바로 뒤에 보낸다
if(ON&&typeof ask==='function'){const _ask=ask;ask=function(prompt,opts,cb){
 if(!opts||!opts.some(o=>o&&o.pts))return _ask.apply(this,arguments);
 let ch='';try{ch=(typeof SCENE_IDS!=='undefined'&&SCENE_IDS&&SCENE_IDS[0])||opts.map(o=>Object.keys(o.pts||{})[0]).find(Boolean)||''}catch(e){}
 const at={day:(typeof DAY!=='undefined'?DAY:null),char:ch,scene:SC};
 return _ask.call(this,prompt,opts,function(o){
  if(o&&/^[ABCD]$/.test(o.k||'')&&typeof heart==='function'){const _h=heart;let sent=false;
   heart=function(){const r=_h.apply(this,arguments);if(!sent){sent=true;setTimeout(()=>{heart=_h;go()},0)}return r};
   const go=()=>{try{let lg='';try{lg=UI+'-'+LANG}catch(e){}let md='free';try{if(window.LESSON)md='lesson';/* (12/12) 오늘 차시는 시험 모드로 돌지만 실제 수업이다 */else if(typeof TESTER!=='undefined'&&TESTER)md='test'}catch(e){}
    sendChoice({...at,choice:o.k,lang:lg,mode:md})}catch(e){}};
   if(!Object.keys(o.pts||{}).length){heart=_h;go()}}// 점수 없는 보기(D)는 바로
  return cb.apply(this,arguments)})}}

// 학년 묻기(처음 한 번) + 시작 화면 아래 알림
const GR_CSS=document.createElement('style');GR_CSS.textContent=`
#mcard .grade{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:16px 0 6px}
#mcard .grade button,#mcard .gskip{font:inherit;font-size:26px;font-weight:800;min-height:64px;background:#fff;border:2px solid #eadcc4;border-radius:16px;box-shadow:0 2px 0 #eadcc4;cursor:pointer;color:var(--ink)}
#mcard .grade button small{display:block;font-size:13px;font-weight:600;color:#9a7a55}
#mcard .gskip{display:block;width:100%;font-size:17px;min-height:48px;margin-top:4px;color:#9a7a55}
#mcard .grade button:active,#mcard .gskip:active{transform:translateY(2px);box-shadow:none}
#mcard .rnote{margin:14px 0 0;font-size:11.5px;line-height:1.5;color:#a89a86;text-align:center}`;
document.head.appendChild(GR_CSS);
const NOTE='수업 개선과 연구를 위해 선택 내용이 익명으로 기록됩니다. 이름 등 개인정보는 저장되지 않습니다.';
if(ON&&typeof start==='function'){const _start=start;start=function(){const a=arguments,self=this;
 const c=document.getElementById('mcard'),m=document.getElementById('modal');
 const go=()=>{const r=_start.apply(self,a);try{if(c&&c.classList.contains('lcard')&&!c.querySelector('.rnote'))c.insertAdjacentHTML('beforeend',`<p class="rnote">${NOTE}</p>`)}catch(e){}return r};
 if(CLASSURL||ls('haru_grade')!==null||!c||!m)return go();// 반 주소: 여기서 묻지 않고 동물을 고른 뒤에 묻는다(classroom.js)
 askGrade('haru_grade',go)}}
// 학년 카드: 고르면 key 에 적고 go
function askGrade(key,go){const c=document.getElementById('mcard'),m=document.getElementById('modal');
 try{c.classList.add('lcard');
  c.innerHTML=`<h2>몇 학년이에요?</h2><p class="sub">Lớp mấy? · 几年级？ · 何年生？ · Какой класс? · What grade?</p><div class="grade">${[1,2,3,4,5,6].map(n=>`<button data-g="${n}">${n}<small>학년</small></button>`).join('')}</div><button class="gskip">비밀이에요 🤫</button><p class="rnote">${NOTE}</p>`;
  m.classList.add('on');
  const done=v=>{ls(key,v);c.classList.remove('lcard');c.innerHTML='<p>…</p>';go()};// 다음 화면을 기다리는 동안 두 번 눌리지 않게
  c.querySelectorAll('.grade button').forEach(b=>b.onclick=()=>done(b.dataset.g));
  c.querySelector('.gskip').onclick=()=>done('null');
 }catch(e){return go()}}
// classroom.js 가 동물을 고른 바로 뒤에 쓴다: 이 동물이 이 기기에서 아직 학년을 안 골랐으면 묻는다
window.HARU_GRADE={need:()=>{const k=seatKey();return !!(ON&&k&&ls(k)===null)},ask:go=>{const k=seatKey();if(!k)return go();askGrade(k,go)}};

// ===== (12/16 owner) 연구용 행동 기록 확장 — /api/event-log 로 몇 개씩 묶어 보낸다 =====
// 기록하는 것(정해진 목록만, 반 수업이면 반 자리 번호=동물 번호도): 모든 선택(점수 없는 것 포함)·고르기까지 걸린 시간·고르다 바꾼 횟수·보기 위치,
// 낱말 찾기 틀린 횟수/다시 듣기 횟수, 🙋 도와주세요, 하루 시작(처음/다시)·끝·중간에 나감, 그때의 화면 언어·배우는 언어.
// 이름·별명·성별·생년·직접 쓴 글·소리·IP 는 보내지 않는다. 기기 번호(pid)는 무작위이고 사이트 데이터를 지우면 없어진다.
const EVURL='/api/event-log';const Q=[];let dayT0=0,lastEv='';
const now=()=>Math.round(performance.now());
const md=()=>{let m='free';try{if(window.LESSON)m='lesson';else if(typeof TESTER!=='undefined'&&TESTER)m='test'}catch(e){}return m};
const lg=()=>{try{return UI+'-'+LANG}catch(e){return ''}};
const dy=()=>{try{return typeof DAY!=='undefined'?DAY:null}catch(e){return null}};
const who=()=>{try{return (typeof SCENE_IDS!=='undefined'&&SCENE_IDS&&SCENE_IDS[0])||''}catch(e){return ''}};
function flush(){if(!ON||!Q.length)return;const ev=Q.splice(0,25);try{
 let seat=null;try{const c=JSON.parse(ls('haru_class')||'null');if(c&&c.c&&c.s)seat=+c.s||null}catch(e){}
 const body=JSON.stringify({src:src(),pid:pid(),seat,grade:grade(),lang:lg(),mode:md(),ev});
 let ok=false;try{ok=!!(navigator.sendBeacon&&navigator.sendBeacon(EVURL,new Blob([body],{type:'text/plain'})))}catch(e){}
 if(!ok)fetch(EVURL,{method:'POST',headers:{'Content-Type':'text/plain'},body,keepalive:true}).catch(()=>{})}catch(e){}if(Q.length)flush()}
// e: [종류, 날, 친구, 장면, 값, 위치, 걸린ms, 횟수, 횟수2, 시각]
function ev(type,o){if(!ON)return;try{o=o||{};lastEv=type;
 Q.push([type,o.day!==undefined?o.day:dy(),o.char!==undefined?o.char:who(),o.scene!==undefined?o.scene:SC,o.val==null?'':String(o.val),o.pos||0,o.ms||0,o.n||0,o.n2||0,new Date().toISOString()]);
 if(Q.length>=8)flush()}catch(e){}}
window.HARU_EV=ev;
// 1) 모든 선택: 무엇을, 몇 번째 자리에 보인 것을, 얼마 만에, 몇 번 바꿔 골랐는지
let pos=0,taps=0;
try{const ch=document.getElementById('choices');if(ch)ch.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button');if(!b||b.classList.contains('okpick'))return;
 const bs=[...ch.querySelectorAll('button:not(.okpick)')];const i=bs.indexOf(b);if(i>=0){pos=i+1;taps++}},true)}catch(e){}
if(ON&&typeof ask==='function'){const _a2=ask;ask=function(prompt,opts,cb){
 const t0=now(),at={day:dy(),char:who(),scene:SC};pos=0;taps=0;
 let ch=at.char;try{if(!ch)ch=(opts||[]).map(o=>Object.keys((o&&o.pts)||{})[0]).find(Boolean)||''}catch(e){}
 return _a2.call(this,prompt,opts,function(o){try{const i=(opts||[]).indexOf(o);
  ev('choice',{...at,char:ch,val:(o&&o.k)||('i'+i),pos,ms:now()-t0,n:taps,n2:(opts||[]).length})}catch(e){}
  return cb.apply(this,arguments)})}}
// 2) 낱말 찾기: 틀린 횟수·다시 듣기 횟수·걸린 시간
if(ON&&typeof cardFind==='function'){const _cf=cardFind;cardFind=function(k,goal,done,others){const t0=now();let wrong=0,again=0;
 const c=document.getElementById('mcard');const h=e=>{const t=e.target;if(!t||!t.id)return;if(t.id==='again')again++;else if(t.id==='okb'){const s=c.querySelector('.pick button.ok');if(s&&s.dataset.k!==k)wrong++}};
 try{c&&c.addEventListener('click',h,true)}catch(e){}
 return _cf.call(this,k,goal,function(){try{c&&c.removeEventListener('click',h,true);ev('word',{val:k,ms:now()-t0,n:wrong,n2:again})}catch(e){}return done&&done.apply(this,arguments)},others)}}
// 3) 하루 시작(이 기기에서 이 날을 몇 번째 하는지)·끝·중간에 나감
const seen=d=>{try{const k='haru_dayseen'+(seatKey()?'@'+seatKey().slice(11):'');const m=JSON.parse(ls(k)||'{}');m[d]=(m[d]||0)+1;ls(k,JSON.stringify(m));return m[d]}catch(e){return 0}};
function hookDay(){if(typeof startDay==='function'&&!startDay.__ev){const _sd=startDay;startDay=function(n){try{dayT0=now();const c=seen(n);ev('day_start',{day:n,char:'',scene:'',val:c>1?'again':'first',n:c})}catch(e){}return _sd.apply(this,arguments)};startDay.__ev=1}
 if(typeof end2==='function'&&!end2.__ev){const _e2=end2;end2=function(){try{ev('day_end',{char:'',ms:dayT0?now()-dayT0:0});flush()}catch(e){}return _e2.apply(this,arguments)};end2.__ev=1}}
if(ON)hookDay();// classroom.js 는 이 파일 뒤에 실려서 이 함수를 감싼다(그래도 한 번만 기록)
// 4) 반 수업의 🙋 도와주세요(손 들기·내리기)
if(ON)document.addEventListener('click',e=>{try{const b=e.target.closest&&e.target.closest('#clsHand');if(b)ev('help',{val:b.classList.contains('up')?'down':'up'})}catch(x){}},true);
let left=false;
if(ON)document.addEventListener('visibilitychange',()=>{try{if(document.visibilityState==='hidden'){if(!left){left=true;ev('leave',{val:lastEv,ms:dayT0?now()-dayT0:0})}flush()}else left=false}catch(e){}});
if(ON)addEventListener('pagehide',()=>{try{if(!left){left=true;ev('leave',{val:lastEv,ms:dayT0?now()-dayT0:0})}flush()}catch(e){}});
}
