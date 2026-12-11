import json,re,sys;sys.path.insert(0,'/home/user/work/pr')
from ar import A
A['Málaga']='مالاغا'
P=json.load(open('prom.json'))
# إنجلترا 1993–2004 من الخبرة: [بطل، وصيف، فايز البلاي أوف]
EN={1993:['Newcastle United','West Ham United','Swindon Town'],1994:['Crystal Palace','Nottingham Forest','Leicester City'],1995:['Middlesbrough','Bolton Wanderers'],1996:['Sunderland','Derby County','Leicester City'],1997:['Bolton Wanderers','Barnsley','Crystal Palace'],1998:['Nottingham Forest','Middlesbrough','Charlton Athletic'],1999:['Sunderland','Bradford City','Watford'],2000:['Charlton Athletic','Manchester City','Ipswich Town'],2001:['Fulham','Blackburn Rovers','Bolton Wanderers'],2002:['Manchester City','West Bromwich Albion','Birmingham City'],2003:['Portsmouth','Leicester City','Wolverhampton Wanderers'],2004:['Norwich City','West Bromwich Albion','Crystal Palace']}
for y,v in EN.items():P['GB1'][str(y)]=v
SRC={'ES1':['ويكيبيديا — الدرجة الثانية الإسبانية','https://en.wikipedia.org/wiki/Segunda_Divisi%C3%B3n'],'IT1':['ويكيبيديا — الدرجة الثانية الإيطالية','https://en.wikipedia.org/wiki/Serie_B'],'L1':['ويكيبيديا — البوندسليغا الثانية','https://en.wikipedia.org/wiki/2._Bundesliga'],'GB1':['ويكيبيديا — التشامبيونشيب','https://en.wikipedia.org/wiki/EFL_Championship'],'FR1':['ويكيبيديا الفرنسية — الدرجة الثانية','https://fr.wikipedia.org/wiki/Championnat_de_France_de_football_de_deuxi%C3%A8me_division']}
D2={'ES1':'الدرجة الثانية الإسبانية','IT1':'السيري بي','L1':'البوندسليغا الثانية','GB1':'الدرجة الثانية الإنجليزية','FR1':'الدرجة الثانية الفرنسية'}
NOTE={('IT1','2005'):'جنوى خلص الأول بس نزّلوه عالثالثة بقضية تلاعب، وتورينو فاز بالبلاي أوف وانحرم من الصعود لأنه أفلس',('ES1','1999'):'أتلتيكو مدريد ب خلص ثاني بس الفريق الرديف ما بيصعد',('FR1','1995'):'مارسيليا خلص الأول بس ما صعد بسبب وضعه المالي بعد قضية الرشوة'}
miss=set();out={}
def ar(n):
    po=' (بلاي أوف)' if 'play-off' in n else ''
    n=re.sub(r'\[\].*|\s*\((Nord|Süd|via play-off)\)|\s+(\d|a|c)$','',n).strip()
    if n.startswith('Atlético Madrid B'):return None
    if n not in A:miss.add(n);return n
    return A[n]+po
for L,d in P.items():
    o={}
    for y,v in d.items():
        y=int(y)
        if y<1993 and L!='L1':continue
        if y<1964 :continue
        if L=='IT1' and y==2005: v=['Empoli','Treviso','Ascoli']
        names=[x for x in (ar(n) for n in v) if x]
        if L=='GB1' and y<=2004 and len(v)==3: names[2]+=' (بلاي أوف)'
        if L=='GB1' and y>=2005: names[2]+=' (بلاي أوف)'
        names=list(dict.fromkeys(names))
        o[y]=[names,NOTE.get((L,str(y)),'')]
    out[L]=o
print('MISS',miss)
js=['// ===== الصاعدين لكل الدوريات الخمس =====','// المصدر: جداول الدرجة الثانية بويكيبيديا (+ إنجلترا 1993–2004 من الخبرة). فرنسا: أول وثاني الدرجة الثانية بس.','(function(){','const S='+json.dumps(SRC,ensure_ascii=False)+',D='+json.dumps(D2,ensure_ascii=False)+',P='+json.dumps(out,ensure_ascii=False,separators=(',',':'))+';',
"for(const L in P){const E=EDST[L]&&EDST[L].ed;if(!E)continue;for(const y in P[L]){const o=E[y];if(!o)continue;const [n,note]=P[L][y];const fr=L==='FR1';const t=(fr?'⬆️ أول وثاني '+D[L]+': ':'⬆️ صعدوا من '+D[L]+' آخر الموسم: ')+n.join('، ')+(note?' — '+note:'');const s=(L==='GB1'&&+y<=2004)?[]:[S[L]];o.ev=(o.ev||[]).concat([{t,l:3,s}]);if(s.length&&!(o.src||[]).some(q=>q[1]===s[0][1])){o.src=(o.src||[]).concat(s);o.vf=o.src.map(q=>q[0]).join(' + ')}o.fx=(o.fx||[]).concat([(fr?'أول وثاني الدرجة الثانية: ':'الصاعدين: ')+n.join('، ')]);if(!((L==='L1'&&y==='1992')||(L==='IT1'&&y==='2005'))){const ch=n[0].replace(/ \\(.*\\)$/,'');o.qa=(o.qa||[]).concat([['مين بطل '+D[L]+' موسم '+(o.yr||y)+'؟',ch]])}}}",'})();']
open('/home/user/maktabati/src/history/l_prom.js','w').write('\n'.join(js)+'\n')
