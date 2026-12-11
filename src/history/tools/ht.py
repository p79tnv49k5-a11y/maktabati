import json,sys,re
from bs4 import BeautifulSoup
def grid(t):
    G=[];span={}
    for ri,tr in enumerate(t.find_all('tr')):
        row=[];ci=0
        cells=tr.find_all(['td','th'])
        k=0
        while k<len(cells) or (ri,ci) in span:
            if (ri,ci) in span: row.append(span.pop((ri,ci)));ci+=1;continue
            c=cells[k];k+=1
            for s in c.find_all(['sup','style']):s.decompose()
            tx=re.sub(r'\s+',' ',c.get_text(' ')).strip()
            rs=int(re.sub(r'\D','',c.get('rowspan','1')) or 1);cs=int(re.sub(r'\D','',c.get('colspan','1')) or 1)
            for j in range(cs):
                for i in range(1,rs):span[(ri+i,ci+j)]=tx
                row.append(tx)
            ci+=cs
        G.append(row)
    return G
def tables(f):
    h=json.load(open(f))['rawHtml'];s=BeautifulSoup(h,'lxml')
    return [grid(t) for t in s.select('table.wikitable')]
if __name__=='__main__':
    T=tables(sys.argv[1])
    for i,g in enumerate(T):print(i,len(g),g[0][:7] if g else '')
