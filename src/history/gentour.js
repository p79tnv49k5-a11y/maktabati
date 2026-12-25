// ===== 🗺 أدوار خروج المغلوب وقصة البطل (gentour.js، 25/12) — build_hist بيقسم الملف عند «@BODY» و«@END»:
/* أول قسم: دوال قبل genTour. ثاني قسم: مكان حلقة الأدوار القديمة. ثالث قسم: الهدافين وقصة النسخة.
   اللي كان غلط: كل مباراة ثانية كانت تنحسب «إياب» وينجمعوا (حتى لو إعادة أو فاصلة)، والنهائي المحفوظ بأداة النهائيات كان
   ينعرف بالسنة «أو اللي بعدها» فتختلط نسختين، والبطل كان يطلع من الذهاب لحاله. مين تأهل صار من __TMTIE (finfix.js). */
/* اسم المباراة بالمواجهة */
const RPN=['','الأولى','الثانية','الثالثة','الرابعة','الخامسة','السادسة'];
function lgTag(k,n,i){if(n<2)return'';if(k==='a')return i?' (الإياب)':' (الذهاب)';if(k==='f')return i===0?' (الذهاب)':i===1?' (الإياب)':n===3?' (المباراة الفاصلة)':' (الفاصلة '+(RPN[i-1]||i-1)+')';if(n===2)return i?' (الإعادة)':' (أول مباراة)';return i?' (الإعادة '+(RPN[i]||i)+')':' (أول مباراة)'}
function fnTag(k,n,i){return n<2?'نهائي':(window.__TMFTG(k,n)[i]||'نهائي')}
const fnV=t=>/^(ذهاب|إياب|نهائي)/.test(t)?'انلعب':'انلعبت';
/* نتيجة المواجهة من ناحية اللي تأهل: t للجواب، s مختصرة */
function tieTx(TI){const k=TI.k,n=TI.ms.length,V=x=>x&&(TI.w===2?[x[1],x[0]]:x),f=x=>SCO(x[0],x[1]),A=nm(TI.A.name),B=nm(TI.B.name);
  if(!TI.w)return{t:k==='a'&&TI.tot?'مجموع المباراتين '+A+' '+f(TI.tot)+' '+B:'',s:''};
  const W=nm(TI.W.name),R=TI.R.map(V),l=V(TI.l),tot=V(TI.tot),p=V(TI.pen),pt=TI.h==='pen'?(p?'ترجيح '+f(p):'بالترجيح'):'',pp=pt?' ('+pt+')':'',ps=pt?'، '+pt:'';
  if(TI.h==='next'){const x=k==='a'?TI.tot:TI.l;return{t:x?(k==='a'?'مجموع المباراتين ':'بالملعب ')+A+' '+f(x)+' '+B+'، واللي كمّل '+W:'اللي كمّل '+W,s:''}}
  const un={t:pt?'انحسمت بركلات الترجيح'+(p?' '+f(p):'')+' لـ'+W:'',s:pt};
  if(k==='a')return tot?{t:'مجموع المباراتين '+f(tot)+' لـ'+W+(TI.h==='away'?' (بهدف برّا الأرض)':pp),s:'مجموع '+f(tot)+(TI.h==='away'?'، بهدف برّا الأرض':ps)}:un;
  if(k==='f'&&TI.h==='sum')return{t:'مجموع المباريات '+f(tot)+' لـ'+W,s:'مجموع '+f(tot)};if(!l)return un;
  if(k==='f')return{t:'المباراة الفاصلة '+f(l)+' لـ'+W+pp+(R[0]&&R[1]?' (الذهاب '+f(R[0])+'، الإياب '+f(R[1])+')':''),s:'بالفاصلة '+f(l)+ps};
  if(k==='r'){const pre=R.slice(0,-1).filter(Boolean);return{t:'مباراة الإعادة '+f(l)+' لـ'+W+pp+(pre.length?' ('+(pre.length>1?'قبلها ':'أول مباراة ')+pre.map(f).join('، ')+')':''),s:'بالإعادة '+f(l)+ps}}
  return{t:'النتيجة '+f(l)+' لـ'+W+pp,s:f(l)+ps}}
