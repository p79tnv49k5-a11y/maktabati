// 🎯 التدريب اليومي: جولة كاملة، الحساب (المواعيد)، رجّع، ما بدي إياه، الريفريش بنص الجولة، القائمة، القصة، دفتر الأغلاط، هالموسم، ✏️ جوّا الكرت، 🎧 بدون إيدين
const {chromium,devices}=require('playwright');const OUT=process.env.OUT||'/home/user/work/out.js',SP=process.env.SP||'/tmp/';
(async()=>{const b=await chromium.launch();let bad=0;
await Promise.all(['iPhone 13','iPad Mini'].map(async dev=>{const out=[];const log=(...a)=>out.push(a.join(' '));const ok=(n,c,x)=>{if(!c)bad++;log((c?'  ✓ ':'  ✗✗ ')+n+(x!=null?' → '+(typeof x==='string'?x:JSON.stringify(x)):''))};
 const ctx=await b.newContext({...devices[dev]});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(()=>{window.__SAID=[];class U{constructor(t){this.text=t}}window.SpeechSynthesisUtterance=U;let q=[];const SS={speaking:false,paused:false,speak(u){q.push(u);window.__SAID.push([Date.now(),u.text]);const go=()=>{if(!q.includes(u))return;u.onstart&&u.onstart();setTimeout(()=>{if(!q.includes(u))return;q=q.filter(x=>x!==u);u.onend&&u.onend()},15)};setTimeout(go,5)},cancel(){q=[]},pause(){},resume(){},getVoices(){return [{name:'Majed',lang:'ar-SA',voiceURI:'m',localService:true}]},addEventListener(){}};Object.defineProperty(window,'speechSynthesis',{value:SS,configurable:true})});
 await p.route('https://www.transfermarkt.com/**',r=>r.fulfill({contentType:'text/html; charset=utf-8',body:'<html><head><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"></head><body><p>x</p></body></html>'}));
 await p.goto('https://www.transfermarkt.com/');
 await p.evaluate(async()=>{const now=Date.now(),D=864e5;const S={};['GB1','ES1','IT1','L1','FR1'].forEach((k,j)=>{S[k]={at:now-D,sid:'2026',nm:k,g:[{id:'418560',n:'Erling Haaland',v:19,c:'Manchester City'}],a:[],k:[],ta:[{r:1,c:j?'FC Test '+j:'Arsenal FC',id:String(11+j),p:40,co:'Mikel Arteta',coid:'47620'}]}});
  const M={'now:x1':{q:'سؤال من الدفتر مستحق؟',a:'جواب الدفتر',src:'⚡ الموسم الحالي',n:2,box:0,done:0,due:now-1,at:now-D},'q30:zz':{q:'سؤال لسا مش وقته؟',a:'لا',src:'🎯 تحدي 30',n:1,box:0,done:0,due:now+D,at:now}};
  const d=await new Promise(r=>{const q=indexedDB.open('tm-30',2);q.onupgradeneeded=()=>{['bank','kv','img'].forEach(n=>q.result.createObjectStore(n))};q.onsuccess=()=>r(q.result)});const t=d.transaction('kv','readwrite'),o=t.objectStore('kv');const ex=new Date(now+26*D);o.put({u:{},days:{},plan:{exam:ex.getFullYear()+'-'+String(ex.getMonth()+1).padStart(2,'0')+'-'+String(ex.getDate()).padStart(2,'0')}},'learn');o.put(S,'topNow');o.put(M,'missBook');await new Promise(z=>t.oncomplete=z);d.close()});
 const boot=async()=>{await p.addScriptTag({path:OUT});await p.waitForTimeout(900)};
 const openIt=async()=>{await p.evaluate(()=>{for(const e of document.querySelectorAll('body *, html > *')){if(!e.shadowRoot)continue;const b=[...e.shadowRoot.querySelectorAll('.tmst button')].find(x=>/تدرّب/.test(x.textContent));if(b){b.click();return}}throw Error('no strip')});await p.waitForFunction(()=>{const h=document.getElementById('tm-coach');return h&&h.shadowRoot.querySelector('.go')});await p.waitForTimeout(80)};
 const R=s=>p.evaluate(s=>{const R=document.getElementById('tm-coach').shadowRoot;return eval(s)},s);
 const kv=k=>p.evaluate(async k=>{const d=await new Promise(r=>{const q=indexedDB.open('tm-30');q.onsuccess=()=>r(q.result)});const v=await new Promise(r=>{const q=d.transaction('kv').objectStore('kv').get(k);q.onsuccess=()=>r(q.result)});d.close();return v},k);
 const card=()=>R("(()=>{const k=R.querySelector('.kd');return k?{id:k.dataset.q30,t:k.innerText.replace(/\\n+/g,' | '),top:R.querySelector('.top').innerText.replace(/\\n+/g,' ')}:null})()");
 const bt=async rx=>{const r=await R("(()=>{const b=[...R.querySelectorAll('.bt button,.mn button,.go,.lk,.top button')].find(x=>"+rx+".test(x.textContent));if(!b||b.disabled)return 0;b.click();return 1})()");await p.waitForTimeout(70);return r};
 await boot();await openIt();
 ok('كل تصليحات qfix لقت سؤالها',(await p.evaluate(()=>(window.__TMQFIXW||['?']).length))===0);
 const h=(await R("R.querySelector('.w').innerText")).replace(/\n+/g,' | ');ok('الشاشة الأولى',/يلا نبلّش/.test(h)&&/باقي 26 يوم/.test(h)&&/للمراجعة/.test(h),h.slice(0,230));
 ok('الزر العائم ظاهر بالبيت',(await p.evaluate(()=>document.getElementById('tm-fab').style.display))==='flex');
 await bt('/يلا نبلّش/');
 // جولة: أول 6 كروت، الثالث غلط
 let c=await card();ok('أول كرت قصة',c.id[0]==='s',c.t.slice(0,90));ok('الزر العائم مخفي بالكرت',(await p.evaluate(()=>document.getElementById('tm-fab').style.display))==='none');
 const st1=await R("R.querySelectorAll('.cl').length");await bt('/تلميح/');const st2=await R("R.querySelectorAll('.cl').length");ok('التلميحات بتزيد',st1===1&&st2===2);await bt('/عرفته/');ok('القصة: الجواب والتلميحات الثلاثة',(await R("R.querySelectorAll('.cl').length"))===3&&!!(await R("(R.querySelector('.a')||{}).textContent")));
 const s1=c.id;await bt('/✅/');let CO=await kv('coach');ok('محفوظ صح: صندوق 3 (سريع من أول مرة) وموعده بعد 10 أيام',CO[s1]&&CO[s1].b===3&&Math.round((CO[s1].d-Date.now())/864e5)>=9,CO[s1]);
 await bt('/الجواب|عرفته/');await bt('/✅/');
 c=await card();const wrong=c.id;await bt('/الجواب/');await bt('/❌/');CO=await kv('coach');ok('الغلط: صندوق 0 وموعده بكرا',CO[wrong].b===0&&CO[wrong].w===1&&CO[wrong].d-Date.now()<1.3*864e5,CO[wrong]);
 let run=await kv('coachRun');ok('الغلط بيرجع بعد 5 كروت',run.q[run.i+5]===wrong,[run.i,run.q.lastIndexOf(wrong)]);
 ok('الدفتر لسا ما انكتب (عشان رجّع)',!(await kv('missBook'))['co:'+wrong]);
 // ↩︎ رجّع
 await bt('/رجّع/');c=await card();ok('رجّع: نفس السؤال والجواب مكشوف',c.id===wrong&&!!(await R("R.querySelector('.a')")));CO=await kv('coach');ok('رجّع: انمسح التقييم',!CO[wrong].n,CO[wrong]);
 run=await kv('coachRun');ok('رجّع: ما ضل مكرر بالطابور',run.q.filter(x=>x===wrong).length===1);await bt('/❌/');
 c=await card();await bt('/الجواب/');await bt('/✅/');await p.waitForTimeout(120);const MB=await kv('missBook');ok('الغلط انكتب بدفتر الأغلاط بعد ما انتقلنا',MB['co:'+wrong]&&MB['co:'+wrong].src==='🎯 التدريب اليومي'&&MB['co:'+wrong].due>Date.now(),MB['co:'+wrong]&&MB['co:'+wrong].q);
 // 🙈
 c=await card();const hid=c.id;await bt('/ما بدي/');CO=await kv('coach');ok('ما بدي إياه: انخفى وكمّل',CO[hid].x===1&&(await card()).id!==hid);
 // ✏️ جوّا الكرت
 c=await card();const fx=c.id;await bt('/في غلط/');const hs=await p.evaluate(()=>{const W=document.getElementById('tm-help').shadowRoot;const s=W.querySelector('.sh');return s?{t:s.innerText.replace(/\n+/g,' | ').slice(0,200),hold:window.__TMHOLD}:null});ok('✏️ بتفتح الورقة على طول، والمؤقت واقف',hs&&hs.hold===1&&/المعلومة غلط/.test(hs.t),hs&&hs.t);
 await p.evaluate(()=>{const W=document.getElementById('tm-help').shadowRoot;[...W.querySelectorAll('.sh button')].find(x=>/مش مهم/.test(x.textContent)).click()});await p.waitForTimeout(350);const c2=await card();ok('✏️ مش مهم: السؤال انشال وانتقل للي بعده',c2&&c2.id!==fx,[fx,c2&&c2.id]);
 const nt=Object.values(await kv('notes')||{});ok('الملاحظة فيها رقم السؤال ونصه',nt.length===1&&nt[0].t==='meh'&&nt[0].ctx&&nt[0].ctx.q&&nt[0].ctx.q.i===fx&&nt[0].ctx.q.q.length>8,nt[0]&&nt[0].ctx&&nt[0].ctx.q);
 // ريفريش بنص الجولة
 const before=await kv('coachRun');await p.reload();await boot();await openIt();const h2=(await R("R.querySelector('.w').innerText")).replace(/\n+/g,' | ');ok('بعد الريفريش: كمّل من وين وقفت',/كمّل من وين وقفت/.test(h2),h2.slice(0,120));await bt('/كمّل من وين/');c=await card();ok('نفس السؤال',c.id===before.q[before.i],[c.id,before.q[before.i]]);
 // كمّل الجولة لآخرها
 let sawN=0,sawM=0,sawL=0,sawC=0,sawW=0,again=0,k=0;for(;k<60;k++){c=await card();if(!c)break;const g=c.id[0];if(g==='n')sawN++;if(g==='m')sawM++;if(g==='c')sawC++;if(g==='w')sawW++;if(/رجعنالك/.test(c.t))again++;
  if(g==='l'){sawL++;if(k<1e3){const N=await R("[...R.querySelectorAll('.q')].length");await bt('/احفظهم/');ok('القائمة: قراية أول',(await R("R.querySelectorAll('.chs span').length"))>=4);await bt('/خبّيهم/');ok('القائمة: العدّ شغّال',(await R("R.querySelector('.big').textContent"))==='30');await p.waitForTimeout(1100);ok('العدّ بينزل',+(await R("R.querySelector('.big').textContent"))<30);await bt('/خلصت/');await R("[...R.querySelectorAll('.chs button')].slice(0,2).forEach(x=>x.click())");await bt('/خلصت التعليم/');ok('الناقص أحمر',(await R("R.querySelectorAll('.chs .ms').length"))>0);await p.screenshot({path:SP+dev.replace(/ /g,'_')+'_co_list.png'});await bt('/التالي/')}continue}
  await bt('/الجواب|عرفته/');if(g==='c'&&sawC===1)ok('السنين بتبين مع الجواب',(await R("R.querySelectorAll('.cb small').length"))>0);await bt(k===4?'/❌/':'/✅/')}
 ok('الجولة فيها كل الفقرات',sawN>0&&sawM===1&&sawL===1&&sawC>=3&&sawW>=2,{هالموسم:sawN,دفتر:sawM,قائمة:sawL,تعويض:sawC,وين:sawW,رجعت:again});
 const e=(await R("R.querySelector('.w').innerText")).replace(/\n+/g,' | ');ok('آخر الجولة',/خلصت الجولة/.test(e)&&/اللي غلطت فيهم/.test(e)&&/اليوم 1 من/.test(e),e.slice(0,200));await p.screenshot({path:SP+dev.replace(/ /g,'_')+'_co_end.png'});await p.waitForTimeout(100);
 const MB2=await kv('missBook');ok('سؤال الدفتر المستحق انحسب بالدفتر نفسه',MB2['now:x1'].box===1&&MB2['now:x1'].due>Date.now()+2*864e5,MB2['now:x1'].box);
 const dy=Object.values(await kv('coachDay'))[0];ok('حساب اليوم',dy.r===1&&dy.n>=20&&dy.ok<dy.n,{n:dy.n,ok:dy.ok,r:dy.r});ok('الجولة تسكّرت',(await kv('coachRun')).done===1);
 // الجولة الثانية ما بتكرر
 const seen=new Set(Object.keys(await kv('coach')));await bt('/كمان جولة|جولة زيادة/');const r2=await kv('coachRun');ok('الجولة الثانية كلها جديدة',r2.q.every(x=>!seen.has(x)),r2.q.length+' سؤال');
 await bt('/✕/');await p.waitForTimeout(150);
 // بكرا: المستحق أول، والغلط بيرجع
 await p.evaluate(async()=>{const d=await new Promise(r=>{const q=indexedDB.open('tm-30');q.onsuccess=()=>r(q.result)});const t=d.transaction('kv','readwrite'),o=t.objectStore('kv');const g=k=>new Promise(r=>{const q=o.get(k);q.onsuccess=()=>r(q.result)});const c=await g('coach');for(const i in c)if(c[i].d&&c[i].b===0)c[i].d=Date.now()-1000;o.put(c,'coach');o.put({at:Date.now(),done:1},'coachRun');await new Promise(z=>t.oncomplete=z);d.close()});
 const q3=await p.evaluate(async()=>{await window.__TMCOACHX.load();const st=window.__TMCOACHX.state();const L=window.__TMCOACHX.build();return {due:Object.keys(st).filter(i=>st[i].n&&!st[i].x&&st[i].b===0).length,in:L.filter(i=>st[i]&&st[i].n).length,n:L.length,dup:L.length-new Set(L).size}});ok('المستحق كله بالجولة وبدون تكرار',q3.due>0&&q3.in===q3.due&&q3.dup===0,q3);
 // ملخّص بينبعت مع ✏️
 const cs=await p.evaluate(()=>window.__TMCOACHST());ok('الملخّص للمزامنة صغير',cs&&JSON.stringify(cs).length<4000&&cs.x.includes(hid),JSON.stringify(cs).length);
 // 🎧 بدون إيدين
 await p.evaluate(()=>{window.__SAID.length=0});await bt('/بدون إيدين/');await p.waitForTimeout(6500);const said=await p.evaluate(()=>window.__SAID);const dg=await p.evaluate(()=>window.__TMREAD.dbg().map(x=>x[0]));const pz=t=>t&&t.charCodeAt(0)===0x2063?+t.slice(1):0;const gaps=[];for(let i=1;i<said.length;i++){const k=dg.filter(t=>!pz(t)).length>i?dg.map((t,j)=>[t,j]).filter(x=>!pz(x[0]))[i][1]:0;gaps.push([said[i][0]-said[i-1][0],pz(dg[k-1])*1000])}ok('🎧 بيستنى قد ما لازم بين القطع',gaps.length>=1&&gaps.every(g=>g[0]>=g[1]-60),JSON.stringify(gaps)+' '+JSON.stringify(said.map(x=>x[1].slice(0,50))));ok('🎧 قبل كل جواب في وقت تفكّر',dg.filter((t,i)=>/^الجواب/.test(t)).length>=30&&dg.every((t,i)=>!/^الجواب/.test(t)||pz(dg[i-1])>=4),dg.length);
 await p.screenshot({path:SP+dev.replace(/ /g,'_')+'_co_ear.png'});ok('🎧 القارئ جوّا الشاشة',await R("!!R.getElementById('tm-read')"));ok('🎧 القائمة ظاهرة والأجوبة مغبّشة',(await R("R.querySelectorAll('.ea').length"))>=30&&(await R("getComputedStyle([...R.querySelectorAll('.ea')].pop()).filter")).includes('blur'));
 const grp=await p.evaluate(()=>window.__TMREAD.grp());ok('🎧 ملف التسجيل: السكوت بين السؤال والجواب، والقطع بعد جواب',grp.length>3&&grp.every(g=>/<break time='\d+ms'\/>الجواب/.test(g)&&!/<break time='(4000|4500|6000)ms'\/>\s*$/.test(g)),grp.length+' قطعة، أول وحدة: '+grp[0].slice(0,140));
 await bt('/🏠/');await p.waitForTimeout(150);ok('🎧 الرجوع بيوقّف القارئ',!(await R("!!R.getElementById('tm-read')")));await bt('/رجوع/');ok('الرجوع للمكتبة',!(await p.evaluate(()=>!!document.getElementById('tm-coach')))&&await p.evaluate(()=>[...document.querySelectorAll('body *, html > *')].some(e=>e.shadowRoot&&e.shadowRoot.querySelector('.tmst')&&getComputedStyle(e).display!=='none')));
 // مدرّب المزاد من شاشة التدريب
 await openIt();await bt('/مدرّب المزاد/');await p.waitForTimeout(900);const au=await p.evaluate(()=>{const h=document.getElementById('tm-learn');return h?h.shadowRoot.querySelector('.w').innerText.slice(0,80).replace(/\n/g,' | '):''});ok('🔨 مدرّب المزاد بيفتح على طول',/مدرّب المزاد/.test(au),au);
 ok('ولا خطأ',errs.length===0,errs);console.log(dev+'\n'+out.join('\n'));await ctx.close()}));
console.log(bad?'FAILED '+bad:'ALL OK');await b.close()})();
