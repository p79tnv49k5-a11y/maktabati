import sys,re,json;sys.path.insert(0,'/home/user/work/pr')
from tab import tables
def yr(s):
    m=re.match(r'^(\d{4})[–-](\d{2,4})',s);return int(m.group(1))+1 if m else None
P={}
T=tables('/tmp/wk/es2.json')[3]
for r in T["r"]:
    r=r+["",""]
    y=yr(r[0])
    if y and y>=1990: P.setdefault('ES1',{})[y]=[r[1],r[2]]+[x.strip() for x in re.split(r',| and ',r[3]) if x.strip()]
T=tables('/tmp/wk/it2.json')[1]
for r in T["r"]:
    r=r+["",""]
    y=yr(r[0])
    if y and y>=1990: P.setdefault('IT1',{})[y]=[r[1],r[2]]+[x.strip() for x in re.split(r',| and ',r[3]) if x.strip()]
T=tables('/tmp/wk/de2.json')[7]
for r in T["r"]:
    r=r+["",""]
    y=yr(r[0])
    if y and y>=1990: P.setdefault('L1',{})[y]=[x.strip() for x in re.split(r',| / ',r[1]) if x.strip()]
T=tables('/tmp/wk/en2.json')[1]
for r in T["r"]:
    r=r+["",""]
    y=yr(r[0])
    if y: P.setdefault('GB1',{})[y]=[re.sub(r'\s*\d+$','',c).strip() for c in (r[1],r[2])]+[re.sub(r'\s*\d+ \(.*','',r[3]).strip()]
T=tables('/tmp/wk/fr2b.json')[0]
for r in T["r"]:
    r=r+["",""]
    y=yr(r[0])
    if y and y>=1994: P.setdefault('FR1',{})[y]=[re.sub(r'\s*\(\d\)|\(non promu\).*','',r[1]).strip(),r[2].strip()]
json.dump(P,open('prom.json','w'),ensure_ascii=False,indent=0)
names=sorted({n for L in P.values() for v in L.values() for n in v})
print(len(names));print(' ; '.join(names))
