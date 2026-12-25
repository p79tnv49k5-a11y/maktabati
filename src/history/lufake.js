/* 🧯 تصليح بيانات المباريات وقت القراية — بدون ما نمسّ المحفوظ عند المستخدم (اللي بينخفى بيضل باسم lineupsX).
   ١) لما ترانسفيرماركت ما عنده تشكيلة لمباراة قديمة، صفحة المباراة بتعرض قوائم لاعبين إلهم علاقة بالفريقين من كل العصور
      (غريزمان بمباراة سنة 1925)، والقارئ القديم كان يحفظهم «تشكيلة» و«مدرب».
      العلامة: ولا رقم قميص، ولا مكان بالملعب، ولا هدف أو كرت أو تبديل، والمراكز مكتوبة بالتفصيل (Left Winger).
      التشكيلة الحقيقية بدون أرقام مراكزها عامة (Goalkeeper / Defender / Midfielder / Forward) أو فاضية.
   ٢) لما الصفحة فيها تشكيلة كاملة لفريق واحد بس، القارئ كان يقسم القائمة بالنص عالفريقين (احتياط رين صاروا لاعبين كان).
      الصفحة دايمًا: قائمة صاحب الأرض كاملة وبعدها قائمة الضيف. والقائمة يا ملعب (xy) وبعده الاحتياط (برقم أو «-»)،
      يا أسماء بس (بدون رقم) أولها الحارس. فمن الشكل بينعرف وين بتبلّش قائمة الفريق الثاني.
      وصاحب القائمة الوحيدة بتحدده الأهداف والكروت والتبديلات؛ إذا ما في دليل، بتنخفى.
   ٣) «Assist: Handball by X» هو لاعب الخصم اللي لمس الكرة بإيده، و«Penalty: Fouled player» هو اللي انعمل عليه الفاول.
      ولا واحد منهم صانع هدف (ترانسفيرماركت نفسه ما بيحسبها صناعة). بينتقلوا من a لـcause / won.
   __TMLUF(m)=تشكيلتها مش إلها؟ · __TMLUS(m)=بيرجّع كل لاعب لفريقه · __TMPEN(g)=الجزاء · __TMLUX(m)=الكل · __TMLUD(d)=لكل المباريات
   وبنفس المكان: ركلات الترجيح (__TMSHF بـfinfix.js) والجداول الغلط (__TMSTF بـstatfix.js) والأندية بنفس الاسم (__TMCIDD بـclubid.js) */
