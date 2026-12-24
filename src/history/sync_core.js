/* مفاتيح تحدي 30 اللي بتنولد مع تجهيز الأسئلة: بتنتقل مع البنك بس (التجهيز الأحدث بيغلب) */
const SY_PREP={meta:1,imgk:1,starn:1,posn:1,natn:1};
/* دمج المحفوظات: كل إشي من الجهازين، وإذا نفس العنصر بالجهتين: الأحدث (at) أو الأكبر */
function fbMergeObj(c,v,dep){const po=x=>x&&typeof x==='object'&&!Array.isArray(x);if(Array.isArray(c)&&Array.isArray(v)){const S=new Set(c.map(x=>JSON.stringify(x)));const o=c.slice();v.forEach(x=>{const j=JSON.stringify(x);if(!S.has(j)){S.add(j);o.push(x)}});return o}
  if(!po(c)||!po(v))return fbSize(v)>fbSize(c)?v:c;if(typeof c.at==='number'||typeof v.at==='number')return (+v.at||0)>(+c.at||0)?v:c;if(c.finals&&v.finals)return fbMergeFin(c,v);
  const o=Object.assign({},c);Object.keys(v).forEach(k=>{if(!(k in o))o[k]=v[k];else if(dep>0)o[k]=fbMergeObj(o[k],v[k],dep-1);else if(typeof o[k]==='number'&&typeof v[k]==='number')o[k]=Math.max(o[k],v[k]);else if(po(o[k])&&po(v[k])&&(typeof o[k].at==='number'||typeof v[k].at==='number'))o[k]=(+v[k].at||0)>(+o[k].at||0)?v[k]:o[k];else if(fbSize(v[k])>fbSize(o[k]))o[k]=v[k]});return o}
/* ☁️ مزامنة المكتبة كاملة بين الأجهزة: ريبو خاص على GitHub (maktabati-sync).
   المكتبة بتتقسم أجزاء (مواسم البطولات كل عقد لحاله، وكل قاعدة بيانات، والإعدادات). كل جزء إله بصمة،
   وبيرتفع أو بينسحب بس اللي تغيّر. السحب بيستعمل «استرجع ودمج» نفسه: بيضيف الجديد وما بيمسح إشي. */
/* المفتاح وحالة المزامنة: بـlocalStorage، وإذا امتلى (سفاري بيعطي ~5MB) بقاعدة mkSync (اسمها مش tm… فما بتدخل بالنسخ ولا بالمزامنة) */
const syIdb=(k,v)=>new Promise(res=>{let r;try{r=indexedDB.open('mkSync',1)}catch(e){res(undefined);return}r.onupgradeneeded=()=>{try{r.result.createObjectStore('kv')}catch(e){}};r.onerror=()=>res(undefined);r.onsuccess=()=>{const d=r.result;try{const t=d.transaction('kv',v===undefined?'readonly':'readwrite');const q=v===undefined?t.objectStore('kv').get(k):(v===null?t.objectStore('kv').delete(k):t.objectStore('kv').put(v,k));t.oncomplete=()=>{d.close();res(q.result)};t.onerror=t.onabort=()=>{d.close();res(undefined)}}catch(e){d.close();res(undefined)}}});
const SY={repo:'maktabati-sync',mem:{},
  tk:()=>{let v='';try{v=localStorage.getItem('tmSyncTok')||''}catch(e){}return v||SY.mem.tok||''},
  st:()=>{let v=null;try{v=localStorage.getItem('tmSyncSt')}catch(e){}if(v){try{return JSON.parse(v)}catch(e){}}return JSON.parse(JSON.stringify(SY.mem.st||{}))},
  save:o=>{SY.mem.st=o;let ok=false;try{localStorage.setItem('tmSyncSt',JSON.stringify(o));ok=true}catch(e){}if(!ok){try{localStorage.removeItem('tmSyncSt')}catch(e){}syIdb('st',o)}},
  setTok:async v=>{SY.mem.tok=v||'';try{if(v)localStorage.setItem('tmSyncTok',v);else localStorage.removeItem('tmSyncTok')}catch(e){}await syIdb('tok',v||null);return SY.tk()===(v||'')},
  load:async()=>{if(SY.mem.ld)return;const t=await syIdb('tok'),s=await syIdb('st');if(t&&!SY.mem.tok)SY.mem.tok=t;if(s&&!SY.mem.st)SY.mem.st=s;SY.mem.ld=1}};
