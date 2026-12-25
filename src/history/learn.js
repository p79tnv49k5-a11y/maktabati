/* ===== 📖 مسار الحفظ: اقرأ ← سكّر ← تذكّر ← راجع بمواعيد (يوم، 3 أيام، أسبوع، شهر، 3 شهور) =====
   الوحدة = بطولة + فترة صغيرة (5 نسخ تقريبًا). المعلومات من مكتبة القصص نفسها (EDST)، والموسم الحالي من «📈 هدافين وصنّاع الموسم».
   التقدّم بينحفظ بـtm-30 kv 'learn' = {u:{وحدة:{at,lv,due,hist,miss}},days:{يوم:عدد}} وبيتزامن (الأحدث بيغلب لكل وحدة). */
(function(){
const LN_ORDER=['FIWC','CL','IT1','ES1','GB1','L1','EURO','COPA','FR1','ARAB','KLUB','EL','AFCN','LIB','GULF','AFAC','USC','FAC','CDR','CIT','DFB','CGB','FRC','SUC','SCI','DFL','GBCS','FRS','AFCL','CAFCL','IC','ACC','CONC','GOLD','FINA','CWC'];
const LN_IV=[1,3,7,30,90];const DAY=864e5;
/* 📅 خطة الشهر قبل التجربة (4 أسابيع) */
const LN_W=[{t:'دوري الأبطال والإسباني والإنجليزي من 2000 + لعب معهم/دربهم',ks:['CL','ES1','GB1']},{t:'الإيطالي والألماني والفرنسي وكأس العالم واليورو',ks:['IT1','L1','FR1','FIWC','EURO']},{t:'السرعة: مزاد كل يوم وحلقة كاملة مرتين، والباقي من البطولات المهمة',ks:['CL','ES1','GB1','IT1','L1','FR1','FIWC','EURO','EL','KLUB','ARAB']},{t:'نقاط ضعفك ومراجعة — وآخر يومين خفيف بدون إشي جديد',ks:null}];
const LN_MAP=['CL','ES1','GB1','FIWC','IT1','L1','FR1','EURO','KLUB','EL','ARAB','COPA','AFCN','LIB'];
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
  if(ok(s.vn))L.push({i:'v',p:t+': بأي ملعب انلعب النهائي؟',a:s.vn});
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
async function lnNowUnit(){const T=(await lnKv('topNow'))||{};const arN=n=>{try{return (window.__TMAR&&window.__TMAR(n))||n}catch(e){return n}};const arC=n=>{try{return (window.__CLUBAR&&window.__CLUBAR(n))||n}catch(e){return n}};const L=[];const U=[];
  Object.keys(T).forEach(k=>{const x=T[k];if(!x||!x.g||!x.g.length)return;const nm=x.nm||k;const g=x.g[0];L.push({i:'g'+k,k:'now',y:k,t:'هلّق',p:'⚽ مين هداف '+nm+' هلّق؟',a:arN(g.n)+' ('+g.v+')'+(x.g[1]?' — بعده '+arN(x.g[1].n)+' ('+x.g[1].v+')':''),core:1});if(x.a&&x.a[0])L.push({i:'a'+k,k:'now',y:k,t:'هلّق',p:'🅰️ مين أكثر واحد صنع أهداف '+lnB(nm)+' هلّق؟',a:arN(x.a[0].n)+' ('+x.a[0].v+')'})});
  if(L.length)U.push({id:'now:top',k:'now',name:'الموسم الحالي',lab:'هدافين وصنّاع هلّق',now:L,o:-3});
  /* الدوريات الخمس: الترتيب ومدربين كل الأندية (أسئلة التجارب) */
  ['ES1','GB1','IT1','L1','FR1'].forEach((k,ix)=>{const x=T[k];if(!x||!x.ta||x.ta.length<6)return;const nm=x.nm||k;const ta=x.ta;const n=ta.length;const at=x.at||0;
    const CO=ta.filter(r=>r.co).map(r=>({i:'co'+r.id,k:'now',y:k,t:'هلّق',p:'👔 مين مدرب '+arC(r.c)+' هلّق؟',a:arN(r.co),core:1}));
    if(CO.length>=6)U.push({id:'now:co:'+k,k:'now',name:'الموسم الحالي',lab:'👔 مدربين '+nm,now:CO,o:-2,at});
    const tb=[{i:'t1',p:'🥇 مين متصدّر '+nm+' هلّق؟',a:arC(ta[0].c)+' ('+(ta[0].p==null?'':ta[0].p+' نقطة')+')',core:1},{i:'t2',p:'🥈 مين ثاني '+nm+' هلّق؟',a:arC(ta[1].c)},{i:'t3',p:'🥉 مين ثالث '+nm+' هلّق؟',a:arC(ta[2].c)},
      {i:'t4',p:'🏅 مين الأربعة الأوائل '+lnB(nm)+' هلّق؟',a:ta.slice(0,4).map(r=>arC(r.c)).join('، ')},{i:'tl',p:'⬇️ مين آخر 3 '+lnB(nm)+' هلّق (منطقة الهبوط)؟',a:ta.slice(n-3).map(r=>r.r+'. '+arC(r.c)).join('، ')},
      {i:'tm',p:'↔️ مين بنص جدول '+nm+' هلّق (المراكز '+(Math.floor(n/2)-1)+'–'+(Math.floor(n/2)+1)+')؟',a:ta.slice(Math.floor(n/2)-2,Math.floor(n/2)+1).map(r=>r.r+'. '+arC(r.c)).join('، ')}].map(o=>Object.assign(o,{k:'now',y:k,t:'هلّق'}));
    U.push({id:'now:tab:'+k,k:'now',name:'الموسم الحالي',lab:'📊 ترتيب '+nm,now:tb,o:-1,at,tab:ta.map(r=>r.r+'. '+arC(r.c)+(r.p!=null?' — '+r.p:'')+(r.co?' · 👔 '+arN(r.co):''))})});
  return U.length?U:null}
const LNPRI={f:0,c:1,'a:fs':2,'a:st':3,s:4,'a:fl':5,v:5.5,r:6,'a:ss':7,'a:sc':8,h:9,'a:fr':10,'a:fp':11,'a:sr':12,'a:xi':13,'a:op':4.5,'a:og':6.5};
function unitItems(u){if(u.now)return u.now.slice();return u.ys.flatMap(y=>{const X=lnItems(u.k,u.C,y).concat(lnAngItems(u,y));X.sort((a,b)=>(LNPRI[a.i]!=null?LNPRI[a.i]:20)-(LNPRI[b.i]!=null?LNPRI[b.i]:20));return X.slice(0,8)})}
function lnPattern(u){if(u.now)return '';const W={};u.ys.forEach(y=>{const s=u.C.ed[y];const f=String(s.f||'');let w=(f.match(/^البطل:\s*(.+)$/)||[])[1];if(!w){const m=f.match(/^([^0-9–()·—]+?)\s+\d/);w=m&&m[1]}if(w){w=w.trim();(W[w]=W[w]||[]).push(u.C.yr?u.C.yr(y):y)}});
  const R=Object.keys(W).filter(w=>W[w].length>1).sort((a,b)=>W[b].length-W[a].length);return R.length?'🔗 الأنماط: '+R.map(w=>w+' '+(W[w].length===2?'مرتين':W[w].length+' مرات')+' ('+W[w].join('، ')+')').join(' · '):''}
/* 🤝 قوائم «لعب معهم» و«دربهم» من بنك تحدي 30 (أقسام MATES وUNDER) — كل قائمة وحدة لحالها */
const lnNrm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9 ]+/g,' ').replace(/\s+/g,' ').trim();
const lnRaw=x=>{const m=String(x).match(/⟦([^⟧]+)⟧/);return m?m[1]:String(x)};
const lnHasAr=x=>/[\u0600-\u06FF]/.test(String(x||''));const lnArQ=r=>{r=String(r||'').trim();const fs=[()=>(window.__TMARFIX||{})[r],()=>window.__TMAR&&window.__TMAR(r),()=>window.__TMARN&&window.__TMARN(r),()=>window.__TMAUTOAR&&window.__TMAUTOAR(r)];for(const f of fs){let a='';try{a=f()||''}catch(e){}if(a&&lnHasAr(a))return a}return ''};const lnAr1=r=>lnArQ(r)||r;const lnAr=x=>/⟦/.test(String(x))?String(x).replace(/⟦([^⟧]+)⟧/g,(m,r)=>lnAr1(r)):lnAr1(String(x));
async function lnBank(id){const d=await lnDb();if(!d)return null;try{if(!d.objectStoreNames.contains('bank'))return null;return await new Promise(res=>{const q=d.transaction('bank').objectStore('bank').get(id);q.onsuccess=()=>res(q.result||null);q.onerror=()=>res(null)})}finally{d.close()}}
async function lnLists(){const out=[];const seen=new Set();for(const [dk,ic] of [['UNDER','👔'],['MATES','🤝']]){const qs=(await lnBank(dk))||[];LNB[dk]=qs;qs.forEach(q=>{if(!q||q.k!=='l'||!q.L||q.L.length<6||q.L.length>45)return;const T=lnTok(q.q);if(T.length<2||!T.slice(0,2).every(t=>/[A-Za-zÀ-ɏ\u0600-\u06FF]{3}/.test(t)))return;const yy=+((String(q.q).match(/\((\d{4})/)||[])[1]||0);if(yy&&yy<1995)return;
    /* الأشهر أول: نادي معروف (إله اسم عربي)، صاحب القائمة معروف، وحديث */const fm=(lnCl(T[1])!==T[1]?2:0)+(lnAr1(T[0])!==T[0]?1:0)+(yy>=2010||!yy?1:0);if(fm<2)return;
    const id='L:'+lnHash(qn(q.q));if(seen.has(id))return;seen.add(id);out.push({id,fm,list:1,ic,k:dk,name:ic+' '+(dk==='UNDER'?'دربهم':'لعب معهم'),q:lnAr(q.q),L:q.L.map(lnAr),raw:q.L.map(lnRaw),I:q.I||null,lab:lnAr(q.q).replace(/^اذكر لاعبين /,''),o:0})})}
  /* الأهم أول: القوائم المتوسطة (10–30 اسم) أسهل للحفظ، ونخلط المدربين مع الزملاء */
  const sc=u=>-u.fm*10+Math.abs(u.L.length-20)/5;const U=out.filter(u=>u.k==='UNDER').sort((a,b)=>sc(a)-sc(b)),M=out.filter(u=>u.k==='MATES').sort((a,b)=>sc(a)-sc(b));const R=[];for(let i=0;i<Math.max(U.length,M.length);i++){if(U[i])R.push(U[i]);if(M[i])R.push(M[i])}R.forEach((u,i)=>u.o=i);return R}
/* 📁 ملفات أهم 50 اسم: لكل لاعب ملف (المسيرة بالترتيب، مين دربه بكل نادي، زملاءه، البطولات اللي كان فيها مع ناديه، وذكره بالمكتبة)
   الترتيب: لاعبين انسألوا بالبرنامج + مسيراتك المحفوظة + أكثر حدا إله قوائم «لعب معهم» بالبنك. كله من بياناتك، ولا إشي من الخيال. */
const LNB={};
const PF_SHOW=['Virgil van Dijk','Memphis Depay','Zlatan Ibrahimovic','Thiago Silva','Didier Drogba','Michael Ballack','Gervinho','Jesus Corona','Alessandro Matri','Jan Koller','Cengiz Under','Ryan Fraser','Mohamed Salah','Toni Kroos','Marco van Basten','Sergio Ramos','Cristiano Ronaldo','Lionel Messi','Karim Benzema','Luka Modric'].map(lnNrm);
const PF_CUPS=['CL','EL','ES1','GB1','IT1','L1','FR1','FAC','CDR','CIT','DFB','CGB','FRC','KLUB','USC'];
const arN=s=>String(s||'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/^(نادي|ال)\s*/,'').replace(/\s+/g,' ').trim();
const lnTok=q=>[...String(q).matchAll(/⟦([^⟧]+)⟧/g)].map(m=>m[1]);
function lnWin(){const E=(window.__TMED&&window.__TMED.edst&&window.__TMED.edst())||{};const W={};PF_CUPS.forEach(k=>{const C=E[k];if(!C)return;Object.keys(C.ed).forEach(y=>{if(+y<1990)return;const f=String(C.ed[y].f||'').replace(/^البطل:\s*/,'');const w=arN(f.split(/\s+\d/)[0].split(/[—(]/)[0]);if(!w)return;(W[w]=W[w]||[]).push({k,y:+y,t:(C.short||C.name)+' '+(C.yr?C.yr(+y):y)})})});return W}
function lnMent(){const E=(window.__TMED&&window.__TMED.edst&&window.__TMED.edst())||{};const R=[];['CL','FIWC','EURO','EL','ES1','GB1','IT1','L1','FR1','KLUB','COPA','AFCN','ARAB'].forEach(k=>{const C=E[k];if(!C)return;Object.keys(C.ed).forEach(y=>{if(+y<1990)return;const s=C.ed[y];R.push({k,y:+y,t:(C.short||C.name)+' '+(C.yr?C.yr(+y):y),s:String(s.s||''),f:String(s.f||''),lab:(C.lab&&C.lab.s)||'الهداف'})})});return R}
async function lnFiles(){const BU=LNB.UNDER||[],BM=LNB.MATES||[];const P={};const get=(n)=>{const k=lnNrm(n);if(!k||k.split(' ').length<1)return null;return P[k]=P[k]||{n,k,sc:0,cl:{},mt:0}};
  BM.forEach(q=>{if(!q||q.k!=='l'||!q.L)return;const T=lnTok(q.q);if(T.length<2)return;const [p,c]=T;const o=get(p);if(!o)return;o.sc+=o.mt<4?3:0;o.mt++;const x=o.cl[c]=o.cl[c]||{co:[],tm:[]};q.L.map(lnRaw).forEach(n=>{if(!x.tm.includes(n))x.tm.push(n)});
    q.L.slice(0,45).map(lnRaw).forEach(n=>{const m=get(n);if(!m)return;m.sc+=0.3;const z=m.cl[c]=m.cl[c]||{co:[],tm:[]};if(!z.tm.includes(p)&&z.tm.length<12)z.tm.push(p)})});
  BU.forEach(q=>{if(!q||q.k!=='l'||!q.L)return;const T=lnTok(q.q);if(T.length<2)return;const [co,c]=T;if(!/[A-Za-zÀ-ɏ\u0600-\u06FF]{3}/.test(co))return;const per=(String(q.q).match(/\((\d{4}[–-]\d{4})\)/)||[])[1]||'';q.L.slice(0,60).map(lnRaw).forEach(n=>{const m=get(n);if(!m)return;m.sc+=0.5;const z=m.cl[c]=m.cl[c]||{co:[],tm:[]};if(!z.co.some(v=>v[0]===co))z.co.push([co,per])})});
  let FC={},CL={};try{FC=(await lnKv('favCar'))||{}}catch(e){}try{CL=(await lnKv('carLive'))||{}}catch(e){}
  const car={};Object.values(CL).forEach(e=>{if(e&&e.name&&e.st)car[lnNrm(e.name)]=e});Object.values(FC).forEach(e=>{if(e&&e.kind!=='coach'&&e.name&&e.st){const k=lnNrm(e.name);car[k]=Object.assign({},car[k]||{},{st:e.st,ph:e.ph||(car[k]||{}).ph,fav:1});const o=get(e.name);if(o)o.sc+=6}});
  PF_SHOW.forEach(k=>{if(P[k])P[k].sc+=8;else if(car[k]){const o=get(car[k].name||k);if(o)o.sc+=8}});
  const W=lnWin();const M=lnMent();
  const out=[];Object.values(P).forEach(o=>{const cr=car[o.k];const st=cr?(cr.st||[]).filter(s=>s.n&&!s.end):[];const clubs=Object.keys(o.cl);
    if(st.length<2&&!(o.mt&&clubs.length))return;
    if(st.length&&!st.some(s=>(s.y||0)>=1998)&&!PF_SHOW.includes(o.k))return;
    o.st=st;o.ph=cr&&cr.ph||'';const an=lnAr1(o.n);o.an=an;
    /* البطولات: نسخ فاز فيها ناديه والموسم ضمن فترته بالنادي (انتقال الشتوي مش محسوب عشان الدقة) */
    const raw=cr?(cr.st||[]):[];const tr=[];for(let i=0;i<raw.length;i++){const s=raw[i];if(!s.y||!s.n||s.end)continue;const nx=raw.slice(i+1).find(z=>z.y);const y1=nx?nx.y:(raw[i+1]?s.y+1:9999);const w=W[arN(lnCl(s.n))]||[];w.forEach(e=>{/* بداية الموسم: السوبر الأوروبي آب ومونديال الأندية كانون الأول = نفس سنة النسخة */const S=e.k==='USC'?e.y:e.k==='KLUB'?(e.y===2000?1999:e.y>=2025?e.y-1:e.y):e.y-1;if(S>=s.y&&S<y1&&e.y<=2026)tr.push(e)})}
    o.tr=tr.sort((a,b)=>a.y-b.y);
    o.mn=an!==o.n?M.filter(e=>e.s.includes(an)).map(e=>e.lab+' '+e.t):[];o.sc+=Math.min(6,o.mn.length*2)+(st.length?1:0)+Math.min(3,tr.length*.3);
    out.push(o)});
  out.sort((a,b)=>b.sc-a.sc);return out.slice(0,50).map((o,i)=>lnFileUnit(o,i)).filter(u=>u.now.length>=3)}
function lnFileUnit(o,ix){const nm=o.an;const L=[];const st=o.st;const cl=s=>lnCl(s.n)+(s.loan?' (إعارة)':'')+(s.y?' '+s.y:'');
  if(st.length>=2){L.push({i:'car',p:'📁 '+nm+': مسيرته بالترتيب؟',a:st.map(cl).join(' ← '),core:1});if(st.length>=3)L.push({i:'c1',p:'📁 '+nm+': أول نادي بمسيرته؟',a:cl(st[0])});
    const ls=st[st.length-1];L.push({i:'cl',p:'📁 '+nm+': آخر نادي بمسيرته المحفوظة؟',a:cl(ls)})}
  const CK=Object.keys(o.cl).sort((a,b)=>(o.cl[b].co.length+o.cl[b].tm.length)-(o.cl[a].co.length+o.cl[a].tm.length)).slice(0,4);
  CK.forEach(c=>{const x=o.cl[c];if(x.co.length)L.push({i:'co'+lnHash(c),p:'👔 '+nm+': مين دربه '+lnB(lnCl(c))+'؟',a:x.co.slice(0,5).map(v=>lnAr1(v[0])+(v[1]?' ('+v[1]+')':'')).join('، '),core:1});
    if(x.tm.length>=3)L.push({i:'tm'+lnHash(c),p:'🤝 '+nm+': اذكر 5 لعبوا معه '+lnB(lnCl(c)),a:x.tm.slice(0,10).map(lnAr1).join('، ')})});
  if(o.tr.length){const by={};o.tr.forEach(e=>{const c=e.t.split(' ').slice(0,-1).join(' ');(by[c]=by[c]||[]).push(e.t.split(' ').pop())});L.push({i:'tr',p:'🏆 '+nm+': شو البطولات اللي فاز فيها ناديه وهو فيه؟',a:Object.keys(by).map(c=>c+' ('+by[c].join('، ')+')').join(' · '),core:1})}
  if(o.mn.length)L.push({i:'mn',p:'⭐ '+nm+': وين انذكر بالمكتبة كهداف؟',a:o.mn.slice(0,4).join(' · ')});
  return {id:'P:'+o.k,k:'pf',name:'📁 ملف',lab:nm,now:L.map(x=>Object.assign(x,{k:'pf',y:o.k,t:nm})),pf:o,o:ix}}
/* ترتيب التشكيلة: الحارس، وبعدين كل خط من اليمين للشمال (الظهير اليمين أول) */
function lnXI(st){st=(st||[]).slice();if(st.length<7)return st;const ix=new Map(st.map((p,i)=>[p,i]));
  const R=p=>{const x=String(p.pos||'').toLowerCase();if(!x)return null;if(/goal|keeper|torw/.test(x))return 0;const s=/right|rechts/.test(x)?0:/left|links/.test(x)?2:1;if(/back|sweeper|libero|^defen/.test(x)&&!/mid/.test(x))return 100+s;if(/mid/.test(x))return 200+s*10+(/defensive/.test(x)?0:/attacking/.test(x)?2:1);if(/wing|forw|strik|attack/.test(x))return 300+s;return null};
  if(st.every(p=>R(p)!=null))return st.sort((a,b)=>R(a)-R(b)||ix.get(a)-ix.get(b));
  if(st.every(p=>p.xy&&p.xy.length>=2)){const S=st.slice().sort((a,b)=>b.xy[1]-a.xy[1]);const rows=[];S.forEach(p=>{const r=rows[rows.length-1];if(r&&r.y-p.xy[1]<=7){r.a.push(p);r.y=p.xy[1]}else rows.push({a:[p],y:p.xy[1]})});return [].concat(...rows.map(r=>r.a.sort((a,b)=>b.xy[0]-a.xy[0])))}
  return st}
/* 🎬 زوايا البرنامج من المباريات اللي إنت جامعها: النهائي، نص النهائي، ربع النهائي، المدربين، الطرد، الترجيح، تشكيلة البطل */
function lnVDb(){return new Promise(res=>{let r;try{r=indexedDB.open('tm-viewer')}catch(e){res(null);return}r.onupgradeneeded=()=>{try{r.transaction.abort()}catch(e){}};r.onsuccess=()=>res(r.result);r.onerror=e=>{try{e.preventDefault()}catch(x){}res(null)}})}
async function lnVAll(store){const d=await lnVDb();if(!d)return [];try{if(!d.objectStoreNames.contains(store))return [];return await new Promise(res=>{const q=d.transaction(store).objectStore(store).getAll();q.onsuccess=()=>res(q.result||[]);q.onerror=()=>res([])})}finally{d.close()}}
async function lnVGet(key){const d=await lnVDb();if(!d)return null;try{if(!d.objectStoreNames.contains('tours'))return null;return await new Promise(res=>{const q=d.transaction('tours').objectStore('tours').get(key);q.onsuccess=()=>res(q.result||null);q.onerror=()=>res(null)})}finally{d.close()}}
let LNIDX=null;async function lnIdx(){if(LNIDX)return LNIDX;const M={};(await lnVAll('idx')).forEach(r=>{try{const d=r.data||{};const s=window.__TMEDST&&window.__TMEDST(d.meta,d.matches||[]);if(s&&s.comp&&s.year){const k=s.comp+'|'+s.year;(M[k]=M[k]||[]).push(r.key)}}catch(e){}});return LNIDX=M}
const lnB=x=>/^[\u0600-\u06FF]/.test(x)?'ب'+x:'بـ'+x;const lnCl=n=>{let a='';try{a=(window.__CLUBAR&&window.__CLUBAR(n))||''}catch(e){}return a&&lnHasAr(a)?a:(lnArQ(n)||n)};const lnPl=n=>lnAr1(n);
/* الاسم المختصر زي ما بيقولوه (طلب المستخدم 16/12): «دورادو» بدل «بابلو دورادو» */
const LN_PART=/^(de|da|di|do|dos|das|del|della|van|von|der|den|le|la|el|al|ben|bin|mac|mc|du|ter|ten|st\.?|san|santa)$/i,LN_SUF=/^(j[uú]nior|jr\.?|neto|filho|sobrinho)$/i;
const LN_KEEP=/^(Carlos Alberto|Roberto Carlos|Gabriel Jesus|Thiago Silva|Thiago Motta|Douglas Costa|Lu[ií]s Fabiano|J[uú]lio C[eé]sar|Paulo Sousa|Rui Costa|Jo[aã]o Pinto|Luis Enrique|Jos[eé] Mar[ií]a|Juan Carlos|Juan Pablo|Ra[uú]l Gonz[aá]lez|Vin[ií]cius J[uú]nior|Ronaldo Naz[aá]rio|Cristiano Ronaldo|Gerd M[uü]ller|Thomas M[uü]ller)$/i;
function lnShort(n){n=String(n||'').trim();if(!n)return n;let full=lnArQ(n)||n;if(/^(Cristiano Ronaldo)$/i.test(n))return lnHasAr(full)?'رونالدو':'Ronaldo';if(LN_KEEP.test(n))return full;
  const e=n.split(/\s+/);if(e.length<2)return full;let k=1;if(LN_SUF.test(e[e.length-1])){if(e.length<3)return full;k=2}while(k<e.length-1&&LN_PART.test(e[e.length-1-k]))k++;if(k>=e.length)return full;
  const a=full.split(/\s+/);if(!/[\u0600-\u06FF]/.test(full))return e.slice(e.length-k).join(' ');if(a.length===e.length)return a.slice(a.length-k).join(' ');if(a.length>k)return a.slice(a.length-k).join(' ');return full}
const lnCo=c=>c?(typeof c==='string'?c:c.name||''):'';
function lnAng(rec,k){const ms=((rec&&rec.data&&rec.data.matches)||[]).filter(m=>m&&m.home&&m.away);const rk=m=>{try{return window.__TMRK?window.__TMRK(m).o||0:0}catch(e){return 0}};
  const ft=m=>{const f=m.score&&m.score.ft;return Array.isArray(f)&&f.length===2&&f.every(x=>x!=null)?f:null};
  const line=m=>{const f=ft(m);const p=m.score&&m.score.pen;return lnCl(m.home.name)+' '+(f?f[0]+'–'+f[1]:'×')+' '+lnCl(m.away.name)+(p?' (ترجيح '+p[0]+'–'+p[1]+')':'')};
  const gl=m=>(m.goals||[]).filter(g=>g&&g.p&&g.p.name).map(g=>lnShort(g.p.name)+(g.m?' '+g.m+"'":'')+(g.pen?' (جزاء)':'')+(g.og?' (عكسي)':''));
  const glT=m=>{const G=(m.goals||[]).filter(g=>g&&g.p&&g.p.name);if(!G.length)return '';const sd=g=>/^a/.test(String(g.side||''))?'a':/^h/.test(String(g.side||''))?'h':'';if(G.some(g=>!sd(g)))return gl(m).join('، ');
    return [['h',m.home.name],['a',m.away.name]].map(([k,t])=>{const L=G.filter(g=>sd(g)===k).sort((x,y)=>(parseInt(x.m)||0)-(parseInt(y.m)||0)).map(g=>lnShort(g.p.name)+(g.m?' '+g.m+"'":'')+(g.pen?' (جزاء)':'')+(g.og?' (عكسي)':''));return L.length?lnCl(t)+': '+L.join('، '):''}).filter(Boolean).join(' — ')};
  const rd=m=>(m.cards||[]).filter(c=>c&&c.p&&c.p.name&&(c.type==='R'||c.type==='2Y')).map(c=>lnShort(c.p.name)+' ('+lnCl(c.side==='a'?m.away.name:m.home.name)+')');
  const co=(m,sd)=>lnCo(m.lineups&&m.lineups[sd]&&m.lineups[sd].coach);
  const A={};const F=ms.filter(m=>rk(m)===9),SF=ms.filter(m=>rk(m)===8),QF=ms.filter(m=>rk(m)===7);
  if(F.length){const m=F[F.length-1];const f=ft(m),p=m.score&&m.score.pen;let w=null;if(F.length===1&&f){if(f[0]!==f[1])w=f[0]>f[1]?'home':'away';else if(p&&p[0]!==p[1])w=p[0]>p[1]?'home':'away'}
    const sh=Array.isArray(m.shootout)?m.shootout:[];
    A.fin={lines:F.map(line),sc:F.map(glT).filter(Boolean),red:F.flatMap(rd),co:[['home',m.home.name],['away',m.away.name]].map(([sd,t])=>({t:lnCl(t),c:lnPl(co(m,sd)),w:w===sd})).filter(x=>x.c),st:m.stadium&&m.stadium.name||'',pso:sh.filter(x=>!x.ok&&x.p&&x.p.name).map(x=>lnShort(x.p.name)),
      xi:w&&m.lineups&&m.lineups[w]&&lnXI(m.lineups[w].starters||[]).map(x=>lnShort(x.name)),wt:w?lnCl(m[w].name):''}}
  if(SF.length){const T=new Map();SF.forEach(m=>['home','away'].forEach(sd=>{const t=lnCl(m[sd].name);if(!T.has(t)||!T.get(t))T.set(t,lnPl(co(m,sd)))}));A.sf={lines:SF.map(line),sc:(()=>{const G=new Map();SF.forEach(m=>(m.goals||[]).filter(g=>g&&g.p&&g.p.name).forEach(g=>{const sd=/^a/.test(String(g.side||''))?'away':/^h/.test(String(g.side||''))?'home':null;if(!sd)return;const t=lnCl(m[sd].name);if(!G.has(t))G.set(t,new Set());G.get(t).add(lnShort(g.p.name)+(g.og?' (عكسي)':''))}));const o=[...G.entries()].map(([t,v])=>t+': '+[...v].join('، '));return o.length?[o.join(' — ')]:[...new Set(SF.flatMap(gl).map(x=>x.replace(/ \d+'.*$/,'')))]})(),teams:[...T.keys()],co:[...T.entries()].filter(x=>x[1]).map(([t,c])=>c+' ('+t+')'),red:SF.flatMap(rd)}}
  if(QF.length)A.qf={lines:QF.map(line)};
  /* 🎬 الافتتاح: أول يوم بالبطولة لازم فيه مباراة وحدة بس (غير هيك ما بنعرف مين الأولى) */
  if(ms.length>=8&&(EDNTX.has(k)||k==='KLUB')){const dy=m=>{const r=String(m.date||'').match(/(\d{4})-(\d{2})-(\d{2})/);return r?Date.UTC(+r[1],r[2]-1,+r[3]):null};const D=ms.map(dy).filter(x=>x!=null);if(D.length>=ms.length*.8){const d0=Math.min(...D);const O=ms.filter(m=>dy(m)===d0);
    if(O.length===1){const m=O[0];const g=(m.goals||[]).filter(g=>g&&g.p&&g.p.name&&g.m!=null).sort((a,b)=>(parseInt(a.m)||0)-(parseInt(b.m)||0));A.op={line:line(m),st:m.stadium&&m.stadium.name||'',sc:gl(m),fg:g.length?lnShort(g[0].p.name)+' ('+lnCl(g[0].side==='a'?m.away.name:m.home.name)+(g[0].og?'، عكسي':'')+') '+g[0].m+"'":''}}}}
  return Object.keys(A).length?A:null}
async function lnAngles(u){if(u.A!==undefined)return u.A;u.A={};try{const I=await lnIdx();for(const y of u.ys){const ks=I[u.k+'|'+y];if(!ks)continue;let best=null;for(const key of ks){const r=await lnVGet(key);const a=lnAng(r,u.k);if(a&&(!best||Object.keys(a).length>Object.keys(best).length))best=a}if(best)u.A[y]=best}}catch(e){}return u.A}
function lnAngItems(u,y){const A=u.A&&u.A[y];if(!A)return [];const sh=u.C.short||u.C.name;const yl=u.C.yr?u.C.yr(+y):String(y);return lnAngQ(A,sh+' '+yl).map(x=>Object.assign(x,{y:String(y),k:u.k}))}
function lnAngQ(A,t){const L=[];
  if(A.fin){const F=A.fin;if(F.sc.length)L.push({i:'a:fs',p:'🎬 '+t+': مين سجّل بالنهائي؟',a:F.sc.join(' | '),core:1});const lo=F.co.find(x=>!x.w);if(lo&&F.co.some(x=>x.w))L.push({i:'a:fl',p:'🎬 '+t+': مين درّب '+lo.t+' (الخاسر بالنهائي)؟',a:lo.c});if(F.red.length)L.push({i:'a:fr',p:'🎬 '+t+': مين انطرد بالنهائي؟',a:F.red.join('، ')});if(F.pso.length)L.push({i:'a:fp',p:'🎬 '+t+': مين ضيّع ركلة ترجيح بالنهائي؟',a:F.pso.join('، ')});if(F.xi&&F.xi.length>=11)L.push({i:'a:xi',p:'🎬 '+t+': اذكر تشكيلة '+F.wt+' الأساسية بالنهائي',a:F.xi.join('، ')})}
  if(A.op){const O=A.op;L.push({i:'a:op',p:'🎬 '+t+': مين لعب مباراة الافتتاح وكم النتيجة؟',a:O.line+(O.st?' — '+lnCl(O.st):''),core:1});if(O.fg)L.push({i:'a:og',p:'🎬 '+t+': مين سجّل أول هدف بالبطولة؟',a:O.fg})}
  if(A.sf){const S=A.sf;if(S.teams.length>=3)L.push({i:'a:st',p:'🎬 '+t+': مين الفرق اللي وصلت نص النهائي؟',a:S.teams.join('، '),core:1});if(S.sc.length)L.push({i:'a:ss',p:'🎬 '+t+': مين سجّل بنص النهائي؟',a:S.sc.join('، ')});if(S.co.length>=3)L.push({i:'a:sc',p:'🎬 '+t+': مين المدربين اللي وصلوا نص النهائي؟',a:S.co.join('، ')});if(S.red.length)L.push({i:'a:sr',p:'🎬 '+t+': مين انطرد بنص النهائي؟',a:S.red.join('، ')})}
  return L.map(x=>Object.assign(x,{t}))}
/* للقصة نفسها: أسئلة الزوايا بتنضاف تحت «🎯 اختبر حالك» بدون تكرار اللي موجود */
const LNDUP={'a:fs':/سجّل.*النهائي|سجل.*النهائي|أهداف النهائي/,'a:fl':/درّب.*خاسر|مدرب.*الخاسر|مدرب الوصيف/,'a:st':/نص النهائي.*(مين|وصل)|وصلت نص النهائي/,'a:ss':/سجّل.*نص النهائي/,'a:sc':/مدربين.*نص النهائي/,'a:fr':/انطرد.*النهائي/,'a:fp':/ترجيح.*النهائي|ضيّع.*ترجيح/,'a:sr':/انطرد.*نص النهائي/,'a:xi':/تشكيلة/,'a:op':/افتتاح/,'a:og':/أول هدف/};
function lnStoryQA(d,s){try{const A=lnAng({data:d},s.comp||s.k);if(!A)return [];const t=(s.compName||'')+' '+(s.yl||s.year);const Q=(s.qa||[]).map(x=>x[0]).join(' | ');return lnAngQ(A,t).filter(x=>!(LNDUP[x.i]&&LNDUP[x.i].test(Q))).map(x=>[x.p,x.a])}catch(e){return []}}
/* المواعيد */
function lnGrade(rec,pct,miss){const now=Date.now();rec=Object.assign({lv:0,hist:[],miss:{}},rec||{});rec.hist=(rec.hist||[]).concat([[now,pct]]).slice(-12);
  const M=Object.assign({},rec.miss||{});Object.keys(M).forEach(i=>{if(!miss.includes(i))M[i]=Math.max(0,M[i]-1);if(!M[i])delete M[i]});miss.forEach(i=>M[i]=(M[i]||0)+1);rec.miss=M;
  if(pct>=80)rec.lv=Math.min(LN_IV.length,(rec.lv||0)+1);else if(pct<50)rec.lv=0;else rec.lv=Math.max(0,(rec.lv||0)-1)+0;
  const d=pct>=80?LN_IV[rec.lv-1]:1;const t=new Date(now+d*DAY);t.setHours(4,0,0,0);rec.due=+t;rec.at=now;return rec}
const lnState=rec=>!rec||!rec.hist||!rec.hist.length?'new':rec.due<=Date.now()?'due':rec.lv>=3?'solid':'learn';
const LN_IC={new:'⚪',due:'🔴',learn:'🟡',solid:'🟢'};
const sod=t=>{const d=new Date(t);d.setHours(0,0,0,0);return +d};const fmtD=t=>{const d=Math.round((sod(t)-sod(Date.now()))/DAY);return d<=0?'اليوم':d===1?'بكرا':'بعد '+d+' يوم'};

/* 🎯 تدريب حر (طلب المستخدم 20/12): ناديين، مدرب، أو زميل لاعب — إنت بتختار أو أنا بسألك. الأساس المسيرات المحفوظة (carLive + favCar)
   وفرق الشباب والرديف ما بتنحسب: لازم يكون لعب للفريق الأول. المدرب: فتراته من سجل مدربين الأندية/محطاته، واللاعب لازم كان بالنادي معه 4 شهور أو أكثر. */
const FR_Y=/\b(u\s?-?\d{2}|under[ -]?\d{2}|sub[ -]?\d{2}|youth|jugend|juvenil|primavera|academy|reserves?|next gen|amateure|promesas|giovanili|yth|ii|iii)\b|^jong |\s(b|c|castilla|mestalla|atl[eè]tic)$|أكاديمية|شباب|ناشئين|رديف|تحت ?\d/i;
const frNz=x=>String(x||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[^a-z0-9\u0600-\u06FF ]+/g,' ').replace(/\s+/g,' ').trim();
const frNow=()=>{const d=new Date();return d.getFullYear()+d.getMonth()/12};
const frT=(y,d)=>{const m=String(d||'').match(/^(\d{4})-(\d{2})/);if(m)return +m[1]+(+m[2]-1)/12;return y?+y+.55:null};
function frDate(x){x=String(x||'');let m=x.match(/(\d{1,2})[./](\d{1,2})[./](\d{4})/);if(m)return +m[3]+(+m[2]-1)/12;const t=Date.parse(x);if(!isNaN(t)){const d=new Date(t);return d.getFullYear()+d.getMonth()/12}m=x.match(/(19|20)\d{2}/);return m?+m[0]+.5:null}
let FRX=null;
async function lnFreeIdx(){if(FRX)return FRX;const P={},CN={},AL={};const NOW=frNow();
  const ck=(n,id)=>{const k=id?'i'+id:'n'+frNz(n);const c=CN[k]=CN[k]||{n,c:0,ns:{}};c.ns[n]=(c.ns[n]||0)+1;return k};
  let CL={},FC={};try{CL=(await lnKv('carLive'))||{}}catch(e){}
  Object.keys(CL).forEach(id=>{const e=CL[id];const S=e&&e.st;if(!e||!e.name||!S||!S.length)return;const iv=[];
    for(let i=0;i<S.length;i++){const s=S[i];if(!s||s.end||!s.n)continue;const nx=S.slice(i+1).find(z=>z&&z.y);let t1=nx?frT(nx.y,nx.d):NOW;let t0=frT(s.y,s.d);if(t0==null)t0=t1-1.5;if(t1==null||t1<t0)t1=t0+.5;if(FR_Y.test(s.n))continue;iv.push([ck(s.n,s.id),t0,Math.min(t1,NOW)])}
    if(iv.length){P['p'+id]={id:String(id),n:e.name,ph:e.ph||'',iv}}});
  CL=null;try{FC=(await lnKv('favCar'))||{}}catch(e){}
  Object.values(FC).forEach(e=>{if(!e||e.kind==='coach'||!e.name||!e.st)return;const iv=[];e.st.forEach(s=>{if(!s||s.end||!s.n||FR_Y.test(s.n))return;const ys=String(s.yr||'').match(/\d{4}/g)||[];const now=/هسا/.test(s.yr||'')||s.now;if(!ys.length)return;let t0,t1;if(/^\s*[–-]/.test(s.yr)){t1=+ys[0]+.55;t0=t1-2}else{t0=+ys[0]+.55;t1=now?NOW:ys[1]?+ys[1]+.55:t0+1}iv.push([ck(s.n,s.id),t0,t1])});
    const k='p'+String(e.id||frNz(e.name));if(iv.length&&!P[k])P[k]={id:String(e.id||''),n:e.name,ph:e.ph||'',iv,fav:1};else if(P[k])P[k].fav=1});
  Object.values(P).forEach(o=>{new Set(o.iv.map(v=>v[0])).forEach(k=>CN[k].c++)});
  Object.keys(CN).forEach(k=>{const c=CN[k];c.n=Object.keys(c.ns).sort((a,b)=>c.ns[b]-c.ns[a])[0];const a=lnCl(c.n);c.a=lnHasAr(a)?a:'';[c.n,...Object.keys(c.ns)].forEach(n=>{const z=frNz(n);if(!AL[z]||CN[AL[z]].c<c.c)AL[z]=k});if(c.a){const z='a'+frNz(c.a);if(!AL[z]||CN[AL[z]].c<c.c)AL[z]=k}});
  /* المدربين: سجل مدربين الأندية + المحفوظين + محطاتهم المخزّنة + قوائم «دربهم» */
  const CO={};const cput=(name,club,cid,t0,t1,src)=>{if(!name||t0==null)return;const z=frNz(name);const o=CO[z]=CO[z]||{n:name,s:[]};o.s.push({club,cid,t0,t1:t1==null?t0+1:t1,src})};
  try{const ch=(await lnKv('coachHist'))||{};Object.keys(ch).forEach(club=>{(ch[club].L||[]).forEach((x,i)=>{if(!x||!x.name)return;const t0=frDate(x.from);let t1=x.to&&!/expected/i.test(x.to)?frDate(x.to):(i===0?NOW:null);cput(x.name,club,'',t0,t1,'h')})})}catch(e){}
  try{Object.values(FC).forEach(e=>{if(!e||e.kind!=='coach'||!e.name||!e.st)return;e.st.forEach(s=>{if(!s||s.end||!s.n)return;const ys=String(s.yr||'').match(/\d{4}/g)||[];if(!ys.length)return;const t0=+ys[0]+.5;cput(e.name,s.n,s.id||'',t0,/هسا/.test(s.yr||'')?NOW:ys[1]?+ys[1]+.5:t0+1,'f')})})}catch(e){}
  FC=null;
  try{const CI=JSON.parse(localStorage.getItem('tmCoachId1')||'{}')||{},CS=JSON.parse(localStorage.getItem('tmCoachSt1')||'{}')||{};Object.keys(CI).forEach(nm=>{const c=CS[String(CI[nm])];if(c&&c.st)c.st.forEach(x=>cput(nm,x.club,x.cid||'',+x.s0+.55,Math.min(NOW,+x.s1+1.45),'s'))})}catch(e){}
  (LNB.UNDER||[]).forEach(q=>{if(!q||q.k!=='l')return;const T=lnTok(q.q);if(T.length<2)return;const m=String(q.q).match(/\((\d{4})[–-](\d{4})\)/)||String(q.q).match(/\((\d{4})\)/);if(!m)return;const y0=+m[1],y1=+(m[2]||m[1]);cput(T[0],T[1],'',y0-.45,y1+.45,'u')});
  return FRX={P,CN,AL,CO}}
function frClubKey(X,club,cid){if(cid&&X.CN['i'+cid])return 'i'+cid;const z=frNz(club);if(X.AL[z])return X.AL[z];const a=lnCl(club);if(lnHasAr(a)&&X.AL['a'+frNz(a)])return X.AL['a'+frNz(a)];const z2=z.replace(/\b(fc|cf|afc|sc|ac|ssc|as|club|calcio|the|cd|rc|sl|sv|vfb|vfl|fk|sk)\b/g,'').replace(/\s+/g,' ').trim();return X.AL[z2]||null}
const frYr=(a,b)=>{const N=frNow();const y0=Math.floor(a),y1=Math.floor(b);return b>=N-.05?y0+'–هسا':y0===y1?String(y0):y0+'–'+y1};
/* بيرجّع {q, rows:[{p, sub, t}]} */
function frClubs(X,ka,kb){const out=[];Object.values(X.P).forEach(p=>{const A=p.iv.filter(v=>v[0]===ka),B=p.iv.filter(v=>v[0]===kb);if(!A.length||!B.length)return;const f=V=>frYr(Math.min(...V.map(v=>v[1])),Math.max(...V.map(v=>v[2])));out.push({p,t:Math.max(...A.concat(B).map(v=>v[2])),sub:lnCl(X.CN[ka].n)+' '+f(A)+' · '+lnCl(X.CN[kb].n)+' '+f(B)})});
  out.sort((a,b)=>b.t-a.t);return {q:'اذكر لاعبين لعبوا لـ'+lnCl(X.CN[ka].n)+' و'+lnCl(X.CN[kb].n),rows:out,ty:'c2'}}
function frCoach(X,z){const C=X.CO[z];if(!C)return null;/* المصادر الدقيقة أول؛ قوائم «دربهم» بس للنادي اللي ما إله فترة دقيقة */
  const S=[];const have=new Set();C.s.filter(x=>x.src!=='u').forEach(x=>{const k=frClubKey(X,x.club,x.cid);if(!k)return;have.add(k);S.push([k,x.t0,x.t1])});C.s.filter(x=>x.src==='u').forEach(x=>{const k=frClubKey(X,x.club,x.cid);if(k&&!have.has(k))S.push([k,x.t0,x.t1])});
  const out=[];const seen=new Set();Object.values(X.P).forEach(p=>{let best=null;p.iv.forEach(v=>S.forEach(s=>{if(v[0]!==s[0])return;const o=Math.min(v[2],s[2])-Math.max(v[1],s[1]);if(o>=.33&&(!best||o>best.o))best={o,k:s[0],a:Math.max(v[1],s[1]),b:Math.min(v[2],s[2])}}));if(best&&!seen.has(p.id+p.n)){seen.add(p.id+p.n);out.push({p,t:best.b,sub:lnCl(X.CN[best.k].n)+' '+frYr(best.a,best.b)})}});
  out.sort((a,b)=>b.t-a.t);return {q:'اذكر لاعبين دربهم '+lnAr1(C.n),rows:out,ty:'co',S}}
function frMates(X,pk){const me=X.P[pk];if(!me)return null;const out=[];Object.values(X.P).forEach(p=>{if(p===me||(p.id&&p.id===me.id))return;let best=null;p.iv.forEach(v=>me.iv.forEach(m=>{if(v[0]!==m[0])return;const o=Math.min(v[2],m[2])-Math.max(v[1],m[1]);if(o>=.4&&(!best||o>best.o))best={o,k:m[0],a:Math.max(v[1],m[1]),b:Math.min(v[2],m[2])}}));if(best)out.push({p,t:best.b,sub:lnCl(X.CN[best.k].n)+' '+frYr(best.a,best.b)})});
  out.sort((a,b)=>b.t-a.t);return {q:'اذكر لاعبين لعبوا مع '+lnAr1(me.n),rows:out,ty:'mt'}}
function lnOpen(onBack,start){let host=document.getElementById('tm-learn');if(host)host.remove();host=document.createElement('div');host.id='tm-learn';host.style.cssText='position:fixed;inset:0;z-index:2147483647';document.documentElement.appendChild(host);const R=host.attachShadow({mode:'open'});
  const E=(t,a,...k)=>{const e=document.createElement(t);if(a)for(const x in a){if(x==='class')e.className=a[x];else if(x.startsWith('on'))e[x]=a[x];else if(a[x]!=null)e.setAttribute(x,a[x])}k.flat(9).forEach(c=>{if(c==null||c===false)return;e.append(c.nodeType?c:String(c))});return e};
  const st=E('style');st.textContent=':host{all:initial}*{box-sizing:border-box}.w{position:absolute;inset:0;overflow:auto;-webkit-overflow-scrolling:touch;background:#f4f6f5;color:#16221c;font:17px/1.7 -apple-system,system-ui,"Segoe UI",Tahoma,sans-serif;direction:rtl}.top{position:sticky;top:0;z-index:5;background:#1f6b46;color:#fff;padding:10px 12px;display:flex;gap:8px;align-items:center;flex-wrap:wrap}.top h1{font-size:19px;margin:0;flex:1;min-width:160px}button{font:inherit;font-size:16px;border:1px solid #c9d6ce;background:#fff;color:#16221c;border-radius:10px;padding:8px 14px;cursor:pointer;touch-action:manipulation}button.p{background:#1f6b46;color:#fff;border-color:#1f6b46}button.g{background:#e3f4ea;border-color:#7cc49a}button.r{background:#fde8e8;border-color:#e59a9a}.top button{border-color:rgba(255,255,255,.5);background:rgba(255,255,255,.12);color:#fff}.in{padding:12px;max-width:none}.card{background:#fff;border:1px solid #dde5e0;border-radius:14px;padding:12px 14px;margin:0 0 12px}.mut{color:#5b6b62;font-size:15px}.chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}.chip{font-size:14px;padding:4px 9px;border-radius:999px;border:1px solid #cfd9d3;background:#fafcfb;cursor:pointer}.chip.due{border-color:#e08a8a;background:#fff3f3}.chip.solid{border-color:#7cc49a;background:#eef9f2}.chip.learn{border-color:#e6c36b;background:#fffaf0}.ed{border-top:1px dashed #dde5e0;padding:10px 0}.ed:first-of-type{border-top:0}.ed h3{margin:0 0 4px;font-size:19px}.hk{font-weight:600;color:#1f6b46}.f b{color:#5b6b62;font-weight:500}.ev{font-size:15px;color:#33443a}.big{font-size:22px;font-weight:700;line-height:1.5;margin:8px 0}.ans{font-size:20px;background:#eef9f2;border-radius:10px;padding:10px 12px;margin:10px 0}.bar{height:8px;background:#e5ebe7;border-radius:9px;overflow:hidden;margin:6px 0}.bar i{display:block;height:100%;background:#1f6b46}.row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}.kb{font-size:13px;color:#7a8a81}.steps li{margin:3px 0}.map{width:100%;border-collapse:separate;border-spacing:4px;font-size:14px;margin-top:6px}.map th{text-align:right;font-weight:600;white-space:nowrap}.mc{text-align:center;border-radius:8px;padding:6px 2px;cursor:pointer;white-space:nowrap}.mc.grn{background:#dff3e6}.mc.yel{background:#fff4d6}.mc.red{background:#fde3e3}.mc.gry{background:#f0f2f1}.mc.na{color:#bbb;cursor:default}.pat{background:#f1f7ff;border-radius:10px;padding:8px 10px;font-size:15px;margin:6px 0}';
  const body=E('div',{class:'in'});const close=()=>{document.removeEventListener('keydown',onKey,true);host.remove();if(onBack)onBack()};
  const titleEl=E('h1',null,'🧠 مسار الحفظ');
  R.append(st,E('div',{class:'w'},E('div',{class:'top'},titleEl,E('button',{onclick:()=>home()},'🏠 المسار'),E('button',{onclick:close},'رجوع ✕')),body));
  let L={u:{},days:{}};let keyH=null;const onKey=e=>{if(keyH&&!e.metaKey&&!e.ctrlKey&&!e.altKey){if(keyH(e)){e.preventDefault();e.stopPropagation()}}};document.addEventListener('keydown',onKey,true);
  const save=async()=>{await lnKv('learn',L)};const today=()=>new Date().toISOString().slice(0,10);
  const scroll=()=>{const w=R.querySelector('.w');if(w)w.scrollTop=0};
  let ALL=[];let NOWU=null;let showAll=false;let LISTS=[];let POS={};let FILES=[];
  async function load(){L=(await lnKv('learn'))||{};L.u=L.u||{};L.days=L.days||{};ALL=lnUnits();NOWU=await lnNowUnit();try{LISTS=await lnLists();POS=(await lnKv('posn'))||{}}catch(e){LISTS=[]}try{FILES=await lnFiles()}catch(e){FILES=[]}}
  const units=()=>(NOWU||[]).concat(ALL);
  function pinfo(){const P=L.plan||{};const st=P.start?new Date(P.start+'T00:00:00'):new Date();const ex=P.exam?new Date(P.exam+'T00:00:00'):new Date(Date.now()+30*DAY);const d0=new Date(today()+'T00:00:00');const day=Math.max(0,Math.round((d0-st)/DAY));const left=Math.round((ex-d0)/DAY);const tot=Math.max(7,Math.round((ex-st)/DAY));/* المكثّف (ساعتين باليوم): أول 3 أسابيع بتخلص بـ62% من المدة، والباقي ضعف وسرعة */const per=P.int?tot*.62/3:tot/4;const w=Math.min(3,Math.floor(day/Math.max(1,per)));return {day,left,w,W:LN_W[w],last:left<=2,exam:P.exam||'',int:!!P.int}}
  function plan(){const U=units().concat(LISTS,FILES);const due=U.filter(u=>lnState(L.u[u.id])==='due').sort((a,b)=>L.u[a.id].due-L.u[b.id].due);const pi=pinfo();const ks=pi.W.ks;
    const T=ALL.filter(u=>lnState(L.u[u.id])==='new');const nw=(ks?T.find(u=>ks.includes(u.k)&&u.end>=2000):null)||T.find(u=>u.end>=2000)||T[0]||null;
    const nn=(NOWU||[]).find(u=>lnState(L.u[u.id])==='new');const nl=LISTS.find(u=>lnState(L.u[u.id])==='new');const nf=FILES.find(u=>lnState(L.u[u.id])==='new');
    const ex=[];if(pi.int){const nwT=T.filter(u=>u!==nw&&u.end>=2000&&(!ks||ks.includes(u.k)));ex.push(...nwT.slice(0,2),...LISTS.filter(u=>u!==nl&&lnState(L.u[u.id])==='new').slice(0,1),...FILES.filter(u=>u!==nf&&lnState(L.u[u.id])==='new').slice(0,1))}
    return {due,nw:nn||nw,nw2:nn?nw:null,nl,nf,ex,pi}}
  /* 🔨 مدرّب المزاد: قائمة عشوائية ← تزايد ← 30 ثانية ← علّم الصح والغلط ← بنتعلّم من أرقامك وبنقترح مزايدة آمنة لكل نوع */
  const AUC_T={MATES:'🤝 لعب معهم',UNDER:'👔 دربهم',ACHL:'🏆 قوائم بطولات'};const aucType=k=>String(k).split(':')[0];
  async function aucPool(){const out=[];const add=(dk,qs)=>(qs||[]).forEach(q=>{if(q&&q.k==='l'&&q.L&&q.L.length>=8&&q.L.length<=70)out.push({dk:aucType(dk),q:lnAr(q.q),raw:q.L.map(lnRaw),L:q.L.map(lnAr)})});
    add('MATES',LNB.MATES);add('UNDER',LNB.UNDER);try{const d=await lnDb();if(d&&d.objectStoreNames.contains('bank')){const ks=await new Promise(r=>{const q=d.transaction('bank').objectStore('bank').getAllKeys();q.onsuccess=()=>r(q.result||[]);q.onerror=()=>r([])});d.close();for(const k of ks.filter(k=>/^ACHL:/.test(k)).slice(0,30))add(k,await lnBank(k))}else if(d)d.close()}catch(e){}return out}
  function aucTip(A,dk,sz){const H=((A[dk]||{}).h||[]).slice(-12);if(H.length<2)return {bid:Math.max(3,Math.round(sz*.3)),why:'لسا ما في أرقام كفاية — ابدأ بـ30% من حجم القائمة.'};
    const r=H.map(x=>Math.max(0,x.g-x.b)/x.sz).sort((a,b)=>a-b);const q25=r[Math.floor(r.length*.25)];const bad=H.reduce((s,x)=>s+x.b,0)/H.length;
    return {bid:Math.max(2,Math.floor(q25*sz)),why:'من آخر '+H.length+' مزاد بهالنوع: بتجيب صافي '+Math.round(r[r.length>>1]*100)+'% من القائمة عادةً، ومعدل غلطك '+bad.toFixed(1)+'. المزايدة الآمنة = أقل ربع من نتايجك.'}}
  async function auction(){keyH=null;titleEl.textContent='🔨 مدرّب المزاد';const P=await aucPool();if(!P.length){body.replaceChildren(E('div',{class:'card'},E('div',{class:'big'},'لسا ما في قوائم'),E('div',{class:'mut'},'اكبس «🔄 حدّث الأسئلة» بتحدي 30 وبيطلعوا هون.')));return}
    const A=(await lnKv('auc'))||{};const types=[...new Set(P.map(x=>x.dk))];
    /* أضعف نوع أكثر: النوع اللي صافيه أقل بيطلع أكثر */
    const w=t=>{const H=((A[t]||{}).h||[]).slice(-8);if(!H.length)return 2;return 1+(1-H.reduce((s,x)=>s+Math.max(0,x.g-x.b)/x.sz,0)/H.length)};let tot=types.reduce((s,t)=>s+w(t),0),r=Math.random()*tot,tp=types[0];for(const t of types){r-=w(t);if(r<=0){tp=t;break}}
    const C=P.filter(x=>x.dk===tp);const x=C[Math.floor(Math.random()*C.length)];const tip=aucTip(A,tp,x.L.length);
    const bid=E('input',{type:'number',min:'1',max:String(x.L.length),value:String(tip.bid),style:'font:inherit;font-size:28px;width:110px;padding:6px;border-radius:10px;border:1px solid #ccd;text-align:center'});
    const st=(A[tp]&&A[tp].h||[]);const won=st.filter(h=>h.ok).length;
    body.replaceChildren(E('div',{class:'card'},E('div',{class:'mut'},AUC_T[tp]||tp,' · ',st.length?('ربحت '+won+' من '+st.length+' بهالنوع'):'أول مرة بهالنوع'),E('div',{class:'big'},'🔨 '+x.q),E('div',{class:'mut'},'كم اسم بتقدر تقول بـ30 ثانية؟ الاسم الغلط بيخصم.'),
      E('div',{class:'row',style:'margin-top:10px'},bid,E('button',{class:'p',onclick:()=>run(+bid.value||1)},'🔨 زايدت، يلا!')),E('div',{class:'pat',style:'margin-top:8px'},'💡 اقتراحي: '+tip.bid+' — '+tip.why),E('div',{class:'row',style:'margin-top:8px'},E('button',{onclick:()=>auction()},'🔀 قائمة ثانية'))));scroll();
    keyH=e=>{if(e.code==='Enter'){run(+bid.value||1);return true}};
    function run(b){keyH=null;let left=30;const ck=E('div',{class:'big',style:'font-size:48px;text-align:center'},'30');const stop=E('button',{class:'p'},'✋ خلصت');
      body.replaceChildren(E('div',{class:'card'},E('div',{class:'big'},'🔨 '+x.q),E('div',{class:'mut'},'مزايدتك: '+b+' — قولهم بصوت عالي!'),ck,E('div',{class:'row'},stop,E('span',{class:'kb'},'(مسافة)'))));scroll();
      const t=setInterval(()=>{if(window.__TMHOLD)return;left--;ck.textContent=left;if(left<=0){clearInterval(t);check()}},1000);stop.onclick=()=>{clearInterval(t);check()};keyH=e=>{if(e.code==='Space'){stop.click();return true}};
      function check(){keyH=null;const on=new Set();let bad=0;const cnt=E('b');const bv=E('b',null,'0');const upd=()=>{cnt.textContent='قلت '+on.size+' — مزايدتك '+b};upd();
        const mkc=(n,k)=>{const lb=E('span',null,n);const c=E('span',{class:'chip','data-k':String(k),style:'display:inline-flex;align-items:center;gap:5px'},lb);c.onclick=()=>{on.has(k)?on.delete(k):on.add(k);c.className='chip'+(on.has(k)?' solid':'');lb.textContent=(on.has(k)?'✅ ':'')+n;upd()};return c};const chipsBox=E('div',null,groups(x,mkc));aucPh(x,chipsBox);
        body.replaceChildren(E('div',{class:'card'},E('div',{class:'big'},'🔨 '+x.q),E('div',{class:'mut'},'علّم اللي قلتهم صح، وعدّ الغلط:'),cnt,chipsBox,E('div',{class:'row',style:'margin-top:10px'},E('button',{class:'r',onclick:()=>{bad++;bv.textContent=bad}},'❌ قلت اسم غلط +1'),E('span',null,'الغلط: ',bv)),E('div',{class:'row',style:'margin-top:10px'},E('button',{class:'p',onclick:()=>fin()},'✔ احسب'))));scroll();
        const fin=async()=>{const g=on.size;const net=g-bad;const ok2=net>=b;const A2=(await lnKv('auc'))||{};const T=A2[tp]=A2[tp]||{h:[]};T.h=(T.h||[]).concat([{sz:x.L.length,g,b:bad,bid:b,ok:ok2?1:0,at:Date.now()}]).slice(-30);T.at=Date.now();await lnKv('auc',A2);
          L.tk=L.tk||{};L.tk[today()]=Object.assign({},L.tk[today()]||{},{auc:1,at:Date.now()});await save();const tip2=aucTip(A2,tp,x.L.length);
          body.replaceChildren(E('div',{class:'card'},E('div',{class:'big'},(ok2?'🏆 ربحت المزاد! ':'💥 خسرت المزاد — ')+'الصافي '+net+' (صح '+g+(bad?' − غلط '+bad:'')+') ومزايدتك '+b),
            E('div',{class:'mut'},ok2&&net-b>=3?'زايدت أقل من قدرتك — المرة الجاية ارفع.':!ok2&&bad>=2?'الغلط هو اللي خسّرك — بالبرنامج الدقة أهم من العدد.':!ok2?'زايدت فوق قدرتك بهالنوع — التزم بالاقتراح لحد ما تثبت.':'مزايدة مظبوطة 👌'),
            E('div',{class:'pat',style:'margin-top:8px'},'💡 اقتراحي الجديد لهالحجم: '+tip2.bid+' — '+tip2.why),E('div',null,E('b',null,'اللي فاتوك: '),E('div',{class:'chips'},x.L.filter((n,k)=>!on.has(k)).map(n=>E('span',{class:'chip',style:'opacity:.7'},n)))),
            E('div',{class:'row',style:'margin-top:12px'},E('button',{class:'p',onclick:()=>auction()},'🔨 مزاد ثاني'),E('button',{onclick:()=>home()},'🏠 المسار'),E('span',{class:'kb'},'(Enter)'))));keyH=e=>{if(e.code==='Enter'){auction();return true}};scroll()}}}}
  async function home(){keyH=null;await load();titleEl.textContent='🧠 مسار الحفظ';const {due,nw,nl}=plan();const U=units().concat(LISTS,FILES);
    const cnt={new:0,due:0,learn:0,solid:0};U.forEach(u=>cnt[lnState(L.u[u.id])]++);const td=L.days[today()]||0;
    const go=E('button',{class:'p',onclick:()=>session()},'▶️ جلسة اليوم');
    const how=E('details',null,E('summary',null,'🧠 كيف بنحفظ؟ (4 خطوات)'),E('ol',{class:'steps'},E('li',null,'اقرأ وحدة صغيرة (فترة من بطولة) — دقيقتين، وركّز عالرابط 🔗 والأنماط.'),E('li',null,'سكّر وتذكّر من راسك قبل ما تشوف الجواب — هاد اللي بيثبّت، مش القراية.'),E('li',null,'قيّم حالك بصدق: عرفتها ✅ أو لا ❌. اللي غلطت فيه برجعلك بآخر الوحدة.'),E('li',null,'المراجعة بمواعيد: بكرا، بعد 3 أيام، أسبوع، شهر، 3 شهور. إذا جبت أقل من 80% بترجع بكرا.')));
    if(!L.plan||!L.plan.start){L.plan={start:today(),exam:new Date(Date.now()+30*DAY).toISOString().slice(0,10),at:Date.now()};await save()}
    const pi=pinfo();L.tk=L.tk||{};const tk=L.tk[today()]||{};
    const tick=(key,lab,auto)=>{const on=auto!=null?auto:!!tk[key];const b=E('div',{class:'f',style:'cursor:pointer;padding:4px 0'},(on?'✅ ':'⬜ ')+lab);if(auto==null)b.onclick=async()=>{L.tk[today()]=Object.assign({},L.tk[today()]||{},{[key]:tk[key]?0:1,at:Date.now()});await save();home()};return b};
    const dow=new Date().getDay();const simDay=pi.w>=2&&(dow===1||dow===4);const T0=NOWU&&NOWU.length;
    const ex=E('input',{type:'date',value:pi.exam,style:'font:inherit;padding:4px;border-radius:8px;border:1px solid #ccd'});ex.onchange=async()=>{if(!ex.value)return;L.plan=Object.assign({},L.plan,{exam:ex.value,at:Date.now()});await save();home()};
    const top=E('div',{class:'card'},E('div',{class:'big'},pi.left>0?('📅 باقي '+pi.left+' يوم للتجربة — الأسبوع '+(pi.w+1)+' من 4'):pi.left===0?'🎤 اليوم التجربة — بالتوفيق!':'📅 التجربة خلصت؟ غيّر الموعد تحت'),E('div',{class:'mut'},'🎯 تركيز هالأسبوع: '+pi.W.t),
      E('div',{style:'margin-top:8px'},E('b',null,'مهام اليوم:'),tick('s','▶️ جلسة اليوم ('+(due.length?due.length+' مراجعة + ':'')+(pi.last?'مراجعة بس':'جديد من تركيز الأسبوع')+')',!!tk.s),tick('auc','🔨 مزاد واحد بصوت عالي (🔨 مدرّب المزاد)'),simDay?tick('sim','🎬 حلقة تحدي 30 كاملة (من «تحدي 30»)'):null,dow===6||!T0?tick('now','📈 حدّث الموسم الحالي («اجمع» بـ📈 هدافين وصنّاع)'):null),
      E('div',{class:'row',style:'margin-top:8px'},go,E('button',{onclick:()=>auction()},'🔨 مدرّب المزاد'),E('button',{onclick:()=>free()},'🎯 تدريب حر'),E('span',{class:'kb'},'اليوم تذكّرت '+td+' معلومة')),E('div',{class:'row',style:'margin-top:6px'},E('span',{class:'kb'},'موعد التجربة:'),ex),E('div',{class:'row',style:'margin-top:6px'},E('button',{class:pi.int?'g':'',onclick:async()=>{L.plan=Object.assign({},L.plan,{int:pi.int?0:1,at:Date.now()});await save();home()}},pi.int?'💪 مكثّف شغّال (ساعتين باليوم) — اكبس لترجع عادي':'💪 مكثّف: ساعتين باليوم'),E('span',{class:'kb'},pi.int?'الجلسة: 12 مراجعة + 4 بطولات + قائمتين + ملفين · قسّمها صبح/ظهر/مسا':'')),how);
    /* 🗺 خريطة التغطية: بطولة × عقد */
    const DEC=[[2020,'2020+'],[2010,'2010s'],[2000,'2000s'],[1990,'1990s']];const sc={solid:3,learn:2,due:1,new:0};
    const cell=(X)=>{if(!X.length)return E('td',{class:'mc na'},'—');const S=X.map(u=>lnState(L.u[u.id]));const n3=S.filter(x=>x==='solid').length,nd=S.filter(x=>x==='due').length,nl2=S.filter(x=>x==='learn').length;const cls=nd?'red':n3===X.length?'grn':(n3+nl2)?'yel':'gry';const t=E('td',{class:'mc '+cls},(nd?'🔴':n3===X.length?'🟢':(n3+nl2)?'🟡':'⚪')+' '+(n3+nl2)+'/'+X.length);t.onclick=()=>{const u=X.find(u=>lnState(L.u[u.id])==='due')||X.find(u=>lnState(L.u[u.id])!=='solid')||X[0];learnUnit(u,null)};return t};
    const cov=ALL.filter(u=>u.end>=2000&&LN_MAP.slice(0,8).includes(u.k));const cv=cov.length?Math.round(cov.filter(u=>['solid','learn','due'].includes(lnState(L.u[u.id]))).length/cov.length*100):0;
    const map=E('div',{class:'card'},E('div',{class:'row'},E('b',{style:'flex:1'},'🗺 خريطة التغطية'),E('span',{class:'kb'},'🟢 ثابتة · 🟡 بتتعلّمها · 🔴 لازم تراجع · ⚪ لسا')),E('div',{class:'mut'},'المهم للبرنامج (أكبر 8 بطولات من 2000): غطّيت '+cv+'%'),E('div',{class:'bar'},E('i',{style:'width:'+cv+'%'})),
      E('table',{class:'map'},E('tr',null,E('th',null,''),DEC.map(d=>E('th',null,d[1]))),
        T0?E('tr',null,E('th',null,'📈 هلّق'),E('td',{colspan:'4',style:'padding:0'},E('div',{class:'chips'},NOWU.map(u=>{const st2=lnState(L.u[u.id]);return E('span',{class:'chip '+st2,onclick:()=>learnUnit(u,null)},LN_IC[st2]+' '+u.lab)})))):null,
        LN_MAP.filter(k=>ALL.some(u=>u.k===k)).map(k=>{const U2=ALL.filter(u=>u.k===k);return E('tr',null,E('th',null,U2[0].name),DEC.map(([d0])=>cell(U2.filter(u=>d0===2020?u.end>=2020:(u.end>=d0&&u.end<d0+10)))))}),
        FILES.length?E('tr',null,E('th',null,'📁 ملفات'),E('td',{colspan:'4'},(()=>{const S=FILES.map(u=>lnState(L.u[u.id]));return '🟢 '+S.filter(x=>x==='solid').length+' · 🟡 '+S.filter(x=>x==='learn').length+' · 🔴 '+S.filter(x=>x==='due').length+' · ⚪ '+S.filter(x=>x==='new').length+' من '+FILES.length})())):null,
        LISTS.length?E('tr',null,E('th',null,'🤝👔 قوايم'),E('td',{colspan:'4'},(()=>{const S=LISTS.map(u=>lnState(L.u[u.id]));return '🟢 '+S.filter(x=>x==='solid').length+' · 🟡 '+S.filter(x=>x==='learn').length+' · 🔴 '+S.filter(x=>x==='due').length+' · ⚪ '+S.filter(x=>x==='new').length+' من '+LISTS.length})())):null));
    const byK={};U.forEach(u=>{(byK[u.k]=byK[u.k]||[]).push(u)});
    const tg=E('button',{onclick:()=>{showAll=!showAll;home()}},showAll?'🎯 الأهم بس (من 1990)':'📚 كل السنين');
    const list=E('div',{class:'card'},E('div',{class:'row'},E('b',{style:'flex:1'},'🗺 البطولات (الأهم للبرنامج أول)'),tg),E('div',{class:'mut'},'⚪ لسا · 🟡 بتتعلّمها · 🟢 ثابتة · 🔴 لازم تراجعها'),
      Object.keys(byK).sort((a,b)=>Math.min(...byK[a].map(u=>u.o))-Math.min(...byK[b].map(u=>u.o))).map(k=>{const X=byK[k].filter(u=>showAll||u.now||u.end>=1990).sort((a,b)=>(b.end||0)-(a.end||0));if(!X.length)return null;
        return E('div',{style:'margin-top:10px'},E('b',null,X[0].name),E('div',{class:'chips'},X.map(u=>{const s=lnState(L.u[u.id]);const r=L.u[u.id];return E('span',{class:'chip '+s,title:r&&r.due?fmtD(r.due):'',onclick:()=>learnUnit(u,null)},LN_IC[s]+' '+u.lab+(r&&r.due&&s!=='new'?' · '+fmtD(r.due):''))})))}));
    const lc=E('div',{class:'card'},E('b',null,'🤝 لعب معهم · 👔 دربهم'),E('div',{class:'mut'},LISTS.length?('أكثر نوع سؤال بيتكرر بالبرنامج («اذكر لاعبين…»). كل زر = قائمة، والرقم = كم اسم فيها. عندك '+LISTS.length+' قائمة مشهورة من أسئلتك، مرتبة الأهم أول. احفظ القائمة مقسّمة حسب المراكز، وبعدين عدّهم بصوت عالي بـ45 ثانية — والاسم الغلط بيخصم زي البرنامج.'):'لسا ما في قوائم — اكبس «🔄 حدّث الأسئلة» بتحدي 30 وبيطلعوا هون.'),
      E('div',{class:'chips'},LISTS.filter(u=>lnState(L.u[u.id])!=='new').concat(LISTS.filter(u=>lnState(L.u[u.id])==='new').slice(0,12)).map(u=>{const s=lnState(L.u[u.id]);const r=L.u[u.id];return E('span',{class:'chip '+s,onclick:()=>learnUnit(u,null)},LN_IC[s]+' '+u.ic+' '+u.lab+' — '+u.L.length+' اسم'+(r&&r.due&&s!=='new'?' · '+fmtD(r.due):''))})));
    const fc=E('div',{class:'card'},E('b',null,'📁 ملفات أهم '+FILES.length+' اسم'),E('div',{class:'mut'},FILES.length?'البرنامج بيسأل عن اللاعب من كل الزوايا: مسيرته بالترتيب (التعويض)، مين دربه، مين لعب معه، وشو فاز (قصة لاعب). كل ملف من مسيراتك المحفوظة وأسئلة بنكك — احفظ ملف باليوم.':'لسا ما في ملفات — احفظ مسيرات (☆) واكبس «🔄 حدّث الأسئلة» بتحدي 30.'),
      E('div',{class:'chips'},FILES.map(u=>{const s=lnState(L.u[u.id]);const r=L.u[u.id];return E('span',{class:'chip '+s,onclick:()=>learnUnit(u,null)},LN_IC[s]+' '+u.lab+(r&&r.due&&s!=='new'?' · '+fmtD(r.due):''))})));
    body.replaceChildren(top,map,fc,lc,E('details',null,E('summary',{class:'card',style:'cursor:pointer'},'📚 كل الوحدات بالتفصيل'),list));scroll()}
  async function session(){await load();const {due,nw,nw2,nl,nf,ex,pi}=plan();const Q=due.slice(0,pi.int?12:6).map(u=>({u,rev:true}));if(!pi.last){if(nw)Q.push({u:nw,rev:false});if(nw2)Q.push({u:nw2,rev:false});if(nl&&pi.w<3)Q.push({u:nl,rev:false});if(nf&&pi.w<3)Q.push({u:nf,rev:false});if(pi.w<3)ex.forEach(u=>Q.push({u,rev:false}))}if(!Q.length)return home();let i=0;
    const next=()=>{if(i>=Q.length){done();return}const x=Q[i++];learnUnit(x.u,{rev:x.rev,pos:i,n:Q.length,next})};
    const done=async()=>{keyH=null;L.tk=L.tk||{};L.tk[today()]=Object.assign({},L.tk[today()]||{},{s:1,at:Date.now()});await save();const td=L.days[today()]||0;body.replaceChildren(E('div',{class:'card'},E('div',{class:'big'},'🎉 خلصت جلسة اليوم'),E('div',{class:'mut'},'تذكّرت اليوم '+td+' معلومة. ارجع بكرا للمراجعات — الثبات أهم من الكمية.'),E('div',{class:'row',style:'margin-top:10px'},E('button',{class:'p',onclick:()=>home()},'🏠 المسار'),nw?E('button',{onclick:()=>session()},'➕ وحدة كمان'):null)));scroll()};next()}
  /* الوحدة: قراية (إذا جديدة أو ضعيفة) ← تذكّر */
  async function learnUnit(u,S){if(!u.list&&!u.now&&u.ys)await lnAngles(u);if(u.list){const rec=L.u[u.id];const rev=S?S.rev:lnState(rec)!=='new';return rev&&rec&&rec.lv>0?listGo(u,S):listRead(u,S)}const rec=L.u[u.id];const rev=S?S.rev:lnState(rec)==='due'||lnState(rec)==='solid';const head=S?('('+S.pos+'/'+S.n+') '):'';
    if(rev&&rec&&rec.lv>0)return recall(u,S,true);readView(u,S,head)}
  /* صور اللاعبين جنب الأسماء (من رقم ترانسفيرماركت إذا موجود) */
  async function aucPh(x,box){try{if(!x.I||!window.__TMPHID)return;const req=x.I.map((id,k)=>id?{id:String(id),name:x.raw[k]}:null).filter(Boolean);const M=await window.__TMPHID(req);box.querySelectorAll('[data-k]').forEach(c=>{const k=+c.getAttribute('data-k');const u=M[String(x.I[k]||'')];if(!u)return;const im=E('img',{src:u,referrerpolicy:'no-referrer',alt:'',style:'width:26px;height:26px;border-radius:50%;object-fit:cover;background:#e5ecf3'});im.onerror=()=>im.remove();c.prepend(im)})}catch(e){}}
  const PG=[['gk','🧤 حراس'],['df','🛡 دفاع'],['mf','⚙️ وسط'],['fw','⚡ هجوم'],['xx','❔ مش معروف المركز']];
  const posOf=(u,k)=>POS[lnNrm(u.raw[k])]||'xx';
  function groups(u,mk){const g=u.L.map((x,k)=>posOf(u,k));const known=g.filter(v=>v!=='xx').length;if(known<Math.max(3,u.L.length*.35))return [E('div',{class:'chips'},u.L.map((x,k)=>mk(x,k)))];
    return PG.map(([pk,pt])=>{const ix=u.L.map((x,k)=>k).filter(k=>g[k]===pk);return ix.length?E('div',{style:'margin-top:6px'},E('b',{style:'font-size:15px'},pt+' ('+ix.length+')'),E('div',{class:'chips'},ix.map(k=>mk(u.L[k],k)))):null})}
  /* 🎯 تدريب حر */
  const FR_T={c2:'🔁 ناديين',co:'👔 دربهم',mt:'🤝 لعب معه'};
  async function free(mode){keyH=null;titleEl.textContent='🎯 تدريب حر';body.replaceChildren(E('div',{class:'card'},E('div',{class:'big'},'⏳ بجهّز المسيرات المحفوظة…')));let X;try{X=await lnFreeIdx()}catch(e){X=null}
    if(!X||Object.keys(X.P).length<20){body.replaceChildren(E('div',{class:'card'},E('div',{class:'big'},'لسا المسيرات المحفوظة قليلة'),E('div',{class:'mut'},'جمّع مسيرات من «🧭 المسيرات» أو اكبس على لاعبين بالتشكيلات، وبيطلعوا هون.')));return}
    mode=mode||'c2';const np=Object.keys(X.P).length;
    const tab=(m,t)=>E('button',{class:m===mode?'p':'',onclick:()=>free(m)},t);
    const box=E('div');const msg=E('div',{class:'mut',style:'margin-top:6px'});
    /* بحث سريع بالعربي أو الإنجليزي (بيشتغل عالآيفون أحسن من datalist) */
    const pick=(ph,pool,on)=>{const inp=E('input',{type:'search',placeholder:ph,style:'font:inherit;width:100%;padding:8px 10px;border-radius:10px;border:1px solid #ccd'});const sg=E('div',{class:'chips',style:'margin-top:4px'});let cur=null;const lab=E('div',{class:'kb'});
      inp.oninput=()=>{const q=frNz(inp.value);sg.replaceChildren();if(q.length<2)return;pool.filter(x=>x.s.includes(q)).slice(0,10).forEach(x=>sg.append(E('span',{class:'chip',onclick:()=>{cur=x;inp.value=x.lab;sg.replaceChildren();lab.textContent='';on&&on(x)}},x.lab,x.c?' ('+x.c+')':'')))};return {el:E('div',{style:'margin-top:8px'},inp,sg,lab),get:()=>cur}};
    let A,B,go;
    if(mode==='c2'){const pool=Object.keys(X.CN).filter(k=>X.CN[k].c>=2).map(k=>{const c=X.CN[k];const lab=c.a||c.n;return {k,lab:lab+(c.a?' · '+c.n:''),s:frNz(lab+' '+c.n+' '+Object.keys(c.ns).join(' ')),c:c.c}}).sort((a,b)=>b.c-a.c);A=pick('النادي الأول (مثلًا أرسنال)',pool);B=pick('النادي الثاني (مثلًا تشيلسي)',pool);
      go=()=>{const a=A.get(),b=B.get();if(!a||!b||a.k===b.k){msg.textContent='اختار ناديين مختلفين من الاقتراحات.';return}show(frClubs(X,a.k,b.k))};box.append(A.el,B.el)}
    else if(mode==='co'){const pool=Object.keys(X.CO).map(z=>{const c=X.CO[z];const a=lnAr1(c.n);return {k:z,lab:a+(a!==c.n?' · '+c.n:''),s:frNz(a+' '+c.n),c:0}});A=pick('اسم المدرب (مثلًا مورينيو)',pool);go=()=>{const a=A.get();if(!a){msg.textContent='اختار مدرب من الاقتراحات.';return}show(frCoach(X,a.k))};box.append(A.el)}
    else{const pool=Object.keys(X.P).map(k=>{const p=X.P[k];const a=lnAr1(p.n);return {k,lab:a+(a!==p.n?' · '+p.n:''),s:frNz(a+' '+p.n),c:0,f:p.fav?1:0}}).sort((a,b)=>b.f-a.f);A=pick('اسم اللاعب (مثلًا كريستيانو)',pool);go=()=>{const a=A.get();if(!a){msg.textContent='اختار لاعب من الاقتراحات.';return}show(frMates(X,a.k))};box.append(A.el)}
    body.replaceChildren(E('div',{class:'card'},E('div',{class:'big'},'🎯 تدريب حر'),E('div',{class:'mut'},'من '+np+' مسيرة محفوظة. فرق الشباب والرديف ما بتنحسب. اللي مش محفوظة مسيرته ما بيطلع، فالقائمة ممكن تكون ناقصة بس مش غلط.'),
      E('div',{class:'row',style:'margin-top:8px'},tab('c2','🔁 ناديين'),tab('co','👔 دربهم مدرب'),tab('mt','🤝 لعبوا مع لاعب')),box,msg,
      E('div',{class:'row',style:'margin-top:10px'},E('button',{class:'p',onclick:()=>go()},'🔎 طلّع القائمة'),E('button',{onclick:()=>rnd()},'🎲 إنت اسألني'))));scroll();
    function show(r){if(!r||!r.rows.length){msg.textContent='ما لقيت ولا لاعب بالمسيرات المحفوظة.';return}freeAsk(r,()=>free(mode))}
    /* عشوائي: سؤال إله 8–60 اسم */
    function rnd(){const T=['c2','co','mt'];for(let t=0;t<40;t++){const m=T[Math.floor(Math.random()*3)];let r=null;
        if(m==='c2'){const ks=Object.keys(X.CN).filter(k=>X.CN[k].c>=15);if(ks.length<2)continue;const a=ks[Math.floor(Math.random()*ks.length)],b=ks[Math.floor(Math.random()*ks.length)];if(a===b)continue;r=frClubs(X,a,b)}
        else if(m==='co'){const ks=Object.keys(X.CO);if(!ks.length)continue;r=frCoach(X,ks[Math.floor(Math.random()*ks.length)])}
        else{const ks=Object.keys(X.P).filter(k=>X.P[k].fav||X.P[k].iv.length>=4);if(!ks.length)continue;r=frMates(X,ks[Math.floor(Math.random()*ks.length)])}
        if(r&&r.rows.length>=8&&r.rows.length<=60){freeAsk(r,()=>rnd());return}}msg.textContent='ما لقيت سؤال مناسب — جمّع مسيرات أكثر.'}}
  function freeAsk(r,again){keyH=null;const x={q:r.q,L:r.rows.map(o=>lnAr1(o.p.n)),raw:r.rows.map(o=>o.p.n),sub:r.rows.map(o=>o.sub),ph:r.rows.map(o=>o.p.ph||''),I:r.rows.map(o=>/^\d+$/.test(o.p.id)?o.p.id:'')};
    const mk=(sh)=>(n,k)=>{const c=E('span',{class:'chip','data-k':String(k),style:'display:inline-flex;align-items:center;gap:5px'});if(x.ph[k]){const im=E('img',{src:x.ph[k],referrerpolicy:'no-referrer',alt:'',style:'width:26px;height:26px;border-radius:50%;object-fit:cover;background:#e5ecf3'});im.onerror=()=>im.remove();c.append(im)}const lb=E('span',null,n);c.append(lb);if(sh)c.append(E('span',{class:'kb'},x.sub[k]));return {c,lb}};
    const phMore=box=>{try{if(!window.__TMPHID)return;const req=x.I.map((id,k)=>id&&!x.ph[k]?{id,name:x.raw[k]}:null).filter(Boolean);if(!req.length)return;window.__TMPHID(req).then(M=>box.querySelectorAll('[data-k]').forEach(c=>{const k=+c.getAttribute('data-k');const u=!x.ph[k]&&M[String(x.I[k]||'')];if(!u||c.querySelector('img'))return;const im=E('img',{src:u,referrerpolicy:'no-referrer',alt:'',style:'width:26px;height:26px;border-radius:50%;object-fit:cover'});im.onerror=()=>im.remove();c.prepend(im)})).catch(()=>{})}catch(e){}};
    const cnt=E('span',{class:'kb'},'(بمكتبتك '+x.L.length+' اسم — اكبس تشوف العدد)');cnt.onclick=()=>{cnt.textContent='بمكتبتك '+x.L.length+' اسم'};
    titleEl.textContent='🎯 '+(FR_T[r.ty]||'تدريب حر');
    body.replaceChildren(E('div',{class:'card'},E('div',{class:'mut'},FR_T[r.ty]||''),E('div',{class:'big'},'🎯 '+x.q),cnt,E('div',{class:'mut',style:'margin-top:6px'},'فكّر بالأسماء براسك أو قولهم بصوت عالي، وبعدين اكشف الجواب.'),E('div',{class:'row',style:'margin-top:10px'},E('button',{class:'p',onclick:()=>read()},'👀 اعرض الجواب'),E('button',{onclick:again},'🎲 سؤال ثاني'),E('button',{onclick:()=>run(45)},'⏱ مع وقت (اختياري)'))));scroll();
    keyH=e=>{if(e.code==='Enter'||e.code==='Space'){read();return true}};
    function read(){keyH=null;const bx=E('div',null,groups(x,(n,k)=>mk(1)(n,k).c));body.replaceChildren(E('div',{class:'card'},E('div',{class:'big'},'📖 '+x.q),E('div',{class:'mut'},'✅ الجواب: '+x.L.length+' اسم، الأحدث أول. جنب كل واحد النادي والسنين.'),bx,E('div',{class:'row',style:'margin-top:10px'},E('button',{class:'p',onclick:again},'🎲 سؤال ثاني'),E('button',{onclick:()=>run(45)},'⏱ اختبر حالك بوقت'))));phMore(bx);scroll();keyH=e=>{if(e.code==='Enter'){again();return true}}}
    function run(sec){keyH=null;let left=sec;const ck=E('div',{class:'big',style:'font-size:48px;text-align:center'},String(sec));const stop=E('button',{class:'p'},'✋ خلصت');
      body.replaceChildren(E('div',{class:'card'},E('div',{class:'big'},'🎯 '+x.q),E('div',{class:'mut'},'قولهم بصوت عالي!'),ck,E('div',{class:'row'},stop,E('span',{class:'kb'},'(مسافة)'))));scroll();
      const t=setInterval(()=>{if(window.__TMHOLD)return;left--;ck.textContent=left;if(left<=0){clearInterval(t);check()}},1000);stop.onclick=()=>{clearInterval(t);check()};keyH=e=>{if(e.code==='Space'){stop.click();return true}};
      function check(){keyH=null;const on=new Set();let bad=0;const cn=E('b');const bv=E('b',null,'0');const upd=()=>{cn.textContent='قلت '+on.size+' من '+x.L.length};upd();
        const bx=E('div',null,groups(x,(n,k)=>{const {c,lb}=mk(0)(n,k);c.onclick=()=>{on.has(k)?on.delete(k):on.add(k);c.className='chip'+(on.has(k)?' solid':'');lb.textContent=(on.has(k)?'✅ ':'')+n;upd()};return c}));phMore(bx);
        body.replaceChildren(E('div',{class:'card'},E('div',{class:'big'},'🎯 '+x.q),E('div',{class:'mut'},'علّم اللي قلتهم صح، وعدّ الغلط:'),cn,bx,E('div',{class:'row',style:'margin-top:10px'},E('button',{class:'r',onclick:()=>{bad++;bv.textContent=bad}},'❌ قلت اسم غلط +1'),E('span',null,'الغلط: ',bv)),E('div',{class:'row',style:'margin-top:10px'},E('button',{class:'p',onclick:()=>fin()},'✔ احسب'))));scroll();
        const fin=async()=>{const g=on.size;try{const H=(await lnKv('free'))||{h:[]};H.h=(H.h||[]).concat([{q:x.q,ty:r.ty,n:x.L.length,g,b:bad,s:sec,at:Date.now()}]).slice(-60);H.at=Date.now();await lnKv('free',H)}catch(e){}
          const miss=x.L.map((n,k)=>k).filter(k=>!on.has(k));const mb=E('div',{class:'chips'},miss.map(k=>mk(1)(x.L[k],k).c));phMore(mb);
          body.replaceChildren(E('div',{class:'card'},E('div',{class:'big'},'✔ قلت '+g+' من '+x.L.length+(bad?' — وغلط '+bad:'')),E('div',{class:'mut'},bad>=2?'الغلط بيخصم بالبرنامج — قول بس اللي متأكد منه.':g>=x.L.length*.6?'ممتاز 👌':'رجّع اقرأ اللي فاتوك ونعيدها.'),
            E('div',{style:'margin-top:8px'},E('b',null,'اللي فاتوك ('+miss.length+'):')),mb,
            E('div',{class:'row',style:'margin-top:12px'},E('button',{class:'p',onclick:again},'🎯 سؤال ثاني'),E('button',{onclick:()=>freeAsk(r,again)},'🔁 نفس السؤال'),E('button',{onclick:()=>home()},'🏠 المسار'))));scroll();keyH=e=>{if(e.code==='Enter'){again();return true}}}}}}
  function listRead(u,S){keyH=null;const head=S?('('+S.pos+'/'+S.n+') '):'';titleEl.textContent='📖 '+head+'احفظ القائمة';const rec=L.u[u.id]||{};const M=rec.miss||{};
    const c=E('div',{class:'card'},E('div',{class:'big'},u.ic+' '+u.q),E('div',{class:'mut'},u.L.length+' اسم. قسّمهم براسك حسب المراكز، واربط كل اسم بصورة أو موسم بتتذكّره. اللي فاتوك المرة الماضية معلّمين بـ🔁.'),
      (()=>{const bx=E('div',null,groups(u,(x,k)=>E('span',{class:'chip'+(M[u.raw[k]]?' due':''),'data-k':String(k),style:'display:inline-flex;align-items:center;gap:5px'},(M[u.raw[k]]?'🔁 ':'')+x)));aucPh(u,bx);return bx})(),
      E('div',{class:'row',style:'margin-top:12px'},E('button',{class:'p',onclick:()=>listGo(u,S)},'🙈 سكّرت، خليني أعدّهم'),E('span',{class:'kb'},'(Enter)')));
    keyH=e=>{if(e.code==='Enter'){listGo(u,S);return true}};body.replaceChildren(c);scroll()}
  function listGo(u,S){const head=S?('('+S.pos+'/'+S.n+') '):'';titleEl.textContent='🧠 '+head+'عدّهم من راسك';let left=45;const ck=E('div',{class:'big',style:'font-size:44px;text-align:center'},'45');const stop=E('button',{class:'p'},'✋ خلصت');
    const c=E('div',{class:'card'},E('div',{class:'big'},u.ic+' '+u.q),E('div',{class:'mut'},'قولهم بصوت عالي، وانتبه: الاسم الغلط بيخصم زي البرنامج.'),ck,E('div',{class:'row'},stop,E('span',{class:'kb'},'(مسافة)')));body.replaceChildren(c);scroll();
    const t=setInterval(()=>{if(window.__TMHOLD)return;left--;ck.textContent=left;if(left<=0){clearInterval(t);check()}},1000);stop.onclick=()=>{clearInterval(t);check()};keyH=e=>{if(e.code==='Space'){stop.click();return true}};
    function check(){keyH=null;const on=new Set();let bad=0;const cnt=E('b');const bv=E('b',null,'0');const upd=()=>{cnt.textContent='قلت '+on.size+' من '+u.L.length};upd();
      const chips=groups(u,(x,k)=>{const b=E('span',{class:'chip'},x);b.onclick=()=>{on.has(k)?on.delete(k):on.add(k);b.className='chip'+(on.has(k)?' solid':'');b.textContent=(on.has(k)?'✅ ':'')+x;upd()};return b});
      const bm=E('button',{class:'r',onclick:()=>{bad++;bv.textContent=bad}},'❌ قلت اسم غلط +1');
      c.replaceChildren(E('div',{class:'big'},u.ic+' '+u.q),E('div',{class:'mut'},'علّم على اللي قلتهم صح، وعدّ الأسماء الغلط:'),cnt,E('div',null,chips),E('div',{class:'row',style:'margin-top:10px'},bm,E('span',null,'الغلط: ',bv)),E('div',{class:'row',style:'margin-top:10px'},E('button',{class:'p',onclick:()=>fin()},'✔ احسب')));
      const fin=async()=>{const good=on.size;const net=Math.max(0,good-bad);const pct=Math.round(good/u.L.length*100);const sc=pct>=60&&bad<=2?90:pct>=35?60:30;
        const miss=u.raw.filter((x,k)=>!on.has(k));const r=lnGrade(L.u[u.id],sc,miss);r.miss={};miss.forEach(x=>r.miss[x]=1);r.best=Math.max((L.u[u.id]||{}).best||0,net);L.u[u.id]=r;L.days[today()]=(L.days[today()]||0)+good;await save();
        const res=E('div',{class:'card'},E('div',{class:'big'},(sc>=90?'💪 ':sc>=60?'👍 ':'🔁 ')+'قلت '+good+' من '+u.L.length+(bad?' — والغلط '+bad+' (الصافي '+net+')':'')),E('div',{class:'bar'},E('i',{style:'width:'+pct+'%'})),
          E('div',{class:'mut'},sc>=90?('ممتاز — بنرجعلها '+fmtD(r.due)+'.'):'بنرجعلها بكرا. اللي فاتوك باهتين 👇'),E('div',null,groups(u,(x,k)=>E('span',{class:'chip',style:on.has(k)?'':'opacity:.55'},x))),
          E('div',{class:'row',style:'margin-top:12px'},S?E('button',{class:'p',onclick:()=>S.next()},'⏭ التالي'):E('button',{class:'p',onclick:()=>home()},'🏠 المسار'),E('button',{onclick:()=>listRead(u,S)},'📖 احفظها مرة ثانية'),E('span',{class:'kb'},'(Enter)')));
        body.replaceChildren(res);keyH=e=>{if(e.code==='Enter'){S?S.next():home();return true}};scroll()};
      scroll()}}
  function angBox(u,y){const A=u.A&&u.A[y];if(!A)return E('div',{class:'kb'},'🎬 زوايا البرنامج بتطلع هون لما تجمع مباريات هالنسخة');const R=[];const ln=(lab,txt)=>txt?E('div',{class:'f'},E('b',null,lab),txt):null;
    if(A.fin){const F=A.fin;R.push(ln('النهائي: ',F.lines.join(' · ')),ln('⚽ سجّلوا: ',F.sc.join(' | ')),ln('👔 المدربين: ',F.co.map(x=>x.c+' ('+x.t+(x.w?' ✓':'')+')').join(' × ')),ln('🟥 انطرد: ',F.red.join('، ')),ln('🥅 ضيّعوا ترجيح: ',F.pso.join('، ')),ln('🏟 الملعب: ',lnCl(F.st)),F.xi&&F.xi.length?ln('📋 تشكيلة '+F.wt+': ',F.xi.join('، ')):null)}
    if(A.sf){const S=A.sf;R.push(ln('نص النهائي: ',S.lines.join(' · ')),ln('⚽ سجّلوا بنص النهائي: ',S.sc.join('، ')),ln('👔 مدربين نص النهائي: ',S.co.join('، ')),ln('🟥 انطرد بنص النهائي: ',S.red.join('، ')))}
    if(A.qf)R.push(ln('ربع النهائي: ',A.qf.lines.join(' · ')));
    if(A.op)R.push(ln('🎬 الافتتاح: ',A.op.line+(A.op.st?' — '+lnCl(A.op.st):'')),ln('⚽ أول هدف بالبطولة: ',A.op.fg));
    return E('div',{class:'pat',style:'background:#fff7ec'},E('b',null,'🎬 زوايا البرنامج (من مبارياتك)'),R)}
  function readView(u,S,head){titleEl.textContent='📖 '+head+'اقرأ: '+u.name+' '+u.lab;
    const c=E('div',{class:'card'},E('div',{class:'mut'},'① اقرأ بهدوء (دقيقتين). ② سكّر وحاول تتذكّر. لا تحاول تحفظ كل حرف — ركّز عالرابط 🔗 وعالبطل والمدرب والهداف.'));
    const pat=lnPattern(u);if(pat)c.append(E('div',{class:'pat'},pat));
    if(u.pf){const o=u.pf;c.append(E('div',{class:'ed'},E('div',{class:'row'},o.ph?E('img',{src:o.ph,style:'width:56px;height:56px;border-radius:50%;object-fit:cover'}):null,E('h3',null,'📁 '+o.an+(o.an!==o.n?' ('+o.n+')':''))),o.st.length?E('div',{class:'pat'},'🧭 '+o.st.map(s=>lnCl(s.n)+(s.loan?' (إعارة)':'')+(s.y?' '+s.y:'')).join(' ← ')):null))}
    if(u.now){u.now.filter(x=>!(u.pf&&x.i==='car')).forEach(x=>c.append(E('div',{class:'ed'},E('div',null,x.p.replace(/؟$/,':')+' ',E('b',null,x.a)))))}
    else u.ys.slice().reverse().forEach(y=>{const s=u.C.ed[y];const yl=u.C.yr?u.C.yr(+y):String(y);const lab=u.C.lab||{};const ev=(s.ev||[]).filter(e=>typeof e==='object'&&e.l<=2).slice(0,2).map(e=>e.t);
      c.append(E('div',{class:'ed'},E('h3',null,'🏆 '+u.name+' '+yl),s.hk?E('div',{class:'hk'},s.hk):null,s.kw&&s.kw.length?E('div',{class:'pat'},'🔑 '+s.kw.join(' · ')):null,
        ok(s.f)?E('div',{class:'f'},E('b',null,/^البطل:/.test(s.f)?'':'النهائي: '),s.f):null,ok(s.r)?E('div',{class:'f'},E('b',null,'الوصيف: '),s.r):null,ok(s.c)?E('div',{class:'f'},E('b',null,'المدرب: '),s.c):null,ok(s.s)?E('div',{class:'f'},E('b',null,(lab.s||'الهداف')+': '),s.s):null,ok(s.h)&&!/^\d/.test(s.h)?E('div',{class:'f'},E('b',null,(lab.h||'الاستضافة')+': '),s.h):null,
        (s.fx||[]).filter(t=>!/^(البطل|الوصيف|المدرب):/.test(t)).slice(0,2).map(t=>E('div',{class:'ev'},'• '+t)),ev.map(t=>E('div',{class:'ev'},'🎢 '+t)),angBox(u,y)))});
    const go=E('button',{class:'p',onclick:()=>recall(u,S,false)},'🙈 سكّرت، خليني أتذكّر');
    c.append(E('div',{class:'row',style:'margin-top:10px'},go,E('span',{class:'kb'},'(Enter)')));keyH=e=>{if(e.code==='Enter'){recall(u,S,false);return true}};body.replaceChildren(c);scroll()}
  function recall(u,S,rev){const rec=L.u[u.id]||{};const head=S?('('+S.pos+'/'+S.n+') '):'';titleEl.textContent='🧠 '+head+'تذكّر: '+u.name+' '+u.lab;
    const txq=z=>typeof z==='string'?z:(z&&z.textContent)||'';let items=unitItems(u).filter(x=>!(window.__TMQHID&&window.__TMQHID(txq(x.p))));if(rev){const M=rec.miss||{};const byY={};items.forEach(x=>{(byY[x.y]=byY[x.y]||[]).push(x)});items=[];Object.keys(byY).forEach(y=>{const X=byY[y];const keep=X.filter(x=>x.i==='f'||M[x.i+'|'+x.y]);const rest=X.filter(x=>!keep.includes(x));if(rest.length)keep.push(rest[Math.floor(Math.random()*rest.length)]);items.push(...keep)})}
    items.sort(()=>Math.random()-.5);const first={};const again=[];let q=items.slice();let idx=0,shown=false,cur=null;const tot=items.length;
    const card=E('div',{class:'card'});body.replaceChildren(card);
    const draw=()=>{if(idx>=q.length){if(again.length){q=again.splice(0);idx=0}else return finish()}cur=q[idx];shown=false;try{const k9='ln:'+u.id+':'+cur.i+'|'+cur.y;card.dataset.q30=k9;(window.__TMQR=window.__TMQR||new Map()).set(k9,{q:txq(cur.p),a:txq(cur.a),c:u.name||'',src:'🧠 مسار الحفظ'})}catch(e){}const n=Object.keys(first).length;
      const rv=E('button',{class:'p',onclick:reveal},'👀 اكشف الجواب');
      card.replaceChildren(E('div',{class:'mut'},(first[cur.i+'|'+cur.y]!=null?'🔁 مرة ثانية: ':'')+Math.min(n+1,tot)+' / '+tot),E('div',{class:'bar'},E('i',{style:'width:'+Math.round(n/tot*100)+'%'})),E('div',{class:'big'},cur.p),E('div',{class:'mut'},'قولها بصوت أو براسك قبل ما تكشف.'),E('div',{class:'row',style:'margin-top:10px'},rv,E('span',{class:'kb'},'(مسافة)')))};
    const reveal=()=>{if(shown)return;shown=true;const y=E('button',{class:'g',onclick:()=>mark(true)},'✅ عرفتها');const n=E('button',{class:'r',onclick:()=>mark(false)},'❌ ما عرفتها');
      card.lastChild.replaceWith(E('div',null,E('div',{class:'ans'},cur.a),E('div',{class:'row'},y,n,E('span',{class:'kb'},'(J = عرفتها · K = ما عرفتها)'))))};
    const mark=v=>{const key=cur.i+'|'+cur.y;if(first[key]==null){first[key]=v;try{const M=window.__TMMISS,tx=z=>typeof z==='string'?z:(z&&z.textContent)||'';if(M){if(v)M.hit('ln:'+u.id+':'+key,true);else M.add('ln:'+u.id+':'+key,{q:tx(cur.p),a:tx(cur.a),src:'🧠 مسار الحفظ',k:u.name||''})}}catch(e){}}if(!v)again.push(cur);idx++;draw()};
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
  body.append(E('div',{class:'mut',style:'padding:20px'},'⏳ بجهّز المسار…'));if(start==='free'){load().then(()=>free()).catch(()=>free())}else if(start==='auc'){load().then(()=>auction()).catch(()=>home())}else home()}
try{window.__TMANGQA=lnStoryQA;window.__TMLEARN=lnOpen;window.__TMFREE=()=>lnOpen(null,'free');window.__TMLEARNX={units:()=>{LNU=null;return lnUnits()},items:unitItems,grade:lnGrade}}catch(e){}
})();
