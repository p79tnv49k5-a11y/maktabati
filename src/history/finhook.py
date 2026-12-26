# ===== 🏆 ربط تصليح النهائيات وعدد الألقاب وهداف كل موسم بكل المكتبة (finhook.py، 25/12) =====
# build_hist.py بينادي apply(s) بعد 🆔 وقبل 🔤. كل استبدال بيتأكد من عدده: إذا النص تغيّر بالمكتبة، البناء بيوقف وبيحكي وين.
# الملفات: finties.js + finfix.js + statfix.js (أول المكتبة)، genfin.js + genhist.js + gentour.js (جوّا تحدي 30)، clubrec.js (أرقام الأندية).
import re


def rd(n):
    return open('mod/' + n, encoding='utf8').read()


class Src:
    def __init__(self, s):
        self.s = s
        self.n = 0

    def rep(self, a, b, cnt=1):
        c = self.s.count(a)
        assert c == cnt, ('finhook', c, cnt, a[:160])
        self.s = self.s.replace(a, b)
        self.n += c

    def cut(self, a, b, new):
        """من أول a لقبل b (أول b بعدها) ← new"""
        assert self.s.count(a) == 1, ('finhook cut', self.s.count(a), a[:120])
        i = self.s.index(a)
        j = self.s.index(b, i + len(a))
        self.s = self.s[:i] + new + self.s[j:]
        self.n += 1

    def free(self, *names):
        """أسماء الدوال الجديدة لازم تكون مش مستعملة بمكان ثاني (آخر تعريف بيغلب بدون ما يحكي)"""
        for n in names:
            m = re.search(r'(?:function\s+|const\s+|let\s+|var\s+)' + re.escape(n) + r'(?![\w$])', self.s)
            assert not m, ('finhook اسم مستعمل', n, self.s[max(0, m.start() - 40):m.start() + 80])


def q30(x):
    """تحدي 30"""
    rep, cut = x.rep, x.cut
    x.free('TSPL', 'ttFrom', 'cutT', 'eachW', 'HBEST', 'TKL', 'TK_DONE', 'histReset', 'tkPut', 'tkOf', 'tourTop', 'kingQ', 'lgTag', 'fnTag', 'tieTx', 'edS', 'EDSN',
           'cntAr', 'ERFL', 'TTC', 'erfPut', 'erfOf', 'titlesFor', 'genTitles', 'finYS', 'finImgs')
    # --- ملفات كاملة مكان القديمة ---
    head, tail = rd('gentour.js').split('/*@BODY@*/\n')
    body1, body2 = tail.split('/*@END@*/\n')
    cut('function genFinals(B,o,code){', '// --- المسيرات ---', rd('genfin.js') + '\n')
    cut('function genHist(data,C,add){', 'function genTour(B,data,finKeys)', rd('genhist.js') + head)
    cut('  const isFinBoth=finKeys.has(', '  // الأدوار: مين وصل\n', body1)
    cut('  // الهدافين\n', '  try{genSeasonPat(add,ms,C,S,dk,GRP,isLg,champ&&champ.name)}catch(e){}', body2)
    # --- سنة النسخة وتاريخ النهائي (دايمًا يوم/شهر) ---
    rep("function fYear(F){const y=fYear0(F);if(y>=2021&&y<=2023&&F&&/للأندية|club world/i.test(F._C||'')){const mo=fMonth(F.date);if(mo&&mo<=4)return y-1}return y}",
        "function fYear(F){return window.__TMFINY(F,F&&F._C)||fYear0(F)}")
    rep("function finEdY(F,C){const y=fYear0(F);if(!y)return y;if(/للأندية|club world/i.test((C||'')+' '+((F&&F._C)||''))&&y>=2021&&y<=2023){const mo=fMonth(F.date);if(mo&&mo<=4)return y-1}return y}",
        "function finEdY(F,C){return window.__TMFINY(F,C||(F&&F._C))||fYear0(F)}")
    rep("if(m)return +m[1]>12?+m[2]:+m[1];return 0}", "if(m)return +m[2]>12?+m[1]:+m[2];return 0}")
    rep("if(m)day=+m[1]>12?+m[1]:+m[2]}", "if(m)day=+m[2]>12?+m[2]:+m[1]}")
    cut("function fSeasonY(F,nt){", "function tieWin(ms){",
        "function fSeasonY(F,nt){const d=window.__TMDT3(F&&F.date);let y=d.y,m=d.m;if(!y)y=fYear0(F);if(y===2020&&(m===7||m===8)&&/^(20)?19\\/20$/.test(T(F.season)))return nt?y:2019;return y?(nt?y:!m||m<7?y-1:y):0}\n")
    # موسم 2019/20 خلص بـ7 و8/2020 (كورونا): باريس وبايرن بنهائي الأبطال مش تشكيلة الموسم اللي بعده
    rep("function mYear(m,nt){", "function mYear(m,nt,cv){")
    rep("return nt?Y:(M>=7?Y:Y-1)}", "return nt?Y:(M>=7&&!(cv&&Y===2020&&M<9)?Y:Y-1)}")
    # --- اسم النسخة: زي ما الناس بتسمّيها (كأس العالم للأندية 12/2008 = 2008 مش «2009») ---
    rep("function yKey(y){y=String(y||'');", "/* رقم الموسم عند ترانسفيرماركت مش دايمًا سنة النسخة */\nconst EDSN={KLUB:y=>y>=2005&&y<=2023?y:0,AFCN:y=>y===2021||y===2023?y:0,CHAN:y=>y===2020||y===2022||y===2024?y:0,EURO:y=>y===2020?y:0,AGUC:y=>[1998,2003,2004,2010].includes(y)?y:0,WEPO:y=>y+1,FIC1:y=>y};\n"
        "function edS(meta){meta=meta||{};const s=+meta.season,f=EDSN[String(meta.id||'')],y=f&&s?f(s):0;return y?String(y):fullS(meta.seasonLabel||meta.season||'',meta.season)}\nfunction yKey(y){y=String(y||'');")
    rep("fullS(meta.seasonLabel||meta.season||'',meta.season);if(/^", "edS(meta);if(/^")
    rep("fullS(meta.seasonLabel||meta.season||'',meta.season)||String(meta.season||'')", "edS(meta)||String(meta.season||'')")
    rep("fullS(d.meta.seasonLabel||d.meta.season||'',d.meta.season)", "edS(d.meta)", 2)
    rep("const S=fullS(m.seasonLabel||m.season||'',m.season);let o=C.get(ci.key)", "const S=edS(m);let o=C.get(ci.key)")
    # --- النتيجة ومين تأهل ---
    rep("function sc(m){const f=m&&m.score&&m.score.ft;", "function sc(m){const f=m&&m.score&&!m.score.ftU&&m.score.ft;")
    cut("function tieWin(ms){", "async function squads(prog)", "function tieWin(ms){const t=window.__TMTIE(ms);return t&&t.w?[t.W.name,t.L.name]:null}\n")
    rep("const RND=[[/^final$|^finale$|^final\\b/i,'النهائي',9,'نهائي'],", "const RND=[[/^final round$/i,'المجموعة النهائية',0,'المجموعة النهائية من'],[/^final$|^finale$|^final\\b/i,'النهائي',9,'نهائي'],")
    rep("const t=T(m.round||'');return{k:'X:'+t,l:t||'بدون دور',o:0,s:900}}", "const t=T(m.round||'');return{k:'X:'+t,l:r.a||t||'بدون دور',o:0,s:900}}")
    rep("(r.p!=null?' ('+r.p+' نقطة)':'')", "(r.p!=null?' ('+cntAr(r.p,'p')+')':'')")
    # الأحدث بيغلب (ovr:2)، والقديم (ovr:1) زي ما كان
    rep("if(!(n0&&n0===n1))o.qs[j]=q}}return}", "if(q.ovr===2||!(n0&&n0===n1))o.qs[j]=q}}return}")
    # --- ترتيب التجهيز: قوائم الأبطال والهدافين قبل الأسئلة ---
    rep("async function build(prog){const B=Bank();imgReset();", "async function build(prog){const B=Bank();imgReset();histReset();")
    rep("  prog('⏳ بقرأ النهائيات…');let finKeys=new Set();", "  PNAMES=null;try{await natcProf()}catch(e){}try{st.names=await pitchFull(prog)}catch(e){}\n  prog('⏳ بقرأ النهائيات…');let finKeys=new Set();")
    rep("Object.values(o.finals||{}).forEach(F=>{if(F&&F.W)finKeys.add(T(o.name||c.name)+'|'+fYear(F))});genFinals(B,o,c.code);",
        "const FC=T(o.name||c.name);Object.values(o.finals||{}).forEach(F=>{if(!F||!F.W||F.np)return;finKeys.add(FC+'|'+(window.__TMFINY(F,FC)||fYear(F)));finKeys.add('#'+F.id);if(!F.lgx)(F.legs||[]).forEach(l=>{if(l&&l.id)finKeys.add('#'+l.id)})});genFinals(B,o,c.code);")
    rep("PAGG=new Map();PNAMES=null;try{await natcProf()}catch(e){}try{st.names=await pitchFull(prog)}catch(e){}prog('⏳ بقرأ مكتبة البطولات…');", "PAGG=new Map();prog('⏳ بقرأ مكتبة البطولات…');")
    rep("try{(v&&v.data&&v.data.matches||[]).forEach(m=>{if(!m)return;(m.goals||[]).forEach(g=>{if(g){full(g.p);full(g.a)}});", "try{erfPut(v&&v.data);tkPut(v&&v.data)}catch(e){}try{(v&&v.data&&v.data.matches||[]).forEach(m=>{if(!m)return;(m.goals||[]).forEach(g=>{if(g){full(g.p);full(g.a)}});")
    # --- الكلين شيت ---
    rep("A({k:'b',v:1,q:'مين أكثر حارس حافظ على نظافة شباكه (كلين شيت) بتاريخ '+C+'؟'", "if(tp.length<=4)A({k:'b',v:1,q:'مين أكثر حارس حافظ على نظافة شباكه (كلين شيت) بتاريخ '+C+'؟'")
    rep("' حراس كلين شيت بتاريخ '+C,L:L.slice(0,20).map(", "' حراس كلين شيت بتاريخ '+C,L:cutT(L,20,25).map(")
    # --- أنماط الموسم: تواريخ وعدد بالعربي ---
    rep("+(m0.date?' — '+T(m0.date):'')+' · '+src})}}", "+(m0.date?' — '+arDate(m0.date):'')+' · '+src})}}")
    rep("x:unb[0].w+' فوز و'+unb[0].d+' تعادل · '+src}", "x:unb[0].w+' فوز و'+unb[0].d+' تعادل · '+src}")
    rep("x:nw[0].p+' مباراة · '+src})}", "x:cntAr(nw[0].p,'j')+' · '+src})}")
    rep("x:T(bd[0].m.round)+(bd[0].m.date?' — '+T(bd[0].m.date):'')}", "x:[bd[0].m.round&&rnd2(bd[0].m.round).o?rnd2(bd[0].m.round).a:'',bd[0].m.date?arDate(bd[0].m.date):''].filter(Boolean).join(' — ')}")
    rep("a:res(bt[0].m),x:mt+' أهداف'}", "a:res(bt[0].m),x:cntAr(mt,'g')}")


def squads(x):
    """قوائم الأبطال والزملاء: كل نسخة لحالها (بايرن 2019/20 وتشيلسي 2020/21 كانوا مخلوطين)"""
    rep = x.rep
    rep("const ms=(d.matches||[]).filter(m=>m&&m.home&&m.away);\n    /* مباراة بدون تاريخ:", "const cv=/^(20)?19\\/20$/.test(S);const ms=(d.matches||[]).filter(m=>m&&m.home&&m.away);\n    /* مباراة بدون تاريخ:")
    rep("const yy=mYear(m,isNT(t.name))||", "const yy=mYear(m,isNT(t.name),cv)||")
    rep("const dy=mm?mYear(mm,nt):0;const y2=dy||y;const S2=dy&&dy!==y?(nt?String(dy):dy+'/'+String(dy+1).slice(2)):S;const key=C+'|'+res+'|'+ckey(team)+'|'+y2;",
        "const dy=mm?mYear(mm,nt,cv):0;const y2=dy||y;const S2=S;const key=C+'|'+res+'|'+ckey(team)+'|'+S;")
    rep("Object.values(o.finals||{}).forEach(F=>{if(!F)return;const y=fYear(F);[['W',F.W],['R',F.R]].forEach(([res,S])=>{if(!S||!S.name)return;const gy=",
        "Object.values(o.finals||{}).forEach(F=>{if(!F||F.np)return;const y=window.__TMFINY(F,C)||fYear(F),Sf=finYS(F,y);[['W',F.W],[F.sh?'W':'R',F.R]].forEach(([res,S])=>{if(!S||!S.name)return;const gy=")
    rep("if(!ACH.some(a=>a.comp===C&&a.y&&Math.abs(a.y-y)<=1&&a.res===res&&ckey(a.team)===ckey(S.name)))ACH.push({comp:C,y,S:String(y),team:S.name,res,P});else{const a=ACH.find(a=>a.comp===C&&Math.abs(a.y-y)<=1&&a.res===res&&ckey(a.team)===ckey(S.name));P.forEach((n,id)=>a.P.set(id,n))}",
        "const a=ACH.find(a=>a.comp===C&&a.res===res&&a.S===Sf&&ckey(a.team)===ckey(S.name));if(a)P.forEach((n,id)=>a.P.set(id,n));else ACH.push({comp:C,y:gy,S:Sf,team:S.name,res,P})")
    # قوائم النهائيات: اللي لعب فعلًا (أساسي أو نزل بديل)، وبدون نهائي ما انلعب
    rep("Object.values(o.finals).forEach(F=>{if(!F)return;const y=fYear(F);[['W',F.W],['R',F.R]].forEach(([res,S])=>{", "Object.values(o.finals).forEach(F=>{if(!F||F.np||F.aw)return;const y=window.__TMFINY(F,C)||fYear(F);[['W',F.W],[F.sh?'W':'R',F.R]].forEach(([res,S])=>{")
    rep("t.ys.push(y);(S.players||[]).forEach(p=>{if(!p||!p.name)return;const id=String(p.id||p.name);", "t.ys.push(y);(S.players||[]).forEach(p=>{if(!p||!p.name||!(p.role==='S'||p.on||!p.role))return;const id=String(p.id||p.name);")
    rep("const k=a.comp+'|'+a.y+'|'+a.res;let g=G2.get(k)", "const k=a.comp+'|'+(a.S||a.y)+'|'+a.res;let g=G2.get(k)")
    rep("y:String(a.y),q,L:[...g.P.values()].map(nm)", "y:String(yKey(a.S)||a.y),q,L:[...g.P.values()].map(nm)")
    # 🧭 درّب على موسم ودور
    rep("if(t.ms.length>1)t.ms.forEach((m,i)=>legOf.set(m,i?' (الإياب)':' (الذهاب)'))});", "const TI=t.ms.length>1&&window.__TMTIE(t.ms);if(TI)TI.ms.forEach((m,i)=>legOf.set(m,{t:lgTag(TI.k,TI.ms.length,i),f:fnTag(TI.k,TI.ms.length,i)}))});")
    rep("const lbl=r.o===9?'نهائي':r.lp?'الجولة '+m.lpmd+' من مرحلة الدوري —':r.l;const tag=lbl+' '+C+' '+S+(legOf.get(m)||'');",
        "const lo=legOf.get(m),lbl=r.o===9?(lo?lo.f:'نهائي'):r.lp?'الجولة '+m.lpmd+' من مرحلة الدوري —':r.l;const tag=lbl+' '+C+' '+S+(r.o===9||!lo?'':lo.t);")
    rep("const parts=t.ms.map(m=>{const f=sc(m);return f?nm(m.home.name)+' '+SCO(f[0],f[1])+' '+nm(m.away.name):''}).filter(Boolean).join(' · ');\n",
        "const TI=window.__TMTIE(t.ms),px=TI.h==='pen'?(TI.pen?'ترجيح '+SCO(Math.max(TI.pen[0],TI.pen[1]),Math.min(TI.pen[0],TI.pen[1]))+' لـ'+nm(w[0]):'انحسمت بالترجيح'):TI.h==='away'?'وحسمها هدف برّا الأرض':'';const parts=TI.ms.map(m=>{const f=sc(m);return f?nm(m.home.name)+' '+SCO(f[0],f[1])+' '+nm(m.away.name):''}).concat(px).filter(Boolean).join(' · ');\n")


