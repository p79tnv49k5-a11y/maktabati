// 🎯 كتابة اسم انصلحت بعد ما المستخدم جاوب السؤال (unify.txt): تقدّمه، ودفتر الأغلاط، و«ما بدي إياه» بينتقلوا للسؤال بكتابته الجديدة. وكمان: سؤال «مين مدرب X بطل…» مرة وحدة لكل مدرب مع نفس النادي
const {chromium,devices}=require('playwright');const OUT=process.env.OUT||'/home/user/work/out.js';
(async()=>{const b=await chromium.launch();let bad=0;
await Promise.all(['iPhone 13','iPad Mini'].map(async dev=>{const out=[];const log=(...a)=>out.push(a.join(' '));const ok=(n,c,x)=>{if(!c)bad++;log((c?'  ✓ ':'  ✗✗ ')+n+(x!=null?' → '+(typeof x==='string'?x:JSON.stringify(x)):''))};
 const ctx=await b.newContext({...devices[dev]});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.route('https://www.transfermarkt.com/**',r=>r.fulfill({contentType:'text/html; charset=utf-8',body:'<html><head><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"></head><body><p>x</p></body></html>'}));
 await p.goto('https://www.transfermarkt.com/');
 const put=o=>p.evaluate(async o=>{const d=await new Promise(r=>{const q=indexedDB.open('tm-30',2);q.onupgradeneeded=()=>{['bank','kv','img'].forEach(n=>{if(!q.result.objectStoreNames.contains(n))q.result.createObjectStore(n)})};q.onsuccess=()=>r(q.result)});const t=d.transaction('kv','readwrite');for(const k in o)t.objectStore('kv').put(o[k],k);await new Promise(z=>t.oncomplete=z);d.close()},o);
 const kv=k=>p.evaluate(async k=>{const d=await new Promise(r=>{const q=indexedDB.open('tm-30');q.onsuccess=()=>r(q.result)});const v=await new Promise(r=>{const q=d.transaction('kv').objectStore('kv').get(k);q.onsuccess=()=>r(q.result)});d.close();return v},k);
 const boot=async()=>{await p.addScriptTag({path:OUT});await p.waitForTimeout(900)};
 await put({learn:{u:{},days:{}}});await boot();
 // أسئلة فيها اسم توحّد: بنحسب رقمها لو كانت لسا بالكتابة القديمة
 const S=await p.evaluate(()=>{const nz=t=>String(t||'').toLowerCase().normalize('NFD').replace(/[\u064B-\u065F\u0670\u0300-\u036f\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/[^a-z0-9\u0600-\u06FF]+/g,' ').trim();const hsh=t=>{let h=0;const s=nz(t);for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return (h>>>0).toString(36)};
  const X=window.__TMCOACHX,IT=X.items(),U=window.__TMUNI,o=[];const seen={};
  for(const it of IT.values()){const pre=it.id.slice(0,it.id.lastIndexOf(':')+1);if(!/^[bhse]:/.test(pre))continue;const t=pre==='s:'?it.a:it.q;const P=U.filter(u=>t.includes(u[1]));if(P.length!==1)continue;const k=it.id[0];if((seen[k]||0)>=2)continue;const old=t.split(P[0][1]).join(P[0][0]);if(hsh(old)===it.id.slice(pre.length))continue;seen[k]=(seen[k]||0)+1;o.push({id:it.id,was:pre+hsh(old),q:it.q||'',oq:pre==='s:'?'':old,a:it.a,pair:P[0]})}
  // تكرار المدربين
  const G={};for(const it of IT.values()){const m=/^مين مدرب (.+?) بطلة?( |$)/.exec(it.q||'');if(it.id[0]==='e'&&m){const k=m[1]+'|'+it.a.split(/[(—،]/)[0].trim();(G[k]=G[k]||[]).push(it.lv)}}
  return {o,rep:Object.entries(G).filter(([k,v])=>v.length>1&&v.some(l=>l>1)),nG:Object.keys(G).length,mu:Object.keys(G).filter(k=>/يونايتد.*فيرغسون/.test(k)),n:IT.size,l1:[...IT.values()].filter(i=>i.lv===1).length}});
 ok('سؤال المدرب مرة وحدة لكل مدرب ونادي',!S.rep.length&&S.nG>100,{مجموعات:S.nG,زيادة:S.rep.slice(0,3),يونايتد:S.mu});ok('العدد',S.n>3000&&S.l1>1600,[S.n,S.l1]);
 ok('لقينا أسئلة فيها أسماء توحّدت',S.o.length>=4,S.o.map(x=>x.pair.join('←')));
 const now=Date.now(),D=864e5;const [A,B,C]=S.o.filter(x=>x.id[0]!=='s');const st={};S.o.forEach((x,i)=>{st[x.was]={b:2+i%3,d:now+(3+i)*D,n:2,w:1,ms:3000,at:now-D}});st['b:zzz']={b:1,d:now,n:1,w:0,at:now-D};
 const hq=B.oq;await put({coach:st,missBook:{['co:'+A.was]:{q:A.oq,a:A.a,src:'🎯 التدريب اليومي',n:2,box:1,done:0,due:now+D,at:now-D}}});
 // «ما بدي إياه» بالكتابة القديمة (بصمة السؤال)
 await put({qHide:{[B.was.slice(B.was.lastIndexOf(':')+1)]:{at:now-D,q:hq}}});
 await p.reload();await boot();await p.evaluate(()=>window.__TMNOTES.reload());
 const R=await p.evaluate(async()=>{await window.__TMCOACHX.load();return window.__TMCOACHX.state()});await p.waitForTimeout(400);
 const cs=await kv('coach'),mb=await kv('missBook');
 ok('التقدّم انتقل لكل الأسئلة',S.o.every((x,i)=>cs[x.id]&&cs[x.id].b===2+i%3&&cs[x.id].d===st[x.was].d&&cs[x.was].mv===1),S.o.map(x=>[!!cs[x.id],!!(cs[x.was]&&cs[x.was].mv)]));
 ok('سؤال انحذف: تقدّمه ما انلمس',cs['b:zzz']&&cs['b:zzz'].b===1&&!cs['b:zzz'].mv);
 ok('الدفتر: نفس الموعد عالرقم الجديد',mb['co:'+A.id]&&mb['co:'+A.id].due===now+D&&mb['co:'+A.id].q===A.q&&mb['co:'+A.was].mv===1,mb['co:'+A.id]);
 const L=await p.evaluate(async()=>(await window.__TMMISS.list()).map(x=>x.key));ok('القديم ما بيبين بالدفتر',L.length===1&&L[0]==='co:'+A.id,L);
 ok('«ما بدي إياه» لسا شغّال',await p.evaluate(q=>window.__TMQHID(q),B.q),[hq,B.q]);
 // مرة ثانية: ما بيتغيّر إشي
 const j=JSON.stringify(cs);await p.evaluate(async()=>{await window.__TMCOACHX.load()});await p.waitForTimeout(200);ok('إعادة الفتح ما بتغيّر إشي',JSON.stringify(await kv('coach'))===j);
 const sm=await p.evaluate(()=>window.__TMCOACHST());ok('الملخّص ما بيعدّ القديم',Object.values(sm.sg).reduce((s,v)=>s+v[0],0)===S.o.length+1,sm.sg);
 console.log('== '+dev+'\n'+out.join('\n')+'\nERR',errs);if(errs.length)bad++;await ctx.close()}));
await b.close();console.log(bad?'✗✗ '+bad:'ALL OK');process.exit(bad?1:0)})();
