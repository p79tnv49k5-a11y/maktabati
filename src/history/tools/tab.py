import json,re,sys
def clean(c):
    c=re.sub(r'!\[[^\]]*\]\([^)]*\)','',c)
    c=re.sub(r'\[([^\]]*)\]\((?:[^()]|\([^)]*\))*\)',r'\1',c)
    c=re.sub(r'[*_]|\\','',c); c=re.sub(r'\[\w+\]','',c);c=c.replace('<br>',' / ')
    return c.strip()
def tables(f):
    m=json.load(open(f))['markdown'];T=[];cur=None
    for l in m.split('\n'):
        if l.startswith('|'):
            cells=[clean(c) for c in l.strip().strip('|').split('|')]
            if cur is None: cur={'h':cells,'r':[]};T.append(cur)
            elif not re.match(r'^[-: ]+$',cells[0]): cur['r'].append(cells)
        else: cur=None
    return T
if __name__=='__main__':
    T=tables(sys.argv[1]);kw=sys.argv[2] if len(sys.argv)>2 else ''
    for i,t in enumerate(T):
        if kw in ' '.join(t['h']): print(i,t['h'][:5],len(t['r']))