def bell(x):
    """قصة لاعب، الجرس، الأنماط"""
    rep, cut = x.rep, x.cut
    # --- قصة لاعب: لحظات النهائيات باسم المباراة اللي صارت فيها ---
    rep("Object.values(o.finals||{}).forEach(F=>{if(!F||!F.W||!F.R)return;const tag='نهائي '+C+' '+fYear(F);",
        "Object.values(o.finals||{}).forEach(F=>{if(!F||!F.W||!F.R||F.np)return;const Y9=window.__TMFINY(F,C)||fYear(F),tag='نهائي '+C+' '+Y9,U9=window.__TMFINL(F),tg=e=>(U9.find(u=>u.i===(+(e&&e.lg)||1))||U9[0]).t+' '+C+' '+Y9;")
    rep("if(id&&p.cap&&p.role==='S')add(id,6,'cap','كان كابتن '+nm(S.name)+' بـ'+tag)}));", "if(id&&p.cap&&p.role==='S')add(id,6,'cap','كان كابتن '+nm(S.name)+' بـ'+tg())}));")
    rep("'سجّل'+(e.pen?' من ركلة جزاء':'')+' بـ'+tag+(s?' مع '+nm(s):'')", "'سجّل'+(e.pen?' من ركلة جزاء':'')+' بـ'+tg(e)+(s?' مع '+nm(s):'')")
    rep("+(e.causeT==='hand'?' (لمسة يد)':'')+' بـ'+tag)}", "+(e.causeT==='hand'?' (لمسة يد)':'')+' بـ'+tg(e))}")
    rep("if(id)add(id,5,'fass','صنع هدف بـ'+tag)}", "if(id)add(id,5,'fass','صنع هدف بـ'+tg(e))}")
    rep("if(id)add(id,4,'fmiss','ضيّع ركلة جزاء بـ'+tag)}", "if(id)add(id,4,'fmiss','ضيّع ركلة جزاء بـ'+tg(k))}")
    # --- أسئلة الجرس من تاريخ النهائيات ---
    a = "    const L=Object.values(o.finals||{}).filter(F=>F&&F.W&&F.R&&F.W.name&&F.R.name&&fYear(F)).sort((a,b)=>fYear(a)-fYear(b));if(L.length<3)continue;\n"
    b = "      if(f.n>=3)add(f.first.F,{k:'b',c:'أول نهائي',v:3,q:'كم نهائي لعب '+nt+nm(f.team)+' بـ'+C+'؟',a:f.n+' — فاز بـ'+f.w+' وخسر '+(f.n-f.w)})})}}}catch(e){}\n"
    assert x.s.count(b) == 1, ('finhook bell', x.s.count(b))
    cut(a, b, """    const TT=titlesFor(c.code,C,o),FY=F=>window.__TMFINY(F,C)||fYear(F);const L=(TT?TT.fin:Object.values(o.finals||{}).filter(F=>F&&!F.np&&F.W&&F.R)).filter(F=>F.W.name&&F.R.name&&FY(F)).sort((a,b)=>FY(a)-FY(b));if(L.length<3)continue;
    /* «قبلها مين» و«أول لقب» من قايمة الأبطال الكاملة، و«أول نهائي» بس لما كل النهائيات محفوظة */
    const add=(F,q)=>{B.add(dk,C,'comp',Object.assign({y:finYS(F,FY(F)),g:'F|'+c.code+'|'+F.id,r:9,big:1},q));n++};const fst=new Map(),kk=S=>TT?TT.key(S.id,S.name):ckey(S.name);
    L.forEach((F,i)=>{const y=FY(F),P=L[i-1];
      if(P&&!F.sh&&!P.sh&&TT){const pv=TT.prev(y);if(pv.length===1&&pv[0].k===kk(P.W)&&pv[0].y===FY(P)&&pv[0].k!==kk(F.W))add(F,{k:'b',c:'قبلها مين',v:2,q:'مين آخر فريق فاز بـ'+C+' قبل '+nm(F.W.name)+' ('+y+')؟',a:nm(P.W.name)+' ('+FY(P)+')',x:P.aw?'':'وغلب بالنهائي '+nm(P.R.name)})}
      if(F.sh)return;[['W',F.W,F.R],['R',F.R,F.W]].forEach(([res,S,O])=>{const k=kk(S);const f=fst.get(k)||{S,team:S.name,n:0,w:0,first:null};f.n++;if(!f.first)f.first={F,res,vs:O.name,y};if(res==='W'){f.w++;if(!f.won)f.won={F,vs:O.name,y}}else if(!f.lost)f.lost={F,vs:O.name,y};fst.set(k,f)})});
    fst.forEach(f=>{const nt=isNT(f.team)?'منتخب ':'',all=!!(TT&&TT.full);
      if(f.lost&&all&&!f.lost.F.aw)add(f.lost.F,{k:'b',c:'أول نهائي',v:3,q:f.first.res==='R'?'ضد مين خسر '+nt+nm(f.team)+' أول نهائي إله بـ'+C+'؟':'ضد مين خسر '+nt+nm(f.team)+' أول مرة بنهائي '+C+'؟',a:nm(f.lost.vs)+' ('+f.lost.y+')'});
      if(f.won&&f.n>=2&&TT&&TT.first(f.S)===f.won.y&&!f.won.F.aw)add(f.won.F,{k:'b',c:'أول نهائي',v:2,q:'ضد مين فاز '+nt+nm(f.team)+' بأول لقب إله بـ'+C+'؟',a:nm(f.won.vs)+' ('+f.won.y+')'});
      if(all)""")
    # مين أقصى مين عبر المواسم: كيف انحسمت
    rep("const last=t.ms.slice().sort((a,b)=>String(a.date).localeCompare(String(b.date)))[t.ms.length-1];const pens=Array.isArray(last.shootout)&&last.shootout.length>0;",
        "const TI=window.__TMTIE(t.ms),last=TI.last;const pens=TI.h==='pen';")
    # --- الأنماط ---
    rep("for(const [C,o,code] of FL){const L=Object.values(o.finals||{}).filter(F=>F&&F.W&&F.R&&F.W.name).sort((a,b)=>fYear(a)-fYear(b));if(L.length<5)continue;const y0=",
        "for(const [C,o,code] of FL){const TT=titlesFor(code,C,o),L=(TT?TT.fin:Object.values(o.finals||{}).filter(F=>F&&!F.np&&F.W&&F.R&&F.W.name)).slice().sort((a,b)=>finEdY(a,C)-finEdY(b,C));if(L.length<5)continue;L.forEach(F=>{if(!F._C)try{Object.defineProperty(F,'_C',{value:C,writable:true,configurable:true,enumerable:false})}catch(e){}});const y0=")
    rep("const fromStart=FIRST[code]&&y0<=FIRST[code]+1,noGap=QUAD.test(code)||ys.size>=(y1-y0+1)*.93,", "const fromStart=!!(TT&&TT.full),noGap=!!TT,")
    rep("[F.W,F.R].forEach(S=>(S.players||[]).filter(p=>p&&p.role==='S'&&y>=2010).forEach(p=>put(ST,p,y)))});", "if(F.sh)(F.R.players||[]).filter(played).forEach(p=>{put(W,p,y);put(WC,p,F.R.name)});[F.W,F.R].forEach(S=>(S.players||[]).filter(p=>p&&p.role==='S'&&y>=2010).forEach(p=>put(ST,p,y)))});")
    rep("(F.R.players||[]).filter(played).forEach(p=>{put(R,p,y);if(p.nat)", "(F.R.players||[]).filter(played).forEach(p=>{if(!F.sh)put(R,p,y);if(p.nat)")
    rep("const wn=L.filter(F=>finEdY(F,C)>=1990).map(F=>finEdY(F,C)+': '+nm(F.W.name));", "const wn=TT?TT.L.filter(x=>x.y>=1990).map(x=>x.y+': '+nm(x.n)):L.filter(F=>finEdY(F,C)>=1990).map(F=>finEdY(F,C)+': '+nm(F.W.name)+(F.sh?' و'+nm(F.R.name):''));")
    rep("const f=A[0],l=A[A.length-1];\n      if(A.length>=1){add(3,", "const f=A[0],l=A[A.length-1],gT=TT.by.get(TT.key(l.W.id,l.W.name)),okL=TT.last(l.W)===fYear(l),okF=TT.first(f.W)===fYear(f),okA=!!gT&&gT.ys.length===A.length;\n      if(okL&&!l.sh){add(3,")
    rep("if(fromStart&&A.length>=2)add(3,{k:'b',c:'أول · آخر · الوحيد',v:2,q:'إمتى أول مرة فاز '", "if(okF&&!f.sh&&A.length>=2)add(3,{k:'b',c:'أول · آخر · الوحيد',v:2,q:'إمتى أول مرة فاز '")
    rep("const co=A.filter(F=>F.W.coach);if(co.length===A.length){const c0=co[0];if(fromStart)add(3,", "const co=A.filter(F=>F.W.coach);if(co.length===A.length&&okA&&!A.some(F=>F.sh)){const c0=co[0];add(3,")
    rep("const cs=[...new Set(co.map(F=>F.W.coach))];if(fromStart&&cs.length===1", "const cs=[...new Set(co.map(F=>F.W.coach))];if(cs.length===1")
    rep("if(fresh&&noGap){let last=null;for(let i=1;i<L.length;i++)if(L[i].W.name===L[i-1].W.name&&fYear(L[i])===fYear(L[i-1])+1)last=L[i];if(last)add(3,{k:'b',c:'أول · آخر · الوحيد',v:2,q:'مين آخر فريق فاز بـ'+C+' مرتين ورا بعض؟',a:nm(last.W.name)+' ('+(fYear(last)-1)+' و'+fYear(last)+')',x:src})}",
        "if(fresh&&noGap){let last=null,l0=null;TT.L.forEach(x=>{const p=TT.prev(x.y);if(p.length===1&&p[0].k===x.k&&TT.L.filter(z=>z.y===x.y).length===1){last=x;l0=p[0]}});if(last)add(3,{k:'b',c:'أول · آخر · الوحيد',v:2,q:'مين آخر فريق فاز بـ'+C+' مرتين ورا بعض؟',a:nm(last.n)+' ('+l0.y+' و'+last.y+')',x:src})}")
    rep("L.map(F=>[F.W.name,F.R.name].sort().join('|')).forEach(k=>pc[k]=(pc[k]||0)+1);", "L.map(F=>[F.W.name,F.R.name].sort().join('|')).forEach(k=>pc[k]=(pc[k]||0)+1);")


