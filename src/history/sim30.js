/* 🎬 محاكاة حلقة تحدي 30 + التقرير + 👎 «سطحي» (جوّا تحدي 30) */
const SIM_N=30,SIM_T=15;
function simDeckMap(){const M={};(META&&META.decks||[]).forEach(d=>{(d.dids||[d.id]).forEach(x=>{M[x]=d})});return M}
function isMeh(id){return !!(ST.meh&&ST.meh[id])}
function simDec(y){y=+y;if(!y)return '';if(y<1970)return 'قبل 1970';if(y<1990)return 'السبعينات والثمانينات';if(y<2000)return 'التسعينات';if(y<2010)return '2000–2009';if(y<2020)return '2010–2019';return '2020 وبعد'}
function simPick(qs){const DM=simDeckMap();const t=Date.now();const mehC={};Object.keys(ST.meh||{}).forEach(id=>{const c=ST.meh[id];if(c&&c.c)mehC[c.c]=(mehC[c.c]||0)+1});
  const score=q=>{const r=SRS[q.i];let s=Math.random();if((q.v||1)>=2)s+=1;if((q.v||1)>=3)s+=.3;if(r&&r.due<=t&&r.bad>0)s+=.8;if(r&&r.b>=4)s-=1.2;if(q.c&&mehC[q.c]>=3)s-=1.5;return s};
  const bk={};qs.forEach(q=>{const d=DM[q.d];const k=d?d.name:q.d;(bk[k]=bk[k]||[]).push([score(q),q])});Object.values(bk).forEach(L=>L.sort((a,b)=>b[0]-a[0]));
  const ks=shuffle(Object.keys(bk));const out=[],used=new Set();for(let r=0;out.length<SIM_N&&r<60;r++)for(const k of ks){if(out.length>=SIM_N)break;const e=bk[k][r];if(e&&!used.has(e[1].i)){used.add(e[1].i);out.push(e[1])}}
  return {Q:shuffle(out),rest:qs.filter(q=>!used.has(q.i)),DM}}
