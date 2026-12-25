/* 🏆 تصليح النهائيات وركلات الترجيح وقت القراية — المحفوظ عند المستخدم ما بيتغيّر من هون (وإذا انحفظت نسخة مصلّحة، الأصل بيضل بـF.fo).
   ١) أداة النهائيات القديمة كانت تحفظ أول مباراة بس من النهائي: فالبطل ونتيجته كانوا من الذهاب لحاله (ليبرتادوريس 2018 طلع بوكا).
      جدول __TMFINT (finties.js، مصدره tools/fin/ties.txt) فيه باقي المباريات: مجموع، إعادة، فاصلة، مشترك، ما انلعب.
   ٢) ترانسفيرماركت بيكتب «7:5 on pens» = الأهداف + الركلات مع بعض. هون بينطرحوا الأهداف، وبتنفحص النتيجة إنها ممكنة بالترجيح.
   ٣) ضربة جزاء ضاعت بالمباراة نفسها كانت محفوظة مع ركلات الترجيح.
   ٤) هدف عكسي ما كان معلّم: صاحبه من الفريق الثاني (لوكاكو بنهائي 2020، وأيالا بكوبا أمريكا 2007).
   ٥) اسم النسخة: ترانسفيرماركت بيكتب «2009» لكأس العالم للأندية اللي انلعبت بـ12/2008، و«2021» ليورو 2020.
   __TMFINX(F) نهائي واحد · __TMFINS(F,fmt) نتيجته بالعربي من ناحية البطل · __TMFINL(F) مبارياته وأسماؤها · __TMFINY(F) سنة النسخة
   __TMTIE(ms,o) مين تأهل من مباراتين أو إعادة أو فاصلة · __TMSHF(d) ركلات الترجيح بمباريات البطولة · __TMERF(st) قائمة الأبطال موسم بموسم */
(function(){
const AR=x=>Array.isArray(x)?x:[];
const P2=x=>Array.isArray(x)&&x.length===2&&x.every(v=>v!=null&&v!==''&&!isNaN(+v))?[+x[0],+x[1]]:null;
const fl=p=>p?[p[1],p[0]]:null,same=(a,b)=>!!a&&!!b&&a[0]===b[0]&&a[1]===b[1],sg=p=>p?Math.sign(p[0]-p[1]):0;
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1]];
/* نتيجة ترجيح ممكنة؟ خمس ركلات وبتوقف أول ما تنحسم، وبعدها واحدة واحدة */
const okPen=p=>{if(!p||p[0]<0||p[1]<0||p[0]===p[1])return false;const x=Math.max(p[0],p[1]),y=Math.min(p[0],p[1]);if(x>5)return x-y===1;for(let n=x;n<6;n++)for(const k of [n-1,n])if(k>=y&&x>y+5-k)return true;return false};
window.__TMPENOK=(a,b)=>okPen([a,b]);

/* ---------- الجدول ---------- */
let TB=null;const tbl=()=>{if(TB)return TB;TB=new Map();String(window.__TMFINT||'').split('|').forEach(x=>{const [i,k,r]=x.split(':');if(i&&k)TB.set(i,{w:k[0],k:k[1],h:k.slice(2),r:r||''})});return TB};
const two=s=>String(s||'').split('-').map(Number);
const legsOf=r=>r.split(';').filter(Boolean).map(x=>{const [id,d,h,sc,pn]=x.split(',');return{id:id||'',date:/^\d{8}$/.test(d||'')?d.slice(6)+'/'+d.slice(4,6)+'/'+d.slice(0,4):'',h,f:two(String(sc).replace('e','')),e:/e$/.test(sc),p:pn?two(pn):null}});
const swap=F=>{const w=F.R,r=F.W;w.side='W';r.side='R';F.W=w;F.R=r};
const KEEP=['ft','ftUnknown','pens','aet','why','warn','season'];
/* تاريخ النهائي دايمًا يوم/شهر/سنة. سنتين بالآخر: لحد السنة الجاي = 2000 */
const Y4=y=>y>99?y:y<=(new Date().getFullYear()%100)+1?2000+y:1900+y;
const MO='janfebmaraprmayjunjulaugsepoctnovdec';
const dt3=d=>{d=String(d||'');let m=d.match(/\b(\d{1,2})[\/.](\d{1,2})[\/.](\d{4}|\d{2})\b/);if(m){let a=+m[1],b=+m[2];if(b>12&&a<=12)[a,b]=[b,a];return{d:a,m:b,y:Y4(+m[3])}}
 if((m=d.match(/\b(\d{4})-(\d{2})-(\d{2})\b/)))return{d:+m[3],m:+m[2],y:+m[1]};
 m=d.match(/\b(19\d\d|20\d\d)\b/);const n=d.match(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)/i);return{d:0,m:n?MO.indexOf(n[1].toLowerCase())/3+1:0,y:m?+m[1]:0}};
