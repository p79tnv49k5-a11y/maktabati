/* ===== 🎯 التدريب اليومي (coach.js، 25/12/2026): كبسة وحدة وبيمشي لحاله =====
   الأسئلة: «المنهاج» المراجَع (mj_data.js: 🔔 الجرس، 🕳 الحفرة، 🕵️ قصة لاعب، 🔁 التعويض، 📍 وين بيلعب، 📋 القوائم)
            + أسئلة نسخ البطولات من المكتبة نفسها (مفلترة حسب شو البرنامج بيسأل) + ⚡ هالموسم من بياناتك (__TMNOWDECK) + المستحق بدفتر الأغلاط.
   الجولة ~30 كرت: المستحق أول، وبعده جديد من كل فقرة. الغلط بيرجع بعد 5 كروت، وبكرا، وبعد 3 أيام… واللي عرفته بسرعة من أول مرة بيغيب 10 أيام.
   المحفوظ بـtm-30 kv (بيتزامن لحاله): coach {رقم السؤال:{b,d,n,w,ms,at}} · coachDay {'يوم|جهاز':{n,ok,ms,r,sg,at}} · coachRun (الجولة المفتوحة: بتكمّل منها لو الصفحة عملت ريفريش أو من الجهاز الثاني).
   window.__TMCOACH(onBack,{sg,ear}) · __TMCOACHST() = ملخّص صغير بينبعت مع ملاحظات ✏️. */
