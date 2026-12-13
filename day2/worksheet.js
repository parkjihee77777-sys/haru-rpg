// (12/12 owner) 온라인 활동지 — 한국어학급용. 반 주소로 들어온 학생에게만, 하루 끝 복습 게임 다음·「N일차 끝」 카드 앞에 뜬다.
// 아이마다 만난 친구·만난 횟수가 달라 종이에 낱말을 미리 찍을 수 없어서, 그 아이가 오늘 찾은 낱말로 여기서 만든다.
//  ① 따라 쓰기: 오늘 찾은 낱말(3개까지)을 흐린 글자 위에 손가락으로 쓴다. 글자를 치지 않는다.
//  ② 친구 마음: 오늘 만난 친구마다 표정 하나를 고른다(정답 없음).
//  ③ 종이에 옮겨 쓰기: 오늘 낱말을 모두 크게 보여 주고(→ 종이 일자별 활동지 5번 칸에 보고 쓴다), 오늘 만난 친구 얼굴과 그 친구와 만난 횟수(= 친구별 활동지 쪽 번호)를 보여 준다.
// 끝나면 반 서버에 {날짜, 낱말(따라 썼는지), 친구 마음}만 보낸다(선생님 화면 학생 칸에 보임). 반 코드 없이 들어온 학생은 아무것도 안 뜨고 안 보낸다.
// 시험: 주소에 ?ws=1 (반 없이도 뜸, 서버에 안 보냄). review.js 보다 먼저 읽는다(복습 → 활동지 → 끝 카드 순서).
{
const WS_TEST=/[?&]ws=1/.test(location.search);
const cls=()=>{try{return JSON.parse(localStorage.getItem('haru_class')||'null')}catch(e){return null}};
const W={
 trace:{ko:'따라 써요',vi:'Viết theo nhé',zh:'跟着写',ja:'なぞって かこう',ru:'Обведи',en:'Trace it',id:'Ikuti tulisannya'},
 feel:{ko:n=>`오늘 ${n}의 마음은 어땠을까요?`,vi:n=>`Hôm nay ${n} cảm thấy thế nào?`,zh:n=>`今天${n}的心情怎么样？`,ja:n=>`きょう ${n}は どんな きもち だった？`,ru:n=>`Что сегодня чувствовал(а) ${n}?`,en:n=>`How did ${n} feel today?`,id:n=>`Bagaimana perasaan ${n} hari ini?`},
 paper:{ko:'종이에 옮겨 써요',vi:'Chép vào giấy nhé',zh:'抄到纸上',ja:'かみに うつして かこう',ru:'Перепиши на листок',en:'Copy onto your paper',id:'Salin ke kertas'},
 f:{ko:['기뻐요','슬퍼요','화나요','무서워요','괜찮아요'],vi:['Vui','Buồn','Giận','Sợ','Bình thường'],zh:['开心','难过','生气','害怕','还好'],ja:['うれしい','かなしい','おこってる','こわい','だいじょうぶ'],ru:['Радость','Грусть','Злость','Страх','Нормально'],en:['Happy','Sad','Angry','Scared','Okay'],id:['Senang','Sedih','Marah','Takut','Biasa saja']}};
const FACE=['😊','😢','😠','😨','😐'];
const ui=()=>{try{return W.trace[UI]?UI:'ko'}catch(e){return 'ko'}};
const koWord=k=>{try{return (D2WORDS[k]&&D2WORDS[k].ko)||LANGS.ko.words[k]||k}catch(e){return k}};
const metN=id=>{try{return Math.max(0,Math.min(99,Number(MEET[id])||0))}catch(e){return 0}};// 그 친구와 지금까지 만난 횟수 = 친구별 종이 활동지 쪽 번호
const koName=id=>{try{return NAME[id]||D2NAME[id]||id}catch(e){return id}};
function wsWords(max){const out=[];for(const k of TODAY){if(out.length>=(max||3))break;try{if(cardOf(k)&&LANGS[LANG].words[k]&&!D2IDS.includes(k))out.push(k)}catch(e){}}return out}

{const st=document.createElement('style');st.textContent=`
#mcard.wscard{padding:14px 14px 18px;max-width:min(600px,96vw)}
.wsh{font-weight:800;font-size:20px;color:var(--ink);margin:0 0 10px;text-align:center}
.wstop{display:flex;gap:6px;justify-content:center;margin:0 0 10px}.wstop i{width:30px;height:9px;border-radius:99px;background:#e8dcc4}.wstop i.d{background:var(--mint)}
.wsq{display:flex;justify-content:center;align-items:center;gap:14px;margin:0 0 10px}
.wsq img{width:96px;height:96px;object-fit:cover;border-radius:16px;border:4px solid var(--line)}
.wsq img.fc{border-radius:50%}
.wsb{font:inherit;font-size:26px;background:#fff;border:4px solid var(--line);border-radius:16px;box-shadow:0 4px 0 var(--line);padding:8px 16px;cursor:pointer;color:var(--ink)}
.wsb.sm{font-size:20px;padding:6px 12px}
.wspad{position:relative;margin:0 auto;border:4px solid var(--line);border-radius:18px;background:#fffdf7;overflow:hidden;touch-action:none}
.wspad canvas{display:block;touch-action:none}
.wspad.ok{border-color:var(--mint);background:#eafff6}
.wsrow{display:flex;justify-content:center;gap:12px;margin:12px 0 0;min-height:52px}
.wsf{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;max-width:520px;margin:0 auto}
.wsf button{font:inherit;background:#fff;border:4px solid var(--line);border-radius:16px;box-shadow:0 4px 0 var(--line);padding:8px 0;min-width:0;cursor:pointer;color:var(--ink);font-weight:800;font-size:clamp(11px,3.3vw,14px);word-break:keep-all;overflow-wrap:anywhere}
.wsf button b{display:block;font-size:clamp(26px,8vw,34px);line-height:1.2;font-weight:400}
.wsf button.ok{border-color:var(--mint);background:#eafff6;box-shadow:0 4px 0 #3f9a7c}
.wsm{display:flex;justify-content:center;gap:18px;margin:0 0 10px}.wsm div{display:flex;align-items:center;gap:8px}.wsm img{width:54px;height:54px;border-radius:50%;border:3px solid var(--line);object-fit:cover}.wsm b{font-size:30px;font-weight:900;color:var(--ink);background:#fff3d6;border:3px solid var(--line);border-radius:12px;min-width:44px;padding:0 8px;line-height:44px}
.wsl{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;margin:0 0 6px}
.wsl button{display:flex;align-items:center;gap:8px;font:inherit;background:#fff;border:3px solid var(--line);border-radius:14px;padding:4px 8px;min-width:0;cursor:pointer;color:var(--ink);text-align:left}
.wsl img{width:clamp(30px,6vh,44px);height:clamp(30px,6vh,44px);object-fit:cover;border-radius:12px;flex:none}
.wsl span{font-weight:800;font-size:clamp(17px,min(5.4vw,4.4vh),28px);line-height:1.15;word-break:keep-all;overflow-wrap:anywhere}`;
 document.head.appendChild(st)}

// 따라 쓰기 칸: 흐린 글자를 그리고, 손가락이 글자 위를 얼마나 지나갔는지(가려진 비율) 센다
function tracePad(box,word,onDone){
 const cw=Math.min(540,Math.max(240,(window.innerWidth||360)-64)),chh=Math.round(Math.min(200,cw*.42)),dpr=Math.min(2,window.devicePixelRatio||1);
 const cv=document.createElement('canvas');cv.width=cw*dpr;cv.height=chh*dpr;cv.style.width=cw+'px';cv.style.height=chh+'px';box.style.width=(cw+8)+'px';box.appendChild(cv);
 const g=cv.getContext('2d');g.scale(dpr,dpr);
 const fam=getComputedStyle(document.body).fontFamily||'sans-serif';let fs=Math.round(chh*.74);
 const setF=c=>{c.font=`800 ${fs}px ${fam}`;c.textAlign='center';c.textBaseline='middle'};
 setF(g);while(fs>28&&g.measureText(word).width>cw-28){fs-=4;setF(g)}
 // 글자 자리(가려야 할 점들)
 const mk=document.createElement('canvas');mk.width=cw;mk.height=chh;const mg=mk.getContext('2d');setF(mg);mg.fillStyle='#000';mg.fillText(word,cw/2,chh/2+2);
 const px=mg.getImageData(0,0,cw,chh).data,pts=[],step=5;
 for(let y=2;y<chh;y+=step)for(let x=2;x<cw;x+=step)if(px[(y*cw+x)*4+3]>120)pts.push([x,y,0]);
 const R=Math.max(9,fs*.11),lw=Math.max(7,fs*.1);let hit=0,done=false,last=null;
 const paint=()=>{g.clearRect(0,0,cw,chh);g.strokeStyle='#efe6d4';g.lineWidth=1;g.setLineDash([6,6]);g.beginPath();g.moveTo(0,chh/2);g.lineTo(cw,chh/2);g.stroke();g.setLineDash([]);setF(g);g.fillStyle='#d9cfbd';g.fillText(word,cw/2,chh/2+2)};
 paint();
 const mark=(x,y)=>{for(const p of pts)if(!p[2]){const dx=p[0]-x,dy=p[1]-y;if(dx*dx+dy*dy<=R*R){p[2]=1;hit++}}};
 const at=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*cw/r.width,(e.clientY-r.top)*chh/r.height]};
 const seg=(a,b)=>{g.strokeStyle='#3d3a33';g.lineWidth=lw;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke();
  const d=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(d/4));for(let i=0;i<=n;i++)mark(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n)};
 const check=()=>{if(done||!pts.length)return;if(hit/pts.length>=.72){done=true;box.classList.add('ok');onDone&&onDone()}};
 cv.addEventListener('pointerdown',e=>{if(done)return;e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}last=at(e);seg(last,last)});
 cv.addEventListener('pointermove',e=>{if(done||!last)return;e.preventDefault();const p=at(e);seg(last,p);last=p});
 const up=()=>{if(last){last=null;check()}};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);cv.addEventListener('pointerleave',up);
 return {clear(){if(done)return;hit=0;for(const p of pts)p[2]=0;paint()},ratio:()=>pts.length?hit/pts.length:0};
}

