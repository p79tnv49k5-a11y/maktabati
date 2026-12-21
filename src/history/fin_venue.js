// ===== 🏟 جدول «كل النهائيات» بالإحصائيات: البطل والوصيف + الملعب والدولة بدل البيت والضيف =====
// ملاعب النهائيات من الخبرة (مرجحة): دوري الأبطال 1956–2026، الأوروبي 1998–2026 (قبل كان ذهاب وإياب)، الكونفرنس 2022–2026.
// كأس العالم واليورو من stad.js (window.__TMVN). الباقي: ملعب النهائي من المباريات المجموعة إذا موجودة.
const FV_C = { FR: ['فرنسا', '🇫🇷'], ES: ['إسبانيا', '🇪🇸'], BE: ['بلجيكا', '🇧🇪'], DE: ['ألمانيا', '🇩🇪'], WDE: ['ألمانيا الغربية', '🇩🇪'], SC: ['إسكتلندا', '🏴󠁧󠁢󠁳󠁣󠁴󠁿'], CH: ['سويسرا', '🇨🇭'], NL: ['هولندا', '🇳🇱'], EN: ['إنجلترا', '🏴󠁧󠁢󠁥󠁮󠁧󠁿'], AT: ['النمسا', '🇦🇹'], IT: ['إيطاليا', '🇮🇹'], PT: ['البرتغال', '🇵🇹'], YU: ['يوغوسلافيا', '🇷🇸'], GR: ['اليونان', '🇬🇷'], TR: ['تركيا', '🇹🇷'], RU: ['روسيا', '🇷🇺'], WA: ['ويلز', '🏴󠁧󠁢󠁷󠁬󠁳󠁿'], UA: ['أوكرانيا', '🇺🇦'], HU: ['المجر', '🇭🇺'], DK: ['الدنمارك', '🇩🇰'], SE: ['السويد', '🇸🇪'], IE: ['أيرلندا', '🇮🇪'], RO: ['رومانيا', '🇷🇴'], PL: ['بولندا', '🇵🇱'], AZ: ['أذربيجان', '🇦🇿'], AL: ['ألبانيا', '🇦🇱'], CZ: ['التشيك', '🇨🇿'], UY: ['الأوروغواي', '🇺🇾'], BR: ['البرازيل', '🇧🇷'], CL: ['تشيلي', '🇨🇱'], MX: ['المكسيك', '🇲🇽'], AR: ['الأرجنتين', '🇦🇷'], US: ['أمريكا', '🇺🇸'], JP: ['اليابان', '🇯🇵'], ZA: ['جنوب أفريقيا', '🇿🇦'], QA: ['قطر', '🇶🇦'] };
const FV_CL = '1956|بارك دي برانس — باريس|FR;1957|سانتياغو برنابيو — مدريد|ES;1958|هيسل — بروكسل|BE;1959|نيكارشتاديون — شتوتغارت|WDE;1960|هامبدن بارك — غلاسكو|SC;1961|فانكدورف — برن|CH;1962|الملعب الأولمبي — أمستردام|NL;1963|ويمبلي — لندن|EN;1964|البراتر — فيينا|AT;1965|سان سيرو — ميلانو|IT;1966|هيسل — بروكسل|BE;1967|الملعب الوطني — لشبونة|PT;1968|ويمبلي — لندن|EN;1969|سانتياغو برنابيو — مدريد|ES;1970|سان سيرو — ميلانو|IT;1971|ويمبلي — لندن|EN;1972|دي كاوب — روتردام|NL;1973|ملعب النجم الأحمر — بلغراد|YU;1974|هيسل — بروكسل (النهائي والإعادة)|BE;1975|بارك دي برانس — باريس|FR;1976|هامبدن بارك — غلاسكو|SC;1977|الأولمبيكو — روما|IT;1978|ويمبلي — لندن|EN;1979|الملعب الأولمبي — ميونخ|WDE;1980|سانتياغو برنابيو — مدريد|ES;1981|بارك دي برانس — باريس|FR;1982|دي كاوب — روتردام|NL;1983|الملعب الأولمبي — أثينا|GR;1984|الأولمبيكو — روما|IT;1985|هيسل — بروكسل|BE;1986|رامون سانشيز بيزخوان — إشبيلية|ES;1987|البراتر — فيينا|AT;1988|نيكارشتاديون — شتوتغارت|WDE;1989|كامب نو — برشلونة|ES;1990|البراتر — فيينا|AT;1991|سان نيكولا — باري|IT;1992|ويمبلي — لندن|EN;1993|الملعب الأولمبي — ميونخ|DE;1994|الملعب الأولمبي — أثينا|GR;1995|إرنست هابل — فيينا|AT;1996|الأولمبيكو — روما|IT;1997|الملعب الأولمبي — ميونخ|DE;1998|أمستردام أرينا — أمستردام|NL;1999|كامب نو — برشلونة|ES;2000|ستاد دو فرانس — سان دوني (باريس)|FR;2001|سان سيرو — ميلانو|IT;2002|هامبدن بارك — غلاسكو|SC;2003|أولد ترافورد — مانشستر|EN;2004|أرينا أوف شالكه — غيلسنكيرشن|DE;2005|أتاتورك الأولمبي — إسطنبول|TR;2006|ستاد دو فرانس — سان دوني (باريس)|FR;2007|الملعب الأولمبي — أثينا|GR;2008|لوجنيكي — موسكو|RU;2009|الأولمبيكو — روما|IT;2010|سانتياغو برنابيو — مدريد|ES;2011|ويمبلي — لندن|EN;2012|أليانز أرينا — ميونخ|DE;2013|ويمبلي — لندن|EN;2014|ملعب النور (دا لوز) — لشبونة|PT;2015|الملعب الأولمبي — برلين|DE;2016|سان سيرو — ميلانو|IT;2017|ملعب الألفية — كارديف|WA;2018|الملعب الأولمبي — كييف|UA;2019|واندا متروبوليتانو — مدريد|ES;2020|ملعب النور (دا لوز) — لشبونة|PT;2021|ملعب الدراغاو — بورتو|PT;2022|ستاد دو فرانس — سان دوني (باريس)|FR;2023|أتاتورك الأولمبي — إسطنبول|TR;2024|ويمبلي — لندن|EN;2025|أليانز أرينا — ميونخ|DE;2026|بوشكاش أرينا — بودابست|HU';
const FV_EL = '1998|بارك دي برانس — باريس|FR;1999|لوجنيكي — موسكو|RU;2000|باركن — كوبنهاغن|DK;2001|فيستفالن شتاديون — دورتموند|DE;2002|دي كاوب — روتردام|NL;2003|الملعب الأولمبي (لا كارتوخا) — إشبيلية|ES;2004|أوليفي — غوتنبرغ|SE;2005|جوزيه ألفالادي — لشبونة|PT;2006|فيليبس شتاديون — آيندهوفن|NL;2007|هامبدن بارك — غلاسكو|SC;2008|ملعب مدينة مانشستر — مانشستر|EN;2009|شكري سراج أوغلو — إسطنبول|TR;2010|فولكسبارك — هامبورغ|DE;2011|أفيفا — دبلن|IE;2012|الملعب الوطني — بوخارست|RO;2013|أمستردام أرينا — أمستردام|NL;2014|ملعب يوفنتوس — تورينو|IT;2015|الملعب الوطني — وارسو|PL;2016|سانت ياكوب بارك — بازل|CH;2017|فريندز أرينا — سولنا (ستوكهولم)|SE;2018|بارك أولمبيك ليونيه — ليون|FR;2019|الملعب الأولمبي — باكو|AZ;2020|راين إنرجي — كولن|DE;2021|ملعب غدانسك — غدانسك|PL;2022|رامون سانشيز بيزخوان — إشبيلية|ES;2023|بوشكاش أرينا — بودابست|HU;2024|أفيفا — دبلن|IE;2025|سان ماميس — بلباو|ES;2026|ملعب بشكتاش — إسطنبول|TR';
const FV_UECL = '2022|أرينا كومباتاري — تيرانا|AL;2023|إيدن أرينا — براغ|CZ;2024|أوباب أرينا — أثينا|GR;2025|ملعب فروتسواف — فروتسواف|PL;2026|ريد بول أرينا — لايبزيغ|DE';
const FV_WC = { 1930: 'UY', 1934: 'IT', 1938: 'FR', 1950: 'BR', 1954: 'CH', 1958: 'SE', 1962: 'CL', 1966: 'EN', 1970: 'MX', 1974: 'WDE', 1978: 'AR', 1982: 'ES', 1986: 'MX', 1990: 'IT', 1994: 'US', 1998: 'FR', 2002: 'JP', 2006: 'DE', 2010: 'ZA', 2014: 'BR', 2018: 'RU', 2022: 'QA', 2026: 'US' };
const FV_EU = { 1960: 'FR', 1964: 'ES', 1968: 'IT', 1972: 'BE', 1976: 'YU', 1980: 'IT', 1984: 'FR', 1988: 'WDE', 1992: 'SE', 1996: 'EN', 2000: 'NL', 2004: 'PT', 2008: 'AT', 2012: 'UA', 2016: 'FR', 2020: 'EN', 2024: 'DE' };
const fvParse = s => { const o = {}; s.split(';').forEach(x => { const [y, v, c] = x.split('|'); o[y] = [v, c]; }); return o; };
const FV = { CL: fvParse(FV_CL), EL: fvParse(FV_EL), UECL: fvParse(FV_UECL) };
const FV_TWO = { EL: 1997 }; // الأوروبي لحد 1997 ذهاب وإياب
function fvComp(d) { const id = String(d.meta.id || ''); const al = TM_ALIAS()[id] || id; return al === 'EPL' ? 'CL' : al === 'UEFA' ? 'EL' : al; }
function fvYear(t) { t = String(t || '').trim(); let m = t.match(/^(\d{2})\/(\d{2})$/); if (m) { const a = +m[1]; return (a > 30 ? 1900 : 2000) + a + 1; } m = t.match(/^(\d{4})\/(\d{2,4})$/); if (m) return +m[1] + 1; m = t.match(/\b(18|19|20)\d{2}\b/); return m ? +m[0] : 0; }
function fvVenue(d, y) {
  const K = fvComp(d); let v = null;
  if (FV[K] && FV[K][y]) { const [n, c] = FV[K][y]; v = { n, c }; }
  else if (K === 'FIWC' || K === 'EURO') { const V = window.__TMVN && window.__TMVN[K]; const yy = K === 'EURO' && y === 2021 ? 2020 : y; if (V && V[yy]) v = { n: V[yy], c: (K === 'FIWC' ? FV_WC : FV_EU)[yy] || '' }; }
  else if (FV_TWO[K] && y && y <= FV_TWO[K]) v = { n: 'ذهاب وإياب (ملعب كل فريق)', c: '' };
  if (!v) { try { const c = KO.cache.get(d.meta.id); const r = c && c.rows.find(x => fvYear(x.y) === y); const t = r && r.R && r.R[9] && r.R[9].ties && r.R[9].ties[0]; if (t && t.st) v = { n: t.st, c: '' }; } catch (e) {} }
  return v;
}
function fvRes(t) { t = String(t || ''); const m = t.match(/(\d+)\s*:\s*(\d+)/); if (!m) return null; const pen = /pens|pen\.|i\.e\.|n\.e\.|elfm/i.test(t), aet = /aet|n\.v|extra|a\.e\.t/i.test(t); return { a: +m[1], b: +m[2], pen, aet }; }
// النهائي بينفتح جوّا المكتبة من المباريات المجموعة (نفس عرض المباراة: أحداث وتشكيلات)
const FVM = new Map(), FVO = new Set();
const fvRid = v => { const m = String(v || '').match(/spielbericht\/(\d+)/) || String(v || '').match(/^\s*(\d{5,})\s*$/); return m ? m[1] : ''; };
async function fvLoadM(d, y, rid, tms) {
  if (FVM.has(rid) && FVM.get(rid) !== 'none') return; FVM.set(rid, 'loading');
  const id = d && d.meta && d.meta.id; let got = null;
  const nz = x => String(x || '').toLowerCase().normalize('NFD').replace(/[^a-z]/g, ''); const T = (tms || []).map(nz).filter(Boolean); const okT = m => !T.length || [m.home, m.away].some(s => { const a = nz(s && s.name); return a && T.some(b => a.includes(b) || b.includes(a)); });
  const hit = dd => ((dd && dd.matches) || []).find(m => (fvRid(m.url) === rid || fvRid(m.id) === rid || String(m.id || '') === rid) && okT(m));
  try { if (cur && cur.data) got = hit(cur.data); } catch (e) {}
  if (!got && id) { const L = lib.filter(x => x.data && x.data.meta && x.data.meta.id === id && !(cur && x.key === cur.key)).map(x => ({ x, dz: Math.abs((parseInt(x.data.meta.season, 10) || 0) - ((+y || 0) - 1)) })).sort((a, b) => a.dz - b.dz).slice(0, 3);
    for (const o of L) { try { const r = await idb.get(o.x.key); got = hit(r && r.data); if (got) break; } catch (e) {} } }
  FVM.set(rid, got || 'none'); if (tab === 'stats') render();
}
// البطل عاليمين دايمًا: إذا البطل كان الضيف، بنقلب المباراة للعرض بس (الفرق، النتيجة، الأحداث، التشكيلات)
function fvWinRight(m, wn) {
  const nz = x => String(x || '').toLowerCase().normalize('NFD').replace(/[^a-z]/g, ''); const w = nz(wn), a = nz(m && m.away && m.away.name), hn = nz(m && m.home && m.home.name);
  if (!w || !a || !(a.includes(w) || w.includes(a)) || (hn && (hn.includes(w) || w.includes(hn)))) return m;
  const sw = v => v === 'a' ? 'h' : v === 'away' ? 'home' : v === 'home' ? 'away' : 'a', rv = x => Array.isArray(x) && x.length === 2 ? [x[1], x[0]] : x, fl = A => Array.isArray(A) ? A.map(e => Object.assign({}, e, { side: sw(e.side) })) : A;
  const sc = m.score ? Object.assign({}, m.score) : m.score; if (sc) ['ft', 'ht', 'pen', 'et', 'agg'].forEach(k => { if (sc[k]) sc[k] = rv(sc[k]); });
  return Object.assign({}, m, { home: m.away, away: m.home, score: sc, lineups: m.lineups ? Object.assign({}, m.lineups, { home: m.lineups.away, away: m.lineups.home }) : m.lineups, goals: fl(m.goals) || [], cards: fl(m.cards) || [], subs: fl(m.subs) || [], shootout: fl(m.shootout) });
}
function fvTable(d, s) {
  if (String(s.key) !== 'alleEndspiele') return null;
  const rows = s.rows.map(r => {
    const tm = []; let sea = null, res = null;
    r.forEach(c => { if (!c) return; const h0 = String(c.h || ''); if (/\/(verein|nationalmannschaft)\//.test(h0) && c.t && !tm.some(x => x.t === c.t)) tm.push(c); else if (/spielbericht/.test(h0)) res = c; else if (!sea && /^\s*(\d{2}\/\d{2}|\d{4}(\/\d{2,4})?)\s*$/.test(c.t || '')) sea = c; });
    const cr = r.filter(c => c && !c.t && (c.i || []).length);
    if (tm.length < 2 || !res) return null;
    const R = fvRes(res.t); let w = 0;
    if (R && R.b > R.a) w = 1;
    const y = fvYear(sea && sea.t);
    return { sea, y, W: tm[w], L: tm[1 - w], cW: cr[w] || null, cL: cr[1 - w] || null, res, R, sc: R ? (w ? R.b + '–' + R.a : R.a + '–' + R.b) : String(res.t || ''), v: fvVenue(d, y) };
  }).filter(Boolean);
  if (rows.length < s.rows.length * .6) return null;
  const tn = c => { try { return koTm({ name: c.t }) || c.t; } catch (e) { return c.t; } };
  const crestEl = c => { const i = c && (c.i || [])[0]; return i ? h('img', { class: 'fv-cr', src: (d.assets && d.assets[i.s]) || i.s, alt: '', loading: 'lazy', referrerpolicy: 'no-referrer' }) : null; };
  const item = o => {
    const cc = o.v && o.v.c && FV_C[o.v.c];
    const tag = o.R && (o.R.pen ? 'ترجيح' : o.R.aet ? 'تمديد' : '');
    const yr = o.y ? String(o.y) : (o.sea && o.sea.t) || '';
    return [h('div', { class: 'fv-h' }, o.sea && o.sea.h ? h('a', { class: 'lk', href: o.sea.h, target: '_blank', rel: 'noopener' }, bdi(yr)) : bdi(yr),
      h('span', { class: 'fv-v' }, o.v ? ['🏟 ', bdi(o.v.n)] : h('span', { class: 'muted' }, '🏟 —'), cc ? h('span', { class: 'fv-c' }, ' · ' + cc[1] + ' ' + cc[0]) : null)),
    h('div', { class: 'fv-r' },
      h('div', { class: 'fv-t w' }, crestEl(o.cW), h('b', null, bdi(tn(o.W))), h('span', { class: 'fv-ok' }, ' 🏆')),
      h('div', { class: 'fv-s' }, h('a', { class: 'lk', href: o.res.h, onclick: e => { const rid = fvRid(o.res.h); if (!rid) return; e.preventDefault(); if (FVO.has(rid)) FVO.delete(rid); else { FVO.add(rid); fvLoadM(d, o.y, rid, [o.W && o.W.t, o.L && o.L.t]); } render(); } }, h('bdi', { dir: 'rtl' }, o.sc)), tag ? h('small', null, tag) : null),
      h('div', { class: 'fv-t' }, crestEl(o.cL), h('span', null, bdi(tn(o.L))))), fvOpenBox(o)];
  };
  const fvOpenBox = o => { const rid = fvRid(o.res.h); if (!rid || !FVO.has(rid)) return null; const m = FVM.get(rid);
    if (!m || m === 'loading') return h('div', { class: 'muted small fv-m' }, '⏳ بدوّر على المباراة بالمواسم المحفوظة…');
    if (m === 'none') return h('div', { class: 'muted small fv-m' }, 'هالنهائي مش مجموع بالمكتبة لسا. اجمع موسمه من «مباريات البطولات»، أو ', h('a', { class: 'lk', href: o.res.h, target: '_blank', rel: 'noopener' }, 'افتحه بترانسفيرماركت'), '.');
    try { const mid = m.id || m.url || (m.home.name + m.away.name + m.date); open.add(mid); return h('div', { class: 'fv-m matches' }, matchCard(fvWinRight(m, o.W && o.W.t))); } catch (e) { return h('div', { class: 'muted small fv-m' }, '⚠️ ما قدرت أعرض المباراة'); } };
  const known = rows.filter(o => o.v && o.v.c).length;
  const css = h('style', null, '.fv-l .fv-h{display:flex;flex-wrap:wrap;gap:4px 10px;align-items:baseline;padding:8px 2px 2px;border-top:1px solid var(--line)}.fv-l .fv-h>a,.fv-l .fv-h>bdi{font-weight:800;color:var(--accent)}.fv-l .fv-v{font-size:14px}.fv-l .fv-c{white-space:nowrap;font-weight:700}.fv-l .fv-r{display:grid;grid-template-columns:1fr auto 1fr;gap:8px;align-items:center;padding:4px 2px 10px}.fv-l .fv-t{display:flex;align-items:center;gap:5px;min-width:0;opacity:.8}.fv-l .fv-t.w{opacity:1}.fv-l .fv-cr{width:22px;height:22px;object-fit:contain;flex:none}.fv-l .fv-s{text-align:center;font-weight:800;font-variant-numeric:tabular-nums;white-space:nowrap;font-size:15px}.fv-l .fv-s small{display:block;font-weight:600;font-size:11px;opacity:.7}.fv-l .fv-s a{cursor:pointer}.fv-l .fv-m{margin:0 0 12px}');
  return h('div', { class: 'fv-l' }, css,
    h('div', { class: 'muted small', style: 'margin:0 0 6px' }, '🏟 الملعب والدولة معروفين لـ' + known + ' من ' + rows.length + ' نهائي (من خبرتي = مرجحة). البطل على اليمين 🏆 والوصيف على الشمال. اكبس النتيجة عشان تفتح المباراة هون.'),
    ...rows.map(item).flat());
}
// 🎧 قارئ جداول الأشخاص بالسنين (زي «المدربون الفائزون باللقب»): من تحت لفوق، الاسم والسنة بس
function fvReadBtn(d, s) {
  const RD = window.__TMREAD; if (!RD || !RD.play) return null;
  const pick = r => { let p = null, y = null; r.forEach((c, i) => { if (!c) return; const h0 = String(c.h || ''); if (!p && c.t && /\/(trainer|spieler)\//.test(h0)) p = c; if (!y && /^\s*(\d{2}\/\d{2}|\d{4}(\/\d{2,4})?)\s*$/.test(c.t || '')) y = c; }); return p && y ? { p, y } : null; };
  const ok = s.rows.map(pick).filter(Boolean); if (ok.length < 3 || ok.length < s.rows.length * .6) return null;
  const nm = n => { try { return koAr(n) || n; } catch (e) { return n; } };
  return h('button', { class: 'btn sm', title: 'بيقرا من الأقدم (تحت) للأحدث (فوق): السنة والاسم بس', onclick: ev => {
    const sec = ev.target.closest('section'); const trs = sec ? [...sec.querySelectorAll('tbody tr')] : [];
    const P = []; s.rows.forEach((r, i) => { const o = pick(r); if (!o) return; const y = fvYear(o.y.t) || o.y.t; P.push({ t: y + '، ' + nm(o.p.t), el: trs[i] || null }); });
    P.reverse(); if (P.length) RD.play(P, { title: '🎧 ' + (s.title || s.key) });
  } }, '🎧 اسمع (من الأقدم)');
}
// 🔎 بحث سريع بالإحصائيات: بيفلتر الجداول وبيلاقي لوحات الأرقام التاريخية (أنجح المدربين، الهداف التاريخي…)
const fvNorm = t => String(t || '').toLowerCase().replace(/[\u064b-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/(^|\s)ال/g, '$1').replace(/[^\u0600-\u06ffa-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim().split(' ').map(w => w.length > 4 ? w.replace(/(ون|ين|ات)$/, '') : w).join(' ');
let FV_Q = '';
function fvSearch() {
  const inp = h('input', { type: 'search', class: 'fv-q', placeholder: '🔎 دوّر بالإحصائيات (مثلًا: أنجح المدربين، هداف، نهائيات)', value: FV_Q });
  const res = h('div', { class: 'fv-qr' });
  const run = () => {
    FV_Q = inp.value; const q = fvNorm(FV_Q).split(' ').filter(Boolean); const root = inp.getRootNode(); const app = root.querySelector ? root : document;
    const hit = t => { const n = fvNorm(t); return q.every(w => n.includes(w)); };
    const chips = [...app.querySelectorAll('.statchips .chip')].filter(c => !c.closest('.ko')); chips.forEach(c => { c.style.display = !q.length || hit(c.textContent) ? '' : 'none'; });
    [...app.querySelectorAll('.statchips .catlbl')].filter(c => !c.closest('.ko')).forEach(l => { let n = l.nextElementSibling, any = false; while (n && !n.classList.contains('catlbl')) { if (n.style.display !== 'none') any = true; n = n.nextElementSibling; } l.style.display = any ? '' : 'none'; });
    const P = q.length ? [...app.querySelectorAll('.th-p')].filter(p => { const t = p.querySelector('.th-t'); return t && hit(t.textContent); }) : [];
    const K = q.length && hit('مدربين النهائي نص ربع دور 16 اقصائيه وصيف') ? app.querySelector('.ko') : null;
    const n = chips.filter(c => c.style.display !== 'none').length;
    res.replaceChildren(...(q.length ? [h('span', { class: 'muted small' }, n + ' جدول' + (P.length ? ' · ' + P.length + ' لوحة' : '')),
      ...P.map(p => h('button', { class: 'chip', onclick: () => { p.scrollIntoView({ behavior: 'smooth', block: 'center' }); p.classList.add('fv-fl'); setTimeout(() => p.classList.remove('fv-fl'), 1600); } }, '📜 ' + p.querySelector('.th-t').textContent)),
      K ? h('button', { class: 'chip', onclick: () => K.scrollIntoView({ behavior: 'smooth' }) }, '👔 الأدوار الإقصائية') : null,
      n === 1 && !P.length ? h('button', { class: 'chip', onclick: () => chips.find(c => c.style.display !== 'none').click() }, 'افتح ⬅️') : null].filter(Boolean) : []));
  };
  inp.addEventListener('input', run); setTimeout(run, 60);
  const css = h('style', null, '.fv-q{width:100%;font-size:16px;padding:9px 12px;border:1px solid var(--line);border-radius:12px;background:var(--surface);color:var(--ink);margin:6px 0 4px}.fv-qr{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:0 0 4px}.fv-fl{outline:3px solid var(--accent);outline-offset:2px;transition:outline .3s}');
  return h('div', null, css, inp, res);
}
// 📊 «أكثر اللاعبين وصولًا للنهائي» (اسم صفحة endspielteilnehmer الصح — هي لاعبين مش منتخبات) + إحصائية محسوبة «أكثر المنتخبات/الأندية وصولًا للنهائي» من جدول «كل النهائيات» (طلب المستخدم 20/12). ما بنغيّر الملف المحفوظ.
function fvStats(d) {
  const S = d.stats.map(x => String(x.key) === 'endspielteilnehmer' ? Object.assign({}, x, { title: 'أكثر اللاعبين وصولًا للنهائي' }) : x);
  const A = d.stats.find(x => String(x.key) === 'alleEndspiele');
  if (!A || !(A.rows || []).length) return S;
  const T = new Map(); let nat = 0;
  A.rows.forEach(r => {
    const tm = []; let sea = null, res = null;
    r.forEach(c => { if (!c) return; const h0 = String(c.h || ''); if (/\/(verein|nationalmannschaft)\//.test(h0) && c.t && !tm.some(x => x.t === c.t)) tm.push(c); else if (/spielbericht/.test(h0)) res = c; else if (!sea && /^\s*(\d{2}\/\d{2}|\d{4}(\/\d{2,4})?)\s*$/.test(c.t || '')) sea = c; });
    if (tm.length < 2 || !res) return; const R = fvRes(res.t); if (!R) return;
    const cr = r.filter(c => c && !c.t && (c.i || []).length);
    const w = R.b > R.a ? 1 : 0; const y = fvYear(sea && sea.t) || (sea && sea.t) || '';
    tm.slice(0, 2).forEach((c, k) => { if (/nationalmannschaft/.test(c.h || '')) nat++; const id = (String(c.h || '').match(/\/(?:verein|nationalmannschaft)\/(\d+)/) || [])[1] || c.t; const o = T.get(id) || { c: { t: (() => { try { return koTm({ name: c.t }) || c.t; } catch (e) { return c.t; } })(), h: c.h, i: (cr[k] && cr[k].i) || c.i || [] }, f: 0, w: 0, l: 0, yw: [], yl: [] }; o.f++; if (k === w) { o.w++; o.yw.push(y); } else { o.l++; o.yl.push(y); } T.set(id, o); });
  });
  if (!T.size) return S;
  const L = [...T.values()].sort((a, b) => b.f - a.f || b.w - a.w || a.l - b.l);
  const yy = a => a.filter(Boolean).sort((p, q) => (+p || 0) - (+q || 0)).join('، ');
  const tt = nat > T.size ? 'أكثر المنتخبات وصولًا للنهائي' : 'أكثر الأندية وصولًا للنهائي';
  const V = { key: '__finTeams', title: tt, cat: A.cat || '', ord: (A.ord || 22) - 0.5, headers: ['#', nat > T.size ? 'المنتخب' : 'النادي', 'نهائيات', 'فوز', 'خسارة', 'سنين الفوز', 'سنين الخسارة'],
    rows: L.map((o, i) => [{ t: String(i + 1) }, o.c, { t: String(o.f) }, { t: String(o.w) }, { t: String(o.l) }, { t: yy(o.yw) || '—' }, { t: yy(o.yl) || '—' }]), url: A.url || '' };
  const ix = S.findIndex(x => String(x.key) === 'endspielteilnehmer'); if (ix >= 0 && S[ix].ord != null) V.ord = S[ix].ord + 0.5;
  return S.concat([V]);
}
