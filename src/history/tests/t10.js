const {chromium,devices}=require('playwright');const SP=__dirname+'/';
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({...devices['iPhone 13']});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('https://www.transfermarkt.com/**',r=>r.fulfill({contentType:'text/html',body:'<html><head><meta name=viewport content="width=device-width,initial-scale=1"></head><body><p>x</p></body></html>'}));await p.goto('https://www.transfermarkt.com/');
await p.evaluate(async()=>{const db=await new Promise(r=>{const q=indexedDB.open('tm-viewer',2);q.onupgradeneeded=()=>{const d=q.result;d.createObjectStore('tours',{keyPath:'key'});d.createObjectStore('idx',{keyPath:'key'});d.createObjectStore('assets')};q.onsuccess=()=>r(q.result)});
 const T=n=>({id:n,name:n});const xi=a=>a.map(n=>({name:n}));
 const fin={id:9,date:'1999-05-26',round:'Final',home:T('Manchester United'),away:T('Bayern Munich'),score:{ft:[2,1]},goals:[{p:{name:'Teddy Sheringham'},min:91},{p:{name:'Ole Gunnar Solskjaer'},min:93},{p:{name:'Mario Basler'},min:6}],cards:[],subs:[],
  lineups:{home:{coach:{name:'Alex Ferguson'},starters:xi(['Peter Schmeichel','Gary Neville','Jaap Stam','Ronny Johnsen','Denis Irwin','David Beckham','Nicky Butt','Ryan Giggs','Jesper Blomqvist','Dwight Yorke','Andy Cole'])},away:{coach:{name:'Ottmar Hitzfeld'},starters:xi(['Oliver Kahn','Markus Babbel','Lothar Matthäus','Thomas Linke','Samuel Kuffour','Michael Tarnat','Stefan Effenberg','Jens Jeremies','Mario Basler','Carsten Jancker','Alexander Zickler'])}}};
 const r={key:'CL-1998',data:{meta:{id:'CL',slug:'uefa-champions-league',season:'1998',seasonLabel:'98/99'},matches:[{id:1,date:'1999-04-21',round:'Semi-Finals',home:T('Juventus'),away:T('Manchester United'),score:{ft:[2,3]},goals:[],cards:[],subs:[]},fin],groups:[],rounds:[]}};
 const t=db.transaction(['tours','idx'],'readwrite');t.objectStore('tours').put(r);t.objectStore('idx').put({key:r.key,data:{meta:r.data.meta,matches:r.data.matches.map(m=>({id:m.id,date:m.date})),light:1}});await new Promise(x=>t.oncomplete=x)});
await p.addScriptTag({path:'/home/claude/work/out.js'});await p.waitForTimeout(1500);
await p.evaluate(()=>window.__TMED.rec('CL'));await p.waitForTimeout(2500);
const click=t=>p.evaluate(t=>{const r=document.getElementById('tm-hist').shadowRoot;const el=[...r.querySelectorAll('button')].find(x=>x.innerText.includes(t));el.click()},t);
await click('1990s');await p.waitForTimeout(500);
const tx=await p.evaluate(()=>document.getElementById('tm-hist').shadowRoot.querySelector('.sh').innerText);const i=tx.indexOf('1998/99');console.log(tx.slice(0,300),'\n....\n',tx.slice(i-20,i+1800));
await click('وضع الحفظ');await p.waitForTimeout(400);await p.evaluate(()=>{const r=document.getElementById('tm-hist').shadowRoot;const h=[...r.querySelectorAll('h3')].find(x=>x.innerText.includes('1998/99'));h.scrollIntoView()});await p.screenshot({path:SP+'rec.png'});
console.log('ERR',errs);await b.close()})();
