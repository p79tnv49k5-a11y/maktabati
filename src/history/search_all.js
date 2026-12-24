/* ===== 🔎 دوّر بكل المكتبة (24/12): فوق بحث اللاعبين (psOpen) — البطولات (أسماء، قصص، غرائب، أسئلة)، والموسم الحالي، ودفتر الأغلاط =====
   بينحقن جوّا top_now.js بعد now_season.js (بيستعمل psNz وtnKv وNW_L وnwAN وnwAC وnwCoach وnwInfo).
   الفهرس بينبني مرة وحدة لما تفتح البحث (EDST من __TMED.edst، والأسماء المعروفة من __TMED.ix). */
let SA_ED=null,SA_EN=null,SA_NOW=null;
const SA_PRI={lab:0,f:0,c:0,s:0,h:1,kw:1,fx:2,qa:2,st:3,ev:3};
function saWords(q){return psNz(q).split(' ').filter(w=>w.length>1||/\d/.test(w))}
/* الكلمة لازم تكون بداية كلمة بالنص (مع و/ف/ب/ل/ك/ال قبلها بالعربي)، عشان «ساكا» ما تطلع «أوساكا» و«يد» ما تطلع «التمديد» */
function saM(W){return W.map(w=>{const e=w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');return {w,re:new RegExp('(^| )'+(/[\u0600-\u06FF]/.test(w)?'(?:[وف])?(?:[بلك])?(?:ال|ل)?':'')+e)}})}
const saHas1=(n,m)=>n.includes(m.w)&&m.re.test(n);const saHas=(n,M)=>M.every(m=>saHas1(n,m));
function saEdIndex(){if(SA_ED)return SA_ED;const H=window.__TMED;let E=null;try{E=H&&H.edst?H.edst():null}catch(e){}const out=[];if(!E)return SA_ED=out;let ord=0;
  for(const k in E){const C=(E[k]&&E[k].ed)||{};ord++;for(const y in C){const s=C[y];if(!s)continue;let lab=k+' '+y;try{lab=H.lab?H.lab(k,y):((E[k].name||k)+' '+y)}catch(e){}
    const G=[];const add=(t,ty)=>{t=String(t==null?'':t).replace(/\s+/g,' ').trim();if(t)G.push([t,ty])};
    add(lab,'lab');add(s.f,'f');if(s.c)add('المدرب: '+s.c,'c');if(s.s)add('الهداف: '+s.s,'s');add(s.h,'h');
    String(s.st||'').split(/[.!؟]\s+/).forEach(t=>add(t,'st'));(s.fx||[]).forEach(t=>add(t,'fx'));(s.qa||[]).forEach(p=>{if(p)add((p[0]||'')+' — '+(p[1]||''),'qa')});(s.ev||[]).forEach(e=>add(e&&(e.t||e),'ev'));(s.kw||[]).forEach(t=>add(typeof t==='string'?t:(t&&(t.t||t.k))||'','kw'));
    const N=G.map(g=>psNz(g[0]));N[0]=N[0]+' '+y;out.push({k,y:+y,ord,lab,G,N})}}
  return SA_ED=out}
function saEdSearch(W,Y){if(!W.length)return [];const M=saM(W);const R=[];for(const o of saEdIndex()){let all=null;let best=0,bi=-1;
    for(let i=0;i<o.N.length;i++){const n=o.N[i];let sc=0;for(const m of M)if(saHas1(n,m))sc++;if(sc>best){best=sc;bi=i;if(sc===W.length)break}}
    if(bi<0)continue;if(best<W.length){all=o.N.join(' ');if(!saHas(all,M))continue}
    const ty=o.G[bi][1];R.push({o,seg:o.G[bi][0],ty,pr:SA_PRI[ty]!=null?SA_PRI[ty]:3,full:best===W.length?1:0})}
  R.sort((a,b)=>(Y?((a.o.y===Y?0:1)-(b.o.y===Y?0:1)):0)||(b.full-a.full)||(a.pr-b.pr)||(a.o.ord-b.o.ord)||(b.o.y-a.o.y));const F=R.filter(r=>r.full);return F.length?F:R}
function saEntIndex(){if(SA_EN)return SA_EN;let X=null;try{X=window.__TMED&&window.__TMED.ix?window.__TMED.ix():null}catch(e){}const out=[];if(X&&X.by)for(const [g,L] of X.by){const i=g.lastIndexOf('|');const n=g.slice(0,i),t=g.slice(i+1);out.push({n,t,L,nn:psNz(n)})}return SA_EN=out}
function saEnts(W,nq){if(!W.length||nq.length<2)return [];const M=saM(W);const R=[];for(const o of saEntIndex()){if(o.nn===nq||saHas(o.nn,M))R.push(o)}R.sort((a,b)=>((b.nn===nq)-(a.nn===nq))||(b.L.length-a.L.length));return R.slice(0,8)}
async function saNowIndex(){if(SA_NOW&&Date.now()-SA_NOW.t<6e4)return SA_NOW;const K=['topNow','nowClub','nowCoachCh','nowCLT','topNowClub','nowTr'];const V=await Promise.all(K.map(k=>tnKv(k).then(v=>v||{})));const [S,CS,CH,CLT,CLB,TR]=V;const D={S,CS,CH,CLT,CLB,TR};const C=[],P=[];
  for(const [k,nm] of NW_L){((S[k]&&S[k].ta)||[]).forEach(x=>{const co=nwCoach(D,k,x);C.push({k,nm,x,co});const o=CS[k+':'+x.id];if(o&&o.L)o.L.forEach(r=>P.push({k,nm,c:x.c,r}))})}
  ((CLT&&CLT.L)||[]).forEach(x=>{const o=CS['CL:'+x.id];if(o&&o.L)o.L.forEach(r=>P.push({k:'CL',nm:'دوري الأبطال',c:x.c,r}))});
  const TL=[];for(const [k,nm] of NW_L)['w','s'].forEach(w=>(((TR[k+':'+w]||{}).L)||[]).forEach(b=>{b.i.forEach(p=>TL.push({k,nm,w,d:'i',c:b.c,p}));b.o.forEach(p=>TL.push({k,nm,w,d:'o',c:b.c,p}))}));
  const an=SA_NOW&&SA_NOW.an||new Map();return SA_NOW={t:Date.now(),D,C,P,TL,an}}
async function saNow(W){if(!W.length)return [];const A=await saNowIndex();const ar=n=>{if(!n)return '';let v=A.an.get(n);if(v==null){v=psNz(nwAN(n));A.an.set(n,v)}return v};const M=saM(W);const hit=(...xs)=>xs.some(x=>x&&saHas(x,M));const R=[];
  A.C.forEach(o=>{if(hit(psNz(o.x.c),psNz(nwAC(o.x.c))))R.push({t:'club',o});else if(o.co.n&&hit(psNz(o.co.n),ar(o.co.n)))R.push({t:'coach',o})});
  const seen=new Set();A.P.forEach(o=>{const n=o.r[1];if(hit(psNz(n),ar(n))){R.push({t:'pl',o});seen.add(o.r[0])}});
  A.TL.forEach(o=>{if(hit(psNz(o.p[1]),ar(o.p[1])))R.push({t:'tr',o})});
  return R.slice(0,40)}
async function saMiss(W){const MB=window.__TMMISS;if(!MB||!W.length)return [];let L=[];try{L=await MB.list()}catch(e){}const M=saM(W);return L.filter(x=>saHas(psNz((x.q||'')+' '+(x.a||'')),M)).slice(0,20)}
/* الأقسام الجديدة تحت نتايج اللاعبين. V = {hide,show} عشان نفتح القصص/الصفحات ونرجع للبحث */
async function saMore(q,E,V){const W0=saWords(q);if(!W0.length)return [];let W=W0;
  /* إذا كتبت بالإنجليزي، كمان بندوّر بالاسم العربي (المكتبة عربي) */
  let Wa=null;if(/[a-z]/i.test(q)){const a=nwAN(q.trim());if(a&&/[\u0600-\u06FF]/.test(a))Wa=saWords(a)}
  const out=[];const sec=(t,n)=>E('div',{class:'sec'},t+(n!=null?' ('+n+')':''));
  const openEd=(k,y)=>{try{V.hide();window.__TMED.stories(k,y,{onGo:()=>{},onBack:()=>V.show()})}catch(e){V.show()}};
  const openNow=()=>{if(!window.__TMNOW)return;V.hide();window.__TMNOW(()=>V.show())};
  const openMiss=()=>{if(!window.__TMMISSOPEN)return;V.hide();window.__TMMISSOPEN(()=>V.show())};
  /* ⚡ الموسم الحالي */
  let N=await saNow(W);if(!N.length&&Wa)N=await saNow(Wa);
  if(N.length){out.push(sec('⚡ بالموسم الحالي',N.length));N.forEach(({t,o})=>{let ic='',ti='',sub='';
      if(t==='club'){ic='🛡';ti=nwAC(o.x.c);const ci=nwInfo(SA_NOW.D.CS[o.k+':'+o.x.id]);sub=[o.nm+' · '+(o.x.r?'المركز '+o.x.r:'')+(o.x.p!=null?' ('+o.x.p+' نقطة)':''),o.co.n?'👔 '+nwAN(o.co.n):'',ci&&ci.sc.length?'⚽ '+ci.sc.map(p=>nwAN(p.n)).join(' و ')+' '+ci.sc[0].g:'',ci&&ci.as.length?'🅰️ '+nwAN(ci.as[0].n)+' '+ci.as[0].a:''].filter(Boolean).join(' · ')}
      else if(t==='coach'){ic='👔';ti=nwAN(o.co.n);sub='مدرب '+nwAC(o.x.c)+' · '+o.nm+(o.co.ch&&o.co.ch.o?' (بدل '+nwAN(o.co.ch.o.n)+')':'')}
      else if(t==='pl'){const r=o.r;ic=/goalkeeper/i.test(r[3])?'🧤':'👤';ti=nwAN(r[1]);sub=nwAC(o.c)+' · '+o.nm+' · '+[r[2]?'رقم '+r[2]:'',nwPos(r[3]),r[4]?nwG(r[4]):'',r[5]?r[5]+' صناعة':'',r[6]?r[6]+' مباراة':''].filter(Boolean).join('، ')}
      else{const p=o.p;ic=o.d==='i'?'⬅️':'➡️';ti=nwAN(p[1]);sub=(o.d==='i'?'إجا '+nwLm(nwAC(o.c))+' من '+nwAC(p[5]):'طلع من '+nwAC(o.c)+' على '+nwAC(p[5]))+(o.w==='w'?' بالشتا':' بالصيف')+(nwFee(p[6])?' · '+nwFee(p[6]):'')}
      out.push(E('div',{class:'it',onclick:openNow},E('span',{class:'ph'},ic),E('span',{class:'n'},E('b',null,ti),E('small',null,sub)),E('span',{class:'tg'},'⚡')))})}
  /* 🏆 بالبطولات: الأسماء المعروفة (وين انذكروا) + كل نص فيه الكلمة */
  const ety=(window.__TMED&&window.__TMED.ety)||{};const nq=psNz(q);
  let EN=saEnts(W,nq);if(!EN.length&&Wa)EN=saEnts(Wa,Wa.join(' '));
  const Y=/^\d{4}$/.test(q.trim())?+q.trim():0;let ED=saEdSearch(W,Y);if(!ED.length&&Wa)ED=saEdSearch(Wa,0);
  if(EN.length||ED.length)out.push(sec('🏆 بالبطولات',ED.length));
  EN.forEach(o=>{const by=new Map();o.L.slice().sort((a,b)=>a.y-b.y).forEach(x=>{if(!by.has(x.k))by.set(x.k,[]);by.get(x.k).push(x)});
    const ch=[];let n=0;for(const [k,L] of by){if(n>=40)break;let nm=k;try{const H=window.__TMED;const lb=H.lab(k,L[0].y);nm=lb.replace(/\s+\S+$/,'')}catch(e){}
      ch.push(E('div',{class:'ch'},E('small',null,nm+':'),L.slice(0,40-n).map(x=>{let yl=String(x.y);try{yl=window.__TMED.lab(k,x.y).split(' ').pop()}catch(e){}return E('button',{class:'yb',onclick:ev=>{ev.stopPropagation();openEd(k,x.y)}},yl)})));n+=L.length}
    out.push(E('div',{class:'ent'},E('div',{class:'eh'},E('span',null,ety[o.t]||'•'),E('b',null,o.n),E('small',null,'انذكر بـ'+o.L.length+' نسخة')),ch))});
  const N0=30;const edItem=r=>{const ic=r.ty==='qa'?'❓':r.ty==='ev'||r.ty==='fx'?'🔸':r.ty==='st'?'📖':r.ty==='c'?'👔':r.ty==='s'?'⚽':r.ty==='kw'?'🔑':'🏆';
    return E('div',{class:'it',onclick:()=>openEd(r.o.k,r.o.y)},E('span',{class:'ph'},ic),E('span',{class:'n'},E('b',null,r.o.lab),E('small',null,r.seg.length>170?r.seg.slice(0,170)+'…':r.seg)),E('span',{class:'tg'},'افتح ◀'))};
  ED.slice(0,N0).forEach(r=>out.push(edItem(r)));if(ED.length>N0){const more=E('button',{class:'more'},'فرجيني الباقي ('+(ED.length-N0)+')');more.onclick=()=>{const f=document.createDocumentFragment();ED.slice(N0).forEach(r=>f.append(edItem(r)));more.replaceWith(f)};out.push(more)}
  /* 📝 دفتر الأغلاط */
  let MS=await saMiss(W);if(!MS.length&&Wa)MS=await saMiss(Wa);
  if(MS.length){out.push(sec('📝 بدفتر الأغلاط',MS.length));MS.forEach(x=>out.push(E('div',{class:'it',onclick:openMiss},E('span',{class:'ph'},x.done?'✅':'📝'),E('span',{class:'n'},E('b',null,x.q),E('small',null,(x.a||'')+' · '+(x.src||''))),E('span',{class:'tg'},''))))}
  return out}