def records(x):
    """🏛 أرقام الأندية: صاحب الرقم الحقيقي (clubrec.js)، والمسجّل بترانسفيرماركت مكتوب إنه مسجّل"""
    rep = x.rep
    x.free('recTop')
    rep("async function genRecords(B){const D=await recDB();", """/* أول القايمة: إذا ترانسفيرماركت ناقص (لاعبين قدام) بنجيب صاحب الرقم الحقيقي. part = القايمة نفسها ناقصة */
function recTop(r,f,nt){const t=(r[f]||[])[0];if(!t)return null;const w=f==='goals'?'g':'j',X=nt?null:window.__TMCRX(r,f);
  if(X&&!X.same)return{p:{name:X.n,st:'ret',[f]:X.v},a:nm(X.n)+' ('+cntAr(X.v,w)+')',x:'ترانسفيرماركت ناقصه مباريات القدام، وأول قايمته '+nm(t.name)+' ('+t[f]+')',part:'صاحب الرقم الحقيقي: '+nm(X.n)+' ('+X.v+')، وترانسفيرماركت ناقصه مباريات القدام'};
  return{p:t,a:nm(t.name)+' ('+cntAr(t[f],w)+')',x:X&&X.v!==+t[f]?'النادي بيحسبهم '+X.v:'',part:''}}
async function genRecords(B){const D=await recDB();""")
    rep("const A=r.apps||[],G=r.goals||[],S=r.assists||[],Ac=r.active||[];", "const A=r.apps||[],G=r.goals||[],S=r.assists||[],Ac=r.active||[],TA=recTop(r,'apps',NTm),TG=recTop(r,'goals',NTm),xj=(...a)=>a.filter(Boolean).join(' · '),SX=' (المسجّلين بترانسفيرماركت)';")
    rep("a:nm(A[0].name)+' ('+A[0].apps+' مباراة)',x:(tag(A[0])?tag(A[0]).trim()+' · ':'')+(A.length>1?'بعده: '+lst(A,'apps'):'')});tops.apps.push([r,A[0]])}",
        "a:TA.a,x:xj(tag(TA.p).trim(),TA.x,!TA.part&&A.length>1?'بعده: '+lst(A,'apps'):'')});tops.apps.push([r,TA.p])}")
    rep("a:nm(G[0].name)+' ('+G[0].goals+' هدف)',x:(tag(G[0])?tag(G[0]).trim()+' · ':'')+(G.length>1?'بعده: '+lst(G,'goals'):'')});tops.goals.push([r,G[0]])}",
        "a:TG.a,x:xj(tag(TG.p).trim(),TG.x,!TG.part&&G.length>1?'بعده: '+lst(G,'goals'):'')});tops.goals.push([r,TG.p])}")
    rep("q:'مين أكثر لاعب صنع أهداف بتاريخ '+C+'؟',a:nm(S[0].name)+' ('+S[0].assists+')',x:r.assistExact?'':'⚠️ ممكن ناقصة للاعبين القدام'}",
        "q:'مين أكثر لاعب صنع أهداف لـ'+C+' (المسجّل بترانسفيرماركت)؟',a:nm(S[0].name)+' ('+cntAr(S[0].assists,'s')+')',x:'أسيستات القدام ما كانت تنحسب'}")
    rep("a:nm(Ac[0].name)+' ('+Ac[0].apps+' مباراة)',x:k>=0?'ترتيبه التاريخي #'+(k+1):''}", "a:nm(Ac[0].name)+' ('+cntAr(Ac[0].apps,'j')+')',x:k>=0&&!TA.part?'ترتيبه التاريخي #'+(k+1):''}")
    # «الحاليين» كانت غلط: القايمة فيها اللي طلعوا من النادي ولسا ما اعتزلوا (ماونت لتشيلسي، رونالدو ليونايتد)
    rep("q:'مين أكثر لاعب من لاعبين '+C+' الحاليين سجّل '+(NTm?'للمنتخب':'للنادي')+' بمسيرته معه؟',a:nm(LV.goals[0].name)+' ('+LV.goals[0].goals+')'",
        "q:'مين أكثر لاعب لسا ما اعتزل سجّل لـ'+C+'؟',a:nm(LV.goals[0].name)+' ('+cntAr(LV.goals[0].goals,'g')+')'")
    rep("q:'مين أكثر لاعب من لاعبين '+C+' الحاليين صنع أهداف '+(NTm?'للمنتخب':'للنادي')+' بمسيرته معه؟',a:nm(LV.assists[0].name)+' ('+LV.assists[0].assists+')'",
        "q:'مين أكثر لاعب لسا ما اعتزل صنع أهداف لـ'+C+'؟',a:nm(LV.assists[0].name)+' ('+cntAr(LV.assists[0].assists,'s')+')'")
    rep("q:'اذكر لاعبين '+C+' الحاليين اللي سجّلوا أكثر '+(NTm?'للمنتخب':'للنادي')+' (بمسيرتهم معه)',L:LV.goals.map(p=>nm(p.name)+' ('+p.goals+')')}",
        "q:'اذكر أكثر لاعبين سجّلوا لـ'+C+' ولسا ما اعتزلوا (حتى لو طلعوا منه)',L:LV.goals.map(p=>nm(p.name)+' ('+p.goals+')')}")
    rep(":'اذكر أكثر '+Math.min(10,A.length)+' لاعبين شاركوا بتاريخ '+C,L:A.map(p=>nm(p.name)+' ('+p.apps+')'+(p.st==='act'?' 🟢':''))}",
        ":'اذكر أكثر '+Math.min(10,A.length)+' لاعبين شاركوا بتاريخ '+C+(TA.part?SX:''),L:A.map(p=>nm(p.name)+' ('+p.apps+')'+(p.st==='act'?' 🟢':'')),x:TA.part}")
    rep("' هدافين بتاريخ '+C,L:G.map(p=>nm(p.name)+' ('+p.goals+')'+(p.st==='act'?' 🟢':''))}", "' هدافين بتاريخ '+C+(TG.part?SX:''),L:G.map(p=>nm(p.name)+' ('+p.goals+')'+(p.st==='act'?' 🟢':'')),x:TG.part}")
    rep("q:'اذكر أكثر لاعبين صنعوا أهداف بتاريخ '+C,", "q:'اذكر أكثر لاعبين صنعوا أهداف لـ'+C+' (المسجّل بترانسفيرماركت)',")
    # قصة لاعب
    rep("Object.values(R.records||{}).forEach(r=>{if(!r||!r.name)return;const C=nm(r.name);\n    (r.apps||[]).slice(0,10)", "Object.values(R.records||{}).forEach(r=>{if(!r||!r.name)return;const C=nm(r.name);const pt=f=>{const X=!r.nt&&window.__TMCRX(r,f);return X&&!X.same?1:0},PA=pt('apps'),PG=pt('goals');\n    (r.apps||[]).slice(0,10)")
    rep("?' ('+p.apps+' مباراة)':'';add(id,i===0?8:i<3?6:4,'rec',i===0?", "?' ('+cntAr(p.apps,'j')+')':'';add(id,PA?4:i===0?8:i<3?6:4,'rec',PA?'من أكثر اللاعبين اللي شاركوا مع '+C+n:i===0?")
    rep("?' ('+p.goals+' هدف)':'';add(id,i===0?9:i<3?7:5,'recg',i===0?", "?' ('+cntAr(p.goals,'g')+')':'';add(id,PG?5:i===0?9:i<3?7:5,'recg',PG?'من أكثر الهدافين مع '+C+n:i===0?")
    # الشاشة نفسها
    rep("function rCard(r,onRef){if(r.nt)return rCardNT(r,onRef);", "function rCard(r,onRef){if(r.nt)return rCardNT(r,onRef);const XP=f=>{const X=window.__TMCRX(r,f);return X&&!X.same?X:null},XA=XP('apps'),XG=XP('goals'),xn=X=>X?'🏆 صاحب الرقم الحقيقي: '+(ar(X.n)||X.n)+' ('+X.v+'). ترانسفيرماركت ناقصه مباريات القدام':'';")
    rep("if(r.apps&&r.apps[0])ins.push('🎽 القياسي: '", "if(XA)ins.push('🎽 القياسي: '+(ar(XA.n)||XA.n)+' ('+XA.v+')');else if(r.apps&&r.apps[0])ins.push('🎽 القياسي: '")
    rep("+' ('+p.apps+')'+(k>=0?' — ترتيبه التاريخي #'+(k+1):' — برّا أول '+(r.apps||[]).length+' تاريخيًا'))}", "+' ('+p.apps+')'+(XA?'':k>=0?' — ترتيبه التاريخي #'+(k+1):' — برّا أول '+(r.apps||[]).length+' تاريخيًا'))}")
    rep("+' — ترتيبه التاريخي #'+(tg+1));\n  const miss=", "+(XG?'':' — ترتيبه التاريخي #'+(tg+1)));\n  const miss=")
    rep("rSec('🎽 أكثر مشاركة بالتاريخ',r.apps,'apps','مباراة'),rSec('⚽ الهدافين التاريخيين',r.goals,'goals','هدف',r.goalsOK===false?", "rSec('🎽 أكثر مشاركة بالتاريخ',r.apps,'apps','مباراة',xn(XA)),rSec('⚽ الهدافين التاريخيين',r.goals,'goals','هدف',XG?xn(XG):r.goalsOK===false?")
    # --- «ناديي ميلانو»: لواحد منهم أو للاثنين، واللي لعبوا للاثنين أول ---
    rep("const dn=nameOf(k);if(!re.test(T(dn))&&!re.test(k))return;M.forEach((v,id)=>{const o=L.get(id)||{p:v,h:new Set()};o.h.add(dn);L.set(id,o)})});",
        "const dn=nameOf(k);if(!re.test(T(dn))&&!re.test(k))return;M.forEach((v,id)=>{const o=L.get(id)||{p:v,h:new Map()};if(!o.h.has(ckey(dn)))o.h.set(ckey(dn),dn);L.set(id,o)})});const two=/^ناديي/.test(lab);")
    rep("q:'اذكر لاعبين لعبوا بـ'+lab,L:[...L.values()].sort((a,b)=>b.p.star-a.p.star).map(x=>nm(x.p.name)+' — '+[...x.h].map(nm).join('/'))}",
        "q:two?'اذكر لاعبين لعبوا لواحد من '+lab+' أو للاثنين':'اذكر لاعبين لعبوا بـ'+lab,L:[...L.values()].sort((a,b)=>(two?b.h.size-a.h.size:0)||b.p.star-a.p.star).map(x=>nm(x.p.name)+' — '+[...x.h.values()].map(nm).join(' و'))}")


def tools(x):
    """🏅 أداة النهائيات، وقارئ النهائيات المشترك (FINSRC، أربع نسخ بالمكتبة): كل نهائي بيمرّ على __TMFINX"""
    rep = x.rep
    # --- القارئ ---
    rep("penFixF(F)});return o}", "penFixF(F);if(F&&window.__TMFINX)window.__TMFINX(F)});return o}", 4)
    rep("function year(F){const s=String(F.season||'');", "function year(F){const q=window.__TMFINY?window.__TMFINY(F):0;if(q)return q;const s=String(F.season||'');", 4)
    rep("(S.side==='W'?'🏆 ':'🥈 ')", "(S.side==='W'||F.sh?'🏆 ':'🥈 ')", 8)
    rep("won:S.side==='W'", "won:S.side==='W'||!!F.sh", 4)
    # --- الحفظ والتحديث ---
    rep("if(F&&penFixF(F))n++});return n}", "if(F&&penFixF(F))n++;if(F)window.__TMFINX(F)});return n}")
    rep("const F=await collectFinal(f);penFixF(F);DB.finals[f.id]=F;", "const F=await collectFinal(f);penFixF(F);window.__TMFINX(F);DB.finals[f.id]=F;")
    rep("(f.ids&&f.ids.length>1&&!DB.finals[f.id].legs)", "(f.ids&&f.ids.length>1&&(!DB.finals[f.id].legs||DB.finals[f.id].lgx))")
    rep("function psoNeed(F,man){return !!(F&&F.id&&", "function psoNeed(F,man){return !!(F&&F.id&&!(F.legs&&F.legs.length>1)&&")
    rep("if(String(L.id)===String(F.id))r2=R;else{", "if(String(L.id)===String(F.id))r2=R;else if(!L.id)r2={};else{")
    rep("shootSet(F,R);if(R.pens&&!F.pens)F.pens=R.pens}", "shootSet(F,R);if(R.pens&&!F.pens){F.pens=R.pens;if(F.fo)F.fo.pens=R.pens}}")
    rep("F.upv=UPV;return true}", "F.upv=UPV;window.__TMFINU(F);return true}")
    rep("if(R.pens&&!F.pens)F.pens=R.pens;shootSet(F,R);", "if(R.pens&&!F.pens){F.pens=R.pens;if(F.fo)F.fo.pens=R.pens}shootSet(F,R);window.__TMFINU(F);")
    rep("function sYear(F){const s=", "function sYear(F){const q=window.__TMFINY(F,compName());if(q)return q;const s=")
    rep("function wYear(F){const d=String(F.date||'');", "function wYear(F){const q=window.__TMFINY(F,compName());if(q)return q;const d=String(F.date||'');")
    # --- العرض: النتيجة من ناحية البطل ومعها كيف انحسمت ---
    rep("function scoreText(F,ar){if(F.ftUnknown&&F.pens)", "function scoreText(F,ar){if(ar)return window.__TMFINS(F,(a,b)=>a+' : '+b).t||F.result||'';if(F.np)return 'not played';if(F.aw)return 'awarded';if(F.ftUnknown&&F.pens)")
    rep("t+=(ar?' — ترجيح ':' — pens ')+pa+' : '+pb}return t}", "t+=' — pens '+pa+' : '+pb}if(F.legs&&F.legs.length>1)t+=F.lgk==='r'?' (replay)':F.lgk==='f'&&!/مجموع/.test(F.why||'')?' (play-off)':' (agg.)';if(F.sh)t+=' (shared)';return t}")
    rep("small=B('on penalties','بركلات الترجيح')}else{", "small=F.penT?B('incl. penalties','الأهداف والركلات مع بعض'):B('on penalties','بركلات الترجيح')}else if(F.np||F.aw){big='—';small=F.np?B('not played','ما انلعب'):B('awarded','بقرار، بدون ما ينلعب')}else{")
    i = x.s.index("if(F.legs&&F.legs.length>1){const lt=F.legs.map((l,i)=>{if(!l.ft)return '';")
    j = x.s.index("\n", i)
    assert "مجموع المباراتين" in x.s[i:j] and j - i < 700, 'finhook legs'
    x.s = x.s[:i] + """if(F.legs&&F.legs.length>1){const n=F.legs.length,k=F.lgk||'a',sum=k==='a'||/مجموع/.test(F.why||''),N=window.__TMLEGN(k,n),E=k==='r'?(n>2?['1st match','1st replay','2nd replay']:['1st match','Replay']):['1st leg','2nd leg','Play-off'];const lt=F.legs.map((l,i)=>{if(!l.ft||(!sum&&i===n-1))return '';const wHl=String(l.h)===String(F.W.id);return B(E[i]||'Replay',N[i]||'الإعادة')+' '+(wHl?l.ft[0]:l.ft[1])+'-'+(wHl?l.ft[1]:l.ft[0])}).filter(Boolean).join(' · ');small=(sum?B('aggregate',n>2?'مجموع المباريات':'مجموع المباراتين'):k==='r'?B('replay','مباراة الإعادة'):B('play-off','المباراة الفاصلة'))+(F.why==='الأهداف خارج الأرض'?' · '+B('away goals','هدف برّا الأرض'):/ما إجا/.test(F.why||'')?' · '+esc(F.why):'')+(lt?' — '+lt:'')+(small?' · '+small:'')}
  if(F.sh)small=(small?small+' · ':'')+B('title shared','🤝 اللقب مشترك');""" + x.s[j:]
    rep("${team(F.R,rA,'🥈 '+B('Runner-up','الوصيف'))}", "${team(F.R,rA,F.sh?'🏆 '+B('Champion','البطل'):'🥈 '+B('Runner-up','الوصيف'))}")
    rep("${F.warn?`<div class=\"fnwarn\">⚠️ ${esc(F.warn)}</div>`:''}", "${F.warn?`<div class=\"fnwarn\">⚠️ ${esc(F.warn)}</div>`:''}${F.lgx?`<div class=\"fnsmall\">ℹ️ الأهداف والتشكيلتين من ${esc(window.__TMLEGN(F.lgk,F.legs.length)[0])} بس. اكبس «▶ اجمع» وبتكمل باقي المباريات.</div>`:''}")
    rep("${['🏟 مباراة الذهاب','🏟 مباراة الإياب','🔁 الإعادة'][e.lg-1]||''}", "${'🏟 '+(window.__TMLEGN(F.lgk,(F.legs||[]).length)[e.lg-1]||'')}")
    # --- أسئلة الأداة ---
    rep("const wH=F.W.id===hId;\n  return{y:F.season||'',yr:sYear(F),", """const wH=F.W.id===hId;const U=window.__TMFINL(F),two=(F.legs||[]).length>1,sum=two&&(F.lgk==='a'||/مجموع/.test(F.why||'')),lt=e=>(U.find(u=>u.i===(+(e&&e.lg)||1))||U[0]).t;
  return{y:F.season||'',yr:sYear(F),lt:lt(),st:!two?'كانت نتيجة نهائي':sum?'كان مجموع مباريات نهائي':F.lgk==='r'?'كانت نتيجة إعادة نهائي':'كانت نتيجة المباراة الفاصلة بنهائي',sn:!two?'':sum?'مجموع المباريات':F.lgk==='r'?'بالإعادة':'بالمباراة الفاصلة',sh:F.sh?1:0,np:F.np||F.aw?1:0,""")
    rep("g:(F.events||[]).filter(e=>e.scorer).map(e=>({m:e.min||'',", "g:(F.events||[]).filter(e=>e.scorer).map(e=>({m:e.min||'',l:lt(e),")
    # نفس الكود موجود مرتين (الأداة، والنسخ المحفوظة)
    rep("function tn(f,k){return N(f[k])}\n", "function tn(f,k){return N(f[k])}\nfunction at(f,g){return ((g&&g.l)||f.lt||'نهائي')+' <b>'+esc(yl(f))+'</b>'}\n", 2)
    rep("champ:function(f,L){var c=", "champ:function(f,L){if(f.sh||f.np)return null;var c=", 2)
    rep("runner:function(f,L){var c=", "runner:function(f,L){if(f.sh||f.np)return null;var c=", 2)
    rep("q:'⚽ شو كانت نتيجة نهائي <b>'+esc(yl(f))+'</b>: '", "q:'⚽ شو '+(f.st||'كانت نتيجة نهائي')+' <b>'+esc(yl(f))+'</b>: '", 2)
    rep("year:function(f,L){var rv=", "year:function(f,L){if(f.sh||f.np)return null;var rv=", 2)
    rep("+(f.pens?' ('+(AR()?'ترجيح ':'pens ')+'<span dir=\"ltr\" style=\"unicode-bidi:isolate\">'+esc(rv(f.pens))+'</span>)':'')+' '+esc(tn(f,'R'))+'</div>'", "+(f.pens?' ('+(AR()?'ترجيح ':'pens ')+'<span dir=\"ltr\" style=\"unicode-bidi:isolate\">'+esc(rv(f.pens))+'</span>)':'')+' '+esc(tn(f,'R'))+(f.sn?' <span class=\"fnsmall\">('+f.sn+')</span>':'')+'</div>'", 2)
    rep("q:'🏟 وين انلعب نهائي <b>'+esc(yl(f))+'</b> ('", "q:'🏟 بأي ملعب '+(/^(ذهاب|إياب|نهائي)/.test(f.lt||'نهائي')?'انلعب ':'انلعبت ')+at(f)+' ('", 2)
    rep("لـ<b>'+esc(tn(f,g.t))+'</b> بنهائي <b>'+esc(yl(f))+'</b>؟'", "لـ<b>'+esc(tn(f,g.t))+'</b> بـ'+at(f,g)+'؟'", 2)
    rep("(g.m?' (الدقيقة '+esc(g.m)+\"')\":'')+' بنهائي <b>'+esc(yl(f))+'</b>؟'", "(g.m?' (الدقيقة '+esc(g.m)+\"')\":'')+' بـ'+at(f,g)+'؟'", 2)
    rep("q:'🥅 مين سجّل أول هدف بنهائي <b>'+esc(yl(f))+'</b>؟'", "q:'🥅 مين سجّل أول هدف بـ'+at(f)+'؟'", 2)
    rep("مين كان <b>أفضل لاعب</b> بنهائي <b>'+esc(yl(f))+'</b> ('", "مين كان <b>أفضل لاعب</b> بـ'+at(f)+' ('", 2)
    rep("(لعب بنهائي '+esc(yl(f))+' مع '", "(لعب بـ'+(f.lt||'نهائي')+' '+esc(yl(f))+' مع '", 2)
    rep("كان <b>أساسي</b> مع <b>'+esc(tn(f,k))+'</b> بنهائي <b>'+esc(yl(f))+'</b>؟'", "كان <b>أساسي</b> مع <b>'+esc(tn(f,k))+'</b> بـ'+at(f)+'؟'", 2)
    rep("<b>دخل بديل</b> مع <b>'+esc(tn(f,k))+'</b> بنهائي <b>'+esc(yl(f))+'</b>'", "<b>دخل بديل</b> مع <b>'+esc(tn(f,k))+'</b> بـ'+at(f)", 2)
    rep("<b>على الدكة</b> (احتياط) مع <b>'+esc(tn(f,k))+'</b> بنهائي <b>'+esc(yl(f))+'</b>؟'", "<b>على الدكة</b> (احتياط) مع <b>'+esc(tn(f,k))+'</b> بـ'+at(f)+'؟'", 2)
    rep("مين كان حارس <b>'+esc(tn(f,k))+'</b> الأساسي بنهائي <b>'+esc(yl(f))+'</b>؟'", "مين كان حارس <b>'+esc(tn(f,k))+'</b> الأساسي بـ'+at(f)+'؟'", 2)
    rep("مع '+esc(tn(f,p.t))+' بنهائي <b>'+esc(yl(f))+'</b>؟'", "مع '+esc(tn(f,p.t))+' بـ'+at(f)+'؟'", 2)


