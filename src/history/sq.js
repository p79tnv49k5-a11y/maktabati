// ===== 🧠 تبويب «اختبار» الجديد: أسئلة القصص لكل نسخ البطولة + أسئلة ذكية من الإحصائيات، بطريقة تحدي 30 =====
// بالترتيب (من الأقدم) أو عشوائي، تلميح بالكلمات المفتاحية، 👁 الجواب ← ✅/❌، ⏱ مؤقت اختياري، 🔁 أغلاطي بس، 📋 كل الأسئلة، 🎧 اسمع.
const SQ = { y0: 0, y1: 0, deck: null, key: '', i: 0, show: 0, ok: 0, bad: 0, streak: 0, best: 0, mode: 'ord', kind: 'all', y: '', list: 0, tmr: 0, hint: 0, wrongOnly: 0, timer: null, ext: null, extKey: '' };
const sqNorm = t => String(t || '').replace(/[\u064b-\u0652\u0640؟?!.،,«»"]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/\s+/g, ' ').trim();
const sqHash = t => { let x = 0; const s = sqNorm(t); for (let i = 0; i < s.length; i++) x = (x * 31 + s.charCodeAt(i)) | 0; return (x >>> 0).toString(36); };
const sqStore = () => { try { return JSON.parse(localStorage.getItem('tmSQ1') || '{}') || {}; } catch (e) { return {}; } };
const sqMark = (K, id, ok) => { try { const S = sqStore(); const o = S[K] = S[K] || { w: [] }; o.w = o.w.filter(x => x !== id); if (!ok) o.w.push(id); if (o.w.length > 600) o.w = o.w.slice(-600); localStorage.setItem('tmSQ1', JSON.stringify(S)); } catch (e) {} };

// 🖼 صور أصحاب الجواب: من ويكيبيديا على جهاز المستخدم (صفحة لاعب/مدرب بس)، كاش tmSQph1. ولا صورة بتنحفظ بالريبو.
const SQPH = (() => { try { return JSON.parse(localStorage.getItem('tmSQph1') || '{}') || {}; } catch (e) { return {}; } })();
function sqWiki(name, lang) {
  name = String(name || '').trim(); if (!name || name.length < 4) return Promise.resolve(''); const ck = lang + ':' + name;
  if (ck in SQPH) return Promise.resolve(SQPH[ck]);
  const re = lang === 'ar' ? /لاعب|مدرب|حارس|كرة القدم/ : /football|soccer/i;
  const url = 'https://' + lang + '.wikipedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrlimit=4&prop=pageimages|description&piprop=thumbnail&pithumbsize=200&pilicense=any&gsrsearch=' + encodeURIComponent(name);
  return fetch(url).then(r => r.json()).then(j => { const P = Object.values((j && j.query && j.query.pages) || {}).sort((a, b) => (a.index || 0) - (b.index || 0)); const g = P.find(p => p.thumbnail && re.test(p.description || '')); const u = g ? g.thumbnail.source : ''; SQPH[ck] = u; try { localStorage.setItem('tmSQph1', JSON.stringify(SQPH)); } catch (e) {} return u; }).catch(() => '');
}
// أسماء الأشخاص بالجواب (لأسئلة «مين…» عن لاعب/مدرب/هداف بس، مش فرق ولا ملاعب)
function sqPeople(q) {
  const Q = String(q.q || ''); const P = /هداف|مدرب|درّب|درب|سجّل|سجل|لاعب|حارس|قائد|طرد|صنع/.test(Q); if (!P && !/^مين/.test(Q) || !P && /البطل|بطل|الوصيف|الفرق|فريق|منتخب|نادي|ملعب|نتيجة|وين|أي سنة|كم /.test(Q) || /الفرق|نتيجة|ملعب|وين|أي سنة|كم /.test(Q)) return [];
  return String(q.a || '').split(/[،,·\/]| و(?=[^\s]{2,} )/).map(x => x.replace(/\(.*?\)/g, '').split(/—|-|:/)[0].replace(/[0-9٠-٩'’]+/g, '').trim()).filter(x => /^[\u0600-\u06FFa-zA-Z .]+$/.test(x) && x.split(/\s+/).length <= 4 && x.length >= 4).slice(0, 3);
}

// 📸 أول إشي من صور المكتبة نفسها: لاعبين البطولة (مسجلين ونهائيات وهدافين، tcCollect) ← صورهم المحفوظة (__TMPHID)، ومدربين الأدوار الإقصائية والأرقام ← __TMCOPH
const SQIX = {};
function sqIndex(d) {
  const id = d && d.meta && d.meta.id; if (!id) return Promise.resolve(null); if (SQIX[id]) return SQIX[id];
  return SQIX[id] = (async () => {
    const F = new Map(), Ln = new Map(); const put = (en, o) => { const a = sqNorm(typeof koAr === 'function' ? koAr(en) : en); const e = sqNorm(en); [a, e].forEach(k => { if (k && !F.has(k)) F.set(k, o); }); const l = a.split(' ').pop(); if (l && l.length >= 3) { const pr = Ln.get(l); Ln.set(l, Ln.has(l) && (!pr || pr.n !== o.n) ? null : o); } };
    try { if (typeof tcCollect === 'function') (await tcCollect(d)).forEach(p => put(p.name, { n: p.name, id: p.id })); } catch (e) {}
    try { const c = KO.cache.get(id); (c && c.rows || []).forEach(r => Object.values(r.R || {}).forEach(x => (x && x.ties || []).forEach(t => [t.W, t.L].forEach(z => { if (z && z.co) put(z.co, { n: z.co, c: 1 }); })))); } catch (e) {}
    try { const H0 = await histLoad(d); const st = H0.st.erfolgreicheTrainer; if (st) histRows(st).forEach(o => o.name && put(o.name, { n: o.name, c: 1 })); } catch (e) {}
    return { F, Ln };
  })();
}
async function sqLocal(d, nms) {
  if (!nms.length) return []; const X = await sqIndex(d); if (!X) return []; const out = [];
  for (const n of nms) {
    const k = sqNorm(n); const o = X.F.get(k) || X.Ln.get(k.split(' ').pop()); if (!o) continue;
    let u = '';
    try { if (o.c) u = window.__TMCOPH ? await window.__TMCOPH(o.n, false) : ''; else if (window.__TMPHID) { const r = await window.__TMPHID([{ id: o.id, name: o.n }]); u = r[o.id] || ''; } } catch (e) {}
    if (u) out.push(u);
  }
  return out;
}
try { window.__SQDBG = async n => { const X = await sqIndex(cur.data); return { F: X ? X.F.size : -1, hit: X ? (X.F.get(sqNorm(n)) || X.Ln.get(sqNorm(n).split(' ').pop()) || null) : null, sample: X ? [...X.F.keys()].slice(0, 6) : [] }; }; } catch (e) {}
function sqComp(d) { try { const H = window.__TMED; return H && H.comp ? H.comp(d.meta) : ''; } catch (e) { return ''; } }
function sqDeck(d) {
  const H = window.__TMED, K = sqComp(d); const E = H && H.edst ? H.edst() : {}; const C = K && E[K]; if (!C) return { K, Q: [], C: null };
  const lab = y => { try { return C.yr ? String(C.yr(+y)) : String(y); } catch (e) { return String(y); } };
  const nmC = C.short || C.name || ''; const Q = []; const seen = new Set();
  const add = (y, q, a, kind, x) => { if (!q || !a) return; const k = sqNorm(q); if (seen.has(k)) return; seen.add(k); Q.push(Object.assign({ id: sqHash(K + '|' + q), y: +y || 0, yl: y ? lab(y) : '', q, a: String(a), kind }, x || {})); };
  Object.keys(C.ed).map(Number).filter(y => y && y <= 2026).sort((a, b) => a - b).forEach(y => {
    const s = C.ed[y]; if (!s) return; const L = lab(y); const kw = (s.kw || []).slice(0, 5);
    (s.qa || []).forEach(([q, a]) => add(y, q, a, 'st', { kw, hk: s.hk || '' }));
    const has = re => (s.qa || []).some(([q]) => re.test(q));
    if (s.c && !has(/مدرب|درّب|درب/)) add(y, 'مين درّب البطل بـ' + nmC + ' ' + L + '؟', s.c, 'nb', { kw, co: s.c });
    if (s.s && !has(/هداف/)) add(y, 'مين كان هداف ' + nmC + ' ' + L + '؟', s.s, 'nb', { kw });
    if (s.f && !has(/نتيجة النهائي|نتيجة نهائي/)) add(y, 'شو كانت نتيجة نهائي ' + nmC + ' ' + L + '؟', s.f, 'nb', { kw });
    if (s.h && /—/.test(s.h) && !has(/ملعب|وين انلعب/)) add(y, 'وين انلعب نهائي ' + nmC + ' ' + L + '؟', String(s.h).replace(/^🏟\s*النهائي:\s*/, ''), 'nb', { kw });
  });
  return { K, Q, C };
}
// أسئلة ذكية من خانات الإحصائيات (الأرقام التاريخية، ملاعب النهائيات، مدربين الأدوار الإقصائية)
async function sqExtra(d) {
  const out = []; const K = sqComp(d); const C = (SQ.deck && SQ.deck.C) || null; const lab = y => { try { return C && C.yr ? String(C.yr(+y)) : String(y); } catch (e) { return String(y); } }; const nm = n => { try { return koAr(n) || n; } catch (e) { return n; } };
  try {
    const H0 = await histLoad(d); const P = (k, f) => { const st = H0.st[k]; if (!st) return; const R = histRows(st).filter(o => o.v != null || k === 'torschuetzenkoenige'); if (R.length) f(R); };
    P('ewigetorschuetzenliste', R => { out.push({ q: 'مين الهداف التاريخي للبطولة؟', a: nm(R[0].name) + ' — ' + R[0].v + ' هدف' }); if (R[1]) out.push({ q: 'مين ثاني هداف تاريخي للبطولة؟', a: nm(R[1].name) + ' — ' + R[1].v + ' هدف' }); if (R.length > 4) out.push({ q: 'عدّ أول 5 هدافين تاريخيين للبطولة', a: R.slice(0, 5).map(o => nm(o.name) + ' ' + o.v).join('، ') }); });
    P('rekordspieler', R => out.push({ q: 'مين أكثر لاعب لعب مباريات بالبطولة؟', a: nm(R[0].name) + ' — ' + R[0].v + ' مباراة' }));
    P('erfolgreicheTrainer', R => out.push({ q: 'مين أكثر مدرب فاز بالبطولة؟', a: R.filter(o => o.v === R[0].v).map(o => nm(o.name)).join('، ') + ' — ' + R[0].v + ' ألقاب', co: R[0].name }));
    P('erfolgreichstespieler', R => out.push({ q: 'مين أكثر لاعب فاز بالبطولة؟', a: R.filter(o => o.v === R[0].v).slice(0, 4).map(o => nm(o.name)).join('، ') + ' — ' + R[0].v + ' ألقاب' }));
  } catch (e) {}
  // ملاعب النهائيات: بأي دولة؟
  try { const T = FV[fvComp(d)]; if (T) { Object.keys(T).map(Number).sort((a, b) => a - b).forEach(y => { const [v, c] = T[y]; const cc = FV_C[c]; if (cc) out.push({ y, q: 'بأي دولة انلعب نهائي ' + lab(y) + '؟', a: cc[1] + ' ' + cc[0] + ' — ' + v }); }); } } catch (e) {}
  // مدربين الوصيف ونص النهائي (لو جمعت المواسم)
  try { const c = KO.cache.get(d.meta.id); (c && c.rows || []).forEach(r => { const f = r.R && r.R[9] && r.R[9].ties && r.R[9].ties[0]; if (f && f.L && f.L.co) out.push({ y: +String(r.y).slice(0, 4) + (/\//.test(r.y) ? 1 : 0), q: 'مين كان مدرب ' + koTm(f.L.t) + ' (الوصيف) بنهائي ' + r.y + '؟', a: koAr(f.L.co), co: f.L.co }); const sf = r.R && r.R[8] && r.R[8].ties; if (sf && sf.length === 2) out.push({ y: +String(r.y).slice(0, 4) + 1, q: 'مين الفرق الأربعة بنص نهائي ' + r.y + '؟', a: sf.map(t => koTm(t.W.t) + ' و' + koTm(t.L.t)).join(' · ') }); }); } catch (e) {}
  return out.map(o => Object.assign({ id: sqHash(K + '|x|' + o.q), y: o.y || 0, yl: o.y ? lab(o.y) : '', kind: 'nb', kw: [] }, o));
}
function sqView(d) {
  const K0 = sqComp(d);
  if (SQ.key !== (cur && cur.key)) { const b = sqDeck(d); SQ.deck = b; SQ.key = cur && cur.key; SQ.i = 0; SQ.show = 0; SQ.ok = SQ.bad = SQ.streak = 0; SQ.ord = null; SQ.ext = null; SQ.y = ''; }
  const B = SQ.deck; if (!B.C) return [h('section', { class: 'card pad muted' }, 'لسا ما في قصص مكتوبة لهالبطولة. الاختبار بيشتغل على البطولات اللي إلها قصص بالمكتبة (كأس العالم، اليورو، الأبطال، الأوروبي، كوبا، أمم أفريقيا، الدوريات الخمس…).')];
  if (!SQ.ext && SQ.extKey !== SQ.key) { SQ.extKey = SQ.key; sqExtra(d).then(x => { SQ.ext = x; SQ.ord = null; if (tab === 'quiz') render(); }).catch(() => { SQ.ext = []; }); }
  const all = B.Q.concat(SQ.ext || []).filter(q => !(window.__TMQHID && window.__TMQHID(q.q)));
  const W = new Set(((sqStore()[K0] || {}).w) || []);
  const rng = (() => { try { return (JSON.parse(localStorage.getItem('tmSQr1') || '{}') || {})[K0] || [0, 0]; } catch (e) { return [0, 0]; } })(); SQ.y0 = rng[0] || 0; SQ.y1 = rng[1] || 0;
  const setR = (a, b) => { try { const o = JSON.parse(localStorage.getItem('tmSQr1') || '{}') || {}; o[K0] = [a, b]; localStorage.setItem('tmSQr1', JSON.stringify(o)); } catch (e) {} SQ.i = 0; SQ.show = 0; SQ.ord = null; render(); };
  const allY = [...new Set(all.filter(q => q.y).map(q => q.y))].sort((a, b) => a - b); const ylab = y => (all.find(q => q.y === y) || {}).yl || String(y);
  let L = all.filter(q => (SQ.kind === 'all' || (SQ.kind === 'st' ? q.kind === 'st' : q.kind === 'nb')) && (!SQ.wrongOnly || W.has(q.id)) && (!q.y || ((!SQ.y0 || q.y >= SQ.y0) && (!SQ.y1 || q.y <= SQ.y1))));
  if (SQ.mode === 'rnd') { if (!SQ.ord || SQ.ord.n !== L.length || SQ.ord.k !== SQ.kind + SQ.wrongOnly) { const ix = L.map((_, i) => i); for (let i = ix.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [ix[i], ix[j]] = [ix[j], ix[i]]; } SQ.ord = { n: L.length, k: SQ.kind + SQ.wrongOnly, ix }; } L = SQ.ord.ix.map(i => L[i]); }
  else L = L.slice().sort((a, b) => (a.y || 9999) - (b.y || 9999));
  if (SQ.i >= L.length) SQ.i = Math.max(0, L.length - 1);
  const css = h('style', null, '.sq .sq-bar{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:4px 0 8px}.sq .sq-bar select{font-size:15px;padding:6px 8px;border:1px solid var(--line);border-radius:10px;background:var(--surface);color:var(--ink)}.sq .sq-card{border-radius:18px;padding:16px;background:linear-gradient(160deg,var(--surface) 0%,var(--surface-2) 100%);border:1px solid var(--line);min-height:240px;display:flex;flex-direction:column;gap:10px}.sq .sq-top{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.sq .sq-y{font-weight:900;font-size:20px;color:var(--accent)}.sq .sq-k{font-size:12px;border-radius:999px;padding:3px 9px;background:var(--surface-2)}.sq .sq-q{font-size:21px;font-weight:800;line-height:1.7}.sq .sq-a{font-size:19px;font-weight:700;line-height:1.7;background:rgba(46,157,91,.12);border-radius:12px;padding:10px 12px;display:flex;gap:10px;align-items:center}.sq .sq-ph{display:flex;gap:6px;flex:none}.sq .sq-ph:empty{display:none}.sq .sq-a img{width:58px;height:58px;border-radius:50%;object-fit:cover;object-position:top;flex:none;background:var(--surface-2)}.sq .sq-h{display:flex;flex-wrap:wrap;gap:6px}.sq .sq-h span{background:var(--surface);border:1px dashed var(--line);border-radius:999px;padding:3px 10px;font-size:13px}.sq .sq-act{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:auto}.sq .sq-act button{font-size:18px;padding:13px 8px;border-radius:14px;font-weight:800}.sq .sq-ok{background:#1e7a3a;color:#fff;border:0}.sq .sq-no{background:#b23b3b;color:#fff;border:0}.sq .sq-nav{display:flex;gap:8px;align-items:center;margin-top:8px}.sq .sq-nav button{flex:1;padding:10px}.sq .sq-pr{height:6px;border-radius:9px;background:var(--surface-2);overflow:hidden;margin:6px 0}.sq .sq-pr i{display:block;height:100%;background:var(--accent)}.sq .sq-sc{display:flex;gap:10px;font-weight:800;flex-wrap:wrap}.sq .edcov{height:110px!important;margin:0!important}.sq .sq-li details{border-bottom:1px solid var(--line);padding:8px 2px}.sq .sq-li summary{font-weight:700;line-height:1.6}.sq .sq-li .sq-ya{font-weight:900;color:var(--accent);padding:10px 2px 2px}.sq .sq-tm{font-variant-numeric:tabular-nums;font-weight:900}.sq .sq-kb{text-align:center;font-size:12px}@media (hover:none) and (pointer:coarse){.sq .sq-kb{display:none}}');
  const sel = (v, opts, on) => h('select', { onchange: e => on(e.target.value) }, opts.map(([k, t]) => h('option', Object.assign({ value: k }, k === v ? { selected: true } : {}), t)));
  const years = [...new Set(L.filter(q => q.y).map(q => q.y))].sort((a, b) => a - b);
  const bar = h('div', { class: 'sq-bar' },
    sel(SQ.mode, [['ord', '📅 بالترتيب'], ['rnd', '🔀 عشوائي']], v => { SQ.mode = v; SQ.i = 0; SQ.show = 0; SQ.ord = null; render(); }),
    sel(SQ.kind, [['all', 'كل الأسئلة'], ['st', '📖 القصص'], ['nb', '📊 أرقام وإحصائيات']], v => { SQ.kind = v; SQ.i = 0; SQ.show = 0; SQ.ord = null; render(); }),
    SQ.mode === 'ord' && years.length > 1 ? sel('', [['', '⏩ روح لسنة…']].concat(years.map(y => [String(y), (L.find(q => q.y === y) || {}).yl || String(y)])), v => { const j = L.findIndex(q => String(q.y) === v); if (j >= 0) { SQ.i = j; SQ.show = 0; render(); } }) : null,
    allY.length > 2 ? sel(String(SQ.y0 || ''), [['', '📅 من أول نسخة']].concat(allY.map(y => [String(y), 'من ' + ylab(y)])), v => setR(+v || 0, SQ.y1 && +v > SQ.y1 ? 0 : SQ.y1)) : null,
    allY.length > 2 ? sel(String(SQ.y1 || ''), [['', 'لآخر نسخة']].concat(allY.filter(y => !SQ.y0 || y >= SQ.y0).map(y => [String(y), 'لـ' + ylab(y)])), v => setR(SQ.y0, +v || 0)) : null,
    h('button', { class: 'btn sm' + (SQ.wrongOnly ? ' pri' : ''), onclick: () => { SQ.wrongOnly = SQ.wrongOnly ? 0 : 1; SQ.i = 0; SQ.show = 0; SQ.ord = null; render(); } }, '🔁 أغلاطي (' + W.size + ')'),
    h('button', { class: 'btn sm' + (SQ.tmr ? ' pri' : ''), onclick: () => { SQ.tmr = SQ.tmr ? 0 : 1; render(); } }, '⏱ 15 ثانية'),
    h('button', { class: 'btn sm' + (SQ.list ? ' pri' : ''), onclick: () => { SQ.list = SQ.list ? 0 : 1; render(); } }, SQ.list ? '🃏 كرت كرت' : '📋 كل الأسئلة'));
  if (!L.length) return [css, h('div', { class: 'sq' }, bar, h('section', { class: 'card pad muted' }, SQ.wrongOnly ? '👏 ما ضل ولا غلط. رجّع «🔁 أغلاطي» وكمّل.' : 'ما في أسئلة بهالاختيار.'))];
  const RD = window.__TMREAD;
  if (SQ.list) {
    const out = []; let ly = null;
    const PE = []; L.forEach((q, i) => { if (q.yl !== ly) { ly = q.yl; out.push(h('div', { class: 'sq-ya' }, q.yl || '📊 عبر التاريخ')); } const sm = h('summary', null, (q.kind === 'st' ? '📖 ' : '📊 ') , bdi(q.q)), dt = h('details', null, sm, h('div', { class: 'sq-a', style: 'margin-top:6px' }, bdi(q.a))); PE.push([q, sm, dt]); out.push(dt); });
    /* 🎧 كل سؤال مربوط بمكانه: الكبس على سؤال وهو شغّال بيقرا من عنده، والجواب بيضوّي السؤال كله */
    const rd = RD && RD.play ? h('button', { class: 'btn sm', onclick: () => RD.play(PE.flatMap(([q, sm, dt]) => [{ t: q.q, el: sm }, { t: 'الجواب: ' + q.a, el: dt }]), { title: '🧠 أسئلة ' + (B.C.short || B.C.name || '') }) }, '🎧 اسمعهم كلهم') : null;
    return [css, h('div', { class: 'sq' }, bar, h('div', { class: 'row' }, h('b', null, L.length + ' سؤال'), h('span', { class: 'spacer' }), h('button', { class: 'btn sm', onclick: e => e.target.closest('.sq').querySelectorAll('details').forEach(x => x.open = true) }, '👁 افتح الأجوبة'), rd), h('section', { class: 'card pad sq-li' }, out))];
  }
  const q = L[SQ.i]; const K = K0;
  if (SQ.timer) { clearInterval(SQ.timer); SQ.timer = null; }
  const tmEl = h('span', { class: 'sq-tm' }); 
  const ans = h('div', { class: 'sq-a' }, bdi(q.a));
  if (SQ.show === 1) { const pv = h('span', { class: 'sq-ph' }); ans.prepend(pv); const addI = u => { if (u && pv.isConnected !== false && pv.children.length < 3 && ![...pv.children].some(i => i.src === u)) pv.append(h('img', { src: u, alt: '', referrerpolicy: 'no-referrer', onerror: function () { this.remove(); } })); };
    const nms = sqPeople(q); const co = q.co && window.__TMCOPH ? window.__TMCOPH(q.co, false).catch(() => '') : Promise.resolve('');
    co.then(u => { if (u) { addI(u); return; } return sqLocal(d, nms).then(us => { us.forEach(addI); if (us.length) return; return (q.co && /[a-z]/i.test(q.co) ? sqWiki(q.co, 'en') : Promise.resolve('')).then(u2 => { if (u2) { addI(u2); return; } return nms.reduce((p, n) => p.then(() => sqWiki(n, 'ar').then(addI)), Promise.resolve()); }); }); }).catch(() => {}); }
  const go = di => { SQ.i = Math.min(L.length - 1, Math.max(0, SQ.i + di)); SQ.show = 0; SQ.hint = 0; render(); };
  const grade = ok => { sqMark(K, q.id, ok); try { const M = window.__TMMISS, nm = (B.C && (B.C.short || B.C.name)) || ''; if (M) { if (ok) M.hit('sq:' + K + ':' + q.id, true); else M.add('sq:' + K + ':' + q.id, { q: [nm, q.yl].filter(Boolean).join(' ') + ' · ' + q.q, a: q.a, src: '🧠 اختبار البطولة', k: K }); } } catch (e) {} if (ok) { SQ.ok++; SQ.streak++; SQ.best = Math.max(SQ.best, SQ.streak); } else { SQ.bad++; SQ.streak = 0; } if (SQ.i < L.length - 1) go(1); else { SQ.show = 2; render(); } };
  let cov = null; if (q.y) { try { const s0 = B.C.ed[q.y]; cov = s0 && window.__TMCOVER ? window.__TMCOVER(Object.assign({}, s0, { comp: B.K, year: q.y })) : null; } catch (e) {} }
  if (SQ.show === 2) return [css, h('div', { class: 'sq' }, bar, h('section', { class: 'card pad', style: 'text-align:center' }, h('div', { style: 'font-size:44px' }, '🏁'), h('div', { style: 'font-size:26px;font-weight:900' }, SQ.ok + ' ✅ · ' + SQ.bad + ' ❌'), h('div', { class: 'muted' }, 'أطول سلسلة صح: 🔥 ' + SQ.best), h('div', { class: 'row', style: 'justify-content:center;margin-top:12px' }, h('button', { class: 'btn pri', onclick: () => { SQ.i = 0; SQ.show = 0; SQ.ok = SQ.bad = SQ.streak = 0; SQ.ord = null; render(); } }, '🔄 من الأول'), W.size ? h('button', { class: 'btn', onclick: () => { SQ.wrongOnly = 1; SQ.i = 0; SQ.show = 0; SQ.ord = null; render(); } }, '🔁 راجع أغلاطي') : null)))];
  try { (window.__TMQR = window.__TMQR || new Map()).set('sq:' + K + ':' + q.id, { q: q.q, a: q.a, c: [(B.C.short || B.C.name || ''), q.yl].filter(Boolean).join(' '), src: '🧠 اختبار البطولة' }); } catch (e) {}
  const card = h('div', { class: 'sq-card', 'data-q30': 'sq:' + K + ':' + q.id },
    h('div', { class: 'sq-top' }, h('span', { class: 'sq-y' }, q.yl || '📊'), h('span', { class: 'sq-k' }, q.kind === 'st' ? '📖 من القصة' : '📊 أرقام'), W.has(q.id) ? h('span', { class: 'sq-k' }, '🔁 غلطت فيه قبل') : null, h('span', { class: 'spacer' }), SQ.tmr && !SQ.show ? tmEl : null),
    SQ.show ? cov : null, q.hk && SQ.show ? h('div', { class: 'muted small' }, bdi(q.hk)) : null,
    h('div', { class: 'sq-q' }, bdi(q.q)),
    SQ.hint && (q.kw || []).length ? h('div', { class: 'sq-h' }, q.kw.map(k => h('span', null, bdi(k)))) : null,
    SQ.show ? ans : null,
    SQ.show ? h('div', { class: 'sq-act' }, h('button', { class: 'sq-ok', onclick: () => grade(1) }, '✅ عرفتها'), h('button', { class: 'sq-no', onclick: () => grade(0) }, '❌ ما عرفتها'))
      : h('div', { class: 'sq-act' }, h('button', { class: 'btn pri', style: 'grid-column:1/-1', onclick: () => { SQ.show = 1; render(); } }, '👁 الجواب')),
    h('div', { class: 'muted small sq-kb' }, '⌨️ → التالي · ← السابق · مسافة أو Enter الجواب · Enter أو ] أو 1 عرفتها · \\ أو 2 ما عرفتها · H تلميح'));
  if (SQ.tmr && !SQ.show) { let t = 15; tmEl.textContent = '⏱ ' + t; SQ.timer = setInterval(() => { if (window.__TMHOLD) return; t--; tmEl.textContent = '⏱ ' + t; if (t <= 0 || !tmEl.isConnected) { clearInterval(SQ.timer); SQ.timer = null; if (tmEl.isConnected) { SQ.show = 1; render(); } } }, 1000); }
  const nav = h('div', { class: 'sq-nav' }, h('button', { class: 'btn', disabled: SQ.i >= L.length - 1, onclick: () => go(1) }, 'التالي ➡️'),
    (q.kw || []).length && !SQ.show && !SQ.hint ? h('button', { class: 'btn', onclick: () => { SQ.hint = 1; render(); } }, '💡 تلميح') : null,
    RD && RD.play ? h('button', { class: 'btn', title: 'بيقرا السؤال وجوابه، ومن هون لآخر الأسئلة', onclick: () => RD.play(L.slice(SQ.i).flatMap(x => [{ t: x.q }, { t: 'الجواب: ' + x.a }]), { title: '🧠 ' + (B.C.short || B.C.name || '') }) }, '🎧') : null,
    h('button', { class: 'btn', disabled: SQ.i === 0, onclick: () => go(-1) }, '⬅️ السابق'));
  // ⌨️ الكيبورد: → التالي، ← السابق، مسافة/Enter/] الجواب، 1/Y/Enter/] عرفتها، 2/N/\ ما عرفتها، H تلميح (مباريات البطولات ما بتاخذ هالأزرار وإنت بالاختبار)
  window.__SQK = { el: card, f: e => {
    const k = e.key;
    if (k === 'ArrowRight') go(1); else if (k === 'ArrowLeft') go(-1);
    else if ((k === ' ' || k === 'Enter') && !SQ.show) { SQ.show = 1; render(); }
    else if (k === ']' && !SQ.show) { SQ.show = 1; render(); }
    else if ((k === '1' || k === 'y' || k === 'Y' || k === 'Enter' || k === ']') && SQ.show === 1) grade(1);
    else if ((k === '2' || k === 'n' || k === 'N' || k === '\\' || k === '[') && SQ.show === 1) grade(0);
    else if ((k === 'h' || k === 'H' || k === 'ت') && !SQ.show && (q.kw || []).length) { SQ.hint = 1; render(); }
    else return; e.preventDefault(); } };
  if (!window.__SQKon) { window.__SQKon = 1; document.addEventListener('keydown', e => { const K = window.__SQK; if (!K || !K.el || !K.el.isConnected || e.metaKey || e.ctrlKey || e.altKey) return; const t = e.target; if (t && (/^(INPUT|SELECT|TEXTAREA)$/.test(t.tagName) || t.isContentEditable)) return; if (t && t.tagName === 'BUTTON' && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); } K.f(e); }); }
  return [css, h('div', { class: 'sq' }, bar,
    h('div', { class: 'sq-sc' }, h('span', null, 'سؤال ' + (SQ.i + 1) + ' / ' + L.length), h('span', { class: 'spacer' }), h('span', null, '✅ ' + SQ.ok), h('span', null, '❌ ' + SQ.bad), h('span', null, '🔥 ' + SQ.streak)),
    h('div', { class: 'sq-pr' }, h('i', { style: 'width:' + Math.round((SQ.i + 1) / L.length * 100) + '%' })),
    card, nav)];
}
function viewQuiz(d) { return sqView(d); }
