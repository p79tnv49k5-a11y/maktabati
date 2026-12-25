// 🪶 الذاكرة و📄 PDF: مجموعة تحدي 30 الخفيفة (qpool.js)، تقسيم «كل البطولات» والصور (snaplight.js)، نسخة PDF كاملة (shot.js)
const { chromium, devices } = require('playwright');
const OUT = process.argv[2] || '/home/user/work/out.js';
const PAGE = '<html><head><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"></head><body><h1>TMPAGE</h1></body></html>';
let x1 = null;
const GIF = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';

async function seed() {
  const db = await new Promise(r => {
    const q = indexedDB.open('tm-30', 2);
    q.onupgradeneeded = () => ['bank', 'kv', 'img'].forEach(n => q.result.createObjectStore(n));
    q.onsuccess = () => r(q.result);
  });
  const t = db.transaction(['bank', 'kv'], 'readwrite'), srs = {}, decks = [];
  for (let d = 0; d < 4; d++) {
    const id = 'T:' + d, qs = [];
    for (let i = 0; i < 3000; i++) qs.push({ i: id + ':' + i, d: id, k: 'b', c: 'أول نادي', v: 1 + i % 3, q: 'أول نادي لعب إله اللاعب ' + d + ' ' + i + '؟', a: 'نادي ' + i, y: String(1950 + i % 75) });
    srs[id + ':2999'] = { b: 1, ok: 1, bad: 1, due: 1, last: 1 };
    t.objectStore('bank').put(qs, id);
    decks.push({ id, name: 'باب ' + d, grp: 'tour', nb: 3000, nl: 0, ns: 0 });
  }
  const sig = 'x';
  t.objectStore('kv').put({ v: 13, at: 5, decks, total: 12000, st: {}, sig }, 'meta');
  t.objectStore('kv').put(srs, 'srs');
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
    const ok = (n, c, x) => { if (!c) bad++; console.log(dev, c ? '✓' : '✗✗', n, x == null ? '' : String(x).slice(0, 240)); };
    p.on('pageerror', e => errs.push(e.message));
    await ctx.route('**/*', r => /^https:\/\/www\.transfermarkt\.com\/$/.test(r.request().url()) ? r.fulfill({ contentType: 'text/html', body: PAGE }) : r.abort());
    await p.goto('https://www.transfermarkt.com/');
    await p.evaluate(seed);
    await p.addScriptTag({ path: OUT });
    await p.waitForTimeout(1200);
    const auto = await p.evaluate(() => window.__TMQAB.on());
    ok('ما في تجهيز لحاله على الجوال', !auto);

    /* النسخ: «كل البطولات» كبيرة + قائمة لاعبين */
    await p.evaluate(async GIF => {
      const S = window.__SNAPLIB, fill = '<i hidden>' + 'x'.repeat(1.1e6) + '</i>', N = 40;
      let h = '<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>كل البطولات</title><style>.a{color:red}\n';
      for (let i = 1; i <= N; i++) h += '.q' + i + '{background-image:url(' + GIF + ')}\n';
      h += '</style></head><body><div id="tmfin-root"><div id="fnAllS"><h1>🏆 لاعبو النهائيات — كل البطولات</h1><select id="fnAllSel">';
      for (let i = 0; i < N; i++) h += '<option value="' + i + '">كأس ' + i + ' — ' + (i % 3 + 1) + ' نهائي</option>';
      h += '</select>';
      for (let i = 0; i < N; i++) { h += '<div class="fnwrap fnar" data-comp="C' + i + '" data-i="' + i + '"' + (i ? ' hidden' : '') + '><h2>كأس ' + i + '</h2><div class="fnbody">'; for (let k = 0; k <= i % 3; k++) h += '<section class="fnfinal" data-id="' + i + k + '" data-q="{}"><span class="qimg q' + (i + 1) + '" role="img" style="width:9px;height:9px;display:inline-block"></span>نهائي ' + i + '-' + k + '</section>'; h += fill + '</div></div>'; }
      h += '</div></div><script>window.BAD=1</' + 'script></body></html>';
      await S.put({ tool: 'fin', kind: 'final', group: '🏅 كل البطولات', season: '', sub: '', title: 'all.html', html: h });
    }, GIF).catch(e => ok('حفظ النسخة', false, e.message));
    const L = await p.evaluate(async () => (await window.__SNAPLIB.list()).map(m => m.group + '|' + m.tool + '|' + m.size));
    ok('النسخة انحفظت', L.some(x => /كل البطولات\|fin\|4\d{7}/.test(x)), L.join(' '));
    await p.evaluate(() => window.__SNAPLIB.open());
    await p.waitForTimeout(700);
    /* تحدي 30 */
    let q = null;
    for (let i = 0; i < 20 && !q; i++) { await p.waitForTimeout(300); q = await p.evaluate(async () => { const d = await new Promise(r => { const q = indexedDB.open('q30pool'); q.onupgradeneeded = () => q.result.createObjectStore('p'); q.onsuccess = () => r(q.result); }); const v = await new Promise(r => { const q = d.transaction('p').objectStore('p').get('pool'); q.onsuccess = () => r(q.result); }); d.close(); return v ? { n: v.qs.length, mine: v.qs.filter(x => /:2999$/.test(x.i)).length, cnt: Object.values(v.cnt).map(o => Object.values(o).reduce((a, b) => a + b, 0)).join() } : null; }); }
    ok('مجموعة خفيفة، وكل اللي جاوبته فيها، والأعداد كاملة', q && q.n < 1500 && q.n > 300 && q.mine === 4 && q.cnt === '3000,3000,3000,3000', JSON.stringify(q));
    const txt = await p.evaluate(() => document.getElementById('tm-mylib').shadowRoot.textContent.replace(/\s+/g, ' '));
    ok('المسار ظاهر بالعدد الكامل', /12000 سؤال/.test(txt) && /محطة محطة/.test(txt));
    ok('البنك ما انلمس', await p.evaluate(async () => { const d = await new Promise(r => { const q = indexedDB.open('tm-30'); q.onsuccess = () => r(q.result); }); const v = await new Promise(r => { const q = d.transaction('bank').objectStore('bank').get('T:1'); q.onsuccess = () => r(q.result.length); }); d.close(); return v === 3000; }));

    /* علمين بنفس الطول وفرقهم حرف واحد لازم يضلوا مختلفين (25/12: مصر طلعت أيرلندا)، والمكرر بيضل ملف واحد */
    await p.evaluate(async () => { const im = c => 'data:image/png;base64,' + 'iVBORw0KGgo' + c.repeat(120) + 'Q'.repeat(500); const S = window.__SNAPLIB; await S.put({ tool: 'ply', kind: 'player', group: 'تجربة أعلام', season: '2026', sub: '', title: 'f.html', html: '<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>أعلام</title></head><body><img class="t1" src="' + im('A') + '"><img class="t2" src="' + im('B') + '"><img class="t3" src="' + im('A') + '"><i hidden>' + 'x'.repeat(5e5) + '</i></body></html>' }); });
    const clk = async (t, w) => { await p.evaluate(t => { const S = document.getElementById('tm-mylib').shadowRoot; [...S.querySelectorAll('button')].find(e => e.textContent.includes(t)).click(); }, t); await p.waitForTimeout(w || 500); };
    await p.evaluate(() => window.__SNAPLIB.open()); await p.waitForTimeout(500); await clk('👥 اللاعبين'); await clk('▶ افتح', 1200);
    x1 = await p.evaluate(() => { const f = document.getElementById('tm-mylib').shadowRoot.querySelector('iframe'), g = c => f.contentDocument.querySelector(c).getAttribute('src'); return [/^blob:/.test(g('.t1')), g('.t1') !== g('.t2'), g('.t1') === g('.t3')].join(); });
    ok('كل علم لحاله', x1 === 'true,true,true', x1);
    await clk('↩ المكتبة', 600);

    /* فتح «كل البطولات» */
    const click = async (t, w) => { await p.evaluate(t => { const S = document.getElementById('tm-mylib').shadowRoot; [...S.querySelectorAll('button')].find(e => e.textContent.includes(t)).click(); }, t); await p.waitForTimeout(w || 500); };
    await click('🏅 النهائيات');
    await click('▶ افتح', 200);
    const F = f => p.evaluate('(async()=>{const S=document.getElementById("tm-mylib").shadowRoot,i=S.querySelector("iframe"),d=i&&i.contentDocument;const W=t=>new Promise(r=>setTimeout(r,t));' + f + '})()');
    for (let i = 0; i < 60; i++) { if (await F('return !!(d&&d.querySelector(".fnfinal"))')) break; await p.waitForTimeout(250); }
    ok('أول بطولة بس', await F('return d.querySelectorAll(".fnfinal").length===1&&!d.defaultView.BAD'));
    const r = await F('const s=d.getElementById("fnAllSel"),W0=[...d.querySelectorAll(".fnwrap[data-i]")];let ok=0;for(const o of [...s.options]){s.value=o.value;s.dispatchEvent(new Event("change"));const w=W0[+o.value];for(let k=0;k<50&&!w.querySelector(".fnbody");k++)await W(20);const n=w.querySelectorAll(".fnfinal").length;if(n===+o.value%3+1&&/blob:/.test(d.defaultView.getComputedStyle(w.querySelector(".qimg")).backgroundImage))ok++}return ok+"|"+d.querySelectorAll(".fnfinal").length');
    ok('كل الـ40 بطولة كاملة، ووحدة محمّلة', r === '40|1', r);

    /* 📄 PDF من صفحة جوّا إطار */
    await F('const w=[...d.querySelectorAll(".fnwrap")].find(w=>w.firstElementChild);const x=d.createElement("div");x.innerHTML=Array.from({length:260},(_,i)=>"<p style=\'height:40px\'>لاعب رقم "+i+"</p>").join("");w.append(x)');
    await p.waitForTimeout(1700);
    const tapB = async (sel, t) => { const xy = await p.evaluate(([sel, t]) => { const e = [...document.querySelectorAll(sel)].find(b => b.textContent.includes(t)); if (!e) return null; const r = e.getBoundingClientRect(); return r.width ? [r.x + r.width / 2, r.y + r.height / 2] : null; }, [sel, t]); if (xy) await p.touchscreen.tap(...xy); return !!xy; };
    const one = async () => { await p.evaluate(() => { window.__TMONELAST = null; }); if (!await tapB('#tm-fab button', 'PDF')) return null; for (let i = 0; i < 60; i++) { await p.waitForTimeout(150); const r = await p.evaluate(async () => { const L = window.__TMONELAST; if (!L) return null; const t = await L.blob.text(); return { ...L, blob: 0, real: (t.match(/\/Type \/Page /g) || []).length, head: t.slice(0, 5), eof: /%%EOF\s*$/.test(t), box: (/MediaBox \[([^\]]*)/.exec(t) || [])[1] }; }); if (r) return r; } return null; };
    const a4 = async () => { const pop = ctx.waitForEvent('page', { timeout: 8000 }).catch(() => null); if (!await tapB('#tm-onepdf button', 'A4')) return null; const n = await pop; if (n) await n.waitForTimeout(700); return n; };
    /* صفحة وحدة طويلة (onepdf.js) */
    let o = await one();
    ok('PDF: صفحة وحدة طويلة', o && o.real === 1 && o.pages === 1 && o.head === '%PDF-' && o.eof && o.h > 10000, o && JSON.stringify([o.real, o.w, o.h, o.box, o.size]));
    ok('PDF: لآخر لاعب', o && o.tail.some(x => /لاعب رقم 259/.test(x)), o && o.tail.join());
    ok('PDF: الإطار المخفي انشال وزر المشاركة موجود', await p.evaluate(() => !document.querySelector('iframe[aria-hidden]') && /نزّل الملف|GoodNotes/.test(document.getElementById('tm-onepdf').textContent)));
    /* A4 للطباعة لسا موجود */
    let n = await a4();
    x1 = n && await n.evaluate(() => [document.querySelectorAll('p').length >= 260, /لاعب رقم 259/.test(document.body.textContent), !/TMPAGE/.test(document.body.textContent), document.scripts.length === 0, document.documentElement.scrollHeight > 10000, document.documentElement.scrollWidth <= innerWidth + 2, !!document.querySelector('.pzbar')].join());
    ok('A4: القائمة كاملة بتبويب لحالها', x1 === 'true,true,true,true,true,true,true', x1);
    if (n) { const pg = await n.pdf({ format: 'A4' }); const c = (pg.toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length; ok('A4: صفحات كثيرة', c >= 8, c); await n.close(); }
    /* قائمة طويلة كثير: بيسأل قبل، وإذا رفضت ما بيفتح إشي */
    let ask = ''; p.once('dialog', x => { ask = x.message(); x.dismiss(); });
    await F('d.body.style.minHeight="130000px"');
    await tapB('#tm-fab button', 'PDF'); await p.waitForTimeout(400); await F('d.body.style.minHeight=""');
    ok('PDF: القائمة الطويلة بتسأل أول', /طويلة كثير/.test(ask) && !await p.evaluate(() => document.getElementById('tm-onepdf')), ask.slice(0, 40));
    /* كل مسيرات الدوري: ملف واحد، كل نادي صفحة، بدون سؤال، ومعه فهرس. ونسخة ثانية بالأسماء */
    await F('const x=d.createElement("div");x.id="grpT";x.innerHTML=[0,1,2].map(i=>"<details class=\\"snapgrp\\" open><summary>نادي تجربة "+i+" (2)</summary><div class=\\"snapcard\\" style=\\"height:"+(42000+i*1000)+"px\\">لاعب أول "+i+"<details class=\\"snapans\\"><summary>👁 إظهار الإجابة</summary><div style=\\"height:300px\\">اسم اللاعب "+i+"</div></details></div></details>").join("");d.body.append(x)');
    await p.evaluate(() => document.getElementById('tm-onepdf') && window.__TMONEPDF.shut());
    o = await one();
    ok('PDF: كل الأندية بملف واحد', o && o.parts === 3 && o.real === 3 && o.closed >= 3 && o.h > 126000 && o.h < 150000, o && JSON.stringify([o.parts, o.real, o.closed, o.h]));
    await p.evaluate(() => { window.__TMONELAST = null; [...document.querySelectorAll('#tm-onepdf button')].find(b => /مع أسماء/.test(b.textContent)).click(); });
    let nm = null; for (let i = 0; i < 80 && !nm; i++) { await p.waitForTimeout(150); nm = await p.evaluate(async () => { const L = window.__TMONELAST; return L && { tail: L.tail.join(), h: L.h, nm: L.name, out: /\/Type \/Outlines[^>]*\/Count 3/.test(await L.blob.text()) }; }); }
    ok('PDF: نسخة مع الأسماء وفهرس', nm && /اسم اللاعب 2/.test(nm.tail) && nm.out && /مع الأسماء/.test(nm.nm), nm && JSON.stringify(nm));
    ok('PDF: الأصل ما تغيّر', await F('const g=d.querySelectorAll("#grpT details.snapgrp");const r=g.length===3&&!d.querySelector("#grpT .snapans").open&&!d.getElementById("pz-slot");d.getElementById("grpT").remove();return r'));
    await p.evaluate(() => window.__TMONEPDF.shut());
    ok('الأصل رجع زي ما كان', await F('return !d.querySelector("[data-pz]")'));

    /* 📄 PDF من أداة عادية، والطباعة من سفاري دغري */
    await click('↩ المكتبة', 900);
    await click('تحدي 30', 900);
    await p.waitForTimeout(1600);
    o = await one();
    ok('PDF: أداة عادية بصفحة وحدة', o && o.real === 1 && o.h > 500, o && JSON.stringify([o.w, o.h, o.name]));
    n = await a4();
    x1 = n && await n.evaluate(() => { const h = [...document.querySelectorAll('*')].find(e => e.shadowRoot); return !!h && /محطة محطة/.test(h.shadowRoot.textContent) && getComputedStyle(h).position === 'static' && document.documentElement.scrollHeight > innerHeight * 1.3; });
    ok('A4: أداة عادية', x1 === true, x1);
    if (n) await n.close();
    x1 = await p.evaluate(async () => { const h = document.getElementById('tm-mylib'); dispatchEvent(new Event('beforeprint')); const a = getComputedStyle(h).position + '|' + (document.documentElement.scrollHeight > innerHeight * 1.3) + '|' + (document.querySelector('h1').getBoundingClientRect().height === 0); dispatchEvent(new Event('afterprint')); await new Promise(r => setTimeout(r, 800)); dispatchEvent(new Event('pointerdown')); await new Promise(r => setTimeout(r, 100)); return a + '|' + getComputedStyle(h).position; });
    ok('طباعة سفاري: كاملة وبترجع', x1 === 'static|true|true|fixed', x1);
    console.log(dev, 'ERR', JSON.stringify(errs)); if (errs.length) bad++;
    await ctx.close();
  }
  await b.close();
  console.log(bad ? '✗✗ ' + bad : 'ALL OK');
  process.exit(bad ? 1 : 0);
})();
