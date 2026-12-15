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


await p.evaluate(async()=>{
 const o=(n,s)=>new Promise(r=>{const q=indexedDB.open(n,1);q.onupgradeneeded=()=>q.result.createObjectStore(s);q.onsuccess=()=>r(q.result)});
 const d1=await o('tm-finals','comps');const P=(id,name,pg,num)=>({id,name,pg,num,role:'S'});
 const F={id:'9',season:'03/04',date:'26/05/2004',venue:'Arena AufSchalke',homeId:'1',ft:[3,0],W:{id:'1',name:'FC Porto',side:'W',coach:'José Mourinho',logo:'',players:[P('a','Vítor Baía','GK',99),P('b','Deco','MF',10)]},R:{id:'2',name:'AS Monaco',side:'R',coach:'Didier Deschamps',logo:'',players:[P('c','Flavio Roma','GK',30)]},events:[{min:39,score:'1:0',side:'h',scorer:{id:'x',name:'Carlos Alberto'}},{min:71,score:'2:0',side:'h',scorer:{id:'b'}}],motm:{id:'b',name:'Deco'}};
 const F2=Object.assign({},F,{id:'8',season:'92/93',date:'26/05/1993',W:Object.assign({},F.W,{name:'Olympique Marseille'}),R:Object.assign({},F.R,{name:'AC Milan'}),ft:[1,0],events:[]});
 let t=d1.transaction('comps','readwrite');t.objectStore('comps').put({name:'دوري أبطال أوروبا',finals:{'9':F,'8':F2}},'CL');await new Promise(z=>t.oncomplete=z);d1.close();
 const d2=await o('tmAwardsCollect','c');t=d2.transaction('c','readwrite');
 t.objectStore('c').put({y:2004,s:'2004',t:"2004 Ballon d'Or",l:[{a:'أندريه شيفتشينكو',e:'Andriy Shevchenko',i:'',n:'🇺🇦 أوكراني',c:'AC Milan',cl:''},{a:'ديكو',e:'Deco',i:'',n:'🇵🇹 برتغالي',c:'FC Barcelona',cl:''},{a:'رونالدينيو',e:'Ronaldinho',i:'',n:'🇧🇷 برازيلي',c:'FC Barcelona',cl:''}],x:[]},'bdo|2004');
 t.objectStore('c').put({y:2004,s:'2003–04',t:'Champions League',l:[{a:'بورتو',e:'FC Porto',i:'',b:'البطل',co:{a:'جوزيه مورينيو',e:'José Mourinho'}},{a:'موناكو',e:'AS Monaco',i:''}],x:[['scorer',{a:'فرناندو مورينتس',e:'Fernando Morientes',x:' (9 أهداف)'}]]},'cl|2004');
 await new Promise(z=>t.oncomplete=z);d2.close()});
await p.evaluate(()=>window.__TMTOUROPEN('CL-2003'));await p.waitForTimeout(1500);
await p.evaluate(()=>{[...document.querySelectorAll('body *, html > *')].forEach(e=>{if(e.shadowRoot&&e.id!=='tmw-view'&&e.id!=='tm-hist'&&e.id!=='tm-topnow')e.style.display='none'})});
const S=f=>p.evaluate(f);const VR="document.getElementById('tmw-view').shadowRoot";
await p.keyboard.press('Digit7');await p.waitForTimeout(1200);
console.log('fin tab',await S(()=>{const R=document.getElementById('tmw-view').shadowRoot;return R.querySelector('#app').innerHTML.length+' '+[...R.querySelectorAll('#app section, #app .card')].map(x=>x.textContent.replace(/\s+/g,' ').slice(0,90)).join(' || ')}));
await S(()=>document.getElementById('tmw-view').shadowRoot.querySelector('#app section:nth-of-type(2)').scrollIntoView());
await p.screenshot({path:SP+dev.replace(' ','_')+'_fin.png'});
await p.keyboard.press('KeyY');await p.waitForTimeout(2000);
console.log('Y awc',await S(()=>{const t=document.getElementById('tm-hist');if(!t)return 'none';const c=[...t.shadowRoot.querySelectorAll('.awc')];return c.length+' '+c.map(x=>x.textContent.slice(0,120)).join(' | ')}));
await S(()=>{const t=document.getElementById('tm-hist');const a=t.shadowRoot.querySelector('.awx');a&&a.scrollIntoView()});await p.waitForTimeout(300);
await p.screenshot({path:SP+dev.replace(' ','_')+'_aw.png'});
await p.keyboard.press('Escape');await p.waitForTimeout(300);
await p.keyboard.press('KeyT');await p.waitForTimeout(1500);console.log('T',await S(()=>{const t=document.getElementById('tm-topnow');return t?'open '+t.shadowRoot.textContent.slice(0,60):'none'}));
await p.keyboard.press('Escape');await p.waitForTimeout(400);console.log('T esc',await S(()=>{const t=document.getElementById('tm-topnow');return t?t.isConnected+' '+t.style.display:'gone'}));
console.log('ERR',errs);await ctx.close()}
await b.close()})();
