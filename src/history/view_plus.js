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
function xQuiz(det){try{xTourLinks(det)}catch(e){}try{const q=[...det.querySelectorAll('details.edq')].find(x=>x.querySelector(':scope>details.edqa'));if(!q||q.__nav)return;q.__nav=1;const L=()=>[...q.querySelectorAll('details.edqa')];let cur=-1;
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

/* ===== 🧭 حرية التنقل: G بحث سريع، Backspace رجوع، 1–6 التبويبات، [ ] الأدوار، F النهائي، Y الخط الزمني ===== */
const XN={bk:[],fw:[],last:null,busy:0};
const xNz=t=>String(t||'').replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c)).toLowerCase().normalize('NFD').replace(/[̀-ًͯ-ٰٟـ]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[^a-z0-9؀-ۿ ]+/g,' ').replace(/ف[اي]{0,2}ن[اي]{0,2}ل[اي]{0,2}س[اي]{0,2}م[اي]?/g,'فيناليسيما').replace(/مونديال/g,'كاس العالم').replace(/\s+/g,' ').trim();
const xLev=(a,b)=>{if(Math.abs(a.length-b.length)>3)return 9;let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[b.length]};
const xWin=(w,H,T)=>H.includes(w)||(w.length>3&&w.indexOf('ال')===0&&H.includes(w.slice(2)))||(w.length>=5&&T.some(x=>xLev(w,x)<=(w.length>=8?3:1)));
function xTours(){const nameOf=m=>(TM_ALIAS()[m.id]?(TM_ENTRY_OF(TM_BASE_META(m))||{}).n:'')||m.ar||((TM_ENTRY_OF(m)||{}).n)||m.name||m.id,tid=m=>TM_ALIAS()[m.id]||(m.id||m.slug||'');const T=new Map();
  lib.forEach(x=>{const m=x.data.meta;if(m.sample)return;const k=tid(m);if(!T.has(k)){const e=TM_ENTRY_OF(TM_BASE_META(m))||TM_ENTRY_OF(m)||{};const n=nameOf(m),H=xNz([n,k,e.n,e.code,(e.q||[]).join(' '),m.name,m.ar,m.slug].join(' '));T.set(k,{k,name:n,H,T:H.split(' '),recs:[]})}T.get(k).recs.push(x)});
  T.forEach(t=>t.recs.sort((a,b)=>(parseInt(b.data.meta.season,10)||0)-(parseInt(a.data.meta.season,10)||0)));return [...T.values()]}
const xYr=q=>{const m=q.match(/(^| )((18|19|20)\d{2})( |$)/);if(m)return m[2];const m2=q.match(/(^| )(\d{2})( |$)/);if(m2){const v=+m2[2];return String(v<=30?2000+v:1900+v)}return ''};
const xSl=x=>x.data.meta.seasonLabel||(typeof seasonLabel==='function'?seasonLabel(x.data.meta):'')||x.data.meta.season||'';
function xFind(q0){const q=xNz(q0);if(!q)return[];const yr=xYr(q);const ws=q.split(' ').filter(w=>w&&w!==yr&&w!==yr.slice(2)&&!/^\d{1,2}$/.test(w));if(!ws.length)return[];
  return xTours().filter(t=>ws.every(w=>xWin(w,t.H,t.T))).map(t=>{let rec=t.recs[0],hit=0;if(yr){const r=t.recs.find(x=>String(xSl(x)).indexOf(yr)>=0)||t.recs.find(x=>String(x.data.meta.season)===yr)||t.recs.find(x=>String((+x.data.meta.season||0)+1)===yr);if(r){rec=r;hit=1}}return{t,rec,hit,ex:ws.every(w=>t.H.includes(w))?1:0}})
  .sort((a,b)=>b.hit-a.hit||b.ex-a.ex||a.t.name.length-b.t.name.length||b.t.recs.length-a.t.recs.length).slice(0,10)}
function xCurYear(){if(!cur)return 0;try{const s=window.__TMEDST&&window.__TMEDST(cur.data.meta,cur.data.matches);if(s&&+s.year)return +s.year}catch(e){}const l=String(xSl({data:cur.data}));const m=l.match(/(\d{4})\/(\d{2})/);if(m)return +m[1]+1;const m2=l.match(/\d{4}/);return m2?+m2[0]:0}
function xTimeline(y){try{if(window.__TMED)window.__TMED.year(y||xCurYear()||null,{fromViewer:true})}catch(e){}}
function xRL(){const d=cur&&cur.data;if(!d||!Array.isArray(d.rounds))return null;return d.isLeague?[{name:'📊',tbl:1}].concat(d.rounds):d.rounds}
function xFinalIdx(){const R=xRL();if(!R||!R.length)return -1;for(let i=R.length-1;i>=0;i--){const n=String(R[i]&&R[i].name||'');if(/final|finale|endspiel|نهائي/i.test(n)&&!/semi|quarter|halb|viertel|achtel|نصف|ربع|ثمن|1\/|round of|third|3rd|platz|الثالث/i.test(n))return i}return R.length-1}
function xGoRound(i){const R=xRL();if(!R||i<0||i>=R.length)return;tab='matches';rIdx=i;render()}
function xSig(){return cur?cur.key+'|'+tab+'|'+rIdx:''}
function xVisible(){try{return !!(root.getClientRects().length&&root.isConnected)}catch(e){return false}}
function xTick(){if(!xVisible()||!cur||XN.busy)return;const s=xSig(),y=(scroller()||{}).scrollTop||0;
  if(XN.last&&XN.last.sig!==s){XN.bk.push(XN.last);if(XN.bk.length>40)XN.bk.shift();XN.fw=[]}
  if(!XN.last||XN.last.sig!==s)XN.last={sig:s,key:cur.key,tab,rIdx,y,lab:xLab()};else XN.last.y=y;xBtnPaint()}
