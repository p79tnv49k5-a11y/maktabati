/* 🏟 أسماء الملاعب بالعربي + علم البلد + المدينة (طلب المستخدم 23/12) — المفتاح جزء من اسم ترانسفيرماركت بدون تشكيل */
const STV_L = `ewood park|إيوود بارك|بلاكبيرن|gb-eng
vicarage road|فيكاريج رود|واتفورد|gb-eng
carrow road|كارو رود|نوريتش|gb-eng
kenilworth road|كينيلوورث رود|لوتون|gb-eng
the hawthorns|ذا هوثورنز|ويست بروميتش|gb-eng
the valley|ذا فالي|لندن (تشارلتون)|gb-eng
ashton gate|آشتون غيت|بريستول|gb-eng
meadow lane|ميدو لين|نوتنغهام|gb-eng
filbert street|فيلبرت ستريت|ليستر|gb-eng
roker park|روكر بارك|سندرلاند|gb-eng
ayresome park|إيرسوم بارك|ميدلسبره|gb-eng
bramall lane|برامال لين|شيفيلد|gb-eng
portman road|بورتمان رود|إيبسويتش|gb-eng
fratton park|فراتون بارك|بورتسموث|gb-eng
turf moor|تيرف مور|بيرنلي|gb-eng
deepdale|ديبديل|بريستون|gb-eng
bloomfield road|بلومفيلد رود|بلاكبول|gb-eng
gresty road|غريستي رود|كرو|gb-eng
prenton park|برينتون بارك|تشيشاير (ترانمير)|gb-eng
adams park|آدامز بارك|ويكومب|gb-eng
roots hall|روتس هول|ساوثيند|gb-eng
vale park|فيل بارك|ستوك|gb-eng
edgeley park|إيدجلي بارك|ستوكبورت|gb-eng
home park|هوم بارك|بليموث|gb-eng
griffin park|غريفين بارك|لندن (برينتفورد)|gb-eng
pride park|برايد بارك|ديربي|gb-eng
oakwell|أوكويل|بارنسلي|gb-eng
st. mary|سانت ميري|ساوثهامبتون|gb-eng
the dell|ذا ديل|ساوثهامبتون|gb-eng
tynecastle|تاينكاسل|إدنبرة|gb-sct
easter road|إيستر رود|إدنبرة|gb-sct
pittodrie|بيتودري|أبردين|gb-sct
geoffroy|جيفروي غيشار|سانت إتيان|fr
geneve|استاد جنيف|جنيف|ch
hardturm|هاردتورم|زيورخ|ch
rheinstadion|راين ستاديون|دوسلدورف|de
bokelberg|بوكلبيرغ|مونشنغلادباخ|de
bielefelder alm|ألم|بيليفيلد|de
marcello melani|مارتشيلو ميلاني|بيستويا|it
renato dall|ريناتو دالارا|بولونيا|it
ennio tardini|إنيو تارديني|بارما|it
via del mare|فيا ديل ماري|ليتشي|it
balgarska armi|بالغارسكا أرميا|صوفيا|bg
poljud|بوليود|سبليت|hr
idraetsparken|إدرايتسباركن|كوبنهاغن|dk
ullevaal|أوليفول|أوسلو|no
cuauhtemoc|كواوتيموك|بويبلا|mx
gigante de arroyito|خيغانتي دي أرويتو|روساريو|ar
gran parque central|باركي سنترال|مونتيفيديو|uy
defensores del chaco|ديفينسوريس ديل تشاكو|أسونسيون|py
lusail|استاد لوسيل|لوسيل|qa
al bayt|استاد البيت|الخور|qa
khalifa international|استاد خليفة الدولي|الدوحة|qa
education city|استاد المدينة التعليمية|الريان|qa
al thumama|استاد الثمامة|الدوحة|qa
ahmad bin ali|استاد أحمد بن علي|الريان|qa
al janoub|استاد الجنوب|الوكرة|qa
stadium 974|استاد 974|الدوحة|qa
ras abu aboud|استاد 974|الدوحة|qa
jassim bin hamad|استاد جاسم بن حمد|الدوحة|qa
abdullah bin khalifa|استاد عبدالله بن خليفة|الدوحة|qa
luzhniki|لوجنيكي|موسكو|ru
krestovsky|استاد سان بطرسبرغ|سان بطرسبرغ|ru
saint petersburg stadium|استاد سان بطرسبرغ|سان بطرسبرغ|ru
gazprom arena|استاد سان بطرسبرغ|سان بطرسبرغ|ru
fisht|استاد فيشت|سوتشي|ru
kazan arena|كازان أرينا|كازان|ru
otkritie|أوتكريتي أرينا|موسكو|ru
spartak stadium|أوتكريتي أرينا|موسكو|ru
rostov arena|روستوف أرينا|روستوف|ru
samara arena|سامارا أرينا|سامارا|ru
nizhny novgorod|استاد نيجني نوفغورود|نيجني نوفغورود|ru
ekaterinburg arena|إيكاتيرينبرغ أرينا|إيكاتيرينبرغ|ru
central stadium ekaterinburg|إيكاتيرينبرغ أرينا|إيكاتيرينبرغ|ru
mordovia arena|موردوفيا أرينا|سارانسك|ru
volgograd arena|فولغوغراد أرينا|فولغوغراد|ru
kaliningrad|استاد كالينينغراد|كالينينغراد|ru
maracana|الماراكانا|ريو دي جانيرو|br
mario filho|الماراكانا|ريو دي جانيرو|br
mineirao|المينيراو|بيلو هوريزونتي|br
arena de sao paulo|أرينا كورينثيانز|ساو باولو|br
arena corinthians|أرينا كورينثيانز|ساو باولو|br
neo quimica arena|أرينا كورينثيانز|ساو باولو|br
mane garrincha|استاد ماني غارينشا|برازيليا|br
arena fonte nova|أرينا فونتي نوفا|سلفادور|br
castelao|الكاستيلاو|فورتاليزا|br
beira-rio|بيرا ريو|بورتو أليغري|br
arena pernambuco|أرينا بيرنامبوكو|ريسيفي|br
arena da amazonia|أرينا الأمازون|ماناوس|br
arena pantanal|أرينا بانتانال|كويابا|br
arena da baixada|أرينا دا بايشادا|كوريتيبا|br
morumbi|المورومبي|ساو باولو|br
pacaembu|الباكايمبو|ساو باولو|br
soccer city|سوكر سيتي|جوهانسبرغ|za
fnb stadium|سوكر سيتي|جوهانسبرغ|za
ellis park|إليس بارك|جوهانسبرغ|za
green point|استاد كيب تاون|كيب تاون|za
cape town stadium|استاد كيب تاون|كيب تاون|za
moses mabhida|استاد موزيس مابيدا|ديربان|za
nelson mandela bay|استاد نيلسون مانديلا باي|بورت إليزابيث|za
loftus versfeld|لوفتس فيرسفيلد|بريتوريا|za
royal bafokeng|استاد رويال بافوكينغ|روستنبرغ|za
peter mokaba|استاد بيتر موكابا|بولوكواني|za
mbombela|استاد مبومبيلا|نيلسبروت|za
free state stadium|استاد فري ستيت|بلومفونتين|za
olympiastadion berlin|الملعب الأولمبي|برلين|de
olympiastadion munchen|الملعب الأولمبي|ميونخ|de
olympiastadion munich|الملعب الأولمبي|ميونخ|de
allianz arena|أليانز أرينا|ميونخ|de
fussball arena munchen|أليانز أرينا|ميونخ|de
signal iduna|سيغنال إيدونا بارك|دورتموند|de
westfalenstadion|سيغنال إيدونا بارك|دورتموند|de
bvb stadion|سيغنال إيدونا بارك|دورتموند|de
veltins|فيلتنس أرينا|غيلسنكيرشن|de
arena aufschalke|فيلتنس أرينا|غيلسنكيرشن|de
parkstadion|باركشتاديون|غيلسنكيرشن|de
volksparkstadion|فولكس بارك|هامبورغ|de
aol arena|فولكس بارك|هامبورغ|de
deutsche bank park|ملعب فرانكفورت|فرانكفورت|de
commerzbank-arena|ملعب فرانكفورت|فرانكفورت|de
waldstadion|ملعب فرانكفورت|فرانكفورت|de
mercedes-benz arena|مرسيدس بنز أرينا|شتوتغارت|de
gottlieb-daimler|مرسيدس بنز أرينا|شتوتغارت|de
neckarstadion|مرسيدس بنز أرينا|شتوتغارت|de
mhparena|مرسيدس بنز أرينا|شتوتغارت|de
rheinenergie|راين إنيرجي|كولن|de
merkur spiel-arena|ميركور شبيل أرينا|دوسلدورف|de
esprit arena|ميركور شبيل أرينا|دوسلدورف|de
red bull arena (leipzig)|ريد بول أرينا|لايبزيغ|de
zentralstadion|ريد بول أرينا|لايبزيغ|de
borussia-park|بوروسيا بارك|مونشنغلادباخ|de
bayarena|باي أرينا|ليفركوزن|de
weserstadion|فيزر شتاديون|بريمن|de
volkswagen arena|فولكسفاغن أرينا|فولفسبورغ|de
fritz-walter|فريتز فالتر|كايزرسلاوترن|de
frankenstadion|ملعب نورنبيرغ|نورنبيرغ|de
max-morlock|ملعب نورنبيرغ|نورنبيرغ|de
hdi-arena|ملعب هانوفر|هانوفر|de
niedersachsenstadion|ملعب هانوفر|هانوفر|de
heinz von heiden|ملعب هانوفر|هانوفر|de
wembley|ويمبلي|لندن|gb-eng
old trafford|أولد ترافورد|مانشستر|gb-eng
anfield|أنفيلد|ليفربول|gb-eng
goodison|غوديسون بارك|ليفربول|gb-eng
stamford bridge|ستامفورد بريدج|لندن|gb-eng
emirates stadium|ملعب الإمارات|لندن|gb-eng
highbury|هايبري|لندن|gb-eng
etihad|ملعب الاتحاد|مانشستر|gb-eng
city of manchester|ملعب الاتحاد|مانشستر|gb-eng
maine road|مين رود|مانشستر|gb-eng
tottenham hotspur stadium|ملعب توتنهام|لندن|gb-eng
white hart lane|وايت هارت لين|لندن|gb-eng
london stadium|ملعب لندن|لندن|gb-eng
upton park|أبتون بارك|لندن|gb-eng
boleyn ground|أبتون بارك|لندن|gb-eng
villa park|فيلا بارك|برمنغهام|gb-eng
st james' park|سانت جيمس بارك|نيوكاسل|gb-eng
st. james' park|سانت جيمس بارك|نيوكاسل|gb-eng
hillsborough|هيلزبره|شيفيلد|gb-eng
elland road|إيلاند رود|ليدز|gb-eng
molineux|مولينيو|ولفرهامبتون|gb-eng
selhurst|سيلهرست بارك|لندن|gb-eng
craven cottage|كرافن كوتيج|لندن|gb-eng
king power|كينغ باور|ليستر|gb-eng
amex|ملعب أميكس|برايتون|gb-eng
city ground|سيتي غراوند|نوتنغهام|gb-eng
hampden|هامبدن بارك|غلاسكو|gb-sct
celtic park|سلتيك بارك|غلاسكو|gb-sct
ibrox|إيبروكس|غلاسكو|gb-sct
millennium stadium|ملعب الألفية|كارديف|gb-wls
principality stadium|ملعب الألفية|كارديف|gb-wls
stade de france|ستاد دو فرانس|سان دوني (باريس)|fr
parc des princes|حديقة الأمراء|باريس|fr
velodrome|الفيلودروم|مرسيليا|fr
orange velodrome|الفيلودروم|مرسيليا|fr
groupama stadium|ملعب ليون|ليون|fr
parc olympique lyonnais|ملعب ليون|ليون|fr
stade de gerland|جيرلان|ليون|fr
stade de lyon|ملعب ليون|ليون|fr
matmut atlantique|ملعب بوردو|بوردو|fr
stade de bordeaux|ملعب بوردو|بوردو|fr
parc lescure|بارك ليسكور|بوردو|fr
pierre-mauroy|ملعب بيير موروا|ليل|fr
stade de nice|أليانز ريفييرا|نيس|fr
allianz riviera|أليانز ريفييرا|نيس|fr
geoffroy-guichard|جوفروا غيشار|سانت إتيان|fr
stade felix-bollaert|بولارت|لانس|fr
bollaert|بولارت|لانس|fr
stade louis ii|ستاد لويس الثاني|موناكو|mc
stadium municipal toulouse|ملعب تولوز|تولوز|fr
la beaujoire|لا بوجوار|نانت|fr
colombes|ستاد كولومب|باريس|fr
santiago bernabeu|سانتياغو برنابيو|مدريد|es
bernabeu|سانتياغو برنابيو|مدريد|es
camp nou|كامب نو|برشلونة|es
spotify camp nou|كامب نو|برشلونة|es
nou camp|كامب نو|برشلونة|es
estadi olimpic lluis companys|الملعب الأولمبي (مونتجويك)|برشلونة|es
montjuic|الملعب الأولمبي (مونتجويك)|برشلونة|es
civitas metropolitano|ميتروبوليتانو|مدريد|es
riyadh air metropolitano|ميتروبوليتانو|مدريد|es
wanda|ميتروبوليتانو|مدريد|es
vicente calderon|فيسنتي كالديرون|مدريد|es
mestalla|المستايا|فالنسيا|es
ramon sanchez-pizjuan|رامون سانشيز بيزخوان|إشبيلية|es
sanchez-pizjuan|رامون سانشيز بيزخوان|إشبيلية|es
la cartuja|لا كارتوخا|إشبيلية|es
estadio de la cartuja|لا كارتوخا|إشبيلية|es
benito villamarin|بينيتو فيامارين|إشبيلية|es
san mames|سان ماميس|بلباو|es
anoeta|أنويتا|سان سيباستيان|es
reale arena|أنويتا|سان سيباستيان|es
riazor|رياثور|لا كورونيا|es
la ceramica|لا سيراميكا|فياريال|es
el madrigal|لا سيراميكا|فياريال|es
balaidos|بالايدوس|فيغو|es
mendizorroza|منديثوروثا|فيتوريا|es
san siro|سان سيرو|ميلانو|it
giuseppe meazza|سان سيرو|ميلانو|it
stadio olimpico|الملعب الأولمبي|روما|it
stadio olimpico grande torino|ملعب أولمبيكو غراندي تورينو|تورينو|it
olimpico di roma|الملعب الأولمبي|روما|it
allianz stadium|ملعب يوفنتوس|تورينو|it
juventus stadium|ملعب يوفنتوس|تورينو|it
delle alpi|ديلي ألبي|تورينو|it
stadio san nicola|سان نيكولا|باري|it
san paolo|سان باولو (مارادونا)|نابولي|it
diego armando maradona|ملعب مارادونا|نابولي|it
artemio franchi|أرتيميو فرانكي|فلورنسا|it
luigi ferraris|لويجي فيراريس|جنوة|it
marc'antonio bentegodi|بينتيغودي|فيرونا|it
bentegodi|بينتيغودي|فيرونا|it
renato dall'ara|رينادو دالارا|بولونيا|it
gewiss|ملعب أتالانتا|بيرغامو|it
estadio da luz|ملعب النور|لشبونة|pt
estadio do sport lisboa e benfica|ملعب النور|لشبونة|pt
jose alvalade|جوزيه ألفالادي|لشبونة|pt
estadio do dragao|ملعب التنين|بورتو|pt
dragao|ملعب التنين|بورتو|pt
das antas|داس أنتاس|بورتو|pt
jamor|الملعب الوطني (جامور)|لشبونة|pt
johan cruijff|يوهان كرويف أرينا|أمستردام|nl
amsterdam arena|يوهان كرويف أرينا|أمستردام|nl
de kuip|دي كويب|روتردام|nl
feijenoord|دي كويب|روتردام|nl
philips stadion|فيليبس شتاديون|آيندهوفن|nl
olympisch stadion amsterdam|الملعب الأولمبي|أمستردام|nl
king baudouin|الملك بودوان|بروكسل|be
koning boudewijn|الملك بودوان|بروكسل|be
heysel|هيسل|بروكسل|be
ernst happel|إرنست هابل|فيينا|at
prater|إرنست هابل|فيينا|at
wals-siezenheim|ريد بول أرينا|سالزبورغ|at
st. jakob|سانت ياكوب بارك|بازل|ch
wankdorf|فانكدورف|برن|ch
stade de suisse|فانكدورف|برن|ch
letzigrund|ليتسيغروند|زيورخ|ch
parken|باركن|كوبنهاغن|dk
friends arena|فريندز أرينا|ستوكهولم|se
strawberry arena|فريندز أرينا|ستوكهولم|se
rasunda|راسوندا|ستوكهولم|se
ullevi|أوليفي|غوتنبرغ|se
nya ullevi|أوليفي|غوتنبرغ|se
national stadium warsaw|الملعب الوطني|وارسو|pl
stadion narodowy|الملعب الوطني|وارسو|pl
pge narodowy|الملعب الوطني|وارسو|pl
arena gdansk|أرينا غدانسك|غدانسك|pl
polsat plus arena gdansk|أرينا غدانسك|غدانسك|pl
stadion miejski (wroclaw)|ملعب فروتسواف|فروتسواف|pl
tarczynski arena|ملعب فروتسواف|فروتسواف|pl
olimpiyskiy|الملعب الأولمبي|كييف|ua
nsk olimpiyskyi|الملعب الأولمبي|كييف|ua
donbass arena|دونباس أرينا|دونيتسك|ua
ataturk olimpiyat|ملعب أتاتورك الأولمبي|إسطنبول|tr
olimpiyat stadi|ملعب أتاتورك الأولمبي|إسطنبول|tr
ali sami yen|علي سامي يان|إسطنبول|tr
rams park|علي سامي يان|إسطنبول|tr
sukru saracoglu|شكري سراج أوغلو|إسطنبول|tr
vodafone park|فودافون بارك|إسطنبول|tr
besiktas park|فودافون بارك|إسطنبول|tr
tupras|فودافون بارك|إسطنبول|tr
karaiskakis|كارايسكاكيس|بيرايوس|gr
olympic stadium athens|الملعب الأولمبي|أثينا|gr
spyros louis|الملعب الأولمبي|أثينا|gr
oaka|الملعب الأولمبي|أثينا|gr
puskas arena|بوشكاش أرينا|بودابست|hu
nepstadion|ملعب بوشكاش|بودابست|hu
national arena bucharest|الأرينا الوطنية|بوخارست|ro
arena nationala|الأرينا الوطنية|بوخارست|ro
rajko mitic|راييكو ميتيتش (ماراكانا)|بلغراد|rs
crvena zvezda|راييكو ميتيتش (ماراكانا)|بلغراد|rs
maksimir|ماكسيمير|زغرب|hr
fortuna arena|فورتونا أرينا|براغ|cz
eden arena|فورتونا أرينا|براغ|cz
olympic stadium baku|الملعب الأولمبي|باكو|az
baku olympic|الملعب الأولمبي|باكو|az
tofiq bahramov|توفيق بهراموف|باكو|az
aviva stadium|أفيفا|دبلن|ie
lansdowne road|أفيفا|دبلن|ie
windsor park|ويندسور بارك|بلفاست|gb-nir
georgios karaiskakis|كارايسكاكيس|بيرايوس|gr
estadio azteca|استاد أزتيكا|مكسيكو سيتي|mx
azteca|استاد أزتيكا|مكسيكو سيتي|mx
estadio banorte|استاد أزتيكا|مكسيكو سيتي|mx
estadio jalisco|استاد خاليسكو|غوادالاخارا|mx
estadio akron|استاد أكرون|غوادالاخارا|mx
estadio bbva|استاد بي بي في إيه|مونتيري|mx
metlife|ملعب ميتلايف|نيوجيرسي (نيويورك)|us
giants stadium|جاينتس ستاديوم|نيوجيرسي|us
rose bowl|روز بول|باسادينا (لوس أنجلوس)|us
sofi stadium|ملعب سوفاي|لوس أنجلوس|us
at&t stadium|ملعب إيه تي آند تي|دالاس|us
cotton bowl|كوتون بول|دالاس|us
mercedes-benz stadium|مرسيدس بنز ستاديوم|أتلانتا|us
hard rock stadium|هارد روك|ميامي|us
nrg stadium|إن آر جي|هيوستن|us
arrowhead|أروهيد|كانساس سيتي|us
lincoln financial|لينكولن فاينانشال فيلد|فيلادلفيا|us
lumen field|لومن فيلد|سياتل|us
levi's stadium|ليفايز ستاديوم|سانتا كلارا|us
gillette stadium|جيليت|بوسطن|us
foxborough|جيليت|بوسطن|us
soldier field|سولجر فيلد|شيكاغو|us
pontiac silverdome|بونتياك سيلفردوم|ديترويت|us
citrus bowl|سيتروس بول|أورلاندو|us
rfk stadium|آر إف كيه|واشنطن|us
stanford stadium|ستانفورد|كاليفورنيا|us
bmo field|بي إم أو فيلد|تورونتو|ca
bc place|بي سي بليس|فانكوفر|ca
antonio vespucio liberti|المونومنتال|بوينس آيرس|ar
mas monumental|المونومنتال|بوينس آيرس|ar
la bombonera|البومبونيرا|بوينس آيرس|ar
alberto j. armando|البومبونيرا|بوينس آيرس|ar
estadio centenario|سنتيناريو|مونتيفيديو|uy
estadio nacional de chile|الملعب الوطني|سانتياغو|cl
nacional julio martinez|الملعب الوطني|سانتياغو|cl
yokohama|ملعب يوكوهاما الدولي|يوكوهاما|jp
saitama stadium|ملعب سايتاما|سايتاما|jp
seoul world cup|ملعب سيول لكأس العالم|سيول|kr
daegu|ملعب دايغو|دايغو|kr
king fahd|استاد الملك فهد الدولي|الرياض|sa
king abdullah sports city|مدينة الملك عبدالله (الجوهرة)|جدة|sa
al-jawhara|مدينة الملك عبدالله (الجوهرة)|جدة|sa
kingdom arena|المملكة أرينا|الرياض|sa
mrsool park|مرسول بارك|الرياض|sa
al-awwal park|الأول بارك|الرياض|sa
prince faisal bin fahd|استاد الأمير فيصل بن فهد|الرياض|sa
zayed sports city|مدينة زايد الرياضية|أبوظبي|ae
hazza bin zayed|استاد هزاع بن زايد|العين|ae
mohammed bin zayed|استاد محمد بن زايد|أبوظبي|ae
al maktoum|استاد آل مكتوم|دبي|ae
cairo international|استاد القاهرة الدولي|القاهرة|eg
borg el arab|استاد برج العرب|الإسكندرية|eg
grand stade de tanger|ملعب طنجة الكبير|طنجة|ma
ibn batouta|ملعب طنجة الكبير|طنجة|ma
prince moulay abdellah|مجمع الأمير مولاي عبدالله|الرباط|ma
moulay abdellah|مجمع الأمير مولاي عبدالله|الرباط|ma
mohammed v|مركب محمد الخامس|الدار البيضاء|ma
grand stade de marrakech|ملعب مراكش الكبير|مراكش|ma
grand stade d'agadir|ملعب أدرار|أكادير|ma
stade de rades|ملعب رادس|تونس|tn
hammadi agrebi|ملعب رادس|تونس|tn
5 juillet|ملعب 5 جويلية|الجزائر|dz
nelson mandela (baraki)|ملعب نيلسون مانديلا|الجزائر|dz
amman international|استاد عمّان الدولي|عمّان|jo
king abdullah ii|استاد الملك عبدالله الثاني|عمّان|jo
jaber al-ahmad|استاد جابر الأحمد الدولي|الكويت|kw
basra international|استاد البصرة الدولي|البصرة|iq
basra sports city|مدينة البصرة الرياضية|البصرة|iq
sultan qaboos|مجمع السلطان قابوس|مسقط|om
bahrain national|الاستاد الوطني|الرفاع|bh
azadi|استاد آزادي|طهران|ir
camille chamoun|مدينة كميل شمعون الرياضية|بيروت|lb`;
const STV = STV_L.split('\n').map(l => l.split('|')).filter(a => a.length === 4).sort((a, b) => b[0].length - a[0].length);
const stvNz = t => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/ı/g, 'i').replace(/ş/g, 's').replace(/ğ/g, 'g').replace(/ç/g, 'c');
const stvFl = c => { c = String(c || ''); if (c === 'gb-eng') return '🏴\u{E0067}\u{E0062}\u{E0065}\u{E006E}\u{E0067}\u{E007F}'; if (c === 'gb-sct') return '🏴\u{E0067}\u{E0062}\u{E0073}\u{E0063}\u{E0074}\u{E007F}'; if (c === 'gb-wls') return '🏴\u{E0067}\u{E0062}\u{E0077}\u{E006C}\u{E0073}\u{E007F}'; if (c === 'gb-nir') return '🇬🇧'; if (!/^[a-z]{2}$/.test(c)) return ''; return String.fromCodePoint(...[...c.toUpperCase()].map(x => 0x1F1A5 + x.charCodeAt(0))); };
const STVC = new Map();
function stvOf(n) { n = String(n || '').trim(); if (!n) return null; if (STVC.has(n)) return STVC.get(n); const lo = stvNz(n); let r = null; const hit = STV.find(a => { let i = lo.indexOf(a[0]); while (i >= 0) { const b = lo[i - 1] || ' ', e = lo[i + a[0].length] || ' '; if (!/[a-z0-9]/.test(b) && !/[a-z0-9]/.test(e)) return true; i = lo.indexOf(a[0], i + 1); } return false; }); if (hit) r = { n: hit[1], c: hit[2], f: stvFl(hit[3]) }; else if (/[\u0600-\u06ff]/.test(n)) r = { n, c: '', f: '' }; else { let a = ''; try { a = (typeof arNameOf === 'function' && arNameOf(n)) || ''; } catch (e) {} if (!/[\u0600-\u06ff]/.test(a) || /[A-Za-z]/.test(a)) { try { a = (typeof stadAr === 'function' && stadAr(n)) || ''; } catch (e) { a = ''; } } r = { n: /[\u0600-\u06ff]/.test(a) ? a : n, c: '', f: '' }; } STVC.set(n, r); return r; }
// النص الجاهز: «🇶🇦 استاد لوسيل — لوسيل»
function stvT(n, noCity) { const o = stvOf(n); if (!o) return ''; return (o.f ? o.f + ' ' : '') + o.n + (o.c && !noCity ? ' — ' + o.c : ''); }
try { window.__TMSTV = stvT; } catch (e) {}
/* 🗓 صندوق «بنفس الفترة» فوق القصة (البيانات من __TMEDSAME: أرشيف الجوائز أول، وإلا المكتبة والخبرة) */
function smBox(s) { const f = window.__TMEDSAME; if (typeof f !== 'function' || !s || !s.year) return null;
  let op = true; try { op = localStorage.getItem('tmSmOpen') !== '0'; } catch (e) {}
  const im = (u, r) => u ? h('img', { src: u, class: 'smim' + (r ? ' r' : ''), loading: 'lazy', onerror: e => e.currentTarget.remove() }) : null;
  const md = ['🥇', '🥈', '🥉'];
  const line = (m, p, extra) => p ? h('div', { class: 'sml' }, h('span', null, m), im(p.i, p.pp), h('b', null, p.n), p.cl && !extra ? h('span', { class: 'muted small' }, ' (' + p.cl + ')') : null, extra || null) : null;
  const card = (ic, t, kids, cls) => h('div', { class: 'smr' + (cls ? ' ' + cls : '') }, h('div', { class: 'smt' }, h('span', { class: 'smi' }, ic), h('small', null, t)), ...kids.filter(Boolean));
  const body = h('div', null, h('div', { class: 'muted small' }, '⏳ بجيب من الأرشيف…'));
  const d = h('details', { class: 'smb', open: op ? '' : null, ontoggle: e => { try { localStorage.setItem('tmSmOpen', e.currentTarget.open ? '1' : '0'); } catch (x) {} } }, h('summary', null, '🗓 بنفس الفترة', h('span', { class: 'muted small' }, ' · الجوائز الفردية وأبطال الموسم')), body);
  const SK = { FIWC: 'wc', EURO: 'euro', CL: 'cl', EL: 'el', COPA: 'copa', AFCN: 'afcon', AFAC: 'asia', GB1: 'pl', ES1: 'll', IT1: 'sa', L1: 'bl', FR1: 'l1', USC: 'usc', KLUB: 'cwc2', LIB: 'lib', CAFCL: 'accl', AFCL: 'aclc', CWC: 'cwc', IC: 'ic', FAC: 'fac', CGB: 'efl', ARAB: 'arab', GOLD: 'gold' };
  const A = window.__TMAWSAME;
  Promise.resolve().then(() => typeof A === 'function' ? A(s.year, SK[s.comp || s.k] || '') : null).catch(() => null).then(X => {
    if (X && X.html) { const st = h('style', null, X.css + '.smaw.aw{background:transparent;padding:4px 0 6px;max-width:none}.smaw .sec>summary{font-size:15px;padding:8px 10px;margin:6px 0}.smaw .grid{grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:8px}.smaw .card{padding:10px}.smaw .ct{font-size:15px}'); const w = h('div', { class: 'aw smaw' }); w.innerHTML = X.html; body.replaceChildren(st, w, h('div', { class: 'muted small', style: 'margin-top:4px' }, 'من أرشيف الجوائز عندك (' + X.n + ' كرت). اللي مش مجموع بالأرشيف ما بيطلع هون.')); return 'done'; }
    return f(s.comp || s.k, s.year); }).then(R => { if (R === 'done') return;
    if (!R || (!R.L.length && !R.A.length && !(R.RK || []).length)) { d.remove(); return; }
    const ind = (R.RK || []).map(r => card(r.ic, r.t, r.L.map((p, i) => line(r.L.length > 1 ? md[i] : '👑', p && Object.assign({ pp: 1 }, p))), 'sma'));
    const ind0 = R.A.map(o => card(o.ic, o.t, [h('b', null, o.v)], 'sma'));
    const cps = R.L.map(o => card(o.ic, o.t, o.W ? [line('🥇', o.W, o.W.co ? h('span', { class: 'muted small' }, ' · 👔 ' + o.W.co) : null), line('🥈', o.Ru, h('span'))] : [h('div', { class: 'sml' }, h('span', null, '🥇'), h('b', null, String(o.v).split(' · ')[0]), o.co ? h('span', { class: 'muted small' }, ' · 👔 ' + o.co) : null), o.ru ? h('div', { class: 'sml' }, h('span', null, '🥈'), h('span', null, o.ru)) : null]));
    body.replaceChildren(ind.length || ind0.length ? h('div', { class: 'smg' }, ...ind, ...ind0) : '', cps.length ? h('div', { class: 'smg' }, ...cps) : '', h('div', { class: 'muted small', style: 'margin-top:4px' }, (R.RK || []).length ? 'الجوائز والأبطال من أرشيف الجوائز عندك؛ اللي مش بالأرشيف من المكتبة أو خبرتي (مرجحة).' : 'الجوائز من خبرتي = مرجحة. اجمع أرشيف الجوائز عشان تطلع المراكز والصور.'));
  }).catch(() => d.remove());
  return [h('style', null, '.smb{margin:8px 0;border:1px solid #e6d8a8;background:#fffaf0;border-radius:12px;padding:6px 10px}.smb summary{font-weight:800;cursor:pointer;padding:4px 0}.smg{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:6px;margin-top:6px}.sma{background:#fff3c9!important}.smr{background:#fff;border:1px solid #efe3bd;border-radius:10px;padding:6px 8px}.smt{display:flex;gap:6px;align-items:center;margin-bottom:3px}.smt small{color:#7a6a3a;font-size:12.5px}.smi{font-size:17px}.sml{display:flex;gap:6px;align-items:center;flex-wrap:wrap;font-size:14.5px;line-height:1.5;margin:2px 0}.smim{width:24px;height:24px;object-fit:contain;border-radius:4px;background:#fff}.smim.r{border-radius:50%;object-fit:cover}'), d]; }
