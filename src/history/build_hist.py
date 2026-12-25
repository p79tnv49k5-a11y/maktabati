import re,sys
MODS=['hist_core.js','wc_euro.js','wc_src.js','cl_src.js','cl_ev_src.js','euro_src.js','src_extra.js','afcon.js','afcon_x.js','gold.js','fina.js','acl.js','gulf.js','arab.js','afac.js','copa.js','lib_cup.js','el.js','cwc.js','acc.js','caf.js','l_fac.js','l_cdr.js','l_cit.js','l_dfb.js','l_dfb_x.js','l_efl.js','l_frc.js','l_frc_old.js','l_usc.js','l_ic.js','l_sup.js','l_sup_old.js','l_new26.js','l_coach_old.js','l_coach_cup_old.js','l_pl.js','l_ll.js','l_sa.js','l_bl.js','l_l1.js','l_eng_old.js','l_old.js','l_prom.js','l_prom_old.js','l_prom_eng_old.js','l_rel.js','l_ru.js','show_facts.js','stad.js','kw.js','kw2.js','kw3.js','cover.js','arfix.js','nametok.js','l_tops_old.js','wc_rec.js','qfix.js']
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
HT="(window.__TMED || null)"
n=("s.ev && s.ev.length ? h('div', { class: 'edev' }, h('b', null, '🎢 غرائب البطولة'), h('ul', { class: 'edf' }, s.ev.map(x => { const X = typeof x === 'string' ? { t: x, l: 3 } : x; const R = "+HT+" ? "+HT+".rel(x, s) : null; const MI = { 'فيديو': '🎞', 'صورة': '📷', 'جريدة': '📰', 'صوت': '🎧' };"
   " return h('li', null, h('span', { class: 'edlv l' + (X.l || 3) }, "+LV+"[X.l || 3]), R ? h('span', { class: 'edrl ' + R.k, title: 'درجة الموثوقية' }, R.ic + ' ' + R.lab) : null, ' ', X.t, (X.s || []).map(([t, u]) => h('a', { class: 'edsl', href: u, target: '_blank', rel: 'noopener' }, '📎 ' + t)), (X.m || []).map(([t, u, ty]) => h('a', { class: 'edsl edmd', href: u, target: '_blank', rel: 'noopener' }, (MI[ty] || '🎞') + ' ' + t))); }))) : null,"
 "s.med && s.med.length ? h('div', { class: 'edev' }, h('b', null, '🎞 صور وفيديوهات وجرايد من وقتها'), h('div', null, s.med.map(([t, u, ty]) => h('a', { class: 'edsl edmd', href: u, target: '_blank', rel: 'noopener' }, ({ 'فيديو': '🎞', 'صورة': '📷', 'جريدة': '📰', 'صوت': '🎧' }[ty] || '🎞') + ' ' + t)))) : null,"
 "s.ln && s.ln.length ? h('div', { class: 'edev' }, h('b', null, '🔗 اربطها ببعض'), h('ul', { class: 'edf' }, s.ln.map(x => h('li', null, x)))) : null,"
 "(() => { const E = "+HT+" ? "+HT+".ents(s.comp, s.year) : []; return E.length ? h('div', { class: 'edev edent' }, h('b', null, '🧭 نفس الأسماء بنسخ ثانية'), E.slice(0, 12).map(o => h('div', null, o.ic + ' ' + o.n + ': ', o.L.slice(0, 5).map(L => h('a', { class: 'edsl', href: '#', onclick: ev => { ev.preventDefault(); "+HT+" && "+HT+".year(L.y, { fromViewer: true, focus: L.k }); } }, L.lab))))) : null; })(),"
 "s.dis && s.dis.length ? h('div', { class: 'edev eddis' }, h('b', null, '⚖️ مختلف عليه بين المصادر'), h('ul', { class: 'edf' }, s.dis.map(x => h('li', null, x)))) : null,"
 "s.src && s.src.length ? h('details', { class: 'edq' }, h('summary', null, '📚 المصادر (' + s.src.length + ')' + (s.vf ? ' · ✔︎ متحقق' : '')), s.vf ? h('div', { class: 'muted small' }, s.vf) : null, h('ul', { class: 'edf' }, s.src.map(([t, u]) => h('li', null, h('a', { class: 'lk', href: u, target: '_blank', rel: 'noopener' }, t))))) : null,"
 "(() => { const SC = "+HT+" ? "+HT+".score(s) : null; return SC ? h('div', { class: 'muted small', style: 'margin-top:6px' }, '📊 عمق النسخة: ' + SC.v + '/100 (' + SC.g + ') — ' + SC.own + ' غريبة بمصدرها · ' + SC.cats.length + ' أنواع قصص · ' + SC.med + ' صورة/فيديو/جريدة') : null; })(),"
 "window.__TMED ? h('div', { class: 'row', style: 'margin-top:8px;gap:6px;flex-wrap:wrap' }, h('button', { class: 'btn sm', onclick: () => window.__TMED.year(s.year, { fromViewer: true, focus: s.comp }) }, '🕰 الخط الزمني ' + s.year), h('button', { class: 'btn sm', onclick: () => window.__TMED.stories(s.comp, null, { fromViewer: true }) }, '📖 كل قصص البطولة'), h('button', { class: 'btn sm', onclick: () => window.__TMED.prog() }, '📋 سجل التقدم')) : null,")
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
rep(o,"}, async getRec(key) { return await idb.get(key); }, async index() { for (let i = 0; i < 1800 && !READY; i++) await new Promise(r => setTimeout(r, 100)); const nameOf = m => (TM_ENTRY_OF(TM_BASE_META(m)) || {}).n || m.ar || m.name || m.id; return lib.filter(x => !x.data.meta.sample).map(x => { const m = x.data.meta; let y0 = 0, y1 = 0; (x.data.matches || []).forEach(mm => { const t = String(mm && mm.date || '').match(/\\b(18|19|20)\\d\\d\\b/); if (t) { const v = +t[0]; if (!y0 || v < y0) y0 = v; if (v > y1) y1 = v; } }); if (!y1) { const v = +(String(m.seasonLabel || m.season || '').match(/(\\d{4})(?!.*\\d{4})/) || [])[1] || 0; y1 = y0 = v; } return { key: x.key, id: m.id || '', slug: m.slug || '', name: nameOf(m), label: m.seasonLabel || m.season || '', y0, y1 }; }); }, add, openKey, openLib() {")
# أداة البطولات: جسر للخط الزمني (فهرس + فتح موسم داخل مكتبة البطولات)
o="async function showResult() {"
rep(o,"window.__TMTOURGET = async (key) => { try { return await ensureViewer(true).getRec(key); } catch (e) { return null; } };\nwindow.__TMTOURIDX = async () => { try { return await ensureViewer(true).index(); } catch (e) { return []; } };\nwindow.__TMTOUROPEN = (key, back) => { const v = ensureViewer(); if (back) HUBBACK = back; vhost.style.display = 'block'; try { host.style.display = 'none'; } catch (e) {} v.openKey(key); };\n"+o)
# مكتبتي ← البطولات: زر الخط الزمني جنب «أداة جمع البطولات»
o="ext.tours.collect?el('button',{onclick:()=>{close();ext.tours.collect()}},'⚽ أداة جمع البطولات'):null"
rep(o,o+",window.__TMED?el('button',{onclick:()=>{try{window.__TMED.year(null,{onGo:()=>{HOST.style.display='none'},onBack:()=>{HOST.style.display=''}})}catch(e){}}},'🕰 الخط الزمني'):null,window.__TMED?el('button',{onclick:()=>{try{window.__TMED.stories(null,null,{onGo:()=>{HOST.style.display='none'},onBack:()=>{HOST.style.display=''}})}catch(e){}}},'📖 مكتبة القصص'):null")
# عارض المكتبة: إذا صار خطأ بعرض موسم، اعرض الخطأ وقصة البطولة بدل صفحة فاضية
rep("if (!q) { const ec = edCard(d); if (ec) out.push(ec); }","if (!q) { let ec = null; try { ec = edCard(d); } catch (e) { ec = h('div', { class: 'muted small' }, '⚠️ القصة ما انعرضت: ' + (e && e.message)); } if (ec) out.push(ec); }")
o="const v = { matches: viewMatches, groups: viewGroups, scorers: viewScorers, stats: viewStats, stadiums: viewStadiums, quiz: viewQuiz }[tab](d);"
rep(o,"let v; try { v = { matches: viewMatches, groups: viewGroups, scorers: viewScorers, stats: viewStats, stadiums: viewStadiums, quiz: viewQuiz }[tab](d) || []; } catch (e) { let ec = null; try { ec = edCard(d); } catch (e2) {} v = [h('section', { class: 'card pad', style: 'border:2px solid #e0a800' }, h('b', null, '⚠️ صار خطأ بعرض هالموسم'), h('div', { class: 'muted small', dir: 'ltr' }, String(e && (e.stack || e.message) || e).slice(0, 400)), h('div', { class: 'muted small' }, 'صوّر هاي الرسالة وابعتها، وجرّب «الأحدث» أو موسم ثاني.')), ec]; try { console.error(e); } catch (e3) {} }")
# 🔒 بطلب المستخدم: ما في حذف مواسم من المكتبة نهائيًا (لا ✕ ولا «حذف من المكتبة» ولا «امسح الغلط»)
rep("h('button', { class: 'btn sm', 'aria-label': 'حذف هذا الموسم', onclick: () => removeKey(cur.key) }, '✕')","null")
rep("h('button', { class: 'btn sm', onclick: () => removeKey(cur.key) }, 'حذف من المكتبة')","null")
rep("function badBtn(real) {","function badBtn(real) { return null;")
rep("const nb = v.badCount();","const nb = 0;")
rep("async function removeKey(key) {","async function removeKey(key) { return; /* الحذف مقفول */")
# 🔎 شو ناقص من المواسم: لكل بطولة، النسخ الناقصة (البطولات اللي إلها قصص: حسب نسخها الحقيقية؛ الباقي: الفجوات بين أول وآخر موسم)
rep("badBtn(real),","badBtn(real), missRep(tours),")
rep("function libNav() {",r"""function missRep(tours) {
const box = h('div', { class: 'small', style: 'margin-top:6px' });
const det = h('details', { class: 'card pad', style: 'margin:6px 0' }, h('summary', null, h('b', null, '🔎 شو ناقص من المواسم؟')), box);
det.addEventListener('toggle', () => { if (!det.open || box.childNodes.length) return; const H = window.__TMED, E = H ? H.edst() : {}; const rows = [];
[...tours.values()].forEach(t => { const recs = t.recs.filter(x => !x.data.meta.sample); if (!recs.length) return; const m0 = recs[0].data.meta; const K = H && H.comp ? H.comp(m0) : ''; let miss = [], basis = '';
 if (K && E[K]) { const have = new Set(); recs.forEach(x => { try { const s = window.__TMEDST(x.data.meta, x.data.matches); if (s) have.add(+s.year); } catch (e) {} }); const exp = Object.keys(E[K].ed).map(Number).filter(y => y <= 2026); miss = exp.filter(y => !have.has(y)).map(String); basis = 'حسب كل نسخها من أول ما بلشت'; }
 else { const ys = [...new Set(recs.map(x => parseInt(x.data.meta.season, 10)).filter(Boolean))].sort((a, b) => a - b); if (ys.length > 1) { const d = ys.slice(1).map((y, i) => y - ys[i]).sort((a, b) => a - b)[Math.floor((ys.length - 1) / 2)]; if (d === 1 || recs.every(x => /^\d{2}\/\d{2}$|^\d{4}\/\d{2,4}$/.test(String(x.data.meta.seasonLabel || '')))) for (let y = ys[0]; y <= ys[ys.length - 1]; y++) if (!ys.includes(y)) miss.push(y + '/' + String(y + 1).slice(2)); basis = 'فجوات بين أول موسم (' + ys[0] + ') وآخر موسم عندك'; } }
 rows.push({ t, n: recs.length, miss, basis }); });
rows.sort((a, b) => b.miss.length - a.miss.length);
const bad = rows.filter(r => r.miss.length);
box.append(h('div', { class: 'muted' }, bad.length ? '⚠️ ' + bad.length + ' بطولة فيها مواسم ناقصة. البطولات اللي إلها قصص بنعرف كل نسخها بالضبط؛ الباقي بنشوف الفجوات بين أول وآخر موسم عندك، فالمواسم اللي قبل أول موسم ما بتبين.' : '✅ ما لقيت فجوات.'));
bad.forEach(r => box.append(h('div', { style: 'margin:6px 0;line-height:1.7' }, h('b', null, r.t.name), h('span', { class: 'muted' }, ' · عندك ' + r.n + ' · ناقص ' + r.miss.length + ' (' + r.basis + ')'), h('div', { dir: 'ltr', style: 'text-align:right' }, r.miss.join(' · ')))));
box.append(h('div', { class: 'muted', style: 'margin-top:8px' }, '✅ كاملين: ' + rows.filter(r => !r.miss.length).map(r => r.t.name + ' (' + r.n + ')').join('، ')));
});
return det;
}
function libNav() {""")
rep("fact('👟', (s.lab && s.lab.s) || 'الهداف', s.s)),","fact('👟', (s.lab && s.lab.s) || 'الهداف', s.s), (s.rec || []).map(r => fact(r[0], r[1], r[2]))),")

# ===== 🌏 دوري أبطال آسيا: 3 رموز بترانسفيرماركت (ACCS ← AFCL ← ACLE) = بطولة وحدة، وكأس الاتحاد الآسيوي AFCC ← ACL2 =====
rep("function edComp(meta){const id=String(meta&&meta.id||''),sl=String(meta&&meta.slug||'');","function edComp(meta){const id=String(meta&&meta.id||''),sl=String(meta&&meta.slug||'');if(/^(ACCS|AFCL|ACLE)$/.test(id)||/asiatische-vereinsmeisterschaft|asian-club-championship|afc-champions-league(?!-two)/.test(sl))return 'AFCL';if(/^(ACL|ACL2|AFCC|CAFC|CAFS)$/.test(id)||/^(caf-|afc-cup|afc-champions-league-two)/.test(sl))return '';")
o="  if(k==='AFCN'||k==='GOLD'){"
rep(o,"  if(k==='AFCL'){const id=String(meta&&meta.id||''),sv=+(meta&&meta.season)||0;let c=0;const ds=(matches||[]).map(m=>String(m&&m.date||'')).filter(x=>/^\\d{4}-\\d{2}/.test(x)).sort(),last=ds.length?ds[ds.length-1]:'';if(sv){if(id==='ACCS'||(id!=='AFCL'&&id!=='ACLE'&&sv<=2001))c=sv<=1970?sv+1:sv===1985?(/^1986-(0[7-9]|1[0-2])/.test(last)?1986:1985):sv===1986?1987:sv;else if(id==='AFCL'||(id!=='ACLE'&&sv<=2022))c=sv===2002||sv>=2023?sv:sv+1;else c=sv}else{const L=String(meta&&meta.seasonLabel||'');let m;if((m=L.match(/^(\\d{4})\\/(\\d{2,4})$/)))c=+m[1];else if((m=L.match(/^(\\d{2})\\/(\\d{2})$/)))c=+m[1]+(+m[1]<50?2000:1900);else if((m=L.match(/^(\\d{4})$/)))c=+m[1]}return c&&E[c]?pack(c):null}\n"+o)
_L=["E('🌏 آسيا', 'دوري أبطال آسيا — اسمه القديم: بطولة آسيا للأندية (1967–2002)', 'ACCS', 'asiatische-vereinsmeisterschaft', ['Asian Club Championship']),","E('🌏 آسيا', 'دوري أبطال آسيا (2002–2024) — قبل النخبة', 'AFCL', 'afc-champions-league', ['AFC Champions League']),","E('🌏 آسيا', 'كأس الاتحاد الآسيوي (2004–2024) — قبل دوري أبطال آسيا الثاني', 'AFCC', 'afc-cup', ['AFC Cup']),"]
import re as _re
_o="E('🌏 آسيا', 'دوري أبطال آسيا الثاني', 'ACL2', 'afc-champions-league-two', ['AFC Champions League Two']),"
_ms=list(_re.finditer(r'\n([ ]*)'+_re.escape(_o),s));assert len(_ms)==3,len(_ms)
for _m in reversed(_ms):s=s[:_m.end()]+''.join('\n'+_m.group(1)+x for x in _L)+s[_m.end():]
rep("if (e.code === 'EPL' || e.code === 'UEFA') e.hide = 1;","if (e.code === 'EPL' || e.code === 'UEFA' || e.code === 'ACCS' || e.code === 'AFCL' || e.code === 'AFCC') e.hide = 1;",3)
rep("if (e.code === 'EL') e.pre = 'UEFA';","if (e.code === 'EL') e.pre = 'UEFA'; if (e.code === 'ACLE') e.pre = 'ACCS,AFCL'; if (e.code === 'ACL2') e.pre = 'AFCC';",3)
rep("function TM_ALIAS() { return { EPL: 'CL', UEFA: 'EL' }; }","function TM_ALIAS() { return { EPL: 'CL', UEFA: 'EL', ACCS: 'ACLE', AFCL: 'ACLE', AFCC: 'ACL2' }; }",2)
rep("const RANGE_OF = { CL: [1992, 9999], EL: [2009, 9999], EPL: [1955, 1991], UEFA: [1971, 2008] };","const RANGE_OF = { CL: [1992, 9999], EL: [2009, 9999], EPL: [1955, 1991], UEFA: [1971, 2008], ACCS: [1960, 2001], AFCL: [2002, 2023], ACLE: [2024, 9999], AFCC: [2003, 2023], ACL2: [2024, 9999] };")
rep("const pre = e.pre && CAT.find(x => x.code === e.pre); if (pre && acc.indexOf(pre) < 0) acc.push(pre);","(e.pre ? String(e.pre).split(',') : []).forEach(pc => { const pre = CAT.find(x => x.code === pc); if (pre && acc.indexOf(pre) < 0) acc.push(pre); });",2)
rep("bkButton(e.n, [c.id].concat(e.pre ? [e.pre] : [])","bkButton(e.n, [c.id].concat(e.pre ? String(e.pre).split(',') : [])")
# قائمة المواسم: صفحات زي «كل الأبطال» فيها روابط لرموز ثانية (AFCL وACLE بصفحة ACCS) — خذ روابط نفس الرمز بس إذا موجودة
rep("$$(doc, 'a[href*=\"saison_id/\"], [data-value], [data-saison], li[data-id]').forEach(el => {","(() => { const A0 = $$(doc, 'a[href*=\"saison_id/\"], [data-value], [data-saison], li[data-id]'), re = new RegExp('/(pokal)?wettbewerb/' + c.id + '/saison_id/\\\\d{4}', 'i'), A1 = A0.filter(a => re.test(a.getAttribute('href') || '')); return A1.length >= 2 ? A1 : A0; })().forEach(el => {")
rep("String(html).replace(/saison_id[\\/=](\\d{4})/g,","((h0, r0) => { const M = h0.match(r0) || []; return new Set(M).size >= 3 ? M.join(' ') : h0; })(String(html), new RegExp('/(?:pokal)?wettbewerb/' + c.id + '/saison_id/\\\\d{4}', 'gi')).replace(/saison_id[\\/=](\\d{4})/g,")

# ===== 📅 قائمة المواسم بالجمع: كانت توقف عند أول مصدر فيه 3 مواسم (ودجت «الأبطال» بالصفحة فيه من 1974 بس)، فكوبا أمريكا وغيرها نقصت. هلّق بنجمع من كل المصادر مع بعض وصفحة «الأبطال» (erfolge) دايمًا =====
_i=s.index("let list = [];\nconst grab = (dc, html) =>");_j=s.index("seen.clear();\nreturn clip(list);\n}",_i)
assert s.count("let list = [];\nconst grab = (dc, html) =>")==1
s=s[:_i]+r"""const strong = new Map(), weak = new Map();
const lab = v => { try { return TM_SEASON_LABEL({ id: c.id, season: v }, []) || String(+v + 1); } catch (e) { return String(+v + 1); } };
const put = (M, v, l) => { if (/^\d{4}$/.test(v) && !M.has(v)) M.set(v, { value: v, label: l || lab(v), g: 1 }); };
let selN = 0;
const grab = (dc, html) => {
if (!dc && !html) return;
if (dc) { try { const p = pick(dc); if (p.length >= 3 && !p[0].g) { selN = Math.max(selN, p.length); p.forEach(x => { if (/^\d{4}$/.test(x.value) && !strong.has(x.value)) strong.set(x.value, x); }); } } catch (e) {} }
const h = String(html || (dc && dc.documentElement ? dc.documentElement.innerHTML : '') || '');
const r1 = new RegExp('/(?:pokal)?wettbewerb/' + c.id + '(?:/saison_id/|(?:/[^"\'\\s<>?]*)?\\?(?:[^"\'\\s<>]*?&(?:amp;)?)?saison_id=)(\\d{4})', 'gi');
let m, k = 0; while ((m = r1.exec(h))) { put(strong, m[1]); k++; }
const r2 = /saison_id[\/=](\d{4})/g; while ((m = r2.exec(h))) put(weak, m[1]);
if (dc) $$(dc, '[data-value], [data-saison]').forEach(el => { const v = el.getAttribute('data-value') || el.getAttribute('data-saison') || ''; if (/^\d{4}$/.test(v)) put(el.closest('tm-select-box, [class*="select"], [class*="saison"], [class*="season"]') ? strong : weak, v); });
};
const fetchIn = async u => { try { const d = await getDoc(u, 1); if (d) grab(d, d.documentElement.innerHTML); } catch (e) { if (e.message === 'STOP') throw e; } };
if (onComp(c)) grab(document, document.documentElement.innerHTML);
else await fetchIn(U.home(c));
if (selN < 10) await fetchIn(`${c.origin}/${c.slug || '-'}/erfolge/${c.kind}/${c.id}`);
if (strong.size < 3) await fetchIn(U.fix(c));
if (strong.size < 3) { try { const fd = await seasonFrame(U.home(c)); if (fd && !isHuman(fd)) grab(fd, fd.documentElement.innerHTML); } catch (e) {} }
let list = Array.from(strong.size >= 3 ? strong.values() : new Map([...weak, ...strong]).values()).sort((x, y) => y.value - x.value);
if (list.length < 3 && /^FIWC$/i.test(String(c.id || ''))) { list = []; for (let y = 2026; y >= 1930; y -= 4) if (y !== 1942 && y !== 1946) list.push({ value: String(y - 1), label: String(y) }); }
"""+s[_j:]

# ===== 🖥 المكتبة تعبّي عرض الشاشة (كانت محصورة بعمود 780px بالنص) =====
rep(".in{max-width:780px;margin:0 auto;",".in{max-width:none;margin:0 auto;")

# ===== 🔤 أسماء اللاعبين العرب: قاموس أجزاء الأسماء (وائل جمعة، عماد متعب، محمد بركات) بيغلب التحويل الحرفي، و«El X»/«Abdel X» بيتجمّعوا =====
_ns={};exec(open(__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'arn_ext.py'),encoding='utf8').read(),_ns)
_AD=_ns['build']()
import json as _js
_ext=', '.join(_js.dumps(k)+': '+_js.dumps(v,ensure_ascii=False) for k,v in sorted(_AD.items()))
rep("mostafa: 'مصطفى' }","mostafa: 'مصطفى', "+_ext+" }",4)
rep("if (ARN[key] && !(TOK && TOK[p])) return ARN[key];","if (ARN[key]) return ARN[key];",4)
rep("if (/^al-/i.test(p)) return 'ال' + tr(p.slice(3), TOK).replace(/^ال/, '');","if (/^[ae]l-/i.test(p)) return 'ال' + tr(p.slice(3), TOK).replace(/^ال/, '');",4)
_pre=r"""const parts = String(name).trim().replace(/\b(?:abd[\s-]?[ae]l|abdul|abdal|abder|abd)[\s-]+([a-z]+)/gi, (m0, b) => ARN['abdel' + b.toLowerCase()] ? 'abdel' + b.toLowerCase() : m0).replace(/\b[ae]l[\s-]+([a-z]+)/gi, (m0, b) => ARN[b.toLowerCase()] ? 'al-' + b : m0).split(/\s+/);"""
rep("const parts = String(name).trim().split(/\\s+/);",_pre,4)

# ===== 🔤 nametok.js: القاموس وقواعد اللفظ الجديدة بيغلبوا التحويل الحرفي بالأدوات الأربعة =====
rep("function clubKey(n){const f=window.__CLUBAR||","function clubKey(n){const f=window.__CLUBAR0||window.__CLUBAR||")
rep("const key=n=>{const a=window.__CLUBAR&&window.__CLUBAR(n);return a?'a:'+a:''},kz=n=>{const f=window.__CLUBAR&&window.__CLUBAR.key;","const key=n=>{const f0=window.__CLUBAR0||window.__CLUBAR,a=f0&&f0(n);return a?'a:'+a:''},kz=n=>{const f=window.__CLUBAR&&window.__CLUBAR.key;")
# قاموس الأجزاء القديم كان قالب الأسماء الكورية (Park ← جين-سيوب، Lee ← جي-هيوك) وJ. ← جونيور
BADT=r"/^(?:J|Zet|La|Ka|Sa|Ibr|Al-Sha)\.$|^(?:Lee|Park|Cho|Jo|Seol|Eom|Bae|Song|Hong|Yang|Baek|Oh|Kim|Son|Hwang)$|^(?:Gi|Tae|Jin|Wi|Young|Bum|Dong|Gue|Hee|Heung|Hyeon|Hyun|In|Jae|Ji|Jun|Kang|Min|Moon|Myung|Seung)-/"
rep("if(i>0)AR_BUILTIN[l.slice(0,i)]=","if(i>0&&!"+BADT+".test(l.slice(0,i)))AR_BUILTIN[l.slice(0,i)]=",3)
rep("if (i > 0) AR_BUILTIN[l.slice(0, i)] =","if (i > 0 && !"+BADT+".test(l.slice(0, i))) AR_BUILTIN[l.slice(0, i)] =")
rep("[/^(field)$/i, 'فيلد']","[/^(field)$/i, 'فيلد'], [/^(road)$/i, 'رود'], [/^(lane)$/i, 'لين'], [/^(street)$/i, 'ستريت'], [/^(gate)$/i, 'غيت'], [/^(center|centre)$/i, 'سنتر']")
rep("const key = p.toLowerCase();","const key = p.toLowerCase(); if (window.__TMTK) { const r = window.__TMTK(p); if (r) return r; }",4)
rep("function word(o) {","function word(o) {\n    if (window.__TMWORD) { try { const r = window.__TMWORD(o); if (r) return r; } catch (e) {} }",4)
rep("if (p.indexOf('-') > 0) return p.split('-').map(x => TOK && TOK[x] || word(x)).join('-');","if (p.indexOf('-') > 0) return p.split('-').map(x => (window.__TMTK && window.__TMTK(x)) || ARN[x.toLowerCase()] || TOK && TOK[x] || word(x)).join(' ');",4)
rep("(m0, b) => ARN[b.toLowerCase()] ? 'al-' + b : m0)","(m0, b) => (/^a/i.test(m0) || ARN[b.toLowerCase()] || (window.__TMTKA && window.__TMTKA(b))) ? 'al-' + b : m0)",4)
rep("const t = AR_BUILTIN[w[i]]; if (!t) return '';","const t = (window.__TMTK && window.__TMTK(w[i])) || AR_BUILTIN[w[i]]; if (!t) return '';")

# ===== 🗂 المكتبة: عمود جانبي للبطولات مرتّب حسب القارة (بدل القائمة المنسدلة على الشاشات العريضة) =====
rep("function libNav() {","let LIBSIDE = null; const LSOPEN = { all: null, c: new Set(), q: '' }; const sq0 = () => !!(LSOPEN.q || '').trim();\nfunction libNav() {")
rep("const curT = tours.get(tid(cur.data.meta));","""const curT = tours.get(tid(cur.data.meta));
try { const CATL = TM_CATALOG(), ci = t => { const m = t.recs[0].data.meta, e = TM_ENTRY_OF(TM_BASE_META(m)) || TM_ENTRY_OF(m); const i = e ? CATL.indexOf(e) : -1; return i < 0 ? 9999 : i; };
 const wide = !!(window.matchMedia && window.matchMedia('(min-width:820px)').matches);
 const BIG = '⚽ الدوريات الخمس الكبرى', CTRY = { GB1: '🏴 إنجلترا', ES1: '🇪🇸 إسبانيا', IT1: '🇮🇹 إيطاليا', L1: '🇩🇪 ألمانيا', FR1: '🇫🇷 فرنسا' }, CN = Object.values(CTRY);
 const gOf = t => (t.cont === BIG || CN.indexOf(t.cont) >= 0) ? BIG : t.cont, subOf = t => t.cont === BIG ? (CTRY[t.k] || t.cont) : t.cont;
 const btn = t => { const b = h('button', { class: 'lst', 'data-k': t.k, onclick: () => openKey(t.recs[0].key) }, h('span', null, t.name), h('small', null, String(t.recs.length))); if (t === curT) b.setAttribute('aria-current', 'true'); if (CTRY[t.k]) b.classList.add('lslg'); return b; };
 const box = (cls, key, label, kids) => { const d = h('details', { class: cls }, h('summary', null, label), kids); d.dataset.cn = key; d.open = LSOPEN.c.has(key); d.addEventListener('toggle', () => { if (sq0()) return; if (d.open) LSOPEN.c.add(key); else LSOPEN.c.delete(key); }); return d; };
 const rk = t => CTRY[t.k] ? 0 : /سوبر|درع|Trophée|الأبطال الفرنسي|Shield/.test(t.name) ? 2 : 1, srt = (a, b) => (gOf(a) === BIG ? rk(a) - rk(b) : 0) || ci(a) - ci(b) || a.name.localeCompare(b.name, 'ar');
 const gs = []; conts.forEach(c => { const g = gOf({ cont: c }); if (gs.indexOf(g) < 0) gs.push(g); });
 const all = h('details', { class: 'lsall' }, h('summary', null, '🗂 البطولات حسب القارة (' + tours.size + ')'),
  gs.map(cn => { const ts = Array.from(tours.values()).filter(t => gOf(t) === cn);
   if (cn !== BIG) return box('lsc', cn, cn + ' (' + ts.length + ')', ts.sort(srt).map(btn));
   const subs = CN.filter(s => ts.some(t => subOf(t) === s)).concat([...new Set(ts.map(subOf))].filter(s => CN.indexOf(s) < 0));
   return box('lsc', cn, cn + ' (' + ts.length + ')', subs.map(s => { const tt = ts.filter(t => subOf(t) === s).sort(srt); return box('lsk', cn + '|' + s, s + ' (' + tt.length + ')', tt.map(btn)); })); }));
 all.open = LSOPEN.all == null ? wide : LSOPEN.all; all.addEventListener('toggle', () => { LSOPEN.all = all.open; }); const sq = h('input', { type: 'search', class: 'lsq', placeholder: '🔎 اسم بطولة…' }); sq.value = LSOPEN.q || ''; const filt = () => { const q = nz(sq.value); LSOPEN.q = sq.value; [...all.querySelectorAll('.lsk'), ...all.querySelectorAll('.lsc')].forEach(d => { let n = 0; d.querySelectorAll('.lst').forEach(b => { if (!b.dataset.k) return; const ok = !q || (b.dataset.hay || (b.dataset.hay = hay(tours.get(b.dataset.k)))).includes(q); b.style.display = ok ? '' : 'none'; if (ok) n++; }); d.style.display = n ? '' : 'none'; if (q) d.open = n > 0; else d.open = LSOPEN.c.has(d.dataset.cn); }); }; sq.oninput = filt; all.insertBefore(sq, all.children[1]); if (sq.value) setTimeout(filt, 0); LIBSIDE = h('aside', { class: 'libside' }, all);
} catch (e) { LIBSIDE = null; }""")
rep("const selT = h('select', { class: 'libsel', ","const selT = h('select', { class: 'libsel tsel', ")
rep("if (lib.length > 1) app.append(libNav());","LIBSIDE = null; app.classList.remove('withside'); if (lib.length > 1) { app.append(libNav()); if (LIBSIDE) { app.prepend(LIBSIDE); app.classList.add('withside'); } }")
rep("applyAr();\ntry { natFill(app); }","if (LIBSIDE && app.contains(LIBSIDE)) { const mw = h('div', { class: 'libmain' }); Array.from(app.childNodes).filter(n => n !== LIBSIDE).forEach(n => mw.appendChild(n)); app.append(mw); try { const tp = $('.top'); app.style.setProperty('--toph', ((tp && tp.offsetHeight) || 0) + 8 + 'px'); } catch (e) {} }\napplyAr();\ntry { natFill(app); }")
rep(".libnav{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:8px 10px;margin-bottom:10px}",".libnav{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:8px 10px;margin-bottom:10px}"
 ".libside{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:4px 6px;margin-bottom:10px}.libside summary{cursor:pointer;font-weight:700;padding:7px 4px;font-size:14px}.libside .lsc>summary{font-size:13px;color:var(--ink-2);border-top:1px solid var(--line)}"
 ".libside .lst{display:flex;justify-content:space-between;align-items:center;gap:6px;width:100%;text-align:start;font:inherit;font-size:14px;line-height:1.35;padding:6px 8px;border:0;border-radius:8px;background:none;color:var(--ink);cursor:pointer}.libside .lsq{width:100%;box-sizing:border-box;font:inherit;font-size:14px;padding:6px 8px;margin:2px 0 6px;border:1px solid var(--line);border-radius:8px;background:var(--surface-2);color:var(--ink)}.libside .lsk{margin-inline-start:8px}.libside .lsk>summary{font-size:13px;font-weight:600;padding:6px 4px}.libside .lst.lslg{font-weight:700}.libside details[open]>summary{position:sticky;top:0;z-index:3;background:var(--accent-soft);color:var(--accent);border-radius:8px}.libside .lsall[open]>summary{z-index:4;background:var(--surface)}.libside .lsc[open]>summary{top:36px}.libside .lsk[open]>summary{top:72px;z-index:2;background:var(--surface-2);color:var(--ink)}.libside{max-height:75vh;overflow:auto;-webkit-overflow-scrolling:touch}.libside .lst small{color:var(--ink-2);font-size:11px}.libside .lst[aria-current=true]{background:var(--accent-soft);color:var(--accent);font-weight:700}"
 "@media(min-width:820px){#app.withside{display:grid;grid-template-columns:260px minmax(0,1fr);column-gap:12px;align-items:start}#app.withside>.libmain{min-width:0}#app.withside>.libside{position:sticky;top:var(--toph,8px);max-height:calc(100vh - var(--toph,8px) - 12px);overflow:auto;-webkit-overflow-scrolling:touch}#app.withside .libsel.tsel{display:none}}")

