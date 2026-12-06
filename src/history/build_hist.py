import re,sys
MODS=['hist_core.js','wc_euro.js','cl_src.js','afcon.js','afcon_x.js','gold.js']
src=open('base0.js',encoding='utf8').read()
lines=src.split('\n')
assert lines[3436]=='}};', lines[3436][:20]
inj='\n'.join(open('mod/'+f,encoding='utf8').read() for f in MODS if __import__('os').path.exists('mod/'+f))
lines.insert(3437,inj)
s='\n'.join(lines)
def rep(o,n,cnt=1):
    global s
    assert s.count(o)==cnt,(s.count(o),o[:80])
    s=s.replace(o,n)
# genEd (بنك الأسئلة): الغرائب ممكن تكون كائنات + الروابط
rep("(s.ev||[]).map(f=>'🎢 '+f)","(s.ev||[]).map(f=>'🎢 '+(typeof f==='string'?f:f.t)),(s.ln||[]).map(f=>'🔗 '+f)")
# edCard بعارض المكتبة: مستوى + موثوقية + مصدر خاص + وسائط، والروابط والخلافات والمصادر، وعمق النسخة، والأسماء اللي بتربطها، وأزرار الخط الزمني
LV="['','أساسي','متقدم','خبراء','موسوعي']"
o="s.ev && s.ev.length ? h('div', { class: 'edev' }, h('b', null, '🎢 غرائب البطولة'), h('ul', { class: 'edf' }, s.ev.map(x => h('li', null, x)))) : null,"
HT="(window.__TMHIST || null)"
n=("s.ev && s.ev.length ? h('div', { class: 'edev' }, h('b', null, '🎢 غرائب البطولة'), h('ul', { class: 'edf' }, s.ev.map(x => { const X = typeof x === 'string' ? { t: x, l: 3 } : x; const R = "+HT+" ? "+HT+".rel(x, s) : null; const MI = { 'فيديو': '🎞', 'صورة': '📷', 'جريدة': '📰', 'صوت': '🎧' };"
   " return h('li', null, h('span', { class: 'edlv l' + (X.l || 3) }, "+LV+"[X.l || 3]), R ? h('span', { class: 'edrl ' + R.k, title: 'درجة الموثوقية' }, R.ic + ' ' + R.lab) : null, ' ', X.t, (X.s || []).map(([t, u]) => h('a', { class: 'edsl', href: u, target: '_blank', rel: 'noopener' }, '📎 ' + t)), (X.m || []).map(([t, u, ty]) => h('a', { class: 'edsl edmd', href: u, target: '_blank', rel: 'noopener' }, (MI[ty] || '🎞') + ' ' + t))); }))) : null,"
 "s.med && s.med.length ? h('div', { class: 'edev' }, h('b', null, '🎞 صور وفيديوهات وجرايد من وقتها'), h('div', null, s.med.map(([t, u, ty]) => h('a', { class: 'edsl edmd', href: u, target: '_blank', rel: 'noopener' }, ({ 'فيديو': '🎞', 'صورة': '📷', 'جريدة': '📰', 'صوت': '🎧' }[ty] || '🎞') + ' ' + t)))) : null,"
 "s.ln && s.ln.length ? h('div', { class: 'edev' }, h('b', null, '🔗 اربطها ببعض'), h('ul', { class: 'edf' }, s.ln.map(x => h('li', null, x)))) : null,"
 "(() => { const E = "+HT+" ? "+HT+".ents(s.comp, s.year) : []; return E.length ? h('div', { class: 'edev edent' }, h('b', null, '🧭 نفس الأسماء بنسخ ثانية'), E.slice(0, 12).map(o => h('div', null, o.ic + ' ' + o.n + ': ', o.L.slice(0, 5).map(L => h('a', { class: 'edsl', href: '#', onclick: ev => { ev.preventDefault(); "+HT+" && "+HT+".year(L.y, { fromViewer: true, focus: L.k }); } }, L.lab))))) : null; })(),"
 "s.dis && s.dis.length ? h('div', { class: 'edev eddis' }, h('b', null, '⚖️ مختلف عليه بين المصادر'), h('ul', { class: 'edf' }, s.dis.map(x => h('li', null, x)))) : null,"
 "s.src && s.src.length ? h('details', { class: 'edq' }, h('summary', null, '📚 المصادر (' + s.src.length + ')' + (s.vf ? ' · ✔︎ متحقق' : '')), s.vf ? h('div', { class: 'muted small' }, s.vf) : null, h('ul', { class: 'edf' }, s.src.map(([t, u]) => h('li', null, h('a', { class: 'lk', href: u, target: '_blank', rel: 'noopener' }, t))))) : null,"
 "(() => { const SC = "+HT+" ? "+HT+".score(s) : null; return SC ? h('div', { class: 'muted small', style: 'margin-top:6px' }, '📊 عمق النسخة: ' + SC.v + '/100 (' + SC.g + ') — ' + SC.own + ' غريبة بمصدرها · ' + SC.cats.length + ' أنواع قصص · ' + SC.med + ' صورة/فيديو/جريدة') : null; })(),"
 "window.__TMHIST ? h('div', { class: 'row', style: 'margin-top:8px;gap:6px;flex-wrap:wrap' }, h('button', { class: 'btn sm', onclick: () => window.__TMHIST.year(s.year, { fromViewer: true, focus: s.comp }) }, '🕰 الخط الزمني ' + s.year), h('button', { class: 'btn sm', onclick: () => window.__TMHIST.stories(s.comp, null, { fromViewer: true }) }, '📖 كل قصص البطولة'), h('button', { class: 'btn sm', onclick: () => window.__TMHIST.prog() }, '📋 سجل التقدم')) : null,")
