// ---------- text that fits its bubble (loaded last) ----------
// Lines break only between words: a Korean word keeps its particle and its quotes (「줄게」는, ‘낮춰’가, 가야지~), a foreign word stays whole.
// The talk panel avoids a lone word on the last line; an over-head bubble too tall for the screen goes to the talk panel instead;
// the OK button wraps instead of running off a phone screen.
{
const st=document.createElement('style');
st.textContent=`.tk{white-space:nowrap}.ph{display:inline-block;max-width:100%;text-indent:0;white-space:normal}
#line,#choices button,.card p{text-wrap:pretty}
.bubble{white-space:normal;max-width:min(420px,92vw);text-align:center;text-wrap:balance;line-height:1.3}
@media (max-width:600px){.bubble{max-width:min(420px,96vw)}}
.tk.tkw{white-space:normal;overflow-wrap:anywhere}
#talk.asking.tight{padding:10px 12px}#talk.asking.tight #line{font-size:16px;line-height:1.4}#talk.asking.tight #choices{gap:6px;margin-top:6px}#talk.asking.tight #choices button{padding:7px 12px;font-size:15px}
#talk.asking.tight2 #choices button{font-size:14px;line-height:1.3;padding:6px 11px}#talk.asking.tight2 #who{margin-bottom:1px}`;
document.head.appendChild(st);
// wrap every space-separated piece of the element's text in a no-break span (long pieces and Chinese/Japanese, which has no spaces, can still break)
function fitTokens(el){if(!el)return;const walk=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);const ns=[];while(walk.nextNode())ns.push(walk.currentNode);
 for(const n of ns){if(n.parentNode&&n.parentNode.classList&&n.parentNode.classList.contains('tk'))continue;const parts=n.nodeValue.split(/(\s+)/);if(parts.length<2&&!/\S/.test(n.nodeValue))continue;
  const f=document.createDocumentFragment();for(const p of parts){if(!p)continue;if(/^\s+$/.test(p)||p.length>18||/[\u3040-\u30ff\u3400-\u9fff]/.test(p)){f.appendChild(document.createTextNode(p));continue}const s=document.createElement('span');s.className='tk';s.textContent=p;f.appendChild(s)}
  n.parentNode.replaceChild(f,n)}
 keepPhrases(el);wideTokens(el)}
// (12/09) a word kept whole that is wider than its box (「번호순·가위바위보·생일순으로」 in the talk panel on a phone ran out of the panel):
// it is cut after a middle dot or slash first; a piece still too wide may break anywhere
function wideTokens(el){let box=el;while(box&&!box.clientWidth)box=box.parentElement;/* a bubble's text is an inline span: its bubble is the box */if(!el||!box||box===document.body)return;const cs=getComputedStyle(box),room=box.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);if(!(room>40))return;
 for(const t of [...el.querySelectorAll('.tk')]){if(t.offsetWidth<=room||t.children.length)continue;const parts=t.textContent.split(/(?<=[·・∙\/])/);
  if(parts.length<2){t.classList.add('tkw');continue}
  const f=document.createDocumentFragment();for(const p of parts){const s=document.createElement('span');s.className='tk';s.textContent=p;f.appendChild(s)}t.parentNode.replaceChild(f,t)}
 for(const t of el.querySelectorAll('.tk'))if(t.offsetWidth>room)t.classList.add('tkw')}
