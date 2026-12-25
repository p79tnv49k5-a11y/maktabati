// ===== 📊 الأرقام التاريخية وهداف كل نسخة (genhist.js، 25/12) — build_hist بيحط هالملف مكان genHist القديمة جوّا تحدي 30 =====
/* من قوائم ترانسفيرماركت التاريخية المحفوظة مع المواسم. القايمة نفسها محفوظة مع أكثر من موسم، فالأكبر (الأحدث) هي اللي بتضل.
   اللي كان غلط: «أنجح مدرب» كان يقرأ نقاط كل مباراة (3.00 صارت 300) بدل الألقاب، «أكثر فريق فاز» كان يجاوب بالسنة،
   التعادل عالمركز الأول كان يطلع اسم واحد، وهداف النسخة كان يكتب رقم أول واحد عن الكل.
   عدد الألقاب والمدربين صاروا من قوائم الأبطال (genfin.js). */
const cutT=(L,n,cap)=>{if(L.length<=n)return L;const v=L[n-1].v;let e=n;while(e<L.length&&L[e].v===v)e++;if(e<=cap)return L.slice(0,e);let b=n-1;while(b>0&&L[b-1].v===v)b--;return b>=3?L.slice(0,b):[]};
const eachW=(T0,w)=>(T0.length>1?'كل واحد ':'')+cntAr(T0[0].v,w);
let HBEST=new Map(),TKL=new Map();const TK_DONE=new Set();
/* كل تجهيز بيبلّش من الصفر */
function histReset(){ERFL=new Map();TTC=new Map();TT_DONE.clear();HBEST=new Map();TKL=new Map();TK_DONE.clear()}

/* ---- هداف كل نسخة: القايمة الرسمية (رمز البطولة ← النسخة ← الأسماء). بتنقرأ مع pitchFull قبل الأسئلة ----
   خانة الأهداف الفاضية = نفس رقم اللي فوقه. القرن من رابط النادي (02/03 ممكن تكون 1902). */
