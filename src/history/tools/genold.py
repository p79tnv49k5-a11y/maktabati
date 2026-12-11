import json,re,sys;sys.path.insert(0,'/home/user/work/pr')
from ar import A
A['Málaga']='مالاغا'
P=json.load(open('prom_old.json'))
SKIP={'Champions','Runners-up','Other promoted','Northern champions','Southern champions','Central champions',''}
miss=set();out={}
def ar(n):
    po=' (بلاي أوف)' if 'play-off' in n else ''
    n=re.sub(r'\(non promu\).*','',n)
    n=re.sub(r'\[\].*|\s*\((Nord|Süd|via play-off|I)\)|\s+(\d|a|b|c)$','',n).strip()
    if n in SKIP:return None
    if n not in A:miss.add(n);return None
    return A[n]+po
for L,d in P.items():
    o={}
    for y,v in d.items():
        names=list(dict.fromkeys([x for x in (ar(n) for n in v) if x]))
        if names:o[int(y)]=names
    out[L]=o
print('MISS',miss,{k:len(v) for k,v in out.items()})
SRC={'ES1':['ويكيبيديا — الدرجة الثانية الإسبانية','https://en.wikipedia.org/wiki/Segunda_Divisi%C3%B3n'],'IT1':['ويكيبيديا — الدرجة الثانية الإيطالية','https://en.wikipedia.org/wiki/Serie_B'],'L1':['ويكيبيديا — البوندسليغا الثانية','https://en.wikipedia.org/wiki/2._Bundesliga'],'FR1':['ويكيبيديا الفرنسية — الدرجة الثانية','https://fr.wikipedia.org/wiki/Championnat_de_France_de_football_de_deuxi%C3%A8me_division']}
D2={'ES1':'الدرجة الثانية الإسبانية','IT1':'السيري بي','L1':'البوندسليغا الثانية','FR1':'الدرجة الثانية الفرنسية'}
js=['// ===== الصاعدين قبل 1993 (إسبانيا وإيطاليا من 1929، ألمانيا 1975–1989، فرنسا أول وثاني الدرجة الثانية) =====','(function(){','const S='+json.dumps(SRC,ensure_ascii=False)+',D='+json.dumps(D2,ensure_ascii=False)+',P='+json.dumps(out,ensure_ascii=False,separators=(',',':'))+';',
"for(const L in P){const E=EDST[L]&&EDST[L].ed;if(!E)continue;for(const y in P[L]){const o=E[y];if(!o||(o.ev||[]).some(v=>/^⬆️/.test(v.t)))continue;const n=P[L][y];const fr=L==='FR1';const t=(fr?'⬆️ أول وثاني '+D[L]+': ':'⬆️ صعدوا من '+D[L]+' آخر الموسم: ')+n.join('، ');o.ev=(o.ev||[]).concat([{t,l:3,s:[S[L]]}]);if(!(o.src||[]).some(q=>q[1]===S[L][1])){o.src=(o.src||[]).concat([S[L]]);o.vf=o.src.map(q=>q[0]).join(' + ')}o.fx=(o.fx||[]).concat([(fr?'أول وثاني الدرجة الثانية: ':'الصاعدين: ')+n.join('، ')])}}",'})();']
open('/home/user/maktabati/src/history/l_prom_old.js','w').write('\n'.join(js)+'\n')
