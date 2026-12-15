// خريطة القارئ: كل جملة لازم تضوّي سطرها هي، والكبس وهو شغّال بينقل
const {chromium,devices}=require('playwright');const OUT='/home/user/work/out.js';
(async()=>{const b=await chromium.launch();
for(const dev of ['iPhone 13','iPad Mini']){const ctx=await b.newContext({...devices[dev]});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{window.__SAID=[];class U{constructor(t){this.text=t}}window.SpeechSynthesisUtterance=U;let q=[],busy=false;const run=()=>{if(busy||!q.length)return;busy=true;const u=q.shift();u.onstart&&u.onstart();window.__SAID.push(u.text);setTimeout(()=>{busy=false;u.onend&&u.onend();run()},window.__SPD||300)};Object.defineProperty(window,'speechSynthesis',{value:{speak(u){q.push(u);run()},cancel(){q=[];busy=false},pause(){},resume(){},getVoices:()=>[],speaking:false,paused:false,addEventListener(){}},configurable:true})});
await p.route('https://www.transfermarkt.com/**',r=>r.fulfill({contentType:'text/html',body:'<html><head><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"></head><body><div id=st><ul><li>البرازيل بطل.</li><li>بيليه هدّاف.</li><li>جيرزينيو سجّل بكل مباراة.</li><li>إيطاليا وألمانيا 4–3.</li><li>زاغالو مدرب.</li></ul></div></body></html>'}));
await p.goto('https://www.transfermarkt.com/');await p.addScriptTag({path:OUT});await p.waitForTimeout(300);
await p.evaluate(()=>window.__TMREAD.play([document.getElementById('st')],{title:'t'}));await p.waitForTimeout(150);
const D=await p.evaluate(()=>window.__TMREAD.dbg().map(([q,m])=>q.slice(0,6)+'→'+m.split(': ')[1].slice(0,6)));
const ok=D.every(x=>{const [a,c]=x.split('→');return a===c});console.log(dev,'map',ok?'OK':'BAD',D.join(' | '));
await p.evaluate(()=>{window.__SAID=[];const li=document.querySelectorAll('#st li')[3];li.click()});await p.waitForTimeout(250);
console.log(dev,'tap',await p.evaluate(()=>window.__SAID[0]),'hl',await p.evaluate(()=>{const e=[...document.querySelectorAll('li')].find(x=>/255, 213, 79/.test(x.style.background));return e&&e.textContent}));
await p.evaluate(()=>{window.__SAID=[];document.querySelector('#st ul').dispatchEvent(new MouseEvent('click',{bubbles:true,clientX:20,clientY:document.querySelectorAll('#st li')[1].getBoundingClientRect().top+3}))});await p.waitForTimeout(250);
console.log('ERR',errs);await ctx.close()}await b.close()})();
