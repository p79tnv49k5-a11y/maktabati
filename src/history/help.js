/* ===== ✏️ ساعدني (24/12): شفت غلط أو إشي بغلّب؟ كبسة وبتكمّل تدريبك =====
   الزر العائم ✏️ (بـshot.js) ← __TMHELP(): بتكبس على الغلط نفسه، وبتختار شو نوعه. الاسم بيتصلّح فورًا بكل المكتبة، والسؤال الغلط بيختفي، وكل ملاحظة
   بتنبعت لحالها على ريبو المزامنة الخاص (فرع notes، ملف inbox/…json) وبتتصلّح لما يقول «صلّح». __TMNDONE (notes_done.js) = الملاحظات اللي انصلحت.
   المكتبة بتسجّل لحالها كمان: أخطاء الكود، والريفريش المفاجئ، والأسماء اللي ما إلها عربي معروف (autoNames).
   المحفوظ بـtm-30 kv: notes {id:{…,at}} · txtFix {غلط:{v,at,id}} · qHide {بصمة:{at,q}} · autoNames {اسم:{n,at}} — كلهم بيتزامنوا. */
(function(){if(window.__TMHELP)return;
const D=document,ZX='2147483647',DAY=864e5;
const has=x=>/[\u0600-\u06FF]/.test(x||'');
const sp=t=>String(t==null?'':t).replace(/\s+/g,' ').trim();
const nz=t=>String(t||'').toLowerCase().normalize('NFD').replace(/[\u064B-\u065F\u0670\u0300-\u036f\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/[^a-z0-9\u0600-\u06FF]+/g,' ').trim();
const hsh=t=>{let h=0;const s=nz(t);for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return (h>>>0).toString(36)};
function db(){return new Promise(res=>{let r;try{r=indexedDB.open('tm-30')}catch(e){res(null);return}r.onupgradeneeded=()=>{const d=r.result;['bank','kv','img'].forEach(n=>{if(!d.objectStoreNames.contains(n))d.createObjectStore(n)})};r.onsuccess=()=>res(r.result);r.onerror=()=>res(null)})}
async function kv(k,v){const d=await db();if(!d)return undefined;try{if(!d.objectStoreNames.contains('kv'))return undefined;return await new Promise(res=>{const t=d.transaction('kv',v===undefined?'readonly':'readwrite');const q=v===undefined?t.objectStore('kv').get(k):t.objectStore('kv').put(v,k);t.oncomplete=()=>res(q.result);t.onerror=t.onabort=()=>res(undefined)})}finally{d.close()}}
/* كل خزنة: قراية من جديد ودمج (الأحدث بـat) قبل كل حفظ، عشان المزامنة والجهاز الثاني ما يضيّعوا إشي */
const Box=k=>{let C=null;const load=async f=>{if(!C||f){C=(await kv(k))||{}}return C};const save=async()=>{const cur=(await kv(k))||{};for(const x in cur)if(!C[x]||(cur[x].at||0)>(C[x].at||0))C[x]=cur[x];await kv(k,C)};return {load,save,get:()=>C||{}}};
const NT=Box('notes'),FX=Box('txtFix'),QH=Box('qHide'),AN=Box('autoNames');
const DONE=()=>window.__TMNDONE||{};
const dev=()=>{const u=navigator.userAgent||'';return /iPad|Macintosh/.test(u)&&navigator.maxTouchPoints>1?'آيباد':/iPhone/.test(u)?'آيفون':'جهاز'};
const E=(t,a,...k)=>{const e=D.createElement(t);if(a)for(const x in a){if(x==='class')e.className=a[x];else if(x.startsWith('on'))e[x]=a[x];else if(a[x]!=null&&a[x]!==false)e.setAttribute(x,a[x])}k.flat(9).forEach(c=>{if(c==null||c===false)return;e.append(c.nodeType?c:String(c))});return e};

/* ---------- ① تصليح النص فورًا بكل المكتبة ---------- */
let RX=null,MP={};const ROOTS=new Set(),SEEN=new WeakSet(),LAST=new WeakMap();
const esc=t=>t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
function fixText(t){if(!RX||!t)return t;return String(t).replace(RX,(m,a,b,c,off,str)=>{const v=MP[c];if(!v)return m;const i=v.indexOf(c);if(i>=0&&v!==c){const st=off+a.length+b.length-i;if(st>=0&&str.substr(st,v.length)===v)return m}return a+b+v})}
function fixNode(n){const v=n.nodeValue;if(!v||LAST.get(n)===v)return;const p=n.parentNode;if(p&&/^(STYLE|SCRIPT|TEXTAREA)$/.test(p.nodeName))return;const w=fixText(v);if(w!==v){LAST.set(n,w);n.nodeValue=w}}
function walk(r){if(!RX)return;if(r.nodeType===3){fixNode(r);return}if(r.nodeType!==1&&r.nodeType!==11&&r.nodeType!==9)return;const w=(r.ownerDocument||r).createTreeWalker(r,4);let n;const L=[];while((n=w.nextNode()))L.push(n);L.forEach(fixNode)}
function watch(root){if(SEEN.has(root))return;SEEN.add(root);walk(root);try{new MutationObserver(ms=>{if(!RX)return;for(const m of ms){if(m.type==='characterData')fixNode(m.target);else m.addedNodes.forEach(walk)}}).observe(root,{childList:true,subtree:true,characterData:true})}catch(e){}}
window.__TMTXFIX=walk;
function arm(){if(!RX)return;ROOTS.forEach(r=>{const x=r.deref?r.deref():r;if(x)watch(x);else ROOTS.delete(r)})}
const keep=r=>{ROOTS.add(typeof WeakRef==='function'?new WeakRef(r):r);if(RX)watch(r)};
(function hook(){const P=Element.prototype,o=P.attachShadow;if(!o||o.__tmh)return;const f=function(i){const r=o.call(this,i);try{if(this.id!=='tm-help')keep(r)}catch(e){}return r};f.__tmh=1;P.attachShadow=f;
  const scan=n=>{n.querySelectorAll('*').forEach(e=>{if(e.shadowRoot&&e.id!=='tm-help'){keep(e.shadowRoot);scan(e.shadowRoot)}})};try{scan(D)}catch(e){}})();
async function build(){const M=await FX.load(true),dn=DONE();MP={};for(const k in M){const x=M[k];if(!x||!x.v||x.off||(x.id&&dn[x.id]))continue;MP[k]=x.v}const K=Object.keys(MP).sort((a,b)=>b.length-a.length);RX=K.length?new RegExp('(^|[^\\u0600-\\u06FF\\w])((?:و|ف)?(?:ب|ل|ك)?(?:ال|ل)?)('+K.map(esc).join('|')+')(?![\\u0600-\\u06FF\\w])','g'):null;
  if(RX){ROOTS.forEach(r=>{const x=r.deref?r.deref():r;if(x&&SEEN.has(x))walk(x)});arm()}
  /* القارئ بيقرا من البيانات مش من الشاشة، فبنصلّح النص قبل ما يقراه */
  const RD=window.__TMREAD;if(RD&&RD.play&&!RD.play.__tmh){const o=RD.play;const f=function(P,a){try{if(RX&&Array.isArray(P))P=P.map(x=>x&&x.t?Object.assign({},x,{t:fixText(x.t)}):x)}catch(e){}return o.call(this,P,a)};f.__tmh=1;RD.play=f}}
window.__TMFIXT=t=>fixText(t);

/* ---------- ② الأسئلة المخفية ---------- */
let HS=new Set();const hLoad=async()=>{const M=await QH.load(true);const dn=DONE();const K=Object.keys(M).filter(k=>M[k]&&!M[k].off&&!(M[k].id&&dn[M[k].id]));HS=new Set(K);/* الاسم انكتب أصح بعدها (unify)؟ بنخبّي السؤال بالكتابة الجديدة كمان */if(window.__TMUNIQ)K.forEach(k=>{if(!M[k].q)return;const u=window.__TMUNIQ(M[k].q);if(u!==M[k].q)HS.add(hsh(u))})};
window.__TMQHID=q=>HS.size>0&&HS.has(hsh(q));
async function hideQ(q,id,on){const k=hsh(q);if(!k)return;await QH.load();QH.get()[k]={at:Date.now(),q:sp(q).slice(0,200),id,off:on===false?1:0};await QH.save();await hLoad()}

/* ---------- ③ الملاحظات وإرسالها ---------- */
async function addNote(o){await NT.load();const id=(o&&o.id)||Date.now().toString(36)+Math.random().toString(36).slice(2,5);const n=Object.assign({id,at:Date.now(),dev:dev(),bld:window.__TMBUILD||''},o);NT.get()[id]=n;await NT.save();soon();return n}
async function setNote(id,p){await NT.load();const n=NT.get()[id];if(!n)return;Object.assign(n,p,{at:Date.now()});await NT.save();if(p.up==null)soon()}
const b64=s=>{const b=new TextEncoder().encode(s);let r='';for(let i=0;i<b.length;i+=8192)r+=String.fromCharCode.apply(null,b.subarray(i,i+8192));return btoa(r)};
let FT=0,BUSY=0,LSTAT='';const soon=ms=>{clearTimeout(FT);FT=setTimeout(()=>{flush().catch(()=>{})},ms||7000)};
async function ensure(S,R){const r=await S.gh(R+'/git/ref/heads/notes',{ok404:1});if(r)return;const t=await S.gh(R+'/git/trees',{method:'POST',body:{tree:[{path:'README.md',mode:'100644',type:'blob',content:'صندوق ملاحظات «مكتبتي» (بيتعبّى لحاله من زر ✏️)'}]}});const c=await S.gh(R+'/git/commits',{method:'POST',body:{message:'صندوق الملاحظات',tree:t.sha,parents:[]}});try{await S.gh(R+'/git/refs',{method:'POST',body:{ref:'refs/heads/notes',sha:c.sha}})}catch(e){if(e.status!==422)throw e}}
const pend=()=>Object.values(NT.get()).filter(n=>n&&!(n.up>=n.at));
async function flush(){if(BUSY)return 'busy';const S=window.__TMSY;if(!S)return LSTAT='notok';BUSY=1;try{await S.load();if(!S.tk())return LSTAT='notok';await NT.load(true);const P=pend().slice(0,200);await AN.load();const A=Object.entries(AN.get()).filter(([k,v])=>v&&!v.up).sort((a,b)=>b[1].n-a[1].n).slice(0,400);if(!P.length&&A.length<25)return LSTAT='ok';
    const me=await S.gh('/user');const R='/repos/'+me.login+'/'+S.repo;await ensure(S,R);const now=Date.now();const day=new Date(now).toISOString().slice(0,10);
    for(const n of P){if(!n.img||n.off)continue;const d=await img(n.id);if(!d)continue;const f='inbox/'+day+'/'+n.id+'.jpg';try{await S.gh(R+'/contents/'+f,{method:'PUT',body:{message:'📷 صورة ملاحظة',content:String(d).split(',')[1],branch:'notes'}})}catch(e){if(e.status!==422)throw e}n.file=f;await img(n.id,null)}
    const body={v:1,at:now,dev:dev(),bld:window.__TMBUILD||'',notes:P,names:A.map(([k,v])=>[k,v.n])};try{if(window.__TMCOACHST)body.coach=await window.__TMCOACHST()}catch(e){}
    await S.gh(R+'/contents/inbox/'+day+'/'+now.toString(36)+'.json',{method:'PUT',body:{message:'✏️ '+P.length+' ملاحظة من '+dev(),content:b64(JSON.stringify(body)),branch:'notes'}});
    P.forEach(n=>{const c=NT.get()[n.id];if(c&&c.at===n.at){c.up=now;c.at=now}});await NT.save();if(A.length){A.forEach(([k])=>{AN.get()[k].up=now;AN.get()[k].at=now});await AN.save()}return LSTAT='ok'}
  catch(e){LSTAT='err: '+(e&&e.message||e);soon(5*6e4);return LSTAT}finally{BUSY=0}}
window.__TMNFLUSH=flush;

/* ---------- ④ المكتبة بتبلّغ لحالها ---------- */
const topR=()=>{try{return window.__TMTOPROOT?window.__TMTOPROOT():null}catch(e){return null}};
const mineErr=e=>{const s=String(e&&(e.stack||e.message)||e||'');return /eval code|<anonymous>|eval at|__TM|blob:/.test(s)};
const EC={};let EN=0;async function auto(t,msg,x){const k=t+hsh(msg);if(EC[k]||EN>=15)return;EC[k]=1;EN++;await NT.load();const old=Object.values(NT.get()).find(n=>n&&n.auto&&n.t===t&&n.txt===msg&&Date.now()-n.at<3*DAY);if(old)return;const r=topR();await addNote(Object.assign({t,auto:1,txt:String(msg).slice(0,300),ctx:{h:r?r.id||'':'',ti:r?title(r):''}},x||{}))}
addEventListener('error',e=>{try{if(!e.error||!mineErr(e.error)||!topR())return;auto('err',String(e.error.message||e.message),{st:String(e.error.stack||'').slice(0,700)})}catch(x){}});
addEventListener('unhandledrejection',e=>{try{const r=e.reason;if(!r||!mineErr(r)||!topR())return;const m=String(r.message||r);if(/HUMAN|BUSY|NOID|AbortError|Load failed|Failed to fetch|NetworkError|نت/.test(m))return;auto('err',m,{st:String(r.stack||'').slice(0,700)})}catch(x){}});
/* نبض: إذا الصفحة ماتت وإنت جوّا أداة (بدون خروج عادي) بنعرف إنه صار ريفريش مفاجئ، ووين كنت */
const AL='tmAlive';let WAS=null,GONE=0;try{WAS=JSON.parse(localStorage.getItem(AL)||'null');localStorage.removeItem(AL)}catch(e){}
const beat=()=>{if(GONE)return;try{const r=topR();if(!r){localStorage.removeItem(AL);return}localStorage.setItem(AL,JSON.stringify({t:Date.now(),h:r.id||'',ti:title(r).slice(0,90),bg:D.hidden?1:0}))}catch(e){}};
setInterval(beat,4000);D.addEventListener('visibilitychange',()=>{beat();if(D.hidden)flush().catch(()=>{})});addEventListener('pagehide',()=>{GONE=1;try{localStorage.removeItem(AL)}catch(e){}});addEventListener('pageshow',()=>{GONE=0});
if(WAS&&WAS.h&&Date.now()-WAS.t<6*36e5&&!WAS.bg)setTimeout(()=>{addNote({t:'crash',auto:1,txt:'ريفريش مفاجئ وإنت بـ«'+(WAS.ti||WAS.h)+'»',ctx:{h:WAS.h,ti:WAS.ti},when:WAS.t}).catch(()=>{})},3000);
window.__TMWAS=()=>WAS;
/* الأسماء اللي طلعت بتحويل حرفي (autoAr) */
const AQ=new Map();window.__TMANQ=n=>{if(AQ.size<4000||AQ.has(n))AQ.set(n,(AQ.get(n)||0)+1)};
setInterval(async()=>{if(AQ.size<1)return;const L=[...AQ];AQ.clear();await AN.load();const M=AN.get(),F=window.__TMARFIX||{};let c=0;for(const [n,k] of L){if(F[n]||!/[A-Za-z]/.test(n)||n.length>60)continue;if(!M[n]&&Object.keys(M).length>6000)continue;M[n]={n:((M[n]||{}).n||0)+k,at:Date.now(),up:(M[n]||{}).up||0};c++}if(c)await AN.save()},90000);

/* ---------- ⑤ الواجهة ---------- */
const ROOTQ=r=>r?(r.shadowRoot||(r.tagName==='IFRAME'?r.contentDocument:r)):D;
function title(r){try{const R=ROOTQ(r);const vis=e=>{const b=e.getBoundingClientRect();return b.width>0&&b.height>0};const qp=[...R.querySelectorAll('.qp')].pop();const h=(qp&&qp.querySelector('.ph b'))||[...R.querySelectorAll('h1,.top b,.top .t,.ttl,h2,h3')].find(e=>vis(e)&&sp(e.textContent).length>2);return h?sp(h.textContent).slice(0,120):''}catch(e){return ''}}
const CSS=':host{all:initial}*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}.f{font:16px/1.55 -apple-system,system-ui,"Segoe UI",Tahoma,sans-serif;direction:rtl;color:#10231c}'
 +'button{font:inherit;cursor:pointer;border:1px solid #cfe0d8;background:#fff;color:#10231c;border-radius:12px;padding:8px 12px}'
 +'.bar{position:fixed;bottom:0;left:0;right:0;z-index:3;background:#ffd54a;color:#3b2a00;display:flex;gap:7px;align-items:center;padding:8px 12px calc(8px + env(safe-area-inset-bottom,0px));box-shadow:0 -4px 16px rgba(0,0,0,.25);white-space:nowrap}.bar b{flex:1;font-size:18px}.bar button{border-color:rgba(0,0,0,.25);background:rgba(255,255,255,.75);font-weight:700;font-size:15px}'
 +'.fr{position:fixed;inset:0;border:4px solid #ffd54a;pointer-events:none;z-index:2}.hl{position:fixed;border:3px solid #e8590c;border-radius:8px;background:rgba(232,89,12,.12);pointer-events:none;z-index:1}'
 +'.bk{position:fixed;inset:0;background:rgba(8,20,16,.45);z-index:4}.sh{position:fixed;left:0;right:0;bottom:0;z-index:5;background:#f6fbf8;border-radius:20px 20px 0 0;padding:12px 14px calc(16px + env(safe-area-inset-bottom,0px));max-height:82vh;overflow:auto;-webkit-overflow-scrolling:touch;box-shadow:0 -8px 30px rgba(0,0,0,.25);max-width:760px;margin:0 auto}.sh.up{bottom:auto;top:0;border-radius:0 0 20px 20px;padding-top:calc(12px + env(safe-area-inset-top,0px))}'
 +'.hd{display:flex;gap:8px;align-items:center;margin-bottom:8px}.hd b{flex:1;font-size:19px}.hd button{padding:5px 12px;font-size:15px}.wd{background:#fff;border:1px solid #dbe9e2;border-radius:14px;padding:8px 10px;font-size:18px;line-height:2;max-height:26vh;overflow:auto}.wd span{padding:3px 5px;border-radius:8px;cursor:pointer}.wd span.on{background:#ffd54a;font-weight:800}'
 +'.mut{color:#54695f;font-size:14px;margin:6px 2px}.g{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}.g button{font-size:17px;font-weight:800;padding:13px 8px;border-radius:14px}.g button small{display:block;font-weight:500;font-size:12.5px;color:#54695f}.g button.a{background:#e7f5ee;border-color:#1f6b46}.g button.b{background:#fdecea;border-color:#e0a49c}'
 +'input,textarea{font:inherit;font-size:18px;width:100%;border:2px solid #1f6b46;border-radius:12px;padding:10px 12px;background:#fff;color:#10231c;direction:rtl}textarea{min-height:84px}.sg{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0}.sg button{border-radius:999px;font-weight:700;padding:6px 14px;background:#fff8e1;border-color:#e2c258}.go{background:#1f6b46!important;color:#fff!important;border-color:#1f6b46!important;font-weight:800;font-size:18px;padding:11px 18px;width:100%;margin-top:8px}'
 +'.dr{position:fixed;inset:0;z-index:5;background:#10231c;display:flex;flex-direction:column;gap:8px;padding:calc(8px + env(safe-area-inset-top,0px)) 10px calc(10px + env(safe-area-inset-bottom,0px))}.dr .cv{flex:1 1 0;min-height:0;display:flex;align-items:center;justify-content:center}.dr button{white-space:nowrap}.go2{background:#ffd54a!important}'
 +'.ts{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(96px + env(safe-area-inset-bottom,0px));background:#10231c;color:#fff;border-radius:999px;padding:9px 16px;z-index:6;font-size:16px;display:flex;gap:10px;align-items:center;white-space:nowrap;box-shadow:0 6px 20px rgba(0,0,0,.3)}.ts button{background:transparent;border:0;color:#ffd54a;font-weight:800;padding:0}';
let H=null,W=null,TT=0;
function ui(){if(!H||!H.isConnected){H=D.createElement('div');H.id='tm-help';H.style.cssText='position:fixed;top:0;left:0;width:0;height:0;z-index:'+ZX;D.documentElement.appendChild(H);const R=H.attachShadow({mode:'open'});W=E('div',{class:'f'});R.append(E('style',null,CSS),W)}else D.documentElement.appendChild(H);return W}
const clr=()=>{if(W)W.replaceChildren()};
function toast(t,undo){ui();[...W.querySelectorAll('.ts')].forEach(x=>x.remove());const e=E('div',{class:'ts'},t,undo?E('button',{onclick:async()=>{e.remove();try{await undo()}catch(x){}toast('رجع زي ما كان')}},'↩️ رجّع'):null);W.append(e);clearTimeout(TT);TT=setTimeout(()=>e.remove(),undo?6000:2600)}
const hold=v=>{window.__TMHOLD=v?1:0;window.__TMHELPON=v?1:0;try{window.__TMFABT&&window.__TMFABT()}catch(e){}};

/* الكلمة اللي تحت الإصبع، والسطر/الكرت اللي حواليها */
const cr=(n,a,b)=>{const r=n.ownerDocument.createRange();if(a==null)r.selectNodeContents(n);else{r.setStart(n,a);r.setEnd(n,b)}return [...r.getClientRects()]};
const inR=(L,x,y,p)=>L.some(q=>x>=q.left-p&&x<=q.right+p&&y>=q.top-p&&y<=q.bottom+p);
function wordAt(el,x,y){const w=el.ownerDocument.createTreeWalker(el,4);let n,c=0;while((n=w.nextNode())&&c++<1500){if(!n.nodeValue.trim()||!inR(cr(n),x,y,3))continue;const rx=/\S+/g;let m;while((m=rx.exec(n.nodeValue)))if(inR(cr(n,m.index,m.index+m[0].length),x,y,3))return {n,i:m.index,w:m[0]}}return null}
const up=e=>e.parentElement||(e.getRootNode&&e.getRootNode().host)||null;
function words(el){const w=el.ownerDocument.createTreeWalker(el,4);const L=[];let n;while((n=w.nextNode())){if(/^(STYLE|SCRIPT)$/.test(n.parentNode.nodeName)||!n.nodeValue.trim())continue;if(!n.parentNode.getClientRects().length||n.parentNode.classList.contains('hint'))continue;const rx=/\S+/g;let m;while((m=rx.exec(n.nodeValue)))L.push({n,i:m.index,w:m[0]});L.push(null)}return L}
function context(el,x,y){const hit=wordAt(el,x,y);let b=hit?hit.n.parentElement:el;for(let k=0;k<6&&b;k++){const t=sp(b.textContent);const d=getComputedStyle(b).display;if(t.length>=14&&!/^inline/.test(d))break;const p=b.parentElement;if(!p||sp(p.textContent).length>420)break;b=p}
  let W0=b?words(b):[];let ix=hit?W0.findIndex(o=>o&&o.n===hit.n&&o.i===hit.i):-1;if(W0.length>90){const a=Math.max(0,(ix<0?0:ix)-40);W0=W0.slice(a,a+90);ix=hit?W0.findIndex(o=>o&&o.n===hit.n&&o.i===hit.i):-1}
  let card=b;for(let k=0;k<8&&card;k++){const l=sp(card.textContent).length;const p=up(card);if(l>=120||!p||sp(p.textContent).length>1600)break;card=p}
  const cr0=[];let a=b;for(let k=0;k<14&&a&&cr0.length<4;k++){let s=a.previousElementSibling;for(let j=0;j<40&&s;j++,s=s.previousElementSibling){if(/^(H1|H2|H3|H4|SUMMARY)$/.test(s.tagName)){const t=sp(s.textContent).slice(0,90);if(t&&!cr0.includes(t))cr0.push(t);break}}if(a.tagName==='DETAILS'){const s2=a.querySelector('summary');const t=s2&&sp(s2.textContent).slice(0,90);if(t&&!cr0.includes(t))cr0.push(t)}a=a.parentElement}
  const la=[];a=el;for(let k=0;k<7&&a;k++){const g=[a].concat(k<4?[...(a.querySelectorAll?a.querySelectorAll('img[alt],[title]'):[])].slice(0,6):[]);g.forEach(q=>{if(!q.getAttribute)return;['alt','title','data-n','data-name','data-k','data-id','data-key'].forEach(t=>{const v=q.getAttribute(t);if(v&&/[A-Za-z0-9]/.test(v)&&!has(v)&&la.length<8&&!la.includes(v.slice(0,70)))la.push(v.slice(0,70))})});a=up(a)}
  /* السؤال المفتوح (تحدي 30 / المنهاج / الاختبار / مسار الحفظ) */
  let q=null;a=el;for(let k=0;k<14&&a&&!q;k++){const f=a.dataset&&a.dataset.q30?[a]:(a.querySelectorAll?[...a.querySelectorAll('[data-q30]')]:[]);const ids=[...new Set(f.map(z=>z.dataset.q30))];if(ids.length===1){const id=ids[0];const o=(window.__TMQR&&window.__TMQR.get(id))||null;q=Object.assign({i:id},o||{})}else if(ids.length>1)break;a=up(a)}
  return {W:W0,ix,b,card:card?sp(card.innerText||card.textContent).slice(0,900):'',cr:cr0,la,q}}

let PK=null;
function stopPick(late){if(!PK)return;const p=PK;PK=null;p.off(late);[...W.querySelectorAll('.bar,.fr,.hl')].forEach(x=>x.remove())}
function pick(){const root=topR();ui();clr();stopPick();hold(1);
  const info={h:root?root.id||'':'',ti:root?title(root):''};
  W.append(E('div',{class:'fr'}),E('div',{class:'bar'},E('b',null,'👇 اكبس على الغلط'),E('button',{onclick:()=>shotPick(info)},'🖼 صورة'),E('button',{onclick:()=>{stopPick();sheet({W:[],ix:-1,cr:[],la:[],card:'',q:null},info,'idea')}},'💡'),E('button',{'aria-label':'ملاحظاتي',onclick:()=>{stopPick();list()}},'📋'),E('button',{onclick:()=>{stopPick();hold(0)}},'✕')));
  const wins=[window];(function fr(n,k){if(!n||k>3)return;n.querySelectorAll('*').forEach(e=>{if(e.shadowRoot&&e!==H)fr(e.shadowRoot,k+1);if(e.tagName==='IFRAME'){try{if(e.contentWindow&&e.contentDocument)wins.push(e.contentWindow)}catch(x){}}})})(root?(root.shadowRoot||root):D,0);
  let d0=null;const mine=e=>{try{return e.composedPath().includes(H)}catch(x){return false}};
  const down=e=>{if(mine(e))return;e.stopImmediatePropagation();if(e.isPrimary===false)return;d0={x:e.clientX,y:e.clientY,t:Date.now()}};
  const upF=e=>{if(mine(e))return;e.stopImmediatePropagation();if(!d0)return;const mv=Math.hypot(e.clientX-d0.x,e.clientY-d0.y),dt=Date.now()-d0.t;d0=null;if(mv>12||dt>1200)return;let el=e.composedPath()[0];if(el&&el.nodeType===3)el=el.parentElement;if(!el||!el.getBoundingClientRect)return;const c=context(el,e.clientX,e.clientY);stopPick(true);/* الكبسة نفسها بتولّد click بعد لحظة: بنستنى لتروح */setTimeout(()=>sheet(c,info,''),90)};
  const can=()=>{d0=null};const stop=e=>{if(mine(e))return;e.stopImmediatePropagation();if(e.type==='click'||e.type==='mousedown'||e.type==='dblclick')e.preventDefault()};const key=e=>{if(e.key==='Escape'){e.stopImmediatePropagation();stopPick();hold(0)}};
  const T1=['click','mousedown','mouseup','dblclick','touchstart','touchend','contextmenu'];
  wins.forEach(w=>{w.addEventListener('pointerdown',down,true);w.addEventListener('pointerup',upF,true);w.addEventListener('pointercancel',can,true);T1.forEach(t=>w.addEventListener(t,stop,{capture:true,passive:false}));w.addEventListener('keydown',key,true)});
  PK={off:late=>{wins.forEach(w=>{w.removeEventListener('pointerdown',down,true);w.removeEventListener('pointerup',upF,true);w.removeEventListener('pointercancel',can,true);w.removeEventListener('keydown',key,true)});const rm=()=>wins.forEach(w=>T1.forEach(t=>w.removeEventListener(t,stop,{capture:true})));if(late)setTimeout(rm,450);else rm()}}}

/* أسماء معروفة بالمكتبة قريبة من اللي مكتوب */
let NML=null;function nameList(){if(NML)return NML;const S=new Set();try{const X=window.__TMED&&window.__TMED.ix&&window.__TMED.ix();if(X)for(const k of X.keys()){const n=String(k).split('|')[0];if(has(n))S.add(n)}}catch(e){}try{Object.values(window.__TMARFIX||{}).forEach(n=>{if(has(n))S.add(n)})}catch(e){}try{(window.__TMARV?window.__TMARV():[]).forEach(n=>{if(has(n)&&n.length<40)S.add(n)})}catch(e){}/* واسم العيلة لحاله كمان */[...S].forEach(n=>{const w=n.split(/\s+/);if(w.length>1&&w.length<5){const l=w[w.length-1].replace(/[()«»]/g,'');if(l.length>3&&has(l))S.add(l)}});NML=[...S].map(n=>[n,nz(n)]);return NML}
const lev=(a,b,m)=>{if(Math.abs(a.length-b.length)>m)return 99;let p=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){const c=[i];let mn=i;for(let j=1;j<=b.length;j++){c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));if(c[j]<mn)mn=c[j]}if(mn>m)return 99;p=c}return p[b.length]};
function near(t){const z=nz(t);if(z.length<3)return [];const m=z.length<6?1:z.length<11?2:3;const out=[];for(const [n,k] of nameList()){if(n===t)continue;const d=k===z?0.5:lev(z,k,m);if(d<=m)out.push([d,n])}return out.sort((a,b)=>a[0]-b[0]||a[1].length-b[1].length).slice(0,5).map(x=>x[1])}
const trimP=t=>t.replace(/^[\s«»()\[\]"'،,.:؛؟?!·•\-—–*✅❌⚽🅰️]+|[\s«»()\[\]"'،,.:؛؟?!·•\-—–*]+$/gu,'');

function sheet(c,info,mode){ui();clr();hold(1);const sel=new Set(c.ix>=0?[c.ix]:[]);
  /* كبس على اسم: بناخذ الاسم كامل مش كلمة وحدة */
  if(c.ix>=0){const o=c.W[c.ix],S=c.W.map((x,i)=>x&&x.n===o.n?i:-1).filter(i=>i>=0);if(S.length<=4&&!S.some(i=>/[\d:؟?!،]/.test(c.W[i].w)))S.forEach(i=>sel.add(i))}const box=E('div');const sh=E('div',{class:'sh'});
  const close=()=>{clr();hold(0)};
  const selT=()=>trimP([...sel].sort((a,b)=>a-b).map(i=>c.W[i].w).join(' '));
  const allT=()=>sp(c.W.map(o=>o?o.w:'·').join(' ')).replace(/( ·)+/g,' ·').slice(0,700);
  const base=()=>({txt:allT(),sel:selT(),ctx:{h:info.h,ti:info.ti,cr:c.cr,la:c.la,card:c.card,q:c.q?{i:c.q.i,q:c.q.q,a:c.q.a,c:c.q.c,d:c.q.d,src:c.q.src}:undefined,w:innerWidth+'×'+innerHeight}});
  const qT=()=>c.q?(c.q.q||''):'';
  const hideNow=async id=>{if(!c.q)return;if(c.q.bad){try{c.q.bad(true)}catch(e){}}if(qT())await hideQ(qT(),id,true)};
  const unhide=async id=>{if(!c.q)return;if(c.q.bad){try{c.q.bad(false)}catch(e){}}if(qT())await hideQ(qT(),id,false)};
  const send=async(t,x,msg)=>{const n=await addNote(Object.assign({t},base(),x||{}));const hid=(t==='fact'||t==='dup'||t==='meh')&&c.q;if(hid)await hideNow(n.id);close();toast(msg||(hid?'✅ وصلت، والسؤال انشال':'✅ وصلتني، كمّل'),async()=>{await setNote(n.id,{off:1});if(hid)await unhide(n.id)})};
  const chips=c.W.length?E('div',{class:'wd'},c.W.map((o,i)=>o?[E('span',{class:sel.has(i)?'on':'',onclick:e=>{if(sel.has(i))sel.delete(i);else sel.add(i);e.target.classList.toggle('on',sel.has(i));if(cur)cur()}},o.w),' ']:null)):null;
  let cur=null;
  const inp=(ph,v,ar)=>{const i=ar?E('textarea',{placeholder:ph}):E('input',{placeholder:ph,enterkeyhint:'done',autocapitalize:'off',autocorrect:'off'});if(v)i.value=v;i.onfocus=()=>sh.classList.add('up');return i};
  const name=()=>{if(!sel.size&&c.W.length){box.replaceChildren(E('div',{class:'mut'},'اكبس فوق على الاسم الغلط (كل كلماته)'),E('button',{class:'go',onclick:()=>{if(sel.size)name()}},'التالي'));cur=()=>{if(sel.size)name()};return}
    const from=selT();const i=inp('الاسم زي ما بنلفظه',from);const sgB=E('div',{class:'sg'});const fill=()=>{const f=selT();if(i.dataset.f!==f){i.dataset.f=f;i.value=f}sgB.replaceChildren(...near(f).map(n=>E('button',{onclick:()=>{i.value=n;ok()}},n)))};
    const ok=async()=>{const f=selT(),v=sp(i.value);if(!f||!v||v===f){i.focus();return}const n=await addNote(Object.assign({t:'name'},base(),{from:f,to:v}));await FX.load();FX.get()[f]={v,at:Date.now(),id:n.id};await FX.save();await build();close();toast('✅ «'+v+'» تصلّح بكل المكتبة',async()=>{FX.get()[f]={v,at:Date.now(),id:n.id,off:1};await FX.save();await build();await setNote(n.id,{off:1})})};
    i.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter')ok()};cur=fill;fill();
    box.replaceChildren(E('div',{class:'mut'},'زيد كلمات الاسم من فوق إذا ناقص، واكتبه صح:'),i,sgB,E('button',{class:'go',onclick:ok},'💾 صلّحه بكل المكتبة'),others());const f0=i.onfocus;i.onfocus=()=>{f0();setTimeout(()=>{try{i.setSelectionRange(0,i.value.length)}catch(e){}},30)};setTimeout(()=>{try{i.focus()}catch(e){}},60)};
  const others=()=>E('div',null,E('div',{class:'mut',style:'margin-top:12px'},'الغلط مش بالاسم؟'),E('div',{class:'sg'},E('button',{onclick:()=>free('fact','شو الصح؟ (اختياري)')},'❌ المعلومة غلط'),E('button',{onclick:()=>send('dup')},'🔁 مكرر'),E('button',{onclick:()=>send('meh')},'👎 مش مهم'),E('button',{onclick:()=>bug()},'🐞 مش شغّال'),E('button',{onclick:()=>free('idea','احكيلي شو بدك (فيك تحكي بالمايك تبع الكيبورد)')},'💬 إشي ثاني'),E('button',{onclick:()=>shotPick(info)},'🖼 صورة شاشة')));
  const bug=()=>free('bug','شو صار؟ (اختياري)',['ما بيستجيب','بطيء','بيعمل ريفريش','الشكل مخربط','الصوت غلط','صورة غلط']);
  const free=(t,ph,quick,msg)=>{const i=inp(ph,'',t!=='fact');i.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter'&&i.tagName==='INPUT')go()};const go=()=>{const v=sp(i.value);if(!v&&t==='idea'){i.focus();return}send(t,{msg:v},msg)};cur=null;
    box.replaceChildren(quick?E('div',{class:'sg'},quick.map(q=>E('button',{onclick:()=>send(t,{msg:q+(sp(i.value)?' · '+sp(i.value):'')},msg)},q))):'',i,E('button',{class:'go',onclick:go},t==='fact'?'📨 ابعت (وإذا ما بتعرف الصح اتركه فاضي)':'📨 ابعت'));if(!quick||t==='idea')setTimeout(()=>{try{i.focus()}catch(e){}},60)};
  const menu=()=>{cur=null;box.replaceChildren(E('div',{class:'g'},E('button',{class:'a',onclick:name},'✏️ الاسم غلط',E('small',null,'بيتصلّح فورًا بكل مكان')),E('button',{class:'b',onclick:()=>free('fact','شو الصح؟ (اختياري)')},'❌ المعلومة غلط',E('small',null,c.q?'السؤال بيختفي لحد ما أصلّحه':'بصلّحها أنا')),
      E('button',{onclick:()=>send('dup')},'🔁 مكرر'),E('button',{onclick:()=>send('meh')},'👎 مش مهم',E('small',null,'ما بيسألوا عنه')),
      E('button',{onclick:bug},'🐞 مش شغّال'),E('button',{onclick:()=>free('idea','احكيلي شو بدك (فيك تحكي بالمايك تبع الكيبورد)')},'💬 إشي ثاني')))};
  sh.append(E('div',{class:'hd'},E('b',null,mode==='idea'?'💡 شو بدك أسهّلك؟':'شو الغلط؟'),E('button',{onclick:()=>list()},'📋 ملاحظاتي'),E('button',{onclick:close},'✕')),chips||'',box);
  if(mode==='idea')free('idea','احكيلي شو بدك (فيك تحكي بالمايك تبع الكيبورد)');else if(sel.size&&!c.q)name();else menu();
  const t0=Date.now();W.append(E('div',{class:'bk',onclick:()=>{if(Date.now()-t0>400)close()}}),sh)}

/* ---------- 📷 صورة شاشة: بيختارها من الصور، بيرسم ويكتب عليها بإصبعه، وبتنبعت مع الملاحظة ----------
   الصور بقاعدة لحالها (tm-help) على الجهاز لحد ما توصل، عشان ما تثقّل المزامنة */
const IDB=()=>new Promise(res=>{let q;try{q=indexedDB.open('tm-help',1)}catch(e){res(null);return}q.onupgradeneeded=()=>q.result.createObjectStore('img');q.onsuccess=()=>res(q.result);q.onerror=()=>res(null)});
const img=async(k,v)=>{const d=await IDB();if(!d)return undefined;try{return await new Promise(res=>{const t=d.transaction('img',v===undefined?'readonly':'readwrite'),s=t.objectStore('img'),q=v===undefined?s.get(k):v===null?s.delete(k):s.put(v,k);t.oncomplete=()=>res(v===undefined?q.result:true);t.onerror=t.onabort=()=>res(undefined)})}finally{d.close()}};
function shotPick(info){stopPick();const f=E('input',{type:'file',accept:'image/*',style:'position:fixed;left:-999px;top:0;width:1px;height:1px;opacity:0'});ui();W.append(f);f.onchange=()=>{const x=f.files&&f.files[0];f.remove();if(!x){hold(0);return}const u=URL.createObjectURL(x),im=new Image();im.onload=()=>{URL.revokeObjectURL(u);draw(im,info)};im.onerror=()=>{URL.revokeObjectURL(u);toast('⚠️ الصورة ما فتحت');hold(0)};im.src=u};f.oncancel=()=>{f.remove();hold(0)};f.click()}
function draw(im,info){ui();clr();hold(1);const k=Math.min(1,1000/im.naturalWidth,2200/im.naturalHeight),w=Math.round(im.naturalWidth*k),h=Math.round(im.naturalHeight*k);const cv=E('canvas',{width:w,height:h,style:'max-width:100%;max-height:100%;touch-action:none;border-radius:10px;background:#fff'}),g=cv.getContext('2d');const ST=[];let cur=null,mode='pen';
  const paint=()=>{g.drawImage(im,0,0,w,h);g.lineJoin=g.lineCap='round';ST.forEach(s=>{if(s.t){g.font='800 '+Math.round(w/17)+'px -apple-system,system-ui,sans-serif';g.textAlign='center';g.direction='rtl';g.lineWidth=w/90;g.strokeStyle='#fff';g.strokeText(s.t,s.x,s.y);g.fillStyle='#e01e1e';g.fillText(s.t,s.x,s.y);return}g.strokeStyle='#e01e1e';g.lineWidth=w/95;g.beginPath();s.p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));if(s.p.length<2)g.lineTo(s.p[0][0]+.1,s.p[0][1]);g.stroke()})};
  const at=e=>{const b=cv.getBoundingClientRect();return [(e.clientX-b.left)*w/b.width,(e.clientY-b.top)*h/b.height]};
  const i=E('input',{placeholder:'شو الغلط؟ أو اكتب الصح',enterkeyhint:'done',style:'flex:1;min-width:0;padding:9px 11px;font-size:17px'});const put=E('button',{onclick:()=>{if(!sp(i.value)){i.focus();return}mode=mode==='text'?'pen':'text';put.classList.toggle('go2',mode==='text');if(mode==='text'){i.blur();toast('اكبس عالصورة وين بدك الكتابة')}}},'✍️ عالصورة');
  cv.addEventListener('pointerdown',e=>{e.preventDefault();const p=at(e);if(mode==='text'){ST.push({t:sp(i.value),x:p[0],y:p[1]});mode='pen';put.classList.remove('go2');paint();return}cur={p:[p]};ST.push(cur);try{cv.setPointerCapture(e.pointerId)}catch(x){}paint()});cv.addEventListener('pointermove',e=>{if(!cur)return;cur.p.push(at(e));paint()});['pointerup','pointercancel'].forEach(t=>cv.addEventListener(t,()=>{cur=null}));
  const close=()=>{clr();hold(0)};const go=E('button',{class:'go',style:'width:auto;margin:0',onclick:async()=>{go.disabled=true;const d=cv.toDataURL('image/jpeg',.72);const id=Date.now().toString(36)+Math.random().toString(36).slice(2,5);if(!await img(id,d)){go.disabled=false;toast('⚠️ ما انحفظت الصورة، جرّب كمان مرة');return}const T=ST.filter(s=>s.t).map(s=>s.t);const n=await addNote({id,t:'shot',img:1,msg:sp([sp(i.value),...T.filter(t=>t!==sp(i.value))].join(' · ')),ctx:{h:info&&info.h||'',ti:info&&info.ti||''}});close();toast('✅ وصلتني الصورة',async()=>{await setNote(n.id,{off:1});await img(n.id,null)})}},'📨 ابعت');
  i.onkeydown=e=>e.stopPropagation();paint();
  W.append(E('div',{class:'dr'},E('div',{class:'hd',style:'color:#fff'},E('b',null,'ارسم بإصبعك على الغلط'),E('button',{onclick:()=>{ST.pop();paint()}},'↩️'),E('button',{onclick:close},'✕')),E('div',{class:'cv'},cv),E('div',{style:'display:flex;gap:7px;align-items:center'},i,put,go)))}
