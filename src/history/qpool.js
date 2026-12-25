/* 🪶 مجموعة تدريب خفيفة (25/12): البنك فيه +300 ألف سؤال، وتحميلهم كلهم كان بياخد حوالي 400 ميجا من الذاكرة، فسفاري كان يعمل ريفريش.
   هون بنمرّ على البنك باب باب وبنرميه من الذاكرة، وبنحتفظ بس بـ: كل سؤال جاوبته أو حفظته + أحسن الأسئلة من كل نمط (المشهور والحديث أول، مع خلط).
   البنك نفسه ما بينلمس. المجموعة محفوظة بقاعدة لحالها (q30pool، مش من النسخة الاحتياطية)، وبتتجدد كل يومين أو لما البنك يتغيّر.
   اللي بدو باب كامل (خريطة التغطية، التركيز على باب، البحث) بيقرا بابه بس: plPick / eachDeck. */
let PBASE=null,PLP=null,PLI=null,PLX=[],PLT=0;
function plDb(){return new Promise(r=>{let q;try{q=indexedDB.open('q30pool',1)}catch(e){r(null);return}q.onupgradeneeded=()=>q.result.createObjectStore('p');q.onsuccess=()=>r(q.result);q.onerror=()=>r(null)})}
async function plKv(k,v){const d=await plDb();if(!d)return null;try{return await new Promise(r=>{const o=d.transaction('p',v===undefined?'readonly':'readwrite').objectStore('p');const q=v===undefined?o.get(k):o.put(v,k);q.onsuccess=()=>r(v===undefined?q.result||null:true);q.onerror=()=>r(null)})}catch(e){return null}finally{d.close()}}
const plIds=()=>[...new Set((META&&META.decks||[]).flatMap(d=>d.dids||[d.id]))].filter(id=>id!=='SAVED:car');
const plOk=q=>!isBad(q.i)&&!(q.ob&&!(ST&&ST.obsc));
async function eachDeck(fn,ids){let t=Date.now();for(const id of ids||plIds()){const qs=await kv('bank',id).catch(()=>null);if(qs&&fn(qs,id)===false)return;if(Date.now()-t>30){await new Promise(r=>setTimeout(r,8));t=Date.now()}}}
/* أصغر «cap» حسب الدرجة، بدون ما نكبّر المصفوفة */
function plTop(cap){let L=[];const cut=()=>{L.sort((a,b)=>a[0]-b[0]);L.length=Math.min(L.length,cap)};return{add(s,q){L.push([s,q]);if(L.length>cap*2+40)cut()},all(){cut();return L.map(x=>x[1])}}}
async function plScan(){const DM=simDeckMap(),ob=!!(ST&&ST.obsc),at=META.at,B=new Map(),keep=[],cnt={},pat={};PDM=null;
  const CAP=(k,v)=>k==='b'?(v<=1?260:v===2?200:130):k==='l'?120:k==='r'?900:200,put=(k,cap,s,q)=>{let b=B.get(k);if(!b)B.set(k,b=plTop(cap));b.add(s,q)};
  await eachDeck(qs=>{for(const q of qs){if(!q||(q.ob&&!ob))continue;const d=DM[q.d],p=patOf(q,pDeck(q.d))||0,v=q.v||2,nm=d?d.name:'أخرى';if(p)pat[p]=(pat[p]||0)+1;
    if(q.k==='b'){const c=cnt[nm]||(cnt[nm]={}),dc=simDec(q.y)||'—';c[dc]=(c[dc]||0)+1}
    if(SRS[q.i]||isFav(q.i)){keep.push(q);continue}if(isBad(q.i))continue;
    const y=yKey(q.y)||2000,s=(q.big?-4:0)+(y<1980?6:y<1995?3:0)+Math.random()*10;
    put(q.k+'|'+(q.k==='b'||q.k==='l'?p:'')+'|'+(q.k==='b'?v:''),CAP(q.k,v),s,q);if(q.k==='b')put('n|'+nm,6,s,q)}});
  const S=new Map();keep.forEach(q=>S.set(q.i,q));B.forEach(b=>b.all().forEach(q=>S.set(q.i,q)));return{at,ob,t:Date.now(),qs:[...S.values()],cnt,pat}}
const plFresh=c=>!!(c&&META&&c.at===META.at&&c.ob===!!(ST&&ST.obsc)&&Array.isArray(c.qs)&&c.qs.length);
async function plLoad(){if(plFresh(PBASE))return PBASE;if(PLP)return PLP;
  PLP=(async()=>{let c=await plKv('pool');if(!plFresh(c)){c=await plScan();PLX=[];await plKv('pool',c);await plKv('x',{at:c.at,qs:[]})}
    else{const x=await plKv('x');if(x&&x.at===c.at&&Array.isArray(x.qs)){PLX=x.qs;const S=new Set(c.qs.map(q=>q.i));x.qs.forEach(q=>{if(!S.has(q.i))c.qs.push(q)})}plRenew(c)}
    PBASE=c;PLI=new Set(c.qs.map(q=>q.i));return c})();try{return await PLP}finally{PLP=null}}
/* تجديد هادي للمرة الجاي: بعد دقيقة، وبس إذا الشاشة مفتوحة وما في تجهيز */
function plRenew(c){if(PLT||Date.now()-(c.t||0)<2*DAY)return;PLT=setTimeout(async()=>{PLT=0;if(document.hidden||ABP||ABM||!ROOT||!ROOT.isConnected)return;try{const n=await plScan();if(META&&n.at===META.at){await plKv('pool',n);await plKv('x',{at:n.at,qs:[]})}}catch(e){}},60000)}
/* سؤال انعرض من باب كامل ومش بالمجموعة ← بينضاف، عشان المراجعة تلاقيه */
let PLS=0;function plSee(q){if(!PBASE||!PLI||!q||!q.i||q.d==='SAVED:car'||PLI.has(q.i)||!q.k)return;PLI.add(q.i);PBASE.qs.push(q);if(ALLQ&&!ALLQ.includes(q))ALLQ.push(q);PLX.push(q);clearTimeout(PLS);PLS=setTimeout(()=>{plKv('x',{at:PBASE.at,qs:PLX.slice(-3000)}).catch(()=>{})},2500)}
/* باب كامل (أو أبواب): كل اللي جاوبته + عيّنة من الباقي */
async function plPick(names,f,cap){const DM=simDeckMap(),set=new Set(names),ids=plIds().filter(id=>set.has(DM[id]?DM[id].name:'أخرى')),mine=[];let rest=[],n=0;cap=cap||1500;
  await eachDeck(qs=>{for(const q of qs){if(!plOk(q)||!f(q))continue;if(SRS[q.i]){mine.push(q);continue}n++;if(rest.length<cap)rest.push(q);else{const r=Math.random()*n|0;if(r<cap)rest[r]=q}}},ids);
  if(set.has('🔖 مسيرات حفظتها'))(SAVEDQ||[]).forEach(q=>{if(plOk(q)&&f(q))mine.push(q)});return mine.concat(rest)}
