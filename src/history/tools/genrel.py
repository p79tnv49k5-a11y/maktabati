import json,urllib.parse
R=json.load(open('rel.json'))
NM={'ES1':'La_Liga','IT1':'Serie_A'}
def url(L,y):
    y=int(y);s=f"{y-1}–{'2000' if y==2000 else str(y)[2:]}"
    if L=='FR1':n='French_Division_1' if y<=2002 else 'Ligue_1'
    else:n=NM[L]
    return 'https://en.wikipedia.org/wiki/'+urllib.parse.quote(s+'_'+n)
LN={'ES1':'الليغا','IT1':'السيري آ','L1':'البوندسليغا','FR1':'الدوري الفرنسي'}
out={}
for L,d in R.items():
    o={}
    for y,(t,w) in d.items():
        s=None
        if w=='w':s=['ويكيبيديا — موسم '+(f"{int(y)-1}/{y[2:]}"),url(L,y)]
        elif w=='d':s=['ويكيبيديا الألمانية — البوندسليغا 2025/26','https://de.wikipedia.org/wiki/Fu%C3%9Fball-Bundesliga_2025/26']
        o[y]=[t,s]
    out[L]=o
js=['// ===== الهابطين برّا إنجلترا 1993–2026 =====','// مع رابط صفحة الموسم لما المعلومة من ويكيبيديا، والباقي من الخبرة (مرجحة).','(function(){','const N='+json.dumps(LN,ensure_ascii=False)+',R='+json.dumps(out,ensure_ascii=False,separators=(',',':'))+';',
"for(const L in R){const E=EDST[L]&&EDST[L].ed;if(!E)continue;for(const y in R[L]){const o=E[y];if(!o)continue;const [t,s]=R[L][y];const S=s?[s]:[];o.ev=(o.ev||[]).concat([{t:'⬇️ الهابطين: '+t,l:3,s:S}]);if(s){o.src=(o.src||[]).concat(S);o.vf=o.src.map(q=>q[0]).join(' + ')}o.fx=(o.fx||[]).concat(['الهابطين: '+t]);o.qa=(o.qa||[]).concat([['مين هبطوا من '+N[L]+' موسم '+(o.yr||y)+'؟',t]])}}",'})();']
open('/home/user/maktabati/src/history/l_rel.js','w').write('\n'.join(js)+'\n')
