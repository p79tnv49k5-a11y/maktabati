/* 📊 جداول موسم مش إله، وقت القراية (statfix.js، 25/12) — المحفوظ ما بيتغيّر، والجدول اللي بينخفى بيضل باسم statsX.
   ترانسفيرماركت لما ما عنده جدول هدافين لموسم معيّن (السوبر، البطولات القديمة) بيفتح صفحة ثانية بدون ما يحكي:
   ١) قائمة لاعبين اليوم حسب القيمة السوقية (رأس الجدول فيه Market value): موسى ديالو «هداف» كأس آسيا 1956.
   ٢) الهدافين التاريخيين للبطولة كلها (روابطه فيها /saison//wettbewerb/): ياسر القحطاني «هداف» خليجي 1970.
   ٣) موسم ثاني (saison_id بالرابط غير موسم الملف)، أو بطولة ثانية (رمزها بالرابط غير رمز الملف): جداول آسيا للأندية بملف خليجي 1972.
   هالفحص كان مطابق على 1,960 موسم: اللي انخفى ولا هداف منه لعب بهالموسم، واللي ضل كله صح.
   __TMSTW(s,meta) = جدول غلط؟ · __TMSTF(d) = بينخفى */
(function(){
const AL={EPL:'CL',UEFA:'EL',ACCS:'ACLE',AFCL:'ACLE',AFCC:'ACL2'},cd=c=>AL[c]||c;
const SEAS=/^(torschuetzenliste|scorerliste|weisse-?weste)$/;
window.__TMSTW=(s,meta)=>{if(!s)return false;const u=String(s.url||''),id=String(meta&&meta.id||''),c=(u.match(/wettbewerb\/([A-Za-z0-9]+)/)||[])[1]||'';
 if(c&&id&&cd(c.toUpperCase())!==cd(id.toUpperCase()))return true;
 if(!SEAS.test(String(s.key||'')))return false;
 if((s.headers||[]).some(h=>/market value/i.test(String(h||''))))return true;
 const y=(u.match(/saison_id\/(\d{4})/)||[])[1],ms=String(meta&&meta.season||'');if(y&&/^\d{4}$/.test(ms)&&y!==ms)return true;
 return (s.rows||[]).slice(0,3).some(r=>Array.isArray(r)&&r.some(x=>/\/saison\/\/wettbewerb/.test(String(x&&x.h||''))))};
window.__TMSTF=d=>{if(!d||!Array.isArray(d.stats))return 0;const bad=[],ok=[];d.stats.forEach(s=>{(window.__TMSTW(s,d.meta)?bad:ok).push(s)});if(!bad.length)return 0;
 const X=Array.isArray(d.statsX)?d.statsX:[];bad.forEach(s=>{if(!X.some(x=>x&&x.key===s.key&&x.url===s.url))X.push(s)});d.stats=ok;d.statsX=X;return bad.length};
})();
