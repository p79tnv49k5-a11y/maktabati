const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('https://test.local/**',r=>r.fulfill({contentType:'text/html',body:'<html><body>x</body></html>'}));await p.goto('https://test.local/');await p.addScriptTag({path:'/home/claude/work/out.js'});await p.waitForTimeout(800);
console.log(await p.evaluate(()=>{const E=window.__TMED.edst();const s=E.FIWC.ed[2026];const q=[],d=[];for(const k in E)for(const y in E[k].ed)for(const a of E[k].ed[y].qa||[]){const n=a[0].replace(/\s/g,'');if(q.includes(n))d.push(k+y+' '+a[0]);q.push(n)}return JSON.stringify({rec:s.rec.length,r54:E.FIWC.ed[1954].rec,dup:d,ev:s.ev.length})}));
await p.evaluate(()=>window.__TMED.year(2026,{}));await p.waitForTimeout(800);
console.log(await p.evaluate(()=>{const r=document.getElementById('tm-hist').shadowRoot;r.querySelector('details,button')&&0;const b=[...r.querySelectorAll('button')].find(x=>x.innerText.includes('القصة'));b&&b.click();return r.querySelector('.sh').innerText.match(/🎩[^\n]*/g)}));
console.log(errs);await b.close()})();
