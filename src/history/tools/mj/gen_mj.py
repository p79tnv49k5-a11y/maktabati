# «المنهاج»: بيجمع bell1/bell2/hole/story/lists/where2/cars.txt بملف واحد (src/history/mj_data.js) بعد فحص الشكل والتكرار.
# التشغيل: python3 -I gen_mj.py   ·   إضافة سؤال: سطر بالملف المناسب، وبعدها شغّل هاد وابنِ (tools/b.sh).
import re,sys,json,os,collections,datetime
D=os.path.dirname(os.path.abspath(__file__))+'/';H=os.path.normpath(D+'../..')+'/'
sys.path.insert(0,H)
import unify
M=unify.load(H+'unify.txt')
rd=lambda f:unify.apply(open(D+f,encoding='utf8').read(),M).split('\n')
AL=str.maketrans('أإآٱىةؤئ','ااااايهوي'[:0]+'ااااهوي'[:0]) if 0 else {ord('أ'):'ا',ord('إ'):'ا',ord('آ'):'ا',ord('ٱ'):'ا',ord('ى'):'ي',ord('ة'):'ه',ord('ؤ'):'و',ord('ئ'):'ي'}
def nz(t): return re.sub(r'[^a-z0-9\u0600-\u06FF]+',' ',re.sub(r'[\u064B-\u065F\u0670\u0640]','',t.lower()).translate(AL)).strip()
BAD=[];bad=lambda f,n,w,l:BAD.append('%s:%d %s | %s'%(f,n,w,l[:110]))
ALLOW=re.compile(r'\b(VAR|LAFC|NEC|PSV|AZ|DC|[A-Z])\b')
def lat(t): return re.search(r'[A-Za-z]',ALLOW.sub('',t))
out={};cnt=collections.OrderedDict();lvc=lambda L:dict(sorted(collections.Counter(L).items()))
def qfile(fs,key):
    o=[];seen={};lv=[]
    for f in fs:
        tag=''
        for n,l in enumerate(rd(f),1):
            l=l.rstrip()
            if not l or l[0]=='#': continue
            if l[0]=='@': tag=l[1:].strip();o.append('@'+tag);continue
            p=l.split('|')
            if len(p)!=4 or p[0] not in '123': bad(f,n,'شكل',l);continue
            if not tag: bad(f,n,'بلا قسم',l)
            if not p[1].endswith('؟'): bad(f,n,'السؤال بلا ؟',l)
            if not p[2].strip(): bad(f,n,'بلا جواب',l)
            if lat(l): bad(f,n,'إنجليزي',l)
            if len(p[1])>130 or len(p[2])>120 or len(p[3])>150: bad(f,n,'طويل',l)
            k=nz(p[1])
            if k in seen: bad(f,n,'مكرر مع '+seen[k],l);continue
            seen[k]=f+':'+str(n);lv.append(p[0]);o.append(l)
    out[key]='\n'.join(o);cnt[key]=(len(lv),lvc(lv));return seen
SQ=qfile(['bell1.txt','bell2.txt'],'b');S2=qfile(['hole.txt'],'h')
for k in S2:
    if k in SQ: BAD.append('مكرر بين الجرس والحفرة: '+k)
o=[];seen={};lv=[]
for n,l in enumerate(rd('story.txt'),1):
    if not l.strip(): continue
    p=l.split('|')
    if len(p)!=5 or p[0] not in '123' or not all(x.strip() for x in p): bad('story',n,'شكل',l);continue
    if lat(l): bad('story',n,'إنجليزي',l)
    k=nz(p[4])
    if k in seen: bad('story',n,'مكرر',l);continue
    if any(w in nz(' '.join(p[1:4])).split() for w in k.split() if len(w)>4): bad('story',n,'الاسم بالتلميح؟',l)
    seen[k]=1;lv.append(p[0]);o.append(l)
out['s']='\n'.join(o);cnt['s']=(len(lv),lvc(lv))
o=[];seen={};lv=[];tag=''
for n,l in enumerate(rd('lists.txt'),1):
    l=l.rstrip()
    if not l or l[0]=='#': continue
    if l[0]=='@': tag=l[1:].strip();o.append('@'+tag);continue
    p=l.split('|')
    if len(p)!=5 or p[0] not in '123' or p[1] not in '=+': bad('lists',n,'شكل',l);continue
    N=[x.strip() for x in p[4].split(';')];K=[nz(x) for x in N]
    if len(N)<4 or not all(N): bad('lists',n,'أسماء قليلة أو فاضية',l)
    if len(set(K))!=len(K): bad('lists',n,'اسم مكرر: '+str([x for x,c in collections.Counter(K).items() if c>1]),l)
    if lat(l): bad('lists',n,'إنجليزي',l)
    k=nz(p[2])
    if k in seen: bad('lists',n,'عنوان مكرر',l);continue
    seen[k]=1;lv.append(p[0]);o.append(l)
out['l']='\n'.join(o);cnt['l']=(len(lv),lvc(lv))
o=[];seen={};lv=[]
for n,l in enumerate(rd('where2.txt'),1):
    l=l.rstrip()
    if not l: continue
    p=l.split('|')
    if len(p)!=7 or p[0] not in '123' or not p[1].isdigit() or not p[2] or not p[3]: bad('where2',n,'شكل',l);continue
    if lat(l): bad('where2',n,'إنجليزي',l)
    if nz(p[2]) in seen: bad('where2',n,'مكرر',l);continue
    seen[nz(p[2])]=1;lv.append(p[0]);o.append(l)
out['w']='\n'.join(o);cnt['w']=(len(lv),lvc(lv))
o=[];seen={};paths={};lv=[]
for n,l in enumerate(rd('cars.txt'),1):
    l=l.rstrip()
    if not l: continue
    p=l.split('|')
    if len(p)!=4 or p[0] not in '123' or not p[1].isdigit(): bad('cars',n,'شكل',l);continue
    C=p[3].split(';')
    if not all(re.match(r'^[^,;]+,(19|20)\d\d\*?$',c) for c in C): bad('cars',n,'نادي/سنة',l);continue
    if len({c.split(',')[0] for c in C})<3: bad('cars',n,'أقل من 3 أندية',l)
    if lat(l): bad('cars',n,'إنجليزي',l)
    path='>'.join(c.split(',')[0] for c in C)
    if path in paths: bad('cars',n,'نفس مسيرة '+paths[path],l);continue
    if nz(p[2]) in seen: bad('cars',n,'اسم مكرر',l);continue
    seen[nz(p[2])]=1;paths[path]=p[2];lv.append(p[0]);o.append(l)
out['c']='\n'.join(o);cnt['c']=(len(lv),lvc(lv))
js='/* ===== 📚 «المنهاج» (بيتولّد من tools/mj بـgen_mj.py، ما تعدّل هون) =====\n   b الجرس · h الحفرة · s قصة لاعب · l القوائم · w وين بيلعب هلّق · c التعويض (المسيرات). coach.js بيقراهم. */\nwindow.__TMMJD='+json.dumps(out,ensure_ascii=False).replace('", "','",\n"')+';\n'
open(H+'mj_data.js','w',encoding='utf8').write(js)
print('مجموع',sum(v[0] for v in cnt.values()),dict(cnt),'حجم',len(js.encode()))
print('مشاكل',len(BAD));print('\n'.join(BAD[:80]))
