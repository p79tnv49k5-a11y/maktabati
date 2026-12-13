const {chromium,devices}=require('playwright');const OUT='/home/user/work/out.js',SP='/home/user/tests/';
(async()=>{const b=await chromium.launch();
for(const dev of ['iPhone 13','iPad Mini']){const ctx=await b.newContext({...devices[dev]});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>{errs.push('DIALOG');d.dismiss()});
await p.route('https://www.transfermarkt.com/**',r=>{const u=r.request().url();if(/schnellsuche/.test(u))return r.fulfill({contentType:'text/html',body:'<html><body><table class="items"><tr><td class="hauptlink"><a href="/mohamed-salah/profil/spieler/148455" title="Mohamed Salah">Mohamed Salah</a></td><td><a href="/x/startseite/verein/31" title="Liverpool FC">L</a></td><td><img class="flaggenrahmen" title="Egypt"></td></tr></table></body></html>'});return r.fulfill({contentType:'text/html',body:'<html><head><meta name=viewport content="width=device-width,initial-scale=1"></head><body><p>x</p></body></html>'})});
await p.goto('https://www.transfermarkt.com/');await p.evaluate(async()=>{const d=await new Promise(r=>{const q=indexedDB.open('tm-30',2);q.onupgradeneeded=()=>{['bank','kv','img'].forEach(n=>q.result.createObjectStore(n))};q.onsuccess=()=>r(q.result)});const t=d.transaction('kv','readwrite');const s=t.objectStore('kv');s.put({'28003':{kind:'player',id:'28003',name:'Lionel Messi',natD:'الأرجنتين'},'c781':{kind:'coach',id:'781',name:'José Mourinho'}},'favCar');s.put({'8198':{name:'Cristiano Ronaldo',nat:'Portugal'},'28003':{name:'Lionel Messi'},'342229':{name:'Kylian Mbappé'}},'carLive');await new Promise(z=>t.oncomplete=z);d.close()});await p.addScriptTag({path:OUT});await p.waitForTimeout(1500);
await p.evaluate(()=>{[...document.querySelectorAll('body *, html > *')].forEach(e=>{if(e.shadowRoot)e.style.display='none'});window.__TMPSEARCH(()=>{})});await p.waitForTimeout(800);
const R=s=>p.evaluate(s=>{const r=document.getElementById('tm-psearch').shadowRoot;return eval(s)},s);
console.log(dev,'EMPTY:',await R("r.querySelector('.in').innerText.replace(/\\n+/g,' | ')"));
const type=async q=>{await p.evaluate(q=>{const i=document.getElementById('tm-psearch').shadowRoot.querySelector('input');i.value=q;i.dispatchEvent(new Event('input'))},q);await p.waitForTimeout(500)};
await type('ميسي');console.log('AR ميسي:',await R("r.querySelector('.in').innerText.replace(/\\n+/g,' | ')"));
await type('mbap');console.log('mbap:',await R("r.querySelector('.in').innerText.replace(/\\n+/g,' | ')"));
await type('salah');await R("[...r.querySelectorAll('button')].find(x=>/ترانسفيرماركت/.test(x.textContent)).click()");await p.waitForTimeout(4500);console.log('TM:',await R("r.querySelector('.in').innerText.replace(/\\n+/g,' | ')"));
await p.screenshot({path:SP+dev.replace(' ','_')+'_ps.png'});
await R("r.querySelector('.it').click()");await p.waitForTimeout(800);console.log('carv:',await p.evaluate(()=>!!document.getElementById('tm-carv')));
console.log('ERR',errs);await ctx.close()}
await b.close()})();
