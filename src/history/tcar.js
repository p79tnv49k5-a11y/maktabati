// ===== 🧭 مسيرات نجوم البطولة: أهم لاعبين البطولة (الهدافين التاريخيين، الأكثر مشاركة، أبطال، لاعبين النهائيات، هدافين المواسم)
// المسيرات نفسها بتنحفظ بمخزن المسيرات العادي (__TMCAR)، وقائمة كل بطولة بتنحفظ هون لحالها (tcar:رمز البطولة) فعرضها سريع.
const TC = { busy: null, cache: new Map() };
const tcId = d => { const id = String(d.meta.id || ''); return TM_ALIAS()[id] || id; };
const tcKey = id => 'tcar:' + id;
// ☁️ نسخة من القائمة بـtm-30 (kv 'tcar') عشان تنتقل بالمزامنة للجهاز الثاني (الأحدث بـat بيغلب)
function tcX30() { return new Promise(res => { let r; try { r = indexedDB.open('tm-30'); } catch (e) { res(null); return; } r.onupgradeneeded = () => { const d = r.result; ['bank', 'kv', 'img'].forEach(n => { if (!d.objectStoreNames.contains(n)) d.createObjectStore(n); }); }; r.onsuccess = () => res(r.result); r.onerror = () => res(null); }); }
async function tcKvGet() { const d = await tcX30(); if (!d) return {}; try { if (!d.objectStoreNames.contains('kv')) return {}; return await new Promise(res => { const q = d.transaction('kv').objectStore('kv').get('tcar'); q.onsuccess = () => res(q.result || {}); q.onerror = () => res({}); }); } catch (e) { return {}; } finally { d.close(); } }
async function tcKvPut(id, o) { const d = await tcX30(); if (!d) return; try { if (!d.objectStoreNames.contains('kv')) return; await new Promise(res => { const t = d.transaction('kv', 'readwrite'), st = t.objectStore('kv'); const q = st.get('tcar'); q.onsuccess = () => { const A = q.result || {}; A[id] = o; st.put(A, 'tcar'); }; t.oncomplete = res; t.onerror = res; t.onabort = res; }); } catch (e) {} finally { d.close(); } }
async function tcLoad(id) {
  if (TC.cache.has(id)) return TC.cache.get(id);
  let o = null; try { await idb.open(); const v = await idb.req('assets', s => s.get(tcKey(id))); if (v && /^data:application\/json,/.test(v)) o = JSON.parse(decodeURIComponent(v.slice(22))); } catch (e) {}
  try { const k = (await tcKvGet())[id]; if (k && k.P && (+k.at || 0) > (+(o && o.at) || 0)) o = k; else if (o && o.P && Object.keys(o.P).length && !(k && k.P)) tcKvPut(id, o); } catch (e) {}
  o = o || { at: 0, P: {} }; TC.cache.set(id, o); return o;
}
async function tcSave(id, o) { TC.cache.set(id, o); try { await idb.open(); await idb.req('assets', s => s.put('data:application/json,' + encodeURIComponent(JSON.stringify(o)), tcKey(id)), 'readwrite'); } catch (e) {} try { await tcKvPut(id, o); } catch (e) {} }
const TC_WHY = { hist: '📜 أرقام تاريخية', fin: '🏆 لعب نهائي', fsc: '⚽ سجّل بنهائي', top: '👟 هداف موسم', ko: '⚔️ سجّل بالأدوار الإقصائية', star: '⭐ نجم' };
async function tcCollect(d, prog) {
  const TMP = {}; const S = new Map(); const add = (id, name, w, why, y) => { id = String(id || ''); if (!/^\d+$/.test(id) || !name) return; const o = S.get(id) || { id, name, s: 0, why: {}, y: new Set() }; o.s += w; o.why[why] = (o.why[why] || 0) + 1; if (y) o.y.add(y); S.set(id, o); };
  // ١ الأرقام التاريخية (الهداف التاريخي، الأكثر مشاركة، الأكثر تتويجًا، هداف كل نسخة)
  try { const H = await histLoad(d); Object.keys(H.st).forEach(k => { if (!/ewigetorschuetzenliste|rekordspieler|erfolgreichstespieler|torschuetzenkoenige/.test(k)) return; (H.st[k].rows || []).forEach((r, i) => { const c = (r || []).find(x => x && x.t && /\/spieler\/\d+/.test(x.h || '')); if (!c) return; add((c.h.match(/\/spieler\/(\d+)/) || [])[1], c.t, k === 'torschuetzenkoenige' ? 4 : Math.max(2, 8 - i / 6), 'hist'); }); }); } catch (e) {}
  // ٢ مواسم البطولة بالمكتبة: لاعبين النهائي، مسجلين النهائي والأدوار الإقصائية، هداف كل موسم
  const AL = TM_ALIAS(), id = d.meta.id; const same = x => { const i = x && x.data && x.data.meta && x.data.meta.id; return i && (i === id || AL[i] === id || AL[id] === i); };
  const L = lib.filter(same); let i = 0;
  for (const x of L) {
    i++; if (prog && (i % 3 === 1 || i === L.length)) prog('⏳ بقرأ المواسم ' + i + ' / ' + L.length);
    let rec = null; try { rec = (cur && cur.key === x.key) ? cur : await idb.get(x.key); } catch (e) {}
    const dd = rec && rec.data; if (!dd || !dd.matches) continue; const y = (() => { try { return koYear(dd.meta); } catch (e) { return ''; } })();
    const G = {};
    dd.matches.forEach(m => {
      ['home', 'away'].forEach(sd => { const LU = m.lineups && m.lineups[sd]; const tn = m[sd] && m[sd].name; if (tn) [].concat(LU && LU.starters || [], LU && LU.subs || []).forEach(p => { if (p && p.id && !TMP[p.id]) TMP[p.id] = tn; }); });
      const r = (() => { try { return koRank(m); } catch (e) { return 0; } })();
      (m.goals || []).forEach(g => { if (!g || !g.p || g.og) return; const pid = String(g.p.id || ''); if (!/^\d+$/.test(pid)) return; G[pid] = G[pid] || { n: 0, name: g.p.name }; G[pid].n++; if (r === 9) add(pid, g.p.name, 4, 'fsc', y); else if (r >= 7) add(pid, g.p.name, 1, 'ko', y); });
      const ST = window.__TMSTAR; if (ST) ['home', 'away'].forEach(sd => { const LU = m.lineups && m.lineups[sd]; [].concat(LU && LU.starters || [], LU && LU.subs || []).forEach(p => { if (p && p.id && p.name && ST(p.name)) add(p.id, p.name, 0.5, 'star', y); }); }); (m.goals || []).forEach(g => { if (ST && g && g.p && g.p.id && ST(g.p.name)) add(g.p.id, g.p.name, 0, 'star', y); });
      if (r === 9) ['home', 'away'].forEach(sd => { const LU = m.lineups && m.lineups[sd]; (LU && LU.starters || []).forEach(p => { if (p && p.id) add(p.id, p.name, 3, 'fin', y); }); });
    });
    const tops = Object.entries(G).sort((a, b) => b[1].n - a[1].n); if (tops.length) { const mx = tops[0][1].n; tops.filter(t => t[1].n === mx && mx >= 3).forEach(t => add(t[0], t[1].name, 3, 'top', y)); }
    if (i % 4 === 0) await new Promise(z => setTimeout(z, 0));
  }
  return [...S.values()].sort((a, b) => b.s - a.s).map(o => ({ id: o.id, name: o.name, s: Math.round(o.s), why: o.why, y: [...o.y].sort(), st: !!(window.__TMSTAR && window.__TMSTAR(o.name)), t: TMP[o.id] || '' }));
}
function tcBlock(d) {
  const id = tcId(d); const box = h('section', { class: 'card pad tc' });
  const css = h('style', null, '.tc .tc-p{cursor:pointer}.tc .tc-p.gold{background:linear-gradient(135deg,#fff6d1,#ffe9a3);border:2px solid #d4a514;color:#3b2a00}.tc .tc-p.gold .tc-cl{background:rgba(255,255,255,.7)}.tc .tc-og{display:inline-flex;align-items:center;gap:4px;font-size:14px}.tc .tc-bar select{font-size:15px;padding:6px 8px;border:1px solid var(--line);border-radius:10px;background:var(--surface);color:var(--ink)}.tc .tc-hd{display:flex;gap:8px;align-items:center}.tc .tc-hd>div{display:flex;flex-direction:column;min-width:0}.tc .tc-ph{width:44px;height:44px;border-radius:50%;object-fit:cover;object-position:top;flex:none;background:var(--surface-2);display:inline-flex;align-items:center;justify-content:center;overflow:hidden}.tc .tc-ph img{width:100%;height:100%;object-fit:cover;border-radius:50%}.tc .tc-ph:has(img){font-size:0}.tc .tc-car{display:flex;flex-wrap:wrap;gap:4px;margin-top:6px;align-items:center}.tc .tc-cl{display:inline-flex;align-items:center;gap:3px;border:1px solid var(--line);border-radius:999px;padding:2px 8px 2px 5px;font-size:12px;background:var(--surface-2)}.tc .tc-cl img{width:16px;height:16px;object-fit:contain}.tc .tc-cl b{font-size:12px}.tc .tc-cl small{opacity:.7;font-size:10.5px}.tc .tc-cl.ln{border-style:dashed;opacity:.85}.tc .tc-end{font-size:11.5px;opacity:.75}.tc .tc-yr{margin-top:10px}.tc .tc-yh{font-weight:900;color:var(--accent);font-size:16px;border-bottom:2px solid var(--line);padding-bottom:2px}.tc .tc-yh small{font-weight:600;color:var(--muted,#888);font-size:12px}.tc .tc-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(310px,1fr));gap:6px;margin-top:8px}.tc .tc-p{display:flex;flex-direction:column;gap:2px;text-align:start;border:1px solid var(--line);border-radius:12px;padding:7px 9px;background:var(--surface);color:var(--ink);font-size:14px}.tc .tc-p b{font-size:15px}.tc .tc-p small{opacity:.7;font-size:11.5px;line-height:1.35}.tc .tc-p.no{opacity:.55;border-style:dashed}.tc .tc-where{background:rgba(46,157,91,.1);border-radius:10px;padding:6px 9px;margin:4px 0 6px;line-height:1.6}.tc .tc-bar{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:6px 0}.tc .tc-bar input{flex:1 1 150px;font-size:16px;padding:7px 10px;border:1px solid var(--line);border-radius:10px;background:var(--surface);color:var(--ink);min-width:0}');
  const msg = h('div', { class: 'muted small' }); const grid = h('div', { class: 'tc-yrs' }); const q = h('input', { type: 'search', placeholder: '🔎 دوّر على لاعب أو نادي من المسيرة…' });
  const nm = n => { try { return koAr(n) || n; } catch (e) { return n; } };
  let S = { at: 0, P: {} }, cand = null, CARS = null; const F = { star: 0, y: '' };
  const NT = (() => { try { return isNTtour(d); } catch (e) { return false; } })();
  const tcFlag = async (o, c) => { const F0 = n => { try { return n ? flagFor({ name: String(n).split(/[,،/]/)[0].trim() }) || '' : ''; } catch (e) { return ''; } };
    if (NT && o.t) { const f = F0(o.t); if (f) return f; } let f = c && c.nat ? F0(c.nat) : ''; if (f) return f;
    try { const P = (await natProf()).P || {}; const x = P[o.id]; f = F0(x && x.n); if (f) return f; } catch (e) {}
    try { const M = await natLoad(); const x = M && M[o.id]; f = F0(x && x[0]); if (f) return f; } catch (e) {}
    return ''; };
  const draw = () => {
    if (!CARS && window.__TMCAR && window.__TMCAR.all && !draw.ld) { draw.ld = 1; window.__TMCAR.all().then(M => { CARS = M || {}; draw.ld = 0; draw(); }).catch(() => { CARS = {}; draw.ld = 0; }); }
    const ids = Object.keys(S.P); try { const ST = window.__TMSTAR; if (ST) ids.forEach(k => { const o = S.P[k]; if (o) o.st = !!ST(o.name); }); } catch (e) {} const nzz = t => String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي'); const qq = nzz(String(q.value || '').trim());
    const clubsOf = o => { const c = CARS && CARS[o.id]; return ((c && c.st) || []).filter(x => !x.end).map(x => x.n + ' ' + (() => { try { return arTeam(x.n) || arNameOf(x.n) || ''; } catch (e) { return ''; } })()).join(' '); };
    const L = ids.map(k => S.P[k]).filter(o => (!F.star || o.st) && (!F.y || (o.y || []).includes(F.y)) && (!qq || nzz(o.name + ' ' + nm(o.name) + ' ' + clubsOf(o)).includes(qq))).sort((a, b) => String((a.y || [])[0] || '9999').localeCompare(String((b.y || [])[0] || '9999')) || b.s - a.s);
    const clubAr = n => { try { let a = arTeam(n) || arNameOf(n) || ''; if (!/[\u0600-\u06ff]/.test(a)) { try { a = autoAr(String(n).replace(/\b(FC|CF|SC|AC|AS|SS|CD|CA|SV|FK|SK|AFC|CFC|Club|Clube)\b\.?/g, ' ').replace(/\s+/g, ' ').trim()) || ''; } catch (e) {} } return /[\u0600-\u06ff]/.test(a) ? a : n; } catch (e) { return n; } };
    const carRow = c => { const st = (c && c.st) || []; if (!st.length) return h('div', { class: 'muted small' }, 'المسيرة مش محفوظة لسا'); const out = [];
      st.forEach((x, k) => { if (x.end) { out.push(h('span', { class: 'tc-end' }, x.end === 'r' ? '🏁 اعتزل ' + (x.y || '') : '⏸ بدون نادي ' + (x.y || ''))); return; } const nx = st.slice(k + 1).find(z => z.y); const y0 = x.y || '', y1 = nx ? nx.y : 'هلّق';
        out.push(h('span', { class: 'tc-cl' + (x.loan ? ' ln' : '') }, x.id ? h('img', { src: 'https://tmssl.akamaized.net/images/wappen/tiny/' + x.id + '.png', alt: '', loading: 'lazy', referrerpolicy: 'no-referrer', onerror: function () { this.remove(); } }) : null, h('b', null, bdi(clubAr(x.n))), h('small', null, y0 ? h('bdi', { dir: 'ltr' }, y0 + '–' + y1) : nx ? 'لحد ' + y1 : '', x.loan ? ' · إعارة' : ''))); });
      return h('div', { class: 'tc-car' }, out); };
    const card = o => { const ph = h('span', { class: 'tc-ph', 'data-pid': o.id, 'data-full': o.name }, '👤'); const body = h('div', { class: 'tc-cb' }, h('div', { class: 'muted small' }, '⏳')); const fln = h('span', { class: 'tc-fl' });
      (CARS ? Promise.resolve(CARS) : (window.__TMCAR && window.__TMCAR.all ? window.__TMCAR.all() : Promise.resolve({}))).then(async M => { CARS = M; let c = M && M[o.id]; if (!c && o.ok && window.__TMCAR && window.__TMCAR.get) { try { c = await window.__TMCAR.get({ id: o.id, name: o.name }); if (c && CARS) CARS[o.id] = c; } catch (e) {} } body.replaceChildren(carRow(c)); tcFlag(o, c).then(fl => { if (fl && fln.isConnected) fln.textContent = fl + ' '; }).catch(() => {}); if (c && c.ph && ph.isConnected) ph.replaceWith(h('img', { class: 'tc-ph', src: c.ph, alt: '', referrerpolicy: 'no-referrer' })); }).catch(() => body.replaceChildren(carRow(null)));
      return h('div', { class: 'tc-p' + (o.ok ? '' : ' no') + (o.st ? ' gold' : ''), onclick: () => { try { window.__TMCAR.show({ kind: 'player', id: o.id, name: o.name }); } catch (e) { toast('⚠️ افتح المكتبة من ترانسفيرماركت عشان تطلع المسيرة'); } } },
        h('div', { class: 'tc-hd' }, ph, h('div', null, h('b', null, fln, o.st ? '⭐ ' : '', bdi(nm(o.name))), h('small', null, Object.keys(o.why || {}).filter(k => k !== 'star').map(k => TC_WHY[k] + (o.why[k] > 1 ? ' ×' + o.why[k] : '')).join(' · ')), (o.y || []).length ? h('small', null, '📅 بالبطولة: ', bdi(o.y.length > 4 ? o.y[0] + ' ← ' + o.y[o.y.length - 1] + ' (' + o.y.length + ' مواسم)' : o.y.join('، '))) : null)), body); };
    const grp = new Map(); L.forEach(o => { const k = (o.y || [])[0] || 'بدون موسم محفوظ'; if (!grp.has(k)) grp.set(k, []); grp.get(k).push(o); });
    const secs = [...grp.entries()].map(([y, A]) => { const g = h('div', { class: 'tc-g', style: 'min-height:' + Math.min(600, A.length * 40) + 'px' }); g._A = A; return h('div', { class: 'tc-yr' }, h('div', { class: 'tc-yh' }, bdi(y), h('small', null, ' · أول ظهور لـ' + A.length + ' لاعب')), g); });
    grid.replaceChildren(...secs);
    const paint = g => { if (g._done) return; g._done = 1; g.style.minHeight = ''; g.replaceChildren(...g._A.map(card)); try { if (typeof photoFill === 'function') photoFill(g); } catch (e) {} };
    const gs = secs.map(x => x.querySelector('.tc-g')); if ('IntersectionObserver' in window) { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); paint(e.target); } }), { rootMargin: '800px 0px' }); gs.forEach(g => io.observe(g)); } else gs.forEach(paint); gs.slice(0, 1).forEach(paint);
    const ok = ids.filter(k => S.P[k].ok).length;
    msg.textContent = ids.length ? '✅ محفوظ لهالبطولة: ' + ok + ' مسيرة من ' + ids.length + ' لاعب' + (S.at ? ' · آخر جمع ' + new Date(S.at).toLocaleDateString('ar') : '') + '. اكبس على أي لاعب تطلع مسيرته.' : 'لسا ما جمعت مسيرات لهالبطولة. اختار كم لاعب وبجيبهم من ترانسفيرماركت بنفس سرعة المسيرات العادية (اللي محفوظين قبل بيطلعوا فورًا).';
    try { fillY(); } catch (e) {}
  };
  const run = async (N, btns) => {
    if (TC.busy) { TC.busy.stop = 1; return; }
    if (!window.__TMCAR || !window.__TMCAR.get) { msg.textContent = '⚠️ افتح المكتبة من صفحة ترانسفيرماركت عشان أقدر أجيب المسيرات'; return; }
    const stp = TC.busy = { stop: 0 }; btns.forEach(b => b.disabled = true); const sb = h('button', { class: 'btn sm', onclick: () => { stp.stop = 1; } }, '⏹ وقّف'); box.querySelector('.tc-bar').append(sb);
    try {
      cand = cand || await tcCollect(d, t => { msg.textContent = t; });
      const L = N === 'star' ? cand.filter(o => o.st).sort((a, b) => String(a.y[0] || '9999').localeCompare(String(b.y[0] || '9999'))) : cand.slice(0, N); let got = 0, fail = 0; if (!L.length) { msg.textContent = 'ما لقيت لاعبين عليهم ⭐ بالمواسم المحفوظة لهالبطولة.'; return; }
      for (let i = 0; i < L.length && !stp.stop; i++) {
        const o = L[i]; const was = S.P[o.id]; S.P[o.id] = Object.assign({}, o, { ok: was ? was.ok : 0 });
        if (was && was.ok) { got++; continue; }
        msg.textContent = '⏳ ' + (i + 1) + ' / ' + L.length + ': ' + nm(o.name);
        try { const c = await window.__TMCAR.get({ id: o.id, name: o.name }); if (c && (c.st || []).length) { S.P[o.id].ok = 1; got++; } else fail++; }
        catch (e) { const m = String(e && e.message || e); if (/HUMAN/.test(m)) { msg.textContent = '⚠️ ترانسفيرماركت طالب تأكيد إنك إنسان، أكّد بنفسك بالموقع وارجع كمّل (اللي انجمع انحفظ)'; break; } if (/BUSY/.test(m)) { msg.textContent = '⚠️ ترانسفيرماركت مضغوط، جرّب بعد شوي (اللي انجمع انحفظ)'; break; } if (/NOTM/.test(m)) { msg.textContent = '⚠️ افتح المكتبة من ترانسفيرماركت'; break; } fail++; }
        if (i % 5 === 4) { S.at = Date.now(); await tcSave(id, S); CARS = null; draw(); }
      }
      S.at = Date.now(); await tcSave(id, S); CARS = null; draw();
    } finally { TC.busy = null; btns.forEach(b => b.disabled = false); sb.remove(); }
  };
  const mk = (t, N) => { const b = h('button', { class: 'btn sm' }, t); b.onclick = () => run(N, B); return b; };
  const B = [mk('⭐ اجمع مسيرة كل لاعب عليه نجمة', 'star')];
  q.addEventListener('input', draw);
  const stc = h('input', { type: 'checkbox', onchange: e => { F.star = e.target.checked ? 1 : 0; draw(); } });
  const ysel = h('select', { 'aria-label': 'الموسم', onchange: e => { F.y = e.target.value; draw(); } });
  const fillY = () => { const Y = [...new Set([].concat(...Object.values(S.P).map(o => o.y || [])).filter(Boolean))].sort(); const v = F.y; ysel.replaceChildren(h('option', { value: '' }, 'كل المواسم (' + Y.length + ')'), ...Y.map(y => { const op = h('option', { value: y }, y); if (y === v) op.selected = true; return op; })); };
  box.append(css, h('div', { class: 'row' }, h('h2', { style: 'margin:0' }, '🧭 مسيرات نجوم ', bdi(compTitle(d)))),
    h('div', { class: 'muted small', style: 'margin:4px 0' }, 'لاعبين البطولة اللي عليهم ⭐، والهدافين التاريخيين، ولاعبين ومسجلين النهائيات، وهداف كل موسم. مرتبين من أول موسم للأخير (كل لاعب تحت أول موسم لعب فيه).'),
    h('div', { class: 'small tc-where' }, '📍 وين بتنحفظ: هون بالضبط، بتبويب «الإحصائيات» لهالبطولة، قائمة خاصة فيها لحالها، وبتنتقل للجهاز الثاني مع «☁️ مزامنة». وكل مسيرة كمان بتنضاف لمسيراتك المحفوظة، فبتلاقيها بـ«🔎 دوّر على لاعب».'),
    h('div', { class: 'tc-bar' }, ...B), h('div', { class: 'tc-bar' }, q, ysel, h('label', { class: 'tc-og' }, stc, ' ⭐ النجوم بس')), msg, grid);
  tcLoad(id).then(o => { S = o; draw(); const miss = Object.values(S.P).some(x => !x.t); if (NT && miss) tcCollect(d).then(L => { cand = L; let ch = 0; L.forEach(x => { const y = S.P[x.id]; if (y && !y.t && x.t) { y.t = x.t; ch = 1; } }); if (ch) { tcSave(id, S); draw(); } }).catch(() => {}); });
  return box;
}
