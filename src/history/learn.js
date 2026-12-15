/* ===== 📖 مسار الحفظ: اقرأ ← سكّر ← تذكّر ← راجع بمواعيد (يوم، 3 أيام، أسبوع، شهر، 3 شهور) =====
   الوحدة = بطولة + فترة صغيرة (5 نسخ تقريبًا). المعلومات من مكتبة القصص نفسها (EDST)، والموسم الحالي من «📈 هدافين وصنّاع الموسم».
   التقدّم بينحفظ بـtm-30 kv 'learn' = {u:{وحدة:{at,lv,due,hist,miss}},days:{يوم:عدد}} وبيتزامن (الأحدث بيغلب لكل وحدة). */
(function(){
const LN_ORDER=['CL','FIWC','GB1','ES1','EURO','IT1','L1','FR1','EL','KLUB','AFCN','AFAC','ARAB','GULF','AFCL','CAFCL','COPA','LIB','USC','FAC','CDR','CIT','DFB','CGB','FRC','SUC','SCI','DFL','GBCS','FRS','IC','ACC','CONC','GOLD','FINA','CWC'];
const LN_IV=[1,3,7,30,90];const DAY=864e5;
function lnDb(){return new Promise(res=>{let r;try{r=indexedDB.open('tm-30')}catch(e){res(null);return}r.onupgradeneeded=()=>{const d=r.result;['bank','kv','img'].forEach(n=>{if(!d.objectStoreNames.contains(n))d.createObjectStore(n)})};r.onsuccess=()=>res(r.result);r.onerror=()=>res(null)})}
async function lnKv(k,v){const d=await lnDb();if(!d)return undefined;try{if(!d.objectStoreNames.contains('kv'))return undefined;return await new Promise(res=>{const t=d.transaction('kv',v===undefined?'readonly':'readwrite');const q=v===undefined?t.objectStore('kv').get(k):t.objectStore('kv').put(v,k);t.oncomplete=()=>res(q.result);t.onerror=t.onabort=()=>res(undefined)})}finally{d.close()}}
const ok=v=>v!=null&&String(v).trim()&&!/^[—-]$/.test(String(v).trim());
const qn=s=>String(s||'').replace(/[؟?«»\s]+/g,' ').trim();
function lnHash(s){let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))|0;return (h>>>0).toString(36)}
/* عناصر النسخة: النهائي/البطل، المدرب، الهداف، الاستضافة + سؤالين من أسئلة النسخة */
function lnItems(k,C,y){const s=C.ed[y];if(!s)return [];const sh=C.short||C.name;const yl=C.yr?C.yr(+y):String(y);const t=sh+' '+yl;const L=[];const lab=C.lab||{};
  if(ok(s.f)){const lg=/^البطل:\s*/.test(s.f);L.push({i:'f',p:t+': '+(lg?'مين البطل؟':'النهائي: مين فاز وكم النتيجة؟'),a:String(s.f).replace(/^البطل:\s*/,''),core:1})}
  if(ok(s.c))L.push({i:'c',p:t+': مين مدرب البطل؟',a:s.c,core:1});
  if(ok(s.r))L.push({i:'r',p:t+': مين الوصيف؟',a:s.r});
  if(ok(s.s))L.push({i:'s',p:t+': مين '+(lab.s||'الهداف')+'؟',a:s.s,core:1});
  if(ok(s.h)&&!/^\d/.test(s.h))L.push({i:'h',p:t+': '+(lab.h?lab.h+'؟':(EDNTX.has(k)?'وين انلعبت؟':'وين انلعب النهائي؟')),a:s.h});
  (s.qa||[]).filter(([q])=>!/مين (بطل|مدرب|هداف|وصيف)|^مين فاز ب/.test(q)).slice(0,2).forEach(([q,a])=>L.push({i:'q'+lnHash(qn(q)),p:q,a}));
  return L.map(x=>Object.assign(x,{y:String(y),k,t}))}