window.__TMSHOTAT=draw;

/* ---------- ⑥ صفحة الملاحظات ---------- */
const TN={name:'✏️ اسم',fact:'❌ معلومة',dup:'🔁 مكرر',meh:'👎 مش مهم',bug:'🐞 عطل',idea:'💡 طلب',shot:'🖼 صورة',err:'⚙️ خطأ بالكود',crash:'🔄 ريفريش مفاجئ'};
async function list(onBack){ui();clr();hold(1);await NT.load(true);const close=()=>{clr();hold(0);if(onBack)onBack()};const sh=E('div',{class:'sh',style:'max-height:92vh'});
  const draw=()=>{const L=Object.values(NT.get()).filter(n=>n&&!n.off).sort((a,b)=>parseInt(b.id.slice(0,-3),36)-parseInt(a.id.slice(0,-3),36));const dn=DONE();const M=L.filter(n=>!n.auto),A=L.filter(n=>n.auto);const row=n=>{const d=dn[n.id];return E('div',{style:'border-top:1px dashed #cfe0d8;padding:8px 2px'},E('div',null,E('b',null,TN[n.t]||n.t),' · ',n.t==='name'?'«'+n.from+'» ← «'+n.to+'»':(n.msg||n.sel||n.txt||'').slice(0,160)),E('div',{class:'mut'},d?'✅ انصلحت'+(typeof d==='string'?': '+d:''):n.up?'📨 وصلت، بتتصلّح لما تقلّي «صلّح»':'🕒 محفوظة هون، بتنبعت لحالها',' ',!d?E('button',{style:'padding:2px 10px;font-size:13px;border-radius:999px',onclick:async()=>{if(n.t==='name'&&FX.get()[n.from]){FX.get()[n.from]=Object.assign({},FX.get()[n.from],{off:1,at:Date.now()});await FX.save();await build()}const q=n.ctx&&n.ctx.q;if(q&&q.q)await hideQ(q.q,n.id,false);await setNote(n.id,{off:1});draw()}},'↩️ الغيها'):null))};
    const tk=window.__TMSY&&window.__TMSY.tk&&window.__TMSY.tk();const wait=M.filter(n=>!dn[n.id]);
    sh.replaceChildren(...[E('div',{class:'hd'},E('b',null,'✏️ ملاحظاتي ('+M.length+')'),E('button',{onclick:close},'✕')),
      E('div',{class:'mut'},tk?'بتوصلني لحالها. بس يتجمّعوا قلّي «صلّح»، وبصلّحهم كلهم مرة وحدة.':'هالجهاز ما عليه مفتاح المزامنة، فالملاحظات محفوظة بس ما بتنبعت لحالها. حط المفتاح من «☁️ مزامنة»، أو انسخها وابعتها.'),
      E('div',{class:'sg'},tk?E('button',{onclick:async e=>{e.target.disabled=true;e.target.textContent='⏳…';await NT.load();const r=await flush();toast(r==='ok'?'✅ وصلت كلها':'⚠️ '+r);await NT.load(true);draw()}},'📨 ابعت هلّق'):null,wait.length?E('button',{onclick:async()=>{const t=wait.map(n=>(TN[n.t]||n.t)+' | '+(n.t==='name'?n.from+' ← '+n.to:(n.msg||'')+' | '+(n.sel||''))+' | '+((n.ctx&&n.ctx.ti)||'')+' | '+(n.txt||'').slice(0,200)).join('\n');try{await navigator.clipboard.writeText(t);toast('✅ انتسخت')}catch(x){toast('ما زبط النسخ')}}},'📋 انسخها'):null),
      M.length?M.slice(0,80).map(row):E('div',{class:'mut'},'لسا ما في ملاحظات. وإنت بتتدرب اكبس ✏️ وبعدها اكبس على الغلط.'),A.length?E('details',{style:'margin-top:10px'},E('summary',{style:'font-weight:800;padding:6px 0'},'⚙️ المكتبة سجّلت لحالها ('+A.length+')'),A.slice(0,40).map(row)):null].flat(9).filter(Boolean))};
  draw();W.append(E('div',{class:'bk',onclick:close}),sh)}

