import sys,re,json;sys.path.insert(0,'/home/user/work/sup');sys.path.insert(0,'/home/user/work/pr')
from ht import tables
from ar import A
A.update({'Manchester United':'مانشستر يونايتد','Queens Park Rangers':'كوينز بارك رينجرز','Newcastle United':'نيوكاسل','Northampton Town':'نورثهامبتون','Brighton and Hove Albion':'برايتون','Aston Villa':'أستون فيلا','Swindon Town':'سويندون','Blackburn Rovers':'بلاكبيرن','English Professionals XI':'منتخب المحترفين الإنجليز','English Amateurs XI':'منتخب الهواة الإنجليز','West Bromwich Albion':'وست بروميتش','Tottenham Hotspur':'توتنهام','Burnley':'بيرنلي','Huddersfield Town':'هدرسفيلد','Liverpool':'ليفربول','Cardiff City':'كارديف','Corinthian':'كورنثيانز الإنجليزي','Everton':'إيفرتون','Arsenal':'أرسنال','Sheffield Wednesday':'شيفيلد وينزداي','Sunderland':'سندرلاند','Manchester City':'مانشستر سيتي','Preston North End':'بريستون نورث إند','Portsmouth':'بورتسموث','Wolverhampton Wanderers':'وولفرهامبتون','England World Cup XI':'منتخب إنجلترا لكأس العالم','FA Canadian Touring Team':'فريق الاتحاد الإنجليزي بجولة كندا','Chelsea':'تشيلسي','Bolton Wanderers':'بولتون','Nottingham Forest':'نوتنغهام فورست','FA Select XI':'منتخب مختار من الاتحاد الإنجليزي','Ipswich Town':'إيبسويتش','West Ham United':'وست هام','Leeds United':'ليدز','Leicester City':'ليستر','Derby County':'ديربي كاونتي','Southampton':'ساوثهامبتون','Coventry City':'كوفنتري','Wimbledon':'ويمبلدون','Blackpool':'بلاكبول',
'Real Sociedad':'ريال سوسيداد','Real Madrid':'ريال مدريد','Barcelona':'برشلونة','Athletic Bilbao':'أتلتيك بلباو','Atlético Madrid':'أتلتيكو مدريد','Zaragoza':'سرقسطة','Deportivo La Coruña':'ديبورتيفو لاكورونيا','Deportivo':'ديبورتيفو لاكورونيا','Mallorca':'مايوركا','Valencia':'فالنسيا','Espanyol':'إسبانيول','Real Betis':'ريال بيتيس','Sevilla':'إشبيلية',
'AC Milan':'ميلان','Inter Milan':'إنتر','Sampdoria':'سامبدوريا','Napoli':'نابولي','Juventus':'يوفنتوس','Roma':'روما','Parma':'بارما','Torino':'تورينو','Fiorentina':'فيورنتينا','Vicenza':'فيتشنزا','Lazio':'لاتسيو',
'Bayern Munich':'بايرن ميونخ','Hamburger SV':'هامبورغ','Werder Bremen':'فيردر بريمن','Eintracht Frankfurt':'آينتراخت فرانكفورت','Borussia Dortmund':'دورتموند','1. FC Kaiserslautern':'كايزرسلاوترن','VfB Stuttgart':'شتوتغارت','Hannover 96':'هانوفر','Bayer Leverkusen':'باير ليفركوزن','Borussia Mönchengladbach':'مونشنغلادباخ','VfL Wolfsburg':'فولفسبورغ','Schalke 04':'شالكه','Dresdner SC':'دريسدنر',
'Reims':'ريمس','Racing Paris':'راسينغ باريس','Lille':'ليل','Sedan':'سيدان','Nice':'نيس','Saint-Étienne':'سانت إيتيان','Toulouse':'تولوز','Nîmes':'نيم','Le Havre':'لوهافر','Monaco':'موناكو','Nantes':'نانت','Rennes':'رين','Lyon':'ليون','Bordeaux':'بوردو','Marseille':'مارسيليا','Bastia':'باستيا','Paris Saint-Germain':'باريس سان جيرمان','Lens':'لانس','Strasbourg':'ستراسبورغ','Lorient':'لوريان','Auxerre':'أوكسير','Sochaux':'سوشو','Guingamp':'غانغان'})
def ar(n):
    n=re.sub(r'\s*\(.*?\)','',n).strip()
    if n not in A: MISS.add(n)
    return A.get(n,n)
