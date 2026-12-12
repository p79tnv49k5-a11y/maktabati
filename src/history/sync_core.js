/* ☁️ مزامنة المكتبة كاملة بين الأجهزة: ريبو خاص على GitHub (maktabati-sync).
   المكتبة بتتقسم أجزاء (مواسم البطولات كل عقد لحاله، وكل قاعدة بيانات، والإعدادات). كل جزء إله بصمة،
   وبيرتفع أو بينسحب بس اللي تغيّر. السحب بيستعمل «استرجع ودمج» نفسه: بيضيف الجديد وما بيمسح إشي. */
const SY={repo:'maktabati-sync',tk:()=>{try{return localStorage.getItem('tmSyncTok')||''}catch(e){return''}},st:()=>{try{return JSON.parse(localStorage.getItem('tmSyncSt')||'{}')}catch(e){return{}}},save:o=>{try{localStorage.setItem('tmSyncSt',JSON.stringify(o))}catch(e){}}};
const syZz=ms=>new Promise(r=>setTimeout(r,ms));
const syDev=()=>{const u=navigator.userAgent||'';return /iPad|Macintosh/.test(u)&&navigator.maxTouchPoints>1?'آيباد':/iPhone/.test(u)?'آيفون':'جهاز'};
async function syGH(path,opt){opt=opt||{};const h={Authorization:'Bearer '+SY.tk(),Accept:opt.raw?'application/vnd.github.raw':'application/vnd.github+json'};let body;if(opt.body!==undefined){h['Content-Type']='application/json';body=JSON.stringify(opt.body)}
  for(let t=1;t<=5;t++){let r;try{r=await fetch('https://api.github.com'+path,{method:opt.method||'GET',headers:h,body,cache:'no-store'})}catch(e){if(t===5)throw new Error('ما في نت أو GitHub مش راد');await syZz(t*2000);continue}
    if(r.status===404&&opt.ok404)return null;
    if((r.status===403||r.status===429)&&t<5&&(r.headers.get('retry-after')||r.headers.get('x-ratelimit-remaining')==='0')){await syZz(Math.min(90,(+r.headers.get('retry-after')||20*t))*1000);continue}
    if(r.status>=500&&t<5){await syZz(t*3000);continue}
    if(!r.ok){let m='';try{m=(await r.json()).message||''}catch(e){}const E=new Error(r.status===401?'المفتاح غلط أو انتهى — حط مفتاح جديد':'GitHub '+r.status+(m?': '+m:''));E.status=r.status;throw E}
    return opt.raw?await r.blob():(r.status===204?null:await r.json())}}
async function syHash(s){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return Array.from(new Uint8Array(b)).slice(0,12).map(x=>x.toString(16).padStart(2,'0')).join('')}
async function syGzText(blob){return await new Response(blob.stream().pipeThrough(new DecompressionStream('gzip'))).text()}
async function syBlobHash(blob){const t=await syGzText(blob);return syHash(t.slice(t.indexOf('\n')+1))}
const syTB=k=>{const s=String(k),m=/^(.*)-(\d{4})$/.exec(s);const nm=(m?m[1]:s.replace(/-[^-]*$/,''))||'x';return 't_'+nm.replace(/[^A-Za-z0-9_.]/g,'_')+(m?'_'+m[2].slice(0,3):'')};
async function syQ30At(){let d=null;try{d=await fbOpen('tm-30')}catch(e){}if(!d)return 0;try{if(!d.objectStoreNames.contains('kv'))return 0;return await new Promise(res=>{const q=d.transaction('kv').objectStore('kv').get('meta');q.onsuccess=()=>res(+(q.result&&q.result.at)||0);q.onerror=()=>res(0)})}catch(e){return 0}finally{d.close()}}
async function syLocal(say){const B={};
  const d=await fbOpen('tm-viewer');if(d){try{const tk=await fbKeys(d,'tours');const G={};tk.forEach(k=>{const n=syTB(k);(G[n]=G[n]||[]).push(k)});const hasIdx=d.objectStoreNames.contains('idx');let i=0;const NN=Object.keys(G);
    for(const n of NN){i++;if(i%20===0)say('⏳ بفحص البطولات '+i+'/'+NN.length);const ks=G[n].slice().sort();const V=hasIdx?await fbGetMany(d,'idx',ks):[];B[n]={h:await syHash(JSON.stringify(ks.map((k,j)=>[k,V[j]===undefined?null:V[j]]))),n:ks.length,make:async()=>(await toursPart({t:ks},0,1,()=>{})).blob}}}finally{d.close()}}
  let names=await fbNames();if(names.indexOf('tm-30')<0)names.push('tm-30');names=names.filter(n=>n!=='tm-viewer');
  for(const nm of names){say('⏳ بفحص '+nm);const r=await fullBackup(()=>{},{only:[nm],noLS:1,label:'db'});if(!r.total)continue;B['d_'+nm.replace(/[^A-Za-z0-9_.-]/g,'_')]={h:await syBlobHash(r.blob),n:r.total,blob:r.blob}}
  const qa=await syQ30At();if(qa){B.q30bank={h:'at'+qa,n:1,at:qa,make:async()=>(await fullBackup(()=>{},{only:['tm-30'],withBank:1,noLS:1,label:'bank',date:new Date(qa).toISOString()})).blob}}
  const r=await fullBackup(()=>{},{only:['__none__'],label:'ls'});if(r.nls){const t=await syGzText(r.blob);const hd=JSON.parse(t.slice(0,t.indexOf('\n')));const ks=Object.keys(hd.ls).sort();const sj=v=>{try{const o=JSON.parse(v);const z=x=>Array.isArray(x)?x.map(z):(x&&typeof x==='object')?Object.keys(x).sort().reduce((a,k)=>(a[k]=z(x[k]),a),{}):x;return JSON.stringify(z(o))}catch(e){return v}};B.ls={h:await syHash(JSON.stringify(ks.map(k=>[k,sj(hd.ls[k])]))),n:r.nls,blob:r.blob}}
  return B}
