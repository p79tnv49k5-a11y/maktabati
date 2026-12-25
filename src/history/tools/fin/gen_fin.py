# ties.txt (النهائيات) + pens.txt (ركلات ترجيح) ← اقرأ أول كل ملف → ../../finties.js
# بيفحص كل سطر: البطل لازم يطلع من الأرقام نفسها، وإلا بيوقف.
import os, re, sys, json
D = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(D, '..', '..', 'finties.js')
two = lambda s: [int(x) for x in s.split('-')]
side = lambda x: 'A' if x[0] > x[1] else 'B' if x[1] > x[0] else ''
rows, bad, seen = [], [], set()
FT = {}
p = os.path.join(D, 'first.json')          # نتيجة أول مباراة (اختياري، للفحص بس)
if os.path.exists(p): FT = json.load(open(p))
for ln, line in enumerate(open(os.path.join(D, 'ties.txt'), encoding='utf8'), 1):
    line = line.rstrip('\n')
    if not line or line[0] == '#': continue
    c = line.split('|')
    if len(c) != 7: bad.append((ln, 'أعمدة', line)); continue
    i, comp, A, B, w, k, rest = c
    if i in seen: bad.append((ln, 'مكرر', i)); continue
    seen.add(i)
    if k[0] in 'arf':
        legs, last = [], None
        for x in [x for x in rest.split(';') if x]:
            lid, d, h, sc, pn = x.split(',')
            e = sc.endswith('e'); ab = two(sc.rstrip('e')); pp = two(pn) if pn else None
            assert h in 'ABN' and (not d or re.fullmatch(r'\d{4}-\d\d-\d\d', d)), line
            legs.append((lid, d.replace('-', ''), h, ab, e, pp)); last = legs[-1]
        f0 = FT.get(i)
        if f0 and legs:
            tot = [f0[0] + sum(l[3][0] for l in legs), f0[1] + sum(l[3][1] for l in legs)]
            t = k[1:]
            if k[0] == 'a': s = side(tot) if t == '' else (side(last[5]) if t == 'p' and not side(tot) else '')
            else: s = side(last[3]) if t == '' else side(last[5]) if t == 'p' and not side(last[3]) else side(tot) if t == 'm' else ''
            if t == 'g' and not side(tot):
                aw = [0, 0]
                for h, ab in [('A', f0)] + [(l[2], l[3]) for l in legs]:
                    if h == 'A': aw[1] += ab[1]
                    else: aw[0] += ab[0]
                s = side(aw)
            if t != 'w' and s != w: bad.append((ln, 'البطل ما بيطلع من الأرقام', line, tot, s))
        rest = ';'.join(','.join([l[0], l[1], l[2], f'{l[3][0]}-{l[3][1]}' + ('e' if l[4] else ''), f'{l[5][0]}-{l[5][1]}' if l[5] else '']).rstrip(',') for l in legs)
    rows.append(f'{i}:{w}{k}:{rest}')
if bad:
    for b in bad: print('✗', *b)
    sys.exit(1)
P, ids = [], set()
for ln, line in enumerate(open(os.path.join(D, 'pens.txt'), encoding='utf8'), 1):
    line = line.rstrip('\n')
    if not line or line[0] == '#': continue
    c = line.split('|')
    if len(c) != 4 or not re.fullmatch(r'\d+-\d+', c[2]) or c[0] in ids or side(two(c[2])) == '': print('✗ pens.txt', ln, line); sys.exit(1)
    ids.add(c[0]); P.append(c[0] + ':' + c[2] + (':' + c[3] if c[3] else ''))
js = '/* جدول النهائيات — مولّد من tools/fin/ties.txt، لا تعدّله باليد */\nwindow.__TMFINT="' + '|'.join(rows) + '";\nwindow.__TMSHT="' + '|'.join(P) + '";\n'
open(OUT, 'w', encoding='utf8').write(js)
print('نهائيات', len(rows), 'ترجيح', len(P), 'حجم', len(js), 'مشاكل', len(bad))
