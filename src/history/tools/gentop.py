import sys,re,json;sys.path.insert(0,'/home/user/work/sup');sys.path.insert(0,'.')
from ht import tables
from pl import P
T=json.load(open('tops.json'))
DEP={'Uwe Seeler':'أوفه زيلر','Rudolf Brunnenmeier':'رودولف برونماير','Lothar Emmerich':'لوتار إمريش','Gerd Müller':'غيرد مولر','Hannes Löhr':'هانس لور','Lothar Kobluhn':'لوتار كوبلون','Jupp Heynckes':'يوب هاينكس','Klaus Fischer':'كلاوس فيشر','Dieter Müller':'ديتر مولر','Klaus Allofs':'كلاوس ألوفس','Karl-Heinz Rummenigge':'كارل هاينز رومينيغه','Horst Hrubesch':'هورست هروبيش','Rudi Völler':'رودي فولر','Stefan Kuntz':'شتيفان كونتس','Uwe Rahn':'أوفه ران','Jürgen Klinsmann':'يورغن كلينسمان','Thomas Allofs':'توماس ألوفس','Roland Wohlfarth':'رولاند فولفارت','Jørn Andersen':'يورن أندرسن','Fritz Walter':'فريتز فالتر'}
de={}
for r in tables('de2.json')[0][1:]:
    m=re.match(r'(\d{4})/(\d{2})',r[0])
    if not m:continue
    y=int(m.group(1))+1
    if y>1992:continue
    n=re.sub(r'\s*-\d+-','',r[1]);n=[k for k in DEP if n.endswith(k)][0]
    de.setdefault(y,[]).append([n,r[2],r[3]])
T['de']=de
def nm(n):
    n=re.sub(r'\s*\(\d+\)','',n).strip();return P[n] if n in P else DEP[n]
OUT={}
for f,L in [('es','ES1'),('it','IT1'),('fr','FR1'),('de','L1')]:
    o={}
    for y,v in T[f].items():
        names=[nm(x[0]) for x in v];names=[n for n in names if n]
        if not names:continue
        g=re.sub(r'\D','',v[0][2]) or ''
        o[int(y)]=' و'.join(dict.fromkeys(names))+(' ('+g+')' if g else '')
    OUT[L]=o
print({k:len(v) for k,v in OUT.items()},OUT['L1'][1972],OUT['IT1'][1931],OUT['ES1'][1951])
S={'ES1':['ويكيبيديا — جائزة بيتشيتشي','https://en.wikipedia.org/wiki/Pichichi_Trophy'],'IT1':['ويكيبيديا — هدافين السيري آ','https://en.wikipedia.org/wiki/Capocannoniere'],'FR1':['ويكيبيديا — هدافين الدوري الفرنسي','https://en.wikipedia.org/wiki/List_of_Ligue_1_top_scorers'],'L1':['ويكيبيديا الألمانية — هدافين البوندسليغا','https://de.wikipedia.org/wiki/Liste_der_Torsch%C3%BCtzenk%C3%B6nige_der_Fu%C3%9Fball-Bundesliga']}
N={'ES1':'الليغا','IT1':'السيري آ','FR1':'الدوري الفرنسي','L1':'البوندسليغا'}
js=['// ===== هدافين الدوريات قبل 1992 (إسبانيا، إيطاليا، فرنسا، البوندسليغا) =====','(function(){','const S='+json.dumps(S,ensure_ascii=False)+',N='+json.dumps(N,ensure_ascii=False)+',T='+json.dumps(OUT,ensure_ascii=False,separators=(',',':'))+';',
"for(const L in T){const E=EDST[L]&&EDST[L].ed;if(!E)continue;for(const y in T[L]){const o=E[y];if(!o||o.s)continue;const t=T[L][y];o.s=t;o.fx=(o.fx||[]).concat(['الهداف: '+t]);o.qa=(o.qa||[]).concat([['مين هداف '+N[L]+' موسم '+(o.yr||y)+'؟',t]]);if(!(o.src||[]).some(q=>q[1]===S[L][1])){o.src=(o.src||[]).concat([S[L]]);o.vf=o.src.map(q=>q[0]).join(' + ')}}}",'})();']
open('/home/user/maktabati/src/history/l_tops_old.js','w').write('\n'.join(js)+'\n')
