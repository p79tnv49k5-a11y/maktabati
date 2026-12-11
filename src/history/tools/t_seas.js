const {chromium,devices}=require('playwright');const OUT=process.argv[2],M='/home/user/work/tmock/',fs=require('fs');
(async()=>{const b=await chromium.launch();
for(const dev of ['iPhone 13','iPad Mini']){const ctx=await b.newContext({...devices[dev]});const p=await ctx.newPage();const errs=[],hits=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('https://www.transfermarkt.com/**',r=>{const u=r.request().url();hits.push(u.replace('https://www.transfermarkt.com',''));let body='<html><body><p>x</p></body></html>';
 if(/\/erfolge\/pokalwettbewerb\/COPA/.test(u))body=fs.readFileSync(M+'copa_erf.html','utf8');else if(/\/startseite\/pokalwettbewerb\/COPA/.test(u))body=fs.readFileSync(M+'copa.html','utf8');
 r.fulfill({contentType:'text/html',body})});
await p.goto('https://www.transfermarkt.com/copa-america/startseite/pokalwettbewerb/COPA');
await p.addScriptTag({path:OUT});await p.waitForTimeout(1500);
const r=await p.evaluate(async()=>{const roots=[document,...[...document.querySelectorAll('*')].filter(e=>e.shadowRoot).map(e=>e.shadowRoot)];
 let ms=null,R0=null;for(const R of roots){const x=R.querySelector('#ms');if(x){ms=x;R0=R}}if(!ms)return 'noms';ms.click();
 for(let i=0;i<40;i++){await new Promise(r=>setTimeout(r,250));const t=R0.querySelector('#sl').innerText;if(!/جاري/.test(t))break}
 const L=[...R0.querySelectorAll('#s-items label')].map(l=>l.textContent.trim());return L.length+' | '+L.join(' ')});
console.log(dev,r);console.log('hits',hits.slice(1).join(' , '));console.log('ERR',errs);await ctx.close()}
await b.close()})();
