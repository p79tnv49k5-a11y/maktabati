// ===== 🖼 بطاقة غلاف لكل نسخة (طلب المستخدم): صورة النسخة من ويكيبيديا + ألوان البطل وعلمه + السنة + رمز اللحظة =====
// الصورة بتنجاب على جهاز المستخدم من ويكيبيديا (الصورة الرئيسية لصفحة النسخة أو النهائي) وبتنخزن بـIDB mkCover. الريبو فيه بس اسم الصفحة.
(function(){
const T={ // الاسم العربي ← [علم، لون1، لون2]
'البرازيل':['🇧🇷','#f7d417','#0a8f3c'],'الأرجنتين':['🇦🇷','#75aadb','#ffffff'],'ألمانيا':['🇩🇪','#1b1b1b','#dd0000'],'ألمانيا الغربية':['🇩🇪','#1b1b1b','#dd0000'],
'إيطاليا':['🇮🇹','#0a5bc4','#0a3a8a'],'فرنسا':['🇫🇷','#1b3d8f','#d8232a'],'إسبانيا':['🇪🇸','#c60b1e','#f1bf00'],'إنجلترا':['🏴󠁧󠁢󠁥󠁮󠁧󠁿','#ffffff','#cf142b'],
'الأوروغواي':['🇺🇾','#5eb6e4','#ffffff'],'هولندا':['🇳🇱','#ff7f00','#21468b'],'البرتغال':['🇵🇹','#c8102e','#006600'],'اليونان':['🇬🇷','#0d5eaf','#ffffff'],
'الدنمارك':['🇩🇰','#c60c30','#ffffff'],'تشيكوسلوفاكيا':['🇨🇿','#11457e','#d7141a'],'التشيك':['🇨🇿','#11457e','#d7141a'],'الاتحاد السوفيتي':['☭','#cc0000','#ffd700'],
'المجر':['🇭🇺','#cd2a3e','#436f4d'],'السويد':['🇸🇪','#006aa7','#fecc00'],'كرواتيا':['🇭🇷','#ff0000','#171796'],'بلجيكا':['🇧🇪','#1b1b1b','#fdda24'],'يوغوسلافيا':['🇷🇸','#0c4076','#c6363c'],
'المكسيك':['🇲🇽','#006847','#ce1126'],'تشيلي':['🇨🇱','#d52b1e','#0039a6'],'سويسرا':['🇨🇭','#d52b1e','#ffffff'],'الولايات المتحدة':['🇺🇸','#0a3161','#b31942'],'أمريكا':['🇺🇸','#0a3161','#b31942'],'كوريا الجنوبية':['🇰🇷','#cd2e3a','#0047a0'],'اليابان':['🇯🇵','#bc002d','#ffffff'],'جنوب أفريقيا':['🇿🇦','#007a4d','#ffb612'],'روسيا':['🇷🇺','#0039a6','#d52b1e'],'قطر':['🇶🇦','#8a1538','#ffffff'],'كندا':['🇨🇦','#d80621','#ffffff'],'بولندا':['🇵🇱','#dc143c','#ffffff'],'أوكرانيا':['🇺🇦','#0057b7','#ffd700'],'النمسا':['🇦🇹','#ed2939','#ffffff'],'إسكتلندا':['🏴󠁧󠁢󠁳󠁣󠁴󠁿','#0065bd','#ffffff'],
'سيلتيك':['🏴󠁧󠁢󠁳󠁣󠁴󠁿','#018749','#ffffff'],'ستيوا':['🇷🇴','#002f87','#e30613'],'النجمة الحمراء':['🇷🇸','#d3002c','#ffffff'],'النجم':['🇷🇸','#d3002c','#ffffff'],'بايرن':['🇩🇪','#dc052d','#0066b2'],'يونايتد':['🏴󠁧󠁢󠁥󠁮󠁧󠁿','#da291c','#1b1b1b'],'ريال':['🇪🇸','#ffffff','#febe10'],'فينورد':['🇳🇱','#e30613','#ffffff'],'فيينورد':['🇳🇱','#e30613','#ffffff'],
'ريال مدريد':['🇪🇸','#ffffff','#febe10'],'برشلونة':['🇪🇸','#a50044','#004d98'],'ميلان':['🇮🇹','#fb090b','#1b1b1b'],'إنتر':['🇮🇹','#0068a8','#1b1b1b'],'يوفنتوس':['🇮🇹','#1b1b1b','#ffffff'],
'بايرن ميونخ':['🇩🇪','#dc052d','#0066b2'],'ليفربول':['🏴󠁧󠁢󠁥󠁮󠁧󠁿','#c8102e','#00b2a9'],'مانشستر يونايتد':['🏴󠁧󠁢󠁥󠁮󠁧󠁿','#da291c','#1b1b1b'],'مان يونايتد':['🏴󠁧󠁢󠁥󠁮󠁧󠁿','#da291c','#1b1b1b'],
'تشيلسي':['🏴󠁧󠁢󠁥󠁮󠁧󠁿','#034694','#ffffff'],'مانشستر سيتي':['🏴󠁧󠁢󠁥󠁮󠁧󠁿','#6cabdd','#1c2c5b'],'مان سيتي':['🏴󠁧󠁢󠁥󠁮󠁧󠁿','#6cabdd','#1c2c5b'],'باريس سان جيرمان':['🇫🇷','#004170','#da291c'],'باريس':['🇫🇷','#004170','#da291c'],
'أياكس':['🇳🇱','#d2122e','#ffffff'],'بورتو':['🇵🇹','#003893','#ffffff'],'بنفيكا':['🇵🇹','#e30613','#ffffff'],'سلتيك':['🏴󠁧󠁢󠁳󠁣󠁴󠁿','#018749','#ffffff'],'فاينورد':['🇳🇱','#e30613','#ffffff'],
'نوتنغهام فورست':['🏴󠁧󠁢󠁥󠁮󠁧󠁿','#dd0000','#ffffff'],'أستون فيلا':['🏴󠁧󠁢󠁥󠁮󠁧󠁿','#670e36','#95bfe5'],'هامبورغ':['🇩🇪','#0a3f86','#ffffff'],'ستيوا بوخارست':['🇷🇴','#002f87','#e30613'],
'بي إس في':['🇳🇱','#ed1c24','#ffffff'],'آيندهوفن':['🇳🇱','#ed1c24','#ffffff'],'مارسيليا':['🇫🇷','#2faee0','#ffffff'],'النجم الأحمر':['🇷🇸','#d3002c','#ffffff'],'دورتموند':['🇩🇪','#fde100','#1b1b1b'],
'بوروسيا دورتموند':['🇩🇪','#fde100','#1b1b1b'],'إشبيلية':['🇪🇸','#ffffff','#d71920'],'أتلتيكو مدريد':['🇪🇸','#cb3524','#262f61'],'فالنسيا':['🇪🇸','#ffffff','#ee3524'],'فياريال':['🇪🇸','#ffe667','#005187'],
'غلطة سراي':['🇹🇷','#a90432','#fdb912'],'زينيت':['🇷🇺','#0091d2','#ffffff'],'شاختار':['🇺🇦','#f37021','#1b1b1b'],'سسكا موسكو':['🇷🇺','#d00f24','#0b2d6e'],'توتنهام':['🏴󠁧󠁢󠁥󠁮󠁧󠁿','#ffffff','#132257'],
'أرسنال':['🏴󠁧󠁢󠁥󠁮󠁧󠁿','#ef0107','#ffffff'],'وست هام':['🏴󠁧󠁢󠁥󠁮󠁧󠁿','#7a263a','#1bb1e7'],'آينتراخت فرانكفورت':['🇩🇪','#e1000f','#1b1b1b'],'فرانكفورت':['🇩🇪','#e1000f','#1b1b1b'],
'باير ليفركوزن':['🇩🇪','#e32221','#1b1b1b'],'ليفركوزن':['🇩🇪','#e32221','#1b1b1b'],'بوروسيا مونشنغلادباخ':['🇩🇪','#1b1b1b','#00b140'],'مونشنغلادباخ':['🇩🇪','#1b1b1b','#00b140'],
'إيبسويتش':['🏴󠁧󠁢󠁥󠁮󠁧󠁿','#0044a9','#ffffff'],'غوتنبرغ':['🇸🇪','#0b3d91','#ffffff'],'أندرلخت':['🇧🇪','#5b2b82','#ffffff'],'بارما':['🇮🇹','#fdd11a','#0a3b8a'],'نابولي':['🇮🇹','#12a0d7','#ffffff'],
'شالكه':['🇩🇪','#004d9d','#ffffff'],'لاتسيو':['🇮🇹','#87d8f7','#ffffff'],'روما':['🇮🇹','#8e1f2f','#f0bc42'],'توينتي':['🇳🇱','#e30613','#ffffff'],'ليدز':['🏴󠁧󠁢󠁥󠁮󠁧󠁿','#ffffff','#1d428a'],
'توتنهام هوتسبير':['🏴󠁧󠁢󠁥󠁮󠁧󠁿','#ffffff','#132257'],'أتالانتا':['🇮🇹','#1e71b8','#1b1b1b'],'مانشستر':['🏴󠁧󠁢󠁥󠁮󠁧󠁿','#da291c','#1b1b1b']};
const COMPS={FIWC:1,EURO:1,CL:1,EL:1};
function wikiTitle(c,y){y=+y;if(c==='FIWC')return y+' FIFA World Cup';if(c==='EURO')return 'UEFA Euro '+y;
  if(c==='CL')return y>=1993?y+' UEFA Champions League final':y+' European Cup final';
  if(c==='EL')return y>=2010?y+' UEFA Europa League final':y+' UEFA Cup final';return ''}
// 🎬 صفحات اللحظة الأشهر بكل نسخة (ويكيبيديا الإنجليزي) — قبل صفحة النهائي والبطولة
const MOM={FIWC1950:['Uruguay v Brazil (1950 FIFA World Cup)'],FIWC1954:['Miracle of Bern'],FIWC1962:['Battle of Santiago (1962 FIFA World Cup)'],
FIWC1970:['Italy v West Germany (1970 FIFA World Cup)'],FIWC1978:['Argentina v Peru (1978 FIFA World Cup)'],FIWC1982:['Italy v Brazil (1982 FIFA World Cup)','West Germany v France (1982 FIFA World Cup)','Disgrace of Gijón'],
FIWC1986:['Hand of God goal','Argentina v England (1986 FIFA World Cup)'],FIWC1994:['Andrés Escobar'],FIWC2014:['Brazil v Germany (2014 FIFA World Cup)'],
EURO1976:['Panenka penalty'],CL1958:['Munich air disaster'],CL1985:['Heysel Stadium disaster'],CL2005:['Miracle of Istanbul']};
function wikiList(c,y){y=+y;const L=(MOM[c+y]||[]).slice();if(c==='FIWC'&&y!==1950&&y<=2022)L.push(y+' FIFA World Cup final');if(c==='EURO'&&y<=2024)L.push('UEFA Euro '+y+' final');L.push(wikiTitle(c,y));return [...new Set(L)]}
window.__TMCOVERWIKI=wikiList;
const WX={'FIWC1950':'الأوروغواي'};function winner(s){if(WX[s.comp+s.year])return WX[s.comp+s.year];const f=String(s.f||'');let m=f.match(/فاز\s+([^\d—–\-،(]+?)\s*(?:\d|بالترجيح|بعد|$|،|\()/);if(m)return m[1].trim();
  m=f.match(/^([^\d—–]+?)\s+\d/);return m?m[1].trim():''}
function teamOf(n){if(!n)return null;if(T[n])return T[n];const k=Object.keys(T).filter(x=>n.startsWith(x)||n.includes(x)).sort((a,b)=>b.length-a.length)[0];return k?T[k]:null}
function icon(s){const m=String(s.hk||'').match(/^[^\p{L}\p{N}«]+/u);return m?m[0].trim():''}
// تخزين
let DB=null;function db(){if(!DB)DB=new Promise(r=>{try{const q=indexedDB.open('mkCover',1);q.onupgradeneeded=()=>q.result.createObjectStore('kv');q.onsuccess=()=>r(q.result);q.onerror=()=>r(null)}catch(e){r(null)}});return DB}
async function kget(k){const d=await db();if(!d)return undefined;return new Promise(r=>{try{const q=d.transaction('kv').objectStore('kv').get(k);q.onsuccess=()=>r(q.result);q.onerror=()=>r(undefined)}catch(e){r(undefined)}})}
async function kput(k,v){const d=await db();if(!d)return;try{d.transaction('kv','readwrite').objectStore('kv').put(v,k)}catch(e){}}
const MEM={};
async function imgFor(title){if(title in MEM)return MEM[title];let v=await kget(title);if(v&&v.at&&(v.u||Date.now()-v.at<7*864e5)){MEM[title]=v.u;return v.u}
  let u='';try{const r=await fetch('https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*&redirects=1&prop=pageimages&piprop=thumbnail&pithumbsize=900&pilicense=any&titles='+encodeURIComponent(title));const j=await r.json();const P=j&&j.query&&j.query.pages;if(P)for(const id in P){const t=P[id].thumbnail;if(t&&t.source){u=t.source;break}}}catch(e){return ''}
  MEM[title]=u;kput(title,{u,at:Date.now()});return u}
window.__TMCOVERIMG=imgFor;
// صور المستخدم: بـtm-30 kv مفتاح 'cov:COMPYEAR' {L:[dataURL…],at} — بتنتقل مع المزامنة. L فاضية = صورة ويكيبيديا
function x30(){return new Promise(res=>{let r;try{r=indexedDB.open('tm-30')}catch(e){res(null);return}r.onupgradeneeded=()=>{const d=r.result;['bank','kv','img'].forEach(n=>{if(!d.objectStoreNames.contains(n))d.createObjectStore(n)})};r.onsuccess=()=>res(r.result);r.onerror=()=>res(null)})}
async function ukv(k,v){const d=await x30();if(!d)return undefined;try{if(!d.objectStoreNames.contains('kv'))return undefined;return await new Promise(res=>{const t=d.transaction('kv',v===undefined?'readonly':'readwrite');const q=v===undefined?t.objectStore('kv').get(k):t.objectStore('kv').put(v,k);t.oncomplete=()=>res(q.result);t.onerror=t.onabort=()=>res(undefined)})}finally{d.close()}}
// روابط صور بعتها المستخدم (الرابط بس بالريبو، الصورة بتنجاب من موقعها)
const LINKS={'FIWC1986':['https://img.youm7.com/large/201711010658575857.jpg']};window.__TMCOVERLINKS=LINKS;
const UMEM={},HMEM={};async function userImg(key){if(key in UMEM)return UMEM[key];const v=await ukv('cov:'+key);const L=v?(Array.isArray(v.L)?v.L:(v.u?[v.u]:[])):[];UMEM[key]=L;HMEM[key]=(v&&v.H)||[];return L}
async function allImg(key){const L=await userImg(key);const H=HMEM[key]||[];return L.concat((LINKS[key]||[]).filter(u=>!H.includes(u)))}
function shrink(file){return new Promise((res,rej)=>{const url=URL.createObjectURL(file);const I=new Image();I.onload=()=>{try{const M=1100,r=Math.min(1,M/Math.max(I.naturalWidth,I.naturalHeight));const c=document.createElement('canvas');c.width=Math.round(I.naturalWidth*r);c.height=Math.round(I.naturalHeight*r);c.getContext('2d').drawImage(I,0,0,c.width,c.height);URL.revokeObjectURL(url);res(c.toDataURL('image/jpeg',0.82))}catch(e){rej(e)}};I.onerror=()=>{URL.revokeObjectURL(url);rej(new Error('img'))};I.src=url})}
async function setUser(key,L,H){UMEM[key]=L;if(H)HMEM[key]=H;await ukv('cov:'+key,{L,H:HMEM[key]||[],at:Date.now()})}
window.__TMCOVERUSER={get:userImg,set:setUser,shrink};
window.__TMCOVER=function(s){try{if(!s||!COMPS[s.comp])return null;const d=document;const W=winner(s),tm=teamOf(W)||[ '🏆','#1f5f3f','#0d3524'];
  const host=String(s.h||'').split(/[·—(]/)[0].trim();const hf=s.comp==='FIWC'||s.comp==='EURO'?((teamOf(host)||[])[0]||''):'';
  const el=d.createElement('div');el.className='edcov';const KEY=s.comp+s.year;
  el.style.cssText='position:relative;height:158px;border-radius:14px;overflow:hidden;margin:2px 0 10px;background:linear-gradient(135deg,'+tm[1]+' 0%,'+tm[1]+' 45%,'+tm[2]+' 100%);box-shadow:0 2px 10px rgba(0,0,0,.18)';
  const im=d.createElement('img');im.alt='';im.referrerPolicy='no-referrer';im.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .4s';im.onload=()=>{im.style.opacity='1'};im.onerror=()=>{const i=UL.indexOf(im.src);if(i>=0){UL.splice(i,1);if(ix>=UL.length)ix=0;show()}};el.append(im);
  const sh=d.createElement('div');sh.style.cssText='position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.05) 0%,rgba(0,0,0,.15) 40%,rgba(0,0,0,.72) 100%)';el.append(sh);
  const txt='color:#fff;text-shadow:0 1px 3px rgba(0,0,0,.7);position:absolute;';
  const yr=d.createElement('div');yr.style.cssText=txt+'top:8px;right:12px;font-size:40px;font-weight:900;line-height:1;font-family:-apple-system,system-ui,sans-serif;letter-spacing:1px';yr.textContent=s.year;el.append(yr);
  const ic=icon(s);if(ic){const i=d.createElement('div');i.style.cssText='position:absolute;top:6px;left:10px;font-size:38px;line-height:1;filter:drop-shadow(0 1px 3px rgba(0,0,0,.5))';i.textContent=ic;el.append(i)}
  const bt=d.createElement('div');bt.style.cssText=txt+'bottom:8px;right:12px;left:12px;font-size:15px;line-height:1.45';
  const l1=d.createElement('div');l1.style.cssText='font-size:19px;font-weight:900';l1.textContent=(tm[0]&&W?tm[0]+' ':'🏆 ')+(W||s.compName)+(hf&&hf!==tm[0]?'   ·   🏟 '+hf:'');bt.append(l1);
  const l2=d.createElement('div');l2.style.cssText='opacity:.95;white-space:nowrap;overflow:hidden;text-overflow:ellipsis';l2.textContent=[String(s.f||'').split(' — ')[0],s.c?'👔 '+s.c:''].filter(Boolean).join('   ·   ');bt.append(l2);el.append(bt);
  const title=wikiTitle(s.comp,s.year);
  let UL=[],ix=0;const mine=on=>{el.style.height=on?'250px':'158px';im.style.objectPosition='50% 22%';rm.style.display=on?'':'none';nx.style.display=on&&UL.length>1?'':'none';nx.textContent=(ix+1)+'/'+UL.length+' ‹'};
  const show=()=>{if(!UL.length){mine(false);im.removeAttribute('src');im.style.opacity='0';return}ix=(ix+UL.length)%UL.length;mine(true);im.style.opacity='0';im.src=UL[ix]};
  const load=async()=>{const own=await allImg(KEY);const H=HMEM[KEY]||[];const W=[];for(const t of wikiList(s.comp,s.year)){const u=await imgFor(t);if(u&&!W.includes(u)&&!own.includes(u)&&!H.includes(u))W.push(u)}return own.concat(W)};
  const go=()=>{load().then(L=>{UL=L;ix=0;show()})};
  const stop=e=>{e.preventDefault();e.stopPropagation()};
  const bs='position:absolute;z-index:2;width:34px;height:34px;border-radius:17px;border:0;background:rgba(0,0,0,.45);color:#fff;font-size:17px;line-height:34px;text-align:center;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent;';
  const fi=d.createElement('input');fi.type='file';fi.accept='image/*';fi.multiple=true;fi.style.display='none';el.append(fi);
  const pb=d.createElement('button');pb.type='button';pb.className='edcov-pick';pb.title='غيّر الصورة';pb.textContent='📷';pb.style.cssText=bs+'top:52px;left:10px';
  const rm=d.createElement('button');rm.type='button';rm.className='edcov-rm';rm.textContent='↺';rm.style.cssText=bs+'top:92px;left:10px;display:none';rm.title='شيل هالصورة';
  const nx=d.createElement('button');nx.type='button';nx.className='edcov-next';nx.style.cssText=bs+'top:132px;left:10px;width:auto;padding:0 10px;font-size:14px;display:none';nx.addEventListener('click',e=>{stop(e);ix++;show()});
  ['click','touchend','mousedown'].forEach(ev=>{fi.addEventListener(ev,e=>e.stopPropagation())});
  pb.addEventListener('click',e=>{stop(e);fi.value='';fi.click()});
  fi.addEventListener('change',async()=>{const F=[...(fi.files||[])];if(!F.length)return;pb.textContent='⏳';try{const A=[];for(const f of F)A.push(await shrink(f));const L=((await userImg(KEY))||[]).concat(A);await setUser(KEY,L);UL=await load();ix=L.length-1;show()}catch(e){}pb.textContent='📷'});
  rm.addEventListener('click',async e=>{stop(e);const cu=UL[ix];const L=((await userImg(KEY))||[]).filter(x=>x!==cu);const H=(HMEM[KEY]||[]).slice();if(!String(cu).startsWith('data:')&&!H.includes(cu))H.push(cu);await setUser(KEY,L,H);UL=UL.filter(x=>x!==cu);if(ix>=UL.length)ix=0;im.style.opacity='0';show()});
  el.append(pb,rm,nx);
  try{const IO=new (d.defaultView||window).IntersectionObserver(E=>{if(E.some(x=>x.isIntersecting)){IO.disconnect();go()}},{rootMargin:'300px'});setTimeout(()=>{if(el.isConnected)IO.observe(el);else go()},0)}catch(e){go()}
  return el}catch(e){return null}};
})();
