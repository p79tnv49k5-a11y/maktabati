// 🧯 تصليح بيانات المباريات وقت القراية (lufake.js): تشكيلة مش إلها، قائمة فريق واحد مقسومة عالفريقين، والجزاء
const {chromium,devices}=require('playwright');const fs=require('fs');const OUT=process.argv[2]||'/home/user/work/out.js',SP='/tmp/co/shots/';fs.mkdirSync(SP,{recursive:true});
const T=(id,n)=>({id:String(id),name:n});const P=(id,name,num,pos,xy)=>{const o={id:String(id),name,num:num==null?'':String(num)};if(pos)o.pos=pos;if(xy)o.xy=xy;return o};
const XY=i=>[10+7*i,20+6*i];
const M=()=>{const ren=[...Array(18)].map((_,i)=>P(300+i,'Rennes '+(i+1),i+1,'',i<11?XY(i):null));
 const barca=[...Array(11)].map((_,i)=>P(400+i,'Barca '+(i+1),'',i?'':'Goalkeeper'));const get=[...Array(6)].map((_,i)=>P(500+i,'Getafe '+(i+1),''));const gb=get.concat(barca);
 const A=k=>[...Array(11)].map((_,i)=>P(k+i,(k===600?'Home ':'Away ')+(i+1),i+1,'',XY(i)));
 const sm=[...Array(7)].map((_,i)=>P(800+i,'Small '+(i+1),'',i?'':'Goalkeeper')),big=[...Array(16)].map((_,i)=>P(900+i,'Big '+(i+1),i+1,'',i<11?XY(i):null)),sb=sm.concat(big);
 const g=(side,p,m,x)=>Object.assign({side,m,p,a:null,og:false,pen:false},x||{});
 return [
 {id:'101',date:'1925-03-01',round:'Group A',home:T(368,'Sevilla FC'),away:T(13,'Atlético de Madrid'),score:{text:'2:1 (:)',ft:[2,1]},hasDetail:true,goals:[],cards:[],subs:[],lineups:{home:{formation:'',coach:'Luis García',starters:[P(1,'Antoine Griezmann','','Second Striker'),P(2,'Julián Álvarez','','Centre-Forward')].concat([...Array(9)].map((_,i)=>P(10+i,'Era '+i,'','Right-Back'))),subs:[]},away:{formation:'',coach:'15',starters:[...Array(11)].map((_,i)=>P(30+i,'Era b'+i,'','Left Winger')),subs:[]}}},
 {id:'102',date:'2011-01-09',round:'Group A',home:T(273,'Stade Rennais FC'),away:T(1159,'AS Cannes'),score:{text:'7:0 (4:0)',ft:[7,0]},hasDetail:true,goals:[g('h',ren[3],10),g('h',ren[14],70)],cards:[{side:'a',m:5,type:'Y',p:P(999,'Cannes Man')}],subs:[{side:'h',m:60,in:ren[14],out:ren[8]}],lineups:{home:{formation:'4-3-3',coach:'Frédéric Antonetti',starters:ren.slice(0,9),subs:[]},away:{formation:'4-3-3',coach:'Albert Emon',starters:ren.slice(9),subs:[]}}},
 {id:'103',date:'1977-10-10',round:'Group A',home:T(3709,'Getafe CF'),away:T(131,'FC Barcelona'),score:{text:'3:3 (2:1)',ft:[3,3]},hasDetail:true,goals:[g('h',get[4],20),g('a',barca[5],30)],cards:[],subs:[],lineups:{home:{formation:'',coach:'',starters:gb.slice(0,9),subs:[]},away:{formation:'',coach:'',starters:gb.slice(9),subs:[]}}},
 {id:'104',date:'2010-10-10',round:'Group A',home:T(1,'Home'),away:T(2,'Away'),score:{text:'2:0 (1:0)',ft:[2,0]},hasDetail:true,goals:[g('h',A(600)[9],20,{pen:true,text:"Home 10, Penalty, 1. Tournament Goal Assist: Handball by Away 4",a:A(700)[3]}),g('h',A(600)[9],50,{pen:true,text:'Home 10, Penalty, 2. Tournament Goal Assist: Home 7, Penalty: Fouled player',a:A(600)[6]}),g('h',A(600)[8],80,{text:'Home 9, Right-footed shot Assist: Home 8, Pass, 3. Tournament Assist',a:A(600)[7]})],cards:[],subs:[],lineups:{home:{formation:'4-4-2',coach:'Coach H',starters:A(600),subs:[]},away:{formation:'4-4-2',coach:'Coach A',starters:A(700),subs:[]}}},
 {id:'105',date:'1994-10-10',round:'Group A',home:T(77,'Small FC'),away:T(88,'Big FC'),score:{text:'0:3 (0:1)',ft:[0,3]},hasDetail:true,goals:[g('a',big[10],20),g('a',big[12],70)],cards:[],subs:[],lineups:{home:{formation:'4-3-3',coach:'Same Man',starters:sb.slice(0,12).slice(0,11),subs:sb.slice(11,12)},away:{formation:'4-3-3',coach:'Same Man',starters:sb.slice(12),subs:[]}}},
 {id:'106',date:'1973-10-10',round:'Group A',home:T(78,'Laval'),away:T(89,'Avignon'),score:{text:'1:0 (:)',ft:[1,0]},hasDetail:true,goals:[],cards:[],subs:[],lineups:{home:{formation:'',coach:'',starters:barca.map(p=>Object.assign({},p,{id:'9'+p.id})),subs:[]},away:{formation:'',coach:'',starters:[],subs:[]}}}]};