window.__TMDT3=dt3;
/* آخر سنة باسم الموسم: «07/08» ← 2008 */
const endY=s=>{s=String(s||'').trim();let m=s.match(/^(\d{4})$/);if(m)return +m[1];if((m=s.match(/^(\d{4})\/\d{2,4}$/)))return +m[1]+1;if((m=s.match(/^(\d{2})\/(\d{2})$/)))return Y4(+m[2]);return 0};
/* النسخة اللي الناس بتسمّيها: نهائي 1/2021 لنسخة 2020 = 2020، وسوبر 8/2008 لموسم 08/09 = 2008 */
/* وكأس السوبر بإيطاليا وأوروبا (وبفرنسا من 1986، وتركيا من 2006) اسمه من أول الموسم حتى لو انلعب بكانون الثاني: ميلان 1/2025 = سوبر 2024 */
const SUPS=[[/السوبر (الأوروبي|الإيطالي)/,0],[/الأبطال الفرنسي|Troph[ée]e des/i,1987],[/السوبر التركي/,2007]];
window.__TMFINY=(F,C)=>{if(!F)return 0;const s=String(F.season||'').trim();if(/^\d{4}$/.test(s))return +s;const e=endY(s),d=dt3(F.date),n=String(C||F._C||'');if(e&&SUPS.some(([r,y])=>e>=y&&r.test(n)))return e-1;if(!d.y)return e;if(/إنتركونتيننتال/.test(n)&&d.m&&d.m<=4)return d.y-1;return e&&e===d.y-1&&d.m&&d.m<=4?e:d.y};
const SLB={3519511:'2020',3749946:'2021',4022149:'2022',3744163:'2021',4283995:'2023',3832912:'2020',4054215:'2022',4657458:'2024',3605575:'2020'};
const seasonOf=F=>{const s=String(F.season||'').trim();if(SLB[F.id])return SLB[F.id];if(!/^\d{4}$/.test(s))return s;const d=dt3(F.date);return d.y&&+s===d.y+1&&d.m>=6?String(d.y):s};
const WHY={a:'مجموع المباراتين',ag:'الأهداف خارج الأرض',ap:'ركلات الترجيح',r:'مباراة الإعادة',f:'المباراة الفاصلة',fp:'ركلات الترجيح',fm:'مجموع المباريات',aw:'الخصم ما إجا على المباراة الفاصلة'};
/* ركلات الترجيح الحقيقية من المجموع: k الركلات اللي دخلت (إذا القائمة موجودة)، f نتيجة الوقت */
function realPen(p,f,k){if(k&&(same(k,p)||(f&&same(k,sub(p,f)))))return k;if(k&&okPen(k)&&sg(k)===sg(p)&&!(f&&okPen(sub(p,f))))return k;
 if(f){const d=sub(p,f);if(okPen(d)&&sg(d)===sg(p))return d}return okPen(p)?p:null}