(function(){
const SP=/^(centre|left|right|central|attacking|defensive|second)\b/i;
const AR=x=>Array.isArray(x)?x:[];
const NO=p=>String(p.num==null?'':p.num).trim();
window.__TMLUF=m=>{const L=m&&m.lineups;if(!L||typeof L!=='object')return false;const n=k=>Array.isArray(m[k])?m[k].length:0;if(n('goals')||n('cards')||n('subs'))return false;let sp=false;
 for(const k of ['home','away']){const T=L[k];if(!T)continue;for(const A of [T.starters,T.subs]){if(!Array.isArray(A))continue;for(const p of A){if(!p)continue;if(p.xy||NO(p))return false;if(SP.test(String(p.pos||'')))sp=true}}}return sp};
/* ٣ */
window.__TMPEN=g=>{if(!g||!g.a||!g.a.name)return false;const t=String(g.text||''),i=t.search(/Assist:/i);if(i<0)return false;const r=t.slice(i);
 if(/^Assist:\s*Handball\b/i.test(r)){g.cause=g.a;g.causeT='hand';g.a=null;g.pen=true;return true}
 if(/Penalty:\s*Fouled player/i.test(r)&&!/\d+\.\s*(Tournament\s+)?Assist/i.test(r)){g.won=g.a;g.a=null;g.pen=true;return true}
 return false};
/* ٢ */
const side=s=>{s=String(s||'')[0];return s==='h'?'h':s==='a'?'a':''};
function votes(m){const V=new Map(),add=(p,s)=>{if(!p||p.id==null||!s)return;const i=String(p.id),v=V.get(i)||[0,0];v[s==='h'?0:1]++;V.set(i,v)};
 AR(m.goals).forEach(g=>{const s=side(g.side);if(!s)return;add(g.p,g.og?(s==='h'?'a':'h'):s);if(g.a&&!/Handball/i.test(String(g.text||'')))add(g.a,s);add(g.won,s);add(g.cause,s==='h'?'a':'h')});
 AR(m.cards).forEach(c=>add(c&&c.p,side(c&&c.side)));AR(m.subs).forEach(x=>{if(!x)return;add(x.in,side(x.side));add(x.out,side(x.side))});return V}
window.__TMLUS=m=>{const L=m&&m.lineups;if(!L||!L.home||!L.away)return 0;const H=L.home,A=L.away;
 const h=AR(H.starters).concat(AR(H.subs)).filter(Boolean),a=AR(A.starters).concat(AR(A.subs)).filter(Boolean),all=h.concat(a),n=all.length;if(!n)return 0;
 const X=all.filter(p=>p.xy);if(X.length>11)return 0;                       /* ملعبين: كل فريق بمكانه */
 const inH=new Set(h),V=votes(m),v=p=>{const e=V.get(String(p.id));return !e||e[0]===e[1]?0:e[0]>e[1]?1:-1};
 const P=all.filter(p=>!p.xy&&!NO(p)),B=all.filter(p=>!p.xy&&NO(p));let T1=null,T2=null,one=null;       /* T1 = صاحب الأرض */
 if(X.length){const top=X.concat(B);
  if(!P.length)one=top;
  else{const xA=X.some(p=>!inH.has(p)),pH=P.some(p=>inH.has(p));let home=!xA;if(xA&&!pH)home=!X.some(p=>inH.has(p))?false:true;
   if(home){T1=top;T2=P}else{T1=P;T2=top}}}
 else{if(B.length)return 0;
  /* أسماء بس: بنجرّب كل مكان ممكن تبلّش منه قائمة الضيف (عند كل حارس، أو بعد 11)، والأقل تناقض بيفوز. التعادل للمحفوظ */
  const G=[];all.forEach((p,i)=>{if(/^goalkeeper/i.test(String(p.pos||'')))G.push(i)});const k0=h.length;
  const sc=k=>{let s=0;all.forEach((p,i)=>{const e=v(p);if(i<k?e<0:e>0)s+=3});if(k>11)s+=(k-11)*2;if(n-k>11)s+=(n-k-11)*2;const x=G.filter(g=>g<k).length,y=G.length-x;if(x>1)s+=(x-1)*2;if(y>1)s+=(y-1)*2;if(k>0&&k<n&&G.some(g=>g>0)&&G.indexOf(k)<0)s+=1;return s};
  const K=[k0,0,n,11].concat(G).filter((k,i,q)=>k>=0&&k<=n&&q.indexOf(k)===i);let b=k0,bs=sc(k0);K.forEach(k=>{const s=sc(k);if(s<bs){b=k;bs=s}});
  if(b===0||b===n)one=all;else{T1=all.slice(0,b);T2=all.slice(b);if(b!==k0&&G.indexOf(b)<0&&all.some((p,i)=>i<b?v(p)<0:v(p)>0))return -1}}
 const put=(S,t)=>{if(!S.length)return{formation:'',coach:'',starters:[],subs:[]};const xs=S.filter(p=>p.xy);const st=xs.length>=7?xs:S.slice(0,11);return Object.assign({},t,{starters:st,subs:S.filter(p=>st.indexOf(p)<0)})};
 if(one){let u=0,w=0;one.forEach(p=>{const e=V.get(String(p.id));if(e){u+=e[0];w+=e[1]}});
  if(u===w||Math.min(u,w)*3>Math.max(u,w))return -1;                          /* ما في دليل لمين القائمة */
  T1=u>w?one:[];T2=u>w?[]:one}
 let bad=0,ok=0;T1.forEach(p=>{const e=v(p);if(e<0)bad++;else if(e>0)ok++});T2.forEach(p=>{const e=v(p);if(e>0)bad++;else if(e<0)ok++});
 if(bad>1&&bad*4>ok)return -1;                                               /* الأحداث بتقول غير هيك: ما بنخمّن */
 const same=(S,o)=>S.length===o.length&&S.every(p=>o.indexOf(p)>=0);if(same(T1,h)&&same(T2,a))return 0;
 /* المدربين: الاثنين معروفين ومختلفين ← كل واحد لفريقه. نفس الاسم عالجهتين أو واحد بس ← لصاحب القائمة الوحيدة، وإذا في قائمتين ما بنعرف لمين فبينترك فاضي */
 const hc=H.coach||'',ac=A.coach||'',two=hc&&ac&&hc!==ac,c1=hc||ac,f=H.formation||A.formation||'';const F=S=>S.some(p=>p.xy)?f:'';
 const cH=two?hc:T2.length?'':c1,cA=two?ac:T1.length?'':c1;
 L.home=Object.assign(put(T1,H),{formation:F(T1),coach:cH});L.away=Object.assign(put(T2,A),{formation:F(T2),coach:cA});delete L.unsure;return 1};
window.__TMLUX=m=>{let r=false;try{AR(m&&m.goals).forEach(g=>{if(window.__TMPEN(g))r=true})}catch(e){}
 try{const f=window.__TMLUF(m),k=f?-1:window.__TMLUS(m);if(k<0){m.lineupsX=m.lineups;if(!f)m.luWho=1;delete m.lineups;return true}if(k>0)r=true}catch(e){}return r};
window.__TMLUD=d=>{let n=0;try{(d&&d.matches||[]).forEach(m=>{if(window.__TMLUX(m))n++})}catch(e){}try{window.__TMSHF&&window.__TMSHF(d)}catch(e){}try{window.__TMSTF&&window.__TMSTF(d)}catch(e){}try{window.__TMCIDD&&window.__TMCIDD(d)}catch(e){}return n};
})();
