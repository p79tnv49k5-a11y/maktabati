/* 🏟 أدوار ومواسم زي ما هي (25/12). بيشتغل وقت القراية من __TMLUD، ولا إشي بمكتبته المحفوظة بيتغيّر.
   ١ «المجموعة A…P» اللي حسبها البرنامج من كؤوس خروج المغلوب بترجع لدورها الأصلي (round0)، إلا إذا كلهم لعبوا مع بعض (مجموعة حقيقية)
   ٢ مباريات «Schedule» و«Unknown» بترجع لمجموعتها أو لدورها · ٣ المباراة المكررة بتطلع مرة وحدة · ٤ سنة غلط بتاريخ المباراة
   ٥ اسم البطولة واسم الموسم الغلط · ٦ هدف بمرماه بدون علامة · ٧ نتيجة بقرار (m.awd = أهداف الملعب)
   __TMRND0(d) · __TMREALG(ms) · __TMKOR(دور) · __TMRAR(دور، مختصر) */
(function(){
const A=x=>Array.isArray(x)?x:[],T=x=>String(x==null?'':x),K=t=>T(t&&(t.id||t.name));
const FAKE=/^المجموعة [^]$/,GEN=/^(schedule|fixtures?|spielplan|matches|calendar)?$/i,UNK=/^unknown/i;
const W=['','الأول','الثاني','الثالث','الرابع','الخامس','السادس','السابع','الثامن'],EN=['','First','Second','Third','Fourth','Fifth','Sixth','Seventh','Eighth'];
const ORD=r=>{const m=r.match(/\b(?:(first|second|third|fourth|fifth|sixth|seventh|eighth)|([1-8])(?:st|nd|rd|th))\s+round\b/i);return m?(m[2]?+m[2]:EN.findIndex(x=>x&&x.toLowerCase()===m[1].toLowerCase())):0};
/* ترتيب الدور: تمهيدي 0.x، الأول 1، الثاني 2 … المجموعات 10، الـ64=20 … النهائي 25 */
const RK=r=>{r=T(r);if(/vorrunde|prelim|qualif/i.test(r))return .5;const o=ORD(r);if(o)return o;if(/group|gruppe|مجموعة/i.test(r))return 10;
 if(/round of 64|last 64/i.test(r))return 20;if(/round of 32|last 32/i.test(r))return 21;if(/round of 16|last 16/i.test(r))return 22;if(/quarter/i.test(r))return 23;if(/semi/i.test(r))return 24;if(/third place|3rd place|5th place/i.test(r))return 24.5;if(/^final/i.test(r))return 25;return null};
const BASE=r=>T(r).replace(/\s*(replay|deciders?)\s*$/i,'').trim();
window.__TMREALG=ms=>{const S=new Set(),P=new Set();A(ms).forEach(m=>{const a=K(m.home),b=K(m.away);S.add(a);S.add(b);P.add(a<b?a+'|'+b:b+'|'+a)});const n=S.size;return n>=3&&P.size>=.75*n*(n-1)/2};
window.__TMKOR=r=>/\bround\b|vorrunde|qualif|intermediate|decider|replay|play ?-?off/i.test(T(r))&&!/final round|group/i.test(T(r));
const lab0={AGUC:['كأس الخليج العربي','🌙 العرب'],ARCP:['كأس العرب','🌙 العرب'],ARBC:['البطولة العربية للأندية الأبطال (كأس الملك سلمان)','🌙 العرب'],AFCL:['دوري أبطال آسيا (2002–2024) — قبل النخبة','🌏 آسيا'],ACCS:['دوري أبطال آسيا — اسمه القديم: بطولة آسيا للأندية (1967–2002)','🌏 آسيا']};
/* «06/07» لموسم 1906 كانت بتشبه 2006 ← «1906/07» */
window.__TMSLAB=m=>{try{if(!m)return;const s=+m.season,l=T(m.seasonLabel);if(s>1800&&s<1930&&/^\d\d\/\d\d$/.test(l)&&+l.slice(0,2)===s%100)m.seasonLabel=s+'/'+l.slice(3);
 const c=lab0[m.id];if(c&&m.ar&&m.ar!==c[0]){m.ar=c[0];if(m.cont)m.cont=c[1]}}catch(e){}};
const DAY=864e5,t0=m=>Date.parse(T(m&&m.date).slice(0,10))||0;
function rounds(M){let ch=0;const G=new Map();M.forEach(m=>{if(m.round0==null)return;const r=T(m.round);if(FAKE.test(r)||/matchday|spieltag/i.test(T(m.round0))){if(!G.has(r))G.set(r,[]);G.get(r).push(m)}});
 G.forEach((L,r)=>{if(FAKE.test(r)&&window.__TMREALG(L))return;L.forEach(m=>{m.round=m.round0;ch++})});
 const TG=new Map();M.forEach(m=>{if(!/group|مجموعة/i.test(T(m.round)))return;[m.home,m.away].forEach(t=>{const k=K(t);if(!TG.has(k))TG.set(k,new Map());const o=TG.get(k);if(!o.has(m.round))o.set(m.round,t0(m))})});
 if(TG.size)M.forEach(m=>{if(!GEN.test(T(m.round).trim()))return;const a=TG.get(K(m.home)),b=TG.get(K(m.away));if(!a||!b)return;const c=[...a.keys()].filter(g=>b.has(g));if(!c.length)return;const t=t0(m);c.sort((x,y)=>Math.abs(a.get(x)-t)-Math.abs(a.get(y)-t));m.roundOrig=m.roundOrig||m.round;m.round=c[0];ch++});
 const U=M.filter(m=>UNK.test(T(m.round)));if(U.length){const known=M.filter(m=>!UNK.test(T(m.round))),names=[...new Set(known.map(m=>BASE(m.round)))];
  U.forEach(m=>{const a=K(m.home),b=K(m.away),t=t0(m);let nw='';const pr=known.find(x=>(K(x.home)===b&&K(x.away)===a)||(K(x.home)===a&&K(x.away)===b));if(pr)nw=BASE(pr.round);
   else{let lo=0,hi=99;known.forEach(x=>{const h=K(x.home),w=K(x.away);if(h!==a&&h!==b&&w!==a&&w!==b)return;const r=RK(x.round),u=t0(x);if(r==null||!u||!t)return;if(u<t)lo=Math.max(lo,r);else if(u>t)hi=Math.min(hi,r)});
    const c=names.filter(n=>{const r=RK(n);return r!=null&&r>lo&&r<hi&&r!==10}).sort((x,y)=>RK(x)-RK(y));if(hi===99)nw=c[0]||(lo>=1&&lo<7?EN[Math.floor(lo)+1]+' Round':'');else if(c.length)nw=c[c.length>1&&lo<1?c.length-1:0];else if(hi===23)nw='Last 16';else if(lo>=1&&lo<7)nw=EN[Math.floor(lo)+1]+' Round'}
   if(nw){m.roundOrig=m.roundOrig||m.round;m.round=nw;ch++}})}
 /* «intermediate stage» فيه 16 مواجهة قبل دور الـ16 = دور الـ32 (الدوري الأوروبي) */
 const I=M.filter(m=>/^intermediate stage$/i.test(T(m.round)));if(I.length&&new Set(I.map(m=>[K(m.home),K(m.away)].sort().join('|'))).size>=15&&M.some(m=>/^(last|round of) 16$/i.test(T(m.round))))I.forEach(m=>{m.roundOrig=m.roundOrig||m.round;m.round='Round of 32';ch++});
 return ch}
window.__TMRND0=d=>{let n=0;try{if(!d||!Array.isArray(d.matches))return 0;window.__TMSLAB(d.meta);let M=d.matches.filter(m=>m&&m.home&&m.away);if(!M.length)return 0;
 // سنة غلط بالتاريخ (1880 بدل 1890، 2015 بدل 1915)
 const ds=M.map(t0).filter(Boolean).sort((a,b)=>a-b),md=ds[ds.length>>1],sn=+(d.meta&&d.meta.season)||0;
 if(md&&sn){const Y=[...new Set(ds.filter(t=>Math.abs(t-md)<500*DAY).map(t=>new Date(t).getUTCFullYear()))],sp=Y.length>1||/\d\s*\/\s*\d/.test(T(d.meta.seasonLabel));
  M.forEach(m=>{const t=t0(m);if(!t||Math.abs(t-md)<500*DAY)return;const mo=+T(m.date).slice(5,7),y=sp?(mo>=7?sn:sn+1):Y[0],s=y+T(m.date).slice(4,10),u=Date.parse(s);if(u&&Math.abs(u-md)<400*DAY){m.date=s+T(m.date).slice(10);m.dateText='';n++}})}
 // نفس المباراة مرتين
 const S=new Map(),drop=new Set(),w=m=>(m.lineups?4:0)+A(m.goals).length+(m.hasDetail?1:0);M.forEach(m=>{const f=m.score&&m.score.ft;if(!m.date&&!m.id)return;const k=[K(m.home),K(m.away),m.date?T(m.date).slice(0,10):'#'+m.id,f?f.join(':'):'-'].join('|'),o=S.get(k);if(!o){S.set(k,m);return}if(w(m)>w(o)){drop.add(o);S.set(k,m)}else drop.add(m)});
 if(drop.size){d.matches=d.matches.filter(m=>!drop.has(m));M=M.filter(m=>!drop.has(m));n+=drop.size}
 const ch=rounds(M);n+=ch;
 if(ch&&Array.isArray(d.rounds)){const R=new Map();M.forEach((m,i)=>{const r=T(m.round)||'المباريات';if(!R.has(r))R.set(r,{r,i,L:[],c:0});const o=R.get(r);o.c++;const t=t0(m);if(t)o.L.push(t)});const old=new Map(A(d.rounds).map((x,i)=>[T(x&&x.name),x]));const all=[...R.values()],dt=all.every(o=>o.L.length);all.forEach(o=>{o.L.sort((a,b)=>a-b);o.t=o.L[o.L.length>>1];o.k=RK(o.r)});
  all.sort((a,b)=>{const g=a.k===10&&b.k===10;if(g)return a.r.localeCompare(b.r,'en',{numeric:true});if(a.k!=null&&b.k!=null&&a.k!==b.k&&(a.k<10)===(b.k<10)&&!(a.k===10||b.k===10))return a.k-b.k;return dt?a.t-b.t||a.i-b.i:(a.k==null?99:a.k)-(b.k==null?99:b.k)||a.i-b.i});
  d.rounds=all.map((o,i)=>Object.assign({},old.get(o.r)||{},{name:o.r,order:i,type:o.k===10?'group':'knockout',count:o.c}))}
 // هدف بمرماه بدون علامة + نتيجة بقرار إداري
 M.forEach(m=>{const f=m.score&&m.score.ft,G=A(m.goals);if(!f||f[0]==null||!G.length)return;const h=G.filter(g=>/^h/.test(g.side)).length,a=G.filter(g=>/^a/.test(g.side)).length,x=+f[0],y=+f[1];
  if(h===x&&a===y&&m.lineups){const I=s=>{const L=m.lineups[s]||{};return new Set([...A(L.starters),...A(L.subs)].map(p=>p&&T(p.id||p.name)))},H=I('home'),V=I('away');if(H.size>=11&&V.size>=11)G.forEach(g=>{const i=g.p&&T(g.p.id||g.p.name);if(!i||g.og)return;const s=/^h/.test(g.side);if((s?V:H).has(i)&&!(s?H:V).has(i)){g.og=true;n++}})}
  if((h>x||a>y)&&Math.min(x,y)===0&&Math.max(x,y)>=2&&Math.max(x,y)<=3)m.awd=[h,a]})}catch(e){}return n};
/* اسم الدور بالعربي. s=1: مختصر للأزرار */
window.__TMRAR=(r,s)=>{const o=T(r).trim();if(!o)return o;const x=/replay/i.test(o)?(s?' ↻':' (إعادة)'):/decider/i.test(o)?(s?' ↻':' (مباراة فاصلة)'):/2st leg|2nd leg/i.test(o)?' (الإياب)':'',b=BASE(o);const R=(l,c)=>(s?c||l:l)+x;let m;
 if(/^final round$/i.test(b))return R('المجموعة النهائية','مجموعة النهائي');if(/^relegation final/i.test(b))return R('نهائي الهبوط');if(/^finals?$/i.test(b))return R('النهائي','🏆 النهائي');
 if(/semi-?\s?finals?/i.test(b))return R('نص النهائي','نص');if(/quarter-?\s?finals?/i.test(b))return R('ربع النهائي','ربع');if((m=b.match(/^(?:round of|last)\s*(\d+)$/i)))return R('دور الـ'+m[1],'الـ'+m[1]);
 if(/third place|3rd place/i.test(b))return R('مباراة المركز الثالث','الثالث 🥉');if((m=b.match(/^(\d)th place/i)))return R('مباراة المركز '+(W[+m[1]]||m[1]),'المركز '+(W[+m[1]]||m[1]));
 if((m=b.match(/^(first|second|third)\s+(?:preliminary|qualifying)\s+round$/i)))return R('التمهيدي '+W[EN.findIndex(e=>e.toLowerCase()===m[1].toLowerCase())]);if((m=b.match(/^(\d)\.\s*vorrunde$/i)))return R('التمهيدي '+(W[+m[1]]||m[1]));if(/qualif|prelim|vorrunde/i.test(b))return R('الدور التمهيدي','تمهيدي');
 const n=ORD(b);if(n&&/round$/i.test(b))return R('الدور '+W[n],W[n]);if(/^group gp$|league (phase|stage)/i.test(b))return R('مرحلة الدوري');if((m=b.match(/^group\s+(\w{1,3})$/i)))return R('المجموعة '+m[1],s?m[1]:0);if((m=b.match(/^المجموعة (\S{1,3})$/)))return R(b,s?m[1]:0);
 if(/^intermediate stage/i.test(b))return R('دور فاصل','فاصل');if(/^play ?-?off/i.test(b))return R('الملحق');if(/^(schedule|fixtures?)$/i.test(b))return R('المباريات');if(UNK.test(b))return R('دور مش مكتوب بالمصدر','؟');if((m=b.match(/^(\d+)\.?\s*(?:matchday|spieltag)$/i)))return R('الجولة '+m[1],s?m[1]:0);if((m=b.match(/^الجولة (\d+)$/)))return R(b,s?m[1]:0);return o};
})();