function xLab(){try{const t=xTours().find(t=>t.recs.some(r=>r.key===cur.key));const TN=(TABS.find(x=>x[0]===tab)||[])[1]||'';const R=xRL();const rn=tab==='matches'&&R&&R[rIdx]?(R[rIdx].tbl?'الترتيب':R[rIdx].name):TN;return (t?t.name:'')+' '+xSl({data:cur.data})+(rn?' · '+rn:'')}catch(e){return ''}}
async function xRestore(st){if(!st)return;XN.busy=1;try{if(!cur||cur.key!==st.key)await openKey(st.key);tab=st.tab;rIdx=st.rIdx;render();const set=()=>{try{scroller().scrollTop=st.y}catch(e){}};set();setTimeout(set,250);setTimeout(set,700)}finally{XN.last=Object.assign({},st,{sig:xSig()});setTimeout(()=>{XN.busy=0;xBtnPaint()},800)}}
function xBack(){xTick();const st=XN.bk.pop();if(!st){xToast('ما في محل قبل');return}if(XN.last)XN.fw.push(XN.last);xRestore(st)}
function xFwd(){xTick();const st=XN.fw.pop();if(!st)return;if(XN.last)XN.bk.push(XN.last);xRestore(st)}
function xToast(t){try{const b=h('div',{style:'position:fixed;top:14px;left:50%;transform:translateX(-50%);z-index:9;background:#123;color:#fff;padding:8px 14px;border-radius:12px;font-size:15px'},t);root.append(b);setTimeout(()=>b.remove(),1400)}catch(e){}}
let XNB=null;
function xBtnPaint(){if(!XNB||!XNB.isConnected){const S='font:inherit;font-size:18px;width:40px;height:40px;border:1px solid #c9d6ce;background:rgba(255,255,255,.95);border-radius:12px;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.12)';
  const bb=h('button',{type:'button',class:'xnb',title:'رجوع لمحل ما كنت (Backspace)',style:S},'↩️');bb.onclick=e=>{e.preventDefault();xBack()};
  const pb=h('button',{type:'button',title:'تنقّل سريع (G)',style:S},'🧭');pb.onclick=e=>{e.preventDefault();xPal()};
  const tp=h('button',{type:'button',title:'الموسم الحالي: الهدافين والصنّاع والمتصدرين (T)',style:S},'📈');tp.onclick=e=>{e.preventDefault();xTop()};const pn=h('button',{type:'button','data-m':'pen',title:'قلم (P)',style:S},'✏️');pn.onclick=e=>{e.preventDefault();xaMode('pen')};const nt=h('button',{type:'button','data-m':'note',title:'ملاحظة (M)',style:S},'⭐');nt.onclick=e=>{e.preventDefault();xaMode('note')};XNB=h('div',{id:'xnav',style:'position:fixed;inset-inline-start:4px;top:40%;z-index:16;display:flex;flex-direction:column;gap:6px'},bb,pb,tp,pn,nt);root.append(XNB)}
  const bb=XNB.querySelector('.xnb');bb.style.opacity=XN.bk.length?'1':'.35';bb.title=XN.bk.length?'رجوع لـ: '+(XN.bk[XN.bk.length-1].lab||''):'ما في محل قبل'}
