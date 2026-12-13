/* 🎧 القارئ العربي: بيقرأ القصص والمسيرات بصوت (صوت الجهاز هلّق، والمحرّك جاهز ينضاف إله صوت سحابي بعدين) */
(function(){if(window.__TMREAD)return;
const RK='tmRead1';const PR=(()=>{try{return JSON.parse(localStorage.getItem(RK)||'{}')||{}}catch(e){return {}}})();const save=()=>{try{localStorage.setItem(RK,JSON.stringify(PR))}catch(e){}};
const SS=window.speechSynthesis;
/* تنظيف النص عشان ينقرأ صح */
function clean(t){t=String(t||'');
  t=t.replace(/[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}️‍⃣]/gu,' ');
  t=t.replace(/\b(1[89]\d\d|20\d\d)\s*\/\s*(\d\d)\b/g,(m,a,b)=>a+' إلى '+a.slice(0,2)+b);
  t=t.replace(/\b(1[89]\d\d|20\d\d)\s*[–—-]\s*(1[89]\d\d|20\d\d|\d\d)\b/g,(m,a,b)=>a+' إلى '+(b.length===2?a.slice(0,2)+b:b));
  t=t.replace(/\b(\d{1,2})\s*[–—-]\s*(\d{1,2})\b/g,'$1 مقابل $2');
  t=t.replace(/\s*[←→]\s*/g,'، ثم ').replace(/\s*×\s*/g,' ضد ').replace(/\s*[·•|]\s*/g,'، ').replace(/\s*[—–]\s*/g,'، ');
  t=t.replace(/https?:\S+/g,'').replace(/[«»"“”]/g,'').replace(/\(\s*\)/g,'').replace(/\s+/g,' ').replace(/(،\s*)+/g,'، ').replace(/^\s*،\s*|\s*،\s*$/g,'').trim();return t}
function split(t){const out=[];String(t).replace(/([.!؟?؛:])\s+/g,'$1\n').split(/\n+/).forEach(s=>{s=clean(s);if(!s||!/[\p{L}\p{N}]/u.test(s))return;while(s.length>220){let k=s.lastIndexOf('،',200);if(k<60)k=s.lastIndexOf(' ',200);if(k<60)k=200;out.push(s.slice(0,k).trim());s=s.slice(k+1).trim()}if(s)out.push(s)});const M=[];out.forEach(s=>{const l=M[M.length-1];if(l&&l.length+s.length<170)M[M.length-1]=l+(/[.!؟?؛:،]$/.test(l)?' ':'، ')+s;else M.push(s)});return M}
/* نص عنصر: بنشيل الأزرار والروابط والصور، وبناخد سطر سطر */
function textOf(el){if(!el)return '';if(typeof el==='string')return el;let t='';try{const c=el.cloneNode(true);c.querySelectorAll('button,script,style,select,input,textarea,img,svg,a.edsl,.edlv,.edrl,.noread,[aria-hidden="true"]').forEach(x=>x.remove());c.querySelectorAll('li,p,div,tr,h1,h2,h3,h4,summary,br,.s,.edi').forEach(x=>{x.append(document.createTextNode('\n'))});c.querySelectorAll('.edi small').forEach(x=>x.append(document.createTextNode('،')));c.querySelectorAll('small,b,span,td,th').forEach(x=>{x.prepend(document.createTextNode(' '));x.append(document.createTextNode(' '))});t=c.textContent}catch(e){t=el.textContent||''}return t}
/* الأصوات العربية: الأحسن أول */
function voices(){const V=(SS&&SS.getVoices()||[]).filter(v=>/^ar/i.test(v.lang));const sc=v=>(/premium|enhanced|neural|natural/i.test(v.name)?10:0)+(/majed|maged|tarik|hamed|laila|mariam|zariyah|hoda|naayf/i.test(v.name)?3:0)+(/sa/i.test(v.lang)?1:0)+(v.localService?1:0);return V.sort((a,b)=>sc(b)-sc(a))}
function pickVoice(){const V=voices();return V.find(v=>v.voiceURI===PR.v)||V[0]||null}
/* المحرّك: صوت الجهاز. (السحابي بينضاف هون بعدين: نفس speak/stop) */
const DEV={queue:true,speak(s,rate,onend,onerr,onstart){const u=new SpeechSynthesisUtterance(s);const v=pickVoice();if(v){u.voice=v;u.lang=v.lang}else u.lang='ar-SA';u.rate=rate;u.pitch=1;u.onend=onend;if(onstart)u.onstart=onstart;u.onerror=e=>{(e&&e.error==='interrupted'||e&&e.error==='canceled')?0:onerr&&onerr(e)};SS.speak(u)},stop(){try{SS.cancel()}catch(e){}},pause(){try{SS.pause()}catch(e){}},resume(){try{SS.resume()}catch(e){}}};
let ENG=DEV;
let host=null,R=null,Q=[],idx=0,playing=false,title='',tok=0,onNext=null;
const RATES=[.9,1,1.15,1.3,1.5,1.75,2];
function ui(){if(host&&document.documentElement.contains(host))return;host=document.createElement('div');host.id='tm-read';host.style.cssText='position:fixed;left:0;right:0;bottom:0;z-index:2147483647';document.documentElement.appendChild(host);R=host.attachShadow({mode:'open'});
  R.innerHTML=`<style>:host{all:initial}*{box-sizing:border-box}.b{direction:rtl;font:15px/1.6 -apple-system,system-ui,"Segoe UI",Tahoma,sans-serif;background:#fff;color:#16221c;border-top:1px solid #d6e0da;box-shadow:0 -6px 22px rgba(0,0,0,.12);padding:10px 12px calc(10px + env(safe-area-inset-bottom,0px));border-radius:18px 18px 0 0;max-width:900px;margin:0 auto}
.t{display:flex;align-items:center;gap:8px}.t b{flex:1;font-size:16px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.cur{font-size:18px;line-height:1.8;margin:6px 2px 8px;min-height:2.2em;max-height:5.6em;overflow:auto;color:#1f3b2c}
.bar{height:6px;border-radius:9px;background:#e6ece8;overflow:hidden;margin-bottom:8px}.bar i{display:block;height:100%;width:0;background:#2e9d5b;transition:width .3s}
.c{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.c button,.c select{font:inherit;font-size:15px;border:1px solid #c9d6ce;background:#f6faf7;color:#16221c;border-radius:12px;padding:7px 12px;cursor:pointer}.c .pp{background:#1f6b46;color:#fff;border-color:#1f6b46;font-size:20px;min-width:56px}.c select{max-width:150px}.c .n{margin-inline-start:auto;font-size:13px;color:#5b6b62}.x{border:0;background:none;font-size:20px;cursor:pointer;color:#5b6b62}.mut{font-size:13px;color:#8a979f}</style>
<div class="b"><div class="t"><b class="tt"></b><button class="x" title="سكّر">✕</button></div><div class="bar"><i></i></div><div class="cur"></div>
<div class="c"><button class="pv" title="الجملة اللي قبل">⏮</button><button class="pp">⏸</button><button class="nx" title="الجملة الجاية">⏭</button><button class="sd" title="أبطأ">🐢</button><button class="rt" title="السرعة"></button><button class="su" title="أسرع">🐇</button><select class="vs"></select><button class="ns" style="display:none">⏭ القصة الجاية</button><span class="n"></span></div></div>`;
  const $=s=>R.querySelector(s);$('.x').onclick=stop;$('.pp').onclick=()=>{playing?pause():resume()};$('.pv').onclick=()=>go(idx-1);$('.nx').onclick=()=>go(idx+1);
  const setR=d=>{const k=Math.max(0,Math.min(RATES.length-1,RATES.indexOf(rate())+d));PR.r=RATES[k];save();draw();if(playing)go(idx)};$('.su').onclick=()=>setR(1);$('.sd').onclick=()=>setR(-1);$('.rt').onclick=()=>setR(1);
  const vs=$('.vs');const fillV=()=>{const V=voices();vs.innerHTML='';if(!V.length){vs.append(new Option('صوت الجهاز','') );return}V.forEach(v=>vs.append(new Option('🗣 '+v.name.replace(/\s*\(.*\)$/,''),v.voiceURI)));const p=pickVoice();if(p)vs.value=p.voiceURI};fillV();try{SS.addEventListener('voiceschanged',fillV)}catch(e){}
  vs.onchange=()=>{PR.v=vs.value;save();if(playing)go(idx)};$('.ns').onclick=()=>{if(onNext){const f=onNext;f()}}}
function rate(){return RATES.includes(PR.r)?PR.r:1.15}
function draw(){if(!R)return;const $=s=>R.querySelector(s);$('.tt').textContent='🎧 '+(title||'القارئ');$('.cur').textContent=Q[idx]||(Q.length?'✅ خلصت':'');$('.bar i').style.width=(Q.length?Math.round(Math.min(idx,Q.length)*100/Q.length):0)+'%';$('.pp').textContent=playing?'⏸':'▶';$('.rt').textContent='×'+String(rate());$('.n').textContent=Q.length?Math.min(idx+1,Q.length)+' / '+Q.length:'';$('.ns').style.display=onNext?'':'none'}
function fin(my){playing=false;idx=Q.length;draw();if(onNext&&PR.auto){setTimeout(()=>{if(my===tok&&onNext)onNext()},900)}}
function go(i){const my=++tok;ENG.stop();if(i<0)i=0;idx=i;if(idx>=Q.length){fin(my);return}playing=true;draw();
  if(ENG.queue){const err=()=>{if(my!==tok)return;playing=false;draw();const c=R&&R.querySelector('.cur');if(c)c.textContent='⚠️ الجهاز ما قدر يقرأ. جرّب صوت ثاني من القائمة.'};for(let k=idx;k<Q.length;k++){const kk=k;ENG.speak(Q[kk],rate(),()=>{if(my!==tok)return;if(kk>=Q.length-1)fin(my);else if(idx<=kk){idx=kk+1;draw()}},err,()=>{if(my!==tok)return;idx=kk;draw()})}return}
  ENG.speak(Q[idx],rate(),()=>{if(my!==tok)return;go(idx+1)},()=>{if(my!==tok)return;playing=false;draw();const c=R&&R.querySelector('.cur');if(c)c.textContent='⚠️ الجهاز ما قدر يقرأ. جرّب صوت ثاني من القائمة.'})}
function pause(){playing=false;tok++;ENG.stop();draw()}
function resume(){go(idx)}
function stop(){tok++;ENG.stop();playing=false;Q=[];onNext=null;if(host){host.remove();host=null;R=null}}
/* parts: نصوص أو عناصر. o.title، o.next: دالة للقصة الجاية */
function play(parts,o){o=o||{};if(!SS||typeof SpeechSynthesisUtterance==='undefined'){alert('المتصفح ما بيدعم القراءة بصوت');return}ui();title=o.title||'';onNext=o.next||null;Q=[];[].concat(parts).forEach(p=>{split(textOf(p)).forEach(s=>Q.push(s))});if(!Q.length){Q=['ما في نص أقرأه هون.']}go(0)}
function btn(getParts,o,doc){doc=doc||document;const b=doc.createElement('button');b.type='button';b.className='tmrd noread';b.textContent='🎧 اسمع';b.title='اقرألي إياها بصوت';b.style.cssText='font:inherit;font-size:14px;border:1px solid #2e9d5b;background:#e8f6ee;color:#1f6b46;border-radius:999px;padding:4px 12px;cursor:pointer;margin-inline-start:6px;font-weight:800';b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();try{const P=typeof getParts==='function'?getParts():getParts;play(P,typeof o==='function'?o():o)}catch(x){}},true);return b}
window.__TMREAD={play,stop,btn,clean,split,textOf,voices,setEngine:e=>{ENG=e||DEV}};
})();
