import json,re,sys
sys.path.insert(0,'.')
import importlib.util
spec=importlib.util.spec_from_file_location('L','leagues.py');L=importlib.util.module_from_spec(spec);spec.loader.exec_module(L)
def key_of(s):
    m=re.match(r'^(\d{4})/(\d{2})$',s.strip());return int(m.group(1))+1 if m else None
def arch(f):
    d=json.load(open('/tmp/arch/JSON/'+f));out={}
    for e in d['editions']:
        k=key_of(e['season']);
        if not k:continue
        items=[]
        for r in e.get('research_sections') or []:
            for b in re.split(r'\n- |^- ',r.get('text','')):
                b=b.strip()
                if not b:continue
                links=re.findall(r'\[([^\]]+)\]\((https?://[^)\s]+)\)',b)
                t=re.sub(r'\[([^\]]+)\]\((https?://[^)\s]+)\)','',b)
                t=re.sub(r'[\s؛،.]+$','',t.split('. ')[0].split('؛ ')[0]).strip(' ()')
                t=re.sub(r'\s+',' ',t)
                if len(t)<15 or len(t)>170:continue
                su=(r.get('source_urls') or [None])[0]
                lk=links[0] if links else ((re.sub(r'^www\.','',su.split('/')[2]),su) if su else None)
                items.append((t,lk))
        out[k]=items[:3]
    return out
def gen(KEY,NAME,SHORT,rows,f,out,LIGHTNAME):
    A=arch(f) if f else {};SR=[];SI={};C={}
    def si(x):
        x=tuple(x)
        if x not in SI:SI[x]=len(SR);SR.append([x[0]+'',x[1]])
        return SI[x]
    for y,w,c,s,rel,ev in rows:
        e=[[t,2 if i==0 else 3,-1] for i,t in enumerate(ev)]
        if rel:e.append(['الهابطين: '+rel,3,-1])
        for t,lk in A.get(y,[]):
            e.append([t,3,si(lk) if lk else -1])
        x={'f':'البطل: '+w,'w':w,'y':f"{y-1}/{str(y)[2:]}",'e':e}
        if c:x['c']=c
        if s:x['s']=s
        C[y]=x
    js=f"""// ================= {NAME} (خفيفة) 1992/93 ← 2025/26 =================
// البطل والمدرب والهداف (والهابطين بالإنجليزي) من الخبرة = مرجحة؛ والغرائب المعلّمة بمصدر من أرشيف ChatGPT.
(function(){{
const SR={json.dumps(SR,ensure_ascii=False,separators=(',',':'))};
const C={json.dumps(C,ensure_ascii=False,separators=(',',':'))};
EDST.{KEY}={{name:{json.dumps(NAME,ensure_ascii=False)},short:{json.dumps(SHORT,ensure_ascii=False)},lab:{{h:'',s:'الهداف'}},ed:lightEd(C,SR,{json.dumps(SHORT,ensure_ascii=False)})}};
EDST.{KEY}.yr=y=>(EDST.{KEY}.ed[y]&&EDST.{KEY}.ed[y].yr)||String(y);
}})();
"""
    open(out,'w').write(js);print(KEY,len(C),sum(len(A.get(y,[])) for y in C),len(SR))
H='/home/user/maktabati/src/history/'
gen('GB1','الدوري الإنجليزي الممتاز','الدوري الإنجليزي',L.PL,'48_pl.json',H+'l_pl.js','')
gen('ES1','الدوري الإسباني','الدوري الإسباني',L.LL,'46_ll.json',H+'l_ll.js','')
gen('IT1','الدوري الإيطالي','الدوري الإيطالي',L.SA,'49_sa.json',H+'l_sa.js','')
gen('L1','الدوري الألماني','الدوري الألماني',L.BL,'45_bl.json',H+'l_bl.js','')
gen('FR1','الدوري الفرنسي','الدوري الفرنسي',L.L1,'47_l1.json',H+'l_l1.js','')
