// 🆔 أندية بنفس الاسم (clubid.js): كل نادي باسمه المميّز وقت القراية، والمحفوظ ما بيتغيّر
const {chromium,devices}=require('playwright');const fs=require('fs');const OUT=process.argv[2]||'/home/user/work/out.js';
let bad=0;const ok=(n,c,x)=>{if(!c)bad++;console.log((c?'✓ ':'✗✗ ')+n+(c?'':' → '+JSON.stringify(x)))};
const TM=(id,name)=>({id:String(id),name,crest:'https://tmssl.akamaized.net/images/wappen/medium/'+id+'.png'});
const REC=()=>({meta:{id:'KLUB',slug:'fifa-club-world-cup',season:'2012',seasonLabel:'2012',name:'FIFA Club World Cup'},rounds:[{name:'Group A'}],
 matches:[{id:'1',date:'2012-12-01',round:'Group A',home:TM(3612,'Al-Ahli SC'),away:TM(18487,'Al-Ahli SFC'),score:{text:'1:0 (0:0)',ft:[1,0]},goals:[],cards:[],subs:[]},
  {id:'2',date:'2012-12-02',round:'Group A',home:TM(4673,'Arsenal FC'),away:TM(11,'Arsenal FC'),score:{text:'0:2 (0:1)',ft:[0,2]},goals:[],cards:[],subs:[]},
  {id:'3',date:'2012-12-03',round:'Group A',home:TM(630,'Racing Santander'),away:TM(1444,'Racing Club'),score:{text:'1:1 (0:1)',ft:[1,1]},goals:[],cards:[],subs:[]}],
 groups:[{name:'Group A',headers:[],rows:[{rank:1,team:TM(4673,'Arsenal'),played:3,pts:0,cells:['1','Arsenal']},{rank:2,team:TM(11,'Arsenal'),played:3,pts:9,cells:['2','Arsenal']}]}],mdTables:{1:{rows:[{team:TM(3612,'Al-Ahli SC')}]}},
 stats:[{key:'torschuetzenliste',rows:[[{t:'1'},{t:'',i:[{s:'https://tmssl.akamaized.net/images/wappen/verysmall/982.png?lm=1',a:'CD Nacional',c:'c'}]},{t:'x',i:[{s:'https://img/portrait/small/982.jpg',a:'Player',c:'p'}]}]]}]});