/*@BODY@*/
  const F9=ko.filter(m=>rnd2(m.round).o===9).sort((a,b)=>String(a.date||'').localeCompare(String(b.date||'')));
  /* النهائي محفوظ بأداة النهائيات؟ برقم المباراة أول، وإذا ما انعرف بسنة النسخة */
  const inF=m=>finKeys.has('#'+m.id),anyF=F9.some(inF),Yf=F9.length?window.__TMFINY({season:T(meta.seasonLabel||meta.season||''),date:F9[F9.length-1].date},C):0;
  const isFinBoth=anyF||(!!Yf&&finKeys.has(T(C)+'|'+Yf)),finQ=m=>anyF?inF(m):isFinBoth,SF=anyF?String(Yf||S):S;
  const isDom=!INTL.test(C)&&!INTL.test(T(meta.name))&&!ms.some(m=>rnd2(m.round).grp);
  // أدوار خروج المغلوب: كل مباريات نفس الفريقين بنفس الدور (ذهاب وإياب، أو إعادة، أو فاصلة)
  const tk=t=>String(t.id||t.name),rwn=m=>T(m.round).replace(/\s*[-–,(]*\s*\b(1st|2nd|first|second)\s+leg\b\)?/i,'').replace(/\s*(replay|deciders?)\s*$/i,'').trim();
  const ties=new Map();ko.forEach(m=>{const r=rnd2(m.round);const k=r.a+'|'+[m.home.id||m.home.name,m.away.id||m.away.name].sort().join('-');if(!ties.has(k))ties.set(k,{r,ms:[]});ties.get(k).ms.push(m)});
  const LT=[...ties.values()],RC={},LS={};LT.forEach(t=>{const x=rwn(t.ms[0]);(RC[x]=RC[x]||[0,0])[t.ms.length>1?1:0]++});
  /* مين لعب الدور اللي بعده (للمواجهات اللي أرقامها ما بتحسم أو بتخالف) */
  const later=o=>{if(!(o in LS)){const s=new Set();LT.forEach(t=>{if(t.r.o>o&&t.r.o!==5)t.ms.forEach(m=>{s.add(tk(m.home));s.add(tk(m.away))})});LS[o]=s.size?s:null}return LS[o]};
  const path={};let champ=null,runner=null;const oneFin=LT.filter(t=>t.r.o===9).length===1;
  for(const [k,t] of ties){const x9=RC[rwn(t.ms[0])]||[0,0],lt=t.r.o>=3&&t.r.o<=8&&t.r.o!==5?later(t.r.o):null;
    const TI=window.__TMTIE(t.ms,{rep:x9[0]>x9[1],nx:lt?id=>lt.has(id):null});if(!TI)continue;t.ms=TI.ms;const a=TI.A,b=TI.B,an=a.name,bn=b.name,n=t.ms.length,win=TI.W,los=TI.L,X=tieTx(TI);
    const R=t.r.a,Rc=t.r.c||t.r.a,fin9=t.r.o===9;RR=t.r.o;BG=t.ms.some(m=>bigM(m,t.r.o));
    if(win){(path[win.name]=path[win.name]||[]).push({o:t.r.o,r:R,vs:los.name,res:X.s});if(fin9&&oneFin){champ=win;runner=los}}
    if(t.r.o>=7&&!(fin9&&isFinBoth)){
      add({k:'b',c:R,v:t.r.o>=8?1:2,q:'مين واجه '+nm(an)+' بـ'+Rc+' '+C+' '+S+'؟',a:nm(bn),x:(win?(fin9?'البطل: ':'المتأهل: ')+nm(win.name):'')+(win&&X.t?' — ':'')+X.t});
      if(t.r.o===8&&win&&!isBig(los.name))add({k:'b',c:R,v:2,q:'مين أقصى '+nm(los.name)+' من '+Rc+' '+C+' '+S+'؟',a:nm(win.name),x:X.t});}
    if(win&&!fin9&&t.r.o!==5&&isBig(los.name)){const up=!isBig(win.name);BG=BG||up;add({k:'b',c:'مين أخرج الكبار',v:1,q:(up?'😱 ':'')+'مين أخرج '+nm(los.name)+' من '+C+' '+S+'؟',a:nm(win.name),x:'بـ'+R+(X.t?' — '+X.t:'')})}
    const keep=!isDom||t.r.o>=8||t.ms.some(m=>isBig(m.home.name)||isBig(m.away.name));
    t.ms.forEach((m,li)=>{const G=(m.goals||[]).filter(g=>g&&g.p),fq=fin9&&finQ(m);const tag=fin9?fnTag(TI.k,n,li)+' '+C+' '+SF:Rc+' '+C+' '+S+lgTag(TI.k,n,li);BG=bigM(m,t.r.o)||(isDom&&win&&isBig(los.name)&&!isBig(win.name));if(!keep)return;
      {const rq=redQ(m,tag);if(rq&&t.r.o>=6)add(rq)}
      if(!fin9&&t.r.o>=6&&m.stadium&&m.stadium.name)add({k:'b',c:'الملاعب',v:t.r.o>=8?2:3,q:'وين انلعبت مباراة '+nm(m.home.name)+' و'+nm(m.away.name)+' — '+tag+'؟',a:nm(m.stadium.name)});
      if(t.r.o>=6&&!fq&&G.length){add({k:'b',c:R,v:2,q:'مين سجّل بمباراة '+nm(m.home.name)+' و'+nm(m.away.name)+' — '+tag+'؟',a:G.map(g=>nm(g.p.name)+(g.m?' (د '+g.m+')':'')+(g.pen?' (جزاء)':'')+(g.og?' (عكسي)':'')).join('، '),sg:sgOf(m),x:sc(m)?'النتيجة: '+nm(m.home.name)+' '+SCO(sc(m)[0],sc(m)[1])+' '+nm(m.away.name):''});
        G.filter(g=>g.a&&g.a.name&&!g.og).forEach(g=>add({k:'b',c:R,v:3,q:'مين صنع هدف '+nm(g.p.name)+(g.m?' (د '+g.m+')':'')+' بمباراة '+nm(m.home.name)+' و'+nm(m.away.name)+' — '+tag+'؟',a:nm(g.a.name)}))}
      const sh=Array.isArray(m.shootout)?m.shootout:[];if(t.r.o>=7&&sh.length&&!fq){['h','a'].forEach(sd=>{const mis=sh.filter(x=>x.side===sd&&!x.ok&&x.p&&x.p.name);const tm=sd==='h'?m.home.name:m.away.name;if(mis.length)add({k:'b',c:'ركلات الترجيح',v:3,q:'مين أول لاعب ضيّع ركلة ترجيح لـ'+nm(tm)+' — '+tag+'؟',a:nm(mis[0].p.name),x:mis.length>1?'وضيّع كمان: '+mis.slice(1).map(x=>nm(x.p.name)).join('، '):''})});const dec=sh.filter(x=>x.ok&&x.p).pop();if(dec&&win)add({k:'b',c:'ركلات الترجيح',v:3,q:'مين سجّل آخر ركلة ترجيح بمباراة '+nm(m.home.name)+' و'+nm(m.away.name)+' — '+tag+'؟',a:nm(dec.p.name)})}
      const lu=m.lineups;if(t.r.o>=6&&lu&&!fq)['home','away'].forEach(sd=>{const L=lu[sd];if(!L||!Array.isArray(L.starters)||L.starters.length<11)return;const tm=m[sd].name,op=m[sd==='home'?'away':'home'].name;
        add({k:'l',c:'تشكيلة '+R,v:3,q:'اذكر التشكيلة الأساسية لـ'+nm(tm)+' ضد '+nm(op)+' — '+tag,L:L.starters.map(p=>nm(p.name)+(p.num?' ('+p.num+')':'')),x:(L.formation?'الخطة '+L.formation:'')+(coachN(L.coach)?' · المدرب '+nm(coachN(L.coach)):'')});
        if(coachN(L.coach))add({k:'b',c:'المدربين',v:2,q:'مين درّب '+nm(tm)+' بـ'+tag+'؟',a:nm(coachN(L.coach))});
        const cap=L.starters.find(p=>p&&p.cap);if(cap&&t.r.o>=8)add({k:'b',c:'الكباتن',v:2,q:'مين كان كابتن '+nm(tm)+' بـ'+tag+'؟',a:nm(cap.name)})});
      if(fin9&&!fq&&m.stadium&&m.stadium.name)add({k:'b',c:'الملاعب',v:2,q:'وين '+fnV(tag)+' '+tag+'؟',a:nm(m.stadium.name)});
    });
  }
  if(champ&&!isFinBoth){const pf=(path[champ.name]||[]).find(p=>p.o===9);RR=9;BG=1;add({k:'b',c:'الأبطال',v:1,q:'مين فاز بـ'+C+' '+S+'؟',a:nm(champ.name),x:'على '+nm(runner.name)+(pf&&pf.res?' — '+pf.res:'')})}
  const AK=askKs(meta,ms,S);if(champ||LC)AK.forEach(k=>edAskd(k,'w',LC||champ.name));
