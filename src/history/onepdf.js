(function(){/* 📄 PDF صفحة وحدة طويلة (طلب المستخدم 25/12: «مش يطلع صفحات كثيره»، لـGoodNotes).
   الطباعة بسفاري بتقسم A4، و«Full Page» بالآيفون بتقص القوائم الطويلة. هون بنرسم النسخة الكاملة (window.__TMPDFCOPY من shot.js) على كانفس شرايح شرايح،
   وكل شريحة JPEG جوّا PDF مكتوب بالإيد: صفحة وحدة بعرض ثابت. الرسم بالنص والصور والخلفيات والحدود، بدون foreignObject (سفاري بيخرّب فيه الصور).
   حد طول صفحة الـPDF ‏14400 نقطة، فالقائمة الأطول بتتصغّر نقاطها بس، والصورة بتضل بدقتها. */
try{
if(window.__TMONEPDF)return;
var D=document,W0=900,MAXH=110000,PT=14400,wait=function(t){return new Promise(function(r){setTimeout(r,t||0)})};
function px(v){return parseFloat(v)||0}
function clear(c){return !c||c==='transparent'||/^rgba\(.*,\s*0\)$/.test(c)}

/* طبقات الخلفية: «url(..), linear-gradient(..)» مفصولة بفاصلة برّا الأقواس */
function layers(t){var o=[],d=0,b='',q='';for(var i=0;i<t.length;i++){var c=t[i];if(q){if(c===q)q=''}else if(c==='"'||c==="'")q=c;else if(c==='(')d++;else if(c===')')d--;else if(c===','&&!d){o.push(b.trim());b='';continue}b+=c}if(b.trim())o.push(b.trim());return o}
function grad(L){var A=layers(L.slice(L.indexOf('(')+1,-1)),a=180,f=A[0]||'',m;if((m=/^(-?[\d.]+)deg/.exec(f)))a=+m[1];else if(/^to /.test(f))a=({'to top':0,'to right':90,'to bottom':180,'to left':270,'to top right':45,'to right top':45,'to bottom right':135,'to right bottom':135,'to bottom left':225,'to left bottom':225,'to top left':315,'to left top':315})[f.trim()];
  if(!/^(rgb|#|[a-z]+$)/i.test(f)||/^to |deg|circle|ellipse|at /.test(f))A=A.slice(1);var S=[];A.forEach(function(x){var c=/^(rgba?\([^)]*\)|#[0-9a-f]+|[a-z]+)/i.exec(x),p=/([\d.]+)%/.exec(x.replace(/\([^)]*\)/,''));if(c)S.push([c[1],p?+p[1]/100:null])});if(S.length<2)return null;
  if(S[0][1]==null)S[0][1]=0;if(S[S.length-1][1]==null)S[S.length-1][1]=1;for(var i=1;i<S.length-1;i++)if(S[i][1]==null)S[i][1]=i/(S.length-1);
  /* «شفاف» بالستايل يعني نفس اللون بس شفاف؛ بالكانفس بيطلع أسود رمادي، فبناخد لون الجار */
  var T=[],al=function(c){var m=/^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/.exec(c);return m?'rgba('+m[1]+','+m[2]+','+m[3]+',0)':c};S.forEach(function(x,i){if(!clear(x[0])){T.push(x);return}var p=S[i-1],n=S[i+1];if(p&&!clear(p[0]))T.push([al(p[0]),x[1]]);if(n&&!clear(n[0]))T.push([al(n[0]),x[1]]);if((!p||clear(p[0]))&&(!n||clear(n[0])))T.push(x)});S=T;
  return{a:a==null?180:a,s:S,r:/^radial/.test(L)}}

/* ===== جمع قائمة الرسم ===== */
async function collect(root,V,ox,oy,onP){
  var out=[],n=0,imgs={};
  /* الصورة ممكن تكون طبقتين: من النت فوق، والمحفوظة تحتها. المفتاح بيجمعهم مع أكبر عرض مطلوب */
  function want(u,w){var a=typeof u==='string'?[u]:u,k=a.join(' ');if(!imgs[k])imgs[k]={k:k,u:a,w:0};imgs[k].w=Math.max(imgs[k].w,w||0);return k}
  async function el(e,clip,op,list){
    if((++n%700)===0){onP&&onP(n);await wait()}
    var tag=e.tagName;if(/^(SCRIPT|STYLE|TEMPLATE|NOSCRIPT|HEAD|META|LINK|TITLE)$/.test(tag))return;
    var cs=V.getComputedStyle(e);if(cs.display==='none')return;
    var vis=cs.visibility!=='hidden',o=op*(cs.opacity===''?1:+cs.opacity);if(o<=.02)return;
    var r=e.getBoundingClientRect(),x=r.left-ox,y=r.top-oy,w=r.width,h=r.height,me=list,late=null;
    /* العنصر العائم (رقم القميص، النجمة) بينرسم بعد إخوته */
    if(cs.position!=='static'||o!==op){me=[];late={z:cs.zIndex==='auto'?0:(parseInt(cs.zIndex,10)||0),k:n,L:me};list.late=list.late||[];list.late.push(late)}
    var rad=[px(cs.borderTopLeftRadius),px(cs.borderTopRightRadius),px(cs.borderBottomRightRadius),px(cs.borderBottomLeftRadius)];
    if(/%/.test(cs.borderTopLeftRadius)){var m=px(cs.borderTopLeftRadius)/100*Math.min(w,h);rad=[m,m,m,m]}
    var mx=Math.min(w,h)/2;rad=rad.map(function(q){return Math.min(q,mx)});
    var bw=[px(cs.borderTopWidth),px(cs.borderRightWidth),px(cs.borderBottomWidth),px(cs.borderLeftWidth)];
    if(vis&&w>0&&h>0&&cs.display!=='contents'){
      var bg=cs.backgroundColor,bi=cs.backgroundImage,gr=null,bu=null;
      if(bi&&bi!=='none'){var Ls=layers(bi),Sz=layers(cs.backgroundSize||'auto'),us=[];gr=[];Ls.forEach(function(L,q){var um=/^url\((?:"([^"]*)"|'([^']*)'|([^)]*))\)/.exec(L);if(um)us.push(um[1]||um[2]||um[3]);else if(/^linear-gradient|^radial-gradient/.test(L)&&/^(auto|100%|cover|auto auto|100% 100%)$/.test(Sz[q%Sz.length])){var G=grad(L);if(G)gr.unshift(G)}});if(us.length)bu=want(us,w);if(!gr.length)gr=null}
      var bc=[cs.borderTopColor,cs.borderRightColor,cs.borderBottomColor,cs.borderLeftColor],bs=[cs.borderTopStyle,cs.borderRightStyle,cs.borderBottomStyle,cs.borderLeftStyle];
      for(var ob=0;ob<4;ob++)if(/outset|inset|ridge|groove/.test(bs[ob])){bs[ob]='solid';bc[ob]='rgb(170,178,186)';bw[ob]=Math.min(1,bw[ob])}
      var hasB=bw.some(function(q,i){return q>0&&bs[i]!=='none'&&!clear(bc[i])});
      if(!clear(bg)||gr||bu||hasB)me.push({t:'box',x:x,y:y,w:w,h:h,rad:rad,bg:clear(bg)?null:bg,gr:gr,bu:bu,bsz:cs.backgroundSize,bw:bw,bc:bc,bs:bs,hasB:hasB,clip:clip,o:o});
      if(tag==='IMG'){var s=e.currentSrc||e.src;if(s)me.push({t:'img',u:want(s,w),x:x+bw[3],y:y+bw[0],w:w-bw[1]-bw[3],h:h-bw[0]-bw[2],rad:rad,fit:cs.objectFit,pos:cs.objectPosition,fb:e.getAttribute('data-fb')||'',clip:clip,o:o})}
      else if(tag==='CANVAS')me.push({t:'cv',c:e,x:x,y:y,w:w,h:h,clip:clip,o:o});
      else if(tag==='svg'||tag==='SVG'){try{var c2=e.cloneNode(true);c2.setAttribute('xmlns','http://www.w3.org/2000/svg');c2.setAttribute('width',w);c2.setAttribute('height',h);c2.style.color=cs.color;c2.setAttribute('fill',cs.fill||cs.color);
        me.push({t:'img',u:want('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(c2))),x:x,y:y,w:w,h:h,rad:[0,0,0,0],fit:'fill',clip:clip,o:o})}catch(er){}return}
      else if(tag==='INPUT'||tag==='SELECT'||tag==='TEXTAREA'){
        if(tag==='INPUT'&&/checkbox|radio/.test(e.type)){me.push({t:'chk',x:x,y:y,w:w,h:h,on:e.checked,clip:clip,o:o});return}
        var tx=tag==='SELECT'?(e.selectedOptions[0]?e.selectedOptions[0].text:''):(e.value||e.placeholder||'');
        if(tx&&e.type!=='hidden'&&e.type!=='password'){var rt=cs.direction==='rtl',pd=px(rt?cs.paddingRight:cs.paddingLeft)+4;me.push({t:'txt',s:tx,x:rt?x+w-pd:x+pd,y:y,w:w-pd-8,h:h,al:rt?'right':'left',mid:1,f:font(cs),c:cs.color,d:cs.direction,clip:{x:x,y:y,w:w-2,h:h,up:clip},o:o})}
        return}
    }
    var ccl=clip;if((cs.overflowX!=='visible'||cs.overflowY!=='visible')&&w>0&&h>0&&(rad[0]>0||e.scrollWidth>e.clientWidth+2||e.scrollHeight>e.clientHeight+2))ccl={x:x+bw[3],y:y+bw[0],w:w-bw[1]-bw[3],h:h-bw[0]-bw[2],rad:rad,up:clip};
    if(vis&&tag==='SUMMARY'&&/list-item/.test(cs.display)&&cs.listStyleType!=='none'){var dt=e.parentNode,op2=dt&&dt.open,fs=px(cs.fontSize),rt2=cs.direction==='rtl';me.push({t:'tri',x:rt2?x+w-px(cs.paddingRight)-fs*.7:x+px(cs.paddingLeft),y:y+px(cs.paddingTop)+fs*.35,s:fs*.62,op:op2,rt:rt2,c:cs.color,clip:ccl,o:o})}
    if(vis&&tag==='LI'&&cs.display==='list-item'&&cs.listStyleType!=='none'&&cs.listStylePosition!=='inside'){var lf=px(cs.fontSize),lr=cs.direction==='rtl',lh=px(cs.lineHeight)||lf*1.4;if(/disc|circle|square/.test(cs.listStyleType))me.push({t:'dot',x:lr?x+w+lf*.55:x-lf*.55,y:y+px(cs.paddingTop)+lh/2,s:lf*.17,c:cs.color,clip:clip,o:o});else{var ix=[].indexOf.call(e.parentNode.children,e)+(e.parentNode.start||1);me.push({t:'txt',s:lr?'.'+ix:ix+'.',x:lr?x+w+4:x-4,y:y+px(cs.paddingTop),w:0,h:lh,al:lr?'left':'right',f:font(cs),c:cs.color,d:'ltr',clip:clip,o:o})}}
    var kids=e.shadowRoot?e.shadowRoot.childNodes:e.childNodes;
    if(tag==='DETAILS'&&!e.open)kids=[].filter.call(kids,function(k){return k.tagName==='SUMMARY'}).slice(0,1);
    for(var i=0;i<kids.length;i++){var k=kids[i];if(k.nodeType===1)await el(k,ccl,o,me);else if(k.nodeType===3&&vis)text(k,cs,ccl,o,me)}
    /* العائمين: السالب تحت، الباقي بالترتيب */
    if(me!==list||e===root)flush(me)
  }
  function flush(L){if(!L.late)return;var A=L.late.sort(function(a,b){return a.z-b.z||a.k-b.k});L.late=null;var neg=[];A.forEach(function(q){if(q.L.late)flush(q.L);if(q.z<0)neg=neg.concat(q.L);else for(var i=0;i<q.L.length;i++)L.push(q.L[i])});if(neg.length){var h=L.length&&L[0].t==='box'?1:0;Array.prototype.splice.apply(L,[h,0].concat(neg))}}
  function font(cs){return(cs.fontStyle==='italic'?'italic ':'')+cs.fontWeight+' '+cs.fontSize+' '+cs.fontFamily}
  function text(t,cs,clip,o,list){
    var s=t.nodeValue;if(!s||!/\S/.test(s))return;var R=t.ownerDocument.createRange();R.selectNodeContents(t);var rc=R.getClientRects();if(!rc.length)return;
    var f=font(cs),col=cs.webkitTextFillColor&&!clear(cs.webkitTextFillColor)?cs.webkitTextFillColor:cs.color,tt=cs.textTransform,ls=cs.letterSpacing,L=[];
    var add=function(str,a){var s0=str.replace(/\s+/g,' ');str=s0.trim();if(!str)return;if(tt==='uppercase'){str=str.toUpperCase();s0=s0.toUpperCase()}list.push({t:'txt',s:str,s0:s0!==str?s0:'',x:a.l-ox,y:a.t-oy,w:a.r-a.l,h:a.b-a.t,al:'left',f:f,c:col,d:cs.direction,ls:ls&&ls!=='normal'?ls:'',ul:/underline/.test(cs.textDecorationLine||''),clip:clip,o:o})};
    var one=true,a=null;for(var i=0;i<rc.length;i++){var r=rc[i];if(r.width<.2)continue;if(!a)a={l:r.left,r:r.right,t:r.top,b:r.bottom};else if(Math.abs(r.top-a.t)<a.b-a.t-1&&Math.abs(r.top-a.t)<6){a.l=Math.min(a.l,r.left);a.r=Math.max(a.r,r.right);a.b=Math.max(a.b,r.bottom)}else{one=false;break}}
    if(!a)return;if(one){add(s,a);return}
    /* أكثر من سطر: كلمة كلمة (والكلمة الطويلة المقسومة حرف حرف) */
    var re=/\S+\s*/g,m,cur=null,str='';var put=function(from,to){R.setStart(t,from);R.setEnd(t,to);var q=R.getClientRects(),b=null;for(var j=0;j<q.length;j++){if(q[j].width<.2)continue;if(!b)b={l:q[j].left,r:q[j].right,t:q[j].top,b:q[j].bottom,m:0};else if(Math.abs(q[j].top-b.t)<6){b.l=Math.min(b.l,q[j].left);b.r=Math.max(b.r,q[j].right)}else b.m=1}return b};
    var take=function(b,x){if(cur&&Math.abs(b.t-cur.t)<6){cur.l=Math.min(cur.l,b.l);cur.r=Math.max(cur.r,b.r);str+=x}else{if(cur)add(str,cur);cur=b;str=x}};
    while((m=re.exec(s))){var w=m[0].replace(/\s+$/,''),b=put(m.index,m.index+w.length);if(!b)continue;if(b.m){for(var c=0;c<w.length;c++){var bb=put(m.index+c,m.index+c+1);if(bb)take(bb,w[c]);else str+=w[c]}str+=' '}else take(b,m[0])}
    if(cur)add(str,cur)
  }
  await el(root,null,1,out);flush(out);
  return{L:out,imgs:Object.keys(imgs).map(function(k){return imgs[k]}),n:n}
}

/* نصوص الستايل (::before / ::after، زي «الحراس · 4») ما إلها مكان معروف، فبتتحوّل لعناصر عادية بالنسخة */
var PSP='display position top right bottom left width height min-width min-height margin-top margin-right margin-bottom margin-left padding-top padding-right padding-bottom padding-left font-style font-weight font-size font-family line-height letter-spacing color background-color background-image background-size background-position background-repeat border-top-width border-right-width border-bottom-width border-left-width border-top-style border-right-style border-bottom-style border-left-style border-top-color border-right-color border-bottom-color border-left-color border-top-left-radius border-top-right-radius border-bottom-right-radius border-bottom-left-radius opacity z-index text-align white-space vertical-align flex-grow flex-shrink flex-basis align-self order transform direction float text-transform box-sizing visibility'.split(' ');
function pseudo(doc,V){var A=[],i;(function w(root){var E=root.querySelectorAll('*');for(var i=0;i<E.length;i++){var e=E[i];if(e.shadowRoot)w(e.shadowRoot);if(/^(SCRIPT|STYLE|HEAD|META|LINK|TITLE|OPTION|IMG|INPUT|BR|svg|path)$/.test(e.tagName))continue;for(var k=0;k<2;k++){var ps=k?'::after':'::before',cs=V.getComputedStyle(e,ps),c=cs.content;if(!c||c==='none'||c==='normal'||cs.display==='none')continue;
    var t='',m,re=/"((?:[^"\\]|\\.)*)"|'((?:[^'\\]|\\.)*)'|attr\(\s*([\w-]+)[^)]*\)/g;while((m=re.exec(c)))t+=m[3]?(e.getAttribute(m[3])||''):(m[1]!=null?m[1]:m[2]).replace(/\\(["'\\])/g,'$1');
    var st='';PSP.forEach(function(p){if(cs.display==='inline'&&/^(width|height|min-)/.test(p))return;var v=cs.getPropertyValue(p);if(v)st+=p+':'+v+';'});A.push([e,k,t,st])}}})(doc);
  A.forEach(function(a){var n=doc.createElement('span');n.textContent=a[2];n.setAttribute('style',a[3]);a[0].setAttribute(a[1]?'data-pza':'data-pzb','1');if(a[1])a[0].appendChild(n);else a[0].insertBefore(n,a[0].firstChild)});
  var css='[data-pzb]::before,[data-pza]::after{content:none!important;display:none!important}';(function w(root,h){var z=doc.createElement('style');z.textContent=css;h.appendChild(z);root.querySelectorAll('*').forEach(function(e){if(e.shadowRoot)w(e.shadowRoot,e.shadowRoot)})})(doc,doc.head||doc.documentElement);return A.length}

/* ===== الصور: من جوّا المكتبة دغري، ومن برّا بالإذن (وإلا بتضل خانتها فاضية بدل ما يخرب الملف) ===== */
async function loadImgs(us,onP,old){
  /* نفس الشعارات والأعلام بتتكرر من نادي لنادي: بنرجع نستعمل اللي جهّزناه، وبنفضّي لما يكبر */
  var M=old&&old.size<350?old:new Map(),i=0,done=0,miss=0;if(old&&M!==old){M.off=old.off;M.on=old.on}us=us.filter(function(q){var h=M.get(q.k);return!h});
  function im(u,cors){return new Promise(function(res){var g=new Image(),to=setTimeout(function(){res(null)},9000);if(cors){g.crossOrigin='anonymous';g.referrerPolicy='no-referrer'}g.onload=function(){clearTimeout(to);res(g.naturalWidth?g:null)};g.onerror=function(){clearTimeout(to);res(null)};g.src=u})}
  async function get(u){var g=null;if(/^(data|blob):/.test(u))g=await im(u);else{if(M.off>12&&!M.on)return null;try{var ac=new AbortController(),to=setTimeout(function(){ac.abort()},9000),r=await fetch(u,{mode:'cors',referrerPolicy:'no-referrer',signal:ac.signal});clearTimeout(to);if(r.ok){var b=await r.blob(),bu=URL.createObjectURL(b);g=await im(bu);setTimeout(function(){URL.revokeObjectURL(bu)},6e4)}}catch(e){}if(!g)g=await im(u,1);if(g)M.on=1;else M.off=(M.off||0)+1}return g}
  /* المحفوظة أول (بدون نت)؛ ومن النت بس إذا المحفوظة صغيرة على المكان */
  async function one(q){var loc=q.u.filter(function(x){return/^(data|blob):/.test(x)}),net=q.u.filter(function(x){return/^https?:/.test(x)}),g=null,z;for(var a=0;a<loc.length&&!g;a++)g=await get(loc[a]);if(!g||(net.length&&g.naturalWidth<q.w*1.2))for(a=0;a<net.length;a++){z=await get(net[a]);if(z){g=z;break}}
    if(g)M.set(q.k,g);else{miss++;if(!M.bad)M.bad=q.k.slice(0,160)}if((++done%60)===0)onP&&onP(done/us.length)}
  async function run(){while(i<us.length)await one(us[i++])}
  await Promise.all([0,1,2,3,4,5].map(run));M.miss=miss;return M}

/* ===== الرسم ===== */
function rr(g,x,y,w,h,r){g.beginPath();if(!r||!(r[0]||r[1]||r[2]||r[3])){g.rect(x,y,w,h);return}var q=r.map(function(v){return Math.max(0,Math.min(v,w/2,h/2))});g.moveTo(x+q[0],y);g.lineTo(x+w-q[1],y);g.arcTo(x+w,y,x+w,y+q[1],q[1]);g.lineTo(x+w,y+h-q[2]);g.arcTo(x+w,y+h,x+w-q[2],y+h,q[2]);g.lineTo(x+q[3],y+h);g.arcTo(x,y+h,x,y+h-q[3],q[3]);g.lineTo(x,y+q[0]);g.arcTo(x,y,x+q[0],y,q[0]);g.closePath()}
function clipTo(g,c){for(;c;c=c.up){rr(g,c.x,c.y,c.w,c.h,c.rad);g.clip()}}
function pic(g,im,x,y,w,h,fit,pos){var iw=im.naturalWidth||im.width,ih=im.naturalHeight||im.height;if(!iw||!ih||w<=0||h<=0)return;var sx=0,sy=0,sw=iw,sh=ih,py=/(^|\s)(top|0%)$/.test(pos||'')?0:/(bottom|100%)$/.test(pos||'')?1:(/(\d+)%$/.exec(pos||'')?+/(\d+)%$/.exec(pos)[1]/100:.5);
  if(fit==='cover'){var k=Math.max(w/iw,h/ih);sw=w/k;sh=h/k;sx=(iw-sw)/2;sy=(ih-sh)*py}
  else if(fit==='contain'||fit==='scale-down'){var k2=Math.min(w/iw,h/ih);if(fit==='scale-down')k2=Math.min(1,k2);var nw=iw*k2,nh=ih*k2;x+=(w-nw)/2;y+=(h-nh)/2;w=nw;h=nh}
  try{g.drawImage(im,sx,sy,sw,sh,x,y,w,h)}catch(e){}}
var FM={};
function paint(g,q,M){
  g.save();if(q.o<1)g.globalAlpha=q.o;if(q.clip)clipTo(g,q.clip);
  if(q.t==='box'){
    if(q.bg){g.fillStyle=q.bg;rr(g,q.x,q.y,q.w,q.h,q.rad);g.fill()}
    if(q.gr)q.gr.forEach(function(z){var G,cx=q.x+q.w/2,cy=q.y+q.h/2;if(z.r)G=g.createRadialGradient(cx,cy,0,cx,cy,Math.max(q.w,q.h)/2);else{var t=z.a*Math.PI/180,sn=Math.sin(t),co=Math.cos(t),l=(Math.abs(q.w*sn)+Math.abs(q.h*co))/2;G=g.createLinearGradient(cx-sn*l,cy+co*l,cx+sn*l,cy-co*l)}try{z.s.forEach(function(k){G.addColorStop(Math.max(0,Math.min(1,k[1])),k[0])});g.fillStyle=G;rr(g,q.x,q.y,q.w,q.h,q.rad);g.fill()}catch(e){}});
    if(q.bu&&M.get(q.bu)){g.save();rr(g,q.x,q.y,q.w,q.h,q.rad);g.clip();pic(g,M.get(q.bu),q.x,q.y,q.w,q.h,/cover/.test(q.bsz)?'cover':/contain/.test(q.bsz)?'contain':/100% 100%/.test(q.bsz)?'fill':'contain');g.restore()}
    if(q.hasB){var b=q.bw,same=b.every(function(v,i){return v===b[0]&&q.bc[i]===q.bc[0]&&q.bs[i]===q.bs[0]});
      if(same){g.strokeStyle=q.bc[0];g.lineWidth=b[0];if(/dash|dot/.test(q.bs[0]))g.setLineDash([b[0]*3,b[0]*2]);var k=b[0]/2;rr(g,q.x+k,q.y+k,q.w-b[0],q.h-b[0],q.rad.map(function(v){return Math.max(0,v-k)}));g.stroke()}
      else{if(q.rad.some(function(v){return v>0})){rr(g,q.x,q.y,q.w,q.h,q.rad);g.clip()}[[q.x,q.y,q.w,b[0]],[q.x+q.w-b[1],q.y,b[1],q.h],[q.x,q.y+q.h-b[2],q.w,b[2]],[q.x,q.y,b[3],q.h]].forEach(function(z,i){if(b[i]>0&&q.bs[i]!=='none'&&!clear(q.bc[i])){g.fillStyle=q.bc[i];g.fillRect(z[0],z[1],z[2],z[3])}})}}}
  else if(q.t==='img'){var im=M.get(q.u);if(im){if(q.rad.some(function(v){return v>0})){rr(g,q.x,q.y,q.w,q.h,q.rad);g.clip()}pic(g,im,q.x,q.y,q.w,q.h,q.fit,q.pos)}else if(q.fb){/* الصورة ما نزلت: رمز بدل خانة فاضية */g.font=Math.round(q.w*.5)+'px -apple-system,system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#5b6b7a';g.fillText(q.fb,q.x+q.w/2,q.y+q.h/2)}}
  else if(q.t==='cv'){try{g.drawImage(q.c,q.x,q.y,q.w,q.h)}catch(e){}}
  else if(q.t==='chk'){g.strokeStyle='#8a97a5';g.lineWidth=1.5;g.fillStyle=q.on?'#1f6bb0':'#fff';rr(g,q.x+1,q.y+1,q.w-2,q.h-2,[3,3,3,3]);g.fill();g.stroke();if(q.on){g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.moveTo(q.x+q.w*.25,q.y+q.h*.5);g.lineTo(q.x+q.w*.43,q.y+q.h*.7);g.lineTo(q.x+q.w*.76,q.y+q.h*.3);g.stroke()}}
  else if(q.t==='dot'){g.fillStyle=q.c;g.beginPath();g.arc(q.x,q.y,q.s,0,7);g.fill()}
  else if(q.t==='tri'){g.fillStyle=q.c;g.beginPath();var s=q.s;if(q.op){g.moveTo(q.x,q.y);g.lineTo(q.x+s,q.y);g.lineTo(q.x+s/2,q.y+s*.8)}else if(q.rt){g.moveTo(q.x+s,q.y);g.lineTo(q.x+s,q.y+s);g.lineTo(q.x+s*.2,q.y+s/2)}else{g.moveTo(q.x,q.y);g.lineTo(q.x,q.y+s);g.lineTo(q.x+s*.8,q.y+s/2)}g.fill()}
  else if(q.t==='txt'){g.font=q.f;try{g.direction=q.d}catch(e){}g.textAlign=q.al;g.textBaseline='alphabetic';g.fillStyle=q.c;if(q.ls&&'letterSpacing'in g)g.letterSpacing=q.ls;
    var m=FM[q.f];if(!m){var z=g.measureText('أبg');m=FM[q.f]={a:z.fontBoundingBoxAscent||px(q.f.replace(/^.*?(\d+(\.\d+)?)px.*$/,'$1'))*.8,d:z.fontBoundingBoxDescent||px(q.f.replace(/^.*?(\d+(\.\d+)?)px.*$/,'$1'))*.2}}
    if(q.s0){var bs=1e9,ch=q.s;[q.s,q.s0.replace(/\s$/,''),q.s0.replace(/^\s/,''),q.s0].forEach(function(v){var dd=Math.abs(g.measureText(v).width-q.w);if(dd<bs-.4){bs=dd;ch=v}});q.s=ch;q.s0=''}
    var by=q.y+(q.h-(m.a+m.d))/2+m.a;if(q.w>4)g.fillText(q.s,q.x,by,q.w+1.5);else g.fillText(q.s,q.x,by);if(q.ul)g.fillRect(q.x,by+2,q.w,1)}
  g.restore()}
function top_(q){return q.t==='txt'?q.y-4:q.y-2}
function bot_(q){return q.y+(q.h||q.s||0)+6}

/* ===== كتابة ملف PDF ===== */
function PDFW(){var P=[],off=0,X=[],te=new TextEncoder();
  function put(x){var b=typeof x==='string'?te.encode(x):x;P.push(b);off+=b.size!=null?b.size:b.length}
  put('%PDF-1.4\n');put(new Uint8Array([37,226,227,207,211,10]));
  return{obj:function(i,a,st,z){X[i]=off;put(i+' 0 obj\n'+a);if(st){put('\nstream\n');put(st);put('\nendstream')}put('\nendobj\n')},end:function(n){var s=off,t='xref\n0 '+n+'\n0000000000 65535 f \n';for(var i=1;i<n;i++)t+=('0000000000'+(X[i]||0)).slice(-10)+' 00000 n \n';put(t+'trailer\n<< /Size '+n+' /Root 1 0 R >>\nstartxref\n'+s+'\n%%EOF');return new Blob(P,{type:'application/pdf'})}}}

/* المجموع: doc فيه النسخة الكاملة، بيرجّع {blob,pages,w,h,miss}.
   opt.parts = قائمة طويلة كثير (كل مسيرات دوري): [{t:'أرسينال',show:دالة بتحط هالنادي لحاله بالنسخة}]، كل جزء صفحة طويلة، ومعه فهرس بالأسماء.
   opt.join = نفس الشي جزء ورا جزء (عشان الذاكرة)، بس كلهم بيتجمّعوا بصفحة وحدة طويلة */
async function build(doc,opt){
  opt=opt||{};var V=doc.defaultView,on=opt.on||function(){},stop=opt.stop||function(){return false},root=doc.body,parts=opt.parts||[null],np=parts.length;
  var pdf=PDFW(),id=3,PG=[],OL=[],J=[],cv=D.createElement('canvas'),M=null,T={closed:0,heavy:0,miss:0,off:0,imgs:0,n:0,w:0,h:0,scale:0,bad:'',tail:[],ttl:''};
  for(var pi=0;pi<np;pi++){
    var part=parts[pi];if(part)part.show(pi);
    var P=await one(function(v,t){on((pi+v)/np,part?part.t+' ('+(pi+1)+' من '+np+')':t)});
    if(!P){cv.width=cv.height=0;return null}
    if(part&&!opt.join)OL.push({t:part.t,p:P})}
  cv.width=cv.height=0;
  if(opt.join){var pt=[],at=0;for(var a=0;a<J.length;){var y=0,z0=a;while(a<J.length&&(a===z0||y+J[a].h<=MAXH))y+=J[a++].h;var I=J.slice(z0,a),k=Math.min(.75,PT/y),pw=+(T.w*k).toFixed(2),ph=+(y*k).toFixed(2),pid=id,con='',xo='',yy=y;id+=2;PG.push(pid);
      I.forEach(function(q){yy-=q.h;if(q.t)OL.push({t:q.t,p:pid,y:((yy+q.h)*k).toFixed(1)});con+='q '+pw+' 0 0 '+(q.h*k+.05).toFixed(3)+' 0 '+(yy*k).toFixed(3)+' cm /I'+q.id+' Do Q\n';xo+='/I'+q.id+' '+q.id+' 0 R '});page(pid,pw,ph,xo,con)}}
  pdf.obj(2,'<< /Type /Pages /Count '+PG.length+' /Kids ['+PG.map(function(x){return x+' 0 R'}).join(' ')+'] >>');
  /* فهرس الأندية */
  var or=0;if(OL.length>1){or=id++;var f0=id;id+=OL.length;OL.forEach(function(q,i){var hx='FEFF';for(var c=0;c<q.t.length;c++)hx+=('000'+q.t.charCodeAt(c).toString(16)).slice(-4).toUpperCase();pdf.obj(f0+i,'<< /Title <'+hx+'> /Parent '+or+' 0 R'+(i?' /Prev '+(f0+i-1)+' 0 R':'')+(i<OL.length-1?' /Next '+(f0+i+1)+' 0 R':'')+' /Dest ['+q.p+' 0 R '+(q.y?'/XYZ 0 '+q.y+' null':'/Fit')+'] >>')});pdf.obj(or,'<< /Type /Outlines /First '+f0+' 0 R /Last '+(f0+OL.length-1)+' 0 R /Count '+OL.length+' >>')}
  pdf.obj(1,'<< /Type /Catalog /Pages 2 0 R'+(or?' /Outlines '+or+' 0 R':'')+' >>');
  T.blob=pdf.end(id);T.pages=PG.length;T.parts=opt.parts&&!opt.join?np:0;if(opt.open||T.heavy>30000&&!opt.parts)T.closed=0;return T;

  function page(pid,pw,ph,xo,con){pdf.obj(pid,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+pw+' '+ph+'] /Resources << /XObject << '+xo+'>> >> /Contents '+(pid+1)+' 0 R >>');pdf.obj(pid+1,'<< /Length '+con.length+' >>',con)}
  async function one(on){
    V.scrollTo(0,0);var shutD=[];(function w(R){R.querySelectorAll('*').forEach(function(e){if(e.shadowRoot)w(e.shadowRoot);if(e.tagName==='DETAILS'&&!e.open&&e.children.length>1&&e.getClientRects().length&&!/فلاتر|فلتر/.test((e.querySelector('summary')||{}).textContent||''))shutD.push(e)})})(doc);
    /* المسكّر اللي جوّاه آلاف العناصر (زي أرشيف الجوائز كله) ما بنعرض نفتحه: بيختار هو شو يفتح */
    T.closed+=shutD.length;if(shutD.length&&/إجابة|جواب/.test((shutD[shutD.length-1].querySelector('summary')||{}).textContent||''))T.ans=1;shutD.forEach(function(e){T.heavy+=e.getElementsByTagName('*').length});if(opt.open)shutD.forEach(function(e){e.open=true});try{if(window.__TMTXFIX)window.__TMTXFIX(doc.body)/* الأسماء اللي صلّحها بـ✏️ */}catch(e){}try{pseudo(doc,V)}catch(e){}
    var b0=doc.documentElement.getBoundingClientRect(),W=Math.max(doc.documentElement.clientWidth,Math.min(1900,doc.documentElement.scrollWidth)),H=Math.ceil(Math.max(root.scrollHeight,root.getBoundingClientRect().height));
    /* scrollHeight ما بينزل عن طول الإطار: خذ آخر عنصر بالزبط للأجزاء القصيرة */
    if(opt.parts&&root.lastElementChild)H=Math.min(H,Math.ceil(root.getBoundingClientRect().bottom-b0.top)+(opt.join?0:8));
    var ox=doc.documentElement.clientWidth-W<0&&V.getComputedStyle(doc.documentElement).direction==='rtl'?doc.documentElement.clientWidth-W:0;
    on(.02,'بقرا الصفحة');
    var C=await collect(root,V,ox,b0.top,function(){on(.06,'بقرا الصفحة')});if(stop())return null;
    on(.1,'بجهّز الصور');M=await loadImgs(C.imgs,function(p){on(.1+.2*p,'بجهّز الصور')},M);if(stop())return null;
    T.miss+=M.miss;T.off+=(M.off||0)+(M.on||0);T.bad=T.bad||M.bad||'';T.imgs+=C.imgs.length;T.n+=C.n;T.w=Math.max(T.w,W);T.h+=H;
    T.tail=C.L.filter(function(q){return q.t==='txt'}).slice(-6).map(function(q){return q.s});
    var bgc=V.getComputedStyle(doc.body).backgroundColor;if(clear(bgc))bgc=V.getComputedStyle(doc.documentElement).backgroundColor;if(clear(bgc))bgc='#fff';
    if(!pi){/* عنوان للأدوات اللي ما إلها عنوان: أول كلام عريض فوق، ومعه الموسم إذا مكتوب */
      var sz=function(q){return px((/([\d.]+)px/.exec(q.f)||[])[1])*(/ ?[6-9]00 /.test(' '+q.f)?2:1)},hd=C.L.filter(function(q){return q.t==='txt'&&q.y<130&&q.s}).sort(function(a,b){return sz(b)-sz(a)}),h1=(hd.filter(function(q){return/[\u0621-\u064a]{3}/.test(q.s)&&!/إغلاق|سكّر|رجوع/.test(q.s)})[0]||{}).s||'',hs=hd.filter(function(q){return q.s.length>7}).map(function(q){return(/\b(\d{2}\/\d{2}|(?:19|20)\d{2}(?:\/\d{2})?)\b/.exec(q.s)||[])[1]}).filter(Boolean)[0];T.ttl=h1&&hs&&h1.indexOf(hs)<0?h1+' '+hs.replace('/','-'):h1}
    /* القطع بين شريحتين بيصير بمكان ما فيه كتابة ولا صورة، عشان ما يبين خط بنص كلمة */
    var S=opt.scale||(W*H>6e7?1.5:2),SH=Math.floor(Math.min(2000,(opt.parts?4.5e6:7.5e6)/(W*S*S))),occ=new Uint8Array(H+2),Y=[0],B=[],i,j,first=0;T.scale=S;
    C.L.forEach(function(q){if(q.t!=='txt'&&q.t!=='img'&&q.t!=='tri')return;occ.fill(1,Math.max(0,Math.floor(q.y-2)),Math.max(0,Math.min(H,Math.ceil(q.y+(q.h||q.s||0)+2))))});
    while(Y[Y.length-1]<H){var yy=Y[Y.length-1]+SH;if(yy>=H)yy=H;else{for(var zz=yy;zz>yy-600&&occ[zz];)zz--;if(!occ[zz])yy=zz}Y.push(yy)}
    var nS=Y.length-1;for(i=0;i<nS;i++)B.push([]);
    C.L.forEach(function(q){var a=top_(q),z=bot_(q);for(var j=0;j<nS;j++)if(Y[j]<=z&&Y[j+1]>=a)B[j].push(q)});C=null;
    var per=Math.max(1,Math.floor(MAXH/SH)),nP=Math.ceil(nS/per);
    for(var p=0;p<nP;p++){
      var y0=Y[p*per],y1=Y[Math.min(nS,(p+1)*per)],hh=y1-y0,k=Math.min(.75,PT/hh),pw=+(W*k).toFixed(2),ph=+(hh*k).toFixed(2),con='',xo='',pid=id;if(opt.join)first=1;else{id+=2;PG.push(pid);first=first||pid}
      for(i=p*per;i<Math.min(nS,(p+1)*per);i++){
        var h=Y[i+1]-Y[i];cv.width=Math.round(W*S);cv.height=Math.round(h*S);var g=cv.getContext('2d',{alpha:false});g.setTransform(1,0,0,1,0,0);g.fillStyle='#fff';g.fillRect(0,0,cv.width,cv.height);g.fillStyle=bgc;g.fillRect(0,0,cv.width,cv.height);g.setTransform(S,0,0,S,0,-Y[i]*S);
        for(j=0;j<B[i].length;j++)paint(g,B[i][j],M);B[i]=null;
        var bl=await new Promise(function(r){cv.toBlob(r,'image/jpeg',opt.q||.86)});if(!bl)throw new Error('canvas');
        pdf.obj(id,'<< /Type /XObject /Subtype /Image /Width '+cv.width+' /Height '+cv.height+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+bl.size+' >>',bl);
        if(opt.join)J.push({id:id,h:h,t:i||np<2?'':parts[pi].t});var yb=(y1-Y[i+1])*k;con+='q '+pw+' 0 0 '+(h*k+.05).toFixed(3)+' 0 '+yb.toFixed(3)+' cm /I'+id+' Do Q\n';xo+='/I'+id+' '+id+' 0 R ';id++;
        on(.3+.7*(i+1)/nS,'برسم الصفحة');await wait();if(stop())return null
      }
      if(!opt.join)page(pid,pw,ph,xo,con)}
    return first}}

/* ===== الشاشة: عدّاد، وبعدها كبسة وحدة للمشاركة ===== */
var BOX=null,JOB=0;
function shut(){JOB++;if(BOX){BOX.remove();BOX=null}}
function ui(){shut();BOX=D.createElement('div');BOX.id='tm-onepdf';BOX.dir='rtl';BOX.style.cssText='direction:rtl!important;position:fixed;inset:0;z-index:2147483647;background:rgba(15,30,45,.55);display:flex;align-items:center;justify-content:center;padding:18px;font:17px -apple-system,system-ui,sans-serif';
  var c=D.createElement('div');c.dir='rtl';c.style.cssText='direction:rtl!important;background:#fff;color:#16324a;border-radius:18px;padding:18px;width:min(420px,100%);box-shadow:0 12px 40px rgba(0,0,0,.3);text-align:center;line-height:1.7';BOX.append(c);D.documentElement.appendChild(BOX);return c}
function bt(t,bg,co,fn){var b=D.createElement('button');b.type='button';b.dir='rtl';b.textContent=t;b.style.cssText='direction:rtl!important;unicode-bidi:isolate!important;display:block;width:100%;margin:10px 0 0;padding:13px;border-radius:13px;font:inherit;font-weight:800;border:1px solid '+(bg==='#fff'?'#c9d6e2':bg)+';background:'+bg+';color:'+co+';cursor:pointer';b.onclick=fn;return b}
var LGN={GB1:'الدوري الإنجليزي',GB2:'التشامبيونشيب',ES1:'الدوري الإسباني',IT1:'الدوري الإيطالي',L1:'الدوري الألماني',FR1:'الدوري الفرنسي',NL1:'الدوري الهولندي',TR1:'الدوري التركي',PO1:'الدوري البرتغالي',BRA1:'الدوري البرازيلي',SA1:'الدوري السعودي',BE1:'الدوري البلجيكي'};
function fname(t){t=String(t||'').replace(/— ([A-Z]{1,3}\d)$/,function(m,k){return'— '+(LGN[k]||k)}).replace(/— ([A-Z]{1,3}\d)( \()/,function(m,k,z){return'— '+(LGN[k]||k)+z});return(String(t||'مكتبتي').replace(/[\\/:*?"<>|\n\r]+/g,' ').replace(/\s+/g,' ').trim().slice(0,70)||'مكتبتي')+'.pdf'}
function dl(f){var a=D.createElement('a'),u=URL.createObjectURL(f);a.href=u;a.download=f.name;D.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u)},12e4)}
async function run(a4,o){o=o||{};window.__TMONELAST=null;var gs=o.groups,wl=null;
  var c=ui(),job=JOB,h=D.createElement('div'),p=D.createElement('div'),b=D.createElement('i'),fr=null;h.style.cssText='font-weight:800;font-size:18px';h.textContent=gs?'📄 بجهّز '+(gs.length>1?gs.length+' نادي بملف واحد…':gs[0].t+'…'):'📄 بجهّز PDF صفحة وحدة…';p.style.cssText='height:10px;border-radius:9px;background:#e6edf4;overflow:hidden;margin:14px 0 4px';b.style.cssText='display:block;height:100%;width:2%;background:#1f6b46';p.append(b);
  var tip=D.createElement('div');tip.style.cssText='font-size:14px;color:#5b6b7a';tip.textContent=gs?'خلّي الشاشة مفتوحة لحد ما يخلص.':'';
  c.append(h,p,tip,bt('✕ وقّف','#fff','#16324a',shut));var dead=function(){return job!==JOB};await wait(60);
  try{if(gs&&navigator.wakeLock)wl=await navigator.wakeLock.request('screen')}catch(e){}
  try{
    fr=D.createElement('iframe');fr.setAttribute('aria-hidden','true');var w0=o.w||W0;fr.style.cssText='position:fixed;left:-20000px;top:0;width:'+w0+'px;height:1200px;border:0;visibility:visible;z-index:-1';D.documentElement.appendChild(fr);
    var ttl=window.__TMPDFCOPY(fr.contentDocument,gs,o.slot);if(!ttl)throw new Error('copy');if(o.name)ttl=o.name;
    /* الآيفون بيكبّر الخط لحاله بالصفحات العريضة: موقّف هون */
    var za=fr.contentDocument.createElement('style');za.textContent='html,body{-webkit-text-size-adjust:100%!important;text-size-adjust:100%!important}';(fr.contentDocument.head||fr.contentDocument.documentElement).appendChild(za);
    /* خريطة عريضة (الجهتين والنهائي بالنص): الصفحة بتوسع على قدها بدل ما تنكسر */
    var nw=window.__TMPDFW||0;if(nw>w0)fr.style.width=Math.min(1700,Math.ceil(nw)+24)+'px';await wait(250);
    /* إذا ضل إشي عريض مقصوص (حواف الكروت بتاكل من العرض)، وسّع قد الناقص */
    for(var tr=0;tr<3;tr++){var ex=0;(function w(R){R.querySelectorAll('[data-pz~=v]').forEach(function(e){if(e.clientWidth>w0*.5)ex=Math.max(ex,e.scrollWidth-e.clientWidth)});R.querySelectorAll('*').forEach(function(e){if(e.shadowRoot)w(e.shadowRoot)})})(fr.contentDocument);var cw=fr.clientWidth;if(ex<3||cw>=1900)break;fr.style.width=Math.min(1900,cw+ex+2)+'px';await wait(120)}
    try{if(fr.contentDocument.fonts)await Promise.race([fr.contentDocument.fonts.ready,wait(2500)])}catch(e){}
    var parts=null;if(gs){var fd=fr.contentDocument,slot=fd.getElementById('pz-slot');if(!slot)throw new Error('slot');
      /* أول صفحة معها راس الصفحة، والباقي النادي لحاله */
      if(o.join)slot.parentNode.style.setProperty('padding-bottom','0','important');
      parts=gs.map(function(x){return{t:x.t,show:function(n){slot.textContent='';var el=x.get();if(o.open)[].forEach.call(el.querySelectorAll('button,a,summary'),function(k){if(/احفظ المسيرة|افتح صفحة|إظهار الإجابة/.test(k.textContent))k.style.setProperty('display','none','important')});slot.appendChild(el);if(o.join&&n===gs.length-1)slot.parentNode.style.setProperty('padding-bottom','30px','important');if(n===1)for(var e=slot;e&&e!==fd.body;e=e.parentNode)[].forEach.call(e.parentNode.children,function(k){if(k!==e&&k.tagName!=='STYLE')k.style.setProperty('display','none','important')})}}})}
    var r=await build(fr.contentDocument,{stop:dead,open:o.open,parts:parts,join:o.join,scale:gs?1.7:0,q:gs?.82:0,on:function(v,t){if(!dead()){b.style.width=Math.round(v*100)+'%';h.textContent='📄 '+t+'… '+Math.round(v*100)+'%'}}});
    fr.remove();fr=null;try{wl&&wl.release()}catch(e){}if(!r||dead())return null;
    var f=new File([r.blob],fname((ttl==='مكتبتي'&&r.ttl?r.ttl:ttl)+(o.open&&r.ans?' (مع الأسماء)':'')),{type:'application/pdf'});window.__TMONELAST={parts:r.parts,ans:r.ans,net:r.off,tail:r.tail,closed:r.closed,pages:r.pages,w:r.w,h:r.h,size:f.size,miss:r.miss,bad:r.bad,imgs:r.imgs,n:r.n,name:f.name,scale:r.scale,blob:r.blob};
    c.textContent='';h.textContent='✅ جاهز: '+(r.parts?r.parts+' نادي، كل نادي بصفحة':r.pages===1?'صفحة وحدة طويلة':r.pages===2?'صفحتين طوال':r.pages+' صفحات طوال')+' · '+(f.size/1048576).toFixed(1)+' ميجا';c.append(h);
    if(r.miss>3){var ms=D.createElement('div');ms.style.cssText='font-size:14px;color:#8a5a00';ms.textContent='في '+r.miss+' صورة ما رضيت تنزل، وخانتها فاضية.';c.append(ms)}
    var can=false;try{can=!!(navigator.canShare&&navigator.canShare({files:[f]}))}catch(e){}
    if(can){c.append(bt('📤 افتحه بـGoodNotes أو احفظه','#1f6b46','#fff',function(){navigator.share({files:[f]}).catch(function(e){if(e&&e.name!=='AbortError')dl(f)})}));var hi=D.createElement('div');hi.style.cssText='font-size:14px;color:#5b6b7a;margin-top:8px';hi.textContent='بتطلع قائمة المشاركة: اختار GoodNotes، أو «Save to Files».';c.append(hi)}
    else c.append(bt('⬇ نزّل الملف','#1f6b46','#fff',function(){dl(f)}));
    if(o.all)c.append(bt('📚 كل الأندية بملف واحد','#fff','#16324a',function(){o.all()}));if(o.alt)c.append(bt(o.altT||'📄 كلهم بصفحة وحدة طويلة','#fff','#16324a',function(){o.alt()}));
    if(r.closed&&!o.open)c.append(bt(r.ans?'👁 نسخة مع أسماء اللاعبين (الإجابات)':'📂 افتح كل الأقسام المسكّرة ('+r.closed+') وحطهم معه','#fff','#16324a',function(){if(o.redo)o.redo();else run(a4,{groups:gs,open:true})}));
    if(a4)c.append(bt('🖨 بدي إياه صفحات A4 للطباعة','#fff','#16324a',function(){shut();a4()}));
    c.append(bt('✕ سكّر','#fff','#16324a',shut));return r
  }catch(e){try{fr&&fr.remove()}catch(x){}try{wl&&wl.release()}catch(x){}if(dead())return null;c.textContent='';h.textContent='ما زبط الـPDF على هالشاشة';c.append(h);if(a4)c.append(bt('جرّب صفحات A4','#1f6b46','#fff',function(){shut();a4()}));c.append(bt('✕ سكّر','#fff','#16324a',shut));window.__TMONEERR=String(e&&e.stack||e);return null}}
window.__TMONEPDF={run:run,build:build,shut:shut,W:W0,LGN:LGN};
}catch(e){}})();
