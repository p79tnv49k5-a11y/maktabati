/* ===== 🧭 أسماء القصة بتنكبس + 🏟 حفظ الملاعب (بعارض البطولات) ===== */
const XBIG={FIWC:'كأس العالم',EURO:'اليورو',CL:'دوري الأبطال',EL:'الدوري الأوروبي',COPA:'كوبا أمريكا',LIB:'ليبرتادوريس',AFAC:'كأس آسيا',AFCN:'كأس أفريقيا',CWC:'كأس الكؤوس'};
const XCLUBC={CL:1,EL:1,LIB:1,CWC:1,AFCL:1,CAFCL:1,ACC:1};
const XFINR=/^(final|finale|endspiel|النهائي|final \(replay\)|replay final|final replay)$/i;
function x30db(){return new Promise(res=>{let r;try{r=indexedDB.open('tm-30')}catch(e){res(null);return}r.onupgradeneeded=()=>{const d=r.result;['bank','kv','img'].forEach(n=>{if(!d.objectStoreNames.contains(n))d.createObjectStore(n)})};r.onsuccess=()=>res(r.result);r.onerror=()=>res(null)})}
async function xkv(k,v){const d=await x30db();if(!d)return undefined;try{if(!d.objectStoreNames.contains('kv'))return undefined;return await new Promise(res=>{const t=d.transaction('kv',v===undefined?'readonly':'readwrite');const q=v===undefined?t.objectStore('kv').get(k):t.objectStore('kv').put(v,k);t.oncomplete=()=>res(q.result);t.onerror=t.onabort=()=>res(undefined)})}finally{d.close()}}
const xStK=n=>String(n||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9؀-ۿ]+/g,' ').trim();
const xAr=n=>{try{return arNameOf(n)||n}catch(e){return n}};
const xStAr=n=>{try{return stadAr(n)||n}catch(e){return n}};
let XSTC=null;
async function xStadClubs(){if(!XSTC)XSTC=(await xkv('stadClub'))||{};return XSTC}
async function xFetchStadClubs(say){const M=Object.assign({},await xStadClubs());let n0=Object.keys(M).length;
  for(const id of ['GB1','ES1','IT1','L1','FR1']){say('⏳ بجيب ملاعب '+id+'…');try{const r=await fetch('/x/stadien/wettbewerb/'+id+'/plus/1',{credentials:'include'});const t=await r.text();if(!/class="items"/.test(t)){say('⚠️ ترانسفيرماركت ما عطى الصفحة (ممكن طلب تأكيد) — وقفت');break}const doc=new DOMParser().parseFromString(t,'text/html');doc.querySelectorAll('table.items td.hauptlink a[href*="/stadion/verein/"]').forEach(a=>{const n=a.textContent.trim(),c=a.getAttribute('title')||'';if(n&&c)M[xStK(n)]={n,c}})}catch(e){}await new Promise(z=>setTimeout(z,1800+Math.random()*1200))}
  XSTC=M;await xkv('stadClub',M);say('✅ صار عندي '+Object.keys(M).length+' ملعب (+'+(Object.keys(M).length-n0)+')');return M}
async function xStadSaved(){const S=(await xkv('stadSaved'))||{};return S}
async function xStadInfo(name,say){const k=xStK(name);const fin=[],home={};let n=0;
  const recs=lib.filter(r=>{let s=null;try{s=window.__TMEDST(r.data.meta,r.data.matches)}catch(e){}r._xc=s&&s.comp;r._xy=s&&(s.yl||s.year);return !!(r._xc&&(XBIG[r._xc]||XCLUBC[r._xc]))});
  for(const r of recs){n++;if(n%5===0)say('⏳ بدوّر بالنهائيات '+n+'/'+recs.length);let f=null;try{f=cur&&cur.key===r.key?cur:await full(r)}catch(e){}if(!f||!f.data)continue;
    (f.data.matches||[]).forEach(m=>{if(!m||!m.stadium||xStK(m.stadium.name)!==k)return;if(XCLUBC[r._xc]&&m.home&&m.home.name)home[m.home.name]=(home[m.home.name]||0)+1;
      if(XBIG[r._xc]&&XFINR.test(String(m.round||'').trim())&&isPlayed(m))fin.push({c:r._xc,y:String(r._xy),h:m.home&&m.home.name||'',a:m.away&&m.away.name||'',sc:m.score&&m.score.ft?m.score.ft.join('–'):'',pen:m.score&&m.score.pen?m.score.pen.join('–'):''})})}
  const D=await xStadClubs();let club=(D[k]&&D[k].c)||'';if(!club){const b=Object.entries(home).sort((a,b)=>b[1]-a[1])[0];if(b&&b[1]>=2)club=b[0]}
  fin.sort((a,b)=>String(a.y).localeCompare(String(b.y)));return{n:name,club,fin}}