def viewer(x):
    """🗺 صفحة الموسم: كرت المباراة، مجموع المباراتين، الخريطة، أرقام البطولة عبر التاريخ"""
    rep, cut = x.rep, x.cut
    x.free('koRn', 'koRep', 'koLns', 'koTieOf', 'koHow')
    # --- النهائيات المحفوظة جوّا صفحة الموسم ---
    rep("g.onsuccess = () => { db.close(); res(g.result || null); };",
        "g.onsuccess = () => { db.close(); const o = g.result || null; try { Object.values((o && o.finals) || {}).forEach(F => { if (!F) return; window.__TMFINX(F); if (!F._C) Object.defineProperty(F, '_C', { value: String(o.name || code), writable: true, configurable: true, enumerable: false }); }); } catch (e) {} res(o); };")
    # الأكثر تتويجًا وأنجح المدربين: من قائمة الأبطال الكاملة (عمود «Title» بصفحة المدربين ناقص مدربين)
    rep("out.fin = F; } catch (e) {}\nreturn out;", "out.fin = F; } catch (e) {}\ntry { const E = out.st.erfolge && window.__TMERFC(out.st.erfolge, id); if (E) { out.st.erfolge = Object.assign({}, out.st.erfolge, { cnt: E.team }); if (E.co.length) out.st.erfolgreicheTrainer = { key: 'erfolgreicheTrainer', rows: [[]], cnt: E.co }; else delete out.st.erfolgreicheTrainer; } } catch (e) {}\nreturn out;")
    rep("function histRows(st) {\n", "function histRows(st) {\nif (st && st.cnt) return st.cnt;\n")
    rep("() => { const i = (d.stats || []).indexOf(H0.st[k]);", "() => { const i = (d.stats || []).findIndex(z => z && z.key === k);")
    rep("return /[\\u0600-\\u06ff]/.test(a) ? a : o.nat; })())) : null), h('span', { class: 'th-v' }", "return /[\\u0600-\\u06ff]/.test(a) ? a : o.nat; })())) : null, o.sub && o.sub.length ? h('small', null, Array.isArray(o.sub) ? o.sub.map(n => koAr(n)).join('، ') : o.sub) : null), h('span', { class: 'th-v' }")
    cut("function finPanels(F, hasErf) {\n", "const two = co.filter(o => CC[o.name].size > 1);\n", """function finPanels(F, erf) {
const L = Object.values((F && F.finals) || {}).filter(x => x && !x.np && x.W && x.W.name && x.R && x.R.name); if (L.length < 3) return [];
const W = {}, Rr = {}, NM = {}, C = {}, CC = {}, last = {}, hasErf = !!erf, won = new Set(hasErf ? window.__TMERF(erf).map(r => r.id) : []), ky = S => String(S.id || S.name);
L.sort((a, b) => window.__TMFINY(a) - window.__TMFINY(b)).forEach(x => { const y = window.__TMFINY(x) || 0; const win = S => { const k = ky(S); NM[k] = S.name; W[k] = (W[k] || 0) + 1; if (!last[k] || y > last[k]) last[k] = y; if (S.coach) { C[S.coach] = (C[S.coach] || 0) + 1; (CC[S.coach] = CC[S.coach] || new Set()).add(koAr(S.name)); } }; win(x.W); if (x.sh) win(x.R); else { const k = ky(x.R); NM[k] = x.R.name; Rr[k] = (Rr[k] || 0) + 1; } });
const tm = Object.keys(W).sort((a, b) => W[b] - W[a] || (last[b] || 0) - (last[a] || 0)).map(k => ({ name: NM[k], kind: 'team', v: W[k], nat: '', img: '', sub: (Rr[k] ? 'خسر ' + (Rr[k] === 1 ? 'نهائي واحد' : Rr[k] === 2 ? 'نهائيين' : Rr[k] + (Rr[k] < 11 ? ' نهائيات' : ' نهائي')) : '') + (last[k] ? (Rr[k] ? ' · ' : '') + 'آخر لقب ' + last[k] : '') }));
const co = Object.keys(C).sort((a, b) => C[b] - C[a]).map(n => ({ name: n, kind: 'co', v: C[n], img: '', sub: [...CC[n]].join('، ') }));
""")
    rep("const never = Object.keys(Rr).filter(n => !W[n]).sort((a, b) => Rr[b] - Rr[a]).map(n => ({ name: n, kind: 'team', v: Rr[n], img: '' }));", "const never = Object.keys(Rr).filter(k => !W[k] && !won.has(k)).sort((a, b) => Rr[b] - Rr[a]).map(k => ({ name: NM[k], kind: 'team', v: Rr[k], img: '' }));")
    rep("o.kind === 'co' ? h('b', { 'data-full': o.name }, o.name) : h('b', null, o.name), o.sub ?", "o.kind === 'co' ? h('b', { 'data-full': o.name }, koAr(o.name)) : h('b', null, koAr(o.name)), o.sub ?")
    rep("mk('👔 المدربين الفائزين', 'لقب', co)", "hasErf ? null : mk('👔 المدربين الفائزين (من ' + L.length + ' نهائي جمعتهم)', 'لقب', co)")
    rep("finPanels(H0.fin, !!H0.st.erfolge)", "finPanels(H0.fin, H0.st.erfolge)")
    # --- 🏆 نتيجة البطولة ---
    i = x.s.index("const pick = list => {\nconst ms = list.filter(done); if (!ms.length) return null;")
    j = x.s.index("return ga > gb ? { w: A, l: B } : { w: B, l: A };\n};", i)
    assert j - i < 1100, 'finhook podium'
    x.s = x.s[:i] + """const pick = list => {
const ms = list.filter(done); if (!ms.length) return null; const z = ms[ms.length - 1], pk = m => [tkey(m.home), tkey(m.away)].sort().join('|');
const T = window.__TMTIE(ms.filter(m => pk(m) === pk(z)));
return T && T.w ? { w: T.W, l: T.L } : { tie: true, A: z.home, B: z.away };
};""" + x.s[j + len("return ga > gb ? { w: A, l: B } : { w: B, l: A };\n};"):]
    rep("'انتهى النهائي بالتعادل ولم تُقرأ ركلات الترجيح، فلم يُحدَّد البطل تلقائيًا.'", "'النهائي خلص تعادل، وكيف انحسم مش محفوظ.'")
    # --- كرت المباراة: كل إشي بالعربي، وركلات الترجيح لحالها ---
    rep("const pen = m.score.pen ? `(${m.score.pen[0]}:${m.score.pen[1]} pen)` : '';\n", "")
    rep("h('div', { class: 'score' }, h('span', null, x + ' : ' + y), m.score.ht || pen ? h('small', null, [m.score.ht ? `HT ${m.score.ht[0]}:${m.score.ht[1]}` : '', pen].filter(Boolean).join('  ')) : null)",
        "h('div', { class: 'score' }, h('span', null, x + ' : ' + y), m.score.ht ? h('small', { dir: 'rtl' }, 'الشوط الأول ', h('bdi', { dir: 'ltr' }, m.score.ht[0] + ':' + m.score.ht[1])) : null, koAet(m) ? h('small', { dir: 'rtl' }, 'بعد التمديد') : null, m.score.ftU ? h('small', { dir: 'rtl' }, 'مع ركلات الترجيح') : m.score.pen ? h('small', { dir: 'rtl' }, 'ترجيح ', h('bdi', { dir: 'ltr' }, m.score.pen[0] + ':' + m.score.pen[1])) : m.score.penT ? h('small', { dir: 'rtl' }, 'انحسمت بالترجيح') : null)")
    # --- مجموع المباراتين، أو الإعادة، أو الفاصلة ---
    cut("function aggLine(pair) {\n", "function pairedCards(ms) {\n", """function aggLine(pair, rep) {
if (pair.length < 2 || !pair.every(isPlayed)) return null;
const T = window.__TMTIE(pair, { rep }); if (!T) return null; const n = T.ms.length, sum = T.k === 'a' || T.h === 'sum', S = sum ? T.tot : T.l;
const lab = sum ? (n > 2 ? '🔁 مجموع المباريات:' : '🔁 مجموع المباراتين:') : T.k === 'r' ? '🔁 مباراة الإعادة:' : '🔁 المباراة الفاصلة:', r = koRank(pair[0]);
const note = T.h === 'pen' ? '· ' + (T.pen ? 'ترجيح ' + Math.max(...T.pen) + '–' + Math.min(...T.pen) : 'بركلات الترجيح') : T.h === 'away' ? '· بهدف برّا الأرض' : '';
return h('div', { class: 'agg' }, h('span', null, lab),
h('span', { class: 'aggt', dir: 'ltr' }, crest(T.A, 16), h('bdi', null, tname(T.A)), h('b', { class: 'aggs' }, S ? S[0] + ' – ' + S[1] : '؟'), h('bdi', null, tname(T.B)), crest(T.B, 16)),
T.w ? h('span', { class: 'muted small' }, r === 9 ? '· 🏆 البطل ' : /third|3rd|place|platz/i.test(roundOf(pair[0])) ? '· فاز ' : '· تأهّل ', h('bdi', null, tname(T.W))) : null,
note ? h('span', { class: 'muted small' }, note) : null);
}
""")
    rep("function pairedCards(ms) {\nconst out = [];\n", "function pairedCards(ms) {\nconst out = [], rp = koRep(ms);\n")
    rep("const ko = pr.length === 2 && (pr.some(m => m.leg) || KO_RE.test(roundOf(pr[0])));\nif (ko) { const a = aggLine(pr); if (a) box.append(a); }", "const ko = pr.some(m => m.leg) || KO_RE.test(roundOf(pr[0]));\nif (ko) { const a = aggLine(pr, rp(pr[0])); if (a) box.append(a); }")
    # --- 🗺 الخريطة ---
    rep("function koSeason(d) {\n", """/* المواجهة: نوعها (ذهاب وإياب، إعادة، فاصلة) ومين تأهل من __TMTIE (finfix.js) */
const koRn = m => String((m && m.round) || '').replace(/\\s*(replay|deciders?)\\s*$/i, '').trim();
/* الدور من مباراة وحدة؟ إذا أغلب مواجهاته هيك، فالمباراة الثانية إعادة مش إياب */
function koRep(L) { const P = new Map(), C = {}; L.forEach(m => { if (!m || !m.home || !m.away) return; const r = koRn(m), k = r + '|' + [tkey(m.home), tkey(m.away)].sort().join('|'), o = P.get(k) || { r, n: 0 }; o.n++; P.set(k, o); }); P.forEach(o => { (C[o.r] = C[o.r] || [0, 0])[o.n > 1 ? 1 : 0]++; }); return m => { const c = C[koRn(m)] || [0, 0]; return c[0] > c[1]; }; }
const koLns = (k, n) => n < 2 ? [''] : k === 'r' ? (n > 2 ? ['أول مباراة', 'الإعادة الأولى', 'الإعادة الثانية', 'الإعادة الثالثة'] : ['أول مباراة', 'الإعادة']) : ['ذهاب', 'إياب', 'الفاصلة', 'الفاصلة الثانية'];
/* كيف انحسمت، بكلمتين للكرت */
const koHow = t => t.w ? (t.pen ? 'ترجيح ' + t.pen : t.pu ? 'مع ركلات الترجيح' : t.kd === 'r' ? 'بالإعادة' : t.kd === 'f' && !t.sum ? 'بالفاصلة' : t.ag ? 'هدف برّا الأرض' : t.aet ? 'بعد التمديد' : t.legs > 1 ? (t.legs > 2 ? 'مجموع المباريات' : 'مجموع المباراتين') : '') : t.left ? 'لسا باقي مباراة' : '';
function koTieOf(legs, rep, nx) {
  const PL = legs.filter(m => koFt(m) && (typeof isPlayed !== 'function' || isPlayed(m))); if (!PL.length) return null;
  const TI = window.__TMTIE(PL, { rep, nx: nx ? k => nx.has(k) : null }); if (!TI) return null; const left = legs.length - PL.length, T0 = TI.A, T1 = TI.B, k0 = tkey(T0), k1 = tkey(T1);
  let w = TI.w, how = TI.h === 'sum' || TI.h === 'last' || TI.h === 'one' ? 'goals' : TI.h; if (left && how !== 'next') w = 0;
  const kd = left ? (rep ? 'r' : 'a') : TI.k, sum = kd === 'a' || TI.h === 'sum', one = legs.length === 1, last = TI.last, raw = m => { const f = koFt(m); return f && tkey(m.home) !== k0 ? [f[1], f[0]] : f; };
  const S = one || !sum ? raw(last) : TI.tot || (left ? raw(PL[0]) : null), g = S || [null, null], ms = left ? legs.slice().sort((a, b) => String(a.date || '9').localeCompare(String(b.date || '9'))) : TI.ms;
  const coOf = k => { for (let i = ms.length - 1; i >= 0; i--) { const c = koCo(ms[i], k); if (c) return c; } return ''; };
  const A = { t: T0, k: k0, co: coOf(k0), g: g[0] }, B = { t: T1, k: k1, co: coOf(k1), g: g[1] }, W = w === 2 ? B : A, L = w === 2 ? A : B, p = w && how === 'pen' && TI.pen ? TI.pen : null, u = !!(last.score && last.score.ftU);
  return { W, L, w: !!w, how: w ? how : '', ag: !!w && how === 'away', legs: legs.length, left, kd, sum, sc: S ? W.g + '–' + L.g : '؟–؟', pen: p && !(u && (one || !sum)) ? (w === 2 ? p[1] + '–' + p[0] : p[0] + '–' + p[1]) : '', pu: !!w && how === 'pen' ? !p || u : u, aet: koAet(last), st: (last.stadium && last.stadium.name) || '', date: last.date || '', replay: kd !== 'a' && !one, ln: koLns(kd, legs.length), ms: ms.map(koMsOf) };
}
function koSeason(d) {
""")
    cut("    const nx = r < 9 ? inR(r + 1) : null; const ties = [];\n", "    if (ties.length) out[r] = { ties };\n", """    const nx = r < 9 ? inR(r + 1) : null, ties = [], rp = koRep(L);
    P.forEach(legs => { const t = koTieOf(legs, rp(legs[0]), nx); if (t) ties.push(t); });
""")
    rep("h('div', { class: 'ko-sc' }, t.sc, t.pen ? h('small', null, 'ترجيح ' + t.pen) : t.aet ? h('small', null, 'بعد التمديد') : t.legs > 1 ? h('small', null, t.replay ? 'بإعادة' : t.ag ? 'مجموع · خارج الأرض' : 'مجموع المباراتين') : null, !t.w ? h('small', null, '⚠️ الفايز مش واضح') : null)",
        "h('div', { class: 'ko-sc' }, t.sc, koHow(t) ? h('small', null, koHow(t)) : null, !t.w && !t.left ? h('small', null, '⚠️ الفايز مش واضح') : null)")
    rep("h('span', { class: 'ko-ln' }, L.length > 1 ? (i === 0 ? 'ذهاب' : i === 1 ? 'إياب' : 'إعادة') : '⚽')", "h('span', { class: 'ko-ln' }, L.length > 1 ? ((t.ln || [])[t.ms.indexOf(m)] || '') : '⚽')")
    rep("m.p ? ' (ترجيح ' + m.p[0] + '–' + m.p[1] + ')' : m.x ? ' (تمديد)' : ''", "m.p ? ' (ترجيح ' + m.p[0] + '–' + m.p[1] + ')' : m.u ? ' (مع ركلات الترجيح)' : m.x ? ' (تمديد)' : ''")
    rep("const ML = t.ms || []; const nm = li => li === 0 ? 'ذهاب' : li === 1 ? 'إياب' : 'إعادة';", "const ML = t.ms || []; const nm = li => (t.ln || [])[li] || '';")
    rep("' · ' + (li === 0 ? 'ذهاب' : li === 1 ? 'إياب' : 'إعادة')", "' · ' + ((t.ln || [])[li] || '')")
    rep("String(x.g != null && t.legs > 1 ? x.g : (w ? t.sc.split('–')[0] : t.sc.split('–')[1]))", "String(x.g != null ? x.g : (w ? t.sc.split('–')[0] : t.sc.split('–')[1]))")
    rep("const tag = two ? '🔁 المجموع: ' + koTm(t.W.t) + ' ' + t.sc + ' ' + koTm(t.L.t) + (t.pen ? ' · ترجيح ' + t.pen : t.ag ? ' · بأهداف خارج الأرض' : '') : t.pen ? 'ترجيح ' + t.pen : t.aet ? 'بعد التمديد' : '';",
        "const hw = koHow(t), tag = two ? '🔁 ' + (t.sum ? 'المجموع: ' : t.kd === 'r' ? 'الإعادة: ' : 'الفاصلة: ') + koTm(t.W.t) + ' ' + t.sc + ' ' + koTm(t.L.t) + (t.left ? ' · لسا باقي مباراة' : t.pen || t.pu || t.ag ? ' · ' + hw : '') : hw;")
    rep("h('span', { class: 'kb-lp' }, li === 0 ? 'ذهاب' : li === 1 ? 'إياب' : 'إعادة')", "h('span', { class: 'kb-lp' }, (t.ln || [])[li] || '')")
    rep("ht ? h('small', null, 'HT ' + ht[0] + ':' + ht[1]) : null, m.p ? h('small', null, 'ترجيح ' + m.p[0] + '–' + m.p[1]) : m.x ? h('small', null, 'تمديد') : null", "ht ? h('small', null, 'الشوط الأول ', h('bdi', { dir: 'ltr' }, ht[0] + ':' + ht[1])) : null, m.p ? h('small', null, 'ترجيح ', h('bdi', { dir: 'ltr' }, m.p[0] + ':' + m.p[1])) : m.u ? h('small', null, 'مع ركلات الترجيح') : m.x ? h('small', null, 'تمديد') : null")
    rep("(t.pen || t.ag || t.aet) ? h('div', { class: 'kb-t2' }, t.pen ? 'ترجيح ' + t.pen : t.ag ? 'خارج الأرض' : 'بعد التمديد') : null", "t.pen || t.pu || t.ag || t.aet || t.kd !== 'a' && t.legs > 1 ? h('div', { class: 'kb-t2' }, hw) : null")
    rep("h('div', { class: 'ko-rl' }, i === 0 ? 'الذهاب' : i === 1 ? 'الإياب' : 'الإعادة')", "h('div', { class: 'ko-rl' }, String((t.ln || [])[i] || '').replace(/^(ذهاب|إياب)$/, 'ال$1'))")
    rep("const tag = t.pen ? 'ترجيح ' + t.pen : t.aet ? 'تمديد' : t.legs > 1 ? (t.replay ? 'بإعادة' : t.ag ? 'خارج الأرض' : 'ذهاب وإياب') : '';", "const tag = koHow(t);")
    rep("tag ? h('small', null, tag) : null, !t.w ? h('small', null, '⚠️') : null)", "tag ? h('small', null, tag) : null, !t.w && !t.left ? h('small', null, '⚠️') : null)")
    rep("f: koFt(m), p: koPen(m), x: koAet(m),", "f: koFt(m), p: koPen(m), u: !!(m.score && (m.score.ftU || (m.score.penT && !m.score.pen))), x: koAet(m),")
    # المركز الثالث
    rep("t.W = hw ? H : A; t.L = hw ? A : H; t.w = true; }\n  return t.w ? t : null;", "t.W = hw ? H : A; t.L = hw ? A : H; t.w = true; }\n  if (p && p[0] !== p[1]) t.pen = Math.max(...p) + '–' + Math.min(...p); if (m.score && m.score.ftU) { t.pu = true; t.pen = ''; } t.sc = t.W.g + '–' + t.L.g;\n  return t.w ? t : null;")
    # الغريب والمميز: مباراة وقتها مش معروف ما بتنحسب بالأهداف
    rep("all.forEach(([m]) => { const f = koFt(m); if (!f) return; const tot = f[0] + f[1], mg = Math.abs(f[0] - f[1]);\n    const P = new Map();", "all.forEach(([m]) => { const f = m.score && m.score.ftU ? [0, 0] : koFt(m); if (!f) return; const tot = f[0] + f[1], mg = Math.abs(f[0] - f[1]);\n    const P = new Map();")
    rep("const lost = res.filter(o => o.fo < o.ag), conc = res.reduce((n, o) => n + o.ag, 0);", "const lost = res.filter(o => o.fo < o.ag), conc = CM.some(([m]) => m.score && m.score.ftU) ? 99 : res.reduce((n, o) => n + o.ag, 0);")
    # 👔 أنجح مدرب: مين درّب البطل
    i = x.s.index("if (FIN.length) { const tot = {}; const nmOf = {}; let pen = null, last = FIN[FIN.length - 1];")
    j = x.s.index("      ks.forEach(tk => { const o = get(nmOf[tk]);", i)
    assert j - i < 1500, 'finhook coach'
    x.s = x.s[:i] + """if (FIN.length) { const nmOf = {}; FIN.forEach(m => ['home', 'away'].forEach(sd => { const c = m.lineups && m.lineups[sd] && m.lineups[sd].coach, n = c ? (typeof c === 'string' ? c : c.name || '') : ''; if (okN(n)) nmOf[tkey(m[sd])] = n; }));
      const ks = Object.keys(nmOf), TI = new Set(FIN.flatMap(m => [tkey(m.home), tkey(m.away)])).size === 2 ? window.__TMTIE(FIN) : null, w = TI && TI.w ? tkey(TI.W) : '';
""" + x.s[j:]
    # نهائيات الملعب
    rep("sc:m.score&&m.score.ft?m.score.ft.join('–'):'',pen:m.score&&m.score.pen?m.score.pen.join('–'):''", "sc:m.score&&m.score.ft&&!m.score.ftU?m.score.ft.join('–'):'',pen:m.score&&m.score.pen?m.score.pen.join('–'):m.score&&m.score.penT?'؟':''")
    rep("xAr(f.h)+' '+f.sc+' '+xAr(f.a)+(f.pen?' (ترجيح '+f.pen+')':'')", "xAr(f.h)+' '+(f.sc||'×')+' '+xAr(f.a)+(f.pen==='؟'?' (بالترجيح)':f.pen?' (ترجيح '+f.pen+')':'')")
    # 🏅 كرت النهائي
    i = x.s.index("if(F.pens){sm.push('ترجيح '+(wH?F.pens[0]:F.pens[1])")
    j = x.s.index("\n", i)
    assert j - i < 260 and x.s[i:j].endswith("sm.unshift('مجموع المباراتين');"), 'finhook xfin'
    x.s = x.s[:i] + "if(F.np||F.aw){big='—';sm=[]}{const S0=window.__TMFINS(F,(a,b)=>a+'-'+b);sm=S0.d?[S0.d]:F.penT?['مع ركلات الترجيح']:sm}" + x.s[j:]
    rep("tm(R,'🥈 الوصيف')),", "tm(R,F.sh?'🏆 البطل':'🥈 الوصيف')),")
    rep("F.warn?h('div',{style:'font-size:12.5px;color:#9a5b00'},'⚠️ '+F.warn):null,mo,goals,lu)", "F.warn?h('div',{style:'font-size:12.5px;color:#9a5b00'},'⚠️ '+F.warn):null,F.lgx?h('div',{style:'font-size:12.5px;color:#6b7a72'},'ℹ️ الأهداف والتشكيلتين من '+window.__TMLEGN(F.lgk,F.legs.length)[0]+' بس'):null,mo,goals,lu)")
    # --- 🧠 أسئلة الموسم ---
    rep("const ms = d.matches.filter(m => isPlayed(m) && (!round || m.round === round));\nconst det", "const ms = d.matches.filter(m => isPlayed(m) && !m.score.ftU && (!round || m.round === round));\nconst det")
    rep("const g = m.goals.find(x => !x.og && x.p); if (!g) return null; const a = g.p.name;", "const g = m.goals[0]; if (!g || g.og || !g.p) return null; const a = g.p.name;")
    for a, b in (("'من سجّل هدف الدقيقة ' + gg.m + ' في مباراة '", "'مين سجّل هدف الدقيقة ' + gg.m + ' بمباراة '"), ("'من سجّل الهدف الأول في مباراة '", "'مين سجّل أول هدف بمباراة '"), ("'من صنع هدف '", "'مين صنع هدف '"), ("' في الدقيقة ' + g.m + ' بمباراة '", "' (الدقيقة ' + g.m + ') بمباراة '"),
                 ("'على أي ملعب أُقيمت مباراة '", "'بأي ملعب انلعبت مباراة '"), ("'ما نتيجة مباراة '", "'كم كانت نتيجة مباراة '"), ("'من فاز في مباراة '", "'مين فاز بمباراة '"), ("['من مدرب ' , bdi(tname(m[k])), ' في مباراة ']", "['مين كان مدرب ' , bdi(tname(m[k])), ' بمباراة ']"),
                 ("'من حكم مباراة '", "'مين حكّم مباراة '"), ("'من نال بطاقة ' + (r ? 'حمراء' : 'صفراء') + ' بالدقيقة ' + c.m + ' في مباراة '", "'مين أخذ كرت ' + (r ? 'أحمر' : 'أصفر') + ' بالدقيقة ' + c.m + ' بمباراة '"),
                 ("'من دخل بديلاً عن '", "'مين دخل مكان '"), ("' بالدقيقة ' + sb.m + ' في مباراة '", "' بالدقيقة ' + sb.m + ' بمباراة '"), ("['من لاعب ' , bdi(tname(m[k])), ' صاحب القميص رقم ' + p.num + ' في مباراة ']", "['مين لبس رقم ' + p.num + ' مع ', bdi(tname(m[k])), ' بمباراة ']")):
        rep(a, b)
    rep("a: R.filter(o => o.v === R[0].v).map(o => nm(o.name)).join('، ') + ' — ' + R[0].v + ' ألقاب', co: R[0].name", "a: R.filter(o => o.v === R[0].v).map(o => nm(o.name)).join('، ') + ' — ' + cntAr2(R[0].v), co: R[0].name")
    rep("a: R.filter(o => o.v === R[0].v).slice(0, 4).map(o => nm(o.name)).join('، ') + ' — ' + R[0].v + ' ألقاب'", "a: R.filter(o => o.v === R[0].v).map(o => nm(o.name)).join('، ') + ' — ' + cntAr2(R[0].v)")
    rep("async function sqExtra(d) {\n", "const cntAr2 = n => n === 1 ? 'لقب واحد' : n === 2 ? 'لقبين' : n + (n < 11 ? ' ألقاب' : ' لقب');\nasync function sqExtra(d) {\n")


