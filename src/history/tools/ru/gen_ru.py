import json
AR={'Manchester United':'مانشستر يونايتد','Arsenal':'أرسنال','Liverpool':'ليفربول','Chelsea':'تشيلسي','Manchester City':'مانشستر سيتي','Leicester City':'ليستر سيتي','Tottenham Hotspur':'توتنهام',
'Deportivo La Coruña':'ديبورتيفو لا كورونيا','Barcelona':'برشلونة','Real Madrid':'ريال مدريد','Valencia':'فالنسيا','Real Sociedad':'ريال سوسيداد','Villarreal':'فياريال','Atlético Madrid':'أتلتيكو مدريد',
'Lazio':'لاتسيو','Juventus':'يوفنتوس','Roma':'روما','Internazionale':'إنتر','Milan':'ميلان','Napoli':'نابولي',
'Bayern Munich':'بايرن ميونخ','Bayer Leverkusen':'باير ليفركوزن','Schalke 04':'شالكه','Borussia Dortmund':'بوروسيا دورتموند','VfB Stuttgart':'شتوتغارت','Werder Bremen':'فيردر بريمن','VfL Wolfsburg':'فولفسبورغ','RB Leipzig':'آر بي لايبزيغ',
'Monaco':'موناكو','Paris Saint-Germain':'باريس سان جيرمان','Nantes':'نانت','Lyon':'ليون','Lens':'لانس','Lille':'ليل','Bordeaux':'بوردو','Marseille':'مارسيليا','Montpellier':'مونبلييه'}
URL={'GB1':'https://en.wikipedia.org/wiki/List_of_English_football_champions','ES1':'https://en.wikipedia.org/wiki/List_of_Spanish_football_champions','IT1':'https://en.wikipedia.org/wiki/List_of_Italian_football_champions','L1':'https://en.wikipedia.org/wiki/List_of_German_football_champions','FR1':'https://en.wikipedia.org/wiki/List_of_French_football_champions'}
NM={'GB1':'قائمة أبطال إنجلترا','ES1':'قائمة أبطال إسبانيا','IT1':'قائمة أبطال إيطاليا','L1':'قائمة أبطال ألمانيا','FR1':'قائمة أبطال فرنسا'}
R={}
for k in URL:
  R[k]={}
  for ln in open(k+'.txt',encoding='utf8'):
    p=ln.strip().split('|')
    if len(p)<3:continue
    y=2000 if p[0].startswith('1999') else 2000+int(p[0][-2:])
    R[k][str(y)]=[AR[p[1]],AR[p[2]]]
S={k:['ويكيبيديا — '+NM[k],URL[k]] for k in URL}
js="""// ===== وصيف الدوريات الخمس 1999/2000 ← 2025/26 (من قوائم الأبطال بويكيبيديا؛ مصدر واحد = مرجحة) =====
(function(){
const N={GB1:'الدوري الإنجليزي',ES1:'الدوري الإسباني',IT1:'الدوري الإيطالي',L1:'الدوري الألماني',FR1:'الدوري الفرنسي'};
const S=%s;
const R=%s;
const nz=t=>String(t||'').replace(/^البطل:\\s*/,'').replace(/\\s+/g,' ').trim();
window.__TMRUCHK=[];
for(const L in R){const E=EDST[L]&&EDST[L].ed;if(!E)continue;for(const y in R[L]){const o=E[y];if(!o)continue;const [w,r]=R[L][y];
  if(nz(o.f)&&nz(o.f).indexOf(w)<0)window.__TMRUCHK.push(L+' '+y+': المكتبة «'+nz(o.f)+'» والمصدر «'+w+'»');
  if((o.fx||[]).some(t=>/^الوصيف:/.test(t)))continue;o.r=r;o.fx=(o.fx||[]).concat(['الوصيف: '+r]);o.qa=(o.qa||[]).concat([['مين وصيف '+N[L]+' موسم '+(o.yr||y)+'؟',r]]);
  if(!(o.src||[]).some(q=>q[1]===S[L][1])){o.src=(o.src||[]).concat([S[L]]);o.vf=o.src.map(q=>q[0]).join(' + ')}}}
})();
"""%(json.dumps(S,ensure_ascii=False),json.dumps(R,ensure_ascii=False))
open('/home/user/maktabati/src/history/l_ru.js','w',encoding='utf8').write(js)
print({k:len(v) for k,v in R.items()})
