import sys,pickle,re,collections
sys.path.insert(0,'/home/user/real/mj')
from cm import car
K={i:(n,S,d) for n,i,S,d in pickle.load(open('/home/user/real/paths.pkl','rb'))}
RS={r[1]:r for r in pickle.load(open('/home/user/real/mj/rest.pkl','rb'))}
L,F,nm=pickle.load(open('/home/user/real/sel.pkl','rb'))
A=pickle.load(open('/home/user/real/mj/names682.pkl','rb'))
RP={}
for l in open('/home/user/real/mj/rpick.txt',encoding='utf8'):
    if '=' in l:
        a,b=l.strip().split('=',1);RP[a]=b
FI={'197':'ستيفان إيفنبرغ','238223':'إيدرسون','240306':'برونو فرنانديز','20081':'جيلسون فرنانديز','247555':'إيديميلسون فرنانديز','37918':'ماتياس فرنانديز','113133':'جيرمان بيزيلا','229604':'خيرونيمو رولي','550550':'غونزالو راموس','623570':'إيليمان ندياي','357119':'إبراهيما كوناتي','37264':'ماريو كيمبس','49655':'ريكي لامبرت','29556':'روبرت يارني','75':'روبرت كوفاتش','172315':'لويس سواريز (الإسباني)','241641':'برناردو سيلفا','567576':'إليوت أندرسون','607854':'إيدرسون (لاعب أتالانتا)','4':'يوري دجوركاييف','2713':'جوهان ميكو','3175':'جيمي فلويد هاسلبانك','45184':'غريغور كريتشوفياك','14132':'بيبي (البرتغالي)','483348':'جيد سبنس','103679':'روبرتو دي ماتيو','326029':'دونيل مالين','17166':'جورجينيو (بطل العالم 94)'}
FN={'إيزيكييل لافيتزي':'إيزيكيل لافيتزي','أوليفييه جيرو':'أوليفيه جيرو','ديفيد لويس':'دافيد لويز','ماريو ماندجوكيتش':'ماريو ماندزوكيتش','ميلان باروس':'ميلان باروش','ييرزي دوديك':'جيرزي دوديك','يان زومر':'يان سومر','جورجي هاجي':'جورجي هاجي','رونالدو الظاهرة':'رونالدو (الظاهرة)','كارلوس مارتشينا':'كارلوس مارشينا','هانز يورغ بوت':'هانس يورغ بوت','أناتولي تيموشتشوك':'أناتولي تيموشوك','إيمانويل إيبويه':'إيمانويل إيبوي'}
def fx(s):
    s=FN.get(s,s)
    s=re.sub(r'فيرناند','فرناند',s).replace('روبيرت','روبرت').replace('فيرديناند','فرديناند')
    return s
BIG=set('ريال مدريد|برشلونة|بايرن|يوفنتوس|ميلان|إنتر|يونايتد|مانشستر يونايتد|ليفربول|تشيلسي|أرسنال|مان سيتي|مانشستر سيتي|سيتي|باريس|باريس سان جيرمان|دورتموند|أتلتيكو|أتلتيكو مدريد|روما|لاتسيو|نابولي|توتنهام|مارسيليا|ليون|موناكو|بورتو|بنفيكا|أياكس|فالنسيا|إشبيلية|ليفركوزن|بارما|فيورنتينا|نيوكاسل|ديبورتيفو|فياريال'.split('|'))
o=[];un=collections.Counter();seen=set()
for src,ids in (('a',[i for i in L]),('b',list(RP))):
    for i in ids:
        if i in seen: continue
        if src=='a':
            if i not in A or i in ('132988','232271'): continue
            n,S,d=K[i];name=A[i]
        else:
            if i in RS: n,S=RS[i][0],RS[i][2]
            elif i in K: n,S=K[i][0],K[i][1]
            else: print('?',i);continue
            name=RP[i]
        seen.add(i)
        name=FI.get(i,fx(name))
        P=[]
        for e in S:
            if e[0]=='Heerenveen': a='هيرينفين'
            else: a=car(e)
            if a is None: un[(e[0],e[1])]+=1;continue
            if a=='-': continue
            if i=='229604' and 'مالدونادو' in a: continue
            if P and P[-1][0]==a: continue
            P.append((a,e[2],1 if e[3] else 0))
        D=[]
        for c,y,l in P: 
            if c not in D: D.append(c)
        if len(D)<3: continue
        last=P[-1][1]
        lv=1 if last>=2013 else 2 if last>=2005 else 3
        big=len({c for c in D if c in BIG})
        fam=big*3+min(F.get(i,0),30)/5-(abs(len(P)-6)*.4)
        o.append((lv,-fam,i,name,P))
o.sort(key=lambda x:(x[0],x[1]))
D2=collections.Counter(x[3] for x in o)
print(len(o),collections.Counter(x[0] for x in o),'مكرر',[k for k,v in D2.items() if v>1],'ناقص',un)
with open('/home/user/maktabati/src/history/tools/mj/cars.txt','w',encoding='utf8') as f:
    for lv,_,i,name,P in o:
        f.write('%d|%s|%s|%s\n'%(lv,i,name,';'.join('%s,%d%s'%(c,y,'*' if l else '') for c,y,l in P)))
C=collections.Counter(c for x in o for c,_,_ in x[4]);print(len(C));print([c for c,v in C.items() if re.search('[A-Za-z]',c)])