async function syRun(say){if(!CANZ)throw new Error('الجهاز ما بيدعم الضغط — حدّث iOS');if(!SY.tk())throw new Error('حط مفتاح GitHub أول');
  const me=await syGH('/user');const R='/repos/'+me.login+'/'+SY.repo;const rp=await syGH(R,{ok404:1});
  if(!rp)throw new Error('ما لقيت ريبو «'+SY.repo+'» بحسابك، أو المفتاح ما إله صلاحية عليه');if(!rp.private)throw new Error('الريبو «'+SY.repo+'» مش خاص — خليه Private من إعداداته وبعدين جرّب');
  const br=rp.default_branch||'main';let A=0,U=0;
  for(let att=1;att<=3;att++){
    const ref=await syGH(R+'/git/ref/heads/'+br);const head=ref.object.sha;const cm=await syGH(R+'/git/commits/'+head);const tr=await syGH(R+'/git/trees/'+cm.tree.sha);
    let man={v:1,b:{}};const mf=(tr.tree||[]).find(x=>x.path==='manifest.json');if(mf){try{man=JSON.parse(await (await syGH(R+'/git/blobs/'+mf.sha,{raw:1})).text())}catch(e){}}man.b=man.b||{};
    const st=SY.st();st.p=st.p||{};
    const qa0=await syQ30At();
    const pull=Object.keys(man.b).filter(n=>man.b[n].h!==st.p[n]&&!(n==='q30bank'&&(+man.b[n].at||0)<=qa0));let pi=0;
    for(const n of pull){pi++;say('⬇️ بسحب '+pi+'/'+pull.length+' ('+n+')');const bl=await syGH(R+'/git/blobs/'+man.b[n].sha,{raw:1});let f;try{f=new File([bl],n+'.tmbak.gz')}catch(e){f=bl;f.name=n+'.tmbak.gz'}const r=await fullRestore(f,()=>{},false,new Set());A+=r.added;U+=r.upd;st.p[n]=man.b[n].h;SY.save(st)}
    if(pull.length)say('✔ سحبت '+pull.length+' جزء: '+A+' جديد، '+U+' تحدّث');
    const L=await syLocal(say);
    const push=Object.keys(L).filter(n=>n==='q30bank'?(L[n].at>(+(man.b[n]||{}).at||0)):(!man.b[n]||man.b[n].h!==L[n].h));
    if(!push.length){st.at=Date.now();SY.save(st);say('✅ كلشي متزامن'+(pull.length?'':' — ما في إشي جديد'));return{A,U,up:0,pull:pull.length}}
    const ents=[],nb=Object.assign({},man.b);let k=0,mb=0;
    for(const n of push){k++;const blob=L[n].blob||await L[n].make();mb+=blob.size;say('⬆️ برفع '+k+'/'+push.length+' ('+n+') — '+(mb/1048576).toFixed(1)+' MB');const b=await syGH(R+'/git/blobs',{method:'POST',body:{content:await b64(blob),encoding:'base64'}});ents.push({path:'b/'+n+'.gz',mode:'100644',type:'blob',sha:b.sha});nb[n]={h:L[n].h,sha:b.sha,n:L[n].n,at:L[n].at||Date.now(),dev:syDev()};if(push.length>30)await syZz(900)}
    const mbl=await syGH(R+'/git/blobs',{method:'POST',body:{content:JSON.stringify({v:1,b:nb}),encoding:'utf-8'}});ents.push({path:'manifest.json',mode:'100644',type:'blob',sha:mbl.sha});
    const nt=await syGH(R+'/git/trees',{method:'POST',body:{base_tree:cm.tree.sha,tree:ents}});const nc=await syGH(R+'/git/commits',{method:'POST',body:{message:'مزامنة من '+syDev()+' — '+push.length+' جزء',tree:nt.sha,parents:[head]}});
    try{await syGH(R+'/git/refs/heads/'+br,{method:'PATCH',body:{sha:nc.sha}})}catch(e){if(e.status===422&&att<3){say('↻ الجهاز الثاني رفع بنفس اللحظة — بعيد');continue}throw e}
    push.forEach(n=>{st.p[n]=L[n].h});st.at=Date.now();SY.save(st);say('✅ خلص: رفعت '+push.length+' جزء ('+(mb/1048576).toFixed(1)+' MB)');return{A,U,up:push.length,pull:pull.length}}}