const TK_LB={AGUC:{2025:'2024'},EURO:{2021:'2020'}},TK_NO={'AGUC|2025|114150':1};/* مبخوت مكتوب بخليجي 26 بالغلط: ما لعبها */
function tkPut(d){const meta=d&&d.meta||{},st=((d&&d.stats)||[]).find(s=>s&&s.key==='torschuetzenkoenige'&&(s.rows||[]).length);if(!st)return;try{if(window.__TMSTW(st,meta))return}catch(e){}
  const al=TM_AL(),c0=(String(st.url||'').match(/wettbewerb\/([A-Za-z0-9]+)/)||[])[1]||String(meta.id||''),code=al[c0]||c0,M=new Map();let n=0,ed='',v0=null;
  st.rows.forEach(r=>{if(!Array.isArray(r))return;const pl=r.find(x=>x&&x.t&&/\/spieler\/\d+/.test(String(x.h||'')));if(!pl)return;const id=(String(pl.h).match(/\/spieler\/(\d+)/)||[])[1],t=T(r[0]&&r[0].t);
    const cl=r.find(x=>x&&/\/(verein|nationalmannschaft)\//.test(String(x.h||''))),sid=(String(cl&&cl.h||'').match(/saison_id\/(\d{4})/)||[])[1]||'';
    if(/^\d{4}$/.test(t)){if(TK_NO[code+'|'+t+'|'+id])return;ed=(TK_LB[code]||{})[t]||t;v0=null}else if(/^\d{2}\/\d{2}$/.test(t)){const y=sid&&+sid%100===+t.slice(0,2)?+sid:yKey(t);if(ed!==y+'/'+t.slice(3))v0=null;ed=y+'/'+t.slice(3)}
    if(!ed)return;const x=T(r[r.length-1]&&r[r.length-1].t);const v=/^\d+$/.test(x)?+x:v0;v0=v;const L=M.get(ed)||[];if(!L.some(p=>p.id===id)){L.push({n:T(pl.t),id,v});n++}M.set(ed,L)});
  const o=TKL.get(code);if(n&&(!o||n>o.n))TKL.set(code,{n,M})}
const tkOf=code=>(TKL.get(TM_AL()[code]||code)||{}).M||null;

/* هدّافين الموسم من جدوله (إذا هو فعلًا لهالموسم)، وإلا من الأهداف المحفوظة لما تكون كاملة */
function tourTop(data,ms){const st=(data.stats||[]).find(s=>s&&s.key==='torschuetzenliste'&&(s.rows||[]).length&&!window.__TMSTW(s,data.meta));
  if(st){const R=st.rows.map(r=>{if(!Array.isArray(r))return null;const c=r.find(x=>x&&x.t&&/\/spieler\//.test(String(x.h||'')))||r[1],x=T(r[r.length-1]&&r[r.length-1].t);return c&&c.t&&/^\d+$/.test(x)?{n:T(c.t),v:+x}:null}).filter(o=>o&&o.v>0).sort((a,b)=>b.v-a.v);if(R.length)return R}
  if(ms.length<4)return null;let tot=0,got=0;const G=new Map();
  for(const m of ms){const f=sc(m);if(!f)return null;tot+=+f[0]+ +f[1];(m.goals||[]).forEach(g=>{if(!g)return;got++;const p=g.p;if(p&&p.name&&!g.og){const k=String(p.id||nrm(p.name)),e=G.get(k)||{n:p.name,v:0};e.v++;G.set(k,e)}})}
  return tot&&got===tot?[...G.values()].sort((a,b)=>b.v-a.v):null}
/* «مين هدّاف…»: الأسماء الرسمية من القايمة، والعدد من جدول الموسم. اللي معهم بنفس العدد بالملاحظة */
function kingQ(add,data,ms,C,S,code,cur){const R=tourTop(data,ms),K=((tkOf(code)||new Map()).get(S)||[]).slice(),w=cur?'حاليًا':S;if(!R&&!K.length)return;
  const same=(a,b)=>nrm(a)===nrm(b)||nmSame(a,b),g=R&&R.length?R[0].v:0,top=R?R.filter(o=>o.v===g):[],q0={k:'b',c:'الهدافين',v:cur?1:2,ovr:2,q:'مين هدّاف '+C+' '+w+'؟'};
  const fin=ms.some(m=>rnd2(m.round).o===9)||(data.meta||{}).kind==='wettbewerb';
  if(K.length&&!cur){const mx=Math.max(...K.map(o=>o.v||0)),inT=top.length&&K.every(o=>top.some(t=>same(t.n,o.n)));
    const oth=inT?top.filter(t=>!K.some(o=>same(t.n,o.n))):[];const one=K.every(o=>(o.v||mx)===mx);const num=inT&&(fin||g>=mx)?g:mx;
    const a=K.map(o=>nm(o.n)+(!inT&&!one&&o.v?' ('+o.v+')':'')).join(' و');let x=inT||one?(num?cntAr(num,'g'):''):'';
    if(oth.length)x+=(x?' · ':'')+'وبنفس العدد: '+(oth.length<=4?oth.map(o=>nm(o.n)).join(' و'):oth.length+' لاعبين كمان');
    else if(!inT&&top.length&&g>mx&&top.length<=3)x+=(x?' · ':'')+'وبجدول الموسم كله (مع التصفيات): '+top.map(o=>nm(o.n)).join(' و')+' '+g;
    if(K.length<=6)add(Object.assign(q0,{a,x}))}
  else if(g>=2&&top.length<=4)add(Object.assign(q0,{a:top.map(o=>nm(o.n)).join(' و'),x:cntAr(g,'g')}));
  if(R&&R.length>=5&&g>=2){const L=cutT(R,5,8),n=Math.min(5,L.length);if(L.length)add({k:'l',c:'الهدافين',v:3,ovr:2,q:'اذكر أكثر '+n+' هدافين بـ'+C+' '+w,L:L.map(o=>nm(o.n)+' ('+o.v+')')})}}

/* ---- القوائم التاريخية ---- */
/* الدوري الإنجليزي والألماني: الناس بتعدّ مرتين (كل التاريخ، ومن أول ما صار اسمه بريميرليغ أو بوندسليغا)، فكل عدّ مكتوب لحاله */
const TSPL={GB1:[1993,'الدوري الإنجليزي (كل التاريخ، من 1888/89)','البريميرليغ (من 1992/93)'],L1:[1964,'بطولة ألمانيا (كل التاريخ، من 1903)','البوندسليغا (من 1963/64)']};
function ttFrom(TT,y){const L=TT.L.filter(x=>x.y>=y),by=new Map();L.forEach(x=>{const g=by.get(x.k)||{k:x.k,n:x.n,ys:[]};g.n=x.n;g.ys.push(x);by.set(x.k,g)});return{L,by,full:false,lost:new Map(),nt:TT.nt}}
function genHist(data,C,add){const AS=data.assets||{},meta=data.meta||{},S={};let n=0;const id=String(meta.id||''),code=TM_AL()[id]||id,lg=meta.kind==='wettbewerb';
  (data.stats||[]).forEach(s=>{if(s&&(HQ[s.key]||/^rekordspiele_/.test(s.key))&&(s.rows||[]).length&&!window.__TMSTW(s,meta))S[s.key]=s});
  const A=q=>{add(Object.assign({c:'الأرقام التاريخية',ovr:2},q));n++};
  /* عدد الألقاب والمدربين والأبطال: مرة وحدة لكل بطولة (حتى لو القايمة محفوظة مع موسم ثاني) */
  try{let o=null;try{o=typeof FINSRC!=='undefined'?FINSRC.get(code):null}catch(e){}const TT=code==='GB2'?null:titlesFor(code,C,o),P=q=>{add(q);n++},Z=TSPL[code];if(TT)genTitles(P,Z?Z[1]:C,TT,lg);if(TT&&Z)genTitles(P,Z[2],ttFrom(TT,Z[0]),lg)}catch(e){}
  /* هداف كل نسخة: للنسخ اللي مش محفوظة عنده كمان (اللي محفوظة سؤالها من موسمها وبيغلب) */
  try{const M=tkOf(code);if(M&&!TK_DONE.has(C)){TK_DONE.add(C);M.forEach((K,ed)=>{const mx=Math.max(...K.map(o=>o.v||0)),one=K.every(o=>(o.v||mx)===mx);if(K.length<=6)add({k:'b',c:'الهدافين',v:2,y:ed,q:'مين هدّاف '+C+' '+ed+'؟',a:K.map(o=>nm(o.n)+(!one&&o.v?' ('+o.v+')':'')).join(' و'),x:one&&mx?cntAr(mx,'g'):''})});
    const E=[...M].filter(([,K])=>K.length<=6);if(E.length>=5)A({k:'l',v:3,q:'اذكر هدافين '+C+' بكل نسخة',L:E.map(([ed,K])=>ed+': '+K.map(o=>nm(o.n)).join(' و'))})}}catch(e){}
  if(!Object.keys(S).length)return n;
  const ph=L=>L.forEach(o=>{if(o.img&&o.kind!=='team')imgPut(o.name,AS[o.img]||o.img,'p')});
  /* نفس القايمة محفوظة بمواسم مختلفة: الأرقام بتكبر مع الوقت، فالمجموع الأكبر هو الأحدث */
  const P=(k,kind)=>{if(!S[k])return[];const L=hqRows(S[k]).filter(o=>o.v!=null&&(!kind||o.kind===kind)).sort((a,b)=>b.v-a.v);const sum=L.slice(0,10).reduce((s,o)=>s+o.v,0),h=C+'|'+k;if((HBEST.get(h)||0)>=sum)return[];HBEST.set(h,sum);return L};
  const top=L=>L.filter(o=>o.v===L[0].v),names=t=>t.map(o=>nm(o.name)).join(' و'),nx=(L,v)=>{const r=L.filter(o=>o.v<v).slice(0,2);return r.length?'بعده: '+r.map(o=>nm(o.name)+' ('+o.v+')').join('، '):''};
  const list=(L,n0,q,v,sfx)=>{const c=cutT(L,n0,n0+5);if(c.length>=5)A({k:'l',v,q:q(Math.min(n0,L.length)),L:c.map(o=>nm(o.name)+sfx(o.v))})},par=v=>' ('+v+')',mul=v=>' ×'+v;
  {const L=P('ewigetorschuetzenliste','pl');ph(L);if(L[0]&&L[0].v>=2){const t=top(L);if(t.length<=3)A({k:'b',v:1,q:'مين الهداف التاريخي '+lC(C)+'؟',a:names(t)+' ('+eachW(t,'g')+')',x:nx(L,L[0].v)});
    if(t.length===1&&L[1]){const s=L.filter(o=>o.v===L[1].v);if(s.length<=2&&L[1].v>=2)A({k:'b',v:2,q:'مين ثاني هداف بتاريخ '+C+'؟',a:names(s)+' ('+eachW(s,'g')+')',x:'الأول: '+nm(L[0].name)+' ('+L[0].v+')'})}list(L.filter(o=>o.v>=2),25,k=>'اذكر أكثر '+k+' هدافين بتاريخ '+C,2,par)}}
  {const L=P('rekordspieler','pl');ph(L);if(L[0]&&L[0].v>=3){const t=top(L);if(t.length<=3)A({k:'b',v:1,q:'مين أكثر لاعب شارك بتاريخ '+C+'؟',a:names(t)+' ('+eachW(t,'j')+')',x:nx(L,L[0].v)});list(L.filter(o=>o.v>=3),25,k=>'اذكر أكثر '+k+' لاعبين شاركوا بـ'+C,2,par)}}
  {const L=P('erfolgreichstespieler','pl');ph(L);if(L[0]&&L[0].v>=2){const t=top(L);if(t.length<=3)A({k:'b',v:2,q:'مين أكثر لاعب فاز بـ'+C+'؟',a:names(t)+' ('+eachW(t,'m')+')',x:nx(L,L[0].v)});else if(t.length<=9&&t[0].v>=3)A({k:'l',v:2,q:'اذكر أكثر اللاعبين فوزًا بـ'+C+' (كل واحد '+cntAr(t[0].v,'m')+')',L:t.map(o=>nm(o.name)),x:nx(L,L[0].v)});
    list(L.filter(o=>o.v>=2),20,()=>'اذكر أكثر لاعبين فازوا بـ'+C,3,mul)}}
  /* الدوريات: كم مرة طلع هدّاف */
  if(lg){const L=P('torschuetzenkoenige','pl').filter(o=>!o.ed||!/\d/.test(o.ed)),Cx=code==='GB1'?C+' (من 1992 لهلّق)':C;ph(L);if(L[0]&&L[0].v>=2){const t=top(L);if(t.length<=3)A({k:'b',v:2,c:'الهدافين',q:'مين أكثر لاعب طلع هدّاف '+Cx+'؟',a:names(t)+' ('+eachW(t,'m')+')',x:nx(L,L[0].v)});list(L.filter(o=>o.v>=2),20,()=>'اذكر لاعبين طلعوا هدّافين '+Cx+' أكثر من مرة',2,mul)}}
  try{genHistX(S,C,A,P,ph)}catch(e){}
  return n}
