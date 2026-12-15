const {chromium,devices}=require('playwright');const SP='/home/user/tests/';
(async()=>{const b=await chromium.launch();
for(const dev of ['iPhone 13','iPad Mini']){const ctx=await b.newContext({...devices[dev]});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('https://www.transfermarkt.com/**',r=>r.fulfill({contentType:'text/html',body:'<html><head><meta name=viewport content="width=device-width,initial-scale=1"></head><body><p>x</p></body></html>'}));await p.goto('https://www.transfermarkt.com/');
await p.evaluate(async()=>{const d=await new Promise(r=>{const q=indexedDB.open('tm-30',2);q.onupgradeneeded=()=>{['bank','kv','img'].forEach(n=>q.result.createObjectStore(n))};q.onsuccess=()=>r(q.result)});const t=d.transaction(['kv','bank'],'readwrite');
const W=a=>a.map(n=>'⟦'+n+'⟧');
t.objectStore('bank').put([{i:'m1',k:'l',q:'اذكر لاعبين زاملوا ⟦Xabi Alonso⟧ في ⟦Liverpool FC⟧',L:W(['Steven Gerrard','Jamie Carragher','Fernando Torres','Pepe Reina','Dirk Kuyt','Javier Mascherano','Sami Hyypiä'])},{i:'m2',k:'l',q:'اذكر لاعبين زاملوا ⟦Xabi Alonso⟧ في ⟦Real Madrid⟧',L:W(['Cristiano Ronaldo','Sergio Ramos','Iker Casillas','Karim Benzema','Mesut Özil','Pepe'])},{i:'m3',k:'l',q:'اذكر لاعبين زاملوا ⟦Steven Gerrard⟧ في ⟦Liverpool FC⟧',L:W(['Xabi Alonso','Jamie Carragher','Luis Suárez','Fernando Torres','Pepe Reina','Raheem Sterling'])}],'MATES');
t.objectStore('bank').put([{i:'u1',k:'l',q:'اذكر لاعبين تدرّبوا تحت قيادة ⟦José Mourinho⟧ في ⟦Real Madrid⟧ (2010–2013)',L:W(['Xabi Alonso','Cristiano Ronaldo','Sergio Ramos','Iker Casillas','Karim Benzema','Mesut Özil'])},{i:'u2',k:'l',q:'اذكر لاعبين تدرّبوا تحت قيادة ⟦Rafael Benítez⟧ في ⟦Liverpool FC⟧ (2004–2010)',L:W(['Xabi Alonso','Steven Gerrard','Jamie Carragher','Fernando Torres','Pepe Reina','Dirk Kuyt'])}],'UNDER');
t.objectStore('kv').put({'p:1':{k:'p:1',kind:'player',id:'1',name:'Xabi Alonso',ph:'',at:1,st:[{n:'Real Sociedad',id:'681',y:0},{n:'SD Eibar',id:'1533',y:2000,loan:1},{n:'Real Sociedad',id:'681',y:2001},{n:'Liverpool FC',id:'31',y:2004},{n:'Real Madrid',id:'418',y:2009},{n:'Bayern Munich',id:'27',y:2014},{n:'Retired',y:2017,end:'r'}]}},'favCar');
await new Promise(z=>t.oncomplete=z);d.close()});
await p.addScriptTag({path:'/home/user/work/out.js'});await p.waitForTimeout(1500);
await p.evaluate(()=>{[...document.querySelectorAll('html > *, body *')].forEach(e=>{if(e.shadowRoot&&e.id!=='tm-learn')e.style.display='none'});window.__TMLEARN(()=>{})});await p.waitForTimeout(1200);
const R=f=>p.evaluate(f);const sh="document.getElementById('tm-learn').shadowRoot";
const fc=await R(()=>{const s=document.getElementById('tm-learn').shadowRoot;const c=[...s.querySelectorAll('.card')].find(x=>/ملفات أهم/.test(x.textContent));return c?c.innerText:'NONE'});console.log(dev,'files:',fc.replace(/\n/g,' | ').slice(0,300));
await R(()=>{const s=document.getElementById('tm-learn').shadowRoot;const c=[...s.querySelectorAll('.card')].find(x=>/ملفات أهم/.test(x.textContent));c.querySelector('.chip').click()});await p.waitForTimeout(400);
const rd=await R(()=>document.getElementById('tm-learn').shadowRoot.querySelector('.in').innerText);console.log('read:',rd.replace(/\n/g,' | ').slice(0,1400));
await p.screenshot({path:SP+dev.replace(' ','_')+'_pf.png'});
await p.keyboard.press('Enter');await p.waitForTimeout(200);
for(let i=0;i<40;i++){const t=await R(()=>document.getElementById('tm-learn').shadowRoot.querySelector('.in').innerText);if(/من أول مرة/.test(t)){console.log('res:',t.replace(/\n/g,' | ').slice(0,120));break}await p.keyboard.press('Space');await p.waitForTimeout(40);await p.keyboard.press('KeyJ');await p.waitForTimeout(40)}
console.log(dev,'ERR',JSON.stringify(errs));await ctx.close()}
await b.close()})();
