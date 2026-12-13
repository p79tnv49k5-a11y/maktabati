/* ===== 📈 هدافين وصنّاع الموسم الحالي: توب 3 لكل بطولة مهمة (قارة ← دولة ← دوري/كاس) =====
   المصدر: صفحة Scorer list بترانسفيرماركت لكل بطولة (الموسم الحالي)، على مهل، وبنوقف إذا طلب تأكيد.
   بينحفظ بـtm-30 kv 'topNow' (بيتزامن بين الأجهزة: الأحدث بيغلب لكل بطولة). */
(function(){
const TN_CONT=[
 ['eu','🇪🇺','أوروبا',[
  ['🏆','بطولات أوروبا',[['CL','دوري أبطال أوروبا',1],['EL','الدوري الأوروبي',1],['UCOL','دوري المؤتمر',1]]],
  ['🏴󠁧󠁢󠁥󠁮󠁧󠁿','إنجلترا',[['GB1','الدوري الإنجليزي'],['GB2','التشامبيونشيب'],['FAC','كأس إنجلترا',1],['CGB','كأس الرابطة',1]]],
  ['🇪🇸','إسبانيا',[['ES1','الدوري الإسباني'],['ES2','الدرجة الثانية'],['CDR','كأس الملك',1]]],
  ['🇮🇹','إيطاليا',[['IT1','الدوري الإيطالي'],['IT2','الدرجة الثانية'],['CIT','كأس إيطاليا',1]]],
  ['🇩🇪','ألمانيا',[['L1','الدوري الألماني'],['L2','الدرجة الثانية'],['DFB','كأس ألمانيا',1]]],
  ['🇫🇷','فرنسا',[['FR1','الدوري الفرنسي'],['FR2','الدرجة الثانية'],['FRC','كأس فرنسا',1]]],
  ['🇵🇹','البرتغال',[['PO1','الدوري البرتغالي']]],['🇳🇱','هولندا',[['NL1','الدوري الهولندي']]],['🇹🇷','تركيا',[['TR1','الدوري التركي']]],
  ['🇧🇪','بلجيكا',[['BE1','الدوري البلجيكي']]],['🏴󠁧󠁢󠁳󠁣󠁴󠁿','اسكتلندا',[['SC1','الدوري الاسكتلندي']]],['🇬🇷','اليونان',[['GR1','الدوري اليوناني']]],
  ['🇷🇺','روسيا',[['RU1','الدوري الروسي']]],['🇺🇦','أوكرانيا',[['UKR1','الدوري الأوكراني']]],['🇦🇹','النمسا',[['A1','الدوري النمساوي']]],
  ['🇨🇭','سويسرا',[['C1','الدوري السويسري']]],['🇩🇰','الدنمارك',[['DK1','الدوري الدنماركي']]],['🇸🇪','السويد',[['SE1','الدوري السويدي']]],
  ['🇳🇴','النرويج',[['NO1','الدوري النرويجي']]],['🇵🇱','بولندا',[['PL1','الدوري البولندي']]],['🇨🇿','التشيك',[['TS1','الدوري التشيكي']]],
  ['🇭🇷','كرواتيا',[['KR1','الدوري الكرواتي']]],['🇷🇸','صربيا',[['SER1','الدوري الصربي']]]]],
 ['as','🌏','آسيا',[
  ['🏆','بطولات آسيا',[['ACLE','دوري أبطال آسيا للنخبة',1],['ACL2','دوري أبطال آسيا 2',1]]],
  ['🇸🇦','السعودية',[['SA1','الدوري السعودي']]],['🇶🇦','قطر',[['QSL','الدوري القطري']]],['🇦🇪','الإمارات',[['UAE1','الدوري الإماراتي']]],
  ['🇯🇴','الأردن',[['JOR1','الدوري الأردني']]],['🇮🇶','العراق',[['IRQ1','الدوري العراقي']]],['🇮🇷','إيران',[['IRN1','الدوري الإيراني']]],
  ['🇯🇵','اليابان',[['JAP1','الدوري الياباني']]],['🇰🇷','كوريا الجنوبية',[['RSK1','الدوري الكوري']]],['🇨🇳','الصين',[['CSL','الدوري الصيني']]],
  ['🇦🇺','أستراليا',[['AUS1','الدوري الأسترالي']]]]],
 ['am','🌎','الأمريكتين',[
  ['🏆','بطولات أمريكا الجنوبية',[['CLI','كوبا ليبرتادوريس',1],['CS','كوبا سود أمريكانا',1]]],
  ['🇧🇷','البرازيل',[['BRA1','الدوري البرازيلي']]],['🇦🇷','الأرجنتين',[['AR1N','الدوري الأرجنتيني']]],['🇺🇸','أمريكا',[['MLS1','الدوري الأمريكي']]],
  ['🇲🇽','المكسيك',[['MEXA','الدوري المكسيكي']]],['🇨🇴','كولومبيا',[['COL1','الدوري الكولومبي']]],['🇺🇾','الأوروغواي',[['URU1','الدوري الأوروغوياني']]]]],
 ['af','🌍','أفريقيا',[
  ['🏆','بطولات أفريقيا',[['ACL','دوري أبطال أفريقيا',1]]],
  ['🇪🇬','مصر',[['EGY1','الدوري المصري']]],['🇲🇦','المغرب',[['MAR1','الدوري المغربي']]],['🇹🇳','تونس',[['TUN1','الدوري التونسي']]],
  ['🇩🇿','الجزائر',[['ALG1','الدوري الجزائري']]],['🇿🇦','جنوب أفريقيا',[['RSA1','الدوري الجنوب أفريقي']]]]],
 ['wd','🌐','بطولات العالم والمنتخبات',[
  ['🏆','المنتخبات',[['FIWC','كأس العالم',1],['KLUB','كأس العالم للأندية',1]]]]]];
let TNX=[];const tnX=()=>TNX;
function tnAll(){const L=[];TN_CONT.forEach(([ck,cf,cn,G])=>G.forEach(([f,n,C])=>C.forEach(c=>L.push({k:c[0],nm:c[1],cup:!!c[2],cont:ck,ctry:n,fl:f}))));tnX().forEach(x=>{if(!L.some(y=>y.k===x.k))L.push(Object.assign({cont:'x',ctry:'بطولات زدتها',fl:'➕'},x))});return L}
function tnDb(){return new Promise(res=>{let r;try{r=indexedDB.open('tm-30')}catch(e){res(null);return}r.onupgradeneeded=()=>{const d=r.result;['bank','kv','img'].forEach(n=>{if(!d.objectStoreNames.contains(n))d.createObjectStore(n)})};r.onsuccess=()=>res(r.result);r.onerror=()=>res(null)})}
async function tnKv(k,v){const d=await tnDb();if(!d)return undefined;try{if(!d.objectStoreNames.contains('kv'))return undefined;return await new Promise(res=>{const t=d.transaction('kv',v===undefined?'readonly':'readwrite');const q=v===undefined?t.objectStore('kv').get(k):t.objectStore('kv').put(v,k);t.oncomplete=()=>res(q.result);t.onerror=t.onabort=()=>res(undefined)})}finally{d.close()}}
let tnLast=0;const tnSleep=ms=>new Promise(r=>setTimeout(r,ms));
async function tnDoc(path){const w=tnLast+2200+Math.random()*1300-Date.now();if(w>0)await tnSleep(w);tnLast=Date.now();
  for(let t=0;t<3;t++){let r;try{r=await fetch(path,{credentials:'include'})}catch(e){if(t<2){await tnSleep(4000);continue}throw e}
    if(r.status===429||r.status>=500){if(t<2){await tnSleep((t+1)*25000);continue}throw Error('BUSY')}if(r.status===404)return null;if(!r.ok)throw Error('HTTP '+r.status);
    const tx=await r.text();if(!/class="items"/.test(tx)&&/captcha|human verification|challenge-platform|Just a moment/i.test(tx))throw Error('HUMAN');return new DOMParser().parseFromString(tx,'text/html')}throw Error('BUSY')}
function tnParse(doc){if(!doc)return null;let best=null;doc.querySelectorAll('table.items').forEach(t=>{if(t.parentElement&&t.parentElement.closest('table.items'))return;const n=t.querySelectorAll(':scope>tbody>tr a[href*="/profil/spieler/"]').length;if(!best||n>best.n)best={t,n}});if(!best||!best.n)return null;const t=best.t;
  const HD=[];const hr=t.querySelector(':scope>thead>tr');if(hr)for(const th of hr.children){const lab=[th.textContent,...[th,...th.querySelectorAll('[title]')].map(x=>x.getAttribute('title')||'')].join(' ').toLowerCase();const cs=+th.getAttribute('colspan')||1;for(let k=0;k<cs;k++)HD.push(lab)}
  const gi=HD.findIndex(l=>/\bgoals?\b|\btore\b/.test(l)),ai=HD.findIndex(l=>/assist|vorlage/.test(l)),mi=HD.findIndex(l=>/appearances|einsätze|matches|spiele/.test(l));if(gi<0||ai<0)return null;
  const num=td=>{const x=(td&&td.textContent||'').replace(/\s+/g,'');return /^\d+$/.test(x)?+x:(x==='-'?0:null)};const rows=[];
  for(const tr of t.querySelectorAll(':scope>tbody>tr')){const C=[];for(const td of tr.children){const cs=+td.getAttribute('colspan')||1;for(let k=0;k<cs;k++)C.push(td)}const pa=tr.querySelector('a[href*="/profil/spieler/"]');if(!pa)continue;
    const g=num(C[gi]),a=num(C[ai]);if(g==null&&a==null)continue;const ca=tr.querySelector('a[href*="/verein/"]');const im=tr.querySelector('img.bilderrahmen-fixed');
    rows.push({id:(pa.getAttribute('href').match(/spieler\/(\d+)/)||[])[1]||'',n:(pa.getAttribute('title')||pa.textContent).replace(/\s+/g,' ').trim(),c:ca?(ca.getAttribute('title')||'').trim():'',nat:((tr.querySelector('img.flaggenrahmen')||{}).title)||'',ph:im?(im.getAttribute('data-src')||im.getAttribute('src')||''):'',g:g||0,a:a||0,m:mi>=0?num(C[mi]):null})}
  if(!rows.length)return null;const top=(k)=>rows.filter(r=>r[k]>0).sort((x,y)=>y[k]-x[k]||(x.m||99)-(y.m||99)).slice(0,3).map(r=>({id:r.id,n:r.n,c:r.c,nat:r.nat,ph:/^https?:/.test(r.ph)?r.ph:'',v:r[k],m:r.m}));
  const hd=((doc.querySelector('h1,h2')||{}).textContent||'')+' '+((doc.querySelector('.content-box-headline')||{}).textContent||'');const se=(hd.match(/\b(\d{2}\/\d{2}|\d{4})\b/)||[])[1]||'';
  return{g:top('g'),a:top('a'),se}}
const tnSeL=(s)=>s.se||(s.sid?(s.sid.slice(2)+'/'+String(+s.sid.slice(2)+1).padStart(2,'0')):'');
/* أكثر 3 حراس كلين شيت (صفحة Clean sheets) */
function tnCS(doc){if(!doc)return null;const t=[...doc.querySelectorAll('table.items')].find(x=>x.querySelector('a[href*="/profil/spieler/"]'));if(!t)return null;const HD=[];const hr=t.querySelector(':scope>thead>tr');if(hr)for(const th of hr.children){const cs=+th.getAttribute('colspan')||1;for(let k=0;k<cs;k++)HD.push(th.textContent.toLowerCase())}
  const ci=HD.findIndex(l=>/clean|zu null|weiße/.test(l)),mi=HD.findIndex(l=>/match|spiele|einsätze/.test(l));if(ci<0)return null;const num=td=>{const x=(td&&td.textContent||'').replace(/\s+/g,'');return /^\d+$/.test(x)?+x:null};const L=[];
  for(const tr of t.querySelectorAll(':scope>tbody>tr')){const C=[];for(const td of tr.children){const cs=+td.getAttribute('colspan')||1;for(let k=0;k<cs;k++)C.push(td)}const pa=tr.querySelector('a[href*="/profil/spieler/"]');if(!pa)continue;const v=num(C[ci]);if(!v)continue;
    const inl=tr.querySelector('table.inline-table');const trs=inl?inl.querySelectorAll('tr'):[];const club=trs.length>1?trs[trs.length-1].textContent.replace(/\s+/g,' ').trim():'';const im=tr.querySelector('img.bilderrahmen-fixed');
    L.push({id:(pa.getAttribute('href').match(/spieler\/(\d+)/)||[])[1]||'',n:(pa.getAttribute('title')||pa.textContent).trim(),c:club,ph:im?(im.getAttribute('data-src')||im.getAttribute('src')||''):'',v,m:mi>=0?num(C[mi]):null})}
  return L.length?L.sort((a,b)=>b.v-a.v||(a.m||99)-(b.m||99)).slice(0,3):null}
/* أحدث موسم بقائمة المواسم (الصفحة أحيانًا بتفتح عالموسم اللي خلص) */
function tnSeasons(doc){const sel=doc&&doc.querySelector('select[name="saison_id"]');if(!sel)return{cur:'',max:''};const v=[...sel.querySelectorAll('option')].map(o=>o.value).filter(x=>/^\d{4}$/.test(x));const so=sel.querySelector('option[selected]');return{cur:so&&/^\d{4}$/.test(so.value)?so.value:'',max:v.length?String(Math.max(...v.map(Number))):''}}
/* أول 3 بجدول الترتيب */
function tnTable(doc){if(!doc)return null;const t=[...doc.querySelectorAll('table.items')].find(x=>x.querySelector('td.hauptlink a[title]'));if(!t)return null;const HD=[];const hr=t.querySelector(':scope>thead>tr');if(hr)for(const th of hr.children){const lab=[th.textContent,...[th,...th.querySelectorAll('[title]')].map(x=>x.getAttribute('title')||'')].join(' ').toLowerCase();const cs=+th.getAttribute('colspan')||1;for(let k=0;k<cs;k++)HD.push(lab)}
  const mi=HD.findIndex(l=>/matches|spiele/.test(l)),pi=HD.findIndex(l=>/\bpts\b|punkte|points/.test(l));const out=[];
  for(const tr of t.querySelectorAll(':scope>tbody>tr')){const C=[];for(const td of tr.children){const cs=+td.getAttribute('colspan')||1;for(let k=0;k<cs;k++)C.push(td)}const a=tr.querySelector('td.hauptlink a[title]');if(!a)continue;const rk=parseInt((C[0]&&C[0].textContent||'').trim(),10);const num=td=>{const x=(td&&td.textContent||'').replace(/\s+/g,'');return /^-?\d+$/.test(x)?+x:null};
    out.push({r:rk||out.length+1,c:a.getAttribute('title').trim(),id:(String(a.getAttribute('href')).match(/verein\/(\d+)/)||[])[1]||'',m:mi>=0?num(C[mi]):null,p:pi>=0?num(C[pi]):num(C[C.length-1])});if(out.length>=3)break}
  return out.length?out:null}
/* مدرب وملعب النادي (صفحة النادي، ولو ما بان المدرب: صفحة مدربين النادي). بنخزّنهم 3 أيام */
let TNCL=null;async function tnClub(id){if(!id)return null;if(!TNCL)TNCL=(await tnKv('topNowClub'))||{};const c=TNCL[id];if(c&&Date.now()-c.at<3*864e5)return c;
  const d=await tnDoc('/x/startseite/verein/'+id);if(!d)return null;const sa=d.querySelector('.data-header__items a[href*="/stadion/verein/"]')||d.querySelector('a[href*="/stadion/verein/"]');const st=sa?sa.textContent.trim():'';
  let co=null;const lab=[...d.querySelectorAll('td,div,span,dt')].find(e=>/^\s*(Manager|Head Coach|Coach|Trainer|Cheftrainer)\s*:?\s*$/i.test(e.textContent));if(lab){const row=lab.closest('tr,li,dl,div.row')||lab.parentElement;const a=row&&row.querySelector('a[href*="/profil/trainer/"]');if(a)co={n:(a.getAttribute('title')||a.textContent).trim(),id:(a.getAttribute('href').match(/trainer\/(\d+)/)||[])[1]||''}}
  if(!co){try{const d2=await tnDoc('/x/mitarbeiterhistorie/verein/'+id+'/personalie_id/1');const a=d2&&d2.querySelector('table.items a[href*="/profil/trainer/"]');if(a)co={n:(a.getAttribute('title')||a.textContent).trim(),id:(a.getAttribute('href').match(/trainer\/(\d+)/)||[])[1]||''}}catch(e){if(/HUMAN|BUSY/.test(String(e&&e.message)))throw e}}
  const o={at:Date.now(),st,co};TNCL[id]=o;await tnKv('topNowClub',TNCL);return o}
async function tnOne(c){const tries=c.cup?['pokalwettbewerb','wettbewerb']:['wettbewerb','pokalwettbewerb'];
  for(const ty of tries){const base='/x/scorerliste/'+ty+'/'+encodeURIComponent(c.k);let d=await tnDoc(base);if(!d)continue;let r=tnParse(d);const S=tnSeasons(d);let sid=S.cur;
    if(S.max&&S.cur&&+S.max>+S.cur){const d2=await tnDoc(base+'/saison_id/'+S.max);const r2=tnParse(d2);if(r2){r=r2;sid=S.max}}
    if(!r)continue;r.sid=sid;
    try{const dc=await tnDoc('/x/weisseweste/'+ty+'/'+encodeURIComponent(c.k)+(sid?'/saison_id/'+sid:''));r.k=tnCS(dc)}catch(e){if(/HUMAN|BUSY/.test(String(e&&e.message)))throw e}
    if(!c.cup&&ty==='wettbewerb'){try{const dt=await tnDoc('/x/tabelle/wettbewerb/'+encodeURIComponent(c.k)+(sid?'/saison_id/'+sid:''));r.t=tnTable(dt);for(const x of (r.t||[])){const cl=await tnClub(x.id);if(cl){x.st=cl.st;x.co=cl.co&&cl.co.n||'';x.coid=cl.co&&cl.co.id||''}}}catch(e){if(/HUMAN|BUSY/.test(String(e&&e.message)))throw e}}
    return r}return null}
let TNST=null;
async function tnCollect(list,say,st){const S=(await tnKv('topNow'))||{};let ok=0,no=[];
  for(let i=0;i<list.length;i++){if(st.stop)break;const c=list[i];say('⏳ '+(i+1)+'/'+list.length+' — '+c.fl+' '+c.nm);
    try{const r=await tnOne(c);if(r){S[c.k]=Object.assign({at:Date.now(),nm:c.nm},r);ok++;await tnKv('topNow',S)}else no.push(c.nm)}
    catch(e){const m=String(e&&e.message||e);if(/HUMAN/.test(m)){say('⚠️ ترانسفيرماركت طلب «أكّد إنك إنسان» — وقفت. افتح أي صفحة بترانسفيرماركت وأكّد بنفسك، وبعدين كمّل.','e');break}if(/BUSY/.test(m)){say('⚠️ ترانسفيرماركت مشغول — وقفت، جرّب بعد شوي','e');break}no.push(c.nm)}}
  return{ok,no}}
function tnOpen(onBack){let host=document.getElementById('tm-topnow');if(host)host.remove();host=document.createElement('div');host.id='tm-topnow';host.style.cssText='position:fixed;inset:0;z-index:2147483646';document.documentElement.appendChild(host);const R=host.attachShadow({mode:'open'});
  const E=(t,a,...k)=>{const e=document.createElement(t);if(a)for(const x in a){if(x==='class')e.className=a[x];else if(x.startsWith('on'))e[x]=a[x];else if(a[x]!=null)e.setAttribute(x,a[x])}k.flat(9).forEach(c=>{if(c==null||c===false)return;e.append(c.nodeType?c:String(c))});return e};
  const st=E('style');st.textContent=':host{all:initial}*{box-sizing:border-box}.w{position:absolute;inset:0;overflow:auto;-webkit-overflow-scrolling:touch;background:#f4f6f5;color:#16221c;font:16px/1.6 -apple-system,system-ui,"Segoe UI",Tahoma,sans-serif;direction:rtl}.top{position:sticky;top:0;z-index:5;background:#1f6b46;color:#fff;padding:10px 12px;display:flex;gap:8px;align-items:center;flex-wrap:wrap}.top h1{font-size:19px;margin:0;flex:1;min-width:180px}button{font:inherit;font-size:15px;border:1px solid #c9d6ce;background:#fff;color:#16221c;border-radius:10px;padding:7px 12px;cursor:pointer}button.p{background:#1f6b46;color:#fff;border-color:#1f6b46}.top button{border-color:rgba(255,255,255,.5);background:rgba(255,255,255,.12);color:#fff}.in{padding:12px;max-width:1100px;margin:0 auto}.card{background:#fff;border:1px solid #dfe7e2;border-radius:14px;padding:12px 14px;margin:10px 0}.mut{color:#5b6b62;font-size:14px}.log{font-size:14.5px;line-height:1.8;max-height:120px;overflow:auto}.log .e{color:#b3261e}details.ct>summary{font-size:19px;font-weight:800;cursor:pointer;padding:6px 2px;list-style:none}details>summary::-webkit-details-marker{display:none}details.ct>summary::before{content:"▸ ";color:#1f6b46}details.ct[open]>summary::before{content:"▾ "}details.ct[open]>summary{position:sticky;top:52px;background:#f4f6f5;z-index:3}details.cy{background:#fff;border:1px solid #dfe7e2;border-radius:12px;margin:8px 0;padding:6px 12px}details.cy>summary{font-size:17.5px;font-weight:700;cursor:pointer;padding:4px 0}.cp{border-top:1px dashed #dfe7e2;padding:8px 0}.cp h3{font-size:17px;margin:2px 0 6px;color:#1f6b46}.cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:8px}.col b.t{display:block;font-size:15px;margin-bottom:4px}.r{display:flex;gap:8px;align-items:center;padding:5px 0;font-size:16px}.r .k{width:22px;text-align:center}.r img{width:34px;height:34px;border-radius:50%;object-fit:cover;background:#eef3f0}.r .n{flex:1;min-width:0}.r .n span.pl{font-weight:700;cursor:pointer;text-decoration:underline dotted;text-underline-offset:3px}.r .n small{display:block;color:#5b6b62;font-size:13.5px}.r .v{font-weight:800;font-size:18px;color:#1f6b46;min-width:34px;text-align:center}.sm{font-size:13px;color:#5b6b62}input{font:inherit;font-size:15px;padding:7px 9px;border:1px solid #c9d6ce;border-radius:10px;min-width:220px;flex:1}.row{display:flex;gap:6px;flex-wrap:wrap;align-items:center}';
  const close=()=>{host.remove();if(onBack)onBack()};const log=E('div',{class:'log'});const say=(t,c)=>log.prepend(E('div',{class:c==='e'?'e':''},t));
  const body=E('div');const runB=E('button',{class:'p'},'🔄 اجمع/حدّث الكل');const stopB=E('button',{style:'display:none'},'⏹ وقّف');
  const wrap=E('div',{class:'w'},E('div',{class:'top'},E('h1',null,'📈 هدافين وصنّاع الموسم'),runB,stopB,E('button',{onclick:close},'رجوع ✕')),E('div',{class:'in'},E('div',{class:'card'},E('div',{class:'mut'},'أول 3 بالترتيب (للدوريات) وتوب 3 هدافين وصنّاع وحراس كلين شيت للموسم الحالي بكل بطولة مهمة، من ترانسفيرماركت. اكبس «اجمع» كل فترة (أو جمّع قارة لحالها من جوّاها). بيمشي على مهل عشان ما يزعّل الموقع.'),log),body));
  R.append(st,wrap);
  const arN=n=>{try{return (window.__TMAR&&window.__TMAR(n))||n}catch(e){return n}};const arC=n=>{try{return (window.__CLUBAR&&window.__CLUBAR(n))||n}catch(e){return n}};
  const run=async list=>{if(TNST)return;TNST={stop:false};runB.disabled=true;stopB.style.display='';const t0=Date.now();try{if(!/transfermarkt\./i.test(location.host))throw Error('لازم تكون على موقع ترانسفيرماركت');const r=await tnCollect(list,say,TNST);say('✅ خلص: '+r.ok+' بطولة'+(r.no.length?' — ما لقيت بيانات لـ: '+r.no.join('، '):'')+' ⏱ '+Math.round((Date.now()-t0)/1000)+' ثانية')}catch(e){say('⚠️ '+(e&&e.message||e),'e')}TNST=null;runB.disabled=false;stopB.style.display='none';draw()};
  runB.onclick=()=>run(tnAll());stopB.onclick=()=>{if(TNST)TNST.stop=true;say('⏹ بوقّف بعد البطولة الحالية')};
  const rowsOf=(L,u)=>L&&L.length?L.map((p,i)=>{const pl=E('span',{class:'pl'},arN(p.n));pl.onclick=()=>{try{window.__TMCAR&&window.__TMCAR.show({kind:'player',id:p.id,name:p.n,ph:p.ph,nat:p.nat})}catch(e){}};
    const im=p.ph?E('img',{src:p.ph,alt:'',loading:'lazy',referrerpolicy:'no-referrer'}):E('span',{class:'k'},'👤');if(im.tagName==='IMG')im.onerror=()=>im.replaceWith(E('span',{class:'k'},'👤'));
    return E('div',{class:'r'},E('span',{class:'k'},['🥇','🥈','🥉'][i]||i+1),im,E('span',{class:'n'},pl,E('small',null,[arC(p.c),p.nat?((window.__TMNATTX&&window.__TMNATTX(p.nat))||p.nat):''].filter(Boolean).join(' · '))),E('span',{class:'v'},String(p.v),E('div',{class:'sm'},u)))}):E('div',{class:'sm'},'—');
  const draw=async()=>{const S=(await tnKv('topNow'))||{};const all=tnAll();const conts=TN_CONT.map(([ck,cf,cn,G])=>({ck,cf,cn,G:G.map(([f,n,C])=>({f,n,C:C.map(c=>({k:c[0],nm:c[1],cup:!!c[2],fl:f}))}))}));
    const X=tnX();if(X.length)conts.push({ck:'x',cf:'➕',cn:'بطولات زدتها',G:[{f:'➕',n:'بطولات زدتها',C:X.map(x=>Object.assign({fl:'➕'},x))}]});
    body.replaceChildren(...conts.map(co=>{const n=co.G.reduce((a,g)=>a+g.C.filter(c=>S[c.k]).length,0),tot=co.G.reduce((a,g)=>a+g.C.length,0);
      const d=E('details',{class:'ct'},E('summary',null,co.cf+' '+co.cn+' ',E('span',{class:'sm'},'('+n+'/'+tot+')')));d.open=false;
      d.append(E('div',{class:'row',style:'margin:4px 0 6px'},E('button',{onclick:()=>run(co.G.flatMap(g=>g.C.map(c=>Object.assign({cont:co.ck,ctry:g.n},c))))},'🔄 اجمع '+co.cn+' بس')));
      co.G.forEach(g=>{const cy=E('details',{class:'cy'},E('summary',null,g.f+' '+g.n));g.C.forEach(c=>{const s=S[c.k];cy.append(E('div',{class:'cp'},E('h3',null,(c.cup?'🏆 ':'⚽ ')+c.nm+(s&&tnSeL(s)?' '+tnSeL(s):''),s?E('span',{class:'sm'},' · آخر تحديث '+new Date(s.at).toLocaleDateString('ar')):null),
        s?E('div',{class:'cols'},s.t&&s.t.length?E('div',{class:'col'},E('b',{class:'t'},'🏆 المتصدرين'),s.t.map((x,i)=>E('div',{class:'r'},E('span',{class:'k'},['🥇','🥈','🥉'][i]||x.r),E('span',{class:'n'},E('b',null,arC(x.c)),x.st?E('small',null,'(🏟 '+x.st+')'):null,x.co?E('small',null,'👔 ',(()=>{const z=E('span',{class:'pl'},arN(x.co));z.onclick=()=>{try{window.__TMCAR&&window.__TMCAR.show({kind:'coach',id:x.coid,name:x.co})}catch(e){}};return z})()):null,x.m!=null?E('small',null,x.m+' مباراة'):null),E('span',{class:'v'},String(x.p==null?'':x.p),E('div',{class:'sm'},'نقطة'))))):null,E('div',{class:'col'},E('b',{class:'t'},'⚽ الهدافين'),rowsOf(s.g,'هدف')),E('div',{class:'col'},E('b',{class:'t'},'🅰️ الصنّاع'),rowsOf(s.a,'صناعة')),s.k&&s.k.length?E('div',{class:'col'},E('b',{class:'t'},'🧤 أكثر الحراس كلين شيت'),rowsOf(s.k,'كلين شيت')):null):E('div',{class:'sm'},'لسا ما انجمعت')))});d.append(cy)});return d}),
      (()=>{const inp=E('input',{placeholder:'الصق رابط بطولة من ترانسفيرماركت (أي دوري أو كاس)'});const nm=E('input',{placeholder:'اسمها بالعربي'});return E('div',{class:'card'},E('b',null,'➕ زيد بطولة مش موجودة'),E('div',{class:'row',style:'margin-top:6px'},inp,nm,E('button',{onclick:()=>{const m=String(inp.value).match(/\/(pokalwettbewerb|wettbewerb)\/([A-Za-z0-9]+)/);if(!m){say('⚠️ هاد مش رابط بطولة من ترانسفيرماركت','e');return}const L=tnX().filter(x=>x.k!==m[2]);L.push({k:m[2],nm:nm.value.trim()||m[2],cup:m[1]==='pokalwettbewerb'});TNX=L;tnKv('topNowX',L);inp.value='';nm.value='';say('➕ انضافت — اكبس «اجمع» تحت «بطولات زدتها»');draw()}},'زيد')))})())};
  tnKv('topNowX').then(v=>{TNX=Array.isArray(v)?v:[];draw()})}
try{window.__TMTOPNOW=tnOpen;window.__TMTOPNOWCAT=TN_CONT}catch(e){}
})();