def awards(x):
    """🎖 أرشيف الجوائز المصلّح (awfix.js) بكل مكان بينقرا منه، وأسئلته بدون تكرار (genaw.js)"""
    x.free('EDASK', 'EDASQ', 'EDKEEP', 'askReset', 'askN0', 'askNm', 'edAskd', 'askFin', 'askKs', 'askT', 'askEd', 'edDrop', 'AW_TM', 'awAsked')
    x.cut('async function genAwards(B){', 'async function genLive(B){', rd('genaw.js') + '\n')
    x.rep("async function eachIn(dbn,store,fn){", "async function eachIn(dbn,store,fn){let AWF=null;if(dbn==='tmAwardsCollect'&&window.__TMAWX){const f1=fn;AWF={seen:new Set(),f:f1};fn=(k,v)=>{AWF.seen.add(String(k));return f1(k,window.__TMAWX(k,v))}}")
    x.rep("if(n%5===0)await sleep(0)}d.close();return n}", "if(n%5===0)await sleep(0)}d.close();if(AWF)for(const [k,v] of window.__TMAWMORE(AWF.seen)){try{await AWF.f(k,v)}catch(e){}n++}return n}")
    x.rep("const B=Bank();imgReset();histReset();", "const B=Bank();imgReset();histReset();await askReset();")
    x.rep("{k:'b',y:yS,g,c:'قصة النسخة',v:2,q,a});n++})})}", "{k:'b',y:yS,g,c:'قصة النسخة',v:2,q,a});askEd(k,y,dk,q,a);n++})})}")
    x.rep("\n  try{const urls=[...IMGC.entries()].filter(", "\n  try{st.dup=edDrop(B)}catch(e){}\n  try{const urls=[...IMGC.entries()].filter(")
    x.rep("get(k);g.onsuccess=()=>res(g.result||null)", "get(k);g.onsuccess=()=>res((window.__TMAWX?window.__TMAWX(k,g.result):g.result)||null)")
    x.rep("const o = g.result; if (!o || !o.x || !o.x.length) return res(null);", "const o = window.__TMAWX ? window.__TMAWX(aid + '|' + y, g.result) : g.result; if (!o || !o.x || !o.x.length) return res(null);")
    x.rep("if(c){o[c.key]=c.value;c.continue()}else r(o)}", "if(c){o[c.key]=window.__TMAWX?window.__TMAWX(c.key,c.value):c.value;c.continue()}else{if(window.__TMAWMORE)window.__TMAWMORE(new Set(Object.keys(o))).forEach(([k,v])=>{o[k]=v});r(o)}}")
    x.rep("COL.mem[k]=o;flat[k]=o;idbPut(k,o);", "COL.mem[k]=flat[k]=window.__TMAWX?window.__TMAWX(k,o):o;idbPut(k,o);")
    x.rep("it.uo?['🥇','🔹','🔹']:['🥇','🥈','🥉']", "it.uo?['🥇','🔹','🔹']:it.two||it.tie?['🥇','🥇','🥉']:['🥇','🥈','🥉']", 2)
    x.rep("const med=a.uo?['🥇','🔹','🔹']:['🥇','🥈','🥉']", "const med=a.uo?['🥇','🔹','🔹']:a.tw?['🥇','🥇','🥉']:['🥇','🥈','🥉']")
    x.rep("['🥇','🥈','🥉'][i]+' ',hImg(w.i,D,ind?'ph':'cr',w.n)", "(a.tw?['🥇','🥇','🥉']:['🥇','🥈','🥉'])[i]+' ',hImg(w.i,D,ind?'ph':'cr',w.n)")
    x.rep("uo:v.uo?1:0,X:", "uo:v.uo?1:0,tw:v.two||v.tie?1:0,X:")
    x.rep("const W=items[aid].map(it=>({y:+it.y,s:T(it.s||it.y),w:T(it.l[0]&&(it.l[0].e||it.l[0].a))})).filter(x=>x.w&&x.y).sort((a,b)=>a.y-b.y);",
          "const W=items[aid].flatMap(it=>{const t=it.two||it.tie?1:0;return it.l.slice(0,t?2:1).map(l=>({y:+it.y,s:T(it.s||it.y),w:T(l&&(l.e||l.a)),t}))}).filter(x=>x.w&&x.y).sort((a,b)=>a.y-b.y);const GP={};W.forEach((x,i)=>{const g=i?x.y-W[i-1].y:0;if(g>0)GP[g]=(GP[g]||0)+1});const STEP=+(Object.keys(GP).sort((a,b)=>GP[b]-GP[a])[0]||1);")
    x.rep("first.forEach((i,k)=>{if(i<1)return;const x=W[i],p=W[i-1];", "first.forEach((i,k)=>{if(i<1)return;const x=W[i],p=W[i-1];if(p.t||x.t||x.y-p.y>STEP)return;")
    x.rep("for(let j=i-1;j>=0;j--){const nj=natOf(W[j].w);if(!nj)return;", "for(let j=i-1;j>=0;j--){const nj=natOf(W[j].w);if(!nj||W[j+1].y-W[j].y>STEP)return;")
    x.rep("{y:v.y,s:v.s,l:v.l.slice(0,2)}", "{y:v.y,s:v.s,l:v.l.slice(0,2),t:v.tie||v.two?1:0}")
    x.rep("if(id2&&id2!==id)add(id2,5,'aw2','حلّ ثاني بـ'+t+' '+T(it.s||it.y))", "if(id2&&id2!==id){if(it.t){const L=per.get(id2)||[];L.push(T(it.s||it.y));per.set(id2,L)}else add(id2,5,'aw2','حلّ ثاني بـ'+t+' '+T(it.s||it.y))}")
    x.rep("'فاز بـ'+t+' '+ys.length+' مرات ('+ys.join('، ')+')'", "'فاز بـ'+t+' '+(ys.length===2?'مرتين':ys.length+(ys.length<11?' مرات':' مرة'))+' ('+ys.join('، ')+')'")


