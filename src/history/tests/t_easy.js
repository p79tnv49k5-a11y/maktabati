// 🧭 الأدوار الصح (rndfix.js) والتنقّل السهل (easynav.js)
// مجموعات وهمية، مكرر، سنة غلط، موسم 1906، قرار إداري، الشريط اللي تحت، اختيار الموسم
const { chromium, devices } = require('playwright');
const OUT = process.argv[2] || '/home/user/work/out.js';
const PAGE = '<html><head><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"></head><body><p>x</p></body></html>';

async function seed() {
  localStorage.setItem('tmQAuto', JSON.stringify({ w: 'v13', n: 9 }));
  const db = await new Promise(r => {
    const q = indexedDB.open('tm-viewer', 2);
    q.onupgradeneeded = () => { const d = q.result; d.createObjectStore('tours', { keyPath: 'key' }); d.createObjectStore('idx', { keyPath: 'key' }); d.createObjectStore('assets'); };
    q.onsuccess = () => r(q.result);
  });
  const T = n => ({ id: n, name: n });
  let id = 1;
  const M = (date, round, h, a, ft, x) => Object.assign({ id: id++, date, round, home: T(h), away: T(a), score: { ft }, goals: [], cards: [], subs: [] }, x || {});
  const G = r0 => ({ round: 'المجموعة A', round0: r0 });
  const S = 'Tottenham Hotspur', A = 'Ajax Amsterdam', W = 'Wolverhampton Wanderers';
  const uefa = y => [
    M(y + '-09-10', '', S, 'AC Milan', [2, 1], G('First Round')), M(y + '-09-24', '', 'AC Milan', S, [1, 1], G('First Round')),
    M(y + '-10-20', '', S, A, [1, 0], G('Second Round')), M(y + '-11-03', '', A, S, [0, 0], G('UnknownUnknown')), M(y + '-11-03', '', A, S, [0, 0], G('UnknownUnknown')),
    M((y + 1) + '-05-03', 'Final', W, S, [1, 2]), M((y + 1) + '-05-17', 'Final', S, W, [1, 1])];
  const R = (k, meta, matches, rounds) => ({ key: k, data: { meta, matches, groups: [], rounds: rounds || [] } });
  const oldR = [{ name: 'المجموعة A', order: 0, type: 'group' }, { name: 'Final', order: 1 }];
  const cl = [['Real Madrid', 'FC Porto'], ['AS Roma', 'AC Milan'], ['Real Madrid', 'AS Roma'], ['FC Porto', 'AC Milan'], ['AC Milan', 'Real Madrid'], ['AS Roma', 'FC Porto']];
  const g = (s, n) => [...Array(n)].map((_, i) => ({ m: 10 + i, side: s, p: { id: s + i, name: 'P' + s + i } }));
  const L = [
    R('u|UEFA|1971', { id: 'UEFA', slug: 'uefa-cup', season: '1971', seasonLabel: '71/72', name: 'UEFA Cup 71/72' }, uefa(1971), oldR),
    R('u|UEFA|1972', { id: 'UEFA', slug: 'uefa-cup', season: '1972', seasonLabel: '72/73', name: 'UEFA Cup 72/73' }, uefa(1972), oldR),
    R('c|CDR|1906', { id: 'CDR', slug: 'copa-del-rey', season: '1906', seasonLabel: '06/07', name: 'Copa del Rey 1906/07' }, [M('1907-03-30', 'Final', 'Real Madrid', 'Athletic Bilbao', [1, 0])]),
    R('c|CDR|2006', { id: 'CDR', slug: 'copa-del-rey', season: '2006', seasonLabel: '06/07', name: 'Copa del Rey 06/07' }, [M('2007-06-23', 'Final', 'Sevilla FC', 'Getafe CF', [1, 0])]),
    R('a|AGUC|1985', { id: 'AGUC', slug: 'arabian-gulf-cup', season: '1985', seasonLabel: '1986', ar: 'دوري أبطال آسيا (2002–2024) — قبل النخبة', name: 'Arabian Gulf Cup 1986' }, [M('1986-03-22', 'Group A', 'Bahrain', 'Kuwait', [0, 1])]),
    R('l|CL|1998', { id: 'CL', slug: 'uefa-champions-league', season: '1998', seasonLabel: '98/99', name: 'UEFA Champions League' }, [
      ...cl.map((x, i) => M('1998-09-1' + i, 'Group B', x[0], x[1], [1, 0])),
      ...cl.map((x, i) => M('1998-11-1' + i, 'Schedule', x[1], x[0], [0, 0])),
      M('1998-10-01', 'Group B', 'Real Madrid', 'AS Roma', [0, 3], { goals: g('h', 2).concat(g('a', 1)) }),
      M('1899-05-26', 'Final', 'Real Madrid', 'AC Milan', [2, 1])], [{ name: 'Group B', order: 0, type: 'group' }, { name: 'Schedule', order: 1 }, { name: 'Final', order: 2 }])];
  const t = db.transaction(['tours', 'idx'], 'readwrite');
  L.forEach(r => { t.objectStore('tours').put(r); t.objectStore('idx').put({ key: r.key, data: { meta: r.data.meta, matches: r.data.matches.map(m => ({ id: m.id, date: m.date })), light: 1 } }); });
  await new Promise(z => { t.oncomplete = z; });
  db.close();
}

