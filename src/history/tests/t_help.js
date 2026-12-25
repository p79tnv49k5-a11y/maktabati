// ✏️ ساعدني: اختيار الغلط، تصليح الاسم فورًا، إخفاء السؤال، المؤقت، الإرسال لريبو المزامنة (وهمي)، الريفريش المفاجئ
const {chromium,devices}=require('playwright');const OUT=process.argv[2]||'/home/user/work/out.js',SH=process.argv[3]||'/tmp/';
(async()=>{const b=await chromium.launch();
await Promise.all(['iPhone 13','iPad Mini'].map(async dev=>{const out=[];const log=(...a)=>out.push(a.join(' '));const ctx=await b.newContext({...devices[dev]});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 const GH={refs:{main:'c0'},files:[],calls:[]};const H={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'};
 await p.route('https://api.github.com/**',async r=>{const q=r.request(),u=new URL(q.url()).pathname,m=q.method();const J=(o,s=200)=>r.fulfill({status:s,contentType:'application/json',headers:H,body:JSON.stringify(o)});if(m==='OPTIONS')return r.fulfill({status:204,headers:H});GH.calls.push(m+' '+u);
  if(u==='/user')return J({login:'u'});if(/git\/ref\/heads\/notes$/.test(u))return GH.refs.notes?J({object:{sha:GH.refs.notes}}):J({message:'nf'},404);if(/git\/trees$/.test(u))return J({sha:'t1'},201);if(/git\/commits$/.test(u))return J({sha:'c1'},201);if(/git\/refs$/.test(u)){const x=JSON.parse(q.postData());GH.refs[x.ref.replace('refs/heads/','')]=x.sha;return J({},201)}
  if(/\/contents\//.test(u)&&m==='PUT'){const x=JSON.parse(q.postData());if(/\.jpg$/.test(u)){const B=Buffer.from(x.content,'base64');GH.jpg=[decodeURIComponent(u).split('/').pop().length,x.branch,B[0]===0xff&&B[1]===0xd8&&B.length>4000];return J({},201)}GH.files.push([decodeURIComponent(u),x.branch,JSON.parse(Buffer.from(x.content,'base64').toString('utf8'))]);return J({},201)}return J({message:'nf '+u},404)});
 await p.route('https://www.transfermarkt.com/**',r=>r.fulfill({contentType:'text/html; charset=utf-8',body:'<html><head><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"></head><body><p>x</p></body></html>'}));
 await p.goto('https://www.transfermarkt.com/');
 await p.evaluate(async()=>{localStorage.setItem('tmSyncTok','github_pat_TEST');const d=await new Promise(r=>{const q=indexedDB.open('tm-30',2);q.onupgradeneeded=()=>{['bank','kv','img'].forEach(n=>q.result.createObjectStore(n))};q.onsuccess=()=>r(q.result)});const t=d.transaction(['kv','bank'],'readwrite');
  t.objectStore('kv').put({xp:0,days:{},best:{},snd:0,tmr:15},'st');const decks=[];['CL','WC'].forEach(id=>{const qs=[];for(let i=0;i<20;i++)qs.push({i:id+i,d:id,k:'b',c:'النهائي',q:'مين سجّل بنهائي '+id+' رقم '+i+'؟',a:'ديتمار هامان',v:1});t.objectStore('bank').put(qs,id);decks.push({id,name:id,grp:'comp',ids:qs.map(q=>q.i),nb:20,nl:0,ns:0,nr:0})});t.objectStore('kv').put({v:99,at:Date.now(),total:40,decks},'meta');await new Promise(z=>t.oncomplete=z);d.close()});
 await p.addScriptTag({path:OUT});await p.waitForTimeout(1200);
 const kv=k=>p.evaluate(async k=>{const d=await new Promise(r=>{const q=indexedDB.open('tm-30');q.onsuccess=()=>r(q.result)});const v=await new Promise(r=>{const q=d.transaction('kv').objectStore('kv').get(k);q.onsuccess=()=>r(q.result)});d.close();return v},k);
 log('fab closed?',await p.evaluate(()=>{const f=document.getElementById('tm-fab');return f?f.style.display:'none'}));
 await p.evaluate(()=>window.__TMLEARN(()=>{}));await p.waitForTimeout(2600);
 const fab=async()=>{await p.evaluate(()=>0);const f=await p.$('#tm-fab button');await f.tap()};
 log('fab',await p.evaluate(()=>document.getElementById('tm-fab').style.display));
 /* ① اسم غلط من صفحة مسار الحفظ (نص عادي) */
 await p.evaluate(()=>{const R=document.getElementById('tm-learn').shadowRoot;const d=document.createElement('div');d.className='card';d.id='zz';d.innerHTML='<h3>بطاقة تجربة</h3><div id="z1">هداف البطولة هو فلوريان فرتز وبعده موسيالا</div><button id="z2">زر</button>';R.querySelector('.w').prepend(d);window.__Z2=0;R.getElementById('z2').onclick=()=>{window.__Z2++};R.querySelector('.w').scrollTop=0});
 await fab();await p.waitForTimeout(300);await p.screenshot({path:SH+dev.replace(/ /g,'_')+'_help1.png'});
 const at=async(sel,word)=>p.evaluate(([sel,word])=>{const R=document.getElementById('tm-learn').shadowRoot;const e=R.getElementById(sel);const w=document.createTreeWalker(e,4);let n;while((n=w.nextNode())){const i=n.nodeValue.indexOf(word);if(i>=0){const r=document.createRange();r.setStart(n,i);r.setEnd(n,i+word.length);const q=r.getBoundingClientRect();return [q.left+q.width/2,q.top+q.height/2]}}},[sel,word]);
 let xy=await at('z2','زر');await p.touchscreen.tap(...xy);await p.waitForTimeout(300);log('button blocked while picking',await p.evaluate(()=>window.__Z2),'sheet',await p.evaluate(()=>!!document.getElementById('tm-help').shadowRoot.querySelector('.sh')));
 const HB=async re=>{const h=await p.evaluateHandle(re=>[...document.getElementById('tm-help').shadowRoot.querySelectorAll('button')].find(x=>new RegExp(re).test(x.textContent)),re);const e=h.asElement();if(!e){console.log(dev,out.join('\n'),JSON.stringify(errs),await p.evaluate(()=>document.getElementById('tm-help').shadowRoot.innerHTML.slice(-600)));throw new Error('no btn '+re)}await e.tap();await p.waitForTimeout(250)};
 await HB('^✕$');await p.waitForTimeout(500);
 await fab();await p.waitForTimeout(200);xy=await at('z1','فرتز');await p.touchscreen.tap(...xy);await p.waitForTimeout(400);
 log('sel',await p.evaluate(()=>[...document.getElementById('tm-help').shadowRoot.querySelectorAll('.wd .on')].map(x=>x.textContent).join('|')),'words',await p.evaluate(()=>document.getElementById('tm-help').shadowRoot.querySelector('.wd').textContent.trim()));
 await p.screenshot({path:SH+dev.replace(/ /g,'_')+'_help2.png'});
 log('sugg',await p.evaluate(()=>[...document.getElementById('tm-help').shadowRoot.querySelectorAll('.sg button')].map(x=>x.textContent).join('|')));
 await p.screenshot({path:SH+dev.replace(/ /g,'_')+'_help3.png'});
 await p.evaluate(()=>{document.getElementById('tm-help').shadowRoot.querySelector('input').value='فيرتز'});await HB('صلّحه بكل');await p.waitForTimeout(500);
 log('fixed',await p.evaluate(()=>document.getElementById('tm-learn').shadowRoot.getElementById('z1').textContent),'| toast',await p.evaluate(()=>(document.getElementById('tm-help').shadowRoot.querySelector('.ts')||{}).textContent));
 /* نص جديد بعد التصليح، ومع واو العطف، وكلمة أطول ما بتتغيّر */
 log('new node',await p.evaluate(async()=>{const R=document.getElementById('tm-learn').shadowRoot;const d=document.createElement('div');d.textContent='سجّل وفرتز ولفرتز، والفرتزي لا';R.querySelector('.w').append(d);await new Promise(r=>setTimeout(r,60));return d.textContent}));
 log('txtFix',JSON.stringify(Object.entries(await kv('txtFix')||{}).map(([k,v])=>[k,v.v])));
 /* الاسم الطويل اللي بيحتوي القصير ما بيتكرر */
 log('grow',await p.evaluate(async()=>{await window.__TMNOTES.fix('كلوزه','ميروسلاف كلوزه');const R=document.getElementById('tm-learn').shadowRoot;const d=document.createElement('div');d.textContent='سجّل كلوزه، وميروسلاف كلوزه';R.querySelector('.w').append(d);await new Promise(r=>setTimeout(r,60));const a=d.textContent;d.firstChild.nodeValue=a+' ';await new Promise(r=>setTimeout(r,60));return a+' >> '+d.textContent}));
 /* 📷 صورة شاشة: رسم + كتابة، والصورة بتنحفظ لحد ما توصل */
 await p.evaluate(()=>new Promise(r=>{const c=document.createElement('canvas');c.width=1170;c.height=2532;const g=c.getContext('2d');g.fillStyle='#cde';g.fillRect(0,0,1170,2532);const im=new Image();im.onload=()=>{window.__TMSHOTAT(im,{h:'tm-learn',ti:'تجربة'});r()};im.src=c.toDataURL()}));await p.waitForTimeout(200);
 {const b=await p.evaluate(()=>{const q=document.getElementById('tm-help').shadowRoot.querySelector('canvas').getBoundingClientRect();return [q.left,q.top,q.width,q.height,innerHeight]});await p.mouse.move(b[0]+b[2]*.3,b[1]+b[3]*.3);await p.mouse.down();await p.mouse.move(b[0]+b[2]*.7,b[1]+b[3]*.35,{steps:5});await p.mouse.up();
 await p.evaluate(()=>{document.getElementById('tm-help').shadowRoot.querySelector('.dr input').value='الصح: فيرتز'});await HB('عالصورة');await p.mouse.click(b[0]+b[2]*.5,b[1]+b[3]*.5);const red=await p.evaluate(()=>{const c=document.getElementById('tm-help').shadowRoot.querySelector('canvas'),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let n=0;for(let i=0;i<d.length;i+=4)if(d[i]>190&&d[i+1]<70)n++;return n>500});await p.screenshot({path:SH+dev.replace(/ /g,'_')+'_help_shot.png'});await HB('ابعت');await p.waitForTimeout(500);
 log('shot',red&&b[1]+b[3]<b[4]?'OK':'FAIL',await p.evaluate(async()=>{const L=await window.__TMNOTES.list();const n=L.find(x=>x.t==='shot');const d=await new Promise(r=>{const q=indexedDB.open('tm-help',1);q.onsuccess=()=>{const g=q.result.transaction('img').objectStore('img').get(n.id);g.onsuccess=()=>{q.result.close();r(g.result)}}});return n.msg+' | '+(d&&d.startsWith('data:image/jpeg')?'محفوظة عالجهاز':n.file?'وصلت':'✗✗ ضاعت')}),JSON.stringify(GH.jpg||null))}
 /* ② سؤال تحدي 30: المعلومة غلط ← بيختفي، والمؤقت بيوقف */
 await p.evaluate(()=>{document.getElementById('tm-learn').remove();try{localStorage.setItem('tmMyLibTool1','q30')}catch(e){}window.__SNAPLIB.open('q30')});await p.waitForTimeout(1800);
 const Q=f=>p.evaluate(f=>{const find=()=>{const st=[document];while(st.length){const r=st.pop();const x=r.querySelector('.qp');if(x)return x;r.querySelectorAll('*').forEach(e=>{if(e.shadowRoot)st.push(e.shadowRoot)})}return null};const P=find();return new Function('P',f)(P)},f);
 const opened=await p.evaluate(()=>{for(const e of document.querySelectorAll('*')){const r=e.shadowRoot;if(r&&r.querySelector('.simhome')){const c=[...r.querySelectorAll('.simhome')].find(x=>/حلقة تحدي/.test(x.textContent));c.querySelector('button.go').click();return 'sim'}}return ''});await p.waitForTimeout(900);
 log('open',opened,'| q',await Q("return P?P.querySelector('.qq').textContent:'none'"));
 const SEC="return P.querySelector('.simtop').textContent.trim()";const w0=await Q(SEC);
 await fab();await p.waitForTimeout(200);const w1=await Q(SEC);await p.waitForTimeout(2200);const w2=await Q(SEC);log('timer',w0,'→',w1,'→',w2,'(held)');
 const qxy=await Q("const r=P.querySelector('.qq').getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]");await p.touchscreen.tap(...qxy);await p.waitForTimeout(400);await HB('المعلومة غلط');await p.evaluate(()=>{document.getElementById('tm-help').shadowRoot.querySelector('input').value='الصح هو بالاك'});await HB('ابعت');await p.waitForTimeout(500);
 log('bad',JSON.stringify(((await kv('st'))||{}).bad||{}).slice(0,160),'| qHide',Object.values(await kv('qHide')||{}).map(x=>x.q).join(','));
 log('hold off',await p.evaluate(()=>window.__TMHOLD));
 /* ③ الإرسال */
 await p.evaluate(()=>window.__TMNFLUSH());await p.waitForTimeout(300);const f=GH.files[GH.files.length-1];log('sent',GH.files.length,f&&f[1],f&&f[0].slice(0,60),f&&JSON.stringify(f[2].notes.map(n=>[n.t,n.sel,n.from,n.to,n.msg,n.ctx&&n.ctx.q&&n.ctx.q.i,n.ctx&&n.ctx.ti])));
 log('card ctx',f&&JSON.stringify(f[2].notes[0].ctx).slice(0,420));log('up',Object.values(await kv('notes')).map(n=>n.t+':'+(n.up?1:0)).join(','));
 const again=await p.evaluate(()=>window.__TMNFLUSH());log('again',again,GH.files.length);
 await p.evaluate(()=>window.__TMHELPLIST());await p.waitForTimeout(400);await p.screenshot({path:SH+dev.replace(/ /g,'_')+'_help4.png'});log('list',await p.evaluate(()=>document.getElementById('tm-help').shadowRoot.querySelector('.sh').innerText.replace(/\n+/g,' | ').slice(0,420)));
 /* ④ ريفريش مفاجئ + خطأ كود */
 await p.evaluate(()=>{localStorage.setItem('tmAlive',JSON.stringify({t:Date.now()-60000,h:'tm-learn',ti:'🧠 مسار الحفظ',bg:0}))});
 await p.evaluate(()=>{window.addEventListener('pagehide',()=>localStorage.setItem('tmAlive',JSON.stringify({t:Date.now()-60000,h:'tm-learn',ti:'🧠 مسار الحفظ',bg:0})))});await p.reload();await p.addScriptTag({path:OUT});await p.waitForTimeout(4200);
 await p.evaluate(()=>window.__TMLEARN(()=>{}));await p.waitForTimeout(1500);await p.evaluate(()=>{setTimeout(()=>{(0,eval)('throw new Error("تجربة خطأ __TM")')},0)});await p.waitForTimeout(500);
 log('auto',Object.values(await kv('notes')).filter(n=>n.auto).map(n=>n.t+':'+n.txt).join(' || '));const hq=Object.values(await kv('qHide')||{})[0].q;log('hidden after reload',await p.evaluate(q=>[window.__TMQHID(q),window.__TMQHID('إشي ثاني')],hq));
 console.log('=== '+dev+'\n'+out.join('\n')+'\nERR '+JSON.stringify(errs));await ctx.close()}));
await b.close()})();
