const {chromium,devices}=require('playwright');const OUT='/home/user/work/out.js',SP='/home/user/tests/';
(async()=>{const b=await chromium.launch();
for(const dev of ['iPhone 13','iPad Mini']){const ctx=await b.newContext({...devices[dev]});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>{errs.push('DIALOG');d.dismiss()});
await p.route('https://www.transfermarkt.com/**',r=>r.fulfill({contentType:'text/html; charset=utf-8',body:'<html><head><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"></head><body><p>x</p></body></html>'}));
await p.goto('https://www.transfermarkt.com/');
await p.evaluate(async()=>{const d=await new Promise(r=>{const q=indexedDB.open('tm-30',2);q.onupgradeneeded=()=>{['bank','kv','img'].forEach(n=>q.result.createObjectStore(n))};q.onsuccess=()=>r(q.result)});const t=d.transaction(['kv','bank'],'readwrite');const decks=[];
 [['CL','🏆 دوري الأبطال'],['WC','🌍 كأس العالم'],['AC','🌏 كأس آسيا'],['CAR','🧭 مسيرات اللاعبين'],['GC','🏆 كأس الخليج']].forEach(([id,nm],k)=>{const qs=[];for(let i=0;i<20;i++)qs.push({i:id+i,d:id,k:'b',c:'نوع '+(i%4),q:nm+' سؤال رقم '+i+' — مين سجّل؟',a:'جواب '+i,y:1960+i*3,v:1+(i%3)});t.objectStore('bank').put(qs,id);decks.push({id,name:nm,grp:'comp',ids:qs.map(q=>q.i)})});
 t.objectStore('kv').put({v:0,decks},'meta');await new Promise(z=>t.oncomplete=z);d.close()});
await p.addScriptTag({path:OUT});await p.waitForTimeout(2500);
const find=`(()=>{for(const e of document.querySelectorAll('*')){const r=e.shadowRoot;if(r&&r.querySelector('.simhome'))return r}return null})()`;
console.log(dev,'card',await p.evaluate(f=>{const r=eval(f);return r?[...r.querySelectorAll('.simhome')].map(x=>x.innerText).join(' || ').replace(/\n/g,' / '):null},find));
await p.evaluate(f=>{const c=[...eval(f).querySelectorAll('.simhome')].find(x=>/مسار الحفظ/.test(x.textContent));c.scrollIntoView({block:'center'});c.style.outline='4px solid #e33';c.style.outlineOffset='3px'},find);await p.waitForTimeout(300);await p.screenshot({path:SP+dev.replace(' ','_')+'_learnentry.png'});await p.evaluate(f=>{[...eval(f).querySelectorAll('.simhome')].find(x=>/مسار الحفظ/.test(x.textContent)).querySelector('button.go').click()},find);await p.waitForTimeout(1500);console.log('TOP',await p.evaluate(()=>{const e=document.elementFromPoint(innerWidth/2,innerHeight/2);return e?(e.id||e.tagName):'none'}));const LH=await p.evaluate(()=>{const h=document.getElementById('tm-learn');return h?h.shadowRoot.querySelector('h1').textContent:'NOLEARN'});console.log('learn',LH);if(!/مسار الحفظ/.test(LH))errs.push('nolearn');await p.evaluate(()=>{const h=document.getElementById('tm-learn');[...h.shadowRoot.querySelectorAll('button')].find(x=>/رجوع/.test(x.textContent)).click()});await p.waitForTimeout(300);
await p.evaluate(f=>{[...eval(f).querySelectorAll('.simhome')].find(x=>/حلقة تحدي/.test(x.textContent)).querySelector('button.go').click()},find);await p.waitForTimeout(600);
const R=s=>p.evaluate(([f,s])=>{const r=eval(f);return eval(s)},[find,s]);
console.log('q1',await R("r.querySelector('.qp .cat').textContent+' | '+r.querySelector('.qp .qq').textContent+' | sec '+r.querySelector('.simsec').textContent"));
await p.screenshot({path:SP+dev.replace(' ','_')+'_sim.png'});
// meh first
await R("r.querySelector('.simmeh').click()");await p.waitForTimeout(400);
for(let k=0;k<30;k++){const st=await R("(()=>{const P=r.querySelector('.qp');if(!P)return 'gone';if(P.querySelector('.sum'))return 'done';if("+(k===3)+")return 'q';const rv=[...P.querySelectorAll('button')].find(b=>/الجواب/.test(b.textContent));if(rv)rv.click();return 'q'})()");if(st!=='q')break;await p.waitForTimeout(150);
 if(k===3){await p.waitForTimeout(15500);await R("[...r.querySelectorAll('.qp button')].find(b=>/التالي/.test(b.textContent)).click()");await p.waitForTimeout(300);continue}
 await R("(()=>{const b=r.querySelector('.qp button.'+("+(k%3)+"?'ok':'no'));if(b)b.click()})()");await p.waitForTimeout(300)}
await p.waitForTimeout(500);
console.log('report',await R("r.querySelector('.qp .pb').innerText.replace(/\\n+/g,' | ').slice(0,900)"));
await p.screenshot({path:SP+dev.replace(' ','_')+'_simrep.png'});
console.log('meh/sims',await p.evaluate(async()=>{const d=await new Promise(r=>{const q=indexedDB.open('tm-30');q.onsuccess=()=>r(q.result)});const st=await new Promise(r=>{const g=d.transaction('kv').objectStore('kv').get('st');g.onsuccess=()=>r(g.result)});return JSON.stringify({meh:Object.keys(st.meh||{}).length,sims:(st.sims||[]).length,focus:st.focus})}));
console.log('ERR',errs);await ctx.close()}
await b.close()})();