let bad=0;const ok=(n,c,x)=>{if(!c)bad++;console.log((c?'✓ ':'✗ ')+n+(c?'':' → '+JSON.stringify(x)))};
const ids=t=>t.starters.concat(t.subs).map(p=>+p.id);const rng=(a,n)=>[...Array(n)].map((_,i)=>a+i);const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
{ // ١) الدالة لحالها
 global.window=global;require('../lufake.js');const D={matches:M()};const n=window.__TMLUD(D);const m=Object.fromEntries(D.matches.map(x=>[x.id,x]));
 ok('1925 انخفت وما ضاعت',!m[101].lineups&&m[101].lineupsX.home.starters[0].name==='Antoine Griezmann',m[101]);
 ok('رين: 18 لاعب لفريق واحد',eq(ids(m[102].lineups.home),rng(300,18))&&m[102].lineups.home.starters.length===11&&!ids(m[102].lineups.away).length,m[102].lineups);
 ok('رين: المدربين زي ما هم',m[102].lineups.home.coach==='Frédéric Antonetti'&&m[102].lineups.away.coach==='Albert Emon',m[102].lineups);
 ok('خيتافي 6 وبرشلونة 11',eq(ids(m[103].lineups.home),rng(500,6))&&eq(ids(m[103].lineups.away),rng(400,11)),m[103].lineups);
 ok('الحديثة ما تغيّرت',eq(ids(m[104].lineups.home),rng(600,11))&&eq(ids(m[104].lineups.away),rng(700,11)),m[104].lineups);
 ok('لمسة إيد مش صناعة',!m[104].goals[0].a&&m[104].goals[0].cause.name==='Away 4'&&m[104].goals[0].causeT==='hand',m[104].goals[0]);
 ok('اللي انعمل عليه الفاول مش صانع',!m[104].goals[1].a&&m[104].goals[1].won.name==='Home 7',m[104].goals[1]);
 ok('الصانع الحقيقي ضل',m[104].goals[2].a&&m[104].goals[2].a.name==='Home 8',m[104].goals[2]);
 ok('الصغير 7 والكبير 11+5',eq(ids(m[105].lineups.home),rng(800,7))&&m[105].lineups.away.starters.length===11&&m[105].lineups.away.subs.length===5,m[105].lineups);
 ok('نفس المدرب للفريقين ← فاضي',!m[105].lineups.home.coach&&!m[105].lineups.away.coach,m[105].lineups);
 ok('قائمة ما بنعرف لمين ← مخفية',!m[106].lineups&&m[106].lineupsX,m[106]);
 const s=JSON.stringify(D);window.__TMLUD(D);ok('مرتين نفس النتيجة',JSON.stringify(D)===s);
 ok('قبل/بعد كل اللاعبين موجودين',M().every(x=>{const y=m[x.id],z=y.lineups||y.lineupsX;return eq(ids(x.lineups.home).concat(ids(x.lineups.away)).sort(),ids(z.home).concat(ids(z.away)).sort())}));
}
(async()=>{const b=await chromium.launch();
for(const dev of ['iPhone 13','iPad Mini']){const ctx=await b.newContext({...devices[dev]});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.route('**/*',r=>/^https:\/\/www\.transfermarkt\.com\//.test(r.request().url())?r.fulfill({contentType:'text/html',body:'<html><head><meta name=viewport content="width=device-width,initial-scale=1"></head><body><p>x</p></body></html>'}):r.abort());await p.goto('https://www.transfermarkt.com/');
 const rec={key:'FRC-2010',data:{meta:{id:'FRC',slug:'coupe-de-france',season:'2010',seasonLabel:'10/11',name:'Coupe de France'},matches:M(),groups:[],rounds:[{name:'Group A'}],stats:[]}};
 await p.evaluate(async rec=>{const db=await new Promise(r=>{const q=indexedDB.open('tm-viewer',2);q.onupgradeneeded=()=>{const d=q.result;d.createObjectStore('tours',{keyPath:'key'});d.createObjectStore('idx',{keyPath:'key'});d.createObjectStore('assets')};q.onsuccess=()=>r(q.result)});
  const t=db.transaction(['tours','idx'],'readwrite');t.objectStore('tours').put(rec);t.objectStore('idx').put({key:rec.key,data:{meta:rec.data.meta,matches:rec.data.matches.map(m=>({id:m.id,date:m.date})),light:1}});await new Promise(z=>t.oncomplete=z);db.close()},rec);
 await p.addScriptTag({path:OUT});await p.waitForTimeout(1500);await p.evaluate(()=>window.__TMTOUROPEN('FRC-2010'));await p.waitForTimeout(1500);
 const R=await p.evaluate(async()=>{const W=t=>new Promise(z=>setTimeout(z,t));const R=document.getElementById('tmw-view').shadowRoot;const out={};
  const arts=()=>[...R.querySelectorAll('#app article.match')];
  for(let i=0;i<6;i++){let a=arts()[i];if(!a)break;const nm=a.innerText.replace(/\s+/g,' ');a.querySelector('.mhead').click();await W(350);a=arts()[i];const gl=a.innerText.replace(/\s+/g,' ');const t=[...a.querySelectorAll('.mdet button')].find(x=>/التشكيل/.test(x.textContent));if(t){t.click();await W(350);a=arts()[i]}
   out[i]={nm:nm.slice(0,300),gl:gl.slice(0,900),tx:(a.querySelector('.mdet')||a).innerText.replace(/\s+/g,' ').slice(0,900)};a.querySelector('.mhead').click();await W(200)}
  return out});
 const f=Object.values(R);if(process.env.DBG)console.log(JSON.stringify(R,null,1).slice(0,6000));
 ok(dev+' 1925: رسالة بدل التشكيلة',f.some(o=>/كان طالع هون لاعبين من زمن ثاني/.test(o.tx)),f.map(o=>o.tx.slice(0,200)));
 ok(dev+' قائمة مش معروف لمين: رسالتها لحالها',f.some(o=>/مش واضح لأي فريق/.test(o.tx)),f.map(o=>o.tx.slice(0,200)));
 ok(dev+' رين: كل اللاعبين تحت رين',f.some(o=>/Rennes 18/.test(o.tx)&&/Rennes 1\b/.test(o.tx)),f.map(o=>o.tx.slice(0,400)));
 ok(dev+' ولا مكان فيه غريزمان',!f.some(o=>/غريزمان|Griezmann/.test(o.tx)),0);
 ok(dev+' الجزاء مكتوب صح',f.some(o=>/كسب الجزاء/.test(o.gl)&&/لمسة يد/.test(o.gl)),f.map(o=>o.gl.slice(0,300)));
 const raw=await p.evaluate(async()=>{const db=await new Promise(r=>{const q=indexedDB.open('tm-viewer');q.onsuccess=()=>r(q.result)});const v=await new Promise(r=>{const q=db.transaction('tours').objectStore('tours').get('FRC-2010');q.onsuccess=()=>r(q.result)});db.close();return JSON.stringify(v.data.matches.map(m=>[m.id,m.lineups,m.goals]))});
 ok(dev+' المحفوظ عنده زي ما هو',raw===JSON.stringify(rec.data.matches.map(m=>[m.id,m.lineups,m.goals])),raw.slice(0,300));
 await p.evaluate(async()=>{const W=t=>new Promise(z=>setTimeout(z,t));document.querySelectorAll('body *, html > *').forEach(e=>{if(e.shadowRoot&&e.id!=='tmw-view')e.style.display='none'});const R=document.getElementById('tmw-view').shadowRoot;const f=()=>[...R.querySelectorAll('#app article.match')].find(x=>/Home 10/.test(x.innerText));f().querySelector('.mhead').click();await W(500);f().scrollIntoView({block:'start'})});await p.waitForTimeout(300);await p.screenshot({path:SP+dev.replace(' ','_')+'_lufake.png'});
 console.log(dev,'ERR',JSON.stringify(errs));if(errs.length)bad++;await ctx.close()}
await b.close();console.log(bad?'✗ في '+bad+' مشاكل':'كله تمام')})();