const V=1;
window.__TMFINX=F=>{try{if(!F||!F.W||!F.R||F.fx===V)return F;
 const had=!!F.fo;if(had){const o=F.fo;if(String(F.W.id)!==o.w)swap(F);KEEP.forEach(k=>{F[k]=o[k]});if(F.lgx)delete F.legs;['lgx','lgk','sh','np','aw','penT','fo'].forEach(k=>{delete F[k]})}
 const hid=String(F.homeId||''),wid=String(F.W.id),rid=String(F.R.id);if(!hid||(hid!==wid&&hid!==rid)){F.fx=V;return F}
 const o={w:wid};KEEP.forEach(k=>{o[k]=F[k]===undefined?null:F[k]});let ch=false;
 const bid=hid===wid?rid:wid,own=AR(F.legs).length>1,e=tbl().get(String(F.id)),st=AR(F.shoot).filter(Boolean),win=s=>{const id=s==='A'?hid:s==='B'?bid:'';if(id&&String(F.W.id)!==id){swap(F);ch=true}};
 { const q=seasonOf(F);if(q&&q!==String(F.season||'')){F.season=q;ch=true} }
 /* ٤ */
 {const P={};[F.W,F.R].forEach(S=>{P[String(S.id)]=new Map(AR(S.players).map(p=>[String(p&&p.id),p]))});AR(F.events).forEach(x=>{if(!x||x.og||!x.scorer||!x.scorer.id)return;const h=/^a/.test(String(x.side||''))?bid:hid,q=String(x.scorer.id);const a=P[h],b=P[h===hid?bid:hid];if(a&&b&&a.size&&b.has(q)&&!a.has(q)){x.og=true;const p=b.get(q);if(p.goals>0)p.goals--;ch=true}})}
 /* ٣ */
 if(st.length&&st.length<4&&!P2(F.pens)&&!/ترجيح/.test(F.why||'')&&!/pens/i.test(F.result||'')){const M=AR(F.missed).slice(),id=x=>String(x&&x.player&&(x.player.id||x.player.name)||'');
  st.filter(x=>!x.scored&&x.player).forEach(x=>{if(!M.some(y=>id(y)===id(x)))M.push({min:x.min||'',side:x.side,player:x.player})});F.missed=M;F.shoot=[];ch=true}
 const KS=AR(F.shoot).length>=4?[0,0]:null;if(KS)F.shoot.forEach(x=>{if(x&&x.scored)KS[/^a/.test(String(x.side||''))?1:0]++});
 const set=(k,v)=>{if(JSON.stringify(F[k]===undefined?null:F[k])!==JSON.stringify(v)){F[k]=v;ch=true}};
 const how=(h,last)=>{let L=[];
  if(own)L=F.legs;else{const f0={id:String(F.id),date:F.date||'',venue:F.venue||'',h:hid,ft:P2(F.ft),aet:!!F.aet,pens:null};
   L=[f0].concat(last.map(l=>{const a=l.h!=='B';return{id:l.id,date:l.date,venue:'',h:a?hid:bid,ft:a?l.f:fl(l.f),aet:l.e,pens:l.p?(a?l.p:fl(l.p)):null}}));F.legs=L;F.lgx=1}
  const at=(l,x)=>{const y=P2(x);return y&&String(l.h)!==hid?fl(y):y},z=L[L.length-1];let zf=at(z,z.ft),zp=at(z,z.pens);if(own&&o.ftUnknown&&zp&&same(zf,zp))zf=null;if(own&&zp)zp=zf||KS?realPen(zp,zf,KS):null;
  const fs=L.map((l,i)=>i===L.length-1?zf:at(l,l.ft)),tot=fs.every(Boolean)?fs.reduce((s,y)=>[s[0]+y[0],s[1]+y[1]],[0,0]):null;const sum=h[0]==='a'||h==='fm';
  F.lgk=h[0];const f=sum?tot:zf;set('ft',f);set('ftUnknown',!f);set('pens',zp||null);set('aet',!!z.aet);if(WHY[h])set('why',WHY[h]);set('warn','');ch=true};
 if(own){const n=F.legs.length,h=e&&'arf'.indexOf(e.k)>=0?e.k+e.h:n>2?'f':'a';if(e&&'arf'.indexOf(e.k)>=0)win(e.w);
  how(h,[]);if(!e){F.why=o.why;F.warn=o.warn}}
 else if(e&&'arf'.indexOf(e.k)>=0){win(e.w);how(e.k+e.h,legsOf(e.r))}
 else if(e&&e.k==='s'){F.sh=1;set('why','اللقب مشترك');set('warn','');ch=true}
 else if(e&&e.k==='n'){F.np=1;set('why','');set('warn','هالنهائي ما انلعب');ch=true}
 else if(e&&e.k==='w'){win(e.w);F.aw=1;set('why','بقرار، بدون ما ينلعب النهائي');set('warn','');ch=true}
 else if(e&&e.k==='x'){const q={};e.r.split(' ').forEach(x=>{const [a,b]=x.split('=');q[a]=b===undefined?1:b});const live=P2(F.ft)&&!P2(F.pens)&&!q.p;
  if(!live){win(e.w);if(q.ft){set('ft',two(q.ft));set('ftUnknown',false)}if(q.p)set('pens',q.p==='-'?null:two(q.p));if(q.e)set('aet',true);set('why',P2(F.pens)?'ركلات الترجيح':'النتيجة');set('warn','')}}
 else{const p=P2(F.pens);if(p){const g=[0,0];AR(F.events).forEach(x=>{if(x)g[/^a/.test(String(x.side||''))?1:0]++});let f=F.ftUnknown?null:P2(F.ft);
   if(!f||same(f,p))f=g[0]===g[1]&&(g[0]||okPen(p))?g:KS&&okPen(KS)&&sub(p,KS)[0]===sub(p,KS)[1]?sub(p,KS):null;   /* الوقت مش محفوظ: من الأهداف، أو 0–0، أو المجموع ناقص الركلات */
   const r=f||KS?realPen(p,f,KS):null;set('ft',f);set('ftUnknown',!f);set('pens',r);if(!r){F.penT=p;ch=true}}}
 F.fx=V;if(ch||had)F.fo=o}catch(x){}return F};

