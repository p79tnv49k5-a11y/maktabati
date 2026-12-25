// ===== 🏆 أسئلة النهائيات وعدد الألقاب (genfin.js، 25/12) — build_hist بيحط هالملف مكان genFinals القديمة جوّا تحدي 30 =====
/* عدد بالعربي: «مرة وحدة»، «مرتين»، «3 مرات»، «11 مرة» */
const AR_N={m:['مرة وحدة','مرتين','مرات','مرة'],g:['هدف واحد','هدفين','أهداف','هدف'],p:['نقطة وحدة','نقطتين','نقاط','نقطة'],j:['مباراة وحدة','مباراتين','مباريات','مباراة'],s:['صناعة وحدة','صناعتين','صناعات','صناعة'],n:['نهائي واحد','نهائيين','نهائيات','نهائي']};
function cntAr(n,w){const W=AR_N[w]||w,x=Math.abs(+n);if(x===1)return W[0];if(x===2)return W[1];const r=x%100;return n+' '+(r>=3&&r<=10?W[2]:W[3])}

/* ---- قوائم الأبطال (صفحة erfolge المحفوظة مع البطولات): رمز البطولة ← [{y,s,n,id,c}] ----
   بتنقرأ مرة وحدة مع pitchFull. أول عمود بالجدول هو الموسم مش العدد، عشان هيك كان «كم مرة فاز» يجاوب بالسنة. */
let ERFL=new Map(),TTC=new Map();
const ERF_NO=/^(CCL|ARBC)$/;/* قوائمهم ناقصة عند ترانسفيرماركت */
const TM_AL=()=>{try{return TM_ALIAS()}catch(e){return {}}};
function erfPut(d){const st=((d&&d.stats)||[]).find(s=>s&&s.key==='erfolge'&&(s.rows||[]).length);if(!st)return;const c0=(String(st.url||'').match(/wettbewerb\/([A-Za-z0-9]+)/)||[])[1]||String(d.meta&&d.meta.id||'');if(!c0||ERF_NO.test(c0))return;
  let L=window.__TMERF(st);if(c0==='CAFC')L=L.filter(x=>x.y>=2004);if(!L.length)return;const o=ERFL.get(c0);if(!o||L.length>o.length)ERFL.set(c0,L)}
function erfOf(code){const al=TM_AL(),out=[],seen=new Set();[code].concat(Object.keys(al).filter(a=>al[a]===code)).forEach(c=>(ERFL.get(c)||[]).forEach(x=>{const k=x.s+'|'+x.id;if(!seen.has(k)){seen.add(k);out.push(x)}}));return out.sort((a,b)=>a.y-b.y)}
/* بطولات ما إلها قايمة: النهائيات نفسها بتكفي إذا كاملة (العدد)، ومعها النسخ اللي انلعبت دوري بدون نهائي */
const TT_N={WEPO:43,GOCU:18,KLUB:21,COPA:17,AFAC:14,AFCN:33,CHAN:6,OFCN:6};
const TT_X={AFAC:'1956=South Korea|1960=South Korea|1964=Israel|1968=Iran',AFCN:'1959=Egypt|1976=Morocco',CHAN:'2009=Democratic Republic of the Congo|2011=Tunisia',OFCN:'1973=New Zealand|2004=Australia|2008=New Zealand|2012=Tahiti|2016=New Zealand',
 COPA:'1916=Uruguay|1917=Uruguay|1919=Brazil|1920=Uruguay|1921=Argentina|1922=Brazil|1923=Uruguay|1924=Uruguay|1925=Argentina|1926=Uruguay|1927=Argentina|1929=Argentina|1935=Uruguay|1937=Argentina|1939=Peru|1941=Argentina|1942=Uruguay|1945=Argentina|1946=Argentina|1947=Argentina|1949=Brazil|1953=Paraguay|1955=Argentina|1956=Uruguay|1957=Argentina|1959=Argentina|1959=Uruguay|1963=Bolivia|1967=Uruguay|1989=Brazil|1991=Argentina'};
