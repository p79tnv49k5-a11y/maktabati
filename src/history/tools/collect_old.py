import sys,re,json;sys.path.insert(0,'/home/user/work/pr')
from tab import tables
def yr(s):
    m=re.match(r'^(\d{4})[–-](\d{2,4})',s);return int(m.group(1))+1 if m else None
P={}
for L,f,i in [('ES1','/tmp/wk/es2.json',3),('IT1','/tmp/wk/it2.json',1)]:
    for r in tables(f)[i]['r']:
        r=r+['','']
        y=yr(r[0])
        if y and y<=1992: P.setdefault(L,{})[y]=[r[1],r[2]]+[x.strip() for x in re.split(r',| and ',r[3]) if x.strip()]
for r in tables('/tmp/wk/de2.json')[7]['r']:
    y=yr(r[0])
    if y and y<1990: P.setdefault('L1',{})[y]=[x.strip() for x in re.split(r',| / ',r[1]) if x.strip()]
for r in tables('/tmp/wk/fr2b.json')[0]['r']:
    y=yr(r[0])
    if y and y<=1993: P.setdefault('FR1',{})[y]=[re.sub(r'\s*\(\d+\)|\(non promu\).*|\[.*','',r[1]).strip(),re.sub(r'\[.*','',r[2]).strip()]
json.dump(P,open('prom_old.json','w'),ensure_ascii=False)
from ar import A
def cl(n):return re.sub(r'\[\].*|\s*\((Nord|Süd|via play-off)\)|\s+(\d|a|b|c)$','',n).strip()
miss=sorted({cl(n) for L in P.values() for v in L.values() for n in v}-set(A))
print({k:len(v) for k,v in P.items()},len(miss));print(' ; '.join(miss))
