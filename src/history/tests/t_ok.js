const {chromium,devices}=require('playwright');const OUT='/home/user/work/out.js',SP='/home/user/tests/';
(async()=>{const b=await chromium.launch();
for(const dev of ['iPhone 13','iPad Mini']){const ctx=await b.newContext({...devices[dev]});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('https://www.transfermarkt.com/**',r=>r.fulfill({contentType:'text/html; charset=utf-8',body:'<html><head><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"></head><body><p>x</p></body></html>'}));
await p.goto('https://www.transfermarkt.com/');
await p.evaluate(async()=>{const d=await new Promise(r=>{const q=indexedDB.open('tm-30',2);q.onupgradeneeded=()=>{['bank','kv','img'].forEach(n=>q.result.createObjectStore(n))};q.onsuccess=()=>r(q.result)});const t=d.transaction(['kv','bank'],'readwrite');const now=Date.now();
 const fill=n=>Array.from({length:n},(_,i)=>({id:String(900+i),name:'Filler Player '+i,pos:'Centre-Back',nat:'Saudi Arabia'}));
 t.objectStore('kv').put({'Al-Nassr FC':{at:now,lg:'Saudi Pro League',far:'SA1',ct:'Saudi Arabia',cid:'18544',L:[{id:'8198',name:'Cristiano Ronaldo',pos:'Centre-Forward',nat:'Portugal'},{id:'3332',name:'Wayne Rooney',pos:'Centre-Forward',nat:'England'},{id:'68290',name:'Neymar',pos:'Left Winger',nat:'Brazil'}].concat(fill(10))},'Old FC':{at:now-100*864e5,lg:'Saudi Pro League',far:'SA1',ct:'Saudi Arabia',cid:'1',L:[{id:'28003',name:'Lionel Messi',pos:'Right Winger',nat:'Argentina'}].concat(fill(11))}},'squadCur');
 t.objectStore('kv').put({'3332':{at:now,st:[{n:'Everton FC',id:'29',y:'2002'},{n:'Manchester United',id:'985',y:'2004'},{n:'Retired',end:'r',y:'2018'}]},'68290':{at:now+5000,st:[{n:'Santos FC',id:'221',y:'2009'},{n:'FC Barcelona',id:'131',y:'2013'},{n:'Santos FC',id:'221',y:'2025'}]}},'carLive');
 t.objectStore('kv').put({xp:0,days:{},best:{},snd:1,tmr:15,bad:{CL0:{at:now}}},'st');
 const decks=[];['CL','WC','AC','CAR','GC'].forEach(id=>{const qs=[];for(let i=0;i<20;i++)qs.push({i:id+i,d:id,k:'b',c:'x',q:id+' سؤال '+i,a:'ج'+i,v:1});t.objectStore('bank').put(qs,id);decks.push({id,name:id,grp:'comp',ids:qs.map(q=>q.i)})});t.objectStore('kv').put({v:0,decks},'meta');
 await new Promise(z=>t.oncomplete=z);d.close()});
await p.addScriptTag({path:OUT});await p.waitForTimeout(2500);
const find=`(()=>{for(const e of document.querySelectorAll('*')){const r=e.shadowRoot;if(r&&r.querySelector('.simhome'))return r}return null})()`;
// pool filter: sim never shows CL0
await p.evaluate(f=>{eval(f).querySelector('.simhome button.go').click()},find);await p.waitForTimeout(600);
const seen=new Set();for(let k=0;k<25;k++){const s=await p.evaluate(f=>{const r=eval(f);const P=r.querySelector('.qp');if(!P||P.querySelector('.sum'))return null;const t=P.querySelector('.qq').textContent;const rv=[...P.querySelectorAll('button')].find(b=>/الجواب/.test(b.textContent));if(rv)rv.click();const ok=P.querySelector('button.ok');if(ok)ok.click();return t},find);if(!s)break;seen.add(s);await p.waitForTimeout(150)}
console.log(dev,'sim saw CL0?',[...seen].some(x=>/^CL سؤال 0$/.test(x.trim())),'n',seen.size);
await p.evaluate(()=>{for(const e of document.querySelectorAll('*')){const r=e.shadowRoot;if(r&&r.querySelector('.qp')){const x=[...r.querySelectorAll('.qp button')].find(b=>/سكّر|خروج|✕/.test(b.textContent));if(x)x.click()}}});
await p.reload();await p.waitForTimeout(500);await p.addScriptTag({path:OUT});await p.waitForTimeout(2500);
const ok=await p.evaluate(()=>{for(const e of document.querySelectorAll('*')){const r=e.shadowRoot;if(!r)continue;const b=[...r.querySelectorAll('button')].find(x=>x.textContent.trim()==='🔄 حدّث الأسئلة');if(b){b.click();return true}}return false});console.log('rebuild btn',ok);
for(let i=0;i<60;i++){await p.waitForTimeout(1000);const has=await p.evaluate(async()=>{const d=await new Promise(r=>{const q=indexedDB.open('tm-30');q.onsuccess=()=>r(q.result)});const m=await new Promise(r=>{const q=d.transaction('kv').objectStore('kv').get('meta');q.onsuccess=()=>r(q.result)});d.close();return m&&m.v?m.decks.length:0});if(has)break}
const w=await p.evaluate(async()=>{const d=await new Promise(r=>{const q=indexedDB.open('tm-30');q.onsuccess=()=>r(q.result)});const keys=await new Promise(r=>{const q=d.transaction('bank').objectStore('bank').getAllKeys();q.onsuccess=()=>r(q.result)});const out=[];for(const k of keys.filter(k=>/WHERE/.test(k))){const v=await new Promise(r=>{const q=d.transaction('bank').objectStore('bank').get(k);q.onsuccess=()=>r(q.result)});(v||[]).forEach(q=>out.push(q.q+' => '+q.a))}d.close();return out});
console.log('WHERE',JSON.stringify(w));
console.log('ERR',errs);await ctx.close()}
await b.close()})();
