/* ===== 📝 دفتر الأغلاط الموحّد (24/12): أي مدرّب بيسجّل فيه السؤال اللي ما عرفته، وبيرجعلك بكرا ← بعد 3 أيام ← بعد أسبوع، وإذا عرفته بالثلاث بيخلص =====
   window.__TMMISS = {add(key,{q,a,x,src,k}), hit(key,ok), list(), due(), done(key,v)} — محفوظ بـtm-30 kv 'missBook' (بيتزامن، كل سؤال إله at).
   window.__TMMISSOPEN(onBack) = صفحة الدفتر. المصادر: ⚡ الموسم الحالي، 🎯 تحدي 30 (grade)، 🧠 مسار الحفظ، 🧠 اختبار البطولة. */
(function(){if(window.__TMMISS)return;
const STEP=[1,3,7],DAY=864e5;
function db(){return new Promise(res=>{let r;try{r=indexedDB.open('tm-30')}catch(e){res(null);return}r.onupgradeneeded=()=>{const d=r.result;['bank','kv','img'].forEach(n=>{if(!d.objectStoreNames.contains(n))d.createObjectStore(n)})};r.onsuccess=()=>res(r.result);r.onerror=()=>res(null)})}
async function kv(k,v){const d=await db();if(!d)return undefined;try{if(!d.objectStoreNames.contains('kv'))return undefined;return await new Promise(res=>{const t=d.transaction('kv',v===undefined?'readonly':'readwrite');const q=v===undefined?t.objectStore('kv').get(k):t.objectStore('kv').put(v,k);t.oncomplete=()=>res(q.result);t.onerror=t.onabort=()=>res(undefined)})}finally{d.close()}}
let C=null,CT=0;const load=async()=>{if(!C||Date.now()-CT>15000){C=(await kv('missBook'))||{};CT=Date.now()}return C};
/* قبل الحفظ بندمج مع المحفوظ (لو المزامنة جابت إشي جديد بالنص) — الأحدث بـat بيغلب */
const save=async()=>{const cur=(await kv('missBook'))||{};for(const k in cur){if(!C[k]||(cur[k].at||0)>(C[k].at||0))C[k]=cur[k]}await kv('missBook',C);CT=Date.now()};
const txt=v=>v==null?'':typeof v==='string'?v:(v.textContent!=null?v.textContent:String(v));
async function add(key,o){if(!key||!o)return null;const q=txt(o.q).replace(/\s+/g,' ').trim();if(!q)return null;await load();const x=C[key]||{n:0};x.q=q.slice(0,400);x.a=txt(o.a).replace(/\s+/g,' ').trim().slice(0,600)||x.a||'';if(o.x)x.x=txt(o.x).slice(0,300);x.src=o.src||x.src||'';x.k=o.k||x.k||'';x.n=(x.n||0)+1;x.box=0;x.done=0;x.at=Date.now();x.due=x.at+STEP[0]*DAY;x.t0=x.t0||x.at;C[key]=x;await save();return x}
/* الصح بيقدّم بس إذا موعده إجا (عشان سؤال انعاد بنفس اليوم ما يخلص بسرعة)، والغلط بيرجّعه لبكرا */
async function hit(key,ok){await load();const x=C[key];if(!x)return null;const now=Date.now();if(ok){if(x.done||(x.due&&x.due>now+6e4))return x;x.box=(x.box||0)+1;if(x.box>=STEP.length){x.done=1;x.due=0;x.fin=now}else x.due=now+STEP[x.box]*DAY}else{x.n=(x.n||0)+1;x.box=0;x.done=0;x.due=now+STEP[0]*DAY}x.at=now;await save();return x}
async function done(key,v){await load();const x=C[key];if(!x)return null;const now=Date.now();if(v){x.done=1;x.due=0;x.fin=now}else{x.done=0;x.box=0;x.due=now}x.at=now;await save();return x}
async function list(){await load();return Object.keys(C).filter(k=>!C[k].mv).map(k=>Object.assign({key:k},C[k]))}
/* السؤال تغيّر رقمه (كتابة اسم انصلحت): بننقله بمواعيده، والقديم بيضل مخبّى (mv) عشان المزامنة ما ترجّعه */
async function mv(L){await load();const now=Date.now();let n=0;L.forEach(([a,b,o])=>{const x=C[a];if(!x||x.mv)return;if(!C[b])C[b]=Object.assign({},x,o||{},{at:now});C[a]={mv:1,done:1,due:0,q:x.q,at:now};n++});if(n)await save();return n}
async function due(){const L=await list();const now=Date.now();return L.filter(x=>!x.done&&x.due&&x.due<=now)}
/* بيستعمله grade بتحدي 30 */
window.__TMMISSQ=(key,ok,qa)=>{try{if(ok)return hit(key,true);const o=typeof qa==='function'?qa():qa;return add(key,Object.assign({src:'🎯 تحدي 30'},o||{}))}catch(e){}};
window.__TMMISS={add,hit,done,list,due,mv,STEP,reload:()=>{C=null}};

const SRC_ORD=['🎯 التدريب اليومي','⚡ الموسم الحالي','🎯 تحدي 30','🧠 مسار الحفظ','🧠 اختبار البطولة'];
const dayStart=t=>{const d=new Date(t);d.setHours(0,0,0,0);return d.getTime()};
const when=t=>{if(!t)return '';const d=Math.round((dayStart(t)-dayStart(Date.now()))/DAY);return d<=0?'اليوم':d===1?'بكرا':d===2?'بعد بكرا':new Date(t).getDate()+'/'+(new Date(t).getMonth()+1)};
const nT=n=>n===1?'مرة':n===2?'مرتين':n+' مرات';
function openBook(onBack){let host=document.getElementById('tm-missbook');if(host)host.remove();host=document.createElement('div');host.id='tm-missbook';host.style.cssText='position:fixed;inset:0;z-index:2147483646';document.documentElement.appendChild(host);const R=host.attachShadow({mode:'open'});
  const E=(t,a,...k)=>{const e=document.createElement(t);if(a)for(const x in a){if(x==='class')e.className=a[x];else if(x.startsWith('on'))e[x]=a[x];else if(a[x]!=null)e.setAttribute(x,a[x])}k.flat(9).forEach(c=>{if(c==null||c===false)return;e.append(c.nodeType?c:String(c))});return e};
  const st=E('style');st.textContent=':host{all:initial}*{box-sizing:border-box}.w{position:absolute;inset:0;overflow:auto;-webkit-overflow-scrolling:touch;background:#f5f4fa;color:#1c1830;font:16px/1.6 -apple-system,system-ui,"Segoe UI",Tahoma,sans-serif;direction:rtl}'
   +'.top{position:sticky;top:0;z-index:5;background:linear-gradient(135deg,#3b2a7a,#5b3fb0);color:#fff;padding:10px 12px;display:flex;gap:7px;align-items:center;flex-wrap:wrap}.top h1{font-size:19px;margin:0;flex:1;min-width:150px}'
   +'button{font:inherit;font-size:15px;border:1px solid #d6d0ea;background:#fff;color:#1c1830;border-radius:10px;padding:7px 12px;cursor:pointer}button.p{background:#5b3fb0;color:#fff;border-color:#5b3fb0}.top button{border-color:rgba(255,255,255,.5);background:rgba(255,255,255,.12);color:#fff}.top button.p{background:#ffd54a;color:#3b2a00;border-color:#ffd54a}button:disabled{opacity:.5}'
   +'.in{padding:12px;max-width:1000px;margin:0 auto}.card{background:#fff;border:1px solid #e4e0f2;border-radius:14px;padding:12px 14px;margin:10px 0}.mut{color:#625b7a;font-size:14px}'
   +'.chips{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0}.chips button{border-radius:999px;font-size:14px;padding:4px 12px}.chips button.on{background:#5b3fb0;color:#fff;border-color:#5b3fb0}.stat{display:flex;gap:8px;flex-wrap:wrap;margin:4px 0}.stat span{background:#f0edf9;border-radius:10px;padding:3px 10px;font-size:14.5px}'
   +'details.sec{background:#fff;border:1px solid #e4e0f2;border-radius:14px;margin:10px 0;padding:4px 12px}details.sec>summary{font-size:18px;font-weight:800;cursor:pointer;padding:8px 2px;list-style:none}details>summary::-webkit-details-marker{display:none}details.sec>summary::before{content:"▸ ";color:#5b3fb0}details.sec[open]>summary::before{content:"▾ "}'
   +'.it{border-top:1px dashed #e4e0f2;padding:8px 0}.it .q{font-weight:700;font-size:16.5px}.it .a{margin:3px 0;font-size:16px;color:#3b2a7a;font-weight:700}.it .x{font-size:13.5px;color:#625b7a}.it .m{font-size:13px;color:#625b7a}.it .ac{display:flex;gap:6px;flex-wrap:wrap;margin-top:4px}.it .ac button{font-size:13.5px;padding:3px 10px;border-radius:999px}'
   +'.hid{display:inline-block;min-width:120px;text-align:center;background:#ece8f8;border-radius:8px;color:#5b3fb0;font-size:14px;cursor:pointer;padding:2px 10px}.ok{background:#e6f4ea!important;border-color:#34a853!important}.no{background:#fce8e6!important;border-color:#ea4335!important}'
   +'.qz{position:fixed;inset:0;background:rgba(20,10,40,.6);display:flex;align-items:center;justify-content:center;z-index:20;padding:14px}.qb{background:#fff;border-radius:18px;max-width:560px;width:100%;padding:18px;box-shadow:0 10px 40px rgba(0,0,0,.3);text-align:center;max-height:92vh;overflow:auto}.qb .qq{font-size:21px;font-weight:800;line-height:1.55;margin:10px 0 14px}.qb .aa{font-size:20px;font-weight:800;color:#3b2a7a;margin:8px 0 6px;min-height:30px}.qb .xx{font-size:14px;color:#625b7a;margin-bottom:8px}.qb .st{font-size:14px;color:#625b7a}.qb .bt{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:8px}.qb .bt button{font-size:18px;padding:10px 18px;border-radius:14px}';
  let L=[],F='',SRS0=0;const body=E('div');const stat=E('div',{class:'stat'});const chips=E('div',{class:'chips'});
  const runB=E('button',{class:'p'},'▶ راجع المستحق');const lisB=E('button',null,'🎧 اسمعهم');
  const close=()=>{try{window.__TMREAD&&window.__TMREAD.stop()}catch(e){}host.remove();if(onBack)onBack()};
  const wrap=E('div',{class:'w'},E('div',{class:'top'},E('h1',null,'📝 دفتر الأغلاط'),runB,lisB,E('button',{onclick:close},'رجوع ✕')),
    E('div',{class:'in'},E('div',{class:'card'},E('div',{class:'mut'},'أي سؤال بتقول عنه «❌ ما عرفتها» بأي مدرّب بيجي هون، وبيرجعلك بكرا، وبعد 3 أيام، وبعد أسبوع. إذا عرفته بالثلاث مرات بيخلص منه.'),stat,chips),body));
  R.append(st,wrap);
  const now=()=>Date.now();const isDue=x=>!x.done&&x.due&&x.due<=now();
  const pool=()=>L.filter(x=>!F||x.src===F);
  const dueL=()=>pool().filter(isDue).sort((a,b)=>(b.n||0)-(a.n||0)||(a.due-b.due));
  const row=(x,mode)=>{const a=E('div',{class:'a'});const ac=E('div',{class:'ac'});const xs=x.x?E('div',{class:'x'},x.x):null;
    const meta=E('div',{class:'m'},[x.src,'غلطت فيه '+nT(x.n||1),x.done?'✅ حفظته':(x.due?'بيرجع '+when(x.due):''),x.box&&!x.done?'المرحلة '+(x.box+1)+' من '+STEP.length:''].filter(Boolean).join(' · '));
    const it=E('div',{class:'it'},E('div',{class:'q'},x.q),a,xs,meta,ac);
    const showA=()=>{a.textContent=x.a||'—';if(xs)xs.style.display=''};
    if(mode==='due'){if(xs)xs.style.display='none';const h=E('span',{class:'hid'},'❓ اكبس للجواب');a.append(h);h.onclick=()=>{showA();ac.replaceChildren(E('button',{class:'ok',onclick:async()=>{await hit(x.key,true);await refresh()}},'✅ عرفتها'),E('button',{class:'no',onclick:async()=>{await hit(x.key,false);await refresh()}},'❌ ما عرفتها'))}}
    else showA();
    if(mode==='done')ac.append(E('button',{onclick:async()=>{await done(x.key,false);await refresh()}},'↩️ رجّعه للمراجعة'));else ac.append(E('button',{onclick:async()=>{await done(x.key,true);await refresh()}},'✔️ حافظه، شيله'));
    return it};
  const sec=(title,arr,mode,open)=>{const d=E('details',{class:'sec'},E('summary',null,title+' ('+arr.length+')'));let r=0;const fill=()=>{if(r)return;r=1;if(!arr.length){d.append(E('div',{class:'mut',style:'padding:6px 0 10px'},mode==='due'?'ما في إشي مستحق هلّق 👏':'—'));return}
      const N=200;arr.slice(0,N).forEach(x=>d.append(row(x,mode)));if(arr.length>N){const more=E('button',{style:'margin:8px 0'},'فرجيني الباقي ('+(arr.length-N)+')');more.onclick=()=>{more.remove();arr.slice(N).forEach(x=>d.append(row(x,mode)))};d.append(more)}};
    d.ontoggle=()=>{if(d.open)fill()};if(open){d.open=true;fill()}return d};
  const draw=()=>{const P=pool();const D=P.filter(isDue),U=P.filter(x=>!x.done&&!isDue(x)).sort((a,b)=>a.due-b.due),K=P.filter(x=>x.done).sort((a,b)=>(b.fin||0)-(a.fin||0));
    const tm=U.filter(x=>when(x.due)==='بكرا').length;
    stat.replaceChildren(E('span',null,'🔴 مستحق هلّق: '+D.length),E('span',null,'🟡 بكرا: '+tm),E('span',null,'🗓 الجاي: '+U.length),E('span',null,'✅ حفظتهم: '+K.length));
    const cnt={};L.forEach(x=>{cnt[x.src]=(cnt[x.src]||0)+1});const srcs=Object.keys(cnt).sort((a,b)=>{const i=SRC_ORD.indexOf(a),j=SRC_ORD.indexOf(b);return (i<0?99:i)-(j<0?99:j)});
    chips.replaceChildren(...(srcs.length>1?[E('button',{class:F?'':'on',onclick:()=>{F='';draw()}},'الكل ('+L.length+')'),...srcs.map(s=>E('button',{class:F===s?'on':'',onclick:()=>{F=s;draw()}},(s||'غير معروف')+' ('+cnt[s]+')'))]:[]));
    runB.textContent='▶ راجع المستحق ('+D.length+')';runB.disabled=!D.length;lisB.disabled=!D.length;
    body.replaceChildren(L.length?sec('🔴 مستحق هلّق',D.sort((a,b)=>(b.n||0)-(a.n||0)||(a.due-b.due)),'due',true):E('div',{class:'card'},E('div',{style:'font-size:30px;text-align:center'},'📭'),E('div',{class:'mut',style:'text-align:center'},'الدفتر فاضي لسا. أول ما تقول «❌ ما عرفتها» بأي مدرّب (⚡ الموسم الحالي، تحدي 30، مسار الحفظ، اختبار البطولة) السؤال بيجي هون.')),
      L.length?sec('🗓 الجاي',U,'up',false):null,L.length?sec('✅ حفظتهم',K,'done',false):null,
      SRS0?E('div',{class:'card mut'},'🎯 تحدي 30 عنده كمان '+SRS0+' سؤال غلطت فيهم قبل اليوم، وبيرجعولك جوّا تحدي 30 بمراجعته (بيدخلوا الدفتر أول ما تغلط فيهم مرة ثانية).'):null)};
  const refresh=async()=>{L=await list();draw()};
  /* ▶ مراجعة المستحق: سؤال ← 👀 ← ✅/❌ */
  runB.onclick=()=>{const Q=dueL().slice(0,30);if(!Q.length)return;let i=0,ok=0;const ov=E('div',{class:'qz'});const bx=E('div',{class:'qb'});ov.append(bx);wrap.append(ov);
    const fin=()=>{bx.replaceChildren(E('div',{class:'qq'},(ok===Q.length?'🏆 ':ok>=Q.length/2?'👏 ':'💪 ')+ok+' من '+Q.length),E('div',{class:'st'},Q.length-ok?'اللي ما عرفتهم راجعين بكرا':'كلهم صح! كل واحد تقدّم خطوة'),E('div',{class:'bt'},E('button',{class:'p',onclick:async()=>{ov.remove();await refresh()}},'✕ سكّر')))};
    const show=()=>{if(i>=Q.length){fin();return}const x=Q[i];const aa=E('div',{class:'aa'});const xx=E('div',{class:'xx'});const see=E('button',{class:'p'},'👀 الجواب');const y=E('button',{class:'ok',style:'display:none'},'✅ عرفتها');const n=E('button',{class:'no',style:'display:none'},'❌ ما عرفتها');
      see.onclick=()=>{aa.textContent=x.a||'—';xx.textContent=x.x||'';see.style.display='none';y.style.display='';n.style.display=''};
      y.onclick=async()=>{ok++;await hit(x.key,true);i++;show()};n.onclick=async()=>{await hit(x.key,false);i++;show()};
      bx.replaceChildren(E('div',{class:'st'},(i+1)+' / '+Q.length+' · ✅ '+ok+' · '+x.src),E('div',{class:'qq'},x.q),aa,xx,E('div',{class:'bt'},see,y,n),E('div',{class:'bt'},E('button',{style:'font-size:14px;padding:6px 12px',onclick:async()=>{ov.remove();await refresh()}},'✕ وقّف')))};
    show()};
  /* 🎧 بيقرا السؤال وبعدين الجواب */
  lisB.onclick=()=>{const RD=window.__TMREAD;const Q=dueL().slice(0,40);if(!RD||!Q.length)return;const its=[...R.querySelectorAll('details.sec')][0];const P=[];Q.forEach((x,k)=>{const el=its&&its.querySelectorAll('.it')[k]||null;P.push({t:x.q,el});P.push({t:'الجواب: '+(x.a||''),el})});try{RD.play(P,{title:'🎧 دفتر الأغلاط'})}catch(e){}};
  (async()=>{L=await list();try{const S=await kv('srs');if(S&&typeof S==='object'){const ks=new Set(L.map(x=>x.key));SRS0=Object.keys(S).filter(id=>{const r=S[id];return r&&r.bad>0&&(r.b||0)<3&&!ks.has('q30:'+id)}).length}}catch(e){}draw()})()}
window.__TMMISSOPEN=openBook;
})();
