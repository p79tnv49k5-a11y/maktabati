const {chromium,devices}=require('playwright');const OUT='/home/user/work/out.js',SP='/home/user/tests/';
const clubs=[['Arsenal',11],['Chelsea',631],['Liverpool',31],['Man City',281],['Real Madrid',418]];
const card=(i,star,nm,id)=>`<div class="snapcard" data-star="${star}" data-name="${nm}"><div class="snaphd">#${i}</div><div class="frame snapframe"><div>${clubs.slice(0,3+i%3).map((c,j)=>`<div class="step"><span class="number">${j+1}</span><img class="clublogo" src="https://tmssl.akamaized.net/images/wappen/small/${c[1]}.png" alt="شعار ${c[0]}"><div class="info"><div class="name">${c[0]}</div><div class="country">إنجلترا</div></div></div>`).join('')}</div><details class="snapans"><summary>👁 إظهار الإجابة</summary><div class="answer"><h2>${nm}</h2><a href="/x/profil/spieler/${id}" title="Player ${id}">${nm}</a></div></details></div></div>`;
let body='<h1>⚽ مسيرات اللاعبين — GB1</h1><div class="snlgbar"><input type="radio" class="snlg" id="snlgA" name="l" checked></div><div class="snnav"><div class="snrow"><select></select></div></div><div class="vA">';
['أرسنال','تشيلسي','ليفربول',...Array.from({length:17},(_,k)=>'نادي '+k)].forEach((g,gi)=>{body+=`<details class="snapgrp" open><summary>${g} (25)</summary>`;for(let i=1;i<=25;i++)body+=card(i,i%3===1?1:0,(['بوكايو ساكا','ديكلان رايس','مارتن أوديغارد','وليام صليبا','غابرييل','ديفيد رايا'][i-1]||'لاعب '+i)+' '+gi,1000+gi*100+i);body+='</details>'});body+='</div>';
(async()=>{const b=await chromium.launch();
for(const dev of ['iPhone 13','iPad Mini']){const ctx=await b.newContext({...devices[dev]});const p=await ctx.newPage();const errs=[];await p.addInitScript(()=>{window.__SAID=[];class U{constructor(t){this.text=t}}window.SpeechSynthesisUtterance=U;let q=[],busy=false;const run=()=>{if(busy||!q.length)return;busy=true;const u=q.shift();u.onstart&&u.onstart();window.__SAID.push(u.text+' |'+u.rate+'|'+(u.lang||''));setTimeout(()=>{busy=false;u.onend&&u.onend();run()},window.__SPD||60)};const SS={speak(u){q.push(u);run()},cancel(){q=[]},pause(){},resume(){},getVoices(){return [{name:'Majed',lang:'ar-SA',voiceURI:'majed',localService:true},{name:'Tarik',lang:'ar-SA',voiceURI:'tarik'}]},addEventListener(){}};Object.defineProperty(window,'speechSynthesis',{value:SS,configurable:true})});p.on('pageerror',e=>errs.push(e.message));
await p.route('https://www.transfermarkt.com/**',r=>r.fulfill({contentType:'text/html; charset=utf-8',body:'<html><head><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"></head><body>'+body+'</body></html>'}));
await p.goto('https://www.transfermarkt.com/');await p.addScriptTag({path:OUT});await p.waitForTimeout(1200);
await p.evaluate(()=>{[...document.querySelectorAll('html > *, body > *')].forEach(e=>{if(e.shadowRoot)e.style.display='none'});const P={};for(let g=0;g<3;g++)for(let i=1;i<=6;i++)P[1000+g*100+i]=['gk','df','df','mf','fw',''][i-1];document.__plyPos=P;document.__clubKey=n=>n.trim();document.__plyCoach={byClub:{'أرسنال':{id:'4255',name:'Mikel Arteta',nameA:'ميكيل أرتيتا',ph:''}},car:{'4255':{A:[{n:'أرسنال',lg:''},{n:'مانشستر سيتي (مساعد)',lg:''}]}}};window.__TMCARBOARD(document)});await p.waitForTimeout(500);
console.log(dev,'btn',await p.evaluate(()=>!!document.getElementById('tmBoardBtn')));
await p.evaluate(()=>document.getElementById('tmBoardBtn').click());await p.waitForTimeout(500);
console.log(await p.evaluate(()=>{const B=document.getElementById('tmBoard');return B.querySelector('h2').textContent+' | tiles '+B.querySelectorAll('.tl').length+' gold '+B.querySelectorAll('.tl.gold').length+' | '+B.querySelector('.tl').innerText.replace(/\n/g,' / ')}));

await p.evaluate(()=>document.querySelector('#tmBoard .rd').click());await p.waitForTimeout(1500);
console.log('said',await p.evaluate(()=>window.__SAID.slice(0,5).join(' ## ')));
console.log('bar',await p.evaluate(()=>{const h=document.getElementById('tm-read');return h.shadowRoot.querySelector('.tt').textContent+' | ns='+h.shadowRoot.querySelector('.ns').style.display}));
console.log('hl',await p.evaluate(()=>{const e=[...document.querySelectorAll('#tmBoard *')].find(x=>/255, 213, 79/.test(x.style.background));return e?e.className+': '+e.textContent.slice(0,30):'none'}));
await p.screenshot({path:SP+dev.replace(' ','_')+'_boardrd.png'});
await p.evaluate(()=>{window.__SAID=[];document.getElementById('tm-read').shadowRoot.querySelector('.ns').click()});await p.waitForTimeout(800);
console.log('next',await p.evaluate(()=>window.__SAID.slice(0,2).join(' ## ')+' | tiles '+document.querySelectorAll('#tmBoard .tl').length));
await p.evaluate(()=>document.getElementById('tm-read').shadowRoot.querySelector('.x').click());
/* قائمة اللاعبين */
await p.evaluate(()=>{const D=document.implementation.createHTMLDocument('x');document.getElementById('tmBoard').remove();const f=document.createElement('iframe');f.style.cssText='position:fixed;inset:0;width:100%;height:100%;border:0;background:#fff;z-index:5';f.id='plyF';document.body.append(f);const d=f.contentDocument;
 const row=(n,id)=>`<tr data-num="${id}"><td>${id}</td><td></td><td></td><td><div class="tm9-person"><a href="/x/profil/spieler/${id}">${n}</a></div></td></tr>`;
 const sec=(t,co,P)=>`<section><h3>${t} (30)</h3><div class="sncoach"><span class="cn">${co}</span></div><table><tbody>${P.map(([sub,L])=>`<tr class="tm9-sub"><td>${sub}</td></tr>`+L.map(([n,i])=>row(n,i)).join('')).join('')}</tbody></table></section>`;
 d.open();d.write('<html><body><div class="snlgbar"><input type="radio" id="snlgA" checked></div><div class="snrow"><select id="snSec"></select></div><div class="vA">'+sec('أرسنال','ميكيل أرتيتا',[['حارس مرمى',[['ديفيد رايا',1]]],['قلب دفاع',[['وليام صليبا',2],['غابرييل',6]]],['ظهير أيمن',[['بن وايت',4]]],['وسط ارتكاز',[['ديكلان رايس',41]]],['جناح أيمن',[['بوكايو ساكا',7]]],['مهاجم صريح',[['Kai Havertz',29]]]])+sec('تشيلسي','إنزو ماريسكا',[['حارس مرمى',[['روبرت سانشيز',1]]],['جناح أيسر',[['كول بالمر',20]]]])+'</div></body></html>');d.close();window.__TMPLYREAD(d)});await p.waitForTimeout(500);
console.log('plybtn',await p.evaluate(()=>!!document.getElementById('plyF').contentDocument.getElementById('tmPlyRd')));
await p.evaluate(()=>{window.__SAID=[];document.getElementById('plyF').contentDocument.getElementById('tmPlyRd').click()});await p.waitForTimeout(1800);
console.log('ply said',await p.evaluate(()=>window.__SAID.map(x=>x.split(' |')[0]).join(' / ')));
await p.screenshot({path:SP+dev.replace(' ','_')+'_plyrd.png'});
console.log('ERR',errs);await ctx.close()}
await b.close()})();
