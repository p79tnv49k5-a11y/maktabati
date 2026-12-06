import re,sys
src=open('base0.js',encoding='utf8').read()
lines=src.split('\n')
assert lines[3436]=='}};', lines[3436][:20]
inj='\n'.join(open('mod/'+f,encoding='utf8').read() for f in ['hist_core.js','wc_euro.js','cl_src.js','afcon.js'])
lines.insert(3437,inj)
s='\n'.join(lines)
# genEd: ev may be objects
o="(s.ev||[]).map(f=>'🎢 '+f)"
assert s.count(o)==1; s=s.replace(o,"(s.ev||[]).map(f=>'🎢 '+(typeof f==='string'?f:f.t)),(s.ln||[]).map(f=>'🔗 '+f)")
# edCard ev rendering + links/disputes/sources + buttons
o="s.ev && s.ev.length ? h('div', { class: 'edev' }, h('b', null, '🎢 غرائب البطولة'), h('ul', { class: 'edf' }, s.ev.map(x => h('li', null, x)))) : null,"
assert s.count(o)==1
LV="['','أساسي','متقدم','خبراء','موسوعي']"
n=("s.ev && s.ev.length ? h('div', { class: 'edev' }, h('b', null, '🎢 غرائب البطولة'), h('ul', { class: 'edf' }, s.ev.map(x => typeof x === 'string' ? h('li', null, x) : h('li', null, h('span', { class: 'edlv l' + (x.l || 3) }, "+LV+"[x.l || 3]), ' ', x.t, (x.s || []).map(([t, u]) => h('a', { class: 'edsl', href: u, target: '_blank', rel: 'noopener' }, '📎 ' + t)))))) : null,"
 "s.ln && s.ln.length ? h('div', { class: 'edev' }, h('b', null, '🔗 اربطها ببعض'), h('ul', { class: 'edf' }, s.ln.map(x => h('li', null, x)))) : null,"
 "s.dis && s.dis.length ? h('div', { class: 'edev eddis' }, h('b', null, '⚖️ مختلف عليه بين المصادر'), h('ul', { class: 'edf' }, s.dis.map(x => h('li', null, x)))) : null,"
 "s.src && s.src.length ? h('details', { class: 'edq' }, h('summary', null, '📚 المصادر (' + s.src.length + ')' + (s.vf ? ' · ✔︎ متحقق' : '')), s.vf ? h('div', { class: 'muted small' }, s.vf) : null, h('ul', { class: 'edf' }, s.src.map(([t, u]) => h('li', null, h('a', { class: 'lk', href: u, target: '_blank', rel: 'noopener' }, t))))) : null,"
 "window.__TMHIST ? h('div', { class: 'row', style: 'margin-top:8px;gap:6px;flex-wrap:wrap' }, h('button', { class: 'btn sm', onclick: () => window.__TMHIST.year(s.year) }, '🕰 الخط الزمني ' + s.year), h('button', { class: 'btn sm', onclick: () => window.__TMHIST.prog() }, '📋 سجل التقدم')) : null,")
s=s.replace(o,n)
# css
o='const VIEWER_CSS = ".tmv{'
assert s.count(o)==1
css='.tmv .edsl{display:inline-block;margin-inline-start:6px;font-size:11px;color:var(--accent);text-decoration:none}.tmv .edlv{display:inline-block;font-size:10px;padding:0 6px;border-radius:8px;background:var(--accent-soft);color:var(--accent);font-weight:700}.tmv .edlv.l3{background:var(--warn-soft);color:var(--warn)}.tmv .edlv.l4{background:#ece4ff;color:#5b3aa8}.tmv .eddis{border-inline-start:3px solid var(--warn);padding-inline-start:6px}'
s=s.replace(o,'const VIEWER_CSS = "'+css+'.tmv{')
assert s.count('Q30V=9')>=1; s=s.replace('Q30V=9','Q30V=10')
# edComp: AFCON
o="if(id==='CONC'||/confederations-cup/.test(sl))return 'CONC';"
assert s.count(o)==1; s=s.replace(o,o+"if(id==='AFCN'||/afrika-cup|africa-cup|coupe-dafrique/.test(sl))return 'AFCN';")
# edFind: AFCN branch (official edition name; played-later editions fall back one year)
o="  if(k==='CL'){"
assert s.count(o)==1; s=s.replace(o,"  if(k==='AFCN'){const {y,my}=edYear(meta,matches);const L=+(String(meta&&meta.seasonLabel||'').match(/(\\d{4})/)||[])[1]||0;for(const c of [L&&(!my||Math.abs(my-L)<=1)?L:0,my,my-1,y,(+(meta&&meta.season)||0)+1])if(c&&E[c])return pack(c);return null}\n"+o)
# genEd: deck name for keys missing from the TM catalog
o="const C=compInfo({id:k}).name,dk=deckKey(C);"
assert s.count(o)==1; s=s.replace(o,"let C=compInfo({id:k}).name;if(!C||C===k)C=E.name;const dk=deckKey(C);")
open('out.js','w',encoding='utf8').write(s)
print('ok',len(s))
