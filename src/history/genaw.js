// ===== 🎖 أسئلة الجوائز، و«شو انسأل عن كل نسخة» (genaw.js، 25/12) — finhook.py بيحط الملف مكان genAwards القديمة جوّا تحدي 30 =====
/* نفس البطل كان ينسأل من النهائيات ومن القصص ومن مباريات البطولة ومن الجوائز.
   EDASK: «البطولة|السنة» ← {w البطل، s نتيجة النهائي، c مدرب البطل، v مكان النهائي، k الهداف}. الأدق أول: النهائيات، ثم المباريات، ثم القصص، ثم الجوائز.
   EDASQ: أسئلة القصص اللي ممكن تكون معادة. EDKEEP: أسئلة إله فيها تقدّم أو محفوظة ⭐، ما بتنشال أبدًا. */
let EDASK=new Map(),EDASQ=[],EDKEEP=new Set();
async function askReset(){EDASK=new Map();EDASQ=[];EDKEEP=new Set();try{const o=await loadState();EDKEEP=new Set(Object.keys(o.SRS||{}).concat(Object.keys(o.ST&&o.ST.fav||{})).map(String))}catch(e){}}
const askN0=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u064b-\u065f\u0670\u0640]/g,'').replace(/[^\u0621-\u064aa-z0-9]+/g,' ').replace(/ى/g,'ي').replace(/ة/g,'ه').trim();
const askNm=n=>{let a='';try{a=/[A-Za-z]/.test(T(n))?ar(T(n)):T(n)}catch(e){}return askN0(a||n).replace(/^(ال|نادي )/,'')};
function edAskd(k,t,a){if(!k)return;const o=EDASK.get(k)||{};if(!(t in o))o[t]=a==null?'':a;EDASK.set(k,o)}
/* نهائي محفوظ: مفتاح القصة + رمز ترانسفيرماركت */
function askFin(code,C,F,score){try{const e=window.__TMFINED?window.__TMFINED(code,F):null,ks=e?[e.k+'|'+e.y]:[];if(!e||e.k!==code)ks.push(code+'|'+finEdY(F,C));const w=F.sh?[F.W.name,F.R.name]:F.W.name;
  ks.forEach(k=>{edAskd(k,'w',w);if(score&&!F.aw)edAskd(k,'s',score);if(F.W.coach&&!F.sh)edAskd(k,'c',F.W.coach);if(F.venue)edAskd(k,'v',F.venue)})}catch(e){}}