const syZz=ms=>new Promise(r=>setTimeout(r,ms));
const syDev=()=>{const u=navigator.userAgent||'';return /iPad|Macintosh/.test(u)&&navigator.maxTouchPoints>1?'آيباد':/iPhone/.test(u)?'آيفون':'جهاز'};
async function syGH(path,opt){opt=opt||{};const h={Authorization:'Bearer '+SY.tk(),Accept:opt.raw?'application/vnd.github.raw':'application/vnd.github+json'};let body;if(opt.body!==undefined){h['Content-Type']='application/json';body=JSON.stringify(opt.body)}
  for(let t=1;t<=5;t++){let r;try{r=await fetch('https://api.github.com'+path,{method:opt.method||'GET',headers:h,body,cache:'no-store'})}catch(e){if(t===5)throw new Error('ما في نت أو GitHub مش راد');await syZz(t*2000);continue}
    if(r.status===404&&opt.ok404)return null;
    if((r.status===403||r.status===429)&&t<5&&(r.headers.get('retry-after')||r.headers.get('x-ratelimit-remaining')==='0')){await syZz(Math.min(90,(+r.headers.get('retry-after')||20*t))*1000);continue}
    if(r.status>=500&&t<5){await syZz(t*3000);continue}
    if(!r.ok){let m='';try{m=(await r.json()).message||''}catch(e){}const E=new Error(r.status===401?'المفتاح غلط أو انتهى — حط مفتاح جديد':'GitHub '+r.status+(m?': '+m:''));E.status=r.status;throw E}
    return opt.raw?await r.blob():(r.status===204?null:await r.json())}}
try{window.__TMSY={gh:syGH,tk:()=>SY.tk(),load:()=>SY.load(),repo:SY.repo}}catch(e){}
async function syHash(s){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return Array.from(new Uint8Array(b)).slice(0,12).map(x=>x.toString(16).padStart(2,'0')).join('')}
async function syGzText(blob){return await new Response(blob.stream().pipeThrough(new DecompressionStream('gzip'))).text()}
async function syBlobHash(blob){const t=await syGzText(blob);return syHash(t.slice(t.indexOf('\n')+1))}
const syTB=k=>{const s=String(k),m=/^(.*)-(\d{4})$/.exec(s);const nm=(m?m[1]:s.replace(/-[^-]*$/,''))||'x';return 't_'+nm.replace(/[^A-Za-z0-9_.]/g,'_')+(m?'_'+m[2].slice(0,3):'')};
async function syQ30At(){let d=null;try{d=await fbOpen('tm-30')}catch(e){}if(!d)return 0;try{if(!d.objectStoreNames.contains('kv'))return 0;return await new Promise(res=>{const q=d.transaction('kv').objectStore('kv').get('meta');q.onsuccess=()=>res(+(q.result&&q.result.at)||0);q.onerror=()=>res(0)})}catch(e){return 0}finally{d.close()}}
const syFnv=(h,t)=>{let a=h[0],b=h[1];for(let i=0;i<t.length;i++){const c=t.charCodeAt(i);a=Math.imul(a^c,16777619)>>>0;b=Math.imul(b^c,2246822519)>>>0;b=(b^(b>>>13))>>>0}h[0]=a;h[1]=b;return h};
const syHx=h=>h[0].toString(16).padStart(8,'0')+h[1].toString(16).padStart(8,'0');
const syPartOf=(k,K)=>K<=1?0:syFnv([2166136261,1],JSON.stringify(k))[0]%K;
const SY_PART=16e6;/* حجم الجزء قبل الضغط (~16MB) — GitHub ما بيقبل ملفات كبيرة كثير */
async function syQ30Meta(){let d=null;try{d=await fbOpen('tm-30')}catch(e){}if(!d)return null;try{if(!d.objectStoreNames.contains('kv'))return null;return await new Promise(res=>{const q=d.transaction('kv').objectStore('kv').get('meta');q.onsuccess=()=>res(q.result||null);q.onerror=()=>res(null)})}catch(e){return null}finally{d.close()}}
async function syQ30SetMeta(m,ks,pk){const d=await fbOpen('tm-30');if(!d||!d.objectStoreNames.contains('kv'))throw new Error('ما في قاعدة تحدي 30');try{/* الأسئلة الجاهزة القديمة اللي مش بالتجهيز الجديد بتنشال، بعد ما ينسحب كل الجديد */const del={};for(const x of Object.keys(ks||{})){if(!d.objectStoreNames.contains(x))continue;const keep=new Set(ks[x].map(k=>JSON.stringify(k)));del[x]=(await fbKeys(d,x)).filter(k=>!keep.has(JSON.stringify(k)))}
    const S=['kv'].concat(Object.keys(del));await new Promise((res,rej)=>{const t=d.transaction(S,'readwrite');for(const x in del)del[x].forEach(k=>t.objectStore(x).delete(k));for(const k in (pk||{}))t.objectStore('kv').put(fbDec(pk[k]),k);t.objectStore('kv').put(m,'meta');t.oncomplete=res;t.onerror=()=>rej(t.error)})}finally{d.close()}}
