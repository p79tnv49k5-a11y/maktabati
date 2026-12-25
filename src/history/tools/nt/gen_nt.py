import re,glob,unicodedata
def nz(s):
    s=s.lower()
    for a,b in (('ø','o'),('æ','ae'),('ß','ss'),('ł','l'),('đ','d'),('ı','i'),('œ','oe'),('ð','d'),('þ','th')): s=s.replace(a,b)
    s=unicodedata.normalize('NFD',s); s=''.join(c for c in s if not unicodedata.combining(c))
    return re.sub(r"[^a-z]",'',s)
def load(fs):
    D={}
    for f in fs:
        for x in re.split(r'[|\n]',open(f,encoding='utf8').read()):
            x=x.strip()
            if ' ' not in x: continue
            k,v=x.split(' ',1); k=k.lower().replace("'",''); D[k]=v.strip()
    return D
first=load(['first.txt']);last=load(sorted(glob.glob('last*.txt'),key=lambda f:int(re.findall(r'\d+',f)[0])));ar=load(['arab.txt'])
# الأسماء الأولى بتغلب العائلات إذا نفس المفتاح ونفس القيمة
for k in list(last):
    if k in first and first[k]==last[k]: del last[k]
conf=[(k,first[k],last[k]) for k in last if k in first]+[(k,(first.get(k) or last.get(k)),ar[k]) for k in ar if (k in first or k in last) and (first.get(k) or last.get(k))!=ar[k]]
print('conflicts',conf)
def lines(D):
    G={}
    for k in sorted(D): G.setdefault(k[0],[]).append(k+' '+D[k])
    return ',\n'.join("'"+'|'.join(v).replace("'","\\'")+"'" for _,v in sorted(G.items()))
full=[x.split('=') for x in re.split(r'[|\n]',open('full.txt',encoding='utf8').read()) if '=' in x]
import json
F={k.strip():v.strip() for k,v in full}
ct=load(['ctok1.txt','ctok2.txt','ctok3.txt'])
CFU={}
for f in ('cfull.txt','cfull2.txt','cforce.txt','cmain1.txt','cmain2.txt','cmain3.txt','cmain4.txt'): # cforce وcmain بيغلبوا القائمة الأصلية (__CLUBAR0)، فقيمتهم بتبلّش بـ«!»
  for x in re.split(r'[|\n]',open(f,encoding='utf8').read()):
    if '=' in x: k,v=x.split('=',1); CFU[k.strip()]=('!' if f[1] in 'fm' and f[:5]!='cfull' else '')+v.strip()
for x in re.split(r'[|\n]',open('cmain5.txt',encoding='utf8').read()+'\n'+open('carname.txt',encoding='utf8').read()): # بالضبط هالاسم بس (بدون المختصر بعد ما ينشال FC وأخواتها)
  if '=' in x: k,v=x.split('=',1); CFU[k.strip()]='!~'+v.strip()
def clines(f): return ',\n'.join(json.dumps(x.strip(),ensure_ascii=False) for x in open(f,encoding='utf8') if x.strip())
TR=json.load(open('trunc.json',encoding='utf8'))
def trlines():
    G=[k+'='+v for k,v in TR.items() if '|' not in k+v and '=' not in k+v]
    o=[];cur=''
    for g in G:
        if len(cur)+len(g)>400: o.append(cur);cur=''
        cur+=('|' if cur else '')+g
    if cur:o.append(cur)
    return ',\n'.join(json.dumps(x,ensure_ascii=False) for x in o)