# ===== 📅 كل مواسم البطولة كأزرار جنب بعض (مع الأقدم/الأحدث) =====
rep("return h('div', { class: 'libnav' },","const chips = recs.length > 1 ? h('div', { class: 'lschips' }, recs.slice().reverse().map(x => { const b = h('button', { class: 'lschip', onclick: () => openKey(x.key) }, x.data.meta.seasonLabel || x.data.meta.season || '—'); if (x.key === cur.key) b.setAttribute('aria-current', 'true'); return b; })) : null;\nreturn h('div', { class: 'libnav' },")
rep("'الأحدث'),\nnull));","'الأحدث'),\nnull), chips);")
rep(".libside .lst small{",".libnav .lschips{display:flex;flex-wrap:wrap;gap:5px;margin-top:8px;max-height:132px;overflow:auto;-webkit-overflow-scrolling:touch}.libnav .lschip{font:inherit;font-size:13px;padding:4px 9px;border:1px solid var(--line);border-radius:999px;background:var(--surface-2);color:var(--ink);cursor:pointer}.libnav .lschip[aria-current=true]{background:var(--accent);border-color:var(--accent);color:#fff;font-weight:700}.libside .lst small{")

rep("else if(H.db==='tm-30'&&s==='kv'&&r.k==='meta')put=QNEW&&BANKIN;","else if(H.db==='tm-30'&&s==='kv'&&SY_PREP[r.k])put=QNEW&&BANKIN;else if(H.db==='tm-30'&&s==='kv'&&typeof r.k==='string'&&r.k!=='srs'&&r.k!=='st'&&c&&typeof c==='object'&&v&&typeof v==='object'){nv=fbMergeObj(c,v,2);put=JSON.stringify(nv)!==JSON.stringify(c)}")
rep("Object.keys(b).forEach(k=>{if(!(k in a))a[k]=b[k];else if(typeof a[k]==='number'&&typeof b[k]==='number')a[k]=Math.max(a[k],b[k])});return JSON.stringify(a)}","Object.keys(b).forEach(k=>{if(!(k in a))a[k]=b[k];else if(typeof a[k]==='number'&&typeof b[k]==='number')a[k]=Math.max(a[k],b[k]);else if(a[k]&&b[k]&&typeof a[k]==='object'&&typeof b[k]==='object'&&(+b[k].at||0)>(+a[k].at||0))a[k]=b[k]});return JSON.stringify(a)}")
# الإنتركونتيننتال: النسخة = سنة المباريات بالزبط (قبل كانت 2025 تطلع قصة 2024)
rep("const {y,my}=edYear(meta,matches);for(const c of [y,my,my-1,+(meta&&meta.season)||0","if(k==='USC'||String(meta&&meta.id)==='WEPO'){const sl=/^\\d\\d\\/\\d\\d$/.test(String(meta&&meta.seasonLabel||'')),sn=+(meta&&meta.season)||0;if(sl&&sn){const c=k==='USC'?sn:sn+1;return E[c]?pack(c):null}}if(k==='IC'){const {y,my}=edYear(meta,matches);for(const c of [my,y])if(c&&E[c])return pack(c);return null}const {y,my}=edYear(meta,matches);for(const c of [y,my,my-1,+(meta&&meta.season)||0")
# ===== 🧭 أسماء القصة بتنكبس + 🏟 حفظ الملاعب + خط أكبر بالقصة — الكود بـview_plus.js =====
_vp=open('mod/view_plus.js' if __import__('os').path.exists('mod/view_plus.js') else __import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'view_plus.js'),encoding='utf8').read()
rep("function edCard(d) {",_vp+"\nfunction edCard(d) {")
# --- طبقة صحة الأسئلة: المعتزلين، اللي انتقلوا، التشكيلات القديمة، وزر «غلط» ---
_ret = r'''const SQMAX=45*DAY;let RETS=null;async function retSets(){const R=new Set(),N=new Map();const sid=x=>String(x==null?'':x).replace(/^p/,'');
  try{const M=(await kv('kv','carLive'))||{};Object.keys(M).forEach(id=>{const e=M[id],s=e&&e.st;if(!s||!s.length)return;const L=s[s.length-1];if(L.end==='r')R.add(sid(id));else if(!L.end&&L.n)N.set(sid(id),{k:ckey(L.n),at:e.at||0})})}catch(e){}
  try{const F=(await kv('kv','favCar'))||{};Object.values(F).forEach(e=>{if(!e||e.kind!=='player'||!e.id||!e.st||!e.st.length)return;const L=e.st[e.st.length-1];if(L.end==='r')R.add(sid(e.id));else if(!L.end&&L.n&&!N.has(sid(e.id)))N.set(sid(e.id),{k:ckey(L.n),at:e.at||0})})}catch(e){}
  try{carLib().P.forEach((x,id)=>{const c=x.clubs||[],L=c[c.length-1];if(L&&/retired|karriereende/i.test(L.n||''))R.add(sid(id))})}catch(e){}
  RETS={R,N,ok:(id,ck,at)=>{const i=sid(id);if(!i)return true;if(R.has(i))return false;const m=N.get(i);if(m&&ck&&m.k&&m.at>(at||0)&&m.k!==ck)return false;return true}};return RETS}
'''
rep("async function genSquads(B,D){let n=0;const sq=(await kv('kv','squadCur').catch(()=>null))||{};",
    _ret+"async function genSquads(B,D){let n=0;const RS=RETS||await retSets();const sq0=(await kv('kv','squadCur').catch(()=>null))||{};const sq={};Object.keys(sq0).forEach(c=>{const e=sq0[c];if(!e||Date.now()-(e.at||0)>SQMAX)return;const ck=ckey(c);sq[c]=Object.assign({},e,{L:(e.L||[]).filter(x=>x&&RS.ok(x.id,ck,e.at))})});")
rep("(D.cur||[]).forEach(x=>{const k=ckey(x.team);if(!k)return;let o=by.get(k);",
    "(D.cur||[]).forEach(x=>{const k=ckey(x.team);if(!k||!RS.ok(x.id,k,0))return;let o=by.get(k);")
rep("const {P,Cc,cur:curL,R,CN}=D;let n=0;const cur={};curL.forEach(x=>{const L=x.lg;",
    "const {P,Cc,cur:curL,R,CN}=D;let n=0;const cur={};curL.forEach(x=>{if(RETS&&!RETS.ok(x.id,ckey(x.team),0))return;const L=x.lg;")
rep("prog('⏳ بقرأ المسيرات وجمع اللاعبين…');try{PEOPLE=null;REVAR=null;",
    "prog('⏳ بقرأ المسيرات وجمع اللاعبين…');try{RETS=null;await retSets()}catch(e){}try{PEOPLE=null;REVAR=null;")
# زر «غلط»
rep("function favBtn(q){",
    "function isBad(id){return !!(ST.bad&&ST.bad[id])}\nfunction badBtn(q){const b=H('button',{class:'fav',title:'المعلومة غلط أو قديمة: بيشيل السؤال من كل التدريب'});const upd=()=>{b.textContent=isBad(q.i)?'🚫 انشال (اكبس لترجّعه)':'⚠️ غلط';b.classList.toggle('on',isBad(q.i))};b.onclick=e=>{e.stopPropagation();ST.bad=ST.bad||{};if(ST.bad[q.i])delete ST.bad[q.i];else ST.bad[q.i]={at:Date.now(),q:String(q.q||'').slice(0,160),a:String(q.a||'').slice(0,80),c:q.c||''};persist();upd()};upd();return b}\nfunction favBtn(q){return H('span',{style:'display:flex;gap:8px;justify-content:center;flex-wrap:wrap'},favBtn0(q),badBtn(q))}\nfunction favBtn0(q){")
rep("async function bankOf(deckIds){const out=[];for(const id of deckIds){if(id==='SAVED:car'){(SAVEDQ||[]).forEach(q=>out.push(q));continue}const qs=await kv('bank',id).catch(()=>null);if(qs)qs.forEach(q=>out.push(q))}return out}",
    "async function bankOf(deckIds){const out=[];for(const id of deckIds){if(id==='SAVED:car'){(SAVEDQ||[]).forEach(q=>out.push(q));continue}const qs=await kv('bank',id).catch(()=>null);if(qs)qs.forEach(q=>out.push(q))}return out.filter(q=>!isBad(q.i))}")
rep("let ALLQ=null,EXITH=null;async function pool(list,opts){if(list)return list;if(!ALLQ){const ids=META?META.decks.flatMap(d=>d.dids||[d.id]):[];ALLQ=await bankOf(ids)}return ALLQ}",
    "let ALLQ=null,EXITH=null;async function pool(list,opts){if(list)return list.filter(q=>!isBad(q.i));if(!ALLQ){const ids=META?META.decks.flatMap(d=>d.dids||[d.id]):[];ALLQ=await bankOf(ids)}return ALLQ.filter(q=>!isBad(q.i))}")
rep("hk:'👦 «بيليه 17»: طفل عمره 17 وهداف بعمر 13 (فونتين)',","hk:'👦 «بيليه 17»: طفل عمره 17 بطل العالم، وفونتين سجّل 13 هدف (رقم قياسي بنسخة وحدة لهلّق)',")
_cf = r'''async function carvFav(o){const id=String(o&&o.id||'');if(!/^\d+$/.test(id))throw Error('NOID');const k='p:'+id;const M=await favCarAll();if(M[k])return 'skip';let e=await carvGet(o);if(!e.ph||!e.nat){try{await sleep(400+Math.random()*600);e=(await carvProf(id))||e}catch(x){if(/HUMAN|BUSY/.test(String(x&&x.message)))throw x}}const S=e.st||[];if(!S.length)throw Error('EMPTY');
  const st=S.map((s0,i)=>{const s=Object.assign({},s0);if(!s.end&&!s.id&&s.src==='wiki'){const mp=wikiMap(s.n);if(mp){s.id=mp.id;s.n=mp.n;s.ct=s.ct||mp.ct}}const nx=S[i+1];let y0,y1,now;if(e.src==='wiki'){y0=s.y||'';y1=s.y1===0?'':(s.y1||'');now=s.y1===0}else{y0=s.y||'';y1=nx?(s.end?'':nx.y):'';now=!nx&&!s.end}const ct=s.end?'':ctOfStep(s);const a=s.end?(s.end==='r'?'اعتزل':'بدون نادي'):(cvClub(s.n,ct)||s.n);const yr=y0?(y1&&y1!==y0?y0+' – '+y1:(now?y0+' – هسا':String(y0))):(y1?'– '+y1:'');return{n:s.n||'',a,id:s.id||'',ct:ct||'',yr:T(yr),loan:s.loan?1:0,end:s.end||'',now:now?1:0}}).filter(x=>x.n||x.end);
  const M2=await favCarAll();if(M2[k])return 'skip';M2[k]={k,kind:'player',id,name:T(o.name||e.name||''),ph:e.ph||o.ph||'',natD:natTx(e.nat||o.nat||''),at:Date.now(),st};await favCarSave(M2);return 'ok'}
'''
rep("async function carvBulk(list,log,stp){", _cf+"async function carvBulk(list,log,stp){")
rep("try{window.__TMCAR={show:carvShow,bulk:carvBulk,get:carvGet,", "try{window.__TMCAR={show:carvShow,bulk:carvBulk,fav:carvFav,get:carvGet,")
_sb = r'''const favStars = [...wrap.querySelectorAll('[data-pid]')].filter(e => e.querySelector('.pstar')).map(e => e.dataset.pid).filter((v, i, a) => a.indexOf(v) === i);
const favB = C.fav && favStars.length ? h('button', { class: 'btn', onclick: async () => {
const list = favStars.map(info).filter(o => o.id && o.name); let ok = 0, sk = 0, bad = 0;
favB.disabled = true; goB.disabled = true; stopB.style.display = ''; stopB.textContent = '⏸ وقّف'; st.stop = false;
try { for (let i = 0; i < list.length && !st.stop; i++) { const o = list[i]; msg.textContent = '⭐ ' + (i + 1) + ' من ' + list.length + ': ' + o.name; try { const r = await C.fav(o); if (r === 'skip') { sk++; continue; } ok++; } catch (x) { if (/HUMAN|BUSY|NOTM|B403/.test(String(x && x.message || x))) throw x; bad++; } await new Promise(z => setTimeout(z, 900 + Math.random() * 900)); }
msg.textContent = (st.stop ? '⏸ وقفت. ' : '✅ خلص. ') + 'انحفظ ' + ok + ' لاعب مميّز بالمسيرات المحفوظة' + (sk ? ' (و' + sk + ' كانوا محفوظين)' : '') + (bad ? ' · ' + bad + ' ما زبطوا' : '') + '. بتلاقيهم بـ«⭐ المحفوظة» بتحدي 30.'; }
catch (x) { const m = String(x && x.message || x); msg.textContent = /HUMAN/.test(m) ? '⛔ الموقع طلب تأكيد إنك إنسان. أكّد بنفسك وارجع اكبس الزر، بيكمّل من وين وقف.' : /BUSY|B403/.test(m) ? '⛔ ترانسفيرماركت مضغوط هسا. استنّى دقيقة وارجع اكبس الزر، بيكمّل من وين وقف.' : /NOTM/.test(m) ? 'افتح المكتبة من ترانسفيرماركت عشان أقدر أجيب المسيرات.' : '⚠️ ' + m; }
favB.disabled = false; goB.disabled = false; stopB.style.display = 'none';
} }, '⭐ احفظ مسيرات المميزين (' + favStars.length + ')') : null;
wrap.prepend(h('div', { class: 'cvbar' }, msg, h('span', { class: 'spacer' }), favB, goB, stopB));'''
rep("wrap.prepend(h('div', { class: 'cvbar' }, msg, h('span', { class: 'spacer' }), goB, stopB));", _sb)
rep("function libNav() {\nconst real = lib.filter(x => !x.data.meta.sample);","function libNav() {\nxFixLbl();\nconst real = lib.filter(x => !x.data.meta.sample);")
rep("function renderHead() {\nconst d = cur && cur.data;","function renderHead() {\nxFixLbl();\nconst d = cur && cur.data;")
rep("if(r.status===429||r.status>=500){if(t<2){await sleep((t+1)*25000);continue}throw Error('BUSY')}if(!r.ok)throw Error('HTTP '+r.status);\n    const tx=await r.text();if(!/class=\"items\"","if(r.status===429||r.status>=500){if(t<2){await sleep((t+1)*25000);continue}throw Error('BUSY')}if(r.status===403){tmLast=Date.now()+15000;if(t<1){await sleep(12000);continue}throw Error('B403')}if(!r.ok)throw Error('HTTP '+r.status);\n    const tx=await r.text();if(!/class=\"items\"")
rep("/EMPTY/.test(m)?'ما في انتقالات مسجّلة إله بترانسفيرماركت.':'⚠️ ما زبطت: '+m))};","/EMPTY/.test(m)?'ما في انتقالات مسجّلة إله بترانسفيرماركت.':/B403/.test(m)?'⏸ ترانسفيرماركت رافض مؤقتًا لأنه الطلبات كثرت. استنى دقيقة واكبس «🔄 جرّب كمان مرة». إذا ضل يرفض: افتح أي صفحة بترانسفيرماركت، وإذا طلب تأكيد إنك إنسان أكّد بنفسك وارجع.':'⚠️ ما زبطت: '+m),/B403|BUSY|BADJSON|HTTP/.test(m)?H('button',{style:'margin-top:8px;font:inherit;font-size:15px;border:1px solid #c9d6ce;background:#fff;border-radius:10px;padding:7px 14px;cursor:pointer',onclick:()=>{close();carvShow(o)}},'🔄 جرّب كمان مرة'):null)};")
rep("return{comps,finals,people,coaches,year,cmp,CAT,refresh,put,get};","const _fo={comps,finals,people,coaches,year,cmp,CAT,refresh,put,get};try{if(!window.__TMFINSRC)window.__TMFINSRC=_fo}catch(e){}return _fo;",4)
rep("stadiums: viewStadiums, quiz: viewQuiz }[tab](d)","stadiums: viewStadiums, quiz: viewQuiz, finals: xFinView }[tab](d)")
rep("det.addEventListener('toggle', () => { try { localStorage.setItem('tmEdOpen'","xLinkNames(det, d);\ndet.addEventListener('toggle', () => { try { localStorage.setItem('tmEdOpen'")
rep("if (m.stadium) info.push(h('span', null, 'الملعب: ', h('b', null, bdi(m.stadium.name))));","if (m.stadium) info.push(h('span', null, 'الملعب: ', h('b', null, bdi(m.stadium.name)), ' ', xStadBtn(m.stadium.name)));")
rep("function viewStadiums(d) {","function viewStadiums(d) { return [xSavedCard()].concat(viewStadiums0(d)); }\nfunction viewStadiums0(d) {")
rep("sp.getAttribute('data-full') || sp.textContent || ''","sp.getAttribute('data-full') || sp.getAttribute('data-nm') || sp.textContent || ''")
rep("sp.getAttribute('data-full') || o.nm","sp.getAttribute('data-full') || sp.getAttribute('data-nm') || o.nm")
rep("h('h2', { style: 'margin:0' }, bdi(n)), h('span', { class: 'spacer' }),","h('h2', { style: 'margin:0' }, bdi(n)), ' ', xStadBtn(n), h('span', { class: 'spacer' }),")
rep(".tmv{position:fixed;inset:0;overflow:auto;-webkit-overflow-scrolling:touch}",".edst{font-size:16.5px}.edst>summary{font-size:19px}.edhk{font-size:15px}.edi{padding:10px 12px}.edi small{font-size:13px}.edi b{font-size:16.5px;line-height:1.6}.edic{font-size:24px}.edp{font-size:19px;line-height:2.05;margin:12px 0 12px;max-width:none}.edf{font-size:17px;line-height:2;margin-bottom:10px}.edf li{margin:3px 0}.edev{margin:14px 0 6px;padding:12px 14px;border-radius:12px}.edev>b{font-size:17.5px;margin-bottom:6px}.edq>summary{font-size:17px}.edqa>summary{font-size:16px}.edqa>div{font-size:16px}.edsl{font-size:14px}.edlv,.edrl{font-size:12.5px}.mdet{font-size:16px}.ev{font-size:16px;line-height:1.75}.mdet .info{font-size:15.5px;line-height:1.9}.xstb{margin-inline-start:6px;padding:2px 8px}.xsti{display:inline-block;margin-inline-start:6px;padding:0 6px;border:1px solid var(--line);border-radius:8px;cursor:pointer;font-size:15px;line-height:1.5}.xstb[data-on='1']{background:#fff3c4}.xsl{display:grid;gap:10px;grid-template-columns:repeat(auto-fill,minmax(280px,1fr))}.xsi{background:var(--surface-2);border:1px solid var(--line);border-radius:12px;padding:10px 12px;font-size:16px;line-height:1.8}.xsn{font-size:17px}.hst{display:block;font-size:12.5px;font-weight:400;color:var(--ink-2);line-height:1.4;margin-top:1px}td .hst{font-size:11.5px;white-space:normal}.tmv{position:fixed;inset:0;overflow:auto;-webkit-overflow-scrolling:touch}")
# الأسماء والملعب براس بطاقة المباراة: الكبسة بتفتح المسيرة/بتحفظ بدل ما تفتح التفاصيل
rep("root.addEventListener('click', e => {\nif (e.defaultPrevented) return; const C = window.__TMCAR; if (!C) return;","root.addEventListener('click', e => { if (e.defaultPrevented) return; CVH(e); if (e.defaultPrevented) e.stopPropagation(); }, true);\nconst CVH = e => {\nconst C = window.__TMCAR; if (!C) return;")
rep("' });\n});\n}\nfunction render() {","' });\n};\n}\nfunction render() {")
rep("h('span', null, m.stadium ? bdi(m.stadium.name) : ''))","h('span', null, m.stadium ? bdi(m.stadium.name) : '', m.stadium ? xStadBtn(m.stadium.name, 1) : null))")
rep("return c ? h('small', { class: 'coach', 'data-coach': c }, '👔 ' + c) : null;","return c ? h('small', { class: 'coach', 'data-coach': c }, '👔 ', h('span', null, c)) : null;")
# ملعب النادي بين قوسين جنب اسمه (بطاقات المباريات وجداول الترتيب)
rep("h('span', { class: 'n' }, tname(m.home), coachTag(m, 'home'))","h('span', { class: 'n' }, tname(m.home), xHst(m.home), coachTag(m, 'home'))")
rep("h('span', { class: 'n' }, tname(m.away), coachTag(m, 'away'))","h('span', { class: 'n' }, tname(m.away), xHst(m.away), coachTag(m, 'away'))")
rep("tmc(crest(r.team, 26), h('span', null, tname(r.team)))","tmc(crest(r.team, 26), h('span', null, tname(r.team), xHst(r.team)))")
# ===== 📈 هدافين وصنّاع الموسم (top_now.js) + زر بتبويب البطولات =====
_tn=open('mod/top_now.js' if __import__('os').path.exists('mod/top_now.js') else __import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'top_now.js'),encoding='utf8').read()
# ⚡ الموسم الحالي (now_season.js) جوّا نفس إغلاق top_now (24/12)
_ns=open('mod/now_season.js' if __import__('os').path.exists('mod/now_season.js') else __import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'now_season.js'),encoding='utf8').read()
assert _tn.count("try{window.__TMPSEARCH=psOpen}catch(e){}")==1
_sa=open('mod/search_all.js',encoding='utf8').read()
_tn=_tn.replace("try{window.__TMPSEARCH=psOpen}catch(e){}",_ns+"\n"+_sa+"\ntry{window.__TMPSEARCH=psOpen}catch(e){}")
rep("async function fullBackup(say,opt){opt=opt||{};",_tn+"\nasync function fullBackup(say,opt){opt=opt||{};")
rep("'📖 مكتبة القصص'):null","'📖 مكتبة القصص'):null,window.__TMTOPNOW?el('button',{onclick:()=>{HOST.style.display='none';window.__TMTOPNOW(()=>{HOST.style.display=''})}},'📈 هدافين وصنّاع الموسم'):null,window.__TMPSEARCH?el('button',{onclick:()=>{HOST.style.display='none';window.__TMPSEARCH(()=>{HOST.style.display=''})}},'🔎 دوّر على لاعب'):null")
# ===== «حدّث الأسئلة» ما يسكّر الصفحة بالآخر: كل خطوة متعلّمة، الحفظ على دفعات بدون ما نمسح البنك القديم أول =====
rep("if(was&&!/:/.test(was)){HV[was]=HV[was]==='lite'?'skip':'lite';","if(was&&!/:/.test(was)){HV[was]=HV[was]==='lite'&&was!=='save'?'skip':'lite';")
rep("""   try{prog('⏳ بجهّز المراكز وصور اللاعبين…');st.pos=await genPosIdx(prog)}catch(e){}
   mark('');SQX=null;NPROF=null;await sleep(0)}
  prog('⏳ بحفظ الصور والشعارات…');try{await imgSave()}catch(e){}
  prog('⏳ بحفظ الأسئلة…');await clearBank();const decks=[];let total=0;
  for(const o of B.D.values()){delete o.seen;const nb=o.qs.filter(q=>q.k==='b').length,nl=o.qs.filter(q=>q.k==='l').length,ns=o.qs.filter(q=>q.k==='s').length,nr=o.qs.filter(q=>q.k==='r').length;if(!o.qs.length)continue;total+=nb+nl+nr;await kv('bank',o.id,o.qs);decks.push({id:o.id,name:o.name,grp:o.grp,sub:o.sub||undefined,nb,nl,ns,nr,ids:o.qs.filter(q=>q.k!=='s'&&q.k!=='r').map(q=>q.i)})}
  const meta={v:Q30V,at:Date.now(),decks,total,st,sig:await signature()};await kv('kv','meta',meta);return meta}""",
"""   const skipOld=async(key,label)=>{if(!HV[key])return false;prog('⚠️ المرة الماضية الصفحة سكّرت وقت «'+label+'» — فوّتناها هالمرة وضلّ القديم زي ما هو');await sleep(1800);return true};
   if(!(await skipOld('pos','المراكز وصور اللاعبين'))){mark('pos');try{prog('⏳ بجهّز المراكز وصور اللاعبين…');st.pos=await genPosIdx(prog)}catch(e){}}
   SQX=null;NPROF=null;PEOPLE=null;REVAR=null;await sleep(50);
   /* نفضّي الكاشات الكبيرة قبل الحفظ (المسيرات المجمّعة ومكتبة المسيرات) عشان ذاكرة السفاري */try{if(typeof CARV!=='undefined')CARV.m=null}catch(e){}try{if(typeof CLIB!=='undefined')CLIB=null}catch(e){}
   if(await skipOld('img','حفظ الصور والشعارات'))IMGC=null;else{mark('img');prog('⏳ بحفظ الصور والشعارات…');try{await imgSave()}catch(e){}}
   await sleep(50);
   /* الحفظ: دفعات صغيرة، وكل دفعة بنفضّي أسئلتها من الذاكرة. البنك القديم ما بينمسح أول — بس الأقسام اللي ما عادت موجودة بالآخر.
      إذا الصفحة سكّرت هون قبل، بنحفظ بدفعات أصغر وعلى مهل. */
   const lite=!!HV.save;if(lite){prog('⚠️ المرة الماضية الصفحة سكّرت وقت حفظ الأسئلة — هالمرة بحفظ على مهل');await sleep(1500)}
   mark('save');const decks=[];let total=0;const dbx=await db();
   const old=new Set(await new Promise(res=>{try{const q=dbx.transaction('bank').objectStore('bank').getAllKeys();q.onsuccess=()=>res(q.result||[]);q.onerror=()=>res([])}catch(e){res([])}}));
   const LD=[...B.D.values()];const per=lite?2:12;
   for(let i=0;i<LD.length;i+=per){const part=LD.slice(i,i+per);prog('⏳ بحفظ الأسئلة… '+Math.min(i+per,LD.length)+' / '+LD.length);
     await new Promise(res=>{const t=dbx.transaction('bank','readwrite');const os=t.objectStore('bank');part.forEach(o=>{delete o.seen;if(!o.qs||!o.qs.length)return;const nb=o.qs.filter(q=>q.k==='b').length,nl=o.qs.filter(q=>q.k==='l').length,ns=o.qs.filter(q=>q.k==='s').length,nr=o.qs.filter(q=>q.k==='r').length;total+=nb+nl+nr;os.put(o.qs,o.id);old.delete(o.id);decks.push({id:o.id,name:o.name,grp:o.grp,sub:o.sub||undefined,nb,nl,ns,nr,ids:o.qs.filter(q=>q.k!=='s'&&q.k!=='r').map(q=>q.i)})});t.oncomplete=res;t.onerror=res;t.onabort=res});
     part.forEach(o=>{o.qs=[]});await sleep(lite?80:0)}
   if(old.size)await new Promise(res=>{const t=dbx.transaction('bank','readwrite');old.forEach(k=>t.objectStore('bank').delete(k));t.oncomplete=res;t.onerror=res;t.onabort=res});
   const meta={v:Q30V,at:Date.now(),decks,total,st,sig:await signature()};await kv('kv','meta',meta);
   mark('');return meta}}""")
