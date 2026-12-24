// ===== 👔 مدربين الأدوار الإقصائية عبر المواسم (النهائي، نص النهائي، ربع النهائي، دور 16) =====
// بينحقن جوّا عارض البطولات قبل viewStats. بيقرا كل مواسم نفس البطولة المحفوظة بالمكتبة (idb.get) ويبني:
// لكل موسم ولكل دور: الطرفين، مدرب كل طرف (من تشكيلة المباراة)، النتيجة (أو المجموع)، ومين تأهل/فاز.
// الفايز بالدور = الفريق اللي ظهر بالدور اللي بعده (أدق إشي)، وإلا من النتيجة/الترجيح/المجموع.
const KOC_R = [[9, '🏆 النهائي', 'النهائي'], [8, 'نص النهائي', 'نص النهائي'], [7, 'ربع النهائي', 'ربع النهائي'], [6, 'دور الـ16', 'دور الـ16'], [5, 'دور الـ32', 'دور الـ32']];
const KOC_RE = [[/^final$|^finale$|^final\b|^endspiel/i, 9], [/semi|halbfinale/i, 8], [/quarter|viertelfinale/i, 7], [/round of 16|last 16|achtelfinale|1\/8/i, 6], [/round of 32|last 32|\bro32\b|sechzehntelfinale|1\/16|dieciseisavos|seizi[eè]mes|sedicesimi/i, 5]];
const koRank = m => { const r = String((m && m.round) || '').trim(); if (/third|3rd|place|platz/i.test(r)) return 0; for (const [re, o] of KOC_RE) if (re.test(r)) return o; return 0; };
const KO = { cache: new Map(), st: new Map(), open: new Set() };
const koAr = n => { n = String(n || '').trim(); if (!n) return ''; let a = ''; try { a = arNameOf(n) || autoAr(n) || ''; } catch (e) {} return /[\u0600-\u06ff]/.test(a) ? a : n; };
const koTm = t => { const n = tname(t); let a = ''; try { a = (window.__CLUBAR && window.__CLUBAR(n)) || arTeam(n) || ''; } catch (e) {} if (/[\u0600-\u06ff]/.test(a) && !/[A-Za-z]/.test(a)) return a; const b = n.replace(/\b(FC|CF|AC|AS|SC|SL|SS|SSC|AFC|CD|UD|SD|RC|RCD|OGC|PSV|FK|SK|NK|KV|IF|BK|SV|VfB|VfL|TSG|1\.\s?FC|CA|SE|EC|CR|SA|US|ACF|Calcio|Club|de Futebol)\b\.?/g, ' ').replace(/\s+/g, ' ').trim() || n; const c = koAr(b); return /[A-Za-z]/.test(c) && a && /[\u0600-\u06ff]/.test(a) ? a : c; };
const koCo = (m, k) => { const sd = tkey(m.home) === k ? 'home' : tkey(m.away) === k ? 'away' : ''; const c = sd && m.lineups && m.lineups[sd] && m.lineups[sd].coach; const n = c ? (typeof c === 'string' ? c : c.name || '') : ''; return /[A-Za-z\u00C0-\u024F\u0600-\u06ff]/.test(n) ? n.trim() : ''; };
const koFt = m => { const f = m && m.score && m.score.ft; return Array.isArray(f) && f.length === 2 && f.every(x => x != null && !isNaN(+x)) ? [+f[0], +f[1]] : null; };
const koPen = m => { const p = m && m.score && m.score.pen; return Array.isArray(p) && p.length === 2 && p.every(x => x != null && !isNaN(+x)) ? [+p[0], +p[1]] : null; };
const koAet = m => /aet|n\.\s*v|after extra|a\.e\.t|verl/i.test(String((m && m.score && m.score.text) || ''));
function koYear(meta) { const l = String(meta.seasonLabel || meta.season || ''); const m = l.match(/^(\d{2})\/(\d{2})$/); if (m) { const a = +m[1], c = a > 30 ? 1900 : 2000; return (c + a) + '/' + m[2]; } return l; }
function koSeason(d) {
  const ms = (d.matches || []).filter(m => m && m.home && m.away); const by = { 9: [], 8: [], 7: [], 6: [], 5: [] };
  ms.forEach(m => { const r = koRank(m); if (by[r]) by[r].push(m); });
  // دور الـ32 إذا اسمه مش واضح: مباريات بعد آخر مباراة مجموعات وقبل دور الـ16، وكل وحدة فيها فريق وصل دور الـ16
  if (!by[5].length && by[6].length) { const d16 = by[6].map(m => String(m.date || '')).filter(Boolean).sort()[0] || ''; const T16 = new Set(); by[6].forEach(m => { T16.add(tkey(m.home)); T16.add(tkey(m.away)); });
    const gEnd = ms.filter(m => /group|gruppe|grupo|girone|groupe|matchday|spieltag|league phase/i.test(String(m.round || ''))).map(m => String(m.date || '')).sort().pop() || '';
    const C = d16 && gEnd ? ms.filter(m => !koRank(m) && !/third|3rd|place|platz|group|gruppe|matchday|spieltag|play-?off|qualif/i.test(String(m.round || '')) && String(m.date || '') > gEnd && String(m.date || '') < d16 && (T16.has(tkey(m.home)) || T16.has(tkey(m.away)))) : [];
    if (C.length >= 8) by[5] = C; }
  const inR = r => { const s = new Set(); for (let x = r; x <= 9; x++) (by[x] || []).forEach(m => { s.add(tkey(m.home)); s.add(tkey(m.away)); }); return s; };
  const out = {};
  [9, 8, 7, 6, 5].forEach(r => {
    const L = by[r]; if (!L.length) return; const P = new Map();
    L.forEach(m => { const a = tkey(m.home), b = tkey(m.away); if (!a || !b) return; const k = [a, b].sort().join('|'); if (!P.has(k)) P.set(k, []); P.get(k).push(m); });
    if (r === 9 && P.size > 1) { out[r] = { grp: 1 }; return; }
    const nx = r < 9 ? inR(r + 1) : null; const ties = [];
    P.forEach(legs => {
      legs.sort((x, y) => String(x.date || '').localeCompare(String(y.date || '')));
      const T0 = legs[0].home, T1 = legs[0].away, k0 = tkey(T0), k1 = tkey(T1); const g = { [k0]: 0, [k1]: 0 }, aw = { [k0]: 0, [k1]: 0 }; let played = 0;
      legs.forEach(m => { const f = koFt(m); if (!f || (typeof isPlayed === 'function' && !isPlayed(m))) return; played++; const hk = tkey(m.home), ak = tkey(m.away); g[hk] += f[0]; g[ak] += f[1]; aw[ak] += f[1]; });
      if (!played) return; const last = legs[legs.length - 1]; const pen = koPen(last);
      let w = '', how = '';
      if (nx && (nx.has(k0) !== nx.has(k1))) { w = nx.has(k0) ? k0 : k1; how = 'next'; }
      if (!w) { if (g[k0] !== g[k1]) { w = g[k0] > g[k1] ? k0 : k1; how = 'goals'; } else if (pen && pen[0] !== pen[1]) { w = pen[0] > pen[1] ? tkey(last.home) : tkey(last.away); how = 'pen'; } else if (legs.length === 2 && aw[k0] !== aw[k1]) { w = aw[k0] > aw[k1] ? k0 : k1; how = 'away'; } }
      const coOf = k => { for (let i = legs.length - 1; i >= 0; i--) { const c = koCo(legs[i], k); if (c) return c; } return ''; };
      const side = (t, k) => ({ t, k, co: coOf(k), g: g[k] });
      const A = side(T0, k0), B = side(T1, k1); const W = w === k1 ? B : A, Lz = w === k1 ? A : B;
      const sc = legs.length === 1 ? (() => { const f = koFt(last); const hk = tkey(last.home); return (hk === W.k ? f[0] + '–' + f[1] : f[1] + '–' + f[0]); })() : W.g + '–' + Lz.g;
      const ag = legs.length === 2 && g[k0] === g[k1] && !(pen && pen[0] !== pen[1]) && aw[k0] !== aw[k1];
      ties.push({ W, L: Lz, w: !!w, how, ag, legs: legs.length, sc, pen: pen ? (tkey(last.home) === W.k ? pen[0] + '–' + pen[1] : pen[1] + '–' + pen[0]) : '', aet: legs.length === 1 && koAet(last), st: (last.stadium && last.stadium.name) || '', date: last.date || '', replay: legs.length > 2, ms: legs.map(m => ({ mo: m, d: m.date || '', h: m.home, a: m.away, f: koFt(m), p: koPen(m), x: koAet(m), st: (m.stadium && m.stadium.name) || '', gl: (m.goals || []).filter(g => g && g.p).map(g => ({ k: /^a/.test(String(g.side || '')) ? tkey(m.away) : tkey(m.home), n: g.p.name, pid: String(g.p.id || ''), a: g.a && g.a.name || '', aid: String(g.a && g.a.id || ''), m: g.m || '', og: !!g.og, pen: !!g.pen })) })) });
    });
    if (ties.length) out[r] = { ties };
  });
  return out;
}
// مباريات كل مجموعة بنفس كرت الإقصائيات (الفايز فوق، المسجلين والصناع والمدربين)، مرتبة حسب التاريخ
const koMsOf = m => ({ mo: m, d: m.date || '', h: m.home, a: m.away, f: koFt(m), p: koPen(m), x: koAet(m), st: (m.stadium && m.stadium.name) || '', gl: (m.goals || []).filter(g => g && g.p).map(g => ({ k: /^a/.test(String(g.side || '')) ? tkey(m.away) : tkey(m.home), n: g.p.name, pid: String(g.p.id || ''), a: g.a && g.a.name || '', aid: String(g.a && g.a.id || ''), m: g.m || '', og: !!g.og, pen: !!g.pen })) });
function koTie1(m) { const f = koFt(m); if (!f) return null; const hk = tkey(m.home), ak = tkey(m.away); const H = { t: m.home, k: hk, co: koCo(m, hk), g: f[0] }, A = { t: m.away, k: ak, co: koCo(m, ak), g: f[1] }; const aw = f[1] > f[0]; const W = aw ? A : H, L = aw ? H : A;
  return { W, L, w: f[0] !== f[1], how: 'goals', ag: false, legs: 1, sc: W.g + '–' + L.g, pen: '', aet: false, st: (m.stadium && m.stadium.name) || '', date: m.date || '', replay: false, ms: [koMsOf(m)], grp: 1 }; }
function koGrpMs(dd, gr) { if (!gr || !gr.length) return; const ms = (dd.matches || []).filter(m => { try { return koRank(m) === 0 && koFt(m) && (typeof isPlayed !== 'function' || isPlayed(m)); } catch (e) { return false; } });
  gr.forEach(g => { const T = new Set(g.rows.map(r => tkey(r.team))); g.ms = ms.filter(m => String(m.round || '') === String(g.n) || (T.has(tkey(m.home)) && T.has(tkey(m.away)) && !/final|finale|play-?off|ko|knock/i.test(String(m.round || '')))).sort((a, b) => String(a.date || '').localeCompare(String(b.date || ''))).map(koTie1).filter(Boolean); }); }
