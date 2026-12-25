(function(){/* 📷 لقطة شاشة كاملة لأي أداة (طلب المستخدم 24/12):
   «صفحة كاملة» بسفاري بتصوّر صفحة ترانسفيرماركت اللي تحت، مش الأداة، لأنه الأداة طبقة ثابتة (fixed) وبتتمرّر جوّاها.
   الزر 📷 بيحوّل الأداة المفتوحة لصفحة عادية (بنخفي صفحة ترانسفيرماركت، وبنفك التمرير الداخلي)، فـ«صفحة كاملة» بتطلع الأداة كلها. «✕ رجّع» بيرجّع كل إشي زي ما كان. */
try{
if(window.__TMSHOT)return;window.__TMSHOT=1;
var D=document,BTN=null,BAR=null,SAVED=null;
function imp(e,k,v){try{e.style.setProperty(k,v,'important')}catch(x){}}
function isMine(e){return e===BTN||e===BAR||e.id==='tm-help'||e.id==='tm-onepdf'}
function kids(){var A=Array.prototype.slice.call(D.body?D.body.children:[]);Array.prototype.slice.call(D.documentElement.children).forEach(function(e){if(e!==D.body&&e.tagName!=='HEAD')A.push(e)});return A}
function topRoot(){var L=kids(),best=null,bz=-1e18;for(var i=L.length-1;i>=0;i--){var e=L[i];if(isMine(e)||/^(SCRIPT|STYLE|LINK)$/.test(e.tagName))continue;var cs;try{cs=getComputedStyle(e)}catch(x){continue}if(cs.display==='none'||cs.visibility==='hidden'||cs.position!=='fixed')continue;var r=e.getBoundingClientRect();if(r.width>=innerWidth*.85&&r.height>=innerHeight*.8){var z=parseInt(cs.zIndex,10);if(isNaN(z))z=0;if(z>bz){bz=z;best=e}}}return best}
function save(e){SAVED.push([e,e.getAttribute('style')])}
/* SKIP: أندية قائمة طويلة كثير، بتنحط بالنسخة وحدة وحدة (onepdf.js) */
var SKIP=null;
/* ONLY: شاشة مفتوحة فوق الصفحة المحفوظة (زي «🗂 كل اللاعبين ومسيراتهم»). بناخدها لحالها، مش الأسئلة اللي تحتها. SLOT = كل نادي بصفحة */
var ONLY=null,SLOT=0;
function over(d){try{var V=d.defaultView,A=d.body.children;for(var i=A.length-1;i>=0;i--){var e=A[i];if(/^(SCRIPT|STYLE|LINK)$/.test(e.tagName))continue;var cs=V.getComputedStyle(e);if(cs.position!=='fixed'||cs.display==='none'||cs.visibility==='hidden')continue;var r=e.getBoundingClientRect();if(r.width>=V.innerWidth*.85&&r.height>=V.innerHeight*.8)return e}}catch(x){}return null}
function walk(root,fn){var st=[root];while(st.length){var e=st.pop();if(SKIP&&SKIP.has(e))continue;fn(e);if(e.shadowRoot)for(var i=0;i<e.shadowRoot.children.length;i++)st.push(e.shadowRoot.children[i]);for(var j=0;j<e.children.length;j++)st.push(e.children[j])}}
function enter(){var root=topRoot();if(!root){alert('افتح الأداة اللي بدك تصوّرها أول');return}SAVED=[];
  [D.documentElement,D.body].forEach(function(e){save(e);imp(e,'overflow','visible');imp(e,'height','auto');imp(e,'max-height','none');imp(e,'min-height','0');imp(e,'position','static')});
  kids().forEach(function(e){if(e===root||isMine(e)||/^(SCRIPT|STYLE|LINK)$/.test(e.tagName))return;save(e);imp(e,'display','none')});
  save(root);['position:static','inset:auto','top:auto','left:auto','right:auto','bottom:auto','width:auto','height:auto','max-height:none','min-height:0','overflow:visible','transform:none'].forEach(function(kv){var p=kv.split(':');imp(root,p[0],p[1])});
  var H=innerHeight;walk(root,function(e){if(e===root||!e.getBoundingClientRect)return;
    if(e.tagName==='IFRAME'){try{var dd=e.contentDocument;if(dd&&dd.documentElement){save(e);imp(e,'height',Math.max(dd.documentElement.scrollHeight,dd.body?dd.body.scrollHeight:0)+40+'px');imp(e,'max-height','none')}}catch(x){}return}
    var ch=e.clientHeight;if(ch<H*.35)return;var cs;try{cs=getComputedStyle(e)}catch(x){return}
    var scr=/(auto|scroll|hidden)/.test(cs.overflowY)&&e.scrollHeight>ch+8,fx=(cs.position==='fixed'||cs.position==='absolute')&&e.clientWidth>=innerWidth*.5;
    if(scr||fx){save(e);imp(e,'overflow-y','visible');imp(e,'height','auto');imp(e,'max-height','none');if(fx){imp(e,'position','relative');imp(e,'inset','auto')}}});
  BAR=D.createElement('div');BAR.setAttribute('dir','rtl');BAR.style.cssText='display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding:10px 12px;background:#fff8e1;border-bottom:2px solid #c9a227;font:15px -apple-system,system-ui,sans-serif;color:#3b2a00';
  BAR.innerHTML='<b>📷 جاهزة للقطة الكاملة:</b><span>صوّر الشاشة ← كبس الصورة ← فوق اختار «صفحة كاملة» ← تمّ ← احفظ PDF بالملفات.</span>';
  var pr=D.createElement('button');pr.type='button';pr.textContent='🖨 PDF';pr.style.cssText='font:inherit;font-weight:800;border:1px solid #c9a227;background:#fff;border-radius:10px;padding:6px 12px';pr.onclick=function(){try{print()}catch(x){}};
  var bk=D.createElement('button');bk.type='button';bk.textContent='✕ رجّع';bk.style.cssText='font:inherit;font-weight:800;border:0;background:#1f6b46;color:#fff;border-radius:10px;padding:6px 14px';bk.onclick=leave;
  BAR.append(pr,bk);D.body.insertBefore(BAR,D.body.firstChild);if(BTN)BTN.style.display='none';
  try{scrollTo(0,0)}catch(x){}}
/* 📄 PDF (25/12): نسخة كاملة من اللي قدامك بتبويب لحالها، بدون كود وبدون صفحة ترانسفيرماركت، فـ«صفحة كاملة» والطباعة بسفاري بيطلعوا كل إشي.
   بنعلّم العناصر اللي بتتمرّر أو ثابتة (data-pz) قبل النسخ، وبنشيل العلامات بعده. */
var PZ='[data-pz~=v]{overflow:visible!important;height:auto!important;max-height:none!important;min-height:0!important;contain:none!important}[data-pz~=b]{display:block!important}[data-pz~=w]{flex-wrap:wrap!important}[data-pz~=p]{position:static!important;transform:none!important}[data-pz~=x]{display:none!important}'
 +'*{content-visibility:visible!important;animation:none!important;transition:none!important;-webkit-print-color-adjust:exact!important;print-color-adjust:exact!important}img,tr,button,figure,h2,h3,h4{break-inside:avoid}h2,h3,h4{break-after:avoid}';
function mark(root,W,H,V){var M=[],w=0;walk(root,function(e){if(e===root||!e.getBoundingClientRect||!e.setAttribute)return;var cs;try{cs=V.getComputedStyle(e)}catch(x){return}if(!cs||cs.display==='none')return;var t='';
    if(cs.position==='fixed'||cs.position==='sticky')t+=(cs.position==='fixed'&&e.clientWidth<W*.6&&e.clientHeight<H*.6)?' x':' p';else if(cs.position==='absolute'&&e.clientWidth>=W*.8&&e.clientHeight>=H*.5)t+=' p';
    var sy=/(auto|scroll|hidden)/.test(cs.overflowY)&&e.scrollHeight>e.clientHeight+8&&e.clientHeight>H*.2,sx=/(auto|scroll)/.test(cs.overflowX)&&e.scrollWidth>e.clientWidth+8;
    if(sy||/ p/.test(t)||(e.clientHeight>=H*.6&&/(flex|grid)/.test(cs.display)&&cs.flexDirection==='column'))t+=' v';
    if(/flex/.test(cs.display)&&cs.flexDirection==='column'&&e.clientHeight>=H*.6)t+=' b';
    if(sx){if(/flex/.test(cs.display)&&cs.flexDirection!=='column'&&e.clientHeight<140)t+=' v w';else{t+=' v';if(e.scrollWidth>w)w=e.scrollWidth}}
    if(t){e.setAttribute('data-pz',t.trim());M.push(e)}
    if(e.tagName==='INPUT'){if(/checkbox|radio/.test(e.type)){if(e.checked)e.setAttribute('checked','');else e.removeAttribute('checked')}else if(e.type!=='password')e.setAttribute('value',e.value)}else if(e.tagName==='SELECT'){for(var i=0;i<e.options.length;i++){if(i===e.selectedIndex)e.options[i].setAttribute('selected','');else e.options[i].removeAttribute('selected')}}});window.__TMPDFW=w;return{M:M,w:w}}
function clean(h){return h.replace(/<script\b[\s\S]*?<\/script>/gi,'').replace(/\sloading=(["'])lazy\1/gi,' loading="eager"').replace(/\son[a-z]+=(?:"[^"]*"|'[^']*')/gi,'')}
/* نسخة بدون المخفي (نادي ثاني، بطولة ثانية) عشان التبويب الجديد يضل خفيف */
function live(e){var n=e.cloneNode(false);for(var c=e.firstChild;c;c=c.nextSibling){if(ONLY&&e===ONLY.parentNode&&c!==ONLY&&c.tagName!=='STYLE')continue;if(ONLY&&c===ONLY&&c.__pdf){n.appendChild(c.__pdf()[SLOT?'slot':'all']());continue}if(c.nodeType===1&&(c.tagName==='SCRIPT'||c.hidden||(c.style&&c.style.display==='none')))continue;if(SKIP&&SKIP.has(c)){if(!SKIP.done){SKIP.done=1;var z=c.ownerDocument.createElement('div');z.id='pz-slot';n.appendChild(z)}continue}n.appendChild(c.nodeType===1&&c.firstChild?live(c):c.cloneNode(false))}return n}
function esc(t){return String(t||'').replace(/[&<>"]/g,function(c){return '&#'+c.charCodeAt(0)+';'})}
function bigFrame(root){var f=null;walk(root,function(e){if(e.tagName!=='IFRAME')return;var r=e.getBoundingClientRect();if(r.width>=innerWidth*.6&&r.height>=innerHeight*.4){try{if(e.contentDocument&&e.contentDocument.body&&e.contentDocument.body.childElementCount)f=e}catch(x){}}});return f}
function copyTab(){if(!topRoot())return false;var w=null;try{w=window.open('','_blank')}catch(x){}if(!w||!w.document)return false;if(copyInto(w.document,1))return true;try{w.close()}catch(y){}return false}
/* بتكتب النسخة الكاملة بأي مستند: تبويب الطباعة (tab=1)، أو إطار مخفي بعرض ثابت لصفحة الـPDF الوحدة (onepdf.js). بترجّع العنوان */
function copyInto(d,tab){var root=topRoot();if(!root)return'';
  var fr=bigFrame(root),ttl='مكتبتي',bar='<div class="pzbar" dir="rtl"><button type="button" onclick="print()">🖨 اطبع أو احفظ A4</button><span>هاي للطباعة، بتنقسم صفحات A4. بدك صفحة وحدة طويلة؟ سكّر وارجع اكبس «PDF».</span><button type="button" class="c" onclick="window.close()">✕ سكّر</button></div>',
   bcss='.pzbar{all:initial;display:flex;gap:10px;align-items:center;flex-wrap:wrap;padding:10px 12px;background:#fff8e1;border-bottom:2px solid #c9a227;font:15px -apple-system,system-ui,sans-serif;color:#3b2a00}.pzbar button{font:inherit;font-weight:800;border:0;background:#1f6b46;color:#fff;border-radius:10px;padding:8px 14px}.pzbar .c{background:#fff;color:#3b2a00;border:1px solid #c9a227}@page{margin:8mm}@media print{.pzbar{display:none!important}*{box-shadow:none!important;text-shadow:none!important}}html,body{height:auto!important;max-height:none!important;min-height:0!important;overflow:visible!important;position:static!important}';
  if(!tab)bar='';try{
   if(fr){var fd=fr.contentDocument,V=fr.contentWindow,ov=over(fd),k={M:[],w:0},H;window.__TMPDFW=0;if(!ov||!ov.__pdf)k=mark(ov||fd.documentElement,fr.clientWidth,Math.min(fr.clientHeight,innerHeight),V);if(ov&&!ov.__pdf){ov.setAttribute('data-pz','p v');k.M.push(ov)}
    try{ttl=fd.title||ttl;ONLY=ov;H=clean(live(fd.documentElement).outerHTML)}finally{ONLY=null;k.M.forEach(function(e){e.removeAttribute('data-pz')})}
    var W=Math.max(fr.clientWidth,k.w?k.w+24:0),css='<meta name="viewport" content="width='+Math.round(W)+'"><style>'+PZ+bcss+'</style>';H=H.replace(/<meta[^>]*name=["']?viewport[^>]*>/gi,'').replace(/<\/head>/i,function(){return css+'</head>'}).replace(/<body[^>]*>/i,function(m){return m+bar});
    d.open();d.write('<!DOCTYPE html>'+H);d.close()}
   else{var SR=root.shadowRoot||root,k2=mark(root,innerWidth,innerHeight,window),X,hs;try{X=clean(SR.innerHTML)}finally{k2.M.forEach(function(e){e.removeAttribute('data-pz')})}
    var W2=Math.max(innerWidth,k2.w?k2.w+24:0),cs=getComputedStyle(root);
    d.open();d.write('<!DOCTYPE html><html dir="'+(root.getAttribute('dir')||D.documentElement.dir||'rtl')+'" lang="ar"><head><meta charset="utf-8"><meta name="viewport" content="width='+Math.round(W2)+'"><title>'+esc(ttl)+'</title><style>'+bcss+'body{margin:0}</style></head><body>'+bar+'<div id="pzh"></div></body></html>');d.close();
    var h=d.getElementById('pzh');h.id=root.id||'pzh';h.className=root.className||'';h.dir=root.getAttribute('dir')||'rtl';h.style.cssText='position:static!important;inset:auto!important;display:block!important;width:auto!important;height:auto!important;max-height:none!important;overflow:visible!important;transform:none!important;z-index:auto!important;background:'+cs.backgroundColor;
    if(root.shadowRoot){var sh=h.attachShadow({mode:'open'});sh.innerHTML=X+'<style>'+PZ+'</style>'}else{D.querySelectorAll('style').forEach(function(z){if(z.textContent.length<4e5)d.head.appendChild(d.importNode(z,true))});h.innerHTML=X;var z2=d.createElement('style');z2.textContent=PZ;d.head.appendChild(z2)}}
  }catch(x){return''}return ttl||'مكتبتي'}
/* لوحة المسيرات: كلها صفحة وحدة طويلة، ومعها زر «كل نادي بصفحة» */
function board(ov){var b=ov.__pdf(),R=window.__TMONEPDF.run,nm=(b.name||'مسيرات اللاعبين').replace(/— ([A-Z]{1,3}\d)(?=$|\s)/,function(m,k){return'— '+(window.__TMONEPDF.LGN[k]||k)})+(b.pick?' — '+b.pick:'');if(!b.n){alert('ما في حدا بهالبحث');return}
  var clubs=function(){R(null,{groups:ov.__pdf().groups,slot:1,w:W,name:nm,alt:one})},one=function(){R(function(){copyTab()},{groups:ov.__pdf().groups,slot:1,join:1,w:W,name:nm,alt:b.groups.length>1?clubs:null,altT:'📚 كل نادي بصفحة لحالها ('+b.groups.length+')'})},W=b.n>60?1200:900;one()}
function go(){if(!topRoot()){alert('افتح الأداة اللي بدك تحفظها أول');return}
  /* قائمة أطول من هيك (زي كل مسيرات دوري كامل) بتعلّق الآيباد: إذا في نادي مختار بناخده لحاله، وإلا بنسأل */
  var fr=bigFrame(topRoot()),d=null,h=0;try{d=fr&&fr.contentDocument;h=d?d.documentElement.scrollHeight:0}catch(x){}
  var ov=d&&over(d);if(ov){h=0;if(ov.__pdf&&window.__TMONEPDF){board(ov);return}}
  var one=null,gs=null,all=null;if(h>120000){var g=d.getElementById('snGrp'),o=d.getElementById('snOne');
    /* كل الأندية بملف واحد: كل نادي صفحة طويلة، وبيتجهّزوا واحد واحد */
    var L=[].filter.call(d.querySelectorAll('details.snapgrp'),function(e){return e.getClientRects().length});
    if(L.length>1&&window.__TMONEPDF){gs=L.map(function(e){var q=e.querySelector('summary');return{t:q?q.textContent.replace(/\s+/g,' ').trim():'',el:e,get:function(){var x=live(e);x.open=true;return x}}});all=function(op){window.__TMONEPDF.run(null,{groups:gs,open:op===true})}}
    if(g&&o&&g.value!==''&&!o.checked)one=function(v){var V=fr.contentWindow,y=V.scrollY;o.checked=v;if(o.onchange)o.onchange();if(!v)V.scrollTo(0,y)};
    else if(all){all();return}
    else if(!confirm('القائمة طويلة كثير، وممكن الجهاز يعلّق.\n\nبدك تكمّل على كل حال؟'))return}
  var a4=function(){if(one)one(true);try{if(!copyTab())enter()}finally{if(one)one(false)}};
  if(!window.__TMONEPDF){a4();return}
  var go1=function(op){if(one)one(true);var z=function(){if(one)one(false)};window.__TMONEPDF.run(a4,{open:op===true,all:all,redo:one?function(){go1(true)}:null}).then(z,z)};go1()}
window.__TMPDFCOPY=function(d,gs,slot){if(slot)SLOT=1;else if(gs)SKIP=new Set(gs.map(function(x){return x.el}));try{return copyInto(d,0)}finally{SKIP=null;SLOT=0}};window.__TMPDFA4=function(){return copyTab()};
function leave(){if(!SAVED)return;for(var i=SAVED.length-1;i>=0;i--){var e=SAVED[i][0],s=SAVED[i][1];try{if(s==null)e.removeAttribute('style');else e.setAttribute('style',s)}catch(x){}}SAVED=null;if(BAR){BAR.remove();BAR=null}tick()}
function tick(){if(!D.body)return;if(SAVED)return;var r=topRoot();if(!BTN){BTN=D.createElement('div');BTN.id='tm-fab';BTN.style.cssText='position:fixed;left:10px;bottom:calc(86px + env(safe-area-inset-bottom,0px));z-index:2147483647;display:none;flex-direction:column;gap:9px';
    var mk=function(t,lb,bg,fn){var b=D.createElement('button');b.type='button';b.textContent=t;b.title=lb;b.setAttribute('aria-label',lb);b.style.cssText='width:44px;height:44px;border-radius:999px;border:1px solid #c9a227;background:'+bg+';font-size:'+(t==='PDF'?'13px;font-weight:900;color:#3b2a00;font-family:-apple-system,system-ui,sans-serif':'21px')+';line-height:1;box-shadow:0 3px 12px rgba(0,0,0,.18);padding:0;margin:0;cursor:pointer';b.onclick=fn;return b};
    /* ✏️ ساعدني (help.js): اكبس على الغلط وبتكمّل */
    BTN.append(mk('✏️','شفت غلط؟ اكبس هون وبعدها على الغلط','rgba(255,213,74,.97)',function(){try{window.__TMHELP&&window.__TMHELP()}catch(x){}}),mk('PDF','احفظ كل اللي قدامك PDF كامل','rgba(255,248,225,.96)',go))}
  if(D.documentElement.lastElementChild!==BTN)D.documentElement.appendChild(BTN);BTN.style.display=r&&!window.__TMHELPON&&!(r.dataset&&r.dataset.fab==='0')?'flex':'none'}
window.__TMSHOTGO=enter;window.__TMPDF=go;
/* مشاركة ← طباعة من سفاري دغري: الأداة بتتحوّل لصفحة عادية لحالها، وبترجع مع أول لمسة بعدها */
var AP=0;addEventListener('beforeprint',function(){try{if(!SAVED&&topRoot()){enter();AP=1}if(BAR)BAR.style.display='none'}catch(e){}});addEventListener('afterprint',function(){if(BAR&&!AP)BAR.style.display='flex';if(!AP)return;var f=function(){removeEventListener('pointerdown',f,true);if(AP){AP=0;leave()}};setTimeout(function(){addEventListener('pointerdown',f,true)},600)});window.__TMTOPROOT=topRoot;window.__TMFABT=function(){try{tick()}catch(e){}};window.__TMSHOTBACK=leave;
setInterval(function(){try{tick()}catch(e){}},1500);
}catch(e){}})();