function worksheet(done){let fin=false;const m=document.getElementById('modal'),c=document.getElementById('mcard');
 const end=()=>{if(fin)return;fin=true;c.classList.remove('wscard');m.classList.remove('on');busy=false;done()};
 try{const ws=wsWords(),fr=(typeof PICKS!=='undefined'?PICKS:[]).filter(id=>D2IDS.includes(id)).slice(0,2);
  if(!ws.length&&!fr.length){end();return}
  busy=true;try{closeBubble()}catch(e){}try{setGoal('')}catch(e){}
  const L=ui(),res={ks:[],feel:[]},total=ws.length+fr.length+(ws.length?1:0);let n=0;
  const bar=()=>`<div class="wstop">${Array.from({length:total},(_,j)=>`<i class="${j<n?'d':''}"></i>`).join('')}</div>`;
  const show=h=>{c.className='card wscard';c.innerHTML=bar()+h;m.classList.add('on')};
  const steps=[];
  // ① 따라 쓰기
  ws.forEach(k=>steps.push(next=>{let ok=false,moved=false;
   show(`<p class="wsh">✏️ ${W.trace[L]}</p><div class="wsq"><img src="${cardOf(k)}" alt=""><button class="wsb" id="wssnd">🔊</button></div><div class="wspad" id="wspad"></div><div class="wsrow"><button class="wsb sm" id="wsclr">↺</button><button class="wsb sm" id="wsskip" style="visibility:hidden">▶</button></div>`);
   const go=()=>{if(moved)return;moved=true;res.ks.push([k,koWord(k),ok?1:0]);n++;next()};
   const pad=tracePad(c.querySelector('#wspad'),wordOf(k),()=>{ok=true;chime();setTimeout(()=>speak(k),200);setTimeout(go,1300)});
   setTimeout(()=>speak(k),350);c.querySelector('#wssnd').onclick=()=>speak(k);c.querySelector('#wsclr').onclick=()=>pad.clear();
   const sk=c.querySelector('#wsskip');sk.onclick=go;setTimeout(()=>{if(!moved&&sk.isConnected)sk.style.visibility='visible'},9000)}));
  // ② 친구 마음 (정답 없음)
  fr.forEach(id=>steps.push(next=>{let moved=false;const lab=LANG==='ko'?W.f.ko:W.f[L];
   show(`<div class="wsq"><img class="fc" src="faces/${id}_smile.jpg" alt=""></div><p class="wsh">${W.feel[L](nm(id)||koName(id))}</p><div class="wsf">${FACE.map((f,i)=>`<button data-i="${i}"><b>${f}</b>${lab[i]}</button>`).join('')}</div>`);
   c.querySelectorAll('.wsf button').forEach(b=>b.onclick=()=>{if(moved)return;moved=true;b.classList.add('ok');chime();res.feel.push([koName(id),Number(b.dataset.i),metN(id)]);n++;setTimeout(next,700)})}));
  // ③ 종이에 옮겨 쓰기
  if(ws.length)steps.push(next=>{const all=wsWords(12);show(`<p class="wsh">📄 ${W.paper[L]}</p>${fr.length?`<div class="wsm">${fr.map(id=>`<div><img src="faces/${id}_smile.jpg" alt=""><b>${metN(id)||''}</b></div>`).join('')}</div>`:''}<div class="wsl">${all.map(k=>`<button data-s="${k}"><img src="${cardOf(k)}" alt=""><span>${wordOf(k)}</span></button>`).join('')}</div><button class="big" id="wsgo">▶</button>`);
   c.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>speak(b.dataset.s));const born=performance.now();c.querySelector('#wsgo').onclick=()=>{if(performance.now()-born<600)return;n++;next()}});
  let i=0;const run=()=>{if(i>=steps.length){send(res);end();return}steps[i++](run)};run();
 }catch(e){console.warn('worksheet',e);end()}}

function send(res){const C=cls();if(!C||!C.c||!C.s||!C.ws||WS_TEST)return;
 try{fetch('/api/haruclass',{method:'POST',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify({a:'ws',c:C.c,s:C.s,d:DAY,ks:res.ks,feel:res.feel}),keepalive:true}).catch(()=>{})}catch(e){}}

const WS_DONE=new Set();
{const _e2=end2;end2=function(){const a=arguments,self=this;if(DAY>=2&&!WS_DONE.has(DAY)&&!window.LESSON&&(WS_TEST||(cls()||{}).ws)){WS_DONE.add(DAY);worksheet(()=>_e2.apply(self,a));return}return _e2.apply(self,a)}}
{const _sd=startDay;startDay=function(n){WS_DONE.delete(n);return _sd.apply(this,arguments)}}
window.__worksheet=worksheet;
}
