const {chromium,devices}=require('playwright');const OUT=process.env.OUT||'/home/user/work/out.js',SP='/tmp/';
(async()=>{const b=await chromium.launch();
for(const dev of ['iPhone 13','iPad Mini']){const ctx=await b.newContext({...devices[dev]});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.route('https://img.a.transfermarkt.technology/**',r=>r.fulfill({status:404,body:''}));
 await p.route('https://www.transfermarkt.com/**',r=>r.fulfill({contentType:'text/html',body:'<html><head><meta name=viewport content="width=device-width,initial-scale=1"></head><body><p>x</p></body></html>'}));
 await p.goto('https://www.transfermarkt.com/');
 await p.evaluate(async()=>{const now=Date.now(),D=864e5;const S={};['GB1','ES1','IT1','L1','FR1'].forEach((k,j)=>{S[k]={at:now-5*D,sid:'2026',nm:k,g:[{id:'9',n:'Zorbek Qwertyuiop',v:9}],a:[],k:[],ta:[{r:1,c:j?'Zfc Testclub'+j:'Arsenal FC',id:String(100+j),p:30,co:j===1?'Hrvoje Testkovic':'Mikel Arteta',coid:'1'}]}});
  const CS={'GB1:100':{at:now-5*D,sid:'2026',L:[['1','Bukayo Saka','7','Right Winger',3,6,7,599],['2','Xanthos Blerpson','10','Attacking Midfield',1,1,7,500],['3','David Raya','1','Goalkeeper',0,0,7,630],['4','Kepa Arrizabalaga','13','Goalkeeper',0,0,0,0]]}};
  const M={'a':{q:'مين مدرب أرسنال هلّق؟',a:'ميكيل أرتيتا',src:'⚡ الموسم الحالي',n:2,box:0,done:0,due:now-1,at:now},'b':{q:'مين مدرب أرسنال هلّق؟',a:'ميكيل أرتيتا',src:'🎯 تحدي 30',n:1,box:0,done:0,due:now+D,at:now}};
  const d=await new Promise(r=>{const q=indexedDB.open('tm-30',2);q.onupgradeneeded=()=>{['bank','kv','img'].forEach(n=>q.result.createObjectStore(n))};q.onsuccess=()=>r(q.result)});const t=d.transaction('kv','readwrite');const o=t.objectStore('kv');o.put(S,'topNow');o.put(CS,'nowClub');o.put(M,'missBook');o.put({v:0,at:now-20*D,total:5000,decks:[]},'meta');await new Promise(z=>t.oncomplete=z);d.close();
  const a=await new Promise(r=>{const q=indexedDB.open('tmAwardsCollect',1);q.onupgradeneeded=()=>q.result.createObjectStore('c');q.onsuccess=()=>r(q.result)});const t2=a.transaction('c','readwrite');t2.objectStore('c').put({l:[{n:'x (ويكيبيديا كاتبة: y)'}]},'pl|2000');t2.objectStore('c').put({l:[{n:'ok'}]},'pl|2001');await new Promise(z=>t2.oncomplete=z);a.close();
  localStorage.setItem('tmSyncTok','x');localStorage.setItem('tmSyncSt',JSON.stringify({at:now-2*D,p:{}}))});
 await p.addScriptTag({path:OUT});await p.waitForTimeout(1200);
 await p.evaluate(()=>window.__SNAPLIB.open('tour'));await p.waitForTimeout(1500);
 const L=s=>p.evaluate(s=>{const R=document.getElementById('tm-mylib').shadowRoot;return eval(s)},s);
 console.log(dev,'STRIP',await L("R.querySelector('.tmst').innerText.replace(/\\n+/g,' | ')"));
 await p.screenshot({path:SP+dev.replace(/ /g,'_')+'_start.png'});
 await L("R.querySelector('.tmst .tmh').click()");await p.waitForTimeout(1200);
 const H=s=>p.evaluate(s=>{const R=document.getElementById('tm-health').shadowRoot;return eval(s)},s);
 console.log('LIBHIDDEN',await p.evaluate(()=>document.getElementById('tm-mylib').style.display));
 console.log('FRESH',await H("R.querySelector('.card:nth-child(1)')?R.querySelectorAll('.in > div')[1].innerText.replace(/\\n+/g,' | '):''"));
 console.log('NAMES',await H("R.querySelectorAll('.in > div')[1].nextSibling?R.querySelectorAll('.in > div')[1].nextSibling.innerText.replace(/\\n+/g,' | ').slice(0,900):''"));
 await p.screenshot({path:SP+dev.replace(/ /g,'_')+'_health.png'});
 // ✔️ صح on first coach, ✏️ عدّل on first player
 await H("[...R.querySelectorAll('details.g')][0].querySelector('.nm button').click()");await p.waitForTimeout(300);
 await H("const d=[...R.querySelectorAll('details.g')][1];d.open=true");await p.waitForTimeout(200);
 await H("[...[...R.querySelectorAll('details.g')][1].querySelectorAll('.nm button')].find(b=>/عدّل/.test(b.textContent)).click()");await p.waitForTimeout(100);
 await H("const i=[...R.querySelectorAll('details.g')][1].querySelector('.nm input');i.value='زوربيك كويرتي';[...[...R.querySelectorAll('details.g')][1].querySelectorAll('.nm button')].find(b=>/احفظ/.test(b.textContent)).click()");await p.waitForTimeout(400);
 console.log('FIXED',await p.evaluate(()=>[window.__TMARFX('Hrvoje Testkovic'),window.__TMARFX('Zorbek Qwertyuiop')].join(' / ')));
 console.log('KV',JSON.stringify(await p.evaluate(async()=>{const d=await new Promise(r=>{const q=indexedDB.open('tm-30');q.onsuccess=()=>r(q.result)});const g=k=>new Promise(r=>{const q=d.transaction('kv').objectStore('kv').get(k);q.onsuccess=()=>r(q.result)});return [await g('arFixUser'),await g('clubFixUser')]})));
 // club fix
 await H("const d=[...R.querySelectorAll('details.g')][2];d.open=true");await p.waitForTimeout(200);
 console.log('CLUBS',await H("[...R.querySelectorAll('details.g')][2].innerText.replace(/\\n+/g,' | ').slice(0,300)"));
 await H("[...R.querySelectorAll('details.g')][2].querySelector('.nm button').click()");await p.waitForTimeout(400);
 console.log('CLUBFIX',await p.evaluate(()=>window.__CLUBAR('Zfc Testclub1')));
 // dups
 await H("[...R.querySelectorAll('button')].find(b=>/صلّح التكرار/.test(b.textContent)).click()");await p.waitForTimeout(1200);
 console.log('DUP',await H("[...R.querySelectorAll('.card')].pop().innerText.replace(/\\n+/g,' | ')"));
 // fix button for ⚡ opens now page with run
 await H("[...R.querySelectorAll('button')].find(b=>/صلّح/.test(b.textContent)&&!/التكرار/.test(b.textContent)).click()");await p.waitForTimeout(800);
 console.log('NOWOPEN',await p.evaluate(()=>{const h=document.getElementById('tm-nowseason');return h?h.shadowRoot.querySelector('.log').innerText.slice(0,120):'none'}));
 console.log('ERR',errs);await ctx.close()}
await b.close()})();
