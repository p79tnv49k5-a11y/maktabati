/* 🪶 فتح النسخ المحفوظة بدون ما تعبي الذاكرة (25/12). النسخة المحفوظة نفسها ما بتتغيّر.
   snSlim: الصور المكتوبة كنص جوّا الصفحة بتصير ملفات صور (blob)؛ أرشيف الجوائز كان 31 ميجا نص بأربع نسخ.
   snSplit: «كل البطولات» (132 ميجا، نص مليون عنصر) بتنقسم مرة وحدة على بطولات بقاعدة q30snap (مش من النسخة الاحتياطية)، وبتنفتح بطولة بطولة (FALL + d.__lz). */
let SNU=[],SNOK=null;const snFree=()=>{SNU.forEach(u=>{try{URL.revokeObjectURL(u)}catch(e){}});SNU=[]};
const snUrl=b=>{const u=URL.createObjectURL(b);SNU.push(u);return u};
function snBytes(uri){const b=atob(uri.slice(uri.indexOf(',')+1)),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return a}
const snType=uri=>uri.slice(5,uri.indexOf(';'));
function snBlobOk(){return SNOK||(SNOK=new Promise(r=>{try{const g='data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7',u=URL.createObjectURL(new Blob([snBytes(g)],{type:'image/gif'})),i=new Image(),z=v=>{URL.revokeObjectURL(u);r(v)};i.onload=()=>z(true);i.onerror=()=>z(false);setTimeout(()=>z(false),2500);i.src=u}catch(e){r(false)}}))}
async function snSlim(html){html=String(html);if(html.length<4e5||!(await snBlobOk()))return html;const M=new Map();return html.replace(/data:image\/[a-z0-9.+-]+;base64,[A-Za-z0-9+/=]+/g,x=>{/* المقارنة بالصورة كاملة: مرة قارنّا بالطول وعيّنة منها، فاختلطت أعلام صغيرة ببعض (مصر طلعت أيرلندا) */let u=M.get(x);if(!u){try{u=snUrl(new Blob([snBytes(x)],{type:snType(x)}))}catch(e){return x}M.set(x,u)}return u})}
/* اللي برّا الشاشة ما بينرسم لحد ما توصله */
const SNCV='<style>.snapcard{content-visibility:auto;contain-intrinsic-size:auto 430px}.fnfinal{content-visibility:auto;contain-intrinsic-size:auto 360px}@media print{.snapcard,.fnfinal{content-visibility:visible}}</style>';
const snCv=h=>/<\/head>/i.test(h)?h.replace(/<\/head>/i,()=>SNCV+'</head>'):SNCV+h;
function snDb(){return new Promise(r=>{let q;try{q=indexedDB.open('q30snap',1)}catch(e){r(null);return}q.onupgradeneeded=()=>q.result.createObjectStore('p');q.onsuccess=()=>r(q.result);q.onerror=()=>r(null)})}
const snReq=(d,m,f)=>new Promise((res,rej)=>{const t=d.transaction('p',m),q=f(t.objectStore('p'));if(m==='readonly'){q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)}else{t.oncomplete=()=>res();t.onerror=t.onabort=()=>rej(t.error||Error('ما في مساحة'))}});
const SNMK='<div class="fnwrap';
async function snSplit(m,say){if(!CANZ||typeof TextDecoderStream!=='function')return null;const d=await snDb();if(!d)return null;
  try{const old=await snReq(d,'readonly',o=>o.get(m.id));if(old&&old.at===m.at&&old.size===m.size)return old;
    const b=await rawBody(m.id);if(!b||!b.z)return null;await snReq(d,'readwrite',o=>o.clear());
    let parts=[],tail='',head=null,sk=[],n=0,Q=new Map();
    const block=async t=>{const cut=t.indexOf('<script');if(cut>0)t=t.slice(0,cut);const e=t.indexOf('>')+1,open=t.slice(0,e),q=[],S=new Set();t.replace(/class="[^"]*\b(q\d+)\b/g,(_,c)=>{S.add(c);return _});S.forEach(c=>{const x=Q.get(c);if(x)q.push([c,x.t,x.b])});
      const z=await zip(t.slice(e));await snReq(d,'readwrite',o=>o.put({z,q},m.id+'|'+n));sk.push(open.replace(/\s*>$/,' data-lz="'+n+'">')+'</div>');n++;say&&say(n)};
    const flush=async t=>{if(head==null){head=t.replace(/\.(q\d+)\{background-image:url\((data:[^)]+)\)\}\s*/g,(a,c,u)=>{try{Q.set(c,{t:snType(u),b:snBytes(u)});return ''}catch(e){return a}})}else await block(t)};
    const rd=new Blob([b.z]).stream().pipeThrough(new DecompressionStream('gzip')).pipeThrough(new TextDecoderStream()).getReader();
    for(;;){const r=await rd.read();if(r.done)break;let s=tail+r.value;if(tail)parts[parts.length-1]=parts[parts.length-1].slice(0,-tail.length);tail='';
      for(;;){const i=s.indexOf(SNMK,(parts.length||head==null)?0:SNMK.length);if(i<0)break;parts.push(s.slice(0,i));const t=parts.join('');parts=[];if(t)await flush(t);s=s.slice(i);const j=s.indexOf(SNMK,SNMK.length);if(j<0)break}
      parts.push(s);tail=s.slice(-SNMK.length)}
    const last=parts.join('');parts=[];if(last)await flush(last);if(head==null||!n)return null;
    const o={id:m.id,at:m.at,size:m.size,n,html:strip(head+sk.join('')+'</div></div></body></html>')};await snReq(d,'readwrite',s=>s.put(o,m.id));return o}
  finally{d.close()}}
async function snPart(id,i){const d=await snDb();if(!d)throw Error('ما انفتح التخزين');let r;try{r=await snReq(d,'readonly',o=>o.get(id+'|'+i))}finally{d.close()}if(!r)throw Error('البطولة مش موجودة');snFree();
  return '<style>'+r.q.map(x=>'.'+x[0]+'{background-image:url('+snUrl(new Blob([x[2]],{type:x[1]}))+')}').join('')+'</style>'+await unzipBuf(r.z)}
