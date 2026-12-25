/* ===== أسماء الأندية (بدون FC وأخواتها، ومدنها زي ما بنلفظها) ===== */
const CM=new Map(),CF=new Map();CTOK.forEach(s=>s.split('|').forEach(x=>{const i=x.indexOf(' ');if(i>0)CM.set(x.slice(0,i),x.slice(i+1))}));
const CDROP=new Set('gd ball associacao mke tki gks fc afc cf sc ac as us sv cd ca ud sd rc cs ue ce ad vfl vfr vfb tsv spvgg spvg ssv fsv sg tus tsg fk nk sk ks hnk gnk ofk kv ksk krc rsc rwd rwdm bv svv if ik bk ff ifk il fbc bc ssc ss asd acd ssd tc sco osc losc ogc hsc uc jk asm asc es eds esa csd cfr cn sad plc the rufc efc usl gsi so fr up ub cso fcm asf sr gfa vf aep fs mfk reunis riunite elite idrettslag cdc cp calcio club clube cercle football foot fussball fußball futbol fotbal futebol fotball fotboll esporte association associazione sportive sportif sportiva asociacion unione polisportiva sports omni sportclub boldklub balompie tj asv kfc kaa vv sbv cfc sfc ec se cr ec af'.split(' '));
const CSM={de:'دي',do:'دو',da:'دا',dos:'دوس',das:'داس',del:'ديل',della:'ديلا',di:'دي',du:'دو',des:'دي',la:'لا',le:'لو',les:'ليه',los:'لوس',las:'لاس',el:'إل',il:'إل',san:'سان',sao:'ساو',saint:'سان',sainte:'سانت',st:'سانت',ste:'سانت',santa:'سانتا',santo:'سانتو',sur:'سور',en:'أون',et:'إي',y:'إي',e:'إي',and:'آند',of:'أوف',am:'أم',im:'إم',an:'آن',der:'دير',van:'فان',sant:'سانت',o:'أو',aux:'أو',al:'أل',in:'إن',upon:'أبون',on:'أون'};
const CAR=new Map();CARAB.split('|').forEach(x=>{const i=x.indexOf(' ');if(i>0)CAR.set(x.slice(0,i).replace(/'/g,''),x.slice(i+1))});
const CMARK=/(^|[\s(])(FC|AFC|CF|SC|AC|AS|US|SV|CD|UD|SD|CA|RC|CS|UE|CE|AD|VfL|VfR|VfB|TSV|SpVgg|SSV|FSV|SG|TuS|TSG|FK|NK|SK|KS|HNK|GNK|KV|KSK|KRC|IF|BK|IK|FF|IFK|BC|FBC|SSC|SS|TC|SCO|OGC|HSC|ASM|ASC|ES|CSD|CP|EC|SE|CR|CSKA|RB|GD|UC|SO|RUFC|AEK|PFC|OFK|HJK|MTK|GKS|LKS|F\.C\.|Utd\.?|United|City|Town|Rovers|Wanderers|County|Athletic|Athletico|Albion|Rangers|Hotspur|Harriers|Stade|Olympique|Olympic|Racing|Atl[eé]tico|Athl[eé]ti(?:c|que|co)|Deportivo|Deportes|Sporting|Dinamo|Dynamo|Spartak|Lokomotiv|Lokomotive|Torpedo|Metalist|Club|Clube|Calcio|Football|Foot|Futebol|Futbol|Balompi[eé]|Boldklub|Palloseura|Kickers|Eintracht|Borussia|Arminia|Rot-Wei[ßs]+|Schwarz-Wei[ßs]+|Blau-Wei[ßs]+|Hapoel|Maccabi|Beitar|Universidad|Universitatea|Universitario|University|Uni[óo]n|Association|Associazione|Sportive|sportive|sportif|Sports|Entente|Jeunesse|Avenir|Étoile|Aviron|Fotball|Fotboll|Polideportivo|Polisportiva|Voltigeurs|Amicale)(?=$|[\s.)])/;
const ckey=n=>String(n||'').replace(/\([^)]*\)/g,' ').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ø/g,'o').replace(/ß/g,'ss').replace(/ł/g,'l').replace(/ı/g,'i').replace(/đ/g,'d').replace(/['’`´]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const ckey2=k=>k.split(' ').filter(w=>!CDROP.has(w)&&!/^\d+$/.test(w)).join(' ');
const FORCE=new Set(),EXACT=new Set();for(const k in CFULL){const a=ckey(k);if(CFULL[k][0]==='!'){CFULL[k]=CFULL[k].slice(1);FORCE.add(a)}if(CFULL[k][0]==='~'){CFULL[k]=CFULL[k].slice(1);EXACT.add(k)}CF.set(a,CFULL[k])}
// أسماء ثانية لنفس النادي بترانسفيرماركت (العربي=اسم;اسم): كانت تطلع حرفي، وصارت نفس اسم النادي
CVAR.forEach(s=>s.split('|').forEach(x=>{const i=x.indexOf('=');if(i>0)x.slice(i+1).split(';').forEach(n=>{const a=ckey(n);if(a&&!CF.has(a)){CF.set(a,x.slice(0,i));FORCE.add(a)}})}));
for(const k in CFULL){if(EXACT.has(k))continue;const b=ckey2(ckey(k));if(b&&!CF.has(b))CF.set(b,CFULL[k])}
// تركيا: Balikesirspor / X Belediyespor / Yeni X Spor / X Idmanyurdu ← المدينة زي ما بنلفظها + «سبور»
const TRM=new Map();TRCITY.split('|').forEach(x=>{const i=x.indexOf(' ');if(i>0)TRM.set(x.slice(0,i),x.slice(i+1))});
const TRRE=/(^|\s)\S{3,}spor(?=\s|$)|(^|\s)(Belediyesi?|Belediyespor|Spor|[Iİ]dman\s?[Yy]urdu)(?=\s|$)/,TRDROP=new Set('belediye belediyesi buyuksehir genclik kulubu ve sk fk jk fsk gsk gk hsk as a s kulub futbol mke tki gli ozel il idare idaresi grup koy hizmetleri yse proje dc kardemir tic gmg fc'.split(' '));
const trClub=q=>{let sp=0;const o=[];for(const w of q.split(/[\s\-–.]+/)){const z=ckey(w).replace(/ /g,'');if(!z||/^\d+$/.test(z)||TRDROP.has(z))continue;if(z==='spor'||z==='belediyespor'){sp=1;continue}let st=z,raw=w;if(!TRM.has(z)&&/^.{2,}spor$/.test(z)){sp=1;st=z.slice(0,-4);raw=w.slice(0,w.length-4)}o.push(TRM.get(st)||word2(raw,'tr'))}return o.length?o.join(' ')+(sp?' سبور':''):''};
const COUNTRY={UAE:'الإماراتي',Kuwait:'الكويتي',Saudi:'السعودي',Qatar:'القطري',Jordan:'الأردني',Iraq:'العراقي',Bahrain:'البحريني',Oman:'العماني',Egypt:'المصري',Libya:'الليبي',Sudan:'السوداني',Syria:'السوري',Lebanon:'اللبناني',Yemen:'اليمني'};
window.__TMCLB=function(n){n=String(n||'').trim();if(!n||has(n)||n.length>70||!/[A-Za-z]/.test(n))return '';
if(/^(United States|United Arab Emirates|United Kingdom|Soviet Union|Kuwait|Great Britain)$/i.test(n)||(window.__TMARTEAM&&window.__TMARTEAM(n)))return '';
const ct=(/\((UAE|Kuwait|Saudi|Qatar|Jordan|Iraq|Bahrain|Oman|Egypt|Libya|Sudan|Syria|Lebanon|Yemen)/.exec(n)||[])[1];
let sfx='',m;let q=n.replace(/\([^)]*\)/g,' ').replace(/^\d+\s*\.\s*/,'').replace(/\s+/g,' ').trim();
if((m=/^(.+?)\s+(?:B|II|2)$/.exec(q))){q=m[1];sfx=' الرديف'}else if((m=/^(.+?)\s+U-?(\d\d)$/.exec(q))){q=m[1];sfx=' تحت '+m[2]}
const k=ckey(q),k2=ckey2(k);let r=(ct?'':CF.get(k)||(k!==k2||CMARK.test(n)?CF.get(k2):''))||'';
if(!r&&!ct&&TRRE.test(q))r=trClub(q);
if(!r){const mark=CMARK.test(q);const W=q.replace(/([a-z])\.([A-Z])/g,'$1 $2').replace(/\bAl[-\s](?=[A-Z])/g,'Al_').replace(/\bEl[-\s](?=[A-Z][a-z])/g,'El_').split(/[\s\-–\/]+/).filter(Boolean);
 if(!mark&&!W.every(w=>{const al=/^(Al|El)_(.+)$/.exec(w);if(al&&CAR.has(ckey(al[2])))return true;const z=ckey(w);return !z||CM.has(z)||CSM[z]||CDROP.has(z)||/^\d+$/.test(z)}))return '';
 const alc=w=>{const al=/^(Al|El)_(.+)$/.exec(w);return !!al&&CAR.has(ckey(al[2]))};
 if(!mark&&!W.some(alc)&&(!W.some(w=>CM.has(ckey(w)))||W.length===1&&base(W[0])))return '';
 const o=[];for(const w0 of W){if(/^[&+]$/.test(w0)){o.push('آند');continue}const a=/^(Al|El)_(.+)$/.exec(w0);if(a){const z=ckey(a[2]);const b=CAR.get(z)||base(a[2]);o.push(CM.get(z)||(b&&(a[1]==='Al'||(CAR.has(z)||A.has(nz(a[2]))))?'ال'+b.replace(/^ال/,''):(a[1]==='Al'?'ال'+word2(a[2]):'إل '+(b||word2(a[2])))));continue}
  const z=ckey(w0).replace(/ /g,'');if(!z||/^\d+$/.test(z)||CDROP.has(z))continue;const dm=/^[dDlL]['’](.+)$/.exec(w0);if(dm){const y=ckey(dm[1]);o.push(CM.get(y)||base(dm[1])||word2(dm[1]));continue}
  if(CM.has(z)){o.push(CM.get(z));continue}if(CSM[z]){o.push(CSM[z]);continue}const en=/^(.{3,})ense$/i.exec(w0);o.push(base(w0)||(en?word2(en[1]+'ensi'):word2(w0)))}
 // كلمة ربط بآخر الاسم أو أوله بعد الحذف (Football Club de Grenoble)
 while(o.length>1&&/^(دي|دو|دا|إي|ديل|أون)$/.test(o[0]))o.shift();while(o.length>1&&/^(دي|دو|دا|إي|ديل|أون|لا|لو)$/.test(o[o.length-1]))o.pop();
 r=o.filter(Boolean).join(' ').trim();if(r&&ct)r+=' '+COUNTRY[ct]}
return r?r+sfx:''};