const CAR=()=>({630001:{src:'tm',name:'A',st:[{n:'Racing',id:'630',y:2006},{n:'Racing Club',id:'1444',y:2008},{n:'Real Madrid',id:'418',y:2010}]},
 3098:{src:'wiki',name:'Mellberg',st:[{n:'AIK',id:'272',y:1997},{n:'Racing Club',id:'1444',y:1998}]},7871:{src:'wiki',name:'Regueiro',st:[{n:'Racing Club',id:'1444',y:2000},{n:'Racing Club',id:'1444',y:2013}]},
 3849:{src:'wiki',name:'Agustín Delgado',st:[{n:'Barcelona',id:'131',y:1993}]},'p:965':{name:'Fav',st:[{n:'Qatar SC',id:'965',a:'كاتار',y:2005}]}});
{global.window=global;require('../clubid.js');const d=REC(),n=window.__TMCIDD(d);const m=d.matches;
 ok('الأهلي القطري غير الأهلي السعودي',m[0].home.name==='Al-Ahli Doha'&&m[0].away.name==='Al-Ahli SFC',m[0]);
 ok('أرسنال ساراندي غير أرسنال',m[1].home.name==='Arsenal Sarandí'&&m[1].away.name==='Arsenal FC',m[1]);
 ok('سانتاندير زي ما هو',m[2].home.name==='Racing Santander'&&m[2].away.name==='Racing Club',m[2]);
 ok('الجداول',d.groups[0].rows[0].team.name==='Arsenal Sarandí'&&d.groups[0].rows[1].team.name==='Arsenal'&&d.mdTables[1].rows[0].team.name==='Al-Ahli Doha',d.groups);
 ok('الإحصائيات: النادي بس، مش اللاعب',d.stats[0].rows[0][1].i[0].a==='Nacional Madeira'&&d.stats[0].rows[0][2].i[0].a==='Player',d.stats);
 ok('مرة ثانية ما بيتغيّر إشي',n>0&&window.__TMCIDD(d)===0,n);
 const c=window.__TMCARF(CAR()),nm=k=>c[k].st.map(s=>s.n+'#'+s.id).join();
 ok('المسيرات: راسينغ حسب الرقم',nm(630001)==='Racing Santander#630,Racing Club#1444,Real Madrid#418',nm(630001));
 ok('رقم غلط من ويكيبيديا',nm(3098)==='AIK#272,Racing Santander#630'&&nm(3849)==='Barcelona SC Guayaquil#3523',[nm(3098),nm(3849)]);
 ok('الغلط بسنة وحدة بس',nm(7871)==='Racing Santander#630,Racing Club#1444',nm(7871));
 ok('المفضلة: الاسم العربي كمان',c['p:965'].st[0].a==='نادي قطر',c['p:965']);
 ok('كل رقم مرة وحدة وكل اسم مرة وحدة',(()=>{const v=Object.values(window.__TMCID);return new Set(v).size===v.length&&v.every(x=>window.__TMARFIX[x])})());
}
(async()=>{const b=await chromium.launch();
for(const dev of ['iPhone 13','iPad Mini']){const ctx=await b.newContext({...devices[dev]});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.route('**/*',r=>/^https:\/\/www\.transfermarkt\.com\//.test(r.request().url())?r.fulfill({contentType:'text/html',body:'<html><head><meta name=viewport content="width=device-width,initial-scale=1"></head><body><p>x</p></body></html>'}):r.abort());await p.goto('https://www.transfermarkt.com/');
 const rec={key:'KLUB-2012',data:REC()};
 await p.evaluate(async rec=>{const db=await new Promise(r=>{const q=indexedDB.open('tm-viewer',2);q.onupgradeneeded=()=>{const d=q.result;d.createObjectStore('tours',{keyPath:'key'});d.createObjectStore('idx',{keyPath:'key'});d.createObjectStore('assets')};q.onsuccess=()=>r(q.result)});
  const t=db.transaction(['tours','idx'],'readwrite');t.objectStore('tours').put(rec);t.objectStore('idx').put({key:rec.key,data:{meta:rec.data.meta,matches:rec.data.matches.map(m=>({id:m.id,date:m.date})),light:1}});await new Promise(z=>t.oncomplete=z);db.close()},rec);
 await p.addScriptTag({path:OUT});await p.waitForTimeout(1500);await p.evaluate(()=>window.__TMTOUROPEN('KLUB-2012'));await p.waitForTimeout(1500);await p.evaluate(()=>{const b=document.getElementById('tmw-view').shadowRoot.querySelector('#bar');if(b&&!b.classList.contains('pri'))b.click()});await p.waitForTimeout(2500);
 const t=await p.evaluate(()=>[...document.getElementById('tmw-view').shadowRoot.querySelectorAll('#app article.match')].map(a=>a.innerText.replace(/\s+/g,' ')).join(' | '));
 ok(dev+' بالصفحة: كل نادي باسمه',/الأهلي القطري/.test(t)&&/الأهلي السعودي/.test(t)&&/أرسنال ساراندي/.test(t)&&/راسينغ سانتاندير/.test(t),t.slice(0,500));
 const raw=await p.evaluate(async()=>{const db=await new Promise(r=>{const q=indexedDB.open('tm-viewer');q.onsuccess=()=>r(q.result)});const v=await new Promise(r=>{const q=db.transaction('tours').objectStore('tours').get('KLUB-2012');q.onsuccess=()=>r(q.result)});db.close();return v.data.matches.map(m=>m.home.name+'/'+m.away.name).join()});
 ok(dev+' المحفوظ عنده زي ما هو',raw===REC().matches.map(m=>m.home.name+'/'+m.away.name).join(),raw);
 console.log(dev,'ERR',JSON.stringify(errs));if(errs.length)bad++;await ctx.close()}
await b.close();console.log(bad?'✗✗ في '+bad+' مشاكل':'كله تمام')})();
