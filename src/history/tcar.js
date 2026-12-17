// ===== 🧭 مسيرات نجوم البطولة: أهم لاعبين البطولة (الهدافين التاريخيين، الأكثر مشاركة، أبطال، لاعبين النهائيات، هدافين المواسم)
// المسيرات نفسها بتنحفظ بمخزن المسيرات العادي (__TMCAR)، وقائمة كل بطولة بتنحفظ هون لحالها (tcar:رمز البطولة) فعرضها سريع.
const TC = { busy: null, cache: new Map() };
const tcId = d => { const id = String(d.meta.id || ''); return TM_ALIAS()[id] || id; };
const tcKey = id => 'tcar:' + id;
async function tcLoad(id) {
  if (TC.cache.has(id)) return TC.cache.get(id);
  let o = null; try { await idb.open(); const v = await idb.req('assets', s => s.get(tcKey(id))); if (v && /^data:application\/json,/.test(v)) o = JSON.parse(decodeURIComponent(v.slice(22))); } catch (e) {}
  o = o || { at: 0, P: {} }; TC.cache.set(id, o); return o;
}
async function tcSave(id, o) { TC.cache.set(id, o); try { await idb.open(); await idb.req('assets', s => s.put('data:application/json,' + encodeURIComponent(JSON.stringify(o)), tcKey(id)), 'readwrite'); } catch (e) {} }
const TC_WHY = { hist: '📜 أرقام تاريخية', fin: '🏆 لعب نهائي', fsc: '⚽ سجّل بنهائي', top: '👟 هداف موسم', ko: '⚔️ سجّل بالأدوار الإقصائية', star: '⭐ نجم' };
async function tcCollect(d, prog) {
  const S = new Map(); const add = (id, name, w, why, y) => { id = String(id || ''); if (!/^\d+$/.test(id) || !name) return; const o = S.get(id) || { id, name, s: 0, why: {}, y: new Set() }; o.s += w; o.why[why] = (o.why[why] || 0) + 1; if (y) o.y.add(y); S.set(id, o); };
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
      const r = (() => { try { return koRank(m); } catch (e) { return 0; } })();
      (m.goals || []).forEach(g => { if (!g || !g.p || g.og) return; const pid = String(g.p.id || ''); if (!/^\d+$/.test(pid)) return; G[pid] = G[pid] || { n: 0, name: g.p.name }; G[pid].n++; if (r === 9) add(pid, g.p.name, 4, 'fsc', y); else if (r >= 7) add(pid, g.p.name, 1, 'ko', y); });
      const ST = window.__TMSTAR; if (ST) ['home', 'away'].forEach(sd => { const LU = m.lineups && m.lineups[sd]; [].concat(LU && LU.starters || [], LU && LU.subs || []).forEach(p => { if (p && p.id && p.name && ST(p.name)) add(p.id, p.name, 0.5, 'star', y); }); }); (m.goals || []).forEach(g => { if (ST && g && g.p && g.p.id && ST(g.p.name)) add(g.p.id, g.p.name, 0, 'star', y); });
      if (r === 9) ['home', 'away'].forEach(sd => { const LU = m.lineups && m.lineups[sd]; (LU && LU.starters || []).forEach(p => { if (p && p.id) add(p.id, p.name, 3, 'fin', y); }); });
    });
    const tops = Object.entries(G).sort((a, b) => b[1].n - a[1].n); if (tops.length) { const mx = tops[0][1].n; tops.filter(t => t[1].n === mx && mx >= 3).forEach(t => add(t[0], t[1].name, 3, 'top', y)); }
    if (i % 4 === 0) await new Promise(z => setTimeout(z, 0));
  }
  return [...S.values()].sort((a, b) => b.s - a.s).map(o => ({ id: o.id, name: o.name, s: Math.round(o.s), why: o.why, y: [...o.y].sort(), st: !!(o.why.star || (window.__TMSTAR && window.__TMSTAR(o.name))) }));
}
function tcBlock(d) {
  const id = tcId(d); const box = h('section', { class: 'card pad tc' });
  const css = h('style', null, '.tc .tc-yr{margin-top:10px}.tc .tc-yh{font-weight:900;color:var(--accent);font-size:16px;border-bottom:2px solid var(--line);padding-bottom:2px}.tc .tc-yh small{font-weight:600;color:var(--muted,#888);font-size:12px}.tc .tc-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px;margin-top:8px}.tc .tc-p{display:flex;flex-direction:column;gap:2px;text-align:start;border:1px solid var(--line);border-radius:12px;padding:7px 9px;background:var(--surface);color:var(--ink);font-size:14px}.tc .tc-p b{font-size:15px}.tc .tc-p small{opacity:.7;font-size:11.5px;line-height:1.35}.tc .tc-p.no{opacity:.55;border-style:dashed}.tc .tc-where{background:rgba(46,157,91,.1);border-radius:10px;padding:6px 9px;margin:4px 0 6px;line-height:1.6}.tc .tc-bar{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:6px 0}.tc .tc-bar input{flex:1 1 150px;font-size:16px;padding:7px 10px;border:1px solid var(--line);border-radius:10px;background:var(--surface);color:var(--ink);min-width:0}');
  const msg = h('div', { class: 'muted small' }); const grid = h('div', { class: 'tc-yrs' }); const q = h('input', { type: 'search', placeholder: '🔎 دوّر على لاعب' });
  const nm = n => { try { return koAr(n) || n; } catch (e) { return n; } };
  let S = { at: 0, P: {} }, cand = null;
  const draw = () => {
    const ids = Object.keys(S.P); const qq = String(q.value || '').trim().toLowerCase();
    const L = ids.map(k => S.P[k]).filter(o => !qq || (o.name + ' ' + nm(o.name)).toLowerCase().includes(qq)).sort((a, b) => String((a.y || [])[0] || '9999').localeCompare(String((b.y || [])[0] || '9999')) || b.s - a.s);
    const card = o => h('button', { class: 'tc-p' + (o.ok ? '' : ' no'), onclick: () => { try { window.__TMCAR.show({ kind: 'player', id: o.id, name: o.name }); } catch (e) { toast('⚠️ افتح المكتبة من ترانسفيرماركت عشان تطلع المسيرة'); } } },
      h('b', null, o.st ? '⭐ ' : '', bdi(nm(o.name))), h('small', null, Object.keys(o.why || {}).filter(k => k !== 'star').map(k => TC_WHY[k] + (o.why[k] > 1 ? ' ×' + o.why[k] : '')).join(' · ')), (o.y || []).length ? h('small', null, bdi(o.y.length > 4 ? o.y[0] + ' ← ' + o.y[o.y.length - 1] + ' (' + o.y.length + ' مواسم)' : o.y.join('، '))) : null);
    const grp = new Map(); L.forEach(o => { const k = (o.y || [])[0] || 'بدون موسم محفوظ'; if (!grp.has(k)) grp.set(k, []); grp.get(k).push(o); });
    grid.replaceChildren(...[...grp.entries()].map(([y, A]) => h('div', { class: 'tc-yr' }, h('div', { class: 'tc-yh' }, bdi(y), h('small', null, ' · أول ظهور لـ' + A.length + ' لاعب')), h('div', { class: 'tc-g' }, A.map(card)))));
    const ok = ids.filter(k => S.P[k].ok).length;
    msg.textContent = ids.length ? '✅ محفوظ لهالبطولة: ' + ok + ' مسيرة من ' + ids.length + ' لاعب' + (S.at ? ' · آخر جمع ' + new Date(S.at).toLocaleDateString('ar') : '') + '. اكبس على أي لاعب تطلع مسيرته.' : 'لسا ما جمعت مسيرات لهالبطولة. اختار كم لاعب وبجيبهم من ترانسفيرماركت بنفس سرعة المسيرات العادية (اللي محفوظين قبل بيطلعوا فورًا).';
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
        if (i % 5 === 4) { S.at = Date.now(); await tcSave(id, S); draw(); }
      }
      S.at = Date.now(); await tcSave(id, S); draw();
    } finally { TC.busy = null; btns.forEach(b => b.disabled = false); sb.remove(); }
  };
  const mk = (t, N) => { const b = h('button', { class: 'btn sm' }, t); b.onclick = () => run(N, B); return b; };
  const B = [mk('⭐ اجمع كل النجوم', 'star'), mk('📥 أهم 30', 30), mk('📥 أهم 80', 80)];
  q.addEventListener('input', draw);
  box.append(css, h('div', { class: 'row' }, h('h2', { style: 'margin:0' }, '🧭 مسيرات نجوم ', bdi(compTitle(d)))),
    h('div', { class: 'muted small', style: 'margin:4px 0' }, 'لاعبين البطولة اللي عليهم ⭐، والهدافين التاريخيين، ولاعبين ومسجلين النهائيات، وهداف كل موسم. مرتبين من أول موسم للأخير (كل لاعب تحت أول موسم لعب فيه).'),
    h('div', { class: 'small tc-where' }, '📍 وين بتنحفظ: هون بالضبط، بتبويب «الإحصائيات» لهالبطولة، قائمة خاصة فيها لحالها. وكل مسيرة كمان بتنضاف لمسيراتك المحفوظة، فبتلاقيها بـ«🔎 دوّر على لاعب».'),
    h('div', { class: 'tc-bar' }, ...B, q), msg, grid);
  tcLoad(id).then(o => { S = o; draw(); });
  return box;
}