function syCard(el){const st=SY.st();const log=el('div',{class:'msgs'});const lg=(t,c)=>log.prepend(el('div',{class:c==='e'?'e':''},t));const wrap=el('div',{class:'card'});const info=el('div',{class:'mut',style:'line-height:1.9'});
  const tok=el('input',{type:'password',placeholder:'الصق المفتاح هون (github_pat_…)',style:'flex:1;min-width:200px;font-size:15px;padding:7px'});
  const bS=el('button',{class:'p'},'☁️ زامن هلّق');const bK=el('button',null,'🔑 حفظ المفتاح');const bE=el('button',null,'✏️ غيّر المفتاح');
  const kRow=el('div',{class:'hr',style:'flex-wrap:wrap;gap:6px;margin-top:8px'},tok,bK);
  const draw=()=>{const has=!!SY.tk(),s=SY.st();info.replaceChildren(has?('✅ المفتاح محفوظ على هالجهاز. '+(s.at?'آخر مزامنة: '+new Date(s.at).toLocaleString('ar'):'لسا ما زامنت')):'','');kRow.style.display=has?'none':'';bS.style.display=has?'':'none';bE.style.display=has?'':'none';if(!has)info.append(el('div',null,'مرة وحدة على كل جهاز: ',el('a',{href:'https://github.com/settings/personal-access-tokens/new?name=maktabati-sync&description=%D9%85%D8%B2%D8%A7%D9%85%D9%86%D8%A9%20%D9%85%D9%83%D8%AA%D8%A8%D8%AA%D9%8A&contents=write',target:'_blank',rel:'noopener'},'اعمل مفتاح GitHub'),' ← Repository access: Only select repositories ← maktabati-sync ← Permissions: Contents = Read and write ← Generate ← انسخه والصقه تحت.'))};
  bK.onclick=()=>{const v=tok.value.trim();if(!/^(github_pat_|ghp_)/.test(v)){lg('⚠️ هاد مش شكل مفتاح GitHub','e');return}try{localStorage.setItem('tmSyncTok',v)}catch(e){}tok.value='';lg('🔑 انحفظ المفتاح');draw()};
  bE.onclick=()=>{try{localStorage.removeItem('tmSyncTok')}catch(e){}draw()};
  bS.onclick=async()=>{bS.disabled=true;const t0=Date.now();try{const r=await syRun(t=>lg(t));lg('⏱ '+Math.round((Date.now()-t0)/1000)+' ثانية'+(r.pull?' — سكّر مكتبتي وافتحها عشان تشوف اللي انسحب':''))}catch(e){lg('⚠️ '+(e&&e.message||e),'e')}bS.disabled=false;draw()};
  wrap.append(el('h3',null,'☁️ مزامنة بين الآيباد والآيفون'),el('div',{class:'mut',style:'line-height:1.9'},'بتنقل المكتبة كاملة (البطولات، المسيرات، اللاعبين، النهائيات، الجوائز، أسئلة وتقدّم تحدي 30، والإعدادات) عن طريق ريبو خاص فيك على GitHub. بترفع وبتسحب الجديد واللي تغيّر بس، والدمج ما بيمسح إشي. أول مرة بتطول شوي.'),info,kRow,el('div',{class:'hr',style:'flex-wrap:wrap;gap:6px;margin-top:8px'},bS,bE),log);draw();return wrap}