rep("function drRounds(d){","try{window.__TMRK=drRk}catch(e){}\nfunction drRounds(d){")
rep("h('details', { class: 'edq' }, h('summary', null, '🎯 اختبر حالك (' + s.qa.length + ' أسئلة)'), s.qa.map(([q, a]) => h('details', { class: 'edqa' }, h('summary', null, q), h('div', null, '✅ ' + a)))));","(() => { const aq = (window.__TMANGQA && window.__TMANGQA(d, s)) || []; const qq = s.qa.concat(aq); return h('details', { class: 'edq' }, h('summary', null, '🎯 اختبر حالك (' + qq.length + ' أسئلة' + (aq.length ? '، منهم ' + aq.length + ' 🎬 زي البرنامج من مبارياتك' : '') + ')'), qq.map(([q, a]) => h('details', { class: 'edqa' }, h('summary', null, q), h('div', null, '✅ ' + a)))); })());")
# ===== 🎯 أسئلة اللاعبين المجهولين (زي لاعب تركي ما حدا بيعرفه): بتنعلّم وقت التجهيز وبتنخفى من التدريب =====
# معروف = لعب بالدوريات الخمس، أو بنادي كبير، أو ببطولة قارية/دولية، أو عليه نجمة. أسئلة القوايم ما بتنخفى (البرنامج بيسألها).
rep("   SQX=null;NPROF=null;PEOPLE=null;REVAR=null;await sleep(50);","""   if(!(await skipOld('ob','تعليم اللاعبين المجهولين'))){mark('ob');try{prog('⏳ بعلّم أسئلة اللاعبين المجهولين…');const X=SQX||await squads(prog);const TOP5=/premier league|laliga|la liga|serie a|bundesliga|ligue 1|الدوري (الإنجليزي|الإسباني|الإيطالي|الألماني|الفرنسي)|البريميرليغ|الليغا|السيري/i;const FA=new Set(),AP=new Set();
     const FID=new Set();try{/* carLive كبير — ما بنحمّله هون عشان ذاكرة السفاري */const FC=(await kv('kv','favCar').catch(()=>null))||{};Object.keys(FC).forEach(k=>{const e=FC[k];if(e&&(e.st||[]).some(x=>x&&isBig(x.n)))FID.add('p'+String(k).replace(/^p:/,''))});const SQ=(await kv('kv','squadCur').catch(()=>null))||{};Object.keys(SQ).forEach(cn=>{const c=SQ[cn];const big=isBig(cn)||TOP5.test(String(c&&c.lg||''));(c&&c.L||[]).forEach(x=>{if(!x||!x.name)return;const k=nrm(x.name);if(!k)return;AP.add(k);if(x.star||big)FA.add(k)})})}catch(e){}
     X.PX.forEach(p=>{const k=nrm(p.name);if(!k)return;AP.add(k);let f=!!p.star||FID.has(p.id);if(!f)for(const gk of p.G){const o=X.G.get(gk);if(!o)continue;if(isBig(o.team)||[...o.comps].some(c=>INTL.test(c)||TOP5.test(c))){f=true;break}}if(f)FA.add(k)});
     let nob=0;if(AP.size>(window.__TMOBMIN!=null?window.__TMOBMIN:200))B.D.forEach(o=>(o.qs||[]).forEach(q=>{if(q.k!=='b')return;const tk=(String(q.q||'')+' '+String(q.a||'')).match(/⟦[^⟧]+⟧/g)||[];const ps=tk.map(t=>nrm(t.slice(1,-1))).filter(k=>AP.has(k));if(ps.length&&!ps.some(k=>FA.has(k))){q.ob=1;nob++}}));st.obsc=nob;st.obdbg=[AP.size,FA.size,[...AP].filter(k=>!FA.has(k)).slice(0,3).join(',')]}catch(e){st.obdbg=String(e)}}
   SQX=null;NPROF=null;PEOPLE=null;REVAR=null;await sleep(50);""")
rep("async function bankOf(deckIds){const out=[];for(const id of deckIds){if(id==='SAVED:car'){(SAVEDQ||[]).forEach(q=>out.push(q));continue}const qs=await kv('bank',id).catch(()=>null);if(qs)qs.forEach(q=>out.push(q))}return out.filter(q=>!isBad(q.i))}",
    "async function bankOf(deckIds){const out=[];for(const id of deckIds){if(id==='SAVED:car'){(SAVEDQ||[]).forEach(q=>out.push(q));continue}const qs=await kv('bank',id).catch(()=>null);if(qs)qs.forEach(q=>out.push(q))}return out.filter(q=>!isBad(q.i)&&!(q.ob&&!(ST&&ST.obsc)))}")
rep("async function pool(list,opts){if(list)return list.filter(q=>!isBad(q.i));if(!ALLQ){const ids=META?META.decks.flatMap(d=>d.dids||[d.id]):[];ALLQ=await bankOf(ids)}return ALLQ.filter(q=>!isBad(q.i))}",
    "async function pool(list,opts){const okq=q=>!isBad(q.i)&&!(q.ob&&!(ST&&ST.obsc));if(list)return list.filter(okq);if(!ALLQ){const ids=META?META.decks.flatMap(d=>d.dids||[d.id]):[];ALLQ=await bankOf(ids)}return ALLQ.filter(okq)}")
rep("H('button',{onclick:()=>fresh()},'📥 جيب بيانات جديدة'),H('button',{onclick:()=>settings()},'⚙️ إعدادات')));",
    "H('button',{onclick:()=>fresh()},'📥 جيب بيانات جديدة'),H('button',{onclick:()=>settings()},'⚙️ إعدادات'),META&&META.st&&META.st.obsc?H('button',{title:'أسئلة عن لاعبين ما لعبوا بالدوريات الخمس ولا بنادي كبير ولا ببطولة قارية — البرنامج ما بيسأل عنهم',onclick:()=>{ST.obsc=!ST.obsc;persist();ALLQ=null;home()}},ST.obsc?'🔬 أسئلة المجهولين ظاهرة ('+META.st.obsc+') — اكبس لتخفيها':'🎯 خبّيت '+META.st.obsc+' سؤال عن لاعبين مجهولين — اكبس لتشوفهم'):null));")

# ===== 👔 دقة المدربين: اسم المدرب لازم يكون اسم (مش «1» أو «2»)، وما بنخلط مدرب الخصم، وبنشيل المدرب اللي إله نادي ثاني بنفس الموسم بعدد قليل (تبديل غلط)
rep("const coachOf = scope => { const a = $(scope, 'a[href*=\"/trainer/\"]'); return a ? clean(a.textContent) : ''; };","const coachOf = scope => { const L = $$(scope, 'a[href*=\"/trainer/\"]').map(a => clean(a.textContent) || clean(a.getAttribute('title') || '')).filter(t => /[A-Za-zÀ-ɏ\\u0600-\\u06FF]{3}/.test(t)); return L[0] || ''; };")
rep("const cs = $$(rootEl, 'a[href*=\"/trainer/\"]').map(a => clean(a.textContent)); if (cs.length >= 2)","const cs = [...new Set($$(rootEl, 'a[href*=\"/trainer/\"]').map(a => clean(a.textContent) || clean(a.getAttribute('title') || '')).filter(t => /[A-Za-zÀ-ɏ\\u0600-\\u06FF]{3}/.test(t)))]; if (cs.length === 2)")
rep("const merged = { formation: h.formation || a.formation || '', coach: h.coach || a.coach || '',","const merged = { formation: h.formation || a.formation || '', coach: (side === 'home' ? h.coach : a.coach) || '',",2)
rep("const cput=(coach,team,y,id,name)=>{coach=T(coach);if(!coach||","const cput=(coach,team,y,id,name)=>{coach=T(coach);if(!coach||!/[A-Za-zÀ-ɏ\\u0600-\\u06FF]{3}/.test(coach)||")
rep("CO.forEach(({c})=>{c.T.forEach(t=>{if(t.P.size<10||isNT(t.team))return;","const TY=new Map();CO.forEach(({c})=>c.T.forEach(t=>{if(isNT(t.team))return;[...t.ys].forEach(y=>{const k=ckey(t.team)+'|'+y;TY.set(k,Math.max(TY.get(k)||0,t.P.size))})}));\n  /* تبديل مدربين غلط: إذا المدرب إله نادي ثاني بنفس السنة وعدده أقل من النص، أو بنفس النادي والسنة في مدرب عدده أكبر بكثير */\n  const badCT=(c,t)=>{const ys=[...t.ys];if(!ys.length)return false;const okY=ys.filter(y=>{const mx=TY.get(ckey(t.team)+'|'+y)||0;if(t.P.size<mx*.4)return false;for(const [k2,t2] of c.T){if(t2===t||isNT(t2.team))continue;if(t2.ys.has?t2.ys.has(y):[...t2.ys].includes(y)){if(t.P.size<t2.P.size*.5)return false}}return true});return !okY.length};\n  CO.forEach(({c})=>{c.T.forEach(t=>{if(t.P.size<10||isNT(t.team)||badCT(c,t))return;")


# ===== 🥅 ركلات الترجيح: رابط الصورة بيجي أول بدون نص، فكانت القائمة تطلع فاضية — صار الاسم من title الصورة ومن غير تكرار
rep("""function playersIn(root) {
let a = $$(root, 'a[href*="/profil/spieler/"]');
if (!a.length) a = $$(root, 'a.spielprofil_tooltip');
if (!a.length) a = $$(root, 'a[href*="/spieler/"]');
return a.map(x => ({ id: idFrom(x.getAttribute('href'), /\\/spieler\\/(\\d+)/), name: clean(x.textContent) })).filter(p => p.name);
}""","""function playersIn(root) {
const seen = new Set(), out = [];
const add = x => { const id = idFrom(x.getAttribute('href'), /\\/spieler\\/(\\d+)/); const im = x.querySelector('img'); const nm = clean(x.textContent) || clean(x.getAttribute('title') || '') || (im ? clean(im.getAttribute('title') || im.getAttribute('alt') || '') : ''); if (!nm) return; const k = id || nm; if (seen.has(k)) return; seen.add(k); out.push({ id, name: nm }); };
$$(root, 'a[href*="/profil/spieler/"]').forEach(add);
if (!out.length) $$(root, 'a.spielprofil_tooltip').forEach(add);
if (!out.length) $$(root, 'a[href*="/spieler/"]').forEach(add);
return out;
}""")

rep("hits.shootout = shootout.length;","hits.shootout = shootout.length; try { if (score && !score.pen && shootout.length >= 2 && score.ft && /pens?\\b|elfmeter|penalt|n\\.?\\s?E\\b/i.test(score.text || '')) { const ph = shootout.filter(x => x.side === 'h' && x.ok).length, pa = shootout.filter(x => x.side === 'a' && x.ok).length; const f = [score.ft[0] - ph, score.ft[1] - pa]; if (f[0] >= 0 && f[0] === f[1] && ph !== pa) { score.pen = [ph, pa]; score.ft = f; } } } catch (e) {}")


# ===== ⭐ النجوم: الاسم المختصر بالتشكيلة («D. Maradona» أو «Maradona») بيطابق النجم من اسم العيلة
rep("return STARX_Q.has(k)||!!(STARN&&STARN.has(k))}","if(STARX_Q.has(k)||(STARN&&STARN.has(k)))return true;const w=k.split(' ');if(w.length>=3&&STARX_Q.has(w[0]+' '+w[w.length-1]))return true;if(w.length===1||(w.length===2&&w[0].length<=2)){const sn=w[w.length-1];if(sn.length>=5){if(!STSUR){STSUR=new Map();STARX_Q.forEach(x=>{const t=x.split(' ');if(t.length>1){const l=t[t.length-1];STSUR.set(l,STSUR.has(l)?null:t[0][0])}})}const i0=STSUR.get(sn);return !!i0&&(w.length===1||w[0][0]===i0)}}return false}\nlet STSUR=null;")

# ===== 🔑 الكلمات المفتاحية فوق القصة (بتبيّن والقصة مسكّرة)
rep("h('summary', null, h('b', null, '📖 قصة ' + s.compName + ' ' + (s.yl || s.year)), h('div', { class: 'muted small edhk' }, s.hk)),","h('summary', null, window.__TMCOVER ? window.__TMCOVER(s) : null, h('b', null, '📖 قصة ' + s.compName + ' ' + (s.yl || s.year)), h('div', { class: 'muted small edhk' }, s.hk), s.kw && s.kw.length ? h('div', { class: 'edkw', style: 'margin-top:6px;display:flex;flex-wrap:wrap;gap:6px' }, h('span', { style: 'font-weight:800' }, '🔑'), s.kw.map(w => h('span', { style: 'background:#fff4d6;border:1px solid #f0d58a;border-radius:999px;padding:2px 10px;font-size:15px' }, w))) : null),")
# ===== ثبات الشاشة لما تتنقل بين المواسم والمراحل (طلب المستخدم: بلا إزاحة) =====
rep("const act = $('#rchips .chip[aria-pressed=\"true\"]'); if (act && act.scrollIntoView) { try { act.scrollIntoView({ inline: 'center', block: 'nearest' }); } catch (e) {} }","const act = $('#rchips .chip[aria-pressed=\"true\"]'); if (act) { try { const rc = act.parentElement; if (rc && rc.scrollWidth > rc.clientWidth) { const ar = act.getBoundingClientRect(), pr = rc.getBoundingClientRect(); rc.scrollLeft += (ar.left + ar.width / 2) - (pr.left + pr.width / 2); } } catch (e) {} }")
rep("const sc = scroller(), y = sc.scrollTop;\napp.innerHTML = '';","const sc = scroller(), y = sc.scrollTop;\napp.innerHTML = ''; app.style.paddingBottom = '';")
rep("sc.scrollTop = y;\nstore.set('tmv-state'","sc.scrollTop = y; try { sc.style.overflowAnchor = 'none'; const gap = y - sc.scrollTop; if (gap > 2) { app.style.paddingBottom = gap + 'px'; sc.scrollTop = y; } requestAnimationFrame(() => { if (Math.abs(sc.scrollTop - y) > 2) sc.scrollTop = y; }); } catch (e) {}\nstore.set('tmv-state'")
# ===== 🏳️ علم جنسية اللاعب والمدرب جنب اسمه بلوحة المسيرات (طلب المستخدم)
rep("I[mm[1]]={ph,nat}","let fl='';{const f=tr.querySelector('img.tm9-flag,.tm9-flag');if(f){fl=f.tagName==='IMG'?(f.getAttribute('src')||''):([...f.classList].map(c=>CSSM[c]).find(Boolean)||'');if(!nat)nat=String(f.getAttribute('title')||'').replace(/\\s*\\((primary|2nd)\\)\\s*$/,'')}}I[mm[1]]={ph,nat,fl}")
rep("out.byClub[k]={id,name:tx(a),nameA:nmA[id]||'',ph:src(im)}","const cf=tr.querySelector('img.tm9-flag,.tm9-flag');out.byClub[k]={id,name:tx(a),nameA:nmA[id]||'',ph:src(im),fl:src(cf),nat:cf?String(cf.getAttribute('title')||'').replace(/\\s*\\((primary|2nd)\\)\\s*$/,''):''}")
# ===== 🎧 قارئ التشكيلات (طلب المستخدم): بالترتيب حارس ← دفاع ← وسط ← هجوم ← البدلاء اللي نزلوا، والأسماء المختصرة («D. Maradona») بتنكمّل من باقي مباريات الموسم
rep("function lineupView(m) {",r"""let LUFN = null, LUFK = null;
function luFull(p) { if (!p) return ''; const n0 = String(p.name || '').trim(); const ab = x => /^([A-ZÀ-Ý][a-zà-ÿ]?\.\s*)+\S/.test(x) || /^\S+\s[A-ZÀ-Ý]\.$/.test(x);
  if (!ab(n0)) return n0;
  try { if (!LUFN || LUFK !== cur.key) { LUFK = cur.key; LUFN = new Map(); const put = q => { if (!q || !q.name) return; const k = String(pkey(q)); const o = LUFN.get(k); const nm = String(q.name).trim(); if (ab(nm)) return; if (!o || nm.length > o.length) LUFN.set(k, nm); };
    (cur.data.matches || []).forEach(x => { const L = x.lineups; if (L) ['home', 'away'].forEach(sd => { const T = L[sd]; if (T) (T.starters || []).concat(T.subs || []).forEach(put); }); (x.goals || []).forEach(g => { put(g.p); put(g.a); }); (x.cards || []).forEach(c => put(c.p)); (x.subs || []).forEach(z => { put(z.in); put(z.out); }); }); }
    const f = LUFN.get(String(pkey(p))); if (f) { const sn = n0.replace(/^([A-ZÀ-Ý][a-zà-ÿ]?\.\s*)+/, '').toLowerCase(); if (!sn || f.toLowerCase().includes(sn.split(' ').pop())) return f; } } catch (e) {}
  return n0.replace(/^([A-ZÀ-Ý][a-zà-ÿ]?\.\s*)+/, '').replace(/\s[A-ZÀ-Ý]\.$/, '') || n0; }
function luSay(n) { n = String(n || '').trim(); if (!n) return ''; if (!/[A-Za-zÀ-ÿ]/.test(n)) return n; try { return arNameOf(n) || autoAr(n) || n; } catch (e) { return n; } }
function luLines(T) { const st = (T.starters || []).slice(); const ln = p => { const q = String(p.pos || '').toLowerCase(); if (/goal|torw|keeper/.test(q)) return 0; if (/back|verteid|defen|sweeper|libero/.test(q)) return 1; if (/midf|mittelf/.test(q)) return 2; if (/wing|forw|strik|stürm|außen|aussen|attack/.test(q)) return 3; return -1; };
  if (st.every(p => ln(p) >= 0)) return [0, 1, 2, 3].map(i => st.filter(p => ln(p) === i));
  const F = String(T.formation || '').match(/\d/g); const fn = F ? F.map(Number) : null; let ord = st;
  if (st.filter(p => p.xy).length === st.length && st.length >= 10) ord = st.slice().sort((a, b) => b.xy[1] - a.xy[1]);
  if (fn && fn.reduce((a, b) => a + b, 0) === ord.length - 1) { const out = [[ord[0]], [], [], []]; let i = 1; fn.forEach((c, j) => { const g = j === 0 ? 1 : j === fn.length - 1 ? 3 : 2; out[g].push(...ord.slice(i, i + c)); i += c; }); return out; }
  const g0 = st.filter(p => ln(p) === 0); if (g0.length) return [g0, st.filter(p => ln(p) !== 0), [], []]; return st.length ? [[st[0]], st.slice(1), [], []] : [[], [], [], []]; }
function luSpeak(m, sides) { const M = marks(m); const parts = []; const nm = p => luSay(luFull(p));
  sides.forEach(([k, team]) => { const T = m.lineups[k]; if (!T) return; parts.push('تشكيلة ' + luSay(tname(team)) + (T.formation ? '، بخطة ' + (String(T.formation).match(/\d/g) || []).join(' ') : '') + '.'); if (T.coach) parts.push('المدرب: ' + luSay(T.coach) + '.');
    const G = luLines(T); const lab = ['الحارس', 'الدفاع', 'الوسط', 'الهجوم']; G.forEach((g, i) => { if (!g.length) return; parts.push((g.length > 1 && i === 0 ? 'الحراس' : (i === 1 && !G[2].length && !G[3].length ? 'باقي اللاعبين' : lab[i])) + ': ' + g.map(nm).join('، ') + '.'); });
    const on = (T.subs || []).filter(p => { const x = M.get(pkey(p)); return x && x.on; }); if (on.length) parts.push('ونزلوا بدلاء: ' + on.map(p => nm(p) + ' بالدقيقة ' + String(M.get(pkey(p)).on).replace(/[^\d+]/g, '').replace('+', ' و ')).join('، ') + '.'); });
  return parts; }
function luBtn(m, sides, lab) { return h('button', { class: 'btn sm lurd', type: 'button', title: 'اسمع التشكيلة', onclick: e => { e.stopPropagation(); const R = window.__TMREAD; if (!R) return; R.play(luSpeak(m, sides), { title: 'تشكيلة ' + luSay(tname(m.home)) + ' × ' + luSay(tname(m.away)) }); } }, lab || '🎧'); }
function lineupView(m) {""")
rep("const wrap = h('div', { class: 'lu' });\nif (sides.length === 1)","const wrap = h('div', { class: 'lu' }); if (window.__TMREAD) wrap.append(h('div', { class: 'row' }, luBtn(m, sides, sides.length > 1 ? '🎧 اسمع التشكيلتين' : '🎧 اسمع التشكيلة')));\nif (sides.length === 1)")
rep("blk.append(h('div', { class: 'luh' }, crest(team, 28), tname(team), h('span', { class: 'spacer' }),","blk.append(h('div', { class: 'luh' }, crest(team, 28), tname(team), window.__TMREAD ? luBtn(m, [[k, team]]) : null, h('span', { class: 'spacer' }),")
rep("h('span', { 'data-pid': String(pkey(p)) }, bdi(p.name), capE2(p)","h('span', { 'data-pid': String(pkey(p)) }, bdi(luFull(p)), capE2(p)")
# ===== 🔤 تعريب جداول الإحصائيات (طلب المستخدم 16/12): أسماء اللاعبين والمدربين بـdata-full، المراكز، والجنسيات المتعددة كل وحدة لحالها =====
rep("""const inner = c.h && c.t ? h('a', { class: 'lk', href: c.h, target: '_blank', rel: 'noopener' }, text) : text;
wrap.append(h('span', null, inner, c.s ? h('small', { class: 'muted', style: 'display:block;font-size:11.5px' }, c.s) : null));""",
r"""const isPer = c.h && /\/(profil\/spieler|spieler|profil\/trainer|trainer)\//.test(c.h) && /[A-Za-zÀ-ž]/.test(c.t || '');
const parts = !isPer && text && text.indexOf(', ') > 0 && text.split(', ').every(x => flagNames.includes(x)) ? text.split(', ') : null;
const tx = parts ? parts.flatMap((x, i) => i ? ['، ', h('span', null, x)] : [h('span', null, x)]) : [text];
const inner = c.h && c.t ? h('a', Object.assign({ class: 'lk', href: c.h, target: '_blank', rel: 'noopener' }, isPer ? { 'data-full': text } : {}), text) : h('span', null, ...tx);
const sub = c.s && arOn ? posAr(c.s) : c.s;
wrap.append(h('span', null, inner, sub ? h('small', { class: 'muted', style: 'display:block;font-size:11.5px' }, sub) : null));""")
rep("function arNameOf(n) { return arTeam(n) ||","function arNameOf(n) { return (window.__TMARFX ? window.__TMARFX(n) : ((window.__TMARFIX || {})[String(n).trim()])) || arTeam(n) ||")
rep("function autoAr(n) {\n","function autoAr(n) {\n{ const fx = window.__TMARFX && window.__TMARFX(n); if (fx) return fx; }\n")
rep("function ar(n){n=T(n);if(!n||/[؀-ۿ]/.test(n))return n;","function ar(n){n=T(n);if(!n||/[؀-ۿ]/.test(n))return n;{const fx=window.__TMARFX&&window.__TMARFX(n);if(fx)return fx}")
rep("const HDR_AR = { ","const HDR_AR = { 'manager': 'المدرب', 'coach': 'المدرب', 'year': 'السنة', 'season': 'الموسم', 'club': 'النادي', 'nat.': 'الجنسية', 'nationality': 'الجنسية', 'ppg': 'معدل النقاط', 'titles': 'ألقاب', 'title': 'لقب', 'wins': 'فوز', 'player': 'اللاعب', 'age': 'العمر', ")
rep("s.en ? h('div', { class: 'muted small', dir: 'ltr', style: 'text-align:right;margin:-4px 0 6px' }, s.en) : null,","s.en && !arOn ? h('div', { class: 'muted small', dir: 'ltr', style: 'text-align:right;margin:-4px 0 6px' }, s.en) : null,")
rep(r"const text = c.t || flagNames.join(', ');","let text = c.t || flagNames.join(', '); if (arOn) { const ag = String(text).match(/^(\d+)\s*years?\b/i); if (ag) text = ag[1] + ' سنة'; }")
# ===== 🏟 أنديتهم وقتها بجداول هدافين بطولات المنتخبات (طلب المستخدم 16/12): من سجل الانتقالات بتاريخه، والمشكوك فيه ما بينكتب =====
rep("return{f:cv(x.from||x.fromClub||x.oldClub),t:cv(x.to||x.toClub||x.newClub),y,fee,up:","const dd=(d.match(/(19|20)\d{2}-\d{2}-\d{2}/)||[])[0]||'';return{f:cv(x.from||x.fromClub||x.oldClub),t:cv(x.to||x.toClub||x.newClub),y,dd,fee,up:")
rep("st.push({n:r.t.n,id:r.t.id,ct:r.t.ct,y:r.y,loan:","st.push({n:r.t.n,id:r.t.id,ct:r.t.ct,y:r.y,d:r.dd||undefined,loan:")
rep("st.push({n:r.t.n,y:r.y,end:","st.push({n:r.t.n,y:r.y,d:r.dd||undefined,end:")
rep("function viewStats(d) {", r"""const SCA = new Map(); let scaBusy = null;
const SCA_NAT = /^(FIWC|EURO|EM\d*|COPA|CA\d*|AFCN|AFAC|ARAB|ARCP|GOLD|GULF|FINA|AFT|KONF|CONF|OLYM|UNL|WM|EMQ)/;
const SCA_NO = /^(ewigetorschuetzenliste|rekordspieler|erfolgreichstespieler|weisseweste_gesamt|erfolge|trainer|erfolgreicheTrainer|meistertrainer|endspielteilnehmer|alleEndspiele|alleeroeffungsspiele|rekordspiele.*|elfmeterschiessen|teilnehmer)$/i;
const SCA_PERY = /^(torschuetzenkoenige|juengstetorschuetzen|aeltestetorschuetzen|juengsteaelteste)$/i;
const SCA_T0 = { FIWC: '1930-07-13 1934-05-27 1938-06-04 1950-06-24 1954-06-16 1958-06-08 1962-05-30 1966-07-11 1970-05-31 1974-06-13 1978-06-01 1982-06-13 1986-05-31 1990-06-08 1994-06-17 1998-06-10 2002-05-31 2006-06-09 2010-06-11 2014-06-12 2018-06-14 2022-11-20 2026-06-11', EURO: '1960-07-06 1964-06-17 1968-06-05 1972-06-14 1976-06-16 1980-06-11 1984-06-12 1988-06-10 1992-06-10 1996-06-08 2000-06-10 2004-06-12 2008-06-07 2012-06-08 2016-06-10 2021-06-11 2024-06-14', COPA: '1991-07-06 1993-06-15 1995-07-05 1997-06-11 1999-06-29 2001-07-11 2004-07-06 2007-06-26 2011-07-01 2015-06-11 2016-06-03 2019-06-14 2021-06-13 2024-06-20' };
function scaT0(comp, y) { const L = (SCA_T0[comp] || '').split(' '); if (comp === 'EURO' && y === 2020) y = 2021; return L.find(x => +x.slice(0, 4) === y) || ''; }
function scaPick(st, t0, Y) {
  Y = Y || +t0.slice(0, 4); let best = null, amb = false;
  (st || []).forEach((x, i) => { let b; if (x.d && t0) b = x.d <= t0; else if (!x.y) b = i === 0; else if (x.y < Y) b = true; else if (x.y > Y) b = false; else { amb = true; b = false; } if (b) best = x; });
  if (amb || !best || best.end) return { amb, n: '' };
  return { n: best.n, loan: !!best.loan, id: best.id || '' };
}
function scaTxt(r) { if (!r || !r.n) return ''; const a = arOn ? (arNameOf(r.n) || r.n) : r.n; return '🏟 ' + a + (r.loan ? (arOn ? ' (إعارة)' : ' (loan)') : ''); }
function scaPaint(root, rowT) { root.querySelectorAll('tbody tr').forEach(tr => { const a = tr.querySelector('a.lk[href*="/spieler/"]'); if (!a) return; const id = (a.getAttribute('href').match(/\/spieler\/(\d+)/) || [])[1]; const t = rowT(tr); const r = id && t && SCA.get(id + '@' + (t[0] || t[1])); const old = a.parentNode.querySelector('.sca'); if (old) old.remove(); if (r && r.n) { const lg = r.id ? h('img', { src: 'https://tmssl.akamaized.net/images/wappen/small/' + r.id + '.png', alt: '', loading: 'lazy', referrerpolicy: 'no-referrer', style: 'width:18px;height:18px;object-fit:contain;vertical-align:-4px;margin-inline-end:4px' }) : null; if (lg) lg.addEventListener('error', () => { lg.replaceWith('🏟 '); }); a.after(h('small', { class: 'sca', style: 'display:block;font-size:12px;color:#1e5a8a;font-weight:700;margin-top:2px' }, lg || '🏟 ', scaTxt(r).replace(/^🏟 /, ''))); } }); }
function scaBtn(d, s) {
  const comp = String(d.meta.id || ''); if (!SCA_NAT.test(comp) || SCA_NO.test(String(s.key || ''))) return null;
  if (!s.rows.some(r => r.some(c => c.h && /\/spieler\/\d+/.test(c.h)))) return null;
  const perY = SCA_PERY.test(String(s.key || ''));
  const ds = (d.matches || []).map(m => m.date).filter(Boolean).sort(); const T0 = ds[0] || ''; if (!perY && !T0) return null;
  const rowT = tr => { if (!perY) return [T0, 0]; const m = (tr.textContent.match(/\b(19|20)\d{2}\b/) || [])[0]; if (!m) return null; const y = +m; return [scaT0(comp.replace(/^EM\d*$/, 'EURO'), y), y]; };
  const msg = h('span', { class: 'muted small' });
  const b = h('button', { class: 'btn sm' }, '🏟 أنديتهم وقتها');
  b.onclick = async () => {
    if (scaBusy) { scaBusy.stop = 1; return; }
    if (!window.__TMCAR || !window.__TMCAR.get) { msg.textContent = '⚠️ افتح المكتبة من ترانسفيرماركت'; return; }
    const tbl = b.closest('section').querySelector('table'); const L = []; const seen = new Set();
    tbl.querySelectorAll('tbody tr').forEach(tr => { const a = tr.querySelector('a.lk[href*="/spieler/"]'); if (!a) return; const id = (a.getAttribute('href').match(/\/spieler\/(\d+)/) || [])[1]; const t = rowT(tr); if (!id || !t) return; const k = id + '@' + (t[0] || t[1]); if (seen.has(k)) return; seen.add(k); L.push({ id, k, t, name: a.getAttribute('data-full') || a.textContent }); });
    const stp = scaBusy = { stop: 0 }; b.textContent = '⏹ وقّف'; let ok = 0, amb = 0;
    try {
      for (let i = 0; i < L.length && !stp.stop; i++) {
        const o = L[i]; msg.textContent = '⏳ ' + (i + 1) + ' / ' + L.length;
        if (SCA.has(o.k)) { if (SCA.get(o.k).n) ok++; continue; }
        let c = null; try { c = await window.__TMCAR.get(o); } catch (e) { if (/HUMAN|BUSY|NOTM/.test(String(e && e.message))) throw e; SCA.set(o.k, { n: '' }); amb++; continue; } let r = scaPick(c && c.st, o.t[0], o.t[1]);
        if (r.amb && o.t[0] && !(c.st || []).some(x => x.d)) { try { c = await window.__TMCAR.get(o, true); r = scaPick(c && c.st, o.t[0], o.t[1]); } catch (e) { if (/HUMAN|BUSY/.test(String(e && e.message))) throw e; } }
        SCA.set(o.k, r); if (r.n) ok++; else amb++; scaPaint(tbl, rowT);
      }
      msg.textContent = '✅ ' + ok + ' لاعب' + (amb ? ' · ' + amb + ' ما انكتبلهم نادي (انتقال قريب من البطولة أو ما في سجل واضح)' : '');
    } catch (e) { const m = String(e && e.message || e); msg.textContent = /HUMAN/.test(m) ? '⚠️ ترانسفيرماركت طالب تأكيد، افتح الموقع وأكّد بنفسك وارجع جرّب' : /BUSY/.test(m) ? '⚠️ ترانسفيرماركت مشغول، جرّب بعد شوي' : '⚠️ ' + m; }
    finally { scaBusy = null; b.textContent = '🏟 أنديتهم وقتها'; scaPaint(tbl, rowT); }
  };
  setTimeout(() => { const sec = b.closest('section'); if (sec) scaPaint(sec, rowT); }, 0);
  return h('div', { class: 'row', style: 'gap:8px;margin:-2px 0 8px;flex-wrap:wrap' }, b, msg);
}
function viewStats(d) {""")
rep("s.en && !arOn ? h('div', { class: 'muted small', dir: 'ltr', style: 'text-align:right;margin:-4px 0 6px' }, s.en) : null,","s.en && !arOn ? h('div', { class: 'muted small', dir: 'ltr', style: 'text-align:right;margin:-4px 0 6px' }, s.en) : null, scaBtn(d, s),")
# ===== 🏆 ألقاب نفس الموسم جنب اسم اللاعب/المدرب (طلب المستخدم 16/12): من صفحة إنجازاته بترانسفيرماركت (achGet، كاش tmTitles2) =====
rep("try{window.__TMCAR={show:carvShow,bulk:carvBulk,fav:carvFav,get:carvGet,", "try{window.__TMCAR={show:carvShow,bulk:carvBulk,fav:carvFav,get:carvGet,ach:achGet,achC:achCache,")
rep("try{window.__TMCAR={show:carvShow,bulk:carvBulk,fav:carvFav,get:carvGet,ach:achGet,achC:achCache,", "try{window.__TMCAR={all:carvAll,show:carvShow,bulk:carvBulk,fav:carvFav,get:carvGet,ach:achGet,achC:achCache,")
rep("function viewStats(d) {", r"""const ACH_ADJ = { english: ['الإنجليزي', 'إنجلترا'], spanish: ['الإسباني', 'الملك'], italian: ['الإيطالي', 'إيطاليا'], german: ['الألماني', 'ألمانيا'], french: ['الفرنسي', 'فرنسا'], portuguese: ['البرتغالي', 'البرتغال'], dutch: ['الهولندي', 'هولندا'], scottish: ['الإسكتلندي', 'إسكتلندا'], turkish: ['التركي', 'تركيا'], saudi: ['السعودي', ''], 'saudi arabian': ['السعودي', ''], brazilian: ['البرازيلي', ''], argentinian: ['الأرجنتيني', ''], argentine: ['الأرجنتيني', ''], belgian: ['البلجيكي', ''], russian: ['الروسي', ''], ukrainian: ['الأوكراني', ''], greek: ['اليوناني', ''], egyptian: ['المصري', ''], qatari: ['القطري', ''], emirati: ['الإماراتي', ''], moroccan: ['المغربي', ''], tunisian: ['التونسي', ''], algerian: ['الجزائري', ''], jordanian: ['الأردني', ''], mexican: ['المكسيكي', ''], american: ['الأمريكي', ''], austrian: ['النمساوي', ''], swiss: ['السويسري', ''], croatian: ['الكرواتي', ''], serbian: ['الصربي', ''], danish: ['الدنماركي', ''], swedish: ['السويدي', ''], norwegian: ['النرويجي', ''], chinese: ['الصيني', ''], japanese: ['الياباني', ''], uruguayan: ['الأوروغواياني', ''], chilean: ['التشيلي', ''], colombian: ['الكولومبي', ''], czech: ['التشيكي', ''], polish: ['البولندي', ''], hungarian: ['المجري', ''], romanian: ['الروماني', ''], kuwaiti: ['الكويتي', ''], iraqi: ['العراقي', ''] };
const ACH_R = [
  [/AFC Champions League winner|Asian Champions League winner/i, '⭐', 'أبطال آسيا', 4], [/CAF Champions League winner|African Champions League winner/i, '⭐', 'أبطال أفريقيا', 4],
  [/Club World Cup winner|FIFA Club World/i, '🌐', 'كأس العالم للأندية', 6], [/Intercontinental Cup winner/i, '🌐', 'الإنتركونتيننتال', 6],
  [/World Cup winner|^World champion/i, '🌍', 'كأس العالم', 1], [/Champions League winner|European Cup winner|European Champion Clubs/i, '⭐', 'الأبطال', 2],
  [/Ballon d.Or/i, '🟡', 'الكرة الذهبية', 3], [/World Player of the Year|The Best FIFA|FIFA World Player/i, '🏅', 'أفضل لاعب بالعالم', 3],
  [/^European champion|EURO winner|European Championship winner/i, '🇪🇺', 'اليورو', 4], [/Copa Am.rica winner|South American champion/i, '🏆', 'كوبا أمريكا', 4],
  [/Africa(n)? Cup( of Nations)? winner|African champion$/i, '🏆', 'أمم أفريقيا', 4], [/Asian Cup winner|^Asian champion/i, '🏆', 'كأس آسيا', 4], [/Arab Cup winner|Arab champion/i, '🏆', 'كأس العرب', 5],
  [/Copa Libertadores winner/i, '🏆', 'ليبرتادوريس', 4], [/Olympic (gold|champion)|Olympic Games winner|Olympic winner/i, '🥇', 'ذهبية الأولمبياد', 5],
  [/Europa League winner|UEFA Cup winner/i, '🟠', 'الأوروبي', 5], [/Conference League winner/i, '🟢', 'الكونفرنس', 7], [/Golden Boot|Golden Shoe/i, '👟', 'الحذاء الذهبي', 6],
  [/UEFA Super ?Cup winner/i, '🔷', 'السوبر الأوروبي', 8]];
function achLab(t) { t = String(t || '').trim();
  for (const [re, ic, lb, pr] of ACH_R) if (re.test(t)) return [ic, lb, pr];
  let m = t.match(/^([A-Za-z ]+?) champion$/i); if (m && ACH_ADJ[m[1].toLowerCase()]) return ['🏆', 'الدوري ' + ACH_ADJ[m[1].toLowerCase()][0], 5];
  if (/^FA Cup winner$/i.test(t)) return ['🥤', 'كأس إنجلترا', 7];
  m = t.match(/^([A-Za-z ]+?) cup winner$/i); if (m && ACH_ADJ[m[1].toLowerCase()] && ACH_ADJ[m[1].toLowerCase()][1]) return ['🥤', 'كأس ' + ACH_ADJ[m[1].toLowerCase()][1], 7];
  return null; }
function achSeasons(d) { const ds = (d.matches || []).map(m => m.date).filter(Boolean).sort(); const last = ds[ds.length - 1] || ''; const Y = +last.slice(0, 4); if (!Y) return null; const mo = +last.slice(5, 7) || 6; const pad = y => String(y % 100).padStart(2, '0');
  return mo >= 9 ? new Set([pad(Y) + '/' + pad(Y + 1), String(Y), Y + '/' + (Y + 1)]) : new Set([pad(Y - 1) + '/' + pad(Y), String(Y), (Y - 1) + '/' + Y]); }
function achOf(L, S) { const out = new Map(); (L || []).forEach(o => { const lb = achLab(o.t); if (!lb) return; if (!(o.s || []).some(r => S.has(String(r[0]).trim()))) return; if (!out.has(lb[1])) out.set(lb[1], lb); }); return [...out.values()].sort((a, b) => a[2] - b[2]); }
function achAll(d) { const T = [], add = (id, kind) => { id = String(id == null ? '' : id); if (/^\d+$/.test(id)) T.push({ id, kind, k: (kind === 'coach' ? 'c' : 'p') + id }); };
  (d.matches || []).forEach(m => { const L = m.lineups; if (L) ['home', 'away'].forEach(k => { if (L[k]) (L[k].starters || []).concat(L[k].subs || []).forEach(p => p && add(p.id, 'player')); }); (m.goals || []).forEach(g => { g.p && add(g.p.id, 'player'); g.a && add(g.a.id, 'player'); }); });
  (d.stats || []).forEach(st => (st.rows || []).forEach(r => r.forEach(c => { const m = String(c.h || '').match(/\/(spieler|trainer)\/(\d+)/); if (m) add(m[2], m[1] === 'trainer' ? 'coach' : 'player'); })));
  return T; }
function achTargets(root) { const T = []; root.querySelectorAll('a.lk[href*="/spieler/"], a.lk[href*="/trainer/"], span[data-pid]').forEach(el => { let id, kind = 'player'; if (el.tagName === 'A') { const h0 = el.getAttribute('href'); const m = h0.match(/\/(spieler|trainer)\/(\d+)/); if (!m) return; id = m[2]; kind = m[1] === 'trainer' ? 'coach' : 'player'; } else { id = el.getAttribute('data-pid'); if (!/^\d+$/.test(id || '')) return; } T.push({ el, id, kind, k: (kind === 'coach' ? 'c' : 'p') + id }); }); return T; }
function achPaint(root, d) { const S = achSeasons(d); if (!S || !window.__TMCAR || !window.__TMCAR.achC) return 0; const C = window.__TMCAR.achC(); let n = 0;
  achTargets(root).forEach(t => { t.el.querySelectorAll(':scope > .achx').forEach(x => x.remove()); { const nx = t.el.nextSibling; if (nx && nx.classList && nx.classList.contains('achx')) nx.remove(); } const c = C[t.k]; if (!c || !c.L) return; const A = achOf(c.L, S); if (!A.length) return; n++;
    if (t.el.closest('.pp')) { t.el.after(h('span', { class: 'achx', title: A.map(a => a[1]).join(' · '), style: 'display:block;font-size:10px;line-height:1.1;letter-spacing:-1px' }, A.slice(0, 4).map(a => a[0]).join(''))); return; }
    const box = h('span', { class: 'achx', style: 'display:flex;flex-wrap:wrap;gap:3px;margin-top:3px;direction:rtl' }); A.slice(0, 5).forEach(([ic, lb]) => box.append(h('span', { style: 'font-size:11px;line-height:1.5;padding:0 6px;border-radius:9px;background:#fff6d6;border:1px solid #ecd27a;color:#6b4e00;font-weight:700;white-space:nowrap' }, ic + ' ' + lb))); if (A.length > 5) box.append(h('span', { class: 'muted small' }, '+' + (A.length - 5)));
    try { const ta = getComputedStyle(t.el); if (ta.textAlign === 'left' || (ta.direction === 'ltr' && ta.textAlign !== 'right')) box.style.justifyContent = 'flex-end'; } catch (e) {} const pc = t.el.parentNode; if (pc && pc.style && getComputedStyle(pc).display.includes('grid')) { box.style.marginTop = '4px'; t.el.style.display = 'block'; t.el.append(box); return; } if (pc && pc.style && getComputedStyle(pc).display.includes('flex')) { pc.style.flexWrap = 'wrap'; box.style.flexBasis = '100%'; box.style.justifyContent = 'flex-start'; } t.el.after(box); }); return n; }
let achBusy = null;
function achBtn(d, getRoot) { if (!achSeasons(d)) return null; const msg = h('span', { class: 'muted small' }); const b = h('button', { class: 'btn sm' }, '🏆 ألقاب الموسم لكل اللاعبين');
  b.onclick = async () => { if (achBusy) { achBusy.stop = 1; return; } if (!window.__TMCAR || !window.__TMCAR.ach) { msg.textContent = '⚠️ افتح المكتبة من ترانسفيرماركت'; return; }
    const root = getRoot(b); const C = window.__TMCAR.achC(); const seen = new Set(); const L = achTargets(root).concat(achAll(d)).filter(t => { if (seen.has(t.k)) return false; seen.add(t.k); return !(C[t.k] && C[t.k].L); }); const APP = (root.getRootNode && root.getRootNode().querySelector && root.getRootNode().querySelector('#app')) || root;
    const stp = achBusy = { stop: 0 }; b.textContent = '⏹ وقّف';
    try { for (let i = 0; i < L.length && !stp.stop; i++) { msg.textContent = '⏳ ' + (i + 1) + ' / ' + L.length + (L.length - i > 20 ? ' · باقي تقريبًا ' + Math.ceil((L.length - i) * 2.2 / 60) + ' دقيقة' : ''); try { await window.__TMCAR.ach(L[i].kind, L[i].id); } catch (e) { if (/HUMAN|BUSY|NOTM|B403/.test(String(e && e.message))) throw e; } if (i % 4 === 3) achPaint(APP, d); }
      const n = achPaint(APP, d); msg.textContent = '✅ ' + n + ' عندهم ألقاب بنفس الموسم'; }
    catch (e) { const m = String(e && e.message || e); msg.textContent = /HUMAN|B403/.test(m) ? '⚠️ ترانسفيرماركت طالب تأكيد، افتح الموقع وأكّد بنفسك وارجع جرّب' : /BUSY/.test(m) ? '⚠️ ترانسفيرماركت مشغول، جرّب بعد شوي' : '⚠️ ' + m; }
    finally { achBusy = null; b.textContent = '🏆 ألقاب الموسم لكل اللاعبين'; achPaint(APP, d); } };
  setTimeout(() => { const r = getRoot(b); if (r) achPaint(r, d); }, 0);
  return [b, msg]; }
function viewStats(d) {""")
rep("  return h('div', { class: 'row', style: 'gap:8px;margin:-2px 0 8px;flex-wrap:wrap' }, b, msg);\n}", "  return h('div', { class: 'row', style: 'gap:8px;margin:-2px 0 8px;flex-wrap:wrap' }, b, msg);\n}\nfunction statTools(d, s) { const a = scaBtn(d, s); const c = s.rows.some(r => r.some(x => x.h && /\\/(spieler|trainer)\\/\\d+/.test(x.h))) ? achBtn(d, b => b.closest('section')) : null; if (!a && !c) return null; const row = a || h('div', { class: 'row', style: 'gap:8px;margin:-2px 0 8px;flex-wrap:wrap' }); if (c) row.append(...c); return row; }")
rep("s.en && !arOn ? h('div', { class: 'muted small', dir: 'ltr', style: 'text-align:right;margin:-4px 0 6px' }, s.en) : null, scaBtn(d, s),", "s.en && !arOn ? h('div', { class: 'muted small', dir: 'ltr', style: 'text-align:right;margin:-4px 0 6px' }, s.en) : null, statTools(d, s),")
rep("return [rank(v.players, 'goals', 'الهدافون'), rank(v.players, 'assists', 'صنّاع الأهداف'), hist, cards];", "const AB = achBtn(cur.data, b => b.closest('.achroot') || b.parentNode.parentNode); const sc = [rank(v.players, 'goals', 'الهدافون'), rank(v.players, 'assists', 'صنّاع الأهداف')]; return [AB ? h('div', { class: 'achroot' }, h('div', { class: 'row', style: 'gap:8px;margin:0 0 8px;flex-wrap:wrap' }, ...AB), ...sc) : null].concat(AB ? [] : sc, [hist, cards]);")
# 🏆 الشارات بكل مكان بالبطولة (من الكاش) + زر بالتشكيلات
rep("try { natFill(app); } catch (e) {} try { starFill(app); } catch (e) {}", "try { natFill(app); } catch (e) {} try { starFill(app); } catch (e) {} try { achPaint(app, d); } catch (e) {}")
rep("const M = marks(m);\nconst wrap = h('div', { class: 'lu' });", "const M = marks(m);\nconst wrap = h('div', { class: 'lu' });\n{ const AB = achBtn(cur.data, b => b.closest('.lu')); if (AB) wrap.append(h('div', { class: 'row', style: 'gap:8px;margin:0 0 6px;flex-wrap:wrap' }, ...AB)); }")
# 🏆 كاش الألقاب صار بالذاكرة + tm-30 kv 'achC' (بيتزامن، وما بيتعبّى زي localStorage الآيباد)، وترتيب الجلب: اللي لعبوا أول، والدكة اللي ما لعبت ما بتنجاب
rep("function achCache(){try{return JSON.parse(localStorage.getItem('tmTitles2')||'{}')||{}}catch(e){return{}}}", "let ACHM=null,ACHT=0;function achCache(){if(!ACHM){try{ACHM=JSON.parse(localStorage.getItem('tmTitles2')||'{}')||{}}catch(e){ACHM={}}kv('kv','achC').then(v=>{if(v&&typeof v==='object'){let n=0;for(const k in v)if(!ACHM[k]||(v[k].at||0)>(ACHM[k].at||0)){ACHM[k]=v[k];n++}if(n&&window.__TMACHREPAINT)try{window.__TMACHREPAINT()}catch(e){}}}).catch(()=>{})}return ACHM}\nfunction achSave(C){ACHM=C;clearTimeout(ACHT);ACHT=setTimeout(()=>{kv('kv','achC',ACHM).catch(()=>{})},1200)}")
rep("try{localStorage.setItem('tmTitles2',JSON.stringify(C))}catch(e){try{const ks=", "achSave(C);if(0)try{localStorage.setItem('tmTitles2',JSON.stringify(C))}catch(e){try{const ks=")
rep("""function achAll(d) { const T = [], add = (id, kind) => { id = String(id == null ? '' : id); if (/^\\d+$/.test(id)) T.push({ id, kind, k: (kind === 'coach' ? 'c' : 'p') + id }); };
  (d.matches || []).forEach(m => { const L = m.lineups; if (L) ['home', 'away'].forEach(k => { if (L[k]) (L[k].starters || []).concat(L[k].subs || []).forEach(p => p && add(p.id, 'player')); }); (m.goals || []).forEach(g => { g.p && add(g.p.id, 'player'); g.a && add(g.a.id, 'player'); }); });
  (d.stats || []).forEach(st => (st.rows || []).forEach(r => r.forEach(c => { const m = String(c.h || '').match(/\\/(spieler|trainer)\\/(\\d+)/); if (m) add(m[2], m[1] === 'trainer' ? 'coach' : 'player'); })));
  return T; }""", """function achAll(d) { const W = new Map(), add = (id, kind, w) => { id = String(id == null ? '' : id); if (!/^\\d+$/.test(id)) return; const k = (kind === 'coach' ? 'c' : 'p') + id; const o = W.get(k) || { id, kind, k, w: 0 }; o.w += w; W.set(k, o); };
  (d.matches || []).forEach(m => { const L = m.lineups; if (L) ['home', 'away'].forEach(k => { if (L[k]) (L[k].starters || []).forEach(p => p && add(p.id, 'player', 2)); }); (m.subs || []).forEach(x => { x && x.in && add(x.in.id, 'player', 1); }); (m.goals || []).forEach(g => { g.p && add(g.p.id, 'player', 3); g.a && add(g.a.id, 'player', 2); }); });
  (d.stats || []).forEach(st => (st.rows || []).forEach(r => r.forEach(c => { const m = String(c.h || '').match(/\\/(spieler|trainer)\\/(\\d+)/); if (m) add(m[2], m[1] === 'trainer' ? 'coach' : 'player', 1); })));
  return [...W.values()].sort((a, b) => b.w - a.w); }""")
