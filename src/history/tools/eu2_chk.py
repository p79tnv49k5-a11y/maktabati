import re,sys
C={
'2000|0':[r'co-host|jointly|two countries',r'Heysel|King Baudouin'],
'2000|1':[r'penalt(y|ies).{0,200}(miss|saved)|Toldo'],
'2000|2':[r'Spain.{0,40}4.3.{0,40}Yugoslavia|Yugoslavia.{0,40}3.4.{0,40}Spain'],
'2000|3':[r'Portugal.{0,30}3.2.{0,30}England|England.{0,30}2.3.{0,30}Portugal'],
'2000|4':[r'Denmark.{0,200}(no points|without (scoring|a point)|zero)'],
'2000|5':[r'Kluivert.{0,200}Milo.evi|Milo.evi.{0,200}Kluivert'],
'2000|6':[r'world champions.{0,200}(European|Euro)|first (team|nation).{0,80}World Cup.{0,80}(European|Euro)|holders? of (both|the World Cup)'],
'2004|0':[r'opening (match|game).{0,300}final|final.{0,200}opening'],
'2004|1':[r'silver goal'],
'2004|2':[r'1.0.{0,80}(France|Czech)'],
'2004|3':[r'first host'],
'2004|4':[r'Sweden.{0,30}2.2.{0,30}Denmark|Denmark.{0,30}2.2.{0,30}Sweden'],
'2004|5':[r'Ricardo.{0,300}(saved|scored|penalt)'],
'2004|6':[r'Latvia'],
'2008|0':[r'(Austria|Switzerland).{0,200}(eliminated|group stage|knocked out|first time.{0,40}host)'],
'2008|1':[r'Turkey.{0,40}3.2.{0,40}Czech|Czech.{0,40}2.3.{0,40}Turkey'],
'2008|2':[r'Netherlands.{0,30}3.0.{0,30}Italy',r'Netherlands.{0,30}4.1.{0,30}France'],
'2008|3':[r'Hiddink|Russia.{0,30}3.1.{0,30}Netherlands'],
'2008|4':[r'Greece.{0,200}(three|all).{0,40}(defeat|loss|lost)|Greece.{0,30}(0|zero) points'],
'2008|5':[r'(storm|thunderstorm|power|blackout|outage).{0,200}(broadcast|feed|TV|signal)|(broadcast|feed|signal).{0,200}(storm|power)'],
'2008|6':[r'England.{0,200}(fail|did not qualify|failed to qualify)'],
'2024|0':[r'(seven|all).{0,40}(matches|games).{0,200}|15 goals'],
'2024|1':[r'youngest'],
'2024|2':[r'23 seconds|fastest goal'],
'2024|3':[r'Pepe.{0,200}oldest|oldest.{0,200}Pepe',r'Modri.{0,200}oldest|oldest (goal)?scorer'],
'2024|4':[r'Costa.{0,200}(three|3).{0,40}(penalt|save)|saved (all )?three'],
'2024|5':[r'Georgia.{0,200}(debut|first)'],
'2024|6':[r'(consecutive|successive|back-to-back).{0,80}finals?|two (consecutive|successive)'],
'2024|7':[r'six players|shared|Golden Boot'],
}
for k,rxs in C.items():
    y=k[:4];out=[]
    for f in ['w'+y,'u'+y] + (['u2004f'] if y=='2004' else []):
        try:t=open(f+'.txt').read()
        except: continue
        hit=all(re.search(r,t,re.I|re.S) for r in rxs)
        m=re.search(rxs[-1],t,re.I|re.S)
        out.append(f+('✓' if hit else '✗')+(' «'+re.sub(r'\s+',' ',t[max(0,m.start()-60):m.end()+40])[:200]+'»' if hit and m else ''))
    print(k,' || '.join(out))
