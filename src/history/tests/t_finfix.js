// تصليح النهائيات والجوائز وكروت القصص (finfix/awfix/edfix) على مقاس آيفون وآيباد
const {chromium,devices}=require('playwright');const LIB=process.env.LIB||'/home/user/work/out.js';
(async()=>{const b=await chromium.launch();let bad=0;const ok=(n,v,x)=>{if(!v)bad++;console.log((v?'✓ ':'✗✗ ')+n+(v?'':' '+JSON.stringify(x).slice(0,300)))};
for(const dn of ['iPhone 13','iPad Mini']){const c=await b.newContext({...devices[dn]});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await c.route('**/*',r=>/^https:\/\/www\.transfermarkt\.com\/$/.test(r.request().url())?r.fulfill({contentType:'text/html; charset=utf-8',body:'<html><head><meta charset=utf-8></head><body><p>x</p></body></html>'}):r.abort());
await p.goto('https://www.transfermarkt.com/');await p.addScriptTag({path:LIB});await p.waitForTimeout(1200);
const R=await p.evaluate(()=>{const o={};const aw=(k,l,x)=>window.__TMAWX(k,{y:+k.split('|')[1],s:k.split('|')[1],l:l.map(e=>({e,a:''})),x});const W=r=>(r&&r.l||[]).map(w=>w.e||w.a).join('>');
o.bdo=W(aw('bdo|1995',['Hristo Stoichkov']));o.sa=JSON.stringify(aw('sa|2005',['Juventus FC']));o.arg=aw('arg|1992',['River Plate']);o.img=window.__TMAWX('img|x','data:1');
const T=(id,name)=>({id,name});const tie=window.__TMTIE([{id:1,round:'Final 1st leg',date:'2018-11-11',home:T(189,'Boca'),away:T(209,'River'),score:{ft:[2,2]}},{id:2,round:'Final 2nd leg',date:'2018-12-09',home:T(209,'River'),away:T(189,'Boca'),score:{ft:[3,1]}}]);o.tie=[tie.W.name,tie.k,tie.tot.join('-')].join(' ');
const pen=window.__TMTIE([{id:3,round:'Final',date:'2005-05-25',home:T(5,'Milan'),away:T(31,'Liverpool'),score:{ft:[3,3],pen:[2,3]}}]);o.pen=pen.W.name+' '+pen.h;
const ED=window.__TMED.edst();let n=0,em=[],qb=[];for(const k in ED)for(const y in ED[k].ed){const s=ED[k].ed[y],X=window.__TMEDF(s,ED[k].lab);n++;X.F.forEach(f=>{if(!f[1]||/undefined|null|\[object/.test(f.join(' '))||/^[\s—–-]*$/.test(f[2]))em.push([k,y,f])})}
o.n=n;o.em=em.slice(0,4);
[['GB1',2019,'19/20'],['ES1',2010,'10/11'],['FAC',2005,'05/06'],['CL',2004,'04/05']].forEach(([id,s,l])=>{const P=window.__TMEDST({id,season:s,seasonLabel:l},[]);if(!P){qb.push(id+' ما انلقت');return}P.qa.forEach(([q,a])=>{if(!q||!a||/undefined/.test(q+a)||/نهائي الدوري|استضاف (الدوري|كأس الاتحاد)/.test(q))qb.push([id,q,a])})});o.qb=qb;
o.ed=[['USC','19/01/83','82/83'],['WEPO','11/02/81','80/81'],['WEPO','02/03/80','79/80'],['GBCS','12/10/1932','32/33'],['AFCL','08/11/06','05/06'],['SUC','14/08/05','05/06']].map(([c,date,season])=>{const r=window.__TMFINED(c,{date,season,W:{name:'x'}});return c+(r?r.y:'؟')}).join(' ');
o.cn=window.__TMCN('كأس هولندا (KNVB Beker)');return o});
ok(dn+' كرة ذهبية 1995 لجورج ويا',/^(George )?Weah|ويا/.test(R.bdo),R.bdo);ok(dn+' دوري إيطاليا 2005 بدون بطل',!/"e":"Juventus/.test(R.sa.split('"m"')[0]),R.sa);ok(dn+' الأرجنتين 1992 بطلين',(R.arg.l||[]).length>=2&&!!R.arg.two,R.arg);ok(dn+' الصور ما بتتغيّر',R.img==='data:1',R.img);
ok(dn+' نهائي ذهاب وإياب',R.tie==='River a 5-3'||R.tie==='River a 3-5',R.tie);ok(dn+' نهائي ترجيح',R.pen==='Liverpool pen',R.pen);ok(dn+' كروت القصص ('+R.n+') بدون سطور فاضية',R.n>2000&&!R.em.length,R.em);ok(dn+' أسئلة القصص بمعناها',!R.qb.length,R.qb);ok(dn+' سنة نسخة النهائي',R.ed==='USC1982 WEPO1980 WEPO1979 GBCS1933 AFCL2006 SUC2006',R.ed);ok(dn+' اسم الكأس عربي بس',R.cn==='كأس هولندا',R.cn);
console.log(dn,'ERR',JSON.stringify(errs));if(errs.length)bad++;await c.close()}
await b.close();console.log(bad?'✗✗ '+bad:'ALL OK');process.exit(bad?1:0)})();
