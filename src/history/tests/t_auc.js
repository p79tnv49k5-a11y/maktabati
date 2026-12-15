const {chromium,devices}=require('playwright');const SP='/home/user/tests/';
(async()=>{const b=await chromium.launch();
for(const dev of ['iPhone 13','iPad Mini']){const ctx=await b.newContext({...devices[dev]});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')console.log('CONSOLE',m.text())});
await p.route('https://www.transfermarkt.com/**',r=>r.fulfill({contentType:'text/html',body:'<html><head><meta name=viewport content="width=device-width,initial-scale=1"></head><body><p>x</p></body></html>'}));await p.goto('https://www.transfermarkt.com/');
await p.evaluate(async()=>{const d=await new Promise(r=>{const q=indexedDB.open('tm-30',2);q.onupgradeneeded=()=>{['bank','kv','img'].forEach(n=>q.result.createObjectStore(n))};q.onsuccess=()=>r(q.result)});const t=d.transaction(['kv','bank'],'readwrite');const W=a=>a.map(n=>'⟦'+n+'⟧');
t.objectStore('bank').put([{i:'m1',k:'l',q:'اذكر لاعبين زاملوا ⟦Xabi Alonso⟧ في ⟦Liverpool FC⟧',L:W(['Steven Gerrard','Jamie Carragher','Fernando Torres','Pepe Reina','Dirk Kuyt','Javier Mascherano','Sami Hyypiä','Daniel Agger','Ryan Babel','Peter Crouch'])}],'MATES');
t.objectStore('bank').put([{i:'a1',k:'l',q:'اذكر أبطال دوري الأبطال من 2000',L:W(['Real Madrid','Bayern Munich','FC Barcelona','AC Milan','Liverpool FC','Chelsea FC','Inter Milan','FC Porto','Manchester United','Paris Saint-Germain','Manchester City'])}],'ACHL:CL');
await new Promise(z=>t.oncomplete=z);d.close()});
await p.addScriptTag({path:'/home/user/work/out.js'});await p.waitForTimeout(1500);
await p.evaluate(()=>{[...document.querySelectorAll('html > *, body *')].forEach(e=>{if(e.shadowRoot&&e.id!=='tm-learn')e.style.display='none'});window.__TMLEARN(()=>{})});await p.waitForTimeout(1000);
const R=f=>p.evaluate(f);const txt=()=>R(()=>document.getElementById('tm-learn').shadowRoot.querySelector('.in').innerText.replace(/\n/g,' | '));
const clickB=re=>p.evaluate(re=>{const b=[...document.getElementById('tm-learn').shadowRoot.querySelectorAll('button')].find(x=>new RegExp(re).test(x.textContent));if(!b)throw Error('nobtn '+re);b.click()},re);
for(let round=0;round<3;round++){
await clickB(round?'مزاد ثاني':'مدرّب المزاد');await p.waitForTimeout(1500);console.log(dev,'bid'+round+':',(await txt()).slice(0,260));if(!round)await p.screenshot({path:SP+dev.replace(' ','_')+'_auc.png'});
await p.keyboard.press('Enter');await p.waitForTimeout(1200);await p.keyboard.press('Space');await p.waitForTimeout(200);
await R(()=>{const s=document.getElementById('tm-learn').shadowRoot;[...s.querySelectorAll('.chip')].slice(0,6).forEach(c=>c.click());[...s.querySelectorAll('button')].find(x=>/غلط \+1/.test(x.textContent)).click()});
await clickB('احسب');await p.waitForTimeout(300);console.log('res'+round+':',(await txt()).slice(0,330));}
await p.screenshot({path:SP+dev.replace(' ','_')+'_aucr.png'});
const A=await R(async()=>{const d=await new Promise(r=>{const q=indexedDB.open('tm-30');q.onsuccess=()=>r(q.result)});const v=await new Promise(r=>{const q=d.transaction('kv').objectStore('kv').get('auc');q.onsuccess=()=>r(q.result)});d.close();return v});console.log('auc',JSON.stringify(A).slice(0,300));
await clickB('المسار');await p.waitForTimeout(500);console.log('home:',(await txt()).slice(0,260));
console.log(dev,'ERR',JSON.stringify(errs));await ctx.close()}
await b.close()})();