function xFinTxt(f){return (XBIG[f.c]||f.c)+' '+f.y+': '+xAr(f.h)+' '+f.sc+' '+xAr(f.a)+(f.pen?' (ترجيح '+f.pen+')':'')}
function xStadBtn(name,inl){const k=xStK(name);const L0=inl?'☆':'☆ احفظ الملعب',L1=inl?'⭐':'⭐ محفوظ';const b=inl?h('span',{class:'xstb xsti',role:'button',title:'احفظ الملعب'},L0):h('button',{class:'btn sm xstb'},L0);
  const sync=async()=>{const S=await xStadSaved();const on=S[k]&&!S[k].del;b.textContent=on?L1:L0;b.dataset.on=on?'1':''};sync();
  b.onclick=async e=>{e.stopPropagation();e.preventDefault();if(b.disabled||b.dataset.busy)return;const S=await xStadSaved();if(S[k]&&!S[k].del){S[k]={del:1,at:Date.now()};await xkv('stadSaved',S);sync();return}
    b.disabled=true;b.dataset.busy='1';try{const o=await xStadInfo(name,t=>{b.textContent=inl?'⏳':t});o.at=Date.now();const S2=await xStadSaved();S2[k]=o;await xkv('stadSaved',S2);toast('🏟 انحفظ '+xStAr(name)+(o.club?' — ملعب '+xAr(o.club):'')+(o.fin.length?' — '+o.fin.length+' نهائي كبير':''))}catch(err){toast('⚠️ ما قدرت أحفظ الملعب')}b.disabled=false;b.dataset.busy='';sync()};return b}
function xSavedCard(){const box=h('div',null,h('div',{class:'muted small'},'⏳'));const det=h('details',{class:'card pad xsv'},h('summary',null,h('b',null,'🏟 ملاعبي المحفوظة')),box);
  const draw=async()=>{const S=await xStadSaved();const L=Object.entries(S).filter(([,o])=>o&&!o.del).sort((a,b)=>(b[1].at||0)-(a[1].at||0));det.querySelector('summary b').textContent='🏟 ملاعبي المحفوظة ('+L.length+')';
    const msg=h('div',{class:'muted small'});const fb=h('button',{class:'btn sm',onclick:async()=>{fb.disabled=true;await xFetchStadClubs(t=>{msg.textContent=t});fb.disabled=false}},'🔄 جيب أندية ملاعب الدوريات الخمس من ترانسفيرماركت');
    box.replaceChildren(L.length?h('div',{class:'xsl'},L.map(([k,o])=>h('div',{class:'xsi'},h('div',{class:'row',style:'gap:6px;align-items:center'},h('b',{class:'xsn'},'🏟 '+xStAr(o.n)),h('span',{class:'spacer'}),h('button',{class:'btn sm',onclick:async()=>{const S2=await xStadSaved();S2[k]={del:1,at:Date.now()};await xkv('stadSaved',S2);draw()}},'✕')),
      h('div',null,o.club?'🛡 ملعب '+xAr(o.club):'🛡 مش ملعب نادي معيّن (أو ما عرفته)'),o.fin&&o.fin.length?h('ul',{class:'edf'},o.fin.map(f=>h('li',null,'🏆 '+xFinTxt(f)))):h('div',{class:'muted small'},'ما لقيت نهائي كبير عليه بمكتبتك')))):h('div',{class:'muted small'},'لسا ما حفظت ملاعب. افتح أي مباراة ← «☆ احفظ الملعب».'),h('div',{class:'row',style:'margin-top:8px;gap:6px;flex-wrap:wrap'},fb),msg)};
  det.addEventListener('toggle',()=>{if(det.open)draw()});draw();return det}
