/* 📖 سطور كرت القصة: بدون سطور فاضية، وبدون ما ينعاد البطل أو المدرب أو الهداف مرتين (edfix.js، 25/12)
   __TMEDF(s,lab) ← {F:[[أيقونة، اسم السطر، القيمة]…]، fx:[الحقائق اللي مش معادة]}
   نفس السطور بكرت القصة وبالخط الزمني وبنص التسجيل وبتحدي 30 (كانت تطلع «undefined» لما المدرب أو الهداف مش مكتوب). */
window.__TMEDF=(s,lab)=>{
 const F=[],N=x=>String(x||'').replace(/[^\u0621-\u064aA-Za-z0-9]+/g,' ').trim();if(!s)return{F,fx:[]};
 lab=Object.assign({},s.lab||{},lab||{});const ok=v=>v!=null&&typeof v!=='object'&&!/^[\s—–-]*$/.test(String(v));
 const put=(i,l,v)=>{if(ok(v))F.push([i,l,String(v).trim()])};
 put('🏟',lab.h==='النهائي'?'مكان النهائي':lab.h||'الاستضافة',s.h);put('👥',lab.n||'عدد المنتخبات',s.n);
 const f=String(s.f||''),m=f.match(/^(البطل|بطلين)\s*:\s*(.+)$/);put('🏆',m?m[1]:/^(ما في نهائي|دوري )/.test(f)?'البطل':'النهائي',m?m[2]:f);
 if(ok(s.r)&&!N(f).includes(N(s.r)))put('🥈','الوصيف',s.r);
 put('👔','مدرب البطل',s.c);put('👟',lab.s||'الهداف',s.s);
 const all=' '+F.map(x=>N(x[2])).join(' ')+' ';
 const fx=(Array.isArray(s.fx)?s.fx:[]).map(x=>typeof x==='string'?x:x&&x.t).filter(ok).filter(x=>{const q=String(x).match(/^(البطل|الوصيف|المدرب|مدرب البطل|الهداف)\s*:\s*(.+)$/);return!(q&&all.includes(' '+N(q[2])+' '))});
 return{F,fx}};
/* نهائي محفوظ ← نسخة القصة تبعته {k,y} (سنة النسخة مش دايمًا سنة المباراة) */
window.__TMFINED=(code,F)=>{try{const ED=window.__TMED,k=ED&&ED.comp({id:code});if(!k||!F)return null;
 if(k==='KLUB'){const y=+window.__TMFINY(F,F._C||'كأس العالم للأندية');return y&&(ED.edst()[k].ed||{})[y]?{k,y}:null}
 if(k==='USC'||k==='IC'){const y=+window.__TMFINY(F,k==='IC'?'الإنتركونتيننتال':'كأس السوبر الأوروبي');return y&&(ED.edst()[k].ed||{})[y]?{k,y}:null}
 const d=window.__TMDT3(F.date);if(k==='AFCL'&&d&&d.y>=2004&&d.y<=2021&&d.m>=7)return(ED.edst()[k].ed||{})[d.y]?{k,y:d.y}:null;
 if(/^(GBCS|SUC|SCI|DFL|FRS)$/.test(k)&&d&&d.y&&d.m){const y=d.m>=7?d.y+1:d.y;return(ED.edst()[k].ed||{})[y]?{k,y}:null}
 const p=n=>String(n).padStart(2,'0'),iso=d&&d.y?d.y+'-'+p(d.m||1)+'-'+p(d.d||1):'';
 const s=window.__TMEDST({id:code,seasonLabel:(F.fo&&F.fo.season)||F.season},iso?[{date:iso}]:[]);return s?{k:s.comp||k,y:+s.year}:null}catch(e){return null}};
/* اسم البطولة بالعربي بس وقت العرض: «كأس الاتحاد الإنجليزي (FA Cup)» ← «كأس الاتحاد الإنجليزي». الاسم المحفوظ (وأرقام الأسئلة) ما بيتغيّر. */
window.__TMCN=t=>{t=t==null?'':String(t);if(!/[A-Za-z]/.test(t))return t;
 return t.replace(/\s*\((?:FA Cup|EFL Cup|DFB-Pokal|KNVB Beker|Taça de Portugal|Taça da Liga|Community Shield|Trophée des Champions|CHAN|AFC Cup|Fairs Cup|FIFA World Player|UEFA|FIFA|MLS Cup)\)/g,'')
  .replace(/الإنتركونتيننتال FIFA/g,'الإنتركونتيننتال').replace(/كأس الاتحاد الأوروبي UEFA Cup/g,'كأس الاتحاد الأوروبي')
  .replace(/للدوري الإنجليزي Championship|لدوري Championship الإنجليزي/g,'للتشامبيونشيب الإنجليزي').replace(/الدوري الإنجليزي Championship|الدرجة الثانية الإنجليزية \(Championship\)|دوري Championship الإنجليزي/g,'التشامبيونشيب الإنجليزي')
  .replace(/ - FIFA\)/g,')').replace(/لدوري MLS الأمريكي/g,'للدوري الأمريكي').replace(/دوري MLS الأمريكي/g,'الدوري الأمريكي').replace(/\(المستوى A\)/g,'(المستوى الأول)').replace(/\(المستوى B\)/g,'(المستوى الثاني)')};
