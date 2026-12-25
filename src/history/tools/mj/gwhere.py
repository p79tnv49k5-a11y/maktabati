import sys,pickle
sys.path.insert(0,'/home/user/real/mj')
from cm import car
K=pickle.load(open('/home/user/real/kv.pkl','rb'))['carLive']
MON=['','كانون الثاني','شباط','آذار','نيسان','أيار','حزيران','تموز','آب','أيلول','تشرين الأول','تشرين الثاني','كانون الأول']
out=[];miss=[]
for l in open('/home/user/maktabati/src/history/tools/mj/where.txt',encoding='utf8'):
    l=l.rstrip('\n')
    if not l: continue
    lv,i,ar=l.split('|')
    v=K.get(i)
    if not v: miss.append(('noid',i,ar));continue
    st=[x for x in v['st'] if not x.get('end')]
    if v['st'][-1].get('end'): miss.append(('END',i,ar,v['st'][-1]));continue
    a=st[-1];b=st[-2] if len(st)>1 else None
    A=car((a['n'],a.get('id','')));B=car((b['n'],b.get('id',''))) if b else ''
    if not A or A=='-': miss.append(('club',i,ar,a));continue
    if b and (not B or B=='-'): miss.append(('from',i,ar,b))
    d=a.get('d') or ''
    y,m=(d[:4],int(d[5:7])) if len(d)>=7 else (str(a.get('y')),0)
    # شهر تموز/بداية السنة = بداية الموسم
    out.append((lv,i,ar,A,B,('صيف '+y if m in(6,7,8,9) else (MON[m]+' '+y if m else y)),a.get('loan') or 0,v['name']))
pickle.dump(out,open('/tmp/where.pkl','wb'))
if __name__=='__main__':
    for x in out: print('|'.join(map(str,x)))
    print('MISS');
    for x in miss: print(x)