window.__TMHELP=()=>{if(PK){stopPick();hold(0);return}if(W&&W.querySelector('.sh')){clr();hold(0);return}pick()};
window.__TMHELPLIST=list;
/* زر ✏️ جوّا كرت التدريب: السؤال معروف، فبتفتح الورقة على طول بدون «اكبس على الغلط» */
window.__TMHELPAT=el=>{const root=topR();ui();clr();stopPick();hold(1);sheet(context(el,-9,-9),{h:root?root.id||'':'',ti:root?title(root):''},'')};
window.__TMNOTES={add:addNote,list:async()=>Object.values(await NT.load(true)),near,fix:async(f,v)=>{await FX.load();FX.get()[f]={v,at:Date.now()};await FX.save();await build()},auto,reload:async()=>{await NT.load(true);await build();await hLoad()}};
/* كم ملاحظة انصلحت ولسا ما شفتها */
window.__TMNNEW=async()=>{await NT.load();const dn=DONE();let seen={};try{seen=JSON.parse(localStorage.getItem('tmNSeen')||'{}')||{}}catch(e){}const L=Object.values(NT.get()).filter(n=>n&&!n.off&&!n.auto&&dn[n.id]&&!seen[n.id]);return {n:L.length,see:()=>{L.forEach(x=>{seen[x.id]=1});try{localStorage.setItem('tmNSeen',JSON.stringify(seen))}catch(e){}}}};
build().catch(()=>{});hLoad().catch(()=>{});setTimeout(()=>{NT.load().then(()=>{if(pend().length)flush().catch(()=>{})})},9000);
})();