rep("try { natFill(app); } catch (e) {} try { starFill(app); } catch (e) {} try { achPaint(app, d); } catch (e) {}", "try { natFill(app); } catch (e) {} try { starFill(app); } catch (e) {} try { achPaint(app, d); window.__TMACHREPAINT = () => { try { if (cur) achPaint($('#app'), cur.data); } catch (e) {} }; } catch (e) {}")
# ===== كبسة «المباريات» بتنزّلك على المباريات تحت القصة (طلب المستخدم) =====
rep("TABS.forEach(([k, n]) => t.append(h('button', { class: 'tab', role: 'tab', 'aria-selected': k === tab ? 'true' : 'false', onclick: () => { tab = k;","TABS.forEach(([k, n]) => t.append(h('button', { class: 'tab', role: 'tab', 'aria-selected': k === tab ? 'true' : 'false', onclick: () => { tab = k; window.__TMJM = k === 'matches' ? 1 : 0;")
rep("requestAnimationFrame(() => { if (Math.abs(sc.scrollTop - y) > 2) sc.scrollTop = y; });","requestAnimationFrame(() => { if (window.__TMJM) { window.__TMJM = 0; try { const rb = app.querySelector('.rbar') || app.querySelector('.rtitle'); if (rb) { let top = 0, e = $('#tabs'); while (e && e !== document.body) { const ps = getComputedStyle(e).position; if (ps === 'sticky' || ps === 'fixed') { top = e.getBoundingClientRect().bottom; break; } e = e.parentElement || (e.getRootNode && e.getRootNode().host) || null; } const dy = rb.getBoundingClientRect().top - Math.max(0, top) - 6; app.style.paddingBottom = ''; sc.scrollTop = sc.scrollTop + dy; } } catch (e) {} return; } if (Math.abs(sc.scrollTop - y) > 2) sc.scrollTop = y; });")
# ===== هداف كل نسخة: الأهداف مش السنة + أسماء عربية بلوحات الأرقام التاريخية (طلب المستخدم) =====
rep("for (let c = W - 1; c >= 0 && col < 0; c--) { const ok = R.map(o => o.nums[c]).filter(x => x != null); if (ok.length < Math.max(2, R.length * .8)) continue;","const yrC = c => { const ok = R.map(o => o.nums[c]).filter(x => x != null); return ok.length && ok.filter(x => x >= 1850 && x <= 2100).length >= ok.length * .8; };\nif (col < 0 && st.key === 'torschuetzenkoenige') { const hi = (st.headers || []).map((x, i) => [String(x || ''), i]).filter(([x]) => /^\\s*(goals?|tore|treffer|أهداف)\\s*$/i.test(x)).map(x => x[1]).pop(); if (hi != null && hi < W && !yrC(hi) && R.filter(o => o.nums[hi] != null).length >= R.length * .6) col = hi; }\nfor (let c = W - 1; c >= 0 && col < 0; c--) { if (yrC(c)) continue; const ok = R.map(o => o.nums[c]).filter(x => x != null); if (ok.length < Math.max(2, R.length * .8)) continue;")
rep("if (col < 0) for (let c = W - 1; c >= 0 && col < 0; c--) if (R.filter(o => o.nums[c] != null && o.nums[c] < 1900).length >= R.length * .8) col = c;","if (col < 0) for (let c = W - 1; c >= 0 && col < 0; c--) if (!yrC(c) && R.filter(o => o.nums[c] != null && o.nums[c] < 1850).length >= R.length * .8) col = c;")
rep("o.kind === 'team' ? h('b', null, o.name) : h('b', { 'data-full': o.name }, o.name), o.nat ? h('small', null, (flagFor({ name: o.nat }) || '') + ' ' + o.nat) : null)","(() => { const A1 = n => { let a = ''; try { a = arNameOf(n) || autoAr(n) || ''; } catch (e) {} return /[\\u0600-\\u06ff]/.test(a) ? a : n; }; return h('b', { title: o.name }, A1(o.name)); })(), o.nat ? h('small', null, (flagFor({ name: o.nat }) || '') + ' ' + ((() => { let a = ''; try { a = arNameOf(o.nat) || ''; } catch (e) {} return /[\\u0600-\\u06ff]/.test(a) ? a : o.nat; })())) : null)")
# ===== 👔 مدربين الأدوار الإقصائية عبر المواسم (koc.js) — طلب المستخدم 17/12 =====
_ko=open('mod/koc.js' if __import__('os').path.exists('mod/koc.js') else __import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'koc.js'),encoding='utf8').read()
_stv=open('mod/stv.js' if __import__('os').path.exists('mod/stv.js') else __import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'stv.js'),encoding='utf8').read()
rep("function viewStats(d) {\nconst hn = ",_stv+_ko+"\nfunction viewStats(d) {\nconst hn = ")
rep("if (!d.stats.length) return [HB, hn || h('div'","const KB = koBlock(d);\nif (!d.stats.length) return [HB, KB, hn || h('div'")
rep("return [HB, hn,\nh('div', { class: 'statchips' }, chips),","return [HB, KB, hn,\nh('div', { class: 'statchips' }, chips),")
_fv=open('mod/fin_venue.js' if __import__('os').path.exists('mod/fin_venue.js') else __import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'fin_venue.js'),encoding='utf8').read()
rep("function viewStats(d) {\nconst hn = ",_fv+"\nfunction viewStats(d) {\nconst hn = ")
_tc=open('mod/tcar.js' if __import__('os').path.exists('mod/tcar.js') else __import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'tcar.js'),encoding='utf8').read()
rep("function viewStats(d) {\nconst hn = ",_tc+"\nfunction viewStats(d) {\nconst hn = ")
rep("return [HB, KB, hn,\nh('div', { class: 'statchips' }, chips),","return [(() => { const a = fvSearch(); try { thWatch(a, d); } catch (e) {} return a; })(), HB, KB, tcBlock(d), hn,\nh('div', { class: 'statchips' }, chips),")
rep("if (!d.stats.length) return [HB, KB, hn || h('div'","if (!d.stats.length) return [HB, KB, tcBlock(d), hn || h('div'")
rep("h('span', { class: 'muted small' }, s.rows.length + ' صف'), s.url ?","h('span', { class: 'muted small' }, s.rows.length + ' صف'), fvReadBtn(d, s), s.url ?")
rep("s.en && !arOn ? h('div', { class: 'muted small', dir: 'ltr', style: 'text-align:right;margin:-4px 0 6px' }, s.en) : null, statTools(d, s),\nh('div', { class: 'tw' }","s.en && !arOn ? h('div', { class: 'muted small', dir: 'ltr', style: 'text-align:right;margin:-4px 0 6px' }, s.en) : null, statTools(d, s),\nfvTable(d, s) || h('div', { class: 'tw' }")
# ===== 👔 «أنجح المدربين»: ترانسفيرماركت بيرتّبهم حسب معدل النقاط (3.00 كان يطلع 300 لقب). صار: عمود الألقاب، والترتيب ألقاب ثم نقاط
rep("R.forEach(o => { o.v = col >= 0 ? o.nums[col] : null; }); return R;\n}","if (st.key === 'erfolgreicheTrainer') { const NC = []; for (let c = 0; c < W; c++) { if (R.filter(o => o.nums[c] != null).length >= R.length * .8) NC.push(c); } if (NC.length >= 4) { const tc = NC[NC.length - 3], pc2 = NC[NC.length - 2], mc = NC[NC.length - 5]; if (R.every(o => o.nums[tc] == null || o.nums[tc] <= 40)) { R.forEach(o => { o.v = o.nums[tc]; o.pts = o.nums[pc2]; o.mt = mc != null ? o.nums[mc] : null; }); const Z = R.filter(o => o.v > 0).sort((a, b) => b.v - a.v || (b.pts || 0) - (a.pts || 0)); return Z.length ? Z : R.filter(() => false); } } }\nR.forEach(o => { o.v = col >= 0 ? o.nums[col] : null; }); return R;\n}")
# ===== 🧠 تبويب «اختبار» الجديد من أسئلة القصص (sq.js)
_sq=open('mod/sq.js' if __import__('os').path.exists('mod/sq.js') else __import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'sq.js'),encoding='utf8').read()
rep("function viewQuiz(d) {\nif (!cur.derived.detailed)",_sq+"\nfunction viewQuizOld(d) {\nif (!cur.derived.detailed)")
# ===== 📖 مسار الحفظ (learn.js) + زر بتبويب البطولات =====
_ln=open('mod/learn.js' if __import__('os').path.exists('mod/learn.js') else __import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'learn.js'),encoding='utf8').read()
rep("async function fullBackup(say,opt){opt=opt||{};",_ln+"\nasync function fullBackup(say,opt){opt=opt||{};")
rep("'📖 مكتبة القصص'):null,","'📖 مكتبة القصص'):null,window.__TMLEARN?el('button',{onclick:()=>{HOST.style.display='none';window.__TMLEARN(()=>{HOST.style.display=''})}},'🧠 مسار الحفظ'):null,")
# ===== 🧭 المسيرات المحفوظة بثلاث جهات: لاعبين حاليين، معتزلين، مدربين
rep("rc(box,...(LL.length?LL.map(card):[","rc(box,...(LL.length?fcGroups(LL,card):[")
rep("async function favCarView(){","const fcGrp=e=>e.kind==='coach'?'c':(e.st||[]).some(x=>x&&x.end==='r')?'r':'a';function fcGroups(LL,card){return [['a','🟢 لاعبين لسا بيلعبوا'],['r','🏁 لاعبين معتزلين'],['c','👔 مدربين']].map(([g,t])=>{const X=LL.filter(e=>fcGrp(e)===g);return X.length?[H('h3',{class:'fgh',style:'margin:14px 4px 4px;font-size:18px'},t+' — '+X.length),X.map(card)]:null}).flat(2).filter(Boolean)}\nasync function favCarView(){")
# ===== 🗂 لوحة كل اللاعبين ومسيراتهم (car_board.js) بصفحة المسيرات المحفوظة
_cb=open('mod/car_board.js' if __import__('os').path.exists('mod/car_board.js') else __import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'car_board.js'),encoding='utf8').read()
rep("function navFor(tool){",_cb+"\nfunction navFor(tool){")
rep("navFor(m.tool||detect(html))(d);compactFr(d);","try{if(/^(car|ply)$/.test(m.tool||detect(html)))carNames(d)}catch(e){}navFor(m.tool||detect(html))(d);compactFr(d);try{const T=(m.tool||detect(html));if(T==='car')carBoard(d);if(T==='ply')plyRead(d)}catch(e){}")
rep("let ORD=null,PINFO=null;","let ORD=null,PINFO=null,PPOS=null;")
rep("try{PINFO=plyInfo(ph)}catch(e){}","try{PINFO=plyInfo(ph)}catch(e){}try{PPOS=plyPos(ph)}catch(e){}")
rep("function plyInfo(h){","function plyPos(h){const P={};const doc=new DOMParser().parseFromString(String(h).replace(/<script[\\s\\S]*?<\\/script>/gi,'').replace(/<style[\\s\\S]*?<\\/style>/gi,''),'text/html');const lo=t=>{t=String(t||'').trim();const c=t.toUpperCase().replace(/[^A-Z]/g,'');if(/^(GK|G|TW)$/.test(c))return 'gk';if(/^(CB|LB|RB|LWB|RWB|SW|DF|D|IV|LV|RV)$/.test(c))return 'df';if(/^(DM|CM|AM|LM|RM|CDM|CAM|MF|M|DMF|ZM|OM)$/.test(c))return 'mf';if(/^(LW|RW|CF|SS|ST|FW|F|LA|RA|MS|HS)$/.test(c))return 'fw';if(/حارس|goal ?keeper|keeper/i.test(t))return 'gk';if(/وسط|ارتكاز|صانع|midfield|playmaker/i.test(t))return 'mf';if(/دفاع|ظهير|مدافع|back|defen/i.test(t))return 'df';if(/جناح|مهاجم|هجوم|حربة|wing|forward|striker|attack/i.test(t))return 'fw';return ''};let cur='';doc.querySelectorAll('tbody tr').forEach(tr=>{if(tr.classList.contains('tm9-sub')){cur=lo(tr.textContent);return}const a=tr.querySelector('a[href*=\"/spieler/\"]');const m=a&&String(a.getAttribute('href')).match(/spieler\\/(\\d+)/);if(m&&cur&&!P[m[1]])P[m[1]]=cur});return P}\nfunction plyInfo(h){")
rep("if(PINFO)d.__plyInfo=PINFO;","if(PINFO)d.__plyInfo=PINFO;if(PPOS)d.__plyPos=PPOS;")
rep("if((m.tool||detect(html))==='ply'){try{COACH=await coachInfo(m)}","if(['ply','car'].includes(m.tool||detect(html))){try{COACH=await coachInfo(m)}")
# ===== 🎬 محاكاة حلقة تحدي 30 + التقرير + 👎 سطحي (sim30.js)
_sm=open('mod/sim30.js' if __import__('os').path.exists('mod/sim30.js') else __import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'sim30.js'),encoding='utf8').read()
rep("function deckName(id){",_sm+"\nfunction deckName(id){")
rep("if(META){w.append(pathCard());w.append(patCard())}","if(META){try{if(window.__TMLEARN)w.append(learnCard())}catch(e){}try{w.append(simCard())}catch(e){}w.append(pathCard());w.append(patCard())}")
rep("async function startBell(list,o){o=o||{};let qs=(await pool(list,o)).filter(q=>q.k==='b');","async function startBell(list,o){o=o||{};let qs=(await pool(list,o)).filter(q=>q.k==='b'&&!(ST.meh&&ST.meh[q.i]));")
rep(".tmr{height:10px;border-radius:99px;background:var(--acs);overflow:hidden}",".tmr{height:10px;border-radius:99px;background:var(--acs);overflow:hidden}.simtop{display:flex;align-items:center;gap:10px;margin:6px 0}.simtop .tmr{flex:1}.simsec{font-size:22px;min-width:34px;text-align:center}.simmeh{font-size:13px!important;opacity:.75}.simr{display:flex;justify-content:space-between;gap:8px;padding:7px 10px;border-radius:10px;margin:4px 0;background:#f4f6f8;font-size:16px}.simr.bad{background:#fdecea}.simr.good{background:#e8f6ee}.simq{padding:8px 2px;border-bottom:1px solid #e3e8ec;font-size:15px;line-height:1.7}.simq small{display:block;color:#1f7a45}.simhome{border:2px solid #2e9d5b}.cvwm{flex:none;overflow:auto;-webkit-overflow-scrolling:touch;margin:8px 0;border-radius:12px;border:1px solid #dfe7e2;background:#fff}.cvtm{border-collapse:collapse;min-width:100%;font-size:14px}.cvtm th,.cvtm td{padding:6px 5px;border-bottom:1px solid #eef2ef;text-align:center;white-space:nowrap}.cvtm thead th{position:sticky;top:0;background:#f4f8f5;font-size:12.5px;z-index:1}.cvtm .cvnm{text-align:right;position:sticky;right:0;background:#fff;z-index:1;font-size:14.5px;white-space:normal;min-width:120px;max-width:170px}.cvtm .cvnm small{display:block;color:#7a8893;font-weight:400;font-size:12px}.cvcm{cursor:pointer;border-radius:8px}.cvcm span{display:block;font-size:20px;line-height:1.1}.cvcm small{font-size:11.5px;color:#5b6b62}.cvcm.cv-g{background:#e8f6ee}.cvcm.cv-y{background:#fff7dc}.cvcm.cv-r{background:#fdecea}.cvxm{color:#c5cdd2}")
# ===== 🎧 القارئ العربي (read_core.js) + زر «اسمع» بالقصص والمسيرات
_rd=open('mod/read_core.js' if __import__('os').path.exists('mod/read_core.js') else __import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'read_core.js'),encoding='utf8').read()
rep("xLinkNames(det, d);\ndet.addEventListener('toggle'","xLinkNames(det, d);\ntry{xQuiz(det)}catch(e){}try{const RD=window.__TMREAD;if(RD){const sm=det.querySelector('summary');const parts=()=>{const L=[sm&&sm.querySelector('b'),det.querySelector('.edhk'),det.querySelector('.edkw'),det.querySelector('.edg'),det.querySelector('.edp')];const fx=[...det.children].find(x=>x.matches&&x.matches('ul.edf'));if(fx)L.push(fx);const ev=[...det.querySelectorAll('.edev')].find(x=>/غرائب/.test((x.querySelector('b')||{}).textContent||''));if(ev)L.push(ev);try{const QA=window.__TMQAPARTS&&window.__TMQAPARTS(det);if(QA&&QA.length)L.push(...QA)}catch(e){}return L};const nxt=(dir)=>{const doc=det.getRootNode();const fc=()=>{const cur=doc.querySelector('.lschip[aria-current=true]');const n=cur&&(dir<0?cur.previousElementSibling:cur.nextElementSibling);return n&&n.classList.contains('lschip')?n:null};if(!fc())return null;return ()=>{const n=fc();if(!n){RD.stop();return}const old=new Set(doc.querySelectorAll('.tmrd'));n.click();let k=0;const t=setInterval(()=>{const B=[...doc.querySelectorAll('details summary .tmrd')].find(x=>!old.has(x));if(B||++k>40){clearInterval(t);if(B)B.click();else RD.stop()}},150)}};if(sm)sm.append(RD.btn(parts,()=>({title:((sm.querySelector('b')||{}).textContent||'').replace(/^📖\\s*/,''),next:nxt(1),prev:nxt(-1)})))}}catch(e){}\ndet.addEventListener('toggle'")
rep("async function fullBackup(say,opt){opt=opt||{};",_rd+"\nasync function fullBackup(say,opt){opt=opt||{};")
rep("H('div',{class:'ft'},favB,tmLink,","H('div',{class:'ft'},favB,(()=>{try{return window.__TMREAD?window.__TMREAD.btn(()=>[nmEl,chainB.style.display==='none'?body:chainB],{title:'مسيرة '+(nmEl.textContent||name),mount:()=>dlg}):null}catch(e){return null}})(),tmLink,")
# ===== 🔤 تعريب تلقائي (TL) للأسماء والأندية اللي مش بالقاموس، بنافذة المسيرة
rep("const autoC = {};\nfunction autoAr(n) {","const autoC = {};\ntry{window.__TMAUTOAR=n=>autoAr(n);window.__TMARN=n=>{try{return arNameOf(n)}catch(e){return ''}}}catch(e){}\nfunction autoAr(n) {")
rep("function cvClub(n,ct){const a=(window.__CLUBAR&&window.__CLUBAR(n,ct))||ar(n);return a&&/[؀-ۿ]/.test(a)?a:''}","function arAuto(n){try{const f=window.__TMAUTOAR;const a=f?f(String(n||'').trim()):'';return a&&/[؀-ۿ]/.test(a)?a:''}catch(e){return ''}}\nfunction arX(n){const a=ar(n);return a&&/[؀-ۿ]/.test(a)?a:(arAuto(n)||a)}\nfunction cvClubAuto(n){const b=String(n||'').replace(/\\b(FC|CF|CSD|CD|CA|SC|AC|AFC|CS|SD|UD|SE|EC|FK|SK|NK|KV|IF|BK|CSyD|Club|Clube|Sport|SAD)\\b\\.?/g,' ').replace(/\\s+/g,' ').trim();const W={wanderers:'واندررز',rovers:'روفرز',united:'يونايتد',city:'سيتي',athletic:'أتلتيك',atletico:'أتلتيكو',sporting:'سبورتنغ',racing:'راسينغ',nacional:'ناسيونال',national:'ناشونال',deportivo:'ديبورتيفو',real:'ريال',olympique:'أولمبيك',olympic:'أولمبيك',inter:'إنتر',internacional:'إنترناسيونال',juventud:'خوفينتود',independiente:'إنديبندينتي',universidad:'جامعة',union:'أونيون',town:'تاون',county:'كاونتي',albion:'ألبيون',hotspur:'هوتسبير',villa:'فيلا',forest:'فورست',wednesday:'وينزداي',dynamo:'دينامو',dinamo:'دينامو',spartak:'سبارتاك',lokomotiv:'لوكوموتيف',sparta:'سبارتا',slavia:'سلافيا',rapid:'رابيد',young:'يونغ',boys:'بويز',old:'أولد',stars:'ستارز',star:'ستار',rangers:'رينجرز',celtic:'سيلتك',penarol:'بينارول',fc:''};const nz=w=>w.toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'');const ws=(b||n).split(' ');if(ws.some(w=>W[nz(w)]!=null)){const out=ws.map(w=>W[nz(w)]!=null?W[nz(w)]:arAuto(w)||w).filter(Boolean).join(' ');if(/[؀-ۿ]/.test(out)&&!/[A-Za-z]/.test(out))return out}return arAuto(b||n)}\nfunction cvClub(n,ct){const a=(window.__CLUBAR&&window.__CLUBAR(n,ct))||ar(n);return a&&/[؀-ۿ]/.test(a)?a:cvClubAuto(n)}")
rep("const name=T(o.name||''),nA=ar(name);const body=H('div',{class:'st'}","const name=T(o.name||''),nA=arX(name);const body=H('div',{class:'st'}")
# ===== ☁️ مزامنة المكتبة كاملة بين الأجهزة (ريبو خاص على GitHub) — الكود بـsync_core.js =====
_sy=open('mod/sync_core.js' if __import__('os').path.exists('mod/sync_core.js') else __import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'sync_core.js'),encoding='utf8').read()
rep("async function fullBackup(say,opt){opt=opt||{};",_sy+"\nasync function fullBackup(say,opt){opt=opt||{};")
rep("const FB_SKIPLS=/^(tmMyLibRun1|tmFinBatch1|tmMyLibTool1|tmMyLibGrp1)$/;","const FB_SKIPLS=/^(tmMyLibRun1|tmFinBatch1|tmMyLibTool1|tmMyLibGrp1|tmSyncTok|tmSyncSt)$/;")
rep("date:new Date().toISOString(),host:location.host,ls:{},part:opt.label||'all'","date:opt.date||new Date().toISOString(),host:location.host,ls:{},part:opt.label||'all'")
rep("W.replaceChildren(top,el('div',{class:'body'},el('div',{class:'card'},el('h3',null,'نسخة احتياطية كاملة')","W.replaceChildren(top,el('div',{class:'body'},syCard(el),el('div',{class:'card'},el('h3',null,'نسخة احتياطية كاملة')")
rep("el('button',{onclick:bakView},'💾 نسخة لكل اشي')","el('button',{onclick:bakView},'☁️ مزامنة'),el('button',{onclick:bakView},'💾 نسخة لكل اشي')")