const TT_NT=/^(FIWC|EURO|COPA|AFAC|AFCN|CHAN|OFCN|GOCU|CONC|AGUC|CNLA|UNLA|AFT)$/;
const TT_SAME={'united arab republic':'Egypt','zaire':'Democratic Republic of the Congo','congo-kinshasa':'Democratic Republic of the Congo',"people's republic of the congo":'Congo','western germany':'Germany','west germany':'Germany'};
/* مواسم ما كان فيها مباراة نهائية أصلًا */
const TT_NOF={FIWC:['1950'],CIT:['67/68','68/69','69/70','70/71'],SUC:['84/85','89/90']};
/* ترانسفيرماركت بيكتب سنة آخر مباراة، والناس بتسمّي النسخة بسنة البداية */
const TT_LB={AGUC:{2025:2024,2018:2017,2011:2010,2005:2004,2004:2003,1999:1998},EURO:{2021:2020}};
/* TT = {L:[{y,s,n,id,c,k}] من الأقدم، by: مفتاح الفريق ← {k,n,ys}، full: كل نهائي محفوظ، lost: مفتاح ← {n,v}} أو null إذا القايمة مش كاملة */
function titlesFor(code,C,o){code=TM_AL()[code]||code;if(TTC.has(code))return TTC.get(code);const nt=TT_NT.test(code),canon=n=>nt&&TT_SAME[T(n).toLowerCase()]||n;const key=(id,n)=>nt?'n:'+T(canon(n)).toLowerCase():String(id||n);
  const lab=F=>T(F.fo&&F.fo.season||F.season),fin=[],byL=new Map(),nI=new Map(),dl=new Set(),dk=new Set();
  Object.values((o&&o.finals)||{}).filter(F=>F&&F.W&&F.R&&F.W.name).sort((a,b)=>finEdY(a,C)-finEdY(b,C)||+a.id-+b.id).forEach(F=>{const q=F.W.id+'|'+F.R.id+'|'+F.date;if(F.date&&dk.has(q)){dl.add(lab(F));return}dk.add(q);if(F.np)return;fin.push(F);byL.set(lab(F),finEdY(F,C));[F.W,F.R].forEach(S=>{if(S.id)nI.set(String(S.id),S.name)})});
  const L=[],push=(y,s,n,id,c)=>{if(y)L.push({y,s:String(s||y),n:canon(n),id:String(id||''),c:c||'',k:key(id,n)})};
  const E=erfOf(code);
  if(E.length){E.forEach(x=>{if(dl.has(x.s)&&!byL.has(x.s))return;const lb=(TT_LB[code]||{})[x.y];let y=byL.get(x.s)||lb||window.__TMFINY({season:x.s},C);if(!byL.has(x.s)&&!lb&&y===x.y&&/\//.test(x.s)&&/سوبر|درع/.test(C))y--;push(y,x.s,nI.get(x.id)||(window.__TMCIDN?window.__TMCIDN(x.id,x.n):0)||x.n,x.id,x.c)});
    const mx=Math.max(...L.map(x=>x.y));fin.forEach(F=>{const y=finEdY(F,C);if(y>mx)push(y,lab(F),F.W.name,F.W.id,F.W.coach)})}
  else if(TT_N[code]&&fin.length>=TT_N[code]){fin.forEach(F=>{const y=finEdY(F,C);push(y,lab(F),F.W.name,F.W.id,F.W.coach);if(F.sh)push(y,lab(F),F.R.name,F.R.id,F.R.coach)});(TT_X[code]||'').split('|').filter(Boolean).forEach(x=>{const [y,n]=x.split('=');push(+y,y,n,'','')})}
  if(!L.length){TTC.set(code,null);return null}
  L.sort((a,b)=>a.y-b.y);const by=new Map();L.forEach(x=>{const g=by.get(x.k)||{k:x.k,n:x.n,ys:[]};g.n=x.n;g.ys.push(x);by.set(x.k,g)});
  const nof=TT_NOF[code]||[],ex=new Set((TT_X[code]||'').split('|').map(x=>x.split('=')[0]));
  const full=!/^(CHAN|OFCN)$/.test(code)&&L.every(x=>byL.has(x.s)||nof.includes(x.s)||(ex.has(x.s)&&!E.length)||fin.some(F=>key(F.W.id,F.W.name)===x.k&&Math.abs(finEdY(F,C)-x.y)<=1));
  const lost=new Map();fin.forEach(F=>{if(F.sh)return;const k=key(F.R.id,F.R.name),g=lost.get(k)||{k,n:canon(F.R.name),v:0};g.n=canon(F.R.name);g.v++;lost.set(k,g)});
  const TT={L,by,full,lost,key,nt,fin,
    /* البطل قبل نسخة معيّنة / أول لقب / آخر لقب / رقم اللقب */
    prev:y=>{const p=L.filter(x=>x.y<y);const q=p.length?p[p.length-1].y:0;return p.filter(x=>x.y===q)},
    first:S=>{const g=by.get(key(S.id,S.name));return g?g.ys[0].y:0},last:S=>{const g=by.get(key(S.id,S.name));return g?g.ys[g.ys.length-1].y:0},
    rank:(S,y)=>{const g=by.get(key(S.id,S.name));if(!g||!g.ys.some(x=>x.y===y))return 0;return g.ys.filter(x=>x.y<=y).length}};
  TTC.set(code,TT);return TT}
/* أسئلة «كم مرة» و«مين أكثر» والأبطال بكل عشر سنين. lg = دوري (بنكتب 2019/20 بدل 2020) */
const TT_DONE=new Set();
function genTitles(A,C,TT,lg){if(!TT||TT_DONE.has(C))return 0;TT_DONE.add(C);const S=[...TT.by.values()].sort((a,b)=>b.ys.length-a.ys.length||b.ys[b.ys.length-1].y-a.ys[a.ys.length-1].y),L=TT.L,F=TT.nt?'منتخب':'فريق',Fs=TT.nt?'المنتخبات':'الفرق';
  const sh=x=>lg&&/\//.test(x.s)?(x.y-1)+'/'+String(x.y).slice(2):String(x.y),rng='القايمة من '+sh(L[0])+' لـ'+sh(L[L.length-1]);const yrs=g=>{const a=g.ys.map(sh);return a.length<=14?a.join('، '):'آخرها '+a.slice(-6).reverse().join('، ')};
  const lo=g=>TT.full&&TT.lost.has(g.k)?TT.lost.get(g.k).v:0,n0=S[0].ys.length,top=S.filter(g=>g.ys.length===n0),nx=S.filter(g=>g.ys.length<n0).slice(0,2);let n=0;const add=q=>{A(Object.assign({c:'عدد الألقاب'},q));n++};
  if(n0>=2&&top.length<=4&&S.length>=3)add({k:'b',v:1,q:'مين أكثر '+F+' فاز بـ'+C+'؟',a:top.map(g=>nm(g.n)).join(' و')+' ('+(top.length>1?'كل واحد ':'')+cntAr(n0,'m')+')',x:(nx.length?'بعده: '+nx.map(g=>nm(g.n)+' ('+g.ys.length+')').join('، ')+' · ':'')+rng});
  S.forEach(g=>add({k:'b',v:g.ys.length>=3?1:2,q:'كم مرة فاز '+nm(g.n)+' بـ'+C+'؟',a:String(g.ys.length)+(lo(g)?' — وخسر النهائي '+cntAr(lo(g),'m'):''),x:(g.ys.length>1?'السنين: ':'السنة: ')+yrs(g)+' · '+rng}));
  const multi=S.filter(g=>g.ys.length>=2);if(multi.length>=3)add({k:'l',c:'الأبطال',v:2,q:'اذكر '+Fs+' اللي فازت بـ'+C+' أكثر من مرة',L:multi.map(g=>nm(g.n)+' ×'+g.ys.length)});
  if(S.length>=4&&S.length<=45)add({k:'l',c:'الأبطال',v:2,q:'اذكر '+Fs+' اللي فازت بـ'+C+' (مع عدد ألقابها)',L:S.map(g=>nm(g.n)+' ×'+g.ys.length)});
  const dec={};L.forEach(x=>{const d=Math.floor(x.y/10)*10;(dec[d]=dec[d]||[]).push(x)});Object.keys(dec).forEach(d=>{if(dec[d].length>=3)add({k:'l',c:'الأبطال',v:2,y:String(d),q:'اذكر أبطال '+C+' بين '+d+' و'+(+d+9),L:dec[d].map(x=>sh(x)+': '+nm(x.n))})});
  if(TT.full){TT.lost.forEach(g=>{if(g.v>=2)add({k:'b',v:3,q:'كم نهائي خسر '+nm(g.n)+' بـ'+C+'؟',a:String(g.v),x:TT.by.has(g.k)?'وفاز باللقب '+cntAr(TT.by.get(g.k).ys.length,'m'):'وما فاز باللقب ولا مرة'})});
    const nv=[...TT.lost.values()].filter(g=>!TT.by.has(g.k)).sort((a,b)=>b.v-a.v);if(nv.length>=3)add({k:'l',v:3,q:'اذكر فرق وصلت نهائي '+C+' وما فازت فيه ولا مرة',L:nv.map(g=>nm(g.n)+(g.v>1?' ×'+g.v:''))})}
  /* المدربين: الأرقام بس إذا مدرب كل نسخة تقريبًا معروف */
  const co=new Map();L.forEach(x=>{if(!x.c)return;const g=co.get(nrm(x.c))||{n:x.c,v:0,T:new Map()};g.v++;g.T.set(x.k,x.n);co.set(nrm(x.c),g)});const CL=[...co.values()].sort((a,b)=>b.v-a.v),known=L.filter(x=>x.c).length;TT.coOk=known>=L.length*.9;
  if(TT.coOk){const two=CL.filter(g=>g.T.size>1);if(two.length)add({k:two.length>=3?'l':'b',v:2,q:'مين المدربين اللي فازوا بـ'+C+' مع أكثر من '+(TT.nt?'منتخب':'نادي')+'؟',a:two.map(g=>nm(g.n)+' ('+[...g.T.values()].map(nm).join(' و')+')').join('، '),L:two.map(g=>nm(g.n)+' ('+[...g.T.values()].map(nm).join(' و')+')')});
    const t2=CL.filter(g=>g.v===CL[0].v);if(CL[0].v>=2&&t2.length<=3)add({k:'b',v:2,q:'مين أكثر مدرب فاز بـ'+C+'؟',a:t2.map(g=>nm(g.n)).join(' و')+' ('+(t2.length>1?'كل واحد ':'')+cntAr(CL[0].v,'m')+')',x:rng})}
  if(CL.length>=4)add({k:'l',c:'المدربين',v:3,q:'اذكر مدربين فازوا بـ'+C,L:CL.map(g=>nm(g.n)+(g.v>1?' ×'+g.v:''))});
  return n}

/* ---- النهائيات نفسها ----
   النهائي ممكن يكون مباراة، أو ذهاب وإياب، أو إعادة، أو فاصلة. البطل والنتيجة عن النهائي كله (__TMFINS)،
   والأهداف والتشكيلة والملعب باسم المباراة اللي إلها («ذهاب نهائي…») لأن أول مباراة بس محفوظة بالتفصيل. */
function finYS(F,Y){const s=T(F.season),m=s.match(/^(\d{2}|\d{4})\/(\d{2})$/);if(!m||/إنتركونتيننتال/.test(F._C||''))return String(Y);const e=window.__TMFINY({season:s});return m[1].length===4?s:(e-1)+'/'+m[2]}
function finImgs(o){Object.values(o.finals||{}).forEach(F=>{if(!F)return;[F.W,F.R].forEach(S=>{if(!S)return;imgPut(S.name,S.logo||(S.id?'https://tmssl.akamaized.net/images/wappen/small/'+S.id+'.png':''),'c');if(S.coach&&S.coachPhoto)imgPut(S.coach,S.coachPhoto,'p');(S.players||[]).forEach(p=>{if(p&&p.photo&&!/default/.test(p.photo))imgPut(p.name,p.photo,'p')})})})}
function genFinals(B,o,code){const C=T(o.name||code),dk=deckKey(C);finImgs(o);const ALL=Object.values(o.finals||{}).filter(F=>F&&F.W&&F.R);ALL.forEach(F=>{try{Object.defineProperty(F,'_C',{value:C,writable:true,configurable:true,enumerable:false})}catch(e){}});
  const TT=titlesFor(code,C,o),L=(TT?TT.fin:ALL.filter(F=>!F.np)).slice().sort((a,b)=>finEdY(a,C)-finEdY(b,C));
  const cy=new Map();L.forEach(F=>{const y=finEdY(F,C);cy.set(y,(cy.get(y)||0)+1)});
  L.forEach(F=>{const Y0=finEdY(F,C)||T(F.season),mo=fMonth(F.date),Y=cy.get(Y0)>1&&mo?Y0+' ('+ARMON[mo-1]+')':Y0,g='F|'+code+'|'+F.id,tag='نهائي '+C+' '+Y;const add=q=>B.add(dk,C,'comp',Object.assign({y:finYS(F,Y0),g,r:9,big:1},q));
    const W=F.W,R=F.R,Wn=W.name,Rn=R.name,S0=window.__TMFINS(F,SCO),score=S0.t,U=window.__TMFINL(F),many=(F.legs||[]).length>1,ofU=u=>x=>!u.i||(+x.lg||1)===u.i;
    const sd=x=>/^a/.test(String(x&&x.side||''))===(String(F.homeId||'')===String(W.id))?R:W;/* الفريق اللي انحسبله الهدف */
    askFin(code,C,F,S0.s||many&&score?score:'');/* عشان القصص والجوائز ما تعيد نفس السؤال */
    if(F.sh)add({k:'b',c:'الأبطال',v:1,q:'مين فاز بـ'+tag+'؟',a:nm(Wn)+' و'+nm(Rn)+' (تشاركوا اللقب)',x:S0.s?'النتيجة '+S0.s:''});
    else{add({k:'b',c:'الأبطال',v:1,q:'مين فاز بـ'+tag+'؟',a:nm(Wn),x:'على '+nm(Rn)+(score?' — '+score:'')});
      add({k:'b',c:'الأبطال',v:1,q:'مين خسر '+tag+'؟',a:nm(Rn),x:'البطل '+nm(Wn)+(score?' — '+score:'')})}
    if(!F.aw&&(S0.s||many&&score))add({k:'b',c:'النتيجة',v:2,q:'كم كانت نتيجة '+tag+' بين '+nm(Wn)+' و'+nm(Rn)+'؟',a:score});
    const EV=(F.events||[]).filter(e=>e&&e.scorer&&e.scorer.name),pn=k=>k&&k.player&&(k.player.name||(typeof k.player==='string'?k.player:''))||'';
    const goalT=e=>nm(e.scorer.name)+(e.og?' — بالغلط بمرماه (لـ'+nm(sd(e).name)+')':' — '+nm(sd(e).name));
    U.forEach(u=>{const tg=u.t+' '+C+' '+Y,ev=EV.filter(ofU(u)),ms=(F.missed||[]).filter(ofU(u)).filter(pn);if(!ev.length)return;
      add({k:'b',c:'الأهداف',v:2,q:'مين سجّل بـ'+tg+'؟',a:ev.map(e=>'⚽ '+goalT(e)+(e.min?' · د '+e.min:'')+(e.pen?' · جزاء':'')).join('\n')});
      ev.filter(e=>e.cause&&e.cause.name).forEach(e=>add({k:'b',c:'ركلات الجزاء',v:3,q:(e.causeT==='won'?'مين كسب ركلة الجزاء (انعمل عليه الفاول) اللي سجّل منها ':'مين تسبب بركلة الجزاء اللي سجّل منها ')+nm(e.scorer.name)+(e.min?' (د '+e.min+')':'')+' بـ'+tg+'؟',a:nm(e.cause.name)+(e.causeT==='hand'?' (لمسة يد)':e.causeT==='foul'?' (خطأ)':'')}));
      const pk=ev.filter(e=>e.pen);if(pk.length+ms.length>=2)add({k:'b',c:'ركلات الجزاء',v:3,q:'كم ركلة جزاء انحسبت بـ'+tg+' (بدون الترجيح)؟ ومين سجّل ومين ضيّع؟',a:'العدد: '+(pk.length+ms.length)+'\n'+pk.map(e=>'✅ سجّل: '+nm(e.scorer.name)+' — '+nm(sd(e).name)+(e.min?' · د '+e.min:'')).concat(ms.map(k=>'❌ ضيّع: '+nm(pn(k))+' — '+nm(sd(k).name)+(k.min?' · د '+k.min:''))).join('\n')});
      ev.filter(e=>e.assist&&e.assist.name&&!e.og).forEach(e=>add({k:'b',c:'صناعة',v:3,q:'مين صنع هدف '+nm(e.scorer.name)+(e.min?' (د '+e.min+')':'')+' بـ'+tg+'؟',a:nm(e.assist.name)}));
      /* «هدف الحسم» بس لما آخر هدف بالمباراة هو اللي كسر التعادل للبطل (2–1 وآخر هدف للخسران = مش هو الحسم) */
      if(!many&&Array.isArray(F.ft)&&!F.ftUnknown){const w=String(F.homeId||'')===String(W.id)?0:1,last=ev[ev.length-1];if(+F.ft[w]===+F.ft[1-w]+1&&ev.length===+F.ft[0]+ +F.ft[1]&&sd(last)===W&&!last.og)add({k:'b',c:'الأهداف',v:2,q:'مين سجّل هدف الحسم بـ'+tg+'؟',a:nm(last.scorer.name)+(last.min?' (د '+last.min+')':'')})}});
    const t1=U[0].t+' '+C+' '+Y,tm=many&&!F.lgx?U[U.length-1].t+' '+C+' '+Y:t1,in1=p=>!many||F.lgx||!p.lg||p.lg[0]===1;
    const MO=motmOk(F);if(MO)add({k:'b',c:'رجل المباراة',v:2,q:'مين كان رجل المباراة بـ'+tm+'؟',a:nm(MO.name)});
    [W,R].forEach(S=>{if(S.coach)add({k:'b',c:'المدربين',v:2,q:'مين درّب '+nm(S.name)+' بـ'+tag+'؟',a:nm(S.coach),x:F.sh?'🤝 تشاركوا اللقب':S===W?'🏆 فاز':'🥈 خسر'});const P=(S.players||[]).filter(p=>p&&p.name&&in1(p));
      const cap=P.find(p=>p.cap&&p.role==='S');if(cap)add({k:'b',c:'الكباتن',v:3,q:'مين كان كابتن '+nm(S.name)+' بـ'+t1+'؟',a:nm(cap.name)});
      const st=P.filter(p=>p.role==='S');if(st.length>=11)add({k:'l',c:'التشكيلة',v:3,q:'اذكر التشكيلة الأساسية لـ'+nm(S.name)+' بـ'+t1,L:st.map(p=>nm(p.name)+(p.num?' ('+p.num+')':'')),x:S.coach?'المدرب: '+nm(S.coach):''});
      const sub=P.filter(p=>p.role!=='S'&&p.on);if(sub.length)add({k:'b',c:'البدلاء',v:3,q:'مين دخلوا بدلاء لـ'+nm(S.name)+' بـ'+t1+'؟',a:sub.map(p=>'🔁 '+nm(p.name)+' · د '+p.on).join('\n')})});
    U.forEach(u=>{const v=u.l&&u.l.venue||(u.i<2?F.venue:'');if(v)add({k:'b',c:'الملاعب',v:2,q:'وين '+(/^(ذهاب|إياب|نهائي)/.test(u.t)?'انلعب ':'انلعبت ')+u.t+' '+C+' '+Y+'؟',a:nm(v)})});
    const sh=(F.shoot||[]).filter(s=>s&&pn(s));if(sh.length&&(F.pens||F.penT))[W,R].forEach(S=>{const mis=sh.filter(s=>sd(s)===S&&!s.scored);if(mis.length)add({k:'b',c:'ركلات الترجيح',v:3,q:'مين أول لاعب ضيّع ركلة ترجيح لـ'+nm(S.name)+' بـ'+tag+'؟',a:nm(pn(mis[0])),x:mis.length>1?'وضيّع كمان: '+mis.slice(1).map(s=>nm(pn(s))).join('، '):''})});
    // القصة
    const u1=U[0],ev1=EV.filter(ofU(u1)),d1=F.date?arDate(F.date):'',lg1=many?(u1.n==='أول مباراة'?'أول مباراة':'مباراة '+u1.n):'',cW=W.coach?' بقيادة المدرب '+nm(W.coach):'',cR=R.coach?' تبع المدرب '+nm(R.coach):'';const capW=(W.players||[]).find(p=>p&&p.cap&&p.role==='S');
    let P='';if(F.sh)P=(F.venue?'على ملعب '+nm(F.venue)+(d1?' يوم '+d1:'')+'، ':'')+nm(Wn)+' و'+nm(Rn)+' تعادلوا'+(S0.s?' '+S0.s:'')+' وتشاركوا اللقب.';
    else if(F.aw)P=nm(Wn)+' أخذ اللقب على '+nm(Rn)+' بقرار، بدون ما ينلعب النهائي.';
    else if(many)P=nm(Wn)+cW+' أخذ اللقب على '+nm(Rn)+cR+(score?': '+score:'')+'.'+(F.venue||d1?' '+lg1+' كانت'+(F.venue?' على ملعب '+nm(F.venue):'')+(d1?' يوم '+d1:'')+'.':'');
    else P=(F.venue?'على ملعب '+nm(F.venue)+(d1?' يوم '+d1:'')+'، ':'')+nm(Wn)+cW+' غلب '+nm(Rn)+cR+(score?' '+(S0.s?'بنتيجة ':'')+score:'')+'.';
    if(ev1.length)P+=' '+(many?'أهداف '+lg1+': ':'')+ev1.map((e,k)=>(k===0?'أول هدف سجّله ':k===ev1.length-1?'وآخر هدف سجّله ':'وبعده ')+nm(e.scorer.name)+(e.og?' بالغلط بمرماه لـ'+nm(sd(e).name):' لـ'+nm(sd(e).name))+(e.min?' بالدقيقة '+e.min:'')+(e.assist&&e.assist.name&&!e.og?' بصناعة '+nm(e.assist.name):'')).join('، ')+'.';
    if(MO)P+=' رجل المباراة كان '+nm(MO.name)+((R.players||[]).some(p=>String(p.id)===String(MO.id))&&!F.sh?' رغم إنه من الفريق الخسران':'')+'.';if(capW&&!many&&!F.sh&&!F.aw)P+=' والكابتن '+nm(capW.name)+' هو اللي رفع الكأس.';
    const lines=F.sh?['🤝 تشاركوا اللقب: '+nm(Wn)+' و'+nm(Rn)]:['🏆 البطل: '+nm(Wn)+(W.coach?' — مدربه '+nm(W.coach):''),'🥈 الوصيف: '+nm(Rn)+(R.coach?' — مدربه '+nm(R.coach):'')];if(score)lines.push('🔢 النتيجة (من ناحية '+nm(Wn)+'): '+score);
    if(many&&ev1.length)lines.push('— '+lg1+' —');ev1.forEach(e=>lines.push('⚽ '+(e.min?'د '+e.min+': ':'')+nm(e.scorer.name)+(e.og?' بالغلط بمرماه (لـ'+nm(sd(e).name)+')':' ('+nm(sd(e).name)+')')+(e.assist&&e.assist.name&&!e.og?'  🅰️ '+nm(e.assist.name):'')));
    if(MO)lines.push('⭐ رجل المباراة: '+nm(MO.name));if(F.venue)lines.push('📍 '+(many?lg1+': ':'')+nm(F.venue)+(d1?' — '+d1:''));if(capW&&!F.sh)lines.push('©️ كابتن البطل'+(many?' ('+lg1+')':'')+': '+nm(capW.name));
    const hooks=[],rk=TT?TT.rank(W,Y0):0;if(rk)hooks.push('🔢 هاد اللقب رقم '+rk+' لـ'+nm(Wn)+' بـ'+C);if(F.pens||F.penT)hooks.push('🎯 انحسم بركلات الترجيح');if(W.coach&&R.coach&&!F.sh)hooks.push('🧠 اربطها: '+nm(W.coach)+' ('+nm(Wn)+') غلب '+nm(R.coach)+' ('+nm(Rn)+')');if(hooks.length){lines.push('— خطّافات للذاكرة —');hooks.forEach(h=>lines.push(h))}
    B.add(dk,C,'comp',{k:'s',y:finYS(F,Y0),g,r:9,c:'قصة النهائي',q:'🏅 '+tag,t:finYS(F,Y0),P,L:lines})});
  genTitles(q=>B.add(dk,C,'comp',q),C,TT);
  return{name:C,key:dk}}