function xPal(pre){try{const old=root.querySelector('#xpal');if(old){old.remove();return}xTick();
  const inp=h('input',{type:'search',dir:'rtl',placeholder:'وين بدك تروح؟ مثلًا: يورو 84، كأس العالم 98، نهائي، هدافين، الكرة الذهبية 84',style:'width:100%;box-sizing:border-box;font:inherit;font-size:18px;padding:10px 12px;border:2px solid #1f6b46;border-radius:12px'});
  const L=h('div',{style:'margin-top:8px;max-height:55vh;overflow:auto'});let items=[],sel=0;
  const W=h('div',{id:'xpal',style:'position:fixed;inset:0;z-index:20;background:rgba(0,0,0,.35);display:flex;align-items:flex-start;justify-content:center;padding-top:8vh'},h('div',{dir:'rtl',style:'font-family:-apple-system,system-ui,sans-serif;background:#fff;width:min(640px,94vw);border-radius:16px;padding:12px;box-shadow:0 10px 40px rgba(0,0,0,.3)'},inp,L,h('div',{style:'margin-top:8px;color:#6b7a72;font-size:12.5px;line-height:1.7'},'⌨️ ↑↓ اختار · Enter افتح · Esc سكّر — وبالعارض: G بحث · Backspace رجوع (Shift للأمام) · 1–7 التبويبات · [ ] الدور قبل/بعد · F النهائي · Y الخط الزمني (الكرة الذهبية والهدافين) · R اسمع القصة · T الموسم الحالي · P قلم · M ملاحظة ⭐')));
  const close=()=>{W.remove()};W.onclick=e=>{if(e.target===W)close()};
  const run=it=>{close();try{it.f()}catch(e){}};
  const paint=()=>{L.innerHTML='';items.forEach((it,i)=>{const b=h('div',{style:'padding:9px 10px;border-radius:10px;cursor:pointer;font-size:16px;'+(i===sel?'background:#e8f6ee;outline:2px solid #2e9d5b':'')},it.t);b.onclick=()=>run(it);L.append(b)});if(!items.length)L.append(h('div',{style:'color:#888;padding:8px'},'ما لقيت إشي — جرّب اسم البطولة مع السنة'))};
  const TW={groups:/مجموع|group/,scorers:/هداف|scorer/,stats:/احصا|stat/,stadiums:/ملاعب|ملعب|stad/,quiz:/اختبار|quiz/,matches:/مباري|match/};
  const upd=()=>{const q=xNz(inp.value);items=[];sel=0;const yr=xYr(q);
    if(!q){XN.bk.slice(-8).reverse().forEach((st,i)=>items.push({t:'↩️ ارجع لـ: '+st.lab,f:()=>{const j=XN.bk.lastIndexOf(st);if(j<0)return;const rest=XN.bk.splice(j);if(XN.last)XN.fw.push(XN.last);rest.slice(1).reverse().forEach(x=>XN.fw.push(x));xRestore(st)}}))}
    if(cur&&/نهائي|نهايي|final/.test(q)&&!yr){const fi=xFinalIdx();if(fi>=0)items.push({t:'🏁 النهائي — بهالبطولة',f:()=>xGoRound(fi)})}
    if(cur&&!yr)Object.keys(TW).forEach(k=>{if(TW[k].test(q)&&TABS.some(x=>x[0]===k))items.push({t:'📑 '+(TABS.find(x=>x[0]===k)||[])[1],f:()=>{tab=k;render()}})});
    if(q){const R=xRL()||[];R.forEach((r,i)=>{if(r&&!r.tbl&&!yr&&q.length>=3&&xNz(r.name).includes(q))items.push({t:'⚽ الدور: '+r.name,f:()=>xGoRound(i)})})}
    xFind(q).forEach(x=>items.push({t:'🏆 '+x.t.name+' · '+xSl(x.rec)+(yr&&!x.hit?' (ما عندي '+yr+')':''),f:()=>openKey(x.rec.key)}));
    if(/حالي|متصدر|صناع|صنّاع|هداف/.test(q)&&!yr)items.push({t:'📈 الموسم الحالي (الهدافين، الصنّاع، المتصدرين)',f:()=>xTop()});
    if(/زمني|ذهبي|جوائز|جايز|هداف اوروبا|الحذاء|بالون|ballon|timeline/.test(q)||(yr&&!items.length)||yr){const y=+yr||xCurYear();if(y)items.push({t:'🕰 الخط الزمني '+y+' (الكرة الذهبية، الحذاء الذهبي، النهائيات)',f:()=>xTimeline(y)})}
    if(items.length>12)items=items.slice(0,12);paint()};
  inp.oninput=upd;inp.addEventListener('keydown',e=>{if(e.key==='ArrowDown'){sel=Math.min(items.length-1,sel+1);paint();e.preventDefault()}else if(e.key==='ArrowUp'){sel=Math.max(0,sel-1);paint();e.preventDefault()}else if(e.key==='Enter'){e.preventDefault();if(items[sel])run(items[sel])}else if(e.key==='Escape'){e.preventDefault();close()}e.stopPropagation()});
  root.append(W);inp.value=pre||'';upd();setTimeout(()=>{try{inp.focus()}catch(e){}},30)}catch(e){}}
const XTRX=/(كأس العالم للأندية|كأس العالم|مونديال|كأس أمم أوروبا|اليورو|يورو|دوري أبطال أوروبا|دوري الأبطال|الدوري الأوروبي|كأس الاتحاد الأوروبي|كوبا أمريكا|كوبا ليبرتادوريس|ليبرتادوريس|كأس آسيا|كأس أمم أفريقيا|كأس أفريقيا|كأس الكؤوس|كأس الخليج|كأس العرب|فيناليسيما|كأس القارات)\s+(?:سنة\s+)?((?:18|19|20)\d{2}|[١٢][٨٩٠][٠-٩]{2}|\d{2}|[٠-٩]{2})(?![\d٠-٩])/g;
function xTourLinks(det){if(det.__xtl)return;det.__xtl=1;const tw=document.createTreeWalker(det,NodeFilter.SHOW_TEXT);const ns=[];let n;while((n=tw.nextNode())){const p=n.parentElement;if(!p||p.closest('a,button,summary,select,textarea,[data-nm],[data-full],[data-cvp],[data-coach]'))continue;XTRX.lastIndex=0;if(XTRX.test(n.data))ns.push(n)}
  ns.forEach(n=>{const s=n.data,fr=document.createDocumentFragment();let i=0;XTRX.lastIndex=0;let m;while((m=XTRX.exec(s))){fr.append(s.slice(i,m.index));const a=h('a',{href:'#',class:'xtl',style:'color:inherit;text-decoration:underline dotted #1f6b46;text-underline-offset:3px;cursor:pointer'},m[0]);const q=m[0];a.onclick=e=>{e.preventDefault();e.stopPropagation();const r=xFind(q);if(r.length&&r[0].hit){xTick();if(r[0].rec.key!==(cur&&cur.key))openKey(r[0].rec.key)}else xPal(q)};fr.append(a);i=m.index+m[0].length}fr.append(s.slice(i));n.replaceWith(fr)})}
