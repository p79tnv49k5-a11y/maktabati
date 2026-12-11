# مولّد وحدة خفيفة من أرشيف ChatGPT: light.py JSON KEY 'الاسم' 'المختصر' 'رمز' OUT [norm.json]
import json,sys,re
src,KEY,NAME,SHORT,TMID,OUT=sys.argv[1:7]
NORM=json.load(open(sys.argv[7])) if len(sys.argv)>7 else {}
d=json.load(open(src))
def nm(x):
    x=(x or '').strip()
    return NORM.get(x,x)
def key_of(s):
    m=re.match(r'^(\d{4})\s*[/–-]\s*(\d{2,4})$',s.strip())
    if m:
        a,b=m.groups();return int(b) if len(b)==4 else (int(a[:2])*100+int(b) if int(b)>=int(a[2:]) else (int(a[:2])+1)*100+int(b))
    m=re.match(r'^(\d{4})',s.strip());return int(m.group(1)) if m else None
def lab(s):
    s=s.strip();m=re.match(r'^(\d{4})\s*[/–-]\s*(\d{2,4})$',s)
    return f"{m.group(1)}/{m.group(2)[-2:]}" if m else s
def clean(t):return re.sub(r'\s+',' ',(t or '').replace('‏','')).strip().rstrip('.')
def sc(t):return re.sub(r'(\d)-(\d)',r'\1–\2',t)
ED={};seen=set()
for e in d['editions']:
    k=key_of(e['season'])
    if k is None:continue
    cards=e.get('edition_cards') or []
    if not cards:continue
    p=cards[0].get('parsed_card') or {}
    W,R,F=nm(p.get('champion')),nm(p.get('runner_up')),sc(clean(p.get('final')))
    if not W or W=='UNSURE':continue
    while k in ED:k+=0.5  # ما بصير، بس احتياط
    c=p.get('champion_coach','');c='' if 'UNSURE' in c else clean(c)
    s=p.get('top_scorer','');s='' if 'UNSURE' in s else clean(s)
    h=p.get('host_or_venue','');h='' if 'UNSURE' in h else clean(h)
    ev=[];srcs=[]
    for i,f in enumerate(e.get('historical_facts') or []):
        q=f.get('parsed_fact') or {};t=clean(q.get('fact') or '')
        if not t or len(t)>160:continue
        for n0,n1 in NORM.items():
            if ' ' in n0 and len(n0)>=8:t=t.replace(n0,n1)
        url=q.get('source_link','');sn=clean(q.get('source_name'))
        S=[[sn or 'مصدر',url]] if url.startswith('http') else []
        if S and S[0] not in srcs:srcs.append(S[0])
        dd=bool(re.search(r'تختلف|اختلف|مختلف|خلافًا|تذكر .* بينما|يضع .* في الدقيقة',t))
        o={'t':sc(t),'l':2 if len(ev)<2 else 3,'s':S}
        if dd:o['r']='d'
        if t not in [x['t'] for x in ev]:ev.append(o)
        if len(ev)>=5:break
    st=''
    for r in e.get('research_sections') or []:
        txt=r.get('text') or ''
        lines=[x for x in txt.split('\n') if x.strip()]
        if len(lines)>1 and '|' not in lines[1]:st=clean(lines[1]);break
    if not st:
        for b in e.get('base_records') or []:
            if b.get('story'):st=clean(b['story']);break
    y=lab(e['season'])
    parts=[x.strip() for x in F.split('،')];F0=parts[0];
    if len(parts)>1:h=('، '.join(parts[1:]))
    if F0 and not re.search(r'\d',F0[:3]):F0=F
    m0=re.match(r'^(\d+–\d+)\s*[؛,،]?\s*(.*)$',F0)
    if R and R!='UNSURE' and m0:fin=f"{W} {m0.group(1)} {R}"+(f" ({m0.group(2)})" if m0.group(2) else '')
    elif R and R!='UNSURE':fin=f"{W} على {R}: {F0}"
    else:fin=W
    if not st:st=f"{W} أخذ {SHORT} {y}"+(f" على حساب {R}" if R and R!='UNSURE' else '')+(f" ({F0})" if F0 and F0!='UNSURE' else '')+(f"، والمدرب {c}" if c else '')+'.'
    for n0,n1 in NORM.items():
        if ' ' in n0 and len(n0)>=8:st=st.replace(n0,n1)
    st=sc(st)
    qa=[[f"مين بطل {SHORT} {y}؟",W+(f" (على {R})" if R and R!='UNSURE' else '')]]
    if c:qa.append([f"مين مدرب {W} بطل {SHORT} {y}؟",c])
    fx=[f"البطل: {W}"]+([f"الوصيف: {R}"] if R and R!='UNSURE' else [])+([f"المدرب: {c}"] if c else [])
    o={'h':h,'f':fin,'st':st,'fx':fx,'hk':f"🏆 «{W} {y}»",'qa':qa,'ev':ev,'src':srcs,'yr':y,'vf':' + '.join(dict.fromkeys(x[0] for x in srcs)) or 'من الخبرة'}
    if c:o['c']=c
    if s:o['s']=s
    dis=[x['t'] for x in ev if x.get('r')]
    if dis:o['dis']=dis
    ED[k]=o
SR=[];SI={}
def si(x):
    k=tuple(x)
    if k not in SI:SI[k]=len(SR);SR.append(list(x))
    return SI[k]
C={}
for k,o in ED.items():
    W=o['qa'][0][1].split(' (على ')[0]
    R=o['fx'][1][len('الوصيف: '):] if len(o['fx'])>1 and o['fx'][1].startswith('الوصيف') else ''
    auto=f"{W} أخذ {SHORT} {o['yr']}"
    x={'f':o['f'],'w':W}
    if R:x['r']=R
    for a in ('h','c','s'):
        if o.get(a):x[a]=o[a]
    if not o['st'].startswith(auto):x['st']=o['st']
    if o['yr']!=str(k):x['y']=o['yr']
    x['e']=[[v['t'],v['l']]+([si(v['s'][0])] if v['s'] else [-1])+(['d'] if v.get('r') else []) for v in o['ev']]
    C[k]=x
js=f"""// ================= {NAME} (خفيفة) =================
// مولّدة من أرشيف ChatGPT (Checkpoint 145) بسكربت light.py ومراجعة الأسماء. ترانسفيرماركت: {TMID}. المفتاح = سنة النهائي.
(function(){{
const SR={json.dumps(SR,ensure_ascii=False,separators=(',',':'))};
const C={json.dumps(C,ensure_ascii=False,separators=(',',':'))};
EDST.{KEY}={{name:{json.dumps(NAME,ensure_ascii=False)},short:{json.dumps(SHORT,ensure_ascii=False)},lab:{{h:'النهائي',s:'الهداف'}},ed:lightEd(C,SR,{json.dumps(SHORT,ensure_ascii=False)})}};
EDST.{KEY}.yr=y=>(EDST.{KEY}.ed[y]&&EDST.{KEY}.ed[y].yr)||String(y);
}})();
"""
open(OUT,'w').write(js)
print(KEY,len(ED),min(ED),max(ED),sum(len(x['ev']) for x in ED.values()),sum(1 for x in ED.values() if 'c' in x),sum(1 for x in ED.values() if 'dis' in x))