# ===== 🔎 بطولات ما كانت تنجمع: رمزها كان فاضي فالسكربت بيدوّر عليها بالاسم ببحث ترانسفيرماركت، والاسم هناك مختلف ← نحط الرمز الصحيح =====
for _a,_b in [("'كأس العالم للأندية', '', '',","'كأس العالم للأندية', 'KLUB', 'fifa-klub-wm',"),("'كأس الإنتركونتيننتال FIFA (من 2024)', '', '',","'كأس الإنتركونتيننتال FIFA (من 2024)', 'FIC1', 'fifa-intercontinental-cup',"),("'كأس الإنتركونتيننتال القديمة (1960–2004)', '', '',","'كأس الإنتركونتيننتال القديمة (1960–2004)', 'WEPO', 'intercontinental-cup',"),("'كأس القارات', '', '',","'كأس القارات', 'CONC', 'confederations-cup',"),("'كأس أمم أفريقيا', '', '',","'كأس أمم أفريقيا', 'AFCN', 'african-cup-of-nations',"),("'بطولة أفريقيا للمحليين (CHAN)', '', '',","'بطولة أفريقيا للمحليين (CHAN)', 'CHAN', 'african-nations-championship',"),("'كوبا سود أمريكانا', '', '',","'كوبا سود أمريكانا', 'CS', 'copa-sudamericana',"),("'الكأس الذهبية', '', '',","'الكأس الذهبية', 'GOCU', 'gold-cup',"),("'دوري أبطال كونكاكاف', '', '',","'دوري أبطال كونكاكاف', 'CCL', 'concacaf-champions-league',"),("'فيناليسيما (أوروبا ضد أمريكا الجنوبية)', '', '',","'فيناليسيما (أوروبا ضد أمريكا الجنوبية)', 'AFT', 'conmebol-uefa-cup-of-champions',")]:
    assert s.count(_a)>=2,_a
    s=s.replace(_a,_b)

# ===== 🌙 بطولات العرب بالكتالوج: كأس الخليج (AGUC) وكأس العرب (ARCP) =====
import re as _re2
_o2="E('🌏 آسيا', 'كأس آسيا', 'AFAC', 'afc-asian-cup', ['AFC Asian Cup', 'Asian Cup']),"
_ms=list(_re2.finditer(r'\n([ ]*)'+_re2.escape(_o2),s));assert len(_ms)==3,len(_ms)
for _m in reversed(_ms):s=s[:_m.start()]+'\n'+_m.group(1)+"E('🌙 العرب', 'كأس الخليج العربي', 'AGUC', 'arabian-gulf-cup', ['Arabian Gulf Cup', 'Gulf Cup']),\n"+_m.group(1)+"E('🌙 العرب', 'كأس العرب', 'ARCP', 'fifa-arab-cup', ['FIFA Arab Cup', 'Arab Cup']),"+s[_m.start():]
rep("كأس آسيا|الكأس الذهبية|","كأس آسيا|كأس الخليج العربي|كأس العرب|الكأس الذهبية|",3)
rep("if(/^(ACCS|AFCL|ACLE)$/.test(id)","if(id==='AGUC'||/arabian-gulf-cup|golfpokal/.test(sl))return 'GULF';if(id==='ARCP'||/arab-cup|arabien-pokal/.test(sl))return 'ARAB';if(id==='CLI'||/copa-libertadores/.test(sl))return 'LIB';if(/^(UEFA|EL)$/.test(id)||/^(uefa-cup|europa-league)$/.test(sl))return 'EL';if(id==='EPP'||/pokalsieger|cup-winners/.test(sl))return 'CWC';if(id==='ARBC'||/arab-club-champions/.test(sl))return 'ACC';if(id==='ACL'||/^caf-champions-league/.test(sl))return 'CAFCL';if(/^(ACCS|AFCL|ACLE)$/.test(id)")
o="  if(k==='AFCL'){"
rep(o,"  if(k==='GULF'||k==='ARAB'){const ds=(matches||[]).map(m=>+String(m&&m.date||'').slice(0,4)).filter(Boolean).sort((a,b)=>a-b);const L=+(String(meta&&meta.seasonLabel||'').match(/(\\d{4})/)||[])[1]||0;for(const c of [ds[0],L,ds[ds.length-1],(+(meta&&meta.season)||0)+1])if(c&&E[c])return pack(c);return null}\n"+o)

rep("if(k==='CL'){const L=","if(k==='CL'||k==='EL'||k==='CWC'){const L=",1)
# ===== 🏆 كأس الكؤوس الأوروبية (EPP) بالكتالوج =====
_o3="E('🇪🇺 أوروبا — أندية', 'الدوري الأوروبي — اسمه القديم: كأس الاتحاد الأوروبي UEFA Cup (حتى 2009)', 'UEFA', 'uefa-cup', ['UEFA-Cup', 'UEFA Cup']),"
_ms=list(_re2.finditer(r'\n([ ]*)'+_re2.escape(_o3),s));assert len(_ms)==3,len(_ms)
for _m in reversed(_ms):s=s[:_m.end()]+'\n'+_m.group(1)+"E('🇪🇺 أوروبا — أندية', 'كأس الكؤوس الأوروبية (1960–1999)', 'EPP', 'europapokal-der-pokalsieger', ['Cup Winners Cup', 'Europapokal der Pokalsieger']),"+s[_m.end():]
rep("ACL2: [2024, 9999] };","ACL2: [2024, 9999], EPP: [1960, 1998] };")

# ===== 🌙 البطولة العربية للأندية (ARBC) =====
_o4="E('🌙 العرب', 'كأس العرب', 'ARCP', 'fifa-arab-cup', ['FIFA Arab Cup', 'Arab Cup']),"
_ms=list(_re2.finditer(r'\n([ ]*)'+_re2.escape(_o4),s));assert len(_ms)==3,len(_ms)
for _m in reversed(_ms):s=s[:_m.end()]+'\n'+_m.group(1)+"E('🌙 العرب', 'البطولة العربية للأندية الأبطال (كأس الملك سلمان)', 'ARBC', 'arab-club-champions-cup', ['Arab Club Champions Cup', 'King Salman Cup']),"+s[_m.end():]
rep("كأس العرب|الكأس الذهبية|","كأس العرب|البطولة العربية للأندية|الكأس الذهبية|",3)
o="  if(k==='AFCL'){"
rep(o,"  if(k==='ACC'){const ds=(matches||[]).map(m=>+String(m&&m.date||'').slice(0,4)).filter(Boolean).sort((a,b)=>a-b);const sn=+(meta&&meta.season)||0;for(const c of [ds[ds.length-1],sn+1,sn+2])if(c&&E[c])return pack(c);return null}\n"+o)

# ===== 🌍 دوري أبطال أفريقيا (ACL) =====
o="  if(k==='AFCL'){"
rep(o,"  if(k==='CAFCL'){const lb=String(meta&&meta.seasonLabel||'');const ds=(matches||[]).map(m=>+String(m&&m.date||'').slice(0,4)).filter(Boolean).sort((a,b)=>a-b);const m4=lb.match(/(\\d{4})/),m2=lb.match(/^(\\d{2})\\/(\\d{2})$/);const c2=m2?(+m2[2]>50?1900:2000)+(+m2[2]):0;const sn=+(meta&&meta.season)||0;for(const c of [m4&&+m4[1],c2,ds[ds.length-1],sn+1])if(c&&E[c])return pack(c);return null}\n"+o)

# ===== 🏆 البطولات الخفيفة (كؤوس/سوبر/دوريات): ربط رمز ترانسفيرماركت بمفتاح القصص =====
LIGHT=[('FAC','FAC','^fa-cup$'),('CDR','CDR','^copa-del-rey$'),('CIT','CIT','^italy-cup$'),('DFB','DFB','^dfb-pokal$'),('CGB','CGB','^efl-cup$'),('FRC','FRC','^coupe-de-france$'),('GBCS','GBCS','^community-shield$'),('SUC','SUC','^supercopa$'),('SCI','SCI','^supercoppa-italiana$'),('DFL','DFL','^dfl-supercup$'),('GB1','GB1','^premier-league$'),('ES1','ES1','^laliga$'),('IT1','IT1','^serie-a$'),('L1','L1','^bundesliga$'),('FR1','FR1','^ligue-1$')]
_lc2="if(id==='AFT'||/cup-of-champions|finalissima|artemio-franchi/.test(sl))return 'FINA';if(id==='USC'||/^uefa-supercup$/.test(sl))return 'USC';if(/^(WEPO|FIC1)$/.test(id)||/^(intercontinental-cup|fifa-intercontinental-cup)$/.test(sl))return 'IC';"
_lc=''.join("if(id==='%s'||/%s/.test(sl))return '%s';"%(t,r,k) for k,t,r in LIGHT)
rep("if(id==='ACL'||/^caf-champions-league/.test(sl))return 'CAFCL';","if(id==='ACL'||/^caf-champions-league/.test(sl))return 'CAFCL';"+_lc+_lc2)
rep("if(k==='CL'||k==='EL'||k==='CWC'){const L=","if(k==='CL'||k==='EL'||k==='CWC'||"+'||'.join("k==='%s'"%k for k,t,r in LIGHT)+"){const L=")

# صورة لاعب لازم رقمها يطابق رقم اللاعب (بيبي البرازيلي أخذ صورة بيبي البرتغالي)
rep("const u=(e&&e.ph)||(x&&x.ph)||'';if(u)out[id]=u;","const u=PHOK((e&&e.ph)||'',id)||PHOK((x&&x.ph)||'',id);if(u)out[id]=u;")
rep("miss.forEach(o=>{if(P[o.name])out[String(o.id)]=P[o.name]})","miss.forEach(o=>{const u=PHOK(P[o.name]||'',o.id,String(o.name).trim().split(/\\s+/).length<2);if(u)out[String(o.id)]=u})")
rep("if(!o.ph&&L.ph&&!R.querySelector('img.ph'))","if(!o.ph&&(L.ph=PHOK(L.ph,o.id))&&!R.querySelector('img.ph'))")
rep("if(!o.ph&&e.ph){const im=H('img',{class:'ph',src:e.ph,alt:''})","if(!o.ph&&PHOK(e.ph,o.id)){const im=H('img',{class:'ph',src:e.ph,alt:''})")
rep("function imgPut(name,src,type){","function PHOK(u,id,strict){u=String(u||'');id=String(id||'').replace(/^p/,'');const m=u.match(/(?:\\/portrait\\/[a-z]+\\/|^)(\\d+)-\\d/);if(/^\\d+$/.test(id)){if(m&&m[1]!==id)return '';if(strict&&!m)return ''}return u}\ntry{window.__TMPHOK=PHOK}catch(e){}\nfunction imgPut(name,src,type){")

# كل أدوات الترجمة بتسأل قاموس الأسماء الصح أول
rep("arPlayer=n=>{if(!arOn||!n)return n;let r=","arPlayer=n=>{if(!arOn||!n)return n;{const fx=window.__TMARFX&&window.__TMARFX(n);if(fx)return fx}let r=",3)

rep("m.psoV === 2 ? (m.psoTry || 0) : 0) >= 2","m.psoV === 3 ? (m.psoTry || 0) : 0) >= 2")
rep("m.psoV === 2 ? (m.psoTry || 0) : 0) + 1","m.psoV === 3 ? (m.psoTry || 0) : 0) + 1")
rep("m.psoV = 2","m.psoV = 3")
rep("تفاصيل الركلات لم تُقرأ من الصفحة. أعد الجمع بالبوكمارك الأحدث.","تفاصيل الركلات لسا مش مجموعة: من لوحة الجمع اكبس «🥅 ركلات الترجيح الناقصة» وبيجيبها لكل المباريات.")

# الألقاب: صفحة لاعب بدون ألقاب (ترانسفيرماركت بيحوّلها للبروفايل) = ما في ألقاب مش فشل، والفشل بيجرّب مرة ثانية + زر
rep("const okPage=!!d.querySelector('h1')&&/erfolge|titles|achievements/i.test((d.querySelector('title')||{}).textContent||'');","const okPage=!!d.querySelector('h1')&&(/erfolge|titles|achievements/i.test((d.querySelector('title')||{}).textContent||'')||!!d.querySelector('.data-header,header.data-header,.data-header__headline-wrapper'));")
rep("H('div',{class:'achm'},/HUMAN/.test(m)?'⛔ الموقع طالب تأكيد إنك إنسان — أكّد وارجع افتحه.':'ما قدرت أجيب الألقاب هالمرة.'))})};","H('div',{class:'achm'},/HUMAN/.test(m)?'⛔ الموقع طالب تأكيد إنك إنسان — أكّد وارجع افتحه.':'ما قدرت أجيب الألقاب هالمرة. ',/HUMAN/.test(m)?null:H('button',{class:'achr',onclick:()=>{achB.querySelector('.achm').textContent='⏳ بجرّب كمان مرة…';achGo(id)}},'🔄 جرّب كمان مرة')));if(!/HUMAN/.test(m)&&!achGo.rt){achGo.rt=1;setTimeout(()=>{if(document.contains(achB))achGo(id)},2500)}})};")

# 🥅 الترجيح: البطولات المهمة والأحدث أول، والتوقف بس إذا فشلت 5 مباريات حديثة من بطولات مهمة
rep("const n = ms.filter(psoNeed).length; if (n) todo.push([keys[i], n]); }","const n = ms.filter(psoNeed).length; if (n) { const mt = (rec && rec.data && rec.data.meta) || {}; const cid = String(mt.id || ''); const big = /^(CL|EL|UEFA|ECL|UCOL|FIWC|WM|EM|EURO|CLI|LIB|CAM|COPA|FAC|CDR|DFB|CIT|FRC|CGB|USC|EPP|CWC|KLUB|FINA|AFT)$/i.test(cid) || /champions league|europa|world cup|weltmeister|euro|copa|fa cup|copa del rey|dfb|coppa italia|coupe de france|libertadores/i.test(String(mt.name || mt.title || '')); const yy = +((String(mt.seasonLabel || mt.season || '').match(/\\d{2,4}/) || [0])[0]) || 0; todo.push([keys[i], n, big ? 0 : 1, yy < 100 ? (yy > 30 ? 1900 + yy : 2000 + yy) : yy, big]); } }\ntodo.sort((a, b) => a[2] - b[2] || b[3] - a[3]);")
rep("for (const [key] of todo)","for (const [key, , , , big] of todo)")
rep("recentFail++; if (!dbgSaved)","if (big) recentFail++; if (!dbgSaved)")
rep("if (recentFail >= 3 && !done) { say('🛑 وقفت بعد 3 مباريات حديثة","if (recentFail >= 5 && !done) { say('🛑 وقفت بعد 5 مباريات حديثة من بطولات مهمة")

# دقة ربط الأسماء: ما نقبل شخص اسمه أطول/مختلف (ماريو غوميز ≠ روبرتو كارلوس ماريو غوميز)
rep("const L=[...doc.querySelectorAll('a[href*=\"/profil/spieler/\"]')];const want=nrm(name);const a=L.find(x=>nrm(x.getAttribute('title')||x.textContent)===want)||L[0];","const L=[...doc.querySelectorAll('a[href*=\"/profil/spieler/\"]')];const want=nrm(name);const a=L.find(x=>nrm(x.getAttribute('title')||x.textContent)===want)||(L.length===1&&nrm(L[0].getAttribute('title')||L[0].textContent).split(' ').pop()===want.split(' ').pop()?L[0]:null);")
rep("const a=L.find(x=>nrm(x.getAttribute('title')||x.textContent)===want)||L[0];","const a=L.find(x=>nrm(x.getAttribute('title')||x.textContent)===want)||(L.length===1&&nrm(L[0].getAttribute('title')||L[0].textContent).split(' ').pop()===want.split(' ').pop()?L[0]:null);")
rep("if(!L.length)L=rows.filter(tr=>nmOf(tr).includes(want)||want.includes(nmOf(tr)));","if(!L.length){L=rows.filter(tr=>nmOf(tr).includes(want)||want.includes(nmOf(tr)));const tw0=nrm(team).replace(/\\b(fc|cf|ca|cr|ac|sc|cd|club|de|sporting)\\b/g,'').trim();if(L.length>1||!tw0){const m=tw0?L.filter(tr=>nrm(tr.textContent).includes(tw0)):[];L=m.length?m:L.filter(tr=>nmOf(tr).split(' ').length===want.split(' ').length)}}")
rep("for(const t of ts){const p=info[t];if(p&&isP(p)&&tNorm(p.title).includes(last))return p}","const nk=x=>tNorm(String(x||'').replace(/\\s*\\([^)]*\\)\\s*$/,'')).split(' ').sort().join(' ');for(const t of ts){const p=info[t];if(p&&isP(p)&&tNorm(p.title).includes(last)&&nk(p.title)===nk(name))return p}")
rep("rows.push({name,club,v})","const im=tr.querySelector('img[data-src*=\"portrait\"],img[src*=\"portrait\"]');const ph=im?(im.getAttribute('data-src')||im.getAttribute('src')):'';const pid=(String(pa.getAttribute('href')).match(/spieler\\/(\\d+)/)||[])[1]||'';rows.push({name,club,v,ph,pid})")
rep("pl.push(p?{...p,_rc:r.club,_rcAr:r.club}:{title:r.name,club:r.club,_rc:r.club,_rcAr:r.club,_tm:1})","let ar='';try{ar=(window.__TMARFX&&window.__TMARFX(r.name))||(window.__TMARN&&window.__TMARN(r.name))||''}catch(e){}const ph=r.ph?{source:String(r.ph).replace('/portrait/small/','/portrait/header/')}:null;pl.push(p?{...p,thumbnail:p.thumbnail||ph,_rc:r.club,_rcAr:r.club,_pid:r.pid}:{title:r.name,arLabel:ar,thumbnail:ph,club:r.club,_rc:r.club,_rcAr:r.club,_tm:1,_pid:r.pid})")

# بالخلاف: ترانسفيرماركت بيغلب وبس هو بينكتب (طلب المستخدم 18/12)
rep("src=same?'المصدر: Transfermarkt وويكيبيديا':'المصدر: Transfermarkt (ويكيبيديا كاتبة '+nm(w.players[0])+(w.goals?' '+gW(w.goals):'')+')'","src=same?'المصدر: Transfermarkt وويكيبيديا':'المصدر: Transfermarkt'")
rep("src=same?'المصدر: Transfermarkt وويكيبيديا':'المصدر: Transfermarkt (ويكيبيديا كاتبة '+nm(w)+(w._n?' '+aWd(w._n):'')+')'","src=same?'المصدر: Transfermarkt وويكيبيديا':'المصدر: Transfermarkt'")

# المواسم الغريبة بجوائز البطولات: بطل من برّا الكبار أو هداف من فريق صغير ← لون ذهبي + شارة (طلب المستخدم 18/12)
rep("function card(a,y,res,wait){const c=$('div'","""function card(a,y,res,wait){const c0=card0(a,y,res,wait);try{oddMark(a,y,res,c0)}catch(e){}return c0}
const ODDBIG={pl:/manchester united|manchester city|chelsea|arsenal|liverpool/,ll:/real madrid|barcelona/,bl:/bayern|dortmund/,sa:/juventus|milan|inter/,l1:/paris|lyon|marseille/,ere:/ajax|psv/,sl:/galatasaray|fenerbahce|besiktas/,cl:/real madrid|barcelona|bayern|milan|liverpool|manchester|juventus|inter|chelsea/};ODDBIG.fac=ODDBIG.efl=ODDBIG.pl;ODDBIG.cdr=ODDBIG.ll;ODDBIG.dfb=ODDBIG.bl;ODDBIG.cit=ODDBIG.sa;
function oddKey(x){const st=/^(fc|cf|sv|vfb|vfl|ac|as|ss|afc|club|real|sporting|united|city|munich|borussia|bayer|olympique|atletico|de|the|04|05|1|calcio)$/;return tNorm(x).split(' ').filter(w=>w.length>=3&&!st.test(w))}
function oddSame(a,b){const A=oddKey(a),B=new Set(oddKey(b));return A.some(w=>B.has(w))}
function oddMark(a,y,res,c){if(!res||res.err||!res.list||!res.list.length||a.grp==='ind')return;const big=ODDBIG[a.id];const why=[];const ch=res.list[0]&&res.list[0].title||'';const isBig=t=>big&&big.test(tNorm(t));if(big&&ch&&!isBig(ch))why.push('🏆 البطل من برّا الكبار');const sp=res.scorer&&res.scorer.players&&res.scorer.players[0];const sc=sp&&(sp._rc||sp.club)||'';if(big&&sc&&!isBig(sc)&&!res.list.slice(0,3).some(p=>oddSame(p.title,sc)))why.push('👟 الهداف من فريق صغير');if(!why.length)return;c.style.background='linear-gradient(180deg,#fff6d6,#fff 60%)';c.style.border='2px solid #e0b200';c.style.boxShadow='0 0 0 3px rgba(224,178,0,.15)';const b=$('div',{style:'display:inline-block;margin:0 0 8px;padding:4px 10px;border-radius:999px;background:#ffe9a3;color:#6b4800;font-weight:800;font-size:13px'},'✨ موسم غريب: '+why.join(' · '));const t=c.querySelector('b');if(t&&t.nextSibling)c.insertBefore(b,t.nextSibling.nextSibling||null);else c.prepend(b)}
function card0(a,y,res,wait){const c=$('div'""")

# أرشيف الجوائز والبطولات جوّا «مباريات البطولات» (طلب المستخدم 19/12)
rep("'📈 هدافين وصنّاع الموسم'):null,","'📈 هدافين وصنّاع الموسم'):null,(ext.tools&&ext.tools.aw)?el('button',{onclick:()=>runTool('aw')},'🎖 أرشيف الجوائز والبطولات'):null,")