try{setInterval(()=>{try{xTick()}catch(e){}},500);window.__XNAV={back:xBack,fwd:xFwd,pal:xPal,tl:xTimeline,round:d=>{const R=xRL();if(!R)return;if(tab!=='matches'){tab='matches';render();return}xGoRound(Math.max(0,Math.min(R.length-1,rIdx+d)))},fin:()=>{const i=xFinalIdx();if(i>=0)xGoRound(i)},tab:i=>{const t=TABS[i];if(t){tab=t[0];render()}},vis:xVisible,find:xFind};
if(!document.__xnKey){document.__xnKey=1;document.addEventListener('keydown',e=>{if(e.metaKey||e.ctrlKey||e.altKey)return;const t=(e.composedPath&&e.composedPath()[0])||e.target;const tg=t&&t.tagName;if(tg==='INPUT'||tg==='TEXTAREA'||tg==='SELECT'||(t&&t.isContentEditable))return;const c=e.code;
  const TT=document.getElementById('tm-topnow');if(TT&&TT.style.display!=='none'){if(c==='Escape'){const x=TT.shadowRoot&&[...TT.shadowRoot.querySelectorAll('button')].find(b=>/رجوع ✕/.test(b.textContent));if(x){e.preventDefault();e.stopPropagation();x.click()}}return}
  const TH=document.getElementById('tm-hist');if(TH){if(c==='Escape'||c==='Backspace'){const x=TH.shadowRoot&&TH.shadowRoot.querySelector('.x');if(x){e.preventDefault();e.stopPropagation();x.click()}}return}
  const N=window.__XNAV;if(!N||!N.vis())return;try{const V=document.getElementById('tmw-view'),S=V&&V.shadowRoot;if(S&&(S.querySelector('dialog[open]')||S.querySelector('#xpal')))return;if(document.querySelector('dialog[open]'))return}catch(x){}
  const AN=window.__XANN;if(AN){if(c==='KeyP'){e.preventDefault();e.stopPropagation();AN.mode('pen');return}if(c==='KeyM'){e.preventDefault();e.stopPropagation();AN.mode('note');return}if(c==='Escape'&&AN.get().mode){e.preventDefault();e.stopPropagation();AN.mode(AN.get().mode);return}}
  let ok=1;if(c==='KeyG'||c==='Slash')N.pal();else if(c==='Backspace')(e.shiftKey?N.fwd:N.back)();else if(/^Digit[1-9]$/.test(c))N.tab(+c.slice(5)-1);else if(c==='BracketRight')N.round(1);else if(c==='BracketLeft')N.round(-1);else if(c==='KeyF')N.fin();else if(c==='KeyY')N.tl();else if(c==='KeyT'&&N.top)N.top();else ok=0;if(ok){e.preventDefault();e.stopPropagation()}},true)}}catch(e){}

/* ===== ✏️ قلم + ⭐ ملاحظات (P قلم، M ملاحظة، Esc طفّي) — بتنحفظ بـkv tm-30 'xNotes' وبتتزامن ===== */
const XA={mode:'',N:null,cv:null};
const xaLoad=async()=>{try{XA.N=(await xkv('xNotes'))||{}}catch(e){XA.N={}}return XA.N};
const xaPut=async(id,v)=>{const o=(await xkv('xNotes'))||{};o[id]=v;await xkv('xNotes',o);XA.N=o;xaApply(1)};
const xaApp=()=>root.querySelector('#app');
const xaBlk=n=>{const p=n.parentElement;return p&&p.closest('li,p,td,th,h1,h2,h3,h4,summary,div')};
const xaTNs=b=>{const w=document.createTreeWalker(b,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const p=n.parentElement;if(!p||p.closest('.xnst,style,script,button'))return NodeFilter.FILTER_REJECT;return xaBlk(n)===b?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}});const L=[];let n;while((n=w.nextNode()))L.push(n);return L};
const xaTxt=b=>xaTNs(b).map(n=>n.data).join('');
const xaSig=b=>xaTxt(b).replace(/\s+/g,' ').trim().slice(0,60);
const xaOff=(b,node,i)=>{let o=0;for(const n of xaTNs(b)){if(n===node)return o+i;o+=n.data.length}return -1};
function xaBlocks(){const A=xaApp();if(!A)return new Map();const M=new Map();const w=document.createTreeWalker(A,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())){if(!n.data.trim())continue;const b=xaBlk(n);if(b&&!M.has(b))M.set(b,null)}return M}
function xaWrap(b,s,e,mk){let o=0;for(const n of xaTNs(b)){const L=n.data.length,a=Math.max(s,o),z=Math.min(e,o+L);if(z>a){let t=n;if(a>o)t=t.splitText(a-o);if(z<o+L)t.splitText(z-a);const m=mk();t.replaceWith(m);m.append(t)}o+=L}}
function xaStar(b,e,id){let o=0;const T=xaTNs(b);for(const n of T){const L=n.data.length;if(e<=o+L){const t=e-o<L?n.splitText(e-o):null;const st=h('span',{class:'xnst','data-xn':id,title:'ملاحظتك',style:'cursor:pointer;font-size:.9em;margin:0 2px;filter:drop-shadow(0 0 2px #e0a800)'},'⭐');n.parentNode.insertBefore(st,t||n.nextSibling);return}o+=L}}
function xaApply(force){try{const A=xaApp();if(!A||!cur||!XA.N)return;const f=A.firstElementChild;if(!f)return;if(!force&&f.__xa===cur.key)return;f.__xa=cur.key;
  if(force){A.querySelectorAll('.xnst').forEach(x=>x.remove());A.querySelectorAll('.xnhl').forEach(m=>m.replaceWith(...m.childNodes))}
  const my=Object.entries(XA.N).filter(([i,v])=>v&&!v.del&&v.k===cur.key);if(!my.length)return;const B=[...xaBlocks().keys()];const S=new Map();
  my.forEach(([id,v])=>{let b=null;for(const x of B){let s=S.get(x);if(s==null){s=xaSig(x);S.set(x,s)}if(s===v.sig){b=x;break}}if(!b)return;
    if(v.kind==='hl')xaWrap(b,v.s,v.e,()=>h('span',{class:'xnhl','data-xn':id,style:'background:linear-gradient(transparent 55%,rgba(40,120,255,.38) 55%);border-radius:2px'}));else xaStar(b,v.e,id)})}catch(e){}}