/* نسخة من مكتبة البطولات */
function askKs(meta,ms,S){const ks=[];try{const e=window.__TMEDST&&window.__TMEDST(meta,ms);if(e&&e.comp)ks.push(e.comp+'|'+e.year)}catch(e){}const m=String(S||'').match(/^(\d{4})(?:\/(\d{2,4}))?$/),id=TM_AL()[String(meta.id)]||String(meta.id||'');if(m)ks.push(id+'|'+(m[2]?+m[1]+1:+m[1]));return ks}
const askT=q=>/الدرجة|الثاني|السيري|سيري بي|السيريا|تشامبيون|مكان|بتدريب/.test(q)?'':/^مين (بطل|أخذ) (?!.*(الكرة|لاعب|مدرب|هداف|حارس|جائزة|الجائزة|الحذاء|القفاز))/.test(q)?'w':/^(شو صار بنهائي|كيف انتهت مباراة) /.test(q)?'s':/^مين مدرب .*بطل /.test(q)?'c':/^وين انلعبت? /.test(q)?'v':/^مين هداف /.test(q)?'k':'';
function askEd(k,y,deck,q,a){const t=askT(q);if(t)EDASQ.push({e:k+'|'+y,t,a,d:deck,q})}
/* بعد النهائيات والبطولات: شيل من أسئلة القصص اللي انسأل قبلها. الفرق بالجواب بينكتب بـ__TMEDW للمراجعة. */
function edDrop(B){const by=new Map();const W=window.__TMEDW=[];EDASQ.forEach(x=>{const o=EDASK.get(x.e);if(!o||!(x.t in o)){edAskd(x.e,x.t,x.t==='w'?T(x.a).split(/ \(| — /)[0]:x.a);return}
    if(x.t==='w'||x.t==='c'){const A=[].concat(o[x.t]).map(askNm),b=askN0(T(x.a));if(A.some(Boolean)&&!A.some(a=>a&&(b.includes(a)||a.split(' ').slice(-1)[0].length>3&&b.includes(a.split(' ').slice(-1)[0]))))W.push([x.e,x.t,x.a,[].concat(o[x.t]).join(' + ')])}
    if(x.t==='s'){const d=String(o.s).match(/(\d+)\D+(\d+)/),z=T(x.a).match(/(\d+)\s*[–-]\s*(\d+)/);if(d&&z&&[+d[1],+d[2]].sort().join()!==[+z[1],+z[2]].sort().join())W.push([x.e,x.t,x.a,o.s])}
    if(!by.has(x.d))by.set(x.d,new Set());by.get(x.d).add(x.q)});
  let n=0;by.forEach((S,d)=>{const o=B.D.get(d);if(!o)return;const fx=v=>v.replace(/بـ(?=[\u0600-\u06FF])/g,'ب'),Q=new Set([...S].map(fx));o.qs=o.qs.filter(q=>{if(q.k==='b'&&Q.has(q.q)&&!EDKEEP.has(String(q.i))){n++;return false}return true})});EDASQ=[];return n}
/* رمز الجائزة بأرشيف الجوائز ← رمز البطولة */
const AW_TM={pl:'GB1',ch:'GB2',ll:'ES1',bl:'L1',sa:'IT1',l1:'FR1',ere:'NL1',sl:'TR1',fac:'FAC',cdr:'CDR',dfb:'DFB',cit:'CIT',cl:'CL',el:'EL',ecl:'UCOL',bra:'BRA1',wc:'FIWC',cwc:'EPP',usc:'USC',efl:'CGB',cdf:'FRC',cdl:'FRL',euro:'EURO',copa:'COPA',afcon:'AFCN',asia:'AFAC',gold:'GOCU',conf:'CONC',lib:'CLI',arab:'ARCP',accl:'ACL',cafcc:'CAFC',aclc:'ACLE',afccup:'ACL2',cwc2:'KLUB',cwc25:'KLUB',unl:'UNLA',cnl:'CNLA',ccc:'CCL',ofcn:'OFCN',ofcl:'OCL',fic:'FIC1',rec:'RECO',ic:'IC'};
function awAsked(id,it,wn){const c=AW_TM[id];if(!c)return false;const y=+it.y,ks=[c+'|'+y];try{const k=window.__TMED&&window.__TMED.comp({id:c});if(k){ks.push(k+'|'+y);if(k==='AFCL'&&/\//.test(T(it.s)))ks.push(k+'|'+(y-1))}}catch(e){}
  const a=askNm(wn);return ks.some(k=>{const o=EDASK.get(k);if(!o||!('w' in o))return false;const L=[].concat(o.w).map(askNm);if(L.some(b=>b===a||/^(ما في نهائي|دوري|دور نهائي)/.test(b)||(a.length>2&&b.length>2&&((' '+b+' ').includes(' '+a+' ')||(' '+a+' ').includes(' '+b+' ')))))return true;(window.__TMEDW=window.__TMEDW||[]).push(['جوائز '+id+'|'+y,k,wn,[].concat(o.w).join(' + ')]);return false})}
async function genAwards(B){const items={};await eachIn('tmAwardsCollect','c',(k,v)=>{if(String(k).indexOf('img|')===0||!v||!v.l||!v.l.length)return;const [id,y]=String(k).split('|');(items[id]=items[id]||[]).push(v)});let n=0;
  // تحقق: الدرجة الثانية ما بيصير بطلها نفس بطل الدرجة الأولى بنفس الموسم (ويكيبيديا كانت تعطي جدول الأولى للمواسم القديمة)
  {const top={};(items.pl||[]).forEach(v=>{const w=v.l[0];if(w)top[v.y]=askNm(w.a||w.e)});if(items.ch)items.ch=items.ch.filter(v=>{const w=v.l[0];return !(w&&top[v.y]&&top[v.y]===askNm(w.a||w.e))})}
  // الاسم الأصلي إذا ترجمته هي نفس اسمنا (عشان تطلع الصورة)، وإلا اسمنا
  const awN=w=>{const a=T(w&&w.a).trim(),e=T(w&&w.e).replace(/\s*\([^)]*\)\s*$/,'').replace(/\s+(A\.?F\.?C\.?|F\.?C\.?|C\.?F\.?|S\.?C\.?)$/i,'').trim();return e&&(!a||ar(e)===a)?e:a||e},cN=w=>w.c?' — '+nm(w.c):'';
  for(const id of Object.keys(items)){const t=T(AWT[id]||id).replace(/^[^\p{L}\p{N}]+\s*/u,'').replace(/\s*—.*$/,'');const dk='AW:'+id,dn='🎖 '+t;const L=items[id].sort((a,b)=>(+a.y)-(+b.y));const won=[],ind=!AW_TM[id];
    /* قائمة الأبطال طلعت من النهائيات؟ بلا ما تنعاد */
    let done=false;if(!ind)try{done=TT_DONE.has(compInfo({id:AW_TM[id]}).name)}catch(e){}
    L.forEach(it=>{const w=it.l[0],w2=(it.two||it.tie)&&it.l[1]||null;const wn=w&&awN(w);if(!wn)return;won.push({y:it.y,s:it.s,w:wn,k:askNm(w.a||wn)});if(w2)won.push({y:it.y,s:it.s,w:awN(w2),k:askNm(w2.a||awN(w2))});
      if(!w2&&awAsked(id,it,w.a||wn)&&!EDKEEP.has(String(hash(dk+'|b|'+('مين فاز بـ'+t+' '+T(it.s||it.y)+'؟').replace(/بـ(?=[\u0600-\u06FF])/g,'ب')+'|'))))return;n++;
      const nx=it.l.slice(w2?2:1,3).map(p=>awN(p)).filter(Boolean).map(nm);
      const a=it.two?(w2?(w2.a===w.a?nm(wn)+' (أخذ الاثنتين: '+w.b+' و'+w2.b+')':w.b+': '+nm(wn)+' · '+w2.b+': '+nm(awN(w2))):nm(wn)+' ('+w.b+')'):it.tie&&w2?nm(wn)+cN(w)+' و'+nm(awN(w2))+cN(w2)+' (بالتساوي)':nm(wn)+cN(w);
      B.add(dk,dn,'aw',{k:'b',c:'الجوائز',v:+it.y>=2000?1:2,y:String(it.y),q:'مين فاز بـ'+t+' '+T(it.s||it.y)+'؟',a,x:nx.length?'بعده: '+nx.join('، '):''})});
    if(done)continue;
    const cnt=new Map();won.forEach(w=>{const g=cnt.get(w.k)||{w:w.w,v:0};g.v++;cnt.set(w.k,g)});const multi=[...cnt.values()].filter(g=>g.v>=2).sort((a,b)=>b.v-a.v);if(multi.length>=3)B.add(dk,dn,'aw',{k:'l',c:'الجوائز',v:2,q:'اذكر اللي فازوا بـ'+t+' أكثر من مرة',L:multi.map(g=>nm(g.w)+' ×'+g.v)});
    const byDec={};won.forEach(w=>{const d=Math.floor(+w.y/10)*10;if(d)(byDec[d]=byDec[d]||[]).push(w)});Object.keys(byDec).forEach(d=>{if(byDec[d].length>=4)B.add(dk,dn,'aw',{k:'l',c:'الجوائز',v:2,y:String(d),q:'اذكر الفائزين بـ'+t+' بين '+d+' و'+(+d+9),L:byDec[d].map(w=>T(w.s||w.y)+': '+nm(w.w))})})}
  return n}
