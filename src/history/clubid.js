/* ===== 🆔 أندية بنفس الاسم (25/12/2026) =====
   ترانسفيرماركت بيكتب نفس الاسم لأندية مختلفة: Racing (سانتاندير / أفيلانيدا / مونتيفيديو)، Al-Ahli SC (طرابلس / الدوحة)، Arsenal FC (لندن / ساراندي)،
   Kuwait SC مع منتخب الكويت… وتحدي 30 بيجمع حسب الاسم، فكانت أندية مختلفة تنحسب نادي واحد (وأسئلتها غلط).
   هون: رقم النادي ← اسم مميّز + اسمه بالعربي. بينطبق وقت القراية بس (المباريات، الجداول، الإحصائيات، المسيرات)؛ المحفوظ ما بيتغيّر.
   __TMCID = الجدول · __TMCIDN(رقم,اسم)=الاسم المميّز أو نفس الاسم · __TMCIDD(d)=لبطولة كاملة · __TMCARF(مسيرات)=للمسيرات المحفوظة
   نادي جديد طلع مخلوط مع غيره: ضيفه هون بسطر. لازم يضل مختلف بعد ما ينشال منه FC وSC وClub وأخواتها (STOPW). */
(function(){
const RAW=`982 Nacional Madeira|ناسيونال ماديرا
7098 Club Nacional Asunción|ناسيونال الباراغوياني
15482 Kuwait Sporting|نادي الكويت
965 Qatar Sporting|نادي قطر
13504 Al-Ahli Tripoli|أهلي طرابلس
25926 Al-Ahly Benghazi|أهلي بنغازي
3612 Al-Ahli Doha|الأهلي القطري
22722 Al-Ahli (Amman)|الأهلي الأردني
13505 Al-Ittihad Tripoli|اتحاد طرابلس
31527 Al-Hilal Benghazi|هلال بنغازي
8430 Al-Hilal Club (Omdurman)|الهلال السوداني
13508 Al-Nasr Benghazi|نصر بنغازي
15540 Al-Shabab Al-Arabi Club (1958 - 2017)|الشباب الإماراتي
67913 Al-Ain Saudi|العين السعودي
4673 Arsenal Sarandí|أرسنال ساراندي
17584 Universidad Católica Quito|يونيفرسيداد كاتوليكا الإكوادوري
7020 Everton Viña del Mar|إيفرتون التشيلي
78088 Valencia Venezuela|فالنسيا الفنزويلي
15746 Valencia Maldives|فالنسيا المالديفي
2720 Olimpia Tegucigalpa|أوليمبيا الهندوراسي
588 Dinamo Tirana|دينامو تيرانا
1755 Guarani Futebol Clube (SP)|غواراني البرازيلي
11855 Club Guaraní|غواراني الباراغوياني
22213 Vasco da Gama Portugal|فاسكو دا غاما البرتغالي
18018 Zamora Barinas|زامورا الفنزويلي
12495 Santos FC (ANG)|سانتوس الأنغولي
22918 Portuguesa Acarigua|بورتوغيزا الفنزويلي
10247 Portuguesa|بورتوغيزا البرازيلي
14078 Alianza San Salvador|أليانزا السلفادوري
22902 Alianza Colombia|أليانزا الكولومبي
15630 Sabah Malaysia|صباح الماليزي
63993 Sabah FK|صباح الأذربيجاني
30082 Independiente Campo Grande|إنديبندينتي الباراغوياني
19309 Independiente del Valle|إنديبندينتي ديل فايي
3884 AFC Wimbledon|إيه إف سي ويمبلدون
114309 Wimbledon FC (- 2004)|ويمبلدون
16576 Guadalajara Spain|غوادالاخارا الإسباني
2838 Amsterdamsche FC|إيه إف سي أمستردام
24420 Unión Deportiva Logroñés|يو دي لوغرونيس
33303 Sociedad Deportiva Logroñés|إس دي لوغرونيس
18166 Cristian Lay|خيريز دي لوس كاباييروس
61109 Club Français Paris|كلوب فرانسيه
2826 Feyenoord Amateurs|هواة فينورد
66393 Port Djibouti|بورت الجيبوتي
36020 Orense Machala|أورينسي الإكوادوري
16622 Andorra Teruel|أندورا تيرويل
2352 CD América de Cali|أمريكا دي كالي
18487 Al-Ahli SFC|الأهلي السعودي
15541 Al-Ahli Dubai Club (- 2017)|الأهلي الإماراتي
1230 Al-Arabi SC|العربي القطري
5432 Al-Nasr SC (UAE)|النصر الإماراتي
17209 Al-Wehda Club|الوحدة السعودي
34471 Al-Jazeera Club (Jordan)|الجزيرة الأردني
19280 San Luis Quillota|سان لويس التشيلي
10663 Liverpool FC Montevideo|ليفربول الأوروغوياني
98856 Barcelona Capela|برشلونة البرازيلي
92878 RSC Inter FC|آر إس سي إنتر
93797 Al-Ittifaq Dubai|الاتفاق الإماراتي
135035 TFC (UAE)|تي إف سي الإماراتي
4772 NK Olimpija Ljubljana|أوليمبيا ليوبليانا
54416 Platense El Salvador|بلاتينسي السلفادوري
119635 Atlante El Salvador|أتلانتي السلفادوري
54414 Independiente San Vicente|إنديبندينتي السلفادوري
28218 Independiente La Chorrera|إنديبندينتي البنمي
19124 San Lorenzo Paraguay|سان لورينزو الباراغوياني
21817 Juventud Las Piedras|خوفينتود الأوروغوياني
27323 Coimbra Brazil|كويمبرا البرازيلي
28848 Al-Faisaly Harmah|الفيصلي السعودي
86198 España Mexico|ريال كلوب إسبانيا (المكسيك)
18662 Mérida Mexico|ميريدا المكسيكي
159 Red Star Belgrade|النجم الأحمر
3318 Racing Club Paris|راسينغ باريس
312 FC Dinamo 1948|دينامو بوخارست
9875 Club Libertad Asunción|ليبرتاد
87068 Libertad FC|ليبرتاد الإكوادوري
339 Dnipro Dnipropetrovsk (- 2020)|دنيبرو
69261 Inter Miami CF|إنتر ميامي
17314 Club Deportivo San José|سان خوسيه البوليفي
6954 Central Coast Mariners|سنترال كوست مارينرز
1159 AS Nancy-Lorraine|نانسي
3523 Barcelona SC Guayaquil|برشلونة الإكوادوري
90459 San Antonio Thunder|سان أنطونيو ثاندر
630 Racing Santander|راسينغ سانتاندير
14758 Racing Club de Montevideo|راسينغ الأوروغوياني
2419 CA River Plate Montevideo|ريفر بليت الأوروغوياني
2124 River Plate Asunción|ريفر بليت الباراغوياني
2723 Santiago Wanderers|سانتياغو واندررز
2403 Montevideo Wanderers|مونتيفيديو واندررز
14555 Estudiantes de Mérida|إستوديانتيس دي ميريدا
14312 Estudiantes Río Cuarto|إستوديانتيس ريو كوارتو
37755 Real Sociedad Honduras|ريال سوسيداد الهندوراسي
83197 Inter San Carlos|إنتر سان كارلوس
2930 Rangers International FC|إنوغو رينجرز
8057 Atlanta Buenos Aires|أتلانتا الأرجنتيني
11090 Platense Honduras|بلاتينسي الهندوراسي`;
const T={},F=window.__TMARFIX=window.__TMARFIX||{};
RAW.split('\n').forEach(l=>{const m=/^(\d+) ([^|]+)\|(.+)$/.exec(l.trim());if(!m)return;T[m[1]]=m[2];F[m[2]]=m[3]});
F['Gimnasia (J)']='خيمناسيا خوخوي';F.TFC='تي إف سي الإماراتي'; /* أسماء ما بتزبط بقاموس الأندية (بينشال منها اللي بين قوسين) */
window.__TMCID=T;
const N=window.__TMCIDN=(id,n)=>T[id]||n;
const fx=t=>{if(!t||!t.id)return 0;const x=T[t.id];if(!x||t.name===x)return 0;t.name=x;if(t.short)t.short=x;return 1};
const WAP=/\/wappen\/[a-z]+\/(\d+)\./;
window.__TMCIDD=d=>{let n=0;try{(d&&d.matches||[]).forEach(m=>{if(m){n+=fx(m.home)+fx(m.away)}});
(d&&d.groups||[]).forEach(g=>(g&&g.rows||[]).forEach(r=>{if(r)n+=fx(r.team)}));
if(d&&d.mdTables)Object.values(d.mdTables).forEach(g=>(g&&g.rows||[]).forEach(r=>{if(r)n+=fx(r.team)}));
(d&&d.stats||[]).forEach(s=>(s&&s.rows||[]).forEach(r=>{if(Array.isArray(r))r.forEach(c=>{const i=c&&c.i&&c.i[0];if(!i||i.c!=='c'||!i.s)return;const k=WAP.exec(i.s),x=k&&T[k[1]];if(x&&i.a!==x){if(c.t&&c.t===i.a)c.t=x;i.a=x;n++}})}))}catch(e){}return n};
/* المسيرات المحفوظة: الاسم المختصر («Racing»، «Nacional») حسب رقم النادي.
   والمسيرات اللي إجت من ويكيبيديا فيها أرقام أندية غلط (نفس الاسم، نادي ثاني): WR = رقم اللاعب: [[الرقم الغلط، الصح، السنة إذا مش كل المرات]] */
const WR={3098:[[1444,630]],19729:[[1444,630]],7871:[[1444,630,2000]],17129:[[13505,8023]],29573:[[13505,8023]],1727:[[11855,1755]],3480:[[3612,15541]],262845:[[3612,18487],[15540,9840]],
3849:[[131,3523]],39086:[[131,3523]],7561:[[131,3523]],1667:[[866,982]],9826:[[866,982]],28003:[[9713,69261]],3484:[[17314,218]],68:[[17314,218]],16588:[[18087,3829],[118067,1084]],416090:[[2352,3631]],
215:[[118067,1084]],29559:[[118067,1084]],3230:[[118067,1084]],7663:[[118067,1084]],7914:[[118067,1084]],5917:[[3039,'']]};
const WN={8023:['Al-Ittihad','الاتحاد'],9840:['Al-Shabab','الشباب'],218:['San Jose Earthquakes','سان خوسيه إيرثكويكس'],3829:['CA Fénix','فينيكس الأوروغوياني'],1084:['Málaga CF','مالاغا'],3631:['CF América','كلوب أمريكا'],'':['AFC Eskilstuna','إيه إف سي إسكيلستونا']};
window.__TMCARF=M=>{try{if(M&&typeof M==='object')for(const k in M){const e=M[k];if(!e||!e.st||!e.st.length)continue;const w=e.src==='tm'?null:WR[String(k).replace(/^p:?/,'')];
for(const s of e.st){if(!s||!s.id)continue;
if(w){const r=w.find(r=>String(r[0])===String(s.id)&&(!r[2]||+s.y===r[2]));if(r){s.id=String(r[1]);const q=T[r[1]]?[T[r[1]],F[T[r[1]]]]:WN[r[1]];if(q){s.n=q[0];if(s.a)s.a=q[1]}}}
const x=T[s.id];if(x&&s.n!==x){s.n=x;if(s.a)s.a=F[x]}}}}catch(e){}return M};
})();
