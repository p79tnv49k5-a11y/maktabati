const {chromium,devices}=require('playwright');const OUT='/home/user/work/out.js',SP='/home/user/tests/';
(async()=>{const b=await chromium.launch();
for(const dev of ['iPhone 13','iPad Mini']){const ctx=await b.newContext({...devices[dev]});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>{errs.push('DIALOG');d.dismiss()});
await p.route('https://www.transfermarkt.com/**',r=>r.fulfill({contentType:'text/html; charset=utf-8',body:'<html><head><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"></head><body><p>x</p></body></html>'}));
await p.goto('https://www.transfermarkt.com/');
await p.evaluate(async()=>{const d=await new Promise(r=>{const q=indexedDB.open('tm-30',2);q.onupgradeneeded=()=>{['bank','kv','img'].forEach(n=>q.result.createObjectStore(n))};q.onsuccess=()=>r(q.result)});const t=d.transaction(['kv','bank'],'readwrite');const decks=[];
 [['CL','🏆 دوري الأبطال'],['WC','🌍 كأس العالم'],['AC','🌏 كأس آسيا'],['CAR','🧭 مسيرات اللاعبين'],['GC','🏆 كأس الخليج']].forEach(([id,nm],k)=>{const qs=[];for(let i=0;i<20;i++)qs.push({i:id+i,d:id,k:'b',c:'نوع '+(i%4),q:nm+' سؤال رقم '+i+' — مين سجّل؟',a:'جواب '+i,y:1960+i*3,v:1+(i%3)});t.objectStore('bank').put(qs,id);decks.push({id,name:nm,grp:'comp',ids:qs.map(q=>q.i)})});
 t.objectStore('kv').put({v:0,decks},'meta');const SR={};decks.forEach((d,k)=>d.ids.forEach((id,i)=>{if(i<k*5)SR[id]={b:k>2?3:1,ok:k,bad:1,due:0,t:1}}));t.objectStore('kv').put(SR,'srs');await new Promise(z=>t.oncomplete=z);d.close()});
await p.addScriptTag({path:OUT});await p.waitForTimeout(2500);
const find=`(()=>{for(const e of document.querySelectorAll('*')){const r=e.shadowRoot;if(r&&r.querySelector('.simhome'))return r}return null})()`;
console.log(dev,'card',await p.evaluate(f=>{const r=eval(f);return r?r.querySelector('.simhome').innerText.replace(/\n/g,' / '):null},find));
await p.evaluate(f=>{[...eval(f).querySelectorAll('.simhome button')].find(x=>/خريطة/.test(x.textContent)).click()},find);await p.waitForTimeout(1500);
const R=s=>p.evaluate(([f,s])=>{const r=eval(f);return eval(s)},[find,s]);
console.log('map',await R("r.querySelector('.qp .pb').innerText.replace(/\\n+/g,' | ').slice(0,1200)"));
await p.screenshot({path:SP+dev.replace(' ','_')+'_map.png'});
await R("r.querySelector('.mpc.g,.mpc.r,.mpc.w').click()");await p.waitForTimeout(600);console.log('opened',await R("r.querySelector('.qp .ph b').textContent+' | '+(r.querySelector('.qp .qq')||{}).textContent"));
console.log('ERR',errs);await ctx.close()}
await b.close()})();
