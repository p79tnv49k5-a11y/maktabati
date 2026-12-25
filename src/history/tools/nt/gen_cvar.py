import json,re,sys
C=json.load(open('/tmp/co/clubs.json'));AR={n:b for n,_,b in json.load(open(sys.argv[1]))}
NT=set('FIWC EURO COPA AFAC AFCN GOCU UNLA CNLA CHAN OFCN ARCP AGUC CONC AFT'.split())
cur=set()
for f in ('cfull.txt','cfull2.txt','cforce.txt','cmain1.txt','cmain2.txt','cmain3.txt','cmain4.txt','cmain5.txt'):
    cur|={x.split('=')[0].strip() for x in re.split(r'[|\n]',open('/home/user/real/nt/'+f,encoding='utf8').read()) if '=' in x}
tot={}
for o in C.values():
    for n,k in o['n'].items(): tot[n]=tot.get(n,0)+k
SKIP=set(open('/home/user/real/nt/cvar_skip.txt',encoding='utf8').read().split('\n'))
MAJ=set('EPL UEFA CL EL UCOL USC WEPO KLUB CAFS ACL CAFC FIC1 EPP ACCS AFCL ACLE ACL2 ARBC CLI CS RECO CCL AFCC'.split())
G={};rows=[]
for i,o in C.items():
    if set(o['c'])&NT: continue
    if o['t']<4 and not set(o['c'])&MAJ: continue
    main=max(o['n'],key=o['n'].get);M=AR.get(main)
    if not M: continue
    for n,k in o['n'].items():
        c=AR.get(n)
        if n==main or c==M or n in cur or n in SKIP or (c and '(' in c): continue
        if c and o['c'].get('TRP',0)*2>o['t'] and re.search(r'spor|Spor|SK$|FK$|Belediye|yurdu',n): continue
        if k<tot[n]*.8: rows.append(('!!',k,n,c,M));continue
        if ';' in n or '|' in n or '=' in n: continue
        G.setdefault(M,[]).append(n);rows.append(('',k,n,c,M))
rows.sort(key=lambda r:-r[1])
json.dump(rows,open('/tmp/co/cvar_rows.json','w'),ensure_ascii=False)
json.dump(G,open('/tmp/co/cvar_g.json','w'),ensure_ascii=False)
print(len(rows),sum(1 for r in rows if r[0]),sum(len(x)+1 for v in G.values() for x in v))

if len(sys.argv)>2:
    out=['|'.join(f"{m}={';'.join(v)}" for m,v in sorted(G.items())[i:i+12]) for i in range(0,len(G),12)]
    open('/home/user/real/nt/cvar.txt','w',encoding='utf8').write('\n'.join(out)+'\n')
    print('written',len(G),'clubs')
