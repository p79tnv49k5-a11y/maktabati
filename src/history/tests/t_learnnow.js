const {chromium,devices}=require('playwright');const SP='/home/user/tests/';
(async()=>{const b=await chromium.launch();
for(const dev of ['iPhone 13','iPad Mini']){const ctx=await b.newContext({...devices[dev]});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('https://www.transfermarkt.com/**',r=>r.fulfill({contentType:'text/html',body:'<html><head><meta name=viewport content="width=device-width,initial-scale=1"></head><body><p>x</p></body></html>'}));await p.goto('https://www.transfermarkt.com/');
await p.evaluate(async()=>{const d=await new Promise(r=>{const q=indexedDB.open('tm-30',2);q.onupgradeneeded=()=>{['bank','kv','img'].forEach(n=>q.result.createObjectStore(n))};q.onsuccess=()=>r(q.result)});const t=d.transaction('kv','readwrite');const ta=['Arsenal FC','Manchester City','Aston Villa','Chelsea FC','Liverpool FC','Sunderland AFC','Manchester United','Crystal Palace','Brighton','Everton FC','Wolves'].map((c,i)=>({r:i+1,c,id:String(i+1),p:40-i*3,co:['Mikel Arteta','Pep Guardiola','Unai Emery','Enzo Maresca','Arne Slot','Régis Le Bris','Ruben Amorim','Oliver Glasner','Fabian Hürzeler','David Moyes','Vítor Pereira'][i]}));t.objectStore('kv').put({GB1:{at:Date.now(),nm:'الدوري الإنجليزي',g:[{n:'Erling Haaland',v:14},{n:'Igor Thiago',v:11}],a:[{n:'Bruno Fernandes',v:7}],t:ta.slice(0,3),ta}},'topNow');await new Promise(z=>t.oncomplete=z);d.close()});
await p.addScriptTag({path:'/home/user/work/out.js'});await p.waitForTimeout(1500);
const U=await p.evaluate(()=>window.__TMLEARNX.units().slice(0,3).map(u=>u.id+' '+u.lab+' '+window.__TMLEARNX.items(u).length));console.log(dev,'units',JSON.stringify(U));
await p.evaluate(()=>{[...document.querySelectorAll('html > *, body *')].forEach(e=>{if(e.shadowRoot&&e.id!=='tm-learn')e.style.display='none'});window.__TMLEARN(()=>{})});await p.waitForTimeout(800);
const R=f=>p.evaluate(f);
const txt=()=>R(()=>document.getElementById('tm-learn').shadowRoot.querySelector('.in').innerText.slice(0,400));
console.log('home:',(await txt()).replace(/\n/g,' | '));
await p.screenshot({path:SP+dev.replace(' ','_')+'_learn.png'});
// جلسة اليوم: أول وحدة = الموسم الحالي
await R(()=>[...document.getElementById('tm-learn').shadowRoot.querySelectorAll('button')].find(x=>/جلسة اليوم/.test(x.textContent)).click());await p.waitForTimeout(300);
console.log('read1:',(await txt()).replace(/\n/g,' | ').slice(0,250));
await p.keyboard.press('Enter');await p.waitForTimeout(200);
// تذكّر: اكشف واختار، أول واحد غلط
let n=0;for(let i=0;i<30;i++){const t=await txt();if(/من أول مرة/.test(t))break;if(i===0)console.log('q:',t.replace(/\n/g,' | ').slice(0,200));await p.keyboard.press('Space');await p.waitForTimeout(80);if(i===1){await p.screenshot({path:SP+dev.replace(' ','_')+'_learnq.png'})}await p.keyboard.press(i===0?'KeyK':'KeyJ');await p.waitForTimeout(80);n++}
console.log('res:',(await txt()).replace(/\n/g,' | ').slice(0,300),'steps',n);
await p.keyboard.press('Enter');await p.waitForTimeout(300);
await R(()=>{const b=[...document.getElementById('tm-learn').shadowRoot.querySelectorAll('button')].find(x=>/وحدة كمان/.test(x.textContent));if(b)b.click()});await p.waitForTimeout(300);
console.log('read2:',(await txt()).replace(/\n/g,' | ').slice(0,300));
await p.screenshot({path:SP+dev.replace(' ','_')+'_learnrd.png'});
await R(()=>{const b=[...document.getElementById('tm-learn').shadowRoot.querySelectorAll('button')].find(x=>/سكّرت/.test(x.textContent));if(b)b.click()});await p.waitForTimeout(200);
for(let i=0;i<60;i++){const t=await txt();if(/من أول مرة/.test(t))break;await p.keyboard.press('Space');await p.waitForTimeout(40);await p.keyboard.press('KeyJ');await p.waitForTimeout(40)}
console.log('res2:',(await txt()).replace(/\n/g,' | ').slice(0,160));
const L=await R(async()=>{const d=await new Promise(r=>{const q=indexedDB.open('tm-30');q.onsuccess=()=>r(q.result)});const v=await new Promise(r=>{const q=d.transaction('kv').objectStore('kv').get('learn');q.onsuccess=()=>r(q.result)});d.close();return v});
console.log('learn',JSON.stringify(Object.fromEntries(Object.entries(L.u).map(([k,v])=>[k,{lv:v.lv,due:Math.round((v.due-Date.now())/864e5),miss:v.miss}]))),JSON.stringify(L.days));
await p.keyboard.press('Enter');await p.waitForTimeout(300);console.log('end:',(await txt()).replace(/\n/g,' | ').slice(0,160));
await R(()=>[...document.getElementById('tm-learn').shadowRoot.querySelectorAll('button')].find(x=>/المسار/.test(x.textContent)).click());await p.waitForTimeout(400);
console.log('home2:',(await txt()).replace(/\n/g,' | ').slice(0,200));
const MP=await R(()=>{const s=document.getElementById('tm-learn').shadowRoot;return {cells:s.querySelectorAll('.mc').length,plan:/الأسبوع \d من 4/.test(s.querySelector('.in').innerText)}});console.log('map',JSON.stringify(MP));if(!MP.cells||!MP.plan)errs.push('nomap');
await R(()=>{const s=document.getElementById('tm-learn').shadowRoot;const d=[...s.querySelectorAll('details')].find(x=>/خريطة/.test(x.textContent));if(d)d.open=true;s.querySelector('.map')&&s.querySelector('.map').scrollIntoView()});await p.waitForTimeout(200);await p.screenshot({path:SP+dev.replace(' ','_')+'_map.png'});
await R(()=>[...document.getElementById('tm-learn').shadowRoot.querySelectorAll('button')].find(x=>/مكثّف/.test(x.textContent)).click());await p.waitForTimeout(800);
const IN=await R(()=>{const s=document.getElementById('tm-learn').shadowRoot;return /مكثّف شغّال/.test(s.querySelector('.in').innerText)});
await R(()=>[...document.getElementById('tm-learn').shadowRoot.querySelectorAll('button')].find(x=>/جلسة اليوم/.test(x.textContent)).click());await p.waitForTimeout(800);
const TT=await R(()=>document.getElementById('tm-learn').shadowRoot.querySelector('h1').textContent);console.log('int',IN,TT);if(!IN||!/\/([4-9]|\d\d)\)/.test(TT))errs.push('int');
console.log(dev,'ERR',JSON.stringify(errs));await ctx.close()}
await b.close()})();
