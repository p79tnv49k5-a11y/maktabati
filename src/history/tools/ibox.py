import json,re,sys,html
for f in sys.argv[1:]:
    d=json.load(open(f));h=d.get('rawHtml','');t=d['metadata'].get('title','')
    m=re.search(r'<th[^>]*>\s*Relegated\s*</th>\s*<td[^>]*>(.*?)</td>',h,re.S)
    v=re.sub(r'<br\s*/?>',' ; ',m.group(1)) if m else '??'
    v=re.sub(r'<sup.*?</sup>','',v,flags=re.S);v=html.unescape(re.sub(r'<[^>]+>','',v))
    print(t.replace(' - Wikipedia',''),'=>',re.sub(r'\s+',' ',v).strip())