def league(x):
    """الدوريات: بطل الموسم الكامل بيتسجل مرة وحدة؛ ومرحلة الدوري بالأبطال إلها متصدّر، مش بطل"""
    x.rep("if(isLg)genLeague(ms,C,S,cur,add,q=>{RR=0;BG=q?1:0});", "const LF=q=>{RR=0;BG=q?1:0};if(isLg)genLeague(ms,C,S,cur,add,LF,ci.key);const LC=LF.w||'';")
    x.rep("function genLeague(ms,C,S,cur,add,flag){", "function genLeague(ms,C,S,cur,add,flag,key){const y3=+((String(S).match(/\\d{4}/)||[])[0]||0),W3=y3&&y3<(key==='GB1'||key==='GB2'?1981:key==='IT1'||key==='FR1'?1994:1995)?2:3;")
    x.rep("if(+f[0]>+f[1]){h.w++;h.p+=3;a.l++}else if(+f[0]<+f[1]){a.w++;a.p+=3;h.l++}else{h.d++;a.d++;h.p++;a.p++}});\n  ms.forEach(", "if(+f[0]>+f[1]){h.w++;h.p+=W3;a.l++}else if(+f[0]<+f[1]){a.w++;a.p+=W3;h.l++}else{h.d++;a.d++;h.p++;a.p++}});\n  ms.forEach(")
    x.rep("flag(0);if(done){add({k:'b',c:'الدوري',v:1,q:'مين بطل '+C+' '+S+'؟'", "flag(0);if(done){flag.w=T6[0].n;add({k:'b',c:'الدوري',v:1,q:'مين بطل '+C+' '+S+'؟'")
    x.rep("if(league){const L=rows;add({k:'b',c:'الدوري',v:1,q:'مين بطل '+C+' '+S+'؟'", "if(league){const L=rows;if(T(data.meta&&data.meta.kind)!=='wettbewerb'||ms.some(m=>rnd2(m.round).o>=6)){if(ms.some(m=>rnd2(m.round).o<=1&&!sc(m)))return;add({k:'b',c:'مرحلة الدوري',v:1,q:'مين تصدّر مرحلة الدوري بـ'+C+' '+S+'؟',a:nm(L[0].n),x:L[1]?'والثاني: '+nm(L[1].n):''});add({k:'l',c:'مرحلة الدوري',v:2,q:'اذكر أول 8 بمرحلة الدوري بـ'+C+' '+S,L:L.slice(0,8).map(r=>nm(r.n))});if(L.length>=16)add({k:'l',c:'مرحلة الدوري',v:3,q:'اذكر آخر 3 بمرحلة الدوري بـ'+C+' '+S,L:L.slice(-3).map(r=>nm(r.n))});return}add({k:'b',c:'الدوري',v:1,q:'مين بطل '+C+' '+S+'؟'")


EDQA = r"""function edAutoQA(k,y,s){const C=EDST[k],nm=C.nameOf?C.nameOf(y):C.name,yl=C.yr?C.yr(+y):String(y),cl=k==='CL',lh=(C.lab||{}).h||'';const has=re=>s.qa.some(([q])=>re.test(q));const o=[];
  const ok=v=>v!=null&&typeof v!=='object'&&!/^[\s—–-]*$/.test(String(v)),one=['FINA','USC','GBCS','SUC','SCI','DFL','FRS','IC'].includes(k),lg=['GB1','ES1','IT1','L1','FR1'].includes(k);
  if(ok(s.h)&&!lg){const v=String(s.h).trim();
    if(!lh||lh==='المستضيف'||lh==='الاستضافة'){if(!has(/استضاف/))o.push(['مين استضاف '+nm+' '+yl+'؟',s.h])}
    else if(!/^(إنجلترا|إسبانيا|إيطاليا|ألمانيا|فرنسا)$/.test(v)&&!/^\d{1,2}[^،—]*\d{4}$/.test(v)&&!has(/وين انلعب/))o.push([(one?'وين انلعب'+(k==='FINA'?'ت ':' '):'وين انلعب نهائي ')+nm+' '+yl+'؟',s.h])}
  const f=ok(s.f)?String(s.f).trim():'',nf=/^(ما في نهائي|دوري[ :—-]|دور نهائي|البطل\s*:|بطلين|ما انلعب|أُلغيت)/.test(f)||/مجموعة نهائية|أخذه تلقائي/.test(f);
  if(f&&!nf&&!has(/نتيجة|فاز بنهائي|مين فاز ب|قديش غلب/))o.push([(one?'كيف انتهت مباراة ':'شو صار بنهائي ')+nm+' '+yl+'؟',s.f]);
  if(f&&nf&&!lg&&!/^(البطل\s*:|بطلين|ما انلعب|أُلغيت)/.test(f)&&!has(/^مين (بطل|أخذ|فاز)/))o.push(['مين أخذ '+nm+' '+yl+'؟',s.f]);
  if(ok(s.c)&&!has(/مدرب/))o.push(['مين مدرب بطل '+nm+' '+yl+'؟',s.c]);
  if(ok(s.s)&&!has(C.sQ?/الكرة الذهبية|أفضل لاعب/:/مين هداف/))o.push([(C.sQ||'مين هداف ')+nm+' '+yl+'؟',s.s]);
"""


def words(x):
    """«7 نهائيات» و«مرتين»، و«منتخبين» مش «ناديين» لما البطولة منتخبات"""
    x.rep("' عبر التاريخ ('+t.ys.length+' نهائي)'", "' عبر التاريخ ('+cntAr(t.ys.length,'n')+')'")
    x.rep("q:'أكثر ناديين تواجهوا بنهائي '+C+'؟',a:top[0].split('|').map(nm).join(' و')+' ('+pc[top[0]]+' مرات)'", "q:'أكثر '+(/national|منتخب/i.test(top[0])||/أمم|كأس العالم$|كأس آسيا|كأس الخليج|كأس العرب|كوبا أمريكا|القارات|الكأس الذهبية|يورو/.test(C)?'منتخبين':'فريقين')+' تواجهوا بنهائي '+C+'؟',a:top[0].split('|').map(nm).join(' و')+' ('+cntAr(pc[top[0]],'m')+')'")


def cards(x):
    """📖 كروت القصص بدون سطور فاضية، وأسئلتها بمعناها (وين انلعب، مش «مين استضاف» كأس محلية)"""
    x.cut("function edAutoQA(k,y,s){", "  if(s.n&&!has(/كم منتخب|كم نادي/))o.push(", EDQA)
    x.rep("const L=['🏟 '+(lb.h||'الاستضافة')+': '+s.h].concat(s.n!=null?['👥 '+(lb.n||'عدد المنتخبات')+': '+s.n]:[],['🏆 النهائي: '+s.f,'👔 مدرب البطل: '+s.c,'👟 '+(lb.s||'الهداف')+': '+s.s]).concat(s.fx.map(f=>'💡 '+f),", "const X0=window.__TMEDF(s,lb);const L=X0.F.map(x=>x[0]+' '+x[1]+': '+x[2]).concat(X0.fx.map(f=>'💡 '+f),")
    x.rep("(s.ln||[]).map(f=>'🔗 '+f),['— خطّاف للذاكرة —',s.hk]);", "(s.ln||[]).map(f=>'🔗 '+f),s.hk?['— خطّاف للذاكرة —',s.hk]:[]);")
    x.rep("H('div',{class:'ln'},'🏟 '+(L.h||'الاستضافة')+': '+(s.h||'—')),H('div',{class:'ln'},'🏆 النهائي: '+(s.f||'—')),H('div',{class:'ln'},'👔 مدرب البطل: '+(s.c||'—')),H('div',{class:'ln'},'👟 '+(L.s||'الهداف')+': '+(s.s||'—')),", "window.__TMEDF(s,L).F.filter(x=>x[0]!=='👥').map(x=>H('div',{class:'ln'},x[0]+' '+x[1]+': '+x[2])),")
    x.rep("s.fx&&s.fx.length?H('ul',null,s.fx.map(f=>H('li',null,'💡 '+f))):null,", "(X=>X.length?H('ul',null,X.map(f=>H('li',null,'💡 '+f))):null)(window.__TMEDF(s).fx),")
    x.rep("if(s.h)L.push(['f',(s.lab&&s.lab.h||'الاستضافة')+': ',s.h]);if(s.f)L.push(['f','النهائي: ',s.f]);if(s.c&&s.c!=='—')L.push(['f','مدرب البطل: ',s.c]);if(s.s&&s.s!=='—')L.push(['f',(s.lab&&s.lab.s||'الهداف')+': ',s.s]);", "window.__TMEDF(s).F.forEach(x=>L.push(['f',x[1]+': ',x[2]]));")
    x.rep("fact('🏟', (s.lab && s.lab.h) || 'الاستضافة', s.h), s.n != null ? fact('👥', (s.lab && s.lab.n) || 'عدد المنتخبات', String(s.n)) : null, fact('🏆', 'النهائي', s.f), fact('👔', 'مدرب البطل', s.c), fact('👟', (s.lab && s.lab.s) || 'الهداف', s.s),", "window.__TMEDF(s).F.map(x => fact(...x)),")
    x.rep("h('ul', { class: 'edf' }, s.fx.map(x => h('li', null, x))),", "(X => X.length ? h('ul', { class: 'edf' }, X.map(x => h('li', null, x))) : null)(window.__TMEDF(s).fx),")
    x.rep("if(s[k]!=null&&typeof s[k]!=='object')add('i',lab[k]+': '+s[k])", "if(s[k]!=null&&typeof s[k]!=='object'&&!/^[\\s—–-]*$/.test(String(s[k])))add('i',lab[k]+': '+s[k])")


def hist(x):
    """🗓 صفحات التاريخ ونص التسجيل: سنة النسخة، والفايز الصح، والنتيجة كاملة"""
    x.rep("const dy=+((String(F.date||'').match(/\\b(18|19|20)\\d\\d\\b/)||[])[0]||0);const y=dy||FS.year(F);if(!y)continue;D.fin.push(", "if(F.np)continue;const y=FS.year(F);if(!y)continue;D.fin.push(")
    x.rep("sc:F.score||F.res||F.result||''})", "sc:window.__TMFINS(F).t})")
    x.rep("if(!F||!F.W)continue;const y=+((String(F.date||'').match(/\\b(18|19|20)\\d\\d\\b/)||[])[0]||0)||FS.year(F);", "if(!F||!F.W||F.np)continue;const y=FS.year(F);")
    x.rep("sc:F.score||F.res||'',src:'النهائيات'", "sc:window.__TMFINS(F).t,src:'النهائيات'")
    x.rep("let f=ms.filter(m=>HFIN.test(R(m))&&!HNOT.test(R(m))).pop();if(!f)continue;", "const FM=ms.filter(m=>HFIN.test(R(m))&&!HNOT.test(R(m))),f=FM[FM.length-1];if(!f)continue;const TI=window.__TMTIE(FM),aw=!!(TI&&TI.W&&String(TI.W.id||TI.W.name)===String(f.away.id||f.away.name)),fl2=a=>aw?a[1]+'–'+a[0]:a[0]+'–'+a[1];")
    x.rep("(g.min?' '+g.min+\"'\":'')", "(g.m?' '+g.m+\"'\":'')")
    x.rep("out[y]={W:side('home'),R:side('away'),sc:ft?ft[0]+'–'+ft[1]+(f.score.pen?' (ترجيح '+f.score.pen[0]+'–'+f.score.pen[1]+')':''):'',gl,", "out[y]={W:side(aw?'away':'home'),R:side(aw?'home':'away'),sc:ft?fl2(ft)+(f.score.pen?' (ترجيح '+fl2(f.score.pen)+')':''):'',gl,")