function xaWords(bb,pts,closed){const A=xaApp();const hits=[];if(!A)return hits;const r=document.createRange();const w=document.createTreeWalker(A,NodeFilter.SHOW_TEXT);let n;
  while((n=w.nextNode())){const p=n.parentElement;if(!p||p.closest('.xnst,button'))continue;const pr=p.getBoundingClientRect();if(pr.bottom<bb.t-20||pr.top>bb.b+20||pr.right<bb.l-20||pr.left>bb.r+20)continue;
    const re=/\S+/g;let m;while((m=re.exec(n.data))){r.setStart(n,m.index);r.setEnd(n,m.index+m[0].length);const q=r.getBoundingClientRect();if(!q.width)continue;let ok=false;
      if(closed){const cx=(q.left+q.right)/2,cy=(q.top+q.bottom)/2;ok=cx>bb.l&&cx<bb.r&&cy>bb.t&&cy<bb.b}else{const X=pts.filter(([x,y])=>x>=q.left&&x<=q.right&&y>=q.top-4&&y<=q.bottom+18).map(p=>p[0]);ok=X.length>0&&(Math.max(...X)-Math.min(...X)>=.3*q.width||X.length>=3)}
      if(ok)hits.push({n,i:m.index,j:m.index+m[0].length})}}return hits}
function xaStroke(pts){if(!cur||!pts.length)return;const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);const bb={l:Math.min(...xs),r:Math.max(...xs),t:Math.min(...ys),b:Math.max(...ys)};
  if(bb.r-bb.l<8&&bb.b-bb.t<8){XA.cv.style.pointerEvents='none';const el=root.getRootNode().elementFromPoint(pts[0][0],pts[0][1]);XA.cv.style.pointerEvents='';const m=el&&el.closest&&el.closest('.xnhl');if(m){const id=m.getAttribute('data-xn');xaPut(id,{del:1,at:Date.now()});xToast('🧽 انمسح الخط')}return}
  const d0=Math.hypot(pts[0][0]-pts[pts.length-1][0],pts[0][1]-pts[pts.length-1][1]);const closed=bb.r-bb.l>20&&bb.b-bb.t>14&&d0<.4*Math.max(bb.r-bb.l,bb.b-bb.t);
  const H=xaWords(bb,pts,closed);if(!H.length){xToast('ما لقيت كلام تحت الخط');return}const G=new Map();H.forEach(x=>{const b=xaBlk(x.n);const s=xaOff(b,x.n,x.i),e=xaOff(b,x.n,x.j);if(s<0)return;const g=G.get(b)||{s:1e9,e:-1};g.s=Math.min(g.s,s);g.e=Math.max(g.e,e);G.set(b,g)});
  let k=0;G.forEach((g,b)=>{const id='h'+Date.now().toString(36)+(k++);xaPut(id,{kind:'hl',k:cur.key,sig:xaSig(b),s:g.s,e:g.e,q:xaTxt(b).slice(g.s,g.e).slice(0,80),at:Date.now()})})}
function xaCanvas(on){if(XA.cv){XA.cv.remove();XA.cv=null}if(!on)return;const dpr=window.devicePixelRatio||1;const cv=h('canvas',{style:'position:fixed;inset:0;width:100vw;height:100vh;z-index:15;touch-action:none;cursor:crosshair'});cv.width=innerWidth*dpr;cv.height=innerHeight*dpr;const g=cv.getContext('2d');g.scale(dpr,dpr);g.strokeStyle='rgba(30,110,255,.8)';g.lineWidth=4;g.lineCap=g.lineJoin='round';let P=null;
  cv.addEventListener('pointerdown',e=>{e.preventDefault();P=[[e.clientX,e.clientY]];g.beginPath();g.moveTo(e.clientX,e.clientY);try{cv.setPointerCapture(e.pointerId)}catch(x){}});
  cv.addEventListener('pointermove',e=>{if(!P)return;P.push([e.clientX,e.clientY]);g.lineTo(e.clientX,e.clientY);g.stroke()});
  const up=()=>{if(!P)return;const Q=P;P=null;g.clearRect(0,0,cv.width,cv.height);xaStroke(Q)};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  cv.addEventListener('wheel',e=>{try{scroller().scrollTop+=e.deltaY}catch(x){}},{passive:true});root.append(cv);XA.cv=cv}
