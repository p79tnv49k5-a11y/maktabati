import re,json
N=r'[^\n]*'
C={
'1971|0':[r'Antoniadis'],'1975|0':[r'Ararat'+N+'Bayern|Bayern'+N+'Ararat'],
'1977|0':[r'Liverpool'+N+'Z.rich|Z.rich'+N+'Liverpool'],'1978|0':[r'Gladbach'+N+'Liverpool|Liverpool'+N+'Gladbach'],
'1979|0':[r'Malm'],'1980|0':[r'Real Madrid'+N+'Hamburger SV'+N+'2-0\s+1-5|Hamburger SV'+N+'Real Madrid'+N+'5-1'],
'1982|0':[r'Aston Villa'+N+'Anderlecht|Anderlecht'+N+'Aston Villa'],'1984|0':[r'Sokol'],
'1987|0':[r'Bayern'+N+'Real Madrid'+N+'4-1'],'1988|0':[r'Real Madrid'+N+'PSV|PSV'+N+'Real Madrid'],
'1993|3':[r'CSKA'+N+'Barcelona|Barcelona'+N+'CSKA'],'1994|1':[r'Manchester United'+N+'Galatasaray'+N+'3-3\s+0-0'],
'1994|3':[r'11-10'],'1995|0':[r'Paris Saint-Germain\s+6\s+6\s+0\s+0'],'1995|5':[r'Barcelona'+N+'Paris|Paris'+N+'Barcelona'],
'1996|4':[r'Spartak Mos\w+\s+6\s+6\s+0\s+0'],'1997|0':[r'Borussia Dortmund'+N+'Manchester United'+N+'1-0\s+1-0'],
'1997|1':[r'Ajax'+N+'Juventus'+N+'2-6|Juventus'+N+'Ajax'+N+'6-2'],'1997|4':[r'Rangers'+N+'Alania'+N+'10-3|Alania'+N+'Rangers'+N+'3-10'],
'1998|2':[r'Ko.ice\s+6\s+0\s+0\s+6'],'1998|3':[r'Bayern'+N+'Dortmund|Dortmund'+N+'Bayern'],
'1999|0':[r'Manchester United'+N+'Juventus'+N+'1-1\s+3-2'],'1999|4':[r'Real Madrid'+N+'Dyn|Dyn'+N+'Real Madrid'],
'2000|2':[r'Chelsea'+N+'Barcelona'+N+'3-1\s+1-5'],'2001|0':[r'Deportivo'+N+'\(\d\)\s*4\s+Paris'],
'2002|0':[r'Barcelona'+N+'Real Madrid'+N+'0-2'],'2002|1':[r'Liverpool'+N+'Leverkusen|Leverkusen'+N+'Liverpool',r'Manchester United'+N+'Leverkusen|Leverkusen'+N+'Manchester United'],
'2003|1':[r'(Milan'+N+'Internazionale|Internazionale'+N+'Milan)'+N+'0-0\s+1-1'],
'2004|0':[r'Milan'+N+'Deportivo'+N+'4-1\s+0-4'],'2004|1':[r'Monaco\s+\(\d\)\s*8\s+Deportivo'],
'2004|3':[r'Chelsea'+N+'Arsenal|Arsenal'+N+'Chelsea'],'2004|4':[r'(Real Madrid'+N+'Monaco|Monaco'+N+'Real Madrid)'+N+'5-5'],
'2005|0':[r'Chelsea'+N+'Liverpool'+N+'0-0\s+0-1',r'Luis Garc.a 4\]'],'2005|1':[r'flare'],
'2005|3':[r'Werder'+N+'Lyonnais'+N+'2-10'],'2005|4':[r'Milan'+N+'Internazionale'+N+'5-0'],
'2006|2':[r'Benfica'+N+'Liverpool|Liverpool'+N+'Benfica'],'2006|3':[r'Artmedia'+N+'Celtic'+N+'5-0|Artmedia'+N+'\(\d\)\s*5\s+Celtic'],
'2006|4':[r'Villarreal'+N+'Arsenal|Arsenal'+N+'Villarreal'],'2006|6':[r'Riquelme'],
'2007|0':[r'Roma'+N+'Manchester United'+N+'2-1\s+1-7'],'2007|3':[r'Levski'+N+'\s6\s+0\s+0\s+6'],
'2007|4':[r'Barcelona'+N+'Liverpool'+N+'1-2\s+1-0'],'2008|0':[r'Riise'],'2008|1':[r'Scholes'],
'2008|2':[r'Liverpool'+N+'\(\d\)\s*8\s+Be.ikta'],'2009|1':[r'Liverpool'+N+'Chelsea'+N+'1-3\s+4-4|Chelsea'+N+'Liverpool'+N+'3-1\s+4-4'],
'2009|2':[r'Barcelona'+N+'Bayern'+N+'4-0'],'2009|3':[r'Sporting'+N+'Bayern'+N+'1-12'],
'2010|0':[r'Barcelona'+N+'\(\d\)\s*4\s+Arsenal'],'2010|2':[r'Maccabi Haifa\s+6\s+0\s+0\s+6'],
'2010|4':[r'Internazionale'+N+'Barcelona'+N+'3-1'],'2011|1':[r'Internazionale'+N+'\(\d\)\s*2\s+\w*\s*Schalke'],
'2011|4':[r'Internazionale'+N+'Schalke'+N+'3-7'],'2011|2':[r'Bale'],
'2012|2':[r'Napoli'+N+'Chelsea'+N+'3-1\s+1-4'],'2012|4':[r'(Lyonnais'+N+'APOEL|APOEL'+N+'Lyonnais)'+N+'p'],
'2012|5':[r'Basel'+N+'Bayern'+N+'1-0\s+0-7'],'2012|1':[r'Bayern'+N+'Real Madrid'+N+'2-1\s+1-2'],
'2013|0':[r'Bayern'+N+'Barcelona'+N+'4-0\s+3-0'],'2013|1':[r'Lewandowski \d+, \d+, \d+, \d+'],
'2013|2':[r'M.laga'+N+'Dortmund'+N+'0-0\s+2-3'],'2013|5':[r'Nordsj'],
'2014|0':[r'Real Madrid'+N+'Bayern'+N+'1-0\s+4-0'],'2014|4':[r'Schalke'+N+'Real Madrid'+N+'1-6'],
'2015|0':[r'Luiz Adriano'],'2015|2':[r'Juventus'+N+'Real Madrid'+N+'2-1\s+1-1'],
'2015|6':[r'Atl.tico'+N+'Real Madrid|Real Madrid'+N+'Atl.tico'],'2016|1':[r'Wolfsburg'+N+'Real Madrid'+N+'2-0\s+0-3'],
'2016|5':[r'8-7p|7-8p'],'2017|0':[r'Paris Saint-Germain'+N+'Barcelona'+N+'4-0\s+1-6'],
'2017|4':[r'Manchester City'+N+'Monaco'+N+'5-3\s+1-3'],'2017|5':[r'Bayern'+N+'Arsenal'+N+'5-1\s+5-1'],
'2018|0':[r'Barcelona'+N+'Roma'+N+'4-1\s+0-3'],'2018|2':[r'Buffon'],'2018|3':[r'Benfica\s+6\s+0\s+0\s+6'],
'2018|4':[r'Maribor\s+\(\d\)\s*0\s+Liverpool'],'2018|5':[r'Liverpool'+N+'Manchester City'+N+'3-0\s+2-1'],
'2019|0':[r'Ajax'+N+'Real Madrid'+N+'1-2\s+4-1',r'Ajax'+N+'Juventus|Juventus'+N+'Ajax'],
'2019|2':[r'Manchester United'+N+'Paris'+N+'0-2\s+3-1'],'2020|0':[r'Lyon'+N+'Juventus',r'Manchester City'+N+'Lyon|Lyon'+N+'Manchester City'],
'2020|3':[r'Bayern M.nchen\s+6\s+6\s+0\s+0'],'2021|0':[r'Barcelona'+N+'Paris'+N+'1-4'],
'2022|0':[r'Real Madrid\s+\(\d\)\s*1\s+\w*\s*Sheriff'],'2022|2':[r'Villarreal'+N+'Juventus|Juventus'+N+'Villarreal',r'Villarreal'+N+'Bayern|Bayern'+N+'Villarreal'],
'2023|0':[r'Real Madrid'+N+'Manchester City'+N+'1-1\s+0-4'],'2023|1':[r'Milan'+N+'Internazionale|Internazionale'+N+'Milan'],
'2023|6':[r'Rangers\s+6\s+0\s+0\s+6'],'2024|1':[r'Real Madrid'+N+'Manchester City'+N+'3-3\s+1-1'],
'2024|2':[r'Dortmund'+N+'Paris'+N+'1-0\s+1-0'],'2025|0':[r'Barcelona'+N+'Internazionale'+N+'3-3\s+3-4'],
'2025|4':[r'Brest'+N+'Paris'+N+'0-3\s+0-7'],
}
ok=[];bad=[]
for k,rx in C.items():
    y=k.split('|')[0]
    try:t=open(f'/home/user/work/wc/ec/{y}.txt').read().replace('\\\n','\n')
    except: bad.append(k+' nofile');continue
    t=re.sub(r'[ \t]+',' ',t)
    r=[bool(re.search(x,t)) for x in rx]
    (ok if all(r) else bad).append(k if all(r) else k+str(r))
MAN=['1956|0','1957|0','1957|1','1959|0','1960|0','1960|1','1961|0','1962|0','1963|0','1966|0','1968|0','1969|0','1970|0','1973|0']
json.dump(ok+MAN,open('/home/user/work/wc/v/clok.json','w'))
print(len(ok),len(MAN));print(bad)