function koGroups(dd) {
  const slim = rows => (rows || []).map((r, i) => ({ rank: r.rank || i + 1, team: r.team, pts: r.pts, gd: r.gd, pl: r.played })).filter(r => r.team);
  const names = (dd.rounds || []).map(r => r.name).filter(n => { try { return groupFor(dd, n); } catch (e) { return false; } });
  if (names.length) return names.map(n => ({ n, rows: slim(groupFor(dd, n).rows) })).filter(g => g.rows.length);
  try { return computedGroups(dd).map(g => ({ n: g.name, rows: slim(g.rows) })); } catch (e) { return []; }
}
async function koBuild(d, prog) {
  const id = d.meta.id, AL = TM_ALIAS(); const same = x => { const i = x && x.data && x.data.meta && x.data.meta.id; return i && (i === id || AL[i] === id || AL[id] === i); };
  const L = lib.filter(same); const sig = id + ':' + L.map(x => x.key + '@' + ((x.data && x.data._t) || '')).sort().join(',');
  const c = KO.cache.get(id); if (c && c.sig === sig) return c;
  const rows = []; let i = 0;
  for (const x of L) {
    i++; if (prog && (i % 3 === 1 || i === L.length)) prog(i, L.length);
    let rec = null; try { rec = (cur && cur.key === x.key) ? cur : await idb.get(x.key); } catch (e) {}
    const dd = rec && rec.data; if (!dd || !dd.matches || !dd.matches.length) continue;
    const s = koSeason(dd); let gr = []; try { gr = koGroups(dd); koGrpMs(dd, gr); } catch (e) {} rows.push({ key: x.key, y: koYear(dd.meta), n: +dd.meta.season || 0, R: s, gr });
    if (i % 4 === 0) await new Promise(r => setTimeout(r, 0));
  }
  rows.sort((a, b) => b.n - a.n); const o = { sig, rows, at: Date.now() }; KO.cache.set(id, o); return o;
}
function koSeedPh(d) {
  try {
    let C = {}, I = {}; try { C = JSON.parse(localStorage.getItem('tmCoachPh1') || '{}') || {}; I = JSON.parse(localStorage.getItem('tmCoachId1') || '{}') || {}; } catch (e) {}
    let ch = 0; (d.stats || []).forEach(s => (s.rows || []).forEach(r => (r || []).forEach(c => { const m = c && c.h && String(c.h).match(/\/trainer\/(\d+)/); if (!m || !c.t) return; const nm = String(c.t).trim(); const ims = [].concat(c.i || [], ...(r.map(z => (z && z.i) || []))); const p = ims.find(q => q && q.c === 'p' && /^https?:/.test(q.s || '')); if (!I[nm]) { I[nm] = m[1]; ch = 1; } if (p && !C[m[1]]) { C[m[1]] = p.s; ch = 1; } })));
    if (ch) { localStorage.setItem('tmCoachId1', JSON.stringify(I)); localStorage.setItem('tmCoachPh1', JSON.stringify(C)); }
  } catch (e) {}
}
function koPh(box, fetchIt, prog) {
  try { if (typeof photoFill === 'function') photoFill(box); } catch (e) {}
  const L = [...box.querySelectorAll('[data-kco]')].filter(e => !e.dataset.ph); if (typeof window.__TMCOPH !== 'function') return Promise.resolve(0);
  const names = [...new Set(L.map(e => e.dataset.kco))]; let n = 0, done = 0;
  const put = (nm, u) => { if (!u) return; n++; box.querySelectorAll('[data-kco]').forEach(e => { if (e.dataset.kco === nm && !e.dataset.ph) { e.dataset.ph = '1'; const im = h('img', { class: 'kph', src: u, alt: '', loading: 'lazy', referrerpolicy: 'no-referrer' }); im.addEventListener('error', () => { im.remove(); }); e.replaceChildren(im); } }); };
  if (!fetchIt) return Promise.all(names.map(nm => window.__TMCOPH(nm, false).then(u => put(nm, u)).catch(() => {}))).then(() => n);
  return names.reduce((p, nm) => p.then(() => { if (KO.stop) return; return window.__TMCOPH(nm, true).then(u => { put(nm, u); done++; if (prog) prog(done, names.length); }).catch(() => { done++; }); }), Promise.resolve()).then(() => n);
}
function koSide(x, win) {
  const co = x.co; return h('div', { class: 'ko-s' + (win ? ' w' : '') },
    h('div', { class: 'ko-t' }, crest(x.t, 22), h('b', { title: tname(x.t) }, koTm(x.t)), win ? h('span', { class: 'ko-ok' }, '✓') : null),
    co ? h('div', { class: 'ko-c' }, h('span', { class: 'ko-phw', 'data-kco': co }, '👔'), h('span', { title: co }, koAr(co))) : h('div', { class: 'ko-c muted' }, '👔 —'));
}
function koTie(t, onlyW) {
  const el = koTie0(t, onlyW); el.style.cursor = 'pointer'; el.onclick = e => koOpen(t, e.currentTarget); return el;
}
function koTie0(t, onlyW) {
  const sc = h('div', { class: 'ko-sc' }, t.sc, t.pen ? h('small', null, 'ترجيح ' + t.pen) : t.aet ? h('small', null, 'بعد التمديد') : t.legs > 1 ? h('small', null, t.replay ? 'بإعادة' : t.ag ? 'مجموع · خارج الأرض' : 'مجموع المباراتين') : null, !t.w ? h('small', null, '⚠️ الفايز مش واضح') : null);
  return h('div', { class: 'ko-row' }, koSide(t.W, t.w), sc, onlyW ? h('span') : koSide(t.L, false));
}
function koLegs(t) {
  const L = (t.ms || []).filter(m => m.f); if (!L.length) return null;
  const dd = s => { const m = String(s || '').match(/(\d{4})-(\d{2})-(\d{2})/); return m ? +m[3] + '/' + +m[2] + '/' + m[1] : String(s || ''); };
  return h('div', { class: 'ko-legs' }, L.map((m, i) => h('div', null, h('span', { class: 'ko-ln' }, L.length > 1 ? (i === 0 ? 'ذهاب' : i === 1 ? 'إياب' : 'إعادة') : '⚽'), ' ', bdi(koTm(m.h)), ' ', h('b', null, m.f[0] + '–' + m.f[1]), ' ', bdi(koTm(m.a)), m.p ? ' (ترجيح ' + m.p[0] + '–' + m.p[1] + ')' : m.x ? ' (تمديد)' : '', h('span', { class: 'muted' }, ' · ' + dd(m.d)), m.st ? h('span', { class: 'muted' }, ' · 🏟 ', h('bdi', null, stvT(m.st))) : null)));
}
// 🗺 خريطة الموسم: دور 16 ← ربع ← نص ← النهائي، كل مواجهة فيها المدربين بصورهم والمسجلين والأسيست
function koOrder(x) {
  const T = r => ((x.R[r] && !x.R[r].grp && x.R[r].ties) || []).slice(); const F = T(9); const cols = { 9: F };
  [8, 7, 6, 5].forEach(r => { const prev = cols[r + 1] || [], pool = T(r), out = [];
    prev.forEach(t => [t.W.k, t.L.k].forEach(k => { const i = pool.findIndex(z => z.W.k === k); if (i >= 0) out.push(pool.splice(i, 1)[0]); }));
    cols[r] = out.concat(pool); });
  return cols;
}
function koGoals(t) {
  const L = []; (t.ms || []).forEach((m, li) => (m.gl || []).forEach(g => L.push(Object.assign({ li }, g))));
  const one = g => h('div', { class: 'kb-g' }, '⚽ ', h('b', { 'data-pid': /^\d+$/.test(g.pid || '') ? g.pid : (g.n ? 'nm_' + g.n : null), 'data-full': g.n }, bdi(koAr(g.n))), g.m ? h('span', { class: 'muted' }, ' ' + g.m + "'") : null, g.pen ? ' (جزاء)' : g.og ? ' (عكسي)' : '', g.a ? h('span', { class: 'kb-as' }, ' 🅰️ ', h('span', { 'data-pid': /^\d+$/.test(g.aid || '') ? g.aid : (g.a ? 'nm_' + g.a : null), 'data-full': g.a }, bdi(koAr(g.a)))) : null);
  const ML = t.ms || []; const nm = li => li === 0 ? 'ذهاب' : li === 1 ? 'إياب' : 'إعادة';
  const side = k => { const G = L.filter(g => g.k === k); if (ML.length < 2) return G.map(one); const out = [];
    ML.forEach((m, li) => { const Gi = G.filter(g => g.li === li); if (!Gi.length) return; const home = tkey(m.h) === k; out.push(h('div', { class: 'kb-lg l' + Math.min(li, 2) }, h('span', { class: 'kb-lp' }, nm(li) + (home ? ' 🏠' : ' ✈️')), Gi.map(one))); });
    return out; };
  return { W: side(t.W.k), L: side(t.L.k), one, L0: L };
}
function koCard(t, r) {
  const row = (x, w) => h('div', { class: 'kb-t' + (w ? ' w' : '') }, crest(x.t, 20), h('b', null, koTm(x.t)), h('span', { class: 'kb-n' }, String(x.g != null && t.legs > 1 ? x.g : (w ? t.sc.split('–')[0] : t.sc.split('–')[1]))));
  const co = x => x.co ? h('div', { class: 'kb-co' }, h('span', { class: 'ko-phw', 'data-kco': x.co }, '👔'), h('span', null, koAr(x.co))) : null;
  const G = koGoals(t); const two = (t.ms || []).length > 1;
  const tag = two ? '🔁 المجموع: ' + koTm(t.W.t) + ' ' + t.sc + ' ' + koTm(t.L.t) + (t.pen ? ' · ترجيح ' + t.pen : t.ag ? ' · بأهداف خارج الأرض' : '') : t.pen ? 'ترجيح ' + t.pen : t.aet ? 'بعد التمديد' : '';
  return h('div', { class: 'kb-c' + (r === 9 ? ' f' : ''), role: 'button', onclick: e => koOpen(t, e.currentTarget) }, row(t.W, 1), co(t.W), !two && G.W.length ? h('div', { class: 'kb-gs' }, G.W) : null, row(t.L, 0), co(t.L), !two && G.L.length ? h('div', { class: 'kb-gs' }, G.L) : null,
    two ? h('div', { class: 'kb-2' }, t.ms.map((m, li) => { const gs = G.L0.filter(g => g.li === li).sort((a, b) => (parseInt(a.m) || 0) - (parseInt(b.m) || 0)); const hk = tkey(m.h);
      const ht = m.mo && m.mo.score && Array.isArray(m.mo.score.ht) ? m.mo.score.ht : null; const col = k => { const L = gs.filter(g => g.k === k); return h('div', { class: 'kb-gc' }, L.map(G.one)); };
      return h('div', { class: 'kb-box l' + Math.min(li, 2) }, h('div', { class: 'kb-bh' }, h('span', { class: 'kb-lp' }, li === 0 ? 'ذهاب' : li === 1 ? 'إياب' : 'إعادة'), h('span', { class: 'spacer' }), m.d ? h('small', { class: 'muted' }, String(m.d).slice(0, 10)) : null),
        h('div', { class: 'kb-bs' }, h('span', { class: 'kb-bt' }, crest(m.h, 18), h('b', null, koTm(m.h))), h('span', { class: 'kb-bsc' }, h('b', null, m.f ? m.f[0] + ' : ' + m.f[1] : '؟'), ht ? h('small', null, 'HT ' + ht[0] + ':' + ht[1]) : null, m.p ? h('small', null, 'ترجيح ' + m.p[0] + '–' + m.p[1]) : m.x ? h('small', null, 'تمديد') : null), h('span', { class: 'kb-bt a' }, h('b', null, koTm(m.a)), crest(m.a, 18))),
        gs.length ? h('div', { class: 'kb-gg' }, col(hk), col(tkey(m.a))) : h('div', { class: 'muted small', style: 'text-align:center' }, 'بدون أهداف')); })) : null, tag ? h('div', { class: 'kb-tag' }, tag) : null, (t.pen || t.ag || t.aet) ? h('div', { class: 'kb-t2' }, t.pen ? 'ترجيح ' + t.pen : t.ag ? 'خارج الأرض' : 'بعد التمديد') : null);
}
// الكبس على أي مواجهة: نافذة فيها مباراة/مباراتين بنفس بطاقة المباريات (التفاصيل والتشكيلات والأهداف)
function koOpen(t, from) {
  const root = from.getRootNode(); const host = root.querySelector ? root : document;
  const old = host.querySelector('.ko-ov'); if (old) old.remove();
  const body = h('div', { class: 'ko-ovb' });
  const ids = (t.ms || []).map(x => x.mo).filter(Boolean).map(m => m.id || m.url || (m.home.name + m.away.name + m.date));
  ids.forEach(i => open.add(i));
  const draw = () => { const sc = body.scrollTop; body.replaceChildren(...(t.ms || []).filter(x => x.mo).map((x, i) => h('div', null, (t.ms.length > 1 ? h('div', { class: 'ko-rl' }, i === 0 ? 'الذهاب' : i === 1 ? 'الإياب' : 'الإعادة') : null), (() => { try { return matchCard(x.mo); } catch (e) { return h('div', { class: 'muted small' }, '⚠️ ما قدرت أعرض المباراة'); } })()))); body.scrollTop = sc; try { applyAr(body); } catch (e) {} };
  const close = () => { ov.remove(); ids.forEach(i => open.delete(i)); };
  const ov = h('div', { class: 'ko-ov', onclick: e => { if (e.target === ov) close(); } },
    h('div', { class: 'ko-ovc' }, h('div', { class: 'ko-ovh' }, h('b', null, koTm(t.W.t) + ' × ' + koTm(t.L.t)), h('span', { class: 'spacer' }), h('button', { class: 'btn sm', onclick: close }, 'سكّر ✕')), body));
  body.addEventListener('click', () => setTimeout(draw, 30));
  const css = h('style', null, '.ko-ov{position:fixed;inset:0;background:rgba(10,20,15,.55);z-index:50;display:flex;align-items:flex-end;justify-content:center}.ko-ovc{background:var(--bg,#f4f6f5);width:100%;max-width:760px;max-height:88vh;border-radius:18px 18px 0 0;display:flex;flex-direction:column;overflow:hidden}.ko-ovh{display:flex;align-items:center;gap:8px;padding:10px 12px;border-bottom:1px solid var(--line);background:var(--surface)}.ko-ovb{overflow:auto;padding:8px 10px 24px;-webkit-overflow-scrolling:touch}.ko-ovb .ko-rl{font-weight:800;padding:6px 2px}');
  ov.prepend(css); (host.querySelector('.tmv') || host).append(ov); draw();
}
// كرت مواجهة صغير ومرتب: الفايز يمين بخط عريض، النتيجة بالنص، والخسران شمال؛ وتحت: المدربين بصورهم. الكبس بيفتح المباراة
function koMini(t, onlyW) {
  const side = (x, w) => h('div', { class: 'kc-t' + (w ? ' w' : '') }, crest(x.t, 22), h('b', null, koTm(x.t)), w && t.w ? h('span', { class: 'ko-ok' }, '✓') : null);
  const co = x => x.co ? h('span', { class: 'kc-c' }, h('span', { class: 'ko-phw', 'data-kco': x.co }, '👔'), h('span', null, koAr(x.co))) : h('span', { class: 'kc-c muted' }, '👔 —');
  const tag = t.pen ? 'ترجيح ' + t.pen : t.aet ? 'تمديد' : t.legs > 1 ? (t.replay ? 'بإعادة' : t.ag ? 'خارج الأرض' : 'ذهاب وإياب') : '';
  return h('div', { class: 'kc', role: 'button', onclick: e => koOpen(t, e.currentTarget) },
    h('div', { class: 'kc-m' }, side(t.W, 1), h('div', { class: 'kc-sc' }, h('span', null, t.sc), tag ? h('small', null, tag) : null, !t.w ? h('small', null, '⚠️') : null), onlyW ? h('span') : side(t.L, 0)),
    h('div', { class: 'kc-m kc-cos' }, co(t.W), h('span'), onlyW ? h('span') : co(t.L)));
}
function koBracket(x, nz, qq, two) {
  const C = koOrder(x); const lab = { 5: 'دور الـ32', 6: 'دور الـ16', 7: 'ربع النهائي', 8: 'نص النهائي', 9: '🏆 النهائي' };
  const hit = t => !qq || [tname(t.W.t), koTm(t.W.t), t.W.co, koAr(t.W.co), tname(t.L.t), koTm(t.L.t), t.L.co, koAr(t.L.co)].some(v => nz(v).includes(qq));
  const mkc = (r, L, sd) => h('div', { class: 'kb-col r' + r + (L.length > 8 ? ' many' : '') + (sd ? ' ' + sd : '') }, h('div', { class: 'kb-h' }, lab[r] + (L.length > 8 ? ' (' + L.length + ')' : '')), h('div', { class: 'kb-l' }, L.map(t => { const c = koCard(t, r); if (!hit(t)) c.classList.add('dim'); return c; })));
  // 🔀 بجهتين (طلب المستخدم 24/12): نص كل دور يمين ونصه شمال، والنهائي بالنص. koOrder مرتبهم إنه أول نص بيوصل لأول نص نهائي
  const rs = [5, 6, 7, 8].filter(r => C[r].length);
  const tw = two && (two === 2 || koWideOK()) && C[9].length === 1 && rs.length && rs.every(r => C[r].length >= 2 && C[r].length % 2 === 0);
  const cols = tw ? [...rs.map(r => mkc(r, C[r].slice(0, C[r].length / 2), 'sa')), mkc(9, C[9], 'fm'), ...rs.slice().reverse().map(r => mkc(r, C[r].slice(C[r].length / 2), 'sb'))]
    : [5, 6, 7, 8, 9].filter(r => C[r].length).map(r => mkc(r, C[r]));
  const F = C[9][0]; const champ = F && F.w ? h('div', { class: 'kb-ch' }, '🏆 ', crest(F.W.t, 26), h('b', null, koTm(F.W.t)), F.W.co ? h('span', { class: 'muted small' }, ' · ' + koAr(F.W.co)) : null, F.st ? h('span', { class: 'muted small' }, ' · 🏟 ', h('bdi', null, stvT(F.st))) : null) : null;
  const KO6 = new Set(); [5, 6, 7, 8, 9].forEach(r => (C[r] || []).forEach(t => { KO6.add(t.W.k); KO6.add(t.L.k); }));
  const gr = (x.gr || []).filter(g => g.rows.length >= 2).slice().sort((a, b) => String(a.n).localeCompare(String(b.n), 'en', { numeric: true }));
  let grBox = null;
  if (gr.length) {
    const one = g => h('div', { class: 'kg' }, h('div', { class: 'kg-h' }, bdi(String(g.n).replace(/^(Group|Gruppe|Grupo)\s*/i, 'المجموعة '))),
      g.rows.slice(0, g.rows.length > 8 ? 36 : 8).map(r => { const q = KO6.has(tkey(r.team)); return h('div', { class: 'kg-r' + (q ? ' q' : '') }, h('span', { class: 'kg-k' }, r.rank), crest(r.team, 16), h('span', { class: 'kg-n' }, koTm(r.team)), h('b', null, r.pts == null ? '' : r.pts)); }), (g.ms || []).length ? h('div', { class: 'kg-hint' }, '👆 اكبس تشوف المباريات (' + g.ms.length + ')') : null);
    const pane = h('div', { class: 'kg-pane' }); const det = h('details', { class: 'kgs', open: '' }, h('summary', null, '📋 المجموعات (' + gr.length + ') · ', h('span', { class: 'muted small' }, 'الأخضر = تأهل للأدوار الإقصائية')), h('div', { class: 'kg-g' }, gr.map(g => { const c = one(g); c.onclick = () => { const was = c.classList.contains('sel'); det.querySelectorAll('.kg.sel').forEach(x => x.classList.remove('sel')); if (was || !(g.ms || []).length) { pane.replaceChildren(); return; } c.classList.add('sel'); pane.replaceChildren(h('div', { class: 'kg-mh' }, '⚽ مباريات ', bdi(String(g.n).replace(/^(Group|Gruppe|Grupo)\s*/i, 'المجموعة ')), h('button', { class: 'btn sm', onclick: e => { e.stopPropagation(); c.classList.remove('sel'); pane.replaceChildren(); } }, 'سكّر ✕')), h('div', { class: 'kg-ms' }, g.ms.map(t => { const k = koCard(t, 0); if (qq && !hit(t)) k.classList.add('dim'); return k; }))); try { koPh(pane, false); } catch (e) {} }; return c; })), pane);
    grBox = det;
  }
  return h('div', null, champ, cols.length ? null : h('div', { class: 'muted small', style: 'margin:4px 2px' }, 'ℹ️ هالنسخة كانت مجموعات بس بدون أدوار إقصائية، فالبطل حسب ترتيب المجموعة الأخيرة.'), grBox, cols.length ? h('div', { class: 'kb' + (tw ? ' two' : '') }, cols) : null);
}
function koBlock(d) {
  const id = d.meta.id; if (!d.meta || !id) return null;
  const S = KO.st.get(id) || { r: 0, y: '', q: '', onlyW: false, asc: false }; KO.st.set(id, S);
  const box = h('section', { class: 'card pad ko' }); const body = h('div');
  const nSeas = lib.filter(x => x && x.data && x.data.meta && x.data.meta.id === id).length;
  const css = h('style', null, '.ko .ko-row{display:grid;grid-template-columns:1fr auto 1fr;gap:8px;align-items:center;padding:4px 2px 10px}.ko .ko-y{font-weight:800;font-variant-numeric:tabular-nums}.ko .ko-s{display:flex;flex-direction:column;gap:3px;min-width:0;opacity:.78}.ko .ko-s.w{opacity:1}.ko .ko-t{display:flex;align-items:center;gap:5px;min-width:0}.ko .ko-t b{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ko .ko-ok{color:#1e7a3a;font-weight:900}.ko .ko-c{display:flex;align-items:center;gap:6px;font-size:14px;min-width:0}.ko .ko-c span:last-child{line-height:1.25}.ko .ko-phw{width:34px;height:34px;border-radius:50%;background:var(--surface-2);display:inline-flex;align-items:center;justify-content:center;flex:none;overflow:hidden;font-size:16px}.ko .kph{width:34px;height:34px;object-fit:cover;border-radius:50%}.ko .ko-sc{text-align:center;font-weight:800;font-variant-numeric:tabular-nums;white-space:nowrap;font-size:15px}.ko .ko-sc small{display:block;font-weight:600;font-size:11px;opacity:.7}.ko .ko-legs{font-size:12.5px;line-height:1.7;margin:-6px 2px 10px;padding:4px 8px;border-radius:10px;background:var(--surface-2)}.ko .ko-ln{font-weight:800;opacity:.75}.ko .ko-rl{font-weight:800;font-size:13px;padding:6px 2px 0;opacity:.85}.ko .kb{display:flex;gap:10px;overflow-x:auto;padding:6px 2px 12px;-webkit-overflow-scrolling:touch;scroll-snap-type:x proximity}.ko .kb-col{flex:0 0 250px;display:flex;flex-direction:column;scroll-snap-align:start}.ko .kb-h{font-weight:900;text-align:center;padding:4px;border-radius:10px;background:var(--surface-2);margin-bottom:6px;font-size:13px}.ko .kb-l{flex:1;display:flex;flex-direction:column;justify-content:space-around;gap:8px}.ko .kb-c{cursor:pointer;border:1px solid var(--line);border-radius:14px;padding:7px 8px;background:var(--surface);box-shadow:0 1px 3px rgba(0,0,0,.06);font-size:13px}.ko .kb-c.f{border:2px solid #c9a227;background:linear-gradient(160deg,#fffaf0,var(--surface))}.ko .kb-c.dim{opacity:.3}.ko .kb-t{display:flex;align-items:center;gap:5px;opacity:.7}.ko .kb-t.w{opacity:1}.ko .kb-t b{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ko .kb-n{font-weight:900;font-size:15px;font-variant-numeric:tabular-nums}.ko .kb-co{display:flex;align-items:center;gap:5px;font-size:12px;opacity:.85;margin:2px 0 5px;padding-inline-start:24px}.ko .kb-co .ko-phw,.ko .kb-co .kph{width:24px;height:24px;font-size:12px}.ko .kb-tag{font-size:11px;text-align:center;opacity:.75;margin-top:2px}.ko .kb-gs{margin:0 0 6px;padding:3px 0 3px;padding-inline-start:24px;border-inline-start:2px solid var(--line)}.ko .kb-g{font-size:11.5px;line-height:1.45}.kb-lg{border-inline-start:3px solid #3b7dd8;padding-inline-start:6px;margin:4px 0 2px}.kb-lg.l1{border-color:#e08a1e}.kb-lg.l2{border-color:#8a5cc7}.kb-lp{display:inline-block;font-size:10.5px;font-weight:800;border-radius:999px;padding:0 7px;margin-bottom:2px;background:rgba(59,125,216,.14);color:#2a63b3}.l1 .kb-lp,.l1>.kb-lp{background:rgba(224,138,30,.16);color:#b0660c}.l2 .kb-lp{background:rgba(138,92,199,.15);color:#6b3fa8}.kb-2{display:flex;flex-direction:column;gap:6px;margin-top:6px}.kb-box{border:1px solid var(--line);border-inline-start:4px solid #3b7dd8;border-radius:10px;padding:5px 7px;background:var(--surface-2)}.kb-box.l1{border-inline-start-color:#e08a1e}.kb-box.l2{border-inline-start-color:#8a5cc7}.kb-bh{display:flex;align-items:center;gap:4px;margin-bottom:2px}.kb-bs{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:4px;padding:2px 0 4px}.kb-bt{display:flex;align-items:center;gap:3px;min-width:0;font-size:11.5px}.kb-bt b{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kb-bt.a{justify-content:flex-end}.kb-bsc{display:flex;flex-direction:column;align-items:center;font-size:17px;font-variant-numeric:tabular-nums;line-height:1.1}.kb-bsc small{font-size:9.5px;opacity:.7;font-weight:600}.kb-gg{display:grid;grid-template-columns:1fr 1fr;gap:6px;border-top:1px dashed var(--line);padding-top:3px}.kb-gc .kb-g{font-size:10.5px}.kb-gc+.kb-gc{border-inline-start:1px solid var(--line);padding-inline-start:5px}.kb-legs{font-size:11.5px;line-height:1.7;margin-top:6px;padding-top:5px;border-top:1px dashed var(--line)}.kb-legs>div{border-inline-start:3px solid #3b7dd8;padding-inline-start:6px;margin:2px 0}.kb-legs>div.l1{border-color:#e08a1e}.kb-legs>div.l2{border-color:#8a5cc7}.kb-g img.pf{width:22px;height:22px;border-radius:50%;object-fit:cover;object-position:top;vertical-align:middle;margin-inline-end:3px;background:#fff;border:1px solid var(--line)}.kb-as img.pf{width:18px;height:18px}.ko .kb-as{opacity:.7}.ko .kb-ch{display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:16px;padding:6px 2px}.ko .kb-ch{background:linear-gradient(135deg,#fff6d6,#f3d77a);border:2px solid #c9a227;border-radius:16px;padding:10px 14px;margin:6px 0 10px;font-size:18px;box-shadow:0 3px 10px rgba(201,162,39,.25)}.ko .kb-ch b{font-size:20px;font-weight:900}.ko .kb-col.r5 .kb-h{background:#e8f0ec}.ko .kb-col.r6 .kb-h{background:#dcebe3}.ko .kb-col.r7 .kb-h{background:#cfe5d8;color:#14532d}.ko .kb-col.r8 .kb-h{background:#1f6b46;color:#fff}.ko .kb-col.r9 .kb-h{background:linear-gradient(135deg,#e9c44a,#c9a227);color:#3b2a00}.ko .kb-c{transition:transform .15s,box-shadow .15s}.ko .kb-c:active{transform:scale(.98)}.ko .kb-col.r9 .kb-l{justify-content:center}@media (min-width:701px){.ko .kb{gap:14px!important;background:linear-gradient(180deg,var(--surface-2),transparent 60%);border-radius:16px;padding:8px 6px 14px!important}.ko .kb-col:not(.r9) .kb-c{position:relative}.ko .kb-col:not(.r9) .kb-c::after{content:"";position:absolute;top:50%;left:-9px;width:8px;border-top:2px solid #9fbcab}.ko .kb-col:not(.r5) .kb-c::before{content:"";position:absolute;top:50%;right:-9px;width:8px;border-top:2px solid #9fbcab}.ko .kb-col:not(.r5) .kb-c{position:relative}.ko .kb-col.r5 .kb-c::before,.ko .kb-col:first-child .kb-c::before{display:none}}@media (min-width:701px){.ko .kb{overflow-x:visible!important;scroll-snap-type:none!important;gap:6px!important}.ko .kb-col{flex:1 1 0!important;min-width:0!important}.ko .kb-col.many .kb-gs,.ko .kb-col.many .kb-co,.ko .kb-col.many .kb-tag{display:none}.ko .kb-col.many .kb-c{padding:5px 6px}.ko .kb-col.many .kb-l{gap:5px}.ko .kb-c{font-size:12.5px}.ko .kb-g{font-size:11px}}.ko .kc-s{border:1px solid var(--line);border-radius:16px;padding:8px 10px;margin:0 0 10px;background:var(--surface)}.ko .kc-y{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap;font-weight:900;font-size:17px;color:var(--accent);padding:0 2px 4px}.ko .kc-st{font-size:12px;font-weight:600;color:var(--ink);opacity:.65}.ko .kc-r{display:flex;gap:8px;align-items:baseline;font-size:12px;font-weight:800;opacity:.7;padding:6px 2px 2px;border-top:1px dashed var(--line);margin-top:4px}.ko .kc-r.f{color:#a5801a;opacity:1}.ko .kc{padding:6px 2px;cursor:pointer;border-radius:10px}.ko .kc:active{background:var(--surface-2)}.ko .kc+.kc{border-top:1px solid var(--surface-2)}.ko .kc-m{display:grid;grid-template-columns:1fr 74px 1fr;gap:6px;align-items:center}.ko .kc-t{display:flex;align-items:center;gap:5px;min-width:0;opacity:.6}.ko .kc-m>.kc-t:last-child{flex-direction:row-reverse;text-align:end}.ko .kc-t.w{opacity:1}.ko .kc-t b{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:14.5px}.ko .kc-sc{text-align:center;line-height:1.1}.ko .kc-sc span{display:inline-block;background:var(--surface-2);border-radius:999px;padding:3px 10px;font-weight:900;font-variant-numeric:tabular-nums;font-size:15px}.ko .kc-sc small{display:block;font-size:10.5px;opacity:.7;margin-top:2px}.ko .kc-cos{margin-top:3px}.ko .kc-c{display:flex;align-items:center;gap:4px;font-size:12px;opacity:.8;min-width:0}.ko .kc-cos>.kc-c:last-child{flex-direction:row-reverse;text-align:end}.ko .kc-c .ko-phw,.ko .kc-c .kph{width:22px;height:22px;font-size:11px}.ko .kc-c span:last-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ko .kgs{border:1px solid var(--line);border-radius:14px;padding:6px 10px;margin:4px 0 8px;background:var(--surface)}.ko .kgs summary{font-weight:800;cursor:pointer;padding:4px 0}.ko .kg-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;padding:6px 0}.ko .kg{cursor:pointer;transition:box-shadow .15s}.ko .kg.sel{border-color:#1f6f43;box-shadow:0 0 0 2px #1f6f43 inset}.ko .kg-hint{font-size:11px;opacity:.6;margin-top:3px;text-align:center}.ko .kg-ms{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:8px;margin:4px 0 8px}.ko .kg-ms .kb-c{width:auto}.ko .kg-mh{font-weight:800;font-size:14px;margin:6px 2px;display:flex;align-items:center;gap:8px}.ko .kg{border:1px solid var(--surface-2);border-radius:12px;padding:5px 7px}.ko .kg-h{font-weight:900;font-size:12.5px;padding-bottom:3px;color:var(--accent)}.ko .kg-r{display:grid;grid-template-columns:16px 18px 1fr auto;gap:4px;align-items:center;font-size:12.5px;padding:2px 3px;border-radius:7px;opacity:.65}.ko .kg-r.q{opacity:1;background:rgba(46,157,91,.12)}.ko .kg-k{font-size:11px;opacity:.7;text-align:center}.ko .kg-n{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ko .ko-sh{padding:12px 2px 4px;margin-top:14px;font-weight:900;font-size:20px;color:var(--accent);border-top:3px solid var(--accent)}.ko-sh:first-child{margin-top:4px}.ko .ko-bar{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:8px 0}.ko .ko-bar input,.ko .ko-bar select{font-size:16px;padding:7px 10px;border:1px solid var(--line);border-radius:10px;background:var(--surface);color:var(--ink);min-width:0}.ko .ko-bar input{flex:1 1 160px}.ko .ko-top{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 2px}.ko .ko-top span{background:var(--surface-2);border-radius:999px;padding:4px 10px;font-size:13px}@media (max-width:560px){.ko .ko-row{gap:4px}.ko .ko-c{font-size:13px}.ko .ko-phw,.ko .kph{width:28px;height:28px}}/* 🎨 لون لكل دور */.ko .kb-col.r5 .kb-h{background:#6b4fbb!important;color:#fff!important}.ko .kb-col.r5 .kb-c{border-top:3px solid #6b4fbb;background:#f5f2fc}.ko .kb-col.r6 .kb-h{background:#0f8b8d!important;color:#fff!important}.ko .kb-col.r6 .kb-c{border-top:3px solid #0f8b8d;background:#eef8f8}.ko .kb-col.r7 .kb-h{background:#2f8f46!important;color:#fff!important}.ko .kb-col.r7 .kb-c{border-top:3px solid #2f8f46;background:#eff8f1}.ko .kb-col.r8 .kb-h{background:#b4374b!important;color:#fff!important}.ko .kb-col.r8 .kb-c{border-top:3px solid #b4374b;background:#fcf0f2}.ko .kb-t2{display:none}/* 🔀 جهتين */.ko .kb.two{overflow-x:auto!important;-webkit-overflow-scrolling:touch;gap:5px!important}.ko .kb.two{padding:8px 3px 14px!important}.ko .kb.two .kb-col{flex:1 1 0!important;min-width:84px!important}.ko .kb.two .kb-col.r9{min-width:116px!important;flex-grow:1.35!important}.ko .kb.two .kb-col:not(.r9) .kb-t .crest{--s:16px!important;flex:none}.ko .kb.two .kb-t b{font-size:11.5px;white-space:normal!important;overflow:visible!important;line-height:1.2;word-break:normal}.ko .kb.two .kb-co>span:last-child{white-space:normal!important;line-height:1.2;font-size:10.5px}.ko .kb.two .kb-col:not(.r9) .kb-2,.ko .kb.two .kb-col:not(.r9) .kb-gs,.ko .kb.two .kb-col:not(.r9) .kb-tag,.ko .kb.two .kb-col:not(.r9) .kb-st{display:none!important}.ko .kb.two .kb-col:not(.r9) .kb-t2{display:block;font-size:10.5px;text-align:center;opacity:.75;margin-top:2px}.ko .kb.two .kb-c{font-size:12px;padding:6px 6px}.ko .kb.two .kb-t{gap:3px}.ko .kb.two .kb-n{font-size:14px}.ko .kb.two .kb-co{font-size:11px;padding-inline-start:4px;gap:3px;min-width:0}.ko .kb.two .kb-co>span:last-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ko .kb.two .kb-co .ko-phw,.ko .kb.two .kb-co .kph{width:18px;height:18px;font-size:10px;flex:none}.ko .kb.two .kb-h{font-size:12px;padding:4px 2px}.ko .kb.two .kb-col.sb .kb-c::after{left:auto!important;right:-8px!important}.ko .kb.two .kb-col.sb .kb-c::before{right:auto!important;left:-8px!important;display:block}.ko .kb.two .kb-col.sb:last-child .kb-c::before,.ko .kb.two .kb-col.sa:first-child .kb-c::before{display:none!important}.ko .kb.two .kb-col.sb .kb-c::before{display:block}.ko .kb.two .kb-col.r9 .kb-c::before,.ko .kb.two .kb-col.r9 .kb-c::after{display:none!important}.ko .kb.two .kb-col.fm .kb-l{justify-content:center}.kbtw{display:flex;gap:6px;flex-wrap:wrap;align-items:center}');
  const head = h('div', { class: 'row' }, h('h2', { style: 'margin:0' }, '⚽ الأدوار الإقصائية: المباريات والمدربين'), h('span', { class: 'spacer' }), h('span', { class: 'muted small' }, nSeas + ' موسم محفوظ'));
  box.append(css, head, body);
  const draw = data => {
    const chips = h('div', { class: 'statchips' }, [[-1, '🗺 الخريطة'], [-2, '📋 المجموعات'], [0, '⚽ كل الأدوار (32/16 ← النهائي)']].concat(KOC_R).map(([r, lab]) => h('button', { class: 'chip', 'aria-pressed': S.r === r ? 'true' : 'false', onclick: () => { S.r = r; draw(data); } }, lab)));
    const ys = data.rows.filter(x => S.r === -2 ? (x.gr || []).some(g => (g.rows || []).length >= 2) : S.r > 0 ? x.R[S.r] : [5, 6, 7, 8, 9].some(r => x.R[r]) || (S.r < 0 && (x.gr || []).some(g => (g.rows || []).length >= 2)));
    if (S.y && !ys.some(x => x.key === S.y)) S.y = '';
    const sel = h('select', { 'aria-label': 'الموسم', onchange: e => { S.y = e.target.value; drawList(); } }, h('option', { value: '' }, 'كل المواسم (' + ys.length + ')'), ys.map(x => { const o = h('option', { value: x.key }, x.y); if (x.key === S.y) o.selected = true; return o; }));
    const q = h('input', { type: 'search', placeholder: 'دوّر: مدرب أو فريق (عربي أو English)', value: S.q, oninput: e => { S.q = e.target.value; drawList(); } });
    const ow = h('button', { class: 'chip', 'aria-pressed': S.onlyW ? 'true' : 'false', onclick: e => { S.onlyW = !S.onlyW; e.currentTarget.setAttribute('aria-pressed', S.onlyW ? 'true' : 'false'); drawList(); } }, S.r === 9 ? '🏆 الأبطال بس' : '✓ المتأهلين بس'); if (S.r <= 0) S.onlyW = false;
    const so = h('button', { class: 'chip', onclick: () => { S.asc = !S.asc; drawList(); } }, '↕ الترتيب');
    const phb = h('button', { class: 'btn sm' }, '📷 جيب صور المدربين الناقصة');
    const list = h('div'), top = h('div', { class: 'ko-top' }), msg = h('div', { class: 'muted small' });
    const nav = h('div', { class: 'row', style: 'gap:8px;margin:6px 0;justify-content:space-between' });
    const goY = k => { S.y = k; sel.value = k; drawList(); };
    const drawNav = () => { if (!S.y) { nav.replaceChildren(); return; } const yn = x => +(String(x.y).match(/\d{4}/) || [0])[0]; const O = ys.slice().sort((a, b) => yn(a) - yn(b)); const i = O.findIndex(x => x.key === S.y); const pv = O[i - 1], nx = O[i + 1]; nav.replaceChildren(pv ? h('button', { class: 'chip', onclick: () => goY(pv.key) }, '➡️ ' + pv.y) : h('span'), h('button', { class: 'chip', onclick: () => goY('') }, 'كل المواسم'), nx ? h('button', { class: 'chip', onclick: () => goY(nx.key) }, nx.y + ' ⬅️') : h('span')); };
    phb.onclick = () => { phb.disabled = true; KO.stop = false; koPh(list, true, (a, b) => { phb.textContent = '⏳ ' + a + ' / ' + b; }).then(n => { phb.textContent = '✅ خلصت (' + n + ' صورة)'; phb.disabled = false; }); };
    function drawList() {
      const nz = t => String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي');
      const qq = nz(S.q.trim());
      drawNav();
      let R = ys.filter(x => !S.y || x.key === S.y); if (S.asc) R = R.slice().reverse();
      const out = []; const cnt = new Map(); let nT = 0;
      R.forEach(x => {
        if (S.r < 0) { // 🗺 كل المواسم تحت بعض: كل خريطة بتنرسم لما توصلها بالتمرير (خفيف عالآيفون)
          const hitX = !qq || (x.gr || []).some(g => (g.rows || []).some(r => [tname(r.team), koTm(r.team)].some(v => nz(v).includes(qq)))) || [5, 6, 7, 8, 9].some(r => ((x.R[r] && x.R[r].ties) || []).some(t => [tname(t.W.t), koTm(t.W.t), t.W.co, koAr(t.W.co), tname(t.L.t), koTm(t.L.t), t.L.co, koAr(t.L.co)].some(v => nz(v).includes(qq)))); if (!hitX) return;
          nT += [5, 6, 7, 8, 9].reduce((n, r) => n + ((x.R[r] && x.R[r].ties) || []).length, 0);
          const slot = h('div', { class: 'ko-ms', 'data-k': x.key, style: 'min-height:260px' }); slot._x = x;
          out.push(h('div', { class: 'ko-sh', 'data-k': x.key }, x.y, h('button', { class: 'chip', style: 'font-size:12px;margin-inline-start:8px', onclick: e => koShot(x, ((d.meta && (d.meta.ar || d.meta.name)) || '') + ' ' + x.y, e.currentTarget) }, '📷 صورة كاملة')), slot); return; }
        const hitT = t => !qq || [tname(t.W.t), koTm(t.W.t), t.W.co, koAr(t.W.co), tname(t.L.t), koTm(t.L.t), t.L.co, koAr(t.L.co)].some(v => nz(v).includes(qq));
        const count = t => { nT++; [[t.W, 1], [t.L, 0]].forEach(([s, w]) => { if (!s.co) return; const c = cnt.get(s.co) || { n: 0, w: 0 }; c.n++; if (w && t.w) c.w++; cnt.set(s.co, c); }); };
        const stT = st => st ? h('span', { class: 'kc-st' }, '🏟 ', h('bdi', null, stvT(st))) : null;
        if (!S.r) { const any = []; [5, 6, 7, 8, 9].forEach(r => { const g2 = x.R[r]; if (!g2 || g2.grp) return; const T2 = g2.ties.filter(hitT); if (!T2.length) return; any.push(h('div', { class: 'kc-r' + (r === 9 ? ' f' : '') }, h('span', null, (KOC_R.find(z => z[0] === r) || [0, ''])[1]), r === 9 ? stT(T2[0].st) : null)); T2.forEach(t => { count(t); any.push(koMini(t, false)); }); }); if (any.length) out.push(h('div', { class: 'kc-s' }, h('div', { class: 'kc-y' }, x.y), ...any)); return; }
        const g = x.R[S.r]; if (g.grp) { if (!qq && !S.onlyW) out.push(h('div', { class: 'kc-s' }, h('div', { class: 'kc-y' }, x.y), h('div', { class: 'muted small' }, 'ما في مباراة نهائي بهالنسخة (الدور الأخير كان مجموعة)'))); return; }
        const T = g.ties.filter(hitT); if (!T.length) return;
        T.forEach(count);
        out.push(h('div', { class: 'kc-s' }, h('div', { class: 'kc-y' }, x.y, S.r === 9 ? stT(T[0].st) : null), ...T.map(t => koMini(t, S.onlyW))));
      });
      list.replaceChildren(...(out.filter(Boolean).length ? out.filter(Boolean) : [h('div', { class: 'muted small', style: 'padding:8px 2px' }, qq ? 'ما في نتيجة لـ«' + S.q + '»' : 'ما لقيت مباريات لهالدور بالمواسم المحفوظة.')]));
      const TT = [...cnt.entries()].sort((a, b) => b[1].n - a[1].n || b[1].w - a[1].w).filter(e => e[1].n > 1).slice(0, 8);
      top.replaceChildren(...(TT.length ? [h('b', { class: 'small' }, 'الأكثر وصولًا:')].concat(TT.map(([c, v]) => h('span', { title: c }, koAr(c) + ' ' + v.n + (S.r === 9 ? ' (🏆' + v.w + ')' : '')))) : []));
      msg.textContent = nT + (S.r === 9 ? ' نهائي' : ' مواجهة') + (S.r > 0 ? '' : ' (دور 16 وربع ونص ونهائي)') + (S.r < 0 ? ' · كل المواسم تحت بعض، اختار موسم من القائمة لتنط عليه، واسحب كل خريطة يمين وشمال' : '') + ' من ' + ys.length + ' موسم. الفايز محسوب من الدور اللي بعده أو من النتيجة. الصورة من ترانسفيرماركت.';
      koPh(list, false);
      if (S.r < 0) {
        const paint = el => { if (el._done) return; el._done = 1; el.replaceChildren(S.r === -2 ? koGrView(el._x) : koBracket(el._x, qq ? nz : null, qq)); el.style.minHeight = ''; koPh(el, false); };
        const slots = [...list.querySelectorAll('.ko-ms')];
        if ('IntersectionObserver' in window) { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); paint(e.target); } }), { rootMargin: '900px 0px' }); slots.forEach(el => io.observe(el)); } else slots.forEach(paint);
        slots.slice(0, 2).forEach(paint);
        if (S.y) { const t = list.querySelector('.ko-ms[data-k="' + CSS.escape(S.y) + '"]'); if (t) { paint(t); const hd = t.previousElementSibling; setTimeout(() => (hd || t).scrollIntoView({ block: 'start', behavior: 'smooth' }), 60); } }
      }
    }
    body.replaceChildren(chips, h('div', { class: 'ko-bar' }, q, sel, ow, so), nav, top, list, h('div', { class: 'row', style: 'margin-top:8px;gap:8px;flex-wrap:wrap' }, phb, msg));
    drawList();
  };
  const load = () => { body.replaceChildren(h('div', { class: 'muted small' }, '⏳ بقرأ المواسم المحفوظة…')); koSeedPh(d); koBuild(d, (a, b) => { const m = body.querySelector('.muted'); if (m) m.textContent = '⏳ بقرأ المواسم المحفوظة… ' + a + ' / ' + b; }).then(draw).catch(e => body.replaceChildren(h('div', { class: 'muted small' }, '⚠️ ما قدرت أقرأ المواسم: ' + (e && e.message || e)))); };
  if (KO.open.has(id)) load(); else body.append(h('div', { class: 'row', style: 'gap:8px;flex-wrap:wrap' }, h('button', { class: 'btn pri', onclick: () => { KO.open.add(id); load(); } }, '⚽ اعرض كل مباريات دور 16 وربع ونص والنهائي'), h('span', { class: 'muted small' }, 'من كل المواسم المحفوظة لهالبطولة')));
  return box;
}
try { window.__TMKO = { season: koSeason, rank: koRank }; } catch (e) {}
// 🖼 لوحات الإحصائيات (المدربين، الأندية، اللاعبين): بدل 👔/🛡/👤 بنحط الصورة أو الشعار من المحفوظ عندك
const THT = { m: null, id: '' };
async function thTeams(d) {
  const id = d && d.meta && d.meta.id; if (THT.m && THT.id === id) return THT.m; const M = new Map(); const put = t => { if (!t || !t.name || !t.crest) return; [t.name, tname(t)].forEach(n => { const k = String(n || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim(); if (k && !M.has(k)) M.set(k, t); }); };
  try { (d.matches || []).forEach(m => { put(m.home); put(m.away); }); } catch (e) {}
  try { let c = KO.cache.get(id); if (!c) c = await koBuild(d); (c && c.rows || []).forEach(r => Object.values(r.R || {}).forEach(x => (x && x.ties || []).forEach(t => { put(t.W.t); put(t.L.t); }))); } catch (e) {}
  THT.m = M; THT.id = id; return M;
}
function thFill(root, d) {
  const es = [...root.querySelectorAll('.th-r .th-ph.e')].filter(e => !e.dataset.thf); if (!es.length) return; es.forEach(e => e.dataset.thf = '1');
  const nameOf = e => { const b = e.parentNode && e.parentNode.querySelector('.th-n b'); return b ? String(b.getAttribute('data-full') || b.getAttribute('title') || b.textContent || '').trim() : ''; };
  const img = (e, u, c) => { if (u && e.isConnected) { const im = h('img', { class: 'th-ph' + (c ? ' c' : ''), src: u, alt: '', loading: 'lazy', referrerpolicy: 'no-referrer' }); im.addEventListener('error', () => im.replaceWith(e)); e.replaceWith(im); } };
  const co = es.filter(e => /👔/.test(e.textContent)), tm = es.filter(e => /🛡/.test(e.textContent)), pl = es.filter(e => /👤/.test(e.textContent));
  if (window.__TMCOPH) co.forEach(e => { const n = nameOf(e); if (n) window.__TMCOPH(n, false).then(u => img(e, u)).catch(() => {}); });
  if (pl.length && window.__TMPHID) window.__TMPHID(pl.map((e, i) => ({ id: 'thp' + i, name: nameOf(e) }))).then(P => pl.forEach((e, i) => img(e, P && P['thp' + i]))).catch(() => {});
  if (tm.length) thTeams(d).then(M => tm.forEach(e => { const k = nameOf(e).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim(); const t = M.get(k); if (t && e.isConnected) { const c = crest(t, 34); c.classList.add('th-ph', 'c'); c.style.background = 'none'; e.replaceWith(c); } })).catch(() => {});
}
function thWatch(anchor, d) {
  let tries = 0; const go = () => { const p = anchor.parentNode; if (!p) { if (++tries < 40) setTimeout(go, 150); return; } thFill(p, d); let tm = 0; try { const mo = new MutationObserver(() => { if (!anchor.isConnected) { mo.disconnect(); return; } clearTimeout(tm); tm = setTimeout(() => thFill(p, d), 250); }); mo.observe(p, { childList: true, subtree: true }); } catch (e) {} };
  setTimeout(go, 0);
}
// 🏅 المراكز وجوائز البطولة براس كل موسم بالخريطة (طلب المستخدم 22/12). الجوائز من الخبرة = مرجحة
const KO_AW = {
  FIWC: { b: { 1930: 'خوسيه ناساتزي', 1934: 'جوزيبي مياتزا', 1938: 'ليونيداس', 1950: 'زيزينيو', 1954: 'فيرينتس بوشكاش', 1958: 'ديدي', 1962: 'غارينشا', 1966: 'بوبي تشارلتون', 1970: 'بيليه', 1974: 'يوهان كرويف', 1978: 'ماريو كيمبس', 1982: 'باولو روسي', 1986: 'دييغو مارادونا', 1990: 'سالفاتوري سكيلاتشي', 1994: 'روماريو', 1998: 'رونالدو', 2002: 'أوليفر كان', 2006: 'زين الدين زيدان', 2010: 'دييغو فورلان', 2014: 'ليونيل ميسي', 2018: 'لوكا مودريتش', 2022: 'ليونيل ميسي' },
    g: { 1994: 'ميشيل بريدوم', 1998: 'فابيان بارتيز', 2002: 'أوليفر كان', 2006: 'جانلويجي بوفون', 2010: 'إيكر كاسياس', 2014: 'مانويل نوير', 2018: 'تيبو كورتوا', 2022: 'إيميليانو مارتينيز' },
    y: { 1958: 'بيليه', 1962: 'فلوريان ألبرت', 1966: 'فرانز بيكنباور', 1970: 'تيوفيلو كوبياس', 1974: 'فلاديسلاف جمودا', 1978: 'أنطونيو كابريني', 1982: 'مانويل أموروس', 1986: 'إنزو شيفو', 1990: 'روبرت بروسينيتشكي', 1994: 'مارك أوفرمارس', 1998: 'مايكل أوين', 2002: 'لاندون دونوفان', 2006: 'لوكاس بودولسكي', 2010: 'توماس مولر', 2014: 'بول بوغبا', 2018: 'كيليان مبابي', 2022: 'إنزو فيرنانديز' } },
  EURO: { b: { 1996: 'ماتياس زامر', 2000: 'زين الدين زيدان', 2004: 'ثيودوروس زاغوراكيس', 2008: 'تشافي', 2012: 'أندريس إنييستا', 2016: 'أنطوان غريزمان', 2020: 'جانلويجي دوناروما', 2024: 'رودري' },
    y: { 2016: 'ريناتو سانشيز', 2020: 'بيدري', 2024: 'لامين يامال' } }
};
function koP3(dd) {
  const m = (dd.matches || []).find(m => m && m.home && m.away && /third|3rd|3\.\s*platz|spiel um platz 3|tercer|place/i.test(String(m.round || '')) && !/group|gruppe/i.test(String(m.round || '')));
  if (!m) return null; const t = koTie1(m); if (!t) return null; const p = koPen(m);
  if (!t.w && p && p[0] !== p[1]) { const hw = p[0] > p[1]; const H = tkey(m.home) === t.W.k ? t.W : t.L, A = H === t.W ? t.L : t.W; t.W = hw ? H : A; t.L = hw ? A : H; t.w = true; }
  return t.w ? t : null;
}
function koPod(x, C) {
  const F = C[9] && C[9][0]; if (!F || !F.w) return null; const S8 = (C[8] || []).filter(t => t.w);
  const row = (md, s, lab) => h('div', { class: 'kp-r' }, h('span', { class: 'kp-m' }, md), crest(s.t, 22), h('b', null, koTm(s.t)), lab ? h('small', { class: 'muted' }, lab) : null, s.co ? h('span', { class: 'kp-c' }, h('span', { class: 'ko-phw', 'data-kco': s.co }, '👔'), h('span', null, koAr(s.co))) : null);
  const R = [row('🥇', F.W), row('🥈', F.L)];
  const p3 = x.p3; if (p3) { R.push(row('🥉', p3.W), row('4️⃣', p3.L)); } else S8.forEach(t => R.push(row('🥉', t.L, 'نص النهائي')));
  const yy = +(String(x.y).match(/\d{4}/) || [0])[0]; const A = KO_AW[x.cid] || {}; const aw = [['⚽ أفضل لاعب', A.b], ['🧤 أفضل حارس', A.g], ['🌱 أفضل لاعب شاب', A.y]].map(([l, m]) => m && m[yy] ? h('div', { class: 'kp-a' }, h('span', null, l + ': '), h('b', null, m[yy])) : null).filter(Boolean);
  const awB = h('div', { class: 'kp-b' }, h('div', { class: 'kp-h' }, '🎖 جوائز البطولة ', h('small', { class: 'muted' }, aw.length ? '(مرجحة)' : '⏳')), aw);
  koAwArch(x, yy).then(L => { if (L && L.length) awB.replaceChildren(h('div', { class: 'kp-h' }, '🎖 جوائز البطولة ', h('small', { class: 'muted' }, '(من أرشيف الجوائز)')), ...L.map(([l, n]) => h('div', { class: 'kp-a' }, h('span', null, l + ': '), h('b', null, n)))); else if (!aw.length) awB.remove(); }).catch(() => { if (!aw.length) awB.remove(); });
  return h('div', { class: 'kp' }, h('style', null, '.ko .kp{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:10px;margin:0 0 10px}.ko .kp-b{border:1px solid var(--line);border-radius:14px;padding:8px 10px;background:var(--surface)}.ko .kp-h{font-weight:900;font-size:13px;opacity:.8;margin-bottom:4px}.ko .kp-r{display:flex;align-items:center;gap:6px;padding:3px 0;font-size:14px;flex-wrap:wrap}.ko .kp-r+.kp-r{border-top:1px dashed var(--surface-2)}.ko .kp-m{font-size:18px;width:26px;text-align:center}.ko .kp-c{display:inline-flex;align-items:center;gap:4px;font-size:12.5px;opacity:.8;margin-inline-start:auto}.ko .kp-c .ko-phw,.ko .kp-c .kph{width:24px;height:24px;font-size:12px}.ko .kp-a{padding:4px 0;font-size:14px}.ko .kp-a+.kp-a{border-top:1px dashed var(--surface-2)}'),
    h('div', { class: 'kp-b' }, h('div', { class: 'kp-h' }, '🏅 المراكز ومدربينهم'), R),
    awB);
}

// 📋 كل مباريات المجموعات لموسم: جدول كل مجموعة + مبارياتها بالترتيب، والغريب معلّم (طلب المستخدم 23/12)
function koGrView(x) {
  const KO6 = new Set(); [5, 6, 7, 8, 9].forEach(r => ((x.R[r] && x.R[r].ties) || []).forEach(t => { KO6.add(t.W.k); KO6.add(t.L.k); }));
  const gr = (x.gr || []).filter(g => (g.rows || []).length >= 2).slice().sort((a, b) => String(a.n).localeCompare(String(b.n), 'en', { numeric: true }));
  const gN = g => String(g.n).replace(/^(Group|Gruppe|Grupo)\s*/i, 'المجموعة ');
  const sd = g => (g.side === 'a' || g.side === 'away') ? 'a' : 'h';
  const HL = [];
  const cards = gr.map(g => {
    const rk = new Map(g.rows.map((r, i) => [tkey(r.team), i])); const last = g.rows.length - 1;
    const tbl = h('div', { class: 'kgt' }, g.rows.map(r => h('div', { class: 'kg-r' + (KO6.has(tkey(r.team)) ? ' q' : '') }, h('span', { class: 'kg-k' }, r.rank), crest(r.team, 16), h('span', { class: 'kg-n' }, koTm(r.team)), h('small', { class: 'muted' }, r.gd != null && r.gd !== '' ? (r.gd > 0 ? '+' : '') + r.gd : ''), h('b', null, r.pts == null ? '' : r.pts))));
    const ms = (g.ms || []).map(t => {
      const m = t.ms && t.ms[0] && t.ms[0].mo; if (!m) return null; const f = koFt(m) || [0, 0]; const tot = f[0] + f[1], mg = Math.abs(f[0] - f[1]);
      const reds = (m.cards || []).filter(c => c && (c.type === 'R' || c.type === '2Y'));
      const B = (koOdd(x).M.get(m) || []).filter(b => !/^🟥/.test(b));
      if (f[0] !== f[1]) { const wk = tkey(f[0] > f[1] ? m.home : m.away), lk = tkey(f[0] > f[1] ? m.away : m.home); if (rk.get(wk) === last && rk.get(lk) === 0 && last >= 2) B.push('😱 مفاجأة: الأخير غلب الأول'); }
      const gl = k => (m.goals || []).filter(q => q && q.p && sd(q) === k).map(q => koAr(q.p.name) + ' ' + minTxt(q) + (q.og ? ' (ع)' : '') + (q.pen ? ' (ج)' : '')).join('، ');
      const rl = k => reds.filter(c => sd(c) === k).map(c => (c.type === '2Y' ? '🟨🟥 ' : '🟥 ') + koAr((c.p && c.p.name) || '؟') + ' ' + minTxt(c)).join('، ');
      const box = h('div', { class: 'kgm' + (B.length ? ' odd' : ''), role: 'button', onclick: e => koOpen(t, e.currentTarget) },
        h('div', { class: 'kgm-m' }, h('div', { class: 'kgm-t' }, crest(m.home, 18), h('b', null, koTm(m.home))), h('span', { class: 'kgm-s' }, h('bdi', { dir: 'rtl' }, f[0] + ' : ' + f[1])), h('div', { class: 'kgm-t a' }, h('b', null, koTm(m.away)), crest(m.away, 18))),
        (gl('h') || gl('a') || rl('h') || rl('a')) ? h('div', { class: 'kgm-g' }, h('div', null, gl('h'), rl('h') ? h('div', { class: 'kgm-r' }, rl('h')) : null), h('div', null, gl('a'), rl('a') ? h('div', { class: 'kgm-r' }, rl('a')) : null)) : null,
        B.length ? h('div', { class: 'kgm-b' }, B.join(' · ')) : null);
      return box;
    }).filter(Boolean);
    return h('div', { class: 'kgv' }, h('div', { class: 'kg-h' }, bdi(gN(g))), tbl, ms.length ? h('div', { class: 'kgms' }, ms) : null);
  });
  const css = h('style', null, '.ko .kgw{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:10px}.ko .kgv{border:1px solid var(--line);border-radius:14px;padding:8px;background:var(--surface)}.ko .kgv .kg-h{font-size:15px;margin-bottom:4px}.ko .kgt .kg-r{grid-template-columns:16px 18px 1fr 30px 24px}.ko .kgms{margin-top:6px;display:flex;flex-direction:column;gap:5px}.ko .kgm{border:1px solid var(--surface-2);border-radius:10px;padding:5px 7px;cursor:pointer}.ko .kgm.odd{border-color:#e0a800;background:rgba(255,213,79,.12)}.ko .kgm-m{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:6px}.ko .kgm-t{display:flex;align-items:center;gap:4px;min-width:0;font-size:13px}.ko .kgm-t.a{justify-content:flex-end}.ko .kgm-t b{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ko .kgm-s{font-weight:900;font-variant-numeric:tabular-nums;background:var(--surface-2);border-radius:999px;padding:2px 9px;font-size:14px}.ko .kgm-g{display:grid;grid-template-columns:1fr 1fr;gap:6px;font-size:11px;opacity:.8;margin-top:3px;line-height:1.5}.ko .kgm-g>div+div{text-align:end}.ko .kgm-r{color:#b3261e}.ko .kgm-b{font-size:11.5px;font-weight:800;color:#8a6100;margin-top:3px}.ko .kgh{border:2px solid #e0a800;border-radius:14px;padding:8px 10px;margin:0 0 10px;background:rgba(255,213,79,.1)}.ko .kgh div{font-size:13px;padding:2px 0}');
  const hl = koOddBox(x);
  return h('div', null, css, hl, h('div', { class: 'kgw' }, cards), h('div', { class: 'muted small', style: 'margin-top:6px' }, 'الأخضر = تأهل · 👆 اكبس على أي مباراة بتفتح كاملة'));
}

// ⭐ غرائب الموسم: هاتريك، فوز كبير، مهرجان أهداف، طرد، مفاجأة، والخسارة الوحيدة للبطل أو الأهداف القليلة اللي استقبلها (طلب المستخدم 23/12)
function koOdd(x) {
  if (x._odd) return x._odd; const M = new Map(); const L = [];
  const sd = g => (g.side === 'a' || g.side === 'away') ? 'a' : 'h';
  const all = []; (x.gr || []).forEach(g => (g.ms || []).forEach(t => { const m = t.ms && t.ms[0] && t.ms[0].mo; if (m) all.push([m, String(g.n).replace(/^(Group|Gruppe|Grupo)\s*/i, 'المجموعة ')]); }));
  const RL = { 5: 'دور الـ32', 6: 'دور الـ16', 7: 'ربع النهائي', 8: 'نص النهائي', 9: 'النهائي' };
  [5, 6, 7, 8, 9].forEach(r => ((x.R[r] && x.R[r].ties) || []).forEach(t => (t.ms || []).forEach(z => { if (z.mo) all.push([z.mo, RL[r]]); })));
  const add = (m, b) => { if (!M.has(m)) M.set(m, []); M.get(m).push(b); };
  all.forEach(([m]) => { const f = koFt(m); if (!f) return; const tot = f[0] + f[1], mg = Math.abs(f[0] - f[1]);
    const P = new Map(); (m.goals || []).forEach(g => { if (!g || !g.p || g.og) return; const k = String(g.p.id || g.p.name); const o = P.get(k) || { n: 0, nm: g.p.name }; o.n++; P.set(k, o); });
    P.forEach(o => { if (o.n >= 3) add(m, (o.n >= 4 ? '🎩 ' + o.n + ' أهداف لـ' : '🎩 هاتريك ') + koAr(o.nm)); });
    if (tot >= 6) add(m, '🔥 ' + tot + ' أهداف'); else if (mg >= 4) add(m, '💥 فوز كبير');
    const reds = (m.cards || []).filter(c => c && (c.type === 'R' || c.type === '2Y')); if (reds.length) add(m, '🟥 طرد ' + reds.map(c => koAr((c.p && c.p.name) || '؟')).join('، ')); });
  const F = x.R[9] && x.R[9].ties && x.R[9].ties[0];
  if (F && F.w) { const ck = F.W.k, cn = koTm(F.W.t); const CM = all.filter(([m]) => tkey(m.home) === ck || tkey(m.away) === ck);
    const res = CM.map(([m]) => { const f = koFt(m); if (!f) return null; const h0 = tkey(m.home) === ck; const fo = h0 ? f[0] : f[1], ag = h0 ? f[1] : f[0]; return { m, fo, ag }; }).filter(Boolean);
    const lost = res.filter(o => o.fo < o.ag), conc = res.reduce((n, o) => n + o.ag, 0);
    if (lost.length === 1) add(lost[0].m, '⭐ الخسارة الوحيدة للبطل ' + cn); else if (!lost.length && res.length >= 4) M.set('_nl', '⭐ البطل ' + cn + ' ما خسر ولا مباراة');
    if (res.length >= 4 && conc <= 4) res.filter(o => o.ag > 0).forEach(o => add(o.m, '⭐ البطل ' + cn + ' استقبل ' + conc + (conc === 1 ? ' هدف بس' : ' أهداف بس') + ' بكل البطولة، هاد منهم'));
    if (res.length >= 4 && conc === 0) M.set('_cs', '⭐ البطل ' + cn + ' ما استقبل ولا هدف'); }
  all.forEach(([m, w]) => { const b = M.get(m); if (b) { const f = koFt(m) || [0, 0]; L.push([w, koTm(m.home) + ' ' + f[0] + '–' + f[1] + ' ' + koTm(m.away), b.join(' · ')]); } });
  x._odd = { M, L, top: [M.get('_nl'), M.get('_cs')].filter(Boolean) }; return x._odd;
}
function koOddBox(x) { const O = koOdd(x); if (!O.L.length && !O.top.length) return null; return h('details', { class: 'kgh' }, h('style', null, '.ko .kgh{border:2px solid #e0a800;border-radius:14px;padding:8px 10px;margin:0 0 10px;background:rgba(255,213,79,.1)}.ko .kgh summary{cursor:pointer}.ko .kgh div{font-size:13px;padding:3px 0;border-top:1px dashed rgba(224,168,0,.3)}'), h('summary', null, h('b', null, '⭐ الغريب والمميز بهالنسخة (' + (O.L.length + O.top.length) + ')')), O.top.map(t => h('div', null, h('b', null, t))), O.L.map(([g, t, b]) => h('div', null, h('span', { class: 'muted' }, g + ': '), h('b', null, t), ' — ', b))); }

// 🎖 الجوائز من «أرشيف الجوائز» المحفوظ (tmAwardsCollect: المفتاح «رمز|سنة»، o.x = [[الجائزة، الشخص]])
const KO_AWID = { FIWC: 'wc', EURO: 'euro', CL: 'cl', EL: 'el', UCOL: 'ecl', COPA: 'copa', CLI: 'lib', AFCN: 'afcon', AFAC: 'asia', GB1: 'pl', ES1: 'll', L1: 'bl', IT1: 'sa', FR1: 'l1', NL1: 'ere', TR1: 'sl', FAC: 'fac', CDR: 'cdr', DFB: 'dfb', CIT: 'cit', CGB: 'efl', ARCP: 'arab' };
let KO_AWDB = null;
function koAwArch(x, yy) {
  let c = x.cid; try { c = KO_AWID[c] ? c : (TM_ALIAS()[c] || c); } catch (e) {} const aid = KO_AWID[c]; if (!aid || !yy) return Promise.resolve(null);
  const y = /\//.test(String(x.y)) ? yy + 1 : yy;
  if (!KO_AWDB) KO_AWDB = new Promise(res => { try { const q = indexedDB.open('tmAwardsCollect', 1); q.onupgradeneeded = () => { try { q.result.createObjectStore('c'); } catch (e) {} }; q.onsuccess = () => res(q.result); q.onerror = () => res(null); } catch (e) { res(null); } });
  return KO_AWDB.then(d => d ? new Promise(res => { try { const g = d.transaction('c').objectStore('c').get(aid + '|' + y); g.onsuccess = () => { const o = g.result; if (!o || !o.x || !o.x.length) return res(null); res(o.x.filter(z => z && z[1]).map(([l, p]) => [l, (p.a || p.e || '') + (p.x || '')])); }; g.onerror = () => res(null); } catch (e) { res(null); } }) : null);
}
// 🗺 خريطة الموسم المفتوح بالعمود الجانبي (تحت قائمة البطولات) — طلب المستخدم 23/12، وبترتيب الخريطة الأصلية 24/12: 16 ← ربع ← نص ← النهائي
function koWideOK() { try { return matchMedia('(min-width:701px)').matches; } catch (e) { return true; } }
function koOne() { try { return localStorage.getItem('tmMapOne') === '1'; } catch (e) { return false; } }
function koSideMap(d, key, wide) {
  if (!d || !d.meta || !d.meta.id) return null;
  const shb = h('button', { class: 'chip', style: 'font-size:12px;margin-inline-start:6px' }, '📷 صورة كاملة');
  let X = null, EL = null; const lb = () => koOne() ? '🔀 خليها جهتين' : '➡️ خليها جهة وحدة';
  const tgb = wide && koWideOK() ? h('button', { class: 'chip', style: 'font-size:12px;margin-inline-start:6px', onclick: e => { try { localStorage.setItem('tmMapOne', koOne() ? '0' : '1'); } catch (x) {} e.currentTarget.textContent = lb(); if (X && EL) { const n = koBracket(X, null, null, !koOne()); EL.replaceWith(n); EL = n; try { koPh(box, false); } catch (x) {} } } }, lb()) : null;
  const box = h('div', { class: 'ko ' + (wide ? 'kwm card pad' : 'ksm') }, h('div', { class: 'ksm-h' }, '🗺 خريطة الموسم', shb, tgb), h('div', { class: 'muted small' }, '⏳ بجهّز الخريطة…'));
  let st = null; try { const kb = koBlock(d); st = kb && kb.querySelector('style'); st = st ? st.cloneNode(true) : null; } catch (e) {}
  const css = h('style', null, '.ksm{margin-top:10px;border-top:2px solid var(--line);padding-top:8px}.ksm-h{font-weight:900;font-size:15px;padding:2px 4px 6px;color:var(--accent)}.ksm.ko .kb{flex-direction:column!important;overflow:visible!important;gap:8px!important;padding:2px 0 8px!important}.ksm.ko .kb-col{flex:none!important;width:100%!important;min-width:0!important}.ksm.ko .kb-l{gap:6px!important}.ksm.ko .kb-c::before,.ksm.ko .kb-c::after{display:none!important}.ksm.ko .kb-col.many .kb-gs,.ksm.ko .kb-col.many .kb-co{display:block!important}.ksm.ko .kb-c{font-size:13px!important}.ksm.ko .kb-g{font-size:12px!important}.ksm.ko .kb-h{font-size:14px!important}.ksm.ko details.kgs{padding:4px 6px!important;margin:4px 0 8px!important}.ksm.ko .kgs summary{font-size:13px}.ksm.ko .kg-g{grid-template-columns:1fr!important;gap:6px!important}.ksm.ko .kg-ms{grid-template-columns:1fr!important}.ksm.ko .kg-mh{flex-wrap:wrap}.ksm.ko .kb-ch{font-size:13px!important;flex-wrap:wrap;padding:6px 8px!important}.ksm.ko .kb-ch b{font-size:14px!important}.ksm.ko .kb-tph{width:22px!important;height:22px!important}.ksm.ko .kb-ts *{font-size:12.5px}');
  box.prepend(css); if (st) box.prepend(st);
  koBuild(d).then(o => { const x = o.rows.find(r => r.key === key); const has = x && [5, 6, 7, 8, 9].some(r => x.R[r] && x.R[r].ties); if (!has) { box.remove(); return; }
    shb.onclick = () => koShot(x, ((d.meta && (d.meta.ar || d.meta.name)) || '') + ' ' + (x.y || ''), box); const m = box.querySelector('.muted.small'); const el = koBracket(x, null, null, wide && !koOne()); X = x; EL = el; if (m) m.replaceWith(el); else box.append(el); try { koPh(box, false); } catch (e) {} }).catch(() => box.remove());
  return box;
}
// 🧭 ترتيب صفحة الموسم (طلب المستخدم 24/12): القصة ← المباريات ← الخريطة ← الجوائز، وشريط أزرار بيوديك لكل وحدة
function koJump(el) {
  if (!el || !el.isConnected) return false;
  let sc = el.parentElement; while (sc && !(sc.scrollHeight > sc.clientHeight + 4 && /auto|scroll/.test(getComputedStyle(sc).overflowY))) sc = sc.parentElement;
  let top = 0; try { const root = el.getRootNode(); let e = root.querySelector && root.querySelector('#tabs'); while (e && e !== document.body) { const ps = getComputedStyle(e).position; if (ps === 'sticky' || ps === 'fixed') { top = e.getBoundingClientRect().bottom; break; } e = e.parentElement || (e.getRootNode && e.getRootNode().host) || null; } } catch (e) {}
  if (top > (window.innerHeight || 800) * .6) top = 0;
  const dy = el.getBoundingClientRect().top - Math.max(0, top) - 8;
  try { if (sc) sc.scrollBy({ top: dy, behavior: 'smooth' }); else window.scrollBy({ top: dy, behavior: 'smooth' }); } catch (e) { if (sc) sc.scrollTop += dy; }
  return true;
}
function koLayout(app, d, key) {
  const ed = app.querySelector('details.edst');
  const par = ed && ed.parentElement || app;
  const sm = koSideMap(d, key, true);
  const awd = ed && ed.querySelector('details.smb');
  let aw = null; if (awd) { aw = h('section', { class: 'kaw' }); aw.append(awd); }
  const mt = ed && ed.nextElementSibling;
  if (sm) par.append(sm); if (aw) par.append(aw);
  if (!ed) return !!sm;
  const go = (el, msg) => () => { if (el && el.tagName === 'DETAILS' && !el.open && el !== ed) el.open = true; if (!koJump(el)) { try { toast(msg); } catch (e) {} } };
  const B = (t, el, msg) => el ? h('button', { onclick: go(el, msg) }, t) : null;
  const nav = h('div', { class: 'kjn' }, h('style', null, '.kjn{position:sticky;bottom:calc(8px + env(safe-area-inset-bottom,0px));z-index:6;display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:10px auto 4px;padding:6px 8px;width:max-content;max-width:100%;box-sizing:border-box;background:rgba(255,255,255,.96);border:1px solid #cfdcd4;border-radius:999px;box-shadow:0 3px 14px rgba(0,0,0,.14)}.kjn button{font:inherit;font-size:13px;font-weight:700;border:0;border-radius:999px;padding:6px 11px;background:#eef4f0;color:#1f6b46;cursor:pointer}.kjn button:active{background:#1f6b46;color:#fff}.kaw{margin-top:10px}'),
    B('📖 القصة', ed), B('⚽ المباريات', mt && mt !== sm && mt !== aw ? mt : null), B('🗺 الخريطة', sm, 'ما في أدوار إقصائية بهالموسم'), B('🏅 الجوائز', awd, 'ما في جوائز لهالفترة'));
  par.append(nav);
  return true;
}
// 📷 صورة كاملة للخريطة (طلب المستخدم 24/12): بتفتح الخريطة لحالها بصفحة عريضة، وبتتصوّر «صفحة كاملة» أو بتنطبع PDF
function koShot(x, title, from) {
  const w = window.open('', '_blank'); if (!w) { try { toast('سفاري منع فتح الصفحة — اسمحله بالنوافذ المنبثقة'); } catch (e) {} return; }
  try { w.document.write('<p dir=rtl style="font:20px sans-serif;padding:20px">⏳ بجهّز الخريطة…</p>'); } catch (e) {}
  const el = koBracket(x, null, null, koOne() ? false : 2);
  setTimeout(() => {
  el.querySelectorAll('details').forEach(d => { d.open = true; });
  const root = (from && from.getRootNode && from.getRootNode()) || document; let css = '';
  try { (root.querySelectorAll ? root.querySelectorAll('style') : []).forEach(s => { css += s.textContent + '\n'; }); } catch (e) {}
  try { el.querySelectorAll('style').forEach(s => { css += s.textContent + '\n'; }); } catch (e) {}
  const vars = new Set((css.match(/var\(--[a-z0-9-]+/gi) || []).map(v => v.slice(4)));
  let vs = ''; try { const cs = getComputedStyle(from || document.body); vars.forEach(v => { const val = cs.getPropertyValue(v); if (val) vs += v + ':' + val + ';'; }); } catch (e) {}
  const esc = t => String(t || '').replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  const html = '<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=1500"><title>' + esc(title) + '</title><style>' + css + '\nbody{margin:0;padding:14px;font-family:-apple-system,system-ui,sans-serif;background:#fff;' + vs + '}.shbar{position:sticky;top:0;z-index:9;background:#fff;border-bottom:2px solid #1f6b46;padding:8px;margin:-14px -14px 12px;display:flex;gap:10px;align-items:center;flex-wrap:wrap}.shbar button{font:inherit;font-size:16px;border:0;border-radius:10px;padding:8px 14px;background:#1f6b46;color:#fff}.shbar small{color:#555}@media print{.shbar{display:none}}.ko .kb{overflow:visible!important}h1{font-size:24px;margin:4px 0 10px;color:#1f6b46}</style></head><body><div class="shbar"><button onclick="print()">🖨 اطبع / PDF</button><small>📷 للصورة: صوّر الشاشة ← فوق اختار «صفحة كاملة» (Full Page) ← احفظ.</small></div><h1>🗺 ' + esc(title) + '</h1><div class="tmv"><div class="ko">' + el.outerHTML + '</div></div></body></html>';
  try { w.document.open(); w.document.write(html); w.document.close(); } catch (e) {}
  }, 900);
}