/* أسماء اللاعبين والمدربين بالقصة: بنطابقها مع لاعبي ومدربي هالموسم وبتصير تنكبس */
function xLinkNames(det,d){try{const P=new Map(),CO=new Map();
  const put=(M,s,o)=>{s=String(s||'').trim();if(s.length<3)return;if(M.has(s)&&M.get(s)&&M.get(s).full!==o.full){M.set(s,null);return}M.set(s,o)};
  const arOf=n=>{let a='';try{a=arNameOf(n)||autoAr(n)||''}catch(e){}return /[؀-ۿ]/.test(a)?a:''};
  const add=(M,full,o)=>{const a=arOf(full);if(!a)return;put(M,a,o);const w=a.split(/\s+/);if(w.length>1){put(M,w[w.length-1],o);if(w.length>2)put(M,w.slice(-2).join(' '),o)}};
  (d.matches||[]).forEach(m=>{if(!m)return;const L=m.lineups;['home','away'].forEach(k=>{const t=m[k]&&m[k].name||'';const X=L&&L[k];if(X){(X.starters||[]).concat(X.subs||[]).forEach(p=>{if(p&&p.name)add(P,p.name,{full:p.name,id:p.id!=null&&/^\d+$/.test(String(p.id))?String(p.id):'',team:t})});const c=cname(X.coach);if(c)add(CO,c,{full:c})}});
    (m.goals||[]).forEach(g=>{if(g&&g.p&&g.p.name)add(P,g.p.name,{full:g.p.name,id:g.p.id!=null&&/^\d+$/.test(String(g.p.id))?String(g.p.id):'',team:''})})});
  const keys=[...new Set([...P.keys()].filter(k=>P.get(k)).concat([...CO.keys()].filter(k=>CO.get(k))))].sort((a,b)=>b.length-a.length);if(!keys.length)return;
  const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');const rx=new RegExp('(^|[^\\u0600-\\u06FF])('+keys.slice(0,1500).map(esc).join('|')+')(?=$|[^\\u0600-\\u06FF])','g');
  det.querySelectorAll('.edp,.edf li,.edi b,.edhk,.edent>div,.edqa>div').forEach(el=>{const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);const T=[];while(w.nextNode())T.push(w.currentNode);
    T.forEach(t=>{const pe=t.parentNode;if(!pe||(pe.closest&&pe.closest('a,button,.cvn,[data-coach],[data-cvp]')))return;const s=t.nodeValue;rx.lastIndex=0;if(!rx.test(s))return;rx.lastIndex=0;const fr=document.createDocumentFragment();let last=0,m;
      while((m=rx.exec(s))){const st=m.index+m[1].length,nm=m[2];if(st>last)fr.append(s.slice(last,st));const o=P.get(nm),c=CO.get(nm);let sp;if(o)sp=h('span',{class:'cvn','data-cvp':o.id||o.full,'data-nm':o.full,'data-team':o.team},nm);else if(c)sp=h('span',{'data-coach':c.full},nm);else sp=document.createTextNode(nm);fr.append(sp);last=st+nm.length}
      if(last<s.length)fr.append(s.slice(last));t.replaceWith(fr)})})}catch(e){}}
/* اسم ملعب النادي بين قوسين جنب اسمه: من مباريات البيت بهالموسم (3 أو أكثر بنفس الملعب) أو من صفحات ملاعب الدوريات الخمس */
let XSTI=null;xStadClubs().then(M=>{XSTI={};for(const k in M){const o=M[k];if(o&&o.c&&o.n&&!XSTI[o.c])XSTI[o.c]=o.n}}).catch(()=>{});
function xHomeSt(t){try{if(!t||!t.name||!cur||!cur.data)return '';const d=cur.data;if(!d._hst){const C={};(d.matches||[]).forEach(m=>{if(!m||!m.stadium||!m.stadium.name||!m.home||!m.home.name)return;const o=C[m.home.name]=C[m.home.name]||{};o[m.stadium.name]=(o[m.stadium.name]||0)+1});const H={};for(const n in C){const e=Object.entries(C[n]).sort((a,b)=>b[1]-a[1]);const tot=e.reduce((a,x)=>a+x[1],0);if(e[0][1]>=3&&e[0][1]/tot>=.6)H[n]=e[0][0]}d._hst=H}
  /* القائمة الجاهزة = ملاعب هلّق، فبس للمواسم الجديدة؛ القديم بياخذ ملعب وقتها من مبارياته (هايبري قبل الإمارات) */const sy=+(d.meta&&d.meta.season)||0;return d._hst[t.name]||(sy>=2024&&XSTI&&XSTI[t.name])||''}catch(e){return ''}}
