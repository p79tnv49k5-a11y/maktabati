const {chromium,devices}=require('playwright');const SP='/home/user/tests/';
(async()=>{const b=await chromium.launch();
for(const dev of ['iPhone 13','iPad Mini']){const ctx=await b.newContext({...devices[dev]});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('https://www.transfermarkt.com/**',r=>r.fulfill({contentType:'text/html',body:'<html><head><meta name=viewport content="width=device-width,initial-scale=1"></head><body><p>x</p></body></html>'}));await p.goto('https://www.transfermarkt.com/');
await p.evaluate(async()=>{const d=await new Promise(r=>{const q=indexedDB.open('tm-30',2);q.onupgradeneeded=()=>{['bank','kv','img'].forEach(n=>q.result.createObjectStore(n))};q.onsuccess=()=>r(q.result)});const t=d.transaction(['kv'],'readwrite');
const A={n:'Arsenal',id:'11'},AY={n:'Arsenal U18',id:'9999'},C={n:'Chelsea',id:'631'};const s=(c,y,d,x)=>Object.assign({n:c.n,id:c.id,y,d},x||{});
const CL={'1':{name:'Ashley Cole',st:[s(AY,0),s(A,1999,'1999-07-01'),s(C,2006,'2006-08-31'),s({n:'AS Roma',id:'12'},2014,'2014-07-15')]},
'2':{name:'Cesc Fàbregas',st:[s(AY,2003,'2003-09-01'),s(A,2004,'2004-07-01'),s({n:'Barcelona',id:'131'},2011,'2011-08-15'),s(C,2014,'2014-07-12'),s({n:'Monaco',id:'162'},2019,'2019-01-11')]},
'3':{name:'Youth Guy',st:[s(AY,2010,'2010-07-01'),s(C,2012,'2012-07-01'),s({n:'Without Club'},2015,'2015-07-01',{end:'w'})]},
'4':{name:'Frank Lampard',st:[s({n:'West Ham',id:'379'},0),s(C,2001,'2001-07-03'),s({n:'Man City',id:'281'},2014,'2014-07-24'),s({n:'Retired'},2017,'2017-02-01',{end:'r'})]},
'5':{name:'Didier Drogba',st:[s({n:'Marseille',id:'244'},0),s(C,2004,'2004-07-20'),s({n:'Shanghai Shenhua',id:'1'},2012,'2012-07-01')]},
'6':{name:'Arjen Robben',st:[s({n:'PSV',id:'383'},0),s(C,2004,'2004-07-01'),s({n:'Real Madrid',id:'418'},2007,'2007-08-22')]}};
for(let i=0;i<25;i++)CL[String(100+i)]={name:'Filler '+i,st:[s({n:'Club '+i,id:String(500+i)},2010,'2010-07-01')]};
t.objectStore('kv').put(CL,'carLive');t.objectStore('kv').put({'Chelsea':{L:[{name:'José Mourinho',from:'Jun 2, 2004',to:'Sep 20, 2007'}]}},'coachHist');
await new Promise(z=>t.oncomplete=z);d.close()});
await p.addScriptTag({path:'/home/user/work/out.js'});await p.waitForTimeout(1500);
await p.evaluate(()=>{[...document.querySelectorAll('html > *, body *')].forEach(e=>{if(e.shadowRoot&&e.id!=='tm-learn')e.style.display='none'});window.__TMLEARN(()=>{})});await p.waitForTimeout(1000);
const R=f=>p.evaluate(f);const txt=()=>R(()=>document.getElementById('tm-learn').shadowRoot.querySelector('.in').innerText.replace(/\n/g,' | '));
const clickB=re=>p.evaluate(re=>{const b=[...document.getElementById('tm-learn').shadowRoot.querySelectorAll('button')].find(x=>new RegExp(re).test(x.textContent));if(!b)throw Error('nobtn '+re);b.click()},re);
const type=(i,v)=>p.evaluate(([i,v])=>{const s=document.getElementById('tm-learn').shadowRoot;const inp=s.querySelectorAll('input')[i];inp.value=v;inp.oninput();const c=inp.parentNode.querySelector('.chip');if(!c)throw Error('nosug '+v);c.click()},[i,v]);
await clickB('تدريب حر');await p.waitForTimeout(800);console.log(dev,'home:',(await txt()).slice(0,200));
await type(0,'arsenal');await type(1,'chel');await clickB('طلّع');await p.waitForTimeout(300);await clickB('اعرض الجواب');await p.waitForTimeout(300);console.log('c2:',await txt());
await clickB('سؤال ثاني');await p.waitForTimeout(300);await clickB('دربهم مدرب');await p.waitForTimeout(300);await type(0,'mour');await clickB('طلّع');await p.waitForTimeout(300);await clickB('اعرض الجواب');console.log('co:',await txt());
await clickB('سؤال ثاني');await p.waitForTimeout(300);await clickB('لعبوا مع لاعب');await p.waitForTimeout(300);await type(0,'lampard');await clickB('طلّع');await p.waitForTimeout(300);await clickB('اعرض الجواب');console.log('mt:',await txt());
await p.screenshot({path:SP+dev.replace(' ','_')+'_free.png'});
await clickB('اختبر حالك بوقت');await p.waitForTimeout(300);await p.keyboard.press('Space');await p.waitForTimeout(200);await R(()=>{const s=document.getElementById('tm-learn').shadowRoot;[...s.querySelectorAll('.chip')].slice(0,2).forEach(c=>c.click())});await clickB('احسب');await p.waitForTimeout(300);console.log('res:',(await txt()).slice(0,200));
await clickB('إنت اسألني').catch(e=>console.log('rnd btn?',e.message));
console.log(dev,'ERR',JSON.stringify(errs));await ctx.close()}
await b.close()})();
