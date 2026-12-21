const {chromium,devices}=require('playwright');const OUT='/home/user/work/out.js',SP='/home/user/tests/';
(async()=>{const b=await chromium.launch();
for(const dev of ['iPhone 13','iPad Mini']){const ctx=await b.newContext({...devices[dev]});const p=await ctx.newPage();const errs=[];await p.addInitScript(()=>{window.__SAID=[];class U{constructor(t){this.text=t}}window.SpeechSynthesisUtterance=U;let q=[],busy=false;const run=()=>{if(busy||!q.length)return;busy=true;const u=q.shift();u.onstart&&u.onstart();window.__SAID.push(u.text+' |'+u.rate+'|'+(u.lang||''));setTimeout(()=>{busy=false;u.onend&&u.onend();run()},30)};const SS={speak(u){q.push(u);run()},cancel(){q=[]},pause(){},resume(){},getVoices(){return [{name:'Majed',lang:'ar-SA',voiceURI:'majed',localService:true},{name:'Tarik',lang:'ar-SA',voiceURI:'tarik'}]},addEventListener(){}};Object.defineProperty(window,'speechSynthesis',{value:SS,configurable:true})});p.on('pageerror',e=>errs.push(e.message));
await p.route('https://www.transfermarkt.com/**',r=>r.fulfill({contentType:'text/html',body:'<html><head><meta name=viewport content="width=device-width,initial-scale=1"></head><body><p>x</p></body></html>'}));await p.goto('https://www.transfermarkt.com/');
await p.evaluate(async()=>{const db=await new Promise(r=>{const q=indexedDB.open('tm-viewer',2);q.onupgradeneeded=()=>{const d=q.result;d.createObjectStore('tours',{keyPath:'key'});d.createObjectStore('idx',{keyPath:'key'});d.createObjectStore('assets')};q.onsuccess=()=>r(q.result)});
 const T=n=>({id:n,name:n});const P=(id,name)=>({id,name});
 const LU=(co,ps)=>({coach:co,starters:ps.map(([i,n])=>P(i,n)),subs:[]});
 const porto=[[1,'Vítor Baía'],[2,'Paulo Ferreira'],[3,'Ricardo Carvalho'],[4,'Jorge Costa'],[5,'Nuno Valente'],[6,'Costinha'],[7,'Maniche'],[8,'Pedro Mendes'],[9,'Deco'],[10,'Carlos Alberto'],[11,'Derlei']];
 const mon=[[21,'Flavio Roma'],[22,'Hugo Ibarra'],[23,'Julien Rodriguez'],[24,'Gaël Givet'],[25,'Patrice Evra'],[26,'Lucas Bernardi'],[27,'Édouard Cissé'],[28,'Jérôme Rothen'],[29,'Ludovic Giuly'],[30,'Fernando Morientes'],[31,'Dado Pršo']];
 const fin={id:9,date:'2004-05-26',round:'Final',home:T('FC Porto'),away:T('AS Monaco'),score:{ft:[3,0]},stadium:{name:'Arena AufSchalke'},hasDetail:true,lineups:{home:LU('José Mourinho',porto),away:LU('Didier Deschamps',mon)},goals:[{m:39,side:'h',p:P(10,'Carlos Alberto')},{m:71,side:'h',p:P(9,'Deco')},{m:75,side:'h',p:P(32,'Dmitri Alenichev')}],cards:[],subs:[]};
 const g1={id:1,date:'2003-09-17',round:'Group F',home:T('FC Porto'),away:T('Partizan'),score:{ft:[1,1]},stadium:{name:'Estádio das Antas'},hasDetail:true,lineups:{home:LU('José Mourinho',porto),away:LU('Lothar Matthäus',mon)},goals:[{m:67,side:'h',p:P(9,'Deco')}],cards:[],subs:[]};
 const g2={id:2,date:'2003-10-22',round:'Group F',home:T('FC Porto'),away:T('Marseille'),score:{ft:[1,0]},stadium:{name:'Estádio das Antas'},goals:[],cards:[],subs:[]};
 const g3={id:3,date:'2003-11-04',round:'Group F',home:T('Schalke 04'),away:T('Real Madrid'),score:{ft:[1,0]},stadium:{name:'Arena AufSchalke'},goals:[],cards:[],subs:[]};
 const g4={id:4,date:'2003-11-24',round:'Group F',home:T('Schalke 04'),away:T('Real Madrid'),score:{ft:[1,0]},stadium:{name:'Arena AufSchalke'},goals:[],cards:[],subs:[]};
 const r={key:'CL-2003',data:{meta:{id:'CL',slug:'uefa-champions-league',season:'2003',seasonLabel:'03/04',name:'UEFA Champions League'},matches:[g1,g2,g3,g4,{id:5,date:'2003-12-10',round:'Group F',home:T('FC Porto'),away:T('Real Madrid'),score:{ft:[1,1]},stadium:{name:'Estádio das Antas'},goals:[],cards:[],subs:[]},fin],groups:[],rounds:[]}};
 const r2={key:'GB1-2003',data:{meta:{id:'GB1',slug:'premier-league',season:'2003',seasonLabel:'03/04',name:'Premier League'},matches:[{id:50,date:'2004-05-15',round:'38',home:T('Arsenal'),away:T('Leicester'),score:{ft:[2,1]},goals:[],cards:[],subs:[]}],groups:[],rounds:[]}};
 const t=db.transaction(['tours','idx'],'readwrite');const r3={key:'EURO-1983',data:{meta:{id:'EURO',slug:'europameisterschaft',season:'1983',seasonLabel:'1984',name:'EURO'},matches:[{id:70,date:'1984-06-27',round:'Final',home:T('France'),away:T('Spain'),score:{ft:[2,0]},goals:[],cards:[],subs:[]}],groups:[],rounds:[]}};const r4={key:'AFT-1985',data:{meta:{id:'AFT',slug:'conmebol-uefa-cup-of-champions',season:'1985',seasonLabel:'1985',name:'Finalissima'},matches:[{id:80,date:'1985-08-21',round:'Final',home:T('France'),away:T('Uruguay'),score:{ft:[2,0]},goals:[],cards:[],subs:[]}],groups:[],rounds:[]}};[r,r2,r3,r4].forEach(r=>{t.objectStore('tours').put(r);t.objectStore('idx').put({key:r.key,data:{meta:r.data.meta,matches:r.data.matches.map(m=>({id:m.id,date:m.date})),light:1}})});await new Promise(z=>t.oncomplete=z)});
await p.evaluate(async()=>{const d=await new Promise(r=>{const q=indexedDB.open('tm-30',2);q.onupgradeneeded=()=>{['bank','kv','img'].forEach(n=>q.result.createObjectStore(n))};q.onsuccess=()=>r(q.result)});const t=d.transaction('kv','readwrite');t.objectStore('kv').put({'estadio do dragao':{n:'Estádio do Dragão',c:'FC Porto'}},'stadClub');await new Promise(z=>t.oncomplete=z);d.close()});await p.addScriptTag({path:OUT});await p.waitForTimeout(1500);


await p.evaluate(()=>window.__TMTOUROPEN('AFT-1985'));await p.waitForTimeout(1500);
await p.evaluate(()=>{[...document.querySelectorAll('body *, html > *')].forEach(e=>{if(e.shadowRoot&&e.id!=='tmw-view')e.style.display='none'})});
const S=f=>p.evaluate(f);

const VR=()=>document.getElementById('tmw-view').shadowRoot;
const cnt=sel=>p.evaluate(s=>document.getElementById('tmw-view').shadowRoot.querySelectorAll(s).length,sel);
const pos2=await S(()=>{const R=document.getElementById('tmw-view').shadowRoot;const w=document.createTreeWalker(R.querySelector('#app'),NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())){const i=n.data.indexOf('بلاتيني');if(i>=0){n.parentElement.scrollIntoView({block:'center'});const r=document.createRange();r.setStart(n,i);r.setEnd(n,i+7);const q=r.getBoundingClientRect();return {x:q.left,y:q.bottom,w:q.width,top:q.top}}}return null});
await p.keyboard.press('KeyP');await p.waitForTimeout(300);console.log('bar',await cnt('canvas'),await S(()=>document.getElementById('tmw-view').shadowRoot.querySelectorAll('button[title]').length));
const draw=async(x,y,dx,dy)=>{await p.mouse.move(x,y);await p.mouse.down();for(let i=0;i<=12;i++)await p.mouse.move(x+dx*i/12,y+dy*Math.sin(i/2));await p.mouse.up();await p.waitForTimeout(600)};
await draw(pos2.x-40,pos2.y+30,160,8);console.log('ink',await cnt('.xnink'));
await p.screenshot({path:SP+dev.replace(' ','_')+'_ink.png'});
// highlighter tap on word
await S(()=>window.__XANN.tool('hl'));await p.mouse.click(pos2.x+pos2.w/2,pos2.top+6);await p.waitForTimeout(600);console.log('hl tap',await cnt('.xnhl'));
// eraser over ink
await S(()=>window.__XANN.tool('erase'));await draw(pos2.x-40,pos2.y+30,160,8);console.log('after erase ink',await cnt('.xnink'));
await p.keyboard.press('KeyZ');await p.waitForTimeout(600);console.log('undo ink',await cnt('.xnink'));
// star anywhere
await S(()=>window.__XANN.tool('star'));await p.mouse.click(pos2.x+100,pos2.y+60);await p.waitForTimeout(300);
await S(()=>{const R=document.getElementById('tmw-view').shadowRoot;R.querySelector('#xabox textarea').value='ملاحظة حرة';[...R.querySelectorAll('#xabox button')][0].click()});await p.waitForTimeout(800);console.log('pin',await cnt('.xnpin'));
await p.keyboard.press('Escape');await p.waitForTimeout(200);console.log('mode off',await S(()=>window.__XANN.get().mode),await cnt('canvas'));
await p.evaluate(()=>window.__TMTOUROPEN('CL-2003'));await p.waitForTimeout(1200);await p.evaluate(()=>window.__TMTOUROPEN('AFT-1985'));await p.waitForTimeout(1800);
console.log('persist ink',await cnt('.xnink'),'hl',await cnt('.xnhl'),'pin',await cnt('.xnpin'));
await S(()=>document.getElementById('tmw-view').shadowRoot.querySelector('.xnpin').click());await p.waitForTimeout(300);console.log('show',await S(()=>document.getElementById('tmw-view').shadowRoot.querySelector('#xabox').textContent.slice(0,60)));
await S(()=>{const R=document.getElementById('tmw-view').shadowRoot;const b=R.querySelector('#xabox');if(b)b.remove()});
{const bb=await S(()=>{const r=document.getElementById('tmw-view').shadowRoot.querySelector('.xnpin').getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]});await p.mouse.move(bb[0],bb[1]);await p.mouse.down();await p.waitForTimeout(500);for(let k=1;k<=6;k++){await p.mouse.move(bb[0]+k*5,bb[1]+k*25);await p.waitForTimeout(30)}await p.mouse.up();await p.waitForTimeout(900);const a2=await S(()=>{const r=document.getElementById('tmw-view').shadowRoot.querySelector('.xnpin').getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]});console.log('drag from',bb.map(Math.round),'to',a2.map(Math.round),'box',await cnt('#xabox'),'pins',await cnt('.xnpin'))}
await p.screenshot({path:SP+dev.replace(' ','_')+'_pin.png'});
console.log('ERR',errs);await ctx.close()}
await b.close()})();