function xaMode(m){XA.mode=XA.mode===m?'':m;xaCanvas(XA.mode==='pen');const B=root.querySelector('#xnav');if(B){B.querySelectorAll('[data-m]').forEach(b=>{b.style.background=b.getAttribute('data-m')===XA.mode?'#ffe08a':'rgba(255,255,255,.95)'})}
  xToast(XA.mode==='pen'?'✏️ القلم شغّال — ارسم تحت الكلام أو حوله · كبسة على خط بتمسحه · Esc أو ✏️ تطفّيه':XA.mode==='note'?'⭐ اكبس على كلمة عشان تحط جنبها ملاحظة أو صورة':'طفيت')}
const xaImg=f=>new Promise(res=>{const fr=new FileReader();fr.onload=()=>{const im=new Image();im.onload=()=>{const s=Math.min(1,900/Math.max(im.width,im.height));const c=document.createElement('canvas');c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',.7))};im.onerror=()=>res('');im.src=fr.result};fr.onerror=()=>res('');fr.readAsDataURL(f)});
function xaBox(kids){const old=root.querySelector('#xabox');if(old)old.remove();const W=h('div',{id:'xabox',style:'position:fixed;inset:0;z-index:21;background:rgba(0,0,0,.35);display:flex;align-items:center;justify-content:center'},h('div',{dir:'rtl',style:'font-family:-apple-system,system-ui,sans-serif;background:#fff;width:min(560px,94vw);max-height:86vh;overflow:auto;border-radius:16px;padding:14px;box-shadow:0 10px 40px rgba(0,0,0,.3);font-size:16px;line-height:1.7'},kids));W.onclick=e=>{if(e.target===W)W.remove()};root.append(W);return W}
const xaB=(t,f,st)=>{const b=h('button',{type:'button',style:'font:inherit;font-size:15px;border:1px solid #c9d6ce;background:#fff;border-radius:10px;padding:7px 12px;margin:4px;cursor:pointer;'+(st||'')},t);b.onclick=e=>{e.preventDefault();f()};return b};
function xaEdit(id,v){let img=v.img||'';const ta=h('textarea',{dir:'rtl',rows:'4',placeholder:'اكتب ملاحظتك…',style:'width:100%;box-sizing:border-box;font:inherit;font-size:16px;padding:8px;border:2px solid #e0a800;border-radius:10px'});ta.value=v.t||'';
  const pv=h('div');const pvp=()=>{pv.innerHTML='';if(img)pv.append(h('img',{src:img,style:'max-width:100%;border-radius:10px;margin-top:8px'}))};pvp();
  const fi=h('input',{type:'file',accept:'image/*',style:'display:none'});fi.onchange=async()=>{const f=fi.files&&fi.files[0];if(f){img=await xaImg(f);pvp()}};
  const W=xaBox([h('b',null,'⭐ ملاحظة جنب: «'+(v.q||'')+'»'),ta,pv,h('div',null,xaB('💾 احفظ',async()=>{if(!ta.value.trim()&&!img){W.remove();return}await xaPut(id,Object.assign({},v,{t:ta.value.trim(),img,at:Date.now()}));W.remove()},'background:#1f6b46;color:#fff;border-color:#1f6b46;font-weight:800'),xaB('📷 صورة',()=>fi.click()),img?xaB('🗑 شيل الصورة',()=>{img='';pvp()}):null,xaB('إلغاء',()=>W.remove())),fi]);setTimeout(()=>{try{ta.focus()}catch(e){}},50)}
function xaShow(id){const v=XA.N&&XA.N[id];if(!v||v.del)return;const W=xaBox([h('div',{style:'color:#8a6100;font-size:13px'},'⭐ جنب: «'+(v.q||'')+'»'),v.t?h('div',{style:'white-space:pre-wrap;margin:8px 0;font-size:17px'},v.t):null,v.img?h('img',{src:v.img,style:'max-width:100%;border-radius:10px'}):null,h('div',null,xaB('✏️ عدّل',()=>{W.remove();xaEdit(id,v)}),xaB('🗑 امسح',async()=>{await xaPut(id,{del:1,at:Date.now()});W.remove()}),xaB('✕ سكّر',()=>W.remove()))])}
function xaTapNote(e){const t=e.target;const p=t&&t.closest&&t.closest('li,p,td,th,h1,h2,h3,h4,summary,div');if(!p||!cur)return;const r=document.createRange();let best=null;
  for(const blk of [p]){const w=document.createTreeWalker(blk,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())){const re=/\S+/g;let m;while((m=re.exec(n.data))){r.setStart(n,m.index);r.setEnd(n,m.index+m[0].length);const q=r.getBoundingClientRect();if(e.clientX>=q.left-2&&e.clientX<=q.right+2&&e.clientY>=q.top-2&&e.clientY<=q.bottom+2){best={n,i:m.index,j:m.index+m[0].length};break}}if(best)break}}
  if(!best){xToast('اكبس على كلمة بالزبط');return}const b=xaBlk(best.n);const e2=xaOff(b,best.n,best.j);if(e2<0)return;const id='n'+Date.now().toString(36);xaEdit(id,{kind:'note',k:cur.key,sig:xaSig(b),s:xaOff(b,best.n,best.i),e:e2,q:best.n.data.slice(best.i,best.j)})}
try{xaLoad();setInterval(()=>{try{if(xVisible())xaApply()}catch(e){}},600);
  root.addEventListener('click',e=>{const st=e.target&&e.target.closest&&e.target.closest('.xnst');if(st){e.preventDefault();e.stopPropagation();xaShow(st.getAttribute('data-xn'));return}
    if(XA.mode==='note'&&e.target.closest&&e.target.closest('#app')){e.preventDefault();e.stopPropagation();xaTapNote(e);xaMode('note')}},true);
  window.__XANN={mode:xaMode,get:()=>XA,apply:xaApply,load:xaLoad,stroke:xaStroke};}catch(e){}

let XWM=null;const xArF=n=>{if(!n)return '';if(!XWM){try{XWM=JSON.parse(localStorage.getItem('tmFinAr1')||'{}')||{}}catch(e){XWM={}}setTimeout(()=>{XWM=null},60000)}if(XWM[n])return XWM[n];const a=xAr(n);return a||n};
/* ===== 🏅 النهائيات جوّا مكتبة البطولات (من النهائيات المحفوظة بأداة النهائيات) ===== */
const XF={code:'',dec:'',ok:0};
const xFS=()=>{try{return typeof FINSRC!=='undefined'?FINSRC:(window.__TMFINSRC||null)}catch(e){return window.__TMFINSRC||null}};
function xFinCode(){const FS=xFS();if(!FS||!cur)return '';const C=FS.comps();const m=cur.data.meta;let al='';try{al=TM_ALIAS()[m.id]||''}catch(e){}const ALT={EPL:'CL',UEFA:'EL',EM:'EURO',WM:'FIWC',CLI:'CLI',LIB:'CLI'};
  for(const k of [al,m.id,ALT[m.id],ALT[al]])if(k&&C.some(c=>c.code===k))return k;let nm='';try{nm=xNz((TM_ENTRY_OF(TM_BASE_META(m))||{}).n||m.ar||m.name||'')}catch(e){}const c=nm&&C.find(c=>{const n=xNz(c.name);return n&&(nm.indexOf(n)===0||n.indexOf(nm)===0)});return c?c.code:''}
function xFinCard(F,FS){const W=F.W||{},R=F.R||{};const wH=W.id===F.homeId;let big='—',sm=[];if(F.ft&&!F.ftUnknown){big=[wH?F.ft[0]:F.ft[1],wH?F.ft[1]:F.ft[0]];if(F.aet)sm.push('بعد التمديد')}else if(F.result)big=F.result;
  if(F.pens){sm.push('ترجيح '+(wH?F.pens[0]:F.pens[1])+'-'+(wH?F.pens[1]:F.pens[0]))}if(F.legs&&F.legs.length>1)sm.unshift('مجموع المباراتين');
  const tm=(S,ic)=>h('div',{style:'flex:1;text-align:center;min-width:0'},S.logo?h('img',{src:S.logo,alt:'',style:'width:46px;height:46px;object-fit:contain'}):h('div',{style:'font-size:30px'},'⚽'),h('div',{style:'font-weight:800;font-size:16px'},xArF(S.name||'?')),h('div',{style:'font-size:12px;color:#6b7a72'},ic),S.coach?h('div',{style:'font-size:12.5px;color:#2b5d84;margin-top:2px'},'🧑‍🏫 '+xArF(S.coach)):null);
  const pl={};[W,R].forEach(S=>(S.players||[]).forEach(p=>{pl[p.id]=p}));const sideOf=k=>{const hId=F.homeId;const tid=k==='h'?hId:(W.id===hId?R.id:W.id);return tid===W.id?W:R};
  const goals=(F.events||[]).length?h('details',{style:'margin-top:8px'},h('summary',{style:'cursor:pointer;font-weight:700'},'⚽ الأهداف ('+F.events.length+')'),F.events.map(e=>{const S=sideOf(e.side);const n=(e.scorer&&(e.scorer.name||(pl[e.scorer.id]||{}).name))||'';return h('div',{style:'display:flex;gap:8px;align-items:center;padding:3px 0;border-top:1px solid #eef2f6'},h('span',{style:'min-width:34px;color:#6b7a72'},e.min?e.min+"'":''),h('b',{style:'min-width:38px'},e.score||''),S.logo?h('img',{src:S.logo,style:'width:18px;height:18px;object-fit:contain'}):null,h('span',null,xArF(n)))})):null;
  const ord={GK:0,DF:1,MF:2,FW:3};const side=S=>h('div',{style:'flex:1;min-width:150px'},h('b',null,(S===W?'🏆 ':'🥈 ')+xArF(S.name||'')),(S.players||[]).filter(p=>p.role!=='B').sort((a,b)=>(ord[a.pg]??4)-(ord[b.pg]??4)).map(p=>h('div',{style:'font-size:14px;padding:1px 0'},(p.num?p.num+'. ':'')+xArF(p.name)+(p.cap?' ©':''))));
  const lu=(W.players||[]).length?h('details',{style:'margin-top:6px'},h('summary',{style:'cursor:pointer;font-weight:700'},'👥 التشكيلتين'),h('div',{style:'display:flex;gap:12px;flex-wrap:wrap;margin-top:6px'},side(W),side(R))):null;
  let mo=null;try{if(F.motm){const p=pl[F.motm.id]||F.motm;mo=h('div',{style:'margin-top:6px;font-size:14px'},'⭐ أفضل لاعب بالنهائي: ',h('b',null,xArF(p.name||'')))}}catch(e){}
  const y=FS.year(F);const rec=lib.find(x=>{const m=x.data.meta;if(!cur||x.key===cur.key)return false;const s=String(xSl(x));return (x.data.meta.id===cur.data.meta.id)&&(s.indexOf(String(y))>=0||+m.season===y||+m.season+1===y)});
  return h('section',{class:'card',style:'padding:12px 14px;margin:10px 0;border-radius:16px;border:1px solid #dfe7e2;background:#fff'},
    h('div',{style:'display:flex;gap:8px;align-items:center;flex-wrap:wrap;font-size:13px;color:#6b7a72'},h('b',{style:'font-size:17px;color:#1f6b46'},String(F.season||y||'نهائي')),[F.date,F.venue].filter(Boolean).join(' · '),h('span',{style:'flex:1'}),rec?h('button',{type:'button',class:'btn sm',onclick:()=>{xTick();openKey(rec.key)}},'📂 افتح الموسم'):null),
    h('div',{style:'display:flex;align-items:center;gap:8px;margin-top:8px'},tm(W,'🏆 البطل'),h('div',{style:'text-align:center;min-width:80px'},h('div',{style:'font-size:30px;font-weight:900;display:flex;gap:8px;justify-content:center'},Array.isArray(big)?[h('span',null,String(big[0])),h('span',null,'-'),h('span',null,String(big[1]))]:big),sm.length?h('div',{style:'font-size:12px;color:#6b7a72'},sm.join(' · ')):null),tm(R,'🥈 الوصيف')),
    F.warn?h('div',{style:'font-size:12.5px;color:#9a5b00'},'⚠️ '+F.warn):null,mo,goals,lu)}
function xFinView(d){const FS=xFS();if(!FS)return [h('section',{class:'card pad'},'أداة النهائيات مش موجودة')];
  if(!XF.ok){XF.ok=1;FS.refresh().then(()=>{if(tab==='finals')render()}).catch(()=>{});}
  const C=FS.comps();if(!C.length)return [h('section',{class:'card pad'},h('b',null,'🏅 لسا ما في نهائيات محفوظة'),h('div',{class:'muted small'},'اجمعها من تبويب «🏅 النهائيات» بالأداة، وبتطلع هون مرتّبة.'))];
  const mine=xFinCode();if(!XF.code||!C.some(c=>c.code===XF.code)||XF.auto!==(cur&&cur.key)){XF.auto=cur&&cur.key;if(mine)XF.code=mine;else if(!C.some(c=>c.code===XF.code))XF.code=C[0].code;XF.dec=''}
  const L=FS.finals(XF.code).slice().reverse();const decs=[...new Set(L.map(F=>Math.floor((FS.year(F)||0)/10)*10).filter(Boolean))];
  const sel=h('select',{class:'libsel','aria-label':'البطولة',onchange:e=>{XF.code=e.target.value;XF.dec='';render()}},C.map(c=>h('option',{value:c.code,selected:c.code===XF.code},c.name+' ('+c.n+')')));
  const chip=(v,t)=>h('button',{type:'button',class:'chip','aria-pressed':XF.dec===v?'true':'false',onclick:()=>{XF.dec=v;render()}},t);
  const shown=L.filter(F=>!XF.dec||Math.floor((FS.year(F)||0)/10)*10===+XF.dec);
  return [h('section',{class:'card pad'},h('div',{style:'display:flex;gap:8px;align-items:center;flex-wrap:wrap'},h('b',null,'🏅 النهائيات'),sel,mine&&mine===XF.code?h('span',{class:'muted small'},'(نفس البطولة المفتوحة)'):null),
      h('div',{class:'rchips',style:'display:flex;flex-wrap:wrap;gap:6px;margin-top:8px'},chip('','الكل ('+L.length+')'),decs.map(x=>chip(String(x),x+'s')))),
    ].concat(shown.length?shown.map(F=>xFinCard(F,FS)):[h('div',{class:'muted'},'ما في نهائيات بهالفترة')])}
try{if(!TABS.some(t=>t[0]==='finals'))TABS.push(['finals','🏅 النهائيات'])}catch(e){}

/* ===== 📈 الموسم الحالي من جوّا المكتبة (T) ===== */
function xTop(){const f=window.__TMTOPNOW;if(typeof f!=='function'){xToast('ما لقيت «هدافين الموسم»');return}try{f(()=>{})}catch(e){return}const m=cur&&cur.data.meta;let k=m&&m.id;try{k=(TM_ALIAS()[k])||k}catch(e){}
  let n=0;const t=setInterval(()=>{n++;try{const H=document.getElementById('tm-topnow'),S=H&&H.shadowRoot;const el=S&&k&&(S.querySelector('.cp[data-k="'+k+'"]')||(m&&S.querySelector('.cp[data-k="'+m.id+'"]')));if(el){clearInterval(t);el.scrollIntoView({block:'start'});el.style.outline='3px solid #e0a800';el.style.borderRadius='12px'}}catch(e){}if(n>20)clearInterval(t)},250)}
try{window.__XNAV.top=xTop}catch(e){}