(function(){if(window.__TMCOACH)return;
const D=document,W=window,DAY=864e5;
const E=(t,a,...k)=>{const e=D.createElement(t);if(a)for(const x in a){if(x==='class')e.className=a[x];else if(x.startsWith('on'))e[x]=a[x];else if(a[x]!=null&&a[x]!==false)e.setAttribute(x,a[x])}k.flat(9).forEach(c=>{if(c==null||c===false)return;e.append(c.nodeType?c:String(c))});return e};
const nz=t=>String(t||'').toLowerCase().normalize('NFD').replace(/[\u064B-\u065F\u0670\u0300-\u036f\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/[^a-z0-9\u0600-\u06FF]+/g,' ').trim();
const hn=t=>{let h=0;const s=nz(t);for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return h>>>0};
const hsh=t=>hn(t).toString(36),h01=t=>(hn(t+'#')%9973)/9973;
const pl=(n,a,b,c)=>n===1?a:n===2?b:n>=3&&n<=10?n+' '+c:n+' '+a;
function db(){return new Promise(res=>{let r;try{r=indexedDB.open('tm-30')}catch(e){res(null);return}r.onupgradeneeded=()=>{const d=r.result;['bank','kv','img'].forEach(n=>{if(!d.objectStoreNames.contains(n))d.createObjectStore(n)})};r.onsuccess=()=>res(r.result);r.onerror=()=>res(null)})}
async function kv(k,v){const d=await db();if(!d)return undefined;try{if(!d.objectStoreNames.contains('kv'))return undefined;return await new Promise(res=>{const t=d.transaction('kv',v===undefined?'readonly':'readwrite');const q=v===undefined?t.objectStore('kv').get(k):t.objectStore('kv').put(v,k);t.oncomplete=()=>res(q.result);t.onerror=t.onabort=()=>res(undefined)})}finally{d.close()}}

/* ---------- الفقرات ---------- */
const SG={s:{ic:'🕵️',t:'قصة لاعب',c:'#0f766e'},b:{ic:'🔔',t:'الجرس',c:'#c2410c'},c:{ic:'🔁',t:'التعويض',c:'#1d4ed8'},w:{ic:'📍',t:'وين بيلعب هلّق',c:'#be185d'},n:{ic:'⚡',t:'هالموسم',c:'#a16207'},h:{ic:'🕳',t:'الحفرة',c:'#6d28d9'},l:{ic:'📋',t:'شو بتعرف',c:'#15803d'},m:{ic:'📝',t:'من دفتر الأغلاط',c:'#b91c1c'}};
const ORD=['s','b','m','c','w','n','h','l'];
const MIX={s:2,b:8,c:4,w:2,n:5,h:3,l:1};           /* الجديد بكل جولة (وهالموسم 7 لما تكون معلوماته مجموعة) */
const FAST={b:5e3,h:6e3,w:4e3,n:4e3,m:6e3,c:1e4,s:12e3,l:0}; /* «سريع» لكل فقرة (الجرس بالبرنامج سرعة) */
const TPR={'هالموسم 2026/27':0,'كأس العالم 2026':.05,'جوايز وأخبار آخر 2026':.05,'الموسم الماضي 2025/26':.1,'مدربين ورا بعض':.25};
/* نسخ البطولات من المكتبة: 1 = أساسي، 2 = أوسع، 3 = زيادة، 0 = ما بيسأل عنه البرنامج */
const LG=new Set(['GB1','ES1','IT1','L1','FR1']);
const LV={FIWC:y=>y>=1998?1:y>=1990?2:0,EURO:y=>y>=2000?1:y>=1996?2:0,CL:y=>y>=1998?1:y>=1993?2:0,EL:y=>y>=2005?1:y>=1998?2:0,KLUB:y=>y>=2025?1:y>=2005?2:0,COPA:y=>y>=2007?1:y>=1995?2:0,AFAC:y=>y>=2004?1:0,AFCN:y=>y>=2010?1:y>=1998?2:0,ARAB:y=>y>=2012?1:0,GULF:y=>y>=2009?2:0,CONC:()=>2,USC:y=>y>=2000?3:0,FAC:y=>y>=2010?3:0,CDR:y=>y>=2010?3:0,CIT:y=>y>=2010?3:0,DFB:y=>y>=2010?3:0,LIB:y=>y>=2010?3:0,AFCL:y=>y>=2003?3:0};
LG.forEach(k=>{LV[k]=y=>y>=2000?2:y>=1993?3:0});
/* كلمة البطولة: إذا السؤال ما ذكرها («مين خسر نهائي 2017؟») بنكتب النسخة فوقه */
const KWR={FIWC:/كأس (ال)?عالم(?! للأندية)|المونديال|مونديال/,EURO:/يورو|أمم أوروبا/,CL:/أبطال/,EL:/الدوري الأوروبي|دوري أوروبي|كأس الاتحاد|اليويفا/,KLUB:/للأندية|الإنتركونتيننتال/,COPA:/كوبا/,AFAC:/كأس آسيا/,AFCN:/أفريقيا/,ARAB:/كأس العرب/,GULF:/الخليج/,CONC:/القارات/,USC:/السوبر/,FAC:/كأس (الاتحاد|إنجلترا)/,CDR:/كأس (الملك|ملك|إسبانيا)/,CIT:/كأس إيطاليا/,DFB:/كأس ألمانيا/,LIB:/ليبرتادوريس/,AFCL:/آسيا/,GB1:/الإنجليزي|البريميرليغ/,ES1:/الإسباني|الليغا/,IT1:/الإيطالي|السيري/,L1:/الألماني|البوندسليغا/,FR1:/الفرنسي/},WHEN=/(أي|شو) (نسخة|بطولة|البطولة|سنة|موسم|كأس)|إمتى/;
const SKQ=/^(ليش|شو صار|كيف|شو الغريب|احكي|شو قصة|بشو)/,HOLE=/(^|\s)(أول|آخر|الوحيد|الوحيدة|الوحيدين|أصغر|أكبر|أسرع|كم|قديش|أغرب)(\s|$)/,TPL=/^مين (بطل|مدرب|هداف|وصيف|فاز ب|هبط)/;

let IT=null,NAT=0,NNEED='',MV={};
function base(){if(IT)return;IT=new Map();const J=W.__TMMJD||{},K=new Set();const add=o=>{if(!IT.has(o.id))IT.set(o.id,o)};const lines=t=>String(t||'').split('\n').filter(Boolean);
  const qs=(t,sg)=>{let tag='';lines(t).forEach(l=>{if(l[0]==='@'){tag=l.slice(1).trim();return}const p=l.split('|'),k=hsh(p[1]);K.add(k);add({id:sg+':'+k,sg,lv:+p[0],tag,q:p[1],a:p[2],x:p[3]||'',own:1,rk:h01(k)*.7+(TPR[tag]==null?.3:TPR[tag])})})};
  qs(J.b,'b');qs(J.h,'h');
  lines(J.s).forEach(l=>{const p=l.split('|');add({id:'s:'+hsh(p[4]),sg:'s',lv:+p[0],tag:'',cl:[p[1],p[2],p[3]],a:p[4],x:'',own:1,rk:h01(p[4])})});
  {let tag='';lines(J.l).forEach(l=>{if(l[0]==='@'){tag=l.slice(1).trim();return}const p=l.split('|');add({id:'l:'+hsh(p[2]),sg:'l',lv:+p[0],tag,full:p[1]==='=',q:p[2],x:p[3]||'',L:p[4].split(';').map(s=>s.trim()).filter(Boolean),a:'',own:1,rk:h01(p[2])})})}
  lines(J.w).forEach((l,i)=>{const p=l.split('|');add({id:'w:'+p[1],sg:'w',lv:+p[0],tag:'',pid:p[1],nm:p[2],q:'وين بيلعب '+p[2]+' هلّق؟',a:p[3],x:(p[4]?(p[6]==='1'?'معار من ':'إجا من ')+p[4]+(p[5]?'، '+p[5]:''):''),own:1,rk:i/400+h01(p[1])*.35})});
  lines(J.c).forEach((l,i)=>{const p=l.split('|');add({id:'c:'+p[1],sg:'c',lv:+p[0],tag:'',pid:p[1],a:p[2],P:p[3].split(';').map(c=>{const m=/^(.*),(\d{4})(\*?)$/.exec(c);return m?{c:m[1],y:m[2],l:!!m[3]}:{c,y:''}}),x:'',own:1,rk:i/900+h01(p[1])*.3})});
  let X=null;try{X=W.__TMED&&W.__TMED.edst()}catch(e){}
  if(X)for(const k in LV){const e=X[k];if(!e||!e.ed)continue;for(const y in e.ed){const Y=parseInt(y,10),L=LV[k](Y);if(!L)continue;const s=e.ed[y];(s&&s.qa||[]).forEach(z=>{let q=String(z[0]||'').trim(),a=String(z[1]||'').trim();const sh=/^🎬/.test(q);q=q.replace(/^🎬\s*/,'');if(!q||!a||q.length>95||a.length>75||SKQ.test(q))return;let lv=L;
    if(LG.has(k)){if(/الدرجة الثانية|السيري بي|البوندسليغا الثانية|الدرجة الأولى الإنجليزية/.test(q))return;if(/هبط/.test(q)){if(Y<2024)return;lv=2}else if(/وصيف/.test(q))lv=3}
    const h=hsh(q);if(K.has(h))return;K.add(h);const yr=(()=>{try{return X[k].yr?X[k].yr(y):y}catch(e){return y}})();const cn=e.short||e.name||'',nm=cn+' '+yr;
    /* السؤال ما ذكر البطولة أو السنة؟ بنفرجي النسخة قبل الجواب (إلا إذا الجواب نفسه هو السنة أو البطولة) */
    const noK=!(KWR[k]&&KWR[k].test(q)),noY=!/\d{4}/.test(q),hd=WHEN.test(q)||(cn&&a.includes(cn))?'':noY&&/\d{4}/.test(a)?(noK?cn:''):noK||noY?nm:'';
    add({id:'e:'+k+':'+y+':'+h,sg:HOLE.test(q)?'h':'b',lv,tag:nm,hd,q,a,x:'',sh,yy:Y,tp:TPL.test(q)?1:0,rk:.3+h01(h)*.6+(TPL.test(q)?.2:0)+(Y<2010?.08:0)-(sh?.25:0)})})}}
  /* «مين مدرب يونايتد بطل الدوري…» 13 مرة وكلها فيرغسون: سؤال واحد لكل مدرب مع نفس النادي (الأهم، وبعده الأحدث). الأساسي (مستوى 1) كله بيضل */
  const G=new Map();IT.forEach(o=>{if(o.id[0]!=='e')return;const m=/^مين مدرب (.+?) بطلة?( |$)/.exec(o.q);if(!m)return;const k=nz(m[1])+'|'+nz(o.a.split(/[(—،]/)[0]);if(!G.has(k))G.set(k,[]);G.get(k).push(o)});
  G.forEach(L=>{if(L.length<2)return;L.sort((a,b)=>a.lv-b.lv||b.yy-a.yy);L.slice(1).forEach(o=>{if(o.lv>1)IT.delete(o.id)})})}
async function live(){let N=null;try{N=W.__TMNOWDECK?await W.__TMNOWDECK():null}catch(e){}[...IT.keys()].forEach(k=>{if(k[0]==='n')IT.delete(k)});NAT=0;NNEED=W.__TMNOWBG?'⚡ اجمع معلومات هالموسم وإنت بتتدرب (أغلب أسئلة التجربة)':'';if(!N)return;NAT=N.at||0;MV=N.mv||{};const ag=Math.floor((Date.now()-NAT)/DAY);if(NAT)NNEED=!W.__TMNOWBG?'':N.lg<5?'⚡ اجمع معلومات هالموسم وإنت بتتدرب (أغلب أسئلة التجربة)':ag>=3?'⚡ حدّث هالموسم وإنت بتتدرب (صار إلها '+pl(ag,'يوم','يومين','أيام')+')':N.miss>8?'⚡ كمّل معلومات هالموسم وإنت بتتدرب (ناقص '+N.miss+' نادي)':'';const dt=NAT?new Date(NAT):null,ds=dt?dt.getDate()+'/'+(dt.getMonth()+1):'';
  (N.Q||[]).forEach(o=>IT.set('n:'+o.k,{id:'n:'+o.k,sg:'n',lv:o.w>=2?1:2,tag:'هالموسم',q:o.q,a:o.a,x:ds?'المعلومة من '+ds:'',ah:hsh(o.a),rk:(o.w>=3?0:o.w>=2?.25:.6)+h01(o.k)*.6}));
  /* انتقل بالشتا؟ الجواب بيتحدّث من بياناتك */
  for(const id in MV){const w=IT.get('w:'+id),c=IT.get('c:'+id);const m=MV[id];if(w&&m.to&&nz(w.a)!==nz(m.to)){w.a=m.to;w.x='انتقل بشتا 2027'+(m.fr?' من '+m.fr:'');w.ah=hsh(m.to)}if(c&&m.to&&c.P.length&&nz(c.P[c.P.length-1].c)!==nz(m.to)&&!c.mv){c.mv=1;c.x='وبشتا 2027 راح على '+m.to}}}

/* ---------- المحفوظ ---------- */
let ST={},DY={},RUN=null,EX=0,INT=0,BK=[];
const dk=t=>{const d=new Date(t==null?Date.now():t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const at4=(t,n)=>{const d=new Date(t);d.setHours(4,0,0,0);return d.getTime()+n*DAY};
let DEV='';try{DEV=localStorage.getItem('tmCoachDev')||'';if(!DEV){DEV=Math.random().toString(36).slice(2,6);localStorage.setItem('tmCoachDev',DEV)}}catch(e){DEV='x'}
/* كل حفظ بيقرا المحفوظ أول وبيدمج (الأحدث بـat)، عشان المزامنة والجهاز الثاني ما يضيّعوا إشي */
let CH=Promise.resolve();const put=(k,o,ids)=>{CH=CH.then(async()=>{const c=(await kv(k))||{};ids.forEach(i=>{const v=o[i];if(v&&(!c[i]||(v.at||0)>=(c[i].at||0)))c[i]=v});await kv(k,c)}).catch(()=>{});return CH};
const putRun=()=>{const r=RUN?Object.assign({},RUN,{at:Date.now()}):{at:Date.now(),done:1};CH=CH.then(()=>kv('coachRun',r)).catch(()=>{});return CH};
/* كتابة اسم انصلحت بعد ما جاوبت (unify.txt)؟ رقم السؤال محسوب من نصه، فبننقل تقدّمك (ودفتر الأغلاط) عالرقم الجديد — مرة لكل نسخة من المكتبة */
async function moved(){const U=W.__TMUNI,or=Object.keys(ST).filter(i=>/^[bhsle]:/.test(i)&&!IT.has(i)&&!ST[i].mv);if(!U||!U.length||!or.length)return;const sig=(W.__TMBUILD||'')+'|'+or.length;try{if(localStorage.getItem('tmCoachMg')===sig)return;localStorage.setItem('tmCoachMg',sig)}catch(e){}
  const O=new Set(or),now=Date.now(),ids=[],bk=[];IT.forEach(it=>{const p=it.id.slice(0,it.id.lastIndexOf(':')+1);if(!/^[bhsle]:/.test(p)||ST[it.id])return;const t=p==='s:'?it.a:it.q,P=U.filter(u=>t.includes(u[1]));if(!P.length)return;
    const back=(x,u)=>x.split(u[1]).join(u[0]),T=P.map(u=>back(t,u));if(P.length>1)T.push(P.reduce(back,t));const o=T.map(x=>p+hsh(x)).find(i=>O.has(i));if(!o)return;O.delete(o);ST[it.id]=Object.assign({},ST[o]);ST[o]={mv:1,at:now};ids.push(it.id,o);bk.push(['co:'+o,'co:'+it.id,{q:it.q||'',a:it.a||''}])});
  if(ids.length){put('coach',ST,ids);try{if(W.__TMMISS&&W.__TMMISS.mv)await W.__TMMISS.mv(bk.map(([a,b,o])=>[a,b,o.q&&o.a?o:null]))}catch(e){}}}
async function load(){base();await CH;const [a,b,c,d]=await Promise.all(['coach','coachDay','coachRun','learn'].map(k=>kv(k)));ST=a||{};DY=b||{};RUN=c&&!c.done&&c.q&&c.i<c.q.length&&Date.now()-c.at<2*DAY?c:null;
  const ex=d&&d.plan&&d.plan.exam;EX=0;INT=d&&d.plan&&d.plan.int?1:0;if(ex){const m=/^(\d{4})-(\d\d)-(\d\d)/.exec(String(ex));if(m)EX=new Date(+m[1],+m[2]-1,+m[3],9).getTime()}
  await live();await moved();BK=[];[...IT.keys()].forEach(k=>{if(k[0]==='m')IT.delete(k)});try{BK=W.__TMMISS?await W.__TMMISS.list():[]}catch(e){}
  const now=Date.now();BK.forEach(x=>{if(/^co:/.test(x.key)){const id=x.key.slice(3),s=ST[id];/* انراجع من صفحة الدفتر نفسها */if(s&&(x.at||0)>(s.at||0)+2e3){if(x.done)ST[id]=Object.assign({},s,{b:Math.max(3,s.b||0),d:at4(x.at,10)});else if(x.due)ST[id]=Object.assign({},s,{d:x.due})}}
    else if(!x.done&&x.due&&x.due<=now&&x.q)IT.set('m:'+x.key,{id:'m:'+x.key,sg:'m',lv:1,tag:x.src||'',q:x.q,a:x.a||'—',x:x.x||'',bk:x,rk:0})})}

/* ---------- شو الجاي ---------- */
const dead=it=>{const s=ST[it.id];if(s&&s.x)return true;try{if(it.q&&W.__TMQHID&&W.__TMQHID(it.q))return true}catch(e){}return false};
const fresh=it=>{const s=ST[it.id];return !s||!s.n||(it.ah&&s.ah&&s.ah!==it.ah)};
const isDue=it=>{if(it.sg==='m')return true;const s=ST[it.id];return !!(s&&s.n&&s.d&&s.d<=Date.now())&&!fresh(it)};
const known=it=>{const s=ST[it.id];return !!(s&&s.n&&s.b>=1)&&!fresh(it)};
const all=f=>[...IT.values()].filter(f);
function newOf(sg,n,used){const C=all(i=>i.sg===sg&&fresh(i)&&!dead(i)&&!used.has(i.id)).sort((a,b)=>a.lv-b.lv||a.rk-b.rk);const out=[];const T={};
  const take=(L,k)=>{for(const i of L){if(out.length>=k)break;if(out.includes(i))continue;const t=i.tag||'';if(sg!=='n'&&t&&(T[t]||0)>=2)continue;if(i.tp&&(T._tp||0)>=2)continue;T[t]=(T[t]||0)+1;if(i.tp)T._tp=(T._tp||0)+1;out.push(i)}};
  if(sg==='b'||sg==='h'){take(C.filter(i=>i.own),Math.ceil(n*.6));take(C.filter(i=>!i.own),n)}take(C,n);if(out.length<n)for(const i of C){if(out.length>=n)break;if(!out.includes(i))out.push(i)}
  out.forEach(i=>used.add(i.id));return out}
const shuf=L=>{const a=L.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function dues(sg){return all(i=>isDue(i)&&!dead(i)&&(!sg||i.sg===sg)).sort((a,b)=>{const x=ST[a.id]||{w:1,d:0},y=ST[b.id]||{w:1,d:0};return (y.b===0)-(x.b===0)||(y.w||0)-(x.w||0)||(x.d||0)-(y.d||0)})}
function build(sg){const used=new Set(),Q=[];
  if(sg){const R=dues(sg).slice(0,10);R.forEach(i=>used.add(i.id));const N=newOf(sg,(sg==='l'?5:sg==='s'?12:20)-R.length,used);return shuf(R.concat(N)).map(i=>i.id)}
  const per={};const R=[];dues().forEach(i=>{if(R.length>=12)return;const m=i.sg==='l'?1:5;if((per[i.sg]||0)>=m)return;per[i.sg]=(per[i.sg]||0)+1;R.push(i);used.add(i.id)});
  const k=R.length>8?.8:1,by={},MX=all(i=>i.sg==='n'&&i.lv===1&&fresh(i)).length>=60?Object.assign({},MIX,{n:7,b:7}):MIX;R.forEach(i=>(by[i.sg]=by[i.sg]||[]).push(i));let miss=0;
  for(const s in MX){if(s==='l'&&by.l)continue;const want=s==='l'?1:Math.max(1,Math.round(MX[s]*k));const N=newOf(s,want,used);miss+=want-N.length;by[s]=(by[s]||[]).concat(N)}
  if(miss>0)['b','c','h','w','s'].forEach(s=>{if(miss<=0)return;const N=newOf(s,miss,used);miss-=N.length;by[s]=(by[s]||[]).concat(N)});
  ORD.forEach(s=>{if(by[s])Q.push(...shuf(by[s]))});return Q.map(i=>i.id)}
const d0=t=>{const d=new Date(t);d.setHours(0,0,0,0);return d.getTime()},left=()=>EX?Math.max(0,Math.round((d0(EX)-d0(Date.now()))/DAY)):null;
function plan(){const L1=all(i=>i.lv===1&&i.sg!=='m'&&!dead(i)),nw=L1.filter(fresh).length;const l=left();const days=l==null?25:Math.max(1,l-3);const per=Object.values(MIX).reduce((a,b)=>a+b,0);const g=Math.max(2,Math.min(8,Math.ceil(nw/days/per*(INT?1.5:1))));return {goal:g,nw,tot:L1.length,kn:L1.filter(known).length}}
const daySum=k=>{const o={n:0,ok:0,ms:0,mn:0,r:0};for(const x in DY)if(x.slice(0,10)===k){const v=DY[x];o.n+=v.n||0;o.ok+=v.ok||0;o.ms+=v.ms||0;o.mn+=v.mn||0;o.r+=v.r||0}return o};
function streak(){let c=0,t=Date.now();if(daySum(dk(t)).n<10)t-=DAY;for(let i=0;i<400;i++){if(daySum(dk(t)).n>=10){c++;t-=DAY}else break}return c}

/* ---------- الحساب ---------- */
const NXT=[1,3,5,10,18,30];
function next(it,ok,ms){const o=ST[it.id]||{},now=Date.now(),first=fresh(it),fast=ms<=(FAST[it.sg]||0);const r={n:(o.n||0)+1,w:(o.w||0)+(ok?0:1),ms:Math.round((ms||0)/100),at:now,b:0};if(it.ah)r.ah=it.ah;if(it.best!=null||o.bs!=null)r.bs=Math.max(o.bs||0,it.best||0);
  r.b=ok?(first?(fast?3:2):Math.min(5,(o.b||0)+1)):0;r.d=at4(now,NXT[r.b]);
  /* قبل التجربة بيومين ثلاثة كل إشي غلطت فيه بيرجع مرة أخيرة */
  if(EX&&r.d>EX-DAY&&(r.w>0||!fast)){const z=at4(EX,-(1+hn(it.id)%3));if(z>now+DAY)r.d=z}
  return r}
async function sayBook(it,ok,q,a){const M=W.__TMMISS;if(!M)return;try{if(it.sg==='m'){await M.hit(it.bk.key,ok);return}const k='co:'+it.id;if(ok)await M.hit(k,true);else await M.add(k,{q,a,x:it.x||it.tag||'',src:'🎯 التدريب اليومي',k:it.sg})}catch(e){}}
const qText=it=>it.sg==='c'?'مين اللي مسيرته: '+it.P.map(c=>c.c).join(' ← ')+'؟':it.sg==='s'?'مين أنا؟ '+it.cl.join(' · '):it.q;
const aText=it=>it.sg==='l'?it.L.join('، '):it.a;

const CSS=':host{all:initial}*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}button{font:inherit;color:inherit;cursor:pointer;touch-action:manipulation}'
 +'.w{position:absolute;inset:0;display:flex;flex-direction:column;background:#0f211b;color:#eaf4ee;font:17px/1.55 -apple-system,system-ui,"Segoe UI",Tahoma,sans-serif;direction:rtl;touch-action:manipulation}'
 +'.top{flex:none;display:flex;align-items:center;gap:10px;padding:calc(8px + env(safe-area-inset-top,0px)) 12px 8px}.top h1{flex:1;font-size:20px;margin:0;line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.x{border:0;background:rgba(255,255,255,.12);border-radius:999px;padding:7px 14px;font-size:16px;font-weight:700}'
 +'.sc{flex:1;min-height:0;overflow:auto;-webkit-overflow-scrolling:touch}.in{max-width:820px;margin:0 auto;padding:6px 14px 40px}.fit{min-height:100%;display:flex;flex-direction:column}'
 +'.p{background:#17322a;border:1px solid #24473b;border-radius:20px;padding:14px;margin:0 0 12px}.p h2{font-size:18px;margin:0 0 8px}.mut{color:#a3c0b4;font-size:15px}.row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}'
 +'.go{display:block;width:100%;border:0;border-radius:20px;background:#ffd54a;color:#2c2000;font-size:27px;font-weight:900;padding:18px 12px 14px;line-height:1.25;box-shadow:0 8px 24px rgba(0,0,0,.28)}.go small{display:block;font-size:15px;font-weight:700;opacity:.78;margin-top:3px}.go:active{transform:scale(.985)}'
 +'.lk{border:1px solid #37604f;background:transparent;border-radius:14px;padding:9px 14px;font-size:16px;font-weight:700}.lk.hot{border-color:#ffd54a;color:#ffd54a}'
 +'.tday{display:flex;align-items:center;gap:14px;margin-top:12px}.ring{--v:0;width:74px;height:74px;flex:none;border-radius:50%;background:conic-gradient(#ffd54a calc(var(--v)*1%),#24473b 0);display:grid;place-items:center}.ring b{width:58px;height:58px;border-radius:50%;background:#17322a;display:grid;place-items:center;font-size:19px;font-weight:900}'
 +'.nums{display:flex;gap:6px 16px;flex-wrap:wrap;font-size:16px}.nums b{font-size:19px}'
 +'.sg{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}.sg button{border:1px solid #2c5344;background:#1c3b31;border-radius:16px;padding:10px 12px;text-align:right;font-weight:800;font-size:17px;line-height:1.35}.sg small{display:block;font-weight:600;font-size:13.5px;color:#a3c0b4}.bar{height:6px;border-radius:9px;background:#0f211b;overflow:hidden;margin-top:6px}.bar i{display:block;height:100%;background:#ffd54a;border-radius:9px}'
 +'.wk{display:flex;gap:6px;align-items:flex-end;height:64px;margin-top:4px}.wk div{flex:1;text-align:center;font-size:12.5px;color:#a3c0b4;display:flex;flex-direction:column;justify-content:flex-end;gap:3px;height:100%}.wk i{display:block;background:#3c7a63;border-radius:6px 6px 3px 3px;min-height:3px}.wk .on i{background:#ffd54a}'
 /* الكرت */
 +'.bgi{display:none}.bgi.on{display:inline;animation:bg 1.2s infinite alternate}@keyframes bg{from{opacity:.25}to{opacity:1}}'
 +'.pg{flex:none;height:6px;background:#24473b;margin:0 12px;border-radius:9px;overflow:hidden}.pg i{display:block;height:100%;background:#ffd54a;transition:width .25s}'
 +'.kd{flex:1;background:#fff;color:#10231c;border-radius:24px;padding:14px 18px 20px;display:flex;flex-direction:column;box-shadow:0 10px 30px rgba(0,0,0,.25);position:relative;overflow:hidden;cursor:pointer}.kd .hd{display:flex;gap:8px;align-items:center;font-size:15px;font-weight:800}.kd .bd{color:#fff;border-radius:999px;padding:3px 12px}.kd .re{background:#fff3cd;color:#6b4e00;border-radius:999px;padding:3px 10px;font-size:14px}.kd .tm{margin-inline-start:auto;color:#7d948a;font-variant-numeric:tabular-nums}'
 +'.kd .mid{flex:1;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;gap:12px;padding:16px 0 6px}.q{font-size:clamp(23px,5.4vw,33px);font-weight:800;line-height:1.5;text-wrap:balance}.a{font-size:clamp(25px,6vw,38px);font-weight:900;line-height:1.4;color:#14693f;text-wrap:balance}.xx{font-size:17px;color:#5b7268}.tgx{font-size:14.5px;color:#7d948a}.hint{color:#8aa096;font-size:15px}.hr{width:56px;height:3px;border-radius:9px;background:#dfeae4}'
 +'.kd .tl{position:absolute;top:0;right:0;left:0;height:5px;background:#eef4f1}.kd .tl i{display:block;height:100%;width:100%;background:#22a565}'
 +'.pth{display:flex;flex-wrap:wrap;gap:9px 5px;justify-content:center;align-items:center}.cb{background:#eef5f1;border:1px solid #cfe0d8;border-radius:13px;padding:7px 13px;font-weight:800;font-size:clamp(17px,4.3vw,22px);line-height:1.3}.cb small{display:block;font-size:13px;color:#5b7268;font-weight:700}.ar{color:#8aa096;font-size:19px}'
 +'.cl{width:100%;text-align:right;background:#f3f8f5;border-radius:16px;padding:12px 14px;font-size:clamp(18px,4.6vw,24px);font-weight:700;line-height:1.55}.cl b{color:#0f766e;margin-inline-end:6px}'
 +'.big{font-size:64px;font-weight:900;line-height:1;font-variant-numeric:tabular-nums;color:#14693f}.chs{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}.chs button,.chs span{border:1.5px solid #cfe0d8;background:#fff;border-radius:999px;padding:8px 14px;font-size:17px;font-weight:700;color:#10231c;line-height:1.35}.chs .on{background:#1f9d61;border-color:#1f9d61;color:#fff}.chs .ms{background:#fdecea;border-color:#e0a49c}'
 +'.bot{flex:none;padding:10px 12px calc(12px + env(safe-area-inset-bottom,0px));max-width:820px;width:100%;margin:0 auto}.bt{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:10px}.bt button{border:0;border-radius:18px;min-height:64px;font-size:21px;font-weight:900;color:#fff;padding:8px;line-height:1.25}.bt button:active{transform:scale(.98)}.bt .y{background:#1f9d61}.bt .n{background:#cf4436}.bt .s{background:#ffd54a;color:#2c2000}.bt .g{background:#2b5445}.bt button small{display:block;font-size:13px;font-weight:700;opacity:.8}'
 +'.mn{display:flex;gap:8px;justify-content:center;margin-top:8px;min-height:34px}.mn button{border:0;background:transparent;color:#a3c0b4;font-size:15px;font-weight:700;padding:5px 10px}.mn button:disabled{opacity:.35}'
 +'.er{border-top:1px solid #24473b;padding:9px 0}.er b{display:block;font-size:17px;line-height:1.5}.er span{color:#ffd54a;font-weight:800;font-size:17px}.er small{color:#a3c0b4;display:block;font-size:14px}'
 +'.eq{font-size:clamp(18px,4.6vw,24px);font-weight:800;line-height:1.55;margin:2px 0}.ea{display:inline-block;font-size:clamp(18px,4.6vw,24px);font-weight:800;color:#ffd54a;line-height:1.5;filter:blur(7px);transition:filter .2s}.ea[style*="background"]{filter:none}.ea[style*="255, 213, 79"]{color:#fff}'
 +'.ts{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(150px + env(safe-area-inset-bottom,0px));background:#10231c;color:#fff;border-radius:999px;padding:8px 18px;font-size:16px;font-weight:700;z-index:9;white-space:nowrap;box-shadow:0 6px 20px rgba(0,0,0,.4)}'
 +'@media(max-height:560px){.bt button{min-height:52px}.kd{padding:10px 16px}.kd .mid{padding:8px 0}}@media(min-width:760px){.in{padding:10px 20px 40px}.go{font-size:30px}}';

/* ⚡ تحديث هالموسم بالخلفية وإنت بتتدرب: أول مرة بكبسة، وبعدها لحاله كل 3 أيام (بيتسكّر من «كمان») */
let BG=null,BGD=()=>{},PF={};const bgOn=()=>{try{return !!(W.__TMNOWBG&&W.__TMNOWBG.on())}catch(e){return false}};
function bgRun(){if(!W.__TMNOWBG||bgOn())return;const b=BG={t:'⏳ بجهّز…',n:0,r:''};W.__TMNOWBG.run((t,c)=>{b.n++;b.t=t;if(c==='e')b.e=t;BGD()}).then(async r=>{b.r=r;try{await live()}catch(e){}BGD(r)});BGD()}
let OPEN=null;
async function open(onBack,opt){opt=opt||{};if(OPEN)try{OPEN()}catch(e){}
  let host=D.getElementById('tm-coach');if(host)host.remove();host=D.createElement('div');host.id='tm-coach';host.style.cssText='position:fixed;inset:0;z-index:2147483646';D.documentElement.appendChild(host);const R=host.attachShadow({mode:'open'});
  const wrap=E('div',{class:'w'});R.append(E('style',null,CSS),wrap);
  let CUR=null,KEY=null,TK=0,EL=0,TON=false,TDRAW=null,PEND=null,UNDO=null;
  const quit=()=>{commit();clearInterval(TK);D.removeEventListener('keydown',onKey,true);D.removeEventListener('visibilitychange',onVis);try{W.__TMREAD&&W.__TMREAD.stop()}catch(e){}host.remove();OPEN=null};
  const close=()=>{quit();if(onBack)onBack()};OPEN=quit;
  const onKey=e=>{if(!host.isConnected||W.__TMHELPON||e.metaKey||e.ctrlKey||e.altKey||!KEY)return;const t=e.composedPath()[0];if(t&&/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))return;if(R.getElementById('tm-read')||D.getElementById('tm-read'))return;const k=e.code==='Space'||e.key===' '?'ok':e.key==='Enter'?'ok':e.key==='1'||e.key==='١'||e.key==='ArrowRight'?'y':e.key==='2'||e.key==='٢'||e.key==='ArrowLeft'?'n':e.key==='Backspace'||e.key==='z'?'u':e.key==='Escape'?'esc':'';if(!k)return;if(KEY(k)!==false){e.preventDefault();e.stopImmediatePropagation()}};
  D.addEventListener('keydown',onKey,true);const onVis=()=>{if(D.hidden)commit()};D.addEventListener('visibilitychange',onVis);
  TK=setInterval(()=>{if(!host.isConnected){clearInterval(TK);return}if(TON&&!W.__TMHOLD&&!D.hidden){EL+=100;if(TDRAW)TDRAW()}},100);
  const toast=t=>{[...wrap.querySelectorAll('.ts')].forEach(x=>x.remove());const e=E('div',{class:'ts'},t);wrap.append(e);setTimeout(()=>e.remove(),1500)};
  /* الغلط ما بينكتب بالدفتر إلا لما ننتقل للكرت اللي بعده، عشان «↩︎ رجّع» تكون نظيفة */
  const commit=()=>{if(!PEND)return;const p=PEND;PEND=null;sayBook(p.it,p.ok,qText(p.it),p.a||aText(p.it))};
  const away=fn=>()=>{commit();host.style.display='none';clearKey();try{fn(()=>{host.style.display='';home()})}catch(e){host.style.display='';home()}};const clearKey=()=>{KEY=null;TON=false};
  const bgChip=E('div',{class:'row',style:'margin-bottom:12px'});let HOME=false;
  const bgFill=()=>{const on=bgOn();bgChip.replaceChildren(...[E('button',{class:'lk',onclick:ear},'🎧 بدون إيدين'),on&&BG?E('button',{class:'lk',onclick:()=>{W.__TMNOWBG.stop();PF={auto:0,at:Date.now()};kv('coachPref',PF);toast('⏹ بوقّف بعد الصفحة الحالية')}},'⚡ '+BG.t.replace(/^⏳\s*/,'')+' ⏹'):BG&&BG.r==='err'&&BG.e?E('button',{class:'lk hot',onclick:()=>{BG=null;bgRun()}},BG.e+' ↻'):NNEED?E('button',{class:'lk hot',onclick:()=>{PF={auto:1,at:Date.now()};kv('coachPref',PF);bgRun();toast('⚡ ماشي بالخلفية، كمّل تدريب')}},NNEED):null].filter(Boolean))};
  BGD=r=>{if(!host.isConnected)return;const i=R.querySelector('.bgi');if(i)i.classList.toggle('on',bgOn());if(r==='ok')toast('⚡ هالموسم تحدّث');else if(r==='err'&&BG&&BG.e&&!HOME)toast('⚠️ تحديث هالموسم وقف، شوف الشاشة الأولى');if(HOME){if(r&&!CUR)home();else bgFill()}};

  /* الزر العائم ✏️📷 بيغطي زر «عرفتها» بالكرت، فبيختفي هناك (و✏️ موجود تحت الكرت) */
  const fab=v=>{if(v)delete host.dataset.fab;else host.dataset.fab='0';try{W.__TMFABT&&W.__TMFABT()}catch(e){}};
  /* ===== الشاشة الأولى ===== */
  async function home(){commit();clearKey();CUR=null;fab(true);HOME=true;await load();PF=(await kv('coachPref'))||{};if(!HOME)return;const P=plan(),T=daySum(dk()),l=left(),du=dues().length;const done=Math.min(P.goal,T.r);
    const resume=RUN&&RUN.i>0?RUN:null;const go=E('button',{class:'go',onclick:()=>{if(resume){play(RUN)}else start()}},resume?'▶ كمّل من وين وقفت':T.r?'▶ كمان جولة':'▶ يلا نبلّش',E('small',null,resume?'وصلت '+resume.i+' من '+resume.q.length:'حوالي 30 سؤال من كل الفقرات · 7 دقايق'));
    KEY=k=>{if(k==='ok'){go.onclick();return true}if(k==='esc'){close();return true}return false};
    const avg=T.mn?(T.ms/T.mn/1000):0,sk=streak();
    const main=E('div',{class:'p'},go,resume?E('div',{class:'row',style:'justify-content:center;margin-top:8px'},E('button',{class:'lk',onclick:()=>{RUN=null;putRun();start()}},'🆕 جولة جديدة')):null,
      E('div',{class:'tday'},E('div',{class:'ring',style:'--v:'+Math.round(done/P.goal*100)},E('b',null,T.r+'/'+P.goal)),E('div',null,E('div',{style:'font-weight:800'},T.r>=P.goal?'خلّصت هدف اليوم 👏':'هدف اليوم '+pl(P.goal,'جولة','جولتين','جولات')),
        E('div',{class:'nums'},T.n?[E('span',null,E('b',null,T.n),' سؤال'),E('span',null,E('b',null,Math.round(T.ok/T.n*100)+'%'),' صح'),avg?E('span',null,'⏱ ',E('b',null,avg.toFixed(1)),' ث'):null]:E('span',{class:'mut'},'لسا ما بلّشت اليوم')),
        E('div',{class:'mut'},[l!=null?(l>0?'باقي '+pl(l,'يوم','يومين','أيام')+' للتجربة':'اليوم يومك 💪'):'',sk>1?'🔥 '+pl(sk,'يوم','يومين','أيام')+' ورا بعض':'',du?'🔁 '+du+' للمراجعة':''].filter(Boolean).join(' · ')))));
    bgFill();const nw=bgChip;
    const sgs=E('div',{class:'sg'},['b','s','c','n','w','h','l'].map(k=>{const A=all(i=>i.sg===k&&!dead(i));if(!A.length)return null;const K=A.filter(known).length,d=A.filter(isDue).length;const L=A.filter(i=>i.lv===1),K1=L.filter(known).length;const pc=L.length?Math.round(K1/L.length*100):0;return E('button',{onclick:()=>start(k)},SG[k].ic+' '+SG[k].t,E('small',null,'حافظ '+K+' من '+A.length+(d?' · 🔁 '+d:'')),E('div',{class:'bar'},E('i',{style:'width:'+Math.max(K?2:0,pc)+'%'})))}));
    const wk=E('div',{class:'wk'});let mx=1;const DS=[];for(let i=6;i>=0;i--){const t=Date.now()-i*DAY,s=daySum(dk(t));mx=Math.max(mx,s.n);DS.push([t,s])}DS.forEach(([t,s],i)=>wk.append(E('div',{class:i===6?'on':''},s.n||'',E('i',{style:'height:'+Math.round(s.n/mx*34)+'px'}),['الأحد','الاثنين','الثلاثا','الأربعا','الخميس','الجمعة','السبت'][new Date(t).getDay()])));
    const pc=P.tot?Math.round(P.kn/P.tot*100):0;
    const rd=E('div',{class:'p'},E('h2',null,'📊 جاهزيتك: '+pc+'%'),E('div',{class:'mut'},'حافظ '+P.kn+' من '+P.tot+' سؤال أساسي'+(P.nw?'، ولسا '+P.nw+' ما شفتهم':'')),E('div',{class:'bar',style:'height:10px;margin:8px 0 12px'},E('i',{style:'width:'+pc+'%'})),wk);
    const more=E('div',{class:'p'},E('h2',null,'كمان'),E('div',{class:'row'},W.__TMMISSOPEN?E('button',{class:'lk',onclick:away(b=>W.__TMMISSOPEN(b))},'📝 دفتر الأغلاط'):null,W.__TMLEARN?E('button',{class:'lk',onclick:away(b=>W.__TMLEARN(b))},'🧠 مسار الحفظ'):null,W.__TMLEARN?E('button',{class:'lk',onclick:away(b=>W.__TMLEARN(b,'auc'))},'🔨 مدرّب المزاد'):null,W.__TMNOW?E('button',{class:'lk',onclick:away(b=>W.__TMNOW(b))},'⚡ الموسم الحالي'):null,W.__TMNOWBG&&PF.at?E('button',{class:'lk',onclick:async()=>{PF={auto:PF.auto?0:1,at:Date.now()};await kv('coachPref',PF);home()}},PF.auto?'⚡ التحديث لحاله: شغّال ✅':'⚡ التحديث لحاله: مطفي'):null));
    wrap.replaceChildren(E('div',{class:'top'},E('h1',null,'🎯 التدريب'),E('button',{class:'x',onclick:close},'رجوع ✕')),E('div',{class:'sc'},E('div',{class:'in'},main,nw,E('div',{class:'p'},E('h2',null,'فقرة وحدة بس'),sgs),rd,more)))}

  /* ===== الجولة ===== */
  function start(sg){HOME=false;if(PF.auto!==0&&NNEED&&!bgOn()&&!(W.__TMQAB&&W.__TMQAB.on())&&!(BG&&BG.r&&BG.r!=='ok'))bgRun();const q=build(sg);if(!q.length){HOME=!CUR;toast('ما ضل إشي هون اليوم 👏');return}RUN={at:Date.now(),t0:Date.now(),q,i:0,sg:sg||'',ok:0,n:0,pts:0,ms:0,mn:0,bad:[],re:{}};putRun();play(RUN)}
  function play(r){HOME=false;CUR=r;UNDO=null;PEND=null;step()}
  function step(){while(CUR.i<CUR.q.length){const it=IT.get(CUR.q[CUR.i]);if(it&&!dead(it))break;CUR.i++}if(CUR.i>=CUR.q.length){fin();return}card(IT.get(CUR.q[CUR.i]))}
  /* تقييم: الحفظ فورًا، والغلط بيرجع بعد 5 كروت (مرتين بالكثير) */
  function grade(it,ok,ms,o){o=o||{};commit();const re=!!CUR.re[it.id];const k=dk()+'|'+DEV;UNDO={it,st:ST[it.id]?Object.assign({},ST[it.id]):null,dy:DY[k]?JSON.parse(JSON.stringify(DY[k])):null,run:JSON.parse(JSON.stringify(CUR)),k};
    if(!re){if(o.best!=null)it.best=o.best;if(it.sg!=='m'){ST[it.id]=next(it,ok,ms);put('coach',ST,[it.id])}
      const d=DY[k]=Object.assign({n:0,ok:0,ms:0,mn:0,r:0,sg:{}},DY[k]||{});d.n++;if(ok)d.ok++;if(it.sg!=='l'){d.ms+=Math.round(ms);d.mn++;CUR.ms+=ms;CUR.mn++}const g=d.sg[it.sg]=d.sg[it.sg]||[0,0];g[0]++;if(ok)g[1]++;d.at=Date.now();put('coachDay',DY,[k]);CUR.n++;if(ok)CUR.ok++;CUR.pts+=o.pts!=null?o.pts:ok?1:0;PEND={it,ok,a:o.a}}
    if(!ok){if(!CUR.bad.includes(it.id))CUR.bad.push(it.id);const c=(CUR.re[it.id]||0)+1;CUR.re[it.id]=c;if(c<=2&&it.sg!=='l'){const at=Math.min(CUR.q.length,CUR.i+1+5);CUR.q.splice(at,0,it.id)}}
    if(ok&&!re&&ms<=(FAST[it.sg]||0)&&it.sg!=='l')toast('⚡ سريع');
    CUR.i++;RUN=CUR;if(CUR.i<CUR.q.length)putRun();step()}
  function undo(){const u=UNDO;if(!u)return;UNDO=null;PEND=null;if(u.st)ST[u.it.id]=Object.assign(u.st,{at:Date.now()});else if(u.it.sg!=='m')ST[u.it.id]={at:Date.now()};if(u.it.sg!=='m')put('coach',ST,[u.it.id]);DY[u.k]=Object.assign(u.dy||{n:0,ok:0,ms:0,mn:0,r:0,sg:{}},{at:Date.now()});put('coachDay',DY,[u.k]);CUR=RUN=u.run;putRun();card(u.it,true)}
  function skip(it){ST[it.id]=Object.assign({},ST[it.id]||{},{x:1,at:Date.now()});if(it.sg!=='m')put('coach',ST,[it.id]);else if(W.__TMMISS)W.__TMMISS.done(it.bk.key,true)}

  function card(it,shown){const g=SG[it.sg],re=!!CUR.re[it.id],s0=ST[it.id];EL=0;TON=false;const nn=CUR.q.length;
    const tm=E('span',{class:'tm'}),tl=E('i'),mid=E('div',{class:'mid'}),bt=E('div',{class:'bt'});
    const kd=E('div',{class:'kd','data-q30':it.id},E('div',{class:'tl'},tl),E('div',{class:'hd'},E('span',{class:'bd',style:'background:'+g.c},g.ic+' '+g.t),re?E('span',{class:'re'},'🔁 رجعنالك'):s0&&s0.n&&it.ah&&s0.ah&&s0.ah!==it.ah?E('span',{class:'re'},'🆕 تغيّرت'):s0&&s0.n&&s0.w?E('span',{class:'re'},'غلطت فيه قبل'):it.sh?E('span',{class:'re'},'🎬'):null,tm),mid);
    const LIM=Math.max(8e3,(FAST[it.sg]||5e3)*1.6);TDRAW=()=>{tm.textContent=(EL/1000).toFixed(EL<1e4?1:0)+' ث';const r=Math.max(0,1-EL/LIM);tl.style.width=(r*100)+'%';tl.style.background=r>.5?'#22a565':r>.2?'#f0a500':'#cf4436'};TDRAW();
    const mn=E('div',{class:'mn'},E('button',{onclick:undo,disabled:UNDO?null:''},'↩︎ رجّع'),E('button',{onclick:()=>{skip(it);UNDO=null;CUR.i++;putRun();step();toast('راح، ما بيرجع يطلع')}},'🙈 ما بدي إياه'),W.__TMHELPAT?E('button',{onclick:()=>W.__TMHELPAT(mid)},'✏️ في غلط'):null);fab(false);
    try{const M=W.__TMQR=W.__TMQR||new Map();M.set(String(it.id),{q:qText(it),a:aText(it),c:'التدريب اليومي · '+g.t,d:it.tag||'',src:it.own?'المنهاج':it.sg==='n'?'هالموسم':it.sg==='m'?'دفتر الأغلاط':'المكتبة',bad:v=>{if(v){skip(it);setTimeout(()=>{if(CUR&&IT.get(CUR.q[CUR.i])===it){CUR.i++;putRun();step()}},60)}else{ST[it.id]=Object.assign({},ST[it.id]||{},{x:0,at:Date.now()});put('coach',ST,[it.id])}}})}catch(e){}
    const sc=E('div',{class:'sc'},E('div',{class:'in fit',style:'padding-bottom:8px'},kd));
    wrap.replaceChildren(E('div',{class:'top'},E('button',{class:'x',onclick:()=>{putRun();home()}},'✕'),E('h1',{style:'text-align:center;font-size:17px'},(CUR.i+1)+' من '+nn),E('span',{class:'bgi'+(bgOn()?' on':''),title:'بحدّث هالموسم بالخلفية'},'⚡'),E('span',{style:'min-width:58px;text-align:left;font-weight:800'},'✅ '+CUR.ok)),E('div',{class:'pg'},E('i',{style:'width:'+Math.round(CUR.i/nn*100)+'%'})),sc,E('div',{class:'bot'},bt,mn));
    const B=(c,t,f,sm)=>E('button',{class:c,onclick:e=>{e.stopPropagation();f()}},t,sm?E('small',null,sm):null);
    let rev=false,ms=0;const yn=(pts)=>{const y=()=>grade(it,true,ms,{pts}),n=()=>grade(it,false,ms,{pts:0});bt.replaceChildren(B('n','❌ ما عرفتها',n),B('y','✅ عرفتها',y));KEY=k=>{if(k==='y'||k==='ok')y();else if(k==='n')n();else if(k==='u')undo();else if(k==='esc'){putRun();home()}else return false;return true}};
    const stop=()=>{rev=true;TON=false;ms=EL;kd.onclick=null;kd.style.cursor='default'};
    const ansB=()=>[E('div',{class:'hr'}),E('div',{class:'a'},it.a),it.x?E('div',{class:'xx'},it.x):null,it.tag&&it.tag!==it.hd&&it.sg!=='n'&&it.sg!=='m'?E('div',{class:'tgx'},it.tag):null].filter(Boolean);
    const showK=(show,lab)=>{KEY=k=>{if(k==='ok'||k==='y'){show();return true}if(k==='u'){undo();return true}if(k==='esc'){putRun();home();return true}return false}};

    if(it.sg==='l'){listCard(it,mid,bt,B,kd);return}
    if(it.sg==='s'){let c=0;const box=E('div',{style:'width:100%;display:flex;flex-direction:column;gap:10px'});const addC=()=>{box.append(E('div',{class:'cl'},E('b',null,(c+1)+'.'),it.cl[c]))};mid.append(box);addC();
      const show=()=>{const p=3-c;stop();while(c<2){c++;addC()}mid.append(...ansB());yn(p);kd.scrollIntoView&&sc.scrollTo({top:9e5,behavior:'smooth'})};
      const more=()=>{if(c<2){c++;addC();btns()}else show()};const btns=()=>{bt.replaceChildren(...(c<2?[B('g','💡 تلميح '+(c?'ثالث':'ثاني'),more,'بتصير '+(c?'نقطة':'نقطتين')),B('s','✋ عرفته',show,(3-c===3?'3 نقاط':'نقطتين'))]:[B('s','👀 الجواب',show)]));KEY=k=>{if(k==='ok'||k==='y'){show()}else if(k==='n')more();else if(k==='u')undo();else if(k==='esc'){putRun();home()}else return false;return true}};btns();TON=true;if(shown){show()}return}
    if(it.sg==='c'){const p=E('div',{class:'pth'});const draw=y=>{p.replaceChildren();it.P.forEach((c,i)=>{if(i)p.append(E('span',{class:'ar'},'←'));p.append(E('span',{class:'cb'},c.c,y?E('small',null,c.y+(c.l?' · إعارة':'')):null))})};draw(false);mid.append(E('div',{class:'hint'},'مين اللاعب؟'),p);
      const show=()=>{if(rev)return;stop();draw(true);mid.append(...ansB());yn()};bt.append(B('g','🗓 السنين',()=>{draw(true)}),B('s','👀 الجواب',show));kd.onclick=show;showK(show);TON=true;if(shown)show();return}
    mid.append(...[it.hd?E('div',{class:'tgx'},it.hd):null,E('div',{class:'q'},it.q)].filter(Boolean));const h=E('div',{class:'hint'},'اكبس وين ما بدك للجواب');mid.append(h);
    const show=()=>{if(rev)return;stop();h.remove();mid.append(...ansB());yn()};bt.append(B('s','👀 الجواب',show));kd.onclick=show;showK(show);TON=true;if(shown)show()}

  /* 📋 قائمة: 30 ثانية عدّ بصوت عالي ← علّم اللي قلتهم ← شوف الناقص */
  function listCard(it,mid,bt,B,kd){kd.style.cursor='default';const N=it.L.length,s=ST[it.id]||{};let t=30,run=0;const tl=kd.querySelector('.tl');tl.style.display='none';kd.querySelector('.tm').textContent='';TDRAW=null;
    const need=N<=8?Math.ceil(N*.75):Math.min(10,Math.ceil(N/2));const head=()=>[E('div',{class:'q'},it.q),it.x?E('div',{class:'xx'},it.x):null,E('div',{class:'tgx'},(it.full?'كلهم '+pl(N,'اسم','اسمين','أسماء'):pl(N,'اسم','اسمين','أسماء')+' عنا، وفي غيرهم')+(s.bs?' · أحسن رقم إلك '+s.bs:''))].filter(Boolean);
    const esc=k=>{if(k==='esc'){putRun();home();return true}if(k==='u'){undo();return true}return false};
    const ready=()=>{mid.replaceChildren(...head(),E('div',{class:'hint'},'عدّ بصوت عالي زي المزاد. النجاح '+need+' أو أكثر'));bt.replaceChildren(B('g','👀 احفظهم أول',learn),B('s','▶ ابدأ 30 ثانية',count));KEY=k=>k==='ok'||k==='y'?(count(),true):esc(k)};
    const learn=()=>{const c=E('div',{class:'chs'},it.L.map(n=>E('span',null,n)));mid.replaceChildren(...head(),c);const RD=W.__TMREAD;bt.replaceChildren(...[RD?B('g','🎧 اسمعهم',()=>{try{RD.play([{t:it.q},{pause:1}].concat(it.L.map(n=>({t:n}))),{title:'📋 '+it.q.slice(0,40),mount:()=>R.querySelector('.w')})}catch(e){}}):null,B('s','🙈 خبّيهم وابدأ',count)].filter(Boolean));KEY=k=>k==='ok'||k==='y'?(count(),true):esc(k)};
    const count=()=>{try{W.__TMREAD&&W.__TMREAD.stop()}catch(e){}t=30;const b=E('div',{class:'big'},'30');mid.replaceChildren(...head(),b);bt.replaceChildren(B('s','✋ خلصت',()=>mark()));clearInterval(run);run=setInterval(()=>{if(!kd.isConnected){clearInterval(run);return}if(W.__TMHOLD||D.hidden)return;t--;b.textContent=t;if(t<=5)b.style.color='#cf4436';if(t<=0)mark()},1000);KEY=k=>k==='ok'||k==='y'?(mark(),true):esc(k)};
    const mark=()=>{clearInterval(run);const S=new Set();const cnt=E('div',{class:'q'});const up=()=>{cnt.textContent='قلت '+S.size+' من '+N};const c=E('div',{class:'chs'},it.L.map((n,i)=>{const b=E('button',{onclick:()=>{S.has(i)?S.delete(i):S.add(i);b.classList.toggle('on',S.has(i));up()}},n);return b}));up();mid.replaceChildren(E('div',{class:'hint'},'علّم اللي قلتهم'),c,cnt);
      const end=()=>{const ok=S.size>=need,miss=it.L.filter((n,i)=>!S.has(i));c.querySelectorAll('button').forEach((b,i)=>{b.disabled=true;if(!S.has(i))b.classList.add('ms')});cnt.textContent=(ok?'👏 ':'💪 ')+S.size+' من '+N+(S.size>(s.bs||0)&&s.bs?' · رقم جديد إلك!':'');mid.querySelector('.hint').textContent=miss.length?'الأحمر اللي نسيتهم، اقراهم مرة':'ولا واحد نسيته!';const nx=()=>grade(it,ok,0,{best:S.size,pts:S.size,a:miss.length?'نسيت: '+miss.join('، '):''});bt.replaceChildren(B('s','التالي ←',nx));KEY=k=>k==='ok'||k==='y'?(nx(),true):esc(k)};
      bt.replaceChildren(B('s','✔️ خلصت التعليم',end));KEY=k=>k==='ok'?(end(),true):esc(k)};
    ready()}

  /* ===== نهاية الجولة ===== */
  function fin(){commit();clearKey();fab(true);const r=CUR;const k=dk()+'|'+DEV;const d=DY[k]=Object.assign({n:0,ok:0,ms:0,mn:0,r:0,sg:{}},DY[k]||{});if(r.n>=8||(r.sg==='l'&&r.n>=4)){d.r=(d.r||0)+1;d.at=Date.now();put('coachDay',DY,[k])}RUN=null;putRun();const T=daySum(dk()),P=plan(),pc=r.n?Math.round(r.ok/r.n*100):0;const bad=r.bad.map(i=>IT.get(i)).filter(Boolean);
    const again=E('button',{class:'go',onclick:()=>start(r.sg)},T.r>=P.goal?'▶ جولة زيادة':'▶ كمان جولة',E('small',null,'اليوم '+T.r+' من '+P.goal));KEY=q=>{if(q==='ok'){again.onclick();return true}if(q==='esc'){home();return true}return false};
    wrap.replaceChildren(E('div',{class:'top'},E('h1',null,'خلصت الجولة'),E('button',{class:'x',onclick:()=>home()},'🏠')),E('div',{class:'sc'},E('div',{class:'in'},
      E('div',{class:'p',style:'text-align:center'},E('div',{style:'font-size:44px;font-weight:900;line-height:1.3'},(pc>=90?'🏆 ':pc>=70?'👏 ':'💪 ')+r.ok+' من '+r.n),E('div',{class:'mut'},[pc+'% من أول مرة',r.mn?'⏱ معدلك '+(r.ms/r.mn/1000).toFixed(1)+' ثانية':'',T.r===P.goal?'🎯 هيك خلّصت هدف اليوم!':''].filter(Boolean).join(' · ')),E('div',{style:'height:12px'}),again),
      bad.length?E('div',{class:'p'},E('h2',null,'اللي غلطت فيهم ('+bad.length+')'),E('div',{class:'mut'},'راجعين بكرا لحالهم، وموجودين بدفتر الأغلاط 📝'),bad.map(it=>E('div',{class:'er','data-q30':it.id},E('b',null,qText(it)),E('span',null,it.sg==='l'?it.L.slice(0,14).join('، ')+(it.L.length>14?'…':''):it.a),it.x&&it.sg!=='l'?E('small',null,it.x):null))):null)))}

  /* ===== 🎧 بدون إيدين: السؤال ← وقت تفكّر ← الجواب ===== */
  let EARN=0;function ear(){const RD=W.__TMREAD;if(!RD){toast('القارئ مش جاهز هون');return}const used=new Set();const L=[];dues().filter(i=>i.sg!=='l').slice(0,15).forEach(i=>{used.add(i.id);L.push(i)});
    /* اللي شفتهم مؤخرًا وغلطت فيهم، وبعدين جديد */all(i=>i.sg!=='l'&&!dead(i)&&!used.has(i.id)&&ST[i.id]&&ST[i.id].w>0).sort((a,b)=>(ST[b.id].at||0)-(ST[a.id].at||0)).slice(EARN*10,EARN*10+10).forEach(i=>{used.add(i.id);L.push(i)});
    const off=EARN*40;['b','w','c','n','s','h'].forEach(s=>{const n={b:12,w:4,c:7,n:7,s:4,h:4}[s];all(i=>i.sg===s&&fresh(i)&&!dead(i)&&!used.has(i.id)).sort((a,b)=>a.lv-b.lv||a.rk-b.rk).slice(EARN*n,EARN*n+n).forEach(i=>{used.add(i.id);L.push(i)})});EARN++;
    /* الشاشة: كل سؤال وتحته جوابه مغبّش لحد ما ينقرا، واللي بينقرا بيضوي. الكبس على أي سؤال بيبلّش من عنده */
    const P=[],LS=E('div',{class:'in',style:'padding-bottom:60vh'});shuf(L).slice(0,60).forEach(i=>{const g=SG[i.sg],a=E('span',{class:'ea'},i.a+(i.x&&i.sg!=='n'&&i.sg!=='m'?' · '+i.x:'')),Q=i.sg==='s'?i.cl.map((t,k)=>E('div',{class:'eq'},(k+1)+'. '+t)):[E('div',{class:'eq'},i.sg==='c'?i.P.map(c=>c.c).join(' ← '):(i.hd?i.hd+': ':'')+i.q)];
      LS.append(E('div',{class:'p','data-q30':i.id,style:'margin-bottom:10px'},E('small',{class:'mut noread'},g.ic+' '+g.t),Q,a));try{(W.__TMQR=W.__TMQR||new Map()).set(String(i.id),{q:qText(i),a:aText(i),c:'🎧 بدون إيدين · '+g.t,d:i.tag||'',src:i.own?'المنهاج':'المكتبة',bad:v=>{if(v)skip(i)}})}catch(e){}
      if(i.sg==='s')Q.forEach((e,k)=>P.push({t:(k?'':'قصة لاعب. ')+i.cl[k],el:e},{pause:4,el:e}));else if(i.sg==='c')P.push({t:'التعويض. '+i.P.map(c=>c.c).join('، ثم ')+'. مين هو؟',el:Q[0]},{pause:6,el:Q[0]});else P.push({t:(i.hd?i.hd+'. ':'')+i.q,el:Q[0]},{pause:4.5,el:Q[0]});
      P.push({t:'الجواب: '+i.a+(i.x&&i.sg!=='n'&&i.sg!=='m'?'. '+i.x:''),el:a},{pause:1.5,el:a})});
    if(!P.length)return;clearKey();fab(true);HOME=false;CUR=null;const bk=()=>{try{RD.stop()}catch(e){}home()};wrap.replaceChildren(E('div',{class:'top'},E('h1',null,'🎧 بدون إيدين'),E('button',{class:'x',onclick:bk},'🏠')),E('div',{class:'sc'},LS));KEY=k=>k==='esc'?(bk(),true):false;
    RD.play(P,{title:'بدون إيدين',next:ear,nextL:'كمان دفعة',mount:()=>R.querySelector('.w')})}

  wrap.append(E('div',{class:'top'},E('h1',null,'🎯 التدريب'),E('button',{class:'x',onclick:close},'رجوع ✕')),E('div',{class:'mut',style:'padding:20px'},'⏳ ثانية…'));
  await home();if(opt.sg)start(opt.sg);if(opt.ear)ear()}
W.__TMCOACH=open;
/* ملخّص صغير بينبعت مع ✏️: وين أضعف فقرة، وشو أكثر أسئلة بتغلط فيها */
W.__TMCOACHST=async()=>{const c=await kv('coach');if(!c||!Object.keys(c).length)return null;base();ST=c;DY=(await kv('coachDay'))||{};const sg={};for(const id in c){if(c[id].mv)continue;const it=IT.get(id);const k=id.split(':')[0];const g=k==='e'?(it?it.sg:'b'):k;const o=sg[g]=sg[g]||[0,0];o[0]++;if((c[id].b||0)>=1)o[1]++}const days={};Object.keys(DY).sort().slice(-14).forEach(k=>{const v=DY[k];days[k]=[v.n,v.ok,v.r||0]});const w=Object.keys(c).filter(i=>c[i].w>1).sort((a,b)=>c[b].w-c[a].w).slice(0,20).map(i=>[i,c[i].w]);return {sg,days,w,x:Object.keys(c).filter(i=>c[i].x).slice(-60)}};
W.__TMCOACHX={load,items:()=>{base();return IT},state:()=>ST,build,plan:()=>plan(),dues,reset:()=>{IT=null}};
})();
