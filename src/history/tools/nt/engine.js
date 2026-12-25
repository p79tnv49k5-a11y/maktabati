// قواعد اللفظ (بتنحط بـnametok.js)
const nz=s=>String(s||'').toLowerCase().replace(/ø/g,'o').replace(/æ/g,'ae').replace(/ß/g,'ss').replace(/ł/g,'l').replace(/đ/g,'d').replace(/ı/g,'i').replace(/œ/g,'oe').replace(/ð/g,'d').replace(/þ/g,'th').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z]/g,'');
function lang2(o){const l=String(o).toLowerCase();
if(/[ışğ]/.test(l)||/oglu$/.test(l))return 'tr';
if(/[łńśźżąę]/.test(l)||(/(usz|asz|osz|esz)$|szk|cz(?!yk$)/.test(l)&&!/[áéíóúőűöü]/.test(l))||/(wicz|czyk|czak|[cdl]ski|wski|yński|arz)$/.test(l)||/^(sz|prz|krz|trz|grz)/.test(l))return 'pl';
if(/[ěřůťďľĺŕý]/.test(l)||/[aeiouy][cs]ek$/.test(l)||/(ček|šek|čik|šik|ský|nský)$/.test(l))return 'cz';
if(/[šžčćđ]/.test(l)||/(v|j|n|s|t|d|k|l|r|z|c|m|b|p|g|h|f)ic$/.test(l))return 'sl';
if(/(skyi|skiy|skyy|skij|sky|skii|enko|chuk|chyk|yev|eev|iev|nyi|nyy|lyi|tskiy|shvili|dze|ukh|ykh|[bcdfghklmnprstvz]ov|[bcdfghklmnprstvz]ev|ovyi)$/.test(l))return 'ru';
if(/[øåæ]/.test(l)||/(sson|[^aeiou]sen|gaard|qvist|quist|str[oö]m|lund|dahl|holm|vik|rud|stad|hjelm|bäck|skog|moen|aas)$/.test(l))return 'sc';
if(/[ãõ]/.test(l)||/[aeiou](nho|nha|lho|lha)s?$|(eiro|eira|eiros|inho|eida|eido|eixo)/.test(l))return 'pt';
if(/[äöüß]/.test(l)||/sch|tz$|(mann|berger|hauser|bauer|stein|steiner|hofer|huber|gruber|dorfer|macher|hauer|hage|brecht|hardt|feld|stadt|wald|bach|lich|rich|burger|inger|linger)$/.test(l))return 'de';
if(/ñ/.test(l)||/([aeiou][^aeiou]+ez|[aeiou][^aeiou]*illo|illa|uez|ales|ado|edo|ajo|ejo|uela)$/.test(l))return 'es';
if(/[èêâîôûœëï]/.test(l)||/(eau|eaux|oux|ois|oix|ault|aud|aux|ier|iere|gny|gnon|illon|eux|ieu|quet|guet|chet|ouet|chard|nard|lard|bert|ouf)$/.test(l))return 'fr';
if(/cch|cci|zz|gg[ie]|gli[^s]?|gn[aeio]$|(etti|etto|ello|elli|ucci|acci|occhi|aghi|ighi|iero|iello|azzo|ozzi|oli|ari|oni|ini)$/.test(l))return 'it';
if(/(ij|aa|uy|uij|eij|oud)|(sma|stra|inga|huis|kx|aert|aerts|mans|broek|dijk|veld|horst|sluis)$/.test(l))return 'nl';
if(/[áéíóú]/.test(l))return 'es';
return 'en'}
const C2='bcdfghjklmnpqrstvwxz';
const SUF=[[/(o|e)vi[cčć]$/,m=>(m[1]==='o'?'و':'ي')+'فيتش'],[/i[cčć]$/,'يتش','sl'],[/ich$/,'يتش','sl ru'],[/(?:skyi|skiy|skyy|skij|sky|skii|ski|ský)$/,'سكي'],[/(?:yi|iy|yy|ij|ý)$/,'ي','ru pl cz'],[/shvili$/,'شفيلي'],[/dze$/,'دزه'],[/o[gğ]lu$/,' أوغلو'],[/[cč]ek$/,'تشيك','cz'],[/[sš]ek$/,'شيك','cz'],[/s?son$/,'سون','sc en de'],[/s?sen$/,'سن','sc nl de en'],[/(?:gaard|gård)$/,'غارد'],[/bergh?$/,'بيرغ'],[/burgh?$/,'بورغ'],[/steiner$/,'شتاينر'],[/stein$/,'شتاين','de en'],[/(?:str[oö]m|strøm)$/,'ستروم'],[/meyer$|meier$|maier$|mayer$|mayr$/,'ماير'],
[/ière$|iere$/,'يير','fr'],[/ier$/,'ييه','fr'],[/(?:quet|ket)$/,'كيه','fr'],[/guet$/,'غيه','fr'],[/chet$/,'شيه','fr'],[/ouet$/,'ويه','fr'],[/(?:eaux|eau|ault|aud|aux|ot)$/,'و','fr'],[/oux$/,'و','fr'],[/ois$|oix$/,'وا','fr'],[/eux$/,'و','fr'],[/ieu$/,'يو','fr'],[/gny$/,'ني','fr'],[/gnon$/,'نيون','fr'],[/illon$/,'يون','fr'],[/([hnl])ard$/,m=>(m[1]==='h'?'':m[1]==='n'?'ن':'ل')+'ار','fr'],[/bert$/,'بير','fr'],
[/eiros$/,'يروس'],[/eiro$/,'يرو'],[/eira$/,'يرا'],[/eida$/,'يدا'],[/inho$/,'ينيو'],[/inha$/,'ينيا'],[/ão$/,'او'],[/ões$/,'ويس'],[/ães$/,'ايس'],
[/illo$/,'يو','es'],[/illa$/,'يا','es'],[/ez$/,'يز'],
[/ers$/,'رز','en nl'],[/([bcdfghjklmnprstvwz])er$/,'~ر','en de nl sc'],[/ey$/,'ي'],[/([nmlrdbgv])s$/,'~ز','en']];
// [نص, عربي, اللي قبله, اللي بعده, لغات]
const RU=[['tsch','تش',0,0,'de'],['schw','شف',0,0,'de'],['sch','سك',0,0,'it nl'],['sch','ش'],['cch','ك'],['chr','كر'],['tch','تش'],['tsh','تش'],['ch','خ',/[aou]$/,0,'de'],['ch','ش',/[eiäöüylrn]$/,0,'de'],['ch','ش',0,0,'fr pt'],['ch','ك',0,/^[ei]/,'it'],['ch','خ',0,0,'pl cz nl'],['ch','تش'],['sh','ش'],['ph','ف'],['kh','خ'],['gh','غ'],['zh','ج'],['dj','ج'],['th','ث',0,/^$/,'en'],['th','ت'],['dh','د'],['rh','ر'],['ckx','كس'],['ck','ك'],['cz','تش',0,0,'pl'],['sz','ش',0,0,'pl'],['rz','ج',0,0,'pl'],['ts','تس'],['tz','تس'],['qu','ك',0,/^[eiy]/],['qu','كو'],
['cci','تشي',0,0,'it'],['cce','تشي',0,0,'it'],['zz','تز',0,0,'it'],['ggi','جي',0,/^$/,'it'],['ggi','ج',0,/^[aou]/,'it'],['gge','جي',0,0,'it'],['gli','لي',0,0,'it'],['gn','ني',0,/^[aou]/,'it fr'],['gn','ن',0,/^[ei]/,'it fr'],['sci','شي',0,0,'it'],['sce','شي',0,0,'it'],['c','تش',0,/^[ei]/,'it'],['g','ج',0,/^[ei]/,'it fr'],
['gu','غ',0,/^[eiy]/,'es pt fr it en sl'],['g','خ',0,/^[ei]/,'es'],
['eu','وي',0,0,'de'],['äu','وي',0,0,'de'],['eij','اي'],['ij','اي',0,0,'nl'],['oei','وي'],['oe','و'],['ui','وي',0,0,'nl'],['uy','وي'],['eau','و'],['oux','و',0,/^$/],['oi','وا',0,0,'fr'],['ou','و'],['oo','و'],['aa','ا'],['ee','ي'],['uu','و'],['ie','ي'],['ei','ي',0,0,'pt'],['ay','اي'],['ai','اي'],['ei','اي'],['ey','اي'],['eu','و'],['oy','وي'],['oi','وي'],['au','او'],['aw','او'],['ow','او',0,/^$/],['ew','يو'],['lh','لي',0,0,'pt'],['nh','ني',0,0,'pt'],
['ll','ي',0,0,'es'],['ñ','ني'],['ç','تش',0,0,'tr sl'],['ç','س'],['c','ج',0,0,'tr'],['ş','ش'],['š','ش'],['ś','ش'],['ž','ج'],['ź','ز'],['ż','ج'],['č','تش'],['ć','تش'],['ć','تش'],['đ','ج'],['ğ',''],['ı','ي'],['ń','ن'],['ł','ل'],['ř','ر'],['ě','ي'],['ů','و'],['ö','و'],['ü','و'],['ø','و'],['å','و'],['æ','ي'],['ä','ي',0,0,'de sc'],['ß','س'],
['c','تس',0,0,'sl pl cz ru'],['c','س',0,/^[eiy]/],['x','ش',0,0,'pt'],['x','كس'],['j','خ',0,0,'es'],['j','ي',0,0,'de sl nl sc pl cz ru'],['j','ي',/[bcfghklmnprstvz]$/],['j','ج'],['w','ف',0,0,'de pl nl'],['w','و'],['z','تس',0,0,'de'],['h','',/[aeiouäöü]$/,/^[^aeiouäöü]/,'de sc'],['v','ف',0,0,'']];
const ONE={a:'ا',b:'ب',c:'ك',d:'د',e:'ي',f:'ف',g:'غ',h:'ه',i:'ي',j:'ج',k:'ك',l:'ل',m:'م',n:'ن',o:'و',p:'ب',q:'ك',r:'ر',s:'س',t:'ت',u:'و',v:'ف',w:'و',x:'كس',y:'ي',z:'ز'};
const KEEP='ñçşšśžźżčćđğıńłřěůöüøåæäßãõý';
function word2(o,hint){let lg=lang2(o);if(lg==='en'&&hint)lg=hint;
let s=Array.from(String(o).toLowerCase()).map(c=>KEEP.indexOf(c)>=0?c:c.normalize('NFD').replace(/[\u0300-\u036f]/g,'')).join('').replace(/[^a-zñçşšśžźżčćđğıńłřěůöüøåæäßãõý]/g,'');
if(!s)return '';let tail='';
const accE=/[éêè]$/i.test(o);
for(const [re,out,L] of SUF){if(L&&(' '+L+' ').indexOf(' '+lg+' ')<0)continue;const m=re.exec(s);if(!m)continue;if(m.index<2)continue;if(typeof out==='function'){tail=out(m);s=s.slice(0,m.index)}else if(out[0]==='~'){tail=out.slice(1);s=s.slice(0,m.index+1)}else{tail=out;s=s.slice(0,m.index)}break}
s=s.replace(/ã/g,'a').replace(/õ/g,'o').replace(/ý/g,'y');
const out=[];let i=0;const n=s.length;
while(i<n){const pre=s.slice(0,i),rest=s.slice(i);let hit=0;
if(i===0){const v=s[0],nx=s[1]||'',n2=s[2]||'';
if(rest.slice(0,2)==='st'&&lg==='de'){out.push('شت');i=2;continue}if(rest.slice(0,2)==='sp'&&lg==='de'){out.push('شب');i=2;continue}
if(/^(ai|ay|ei|ey)/.test(rest)){out.push('أي');i=2;continue}if(/^au/.test(rest)){out.push('أو');i=2;continue}if(/^(ou|oo|oe)/.test(rest)){out.push('أو');i=2;continue}if(/^aa/.test(rest)){out.push('آ');i=2;continue}if(/^eu/.test(rest)){out.push(lg==='de'?'أوي':'أو');i=2;continue}
if('aäå'.indexOf(v)>=0){out.push('أ');i=1;continue}if(v==='e'||v==='i'){const cv=C2.indexOf(nx)>=0&&'aeiouy'.indexOf(n2)>=0&&n2;out.push(v==='i'?(cv?'إي':'إ'):(cv&&'dvkmtzsj'.indexOf(nx)>=0?'إي':'إ'));i=1;continue}if('oöø'.indexOf(v)>=0||'uü'.indexOf(v)>=0){out.push('أو');i=1;continue}}
for(const r of RU){if(rest.indexOf(r[0])!==0)continue;if(r[4]!=null&&r[4]!==''&&(' '+r[4]+' ').indexOf(' '+lg+' ')<0)continue;if(r[2]&&!r[2].test(pre))continue;if(r[3]&&!r[3].test(rest.slice(r[0].length)+(tail?'#':'')))continue;out.push(r[1]);i+=r[0].length;hit=1;break}
if(hit)continue;
const c=s[i];
if(c==='e'&&i===n-1&&!tail&&n>3&&!accE&&!/[aeiouy]$/.test(pre)){if(lg==='de'){out.push('ه');i++;continue}if(lg==='en'||lg==='fr'||lg==='nl'){i++;continue}}
if(c==='h'&&i>0&&lg==='fr'){i++;continue}
const a=ONE[c]||'';if(a&&out.length&&out[out.length-1]===a&&'اويي'.indexOf(a)<0){i++;continue}
out.push(a);i++}
return (out.join('')+tail).replace(/يي+/g,'ي').replace(/وو+/g,'و').replace(/اا+/g,'ا').trim()}
module.exports={nz,lang2,word2};