def cups(x):
    """🏆 كؤوس كانت بتطلع باسمها الإنجليزي (تركيا، هولندا، البرتغال، أوقيانوسيا)"""
    x.free('TMCN')
    x.rep("function compInfo(meta){", "const TMCN={NLP:'كأس هولندا (KNVB Beker)',POCP:'كأس الرابطة البرتغالية (Taça da Liga)',TRS:'كأس السوبر التركي',TRP:'كأس تركيا',OFCN:'كأس أمم أوقيانوسيا'};\nfunction compInfo(meta){")
    x.rep("let e=cat.find(x=>x.code&&x.code===id);if(!e){try{const C=JSON.parse(localStorage.getItem('tmw-codes')||'{}');", "let e=cat.find(x=>x.code&&x.code===id)||(TMCN[id]&&cat.find(x=>x.n===TMCN[id]));if(!e){try{const C=JSON.parse(localStorage.getItem('tmw-codes')||'{}');")
    x.rep("split(/(⟦[^⟧]*⟧)/).forEach(p=>{if(!p)return;if(p[0]==='⟦'){const n=p.slice(1,-1);if(n[0]==='^')", "split(/(⟦[^⟧]*⟧)/).forEach(p=>{if(!p)return;if(p[0]!=='⟦'&&window.__TMCN)p=window.__TMCN(p);if(!p)return;if(p[0]==='⟦'){const n=p.slice(1,-1);if(n[0]==='^')")


AUTO = r"""/* 🔄 الأسئلة بتتجهّز لحالها بالخلفية (25/12): إذا البنك من نسخة قديمة، أو في بيانات جديدة ومرّ يوم. القديم بيضل شغال لحد ما يخلص الجديد.
   إذا الصفحة سكّرت مرتين وقت التجهيز، بيوقف وبيترك الزر (عشان الآيفون ما يعلق). أول مرة بالمرة: هو بيكبس. */
let ABP=null,ABM=0;const ABL=new Set();
/* الآيفون والآيباد: ممنوع لحاله. التجهيز بيقرا المكتبة كلها، وسفاري بيقتل الصفحة (ريفريش) لما الذاكرة تعبي (25/12) */
const ABT=(()=>{try{return navigator.maxTouchPoints>1||/iPhone|iPad|iPod/.test(navigator.userAgent)}catch(e){return false}})();
async function autoBuild(){if(ABP)return ABP.p;if(ABT&&!window.__TMABF)return;let M=null;try{M=await kv('kv','meta')}catch(e){}if(!M||!Array.isArray(M.decks))return;
  let why='';if(M.v!==Q30V)why='v'+Q30V;else if(Date.now()-(+M.at||0)>DAY){try{if((await signature())!==M.sig)why='d'+Math.floor(Date.now()/DAY)}catch(e){}}if(!why||ABP||ABM)return;
  let A={};try{A=JSON.parse(localStorage.getItem('tmQAuto')||'{}')||{}}catch(e){}const n=A.w===why?+A.n||0:0;if(n>=2)return;try{localStorage.setItem('tmQAuto',JSON.stringify({w:why,n:n+1}))}catch(e){}
  const o=ABP={t:'⏳ بجهّز أسئلتك…'},say=(t,z)=>{o.t=t;ABL.forEach(f=>{try{f(t,z)}catch(e){}})};
  o.p=(async()=>{let z=2;try{if(!ROOT){await loadState();await imgKeys().catch(()=>{});await natnLoad().catch(()=>{});try{const L=await kv('kv','learnAr');if(L){const m=arMaps();for(const x in L)if(!m[x])m[x]=L[x]}}catch(e){}}
    const m=await build(say);ALLQ=null;META=m;try{localStorage.removeItem('tmQAuto')}catch(e){}z=1}catch(e){}ABP=null;say(z===1?'✅ الأسئلة جاهزة':'',z)})();say(o.t);return o.p}
function abCard(){const t=H('div',{class:'mut',style:'line-height:1.8'},ABP?ABP.t:''),c=H('div',{class:'card abp',style:'background:#eaf4ff;border-color:#a9cdf0'},H('h3',null,'🔄 بجهّز أسئلتك لحالي'),t,H('div',{class:'mut',style:'line-height:1.8'},'كمّل عادي، بس أخلص بتتبدّل الأسئلة لحالها وتقدّمك ما بيروح.'));
  const f=(x,z)=>{if(!z){t.textContent=x;return}ABL.delete(f);if(c.isConnected)home()};ABL.add(f);return c}
window.__TMQAB={on:()=>!!ABP,sub:f=>{ABL.add(f);if(ABP)f(ABP.t);return()=>ABL.delete(f)},run:autoBuild};
setTimeout(()=>{autoBuild().catch(()=>{})},8000);
"""


def qpool(x):
    """🪶 تحدي 30 بدون ما يحمّل البنك كله بالذاكرة (qpool.js)"""
    rep = x.rep
    x.free('PBASE', 'PLP', 'PLI', 'PLX', 'PLT', 'PLS', 'plDb', 'plKv', 'plIds', 'plOk', 'eachDeck', 'plTop', 'plScan', 'plFresh', 'plLoad', 'plRenew', 'plSee', 'plPick')
    rep("if(!ALLQ){const ids=META?META.decks.flatMap(d=>d.dids||[d.id]):[];ALLQ=await bankOf(ids)}return ALLQ.filter(okq)}",
        "if(!ALLQ){if(!META)return [];const c=await plLoad();ALLQ=c.qs.concat(SAVEDQ||[])}return ALLQ.filter(okq)}\n" + rd('qpool.js'))
    rep("function qRef(q,el){try{", "function qRef(q,el){try{plSee(q);")
    # التركيز على باب، وقصة السؤال، والبحث: بيقروا اللي بدهم ياه بس
    rep("const DM=simDeckMap();const set=new Set(names);const qs=(await pool(null,{})).filter(q=>q.k==='b'&&!isMeh(q.i)&&DM[q.d]&&set.has(DM[q.d].name));",
        "const qs=await plPick(names,q=>q.k==='b'&&!isMeh(q.i));")
    rep("const all=d?await bankOf([d]):await pool(null,{});const s=all.find(q=>q.k==='s'&&q.g===g);if(!s)return;",
        "let s=null;await eachDeck(qs=>{s=qs.find(q=>q.k==='s'&&q.g===g)||null;return !s},d?[d]:null);if(!s)return;")
    rep("const all=await pool(null,{});const L=all.filter(q=>{const tx=anorm(plain(q.q+' '+(q.a||'')+' '+(q.L||[]).join(' ')+' '+(q.P||'')));return ws.every(w=>tx.includes(w))}).slice(0,60);",
        "const L=[];if(ws.length)await eachDeck(qs=>{for(const q of qs){if(!plOk(q))continue;const tx=anorm(plain(q.q+' '+(q.a||'')+' '+(q.L||[]).join(' ')+' '+(q.P||'')));if(ws.every(w=>tx.includes(w))){L.push(q);if(L.length>=60)return false}}});")
    # خريطة التغطية: الأعداد من البنك كله، والأسئلة اللي جاوبتها من المجموعة
    rep("function mapCell(L){const n=L.length;", "function mapCell(L){const n=L.n||L.length;")
    rep("const all=(await pool(null,{})).filter(q=>q.k==='b'&&!isMeh(q.i));const DM=simDeckMap();const rows=new Map();",
        "const PB=await plLoad(),CN=JSON.parse(JSON.stringify(PB.cnt||{}));(SAVEDQ||[]).forEach(q=>{if(q.k!=='b')return;const c=CN['🔖 مسيرات حفظتها']||(CN['🔖 مسيرات حفظتها']={}),k=simDec(q.y)||'—';c[k]=(c[k]||0)+1});const all=(await pool(null,{})).filter(q=>q.k==='b'&&SRS[q.i]);const DM=simDeckMap();const rows=new Map();all.n=0;"
        "for(const nm in CN){const r={nm,all:[],by:{}};r.all.n=0;for(const dc in CN[nm]){const L=r.by[dc]=[];L.n=CN[nm][dc];L.nm=nm;L.dc=dc;r.all.n+=L.n}r.all.nm=nm;all.n+=r.all.n;rows.set(nm,r)}")
    rep(".sort((a,b)=>b.all.length-a.all.length);\n  const ICON=", ".sort((a,b)=>(b.all.n||b.all.length)-(a.all.n||a.all.length));\n  const ICON=")
    rep("const cell=(L,lbl)=>{if(!L||!L.length)return", "const cell=(L,lbl)=>{if(!L||!(L.n||L.length))return")
    rep("onclick:()=>{S.P.remove();startBell(L,{n:15})}},H('span',null,ICON[c.col])", "onclick:async()=>{S.P.remove();const Q=L.nm?await plPick([L.nm],q=>q.k==='b'&&!isMeh(q.i)&&(!L.dc||(simDec(q.y)||'—')===L.dc)):L;if(!Q.length){alertBox('ما في أسئلة جرس هون');return}startBell(Q,{n:15})}},H('span',null,ICON[c.col])")
    rep("if(L&&L.length)cnt[mapCell(L).col]++", "if(L&&(L.n||L.length))cnt[mapCell(L).col]++")
    rep("H('small',null,r.all.length+' سؤال')),cols.map(dc=>cell(", "H('small',null,(r.all.n||r.all.length)+' سؤال')),cols.map(dc=>cell(")
    # بطاقة الأنماط: العدد الحقيقي
    rep("H('small',null,L.length?L.length+' سؤال · '+got+' حافظهم':", "H('small',null,L.length?((PBASE&&PBASE.pat&&PBASE.pat[p])||L.length)+' سؤال · '+got+' حافظهم':")


def snaplight(x):
    """🪶 النسخ المحفوظة (مسيرات، لاعبين، نهائيات، جوائز) بتنفتح خفيفة (snaplight.js)"""
    rep = x.rep
    x.free('SNU', 'SNOK', 'snFree', 'snUrl', 'snBytes', 'snType', 'snBlobOk', 'snSlim', 'SNCV', 'snCv', 'snDb', 'snReq', 'SNMK', 'snSplit', 'snPart')
    rep("async function unzipBuf(buf){", rd('snaplight.js') + "async function unzipBuf(buf){")
    # بدون نسخة ثانية جاهزة للتنزيل: بتتجهّز لما يكبس ⬇
    rep("dl.onclick=()=>{if(X){saveBlob(X,fname(m));X=null;dl.textContent='⬇';dl.classList.remove('p')}};",
        "dl.onclick=async()=>{if(X){saveBlob(X,fname(m));X=null;dl.textContent='⬇ HTML';dl.classList.remove('p');return}dl.textContent='⏳';try{X=new Blob([dlHtml(await get(m.id),m.tool)],{type:'text/html'});dl.textContent='✅ جاهز، اكبس';dl.classList.add('p')}catch(e){dl.textContent='⚠️'}};")
    rep("let html;try{html=await get(m.id)}catch(e){fr.replaceChildren(el('div',{class:'empty'},'⚠️ '+e.message));return}",
        "snFree();let html,LZ=null;try{if(m.tool==='fin'&&+m.size>4e7)LZ=await snSplit(m,n=>{fr.replaceChildren(el('div',{class:'empty'},'⏳ أول مرة بس: بقسّم النسخة على بطولات عشان تنفتح بسرعة… '+n))}).catch(()=>null);html=LZ?LZ.html:await get(m.id)}catch(e){fr.replaceChildren(el('div',{class:'empty'},'⚠️ '+e.message));return}")
    rep("X=new Blob([dlHtml(html,m.tool)],{type:'text/html'});dl.textContent='⬇ HTML';", "dl.textContent='⬇ HTML';")
    rep("if(d.__tmNav)return;d.__tmNav=1;", "if(d.__tmNav)return;d.__tmNav=1;if(LZ)d.__lz=i=>snPart(m.id,i);")
    rep("ifr.srcdoc=strip(html);fr.replaceChildren(ifr);", "ifr.srcdoc=snCv(await snSlim(strip(html)));html=null;fr.replaceChildren(ifr);")
    # النهائيات بطولة بطولة
    rep("if(k!=i&&done[k]&&w.querySelector('template')){var bb=w.querySelector('.fnbody');if(bb)bb.innerHTML='';done[k]=0}});if(!done[i]){done[i]=1;var w=W[i],t=w.querySelector('template'),b=w.querySelector('.fnbody');",
        "if(k!=i&&done[k]&&w.hasAttribute('data-lz')){w.innerHTML='';done[k]=0}else if(k!=i&&done[k]&&w.querySelector('template')){var bb=w.querySelector('.fnbody');if(bb)bb.innerHTML='';done[k]=0}});if(!done[i]){done[i]=1;if(doc.__lz&&W[i].hasAttribute('data-lz')){W[i].innerHTML='<p style=\"padding:20px;text-align:center\">⏳</p>';doc.__lz(+W[i].getAttribute('data-lz')).then(function(h){if(W[i].hidden)return;W[i].innerHTML=h;fill(i)},function(e){done[i]=0;W[i].textContent='⚠️ '+(e&&e.message||e)})}else fill(i)}try{localStorage.setItem('fnAllI',i)}catch(e){}try{(S.scrollIntoView&&S.scrollIntoView({block:'start'}))}catch(e){}}\nfunction fill(i){var w=W[i],t=w.querySelector('template'),b=w.querySelector('.fnbody');", 2)
    rep("im.src=im.getAttribute('data-n')});try{FNAV(w)}catch(e){}}try{localStorage.setItem('fnAllI',i)}catch(e){}try{(S.scrollIntoView&&S.scrollIntoView({block:'start'}))}catch(e){}}",
        "im.src=im.getAttribute('data-n')});try{FNAV(w)}catch(e){}}", 2)


