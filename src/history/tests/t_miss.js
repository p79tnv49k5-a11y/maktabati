const {chromium,devices}=require('playwright');const OUT=process.env.OUT||'/home/user/work/out.js',SP='/tmp/';
(async()=>{const b=await chromium.launch();
for(const dev of ['iPhone 13','iPad Mini']){const ctx=await b.newContext({...devices[dev]});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(()=>{window.__SAID=[];class U{constructor(t){this.text=t}}window.SpeechSynthesisUtterance=U;const SS={speak(u){window.__SAID.push(u.text);u.onstart&&u.onstart();setTimeout(()=>u.onend&&u.onend(),20)},cancel(){},pause(){},resume(){},getVoices(){return [{name:'Majed',lang:'ar-SA',voiceURI:'m',localService:true}]},addEventListener(){}};Object.defineProperty(window,'speechSynthesis',{value:SS,configurable:true})});
 await p.route('https://www.transfermarkt.com/**',r=>r.fulfill({contentType:'text/html',body:'<html><head><meta name=viewport content="width=device-width,initial-scale=1"></head><body><p>x</p></body></html>'}));
 await p.goto('https://www.transfermarkt.com/');
 await p.evaluate(async()=>{const now=Date.now(),D=864e5;const M={
  'now:co:11':{q:'مين مدرب أرسنال هلّق؟',a:'ميكيل أرتيتا',src:'⚡ الموسم الحالي',n:2,box:0,done:0,due:now-36e5,at:now-D},
  'q30:CL3':{q:'مين سجّل بنهائي دوري الأبطال 2005؟',a:'مالديني، كريسبو 2، جيرارد، سميتشر، ألونسو',x:'ليفربول رجعت من 3-0',src:'🎯 تحدي 30',n:1,box:1,done:0,due:now-1000,at:now-3*D},
  'ln:u1:c|1954':{q:'مين بطل كأس العالم 1954؟',a:'ألمانيا الغربية',src:'🧠 مسار الحفظ',n:1,box:0,done:0,due:now+D,at:now},
  'sq:FIWC:7':{q:'كأس العالم 1998 · مين هداف البطولة؟',a:'دافور شوكر (6)',src:'🧠 اختبار البطولة',n:3,box:2,done:0,due:now+5*D,at:now},
  'now:gk2:11':{q:'مين الحارس الاحتياط بأرسنال؟',a:'كيبا أريزابالاغا',src:'⚡ الموسم الحالي',n:1,box:3,done:1,due:0,fin:now-D,at:now-D}};
  const d=await new Promise(r=>{const q=indexedDB.open('tm-30',2);q.onupgradeneeded=()=>{['bank','kv','img'].forEach(n=>q.result.createObjectStore(n))};q.onsuccess=()=>r(q.result)});const t=d.transaction('kv','readwrite');t.objectStore('kv').put(M,'missBook');t.objectStore('kv').put({'CL3':{b:0,bad:2,ok:0,due:0},'WC1':{b:1,bad:1,ok:1,due:0},'WC2':{b:4,bad:1,ok:5,due:0}},'srs');await new Promise(z=>t.oncomplete=z);d.close()});
 await p.addScriptTag({path:OUT});await p.waitForTimeout(1200);
 await p.evaluate(()=>{[...document.querySelectorAll('body *, html > *')].forEach(e=>{if(e.shadowRoot)e.style.display='none'});window.__TMMISSOPEN(()=>{window.__BACK=1})});await p.waitForTimeout(700);
 const R=s=>p.evaluate(s=>{const R=document.getElementById('tm-missbook').shadowRoot;return eval(s)},s);
 console.log(dev,'STAT',await R("R.querySelector('.stat').innerText.replace(/\\n/g,' | ')"));
 console.log('CHIPS',await R("R.querySelector('.chips').innerText.replace(/\\n/g,' | ')"));
 console.log('BODY',await R("R.querySelector('.in').innerText.slice(0,900).replace(/\\n+/g,' | ')"));
 await p.screenshot({path:SP+dev.replace(/ /g,'_')+'_miss.png'});
 // reveal + ✅ on first due item (q30:CL3 has n=1, now:co:11 n=2 → first is now:co:11)
 await R("R.querySelector('details.sec .it .hid').click()");await p.waitForTimeout(100);
 console.log('REV',await R("R.querySelector('details.sec .it').innerText.replace(/\\n+/g,' | ')"));
 await R("R.querySelector('details.sec .it .ac button.ok').click()");await p.waitForTimeout(500);
 console.log('AFTER1',await R("R.querySelector('.stat').innerText.replace(/\\n/g,' | ')"));
 // review session for the remaining due one
 await R("[...R.querySelectorAll('.top button')].find(x=>/راجع/.test(x.textContent)).click()");await p.waitForTimeout(200);
 console.log('RQ',await R("R.querySelector('.qb').innerText.replace(/\\n+/g,' | ')"));
 await R("[...R.querySelectorAll('.qb button')].find(x=>/الجواب/.test(x.textContent)).click()");await p.waitForTimeout(100);
 console.log('RA',await R("R.querySelector('.qb .aa').textContent+' / '+R.querySelector('.qb .xx').textContent"));
 await p.screenshot({path:SP+dev.replace(/ /g,'_')+'_missq.png'});
 await R("[...R.querySelectorAll('.qb button')].find(x=>/ما عرفتها/.test(x.textContent)).click()");await p.waitForTimeout(400);
 console.log('FIN',await R("R.querySelector('.qb').innerText.replace(/\\n+/g,' | ')"));
 await R("[...R.querySelectorAll('.qb button')].find(x=>/سكّر/.test(x.textContent)).click()");await p.waitForTimeout(500);
 console.log('AFTER2',await R("R.querySelector('.stat').innerText.replace(/\\n/g,' | ')"));
 const st=await p.evaluate(async()=>{window.__TMMISS.reload();const L=await window.__TMMISS.list();return L.map(x=>x.key+':box'+x.box+':n'+x.n+':'+(x.done?'done':Math.round((x.due-Date.now())/36e5)+'h')).join(' ')});console.log('STATE',st);
 // filter + done section + undo
 await R("[...R.querySelectorAll('.chips button')].find(x=>/الموسم الحالي/.test(x.textContent)).click()");await p.waitForTimeout(200);
 console.log('FILTER',await R("R.querySelector('.stat').innerText.replace(/\\n/g,' | ')"));
 await R("const d=[...R.querySelectorAll('details.sec')].pop();d.open=true");await p.waitForTimeout(200);
 console.log('DONE',await R("[...R.querySelectorAll('details.sec')].pop().innerText.replace(/\\n+/g,' | ').slice(0,300)"));
 // hooks: ⚡ add + early correct shouldn't advance
 console.log('EARLY',JSON.stringify(await p.evaluate(async()=>{await window.__TMMISS.add('t:x',{q:'سؤال',a:'جواب',src:'⚡ الموسم الحالي'});const a=await window.__TMMISS.hit('t:x',true);return [a.box,Math.round((a.due-Date.now())/36e5)]})));
 // listen
 await R("[...R.querySelectorAll('.chips button')].find(x=>/الكل/.test(x.textContent)).click()");await p.waitForTimeout(200);
 console.log('EMPTYDUE',await R("R.querySelector('details.sec').innerText.slice(0,120).replace(/\\n+/g,' | ')"));
 await R("[...R.querySelectorAll('.top button')].find(x=>/رجوع/.test(x.textContent)).click()");console.log('BACK',await p.evaluate(()=>window.__BACK));
 console.log('ERR',errs);await ctx.close()}
await b.close()})();
