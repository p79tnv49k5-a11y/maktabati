// 🗂 لوحة «كل اللاعبين ومسيراتهم»: PDF بياخدها لحالها كاملة (مش الأسئلة اللي وراها)، والأسماء والأعلام بتتصلّح وقت العرض (car_board.js، shot.js، onepdf.js)
const { chromium, devices } = require('playwright');
const OUT = process.argv[2] || '/home/user/work/out.js';
const PAGE = '<html><head><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"></head><body><h1>TMPAGE</h1></body></html>';
const PIX = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';

function html(PIX) {
  const C = [['LOSC Lille', 'لوسك ليل'], ['FC Lorient', 'لورينت'], ['RC Lens', 'لينس']];
  const st = (n, f) => '<div class="step"><span class="clublogo" style="background-image:url(' + PIX + ')"></span><span class="name">' + n + '</span>' + (f ? '<span class="country"><img class="flag" title="' + f + '" src="' + PIX + '">' + f + '</span>' : '') + '</div>';
  const card = (ar, ci, i) => {
    const first = ci === 0 && i === 0, nm = first ? (ar ? 'عظم' : 'Oso') : (ar ? 'لاعب ' : 'Player Zz') + (ci * 40 + i), id = ci * 40 + i + 1;
    const S = [first ? st(ar ? 'مصنع الجعة' : 'Brasseries', '') : st(ar ? 'شباب ليون' : 'Olympique Lyon Youth', 'فرنسا'), i === 1 ? st(ar ? 'أكاديمية بريستون' : 'Preston Zq Academy', '') : '', st(ar ? C[ci][1] : C[ci][0], 'فرنسا')].join('<i>←</i>');
    return '<div class="snapcard" data-star="' + (i === 2 ? 1 : 0) + '"><div class="snapframe">' + S + '</div><details class="snapans"><summary>👁 إظهار الإجابة</summary><h2>' + nm + '</h2><a href="https://www.transfermarkt.com/x/profil/spieler/' + id + '">افتح صفحة اللاعب ↗</a></details></div>';
  };
  const view = (cl, ar) => '<div class="' + cl + '"' + (ar ? '' : ' hidden style="display:none"') + '>' + C.map((c, ci) => '<details class="snapgrp" open><summary>' + (ar ? c[1] : c[0]) + ' (40)</summary>' + Array.from({ length: 40 }, (_, i) => card(ar, ci, i)).join('') + '</details>').join('') + '</div>';
  return '<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>مسيرات</title></head><body><h1>⚽ مسيرات اللاعبين — FR1</h1>' + view('vA', 1) + view('vE', 0) + '</body></html>';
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
    p.on('dialog', d => { errs.push('سؤال: ' + d.message()); d.dismiss(); });
    await ctx.route('**/*', r => /^https:\/\/www\.transfermarkt\.com\/$/.test(r.request().url()) ? r.fulfill({ contentType: 'text/html', body: PAGE }) : r.abort());
    await p.goto('https://www.transfermarkt.com/');
    /* اسم صلّحه المستخدم بـ✏️ (help.js، kv txtFix) */
    await p.evaluate(() => new Promise(z => { const q = indexedDB.open('tm-30', 2); q.onupgradeneeded = () => ['bank', 'kv', 'img'].forEach(n => q.result.createObjectStore(n)); q.onsuccess = () => { const t = q.result.transaction('kv', 'readwrite'); t.objectStore('kv').put({ 'لاعب 119': { v: 'سمير تجربة', at: Date.now(), id: 'x1' } }, 'txtFix'); t.oncomplete = () => { q.result.close(); z(); }; }; }));
    await p.addScriptTag({ path: OUT });
    await p.waitForTimeout(900);
    const H = html(PIX);
    await p.evaluate(async H => { await window.__SNAPLIB.put({ tool: 'car', kind: 'player', group: '🇫🇷 فرنسا — الدوري الفرنسي', season: '2026/27', sub: '', title: 'car.html', html: H }); await window.__SNAPLIB.open(); }, H);
    await p.waitForTimeout(500);
    const F = code => p.evaluate(code => { const S = document.getElementById('tm-mylib').shadowRoot, f = S.querySelector('iframe'), d = f && f.contentDocument, W = t => new Promise(r => setTimeout(r, t)); return new Function('S', 'd', 'W', 'return (async()=>{' + code + '})()')(S, d, W); }, code);
    await F('[...S.querySelectorAll("button")].find(e=>e.textContent.includes("🧭 المسيرات")).click();await W(500);const o=[...S.querySelectorAll("button")].find(e=>e.textContent.includes("▶ افتح"));o.click();for(let i=0;i<40;i++){await W(150);const f=S.querySelector("iframe");if(f&&f.contentDocument&&f.contentDocument.getElementById("tmBoardBtn"))break}');
    /* الأسماء بصفحة الأسئلة */
    const N = await F('const A=d.querySelector(".vA");return{h:A.querySelector("details.snapans h2").textContent,s:A.querySelector(".step .name").textContent,g:[...A.querySelectorAll("details.snapgrp>summary")].map(x=>x.textContent.trim()).join("|"),o:[...(d.getElementById("snGrp")||{options:[]}).options].map(o=>o.text).join("|")}');
    ok('أسماء محفوظة غلط بتتصلّح (عظم، مصنع الجعة، لورينت)', N.h === 'أوسو' && N.s === 'براسوري' && /^ليل \(40\)\|لوريان \(40\)\|لانس \(40\)/.test(N.g), JSON.stringify(N));
    await F('d.defaultView.scrollTo(0,2500);await W(150)');
    const y0 = await F('return d.defaultView.scrollY');
    await F('d.getElementById("tmBoardBtn").click();await W(500)');
    const B = await F('const B=d.getElementById("tmBoard");return{h:B.querySelector("h2").textContent,tl:B.querySelectorAll(".tl").length,bc:B.querySelector(".bc").textContent,back:d.querySelector(".vA").getClientRects().length,b2:[...B.querySelectorAll(".tl")][1].querySelectorAll(".cs")[1].querySelectorAll(".fg").length,sm:B.querySelector(".tl .n").textContent}');
    ok('اللوحة: عنوان بالعربي، والأسئلة مخفية وراها', /الدوري الفرنسي/.test(B.h) && !/FR1/.test(B.h) && B.back === 0 && /^ليل/.test(B.bc), JSON.stringify(B));
    ok('ما في علم بالغلط لأكاديمية نادي ثاني، ولا «افتح صفحة اللاعب» تحت الاسم', B.b2 === 0 && !/افتح/.test(B.sm));
    const pdf = async pre => { await p.evaluate(() => { window.__TMONELAST = window.__TMONEERR = null; }); await p.evaluate(pre || (() => window.__TMPDF())); for (let i = 0; i < 80; i++) { await p.waitForTimeout(200); const r = await p.evaluate(() => window.__TMONELAST ? { ...window.__TMONELAST, blob: 0 } : window.__TMONEERR ? { err: window.__TMONEERR } : null); if (r) return r; } return {}; };
    const r1 = await pdf();
    ok('PDF: اللوحة كلها صفحة وحدة', r1.pages === 1 && !r1.parts && r1.closed === 0 && /الدوري الفرنسي/.test(r1.name) && r1.n > 120 * 8 && r1.tail.join(' ').includes('لانس'), JSON.stringify(r1));
    ok('PDF: الاسم اللي صلّحه بـ✏️ بيطلع مصلّح', r1.tail.includes('سمير تجربة') && !r1.tail.includes('لاعب 119'));
    const txt = await p.evaluate(() => { const x = document.getElementById('tm-onepdf'), c = x.firstChild; return { t: x.textContent, d: getComputedStyle(c).direction, b: [...x.querySelectorAll('button')].map(b => getComputedStyle(b).direction).join() }; });
    ok('صندوق الـPDF: من اليمين، وبدون «الإجابات»', !/الإجابات/.test(txt.t) && /كل نادي بصفحة لحالها \(3\)/.test(txt.t) && txt.d === 'rtl' && !/ltr/.test(txt.b), JSON.stringify(txt));
    const r2 = await pdf(() => [...document.querySelectorAll('#tm-onepdf button')].find(b => /كل نادي بصفحة لحالها/.test(b.textContent)).click());
    ok('PDF: كل نادي بصفحة', r2.pages === 3 && r2.parts === 3, JSON.stringify(r2));
    await p.evaluate(() => window.__TMONEPDF.shut());
    /* نادي مختار + المميزين */
    await F('const B=d.getElementById("tmBoard"),s=B.querySelector("select");s.value="1";s.onchange();await W(200)');
    const r3 = await pdf();
    ok('PDF: النادي المختار لحاله', r3.pages === 1 && /الدوري الفرنسي — لوريان/.test(r3.name) && r3.n < r1.n / 2 && r3.tail.join(' ').includes('لوريان'), JSON.stringify(r3));
    await p.evaluate(() => window.__TMONEPDF.shut());
    const back = await F('d.getElementById("tmBoard").querySelector(".x").click();await W(300);return{y:d.defaultView.scrollY,v:d.querySelector(".vA").getClientRects().length,b:!!d.getElementById("tmBoard")}');
    ok('الرجوع للأسئلة لنفس المكان', !back.b && back.v > 0 && Math.abs(back.y - y0) < 60, JSON.stringify([y0, back]));
    /* صفحة «👥 اللاعبين»: نفس التصليح */
    const pn = await p.evaluate(() => { const row = (n, i) => '<div><a href="https://www.transfermarkt.com/x/profil/spieler/' + i + '">' + n + '</a><small>مدافع</small></div>'; const d = document.implementation.createHTMLDocument(''); d.body.innerHTML = '<div class="vA">' + row('عظم', 7) + row('فلان', 8) + '</div><div class="vE">' + row('Oso', 7) + row('Zzyx Qqwv', 8) + '</div>'; const n = window.__TMCARNAMES(d); return n + ':' + [...d.querySelectorAll('.vA a')].map(x => x.textContent).join('|'); });
    ok('«👥 اللاعبين»: الغلط بيتصلّح والباقي ما بينلمس', pn === '1:أوسو|فلان', pn);
    ok('بدون أخطاء', !errs.length, errs.join(' | '));
    await ctx.close();
  }
  await b.close();
  console.log(bad ? 'ناقص ' + bad : 'كله تمام');
  process.exit(bad ? 1 : 0);
})();