MISS=set()
VEN={'Washington':'بواشنطن','Tripoli':'بطرابلس الليبية','East Rutherford':'بنيوجيرسي الأمريكية','Beijing':'ببكين','Guadeloupe':'بغوادلوب','Montreal':'بمونتريال الكندية','Tunis':'بتونس','Wembley':'بويمبلي','Millennium':'بكارديف (ملعب الألفية)'}
def sc(s):
    s=s.replace('( a.e.t. )','(بعد التمديد)').replace('( a.e.t.)','(بعد التمديد)')
    s=re.sub(r'\(\s*(\d+)–(\d+)\s*p\s*\)',r'(\1–\2 بالترجيح)',s);return re.sub(r'\s+',' ',s).strip()
def winner(a,s,b):
    m=re.search(r'\((\d+)–(\d+) بالترجيح\)',s) or re.match(r'(\d+)–(\d+)',s)
    x,y=int(m.group(1)),int(m.group(2))
    return (a,b,s) if x>y else (b,a,re.sub(r'(\d+)–(\d+)',lambda q:q.group(2)+'–'+q.group(1),s))
def abroad(v):
    for k,t in VEN.items():
        if k in v:return t
    return ''
OUT={}
# GBCS
C={}
for r in tables('gbcs.json')[1][1:]:
    if not re.match(r'^\d{4}$',r[1]):continue
    y=int(r[1])
    if y>2010 or 'replay' in r[3]:continue
    s=sc(r[3]);w,ru=ar(r[2]),ar(r[4]);e=[]
    m=re.match(r'(\d+)–(\d+)$',s)
    if m and m.group(1)==m.group(2) and 1908<y<1993:
        e.append('خلصت تعادل وتقاسموا الدرع (كل فريق 6 شهور)')
        f=w+' '+s+' '+ru;w=w+' و'+ru;ru=''
    else: f=w+' '+s+' '+ru
    if y==1908:e.append('النهائي انعاد بعد 1–1، واليونايتد فاز بالإعادة 4–0');f='مانشستر يونايتد 1–1 ثم 4–0 بالإعادة كوينز بارك رينجرز'
    if 'XI' in r[2] or 'XI' in r[4]:e.append('بأوائل الدرع كانت أحيانًا بين منتخبات المحترفين والهواة بدل بطل الدوري وبطل الكأس')
    v=abroad(r[5]);h='ملعب: '+r[5]
    C[y+1]={'f':f,'w':w,'r':ru,'y':str(y),'e':[[t,2,0] for t in e]}
OUT['GBCS']=C
# SUC: legs then aggregate row
C={};T=tables('suc.json')[2][1:];legs={}
for r in T:
    if not re.match(r'^\d{4}$',r[0]):continue
    y=int(r[0])
    if y>2010:continue
    txt=r[1]
    if 'Awarded automatically' in txt:
        w=ar(re.search(r'to (.*?) after',txt).group(1));C[y+1]={'f':w+' أخذه تلقائي لأنه جمع الدوري والكأس','w':w,'y':str(y),'e':[['ما انلعب: '+w+' أخذ اللقب تلقائي لأنه جمع الدوري والكأس',2,0]]};continue
    if 'did not play' in txt:
        a,b=re.match(r'(.*?) and (.*?) did not play',txt).groups();C[y+1]={'f':'ما انلعبت','w':'ما في بطل','y':str(y),'e':[['السوبر ما انلعب بين '+ar(a)+' و'+ar(b),2,0]]};continue
    if 'on aggregate' in txt:
        w,agg=re.match(r'(.*?) won (\d+–\d+) on aggregate',txt).groups()
        L=legs.get(y,[]);a=re.sub(r'\s*\(.*','',L[0][1]).strip();b=re.sub(r'\s*\(.*','',L[0][3]).strip()
        ru=b if (a.startswith(w) or w.startswith(a)) else a
        C[y+1]={'f':ar(w)+' '+agg+' '+ar(ru)+' بمجموع المباراتين ('+' و'.join(sc(l[2]) for l in L)+')','w':ar(w),'r':ar(ru),'y':str(y),'e':[]}
        continue
    if re.match(r'\d+–\d+',r[2]):legs.setdefault(y,[]).append(r)
