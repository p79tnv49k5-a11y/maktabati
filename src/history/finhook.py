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
    x.free('cutT', 'eachW', 'HBEST', 'TKL', 'TK_DONE', 'histReset', 'tkPut', 'tkOf', 'tourTop', 'kingQ', 'lgTag', 'fnTag', 'tieTx', 'edS', 'EDSN',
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


def apply(s):
    x = Src(s)
    q30(x)
    squads(x)
    bell(x)
    records(x)
    return x.s