rep(o,n)
css=('.tmv .edsl{display:inline-block;margin-inline-start:6px;font-size:11px;color:var(--accent);text-decoration:none}.tmv .edmd{color:#8a2f6a}'
 '.tmv .edlv{display:inline-block;font-size:10px;padding:0 6px;border-radius:8px;background:var(--accent-soft);color:var(--accent);font-weight:700}.tmv .edlv.l3{background:var(--warn-soft);color:var(--warn)}.tmv .edlv.l4{background:#ece4ff;color:#5b3aa8}'
 '.tmv .edrl{display:inline-block;font-size:10px;padding:0 5px;border-radius:8px;border:1px solid var(--line);color:var(--ink-2);margin-inline-start:4px}.tmv .edrl.d{border-color:#e8b04a;color:var(--warn)}'
 '.tmv .eddis{border-inline-start:3px solid var(--warn);padding-inline-start:6px}.tmv .edent div{font-size:12px;line-height:1.9}')
rep('const VIEWER_CSS = ".tmv{','const VIEWER_CSS = "'+css+'.tmv{')
rep('Q30V=9','Q30V=11')
# edComp: أمم أفريقيا والكأس الذهبية
o="if(id==='CONC'||/confederations-cup/.test(sl))return 'CONC';"
rep(o,o+"if(id==='AFCN'||/afrika-cup|africa-cup|coupe-dafrique/.test(sl))return 'AFCN';if(id==='GOCU'||/gold-cup|concacaf-meisterschaft/.test(sl))return 'GOLD';")
# edFind: اسم النسخة الرسمي (والنسخ اللي انلعبت بالسنة اللي بعدها بترجع سنة)
o="  if(k==='CL'){"
rep(o,"  if(k==='AFCN'||k==='GOLD'){const {y,my}=edYear(meta,matches);const L=+(String(meta&&meta.seasonLabel||'').match(/(\\d{4})/)||[])[1]||0;for(const c of [L&&(!my||Math.abs(my-L)<=1)?L:0,my,my-1,y,(+(meta&&meta.season)||0)+1])if(c&&E[c])return pack(c);return null}\n"+o)
# genEd: اسم المجموعة للبطولات اللي مش بكتالوج ترانسفيرماركت
rep("const C=compInfo({id:k}).name,dk=deckKey(C);","let C=compInfo({id:k}).name;if(!C||C===k)C=E.name;const dk=deckKey(C);")
# عارض المكتبة: فهرس كل المواسم المحفوظة (للخط الزمني)
o="}, add, openKey, openLib() {"
rep(o,"}, async index() { for (let i = 0; i < 1800 && !READY; i++) await new Promise(r => setTimeout(r, 100)); const nameOf = m => (TM_ENTRY_OF(TM_BASE_META(m)) || {}).n || m.ar || m.name || m.id; return lib.filter(x => !x.data.meta.sample).map(x => { const m = x.data.meta; let y0 = 0, y1 = 0; (x.data.matches || []).forEach(mm => { const t = String(mm && mm.date || '').match(/\\b(18|19|20)\\d\\d\\b/); if (t) { const v = +t[0]; if (!y0 || v < y0) y0 = v; if (v > y1) y1 = v; } }); if (!y1) { const v = +(String(m.seasonLabel || m.season || '').match(/(\\d{4})(?!.*\\d{4})/) || [])[1] || 0; y1 = y0 = v; } return { key: x.key, id: m.id || '', slug: m.slug || '', name: nameOf(m), label: m.seasonLabel || m.season || '', y0, y1 }; }); }, add, openKey, openLib() {")
# أداة البطولات: جسر للخط الزمني (فهرس + فتح موسم داخل مكتبة البطولات)
o="async function showResult() {"
rep(o,"window.__TMTOURIDX = async () => { try { return await ensureViewer(true).index(); } catch (e) { return []; } };\nwindow.__TMTOUROPEN = (key, back) => { const v = ensureViewer(); if (back) HUBBACK = back; vhost.style.display = 'block'; try { host.style.display = 'none'; } catch (e) {} v.openKey(key); };\n"+o)
# مكتبتي ← البطولات: زر الخط الزمني جنب «أداة جمع البطولات»
o="ext.tours.collect?el('button',{onclick:()=>{close();ext.tours.collect()}},'⚽ أداة جمع البطولات'):null"
rep(o,o+",window.__TMHIST?el('button',{onclick:()=>{try{window.__TMHIST.year(null,{onGo:()=>{HOST.style.display='none'},onBack:()=>{HOST.style.display=''}})}catch(e){}}},'🕰 الخط الزمني'):null,window.__TMHIST?el('button',{onclick:()=>{try{window.__TMHIST.stories(null,null,{onGo:()=>{HOST.style.display='none'},onBack:()=>{HOST.style.display=''}})}catch(e){}}},'📖 مكتبة القصص'):null")
# عارض المكتبة: إذا صار خطأ بعرض موسم، اعرض الخطأ وقصة البطولة بدل صفحة فاضية
rep("if (!q) { const ec = edCard(d); if (ec) out.push(ec); }","if (!q) { let ec = null; try { ec = edCard(d); } catch (e) { ec = h('div', { class: 'muted small' }, '⚠️ القصة ما انعرضت: ' + (e && e.message)); } if (ec) out.push(ec); }")
o="const v = { matches: viewMatches, groups: viewGroups, scorers: viewScorers, stats: viewStats, stadiums: viewStadiums, quiz: viewQuiz }[tab](d);"
rep(o,"let v; try { v = { matches: viewMatches, groups: viewGroups, scorers: viewScorers, stats: viewStats, stadiums: viewStadiums, quiz: viewQuiz }[tab](d) || []; } catch (e) { let ec = null; try { ec = edCard(d); } catch (e2) {} v = [h('section', { class: 'card pad', style: 'border:2px solid #e0a800' }, h('b', null, '⚠️ صار خطأ بعرض هالموسم'), h('div', { class: 'muted small', dir: 'ltr' }, String(e && (e.stack || e.message) || e).slice(0, 400)), h('div', { class: 'muted small' }, 'صوّر هاي الرسالة وابعتها، وجرّب «الأحدث» أو موسم ثاني.')), ec]; try { console.error(e); } catch (e3) {} }")
open('out.js','w',encoding='utf8').write(s)
print('ok',len(s))