const EDNTX=new Set(['FIWC','EURO','COPA','AFAC','CONC','AFCN','GOLD','FINA','ARAB','GULF']);
/* الوحدات: كل بطولة بتنقسم فترات ثابتة (عشان التقدّم ما يضيع لما تنضاف نسخة جديدة) */
let LNU=null;
function lnUnits(){if(LNU)return LNU;const E=(window.__TMED&&window.__TMED.edst&&window.__TMED.edst())||{};const ks=[...LN_ORDER.filter(k=>E[k]),...Object.keys(E).filter(k=>!LN_ORDER.includes(k))];const U=[];
  ks.forEach((k,ti)=>{const C=E[k];const ys=Object.keys(C.ed).map(Number).filter(y=>y<=2026&&lnItems(k,C,y).length).sort((a,b)=>a-b);if(!ys.length)return;
    const gaps=[];for(let i=Math.max(1,ys.length-12);i<ys.length;i++)gaps.push(ys[i]-ys[i-1]);const g=gaps.length?gaps.sort((a,b)=>a-b)[gaps.length>>1]:1;const span=Math.max(5,Math.round(5*g/5)*5);
    const B={};ys.forEach(y=>{const b=Math.floor(y/span)*span;(B[b]=B[b]||[]).push(y)});const bs=Object.keys(B).map(Number).sort((a,b)=>b-a);
    bs.forEach((b,ri)=>{const Y=B[b];const yl=y=>C.yr?C.yr(+y):String(y);const end=Y[Y.length-1];U.push({id:k+':'+b,k,ti,ri,end,ys:Y,C,name:C.short||C.name,lab:yl(Y[0])+(Y.length>1?' ← '+yl(end):'')})})});
  const era=u=>u.end>=2000?0:u.end>=1990?1:2;U.sort((a,b)=>era(a)-era(b)||a.ri-b.ri||a.ti-b.ti||b.end-a.end);U.forEach((u,i)=>u.o=i);return LNU=U}
/* الموسم الحالي: هدافين وصنّاع كل بطولة من 📈 */
async function lnNowUnit(){const T=(await lnKv('topNow'))||{};const arN=n=>{try{return (window.__TMAR&&window.__TMAR(n))||n}catch(e){return n}};const L=[];
  Object.keys(T).forEach(k=>{const x=T[k];if(!x||!x.g||!x.g.length)return;const nm=x.nm||k;const g=x.g[0];L.push({i:'g'+k,k:'now',y:k,t:'هلّق',p:'⚽ مين هداف '+nm+' هلّق؟',a:arN(g.n)+' ('+g.v+')'+(x.g[1]?' — بعده '+arN(x.g[1].n)+' ('+x.g[1].v+')':''),core:1});if(x.a&&x.a[0])L.push({i:'a'+k,k:'now',y:k,t:'هلّق',p:'🅰️ مين أكثر واحد صنع أهداف بـ'+nm+' هلّق؟',a:arN(x.a[0].n)+' ('+x.a[0].v+')'})});
  if(!L.length)return null;return {id:'now:'+(new Date().getFullYear()),k:'now',name:'الموسم الحالي',lab:'هدافين وصنّاع هلّق',now:L,o:-1}}
function unitItems(u){return u.now?u.now.slice():u.ys.flatMap(y=>lnItems(u.k,u.C,y))}
function lnPattern(u){if(u.now)return '';const W={};u.ys.forEach(y=>{const s=u.C.ed[y];const f=String(s.f||'');let w=(f.match(/^البطل:\s*(.+)$/)||[])[1];if(!w){const m=f.match(/^([^0-9–()·—]+?)\s+\d/);w=m&&m[1]}if(w){w=w.trim();(W[w]=W[w]||[]).push(u.C.yr?u.C.yr(y):y)}});
  const R=Object.keys(W).filter(w=>W[w].length>1).sort((a,b)=>W[b].length-W[a].length);return R.length?'🔗 الأنماط: '+R.map(w=>w+' '+(W[w].length===2?'مرتين':W[w].length+' مرات')+' ('+W[w].join('، ')+')').join(' · '):''}
/* المواعيد */
function lnGrade(rec,pct,miss){const now=Date.now();rec=Object.assign({lv:0,hist:[],miss:{}},rec||{});rec.hist=(rec.hist||[]).concat([[now,pct]]).slice(-12);
  const M=Object.assign({},rec.miss||{});Object.keys(M).forEach(i=>{if(!miss.includes(i))M[i]=Math.max(0,M[i]-1);if(!M[i])delete M[i]});miss.forEach(i=>M[i]=(M[i]||0)+1);rec.miss=M;
  if(pct>=80)rec.lv=Math.min(LN_IV.length,(rec.lv||0)+1);else if(pct<50)rec.lv=0;else rec.lv=Math.max(0,(rec.lv||0)-1)+0;
  const d=pct>=80?LN_IV[rec.lv-1]:1;const t=new Date(now+d*DAY);t.setHours(4,0,0,0);rec.due=+t;rec.at=now;return rec}
