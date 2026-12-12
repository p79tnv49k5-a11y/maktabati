const {chromium,devices}=require('playwright');const fs=require('fs');const OUT='/home/user/work/out.js',SP='/home/user/tests/';const SC=fs.readFileSync('/tmp/tmp_tm/scorer.html','utf8'),TB=fs.readFileSync('/tmp/tmp_tm/table.html','utf8'),CB=fs.readFileSync('/tmp/tmp_tm/club.html','utf8');
(async()=>{const b=await chromium.launch();
for(const dev of ['iPhone 13','iPad Mini']){const ctx=await b.newContext({...devices[dev]});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));let hits=[];
await p.route('https://www.transfermarkt.com/**',r=>{const u=r.request().url();if(/\/tabelle\//.test(u)){hits.push('T');return r.fulfill({contentType:'text/html',body:TB})}if(/\/startseite\/verein\//.test(u)){hits.push('C');return r.fulfill({contentType:'text/html',body:CB})}if(/scorerliste/.test(u)){hits.push(u.replace('https://www.transfermarkt.com',''));return r.fulfill({contentType:'text/html',body:/KLUB/.test(u)?'<html><body>nothing</body></html>':SC})}return r.fulfill({contentType:'text/html',body:'<html><head><meta name=viewport content="width=device-width,initial-scale=1"></head><body><p>x</p></body></html>'})});
await p.goto('https://www.transfermarkt.com/');await p.evaluate(async()=>{const d=await new Promise(r=>{const q=indexedDB.open('tm-30',2);q.onupgradeneeded=()=>{['bank','kv','img'].forEach(n=>q.result.createObjectStore(n))};q.onsuccess=()=>r(q.result)});const t=d.transaction('kv','readwrite');t.objectStore('kv').put([{k:'GB1',nm:'الدوري الإنجليزي (تجربة)',cup:false}],'topNowX');await new Promise(z=>t.oncomplete=z);d.close()});await p.addScriptTag({path:OUT});await p.waitForTimeout(1500);
await p.evaluate(()=>{[...document.querySelectorAll('body *, html > *')].forEach(e=>{if(e.shadowRoot)e.style.display='none'});window.__TMTOPNOW(()=>{})});await p.waitForTimeout(800);
await p.evaluate(()=>{const R=document.getElementById('tm-topnow').shadowRoot;const d=[...R.querySelectorAll('details.ct')].pop();d.open=true;[...d.querySelectorAll('button')].find(x=>/اجمع/.test(x.textContent)).click()});
for(let i=0;i<90;i++){await p.waitForTimeout(1000);const t=await p.evaluate(()=>document.getElementById('tm-topnow').shadowRoot.querySelector('.log').textContent);if(/خلص/.test(t))break}
console.log(dev,'hits',hits.join(' , '));
console.log(await p.evaluate(()=>document.getElementById('tm-topnow').shadowRoot.querySelector('.log').innerText));
await p.evaluate(()=>{const R=document.getElementById('tm-topnow').shadowRoot;const d=[...R.querySelectorAll('details.ct')].pop();d.open=true;d.querySelectorAll('details.cy').forEach(x=>x.open=true);d.scrollIntoView()});await p.waitForTimeout(600);
console.log(await p.evaluate(()=>{const R=document.getElementById('tm-topnow').shadowRoot;return [...R.querySelectorAll('details.ct')].pop().innerText.slice(0,500)}));
await p.screenshot({path:SP+dev.replace(' ','_')+'_top.png'});
console.log('ERR',errs);await ctx.close()}
await b.close()})();
