/* ===== 🩺 فحص المكتبة وزر «صلّح» + 🚀 شريط البداية (24/12) =====
   window.__TMHEALTH(onBack,V): صفحة الفحص — ① شو قديم وبدو تحديث (الموسم الحالي، أسئلة تحدي 30، المزامنة، الجوائز)
   ② أسماء طالعة حرفي أو إنجليزي (مدربين، هدافين وصنّاع، حراس، أندية) وتصليحها بإيدك (بتتزامن)
   ③ تكرار بدفتر الأغلاط. window.__TMSTART(V): أربع أزرار كبار فوق المكتبة (تدرّب، راجع، دوّر، اجمع) + سطر الفحص.
   تصليحات الأسماء: tm-30 kv 'arFixUser' و'clubFixUser' {اسم:{v,at}} — بتنضاف لـ__TMARFIX وبتغلب __CLUBAR. */
(function(){if(window.__TMHEALTH)return;
const DAY=864e5,NWC=['GB1','ES1','IT1','L1','FR1'],LGN={GB1:'الدوري الإنجليزي',ES1:'الدوري الإسباني',IT1:'الدوري الإيطالي',L1:'الدوري الألماني',FR1:'الدوري الفرنسي',CL:'دوري الأبطال'};
function db(n){return new Promise(res=>{let r;try{r=indexedDB.open(n)}catch(e){res(null);return}r.onupgradeneeded=()=>{try{r.transaction.abort()}catch(e){}res(null)};r.onsuccess=()=>res(r.result);r.onerror=()=>res(null)})}
async function kv(k,v){const d=await db('tm-30');if(!d)return undefined;try{if(!d.objectStoreNames.contains('kv'))return undefined;return await new Promise(res=>{const t=d.transaction('kv',v===undefined?'readonly':'readwrite');const q=v===undefined?t.objectStore('kv').get(k):t.objectStore('kv').put(v,k);t.oncomplete=()=>res(q.result);t.onerror=t.onabort=()=>res(undefined)})}finally{d.close()}}
const has=x=>/[\u0600-\u06FF]/.test(x||'');
const plN=(n,a,b,c)=>n===1?a:n===2?b:n<=10?n+' '+c:n+' '+a;
const ago=t=>{if(!t)return '';const m=Math.max(1,Math.round((Date.now()-t)/6e4));return 'قبل '+(m<60?plN(m,'دقيقة','دقيقتين','دقايق'):m<1440?plN(Math.round(m/60),'ساعة','ساعتين','ساعات'):plN(Math.round(m/1440),'يوم','يومين','أيام'))};
/* ---- تصليحات الأسماء تبعتك ---- */
let UC={},wrapped=0;
async function applyFix(){const P=(await kv('arFixUser'))||{},C=(await kv('clubFixUser'))||{};const F=window.__TMARFIX=window.__TMARFIX||{};for(const k in P)if(P[k]&&P[k].v)F[k]=P[k].v;UC={};for(const k in C)if(C[k]&&C[k].v)UC[k]=C[k].v;
  if(!wrapped&&typeof window.__CLUBAR==='function'){const o=window.__CLUBAR;const w=window.__CLUBAR=function(n){return (n&&UC[n])||o.apply(this,arguments)};w.key=o.key;w.has=o.has;wrapped=1}window.__TMUCF=UC}
async function saveFix(kind,en,ar){const key=kind==='club'?'clubFixUser':'arFixUser';const M=(await kv(key))||{};M[en]={v:ar,at:Date.now()};await kv(key,M);await applyFix()}
try{applyFix()}catch(e){}
/* حالة الاسم: ok = في إله عربي معروف، auto = تحويل حرفي، en = إنجليزي */
const nmSt=n=>{for(const f of [window.__TMARFX,window.__TMAR,window.__TMARN]){try{const r=f&&f(n);if(r&&has(r))return ['ok',r]}catch(e){}}let a='';try{a=window.__TMAUTOAR?window.__TMAUTOAR(n):''}catch(e){}return has(a)?['auto',a]:['en',n]};
const clClean=n=>String(n).replace(/\b(FC|AFC|CF|SC|AC|US|SSC|CFC|SFC|Calcio|Sporting Club|Football Club|\d{4})\b/g,' ').replace(/\s+/g,' ').trim();
const clSt=n=>{if(UC[n])return ['ok',UC[n]];for(const f of [window.__CLUBAR,window.__TMARN]){try{const r=f&&f(n);if(r&&has(r))return ['ok',r]}catch(e){}}let a='';try{a=window.__TMAUTOAR?window.__TMAUTOAR(clClean(n)):''}catch(e){}return has(a)?['auto',a]:['en',n]};
/* ---- ① التحديث ---- */
let FR=null;
async function fresh(force){if(FR&&!force&&Date.now()-FR.t<6e4)return FR;const now=Date.now();const out=[];
  const S=(await kv('topNow'))||{},CS=(await kv('nowClub'))||{};const ats=NWC.map(k=>(S[k]&&S[k].at)||0);let tot=0,got=0;NWC.forEach(k=>((S[k]&&S[k].ta)||[]).forEach(x=>{tot++;if(CS[k+':'+x.id])got++}));
  const lastC=Math.max(0,...Object.values(CS).map(o=>(o&&o.at)||0));const t0=Math.min(...ats);
  if(!t0||!got)out.push({id:'now',ic:'⚡',t:'الموسم الحالي',lv:2,d:!t0?'لسا ما انجمع':'الترتيب انجمع بس هداف وصانع كل نادي لسا',fx:'now'});
  else{const age=now-Math.min(t0,lastC||t0);const lv=age<3*DAY&&got>=tot?0:age<7*DAY?1:2;out.push({id:'now',ic:'⚡',t:'الموسم الحالي',lv,d:'آخر تحديث '+ago(Math.min(t0,lastC||t0))+' · الأندية '+got+' من '+tot,fx:'now'})}
  const M=(await kv('meta'))||null;if(M&&M.at){const age=now-M.at;out.push({id:'q30',ic:'🎯',t:'أسئلة تحدي 30',lv:(()=>{try{return(JSON.parse(localStorage.getItem('tmQAuto')||'{}')||{}).n>=2&&!(window.__TMQAB&&window.__TMQAB.on())?2:0}catch(e){return 0}})(),d:'آخر تجهيز '+ago(M.at)+(M.total?' · '+M.total+' سؤال':''),fx:'q30',how:'افتح تحدي 30 واكبس «حدّث الأسئلة»'})}
  let tok='',st=null;try{tok=localStorage.getItem('tmSyncTok')||'';st=JSON.parse(localStorage.getItem('tmSyncSt')||'null')}catch(e){}
  if(tok||st){const at=st&&st.at||0;out.push({id:'sync',ic:'☁️',t:'المزامنة بين الآيفون والآيباد',lv:!at?1:now-at<3*DAY?0:now-at<7*DAY?1:2,d:at?'آخر مزامنة '+ago(at):'ما في مزامنة مسجّلة على هالجهاز',how:'اكبس «☁️ مزامنة» فوق بالمكتبة'})}
  /* الجوائز اللي انجمعت قبل ما صارت ترانسفيرماركت أول (فيها «ويكيبيديا كاتبة») */
  try{const d=await db('tmAwardsCollect');if(d){let n=0,all=0;if(d.objectStoreNames.contains('c'))await new Promise(res=>{const q=d.transaction('c').objectStore('c').openCursor();q.onsuccess=()=>{const c=q.result;if(!c){res();return}const k=String(c.key);if(k.indexOf('img|')!==0){all++;try{if(JSON.stringify(c.value).indexOf('ويكيبيديا كاتبة')>=0)n++}catch(e){}}c.continue()};q.onerror=()=>res()});d.close();if(all)out.push({id:'aw',ic:'🎖',t:'أرشيف الجوائز',lv:n?1:0,d:n?n+' موسم لسا من ويكيبيديا القديمة':'كله من ترانسفيرماركت ('+all+' موسم)',how:n?'افتح «🎖 أرشيف الجوائز والبطولات» واكبس «🆕 جمّع الجديد بس»':''})}}catch(e){}
  let due=0;try{due=window.__TMMISS?(await window.__TMMISS.due()).length:0}catch(e){}out.push({id:'miss',ic:'📝',t:'دفتر الأغلاط',lv:due?1:0,d:due?due+' سؤال مستحق للمراجعة':'ما في إشي مستحق هلّق',fx:due?'miss':''});
  return FR={t:Date.now(),L:out,due}}
/* ---- ② الأسماء ---- */
async function names(){const K=['topNow','nowClub','nowCoachCh','nowCLT','nowTr'];const [S,CS,CH,CLT,TR]=await Promise.all(K.map(k=>kv(k).then(v=>v||{})));
  const co=new Map(),pl=new Map(),cl=new Map();const addP=(M,n,why)=>{n=String(n||'').trim();if(!n||has(n))return;if(!M.has(n))M.set(n,new Set());M.get(n).add(why)};
  NWC.forEach(k=>((S[k]&&S[k].ta)||[]).forEach(x=>{addP(co,x.co,'مدرب '+x.c);addP(cl,x.c,LGN[k]);const o=CS[k+':'+x.id];if(!o||!o.L)return;const L=o.L;
    const top=i=>{const m=Math.max(0,...L.map(r=>r[i]||0));return m>0?L.filter(r=>r[i]===m):[]};top(4).forEach(r=>addP(pl,r[1],'هداف '+x.c));top(5).forEach(r=>addP(pl,r[1],'صانع '+x.c));
    L.filter(r=>r[2]==='10').forEach(r=>addP(pl,r[1],'رقم 10 '+x.c));L.filter(r=>/goalkeeper/i.test(r[3])).sort((a,b)=>(b[7]||0)-(a[7]||0)).slice(0,2).forEach(r=>addP(pl,r[1],'حارس '+x.c))}));
  NWC.forEach(k=>(((CH[k]||{}).L)||[]).forEach(c=>{if(c.s)addP(co,c.s.n,'مدرب '+c.c);if(c.o)addP(co,c.o.n,'مدرب سابق '+c.c)}));
  for(const k in S){const s=S[k];if(!s)continue;['g','a','k'].forEach(f=>(s[f]||[]).forEach(p=>addP(pl,p.n,(f==='g'?'هداف ':f==='a'?'صانع ':'كلين شيت ')+(s.nm||k))))}
  ((CLT&&CLT.L)||[]).forEach(x=>{addP(cl,x.c,LGN.CL);const o=CS['CL:'+x.id];if(o&&o.L){const m=Math.max(0,...o.L.map(r=>r[4]||0));if(m>0)o.L.filter(r=>r[4]===m).forEach(r=>addP(pl,r[1],'هداف '+x.c+' بالأبطال'))}});
  for(const k in TR)(((TR[k]||{}).L)||[]).forEach(b=>{addP(cl,b.c,'');b.i.concat(b.o).forEach(p=>{if(p[5])addP(cl,p[5],'')})});
  const pick=(M,f)=>[...M.keys()].map(n=>{const [st,g]=f(n);return {n,st,g,why:[...M.get(n)].filter(Boolean).slice(0,2).join('، ')}}).filter(o=>o.st!=='ok').sort((a,b)=>(a.st==='en')===(b.st==='en')?a.n.localeCompare(b.n):a.st==='en'?-1:1);
  return {co:pick(co,nmSt),pl:pick(pl,nmSt),cl:pick(cl,clSt)}}
/* ---- ③ التكرار بدفتر الأغلاط ---- */
const nz=t=>String(t||'').toLowerCase().normalize('NFD').replace(/[\u064B-\u065F\u0670\u0300-\u036f]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[^a-z0-9\u0600-\u06FF]+/g,' ').trim();
async function dups(){const M=window.__TMMISS;if(!M)return [];const L=(await M.list()).filter(x=>!x.done);const by=new Map();L.forEach(x=>{const k=nz(x.q);if(!k)return;if(!by.has(k))by.set(k,[]);by.get(k).push(x)});return [...by.values()].filter(g=>g.length>1)}
async function fixDups(G){const M=window.__TMMISS;for(const g of G){g.sort((a,b)=>(b.n||0)-(a.n||0)||(b.at||0)-(a.at||0));for(const x of g.slice(1))await M.done(x.key,true)}}

function openHealth(onBack,V){V=V||{};let host=document.getElementById('tm-health');if(host)host.remove();host=document.createElement('div');host.id='tm-health';host.style.cssText='position:fixed;inset:0;z-index:2147483646';document.documentElement.appendChild(host);const R=host.attachShadow({mode:'open'});
  const E=(t,a,...k)=>{const e=document.createElement(t);if(a)for(const x in a){if(x==='class')e.className=a[x];else if(x.startsWith('on'))e[x]=a[x];else if(a[x]!=null)e.setAttribute(x,a[x])}k.flat(9).forEach(c=>{if(c==null||c===false)return;e.append(c.nodeType?c:String(c))});return e};
  const st=E('style');st.textContent=':host{all:initial}*{box-sizing:border-box}.w{position:absolute;inset:0;overflow:auto;-webkit-overflow-scrolling:touch;background:#f2f6f7;color:#14232a;font:16px/1.6 -apple-system,system-ui,"Segoe UI",Tahoma,sans-serif;direction:rtl}'
   +'.top{position:sticky;top:0;z-index:5;background:linear-gradient(135deg,#0f4c5c,#16697a);color:#fff;padding:10px 12px;display:flex;gap:7px;align-items:center;flex-wrap:wrap}.top h1{font-size:19px;margin:0;flex:1;min-width:150px}'
   +'button{font:inherit;font-size:15px;border:1px solid #c8d8dc;background:#fff;color:#14232a;border-radius:10px;padding:6px 12px;cursor:pointer}button.p{background:#16697a;color:#fff;border-color:#16697a}.top button{border-color:rgba(255,255,255,.5);background:rgba(255,255,255,.12);color:#fff}'
   +'.in{padding:12px;max-width:1000px;margin:0 auto}.card{background:#fff;border:1px solid #dbe6e9;border-radius:14px;padding:10px 14px;margin:10px 0}.mut{color:#566a71;font-size:14px}h2{font-size:18px;margin:4px 0 6px}'
   +'.row{display:flex;gap:10px;align-items:center;padding:8px 0;border-top:1px dashed #dbe6e9;flex-wrap:wrap}.row:first-of-type{border-top:0}.row .ic{font-size:22px;width:30px;text-align:center}.row .tx{flex:1;min-width:180px}.row .tx b{display:block}.row .tx small{display:block;color:#566a71;font-size:13.5px}.lv0{color:#1e8e3e}.lv1{color:#b26a00}.lv2{color:#c5221f}'
   +'details.g{background:#fff;border:1px solid #dbe6e9;border-radius:14px;margin:10px 0;padding:4px 12px}details.g>summary{font-weight:800;font-size:17px;cursor:pointer;padding:8px 2px;list-style:none}details>summary::-webkit-details-marker{display:none}details.g>summary::before{content:"▸ ";color:#16697a}details.g[open]>summary::before{content:"▾ "}'
   +'.nm{display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding:7px 0;border-top:1px dashed #dbe6e9}.nm .en{direction:ltr;unicode-bidi:isolate;font-weight:700;min-width:140px}.nm .ar{font-weight:700;color:#0f4c5c}.nm .why{color:#566a71;font-size:12.5px;flex-basis:100%}.nm input{font:inherit;font-size:16px;padding:5px 9px;border:1px solid #9fbcc3;border-radius:9px;min-width:170px;direction:rtl}.nm button{font-size:13.5px;padding:3px 10px;border-radius:999px}.tag{font-size:11.5px;border-radius:999px;padding:0 7px;background:#fde7e5;color:#a1261c}.tag.a{background:#fff3d6;color:#7a5200}';
  const body=E('div');const close=()=>{host.remove();if(onBack)onBack()};
  const wrap=E('div',{class:'w'},E('div',{class:'top'},E('h1',null,'🩺 فحص المكتبة'),E('button',{onclick:()=>draw(true)},'🔄 افحص كمان مرة'),E('button',{onclick:close},'رجوع ✕')),
    E('div',{class:'in'},E('div',{class:'card mut'},'بيفحص: شو قديم وبدو تحديث، والأسماء اللي طالعة حرفي أو إنجليزي بالموسم الحالي (المدربين، الهدافين والصنّاع، رقم 10، الحراس، الأندية)، والتكرار بدفتر الأغلاط. ما بيمسح إشي من مكتبتك.'),body));
  R.append(st,wrap);
  const go=(fx)=>{if(fx==='now'&&window.__TMNOW){host.style.display='none';window.__TMNOW(()=>{host.style.display='';draw(true)},{run:true})}else if(fx==='miss'&&window.__TMMISSOPEN){host.style.display='none';window.__TMMISSOPEN(()=>{host.style.display='';draw(true)})}else if(fx==='q30'&&V.q30){close();V.q30()}};
  const nmRow=(o,kind)=>{const r=E('div',{class:'nm'});const fill=()=>{r.replaceChildren(E('span',{class:'en'},o.n),E('span',null,'←'),E('span',{class:'ar'},o.st==='en'?'—':o.g),E('span',{class:o.st==='en'?'tag':'tag a'},o.st==='en'?'إنجليزي':'حرفي'),
      o.st!=='en'?E('button',{onclick:async()=>{await saveFix(kind,o.n,o.g);r.replaceChildren(E('span',{class:'en'},o.n),E('span',null,'←'),E('span',{class:'ar'},o.g),E('span',{class:'lv0'},'✅ انحفظ'))}},'✔️ صح'):null,
      E('button',{onclick:()=>{const inp=E('input',{value:o.st==='en'?'':o.g,placeholder:'الاسم زي ما بنلفظه'});const sv=E('button',{class:'p',onclick:async()=>{const v=inp.value.trim();if(!v||!has(v)){inp.focus();return}await saveFix(kind,o.n,v);r.replaceChildren(E('span',{class:'en'},o.n),E('span',null,'←'),E('span',{class:'ar'},v),E('span',{class:'lv0'},'✅ انحفظ'))}},'💾 احفظ');r.replaceChildren(E('span',{class:'en'},o.n),inp,sv,E('button',{onclick:fill},'إلغاء'),o.why?E('span',{class:'why'},o.why):null);try{inp.focus()}catch(e){}}},'✏️ عدّل'),
      o.why?E('span',{class:'why'},o.why):null)};fill();return r};
  const grp=(t,L,kind,open)=>{const d=E('details',{class:'g'},E('summary',null,t+' ('+L.length+')'));let done=0;const N=60;const f=()=>{if(done)return;done=1;if(!L.length){d.append(E('div',{class:'mut',style:'padding:4px 0 10px'},'✅ كلهم مزبوطين'));return}L.slice(0,N).forEach(o=>d.append(nmRow(o,kind)));if(L.length>N){const m=E('button',{style:'margin:8px 0'},'فرجيني الباقي ('+(L.length-N)+')');m.onclick=()=>{m.remove();L.slice(N).forEach(o=>d.append(nmRow(o,kind)))};d.append(m)}};d.ontoggle=()=>{if(d.open)f()};if(open){d.open=true;f()}return d};
  const draw=async force=>{body.replaceChildren(E('div',{class:'card mut'},'⏳ بفحص…'));const F=await fresh(force);
    const c1=E('div',{class:'card'},E('h2',null,'🕒 التحديث'),F.L.map(o=>E('div',{class:'row'},E('span',{class:'ic'},o.ic),E('span',{class:'tx'},E('b',null,o.t),E('small',{class:'lv'+o.lv},(o.lv===0?'✅ ':o.lv===1?'🟡 ':'🔴 ')+o.d),o.lv&&o.how?E('small',null,'كيف: '+o.how):null),o.lv&&o.fx&&(o.fx!=='q30'||V.q30)?E('button',{class:'p',onclick:()=>go(o.fx)},o.fx==='miss'?'📝 راجع':o.fx==='q30'?'🎯 افتح تحدي 30':'🛠 صلّح'):null)));
    let N={co:[],pl:[],cl:[]};try{N=await names()}catch(e){}
    const tot=N.co.length+N.pl.length+N.cl.length;
    const c2=E('div',null,E('div',{class:'card'},E('h2',null,'🔤 الأسماء'),E('div',{class:'mut'},tot?'هدول طالعين حرفي أو إنجليزي. اكبس «✔️ صح» إذا الاسم مزبوط، أو «✏️ عدّل» واكتبه زي ما بنلفظه. التصليح بيمشي بكل المكتبة وبيتزامن.':(window.__TMNOW?'✅ كل الأسماء اللي بالموسم الحالي إلها عربي معروف.':'—'))),
      tot?[grp('👔 مدربين',N.co,'p',!!N.co.length),grp('⚽ لاعبين (هدافين، صنّاع، رقم 10، حراس)',N.pl,'p',!N.co.length&&!!N.pl.length),grp('🛡 أندية',N.cl,'club',false)]:null);
    let G=[];try{G=await dups()}catch(e){}
    const c3=E('div',{class:'card'},E('h2',null,'🔁 التكرار بدفتر الأغلاط'),G.length?[E('div',{class:'mut'},G.length+' سؤال مكرر (نفس السؤال من أكثر من مدرّب). التصليح بيخلّي وحدة بس، والباقي بيروح لـ«حفظتهم» (ما بينمسح).'),E('button',{class:'p',style:'margin-top:6px',onclick:async ev=>{ev.target.disabled=true;await fixDups(G);draw(true)}},'🛠 صلّح التكرار')]:E('div',{class:'mut lv0'},'✅ ما في تكرار'));
    body.replaceChildren(c1,c2,c3)};
  draw(false)}
window.__TMHEALTH=openHealth;

/* ---- 🚀 شريط البداية فوق المكتبة ---- */
function startStrip(V){V=V||{};const d=document.createElement('div');d.className='tmst';
  const st=document.createElement('style');st.textContent='.tmst{width:100%;margin:4px 0 6px}.tmst .tmg{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}.tmst button.tmb{font:inherit;font-size:16px;font-weight:800;padding:8px 2px 6px;border-radius:12px;border:1px solid rgba(255,255,255,.4);background:rgba(255,255,255,.14);color:#fff;display:flex;flex-direction:column;align-items:center;gap:0;line-height:1.3;cursor:pointer;min-width:0}.tmst button.tmb small{font-size:11.5px;font-weight:600;opacity:.88;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}.tmst button.tmb.hot{background:#ffd54a;color:#3b2a00;border-color:#ffd54a}.tmst .tmh{display:block;width:100%;margin-top:6px;font:inherit;font-size:13.5px;text-align:start;white-space:normal;line-height:1.5;background:transparent;border:0;color:#fff;opacity:.92;cursor:pointer;padding:2px 2px}';
  const B=(ic,t,sub,fn)=>{const b=document.createElement('button');b.className='tmb';b.type='button';b.append(ic+' '+t);const s=document.createElement('small');s.textContent=sub;b.append(s);b.onclick=fn;return b};
  const run=(fn)=>()=>{try{V.hide&&V.hide();fn(()=>{V.show&&V.show()})}catch(e){V.show&&V.show()}};
  const g=document.createElement('div');g.className='tmg';
  const bT=B('🎯','تدرّب','كبسة وبتمشي',run(b=>window.__TMCOACH?window.__TMCOACH(b):window.__TMLEARN?window.__TMLEARN(b):b()));
  const bR=B('📝','راجع','دفتر الأغلاط',run(b=>window.__TMMISSOPEN?window.__TMMISSOPEN(b):b()));
  const bD=B('🔎','دوّر','بكل المكتبة',run(b=>window.__TMPSEARCH?window.__TMPSEARCH(b):b()));
  const bJ=B('📥','اجمع','الموسم الحالي',run(b=>window.__TMNOW?window.__TMNOW(b,{run:true}):b()));
  g.append(bT,bR,bD,bJ);const h=document.createElement('button');h.className='tmh';h.type='button';h.textContent='🩺 فحص المكتبة…';h.onclick=run(b=>openHealth(b,V));
  d.append(st,g,h);
  /* 🔄 الأسئلة وهي بتتجهّز لحالها */try{const q=document.createElement('div');q.className='tmh tmqa';q.style.cssText='display:none;cursor:default';d.append(q);const hook=k=>{const Q=window.__TMQAB;if(!Q){if(k<20)setTimeout(()=>hook(k+1),500);return}Q.sub((t,z)=>{q.style.display=z===2?'none':'block';q.textContent=z===1?'✅ أسئلتك تحدّثت لحالها':'🔄 بجهّز أسئلتك لحالي، كمّل عادي: '+String(t||'').replace(/^⏳\s*/,'')})};hook(0)}catch(e){}
  fresh(false).then(F=>{if(F.due){bR.querySelector('small').textContent=F.due+' مستحق';bR.classList.add('hot')}const bad=F.L.filter(o=>o.lv>0&&o.id!=='miss');const now=F.L.find(o=>o.id==='now');if(now&&now.lv>0)bJ.querySelector('small').textContent='⚡ بدو تحديث';
    h.textContent=bad.length?'🩺 فحص المكتبة: '+(bad.length===1?'شغلة وحدة بدها':bad.length===2?'شغلتين بدهم':bad.length+' شغلات بدها')+' تحديث ('+bad.map(o=>o.ic).join(' ')+') ←':'🩺 فحص المكتبة: كلشي محدّث ✅ ←'}).catch(()=>{});
  /* ✏️ ملاحظات انصلحت ولسا ما شفتها */try{window.__TMNNEW&&window.__TMNNEW().then(o=>{if(!o.n)return;const b=document.createElement('button');b.className='tmh';b.type='button';b.style.cssText='background:rgba(255,213,74,.95);color:#3b2a00;border-radius:10px;padding:7px 10px;font-weight:800';b.textContent='✏️ انصلحت '+plN(o.n,'ملاحظة وحدة','ملاحظتين','ملاحظات')+' من اللي سجّلتها ←';b.onclick=()=>{o.see();b.remove();window.__TMHELPLIST&&window.__TMHELPLIST()};g.after(b)}).catch(()=>{})}catch(e){}
  return d}
window.__TMSTART=startStrip;
})();