async function startSim(){const all=(await pool(null,{})).filter(q=>q.k==='b'&&!isMeh(q.i));if(all.length<10){alertBox('لازم تجهّز الأسئلة أول');return}
  const {Q,rest,DM}=simPick(all);const S=stage('🎬 حلقة تحدي 30');let i=0,timer=null;const R=[];const T=+(ST.simT||SIM_T);
  const pN=H('span',{class:'pill'}),pS=H('span',{class:'pill'});S.pills.append(pS,pN);
  const upd=()=>{pN.textContent=(i+1)+'/'+Q.length;pS.textContent='✅ '+R.filter(r=>r.ok).length;S.prog.style.width=(R.length*100/Q.length)+'%'};
  function show(){clearInterval(timer);if(i>=Q.length)return finish();upd();const q=Q[i];const d=DM[q.d];let shown=false;let T0=Date.now();
    const tb=H('i');const tm=H('div',{class:'tmr'},tb);const sec=H('b',{class:'simsec'},String(T));const rev=H('button',{class:'one go'},'👁 الجواب');const area=H('div');
    const meh=H('button',{class:'simmeh',title:'سؤال سطحي: شيله وما تجيبلي زيه كثير'},'👎 سطحي');
    meh.onclick=()=>{clearInterval(timer);ST.meh=ST.meh||{};ST.meh[q.i]={at:Date.now(),c:q.c||''};persist();const j=rest.findIndex(x=>!isMeh(x.i)&&(DM[x.d]&&d?DM[x.d].name===d.name:true));const nq=j>=0?rest.splice(j,1)[0]:rest.shift();if(nq)Q[i]=nq;else Q.splice(i,1);toast(S.P,'👎 انشال. بنقلل من هالنوع');show()};
    rc(S.body,H('div',{class:'cat'},(d?d.name:'')+(q.c?' · '+q.c:'')+(q.y?' · '+q.y:'')+' · '+('⭐'.repeat(Math.min(3,q.v||1)))),H('div',{class:'simtop'},sec,tm),qH(q),area,H('div',{class:'acts'},meh));area.append(rev);
    const reveal=late=>{if(shown)return;shown=true;clearInterval(timer);const ms=Date.now()-T0;const ans=H('div',{class:'ans'},ansView(q),q.x&&!q.sg?H('small',null,rich(q.x)):null,late?H('small',null,'⏱ خلص الوقت، بتنحسب غلط'):null);
      if(late){rc(area,ans,H('div',{class:'acts'},H('button',{class:'one go',onclick:()=>next(false,ms,1)},'التالي ◀')));return}
      const ok=H('button',{class:'ok'},'✅ عرفتها'),no=H('button',{class:'no'},'❌ ما عرفتها');rc(area,ans,H('div',{class:'acts'},ok,no));ok.onclick=()=>next(true,ms);no.onclick=()=>next(false,ms)};
    rev.onclick=()=>reveal(false);
    timer=setInterval(()=>{if(window.__TMHOLD){T0+=100;return}const el=(Date.now()-T0)/1000,r=Math.max(0,1-el/T);tb.style.width=(r*100)+'%';sec.textContent=String(Math.ceil(T-el>0?T-el:0));if(r<=0)reveal(true)},100);
    S.setKeys(e=>{if((e.key===' '||e.key==='Enter')&&!shown){e.preventDefault();reveal(false)}})}
  function next(ok,ms,late){const q=Q[i];if(!R.some(r=>r.q===q)){grade(q.i,ok);beep(ok);const d=DM[q.d];R.push({q,ok,ms,late:late?1:0,dn:d?d.name:'',dec:simDec(q.y)})}i++;setTimeout(show,180)}
  function finish(){clearInterval(timer);S.prog.style.width='100%';const n=R.length,gd=R.filter(r=>r.ok).length,acc=Math.round(gd*100/Math.max(1,n));const okMs=R.filter(r=>r.ok).map(r=>r.ms);const avg=okMs.length?(okMs.reduce((a,b)=>a+b,0)/okMs.length/1000).toFixed(1):'–',fast=okMs.length?(Math.min(...okMs)/1000).toFixed(1):'–';
    const agg=key=>{const m={};R.forEach(r=>{const k=r[key];if(!k)return;const o=m[k]||(m[k]={k,n:0,g:0});o.n++;if(r.ok)o.g++});return Object.values(m)};
    const byD=agg('dn'),byY=agg('dec');const weak=byD.filter(o=>o.n>=2&&o.g/o.n<.6).sort((a,b)=>a.g/a.n-b.g/b.n||b.n-a.n).slice(0,3),strong=byD.filter(o=>o.n>=2&&o.g===o.n).sort((a,b)=>b.n-a.n).slice(0,3);
    ST.sims=(ST.sims||[]).concat([{at:Date.now(),n,g:gd,weak:weak.map(o=>o.k)}]).slice(-30);ST.focus=weak.map(o=>o.k);persist();
    const prev=(ST.sims||[]).slice(-6,-1);const row=(o,cls)=>H('div',{class:'simr '+cls},H('b',null,o.k),H('span',null,o.g+' من '+o.n));
    const wrong=R.filter(r=>!r.ok);
    rc(S.body,H('div',{class:'combo'},acc>=85?'🏆 مستوى بطل':acc>=65?'💪 قريب، كمّل':'📚 في شغل، والخطة جاهزة'),
      H('div',{class:'sum'},H('div',null,H('b',null,gd+'/'+n),'النتيجة'),H('div',null,H('b',null,acc+'%'),'الدقة'),H('div',null,H('b',null,avg+'ث'),'معدل وقت الصح'),H('div',null,H('b',null,fast+'ث'),'أسرع جواب')),
      prev.length?H('div',{class:'card simtr'},H('b',null,'📈 آخر الحلقات: '),prev.map(s=>Math.round(s.g*100/Math.max(1,s.n))+'%').join(' ← ')+' ← '+acc+'%'):null,
      weak.length?H('div',{class:'card simw'},H('h3',null,'🔴 أضعف أبوابك (تركيز الأسبوع)'),weak.map(o=>row(o,'bad'))):H('div',{class:'card'},H('b',null,'👏 ما في باب ضعيف واضح بهالحلقة')),
      strong.length?H('div',{class:'card simg'},H('h3',null,'🟢 أقوى أبوابك'),strong.map(o=>row(o,'good'))):null,
      byY.length?H('details',{class:'card'},H('summary',null,H('b',null,'🕰 حسب الزمن')),byY.sort((a,b)=>a.k.localeCompare(b.k)).map(o=>row(o,o.g/o.n>=.7?'good':o.g/o.n<.5?'bad':''))):null,
      wrong.length?H('details',{class:'card',open:''},H('summary',null,H('b',null,'❌ اللي غلطت فيهم ('+wrong.length+') — بيرجعولك بكرة بالمراجعة')),wrong.map(r=>H('div',{class:'simq'},H('div',null,rich(r.q.q)),H('small',null,'✔ ',ansView(r.q))))):null,
      weak.length?H('button',{class:'one gold',onclick:()=>{S.P.remove();simFocus(weak.map(o=>o.k))}},'🎯 تدرّب هلّق على أضعف باب',H('small',null,weak[0].k)):null,
      H('button',{class:'one go',onclick:()=>{S.P.remove();startSim()}},'🎬 حلقة ثانية'),H('button',{class:'one',onclick:()=>S.exit()},'↩ رجوع'))}
  show()}