async function syDbParts(nm,say,B,o){o=o||{};let d=null;try{d=await fbOpen(nm)}catch(e){}if(!d)return;
  try{const skip=FB_SKIPST[nm]||{};const stores=o.stores?o.stores.filter(x=>d.objectStoreNames.contains(x)):[...d.objectStoreNames].filter(x=>!skip[x]);
    for(const st of stores){let tot=0,cnt=0;await fbCursor(d,st,async R=>{for(const [k,v] of R){tot+=fbSize(v)+40;cnt++}});if(!cnt)continue;
      const K=Math.max(1,2**Math.ceil(Math.log2(Math.max(1,tot/SY_PART))));const H=[...Array(K)].map(()=>[2166136261,1]),N=new Array(K).fill(0);let c=0;
      await fbCursor(d,st,async R=>{for(const [k,v] of R){const q=syPartOf(k,K);syFnv(H[q],JSON.stringify({s:st,k,v:await fbEnc(v)}));N[q]++;c++}if(c%2000<150)say('⏳ بفحص '+nm+'/'+st+': '+c+'/'+cnt)});
      const base=(o.pre||'d_')+nm.replace(/[^A-Za-z0-9_.-]/g,'_')+'__'+st.replace(/[^A-Za-z0-9_.-]/g,'_')+'__'+K+'_';
      const grp={nm,st,K,need:new Set(),blobs:{},at:o.at};
      for(let q=0;q<K;q++){if(!N[q])continue;const name=base+q;B[name]={h:(o.at?'at'+o.at+'_':'')+syHx(H[q]),n:N[q],at:o.at,fol:!!Object.keys(FB_FOLLOW[nm]||{}).includes(st),grp,q,make:async()=>{if(!grp.blobs[q])await syDbBuild(grp,say,q);const b=grp.blobs[q];delete grp.blobs[q];return b}}}}}
  finally{d.close()}}
async function syDbBuild(grp,say,q0){const d=await fbOpen(grp.nm);if(!d)throw new Error('ما لقيت '+grp.nm);
  try{const W={},need=[q0].concat([...grp.need].filter(x=>x!==q0).slice(0,5));need.forEach(q=>{W[q]=gzWriter()});const sch=JSON.stringify({db:grp.nm,ver:d.version,stores:fbSchema(d,[grp.st])})+'\n';
    for(const q of need){await W[q].line(JSON.stringify({tmFullBackup:1,v:1,date:new Date(grp.at||Date.now()).toISOString(),host:location.host,ls:{},part:'sync'})+'\n');await W[q].line(sch)}
    let c=0;await fbCursor(d,grp.st,async R=>{for(const [k,v] of R){const q=syPartOf(k,grp.K);if(!W[q])continue;await W[q].line(JSON.stringify({s:grp.st,k,v:await fbEnc(v)})+'\n');c++}say('⏳ بجهّز '+grp.nm+'/'+grp.st+': '+c)});
    for(const q of need){await W[q].line(JSON.stringify({end:1})+'\n');grp.blobs[q]=await W[q].done();grp.need.delete(q)}}
  finally{d.close()}}
