/* ===== ⚡ الموسم الحالي — كل اللي بتسأله تجارب الأداء عن الموسم بمكان واحد (طلب المستخدم 24/12) =====
   بينحقن جوّا top_now.js (نفس tnDoc/tnKv/tnCollect/tnSeL)، وبيفتح بـwindow.__TMNOW.
   الدوريات الخمس: الترتيب ومدرب كل نادي (من جمع 📈)، وهداف وصانع ورقم 10 والحارس الأساسي والاحتياط لكل نادي
   (صفحة إحصائيات النادي بالدوري)، وتغيير المدربين هالموسم (صفحة Changes in coach)، وانتقالات الشتا والصيف (صفحة Transfers للدوري).
   الأبطال: الأندية المشاركة (صفحة Participants) وهداف وصانع كل نادي بالأبطال.
   كله من ترانسفيرماركت على مهل، بيتخزّن بـtm-30 kv (بيتزامن)، واللي انجمع قريب بيتفوّت. */
const NW_L=[['GB1','الدوري الإنجليزي','🏴󠁧󠁢󠁥󠁮󠁧󠁿'],['ES1','الدوري الإسباني','🇪🇸'],['IT1','الدوري الإيطالي','🇮🇹'],['L1','الدوري الألماني','🇩🇪'],['FR1','الدوري الفرنسي','🇫🇷']];
const NW_H=36e5,NW_D=864e5;
const nwSid=()=>{const d=new Date();return String(d.getMonth()>=6?d.getFullYear():d.getFullYear()-1)};
async function nwDoc(path){const w=tnLast+1400+Math.random()*600-Date.now();if(w>0)await tnSleep(w);tnLast=Date.now();
  for(let t=0;t<3;t++){let r;try{r=await fetch(path,{credentials:'include'})}catch(e){if(t<2){await tnSleep(4000);continue}throw e}
    if(r.status===429||r.status>=500){if(t<2){await tnSleep((t+1)*25000);continue}throw Error('BUSY')}if(r.status===404)return null;if(!r.ok)throw Error('HTTP '+r.status);
    const tx=await r.text();if(!/class="(items|responsive-table|box)"/.test(tx)&&/captcha|human verification|challenge-platform|Just a moment/i.test(tx))throw Error('HUMAN');return new DOMParser().parseFromString(tx,'text/html')}throw Error('BUSY')}