OUT['SUC']=C
# SCI
C={}
for r in tables('sci.json')[1][1:]:
    if not re.match(r'^\d{4}$',r[0]):continue
    y=int(r[0])
    if y>2010:continue
    s=sc(r[2]);w,ru,s2=winner(r[1],s,r[3]);e=[]
    v=abroad(r[4])
    if v:e.append('انلعبت برّا إيطاليا، '+v)
    if y==1988:e.append('أول نسخة، وانلعبت فعليًا بحزيران 1989')
    C[y+1]={'f':ar(w)+' '+s2+' '+ar(ru),'w':ar(w),'r':ar(ru),'y':str(y),'e':[[t,2,0] for t in e]}
OUT['SCI']=C
# DFL
C={}
for r in tables('dfl.json')[0][1:]+[x+['غير رسمية'] for x in tables('dfl.json')[4][1:]]:
    if not re.match(r'^\d{4}$',r[0]):continue
    y=int(r[0])
    if y>2009:continue
    s=sc(r[2]);w,ru,s2=winner(r[1],s,r[3]);e=[]
    if r[-1]=='غير رسمية' or len(r)>6 and y in (1941,1977,1983,2008,2009):e.append('نسخة غير رسمية (ما بيعترف فيها الاتحاد كسوبر رسمي)')
    if '( II )' in r[3] or '( II )' in r[1]:e.append('بطل الكأس كان من الدرجة الثانية')
    C[y+1]={'f':ar(w)+' '+s2+' '+ar(ru),'w':ar(w),'r':ar(ru),'y':str(y),'e':[[t,2,0] for t in e]}
OUT['DFL']=C
# FRS
C={}
for r in tables('frs.json')[0][1:]:
    if not re.match(r'^\d{4}$',r[0]):continue
    y=int(r[0])
    if y>2010:continue
    if 'not played' in r[1]:C[y+1]={'f':'ما انلعبت','w':'أوكسير (تلقائي)','y':str(y),'e':[['ما انلعبت لأن أوكسير جمع الدوري والكأس',2,0]]};continue
    e=[]
    if y==1971:C[y+1]={'f':'رين ومارسيليا 2–2 وتقاسموا اللقب','w':'رين ومارسيليا','y':str(y),'e':[['تقاسموا اللقب بعد التعادل',2,0]]};continue
    s=sc(r[2]);w,ru=ar(r[1]),ar(r[3])
    v=abroad(r[4])
    if v:e.append('انلعبت برّا فرنسا القارية، '+v)
    if y==1949:e.append('نسخة غير رسمية قبل ما تبلش البطولة رسميًا')
    if 1955<=y<=1986:e.append('كانت اسمها تشالنج الأبطال')
    C[y+1]={'f':w+' '+s+' '+ru,'w':w,'r':ru,'y':str(y),'e':[[t,2,0] for t in e]}
OUT['FRS']=C
print('MISS',MISS,{k:len(v) for k,v in OUT.items()})
SRC={'GBCS':['ويكيبيديا — مباريات الدرع الخيرية','https://en.wikipedia.org/wiki/List_of_FA_Community_Shield_matches'],'SUC':['ويكيبيديا — السوبر الإسباني','https://en.wikipedia.org/wiki/Supercopa_de_Espa%C3%B1a'],'SCI':['ويكيبيديا — السوبر الإيطالي','https://en.wikipedia.org/wiki/Supercoppa_Italiana'],'DFL':['ويكيبيديا — السوبر الألماني','https://en.wikipedia.org/wiki/DFL-Supercup'],'FRS':['ويكيبيديا — كأس الأبطال الفرنسي','https://en.wikipedia.org/wiki/Troph%C3%A9e_des_Champions']}
js=['// ===== السوبر المحلي بالدوريات الخمس قبل 2011 =====','// النتايج من صفحات ويكيبيديا للبطولات. المفتاح = سنة نهاية الموسم، والتسمية = سنة المباراة.','(function(){','const S='+json.dumps(SRC,ensure_ascii=False)+',O='+json.dumps(OUT,ensure_ascii=False,separators=(',',':'))+';',
"for(const K in O){const E=EDST[K];if(!E)continue;const ED=lightEd(O[K],[S[K]],E.short);for(const y in ED){ED[y].src=[S[K]];ED[y].vf=S[K][0]}for(const y in ED)if(!E.ed[y])E.ed[y]=ED[y]}",'})();']
open('/home/user/maktabati/src/history/l_sup_old.js','w').write('\n'.join(js)+'\n')