def nav(x):
    """🧭 أدوار ومواسم صح (rndfix.js) + تنقّل سهل بصفحة البطولات (easynav.js)"""
    rep = x.rep
    x.free('enPick', 'enBar', 'enTo', 'enOpen', 'EN_J', 'KJ')
    # --- البيانات ---
    rep("window.__TMLUD=d=>{let n=0;", "window.__TMLUD=d=>{let n=0;try{window.__TMRND0(d)}catch(e){}")
    rep("function xFixOne(d){try{", "function xFixOne(d){try{window.__TMSLAB(d&&d.meta)}catch(e){}try{")
    rep("const list = Array.from(comps.values()).filter(c => c.length >= 2);", "const list = Array.from(comps.values()).filter(c => c.length >= 2 && window.__TMREALG(c));")
    rep("KO_RE.test(roundOf(pr[0]))", "(KO_RE.test(roundOf(pr[0])) || window.__TMKOR(roundOf(pr[0])))")
    rep("else if(+(meta&&meta.season))c=+(meta.season)+1;return c&&E[c]?pack(c):null}", "else if(+(meta&&meta.season))c=+(meta.season)+1;{const s1=+(meta&&meta.season)||0;if(s1&&Math.abs(c-s1-1)>2)c=s1+1}return c&&E[c]?pack(c):null}")
    rep("if(id==='AGUC'||/arabian-gulf-cup|golfpokal/.test(sl))return 'GULF';", "if(id==='CCL'||id==='OCL'||/^(concacaf|ofc|oceania)-champions/.test(sl))return '';if(id==='AGUC'||/arabian-gulf-cup|golfpokal/.test(sl))return 'GULF';")
    rep("|first|second|third|fourth|fifth|preliminary|qualifying)\\s+(qualifying\\s+)?round|", "|6th|7th|8th|first|second|third|fourth|fifth|sixth|seventh|eighth|preliminary|qualifying|qualification)\\s+(qualifying\\s+)?round|intermediate stage|vorrunde|", 1)
    rep("return m?m[1].trim():''}\nfunction teamOf(n){", "return m?m[1].trim():''}\ntry{window.__TMWIN=winner;window.__TMTEAM=n=>teamOf(n)}catch(e){}\nfunction teamOf(n){")
    # --- الأسماء بالعربي ---
    rep("bdi(r.name)", "bdi(window.__TMRAR(r.name))")
    rep("bdi(m.round)", "bdi(window.__TMRAR(m.round))")
    rep("' · ' + mm.round]", "' · ' + window.__TMRAR(mm.round)]")
    rep("h('h2', null, bdi(n)), h('span', { class: 'spacer' }), t.src", "h('h2', null, bdi(window.__TMRAR(n))), h('span', { class: 'spacer' }), t.src")
    rep("onclick: () => { rIdx = i; render(); } }, x.name)))", "onclick: () => { rIdx = i; render(); } }, x.tbl ? x.name : window.__TMRAR(x.name, 1))))")
    rep("const dateLabel = m => m.dateText || m.date || '';", "const dateLabel = m => enDate(m) || m.dateText || m.date || '';")
    rep("h('span', { dir: 'ltr' }, [dateLabel(m), m.time].filter(Boolean).join(' · '))", "h('span', null, [dateLabel(m), enTime(m.time)].filter(Boolean).join(' · '))")
    rep("h('div', { class: 'score sch' }, m.time || 'vs')", "h('div', { class: 'score sch' }, enTime(m.time) || 'ضد')")
    rep("m.score.penT ? h('small', { dir: 'rtl' }, 'انحسمت بالترجيح') : null)", "m.score.penT ? h('small', { dir: 'rtl' }, 'انحسمت بالترجيح') : null, m.awd ? h('small', { dir: 'rtl' }, '⚖️ بقرار · بالملعب ', h('bdi', { dir: 'ltr' }, m.awd[0] + ':' + m.awd[1])) : null)")
    rep("const nodes = []; while (w.nextNode()) nodes.push(w.currentNode);\nCLUBSET = clubNames(cur.data);", "const nodes = []; while (w.nextNode()) { const pe0 = w.currentNode.parentElement; if (!(pe0 && pe0.closest('.rchips,.enbar,.ennx'))) nodes.push(w.currentNode); }\nCLUBSET = clubNames(cur.data);")
    rep("bdi(r.as.join('، '))", "bdi(r.as.map(n => koAr(n)).join('، '))")
    rep("bdi(m.referee)", "bdi(koAr(m.referee))")
    rep("flex-basis:100%'},'⌨️ كيبورد: N التالي", "flex-basis:100%',class:'enkb'},'⌨️ كيبورد: N التالي")
    # --- فوق ---
    a = '<button class="btn pri" id="bnat" hidden>'; b = '<button class="btn" id="bx" hidden>إغلاق ✕</button></div>'
    i = x.s.index(a); j = x.s.index(b, i); mid = x.s[i:j]; assert len(mid) < 1200 and x.s.count(a) == 1
    rep(mid + b, '<button class="btn enmr" id="enmr" type="button" aria-label="أزرار ثانية">⋯</button>' + b + '<div class="enmore" id="enmore" hidden>' + mid + '</div>')
    rep('<div class="ttl"><h1 id="tname">', '<div class="ttl" id="enttl" role="button" tabindex="0" aria-label="اختار البطولة والموسم"><h1 id="tname">')
    rep("const TOP = $('.tmv');", "const TOP = $('.tmv'); { const st = document.createElement('style'); st.textContent = EN_CSS; root.append(st); $('#enttl').onclick = () => { if (cur) enPick('s'); }; $('#enmr').onclick = () => { EN_MORE = !EN_MORE; $('#enmore').hidden = !EN_MORE; $('.top').classList.toggle('enm', EN_MORE); $('#enmr').setAttribute('aria-expanded', String(EN_MORE)); if (cur) render(); if (EN_MORE) scroller().scrollTop = 0; }; }")
    rep("$('#tname').textContent = d ? (d.meta.ar || d.meta.name || d.meta.id || 'بطولة')", "$('#tname').textContent = d ? enNm(d.meta)")
    rep("? cur.derived.detailed + ' بتفاصيل' : ''].filter(Boolean).join(' · ')", "? cur.derived.detailed + ' بتفاصيل' : ''].filter(Boolean).join(' · ') + ' ▾'")
    rep("TABS.forEach(([k, n]) => t.append(", "TABS.filter(([k]) => k !== 'groups' || tab === 'groups' || cur.data.isLeague || (cur.data.groups || []).length || (cur.data.rounds || []).some(r => isGroupName(r.name))).forEach(([k, n]) => t.append(")
    rep("R[rIdx].tbl?'الترتيب':R[rIdx].name):TN;return (t?t.name:'')", "R[rIdx].tbl?'الترتيب':window.__TMRAR(R[rIdx].name)):TN;return (t?enNm(cur.data.meta):'')")
    # كأس بدون مجموعات: بيفتح عالنهائي مش عالتمهيدي
    rep("if (!kept && st.key === key && st.rIdx < rec.data.rounds.length) rIdx = st.rIdx;", "if (!kept && st.key === key && st.rIdx < rec.data.rounds.length) rIdx = st.rIdx; else if (!kept && !rec.data.isLeague && !(rec.data.rounds || []).some(r => isGroupName(r.name))) { const j = (rec.data.rounds || []).findIndex(r => /^final$/i.test(r.name)); if (j > 0) rIdx = j; }")
    # --- الصفحة ---
    rep("if (lib.length > 1) { app.append(libNav()); if (LIBSIDE) { app.prepend(LIBSIDE); app.classList.add('withside'); } }", "if (lib.length > 1) { const es = enStrip(); if (es) app.append(es); if (EN_MORE) { app.append(libNav()); LIBSIDE = null; } }")
    rep("app.append(...v.filter(Boolean));\nconst act", "app.append(...v.filter(Boolean)); { const rb = app.querySelector(':scope > .rbar'); if (rb) { const w = h('div', { class: 'rsec' }); app.insertBefore(w, rb); while (w.nextSibling) w.append(w.nextSibling); } }\nconst act")
    rep("if (cur && tab === 'matches') { try { koLayout(app, cur.data, cur.key); } catch (e) {} }", "KJ = {}; if (cur && tab === 'matches') { try { koLayout(app, cur.data, cur.key); } catch (e) {} } if (cur) { try { enBar(app); app.style.setProperty('--ent', $('.top').offsetHeight + 'px'); enSeen(); } catch (e) {} }")
    rep("if (!ed) return !!sm;\n", "KJ = { ed, mt, sm, awd };\n  if (!ed) return !!sm;\n")
    rep("nav.classList.add('kfull'); par.append(nav);", "nav.classList.add('kfull'); par.append(nav.querySelector('style'));")
    rep("pairedCards(ms).forEach(x => out.push(x));\nreturn out;", "pairedCards(ms).forEach(x => out.push(x));\nout.push(enNext(RL));\nreturn out;")
    rep("store.set('tmv-state', { key: cur.key, tab, rIdx });", "store.set('tmv-state', { key: cur.key, tab, rIdx }); enAfter();")
    rep("function viewStats(d) {\nconst hn = ", rd('easynav.js') + "\nfunction viewStats(d) {\nconst hn = ")


CONF = r"""/* نفس السؤال بالضبط وجوابه مختلف (لاعبين بنفس الاسم، أو مصدرين) ← ما بينسأل. نفس السؤال ونفس الجواب ← بيضل واحد */
async function qConf(B){const W4=q=>T(q.q).replace(/^مين (?:فاز ب|أخذ |بطل )/,'W ').replace(/^مين هدّ?اف(?:ين)? ب?/,'K ')+'|'+T(q.t),fnv=s=>{let h=0x811c9dc5;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,0x01000193)}return h>>>0};
  const S1=new Set(),S2=new Set();let t=performance.now(),n=0;const rest=async()=>{if(performance.now()-t>50){await sleep(0);t=performance.now()}};
  for(const o of B.D.values()){for(const q of o.qs||[]){if(q.k!=='b')continue;const h=fnv(W4(q));if(S1.has(h))S2.add(h);else S1.add(h)}await rest()}S1.clear();
  const M=new Map();for(const o of B.D.values()){for(const q of o.qs||[]){if(q.k!=='b')continue;const k=W4(q);if(!S2.has(fnv(k)))continue;const L=M.get(k);if(L)L.push([o,q]);else M.set(k,[[o,q]])}await rest()}
  const bad=new Map(),del=([o,q])=>{if(EDKEEP.has(String(q.i)))return;if(!bad.has(o))bad.set(o,new Set());bad.get(o).add(q)},f1=s=>s.split(' ')[0].slice(0,4);
  M.forEach((L,k)=>{if(L.length<2)return;const A=L.map(x=>askNm(plain(x[1].a))),same=A.every(a=>a===A[0]||a.includes(A[0])||A[0].includes(a)||(f1(a).length>3&&f1(a)===f1(A[0])));if(same||/^[WK] /.test(k))L.slice(1).forEach(del);else L.forEach(del)});
  bad.forEach((S,o)=>{const x=o.qs.length;o.qs=o.qs.filter(q=>!S.has(q));n+=x-o.qs.length});return n}
"""


def auto(x):
    """🔄 تحديث الأسئلة لحاله، ونفس النادي بمفتاح واحد، وأسماء البطولات عربي بس"""
    x.free('ABT', 'ABP', 'ABM', 'ABL', 'autoBuild', 'abCard', 'ckey0', 'CN0')
    x.rep("async function rebuild(head){", AUTO + "async function rebuild(head){")
    x.rep("try{ALLQ=null;META=await build(t=>{log.textContent=t});home()}", "if(ABP){const f=t=>{log.textContent=t};ABL.add(f);f(ABP.t);await ABP.p;ABL.delete(f);if(META&&META.v===Q30V){home();return}}\n  try{ALLQ=null;ABM=1;try{META=await build(t=>{log.textContent=t})}finally{ABM=0}home()}")
    x.rep("if(META&&META.v!==Q30V)w.append(H('div',{class:'card',style:'background:#fdecea", "if(ABP)w.append(abCard());else if(META&&META.v!==Q30V)w.append(H('div',{class:'card',style:'background:#fdecea")
    x.rep("H('div',{class:'card',style:'background:#fdecea;border-color:#e8a29a'},H('h3',{style:'color:#8a1c12'},'⚠️ الأسئلة اللي عندك قديمة'),H('div',{class:'mut',style:'line-height:1.8;color:#5b1a12'},'انصلح غلط كبير: مباريات كؤوس قديمة كان فيها لاعبين من زمن ثاني (زي غريزمان بمباراة سنة 1925)، وطلعت منها أسئلة غلط. جهّزها من جديد مرة وحدة، وتقدّمك ما بيروح.')", "H('div',{class:'card',style:'background:#fff8e1;border-color:#e2c46a'},H('h3',{style:'color:#6b4e00'},'🔄 في نسخة أحدث من الأسئلة'),H('div',{class:'mut',style:'line-height:1.8;color:#5a4300'},ABT?'اختياري، والأسئلة اللي عندك شغّالة. وقت ما تكون مش مستعجل اكبس الزر وخلّي الصفحة مفتوحة لحد ما يخلص. تقدّمك ما بيروح.':'بتتجهّز لحالها أول ما تفتح المكتبة؛ وإذا ضل هالكرت ظاهر، اكبس الزر مرة وحدة. تقدّمك ما بيروح.')")
    x.rep("🆕 في بيانات جديدة من آخر مرة — اكبس «🔄 حدّث الأسئلة»", "🆕 في بيانات جديدة من آخر مرة. اكبس «🔄 حدّث الأسئلة» وقت ما بدك")
    x.rep("function ckey(n){let s=T(n);", "function ckey(n){const k=ckey0(n);return (window.__TMCKA&&window.__TMCKA[k])||k}\nfunction ckey0(n){let s=T(n);")
    x.rep("META.decks=out;META._norm=1}", "META.decks=out;if(window.__TMCN)out.forEach(d=>{const c=window.__TMCN(d.name);if(c&&c!==d.name){CN0.set(c,d.name);d.name0=d.name;d.name=c}});META._norm=1}\nconst CN0=new Map();")
    x.rep("function dcat(n){", "function dcat(n){n=CN0.get(n)||n;")
    x.free('qConf', 'YTH0')
    x.rep("async function build(prog){const B=Bank();", CONF + "async function build(prog){const B=Bank();")
    x.rep("   PFULL=null;mark('save');", "   try{st.conf=await qConf(B)}catch(e){}\n   PFULL=null;mark('save');")
    # فرق الشباب والرديف («كراسنودار 2»، «Jgd.»، «Y17») برّا المسيرات، و«فيليم 2» نادي عادي
    x.rep(r"const YOUTH=/\b(u-?\s?\d{2}|ii|iii|b|c|youth|jugend|juvenil|primavera|reserves?|academy|amateure?|sub-?\d{2}|yth|jong|castilla|atl[eé]tico b)\b/i;",
          r"const YTH0=/\b(u-?\s?\d{2}|iii|youth|jugend|juvenil|primavera|reserves?|res|academy|amateure?|am|sub-?\d{2}|yth|jgd|jug|jong|castilla|y-?\d{2})\b|\b(ii|b|c|[234]|acad\.?)$/i,YOUTH={test:t=>{t=String(t||'').trim();return YTH0.test(t)&&!/^(willem ii|b ?\d{2,4})$/i.test(t)}};")
    x.rep("function plain(txt){return String(txt||'')", "function plain(txt){return (window.__TMCN||String)(String(txt||''))")
    x.rep("const CTRY={'England':", "const CTRY={'Guernsey':'غيرنزي','England':")


def scorebox(x):
    """خانة «الهدافون»: ثلاث مربعات (scorebox.js)"""
    x.rep("function viewScorers(d) {", rd('scorebox.js') + "function viewScorers(d) {")
    x.rep("const sc = [rank(v.players, 'goals', 'الهدافون'), rank(v.players, 'assists', 'صنّاع الأهداف')];", "const sc = [scoreBoxes(v)];")
    x.rep("concat(AB ? [] : sc, [hist, cards]);", "concat(AB ? [] : sc, [hist]);")


def apply(s):
    x = Src(s)
    q30(x)
    squads(x)
    bell(x)
    records(x)
    tools(x)
    viewer(x)
    scorebox(x)
    awards(x)
    league(x)
    cards(x)
    words(x)
    hist(x)
    cups(x)
    auto(x)
    qpool(x)
    snaplight(x)
    nav(x)
    return x.s