async function simFocus(names){const DM=simDeckMap();const set=new Set(names);const qs=(await pool(null,{})).filter(q=>q.k==='b'&&!isMeh(q.i)&&DM[q.d]&&set.has(DM[q.d].name));if(!qs.length){alertBox('ما في أسئلة جرس بهالباب');return}return startBell(qs,{n:15})}
/* 🧠 مدخل التدريب اليومي: نفس «مسار الحفظ» اللي بالمكتبة */
function learnCard(){return H('div',{class:'card simhome'},H('h3',null,'🧠 ابدأ من هون كل يوم'),H('div',{class:'mut'},'جلسة اليوم (حفظ ومراجعة)، ملفات اللاعبين، مدرّب المزاد، وخريطة التغطية — كلهم جوّا «مسار الحفظ».'),
    H('div',{class:'big',style:'margin-top:8px'},H('button',{class:'go',onclick:()=>{try{window.__TMLEARN(()=>{})}catch(e){}}},'🧠 مسار الحفظ',H('small',null,'▶️ جلسة اليوم · 🔨 المزاد · 📁 الملفات'))))}
function simCard(){const L=ST.sims||[];const last=L[L.length-1];const f=(ST.focus||[]).filter(Boolean);
  return H('div',{class:'card simhome'},H('h3',null,'🎬 حلقة تحدي 30'),H('div',{class:'mut'},'30 سؤال مخلوطين من كل الأبواب، كل سؤال '+(ST.simT||SIM_T)+' ثانية، وبالآخر تقرير بيقلك وين ضعيف.'),
    last?H('div',{class:'mut',style:'margin-top:4px'},'آخر حلقة: '+last.g+'/'+last.n+' ('+Math.round(last.g*100/Math.max(1,last.n))+'%)'+(L.length>1?' · عدد الحلقات '+L.length:'')):null,
    H('div',{class:'big',style:'margin-top:8px'},H('button',{class:'go',onclick:()=>startSim()},'🎬 ابدأ حلقة',H('small',null,'30 سؤال · '+(ST.simT||SIM_T)+' ثانية')),
      f.length?H('button',{class:'gold',onclick:()=>simFocus(f)},'🎯 تركيز الأسبوع',H('small',null,f.join('، '))):null,H('button',{class:'purp',onclick:()=>coverageMap()},'🗺 خريطة التغطية',H('small',null,'وين قوي ووين ضعيف، بطولة بطولة وعقد عقد'))))}
