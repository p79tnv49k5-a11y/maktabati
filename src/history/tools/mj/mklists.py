import sys,pickle,re,json,os,collections,subprocess
sys.path.insert(0,'/home/user/real')
from lib import *
out,N,A,ids=pickle.load(open('/tmp/fin.pkl','rb'))
sc,ht=pickle.load(open('/tmp/scht.pkl','rb'))
FX={'Daniel Carvajal':'داني كارفاخال','Juanfran Torres':'خوانفران','Nacho Fernández':'ناتشو','Cédric Soares':'سيدريك سواريش','John Arne Riise':'يون آرنه ريسه','Marcelo':'مارسيلو','Unai Simón':'أوناي سيمون','Robin Le Normand':'لو نورماند','Nico Williams':'نيكو ويليامز','Federico Valverde':'فالفيردي','Vinicius Junior':'فينيسيوس','Éder Militão':'ميليتاو','Hugo Lloris':'هوغو لوريس','Presnel Kimpembe':'كيمبيمبي','Ji-sung Park':'بارك جي سونغ','Marc-André ter Stegen':'تير شتيغن','ter Stegen':'تير شتيغن','Alisson':'أليسون','Trent Alexander-Arnold':'أرنولد','Augusto Fernández':'أوغوستو فرنانديز','Lucas Hernández':'لوكاس هيرنانديز','Benedikt Höwedes':'هوفيديس','Miguel':'ميغيل','Emerson':'إيمرسون بالميري','Jorginho':'جورجينيو','Ferland Mendy':'فيرلان ميندي','Edouard Mendy':'إدوار ميندي','Nuno Mendes':'نونو مينديز','Raphaël Guerreiro':'رافائيل غيريرو','Kevin Großkreutz':'غروسكروتس','Jakub Blaszczykowski':'كوبا (بلاشتشيكوفسكي)','Marcel Schmelzer':'شميلتسر','Stéphane Guivarc\'h':'ستيفان غيفارش','Djimi Traoré':'جيمي تراوري','Mark Iuliano':'مارك يوليانو','Emre Can':'إيمري تشان','Eduardo Camavinga':'كامافينغا','Jadon Sancho':'سانشو','Bernd Schneider':'بيرند شنايدر','Khvicha Kvaratskhelia':'كفاراتسخيليا','Matvey Safonov':'سافونوف','Myles Lewis-Skelly':'لويس سكيلي','Gianluigi Donnarumma':'دوناروما'}
# بالرقم (بيغلب)
FI={}
AF={'إيزيكييل لافيتزي':'إيزيكيل لافيتزي','أوليفييه جيرو':'أوليفيه جيرو','ديفيد لويس':'دافيد لويز','ماريو ماندجوكيتش':'ماريو ماندزوكيتش','ميلان باروس':'ميلان باروش','ييرزي دوديك':'جيرزي دوديك','يان زومر':'يان سومر','ستيفان إيفينبيرغ':'ستيفان إيفنبرغ','إيديرسون':'إيدرسون','إبراهيما كوناتيه':'كوناتي','بيبي (البرتغالي)':'بيبي','نيكو غونزاليس (الأرجنتيني)':'نيكو غونزاليس','جورجينيو (برازيل 94)':'جورجينيو','رونالدو الظاهرة':'رونالدو','كارلوس مارتشينا':'كارلوس مارشينا','هانز يورغ بوت':'هانس يورغ بوت','أناتولي تيموشتشوك':'تيموشوك','إيمانويل إيبويه':'إيبوي'}
import atexit
def need(L):
    P=sorted({n for i,n in L if i not in A and n not in FX})
    json.dump({'P':P,'C':[],'S':[]},open('/tmp/nin.json','w'),ensure_ascii=False)
    R=subprocess.run('cd /tmp && NODE_PATH=$(npm root -g) node arconv3.js /home/user/work/out.js /tmp/nout.json /tmp/nin.json',shell=True,capture_output=True,text=True)
    return json.load(open('/tmp/nout.json'))['P']
# لاعبين الأندية البطلة 25/26 ومنتخبات 2026
def squad(c,y,name,mn=1):
    ap=collections.Counter();nm={}
    for m in comp(c)[y]['m']:
        for sd in 'ha':
            if m[sd][1]!=name: continue
            for p in (m['lu'][sd]['st'] or []): ap[p[0]]+=1; nm.setdefault(p[0],p[1])
            for x in (m.get('sb') or []):
                if x.get('i') and x['i'][0] and x['s']==sd: ap[x['i'][0]]+=1
    return [(i,N.get(i,nm.get(i,'?')),k) for i,k in ap.most_common() if k>=mn]