async function syLocal(say,man){const B={};man=man||{b:{}};
  const d=await fbOpen('tm-viewer');if(d){try{const tk=await fbKeys(d,'tours');const G={};tk.forEach(k=>{const n=syTB(k);(G[n]=G[n]||[]).push(k)});const hasIdx=d.objectStoreNames.contains('idx');let i=0;const NN=Object.keys(G);
    for(const n of NN){i++;if(i%20===0)say('⏳ بفحص البطولات '+i+'/'+NN.length);const ks=G[n].slice().sort();const V=hasIdx?await fbGetMany(d,'idx',ks):[];B[n]={h:await syHash(JSON.stringify(ks.map((k,j)=>[k,V[j]===undefined?null:V[j]]))),n:ks.length,make:async()=>(await toursPart({t:ks},0,1,()=>{})).blob}}}finally{d.close()}}
  let names=await fbNames();if(names.indexOf('tm-30')<0)names.push('tm-30');names=names.filter(n=>n!=='tm-viewer');
  for(const nm of names){say('⏳ بفحص '+nm);await syDbParts(nm,say,B)}
  const qa=await syQ30At();if(qa&&qa>(+(man.b.qmeta||{}).at||0)){say('⏳ بفحص بنك الأسئلة');await syDbParts('tm-30',say,B,{stores:Object.keys(FB_SKIPST['tm-30']||{}),pre:'qb_',at:qa});const m=await syQ30Meta();if(m)B.qmeta={h:'at'+qa,n:1,at:qa,make:async()=>{const d=await fbOpen('tm-30');const ks={};try{for(const x of Object.keys(FB_SKIPST['tm-30']||{}))if(d.objectStoreNames.contains(x))ks[x]=await fbKeys(d,x)}finally{d.close()}const pk={};{const d2=await fbOpen('tm-30');try{for(const k of Object.keys(SY_PREP))if(k!=='meta'){const v=await new Promise(res=>{const q=d2.transaction('kv').objectStore('kv').get(k);q.onsuccess=()=>res(q.result);q.onerror=()=>res(undefined)});if(v!==undefined)pk[k]=await fbEnc(v)}}finally{d2.close()}}return new Blob([JSON.stringify({at:qa,meta:await fbEnc(m),ks,pk})],{type:'application/json'})}}}
  const r=await fullBackup(()=>{},{only:['__none__'],label:'ls'});if(r.nls){const t=await syGzText(r.blob);const hd=JSON.parse(t.slice(0,t.indexOf('\n')));const ks=Object.keys(hd.ls).sort();const sj=v=>{try{const o=JSON.parse(v);const z=x=>Array.isArray(x)?x.map(z):(x&&typeof x==='object')?Object.keys(x).sort().reduce((a,k)=>(a[k]=z(x[k]),a),{}):x;return JSON.stringify(z(o))}catch(e){return v}};B.ls={h:await syHash(JSON.stringify(ks.map(k=>[k,sj(hd.ls[k])]))),n:r.nls,blob:r.blob}}
  return B}