# جوائز ناقصة من ويكيبيديا (أفضل لاعب/شاب/حارس) لكأس العالم واليورو وكوبا وآسيا + أسماء المنتخبات قصيرة + ألمانيا الغربية (طلب المستخدم 19/12)
rep("async function tmExtras(id,y,res){const o={};if(!ONTM||!TMID[id])return o;",'const AWFIX={"wc": {"mvp": {"1930": "José Nasazzi", "1934": "Giuseppe Meazza", "1938": "Leônidas da Silva", "1950": "Zizinho", "1954": "Ferenc Puskás", "1958": "Didi (footballer, born 1928)", "1962": "Garrincha", "1966": "Bobby Charlton", "1970": "Pelé", "1974": "Johan Cruyff", "1978": "Mario Kempes", "1982": "Paolo Rossi", "1986": "Diego Maradona", "1990": "Salvatore Schillaci", "1994": "Romário", "1998": "Ronaldo (Brazilian footballer)", "2002": "Oliver Kahn", "2006": "Zinedine Zidane", "2010": "Diego Forlán", "2014": "Lionel Messi", "2018": "Luka Modrić", "2022": "Lionel Messi", "2026": "Rodri (footballer, born 1996)"}, "young": {"1958": "Pelé", "1962": "Flórián Albert", "1966": "Franz Beckenbauer", "1970": "Teófilo Cubillas", "1974": "Władysław Żmuda", "1978": "Antonio Cabrini", "1982": "Manuel Amoros", "1986": "Enzo Scifo", "1990": "Robert Prosinečki", "1994": "Marc Overmars", "1998": "Michael Owen", "2002": "Landon Donovan", "2006": "Lukas Podolski", "2010": "Thomas Müller", "2014": "Paul Pogba", "2018": "Kylian Mbappé", "2022": "Enzo Fernández", "2026": "Pau Cubarsí"}, "gk": {"1994": "Michel Preud\'homme", "1998": "Fabien Barthez", "2002": "Oliver Kahn", "2006": "Gianluigi Buffon", "2010": "Iker Casillas", "2014": "Manuel Neuer", "2018": "Thibaut Courtois", "2022": "Emiliano Martínez", "2026": "Unai Simón"}}, "euro": {"mvp": {"1984": "Michel Platini", "1988": "Marco van Basten", "1996": "Matthias Sammer", "2000": "Zinedine Zidane", "2004": "Theodoros Zagorakis", "2008": "Xavi", "2012": "Andrés Iniesta", "2016": "Antoine Griezmann", "2020": "Gianluigi Donnarumma", "2024": "Rodri (footballer, born 1996)"}, "young": {"2016": "Renato Sanches", "2020": "Pedri", "2024": "Lamine Yamal"}}, "copa": {"mvp": {"2011": "Luis Suárez", "2015": "Lionel Messi", "2016": "Alexis Sánchez", "2019": "Dani Alves", "2024": "James Rodríguez"}}, "asia": {"mvp": {"1996": "Khodadad Azizi", "2000": "Hiroshi Nanami", "2004": "Shunsuke Nakamura", "2007": "Younis Mahmoud", "2011": "Keisuke Honda", "2015": "Massimo Luongo", "2019": "Almoez Ali", "2023": "Akram Afif"}}};async function awFix(id,y,res){const o={},F=AWFIX[id];if(!F)return o;const need=[];for(const k in F){const t=F[k][y];if(t&&!(res&&res[k]))need.push([k,t])}if(!need.length)return o;let info={};try{info=await resolve(need.map(x=>x[1]))}catch(e){}for(const[k,t]of need){const p=info[t];o[k]=p?{...p,_src:\'جوائز الفيفا/اليويفا الرسمية\'}:{title:t.replace(/\\s*\\([^)]*\\)\\s*$/,\'\'),arLabel:(window.__TMARFX&&window.__TMARFX(t.replace(/\\s*\\([^)]*\\)\\s*$/,\'\')))||\'\'}}return o}\n'+"async function tmExtras(id,y,res){const o={};try{Object.assign(o,await awFix(id,y,res))}catch(e){}if(!ONTM||!TMID[id])return o;")
rep("const arName=p=>{const t=p&&p.langlinks&&p.langlinks[0]&&p.langlinks[0].title;return t?t.replace(/\s*\([^)]*\)\s*$/,''):(p&&p.arLabel)||''};","const arName=p=>{const t=p&&p.langlinks&&p.langlinks[0]&&p.langlinks[0].title;return t?t.replace(/\s*\([^)]*\)\s*$/,'').replace(/^منتخب\s+(.+?)\s+(?:الوطني\s+)?(?:الأول\s+)?لكرة القدم(?:\s+للرجال)?$/,'$1'):(p&&p.arLabel)||''};")
rep("function card(a,y,res,wait){const c0=card0(a,y,res,wait);","function card(a,y,res,wait){const c0=card0(a,y,res,wait);try{if(y>=1950&&y<=1990)c0.querySelectorAll('a').forEach(x=>{if(x.textContent.trim()==='ألمانيا')x.textContent='ألمانيا الغربية'})}catch(e){}")

# زر «🎖 الجوائز» بشريط تبويبات البطولة (بيفتح أرشيف الجوائز على نفس البطولة والسنة) — طلب المستخدم 19/12
rep("location.hash = k; } catch (e) {} } render(); } }, n)));","location.hash = k; } catch (e) {} } render(); } }, n)));try{if(window.__TMTOOLS&&window.__TMTOOLS.aw)t.append(h('button',{class:'tab',role:'tab',onclick:()=>{try{window.__XAWGO()}catch(e){}}},'🎖 الجوائز'))}catch(e){}try{if(window.__TMFREE)t.append(h('button',{class:'tab',role:'tab',onclick:()=>{try{window.__TMFREE()}catch(e){}}},'🎯 تدريب حر'))}catch(e){}")
rep("hb.onclick=()=>toggleSec(sc.id);root.append(hb,box)});","hb.onclick=()=>toggleSec(sc.id);root.append(hb,box)});try{const G0=window.__TMAWGO;window.__TMAWGO=null;const a0=G0&&AW.find(x=>x.id===G0.id);if(a0){if(G0.y)OV[a0.id]=G0.y;setTimeout(()=>{try{if(!SEC[a0.sec].open)toggleSec(a0.sec);setTimeout(()=>{try{if(G0.y){OV[a0.id]=G0.y;loadCard(a0)}const n=NODE[a0.id];if(n)n.scrollIntoView({block:'start'})}catch(e){}},400)}catch(e){}},50)}}catch(e){}")

# الجوائز (طلب المستخدم 20/12): تبويب الجوائز بيفتح الأرشيف المحفوظ بمكتبتي، وزر «🆕 جمّع الجديد بس» (الناقص + آخر نسخة لكل جائزة) وبيحفظ لحاله
rep("  home();\n}\nreturn{put,list,get,del,open,importFiles,seasonLabel};","  if(window.__TMLIBGO){const g=window.__TMLIBGO;window.__TMLIBGO=null;(async()=>{try{const L=(await list()).filter(m=>m.tool===g).sort((a,b)=>(b.at||0)-(a.at||0));if(L.length){view(L[0],L);return}}catch(e){}home()})()}else home();\n}\nreturn{put,list,get,del,open,importFiles,seasonLabel};")
rep("el('button',{onclick:home},'↩ المكتبة'),ttl,dl,","el('button',{onclick:home},'↩ المكتبة'),ttl,m.tool==='aw'?el('button',{class:'p',onclick:()=>{window.__TMAWNEW=1;runTool('aw')},title:'بيجمع المواسم الناقصة وآخر نسخة من كل جائزة بس، وبيحفظ نسخة جديدة هون'},'🆕 جمّع الجديد بس'):null,dl,")
rep("else list.forEach(a=>yearsOf(a).forEach(y=>{if(!flat[a.id+'|'+y])jobs.push([a,y])}));","else list.forEach(a=>{const ys=yearsOf(a),last=ys.length?Math.max(...ys):0;ys.forEach(y=>{if(!flat[a.id+'|'+y]||(mode==='new'&&y===last))jobs.push([a,y])})});")
rep("scope,embL,startB,refB,stopB,saveB,viewB,clrB,bar,st);","scope,embL,startB,B('🆕 جمّع الجديد بس',()=>start('new'),'#e3f5e6'),refB,stopB,saveB,viewB,clrB,bar,st);if(window.__TMAWNEW){window.__TMAWNEW=0;setTimeout(()=>{try{start('new');const w=setInterval(()=>{if(!COL.run){clearInterval(w);try{saveB.click()}catch(e){}}},1500)}catch(e){}},200)}")
rep("try{const G0=window.__TMAWGO;","try{if(window.__TMAWNEW)setTimeout(()=>{try{openCol()}catch(e){}},100)}catch(e){}try{const G0=window.__TMAWGO;")

# دقة «لعب معهم» و«دربهم» (طلب المستخدم 20/12): بس اللي لعب فعلًا (أساسي أو نزل بديل)، بس لاعبين إلهم رقم ترانسفيرماركت (مش دمج بالاسم)، والمدرب لازم يطلع بمباراتين على الأقل لنفس الفريق بنفس السنة (أو بالنهائي)
rep("(L.starters||[]).concat(L.subs||[]).forEach(p=>{const id=put(o,p,C);if(!id)return;ids.push(id);ros.get(t.name).set(id,p.name);if(co)cput(co,t.name,yy,id,p.name)});side(t.name,yy,C,ids,m.date)","const INS=new Set((m.subs||[]).map(x=>x&&x.in&&x.in.id!=null?String(x.in.id):'').filter(Boolean));const PLD=new Set((L.starters||[]).concat((L.subs||[]).filter(p=>p&&p.id!=null&&INS.has(String(p.id)))));if(co)cmark(co,t.name,yy,m.id||m.date||Math.random());(L.starters||[]).concat(L.subs||[]).forEach(p=>{const id=put(o,p,C);if(!id)return;ros.get(t.name).set(id,p.name);if(!PLD.has(p)||!/^p\\d+$/.test(id))return;ids.push(id);if(co)cput(co,t.name,yy,id,p.name)});side(t.name,yy,C,ids,m.date)")
rep("(S.players||[]).forEach(p=>{const id=put(g,p,C);if(!id)return;P.set(id,p.name);if(S.coach)cput(S.coach,S.name,gy,id,p.name)});side(S.name,gy,C+' (النهائي)',[...P.keys()],F.date||'');","if(S.coach){cmark(S.coach,S.name,gy,'F1');cmark(S.coach,S.name,gy,'F2')}const PL2=[];(S.players||[]).forEach(p=>{const id=put(g,p,C);if(!id)return;P.set(id,p.name);if(!(p.role==='S'||p.on||!p.role)||!/^p\\d+$/.test(id))return;PL2.push(id);if(S.coach)cput(S.coach,S.name,gy,id,p.name)});side(S.name,gy,C+' (النهائي)',PL2,F.date||'');")
rep("if(prog)prog('⏳ بربط الزملاء من تشكيلات البطولات…');","const CMC=new Map(),cmark=(coach,team,y,mk)=>{coach=T(coach);if(!coach)return;const k=(nrm(coach)||coach)+'|'+ckey(team)+'|'+(+y||0);let st=CMC.get(k);if(!st){st=new Set();CMC.set(k,st)}st.add(String(mk))};if(prog)prog('⏳ بربط الزملاء من تشكيلات البطولات…');")
rep("SQX={G,PX,COX,ACH,NAT,LAST,LASTM,MS,PMS,","try{COX.forEach((c,ck)=>{c.T.forEach((t,tk)=>{const okY=y=>(CMC.get(ck+'|'+tk+'|'+y)||{size:0}).size>=2;t.P.forEach((q,id)=>{const ys=[...q.ys].filter(okY);if(!ys.length)t.P.delete(id);else q.ys=new Set(ys)});t.ys=new Set([...t.ys].filter(okY));if(!t.P.size)c.T.delete(tk)});if(!c.T.size)COX.delete(ck)})}catch(e){}SQX={G,PX,COX,ACH,NAT,LAST,LASTM,MS,PMS,")

# قوائم جنسية ببطولة وأجانب نادي (20/12)
rep('n++})});\n  return n}\n\n// ----- 🧭 درّب على موسم ودور',"n++})});\n  /* 4) جنسية ببطولة + أجانب نادي (طلب المستخدم 20/12): قائمتين لكل وحدة — الموسم الحالي لحاله، وعلى مر التاريخ مرتّبة الحاليين أول وبعدين الأقدم فالأقدم. بس اللي لعبوا فعلًا */\n  try{const NS=nowSeason();const natA=x=>{try{return (typeof window.__TMNATTX==='function'&&window.__TMNATTX(x))||x}catch(e){return x}};const nat1=id=>String(X.NAT.get(id)||'').split(/\\s*\\/\\s*/)[0].trim();const nmOf=id=>{const q=X.PX.get(id);return q?q.name:''};\n    const emit=(dk,dn,qCur,qAll,M)=>{const ids=[...M.keys()].filter(id=>nmOf(id));ids.sort((a,b)=>M.get(b)-M.get(a));const cur=ids.filter(id=>M.get(id)>=NS);if(cur.length>=6){B.add(dk,dn,'comp',{k:'l',c:'حاليين',v:2,q:qCur,L:cur.map(id=>nm(nmOf(id))),I:cur.map(id=>id.replace(/^p/,'')),x:'الموسم الحالي بس'});n++}if(ids.length>=10){B.add(dk,dn,'comp',{k:'l',c:'على مر التاريخ',v:3,q:qAll,L:ids.map(id=>nm(nmOf(id))),I:ids.map(id=>id.replace(/^p/,'')),x:'مرتّبين: الحاليين أول ('+cur.length+')، وبعدين الأقدم فالأقدم'});n++}};\n    const BYC=new Map();X.MS.forEach(s=>{if(!s.comp||isNT(s.team))return;let c=BYC.get(s.comp);if(!c){c={n:0,N:new Map()};BYC.set(s.comp,c)}c.n++;s.ids.forEach(id=>{const na=nat1(id);if(!na)return;let m=c.N.get(na);if(!m){m=new Map();c.N.set(na,m)}m.set(id,Math.max(m.get(id)||0,s.y||0))})});\n    BYC.forEach((c,comp)=>{if(c.n<150)return;c.N.forEach((M,na)=>{if(M.size<10)return;const NA=natA(na);emit('NATL:'+ckey(comp),'🌍 جنسيات '+comp+' (مزاد)','اذكر لاعبين من '+NA+' لعبوا بـ'+comp+' بالموسم الحالي','اذكر لاعبين من '+NA+' لعبوا بـ'+comp+' على مر التاريخ',M)})});\n    const BYT=new Map();X.MS.forEach(s=>{if(isNT(s.team))return;const k=ckey(s.team);let t=BYT.get(k);if(!t){t={team:s.team,P:new Map()};BYT.set(k,t)}s.ids.forEach(id=>t.P.set(id,Math.max(t.P.get(id)||0,s.y||0)))});\n    BYT.forEach(t=>{if(t.P.size<40)return;const cnt=new Map();t.P.forEach((y,id)=>{const na=nat1(id);if(na)cnt.set(na,(cnt.get(na)||0)+1)});const home=[...cnt.entries()].sort((a,b)=>b[1]-a[1])[0];if(!home||home[1]<t.P.size*.25)return;const M=new Map();t.P.forEach((y,id)=>{const na=nat1(id);if(na&&na!==home[0])M.set(id,y)});if(M.size<10)return;emit('FORL:'+ckey(t.team),'✈️ أجانب الأندية (مزاد)','اذكر لاعبين أجانب لعبوا لـ'+nm(t.team)+' بالموسم الحالي','اذكر لاعبين أجانب لعبوا لـ'+nm(t.team)+' على مر التاريخ',M)})}catch(e){}\n  return n}\n\n// ----- 🧭 درّب على موسم ودور")
rep("const AUC_T={MATES:'🤝 لعب معهم',UNDER:'👔 دربهم',ACHL:'🏆 قوائم بطولات'};","const AUC_T={MATES:'🤝 لعب معهم',UNDER:'👔 دربهم',ACHL:'🏆 قوائم بطولات',NATL:'🌍 جنسية ببطولة',FORL:'✈️ أجانب نادي'};")
rep("const add=(dk,qs)=>(qs||[]).forEach(q=>{if(q&&q.k==='l'&&q.L&&q.L.length>=8&&q.L.length<=70)out.push({dk:aucType(dk),q:lnAr(q.q),raw:q.L.map(lnRaw),L:q.L.map(lnAr)})});","const add=(dk,qs)=>(qs||[]).forEach(q=>{const ty=aucType(dk),mx=(ty==='NATL'||ty==='FORL')?300:70;if(q&&q.k==='l'&&q.L&&q.L.length>=6&&q.L.length<=mx)out.push({dk:ty,q:lnAr(q.q),raw:q.L.map(lnRaw),L:q.L.map(lnAr),I:q.I||null,x:q.x||''})});")
rep("for(const k of ks.filter(k=>/^ACHL:/.test(k)).slice(0,30))add(k,await lnBank(k))","for(const k of ks.filter(k=>/^ACHL:/.test(k)).slice(0,30))add(k,await lnBank(k));for(const k of ks.filter(k=>/^(NATL|FORL):/.test(k)).slice(0,60))add(k,await lnBank(k))")

# أرقام اللاعبين (I) مع قوائم الزملاء والمدربين عشان الصور
rep("B.add(dk,dn,'car',{k:'l',c:'زملاء لاعب',v:2,q:'اذكر لاعبين زاملوا '+nm(p.name)+' في '+nm(c.team)+(yr(c)?' ('+yr(c)+')':''),L:L.map(r=>nm(r.name))});","B.add(dk,dn,'car',{k:'l',c:'زملاء لاعب',v:2,q:'اذكر لاعبين زاملوا '+nm(p.name)+' في '+nm(c.team)+(yr(c)?' ('+yr(c)+')':''),L:L.map(r=>nm(r.name)),I:L.map(r=>String(r.id).replace(/^p/,''))});")
rep('L:[...t.P.values()].map(q=>nm(q.name))});n++})});',"L:[...t.P.values()].map(q=>nm(q.name)),I:[...t.P.keys()].map(id=>String(id).replace(/^p/,''))});n++})});")

# 🟥 الطرد بالنهائيات (طلب المستخدم 20/12: «كوفا انطرد، حط اللي بينطرد بالمباريات»): أداة النهائيات بتقرأ صندوق الكروت (أحمر مباشر وإنذار ثاني)، والعارض بيعرض الطرد دايمًا حتى لو الكروت مسكّرة
rep("  o.missed=[];{const MRE=/missed penalt","  o.reds=[];[...doc.querySelectorAll('#sb-karten li,.sb-karten li')].filter(l=>!l.querySelector('li')).forEach(li=>{const tk=[...li.querySelectorAll('[class]')].map(e=>e.getAttribute('class')).join(' ')+' '+[...li.querySelectorAll('[title]')].map(e=>e.getAttribute('title')).join(' ')+' '+TX(li);const ty=/gelbrot|gelb-rot|yellow[\\s-]*red|second yellow/i.test(tk)?'2Y':/sb-rot\\b|(^|\\s)rot(\\s|$)|red card|rote karte/i.test(tk)?'R':'';if(!ty)return;const a=[...li.querySelectorAll('a[href*=\"/spieler/\"]')].find(x=>/spieler\\/\\d+/.test(x.getAttribute('href'))&&T(x.getAttribute('title')||x.textContent));if(!a)return;o.reds.push({min:evMinute(li),side:evSide(li),player:evPlayer(a,li),type:ty})});\n  o.missed=[];{const MRE=/missed penalt")
rep("  const missed=[];legs.forEach(({R},li)=>(R.missed||[]).forEach(k=>missed.push(Object.assign({},k,{side:flip(R)?fl(k.side):k.side,lg:li+1}))));\n  return{events,shoot,missed,","  const missed=[];legs.forEach(({R},li)=>(R.missed||[]).forEach(k=>missed.push(Object.assign({},k,{side:flip(R)?fl(k.side):k.side,lg:li+1}))));\n  const reds=[];legs.forEach(({R},li)=>(R.reds||[]).forEach(k=>reds.push(Object.assign({},k,{side:flip(R)?fl(k.side):k.side,lg:li+1}))));\n  return{events,shoot,missed,reds,")
rep("return{events:R.events||[],shoot:R.shoot||[],missed:R.missed||[],","return{events:R.events||[],shoot:R.shoot||[],missed:R.missed||[],reds:R.reds||[],")
rep("  if(F.missed&&F.missed.length){h+=`<details class=\"fnev2\"><summary>❌ ركلات جزاء ضايعة","  if(F.reds&&F.reds.length){h+=`<details class=\"fnev2\" open><summary>🟥 الطرد (${F.reds.length})</summary><div class=\"fnevl\">`+F.reds.map(k=>{const S=sideOf(k.side);return `<div class=\"fnevr${S.side==='W'?' w':''}\"><span class=\"fnmin\">${esc(k.min?k.min+\"'\":'')}</span>${crestOf(S)}<span class=\"fnwho\">${who(k.player)}</span><span class=\"fnres no\">${k.type==='2Y'?'🟨🟥 إنذار ثاني':'🟥 أحمر مباشر'}</span></div>`}).join('')+'</div></details>'}\n  if(F.missed&&F.missed.length){h+=`<details class=\"fnev2\"><summary>❌ ركلات جزاء ضايعة")
# سطر «Assist: …» ما بينكتب كوصف للهدف (صار يطلع مخربط جنب اسم المسجّل)
rep("const desc=(lines[1]||'').replace(/,?\\s*\\d+\\.\\s*(Goal|Tor|Gol)[^,]*$/i,'').trim();","const desc=/^\\s*(assist|vorlage)/i.test(lines[1]||'')?'':(lines[1]||'').replace(/,?\\s*\\d+\\.\\s*(Goal|Tor|Gol)[^,]*$/i,'').trim();")
# أسماء الأندية بالنهائيات: القاموس المحكي أول (تشيلسي مش «تشيلسيا»)
rep("CA=n=>n?safe(ARPK.club,n):''","CA=n=>n?((window.__CLUBAR&&safe(window.__CLUBAR,n))||safe(ARPK.club,n)):''")
# العارض: الطرد بيطلع دايمًا بتفاصيل المباراة
rep("if (flags.cards) { m.cards.forEach(c => evs.push({ k: 'c', ev: c }));","m.cards.forEach(c => { if (!flags.cards && (c.type === 'R' || c.type === '2Y')) evs.push({ k: 'c', ev: c }); }); if (flags.cards) { m.cards.forEach(c => evs.push({ k: 'c', ev: c }));")

# النهائيات المحفوظة: بنجيب الطرد مرة وحدة لكل نهائي (صفحة التقرير بس، بدون ما نعيد الجمع) — بيصير مع «اجمع»/تحديث المحفوظ
rep("let n=pk;if(!F.motmChecked)n|=1;","let n=pk;if(!F.motmChecked)n|=1;if(F.redV!==1)n|=16;")
rep("  if(nd&13){rep=await getDoc('/x/index/spielbericht/'+F.id);await pace()}","  if(nd&29){rep=await getDoc('/x/index/spielbericht/'+F.id);await pace()}")
rep("  if(nd&8){F.shootTry=","  if(nd&16){if(F.legs&&F.legs.length>1){const all=[];for(let li=0;li<F.legs.length;li++){const L=F.legs[li];let r2=null;if(String(L.id)===String(F.id))r2=R;else{try{r2=parseReport(await getDoc('/x/index/spielbericht/'+L.id))||{};await pace()}catch(e){if(/HUMAN|STOP/.test(String(e&&e.message)))throw e;r2={}}}const f2=!!(L.h&&F.homeId&&L.h!==F.homeId);(r2.reds||[]).forEach(k=>all.push(Object.assign({},k,{side:f2?(k.side==='h'?'a':k.side==='a'?'h':k.side):k.side,lg:li+1})))}F.reds=all}else F.reds=R.reds||[];F.redV=1}\n  if(nd&8){F.shootTry=")
rep("const reds=[];legs.forEach(({R},li)=>(R.reds||[]).forEach(k=>reds.push(Object.assign({},k,{side:flip(R)?fl(k.side):k.side,lg:li+1}))));\n  return{events,shoot,missed,reds,","const reds=[];legs.forEach(({R},li)=>(R.reds||[]).forEach(k=>reds.push(Object.assign({},k,{side:flip(R)?fl(k.side):k.side,lg:li+1}))));\n  return{events,shoot,missed,reds,redV:1,")
rep("return{events:R.events||[],shoot:R.shoot||[],missed:R.missed||[],reds:R.reds||[],","return{events:R.events||[],shoot:R.shoot||[],missed:R.missed||[],reds:R.reds||[],redV:1,")
rep("log('⭐ '+tag+'بحدّث '+U.length+' نهائي محفوظ (أفضل لاعب، رابط المدرب، أساسي/بديل)","log('⭐ '+tag+'بحدّث '+U.length+' نهائي محفوظ (أفضل لاعب، رابط المدرب، أساسي/بديل، 🟥 الطرد)")

# الإحصائيات: الاسم الصح لـendspielteilnehmer + «أكثر المنتخبات/الأندية وصولًا للنهائي» (fvStats بـfin_venue.js)
rep("const L = d.stats.map((x, i) => ({ x, i })).sort((p, q) => (p.x.ord || 99) - (q.x.ord || 99) || p.i - q.i);\nif (!L.some(o => o.i === statIdx)) statIdx = L[0].i;\nconst s = d.stats[statIdx];","const SS = (() => { try { return fvStats(d); } catch (e) { return d.stats; } })();\nconst L = SS.map((x, i) => ({ x, i })).sort((p, q) => (p.x.ord || 99) - (q.x.ord || 99) || p.i - q.i);\nif (!L.some(o => o.i === statIdx)) statIdx = L[0].i;\nconst s = SS[statIdx];")
rep("ar: 'المنتخبات التي بلغت النهائي'","ar: 'أكثر اللاعبين وصولًا للنهائي'")

# النهائيات (طلب المستخدم 21/12): الكبس على اسم أي لاعب أو مدرب (بالتشكيلة، المدرب، الأهداف، الترجيح، الطرد) بيفتح مسيرته وإنجازاته — زي 🧭
_FNRES="if(!b&&e.target&&e.target.closest){var nm=e.target.closest('.fnname a,.fncoach .Len,.fncoach .Lar,.fnwho b');if(nm){var hb=nm.closest('.fnname,.fncoach');if(hb)b=hb.querySelector('.fncar');else{var tx=(nm.textContent||'').trim(),sec=nm.closest('.fnfinal');if(sec&&tx){var rows=sec.querySelectorAll('tr.fnp');for(var i=0;i<rows.length;i++){var a=rows[i].querySelector('.fnname a');if(a&&(a.textContent||'').trim()===tx){b=rows[i].querySelector('.fncar');break}}}}}}"
rep("try{doc.addEventListener('click',function(e){var b=e.target&&e.target.closest&&e.target.closest('.fncar');if(!b)return;","try{doc.addEventListener('click',function(e){var b=e.target&&e.target.closest&&e.target.closest('.fncar');"+_FNRES+"if(!b)return;")
rep("root.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.fncar');if(!b)return;","root.addEventListener('click',e=>{let b=e.target.closest&&e.target.closest('.fncar');"+_FNRES+"if(!b)return;")
# النتيجة لما ترانسفيرماركت ما بيعطي إلا الترجيح («3:4on pens» من جهة صاحب الأرض): بنعرض الترجيح والبطل أول، زي الفرق
rep("if(F.ft&&!F.ftUnknown){big=[wH?F.ft[0]:F.ft[1],wH?F.ft[1]:F.ft[0]];if(F.aet)small=B('a.e.t.','بعد التمديد')}else big=F.result||'—';\n  if(F.pens){const pa=wH?F.pens[0]:F.pens[1],pb=wH?F.pens[1]:F.pens[0];small=(small?small+' · ':'')+B('pens '+pa+'-'+pb,'ترجيح '+pa+'-'+pb)}","let pk=F.pens;if(!pk&&(!F.ft||F.ftUnknown)){const m=String(F.result||'').match(/(\\d+)\\s*:\\s*(\\d+)\\s*(?:on pens|pens|i\\.?\\s*e|n\\.?\\s*e|ap)/i);if(m)pk=[+m[1],+m[2]]}\n  if(F.ft&&!F.ftUnknown){big=[wH?F.ft[0]:F.ft[1],wH?F.ft[1]:F.ft[0]];if(F.aet)small=B('a.e.t.','بعد التمديد')}else if(pk){big=[wH?pk[0]:pk[1],wH?pk[1]:pk[0]];small=B('on penalties','بركلات الترجيح')}else{const m=String(F.result||'').match(/(\\d+)\\s*:\\s*(\\d+)/);big=m?[wH?+m[1]:+m[2],wH?+m[2]:+m[1]]:(F.result||'—')}\n  if(F.pens&&F.ft&&!F.ftUnknown){const pa=wH?F.pens[0]:F.pens[1],pb=wH?F.pens[1]:F.pens[0];small=(small?small+' · ':'')+B('pens '+pa+'-'+pb,'ترجيح '+pa+'-'+pb)}")

# التشكيلة بالنهائيات بترتيب المراكز (طلب المستخدم 21/12): حارس ← ظهير يمين ← قلوب دفاع ← ظهير يسار ← وسط ← هجوم، وعنوان صغير لكل مجموعة
rep("const part=(k,lab)=>by[k].length?`<tr class=\"fnsub\"><td colspan=\"4\">${lab} (${by[k].length})</td></tr>`+by[k].sort((a,b)=>(ord[a.pg]-ord[b.pg])||((+a.num||99)-(+b.num||99))).map(row).join(''):'';",
"const PR=p=>{const x=String(p.pos||'').toLowerCase();if(/goalkeeper|keeper|torwart/.test(x))return 0;if(/right[- ]back/.test(x))return 1;if(/left[- ]back/.test(x))return 3;if(/cent(re|er)[- ]back|sweeper|libero|^defen/.test(x))return 2;if(/defensive mid/.test(x))return 5;if(/right mid/.test(x))return 4;if(/central mid|^midfield/.test(x))return 6;if(/left mid/.test(x))return 8;if(/attacking mid/.test(x))return 7;if(/right wing/.test(x))return 9;if(/left wing/.test(x))return 10;if(/second striker/.test(x))return 11;if(/forward|striker|attack/.test(x))return 12;return {GK:0,DF:2,MF:6,FW:12}[p.pg]!=null?{GK:0,DF:2,MF:6,FW:12}[p.pg]:20};const PGL=r=>r===0?'🧤 حارس':r===1?'ظهير يمين':r===2?'قلوب دفاع':r===3?'ظهير يسار':r<=8?'وسط':r<=12?'هجوم':'';\n  const part=(k,lab)=>{if(!by[k].length)return '';const L=by[k].slice().sort((a,b)=>(PR(a)-PR(b))||((+a.num||99)-(+b.num||99)));let lg=null;return `<tr class=\"fnsub\"><td colspan=\"4\">${lab} (${by[k].length})</td></tr>`+L.map(p=>{const g=PGL(PR(p));let pre='';if(k==='S'&&g&&g!==lg){pre=`<tr class=\"fnsub fnpg\"><td colspan=\"4\" style=\"font-size:12px;opacity:.75;padding-top:4px\">${g}</td></tr>`;lg=g}return pre+row(p)}).join('')};")

# نفس الترتيب بتشكيلات مباريات البطولات (القائمة تحت الملعب): إذا 7+ إلهم مركز
rep("if (st.length) { blk.append(h('div', { class: 'subh' }, 'التشكيلة الأساسية')); st.forEach(p => blk.append(row(p))); }",
"if (st.length) { blk.append(h('div', { class: 'subh' }, 'التشكيلة الأساسية')); const PR = p => { const x = String(p.pos || '').toLowerCase(); if (/goalkeeper|keeper|torwart|^gk$/.test(x)) return 0; if (/right[- ]back|^rb$/.test(x)) return 1; if (/left[- ]back|^lb$/.test(x)) return 3; if (/cent(re|er)[- ]back|sweeper|libero|^defen|^cb$/.test(x)) return 2; if (/defensive mid|^dm$/.test(x)) return 5; if (/right mid|^rm$/.test(x)) return 4; if (/central mid|^midfield|^cm$/.test(x)) return 6; if (/left mid|^lm$/.test(x)) return 8; if (/attacking mid|^am$/.test(x)) return 7; if (/right wing|^rw$/.test(x)) return 9; if (/left wing|^lw$/.test(x)) return 10; if (/second striker|^ss$/.test(x)) return 11; if (/forward|striker|attack|^cf$/.test(x)) return 12; return -1; }; const G = r => r === 0 ? '🧤 حارس' : r === 1 ? 'ظهير يمين' : r === 2 ? 'قلوب دفاع' : r === 3 ? 'ظهير يسار' : r <= 8 ? 'وسط' : 'هجوم'; if (st.filter(p => PR(p) >= 0).length >= 7) { let lg = null; st.map((p, i) => ({ p, i, r: PR(p) < 0 ? 20 : PR(p) })).sort((a, b) => a.r - b.r || a.i - b.i).forEach(o => { const g = o.r < 20 ? G(o.r) : ''; if (g && g !== lg) { blk.append(h('div', { class: 'muted small', style: 'margin:6px 2px 0;font-weight:700' }, g)); lg = g; } blk.append(row(o.p)); }); } else if (st.filter(p => p.xy).length >= 7) { const LG = ['🧤 حارس', 'دفاع', 'وسط', 'هجوم']; luLines({ starters: st, formation: T.formation }).forEach((g, i) => { if (!g.length) return; blk.append(h('div', { class: 'muted small', style: 'margin:6px 2px 0;font-weight:700' }, LG[i])); g.forEach(p => blk.append(row(p))); }); } else st.forEach(p => blk.append(row(p))); }")