/*@END@*/
  // الهدافين
  try{kingQ(q=>{if(!cur&&/^مين هدّ?اف /.test(q.q))AK.forEach(k=>edAskd(k,'k',q.a));add(q)},data,ms,C,S,ci.key,cur)}catch(e){}
  // قصة النسخة: طريق البطل
  if(champ&&path[champ.name]){const P=path[champ.name].sort((a,b)=>a.o-b.o),br=p=>p.res?' ('+p.res+')':'';const victims=P.filter(p=>p.o!==5).map(p=>nm(p.vs));const Pn=nm(champ.name)+' مشى طريقه للقب '+C+' '+S+' هيك: '+P.map(p=>(p.o===9?'وبالنهائي غلب ':'أقصى ')+nm(p.vs)+(p.o===9?'':' بـ'+p.r)+br(p)).join('، ')+'.';
    const ft=LT.find(t=>t.r.o===9),fm=ft&&ft.ms[ft.ms.length-1];let Pf='',Lf=[];if(fm){const FT=window.__TMTIE(ft.ms),fl=ft.ms.length,LN=fl<2?'النهائي':FT.k==='a'?'إياب النهائي':FT.k==='f'?'المباراة الفاصلة بالنهائي':'إعادة النهائي';
      const side=sd=>fm.lineups&&fm.lineups[sd]?coachN(fm.lineups[sd].coach):'';const ch=tk(fm.home)===tk(champ)?'home':'away',ru=ch==='home'?'away':'home';const cc=side(ch),rc2=side(ru);const G=(fm.goals||[]).filter(g=>g&&g.p),dt=fm.date?arDate(fm.date):'';
      if(fm.stadium&&fm.stadium.name){Pf+=' '+LN+' '+(/^(النهائي|إياب)/.test(LN)?'انلعب':'انلعبت')+' على ملعب '+nm(fm.stadium.name)+(dt?' يوم '+dt:'')+'.';Lf.push('📍 ملعب '+LN+': '+nm(fm.stadium.name)+(dt?' — '+dt:''))}
      if(cc){Pf+=' مدرب البطل '+nm(cc)+(rc2?'، ومدرب الوصيف '+nm(rc2):'')+'.';Lf.push('👔 مدرب البطل: '+nm(cc))}else if(rc2)Pf+=' مدرب الوصيف '+nm(rc2)+'.';if(rc2)Lf.push('👔 مدرب الوصيف: '+nm(rc2));
      if(G.length){Pf+=' أهداف '+LN+': '+G.map(g=>nm(g.p.name)+(g.m?' بالدقيقة '+g.m:'')+(g.og?' (بالغلط بمرماه)':g.a&&g.a.name?' بصناعة '+nm(g.a.name):'')).join('، ')+'.';G.forEach(g=>Lf.push('⚽ '+(g.m?'د '+g.m+': ':'')+nm(g.p.name)+(g.og?' (بالغلط بمرماه)':g.a&&g.a.name?'  🅰️ '+nm(g.a.name):'')))}
      reds(fm).forEach(c=>{Lf.push('🟥 '+(c.m?'د '+c.m+': ':'')+nm(c.p.name)+' ('+nm(c.side==='a'?fm.away.name:fm.home.name)+')'+(c.type==='2Y'?' — إنذارين':''));Pf+=' وانطرد '+nm(c.p.name)+(c.m?' بالدقيقة '+c.m:'')+'.'})}
    B.add(dk,C,GRP,{k:'s',y:S,g:'T|'+ci.key+'|'+S,c:'قصة البطل',q:'🏆 '+C+' '+S+': طريق '+nm(champ.name)+' للقب',t:S,P:Pn+Pf,L:P.map(p=>p.r+': فاز على '+nm(p.vs)+(p.res?' '+p.res:'')).concat(['🥈 الوصيف: '+nm(runner.name)],Lf,victims.length>1?['— خطّاف للذاكرة —','🔗 البطل أقصى بالترتيب: '+victims.join(' ← ')]:[])})}
