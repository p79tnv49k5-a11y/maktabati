const {chromium,devices}=require('playwright');const SP=__dirname+'/';
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({...devices['iPad Mini']});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push('C:'+m.text())});
await p.route('https://www.transfermarkt.com/**',r=>r.fulfill({contentType:'text/html',body:'<html><head><meta name=viewport content="width=device-width,initial-scale=1"></head><body><p>x</p></body></html>'}));await p.goto('https://www.transfermarkt.com/');
await p.evaluate(async()=>{const db=await new Promise(r=>{const q=indexedDB.open('tm-viewer',2);q.onupgradeneeded=()=>{const d=q.result;d.createObjectStore('tours',{keyPath:'key'});d.createObjectStore('idx',{keyPath:'key'});d.createObjectStore('assets')};q.onsuccess=()=>r(q.result)});
 const T=(n,id)=>({id,name:n});const mk=(id,slug,season,lab,ms)=>({key:id+'-'+season,data:{meta:{id,slug,season:String(season),seasonLabel:lab,name:id},matches:ms,groups:[],rounds:[]}});
 const M=(i,d,r,a,b,x,y)=>({id:i,date:d,round:r,home:T(a,a),away:T(b,b),score:{ft:[x,y]},goals:[],cards:[],subs:[]});
 const recs=[mk('AFAC','afc-asian-cup',1956,'1956',[M(1,'1956-09-01','Final Round','South Korea','Israel',2,1),M(2,'1956-09-05','Final Round','Hong Kong','Vietnam',2,2)]),
  mk('AFAC','afc-asian-cup',1960,'1960',[M(3,'1960-10-14','Final Round','South Korea','Vietnam',5,1)]),
  mk('GB1','premier-league',2020,'20/21',[M(4,'2020-09-12','1.Matchday','Fulham','Arsenal',0,3)]),mk('GB1','premier-league',2023,'23/24',[M(5,'2023-08-11','1.Matchday','Burnley','Man City',0,3)])];
 const t=db.transaction(['tours','idx'],'readwrite');recs.forEach(r=>{t.objectStore('tours').put(r);t.objectStore('idx').put({key:r.key,data:{meta:r.data.meta,matches:r.data.matches.map(m=>({id:m.id,date:m.date})),light:1}})});await new Promise(r=>t.oncomplete=r)});
await p.addScriptTag({path:'/home/claude/work/out.js'});await p.waitForTimeout(1500);
const idx=await p.evaluate(()=>window.__TMTOURIDX&&window.__TMTOURIDX());console.log(JSON.stringify(idx));
await p.evaluate(()=>window.__TMTOUROPEN('AFAC-1956'));await p.waitForTimeout(1500);
await p.screenshot({path:SP+'v1.png'});
const r=await p.evaluate(()=>{const roots=[document,...[...document.querySelectorAll('*')].filter(e=>e.shadowRoot).map(e=>e.shadowRoot)];for(const R of roots){const d=[...R.querySelectorAll('details')].find(x=>x.innerText.includes('شو ناقص'));if(d){d.open=true;return new Promise(res=>setTimeout(()=>res(d.innerText),300))}}return 'nodet'});console.log(r);
console.log(await p.evaluate(()=>{const roots=[document,...[...document.querySelectorAll('*')].filter(e=>e.shadowRoot).map(e=>e.shadowRoot)];for(const R of roots){const a=R.querySelector('#app');if(a)return a.innerText.slice(0,3000)}return 'noapp'}));
await p.screenshot({path:SP+'v2.png'});console.log('ERR',errs);await b.close()})();
