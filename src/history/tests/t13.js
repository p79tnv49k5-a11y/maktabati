const {chromium,devices}=require('playwright');const OUT=process.argv[2]||'/home/user/work/out.js',SP='/home/user/tests/';
(async()=>{const b=await chromium.launch();
for(const dev of ['iPhone 13','iPad Mini']){const ctx=await b.newContext({...devices[dev]});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('https://www.transfermarkt.com/**',r=>r.fulfill({contentType:'text/html',body:'<html><head><meta name=viewport content="width=device-width,initial-scale=1"></head><body><p>x</p></body></html>'}));await p.goto('https://www.transfermarkt.com/');
await p.evaluate(async()=>{const db=await new Promise(r=>{const q=indexedDB.open('tm-viewer',2);q.onupgradeneeded=()=>{const d=q.result;d.createObjectStore('tours',{keyPath:'key'});d.createObjectStore('idx',{keyPath:'key'});d.createObjectStore('assets')};q.onsuccess=()=>r(q.result)});
 const T=n=>({id:n,name:n});const M=(i,d,r,a,c,x,y)=>({id:i,date:d,round:r,home:T(a),away:T(c),score:{ft:[x,y]},goals:[],cards:[],subs:[]});
 const mk=(id,slug,season,lab,ms)=>({key:id+'-'+season,data:{meta:{id,slug,season:String(season),seasonLabel:lab,name:id},matches:ms,groups:[],rounds:[]}});
 const recs=[mk('ACCS','asiatische-vereinsmeisterschaft',1988,'88/89',[M(1,'1989-03-31','Final','Al-Rasheed','Al-Sadd',3,2),M(2,'1989-04-06','Final','Al-Sadd','Al-Rasheed',1,0)]),
  mk('AFCL','afc-champions-league',2003,'2004',[M(3,'2004-11-24','Final','Al-Ittihad','Seongnam',1,3),M(4,'2004-12-01','Final','Seongnam','Al-Ittihad',0,5)]),
  mk('ACLE','afc-champions-league-elite',2024,'24/25',[M(5,'2025-05-03','Final','Al-Ahli','Kawasaki Frontale',2,0)])];
 const t=db.transaction(['tours','idx'],'readwrite');recs.forEach(r=>{t.objectStore('tours').put(r);t.objectStore('idx').put({key:r.key,data:{meta:r.data.meta,matches:r.data.matches.map(m=>({id:m.id,date:m.date})),light:1}})});await new Promise(r=>t.oncomplete=r)});
await p.addScriptTag({path:OUT});await p.waitForTimeout(1500);
const chk=await p.evaluate(()=>{const E=window.__TMED.edst();const f=window.__TMEDST;const q=[],d=[];for(const k in E)for(const y in E[k].ed)for(const a of E[k].ed[y].qa||[]){const n=a[0].replace(/\s/g,'');if(q.includes(n))d.push(k+y+' '+a[0]);q.push(n)}
 const m=(id,slug,season,label,dates)=>{const s=f({id,slug,season,seasonLabel:label},dates.map(x=>({date:x})));return s?s.comp+'-'+s.year+' '+s.yl:null};
 return {keys:Object.keys(E.AFCL.ed).length,copa:Object.keys(E.COPA.ed).length,lib:Object.keys(E.LIB.ed).length,cwc:Object.keys(E.CWC.ed).length,acc:Object.keys(E.ACC.ed).length,caf:Object.keys(E.CAFCL.ed).length,lm:[m('ACL','caf-champions-league','2017','2018',['2018-11-09']),m('ACL','caf-champions-league','2019','19/20',['2020-11-27']),m('ARBC','arab-club-champions-cup','2022','22/23',['2023-08-12']),m('ARBC','arab-club-champions-cup','2019','19/21',['2021-08-21']),m('EPP','europapokal-der-pokalsieger','1991','91/92',['1992-05-06']),m('UEFA','uefa-cup','1999','99/00',['2000-05-17']),m('EL','europa-league','2025','25/26',['2026-05-20']),m('CLI','copa-libertadores','2019','2020',['2021-01-30']),m('CLI','copa-libertadores','2017','2018',['2018-12-09'])],cy:E.COPA.yr(1960),afev:Object.values(E.AFAC.ed).reduce((a,s)=>a+(s.ev||[]).length,0),dup:d,map:[m('ACCS','asiatische-vereinsmeisterschaft','1966','66/67',['1967-12-19']),m('ACCS','x','1985','85/86',['1986-01-29']),m('ACCS','x','1985','86/87',['1986-12-30']),m('ACCS','x','1986','',[]),m('AFCL','afc-champions-league','2002','02/03',['2003-10-11']),m('AFCL','afc-champions-league','2021','2022',['2023-05-06']),m('AFCL','afc-champions-league','2023','23/24',['2024-05-25']),m('ACLE','afc-champions-league-elite','2025','25/26',[]),m('CL','uefa-champions-league','2004','04/05',[]),m('ACL','caf-champions-league','2004','04/05',[]),m('ACL2','afc-champions-league-two','2024','24/25',[]),m('AGUC','arabian-gulf-cup','2003','2004',['2003-12-26','2004-01-10']),m('AGUC','arabian-gulf-cup','2004','2004',['2004-12-10','2004-12-24']),m('AGUC','arabian-gulf-cup','2024','2025',['2024-12-21','2025-01-04']),m('AGUC','arabian-gulf-cup','1969','1970',['1970-03-27'])]}});
console.log(dev,JSON.stringify(chk));
const idx=await p.evaluate(()=>window.__TMTOURIDX());console.log(JSON.stringify(idx.map(x=>[x.key,x.name])));
await p.evaluate(()=>window.__TMTOUROPEN('AFCL-2003'));await p.waitForTimeout(1500);
const tx=await p.evaluate(()=>{const roots=[document,...[...document.querySelectorAll('*')].filter(e=>e.shadowRoot).map(e=>e.shadowRoot)];for(const R of roots){const a=R.querySelector('#app');if(a)return a.innerText}return 'noapp'});
const i=tx.indexOf('ريمونتادا');console.log(i>=0?tx.slice(Math.max(0,i-300),i+500):tx.slice(0,1500));
await p.screenshot({path:SP+dev.replace(' ','_')+'_acl.png'});
await p.evaluate(()=>window.__TMED.stories('EL',null,{}));await p.waitForTimeout(1200);
console.log(await p.evaluate(()=>{const h=document.getElementById('tm-hist');return h?(h.shadowRoot.querySelector('.sh')||h.shadowRoot).textContent.slice(0,700):'nohist'}));
await p.screenshot({path:SP+dev.replace(' ','_')+'_stories.png'});
console.log('ERR',errs);await ctx.close()}
await b.close()})();
