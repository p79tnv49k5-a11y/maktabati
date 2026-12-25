(function(){/* 📷 لقطة شاشة كاملة لأي أداة (طلب المستخدم 24/12):
   «صفحة كاملة» بسفاري بتصوّر صفحة ترانسفيرماركت اللي تحت، مش الأداة، لأنه الأداة طبقة ثابتة (fixed) وبتتمرّر جوّاها.
   الزر 📷 بيحوّل الأداة المفتوحة لصفحة عادية (بنخفي صفحة ترانسفيرماركت، وبنفك التمرير الداخلي)، فـ«صفحة كاملة» بتطلع الأداة كلها. «✕ رجّع» بيرجّع كل إشي زي ما كان. */
try{
if(window.__TMSHOT)return;window.__TMSHOT=1;
var D=document,BTN=null,BAR=null,SAVED=null;
function imp(e,k,v){try{e.style.setProperty(k,v,'important')}catch(x){}}
function isMine(e){return e===BTN||e===BAR||e.id==='tm-help'}
function kids(){var A=Array.prototype.slice.call(D.body?D.body.children:[]);Array.prototype.slice.call(D.documentElement.children).forEach(function(e){if(e!==D.body&&e.tagName!=='HEAD')A.push(e)});return A}
function topRoot(){var L=kids(),best=null,bz=-1e18;for(var i=L.length-1;i>=0;i--){var e=L[i];if(isMine(e)||/^(SCRIPT|STYLE|LINK)$/.test(e.tagName))continue;var cs;try{cs=getComputedStyle(e)}catch(x){continue}if(cs.display==='none'||cs.visibility==='hidden'||cs.position!=='fixed')continue;var r=e.getBoundingClientRect();if(r.width>=innerWidth*.85&&r.height>=innerHeight*.8){var z=parseInt(cs.zIndex,10);if(isNaN(z))z=0;if(z>bz){bz=z;best=e}}}return best}
function save(e){SAVED.push([e,e.getAttribute('style')])}
function walk(root,fn){var st=[root];while(st.length){var e=st.pop();fn(e);if(e.shadowRoot)for(var i=0;i<e.shadowRoot.children.length;i++)st.push(e.shadowRoot.children[i]);for(var j=0;j<e.children.length;j++)st.push(e.children[j])}}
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
function leave(){if(!SAVED)return;for(var i=SAVED.length-1;i>=0;i--){var e=SAVED[i][0],s=SAVED[i][1];try{if(s==null)e.removeAttribute('style');else e.setAttribute('style',s)}catch(x){}}SAVED=null;if(BAR){BAR.remove();BAR=null}tick()}
function tick(){if(!D.body)return;if(SAVED)return;var r=topRoot();if(!BTN){BTN=D.createElement('div');BTN.id='tm-fab';BTN.style.cssText='position:fixed;left:10px;bottom:calc(86px + env(safe-area-inset-bottom,0px));z-index:2147483647;display:none;flex-direction:column;gap:9px';
    var mk=function(t,lb,bg,fn){var b=D.createElement('button');b.type='button';b.textContent=t;b.title=lb;b.setAttribute('aria-label',lb);b.style.cssText='width:44px;height:44px;border-radius:999px;border:1px solid #c9a227;background:'+bg+';font-size:21px;line-height:1;box-shadow:0 3px 12px rgba(0,0,0,.18);padding:0;margin:0;cursor:pointer';b.onclick=fn;return b};
    /* ✏️ ساعدني (help.js): اكبس على الغلط وبتكمّل */
    BTN.append(mk('✏️','شفت غلط؟ اكبس هون وبعدها على الغلط','rgba(255,213,74,.97)',function(){try{window.__TMHELP&&window.__TMHELP()}catch(x){}}),mk('📷','لقطة شاشة كاملة للأداة','rgba(255,248,225,.96)',enter))}
  if(D.documentElement.lastElementChild!==BTN)D.documentElement.appendChild(BTN);BTN.style.display=r&&!window.__TMHELPON&&!(r.dataset&&r.dataset.fab==='0')?'flex':'none'}
window.__TMSHOTGO=enter;window.__TMTOPROOT=topRoot;window.__TMFABT=function(){try{tick()}catch(e){}};window.__TMSHOTBACK=leave;
setInterval(function(){try{tick()}catch(e){}},1500);
}catch(e){}})();