function xHst(t){const s=xHomeSt(t);if(!s)return null;const A=n=>h('span',null,(typeof arOn!=='undefined'&&arOn)?xStAr(n):n);const c=XSTI&&t&&XSTI[t.name];/* ملعب وقتها، وإذا النادي هلّق بملعب ثاني منحطه كمان */return h('small',{class:'hst',title:'ملعب الفريق'},'(🏟 ',A(s),c&&xStK(c)!==xStK(s)?h('span',null,' · هلّق: ',A(c)):null,')')}

/* 🎯 «اختبر حالك»: أزرار تنقّل + كيبورد (N التالي، B اللي قبل، Enter الجواب، C المسيرة) */
let XQA=null;
function xQuiz(det){try{const q=[...det.querySelectorAll('details.edq')].find(x=>x.querySelector(':scope>details.edqa'));if(!q||q.__nav)return;q.__nav=1;const L=()=>[...q.querySelectorAll('details.edqa')];let cur=-1;
  const mark=()=>L().forEach((x,i)=>{x.style.outline=i===cur?'3px solid #2e9d5b':'';x.style.borderRadius=i===cur?'12px':''});
  const sel=i=>{const X=L();if(!X.length)return;cur=Math.max(0,Math.min(X.length-1,i));X.forEach(x=>x.open=false);mark();XQA=api;try{X[cur].scrollIntoView({block:'nearest',behavior:'smooth'})}catch(e){}};
  const tog=()=>{if(cur<0){sel(0);}const x=L()[cur];if(x)x.open=!x.open;XQA=api};
  const car=()=>{if(cur<0)sel(0);const x=L()[cur];if(!x)return;x.open=true;const ans=x.querySelector(':scope>div');const lk=ans&&ans.querySelector('[data-cvp],[data-coach]');if(lk){lk.click();return}const t=String(ans&&ans.textContent||'').replace(/^✅\s*/,'').trim();try{if(t&&t.split(/\s+/).length<=4&&!/\d/.test(t)&&window.__TMCAR)window.__TMCAR.show({kind:'player',name:t})}catch(e){}};
  const api={next:()=>sel(cur+1),prev:()=>sel(cur-1),tog,car,q};
  const B=(t,f,st)=>{const b=h('button',{type:'button',style:'font:inherit;font-size:15px;border:1px solid #c9d6ce;background:#fff;border-radius:10px;padding:7px 12px;cursor:pointer;'+(st||'')},t);b.onclick=e=>{e.preventDefault();e.stopPropagation();f()};return b};
  const bar=h('div',{class:'edqn',style:'position:sticky;bottom:6px;z-index:2;display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-top:8px;padding:8px;background:rgba(255,255,255,.95);border:1px solid #dfe7e2;border-radius:14px;box-shadow:0 2px 10px rgba(0,0,0,.08)'},
    B('➡️ اللي قبل',api.prev),B('👁 الجواب',tog,'background:#1f6b46;color:#fff;border-color:#1f6b46;font-weight:800'),B('التالي ⬅️',api.next),B('👤 المسيرة',car),h('small',{style:'color:#7a8a82;font-size:12px;flex-basis:100%'},'⌨️ كيبورد: N التالي · B اللي قبل · Enter الجواب · C المسيرة · R اسمع القصة'));
  q.append(bar);q.addEventListener('click',e=>{const x=e.target.closest&&e.target.closest('details.edqa');if(x){cur=L().indexOf(x);mark();XQA=api}});q.addEventListener('toggle',()=>{if(q.open)XQA=api})}catch(e){}}
try{if(!document.__xqKey){document.__xqKey=1;document.addEventListener('keydown',e=>{if(e.metaKey||e.ctrlKey||e.altKey)return;const t=(e.composedPath&&e.composedPath()[0])||e.target;const tg=t&&t.tagName;if(tg==='INPUT'||tg==='TEXTAREA'||tg==='SELECT'||(t&&t.isContentEditable))return;if(e.code==='KeyR'){/* R: اقرا قصة البطولة المفتوحة */let b=null;try{const V=document.getElementById('tmw-view');const S=V&&V.shadowRoot;b=S&&[...S.querySelectorAll('.edst summary .tmrd, details summary .tmrd')].find(x=>x.getClientRects().length)}catch(x){}if(b){e.preventDefault();e.stopPropagation();b.click()}return}const A=XQA;if(!A||!A.q.isConnected||!A.q.open)return;
  const c=e.code;if(c==='KeyN')A.next();else if(c==='KeyB')A.prev();else if(c==='Enter'||c==='NumpadEnter')A.tog();else if(c==='KeyC')A.car();else return;e.preventDefault();e.stopPropagation()},true)}}catch(e){}