async function syRun(say){await SY.load();if(!CANZ)throw new Error('الجهاز ما بيدعم الضغط — حدّث iOS');if(!SY.tk())throw new Error('حط مفتاح GitHub أول');
  const me=await syGH('/user');const R='/repos/'+me.login+'/'+SY.repo;const rp=await syGH(R,{ok404:1});
  if(!rp)throw new Error('ما لقيت ريبو «'+SY.repo+'» بحسابك، أو المفتاح ما إله صلاحية عليه');if(!rp.private)throw new Error('الريبو «'+SY.repo+'» مش خاص — خليه Private من إعداداته وبعدين جرّب');
  const br=rp.default_branch||'main';let A=0,U=0;
  for(let att=1;att<=3;att++){
    const ref=await syGH(R+'/git/ref/heads/'+br);const head=ref.object.sha;const cm=await syGH(R+'/git/commits/'+head);const tr=await syGH(R+'/git/trees/'+cm.tree.sha);
    let man={v:1,b:{}};const mf=(tr.tree||[]).find(x=>x.path==='manifest.json');if(mf){try{man=JSON.parse(await (await syGH(R+'/git/blobs/'+mf.sha,{raw:1})).text())}catch(e){}}man.b=man.b||{};
    const st=SY.st();st.p=st.p||{};
    const qa0=await syQ30At();
    const qmA=+(man.b.qmeta||{}).at||0;const isQ=n=>n==='qmeta'||n.indexOf('qb_')===0;const pull=Object.keys(man.b).filter(n=>n!=='q30bank'&&man.b[n].h!==st.p[n]&&!(isQ(n)&&(qmA<=qa0||(+man.b[n].at||0)!==qmA))).sort((x,y)=>((x==='qmeta')-(y==='qmeta'))||((+!!man.b[x].fol)-(+!!man.b[y].fol)));let pi=0;const ctx={};
    for(const n of pull){pi++;say('⬇️ بسحب '+pi+'/'+pull.length+' ('+n+')');const bl=await syGH(R+'/git/blobs/'+man.b[n].sha,{raw:1});if(n==='qmeta'){const j=JSON.parse(await bl.text());if(j.at>await syQ30At()){await syQ30SetMeta(fbDec(j.meta),j.ks,j.pk);say('✔ بنك الأسئلة صار من تجهيز '+new Date(j.at).toLocaleString('ar'))}st.p[n]=man.b[n].h;SY.save(st);continue}let f;try{f=new File([bl],n+'.tmbak.gz')}catch(e){f=bl;f.name=n+'.tmbak.gz'}const r=await fullRestore(f,()=>{},false,new Set(),ctx);A+=r.added;U+=r.upd;st.p[n]=man.b[n].h;SY.save(st)}
    if(pull.length)say('✔ سحبت '+pull.length+' جزء: '+A+' جديد، '+U+' تحدّث');
    const L=await syLocal(say,man);
    const push=Object.keys(L).filter(n=>!man.b[n]||man.b[n].h!==L[n].h).sort((x,y)=>(x==='qmeta')-(y==='qmeta'));
    if(!push.length){st.at=Date.now();SY.save(st);say('✅ كلشي متزامن'+(pull.length?'':' — ما في إشي جديد'));return{A,U,up:0,pull:pull.length}}
    push.forEach(n=>{if(L[n].grp)L[n].grp.need.add(L[n].q)});
    let ents=[],k=0,mb=0,bat=0,up=0,bad=[],tree=cm.tree.sha,par=head;const nb=Object.assign({},man.b),done=[];
    const commit=async()=>{if(!ents.length)return;const mbl=await syGH(R+'/git/blobs',{method:'POST',body:{content:JSON.stringify({v:1,b:nb}),encoding:'utf-8'}});ents.push({path:'manifest.json',mode:'100644',type:'blob',sha:mbl.sha});
      const nt=await syGH(R+'/git/trees',{method:'POST',body:{base_tree:tree,tree:ents}});const nc=await syGH(R+'/git/commits',{method:'POST',body:{message:'مزامنة من '+syDev()+' — '+ents.length+' ملف',tree:nt.sha,parents:[par]}});
      await syGH(R+'/git/refs/heads/'+br,{method:'PATCH',body:{sha:nc.sha}});tree=nt.sha;par=nc.sha;ents=[];bat=0;done.splice(0).forEach(n=>{st.p[n]=L[n].h});st.at=Date.now();SY.save(st);say('💾 انحفظ على GitHub ('+up+'/'+push.length+')')};
    try{for(const n of push){k++;if(n==='qmeta'){if(bad.some(isQ)){bad.push(n);say('⚠️ بنك الأسئلة ما كمل — بكمّله المرة الجاية','e');continue}await commit();Object.keys(nb).filter(x=>x.indexOf('qb_')===0&&!L[x]).forEach(x=>{delete nb[x];ents.push({path:'b/'+x+'.gz',mode:'100644',type:'blob',sha:null})})}let blob;try{blob=L[n].blob||await L[n].make()}catch(e){bad.push(n);say('⚠️ ما قدرت أجهّز '+n+': '+(e&&e.message||e),'e');continue}
      if(blob.size>60e6){bad.push(n);say('⚠️ '+n+' كبير كثير ('+(blob.size/1048576).toFixed(0)+' MB) — تخطيته','e');continue}
      mb+=blob.size;bat+=blob.size;say('⬆️ برفع '+k+'/'+push.length+' ('+n+') — '+(mb/1048576).toFixed(1)+' MB');
      let b;try{b=await syGH(R+'/git/blobs',{method:'POST',body:{content:await b64(blob),encoding:'base64'}})}catch(e){if(e.status===422){bad.push(n);say('⚠️ GitHub رفض '+n+' ('+(blob.size/1048576).toFixed(1)+' MB) — تخطيته','e');continue}throw e}
      ents.push({path:'b/'+n+'.gz',mode:'100644',type:'blob',sha:b.sha});nb[n]={h:L[n].h,sha:b.sha,n:L[n].n,at:L[n].at||Date.now(),dev:syDev(),fol:L[n].fol?1:0};done.push(n);up++;
      if(ents.length>=25||bat>=50e6)await commit();if(push.length>30)await syZz(700)}
      await commit()}
    catch(e){if(e.status===422&&att<3){say('↻ الجهاز الثاني رفع بنفس اللحظة — بعيد');continue}throw e}
    say((bad.length?'⚠️ ':'✅ ')+'خلص: رفعت '+up+' جزء ('+(mb/1048576).toFixed(1)+' MB)'+(bad.length?' — ما انرفع: '+bad.join('، '):''));return{A,U,up,pull:pull.length}}}
