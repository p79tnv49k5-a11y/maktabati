const {chromium,devices}=require('playwright');const SP='/home/user/tests/';
(async()=>{const b=await chromium.launch();
for(const dev of ['iPhone 13','iPad Mini']){const ctx=await b.newContext({...devices[dev]});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('https://www.transfermarkt.com/**',r=>r.fulfill({contentType:'text/html',body:'<html><head><meta name=viewport content="width=device-width,initial-scale=1"></head><body><p>x</p></body></html>'}));await p.goto('https://www.transfermarkt.com/');
await p.evaluate(async()=>{const db=await new Promise(r=>{const q=indexedDB.open('tm-viewer',2);q.onupgradeneeded=()=>{const d=q.result;d.createObjectStore('tours',{keyPath:'key'});d.createObjectStore('idx',{keyPath:'key'});d.createObjectStore('assets')};q.onsuccess=()=>r(q.result)});
 const T=(id,n)=>({id:String(id),name:n});const LU=co=>({coach:co,starters:[],subs:[]});
 const M=(id,date,round,h,a,ft,o)=>Object.assign({id,date,round,home:h,away:a,score:{ft},goals:[],cards:[],lineups:{home:LU(o&&o.hc||''),away:LU(o&&o.ac||'')}},o&&o.x||{});
 const POR=T(720,'FC Porto'),MON=T(162,'AS Monaco'),DEP=T(897,'Deportivo de La Coruña'),CHE=T(631,'Chelsea FC'),RMA=T(418,'Real Madrid'),LIV=T(31,'Liverpool FC'),MIL=T(5,'AC Milan'),JUV=T(506,'Juventus FC'),INT=T(46,'Inter Milan');
 const s03=[M(1,'2004-04-21','Semi-Finals',POR,DEP,[0,0],{hc:'José Mourinho',ac:'Javier Irureta'}),M(2,'2004-05-04','Semi-Finals',DEP,POR,[0,1],{hc:'Javier Irureta',ac:'José Mourinho'}),
  M(3,'2004-04-20','Semi-Finals',MON,CHE,[3,1],{hc:'Didier Deschamps',ac:'Claudio Ranieri'}),M(4,'2004-05-05','Semi-Finals',CHE,MON,[2,2],{hc:'Claudio Ranieri',ac:'Didier Deschamps'}),
  M(5,'2004-03-24','Quarter-Finals',RMA,MON,[4,2],{hc:'Carlos Queiroz',ac:'Didier Deschamps'}),M(6,'2004-04-06','Quarter-Finals',MON,RMA,[3,1],{hc:'Didier Deschamps',ac:'Carlos Queiroz'}),
  M(9,'2004-05-26','Final',POR,MON,[3,0],{hc:'José Mourinho',ac:'Didier Deschamps',x:{stadium:{name:'Arena AufSchalke'}}})];
 const s04=[M(11,'2005-05-25','Final',MIL,LIV,[3,3],{hc:'Carlo Ancelotti',ac:'Rafael Benítez',x:{score:{ft:[3,3],pen:[2,3],text:'3:3 on pens'},goals:[{side:'home',m:1,p:{id:'8198',name:'Paolo Maldini'}},{side:'away',m:54,p:{id:'3109',name:'Steven Gerrard'}}],lineups:{home:{coach:'Carlo Ancelotti',starters:[{id:'8198',name:'Paolo Maldini'},{id:'5958',name:'Andriy Shevchenko'}],subs:[]},away:{coach:'Rafael Benítez',starters:[{id:'3109',name:'Steven Gerrard'},{id:'3332',name:'Xabi Alonso'}],subs:[]}}}})];
 const s02=[M(21,'2003-05-28','Final',JUV,MIL,[0,0],{hc:'Marcello Lippi',ac:'Carlo Ancelotti',x:{score:{ft:[0,0],pen:[2,3]}}}),M(22,'2003-05-13','Semi-Finals',MIL,INT,[1,1],{hc:'Carlo Ancelotti',ac:'Héctor Cúper'}),M(23,'2003-05-07','Semi-Finals',INT,MIL,[0,0],{hc:'Héctor Cúper',ac:'Carlo Ancelotti'})];
const C=(t,h)=>({t,h,i:[]}),W=id=>({t:'',i:[{s:'https://img.a.transfermarkt.technology/wappen/tiny/'+id+'.png',c:'c',a:''}]});
 const row=(se,a,ai,r,b,bi,rid)=>[C(se,'/uefa-champions-league/startseite/pokalwettbewerb/CL/saison_id/20'+se.slice(0,2)),C(a,'/x/startseite/verein/'+ai),W(ai),C(r,'/spielbericht/index/spielbericht/'+rid),W(bi),C(b,'/x/startseite/verein/'+bi)];
 const FVS={key:'alleEndspiele',title:'كل النهائيات',cat:'تاريخية',ord:22,headers:['Season','Home Team','wappen','Result','wappen','Away Team'],rows:[row('25/26','Paris Saint-Germain',583,'5:4on pens','Arsenal FC',11,1),row('24/25','Paris Saint-Germain',583,'5:0','Inter Milan',46,2),row('23/24','Borussia Dortmund',16,'0:2','Real Madrid',418,3),row('04/05','AC Milan',5,'3:2on pens','Liverpool FC',31,4),row('73/74','Bayern Munich',27,'4:0','Atlético de Madrid',13,5)]};
 const er=(n,nm,id,m,se,ti,pt,pp)=>[C(String(n),''),C(nm,'/x/profil/trainer/'+id),{t:'',i:[{s:'f.png',c:'f',a:'Italy'}]},W(5),C(String(m),'/x'),C(String(se),''),C(String(ti),''),C(String(pt),'/x'),C(pp,'/x')];
 const ETS={key:'erfolgreicheTrainer',title:'أنجح المدربين',headers:['#','Coach','Nat.','Club','Matches','Seasons','Title','Points','PPM'],rows:[er(1,'Albert Emon',1847,1,1,0,3,'3.00'),er(2,'Velimir Zajec',1908,1,1,0,3,'3.00'),er(3,'Carlo Ancelotti',523,220,25,5,440,'2.00'),er(4,'Zinédine Zidane',2,60,4,3,130,'2.17'),er(5,'Bob Paisley',9,40,9,3,90,'2.25'),er(6,'Pep Guardiola',5672,180,16,3,380,'2.11')]};
 const MTS={key:'meistertrainer',title:'المدربون الفائزون باللقب',cat:'تاريخية',ord:23,headers:['Season','Coach','Club'],rows:[[C('25/26','/s'),C('Luis Enrique','/x/profil/trainer/1'),C('Paris SG','/x/startseite/verein/583')],[C('24/25','/s'),C('Luis Enrique','/x/profil/trainer/1'),C('Paris SG','/x/startseite/verein/583')],[C('23/24','/s'),C('Carlo Ancelotti','/x/profil/trainer/523'),C('Real Madrid','/x/startseite/verein/418')],[C('22/23','/s'),C('Pep Guardiola','/x/profil/trainer/5672'),C('Man City','/x/startseite/verein/281')]]};
 const recs=[['CL-2003',s03,'2003','03/04'],['CL-2004',s04,'2004','04/05'],['CL-2002',s02,'2002','02/03']].map(([k,ms,se,sl])=>({key:k,data:{meta:{id:'CL',slug:'uefa-champions-league',season:se,seasonLabel:sl,name:'UEFA Champions League'},matches:ms,groups:[],rounds:[],stats:k==='CL-2004'?[FVS,ETS,MTS]:[]}}));
 const t=db.transaction(['tours','idx'],'readwrite');recs.forEach(r=>{t.objectStore('tours').put(r);t.objectStore('idx').put({key:r.key,data:{meta:r.data.meta,matches:r.data.matches.map(m=>({id:m.id,date:m.date})),light:1}})});await new Promise(z=>t.oncomplete=z)});
await p.addScriptTag({path:'/home/user/work/out.js'});await p.waitForTimeout(1500);
await p.evaluate(()=>window.__TMTOUROPEN('CL-2004'));await p.waitForTimeout(1500);
const R=await p.evaluate(async()=>{let V;for(const e of document.querySelectorAll('*')){const S=e.shadowRoot;if(S&&S.querySelector('#tabs'))V=S}if(!V)return 'noview';const W=ms=>new Promise(z=>setTimeout(z,ms));
 [...V.querySelectorAll('#tabs .tab')].find(x=>/اختبار/.test(x.textContent)).click();await W(1500);
 const out={};const card=()=>{const c=V.querySelector('.sq-card');return c?c.innerText.replace(/\s+/g,' ').slice(0,200):'nocard'};out.c1=card();out.sc=V.querySelector('.sq-sc').innerText.replace(/\s+/g,' ');
 const btn=t=>[...V.querySelectorAll('.sq button')].find(x=>x.textContent.includes(t));
 btn('👁 الجواب').click();await W(200);out.c2=card();btn('❌ ما عرفتها').click();await W(200);out.c3=card();out.sc2=V.querySelector('.sq-sc').innerText.replace(/\s+/g,' ');
 const key=x=>document.dispatchEvent(new KeyboardEvent('keydown',{key:x,bubbles:true}));const nn=()=>V.querySelector('.sq-sc').innerText.replace(/\s+/g,' ');
 out.nav=[...V.querySelectorAll('.sq-nav button')].map(b=>b.textContent);
 key(' ');await W(200);out.kShow=!!V.querySelector('.sq-ok');key('1');await W(200);out.kOk=nn();key('ArrowLeft');await W(200);out.kPrev=nn();key('ArrowRight');await W(200);out.kNext=nn();
 const sels=V.querySelectorAll('.sq-bar select');sels[1].value='nb';sels[1].dispatchEvent(new Event('change'));await W(300);out.nb=V.querySelector('.sq-sc').innerText.replace(/\s+/g,' ');out.nbc=card();
 sels[1].value='all';sels[1].dispatchEvent(new Event('change'));await W(300);
 btn('أغلاطي').click();await W(300);out.wr=V.querySelector('.sq-sc')?V.querySelector('.sq-sc').innerText.replace(/\s+/g,' '):'';btn('أغلاطي').click();await W(300);
 btn('📋 كل الأسئلة').click();await W(300);out.li=V.querySelectorAll('.sq-li details').length;out.ly=[...V.querySelectorAll('.sq-ya')].slice(0,4).map(x=>x.textContent);btn('🃏').click();await W(300);
 {const ss=V.querySelectorAll('.sq-bar select');const y0=[...ss].find(x=>/من أول نسخة/.test(x.textContent));y0.value='1990';y0.dispatchEvent(new Event('change'));await W(300);out.rg=V.querySelector('.sq-sc').innerText.replace(/\s+/g,' ');out.rgc=card()}const s0=V.querySelectorAll('.sq-bar select')[0];s0.value='rnd';s0.dispatchEvent(new Event('change'));await W(300);out.rnd=card();
 V.querySelector('.sq').scrollIntoView();return out});
console.log(dev,JSON.stringify(R,null,1));
await p.evaluate(()=>document.querySelectorAll('body *, html > *').forEach(e=>{if(e.shadowRoot&&!e.shadowRoot.querySelector('#tabs'))e.style.display='none'}));await p.waitForTimeout(300);
await p.screenshot({path:SP+dev.replace(' ','_')+'_sq.png'});
console.log(dev,'ERR',JSON.stringify(errs));await ctx.close()}
await b.close()})();