/* بعد ما أداة النهائيات تكمّل نهائي محفوظ (ركلات أو طرد): بينحسب من جديد من الأصل */
window.__TMFINU=F=>{if(F){F.fx=0;window.__TMFINX(F)}return F};

/* ---------- أسماء المباريات والنتيجة ---------- */
const NM={a:['الذهاب','الإياب'],f:['الذهاب','الإياب','الفاصلة'],r:['أول مباراة','الإعادة'],r3:['أول مباراة','الإعادة الأولى','الإعادة الثانية']};
const TG={a:['ذهاب نهائي','إياب نهائي'],f:['ذهاب نهائي','إياب نهائي','المباراة الفاصلة بنهائي'],r:['أول مباراة بنهائي','إعادة نهائي'],r3:['أول مباراة بنهائي','الإعادة الأولى لنهائي','الإعادة الثانية لنهائي']};
const kn=(k,n)=>k==='r'&&n>2?'r3':k||'a';
window.__TMLEGN=(k,n)=>NM[kn(k,n)]||NM.a;
window.__TMFTG=(k,n)=>TG[kn(k,n)]||TG.a;
window.__TMFINL=F=>{const L=AR(F&&F.legs);if(L.length<2)return[{i:0,t:'نهائي',n:'',l:null}];const k=kn(F.lgk,L.length),N=NM[k]||NM.a,G=TG[k]||TG.a;return L.map((l,i)=>({i:i+1,t:G[i]||'نهائي',n:N[i]||'',l})).filter(x=>!F.lgx||x.i===1)};
window.__TMFINS=(F,fmt)=>{const f=fmt||((a,b)=>a+'–'+b);if(!F||!F.W)return{s:'',d:'',t:''};const wA=String(F.W.id)===String(F.homeId),o=x=>x?(wA?x:fl(x)):null;const ft=F.ftUnknown?null:o(P2(F.ft)),p=o(P2(F.pens)),L=AR(F.legs),k=F.lgk||'a';
 let s=ft?f(ft[0],ft[1]):'',d='';const pt=p?'ترجيح '+f(p[0],p[1]):F.penT?'بالترجيح':'';
 if(F.np)return{s:'',d:'ما انلعب',t:'ما انلعب'};if(F.aw)return{s:'',d:'بقرار، بدون ما ينلعب',t:'بقرار، بدون ما ينلعب'};
 if(L.length>1){const N=window.__TMLEGN(k,L.length),one=(l,i,last)=>{const x=P2(l.ft);if(!x)return'';const y=String(l.h)===String(F.W.id)?x:fl(x);return N[i]+' '+f(y[0],y[1])+(last&&l.aet?' بعد التمديد':'')};
  const all=L.map((l,i)=>one(l,i,true)).filter(Boolean).join('، '),pre=L.slice(0,-1).map((l,i)=>one(l,i,true)).filter(Boolean).join('، ');
  if(k==='a')d='بمجموع المباراتين'+(all?' ('+all+')':'')+(pt?'، '+pt:/خارج الأرض/.test(F.why||'')?'، وحسمها هدف برّا الأرض':/ما إجا/.test(F.why||'')?'، والخصم ما إجا على المباراة الفاصلة':'');
  else if(k==='f'&&/مجموع/.test(F.why||''))d='بمجموع المباريات الثلاثة'+(all?' ('+all+')':'');
  else d=(F.aet?'بعد التمديد ':'')+(k==='r'?'بمباراة الإعادة':'بالمباراة الفاصلة')+(pre?' ('+pre+')':'')+(pt?'، '+pt:'')}
 else{d=(F.aet?'بعد التمديد':'')+(pt?(F.aet?' ':'')+'('+pt+')':'');if(F.sh)d+=(d?' ':'')+'واللقب مشترك'}
 return{s,d,t:(s+(s&&d?' ':'')+d).trim()}};