clubjs=open('club.js',encoding='utf8').read().rstrip()
eng=open('engine.js',encoding='utf8').read().split('\n',1)[1].rsplit('module.exports',1)[0].rstrip()
out='''/* ===== 🔤 الأسماء زي ما بنلفظها (24/12/2026) =====
   كانت 4500 من أشهر 6000 اسم تتحوّل حرف بحرف (روناي، بانوكسي، شيارير). هون: قاموس أجزاء الأسماء + قواعد لفظ حسب لغة الاسم.
   __TMTK(جزء) = القاموس · __TMWORD(كلمة) = قواعد اللفظ للي مش بالقاموس · __TMNAME(اسم كامل) = إذا كل أجزاؤه معروفة (والكوري: العيلة أول).
   ترتيب الغلبة بـ__TMARFX: اسم كامل بـ__TMARFIX (وفيه تصليحات المستخدم) ← القاموس ← الباقي زي ما كان.
   تصليح اسم: عيلة أو اسم أول غلط = عدّله هون بسطره؛ شخص معيّن بس = ضيفه بـFULL. الملف لازم يجي بعد arfix.js. */
(function(){
const FIRST=['''+'\n'+lines(first)+'''
];
const LAST=['''+'\n'+lines(last)+'''
];
// أجزاء الأسماء العربية (بدون «الـ»؛ «Al-X» و«El X» بيتركّبوا لحالهم)
const ARAB=['''+'\n'+lines(ar)+'''
];
const FULL='''+json.dumps(F,ensure_ascii=False).replace('", "','",\n"')+''';
// أجزاء أسماء الأندية والمدن، وأندية محددة بالاسم الكامل
const CTOK=['''+'\n'+lines(ct)+'''
];
const CARAB='''+json.dumps(open('carab.txt',encoding='utf8').read().strip().replace('\n','|'),ensure_ascii=False)+''';
const CFULL='''+json.dumps(CFU,ensure_ascii=False).replace('", "','",\n"')+''';
const CVAR=['''+'\n'+clines('cvar.txt')+'''
];
const TRCITY='''+json.dumps('|'.join(x.strip() for x in open('trcity.txt',encoding='utf8') if x.strip()),ensure_ascii=False)+''';
// أسماء بيقصها ترانسفيرماركت بصفحة المباراة (Schweinste.) ← الاسم الكامل
const TRUNC=['''+'\n'+trlines()+'''
];
const T=new Map(),A=new Set();
'''+eng+'''
[LAST,FIRST,ARAB].forEach((G,g)=>G.forEach(s=>s.split('|').forEach(x=>{const i=x.indexOf(' ');if(i<1)return;const k=x.slice(0,i),v=x.slice(i+1),z=nz(k);T.set(k,v);if(z===k||!T.has(z))T.set(z,v);if(g===2||/^ال[^ ]+$/.test(v))A.add(z)})));
window.__TMARFIX=Object.assign(window.__TMARFIX||{},FULL);
const has=x=>/[\\u0600-\\u06ff]/.test(String(x||''));
const base=p=>{const raw=String(p||'').toLowerCase().replace(/['’`´.,]/g,'');return T.get(raw)||(raw.length>1?T.get(nz(raw)):'')||''};
window.__TMTK=function(p){p=String(p||'');if(p.length<2||has(p))return '';const r=base(p);if(r)return r;const m=/^([ae]l)[-\\s](.{2,})$/i.exec(p);if(m){const b=base(m[2]);if(b&&(/^al/i.test(m[1])||A.has(nz(m[2]))))return 'ال'+b.replace(/^ال/,'')}
if(p.indexOf('-')>0){const q=p.split('-');const w=q.map(x=>base(x));if(w.every(Boolean))return w.join(' ');if(q.length===2){const kw=q.map(x=>KG[x.toLowerCase()]);if(kw.every(Boolean))return kw.join(' ')}}return ''};
window.__TMTKA=b=>A.has(nz(b));
'''+clubjs+'''
const TR=new Map();TRUNC.forEach(s=>s.split('|').forEach(x=>{const i=x.indexOf('=');if(i>0)TR.set(x.slice(0,i),x.slice(i+1))}));
window.__TMWORD=word2;
const PART={van:'فان',von:'فون',de:'دي',da:'دا',do:'دو',dos:'دوس',das:'داس',di:'دي',del:'ديل',della:'ديلا',la:'لا',le:'لو',el:'إل',bin:'بن',ibn:'بن',ben:'بن',ter:'تير',ten:'تن',den:'دن',der:'دير',st:'سانت',jr:'جونيور',mc:'ماك',mac:'ماك',abu:'أبو',bu:'بو',bou:'بو',zu:'تسو'};
// أسماء كورية: Heung-min Son ← سون هيونغ مين
const KS={kim:'كيم',lee:'لي',park:'بارك',son:'سون',hwang:'هوانغ',cho:'تشو',jo:'جو',jung:'جونغ',jeong:'جيونغ',hong:'هونغ',ahn:'آن',an:'آن',seol:'سول',ki:'كي',koo:'كو',ku:'كو',yoon:'يون',yun:'يون',choi:'تشوي',cha:'تشا',song:'سونغ',kang:'كانغ',ko:'كو',go:'غو',lim:'ليم',im:'إيم',kwon:'كوون',gwon:'غوون',oh:'أوه',seo:'سيو',suh:'سيو',shin:'شين',han:'هان',bae:'باي',baek:'بايك',paik:'بايك',nam:'نام',moon:'مون',mun:'مون',na:'نا',ju:'جو',joo:'جو',jang:'جانغ',chang:'تشانغ',yang:'يانغ',um:'أوم',eom:'أوم',yeom:'يوم',kwak:'كواك',ryu:'ريو',ri:'ري',ro:'رو',pak:'باك',ha:'ها',hwangbo:'هوانغبو',yoo:'يو',yu:'يو',no:'نو',noh:'نو',sung:'سونغ',min:'مين',ma:'ما',do:'دو',kee:'كي',jin:'جين',woo:'وو',won:'وون',cheon:'تشون',chung:'تشونغ',ji:'جي',sim:'سيم',tae:'تاي',pyo:'بيو',jong:'جونغ',sin:'سين',hyon:'هيون',so:'سو',mok:'موك',bang:'بانغ',heo:'هيو',uhm:'أوم'};
const KG={chu:'تشو',chung:'تشونغ',ja:'جا',soon:'سون',gook:'غوك',yueng:'يونغ',cheul:'تشول',heui:'هي',byeong:'بيونغ',pil:'بيل',heum:'هوم',heum2:'',heung:'هيونغ',min:'مين',kang:'كانغ',in:'إن',jae:'جاي',ji:'جي',sung:'سونغ',hee:'هي',chan:'تشان',woo:'وو',young:'يونغ',ui:'أوي',jo:'جو',gue:'غيو',hyun:'هيون',hyeon:'هيون',beom:'بوم',bum:'بوم',kun:'كون',keun:'كون',geun:'غيون',seok:'سوك',cheol:'تشول',chul:'تشول',soo:'سو',su:'سو',jun:'جون',joon:'جون',jin:'جين',tae:'تاي',uk:'أوك',won:'وون',hwan:'هوان',myung:'ميونغ',bo:'بو',sang:'سانغ',yong:'يونغ',pyo:'بيو',nam:'نام',il:'إيل',ho:'هو',seung:'سيونغ',gyu:'غيو',kyu:'كيو',dong:'دونغ',gyeong:'غيونغ',kyung:'كيونغ',kyum:'كيوم',moon:'مون',mun:'مون',han:'هان',yeong:'يونغ',yeon:'يون',gwon:'غوون',hyeok:'هيوك',hyuk:'هيوك',gun:'غون',geon:'غون',cheon:'تشون',chun:'تشون',sun:'سون',seon:'سون',hong:'هونغ',chang:'تشانغ',hoon:'هون',hun:'هون',ki:'كي',gi:'غي',hyung:'هيونغ',mi:'مي',sik:'سيك',shik:'شيك',bin:'بين',eun:'أون',yun:'يون',yeol:'يول',yul:'يول',bong:'بونغ',jong:'جونغ',jung:'جونغ',jeong:'جيونغ',hyo:'هيو',ju:'جو',joo:'جو',do:'دو',ik:'إيك',lae:'لاي',rae:'راي',jik:'جيك',rok:'روك',sub:'سوب',seop:'سوب',seob:'سوب',seb:'سوب',yo:'يو',kwang:'كوانغ',byung:'بيونغ',doo:'دو',du:'دو',ri:'ري',song:'سونغ',tak:'تاك',a:'آ',e:'إي',yi:'يي',hak:'هاك',sin:'سين',shin:'شين',se:'سي',si:'سي',ryong:'ريونغ',ryul:'ريول',eul:'أول',joong:'جونغ',hwa:'هوا',hyeop:'هيوب',jeon:'جيون',mo:'مو',sol:'سول',san:'سان',bae:'باي',dae:'داي',deok:'دوك',duk:'دوك',myeong:'ميونغ',nyong:'نيونغ',guk:'غوك',kook:'كوك',kuk:'كوك',suk:'سوك',sok:'سوك',chol:'تشول',hyok:'هيوك',gwang:'غوانغ',ung:'أونغ',un:'أون',ok:'أوك',yol:'يول',nam2:''};
const kor=n=>{const m=/^([A-Za-z]+)-([A-Za-z]+)\\s+([A-Za-z]+)$/.exec(n);if(!m)return '';const s=KS[m[3].toLowerCase()],a=KG[m[1].toLowerCase()],b=KG[m[2].toLowerCase()];return s&&a&&b?s+' '+a+' '+b:''};
const SKIP1=new Set(['jordan','israel','chad','valencia','nacional','santos','america','mali','angola','everton','king']);
window.__TMNAME=function(n){n=String(n||'').trim();if(!n||has(n)||n.length>60||!/[A-Za-z]/.test(n)||/^[A-Z]{2,4}$/.test(n))return '';const k=kor(n);if(k)return k;n=n.replace(/\\b[ÉE]l[- ]?Hadj[iy]?\\b/g,'Elhadji');
const w=n.replace(/\\b([ae]l)\\s+(?=[A-Za-z]{3,})/gi,(m,a,o,s)=>{const nx=s.slice(o+m.length).split(/\\s+/)[0];return A.has(nz(nx))||T.has(a.toLowerCase()+nz(nx))?a+'-':m}).split(/\\s+/);
if(w.length===1){const z=nz(w[0]);if(SKIP1.has(z)||/\\.$/.test(n))return '';const r=window.__TMTK(w[0]);if(!r)return '';try{if(window.__CLUBAR&&window.__CLUBAR(n))return ''}catch(e){}return r}
let real=0;const o=[];for(let i=0;i<w.length;i++){const p=w[i],lo=p.toLowerCase();if(/^abd([ae]l|ul|er)?$/.test(lo))return '';if(i&&/^(jr\\.?|ii|iii)$/i.test(p)){o.push('جونيور');continue}const r=window.__TMTK(p);if(r){real++;o.push(r);continue}if(PART[lo]&&i<w.length-1){o.push(PART[lo]);continue}return ''}
return real?o.join(' '):''};
// __TMARFX: اسم كامل محفوظ ← نفس الاسم بدون تشكيل ← القاموس ← اسم أول معروف + الباقي. وذاكرة سريعة (كانت تعدّ كل المفاتيح بكل نداء)
const nf=x=>String(x||'').normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').replace(/ø/g,'o').replace(/æ/g,'ae').replace(/ß/g,'ss').replace(/ł/g,'l').replace(/đ/g,'d').toLowerCase().replace(/[^a-z\\s]/g,' ').replace(/\\s+/g,' ').trim();
let C=new Map(),N=null,F0=null,CN=-1,ct=0;
const STAD={test:n=>/\\b(Stadium|Stadion|Stadio|Estadio|Estádio|Stadyumu|Arena|Ground|Road|Lane|Stadı|Parc)\\b/.test(n)||(/^Stade\\s/.test(n)&&!/^Stade (?:de Reims|Malherbe|Saint-Germain|\\S+(?:ois|ais|yen|ien|vin|eois)\\b)/i.test(n))};
// __CLUBAR الأصلي بيعرف الأندية المشهورة؛ هون بنكمّل الباقي (و__CLUBAR0 للمقارنة بين الأندية بدون تغيير)
const C0=window.__CLUBAR0||window.__CLUBAR||null;let UM={},UMt=0;
const usr=n=>{const t=Date.now();if(t-UMt>4000){UMt=t;try{UM=JSON.parse(localStorage.getItem('tmArUser')||'{}')||{}}catch(e){UM={}}}return !!UM[n]};
if(C0&&!window.__CLUBAR0){window.__CLUBAR0=C0;['racing club','racing','real santander'].forEach(k=>FORCE.add(k));
const w=function(n,ct){n=String(n||'').replace(/\\s+/g,' ').trim();if(!n||has(n))return C0(n,ct);if(!ct&&FORCE.has(ckey(n))&&!usr(n))return CF.get(ckey(n));const r=C0(n,ct);if(r)return r;if(usr(n)||STAD.test(n))return r;return window.__TMCLB(n)||r};
w.key=C0.key;w.has=C0.has;window.__CLUBAR=w}
window.__TMARFX=function(n){n=String(n||'').trim();if(!n)return '';
// علامات لزقت بالاسم من تشكيلات قديمة: «★باتيستوتا»، «مارادوناC» (كابتن)، «Andrew Robertsonأندرو روبرتسون»
if(/[★☆]|C$|[A-Za-z][\u0621-\u064a]/.test(n)){if(has(n)){const q=n.replace(/[★☆]/g,'').replace(/([\u0621-\u064a])C$/,'$1').replace(/^[^\u0621-\u064a]*[A-Za-z](?=[\u0621-\u064a]{3})/,'').trim();if(q!==n&&q&&!/[A-Za-z]/.test(q))return q}else{const q=n.replace(/[★☆]/g,'').replace(/([a-z\u00e0-\u017e])C$/,'$1').trim();if(q!==n&&q)return window.__TMARFX(q)||(window.__TMARN&&window.__TMARN(q))||(window.__TMAUTOAR&&window.__TMAUTOAR(q))||''}}
const F=window.__TMARFIX||{};if(Object.prototype.hasOwnProperty.call(F,n)&&F[n])return F[n];const U=window.__TMUCF;if(U&&U[n])return U[n];
// أسماء مكتوبة على طريقة ويكيبيديا (أرشيف الجوائز): «Chelsea F.C.» و«Egypt national football team»
if(/\\.(\\s|$)| national |&amp;/.test(n)){const q=n.replace(/&amp;/g,'&').replace(/\\s+(men's |women's )?national (association )?(football|soccer) team$/i,'').replace(/(^|\\s)((?:[A-Z]\\.){2,4})(?=\\s|$)/g,(m,p,g)=>/^(A\\.F\\.C\\.|F\\.C\\.|S\\.C\\.|C\\.F\\.|S\\.K\\.|J\\.K\\.|F\\.K\\.|S\\.L\\.|C\\.D\\.|U\\.D\\.|A\\.C\\.|A\\.S\\.|B\\.K\\.|S\\.S\\.|K\\.V\\.|K\\.S\\.|R\\.C\\.)$/.test(g)?p+g.replace(/\\./g,''):m).trim();if(q&&q!==n)return window.__TMARFX(q)||(window.__TMAR&&window.__TMAR(q))||(window.__TMARN&&window.__TMARN(q))||''}
const now=Date.now();if(!N||F0!==F||now-ct>400){ct=now;const ks=Object.keys(F);if(ks.length!==CN||F0!==F){CN=ks.length;F0=F;C=new Map();N=new Map();ks.forEach(k=>{const z=nf(k);if(z&&!N.has(z))N.set(z,F[k])})}}
let r=C.get(n);if(r!==undefined)return r;C.set(n,'');r='';try{r=N.get(nf(n))||'';
if(!r&&TR.has(n)){const x=TR.get(n);r=window.__TMARFX(x)||(window.__TMARN&&window.__TMARN(x))||(window.__TMAUTOAR&&window.__TMAUTOAR(x))||''}
if(!r&&/^[A-Z]{3,5}$/.test(n)&&C0&&!(window.__TMARTEAM&&window.__TMARTEAM(n)))r=C0(n)||'';
if(!r&&!STAD.test(n)&&!(C0&&C0(n)))r=window.__TMCLB(n);
if(!r&&!(C0&&C0(n)&&/\\s/.test(n)))r=window.__TMNAME(n)||'';
if(!r&&!has(n)&&!(C0&&C0(n))&&!STAD.test(n)){const w=n.split(/\\s+/);if(w.length>1&&!/\\.$/.test(w[0])&&window.__TMARN){const a=base(w[0]);if(a){const q=w.slice(1).join(' ');let b='';if(C0&&C0(q))b=q.split(/\\s+/).map(x=>base(x)||PART[x.toLowerCase()]||word2(x)).join(' ');else b=window.__TMARN(q);if(b&&has(b)){/* «De Bruyne» محفوظة عنده «كيفن دي بروين»: الاسم الأول ما بيتكرر، وإذا المحفوظ اسم شخص كامل ثاني (أو نادي) بناخد الكنية لحالها */const B=b.split(/\\s+/),nq=q.split(/[\\s\\-]+/).length;if(B[0]===a&&B.length>1)r=b;else if(B.length>nq&&!/^(بن|أبو|ابن|عبد|آل|عزت|ال)$/.test(B[0])){const z=q.split(/\\s+/).map(x=>base(x)||PART[x.toLowerCase()]||word2(x)).join(' ');r=a+' '+(has(z)?z:b)}else r=a+' '+b}}}}}catch(e){}C.set(n,r);return r};
})();
'''
open('/home/user/maktabati/src/history/nametok.js','w',encoding='utf8').write(out)
print(len(out),len(first),len(last),len(ar),len(F))