const lnState=rec=>!rec||!rec.hist||!rec.hist.length?'new':rec.due<=Date.now()?'due':rec.lv>=3?'solid':'learn';
const LN_IC={new:'⚪',due:'🔴',learn:'🟡',solid:'🟢'};
const sod=t=>{const d=new Date(t);d.setHours(0,0,0,0);return +d};const fmtD=t=>{const d=Math.round((sod(t)-sod(Date.now()))/DAY);return d<=0?'اليوم':d===1?'بكرا':'بعد '+d+' يوم'};

function lnOpen(onBack){let host=document.getElementById('tm-learn');if(host)host.remove();host=document.createElement('div');host.id='tm-learn';host.style.cssText='position:fixed;inset:0;z-index:2147483646';document.documentElement.appendChild(host);const R=host.attachShadow({mode:'open'});
  const E=(t,a,...k)=>{const e=document.createElement(t);if(a)for(const x in a){if(x==='class')e.className=a[x];else if(x.startsWith('on'))e[x]=a[x];else if(a[x]!=null)e.setAttribute(x,a[x])}k.flat(9).forEach(c=>{if(c==null||c===false)return;e.append(c.nodeType?c:String(c))});return e};
  const st=E('style');st.textContent=':host{all:initial}*{box-sizing:border-box}.w{position:absolute;inset:0;overflow:auto;-webkit-overflow-scrolling:touch;background:#f4f6f5;color:#16221c;font:17px/1.7 -apple-system,system-ui,"Segoe UI",Tahoma,sans-serif;direction:rtl}.top{position:sticky;top:0;z-index:5;background:#1f6b46;color:#fff;padding:10px 12px;display:flex;gap:8px;align-items:center;flex-wrap:wrap}.top h1{font-size:19px;margin:0;flex:1;min-width:160px}button{font:inherit;font-size:16px;border:1px solid #c9d6ce;background:#fff;color:#16221c;border-radius:10px;padding:8px 14px;cursor:pointer;touch-action:manipulation}button.p{background:#1f6b46;color:#fff;border-color:#1f6b46}button.g{background:#e3f4ea;border-color:#7cc49a}button.r{background:#fde8e8;border-color:#e59a9a}.top button{border-color:rgba(255,255,255,.5);background:rgba(255,255,255,.12);color:#fff}.in{padding:12px;max-width:none}.card{background:#fff;border:1px solid #dde5e0;border-radius:14px;padding:12px 14px;margin:0 0 12px}.mut{color:#5b6b62;font-size:15px}.chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}.chip{font-size:14px;padding:4px 9px;border-radius:999px;border:1px solid #cfd9d3;background:#fafcfb;cursor:pointer}.chip.due{border-color:#e08a8a;background:#fff3f3}.chip.solid{border-color:#7cc49a;background:#eef9f2}.chip.learn{border-color:#e6c36b;background:#fffaf0}.ed{border-top:1px dashed #dde5e0;padding:10px 0}.ed:first-of-type{border-top:0}.ed h3{margin:0 0 4px;font-size:19px}.hk{font-weight:600;color:#1f6b46}.f b{color:#5b6b62;font-weight:500}.ev{font-size:15px;color:#33443a}.big{font-size:22px;font-weight:700;line-height:1.5;margin:8px 0}.ans{font-size:20px;background:#eef9f2;border-radius:10px;padding:10px 12px;margin:10px 0}.bar{height:8px;background:#e5ebe7;border-radius:9px;overflow:hidden;margin:6px 0}.bar i{display:block;height:100%;background:#1f6b46}.row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}.kb{font-size:13px;color:#7a8a81}.steps li{margin:3px 0}.pat{background:#f1f7ff;border-radius:10px;padding:8px 10px;font-size:15px;margin:6px 0}';
  const body=E('div',{class:'in'});const close=()=>{document.removeEventListener('keydown',onKey,true);host.remove();if(onBack)onBack()};
  const titleEl=E('h1',null,'🧠 مسار الحفظ');
  R.append(st,E('div',{class:'w'},E('div',{class:'top'},titleEl,E('button',{onclick:()=>home()},'🏠 المسار'),E('button',{onclick:close},'رجوع ✕')),body));
  let L={u:{},days:{}};let keyH=null;const onKey=e=>{if(keyH&&!e.metaKey&&!e.ctrlKey&&!e.altKey){if(keyH(e)){e.preventDefault();e.stopPropagation()}}};document.addEventListener('keydown',onKey,true);
  const save=async()=>{await lnKv('learn',L)};const today=()=>new Date().toISOString().slice(0,10);
  const scroll=()=>{const w=R.querySelector('.w');if(w)w.scrollTop=0};
  let ALL=[];let NOWU=null;let showAll=false;
  async function load(){L=(await lnKv('learn'))||{};L.u=L.u||{};L.days=L.days||{};ALL=lnUnits();NOWU=await lnNowUnit()}
  const units=()=>(NOWU?[NOWU]:[]).concat(ALL);
  function plan(){const U=units();const due=U.filter(u=>lnState(L.u[u.id])==='due').sort((a,b)=>L.u[a.id].due-L.u[b.id].due);const nw=U.find(u=>lnState(L.u[u.id])==='new');return {due,nw}}
  async function home(){keyH=null;await load();titleEl.textContent='🧠 مسار الحفظ';const {due,nw}=plan();const U=units();
    const cnt={new:0,due:0,learn:0,solid:0};U.forEach(u=>cnt[lnState(L.u[u.id])]++);const td=L.days[today()]||0;
    const go=E('button',{class:'p',onclick:()=>session()},'▶️ جلسة اليوم');
    const how=E('details',null,E('summary',null,'🧠 كيف بنحفظ؟ (4 خطوات)'),E('ol',{class:'steps'},E('li',null,'اقرأ وحدة صغيرة (فترة من بطولة) — دقيقتين، وركّز عالرابط 🔗 والأنماط.'),E('li',null,'سكّر وتذكّر من راسك قبل ما تشوف الجواب — هاد اللي بيثبّت، مش القراية.'),E('li',null,'قيّم حالك بصدق: عرفتها ✅ أو لا ❌. اللي غلطت فيه برجعلك بآخر الوحدة.'),E('li',null,'المراجعة بمواعيد: بكرا، بعد 3 أيام، أسبوع، شهر، 3 شهور. إذا جبت أقل من 80% بترجع بكرا.')));
    const top=E('div',{class:'card'},E('div',{class:'big'},due.length?('🔴 عندك '+due.length+' مراجعة اليوم'):'✅ ما عليك مراجعات اليوم'),
      E('div',{class:'mut'},nw?('الجديد التالي: '+nw.name+' '+nw.lab):'خلّصت كل الوحدات 👏'),E('div',{class:'mut'},'اليوم تذكّرت '+td+' معلومة · 🟢 ثابتة '+cnt.solid+' · 🟡 بتتعلّمها '+cnt.learn+' · ⚪ لسا '+cnt.new),
      E('div',{class:'row',style:'margin-top:8px'},go,E('span',{class:'kb'},'(المراجعات أول، وبعدها وحدة جديدة وحدة)')),how);
    const byK={};U.forEach(u=>{(byK[u.k]=byK[u.k]||[]).push(u)});
    const tg=E('button',{onclick:()=>{showAll=!showAll;home()}},showAll?'🎯 الأهم بس (من 1990)':'📚 كل السنين');
    const list=E('div',{class:'card'},E('div',{class:'row'},E('b',{style:'flex:1'},'🗺 البطولات (الأهم للبرنامج أول)'),tg),E('div',{class:'mut'},'⚪ لسا · 🟡 بتتعلّمها · 🟢 ثابتة · 🔴 لازم تراجعها'),
      Object.keys(byK).sort((a,b)=>Math.min(...byK[a].map(u=>u.o))-Math.min(...byK[b].map(u=>u.o))).map(k=>{const X=byK[k].filter(u=>showAll||u.now||u.end>=1990).sort((a,b)=>(b.end||0)-(a.end||0));if(!X.length)return null;
        return E('div',{style:'margin-top:10px'},E('b',null,X[0].name),E('div',{class:'chips'},X.map(u=>{const s=lnState(L.u[u.id]);const r=L.u[u.id];return E('span',{class:'chip '+s,title:r&&r.due?fmtD(r.due):'',onclick:()=>learnUnit(u,null)},LN_IC[s]+' '+u.lab+(r&&r.due&&s!=='new'?' · '+fmtD(r.due):''))})))}));
    body.replaceChildren(top,list);scroll()}
  async function session(){await load();const {due,nw}=plan();const Q=due.slice(0,4).map(u=>({u,rev:true}));if(nw)Q.push({u:nw,rev:false});if(!Q.length)return home();let i=0;
    const next=()=>{if(i>=Q.length){done();return}const x=Q[i++];learnUnit(x.u,{rev:x.rev,pos:i,n:Q.length,next})};
    const done=()=>{keyH=null;const td=L.days[today()]||0;body.replaceChildren(E('div',{class:'card'},E('div',{class:'big'},'🎉 خلصت جلسة اليوم'),E('div',{class:'mut'},'تذكّرت اليوم '+td+' معلومة. ارجع بكرا للمراجعات — الثبات أهم من الكمية.'),E('div',{class:'row',style:'margin-top:10px'},E('button',{class:'p',onclick:()=>home()},'🏠 المسار'),nw?E('button',{onclick:()=>session()},'➕ وحدة كمان'):null)));scroll()};next()}
  /* الوحدة: قراية (إذا جديدة أو ضعيفة) ← تذكّر */
  function learnUnit(u,S){const rec=L.u[u.id];const rev=S?S.rev:lnState(rec)==='due'||lnState(rec)==='solid';const head=S?('('+S.pos+'/'+S.n+') '):'';
    if(rev&&rec&&rec.lv>0)return recall(u,S,true);readView(u,S,head)}
  function readView(u,S,head){titleEl.textContent='📖 '+head+'اقرأ: '+u.name+' '+u.lab;
    const c=E('div',{class:'card'},E('div',{class:'mut'},'① اقرأ بهدوء (دقيقتين). ② سكّر وحاول تتذكّر. لا تحاول تحفظ كل حرف — ركّز عالرابط 🔗 وعالبطل والمدرب والهداف.'));
    const pat=lnPattern(u);if(pat)c.append(E('div',{class:'pat'},pat));
    if(u.now){u.now.forEach(x=>c.append(E('div',{class:'ed'},E('div',null,x.p.replace(/؟$/,':')+' ',E('b',null,x.a)))))}
    else u.ys.slice().reverse().forEach(y=>{const s=u.C.ed[y];const yl=u.C.yr?u.C.yr(+y):String(y);const lab=u.C.lab||{};const ev=(s.ev||[]).filter(e=>typeof e==='object'&&e.l<=2).slice(0,2).map(e=>e.t);
      c.append(E('div',{class:'ed'},E('h3',null,'🏆 '+u.name+' '+yl),s.hk?E('div',{class:'hk'},s.hk):null,
        ok(s.f)?E('div',{class:'f'},E('b',null,/^البطل:/.test(s.f)?'':'النهائي: '),s.f):null,ok(s.r)?E('div',{class:'f'},E('b',null,'الوصيف: '),s.r):null,ok(s.c)?E('div',{class:'f'},E('b',null,'المدرب: '),s.c):null,ok(s.s)?E('div',{class:'f'},E('b',null,(lab.s||'الهداف')+': '),s.s):null,ok(s.h)&&!/^\d/.test(s.h)?E('div',{class:'f'},E('b',null,(lab.h||'الاستضافة')+': '),s.h):null,
        (s.fx||[]).filter(t=>!/^(البطل|الوصيف|المدرب):/.test(t)).slice(0,2).map(t=>E('div',{class:'ev'},'• '+t)),ev.map(t=>E('div',{class:'ev'},'🎢 '+t))))});
    const go=E('button',{class:'p',onclick:()=>recall(u,S,false)},'🙈 سكّرت، خليني أتذكّر');
    c.append(E('div',{class:'row',style:'margin-top:10px'},go,E('span',{class:'kb'},'(Enter)')));keyH=e=>{if(e.code==='Enter'){recall(u,S,false);return true}};body.replaceChildren(c);scroll()}
  function recall(u,S,rev){const rec=L.u[u.id]||{};const head=S?('('+S.pos+'/'+S.n+') '):'';titleEl.textContent='🧠 '+head+'تذكّر: '+u.name+' '+u.lab;
    let items=unitItems(u);if(rev){const M=rec.miss||{};const byY={};items.forEach(x=>{(byY[x.y]=byY[x.y]||[]).push(x)});items=[];Object.keys(byY).forEach(y=>{const X=byY[y];const keep=X.filter(x=>x.i==='f'||M[x.i+'|'+x.y]);const rest=X.filter(x=>!keep.includes(x));if(rest.length)keep.push(rest[Math.floor(Math.random()*rest.length)]);items.push(...keep)})}
    items.sort(()=>Math.random()-.5);const first={};const again=[];let q=items.slice();let idx=0,shown=false,cur=null;const tot=items.length;
    const card=E('div',{class:'card'});body.replaceChildren(card);
    const draw=()=>{if(idx>=q.length){if(again.length){q=again.splice(0);idx=0}else return finish()}cur=q[idx];shown=false;const n=Object.keys(first).length;
      const rv=E('button',{class:'p',onclick:reveal},'👀 اكشف الجواب');
      card.replaceChildren(E('div',{class:'mut'},(first[cur.i+'|'+cur.y]!=null?'🔁 مرة ثانية: ':'')+Math.min(n+1,tot)+' / '+tot),E('div',{class:'bar'},E('i',{style:'width:'+Math.round(n/tot*100)+'%'})),E('div',{class:'big'},cur.p),E('div',{class:'mut'},'قولها بصوت أو براسك قبل ما تكشف.'),E('div',{class:'row',style:'margin-top:10px'},rv,E('span',{class:'kb'},'(مسافة)')))};
    const reveal=()=>{if(shown)return;shown=true;const y=E('button',{class:'g',onclick:()=>mark(true)},'✅ عرفتها');const n=E('button',{class:'r',onclick:()=>mark(false)},'❌ ما عرفتها');
      card.lastChild.replaceWith(E('div',null,E('div',{class:'ans'},cur.a),E('div',{class:'row'},y,n,E('span',{class:'kb'},'(J = عرفتها · K = ما عرفتها)'))))};
    const mark=v=>{const key=cur.i+'|'+cur.y;if(first[key]==null)first[key]=v;if(!v)again.push(cur);idx++;draw()};
    keyH=e=>{if(!shown&&(e.code==='Space'||e.code==='Enter')){reveal();return true}if(shown&&(e.code==='KeyJ'||e.code==='Digit1'||e.code==='Enter')){mark(true);return true}if(shown&&(e.code==='KeyK'||e.code==='Digit2')){mark(false);return true}};
    const finish=async()=>{keyH=null;const ks=Object.keys(first);const good=ks.filter(k=>first[k]).length;const pct=ks.length?Math.round(good/ks.length*100):0;
      /* الغلط بينحفظ لكل نسخة: مفتاح العنصر|السنة */const r=lnGrade(L.u[u.id],pct,ks.filter(k=>!first[k]));
      L.u[u.id]=r;L.days[today()]=(L.days[today()]||0)+ks.length;await save();
      const bad=items.filter(x=>first[x.i+'|'+x.y]===false);
      card.replaceChildren(...[E('div',{class:'big'},(pct>=80?'💪 ':pct>=50?'👍 ':'🔁 ')+pct+'% من أول مرة'),E('div',{class:'bar'},E('i',{style:'width:'+pct+'%'})),
        E('div',{class:'mut'},pct>=80?('ممتاز — بنرجعلها '+fmtD(r.due)+'.'):'بنرجعلها بكرا عشان تثبت. اللي غلطت فيه تحت 👇'),
        bad.length?E('div',{style:'margin-top:8px'},bad.map(x=>E('div',{class:'ev'},'❌ '+x.p+' — ',E('b',null,x.a)))):null,
        E('div',{class:'row',style:'margin-top:12px'},S?E('button',{class:'p',onclick:()=>S.next()},'⏭ التالي'):E('button',{class:'p',onclick:()=>home()},'🏠 المسار'),E('button',{onclick:()=>readView(u,S,head)},'📖 اقرأها مرة ثانية'),E('span',{class:'kb'},'(Enter)'))].filter(Boolean));
      keyH=e=>{if(e.code==='Enter'){S?S.next():home();return true}};scroll()};
    draw();scroll()}
  body.append(E('div',{class:'mut',style:'padding:20px'},'⏳ بجهّز المسار…'));home()}
try{window.__TMLEARN=lnOpen;window.__TMLEARNX={units:()=>{LNU=null;return lnUnits()},items:unitItems,grade:lnGrade}}catch(e){}
})();
