/* ===== 📝 دفتر الأغلاط الموحّد (24/12): أي مدرّب بيسجّل فيه السؤال اللي ما عرفته، وبيرجعلك بكرا ← بعد 3 أيام ← أسبوع ← 3 أسابيع =====
   window.__TMMISS = {add(key,{q,a,src,k}), hit(key,ok), list(), due()} — محفوظ بـtm-30 kv 'missBook' (بيتزامن، كل سؤال إله at). */
(function(){if(window.__TMMISS)return;
const STEP=[1,3,7,21],DAY=864e5;
function db(){return new Promise(res=>{let r;try{r=indexedDB.open('tm-30')}catch(e){res(null);return}r.onupgradeneeded=()=>{const d=r.result;['bank','kv','img'].forEach(n=>{if(!d.objectStoreNames.contains(n))d.createObjectStore(n)})};r.onsuccess=()=>res(r.result);r.onerror=()=>res(null)})}
async function kv(k,v){const d=await db();if(!d)return undefined;try{if(!d.objectStoreNames.contains('kv'))return undefined;return await new Promise(res=>{const t=d.transaction('kv',v===undefined?'readonly':'readwrite');const q=v===undefined?t.objectStore('kv').get(k):t.objectStore('kv').put(v,k);t.oncomplete=()=>res(q.result);t.onerror=t.onabort=()=>res(undefined)})}finally{d.close()}}
let C=null,CT=0;const load=async()=>{if(!C||Date.now()-CT>15000){C=(await kv('missBook'))||{};CT=Date.now()}return C};const save=async()=>{await kv('missBook',C);CT=Date.now()};
async function add(key,o){if(!key||!o||!o.q)return null;await load();const x=C[key]||{n:0};x.q=o.q;x.a=o.a||x.a||'';x.src=o.src||x.src||'';x.k=o.k||x.k||'';x.n=(x.n||0)+1;x.box=0;x.done=0;x.at=Date.now();x.due=Date.now()+STEP[0]*DAY;C[key]=x;await save();return x}
async function hit(key,ok){await load();const x=C[key];if(!x)return null;if(ok){x.box=(x.box||0)+1;if(x.box>=STEP.length){x.done=1;x.due=0}else x.due=Date.now()+STEP[x.box]*DAY}else{x.n=(x.n||0)+1;x.box=0;x.done=0;x.due=Date.now()+STEP[0]*DAY}x.at=Date.now();await save();return x}
async function list(){await load();return Object.keys(C).map(k=>Object.assign({key:k},C[k]))}
async function due(){const L=await list();const now=Date.now();return L.filter(x=>!x.done&&x.due&&x.due<=now)}
window.__TMMISS={add,hit,list,due,STEP,reload:()=>{C=null}};
})();
