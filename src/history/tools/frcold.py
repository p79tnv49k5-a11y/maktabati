import sys,re,json;sys.path.insert(0,'/home/user/work/pr')
from tab import tables
AR={'Olympique de Pantin':'أولمبيك بانتان','FC Lyon':'إف سي ليون','CASG Paris':'سي إيه إس جي باريس','CA Paris':'سي إيه باريس','Le Havre':'لوهافر','Red Star':'ريد ستار','Rennes':'رين','Sète':'سيت','Marseille':'مارسيليا','FC Rouen':'روان','AS Valentigney':'فالانتيني','US Quevilly':'كيفيي','Montpellier':'مونبلييه','RC Paris':'راسينغ باريس','Club Français':'كلوب فرانسيه','Cannes':'كان','RC Roubaix':'روبيه','Excelsior AC':'إكسيلسيور روبيه','FCO Charleville':'شارلفيل','FC Sochaux':'سوشو','Sochaux':'سوشو','Strasbourg':'ستراسبورغ','Metz':'ميتز','Lille':'ليل','Girondins de Bordeaux':'بوردو','Bordeaux':'بوردو','SC Fives':'فيف','ÉF Nancy-Lorraine':'منتخب نانسي-لورين الفدرالي','ÉF Reims-Champagne':'منتخب ريمس-شامبانيا الفدرالي','Lens':'لانس','Reims':'ريمس','Valenciennes':'فالنسيان','Nice':'نيس','FC Nancy':'إف سي نانسي','CS Sedan':'سيدان','AS Troyes-Savinienne':'تروا','Toulouse':'تولوز','Angers':'أنجيه','Nîmes':'نيم','Monaco':'موناكو','Saint-Étienne':'سانت إيتيان','Lyon':'ليون','Nantes':'نانت','Bastia':'باستيا','Nancy':'نانسي','Auxerre':'أوكسير','Orléans':'أورليان','Paris Saint-Germain':'باريس سان جيرمان'}
COACH={1958:'ألبير باتو',1968:'ألبير باتو',1970:'ألبير باتو',1974:'روبير إربان',1975:'روبير إربان',1977:'روبير إربان',1979:'جان فانسان',1981:'بيير كاهوزاك',1982:'جورج بيروش',1983:'جورج بيروش',1984:'هنريك كاسبرزاك',1986:'إيميه جاكيه',1987:'إيميه جاكيه',1989:'جيرار جيلي'}
EV={1918:['أول نسخة من الكأس، وكانت اسمها كأس شارل سيمون على اسم مؤسس قُتل بالحرب'],1925:['النهائي انعاد لأنه خلص 1–1، وسي إيه إس جي فاز بالإعادة 3–2'],1936:['شارلفيل وصل النهائي وهو بالدرجة الثانية'],1941:['أول نسخة بزمن الاحتلال، والكأس انقسمت لمناطق'],
1944:['انلعبت بين منتخبات فدرالية بدل الأندية بقرار حكومة فيشي'],1948:['لانس وصل النهائي من الدرجة الثانية'],1951:['فالنسيان وصل النهائي من الدرجة الثانية'],1959:['لوهافر أخذ الكأس وهو بالدرجة الثانية بعد إعادة النهائي'],
1963:['النهائي انعاد بعد 0–0 وموناكو فاز بالإعادة 2–0'],1965:['النهائي انعاد بعد 2–2 ورين فاز بالإعادة 3–1'],1979:['أوكسير وصل النهائي من الدرجة الثانية'],1980:['أورليان وصل النهائي من الدرجة الثانية'],
1982:['أول لقب بتاريخ باريس سان جيرمان، بركلات الترجيح على سانت إيتيان بنهائي بلاتيني الأخير معهم'],1988:['سوشو وصل النهائي من الدرجة الثانية وخسر بالترجيح'],1989:['نهائي 4–3، وجان بيير بابان سجل هاتريك']}
T=tables('/tmp/wk/cdf.json')[0]['r']
rows=[];last=None
for r in T:
    m=re.search(r'(\d{4})$',r[0])
    if not m or 'Replay' in ' '.join(r):continue
    y=int(m.group(1))
    if y>1989:continue
    w=re.sub(r'\s*\(Level \d\)','',r[1]).strip();ru=re.sub(r'\s*\(Level \d\)','',r[3]).strip()
    sc=r[2].replace('( a.e.t.)','(بعد التمديد)').replace(' / ',' ').replace('pen.','بالترجيح')
    sc=re.sub(r'\((\d+–\d+) بالترجيح\)',r'(\1 بالترجيح)',sc).strip()
    rows.append([y,AR[w],AR[ru],sc,COACH.get(y,''),EV.get(y,[])])
print(len(rows),rows[0],rows[-1])
S=['ويكيبيديا — نهائيات كأس فرنسا','https://en.wikipedia.org/wiki/List_of_Coupe_de_France_finals']
js=['// ===== كأس فرنسا 1918–1989 =====','// النهائيات من ويكيبيديا (قائمة النهائيات). المدربين والغرائب من الخبرة = مرجحة.','(function(){','const S='+json.dumps(S,ensure_ascii=False)+';','const R='+json.dumps(rows,ensure_ascii=False,separators=(',',':'))+';',
"const C=lightRows(R,'');for(const y in C){C[y].y=(y-1)+'/'+String(y).slice(2)}const ED=lightEd(C,[S],'كأس فرنسا');for(const y in ED){ED[y].src=[S];ED[y].vf=S[0]}Object.assign(EDST.FRC.ed,ED);",'})();']
open('/home/user/maktabati/src/history/l_frc_old.js','w').write('\n'.join(js)+'\n')
