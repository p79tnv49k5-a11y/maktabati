const {chromium,devices}=require('playwright');(async()=>{const b=await chromium.launch();
for(const dev of ['iPhone 13','iPad Mini']){const ctx=await b.newContext({...devices[dev]});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('https://img.a.transfermarkt.technology/**',r=>r.fulfill({status:404,body:''}));await p.route('https://www.transfermarkt.com/**',r=>r.fulfill({contentType:'text/html',body:'<html><head><meta name=viewport content="width=device-width,initial-scale=1"></head><body>x</body></html>'}));
await p.goto('https://www.transfermarkt.com/');
await p.evaluate(async()=>{const now=Date.now();const S={GB1:{at:now,sid:'2026',se:'26/27',g:[],a:[],k:[],ta:[{r:1,c:'Arsenal FC',id:'11',p:37,co:'Mikel Arteta',coid:'5672'},{r:2,c:'Chelsea FC',id:'631',p:30,co:'Enzo Maresca',coid:'1'}]}};const CS={'GB1:11':{at:now,sid:'2026',L:[['433177','Bukayo Saka','7','Right Winger',3,6,7,599,'England'],['325443','Viktor Gyökeres','14','Centre-Forward',10,1,16,1300,'Sweden']]}};
 const M={'q30:CL3':{q:'مين سجّل بنهائي دوري الأبطال 2005؟',a:'مالديني، كريسبو، جيرارد',src:'🎯 تحدي 30',n:1,box:0,done:0,due:now,at:now}};
 const d=await new Promise(r=>{const q=indexedDB.open('tm-30',2);q.onupgradeneeded=()=>{['bank','kv','img'].forEach(n=>q.result.createObjectStore(n))};q.onsuccess=()=>r(q.result)});const t=d.transaction('kv','readwrite');t.objectStore('kv').put(S,'topNow');t.objectStore('kv').put(CS,'nowClub');t.objectStore('kv').put(M,'missBook');t.objectStore('kv').put({'28003':{name:'Lionel Messi',st:[]}},'carLive');await new Promise(z=>t.oncomplete=z);d.close()});
await p.addScriptTag({path:'/home/user/work/out.js'});await p.waitForTimeout(1000);
await p.evaluate(()=>{[...document.querySelectorAll('body *, html > *')].forEach(e=>{if(e.shadowRoot)e.style.display='none'});window.__TMPSEARCH(()=>{window.__BACK=1})});await p.waitForTimeout(500);
const R=s=>p.evaluate(s=>{const R=document.getElementById('tm-psearch').shadowRoot;return eval(s)},s);
console.log(dev,'EMPTY',(await R("R.querySelector('.in').innerText")).slice(0,200).replace(/\n+/g,' | '));
for(const q of ['مارادونا','يد الإله','Saka','أرتيتا','تشيلسي','2005','مالديني','ريمونتادا']){const t0=Date.now();await R("const i=R.querySelector('input');i.value="+JSON.stringify(q)+";i.dispatchEvent(new Event('input'))");await p.waitForTimeout(q==='مارادونا'?1500:700);
 console.log('Q',q,(Date.now()-t0)+'ms',(await R("R.querySelector('.in').innerText")).replace(/\n+/g,' | ').slice(0,520))}
await p.screenshot({path:'/tmp/'+dev.replace(/ /g,'_')+'_search.png'});
await R("const i=R.querySelector('input');i.value='مارادونا';i.dispatchEvent(new Event('input'))");await p.waitForTimeout(800);
await p.screenshot({path:'/tmp/'+dev.replace(/ /g,'_')+'_search2.png'});
// open an edition
await R("R.querySelector('.ent .yb').click()");await p.waitForTimeout(1200);
console.log('OPENED host hidden:',await p.evaluate(()=>document.getElementById('tm-psearch').style.display),'modal:',await p.evaluate(()=>{const hs=[...document.querySelectorAll('body *, html > *')].filter(e=>e.shadowRoot&&e.id!=='tm-psearch'&&e.style.display!=='none');return hs.map(h=>h.id||h.tagName).join(',')}));
console.log('ERR',errs);await ctx.close()}
await b.close()})();
