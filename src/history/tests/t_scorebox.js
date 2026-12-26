// ⚽🎯🟨 خانة «الهدافون»: ثلاث مربعات جنب بعض بالآيباد، وزر لكل مربع بالآيفون (scorebox.js)
const { chromium, devices } = require('playwright');
const OUT = process.argv[2] || '/home/user/work/out.js';
const PAGE = '<html><head><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"></head><body><p>x</p></body></html>';
async function seed() {
  const db = await new Promise(r => { const q = indexedDB.open('tm-viewer', 2); q.onupgradeneeded = () => { const d = q.result; d.createObjectStore('tours', { keyPath: 'key' }); d.createObjectStore('idx', { keyPath: 'key' }); d.createObjectStore('assets'); }; q.onsuccess = () => r(q.result); });
  const P = (id, name) => ({ id: String(id), name }), H = { id: 'a', name: 'Ajax Amsterdam' }, A = { id: 'b', name: 'AC Milan' }, z = P(1, 'Zlatan Ibrahimović'), k = P(2, 'Kaká');
  const m = { id: 1, date: '2004-09-14', round: 'Final', home: H, away: A, score: { ft: [3, 0] }, hasDetail: true, subs: [], goals: [{ side: 'h', m: 10, p: z, a: k }, { side: 'h', m: 20, p: z, a: k, pen: true }, { side: 'h', m: 30, p: k }], cards: [{ side: 'h', m: 40, p: z, type: 'Y' }, { side: 'h', m: 50, p: k, type: 'R' }] };
  const meta = { name: 'UEFA Champions League', slug: 'uefa-champions-league', code: 'CL', season: '2004' }, key = 'uefa-champions-league|CL|2004', t = db.transaction(['tours', 'idx'], 'readwrite');
  t.objectStore('tours').put({ key, data: { meta, matches: [m], groups: [], rounds: [], stats: [] } }); t.objectStore('idx').put({ key, meta, n: 1 });
  await new Promise(r => { t.oncomplete = r; }); db.close();
}
(async () => {
  const b = await chromium.launch(); let bad = 0;
  for (const dev of ['iPhone 13', 'iPad Mini']) {
    const p = await (await b.newContext({ ...devices[dev] })).newPage(), errs = [];
    const ok = (n, c, x) => { if (!c) bad++; console.log(dev, c ? '✓' : '✗✗', n, JSON.stringify(x || '')); };
    p.on('pageerror', e => errs.push(e.message));
    await p.route('**/*', r => /^https:\/\/www\.transfermarkt\.com\/$/.test(r.request().url()) ? r.fulfill({ contentType: 'text/html', body: PAGE }) : r.abort());
    await p.goto('https://www.transfermarkt.com/'); await p.evaluate(seed); await p.addScriptTag({ path: OUT }); await p.waitForTimeout(1200);
    await p.evaluate(() => window.__TMTOUROPEN('uefa-champions-league|CL|2004')); await p.waitForTimeout(1200);
    const see = i => p.evaluate(async i => { const r = document.getElementById('tmw-view').shadowRoot; if (i == null) [...r.querySelectorAll('#tabs button')].find(b => /الهدافون/.test(b.textContent)).click(); else r.querySelectorAll('.sct button')[i].click(); await new Promise(z => setTimeout(z, 500)); return [...r.querySelectorAll('.scg>.scb')].map(x => { const q = x.getBoundingClientRect(); return { w: Math.round(q.width), y: Math.round(q.top), t: [...x.querySelectorAll('tbody tr')].map(y => y.lastChild.textContent).join() }; }); }, i);
    const R = await see(null);
    ok('الأرقام', R.map(x => x.t).join('|') === '2,1|2|1,1', R);
    if (/iPad/.test(dev)) ok('الثلاثة جنب بعض', R.every(x => x.w > 200 && x.y === R[0].y), R);
    else { const S = await see(2); ok('مربع واحد كل مرة', R[0].w > 300 && !R[1].w && !R[2].w && !S[0].w && S[2].w > 300, S); }
    ok('بدون أخطاء', !errs.length, errs);
  }
  await b.close(); console.log(bad ? 'ناقص ' + bad : 'كله تمام'); process.exit(bad ? 1 : 0);
})();