# 🧭 مسيرات نجوم البطولة صارت خانة لحالها آخر الشريط (كبسة 0) بدل ما تكون فوق الإحصائيات — طلب المستخدم 21/12
rep("if (!d.stats.length) return [HB, KB, tcBlock(d), hn ||","if (!d.stats.length) return [HB, KB, hn ||")
rep("try { thWatch(a, d); } catch (e) {} return a; })(), HB, KB, tcBlock(d), hn,","try { thWatch(a, d); } catch (e) {} return a; })(), HB, KB, hn,")
rep("stadiums: viewStadiums, quiz: viewQuiz, finals: xFinView }[tab](d)","stadiums: viewStadiums, quiz: viewQuiz, finals: xFinView, tcar: d0 => [tcBlock(d0)] }[tab](d)")
rep("try{if(window.__TMFREE)t.append(h('button',{class:'tab',role:'tab',onclick:()=>{try{window.__TMFREE()}catch(e){}}},'🎯 تدريب حر'))}catch(e){}","try{if(window.__TMFREE)t.append(h('button',{class:'tab',role:'tab',onclick:()=>{try{window.__TMFREE()}catch(e){}}},'🎯 تدريب حر'))}catch(e){}window.__XTCAR=()=>{tab='tcar';window.__TMJM=0;render()};t.append(h('button',{class:'tab',role:'tab','aria-selected':tab==='tcar'?'true':'false',onclick:()=>window.__XTCAR()},'🧭 المسيرات'));")

# الإحصائيات التاريخية بتنحفظ مع أحدث موسم بس (compact)، فبأي موسم ثاني كانت تختفي. صارت تنجاب من أحدث موسم محفوظ لنفس البطولة وتنعرض (طلب المستخدم 21/12)
rep("const SS = (() => { try { return fvStats(d); } catch (e) { return d.stats; } })();","const HX = (() => { try { return xHistFor(d); } catch (e) { return []; } })(); const DD = HX.length ? Object.assign({}, d, { stats: d.stats.concat(HX.filter(x => !d.stats.some(y => y.key === x.key))) }) : d; const SS = (() => { try { return fvStats(DD); } catch (e) { return DD.stats; } })();")
rep("if (!d.stats.length) return [HB, KB, hn ||","if (!d.stats.length && !(() => { try { return xHistFor(d).length; } catch (e) { return 0; } })()) return [HB, KB, hn ||")
rep("function viewStats(d) {\nconst hn = d.histIn ?","const XHC = new Map(), XHB = new Set(); function xHistFor(d) { const id = d && d.meta && d.meta.id; if (!id || d.meta.sample) return []; const SEAS = /^(torschuetzenliste|scorerliste|weisse-?weste|zu-?null|ohne-?gegentor|fairnesstabelle|teilnehmer)$/i; const isH = st => st && st.key && !SEAS.test(st.key) && !/saison_id/.test(String(st.url || '')); if ((d.stats || []).some(isH)) return []; if (XHC.has(id)) return XHC.get(id); if (!XHB.has(id)) { XHB.add(id); (async () => { const L = lib.filter(x => x.data && x.data.meta && x.data.meta.id === id && !(cur && x.key === cur.key)).sort((a, b) => (parseInt(b.data.meta.season, 10) || 0) - (parseInt(a.data.meta.season, 10) || 0)); let got = []; for (const x of L.slice(0, /iPhone|iPod/.test(navigator.userAgent || '') ? 1 : 3)) { try { const r = await idb.get(x.key); const st = r && r.data && Array.isArray(r.data.stats) ? r.data.stats.filter(isH) : []; if (st.length) { got = st; break; } } catch (e) {} } XHC.set(id, got); if (got.length && cur && cur.data && cur.data.meta && cur.data.meta.id === id && tab === 'stats') render(); })(); } return []; }\nfunction viewStats(d) {\nconst hn = d.histIn ?")

# النتيجة بالجداول العربية (RTL): المستضيف عاليمين، فالرقم اللي عاليمين لازم يكون إله
rep("let text = c.t || flagNames.join(', '); if (arOn) {","let text = c.t || flagNames.join(', '); { const sm = String(text).match(/^\\s*(\\d+)\\s*:\\s*(\\d+)\\s*(aet|n\\.\\s*v\\.|on pens|n\\.\\s*e\\.|pens?\\.?)?\\s*$/i); if (sm && !(c.i || []).length) { const pn = sm[3] && /pen|e\\./i.test(sm[3]), et = sm[3] && !pn; text = sm[2] + ':' + sm[1] + (pn ? ' (ترجيح)' : et ? ' (تمديد)' : ''); c = Object.assign({}, c, { t: text }); } } if (arOn) {")
rep("'goals per match': 'أهداف/مباراة' };","'goals per match': 'أهداف/مباراة', 'date': 'التاريخ', 'home team': 'المستضيف', 'away team': 'الضيف', 'result': 'النتيجة', 'wappen': '', 'cards': 'البطاقات', 'gelbe karten': 'صفراء', 'gelb-rote karten': 'إنذار ثاني', 'rote karten': 'حمراء', 'referees': 'الحكم', 'referee': 'الحكم' };")

# أرشيف الجوائز: البحث بسنة (مثلا 1966) بيطلع البطولات اللي بتخلص فيها: 1965/66 مش 1966/67 (طلب المستخدم 21/12)
_o="d.classList.toggle('hide',!!q&&!d.textContent.toLowerCase().includes(q))"
assert s.count(_o)==2
s=s.replace(_o,"d.classList.toggle('hide',!!q&&(()=>{const v=q.replace(/[\\u0660-\\u0669]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[\\u06f0-\\u06f9]/g,c=>String(c.charCodeAt(0)-1776));if(/^\\d{4}$/.test(v)){const m=String((d.querySelector('.ct')||{}).textContent||'').trim().match(/^(\\d{4})(?:\\s*[\\/\\u2013-]\\s*(\\d{2,4}))?/);const e=m?(m[2]?(m[2].length===4?+m[2]:+m[1]+1):+m[1]):0;return e!==+v}return !d.textContent.toLowerCase().includes(q)})())")

# الملعب: صفوف حسب الارتفاع وما في تداخل بالأسماء (طلب المستخدم 21/12)
rep("function lineupView(m) {", 'function xLay(arr) { const ps = (arr || []).filter(p => p && p.xy && p.xy.length >= 2); if (ps.length < 7) return ps;\n  const S = ps.map(p => ({ p, x: +p.xy[0] || 0, y: +p.xy[1] || 0 })).sort((a, b) => a.y - b.y); const R = []; S.forEach(o => { const r = R[R.length - 1]; if (r && o.y - r.y1 <= 7) { r.a.push(o); r.y1 = o.y; } else R.push({ a: [o], y1: o.y }); });\n  const n = R.length, G = n > 1 ? Math.min(24, 92 / (n - 1)) : 0; const Y = R.map(r => r.a.reduce((s, o) => s + o.y, 0) / r.a.length);\n  for (let i = 1; i < n; i++) Y[i] = Math.max(Y[i], Y[i - 1] + G); if (n && Y[n - 1] > 96) { Y[n - 1] = 96; for (let i = n - 2; i >= 0; i--) Y[i] = Math.min(Y[i], Y[i + 1] - G); } if (n && Y[0] < 0) { const d = -Y[0]; for (let i = 0; i < n; i++) Y[i] += d; }\n  const out = []; R.forEach((r, i) => { const a = r.a.sort((u, v) => u.x - v.x), k = a.length, DX = 17; let X = a.map(o => Math.max(0, Math.min(80, o.x)));\n    if (DX * (k - 1) > 80) X = a.map((o, j) => k > 1 ? 80 * j / (k - 1) : 40); else { for (let j = 1; j < k; j++) X[j] = Math.max(X[j], X[j - 1] + DX); if (X[k - 1] > 80) { X[k - 1] = 80; for (let j = k - 2; j >= 0; j--) X[j] = Math.min(X[j], X[j + 1] - DX); } }\n    a.forEach((o, j) => out.push(Object.assign({}, o.p, { xy: [X[j], Y[i]] }))); });\n  return out; }\nfunction lineupView(m) {')
rep("hh.starters.filter(p => p.xy).forEach(","xLay(hh.starters).forEach(")
rep("aa.starters.filter(p => p.xy).forEach(","xLay(aa.starters).forEach(")
rep("const pos = st.filter(p => p.xy);\nif (!both && pos.length >= 7) {","const pos = xLay(st);\nif (!both && pos.length >= 7) {")

# الخريطة: الهداف (صورة + منتخبه/ناديه + جنسيته) وصورة المدرب البطل براس كل موسم (طلب المستخدم 21/12)
rep("rows.push({ key: x.key, y: koYear(dd.meta), n: +dd.meta.season || 0, R: s, gr });","let sc = []; try { sc = koTop(dd); } catch (e) {} rows.push({ key: x.key, y: koYear(dd.meta), n: +dd.meta.season || 0, R: s, gr, sc, nt: (() => { try { return isNTtour(dd); } catch (e) { return false; } })() });")
rep("async function koBuild(d, prog) {","function koTop(dd) { const C = new Map(); (dd.matches || []).forEach(m => (m.goals || []).forEach(g => { if (!g || !g.p || g.og || !g.p.name) return; const k = String(pkey(g.p)); const sd = g.side === 'a' || g.side === 'away' ? m.away : m.home; if (!C.has(k)) C.set(k, { k, id: /^\\d+$/.test(String(g.p.id || '')) ? String(g.p.id) : '', name: g.p.name, n: 0, t: sd }); C.get(k).n++; })); const L = [...C.values()].sort((a, b) => b.n - a.n); const mx = L.length ? L[0].n : 0; return mx ? L.filter(o => o.n === mx).slice(0, 3) : []; }\nasync function koBuild(d, prog) {")
rep("const F = C[9][0]; const champ = F && F.w ? h('div', { class: 'kb-ch' }, '🏆 ', crest(F.W.t, 26), h('b', null, koTm(F.W.t)), F.W.co ? h('span', { class: 'muted small' }, ' · ' + koAr(F.W.co)) : null,","const F = C[9][0]; const TS = (x.sc || []).length ? h('div', { class: 'kb-ch kb-ts' }, h('style', null, '.kb-ts{flex-wrap:wrap;gap:4px;align-items:center}.kb-tph{display:inline-flex;width:34px;height:34px;border-radius:50%;overflow:hidden;vertical-align:middle;background:var(--surface-2,#eef2f0)}.kb-tph img{width:100%;height:100%;object-fit:cover;object-position:top}.kb-ch .ko-phw img{width:28px;height:28px;border-radius:50%;object-fit:cover;vertical-align:middle}'), '👟 الهداف' + (x.sc.length > 1 ? 'ين' : '') + ': ', ...x.sc.map((o, i) => { let fl = ''; if (!x.nt) { try { const np = (NATP.P || {})[o.id]; const n = np && np.n; fl = n ? (flagFor({ name: String(n).split(/[,،/]/)[0].trim() }) || '') : ''; } catch (e) {} } return h('span', { class: 'kb-tsp' }, i ? ' · ' : '', o.id ? h('span', { class: 'kb-tph', 'data-pid': o.id, 'data-full': o.name }) : null, fl ? h('span', null, fl + ' ') : null, h('b', { class: 'cvn', 'data-cvp': o.k, 'data-full': o.name }, bdi(koAr(o.name) || o.name)), ' ', crest(o.t, 18), h('span', { class: 'muted small' }, ' ' + koTm(o.t) + ' · ' + (o.n === 1 ? 'هدف' : o.n === 2 ? 'هدفين' : o.n + (o.n <= 10 ? ' أهداف' : ' هدف')))); })) : null; const champ = F && F.w ? h('div', { class: 'kb-ch' }, '🏆 ', crest(F.W.t, 26), h('b', null, koTm(F.W.t)), F.W.co ? h('span', { class: 'muted small' }, ' · ', h('span', { class: 'ko-phw', 'data-kco': F.W.co }, '👔'), ' ' + koAr(F.W.co)) : null,")
rep("el.style.minHeight = ''; koPh(el, false); };","el.style.minHeight = ''; koPh(el, false); try { photoFill(el); } catch (e) {} };")
rep("champ, cols.length ? null :","champ, TS, cols.length ? null :")
rep("koPh(list, false);","koPh(list, false); try { photoFill(list); } catch (e) {}")

# كروت الخريطة والمجموعات: اسم الملعب (طلب المستخدم 21/12)
rep("tag ? h('div', { class: 'kb-tag' }, tag) : null, (t.pen","tag ? h('div', { class: 'kb-tag' }, tag) : null, !two && t.ms && t.ms[0] && t.ms[0].st ? h('div', { class: 'muted small kb-st', style: 'margin-top:4px' }, '🏟 ', h('bdi', null, stvT(t.ms[0].st))) : null, (t.pen")
rep("m.d ? h('small', { class: 'muted' }, String(m.d).slice(0, 10)) : null),","m.st ? h('small', { class: 'muted' }, '🏟 ', h('bdi', null, stvT(m.st)), ' · ') : null, m.d ? h('small', { class: 'muted' }, String(m.d).slice(0, 10)) : null),")

# القارئ: كل خط من اليمين للشمال (الظهير اليمين أول) — طلب المستخدم 21/12
rep("function luLines(T) {","function luLines(T) { const G0 = luLines0(T); const sd = p => { const q = String(p.pos || '').toLowerCase(); if (q) { const s = /right|rechts|derech/.test(q) ? 0 : /left|links|izquier/.test(q) ? 2 : 1; const v = /defensive|defensiv/.test(q) ? 0 : /attacking|offensiv|second|hängend/.test(q) ? 2 : 1; return s * 10 + v; } return p.xy ? 100 - (+p.xy[0] || 0) : null; }; return G0.map((g, i) => { if (i === 0 || g.length < 2 || g.some(p => sd(p) == null)) return g; const ix = new Map(g.map((p, j) => [p, j])); return g.slice().sort((a, b) => sd(a) - sd(b) || ix.get(a) - ix.get(b)); }); }\nfunction luLines0(T) {")
rep("const ln = p => { const q = String(p.pos || '').toLowerCase(); if (/goal|torw|keeper/.test(q)) return 0; if (/back|verteid|defen|sweeper|libero/.test(q)) return 1; if (/midf|mittelf/.test(q)) return 2;","const ln = p => { const q = String(p.pos || '').toLowerCase(); if (/goal|torw|keeper/.test(q)) return 0; if (/midf|mittelf/.test(q)) return 2; if (/back|verteid|defen|sweeper|libero/.test(q)) return 1;")

# تبويب جديد (أو إحصائية جديدة) = من فوق، مش نفس مكان التمرير القديم (كان يطلع فاضي تحت) — 21/12
rep("const sc = scroller(), y = sc.scrollTop;\napp.innerHTML = '';","const sc = scroller(); const sk = tab === 'stats' ? statIdx : ''; const y = render._t === tab ? sc.scrollTop : 0; render._np = render._t === tab && render._sk !== sk; render._t = tab; render._sk = sk;\napp.innerHTML = '';")

rep("const gap = y - sc.scrollTop; if (gap > 2) {","const gap = y - sc.scrollTop; if (gap > 2 && !render._np) {")

# الخريطة: الطرد 🟥 تحت كل فريق (طلب المستخدم 21/12)
rep("!two && G.W.length ? h('div', { class: 'kb-gs' }, G.W) : null, row(t.L, 0), co(t.L), !two && G.L.length ? h('div', { class: 'kb-gs' }, G.L) : null,","!two && G.W.length ? h('div', { class: 'kb-gs' }, G.W) : null, koReds(t, t.W.k), row(t.L, 0), co(t.L), !two && G.L.length ? h('div', { class: 'kb-gs' }, G.L) : null, koReds(t, t.L.k),")
rep("function koCard(t, r) {","function koReds(t, k) { const out = []; const two = (t.ms || []).length > 1; (t.ms || []).forEach((x, li) => { const m = x && x.mo; if (!m) return; (m.cards || []).forEach(c => { if (!c || (c.type !== 'R' && c.type !== '2Y')) return; const tm = c.side === 'a' || c.side === 'away' ? m.away : m.home; if (tkey(tm) !== k) return; const n = c.p && c.p.name || '؟'; out.push(h('div', { class: 'kb-g kb-red' }, c.type === '2Y' ? '🟨🟥 ' : '🟥 ', h('b', { 'data-pid': c.p && /^\\d+$/.test(String(c.p.id || '')) ? String(c.p.id) : null, 'data-full': n }, bdi(koAr(n))), h('span', { class: 'muted' }, ' ' + minTxt(c)), c.type === '2Y' ? h('span', { class: 'muted small' }, ' (إنذار ثاني)') : null, two ? h('span', { class: 'muted small' }, ' · ' + (li === 0 ? 'ذهاب' : li === 1 ? 'إياب' : 'إعادة')) : null)); }); }); return out.length ? h('div', { class: 'kb-gs', style: 'color:#b3261e' }, out) : null; }\nfunction koCard(t, r) {")

# قائمة الدور: الأهداف والطرد تحت كل فريق زي كروت الخريطة؛ والخريطة عالشاشات الضيقة بتنزل لتحت (طلب المستخدم 22/12)
rep("h('div', { class: 'kc-m kc-cos' }, co(t.W), h('span'), onlyW ? h('span') : co(t.L)));","h('div', { class: 'kc-m kc-cos' }, co(t.W), h('span'), onlyW ? h('span') : co(t.L)), (() => { try { const G = koGoals(t); const rW = koReds(t, t.W.k), rL = onlyW ? null : koReds(t, t.L.k); if (!G.W.length && !(onlyW ? 0 : G.L.length) && !rW && !rL) return null; return h('div', { class: 'kc-m kc-gl', style: 'align-items:start;margin-top:4px;font-size:13px' }, h('div', null, G.W.length ? h('div', { class: 'kb-gs' }, G.W) : null, rW), h('span'), onlyW ? h('span') : h('div', null, G.L.length ? h('div', { class: 'kb-gs' }, G.L) : null, rL)); } catch (e) { return null; } })());")
rep(".ko .kb{display:flex;gap:10px;overflow-x:auto;","@media (max-width:700px){.ko .kb{flex-direction:column!important;overflow-x:visible!important;scroll-snap-type:none!important}.ko .kb-col{flex:none!important;width:100%!important}.ko .kb-col .kb-h{font-size:16px;font-weight:800;padding:8px 2px 4px;border-bottom:2px solid var(--line)}}.ko .kb{display:flex;gap:10px;overflow-x:auto;")

# المسيرة: موسم بلا تاريخ (52/53) كان ينقرا 2052 ويخربط الترتيب
rep("+(('20'+((String(x.season||'').match(/^(\\d{2})\\//)||[])[1]||'')).replace(/^20$/,''))||0;","cvSY(x.season)||0;")
rep("  if(R.length>1&&R[0].y>R[R.length-1].y)R.reverse();","  if(R.length>1&&R[0].y>R[R.length-1].y)R.reverse();R=R.map((r,i)=>[r,i]).sort((a,b)=>a[0].y-b[0].y||(a[0].dd&&b[0].dd?(a[0].dd<b[0].dd?-1:a[0].dd>b[0].dd?1:0):0)||a[1]-b[1]).map(a=>a[0]);for(let i=0;i+2<R.length;i++){const a=R[i],b=R[i+1],c=R[i+2];if(a.y===b.y&&!a.dd&&!b.dd&&c.f&&b.t.n!==c.f.n&&a.t.n===c.f.n){R[i]=b;R[i+1]=a}}")
rep("function carvParse(j){","function cvSY(s){const m=String(s||'').match(/^(\\d{2})\\//);if(!m)return 0;let v=2000+(+m[1]);if(v>new Date().getFullYear()+1)v-=100;return v}\nfunction carvParse(j){")
rep("if(c&&!force&&!(c.src==='wiki'&&!c.v2)&&","if(c&&!force&&!(c.src==='wiki'&&!c.v2)&&!(c.st||[]).some(x=>x.y>new Date().getFullYear()+1)&&")

# الخريطة: المراكز (مع مباراة المركز الثالث) ومدربينهم + جوائز البطولة (طلب المستخدم 22/12)
rep("rows.push({ key: x.key, y: koYear(dd.meta), n: +dd.meta.season || 0, R: s, gr, sc,","let p3 = null; try { p3 = koP3(dd); } catch (e) {} rows.push({ key: x.key, y: koYear(dd.meta), n: +dd.meta.season || 0, R: s, gr, sc, p3, cid: id,")
rep("champ, TS, cols.length ? null :","champ, TS, (() => { try { return koPod(x, C); } catch (e) { return null; } })(), (() => { try { return koOddBox(x); } catch (e) { return null; } })(), cols.length ? null :")

# كرت المباراة: الصانع تحت كل هدف + الطرد (طلب المستخدم 23/12)
rep("if (!by.has(k)) by.set(k, { p: g.p, mins: [] });\nby.get(k).mins.push(minTxt(g) + (g.pen ? ' (ج)' : '') + (g.og ? ' (ع)' : ''));\n});\nreturn Array.from(by.values()).map(r => h('p', null, h('span', { html: ICON_GOAL }), h('span', { 'data-pid': String(pkey(r.p)) }, bdi(r.p.name)), ' ', h('span', { class: 'm' }, r.mins.join('  '))));",
"if (!by.has(k)) by.set(k, { p: g.p, mins: [], as: [] });\nby.get(k).mins.push(minTxt(g) + (g.pen ? ' (ج)' : '') + (g.og ? ' (ع)' : ''));\nif (g.a && g.a.name && !by.get(k).as.includes(g.a.name)) by.get(k).as.push(g.a.name);\n});\nconst RC = (m.cards || []).filter(c => c && (c.type === 'R' || c.type === '2Y') && ((c.side === 'a' || c.side === 'away') ? 'a' : 'h') === side).map(c => h('p', { style: 'color:#b3261e' }, c.type === '2Y' ? '🟨🟥 ' : '🟥 ', h('span', { 'data-pid': c.p && /^\\d+$/.test(String(c.p.id || '')) ? String(c.p.id) : null }, bdi((c.p && c.p.name) || '؟')), ' ', h('span', { class: 'm' }, minTxt(c)), c.type === '2Y' ? h('small', { class: 'muted' }, ' (إنذار ثاني)') : null));\nreturn Array.from(by.values()).map(r => h('p', null, h('span', { html: ICON_GOAL }), h('span', { 'data-pid': String(pkey(r.p)) }, bdi(r.p.name)), ' ', h('span', { class: 'm' }, r.mins.join('  ')), r.as.length ? h('small', { class: 'muted', style: 'display:block;padding-inline-start:22px;font-size:12px' }, '🅰️ ', bdi(r.as.join('، '))) : null)).concat(RC);")
rep("const hasG = m.goals.length > 0;","const hasG = m.goals.length > 0 || (m.cards || []).some(c => c && (c.type === 'R' || c.type === '2Y'));")

# 📓 نقل المكتبة لـGoodNotes (gn.js) — طلب المستخدم 23/12
_gn=open('mod/gn.js' if __import__('os').path.exists('mod/gn.js') else __import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'gn.js'),encoding='utf8').read()
_sm=open('mod/same.js' if __import__('os').path.exists('mod/same.js') else __import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'same.js'),encoding='utf8').read()
rep("window.__TMED={rec:(k,b)=>recView(k,b),",_sm+_gn+"\nwindow.__TMED={gn:o=>gnOpen(o),rec:(k,b)=>recView(k,b),")
rep("'📖 مكتبة القصص'):null,","'📖 مكتبة القصص'):null,window.__TMED?el('button',{onclick:()=>{const er=e=>{HOST.style.display='';alert('GoodNotes: '+(e&&e.message||e))};try{Promise.resolve(window.__TMED.gn({onGo:()=>{HOST.style.display='none'},onBack:()=>{HOST.style.display=''}})).catch(er)}catch(e){er(e)}}},'📓 انقل لـGoodNotes'):null,")

# 🏟 الملعب بالعربي + العلم + المدينة بكرت المباراة وتفاصيلها (23/12)
rep("h('b', null, bdi(m.stadium.name)), ' ', xStadBtn(m.stadium.name)","h('b', null, bdi(stvT(m.stadium.name))), ' ', xStadBtn(m.stadium.name)")
rep("m.stadium ? bdi(m.stadium.name) : '', m.stadium ? xStadBtn(m.stadium.name, 1)","m.stadium ? bdi(stvT(m.stadium.name)) : '', m.stadium ? xStadBtn(m.stadium.name, 1)")
# 🗓 «بنفس الفترة» فوق القصة (23/12)
rep("h('div', { class: 'edg' }, fact('🏟'","...(smBox(s) || []), h('div', { class: 'edg' }, fact('🏟'")
# 🗺 خريطة الموسم بالعمود الجانبي (23/12)
rep("if (LIBSIDE && app.contains(LIBSIDE)) { const mw = h('div', { class: 'libmain' });","if (cur && tab === 'matches') { try { koLayout(app, cur.data, cur.key); } catch (e) {} }\nif (LIBSIDE && app.contains(LIBSIDE)) { const mw = h('div', { class: 'libmain' });")
rep("Array.from(app.childNodes).filter(n => n !== LIBSIDE).forEach(n => mw.appendChild(n)); app.append(mw);","const kf = Array.from(app.children).filter(n => n.classList.contains('kfull')); Array.from(app.childNodes).filter(n => n !== LIBSIDE && !kf.includes(n)).forEach(n => mw.appendChild(n)); app.append(mw, ...kf);")
# 🗓 «بنفس الفترة» بكروت أرشيف الجوائز نفسها (23/12): نفس شكل الكرت، مرتّب فردي ← قاري/عالمي ← إنجلترا والدوريات الخمس
_ai=s.find("const it=items[a.id][y],med=");assert _ai>0
_ae=s.find("sh+=bd+'</div>'}",_ai);assert _ae>0
_body=s[_ai+len("const it=items[a.id][y],"):_ae].replace("sh+=bd;continue}","return bd}")
assert "continue" not in _body,_body[:200]
_card="function awCard1(a,it,ph,inf,nm){const team=a.grp!=='ind';const "+_body+"return bd+'</div>'}\n"
_same=r"""const AWS_G=[['🌍 كأس العالم والمنتخبات والعالمي',['wc','euro','unl','copa','afcon','asia','arab','gold','conf','cwc25','fic','cwc2','ic']],['🇪🇺 البطولات الأوروبية',['cl','el','ecl','usc','cwc']],['COLS',[['🏴\u{E0067}\u{E0062}\u{E0065}\u{E006E}\u{E0067}\u{E007F} إنجلترا',['pl','fac','efl','ch']],['🇪🇸 إسبانيا',['ll','cdr']],['🇮🇹 إيطاليا',['sa','cit']],['🇩🇪 ألمانيا',['bl','dfb']],['🇫🇷 فرنسا',['l1','cdf','cdl']]]],['🏅 الجوائز الفردية',['bdo','fwp','best','uefa','caf','shoe','bdcoach','bcoach','ucoach']],['🌎 القارات الثانية (أندية)',['lib','sud','rec','accl','cafcc','cafsc','aclc','afccup','ccc','ofcl']]];
const AWS_IND=new Set(AWS_G[3][1]);
window.__TMAWSAME=async(Y,skip)=>{Y=+Y;const d=await new Promise(res=>{try{const q=indexedDB.open('tmAwardsCollect');q.onsuccess=()=>res(q.result);q.onerror=()=>res(null)}catch(e){res(null)}});if(!d||!d.objectStoreNames.contains('c'))return null;
  const get=k=>new Promise(res=>{try{const g=d.transaction('c').objectStore('c').get(k);g.onsuccess=()=>res(g.result||null);g.onerror=()=>res(null)}catch(e){res(null)}});
  const ph=(src,cls,n)=>src?'<img class="im '+cls+'" loading="lazy" referrerpolicy="no-referrer" src="'+esc(src)+'" alt="">':'<span class="im ini '+cls+'">'+esc(String(n||'').slice(0,1))+'</span>';
  const inf=p=>{const k=[];if(p.n)k.push(esc(p.n));if(p.c)k.push((p.cl?ph(p.cl,'cl'):'')+esc(p.c));return k.length?'<div class="inf">'+k.join(' · ')+'</div>':''};const nm=p=>esc(p.a||p.e);
  const byId={};Object.keys(AWT).forEach(id=>byId[id]={id,t:AWT[id],grp:AWS_IND.has(id)?'ind':'cup'});let n=0;
  const one=async id=>{if(id===skip||!byId[id])return '';const it=await get(id+'|'+Y);if(!it||it.err||!it.l||!it.l.length)return '';const a=byId[id];const t=String(a.t||id).replace(/\s*—.*$/,'').replace(/^[^\p{L}\p{N}]+\s*/u,'');n++;return awCard1(a,Object.assign({},it,{s:t+' · '+(it.s||Y)}),ph,inf,nm)};
  const out=[];
  for(const [gt,ids] of AWS_G){
    if(gt==='COLS'){let cols='';for(const [ct,cids] of ids){let c='';for(const id of cids)c+=await one(id);if(c)cols+='<div class="awcol"><div class="awch">'+esc(ct)+'</div>'+c+'</div>'}if(cols)out.push('<div class="awcols">'+cols+'</div>');continue}
    let h='';if(ids.includes('bdo')){const hd=await get('bdo|'+(Y-1));if(hd&&hd.l&&hd.l.length&&byId.bdo){h+=awCard1(byId.bdo,Object.assign({},hd,{s:'🌟 حامل الكرة الذهبية وقتها · '+(hd.s||Y-1),l:hd.l.slice(0,1),x:[]}),ph,inf,nm);n++}}
    for(const id of ids)h+=await one(id);
    if(h)out.push('<details class="sec" open><summary>'+esc(gt)+'</summary><div class="grid">'+h+'</div></details>')}
  try{d.close()}catch(e){}if(!n)return null;return {n,html:out.join(''),css:archCSS('').replace(/:root/g,'.aw')+'.aw .awcols{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:8px;margin:8px 0;align-items:start}.aw .awcol{display:flex;flex-direction:column;gap:8px}.aw .awch{font-weight:bold;font-size:16px;padding:8px 10px;background:var(--ca);border:1px solid var(--bd);border-radius:12px;text-align:center}'}};
"""
_ci=s.find("function archCSS(P){");_ce=s.find("\n",_ci) if s.find("\nfunction",_ci)<0 else s.find("\nfunction",_ci)
_css=s[_ci:s.find("}",s.find(".join('\\n')}",_ci))+1]
assert _css.endswith(".join('\\n')}"),_css[-60:]
_same=_same.replace("AW.forEach(a=>byId[a.id]=a);","Object.keys(AWT).forEach(id=>byId[id]={id,t:AWT[id],grp:AWS_G[0][1].includes(id)?'ind':'cup'});")
_pre="const esc=t=>String(t==null?'':t).replace(/[&<>\"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;',\"'\":'&#39;'}[c]));\n"
_blk="(function(){"+_pre+_css.replace("function archCSS(","function archCSS(")+"\n"+_card+_same+"})();\n"
rep("window.__TMED={gn:o=>gnOpen(o),",_blk+"window.__TMED={gn:o=>gnOpen(o),")
# 🎛 فلاتر النهائيات (24/12): ستايل الكروت على الآيفون (.fnside tr display:grid!important) كان يغلب style.display=none، فما كان ولا فلتر يخفي صفوف
_o=".fnside tr.fnsub{display:block!important;padding:6px 10px}"
assert s.count(_o)>=1
s=s.replace(_o,_o+'.fnside tr.fnp[style*="none"],.fnside tr.fnsub[style*="none"],.fnside tr.fnhide{display:none!important}')