function syCard(el){const st=SY.st();const log=el('div',{class:'msgs'});const lg=(t,c)=>log.prepend(el('div',{class:c==='e'?'e':''},t));const wrap=el('div',{class:'card'});const info=el('div',{class:'mut',style:'line-height:1.9'});
  const tok=el('input',{type:'password',placeholder:'الصق المفتاح هون (github_pat_…)',style:'flex:1;min-width:200px;font-size:15px;padding:7px'});
  const bS=el('button',{class:'p'},'☁️ زامن هلّق');const bK=el('button',null,'🔑 حفظ المفتاح');const bE=el('button',null,'✏️ غيّر المفتاح');
  const kRow=el('div',{class:'hr',style:'flex-wrap:wrap;gap:6px;margin-top:8px'},tok,bK);
  const draw=()=>{const has=!!SY.tk(),s=SY.st();info.replaceChildren(has?('✅ المفتاح محفوظ على هالجهاز. '+(s.at?'آخر مزامنة: '+new Date(s.at).toLocaleString('ar'):'لسا ما زامنت')):'','');kRow.style.display=has?'none':'';bS.style.display=has?'':'none';bE.style.display=has?'':'none';if(!has)info.append(el('div',null,'مرة وحدة على كل جهاز: ',el('a',{href:'https://github.com/settings/personal-access-tokens/new?name=maktabati-sync&description=%D9%85%D8%B2%D8%A7%D9%85%D9%86%D8%A9%20%D9%85%D9%83%D8%AA%D8%A8%D8%AA%D9%8A&contents=write',target:'_blank',rel:'noopener'},'اعمل مفتاح GitHub'),' ← Repository access: Only select repositories ← maktabati-sync ← Permissions: Contents = Read and write ← Generate ← انسخه والصقه تحت.'))};
  bK.onclick=async()=>{const v=tok.value.trim();if(!/^(github_pat_|ghp_)/.test(v)){lg('⚠️ هاد مش شكل مفتاح GitHub','e');return}const ok=await SY.setTok(v);tok.value='';lg(ok?'🔑 انحفظ المفتاح':'⚠️ ما قدرت أحفظ المفتاح على هالجهاز','e');draw()};
  bE.onclick=async()=>{await SY.setTok('');draw()};
  bS.onclick=async()=>{bS.disabled=true;const t0=Date.now();try{const r=await syRun((t,c)=>lg(t,c));lg('⏱ '+Math.round((Date.now()-t0)/1000)+' ثانية'+(r.pull?' — سكّر مكتبتي وافتحها عشان تشوف اللي انسحب':''))}catch(e){lg('⚠️ '+(e&&e.message||e),'e')}bS.disabled=false;draw()};
  wrap.append(el('h3',null,'☁️ مزامنة بين الآيباد والآيفون'),el('div',{class:'mut',style:'line-height:1.9'},'بتنقل المكتبة كاملة (البطولات، المسيرات، اللاعبين، النهائيات، الجوائز، أسئلة وتقدّم تحدي 30، والإعدادات) عن طريق ريبو خاص فيك على GitHub. بترفع وبتسحب الجديد واللي تغيّر بس، والدمج ما بيمسح إشي. أول مرة بتطول شوي.'),info,kRow,el('div',{class:'hr',style:'flex-wrap:wrap;gap:6px;margin-top:8px'},bS,bE),log);draw();SY.load().then(draw);return wrap}