(async () => {
  const b = await chromium.launch();
  let bad = 0;
  for (const dev of ['iPhone 13', 'iPad Mini']) {
    const ctx = await b.newContext({ ...devices[dev] });
    const p = await ctx.newPage();
    const errs = [];
    const ok = (n, c, x) => { if (!c) bad++; console.log(dev, c ? '✓' : '✗✗', n, x == null ? '' : String(x).slice(0, 260)); };
    p.on('pageerror', e => errs.push(e.message));
    p.on('console', m => { if (m.type() === 'error' && /Error:/.test(m.text())) errs.push(m.text().slice(0, 200)); });
    await p.route('**/*', r => /^https:\/\/www\.transfermarkt\.com\//.test(r.request().url()) ? r.fulfill({ contentType: 'text/html', body: PAGE }) : r.abort());
    await p.goto('https://www.transfermarkt.com/');
    await p.evaluate(seed);
    await p.addScriptTag({ path: OUT });
    await p.waitForTimeout(1500);
    const txt = s => p.evaluate(s => { const e = document.getElementById('tmw-view').shadowRoot.querySelector(s); return e ? e.textContent.replace(/\s+/g, ' ').trim() : ''; }, s);
    const all = s => p.evaluate(s => [...document.getElementById('tmw-view').shadowRoot.querySelectorAll(s)].map(e => [...(e.children.length ? e.children : [e])].map(c => c.textContent.trim()).join(' ')), s);
    const tap = async (s, i, w) => { await p.evaluate(([s, i]) => { const L = [...document.getElementById('tmw-view').shadowRoot.querySelectorAll(s)]; L.at(i).click(); }, [s, i || 0]); await p.waitForTimeout(w || 350); };
    const op = async k => { await p.evaluate(k => { window.__TMTOUROPEN(k); }, k); await p.waitForTimeout(1300); };

    await op('u|UEFA|1971');
    let x = (await all('#rchips .chip')).join('|');
    ok('أدوار الكأس', x === 'الأول|الثاني|🏆 النهائي', x);
    ok('بيفتح عالنهائي', /^النهائي/.test(await txt('.rtitle')));
    x = await txt('#tname'); ok('الاسم قصير', x === 'كأس الاتحاد الأوروبي', x);
    x = await txt('#tsub'); ok('المكرر مرة وحدة', /6 مباراة/.test(x), x);
    const m = await p.evaluate(() => { const R = document.getElementById('tmw-view').shadowRoot; return [R.querySelector('.top').offsetHeight, R.querySelector('.tmv').scrollWidth - innerWidth]; });
    ok('الراس مش عالي وبدون عرض زايد', m[0] < 130 && m[1] <= 0, m);
    await tap('#rchips .chip', 1);
    x = await txt('.rtitle'); ok('الدور الثاني مباراتين', /^الدور الثاني ?2/.test(x), x);
    ok('التاريخ بالعربي', /الأربعاء 20\/10\/1971/.test(await txt('.rsec')));
    await tap('.ennx .pri'); ok('زر الدور اللي بعده', /^النهائي/.test(await txt('.rtitle')));
    x = (await all('.enbar button')).join('|'); ok('الشريط', /البطولات/.test(x) && /المباريات/.test(x) && /72\/73/.test(x), x);
    await tap('.enbar .ens', -1, 1300);
    x = await txt('#tsub'); ok('الموسم اللي بعده', /^72\/73/.test(x), x);
    await tap('#enttl');
    x = (await all('.enc')).join('|'); ok('مواسم مع بطلها', /71\/72 🏆 توتنهام/.test(x), x);
    await p.evaluate(() => { const i = document.getElementById('tmw-view').shadowRoot.querySelector('.enq'); i.value = 'كأس ملك إسبانيا 2007'; i.dispatchEvent(new Event('input')); });
    x = await all('.enc'); ok('بحث مع السنة', x.length === 1 && /06\/07/.test(x[0]), x.join('|'));
    await tap('.enc', 0, 1300);
    ok('2007 قصته إشبيلية', /إشبيلية/.test(await txt('.edst summary')), await txt('#tsub'));
    await op('c|CDR|1906');
    x = await txt('#tsub') + ' ' + (await txt('.edst summary')).slice(0, 80); ok('1907 قصته إله', /^1906\/07/.test(x) && !/إشبيلية/.test(x), x);
    await op('a|AGUC|1985');
    x = await txt('#tname'); ok('اسم كأس الخليج', /^كأس الخليج/.test(x), x);
    await op('l|CL|1998');
    x = await txt('.rtitle'); ok('المجموعة كاملة', /المجموعة B ?13/.test(x), x + ' ' + (await all('#rchips .chip')).join('|'));
    ok('قرار إداري', /بقرار · بالملعب 2:1/.test(await txt('.rsec')));
    await tap('#rchips .chip', -1);
    x = await txt('.rsec'); ok('سنة غلط انصلحت', /26\/5\/1999/.test(x), x.slice(0, 120));
    await tap('#enmr');
    ok('⋯ بتفتح الباقي', await p.evaluate(() => { const R = document.getElementById('tmw-view').shadowRoot; return !R.querySelector('#enmore').hidden && !!R.querySelector('.libnav'); }));
    ok('المحفوظ ما تغيّر', await p.evaluate(async () => {
      const d = await new Promise(r => { const q = indexedDB.open('tm-viewer'); q.onsuccess = () => r(q.result); });
      const v = await new Promise(r => { const q = d.transaction('tours').objectStore('tours').get('u|UEFA|1971'); q.onsuccess = () => r(q.result); });
      d.close(); return v.data.matches.length === 7 && v.data.matches[0].round === 'المجموعة A';
    }));
    console.log(dev, 'ERR', JSON.stringify(errs)); if (errs.length) bad++;
    await ctx.close();
  }
  await b.close();
  console.log(bad ? '✗✗ ' + bad : 'ALL OK');
  process.exit(bad ? 1 : 0);
})();