/* ---------- قائمة الأبطال موسم بموسم (صفحة erfolge) ---------- */
window.__TMERF=st=>{const R=[];AR(st&&st.rows).forEach(r=>{if(!Array.isArray(r))return;const c=r.find(x=>x&&x.t&&/\/(verein|nationalmannschaft)\/\d+/.test(String(x.h||'')));if(!c)return;/* بالدوريات الموسم مكتوب بدون رابط، والرابط على النادي */const sc=/^\d{2,4}(\/\d{2})?$/.test(String(r[0]&&r[0].t||'').trim())?r[0]:r.find(x=>x&&x.t&&/saison_id\/\d+/.test(String(x.h||'')))||r[0];const t=String(sc&&sc.t||'').trim(),sid=+((String(sc&&sc.h||'').match(/saison_id\/(\d{4})/)||String(c.h).match(/saison_id\/(\d{4})/)||[])[1]||0);
  let y=0,m;if(/^\d{4}$/.test(t))y=+t;else if((m=t.match(/^(\d{2}|\d{4})\/(\d{2})$/)))y=sid?sid+1:m[1].length===4?+m[1]+1:(+m[2]>40?1900:2000)+(+m[2]);else if(sid)y=sid;if(!y)return;
  const co=r.find(x=>x&&x.t&&/\/trainer\//.test(String(x.h||'')));let im='';r.forEach(x=>AR(x&&x.i).forEach(i=>{if(!im&&i&&i.s&&i.c!=='f'&&/wappen|\/\d+\.png/.test(i.s))im=i.s}));
  R.push({y,s:t,n:String(c.t).trim(),id:(String(c.h).match(/\/(?:verein|nationalmannschaft)\/(\d+)/)||[])[1]||'',c:co?String(co.t).trim():'',img:im})});return R};

/* الأكثر تتويجًا (فرق ومدربين) من نفس القائمة، لصفحة «أرقام البطولة عبر التاريخ». المدربين بس إذا مدرب كل نسخة تقريبًا معروف */
const ERLB={AGUC:{2025:2024,2018:2017,2011:2010,2005:2004,2004:2003,1999:1998},EURO:{2021:2020}};
window.__TMERFC=(st,code)=>{code=String(code||'');if(/^(CCL|ARBC)$/.test(code))return null;let L=window.__TMERF(st);if(code==='CAFC')L=L.filter(x=>x.y>=2004);if(!L.length)return null;
 const grp=f=>{const M=new Map();L.slice().sort((a,b)=>b.y-a.y).forEach(x=>{const k=f(x);if(!k)return;let g=M.get(k);if(!g)M.set(k,g={x,v:0,T:new Set()});g.v++;g.T.add(x.n);if(!g.im&&x.img)g.im=x.img});return[...M.values()].sort((a,b)=>b.v-a.v||b.x.y-a.x.y)};
 const row=(n,k,g,sub)=>({name:n,href:'',kind:k,img:k==='team'?g.im||'':'',imgC:k==='team'?'c':'',nat:'',flag:'',nums:[],ed:'',v:g.v,sub}),lb=x=>(ERLB[code]||{})[x.y]||x.s;
 return{team:grp(x=>x.id||x.n).map(g=>row(g.x.n,'team',g,'آخر لقب '+lb(g.x))),co:L.filter(x=>x.c).length>=L.length*.9?grp(x=>x.c).map(g=>row(g.x.c,'co',g,[...g.T])):[]}};

/* ---------- مين تأهل ---------- */
const kt=t=>String(t&&(t.id||t.name)||'');const RD=/replay|decider|إعادة|فاصلة/i;const rn=m=>String(m&&(m.roundLeg||m.round)||''),rb=m=>String(m&&m.round||'').replace(/\s*[-–,(]*\s*\b(1st|2nd|first|second)\s+leg\b\)?/i,'').trim();
const ftm=m=>m&&m.score&&!m.score.ftU?P2(m.score.ft):null;
/* ms = كل مباريات نفس الفريقين بنفس الدور. o.rep = الدور من مباراة وحدة (فالثانية إعادة). o.nx(id) = الفريق لعب الدور اللي بعده؟ */
window.__TMTIE=(ms,o)=>{o=o||{};ms=AR(ms).filter(m=>m&&m.home&&m.away).slice().sort((a,b)=>String(a.date||'').localeCompare(String(b.date||''))||(RD.test(rn(a))?1:0)-(RD.test(rn(b))?1:0));if(!ms.length)return null;
 const A=ms[0].home,B=ms[0].away,ka=kt(A),at=(m,x)=>x&&kt(m.home)!==ka?fl(x):x;const R=ms.map(m=>at(m,ftm(m))),n=ms.length,z=ms[n-1],zp=at(z,P2(z.score&&z.score.pen)),d0=R[0]&&R[0][0]===R[0][1];
 const D=ms.filter(m=>RD.test(rn(m))).length;let k='';if(n>1){if(D)k=n-D>1?'f':'r';else if(n===2)k=d0&&(o.rep||kt(ms[1].home)===ka)?'r':'a';else k=d0?'r':'f'}
 const tot=R.every(Boolean)?R.reduce((s,x)=>[s[0]+x[0],s[1]+x[1]],[0,0]):null,l=R[n-1];let w=0,h='';
 const go=(x,t)=>{if(!w&&x&&x[0]!==x[1]){w=x[0]>x[1]?1:2;h=t}};
 if(k==='a'){go(tot,'sum');if(!w&&tot)go(zp,'pen')}else{go(l,k==='r'||k==='f'?'last':'one');if(!w&&l)go(zp,'pen');if(!w&&k==='f')go(tot,'sum')}
 if(!w&&(zp||(z.score&&z.score.pw))){go(zp,'pen');if(!w&&z.score.pw){w=(z.score.pw==='h')===(kt(z.home)===ka)?1:2;h='pen'}}
 if(!w&&k==='a'&&n===2&&tot&&!zp&&!(z.score&&z.score.penT)){const aw=[0,0];ms.forEach((m,i)=>{if(kt(m.home)===ka)aw[1]+=R[i][1];else aw[0]+=R[i][0]});go(aw,'away')}
 if(o.nx){const a=!!o.nx(ka),b=!!o.nx(kt(B));if(a!==b){const v=a?1:2;if(v!==w){w=v;h='next'}}}
 return{k,A,B,w,W:w===1?A:w===2?B:null,L:w===1?B:w===2?A:null,h,R,tot,l,pen:h==='pen'&&zp&&sg(zp)===(w===1?1:-1)?zp:null,ms,last:z}};

/* ---------- ٢) ركلات الترجيح بمباريات البطولة ---------- */
let OVT=null;const OVX=()=>{if(OVT)return OVT;OVT={};tbl().forEach((e,i)=>{if('arf'.indexOf(e.k)>=0)legsOf(e.r).forEach(l=>{if(l.id&&l.p)OVT[l.id]=l.h==='B'?{p:fl(l.p),f:fl(l.f)}:{p:l.p,f:l.f}});else if(e.k==='x'){const p=(e.r.match(/p=(\d+-\d+)/)||[])[1],f=(e.r.match(/ft=(\d+-\d+)/)||[])[1];if(p&&f)OVT[i]={p:two(p),f:two(f)}}});
 String(window.__TMSHT||'').split('|').forEach(x=>{const [i,p,f]=x.split(':');if(i)OVT[i]={p:two(p),f:f?two(f):null}});return OVT};
const PT=/(\d+)\s*:\s*(\d+)\s*(?:on\s+)?pens?\b/i,NOL=/third|3rd|5th|7th|place|bronze/i;
window.__TMSHF=d=>{const ms=AR(d&&d.matches).filter(m=>m&&m.home&&m.away);const S=ms.filter(m=>m.score&&PT.test(String(m.score.text||'')));if(!S.length)return 0;let n=0;
 const by=new Map(),tie=new Map();ms.forEach(m=>{const a=kt(m.home),b=kt(m.away),t={d:String(m.date||''),r:rn(m)};[a,b].forEach(k=>{if(!by.has(k))by.set(k,[]);by.get(k).push(t)});const k=rb(m)+'|'+[a,b].sort().join('|');if(!tie.has(k))tie.set(k,[]);tie.get(k).push(m)});
 S.forEach(m=>{const s=m.score,x=String(s.text).match(PT),T=[+x[1],+x[2]],a=kt(m.home),b=kt(m.away),dt=String(m.date||''),raw=P2(s.ft),was=JSON.stringify([s.ft,s.pen,s.ftU]);
  const v=OVX()[String(m.id)];
  const L=(tie.get(rb(m)+'|'+[a,b].sort().join('|'))||[]).filter(z=>z!==m&&String(z.date||'')<=dt);const f1=L.length===1?P2(L[0].score&&L[0].score.ft):null,ag=f1?(kt(L[0].home)===a?f1:fl(f1)):null,df=ag?ag[0]-ag[1]:0;
  const lat=k=>dt?by.get(k).some(z=>z.d>dt&&!NOL.test(z.r)):false,la=lat(a),lb=lat(b),w=la&&!lb?1:lb&&!la?-1:0;
  const ok=f=>f&&f[0]-f[1]===-df,g=goals(m);const sh=AR(m.shootout);let K=null;if(sh.length>=4){K=[0,0];sh.forEach(z=>{if(z&&z.ok)K[z.side==='a'?1:0]++});if(!okPen(K))K=null}
  /* «2:1 on pens» والأهداف نفسها 2–1: هاي نتيجة عادية، ما في ترجيح (إلا إذا تعادلوا وواحد كمّل، وهدف برّا ما بيفسّرها) */
  if(!v&&!K&&g&&same(g,T)){const aw=ag&&ok(g)?Math.sign(ag[0]-g[1]):0;if(!ok(g)||!w||aw===w){s.ft=g;s.pen=null;delete s.ftU;delete s.penT;delete s.pw;if(JSON.stringify([s.ft,s.pen,s.ftU])!==was)n++;return}}
  let F=null;if(g&&ok(g))F=g;else if(raw&&!same(raw,T)&&ok(raw)&&(!(raw[0]===0&&raw[1]===0)||!g))F=raw;else if(K&&ok(sub(T,K)))F=sub(T,K);else if(!g&&T[0]===T[1]&&T[0]<3&&ok(T))F=T;
  if(v){if(v.f)F=v.f.slice();else if(!F&&ok(sub(T,v.p)))F=sub(T,v.p)}
  let p=v?v.p.slice():null;const tr=q=>{if(!p&&okPen(q)&&(!w||sg(q)===w))p=q};if(!p&&K&&(!w||sg(K)===w))p=K;
  if(F){tr(sub(T,F));tr(T);if(ag)tr(sub(T,[F[0]+ag[0],F[1]+ag[1]]));if(!p&&F[0]===0&&F[1]===0&&!g)F=null}
  if(F){s.ft=F;delete s.ftU}else s.ftU=1;
  if(p){s.pen=p;delete s.penT;delete s.pw}else{s.pen=null;s.penT=T;if(w)s.pw=w>0?'h':'a';else delete s.pw}
  if(JSON.stringify([s.ft,s.pen,s.ftU])!==was)n++});return n};
function goals(m){const G=AR(m.goals).filter(g=>g&&g.side);if(!G.length)return null;const r=[0,0];G.forEach(g=>{r[/^a/.test(String(g.side))?1:0]++});return r}
})();