# 🔍 المسيرات المحفوظة (24/12): قرصة التكبير على صفحة كبيرة كانت تخلّص ذاكرة سفاري بالآيفون فيعمل ريفريش → أزرار تكبير للكرت نفسه، والقرصة ممنوعة جوّا الصفحة
rep("""id="snNext" class="snmain">التالي ▶</button>';D.body.appendChild(fb);""","""id="snNext" class="snmain">التالي ▶</button>';D.body.appendChild(fb);
try{var ZK='tmSnapZoom1',zv=1;try{zv=+localStorage.getItem(ZK)||1}catch(e){}var zs=D.createElement('style');zs.textContent='.snapcard{zoom:var(--snz,1)}html,body{touch-action:pan-x pan-y}.snfix{flex-wrap:wrap;row-gap:6px}.snfix .snz{min-width:40px;padding-inline:8px!important}';(D.head||D.body).appendChild(zs);
var setZ=function(v){zv=Math.max(.8,Math.min(2,Math.round(v*10)/10));D.documentElement.style.setProperty('--snz',String(zv));try{localStorage.setItem(ZK,String(zv))}catch(e){}};setZ(zv);
var zb=function(t,d){var b=D.createElement('button');b.type='button';b.className='snz';b.textContent=t;b.title=d>0?'كبّر الكرت':'صغّر الكرت';b.onclick=function(){setZ(zv+d)};return b};fb.insertBefore(zb('🔍+',.1),fb.firstChild);fb.insertBefore(zb('🔍−',-.1),fb.firstChild);
var stopP=function(e){try{e.preventDefault()}catch(x){}};['gesturestart','gesturechange'].forEach(function(t){D.addEventListener(t,stopP,{passive:false})});D.addEventListener('touchmove',function(e){if((e.touches&&e.touches.length>1)||(e.scale&&e.scale!==1))stopP(e)},{passive:false})}catch(e){}""")

# 📷 لقطة كاملة لأي أداة (24/12)
s=s+'\n'+open('mod/shot.js',encoding='utf8').read()+'\n'+open('mod/onepdf.js',encoding='utf8').read()

# أعداد الجنسيات بأداة اللاعبين: «Spain (120)» كانت تصير «إسبانيا» بلا الرقم + دول ناقصة كانت تنكتب حرفي (كوريا ساوث) (24/12)
rep("else if(AR_C[arNorm(t)]&&/^[A-Za-z]/.test(t))r=AR_C[arNorm(t)];","else if(AR_C[arNorm(t)]&&/^[A-Za-z]/.test(t)&&!/\\(\\d/.test(t))r=AR_C[arNorm(t)];")
_X='Korea, South:كوريا الجنوبية;Korea, North:كوريا الشمالية;The Gambia:غامبيا;Gambia:غامبيا;Niger:النيجر;Comoros:جزر القمر;Mozambique:موزمبيق;Central African Republic:أفريقيا الوسطى;Martinique:مارتينيك;Guadeloupe:غوادلوب;Equatorial Guinea:غينيا الاستوائية;Sierra Leone:سيراليون;Tanzania:تنزانيا;Burundi:بوروندي;Guinea-Bissau:غينيا بيساو;French Guiana:غويانا الفرنسية;Chad:تشاد;Sudan:السودان;South Sudan:جنوب السودان;Rwanda:رواندا;Uganda:أوغندا;Eritrea:إريتريا;Liberia:ليبيريا;Malawi:مالاوي;Namibia:ناميبيا;Botswana:بوتسوانا;Madagascar:مدغشقر;Mauritius:موريشيوس;Sao Tome and Principe:ساو تومي وبرينسيب;Reunion:ريونيون;St. Kitts & Nevis:سانت كيتس ونيفيس;St. Lucia:سانت لوسيا;Grenada:غرينادا;Barbados:باربادوس;Bermuda:برمودا;Montserrat:مونتسيرات;Antigua and Barbuda:أنتيغوا وباربودا;Dominica:دومينيكا;Puerto Rico:بورتوريكو;Guyana:غيانا;Nicaragua:نيكاراغوا;Belize:بليز;New Caledonia:كاليدونيا الجديدة;Tahiti:تاهيتي;Faroe Islands:جزر فارو;Gibraltar:جبل طارق;Liechtenstein:ليختنشتاين;Tajikistan:طاجيكستان;Kyrgyzstan:قرغيزستان;Yemen:اليمن;Pakistan:باكستان;Singapore:سنغافورة;Chinese Taipei:تايوان;San Marino:سان مارينو;Mauritania:موريتانيا;Aruba:أروبا;Bahamas:الباهاما;Cayman Islands:جزر كايمان;Sint Maarten:سانت مارتن;Saint-Martin:سان مارتن;Bonaire:بونير;Mayotte:مايوت;Somalia:الصومال;Djibouti:جيبوتي;Lesotho:ليسوتو;Eswatini:إسواتيني;Seychelles:سيشل;Nepal:نيبال;Sri Lanka:سريلانكا;Myanmar:ميانمار;Cambodia:كمبوديا;Laos:لاوس;Mongolia:منغوليا;Turkmenistan:تركمانستان;Fiji:فيجي;Papua New Guinea:بابوا غينيا الجديدة;Solomon Islands:جزر سليمان;Vanuatu:فانواتو;Samoa:ساموا;Tonga:تونغا;Guam:غوام;Macao:ماكاو;Brunei:بروناي;Maldives:المالديف;Bhutan:بوتان;Timor-Leste:تيمور الشرقية;Monaco:موناكو;Turks- and Caicos Islands:جزر تركس وكايكوس;'
_o='Afghanistan:أفغانستان;'
assert s.count(_o)>=1
s=s.replace(_o,_X+_o)

# الهداف والصانع بالجوائز: ترانسفيرماركت أول (الاسم والصورة والنادي)، ويكيبيديا احتياط بس (طلب المستخدم 24/12)
rep("const ph=r.ph?{source:String(r.ph).replace('/portrait/small/','/portrait/header/')}:null;pl.push(p?{...p,thumbnail:p.thumbnail||ph,_rc:r.club,_rcAr:r.club,_pid:r.pid}:{title:r.name,arLabel:ar,thumbnail:ph,club:r.club,_rc:r.club,_rcAr:r.club,_tm:1,_pid:r.pid})","const ph=r.ph?{source:String(r.ph).replace('/portrait/small/','/portrait/header/')}:null;let ca=r.club;try{ca=(window.__CLUBAR&&window.__CLUBAR(r.club))||r.club}catch(e){}let pa='';try{pa=p?(arName(p)||p.arLabel||''):''}catch(e){}pl.push(p?{...p,arLabel:ar||pa,langlinks:null,thumbnail:ph||p.thumbnail,_cl:null,club:ca,clubEn:'',_rc:r.club,_rcAr:ca,_pid:r.pid}:{title:r.name,arLabel:ar,thumbnail:ph,club:ca,_rc:r.club,_rcAr:ca,_tm:1,_pid:r.pid})")
# المواسم اللي انجمعت بالقواعد القديمة (فيها «ويكيبيديا كاتبة») بتنعاد مع «🆕 جمّع الجديد بس»
rep("if(!flat[a.id+'|'+y]||(mode==='new'&&y===last))jobs.push([a,y])","if(!flat[a.id+'|'+y]||(mode==='new'&&y===last)||(mode==='new'&&JSON.stringify(flat[a.id+'|'+y]).indexOf('ويكيبيديا كاتبة')>=0))jobs.push([a,y])")
# وبالعرض (الأداة + الأرشيف المحفوظ بالمكتبة): شيل «(ويكيبيديا كاتبة …)»
_o="function wireFilter(rootEl){const inp=rootEl.querySelector('.flt');"
assert s.count(_o)>=1
s=s.replace(_o,"function wireFilter(rootEl){try{const tw=(rootEl.ownerDocument||document).createTreeWalker(rootEl,4);let tn;while(tn=tw.nextNode())if(tn.nodeValue.indexOf('ويكيبيديا كاتبة')>=0)tn.nodeValue=tn.nodeValue.replace(/\\s*\\(ويكيبيديا كاتبة[^)]*\\)/g,'')}catch(e){}const inp=rootEl.querySelector('.flt');")
rep("function card(a,y,res,wait){const c0=card0(a,y,res,wait);","function card(a,y,res,wait){const c0=card0(a,y,res,wait);try{const tw=document.createTreeWalker(c0,4);let tn;while(tn=tw.nextNode())if(tn.nodeValue.indexOf('ويكيبيديا كاتبة')>=0)tn.nodeValue=tn.nodeValue.replace(/\\s*\\(ويكيبيديا كاتبة[^)]*\\)/g,'')}catch(e){}")

# زر «⚡ الموسم الحالي» بتبويب البطولات قبل 📈 (24/12)
rep("window.__TMTOPNOW?el('button',{onclick:()=>{HOST.style.display='none';window.__TMTOPNOW(()=>{HOST.style.display=''})}},'📈 هدافين وصنّاع الموسم'):null","window.__TMNOW?el('button',{class:'p',onclick:()=>{HOST.style.display='none';window.__TMNOW(()=>{HOST.style.display=''})}},'⚡ الموسم الحالي'):null,window.__TMMISSOPEN?el('button',{onclick:()=>{HOST.style.display='none';window.__TMMISSOPEN(()=>{HOST.style.display=''})}},'📝 دفتر الأغلاط'):null,window.__TMTOPNOW?el('button',{onclick:()=>{HOST.style.display='none';window.__TMTOPNOW(()=>{HOST.style.display=''})}},'📈 هدافين وصنّاع الموسم'):null")
# 📝 دفتر الأغلاط الموحّد (miss.js) — بيتسجّل فيه الغلط من كل المدرّبين
s=s+'\n'+open('mod/miss.js',encoding='utf8').read()

# 📝 تحدي 30: كل «ما عرفتها» بيروح لدفتر الأغلاط الموحّد (grade بياخذ السؤال نفسه) (24/12)
rep("function grade(id,ok){","function grade(id,ok,q){try{if(q&&window.__TMMISSQ){const tx=z=>{try{const d=document.createElement('div');d.append(typeof rich==='function'?rich(z):String(z||''));return d.textContent.replace(/\\s+/g,' ').trim()}catch(e){return String(z||'')}};window.__TMMISSQ('q30:'+id,ok,()=>({q:tx(q.q),a:q.L&&q.L.length?(q.L.length+' اسم: '+q.L.slice(0,12).map(tx).join('، ')+(q.L.length>12?'…':'')):(q.sg&&q.sg.G?q.sg.G.map(g=>tx('⟦'+g.p+'⟧')+(g.m?' ('+g.m+')':'')).join('، '):tx(q.a)),x:q.x?tx(q.x):'',k:(typeof DM!=='undefined'&&DM&&DM[q.d]&&DM[q.d].name)||''}))}}catch(e){}")
import re as _re
_n=len(_re.findall(r'grade\(q\.i,(ok|true|false)\)',s));assert _n>=8,_n
s=_re.sub(r'grade\(q\.i,(ok|true|false)\)',r'grade(q.i,\1,q)',s)

# 🔎 زر البحث صار «بكل المكتبة» (24/12)
rep("'🔎 دوّر على لاعب'):null","'🔎 دوّر بكل المكتبة'):null")

# 🚀 شريط البداية (تدرّب، راجع، دوّر، اجمع) + 🩺 فحص المكتبة فوق التبويبات (24/12)
rep("el('button',{onclick:close},'إغلاق ✕')),tabs);\n    const body=el('div',{class:'body'});","el('button',{onclick:close},'إغلاق ✕')),window.__TMSTART?window.__TMSTART({hide:()=>{HOST.style.display='none'},show:()=>{if(HOST){HOST.style.display='';home()}},q30:()=>{tool='q30';try{localStorage.setItem('tmMyLibTool1',tool)}catch(e){}if(HOST){HOST.style.display='';home()}}}):null,tabs);\n    const body=el('div',{class:'body'});")
s=s+'\n'+open('mod/health.js',encoding='utf8').read()


# ===== 🛟 ساعدني (help.js، 24/12): اكبس على الغلط، والمؤقت بيوقف لحد ما تخلص =====
_n=s.count("setInterval(()=>{left--;");assert _n>=2,_n
s=s.replace("setInterval(()=>{left--;","setInterval(()=>{if(window.__TMHOLD)return;left--;")
rep("const T0=Date.now(),D=ST.tmr*1000;timer=setInterval(()=>{const r=","let T0=Date.now();const D=ST.tmr*1000;timer=setInterval(()=>{if(window.__TMHOLD){T0+=100;return}const r=")
rep("const T0=Date.now(),Dm=ST.tmr*1000;tb.style.width='100%';timer=setInterval(()=>{const r=","let T0=Date.now();const Dm=ST.tmr*1000;tb.style.width='100%';timer=setInterval(()=>{if(window.__TMHOLD){T0+=100;return}const r=")
rep("try{window.__TMAUTOAR=n=>autoAr(n);","try{window.__TMARTEAM=n=>{try{return arTeam(n)||''}catch(e){return ''}};window.__TMARV=()=>Object.values(AR_BUILTIN);window.__TMAUTOAR=n=>autoAr(n);")
# كل سؤال ظاهر إله رقم (data-q30) عشان 🛟 تعرف شو السؤال وتخفيه
rep("function qH(q){return H('div',{class:'qq'},","function qRef(q,el){try{el.dataset.q30=q.i;const M=window.__TMQR=window.__TMQR||new Map();M.set(String(q.i),{q:String(q.q||''),a:q.L&&q.L.length?q.L.join('، ').slice(0,300):String(q.a||'').slice(0,300),c:q.c||'',d:q.d||'',src:'🎯 تحدي 30',bad:v=>{ST.bad=ST.bad||{};if(!v)delete ST.bad[q.i];else ST.bad[q.i]={at:Date.now(),q:String(q.q||'').slice(0,160),a:String(q.a||'').slice(0,80),c:q.c||''};persist()}});if(M.size>500)M.delete(M.keys().next().value)}catch(e){}return el}\nfunction qH(q){return qRef(q,H('div',{class:'qq'},")
rep("H('span',null,'مواجهة مميزة')):null,rich(q.q))}","H('span',null,'مواجهة مميزة')):null,rich(q.q)))}")
rep("if(ST.bad[q.i])delete ST.bad[q.i];else ST.bad[q.i]={at:Date.now(),q:String(q.q||'').slice(0,160),a:String(q.a||'').slice(0,80),c:q.c||''};persist();upd()};upd();return b}","if(ST.bad[q.i])delete ST.bad[q.i];else ST.bad[q.i]={at:Date.now(),q:String(q.q||'').slice(0,160),a:String(q.a||'').slice(0,80),c:q.c||''};persist();upd()};qRef(q,b);upd();return b}")
rep("if (!/[A-Za-z\\u00C0-\\u024F]/.test(n)) return '';\nif (autoC[n] == null) {","if (!/[A-Za-z\\u00C0-\\u024F]/.test(n)) return '';\ntry{window.__TMANQ&&window.__TMANQ(n)}catch(e){}\nif (autoC[n] == null) {")
# ===== 🎯 التدريب اليومي: «المنهاج» (mj_data.js من tools/mj/gen_mj.py) + الشاشة (coach.js) (25/12) =====
s=s+'\n'+open('mod/mj_data.js',encoding='utf8').read()+'\n'+open('mod/coach.js',encoding='utf8').read()
s=s+'\n'+open('mod/notes_done.js',encoding='utf8').read()+'\nwindow.__TMBUILD='+__import__('json').dumps(__import__('time').strftime('%Y-%m-%d %H:%M',__import__('time').gmtime()))+';\n'+open('mod/help.js',encoding='utf8').read()

# ===== 🧯 تشكيلات مش حقيقية (lufake.js، 25/12): بننقلها على جنب وقت القراية بكل الأماكن، والقارئ ما عاد يحفظها =====
rep("function unplayedClean(d){","function unplayedClean(d){try{window.__TMLUD(d)}catch(e){}")
rep("async get(key) { await idb.open(); if (!idb.db) return mem.get(key); return idb.req('tours', o => o.get(key)); },","async get(key) { await idb.open(); if (!idb.db) return mem.get(key); const r = await idb.req('tours', o => o.get(key)); try { window.__TMLUD(r && r.data); } catch (e) {} return r; },")
rep("function fixLineups(m) {\nconst L = m.lineups; if (!L || !L.home || !L.away) return;","function fixLineups(m) {\ntry { window.__TMLUX(m); return; } catch (e) {}\nconst L = m.lineups; if (!L || !L.home || !L.away) return;",2)
rep("q.onsuccess=()=>res(q.result||null);q.onerror=()=>res(null)})}finally{d.close()}}\nlet LNIDX=null","q.onsuccess=()=>{const r=q.result||null;try{window.__TMLUD(r&&r.data)}catch(e){}res(r)};q.onerror=()=>res(null)})}finally{d.close()}}\nlet LNIDX=null")
rep("!(recent(m) && !hasLU(m.lineups))","!(recent(m) && (!hasLU(m.lineups) || window.__TMLUF(m)))")
rep("const C = (await natKV(db, 'map')) || { v: 1, done: {}, m: {} };","const C = (c => c && c.v === 2 ? c : { v: 2, done: {}, m: {} })(await natKV(db, 'map'));")
rep("} catch (e) { hits.lineupErr = String(e.message); }\nreturn {","} catch (e) { hits.lineupErr = String(e.message); }\ntry { if (window.__TMLUF({ lineups: lu, goals, cards, subs })) { lu = null; hits.luFake = true; } } catch (e) {}\nreturn {")
rep("if (hasLU(lu)) { det.lineups = lu; LUF = 0;","try { if (window.__TMLUF({ lineups: lu, goals: det.goals, cards: det.cards, subs: det.subs })) lu = null; } catch (e) {}\nif (hasLU(lu)) { det.lineups = lu; LUF = 0;")
rep("'التشكيلات غير متوفرة لهذه المباراة (إما غير منشورة على الموقع أو لم يتعرف عليها السكريبت).'","m.luWho ? 'في تشكيلة لفريق واحد بس، ومش واضح لأي فريق، عشان هيك ما بنعرضها.' : m.lineupsX ? 'ترانسفيرماركت ما عنده تشكيلة هالمباراة. (كان طالع هون لاعبين من زمن ثاني بالغلط، وانشالوا.)' : 'التشكيلة مش موجودة لهالمباراة بترانسفيرماركت، أو ما انقرت.'")
rep("Q30V=11","Q30V=13")
# --- أسماء كاملة بأسئلة تحدي 30: ترانسفيرماركت بيكتب عالملعب آخر اسم بس («Carroll»)، والاسم الكامل بالدكة والأهداف والبطاقات («Andy Carroll») ---
# مرور واحد عالمواسم قبل ما تنعمل الأسئلة: رقم اللاعب ← اسمه الكامل. بيضل بالذاكرة وقت التجهيز بس، وما بينحفظ ولا بيتزامن.
rep("let PNAMES=null;function pnames(){","""let PFULL=null;
async function pitchFull(prog){PFULL=null;const F=new Map(),S=new Map();const d=await openDB('tm-viewer');if(!d)return 0;try{if(!d.objectStoreNames.contains('tours'))return 0;
 const st=()=>d.transaction('tours').objectStore('tours');const keys=await new Promise(res=>{const q=st().getAllKeys();q.onsuccess=()=>res(q.result||[]);q.onerror=()=>res([])});
 const full=p=>{if(!p||!p.name||p.id==null)return;const k=String(p.id);if(!F.has(k))F.set(k,p.name)},seen=p=>{if(p&&p.name&&p.id!=null){if(p.xy)S.set(String(p.id),p.name);else full(p)}};
 let n=0;for(const k of keys){const v=await new Promise(res=>{const q=st().get(k);q.onsuccess=()=>res(q.result);q.onerror=()=>res(null)});
  try{(v&&v.data&&v.data.matches||[]).forEach(m=>{if(!m)return;(m.goals||[]).forEach(g=>{if(g){full(g.p);full(g.a)}});(m.cards||[]).forEach(c=>c&&full(c.p));(m.subs||[]).forEach(x=>{if(x){full(x.in);full(x.out)}});const L=m.lineups;if(L)['home','away'].forEach(s=>{if(L[s])(L[s].starters||[]).concat(L[s].subs||[]).forEach(seen)})})}catch(e){}
  if(++n%60===0){prog('⏳ بجيب الأسماء الكاملة للاعبين… '+Math.round(n/keys.length*100)+'%');await sleep(0)}}
 const M=new Map();S.forEach((nm,id)=>{const f=F.get(id);if(f&&f!==nm)M.set(id,f)});PFULL=M;return M.size}finally{d.close()}}
let PNAMES=null;function pnames(){""")
rep("function canonNames(d){const M=pnames();const fx=p=>{if(p&&p.name&&p.id&&M[String(p.id)]&&M[String(p.id)]!==p.name){p.short=p.short||p.name;p.name=M[String(p.id)]}};",
    "function canonNames(d){const M=pnames();const fx=p=>{if(p&&p.name&&p.id){const w=M[String(p.id)]||PFULL&&PFULL.get(String(p.id));if(w&&w!==p.name){p.short=p.short||p.name;p.name=w}}};")
rep("PAGG=new Map();PNAMES=null;try{await natcProf()}catch(e){}prog('⏳ بقرأ مكتبة البطولات…');","PAGG=new Map();PNAMES=null;try{await natcProf()}catch(e){}try{st.names=await pitchFull(prog)}catch(e){}prog('⏳ بقرأ مكتبة البطولات…');")
rep("mark('save');const decks=[];","PFULL=null;mark('save');const decks=[];")
# «مين لبس رقم 9 قبل فلان؟»: نفس اللاعب باسمين (كامل ومختصر) كان ينحسب لاعبين
rep("if(b.y-a.y!==1||nrm(a.p)===nrm(b.p))continue;B.add('NUM'","if(b.y-a.y!==1||nmSame(a.p,b.p))continue;B.add('NUM'")
rep("let PNAMES=null;function pnames(){","function nmSame(a,b){const w=x=>nrm(x).split(/[\\s\\-'’.]+/).filter(t=>t.length>1),A=w(a),B=w(b);if(!A.length||!B.length)return nrm(a)===nrm(b);const [s,l]=A.length<=B.length?[A,B]:[B,A];return s.every(t=>l.includes(t))}\nlet PNAMES=null;function pnames(){")
rep("'فيها أغلاط انصلحت (زي «Ray Wilkins بيلعب هالموسم») وناقصها الأنماط الجديدة. لازم تجهّزها من جديد مرة وحدة.'","'انصلح غلط كبير: مباريات كؤوس قديمة كان فيها لاعبين من زمن ثاني (زي غريزمان بمباراة سنة 1925)، وطلعت منها أسئلة غلط. جهّزها من جديد مرة وحدة، وتقدّمك ما بيروح.'")
# --- الجزاء: «Handball by X» خصم لمسها بإيده، و«Penalty: Fouled player» هو اللي انعمل عليه الفاول (كسب الجزاء) — مش صانع ولا «تسبب بالخطأ» ---
rep("if(!F||F.pfx||!Array.isArray(F.events))return 0;F.pfx=1;","if(!F||!Array.isArray(F.events))return 0;F.events.forEach(e=>{if(e&&e.causeT==='foul'&&/fouled player/i.test(String(e.desc||'')))e.causeT='won'});if(F.pfx)return 0;F.pfx=1;",5)
rep("e.causeT=/hand/i.test(d)?'hand':/foul|tripped|pulled/i.test(d)?'foul':''","e.causeT=/hand/i.test(d)?'hand':/fouled player/i.test(d)?'won':/foul|tripped|pulled/i.test(d)?'foul':''",5)
rep("q:'مين تسبب بركلة الجزاء اللي سجّل منها '+nm(e.scorer.name)","q:(e.causeT==='won'?'مين كسب ركلة الجزاء (انعمل عليه الفاول) اللي سجّل منها ':'مين تسبب بركلة الجزاء اللي سجّل منها ')+nm(e.scorer.name)")
rep("add(id,4,'fcause','تسبب بركلة جزاء'+","add(id,4,'fcause',(e.causeT==='won'?'كسب ركلة جزاء':'تسبب بركلة جزاء')+")
rep("${e.causeT==='hand'?'🖐':'⚠️'} تسبب بالجزاء: ${who(e.cause)}","${e.causeT==='won'?'🎯 كسب الجزاء: ':(e.causeT==='hand'?'🖐':'⚠️')+' تسبب بالجزاء: '}${who(e.cause)}")
rep("if (!by.has(k)) by.set(k, { p: g.p, mins: [], as: [] });","if (!by.has(k)) by.set(k, { p: g.p, mins: [], as: [], pn: [] });\nif (g.won && g.won.name) by.get(k).pn.push(['🎯 كسب الجزاء: ', g.won.name]); if (g.cause && g.cause.name) by.get(k).pn.push(['🖐 الجزاء من لمسة يد: ', g.cause.name]);")
rep("'🅰️ ', bdi(r.as.join('، '))) : null)).concat(RC);","'🅰️ ', bdi(r.as.join('، '))) : null, ...r.pn.map(x => h('small', { class: 'muted', style: 'display:block;padding-inline-start:22px;font-size:12px' }, x[0], bdi(x[1]))))).concat(RC);")
rep("aid: String(g.a && g.a.id || ''), m: g.m || '', og: !!g.og, pen: !!g.pen }","aid: String(g.a && g.a.id || ''), m: g.m || '', og: !!g.og, pen: !!g.pen, pw: g.won && g.won.name || '', ph: g.cause && g.cause.name || '' }",2)
rep("g.pen ? ' (جزاء)' : g.og ? ' (عكسي)' : ''","g.pen ? (g.pw ? [' (جزاء، كسبها ', h('span', { 'data-full': g.pw }, bdi(koAr(g.pw))), ')'] : g.ph ? [' (جزاء، لمسة يد ', h('span', { 'data-full': g.ph }, bdi(koAr(g.ph))), ')'] : ' (جزاء)') : g.og ? ' (عكسي)' : ''")
# تفاصيل المباراة: زر «جيب مسيرات كل لاعبين المباراة» كان أعرض من شاشة الآيفون وبيقصّ كل التفاصيل من الشمال
rep(".mdet{border-top:1px solid var(--line);padding:10px 12px 12px;background:var(--surface-2);display:grid;gap:10px}",".mdet{border-top:1px solid var(--line);padding:10px 12px 12px;background:var(--surface-2);display:grid;gap:10px;grid-template-columns:minmax(0,1fr)}.mdet .btn{white-space:normal;max-width:100%}")
s=open('mod/lufake.js',encoding='utf8').read()+'\n'+s
# ===== 🆔 أندية بنفس الاسم (clubid.js، 25/12): Racing وAl-Ahli SC وArsenal FC… كل نادي باسم مميّز وقت القراية =====
_cf=lambda c:"t.oncomplete=()=>res(v===undefined&&(k==='carLive'||k==='favCar')&&window.__TMCARF?window.__TMCARF(q.result):q.result);"
rep("async function tnKv(k,v){const d=await tnDb();if(!d)return undefined;try{if(!d.objectStoreNames.contains('kv'))return undefined;return await new Promise(res=>{const t=d.transaction('kv',v===undefined?'readonly':'readwrite');const q=v===undefined?t.objectStore('kv').get(k):t.objectStore('kv').put(v,k);t.oncomplete=()=>res(q.result);","async function tnKv(k,v){const d=await tnDb();if(!d)return undefined;try{if(!d.objectStoreNames.contains('kv'))return undefined;return await new Promise(res=>{const t=d.transaction('kv',v===undefined?'readonly':'readwrite');const q=v===undefined?t.objectStore('kv').get(k):t.objectStore('kv').put(v,k);"+_cf(0))
rep("async function lnKv(k,v){const d=await lnDb();if(!d)return undefined;try{if(!d.objectStoreNames.contains('kv'))return undefined;return await new Promise(res=>{const t=d.transaction('kv',v===undefined?'readonly':'readwrite');const q=v===undefined?t.objectStore('kv').get(k):t.objectStore('kv').put(v,k);t.oncomplete=()=>res(q.result);","async function lnKv(k,v){const d=await lnDb();if(!d)return undefined;try{if(!d.objectStoreNames.contains('kv'))return undefined;return await new Promise(res=>{const t=d.transaction('kv',v===undefined?'readonly':'readwrite');const q=v===undefined?t.objectStore('kv').get(k):t.objectStore('kv').put(v,k);"+_cf(0))
rep("const q=v===undefined?o.get(k):(v===null?o.delete(k):o.put(v,k));q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)})}\nasync function clearBank","const q=v===undefined?o.get(k):(v===null?o.delete(k):o.put(v,k));q.onsuccess=()=>res(v===undefined&&(k==='carLive'||k==='favCar')&&window.__TMCARF?window.__TMCARF(q.result):q.result);q.onerror=()=>rej(q.error)})}\nasync function clearBank")
rep("const q=db.transaction('kv').objectStore('kv').get('carLive');q.onsuccess=()=>{db.close();fin(q.result||null)}","const q=db.transaction('kv').objectStore('kv').get('carLive');q.onsuccess=()=>{db.close();fin(window.__TMCARF?window.__TMCARF(q.result||null):q.result||null)}")
s=s+'\n'+open('mod/clubid.js',encoding='utf8').read()

# ===== 🏆 النهائيات والبطل الصحيح وعدد الألقاب وهداف كل موسم (finhook.py، 25/12) =====
import sys as _sys;_sys.path.insert(0,'.')
import finhook as _fh
s=_fh.apply(s)
_rd=lambda n:open('mod/'+n,encoding='utf8').read()+'\n'
s=_rd('rndfix.js')+_rd('finties.js')+_rd('finfix.js')+_rd('statfix.js')+_rd('clubrec.js')+_rd('edfix.js')+_rd('awfix.js')+_rd('clubkey.js')+s

# ===== 🔤 كتابة وحدة لكل اسم بكل النصوص (unify.txt، 25/12): «ديشامب/ديشان» و«هافيرتس/هافيرتز»… =====
rep("جونيير مونتانيو (البيرو)","جونيير مونتانيو (كولومبيا)",2)
rep("برشلونة سجّل 45 هدف بموسم وحد — رقم صمد لـ26 سنة","برشلونة سجّل 45 هدف بموسم واحد — رقم قياسي صمد 26 سنة، لحد ما باريس عادله بـ2025/26")
import unify as _uni
_M=_uni.load('unify.txt');_C={};s=_uni.apply(s,_M,_C)
print('unify',sum(_C.values()),'بـ',len(_C),'اسم')
# القايمة نفسها بالمكتبة: عشان الخربشات والملاحظات اللي انكتبت قبل التوحيد تضل تلاقي سطرها (view_plus.js)
_t='window.__TMUNI=null;';assert s.count(_t)==1,s.count(_t)
s=s.replace(_t,'window.__TMUNI='+__import__('json').dumps(_M,ensure_ascii=False,separators=(',',':'))+';')

open('out.js','w',encoding='utf8').write(s)
print('ok',len(s))
