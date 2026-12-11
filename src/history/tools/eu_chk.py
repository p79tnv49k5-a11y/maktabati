import re,json
def S(a,x,b,y):
    N=r'[^\n]{0,25}?'
    return rf'{a}{N}{x}-{y}{N}{b}|{b}{N}{y}-{x}{N}{a}'
C={
'1960|1':[r'spain[^\n]*(withdr|refus)|(withdr|refus)[^\n]*spain'],
'1960|3':[S('Yugoslavia',5,'France',4)],'1960|4':[r'toss|lots'],
'1964|0':[S('Luxembourg',2,'Netherlands',1),r'Denmark[^\n]*Luxemb|Luxemb[^\n]*Denmark'],
'1964|2':[r'Greece[^\n]*(withdr|Albania)|Albania[^\n]*Greece'],
'1968|0':[r'Italy progresses on coin toss'],'1968|1':[S('Italy',1,'Yugoslavia',1),S('Italy',2,'Yugoslavia',0)],
'1972|2':[r'1[.,]?659'],
'1976|1':[r'Panenka'],
'1980|2':[r'tear ?gas'],'1980|3':[S('Italy',1,'England',0)],
'1984|1':[S('Spain',1,'(West )?Germany',0)],'1984|3':[r'Le Roux'],
'1988|0':[S('Republic of Ireland|Ireland|Eire',1,'England',0)],'1988|2':[S('Netherlands|Holland',0,'(USSR|Soviet Union)',1)],
'1992|1':[r'CIS|Commonwealth'],'1996|3':[S('England',4,'Netherlands',1)],
'2012|1':[r'Torres'],'2016|1':[S('Iceland',2,'England',1)],'2016|3':[r'Hungary'],
'2020|2':[r'own goal|og\b'],
}
ok=[];bad=[]
for k,rx in C.items():
    y=k.split('|')[0]
    try:t=re.sub(r'[ \t]+',' ',open(f'/home/user/work/wc/eu/{y}.txt').read())
    except: bad.append(k+' nofile');continue
    r=[bool(re.search(x,t,re.I)) for x in rx]
    (ok if all(r) else bad).append(k if all(r) else k+str(r))
json.dump(ok,open('/home/user/work/wc/v/euok.json','w'));print(len(ok),bad)