// (11/26 owner: 장학사 「문장이 끊긴다」 — 「오늘부터 새 학교야. 여기 / 말도 아직 서툰데……」, 「아침. 아직 풀지 못한 / 상자들이」)
// each clause (up to the next . , ? ! … 」 etc.) becomes an inline block: a clause that does not fit on the rest of a line starts on a new line
// instead of being cut in the middle; a clause longer than a whole line still wraps between words inside its block
// (11/28 owner: 「단어 문제 카드가 잘못 뜬다」) only a plain line of text: tapword.js also runs this on whole boxes (#modal, #talk, #toast, #scene),
// and cutting a box with cards in it copied the card window (two #mcard: the title alone in one box, the old cards left on screen next to the new ones)
function keepPhrases(el){if(!el||el.querySelector('.ph')||el.querySelector('div,p,h1,h2,h3,button,img,ul,li,input,[id]'))return;const walk=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);const ns=[];let full='';const at=[];
 while(walk.nextNode()){const n=walk.currentNode;ns.push(n);for(let i=0;i<n.nodeValue.length;i++)at.push([n,i]);full+=n.nodeValue}
 const cuts=[0];full.replace(/[.?!,…~」』)\]。，！？]+(?=\s)/g,(m,o)=>{cuts.push(o+m.length);return m});cuts.push(full.length);
 const segs=[];for(let k=0;k+1<cuts.length;k++){let a=cuts[k],b=cuts[k+1];while(a<b&&/\s/.test(full[a]))a++;while(b>a&&/\s/.test(full[b-1]))b--;if(b>a)segs.push([a,b])}
 if(segs.length<2)return;
 // start/end outside the word spans (.tk, a taught word) so the clause block never ends up inside a no-wrap word
 const up=(n,first)=>{while(n.parentNode&&n.parentNode!==el&&(first?n.parentNode.firstChild:n.parentNode.lastChild)===n)n=n.parentNode;return n};
 for(const [a,b] of segs.reverse()){const r=document.createRange();try{const [sn,so]=at[a],[en,eo]=at[b-1];
  if(so===0)r.setStartBefore(up(sn,true));else r.setStart(sn,so);
  if(eo===en.nodeValue.length-1)r.setEndAfter(up(en,false));else r.setEnd(en,eo+1);
  const s=document.createElement('span');s.className='ph';s.appendChild(r.extractContents());r.insertNode(s)}catch(x){}}}
window.fitTokens=fitTokens;
// over-head bubbles: whole words; one taller than about four lines (five on a wide screen) moves to the talk panel
const _showSay=showSay;
showSay=function(who,text){const ok=_showSay(who,text);if(!ok||!sayEl)return ok;const tx=sayEl.querySelector('span');fitTokens(tx);
 const lh=parseFloat(getComputedStyle(sayEl).lineHeight)||30,lines=Math.round((tx?tx.getBoundingClientRect().height/(cam.s||1):0)/lh);
 if(lines>(innerWidth<600?4:5)){sayEl.remove();sayEl=null;return false}
 // (12/09) the line count above comes out short when the text is in clause blocks (.ph), so a very tall bubble could still run off
 // the top or bottom of the screen: one that does not fit on the screen goes to the talk panel as well
 {const r=sayEl.getBoundingClientRect();if(r.top<2||r.bottom>innerHeight-2){sayEl.remove();sayEl=null;return false}}
 return ok};
// the talk panel, the choices, the goal and the OK button
const _advance=advance;advance=function(){const r=_advance.apply(this,arguments);fitTokens(lineEl);return r};
// (12/09) a choice list taller than the screen (long Russian/English/Japanese choices on a 360x640 phone: the last choice was below the edge)
// gets the tighter look of the sideways phone (smaller gaps, 15px then 14px); a list that fits is not touched
function tightChoices(){const t=document.getElementById('talk');t.classList.remove('tight','tight2');if(t.scrollHeight>t.clientHeight+1){t.classList.add('tight');if(t.scrollHeight>t.clientHeight+1)t.classList.add('tight2')}}
const _ask=ask;ask=function(){const r=_ask.apply(this,arguments);fitTokens(lineEl);document.getElementById('talk').classList.remove('tight','tight2');document.querySelectorAll('#choices button').forEach(fitTokens);tightChoices();for(const ms of [80,450])setTimeout(()=>{if(chEl.classList.contains('on'))tightChoices()},ms);/* again after the taught words get their 🔊 marks */return r};
const _find=find;find=function(){const r=_find.apply(this,arguments);fitTokens(document.getElementById('goal'));return r};
const _setGoal=setGoal;setGoal=function(){const r=_setGoal.apply(this,arguments);fitTokens(document.getElementById('goal'));return r};
const _tapThing=tapThing;tapThing=function(){const r=_tapThing.apply(this,arguments);if(bubble){fitTokens(bubble);if(typeof keepOnScreen==='function')keepOnScreen(bubble)}return r};
}