function nwHead(t){const HD=[];const hr=t.querySelector(':scope>thead>tr');if(hr)for(const th of hr.children){const lab=[th.textContent,...[th,...th.querySelectorAll('[title]')].map(x=>x.getAttribute('title')||'')].join(' ').toLowerCase();const cs=+th.getAttribute('colspan')||1;for(let k=0;k<cs;k++)HD.push(lab)}return HD}
function nwCells(tr){const C=[];for(const td of tr.children){const cs=+td.getAttribute('colspan')||1;for(let k=0;k<cs;k++)C.push(td)}return C}
const nwNum=td=>{const x=(td&&td.textContent||'').replace(/[\s.']/g,'');return /^\d+$/.test(x)?+x:0};
const nwTx=e=>String(e&&e.textContent||'').replace(/\s+/g,' ').trim();
const nwImg=im=>{const s=im?(im.getAttribute('data-src')||im.getAttribute('src')||''):'';return /^https?:/.test(s)&&!/default/.test(s)?s:''};
/* صفحة إحصائيات النادي ← [id,اسم,رقم,مركز,أهداف,صناعة,مباريات,دقايق,جنسية,صورة] */
function nwStats(doc){if(!doc)return null;let best=null;doc.querySelectorAll('table.items').forEach(t=>{if(t.parentElement&&t.parentElement.closest('table.items'))return;const n=t.querySelectorAll(':scope>tbody>tr a[href*="/profil/spieler/"]').length;if(!best||n>best.n)best={t,n}});if(!best||!best.n)return null;
  const t=best.t,HD=nwHead(t),ix=re=>HD.findIndex(l=>re.test(l));const ap=ix(/appearances|einsätze/),gi=ix(/\bgoals?\b|\btore\b/),ai=ix(/assists?|vorlagen?/),mi=ix(/minutes|minuten|einsatzzeit/);const L=[];
  for(const tr of t.querySelectorAll(':scope>tbody>tr')){const a=tr.querySelector('td.hauptlink a[href*="/profil/spieler/"]')||tr.querySelector('a[href*="/profil/spieler/"]');if(!a)continue;const id=(a.getAttribute('href').match(/spieler\/(\d+)/)||[])[1]||'';if(!id||L.some(x=>x[0]===id))continue;
    const C=nwCells(tr);const it=tr.querySelector('table.inline-table');const pr=it?[...it.querySelectorAll('tr')]:[];const pos=pr.length>1?nwTx(pr[pr.length-1]):'';const num=nwTx(tr.querySelector('.rn_nummer'));
    L.push([id,(a.getAttribute('title')||a.textContent).replace(/\s+/g,' ').trim(),/^\d+$/.test(num)?num:'',pos,gi>=0?nwNum(C[gi]):0,ai>=0?nwNum(C[ai]):0,ap>=0?nwNum(C[ap]):0,mi>=0?nwNum(C[mi]):0,((tr.querySelector('img.flaggenrahmen')||{}).title)||'',nwImg(tr.querySelector('img.bilderrahmen-fixed'))])}
  return L.length?L:null}
/* الصور بس للمهمين (أول 3 هدافين وصنّاع، رقم 10، الحراس) عشان الحجم */
function nwPack(L,sid){const keep=new Set();const by=i=>L.slice().sort((x,y)=>y[i]-x[i]).slice(0,3).forEach(r=>{if(r[i]>0)keep.add(r[0])});by(4);by(5);L.forEach(r=>{if(r[2]==='10'||/goalkeeper|torwart/i.test(r[3]))keep.add(r[0])});return{at:Date.now(),sid,L:L.map(r=>keep.has(r[0])?r:r.slice(0,9))}}
const nwDate=s=>{const m=String(s||'').match(/^(\d{1,2})[\/.](\d{1,2})[\/.](\d{4})$/);if(m)return m[3]+'-'+m[2].padStart(2,'0')+'-'+m[1].padStart(2,'0');const d=Date.parse(s);return isNaN(d)?'':new Date(d).toISOString().slice(0,10)};
/* صفحة تغيير المدربين ← [{cid,c,o:{n,id,ph} اللي طلع,s:{...} اللي إجا,dd,pre}] */
function nwCoachCh(doc){if(!doc)return null;const t=[...doc.querySelectorAll('table.items')].find(x=>x.querySelector('a[href*="/profil/trainer/"]'));if(!t)return [];const out=[];let pre=false;
  for(const tr of t.querySelectorAll(':scope>tbody>tr')){const ex=tr.querySelector('td.extrarow');if(ex){pre=/prior|before|vor dem|vor beginn/i.test(ex.textContent);continue}
    const ca=tr.querySelector('a[href*="/verein/"]');const T=[...tr.querySelectorAll('a[href*="/profil/trainer/"]')].filter((a,i,A)=>A.findIndex(b=>b.getAttribute('href')===a.getAttribute('href'))===i);if(!ca||!T.length)continue;
    const pc=a=>{if(!a)return null;const r=a.closest('table.inline-table');return{n:(a.getAttribute('title')||a.textContent).trim(),id:(a.getAttribute('href').match(/trainer\/(\d+)/)||[])[1]||'',ph:nwImg(r&&r.querySelector('img.bilderrahmen-fixed'))}};
    const dt=[...tr.children].map(nwTx).find(x=>/^\d{1,2}[\/.]\d{1,2}[\/.]\d{4}$|^[A-Z][a-z]{2} \d{1,2}, \d{4}$/.test(x))||'';
    out.push({cid:(ca.getAttribute('href').match(/verein\/(\d+)/)||[])[1]||'',c:(ca.getAttribute('title')||nwTx(ca)).trim(),o:pc(T[0]),s:pc(T[1]),dd:nwDate(dt),pre})}
  return out}
/* صفحة انتقالات الدوري ← [{cid,c,i:[[id,اسم,عمر,مركز,قيمة,النادي التاني,المبلغ,جنسية]],o:[...]}] */
function nwTr(doc){if(!doc)return null;const out=[];
  doc.querySelectorAll('div.box').forEach(bx=>{const T=[...bx.querySelectorAll('div.responsive-table table')];if(!T.length)return;const h=bx.querySelector('h2');if(!h)return;const im=h.querySelector('img[title]'),ha=h.querySelector('a[href]');
    const cid=((ha&&ha.getAttribute('href')||'').match(/#to-(\d+)|verein\/(\d+)/)||[]).slice(1).find(Boolean)||((im&&im.getAttribute('src')||'').match(/wappen\/[^/]+\/(\d+)\./)||[])[1]||'';const c=((im&&im.getAttribute('title'))||nwTx(h)).trim();if(!c)return;const o={cid,c,i:[],o:[]};
    T.forEach((t,k)=>{const th=nwTx(t.querySelector('thead th')).toLowerCase();const dir=/^(in|zug|arriv)/.test(th)?'i':/^(out|abg|depart)/.test(th)?'o':(k?'o':'i');
      t.querySelectorAll(':scope>tbody>tr').forEach(tr=>{const a=tr.querySelector('a[href*="/profil/spieler/"]');if(!a)return;const id=(a.getAttribute('href').match(/spieler\/(\d+)/)||[])[1]||'';const oc=tr.querySelector('td.verein-flagge-transfer-cell a[href*="/verein/"]')||[...tr.querySelectorAll('a[href*="/verein/"]')].pop();const tx=cl=>nwTx(tr.querySelector('td.'+cl));
        o[dir].push([id,(a.getAttribute('title')||a.textContent).trim(),tx('alter-transfer-cell'),tx('pos-transfer-cell'),tx('mw-transfer-cell'),oc?(oc.getAttribute('title')||nwTx(oc)).trim():'',nwTx(tr.lastElementChild),((tr.querySelector('img.flaggenrahmen')||{}).title)||''])})});
    out.push(o)});return out}
/* صفحة المشاركين بالأبطال ← [{id,c,el:خرج}] */
function nwTeams(doc){if(!doc)return null;const out=[];const hdOf=t=>{let e=t;while(e&&e!==doc.body){let p=e.previousElementSibling;while(p){const x=nwTx(p);if(/eliminat|ausgeschieden|still represented|noch vertreten/i.test(x)&&x.length<120)return x;p=p.previousElementSibling}e=e.parentElement}return ''};doc.querySelectorAll('table.items').forEach(t=>{const hd=hdOf(t);const el=/eliminat|ausgeschieden/i.test(hd)?1:/still represented|noch vertreten/i.test(hd)?0:null;t.querySelectorAll(':scope>tbody>tr').forEach(tr=>{const a=tr.querySelector('td.hauptlink a[href*="/verein/"]')||tr.querySelector('a[href*="/verein/"]');if(!a)return;const id=(a.getAttribute('href').match(/verein\/(\d+)/)||[])[1]||'';if(!id||out.some(x=>x.id===id))return;out.push({id,c:(a.getAttribute('title')||nwTx(a)).trim(),el})})});return out.length?out:null}
function nwInfo(o){if(!o||!o.L||!o.L.length)return null;const L=o.L.map(r=>({id:r[0],n:r[1],num:r[2],pos:r[3],g:r[4],a:r[5],ap:r[6],mi:r[7],nat:r[8],ph:r[9]||''}));
  const top=k=>{const m=Math.max(0,...L.map(p=>p[k]));return m>0?L.filter(p=>p[k]===m).sort((x,y)=>x.mi-y.mi).slice(0,3):[]};const gks=L.filter(p=>/goalkeeper|torwart/i.test(p.pos)).sort((x,y)=>y.mi-x.mi||y.ap-x.ap);
  return{L,sc:top('g'),as:top('a'),gk:gks[0]||null,gk2:gks[1]||null,n10:L.find(p=>p.num==='10')||null}}
const nwMV=s=>{const m=String(s||'').replace(/,/g,'.').match(/([\d.]+)\s*(bn|b|m|k|th)?/i);if(!m)return 0;const v=parseFloat(m[1])||0,u=(m[2]||'').toLowerCase();return v*(u==='bn'||u==='b'?1e9:u==='m'?1e6:u==='k'||u==='th'?1e3:1)};
const nwMoney=s=>{const v=nwMV(s);if(!v)return '';const r=x=>String(Math.round(x*10)/10);return v>=1e9?r(v/1e9)+' مليار €':v>=1e6?r(v/1e6)+' مليون €':v>=1e3?r(v/1e3)+' ألف €':r(v)+' €'};
const nwFee=f=>{f=String(f||'').trim();if(!f||f==='-')return '';if(/^end of loan/i.test(f))return 'رجع من إعارة';if(/^loan fee/i.test(f)){const m=nwMoney(f.replace(/^loan fee:?\s*/i,''));return m?'إعارة بـ'+m:'إعارة'}if(/loan/i.test(f))return 'إعارة';if(/free/i.test(f))return 'ببلاش';if(f==='?')return 'المبلغ مش معروف';return nwMoney(f)||''};
const NW_POS={'goalkeeper':'حارس','centre-back':'قلب دفاع','left-back':'ظهير يسار','right-back':'ظهير يمين','defensive midfield':'وسط دفاعي','central midfield':'وسط','attacking midfield':'وسط هجومي','left midfield':'وسط يسار','right midfield':'وسط يمين','left winger':'جناح يسار','right winger':'جناح يمين','second striker':'مهاجم ثاني','centre-forward':'رأس حربة'};
const nwPos=p=>NW_POS[String(p||'').toLowerCase()]||'';
const nwHas=x=>/[\u0600-\u06FF]/.test(x||'');const nwTry=(L,n)=>{for(const f of L){try{const r=f&&f(n);if(r&&nwHas(r))return r}catch(e){}}return ''};
const nwAN=n=>{if(!n)return '';return nwTry([window.__TMARFX,window.__TMAR,window.__TMARN,window.__TMAUTOAR],n)||n};
const nwAC=n=>{if(!n)return '';const r=nwTry([window.__CLUBAR,window.__TMARN],n);if(r)return r;const c=String(n).replace(/\b(FC|AFC|CF|SC|AC|US|SSC|CFC|SFC|Calcio|Sporting Club|Football Club|\d{4})\b/g,' ').replace(/\s+/g,' ').trim();return (c&&nwTry([window.__CLUBAR,window.__TMAUTOAR],c))||n};
const nwB=x=>/^[\u0600-\u06FF]/.test(x)?'ب'+x:'بـ'+x,nwLm=x=>/^ال/.test(x)?'ل'+x.slice(1):/^[\u0600-\u06FF]/.test(x)?'ل'+x:'لـ'+x;
const nwG=n=>n+' '+(n===1?'هدف':n===2?'هدفين':n<=10?'أهداف':'هدف');
const nwDF=dd=>{const m=String(dd||'').match(/^(\d{4})-(\d\d)-(\d\d)$/);return m?(+m[3])+'/'+(+m[2]):''};
const nwPl=(n,a,b,c)=>n===1?a:n===2?b:n<=10?n+' '+c:n+' '+a;
const nwAgo=t=>{if(!t)return '';const m=Math.max(1,Math.round((Date.now()-t)/6e4));return 'قبل '+(m<60?nwPl(m,'دقيقة','دقيقتين','دقايق'):m<1440?nwPl(Math.round(m/60),'ساعة','ساعتين','ساعات'):nwPl(Math.round(m/1440),'يوم','يومين','أيام'))};
const NW_ORD=['الأول','الثاني','الثالث','الرابع','الخامس','السادس','السابع','الثامن','التاسع','العاشر','الحادي عشر','الثاني عشر','الثالث عشر','الرابع عشر','الخامس عشر','السادس عشر','السابع عشر','الثامن عشر','التاسع عشر','العشرين'];
const nwLogo=id=>'https://img.a.transfermarkt.technology/wappen/tiny/'+id+'.png';
let NWST=null;
const nwSame=(a,b)=>!!(a&&b&&a.n&&b.n&&((a.id&&b.id&&String(a.id)===String(b.id))||a.n===b.n));
/* مدرب النادي هلّق: من صفحة النادي، إلا إذا تغيير المدربين أحدث منها أو الصفحة لسا بتحكي عن اللي طلع */
function nwCoach(D,k,x){let co={n:x.co||'',id:x.coid||''};const L=(((D.CH||{})[k]&&D.CH[k].L)||[]).filter(c=>c.cid===x.id).sort((a,b)=>String(b.dd).localeCompare(String(a.dd)));const ch=L[0]||null;if(ch&&ch.s&&ch.s.n){const at=((D.CLB||{})[x.id]&&D.CLB[x.id].at)||0;const t=Date.parse(ch.dd)||0;if(!co.n||nwSame(co,ch.o)||t>at-NW_D)co={n:ch.s.n,id:ch.s.id}}co.ch=ch&&nwSame(co,ch.s)?ch:null;return co}
/* الجمع: الأهم أول (المدربين، الشتا، الأندية، الأبطال، الصيف). بيوقف إذا الموقع طلب تأكيد. */
async function nwRun(say,st){const fresh=(o,ms)=>o&&Date.now()-(o.at||0)<ms;const say2=(t,c)=>{if(c==='e'&&/ترانسفيرماركت/.test(t))st.err=1;say(t,c)};
  const net=async fn=>{try{return await fn()}catch(e){const m=String(e&&e.message||e);if(/HUMAN/.test(m)){say('⚠️ ترانسفيرماركت طلب «أكّد إنك إنسان» — وقفت. افتح أي صفحة بالموقع وأكّد بنفسك، وبعدين كمّل.','e');st.err=1}else if(/BUSY/.test(m)){say('⚠️ ترانسفيرماركت مشغول — وقفت، جرّب بعد شوي','e');st.err=1}else say('⚠️ '+m,'e');return undefined}};
  let S=(await tnKv('topNow'))||{};const comps=[...NW_L.map(x=>({k:x[0],nm:x[1],fl:x[2],cup:false})),{k:'CL',nm:'دوري أبطال أوروبا',fl:'🏆',cup:true}];
  const old=comps.filter(c=>!fresh(S[c.k],12*NW_H)||(!c.cup&&!(S[c.k].ta&&S[c.k].ta.length)));
  if(old.length){say('⏳ الترتيب والمدربين والهدافين ('+old.length+' بطولة)');await tnCollect(old,say2,st);if(st.stop||st.err)return;S=(await tnKv('topNow'))||{}}
  const sidOf=k=>(S[k]&&S[k].sid)||nwSid();
  const CH=(await tnKv('nowCoachCh'))||{},TR=(await tnKv('nowTr'))||{},CS=(await tnKv('nowClub'))||{};let CLT=(await tnKv('nowCLT'))||{};
  for(const [k,nm,fl] of NW_L){if(st.stop||st.err)return;if(fresh(CH[k],12*NW_H))continue;say('⏳ '+fl+' تغيير المدربين — '+nm);const L=await net(async()=>nwCoachCh(await nwDoc('/x/trainerwechsel/wettbewerb/'+k+'/saison_id/'+sidOf(k))));if(L){CH[k]={at:Date.now(),sid:sidOf(k),L};await tnKv('nowCoachCh',CH)}}
  const trs=async(w,ms,lab)=>{for(const [k,nm,fl] of NW_L){if(st.stop||st.err)return;const key=k+':'+w;if(fresh(TR[key],ms))continue;say('⏳ '+fl+' '+lab+' — '+nm);const L=await net(async()=>nwTr(await nwDoc('/x/transfers/wettbewerb/'+k+'/plus/?saison_id='+sidOf(k)+'&s_w='+w+'&leihe=1&intern=0')));if(L){TR[key]={at:Date.now(),sid:sidOf(k),L};await tnKv('nowTr',TR)}}};
  await trs('w',12*NW_H,'انتقالات الشتا');if(st.stop||st.err)return;
  let dirty=0;const flush=async()=>{if(dirty){dirty=0;await tnKv('nowClub',CS)}};
  const club=async(code,x,i,n,fl)=>{const key=code+':'+x.id;if(fresh(CS[key],2*NW_D))return;say('⏳ '+fl+' '+(i+1)+'/'+n+' — '+nwAC(x.c));const L=await net(async()=>nwStats(await nwDoc('/x/leistungsdaten/verein/'+x.id+'/reldata/'+code+'%26'+sidOf(code)+'/plus/1')));if(L){CS[key]=nwPack(L,sidOf(code));if(++dirty>=4)await flush()}};
  for(const [k,nm,fl] of NW_L){const ta=(S[k]&&S[k].ta)||[];for(let i=0;i<ta.length;i++){if(st.stop||st.err)break;if(ta[i].id)await club(k,ta[i],i,ta.length,fl)}await flush();if(st.stop||st.err)return}
  if(!fresh(CLT,7*NW_D)){say('⏳ 🏆 الأندية اللي بالأبطال');const L=await net(async()=>nwTeams(await nwDoc('/x/teilnehmer/pokalwettbewerb/CL/saison_id/'+sidOf('CL'))));if(L){CLT={at:Date.now(),sid:sidOf('CL'),L};await tnKv('nowCLT',CLT)}if(st.stop||st.err)return}
  const T=CLT.L||[];for(let i=0;i<T.length;i++){if(st.stop||st.err)break;await club('CL',T[i],i,T.length,'🏆')}await flush();if(st.stop||st.err)return;
  await trs('s',7*NW_D,'انتقالات الصيف')}
/* أسئلة هالموسم من البيانات المجموعة (بيستعملها «🎯 اختبرني» هون، والتدريب اليومي coach.js عبر __TMNOWDECK) */
function nwDeck(D,only){const coachOf=(k,x)=>nwCoach(D,k,x);
  const Q=[],seen=new Set();const add=(k,q,a,ty,w)=>{if(q&&a&&!seen.has(k)){seen.add(k);Q.push({k,q,a,ty,w:w||1})}};
    for(const [k,nm] of NW_L){if(only&&only!==k)continue;const s=D.S[k];if(!s||!s.ta||!s.ta.length)continue;const T=s.ta;
      add('now:lead:'+k,'مين متصدر '+nm+' هلّق؟',nwAC(T[0].c),'lead',2);if(T.length>3)add('now:last:'+k,'مين آخر '+nm+' هلّق؟',nwAC(T[T.length-1].c),'last');
      if(s.g&&s.g[0])add('now:top:'+k,'مين هداف '+nm+' هالموسم؟',nwAN(s.g[0].n)+' ('+s.g[0].v+')','top',2);if(s.a&&s.a[0])add('now:topa:'+k,'مين أكثر صانع '+nwB(nm)+' هالموسم؟',nwAN(s.a[0].n)+' ('+s.a[0].v+')','topa');
      T.forEach(x=>{const cn=nwAC(x.c);const co=coachOf(k,x);if(co.n)add('now:co:'+x.id,'مين مدرب '+cn+' هلّق؟',nwAN(co.n),'co',3);const ci=nwInfo(D.CS[k+':'+x.id]);if(!ci)return;
        if(ci.sc.length)add('now:sc:'+k+':'+x.id,'مين هداف '+cn+' '+nwB(nm)+' هالموسم؟',ci.sc.map(p=>nwAN(p.n)).join(' و ')+' ('+ci.sc[0].g+')','sc',2);if(ci.as.length)add('now:as:'+k+':'+x.id,'مين أكثر واحد صنع '+nwB(cn)+' '+nwB(nm)+' هالموسم؟',ci.as.map(p=>nwAN(p.n)).join(' و ')+' ('+ci.as[0].a+')','as');
        if(ci.n10)add('now:n10:'+x.id,'مين لابس رقم 10 '+nwB(cn)+'؟',nwAN(ci.n10.n),'n10');if(ci.gk2)add('now:gk2:'+x.id,'مين الحارس الاحتياط '+nwB(cn)+'؟',nwAN(ci.gk2.n),'gk2')});
      ((D.CH[k]&&D.CH[k].L)||[]).forEach(c=>{if(c.s&&c.o)add('now:cc:'+c.cid+':'+c.dd,'مين إجا مدرب '+nwLm(nwAC(c.c))+' بدل '+nwAN(c.o.n)+'؟',nwAN(c.s.n),'cc',2)});
      ['w','s'].forEach(w=>((D.TR[k+':'+w]&&D.TR[k+':'+w].L)||[]).forEach(b=>{const cn=nwAC(b.c);b.i.forEach(p=>{if(p[5]&&nwMV(p[4])>=8e6)add('now:ti:'+p[0],'من وين إجا '+nwAN(p[1])+' '+nwLm(cn)+(w==='w'?' بالشتا؟':' بالصيف؟'),nwAC(p[5]),'tr',w==='w'?2:1)});b.o.forEach(p=>{if(p[5]&&nwMV(p[4])>=8e6)add('now:to:'+p[0],'لوين راح '+nwAN(p[1])+' من '+cn+(w==='w'?' بالشتا؟':' بالصيف؟'),nwAC(p[5]),'tr',w==='w'?2:1)})}))}
    if(!only||only==='CL')((D.CLT&&D.CLT.L)||[]).forEach(x=>{const ci=nwInfo(D.CS['CL:'+x.id]);if(ci&&ci.sc.length)add('now:sc:CL:'+x.id,'مين هداف '+nwAC(x.c)+' بالأبطال هالموسم؟',ci.sc.map(p=>nwAN(p.n)).join(' و ')+' ('+ci.sc[0].g+')','clsc',2)});
    return Q}
window.__TMNOWDECK=async()=>{const [S,CH,TR,CS,CLT,CLB]=(await Promise.all(['topNow','nowCoachCh','nowTr','nowClub','nowCLT','topNowClub'].map(k=>tnKv(k)))).map(v=>v||{});const D={S,CH,TR,CS,CLT,CLB};
  /* الشتا: مين انتقل ولوين (رقم اللاعب ← النادي الجديد)، عشان «وين بيلعب هلّق» تضل صح لحالها */
  const mv={};NW_L.forEach(([k])=>((TR[k+':w']&&TR[k+':w'].L)||[]).forEach(b=>{(b.i||[]).forEach(p=>{if(p[0]&&b.c)mv[p[0]]={to:nwAC(b.c),fr:p[5]?nwAC(p[5]):''}});(b.o||[]).forEach(p=>{if(p[0]&&p[5]&&!/without|retire|unknown|career|free agent|vereinslos/i.test(p[5])&&!mv[p[0]])mv[p[0]]={to:nwAC(p[5]),fr:b.c?nwAC(b.c):''}})}));
  /* شو ناقص: كم دوري إله ترتيب، وكم نادي ما انجمعت إحصائياته (أو صار إلها أكثر من 5 أيام) */
  const lg=NW_L.filter(([k])=>S[k]&&S[k].ta&&S[k].ta.length);let miss=0;lg.forEach(([k])=>S[k].ta.forEach(x=>{const c=CS[k+':'+x.id];if(!c||Date.now()-(c.at||0)>5*NW_D)miss++}));
  return {Q:nwDeck(D),mv,lg:lg.length,miss,at:Math.max(0,...NW_L.map(([k])=>(S[k]&&S[k].at)||0))}};
function nwOpen(onBack,opt){let host=document.getElementById('tm-nowseason');if(host)host.remove();host=document.createElement('div');host.id='tm-nowseason';host.style.cssText='position:fixed;inset:0;z-index:2147483646';document.documentElement.appendChild(host);const R=host.attachShadow({mode:'open'});
  const E=(t,a,...k)=>{const e=document.createElement(t);if(a)for(const x in a){if(x==='class')e.className=a[x];else if(x.startsWith('on'))e[x]=a[x];else if(a[x]!=null)e.setAttribute(x,a[x])}k.flat(9).forEach(c=>{if(c==null||c===false)return;e.append(c.nodeType?c:String(c))});return e};
  const st=E('style');st.textContent=':host{all:initial}*{box-sizing:border-box}.w{position:absolute;inset:0;overflow:auto;-webkit-overflow-scrolling:touch;background:#f4f6f5;color:#16221c;font:16px/1.6 -apple-system,system-ui,"Segoe UI",Tahoma,sans-serif;direction:rtl}'
   +'.top{position:sticky;top:0;z-index:5;background:linear-gradient(135deg,#14532d,#1f6b46);color:#fff;padding:10px 12px;display:flex;gap:7px;align-items:center;flex-wrap:wrap}.top h1{font-size:19px;margin:0;flex:1;min-width:150px}'
   +'button{font:inherit;font-size:15px;border:1px solid #c9d6ce;background:#fff;color:#16221c;border-radius:10px;padding:7px 12px;cursor:pointer}button.p{background:#1f6b46;color:#fff;border-color:#1f6b46}.top button{border-color:rgba(255,255,255,.5);background:rgba(255,255,255,.12);color:#fff}.top button.on{background:#ffd54a;color:#3b2a00;border-color:#ffd54a}'
   +'.in{padding:12px;max-width:1240px;margin:0 auto}.card{background:#fff;border:1px solid #dfe7e2;border-radius:14px;padding:12px 14px;margin:10px 0}.mut{color:#5b6b62;font-size:14px}.log{font-size:14px;line-height:1.8;max-height:110px;overflow:auto}.log .e{color:#b3261e}'
   +'details.lg{background:#fff;border:1px solid #dfe7e2;border-radius:14px;margin:10px 0;padding:4px 12px}details.lg>summary{font-size:18.5px;font-weight:800;cursor:pointer;padding:8px 2px;list-style:none}details>summary::-webkit-details-marker{display:none}details.lg>summary::before{content:"▸ ";color:#1f6b46}details.lg[open]>summary::before{content:"▾ "}'
   +'details.sub{border-top:1px dashed #dfe7e2;padding:4px 0}details.sub>summary{font-weight:700;cursor:pointer;padding:4px 0;list-style:none}details.sub>summary::before{content:"▸ ";color:#1f6b46}details.sub[open]>summary::before{content:"▾ "}'
   +'.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(285px,1fr));gap:9px;padding:4px 0 10px}.cl{border:1px solid #e3ebe6;border-radius:12px;padding:8px 10px;background:#fbfdfc}.cl .h{display:flex;align-items:center;gap:7px;font-weight:800;font-size:16.5px;margin-bottom:2px}.cl .h img{width:22px;height:22px;object-fit:contain}.cl .h .rk{min-width:26px;text-align:center;background:#e8f2ec;border-radius:8px;font-size:14px}.cl .h .pt{margin-inline-start:auto;color:#1f6b46;font-size:14.5px;white-space:nowrap}'
   +'.mv{font-size:12px;font-weight:800}.mv.u{color:#1e8e3e}.mv.d{color:#c5221f}.ln{font-size:15px;padding:2px 0;display:flex;gap:5px;align-items:baseline;flex-wrap:wrap}.ln .i{width:20px;text-align:center;flex:none}.ln small,.chg small,.tr small{color:#5b6b62;font-size:13px}'
   +'.ans{font-weight:700}.hide .ans{cursor:pointer}.hide .ans:not(.rv){position:relative;color:transparent!important;background:#dfe9e3;border-radius:6px;min-width:76px;display:inline-block}.hide .ans:not(.rv)::after{content:"❓ اكبس";position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#1f6b46;font-size:13px;font-weight:700}'
   +'.yn{display:inline-flex;gap:4px}.yn button{font-size:13px;padding:1px 8px;border-radius:999px}.new{display:inline-block;font-size:11.5px;font-weight:800;background:#ffe08a;color:#5a3d00;border-radius:999px;padding:0 7px;margin-inline-start:4px}'
   +'.sh{font-size:16.5px;margin:10px 0 4px;color:#1f6b46}.chg{font-size:15px;padding:5px 0;border-bottom:1px dashed #e3ebe6}.trc{padding:4px 0 6px;border-bottom:1px dashed #e3ebe6}.trc>b{display:block;font-size:15.5px}.tr{font-size:14.5px;padding:2px 0}.row{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin:4px 0}.lead{font-size:14.5px;background:#f1f7f3;border-radius:10px;padding:6px 10px;margin:4px 0 8px}'
   +'.qz{position:fixed;inset:0;background:rgba(10,30,20,.6);display:flex;align-items:center;justify-content:center;z-index:20;padding:14px}.qb{background:#fff;border-radius:18px;max-width:560px;width:100%;padding:18px;box-shadow:0 10px 40px rgba(0,0,0,.3);text-align:center}.qb .q{font-size:22px;font-weight:800;line-height:1.55;margin:10px 0 14px}.qb .a{font-size:21px;font-weight:800;color:#1f6b46;margin:8px 0 12px;min-height:32px}.qb .st{font-size:14px;color:#5b6b62}.qb .bt{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:8px}.qb .bt button{font-size:18px;padding:10px 18px;border-radius:14px}.qb .ok{background:#e6f4ea;border-color:#34a853}.qb .no{background:#fce8e6;border-color:#ea4335}';
  const ap=(el,...k)=>{k.flat(9).forEach(c=>{if(c!=null&&c!==false)el.append(c.nodeType?c:String(c))});return el};
  let D=null,HIDE=false;
  const log=E('div',{class:'log'});const say=(t,c)=>log.prepend(E('div',{class:c==='e'?'e':''},t));const upd=E('div',{class:'mut'});const body=E('div');
  const runB=E('button',{class:'p'},'🔄 حدّث');const stopB=E('button',{style:'display:none'},'⏹ وقّف');const quizB=E('button',null,'🎯 اختبرني');const hideB=E('button',null,'🙈 خبّي الأجوبة');
  const keysNow=()=>{const K={};if(!D)return K;for(const [k] of NW_L){((D.CH[k]&&D.CH[k].L)||[]).forEach(c=>{K['c:'+k+':'+c.cid+':'+c.dd]=1});((D.TR[k+':w']&&D.TR[k+':w'].L)||[]).forEach(b=>{b.i.forEach(p=>{K['t:'+k+':'+b.cid+':i:'+p[0]]=1});b.o.forEach(p=>{K['t:'+k+':'+b.cid+':o:'+p[0]]=1})})}return K};
  const isNew=key=>!!(D&&D.SEEN.at&&!(D.SEEN.k||{})[key]);
  const markSeen=()=>{try{if(D&&Object.keys(keysNow()).length)tnKv('nowSeen',{at:Date.now(),k:keysNow()})}catch(e){}};
  const close=()=>{try{window.__TMREAD&&window.__TMREAD.stop()}catch(e){}if(NWST&&!NWST.bg)NWST.stop=true;markSeen();host.remove();if(onBack)onBack()};
  const wrap=E('div',{class:'w'},E('div',{class:'top'},E('h1',null,'⚡ الموسم الحالي'),runB,stopB,quizB,hideB,E('button',{onclick:close},'رجوع ✕')),
    E('div',{class:'in'},E('div',{class:'card'},E('div',{class:'mut'},'مدرب وهداف وصانع ورقم 10 والحارس الاحتياط لكل نادي بالدوريات الخمس والأبطال، وتغيير المدربين والانتقالات. حدّث كل كم يوم، ومرة قبل التجربة بيومين.'),upd,log),body));
  R.append(st,wrap);
  const mark=async(key,ok,q,a,ty)=>{try{const M=window.__TMMISS;if(!M)return;if(ok)await M.hit(key,true);else await M.add(key,{q,a,src:'⚡ الموسم الحالي',k:ty})}catch(e){}};
  const ans=(t,q,key,ty)=>{const s=E('span',{class:'ans'},t);s.onclick=e=>{e.stopPropagation();if(!HIDE||s.classList.contains('rv'))return;s.classList.add('rv');const yn=E('span',{class:'yn'});const b=(lab,ok)=>E('button',{onclick:ev=>{ev.stopPropagation();mark(key,ok,q,t,ty);yn.remove()}},lab);yn.append(b('✅',true),b('❌',false));s.after(yn)};return s};
  hideB.onclick=()=>{HIDE=!HIDE;wrap.classList.toggle('hide',HIDE);hideB.classList.toggle('on',HIDE);hideB.textContent=HIDE?'👁 فرجيني الكل':'🙈 خبّي الأجوبة';if(!HIDE){R.querySelectorAll('.ans.rv').forEach(x=>x.classList.remove('rv'));R.querySelectorAll('.yn').forEach(x=>x.remove())}else say('🙈 الأسماء مخبّاية: اكبس على أي ❓ تشوف الجواب، وبعدين ✅ إذا عرفته أو ❌ إذا لا (الغلط بيروح لدفتر الأغلاط 📝)')};
  const load=async()=>{const K=['topNow','nowCoachCh','nowTr','nowClub','nowCLT','topNowClub','nowRank','nowSeen'];const V=await Promise.all(K.map(k=>tnKv(k).then(v=>v||{})));const [S,CH,TR,CS,CLT,CLB,NR,SEEN]=V;D={S,CH,TR,CS,CLT,CLB,NR,SEEN};
    /* تحريك الترتيب: بنحفظ آخر ترتيب مختلف عشان نبيّن ▲▼ */
    let chg=false;for(const [k] of NW_L){const s=S[k];if(!s||!s.ta||!s.ta.length)continue;const r={};s.ta.forEach(x=>{if(x.id)r[x.id]=x.r});const o=NR[k];if(!o){NR[k]={at:s.at,r,p:null};chg=true}else if(JSON.stringify(o.r)!==JSON.stringify(r)){NR[k]={at:s.at,r,p:o.r};chg=true}}if(chg)await tnKv('nowRank',NR);
    if(!SEEN.at&&Object.keys(keysNow()).length){D.SEEN={at:0};tnKv('nowSeen',{at:Date.now(),k:keysNow()})}return D};
  const coachOf=(k,x)=>nwCoach(D,k,x);
  const moveOf=(k,id)=>{const o=D.NR[k];if(!o||!o.p||o.p[id]==null||o.r[id]==null)return null;const d=o.p[id]-o.r[id];return d>0?E('span',{class:'mv u',title:'طلع'},'▲'+d):d<0?E('span',{class:'mv d',title:'نزل'},'▼'+(-d)):null};
  const leadLine=s=>{if(!s)return null;const f=L=>(L||[]).map(p=>nwAN(p.n)+' '+p.v).join('، ');const P=[];if(s.g&&s.g.length)P.push('⚽ الهدافين: '+f(s.g));if(s.a&&s.a.length)P.push('🅰️ الصنّاع: '+f(s.a));if(s.k&&s.k.length)P.push('🧤 كلين شيت: '+f(s.k));return P.length?E('div',{class:'lead'},P.join(' · ')):null};
  const scLines=(ci,cn,lg,kk)=>ci?[E('div',{class:'ln'},E('span',{class:'i'},'⚽'),ci.sc.length?[ans(ci.sc.map(p=>nwAN(p.n)).join(' و '),'مين هداف '+cn+' '+nwB(lg)+' هالموسم؟','now:sc:'+kk,'sc'),E('small',null,nwG(ci.sc[0].g))]:E('span',{class:'mut'},'ما سجّل حدا لسا')),
      E('div',{class:'ln'},E('span',{class:'i'},'🅰️'),ci.as.length?[ans(ci.as.map(p=>nwAN(p.n)).join(' و '),'مين أكثر واحد صنع '+nwB(cn)+' '+nwB(lg)+' هالموسم؟','now:as:'+kk,'as'),E('small',null,ci.as[0].a+' صناعة')]:E('span',{class:'mut'},'—'))]:E('div',{class:'ln mut'},'الهداف والصانع: لسا ما انجمعوا — اكبس «🔄 حدّث»');
  const clubCard=(k,lg,x)=>{const ci=nwInfo(D.CS[k+':'+x.id]);const co=coachOf(k,x);const cn=nwAC(x.c);
    return E('div',{class:'cl'},E('div',{class:'h'},E('span',{class:'rk'},String(x.r)),moveOf(k,x.id),E('img',{src:nwLogo(x.id),alt:'',loading:'lazy',referrerpolicy:'no-referrer',onerror:function(){this.remove()}}),E('span',null,cn),E('span',{class:'pt'},x.p!=null?x.p+' نقطة':'')),
      E('div',{class:'ln'},E('span',{class:'i'},'👔'),co.n?ans(nwAN(co.n),'مين مدرب '+cn+' هلّق؟','now:co:'+x.id,'co'):E('span',{class:'mut'},'—'),co.ch&&co.ch.o?E('small',null,'(بدل '+nwAN(co.ch.o.n)+(co.ch.dd?' من '+nwDF(co.ch.dd):'')+')'):null),
      scLines(ci,cn,lg,k+':'+x.id),
      ci&&ci.n10?E('div',{class:'ln'},E('span',{class:'i'},'🔟'),ans(nwAN(ci.n10.n),'مين لابس رقم 10 '+nwB(cn)+'؟','now:n10:'+x.id,'n10'),E('small',null,nwPos(ci.n10.pos))):null,
      ci&&ci.gk?E('div',{class:'ln'},E('span',{class:'i'},'🧤'),ans(nwAN(ci.gk.n),'مين حارس '+cn+' الأساسي؟','now:gk:'+x.id,'gk'),ci.gk2?[E('small',null,'· الاحتياط:'),ans(nwAN(ci.gk2.n),'مين الحارس الاحتياط '+nwB(cn)+'؟','now:gk2:'+x.id,'gk2')]:null):null)};
  const trLine=(p,dir,cn,w)=>{const oc=nwAC(p[5]);const fee=nwFee(p[6]);return E('div',{class:'tr'},dir==='i'?'⬅️ ':'➡️ ',E('b',null,nwAN(p[1])),dir==='i'?' · جاي من ':' · رايح على ',oc?ans(oc,dir==='i'?'من وين إجا '+nwAN(p[1])+' '+nwLm(cn)+(w==='w'?' بالشتا؟':' بالصيف؟'):'لوين راح '+nwAN(p[1])+' من '+cn+(w==='w'?' بالشتا؟':' بالصيف؟'),'now:t'+dir+':'+p[0],'tr'):'—',E('small',null,[nwPos(p[3]),fee,nwMoney(p[4])?'قيمته '+nwMoney(p[4]):''].filter(Boolean).map(x=>' · '+x).join('')))};
  const trBlock=(w,title)=>{const wr=E('div');let tot=0;for(const [k,nm,fl] of NW_L){const o=D.TR[k+':'+w];if(!o)continue;const L=(o.L||[]).filter(b=>b.i.length||b.o.length);const n=L.reduce((a,b)=>a+b.i.length+b.o.length,0);tot+=n;const nn=w==='w'?L.reduce((a,b)=>a+b.i.filter(p=>isNew('t:'+k+':'+b.cid+':i:'+p[0])).length+b.o.filter(p=>isNew('t:'+k+':'+b.cid+':o:'+p[0])).length,0):0;
      const d=E('details',{class:'sub'},E('summary',null,fl+' '+nm+' ('+n+')',nn?E('span',{class:'new'},nn+' جديد'):null));const fill=()=>{if(d._r)return;d._r=1;if(!L.length){d.append(E('div',{class:'mut'},'ما في انتقالات لسا'));return}
        L.forEach(b=>{const cn=nwAC(b.c);const srt=A=>A.slice().sort((x,y)=>nwMV(y[4])-nwMV(x[4]));d.append(E('div',{class:'trc'},E('b',null,cn),srt(b.i).map(p=>{const l=trLine(p,'i',cn,w);if(w==='w'&&isNew('t:'+k+':'+b.cid+':i:'+p[0]))l.append(E('span',{class:'new'},'جديد'));return l}),srt(b.o).map(p=>{const l=trLine(p,'o',cn,w);if(w==='w'&&isNew('t:'+k+':'+b.cid+':o:'+p[0]))l.append(E('span',{class:'new'},'جديد'));return l})))})};d.ontoggle=()=>{if(d.open)fill()};wr.append(d)}
    return [E('h3',{class:'sh'},title+(tot?' ('+tot+')':'')),wr.childNodes.length?wr:E('div',{class:'mut'},'لسا ما انجمعت — اكبس «🔄 حدّث»')]};
  const chBox=()=>{const box=E('details',{class:'lg',open:''},E('summary',null,'🆕 شو تغيّر هالموسم'));const cc=[];for(const [k,nm,fl] of NW_L)((D.CH[k]&&D.CH[k].L)||[]).forEach(c=>cc.push(Object.assign({k,fl},c)));cc.sort((a,b)=>String(b.dd).localeCompare(String(a.dd)));
    ap(box,E('h3',{class:'sh'},'👔 تغيير المدربين ('+cc.length+')'),cc.length?cc.map(c=>{const cn=nwAC(c.c);return E('div',{class:'chg'},c.fl+' ',E('b',null,cn),': ',c.s?ans(nwAN(c.s.n),'مين إجا مدرب '+nwLm(cn)+' بدل '+nwAN(c.o&&c.o.n)+'؟','now:cc:'+c.cid+':'+c.dd,'cc'):E('span',{class:'mut'},'لسا ما في بديل'),E('small',null,' بدل '+nwAN(c.o&&c.o.n)+(c.dd?' · '+nwDF(c.dd):'')+(c.pre?' · قبل أول جولة':'')),isNew('c:'+c.k+':'+c.cid+':'+c.dd)?E('span',{class:'new'},'جديد'):null)}):E('div',{class:'mut'},Object.keys(D.CH).length?'ما في تغيير مدربين هالموسم لسا':'لسا ما انجمعت — اكبس «🔄 حدّث»'));
    ap(box,trBlock('w','❄️ انتقالات الشتا'));return box};
  const lgBlock=(k,nm,fl,open)=>{const s=D.S[k];const d=E('details',{class:'lg','data-k':k},E('summary',null,fl+' '+nm+(s&&tnSeL(s)?' '+tnSeL(s):''),s&&s.at?E('span',{class:'mut'},' · '+nwAgo(s.at)):null));
    const fill=()=>{if(d._r)return;d._r=1;if(!s||!s.ta||!s.ta.length){d.append(E('div',{class:'mut'},'لسا ما انجمع — اكبس «🔄 حدّث»'));return}
      ap(d,E('div',{class:'row'},E('button',{onclick:()=>readLg(k)},'🎧 اسمعها'),E('button',{onclick:()=>quiz(k)},'🎯 اختبرني على '+nm)),leadLine(s));const g=E('div',{class:'grid'});s.ta.forEach(x=>g.append(clubCard(k,nm,x)));d.append(g)};
    d.ontoggle=()=>{if(d.open)fill()};if(open){d.open=true;fill()}return d};
  const clBlock=()=>{const s=D.S.CL;const T=(D.CLT&&D.CLT.L)||[];const d=E('details',{class:'lg','data-k':'CL'},E('summary',null,'🏆 دوري الأبطال'+(s&&tnSeL(s)?' '+tnSeL(s):''),E('span',{class:'mut'},' · هداف وصانع كل نادي')));
    const fill=()=>{if(d._r)return;d._r=1;ap(d,E('div',{class:'row'},E('button',{onclick:()=>quiz('CL')},'🎯 اختبرني على الأبطال')),leadLine(s));if(!T.length){d.append(E('div',{class:'mut'},'لسا ما انجمع — اكبس «🔄 حدّث»'));return}
      const top=r=>r.ci&&r.ci.sc[0]?r.ci.sc[0].g:0;const rows=T.map(x=>({x,ci:nwInfo(D.CS['CL:'+x.id])})).sort((a,b)=>((a.x.el===1)-(b.x.el===1))||(top(b)-top(a)));const g=E('div',{class:'grid'});
      rows.forEach(({x,ci})=>{const cn=nwAC(x.c);g.append(E('div',{class:'cl'},E('div',{class:'h'},E('img',{src:nwLogo(x.id),alt:'',loading:'lazy',referrerpolicy:'no-referrer',onerror:function(){this.remove()}}),E('span',null,cn),x.el===1?E('span',{class:'pt',style:'color:#b3261e'},'طلع'):x.el===0?E('span',{class:'pt'},'لسا فيها'):null),scLines(ci,cn,'الأبطال','CL:'+x.id)))});d.append(g)};
    d.ontoggle=()=>{if(d.open)fill()};return d};
  const sumBlock=()=>{const d=E('details',{class:'lg'},E('summary',null,'🧳 انتقالات الصيف'));const fill=()=>{if(d._r)return;d._r=1;ap(d,trBlock('s','🧳 اللي إجو واللي طلعوا بالصيف'))};d.ontoggle=()=>{if(d.open)fill()};return d};
  /* 🎧 بيقرا الدوري نادي نادي */
  const readLg=k=>{const RD=window.__TMREAD;const s=D.S[k];if(!RD||!s||!s.ta){say('القارئ مش جاهز هون','e');return}const lg=NW_L.find(x=>x[0]===k);const cards=[...R.querySelectorAll('details.lg[data-k="'+k+'"] .cl')];const P=[{t:lg[1]+(tnSeL(s)?'، موسم '+tnSeL(s):''),el:R.querySelector('details.lg[data-k="'+k+'"]>summary')}];
    s.ta.forEach((x,i)=>{const ci=nwInfo(D.CS[k+':'+x.id]);const co=coachOf(k,x);let t=nwAC(x.c)+'، '+(NW_ORD[x.r-1]||('رقم '+x.r))+(x.p!=null?' بـ'+x.p+' نقطة':'')+'.';if(co.n)t+=' المدرب '+nwAN(co.n)+'.';if(ci&&ci.sc.length)t+=' الهداف '+ci.sc.map(p=>nwAN(p.n)).join(' و ')+' بـ'+nwG(ci.sc[0].g)+'.';if(ci&&ci.as.length)t+=' أكثر صانع '+ci.as.map(p=>nwAN(p.n)).join(' و ')+'.';if(ci&&ci.n10)t+=' رقم 10 '+nwAN(ci.n10.n)+'.';P.push({t,el:cards[i]})});
    try{RD.play(P,{title:'🎧 '+lg[1]})}catch(e){say('⚠️ القارئ: '+(e&&e.message||e),'e')}};
  /* 🎯 اختبرني: أسئلة من نفس البيانات، والغلط بيروح لدفتر الأغلاط */
  const deck=only=>nwDeck(D,only);
  const quiz=async only=>{const Q0=deck(only);if(!Q0.length){say('لسا ما في بيانات كفاية — اكبس «🔄 حدّث» أول','e');return}let M={};try{(window.__TMMISS?await window.__TMMISS.list():[]).forEach(x=>{M[x.key]=x})}catch(e){}
    const pick=(A,n)=>A.map(x=>({x,r:Math.pow(Math.random(),1/((x.w||1)*(M[x.k]&&!M[x.k].done?3:1)))})).sort((a,b)=>b.r-a.r).slice(0,n).map(o=>o.x);
    let Q=pick(Q0,15),i=0,ok=0,streak=0,best=0;const wrong=[];const ov=E('div',{class:'qz'});const bx=E('div',{class:'qb'});ov.append(bx);wrap.append(ov);
    const again=L=>{Q=L;i=0;ok=0;streak=0;wrong.length=0;show()};
    const end=()=>{const W=wrong.slice();bx.replaceChildren();ap(bx,E('div',{class:'q'},(ok>=Q.length*0.8?'🏆 ':ok>=Q.length*0.5?'👏 ':'💪 ')+ok+' من '+Q.length),E('div',{class:'st'},'أطول سلسلة صح: 🔥 '+best),W.length?E('div',{class:'st',style:'margin-top:6px'},'اللي ما عرفتهم انحفظوا بدفتر الأغلاط 📝 وبيرجعولك بكرا'):null,
      E('div',{class:'bt'},W.length?E('button',{class:'p',onclick:()=>again(W)},'🔁 عيد اللي ما عرفتهم'):null,E('button',{onclick:()=>again(pick(Q0,15))},'🎯 جولة جديدة'),W.length&&window.__TMMISSOPEN?E('button',{onclick:()=>{ov.remove();host.style.display='none';window.__TMMISSOPEN(()=>{host.style.display=''})}},'📝 افتح الدفتر'):null,E('button',{onclick:()=>ov.remove()},'✕ سكّر')))};
    const show=()=>{if(i>=Q.length){end();return}const it=Q[i];const a=E('div',{class:'a'});const see=E('button',{class:'p'},'👀 الجواب');const yes=E('button',{class:'ok',style:'display:none'},'✅ عرفتها');const no=E('button',{class:'no',style:'display:none'},'❌ ما عرفتها');
      see.onclick=()=>{a.textContent=it.a;see.style.display='none';yes.style.display='';no.style.display=''};yes.onclick=()=>{ok++;streak++;best=Math.max(best,streak);mark(it.k,true,it.q,it.a,it.ty);i++;show()};no.onclick=()=>{streak=0;wrong.push(it);mark(it.k,false,it.q,it.a,it.ty);i++;show()};
      bx.replaceChildren(E('div',{class:'st'},(i+1)+' / '+Q.length+' · ✅ '+ok+(streak>1?' · 🔥 '+streak:'')),E('div',{class:'q'},it.q),a,E('div',{class:'bt'},see,yes,no),E('div',{class:'bt'},E('button',{style:'font-size:14px;padding:6px 12px',onclick:()=>ov.remove()},'✕ وقّف')))};
    show()};
  quizB.onclick=()=>quiz(null);
  const draw=async()=>{await load();const opened=[...body.querySelectorAll('details.lg[open][data-k]')].map(d=>d.getAttribute('data-k'));const first=!body.childNodes.length;
    body.replaceChildren(chBox(),...NW_L.map(([k,nm,fl],i)=>lgBlock(k,nm,fl,first?i===0:opened.includes(k))),clBlock(),sumBlock());
    if(!first)body.querySelectorAll('details.lg[data-k]').forEach(d=>{if(opened.includes(d.getAttribute('data-k'))&&!d.open)d.open=true});
    const nC=NW_L.reduce((a,[k])=>a+(((D.S[k]&&D.S[k].ta)||[]).filter(x=>D.CS[k+':'+x.id]).length),0),tC=NW_L.reduce((a,[k])=>a+(((D.S[k]&&D.S[k].ta)||[]).length),0);const T=(D.CLT&&D.CLT.L)||[];const nL=T.filter(x=>D.CS['CL:'+x.id]).length;
    const last=Math.max(0,...Object.values(D.CS).map(o=>o&&o.at||0));upd.textContent=(tC?'🗂 الأندية: '+nC+' من '+tC:'لسا ما انجمع إشي')+(T.length?' · 🏆 الأبطال: '+nL+' من '+T.length:'')+(last?' · آخر تحديث '+nwAgo(last):'')};
  const run=async()=>{if(NWST){if(NWST.bg)say('⏳ الجمع شغّال بالخلفية من شاشة التدريب، خليه يخلص');return}NWST={stop:false};runB.disabled=true;stopB.style.display='';const t0=Date.now();
    try{if(!/transfermarkt\./i.test(location.host))throw Error('لازم تكون على موقع ترانسفيرماركت');await nwRun(say,NWST);if(!NWST.err)say(NWST.stop?'⏹ وقفت — «🔄 حدّث» بيكمّل من وين وقف':'✅ خلص ⏱ '+Math.round((Date.now()-t0)/1000)+' ثانية')}catch(e){say('⚠️ '+(e&&e.message||e),'e')}
    NWST=null;runB.disabled=false;stopB.style.display='none';if(host.isConnected)draw()};
  runB.onclick=run;stopB.onclick=()=>{if(NWST)NWST.stop=true;say('⏹ بوقّف بعد الصفحة الحالية')};
  draw().then(()=>{if(opt&&opt.run&&host.isConnected)run()})}
/* 🏃 نفس الجمع بالخلفية وإنت بتتدرب (coach.js)، بنفس التمهّل. بيرجع ok / stop / err / busy */
try{window.__TMNOWBG={on:()=>!!NWST,stop:()=>{if(NWST)NWST.stop=true},run:async say=>{if(NWST)return 'busy';const st=NWST={stop:false,bg:1};let r='ok';try{if(!/transfermarkt\./i.test(location.host))throw Error('لازم تكون على موقع ترانسفيرماركت');await nwRun(say,st);r=st.err?'err':st.stop?'stop':'ok'}catch(e){say('⚠️ '+(e&&e.message||e),'e');r='err'}NWST=null;return r}}}catch(e){}
try{window.__TMNOW=nwOpen}catch(e){}