SQ={}
for c,y,n in (('GB1','2025','Arsenal FC'),('ES1','2025','FC Barcelona'),('IT1','2025','Inter Milan'),('L1','2025','FC Bayern Munich'),('FR1','2025','Paris Saint-Germain'),('FIWC','2025','Spain'),('FIWC','2025','Argentina'),('FIWC','2025','Jordan'),('FIWC','2025','Morocco'),('FIWC','2025','France'),('FIWC','2025','England'),('FIWC','2021','Argentina'),('CL','2025','Paris Saint-Germain')):
    SQ[(c,y,n)]=squad(c,y,n)
L=[(p[0],ids[p[0]]) for c,y,m in out for sd in 'ha' for p in m['lu'][sd]['st']]+list(sc)+list(ht)+[(i,n) for v in SQ.values() for i,n,k in v]
R=need(L)
def ar(i,n):
    if i in FI: return FI[i]
    if n in FX: return FX[n]
    a=A[i] if i in A else R.get(n,n)
    return AF.get(a,a)
if __name__=='__main__':
    T={'Manchester United':'يونايتد','FC Bayern Munich':'بايرن','Juventus FC':'يوفنتوس','AC Milan':'ميلان','AS Monaco':'موناكو','FC Porto':'بورتو','Liverpool FC':'ليفربول','FC Barcelona':'برشلونة','Arsenal FC':'أرسنال','Chelsea FC':'تشيلسي','Inter Milan':'إنتر','Borussia Dortmund':'دورتموند','Real Madrid':'ريال مدريد','Atlético de Madrid':'أتلتيكو','Tottenham Hotspur':'توتنهام','Paris Saint-Germain':'باريس','Manchester City':'سيتي','Brazil':'البرازيل','Italy':'إيطاليا','France':'فرنسا','Germany':'ألمانيا','Netherlands':'هولندا','Spain':'إسبانيا','Argentina':'الأرجنتين','Croatia':'كرواتيا','Portugal':'البرتغال','Greece':'اليونان','England':'إنجلترا'}
    CO={'CL':'أبطال أوروبا','FIWC':'كأس العالم','EURO':'اليورو'}
    WIN={'CL':{1999:'Manchester United',2003:'AC Milan',2004:'FC Porto',2005:'Liverpool FC',2006:'FC Barcelona',2007:'AC Milan',2008:'Manchester United',2009:'FC Barcelona',2010:'Inter Milan',2011:'FC Barcelona',2012:'Chelsea FC',2013:'FC Bayern Munich',2014:'Real Madrid',2015:'FC Barcelona',2016:'Real Madrid',2017:'Real Madrid',2018:'Real Madrid',2019:'Liverpool FC',2020:'FC Bayern Munich',2021:'Chelsea FC',2022:'Real Madrid',2023:'Manchester City',2024:'Real Madrid',2025:'Paris Saint-Germain',2026:'Paris Saint-Germain'},'FIWC':{1994:'Brazil',1998:'France',2002:'Brazil',2006:'Italy',2010:'Spain',2014:'Germany',2018:'France',2022:'Argentina',2026:'Spain'},'EURO':{2000:'France',2004:'Greece',2008:'Spain',2012:'Spain',2016:'Portugal',2021:'Italy',2024:'Spain'}}
    o=[]
    for c,y,m in out:
        Y=int(y)+1
        for sd in 'ha':
            n=m[sd][1]
            if WIN[c].get(Y)!=n: continue
            ot=m['a' if sd=='h' else 'h'][1]
            lv=1 if (c=='CL' and Y>=2021) or (c=='FIWC' and Y>=2018) or (c=='EURO' and Y>=2024) else (2 if Y>=2008 else 3)
            YY=2020 if (c=='EURO' and Y==2021) else Y
            o.append('%d|=|تشكيلة %s الأساسية بنهائي %s %d|ضد %s، المدرب %s|%s'%(lv,T[n],CO[c],YY,T[ot],m['lu'][sd]['co'],';'.join(ar(p[0],ids[p[0]]) for p in m['lu'][sd]['st'])))
    print('\n'.join(o))
    print('SF|',';'.join('%s'%ar(*k) for k in sc))
    print('HT|',';'.join('%s%s'%(ar(*k),' (%d)'%len(v) if len(v)>1 else '') for k,v in sorted(ht.items(),key=lambda x:-len(x[1]))))
    for k,v in SQ.items(): print(k,len(v),';'.join('%s'%(ar(i,n)) for i,n,_ in v))
