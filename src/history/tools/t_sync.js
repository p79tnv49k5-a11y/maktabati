const {chromium,devices}=require('playwright');const crypto=require('crypto');
const G={blobs:{},trees:{},commits:{},head:null,n:0};const sha=b=>crypto.createHash('sha1').update(b).digest('hex');
{const t='t0';G.trees[t]={'README.md':(()=>{const b=Buffer.from('hi');const s=sha(b);G.blobs[s]=b;return s})()};G.commits.c0={tree:t};G.head='c0'}
async function api(route){const req=route.request();const u=new URL(req.url());const p=u.pathname,m=req.method();const J=(o,st=200)=>route.fulfill({status:st,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify(o)});
 if(m==='OPTIONS')return route.fulfill({status:204,headers:{'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'}});
 const R='/repos/u/maktabati-sync';let mm;
 if(p==='/user')return J({login:'u'});if(p===R)return J({private:true,default_branch:'main'});
 if(p===R+'/git/ref/heads/main')return J({object:{sha:G.head}});
 if(p===R+'/git/refs/heads/main'&&m==='PATCH'){const b=JSON.parse(req.postData());G.head=b.sha;return J({})}
 if((mm=/\/git\/commits\/(\w+)$/.exec(p)))return J({tree:{sha:G.commits[mm[1]].tree}});
 if(p===R+'/git/commits'&&m==='POST'){const b=JSON.parse(req.postData());const s='c'+(++G.n);G.commits[s]={tree:b.tree};return J({sha:s})}
 if((mm=/\/git\/trees\/(\w+)$/.exec(p)))return J({tree:Object.keys(G.trees[mm[1]]).filter(x=>!x.includes('/')).map(x=>({path:x,sha:G.trees[mm[1]][x]}))});
 if(p===R+'/git/trees'&&m==='POST'){const b=JSON.parse(req.postData());const t='t'+(++G.n);G.trees[t]=Object.assign({},G.trees[b.base_tree]);b.tree.forEach(e=>G.trees[t][e.path]=e.sha);return J({sha:t})}
 if((mm=/\/git\/blobs\/(\w+)$/.exec(p)))return route.fulfill({status:200,headers:{'access-control-allow-origin':'*'},body:G.blobs[mm[1]]});
 if(p===R+'/git/blobs'&&m==='POST'){const b=JSON.parse(req.postData());const buf=b.encoding==='base64'?Buffer.from(b.content,'base64'):Buffer.from(b.content,'utf8');const s=sha(buf);G.blobs[s]=buf;return J({sha:s},201)}
 return J({message:'nf '+m+' '+p},404)}
const seed=async(p,recs,srs)=>p.evaluate(async([recs,srs])=>{const db=await new Promise(r=>{const q=indexedDB.open('tm-viewer',2);q.onupgradeneeded=()=>{const d=q.result;d.createObjectStore('tours',{keyPath:'key'});d.createObjectStore('idx',{keyPath:'key'});d.createObjectStore('assets')};q.onsuccess=()=>r(q.result)});
 const T=n=>({id:n,name:n});const M=(i,d)=>({id:i,date:d,round:'Final',home:T('A'),away:T('B'),score:{ft:[1,0]},goals:[],cards:[],subs:[]});
 const t=db.transaction(['tours','idx'],'readwrite');recs.forEach(([id,season,d])=>{const r={key:id+'-'+season,data:{meta:{id,slug:id,season:String(season),seasonLabel:String(season),name:id},matches:[M(1,d)],groups:[],rounds:[]}};t.objectStore('tours').put(r);t.objectStore('idx').put({key:r.key,data:{meta:r.data.meta,matches:[{id:1,date:d}],light:1}})});await new Promise(r=>t.oncomplete=r);db.close();
 localStorage.setItem('tmSyncTok','github_pat_TEST');localStorage.setItem('tmEdOpen',srs)},[recs,srs]);
const keys=p=>p.evaluate(async()=>{const db=await new Promise(r=>{const q=indexedDB.open('tm-viewer');q.onsuccess=()=>r(q.result)});const k=await new Promise(r=>{const q=db.transaction('tours').objectStore('tours').getAllKeys();q.onsuccess=()=>r(q.result)});db.close();return k.join(',')+' | ls='+localStorage.getItem('tmEdOpen')+' tok?'+(localStorage.getItem('tmSyncTok')?1:0)});
const sync=async(p)=>{const r=await p.evaluate(async()=>{const roots=[document,...[...document.querySelectorAll('*')].filter(e=>e.shadowRoot).map(e=>e.shadowRoot)];for(const R of roots){const b=[...R.querySelectorAll('button')].find(x=>x.textContent.trim()==='☁️ مزامنة'||/زامن هلّق/.test(x.textContent));if(b){if(!/هلّق/.test(b.textContent)){b.click();await new Promise(r=>setTimeout(r,500))}const s=[...R.querySelectorAll('button')].find(x=>/زامن هلّق/.test(x.textContent));s.click();for(let i=0;i<120;i++){await new Promise(r=>setTimeout(r,500));const m=R.querySelector('.card .msgs');const tx=m?m.innerText:'';if(/⏱|⚠️/.test(tx.split('\n')[0]||'')&&!s.disabled)return tx.split('\n').slice(0,4).join(' ‖ ')}return 'timeout'}}return 'nobtn'});return r};
(async()=>{const b=await chromium.launch();const mk=async(dev,recs,ls)=>{const ctx=await b.newContext({...devices[dev]});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.errs=errs;
 await p.route('https://www.transfermarkt.com/**',r=>r.fulfill({contentType:'text/html',body:'<html><body><p>x</p></body></html>'}));await p.route('https://api.github.com/**',api);
 await p.goto('https://www.transfermarkt.com/');await seed(p,recs,ls);await p.addScriptTag({path:'/home/user/work/out.js'});await p.waitForTimeout(1500);return p};
 const A=await mk('iPad Mini',[['CL','2003','2004-05-26'],['CL','2004','2005-05-25'],['FIWC','2021','2022-12-18']],'{"a":1}');
 const B=await mk('iPhone 13',[['CL','2005','2006-05-17'],['AFAC','1955','1956-09-15']],'{"b":2}');
 console.log('A1',await sync(A));console.log('B1',await sync(B));console.log('A2',await sync(A));console.log('B2',await sync(B));await A.evaluate(()=>{const R=[document,...[...document.querySelectorAll('*')].filter(e=>e.shadowRoot).map(e=>e.shadowRoot)];R.forEach(r=>{const m=r.querySelector('.card .msgs');if(m)m.innerHTML=''})});
 console.log('A keys',await keys(A));console.log('B keys',await keys(B));
 console.log('remote files',Object.keys(G.trees[G.commits[G.head].tree]).join(' '));console.log('ERR',A.errs,B.errs);await b.close()})();