/* 🗺 خريطة التغطية: لكل باب ولكل فترة زمنية، قديش بتعرف */
const MAP_DEC=['قبل 1970','السبعينات والثمانينات','التسعينات','2000–2009','2010–2019','2020 وبعد'];
function mapCell(L){const n=L.length;if(!n)return {n:0};let seen=0,known=0;L.forEach(q=>{const r=SRS[q.i];if(r){seen++;if(r.b>=2||(r.ok>r.bad&&r.b>=1))known++}});const s=seen/n,k=known/n;return {n,seen,known,col:s<.1?'w':k>=.75?'g':k>=.4?'y':'r',pct:Math.round(k*100)}}
async function coverageMap(){const S=stage('🗺 خريطة التغطية');rc(S.body,H('div',{class:'mut',style:'padding:20px;text-align:center'},'⏳ بحسب قديش بتعرف من كل باب…'));
  const all=(await pool(null,{})).filter(q=>q.k==='b'&&!isMeh(q.i));const DM=simDeckMap();const rows=new Map();
  all.forEach(q=>{const d=DM[q.d];const nm=d?d.name:'أخرى';let r=rows.get(nm);if(!r){r={nm,all:[],by:{}};rows.set(nm,r)}r.all.push(q);const dc=simDec(q.y)||'—';(r.by[dc]=r.by[dc]||[]).push(q)});
  const R=[...rows.values()].map(r=>Object.assign(r,{tot:mapCell(r.all)})).sort((a,b)=>b.all.length-a.all.length);
  const ICON={w:'⚪',r:'🔴',y:'🟡',g:'🟢'};const cols=MAP_DEC.concat(R.some(r=>r.by['—'])?['—']:[]);
  const medal=c=>c.n>=30&&c.pct>=90?'🥇':c.pct>=70?'🥈':c.pct>=40?'🥉':'';
  const cell=(L,lbl)=>{if(!L||!L.length)return H('td',{class:'cvxm'},'·');const c=mapCell(L);return H('td',{class:'cvcm cv-'+c.col,title:lbl,onclick:()=>{S.P.remove();startBell(L,{n:15})}},H('span',null,ICON[c.col]),H('small',null,c.col==='w'?String(c.n):c.pct+'%'))};
  const tot=mapCell(all);const cnt={w:0,r:0,y:0,g:0};R.forEach(r=>cols.forEach(dc=>{const L=r.by[dc];if(L&&L.length)cnt[mapCell(L).col]++}));
  rc(S.body,H('div',{class:'card'},H('div',{class:'sum'},H('div',null,H('b',null,tot.pct+'%'),'بتعرفه من الكل'),H('div',null,H('b',null,'🟢 '+cnt.g),'قوي'),H('div',null,H('b',null,'🟡 '+cnt.y+' · 🔴 '+cnt.r),'بدهم شغل'),H('div',null,H('b',null,'⚪ '+cnt.w),'لسا ما بلّشت')),
      H('div',{class:'mut',style:'margin-top:6px'},'🟢 بتعرف 75% أو أكثر · 🟡 بين 40 و75 · 🔴 أقل من 40 · ⚪ لسا ما تدربت عليه (الرقم = عدد الأسئلة). اكبس على أي مربع وبتتدرب عليه. 🥇 = 90% وأكثر.')),
    H('div',{class:'cvwm'},H('table',{class:'cvtm'},H('thead',null,H('tr',null,H('th',null,'الباب'),cols.map(c=>H('th',null,c)),H('th',null,'الكل'))),
      H('tbody',null,R.map(r=>H('tr',null,H('th',{class:'cvnm'},(medal(r.tot)?medal(r.tot)+' ':'')+r.nm,H('small',null,r.all.length+' سؤال')),cols.map(dc=>cell(r.by[dc],r.nm+' · '+dc)),cell(r.all,r.nm)))))),
    H('button',{class:'one',onclick:()=>S.exit()},'↩ رجوع'))}
