/* 🏛 أصحاب الأرقام الحقيقيين بأندية الدوري الإنجليزي (clubrec.js، 25/12)
   ترانسفيرماركت ما عنده مباريات اللاعبين القدام كاملة، فقايمته كانت تطلع «الهداف التاريخي لبرايتون: غلين موراي».
   المصدر (صاحب الرقم بكل نادي): football-stadiums.co.uk/articles/record-appearances و /record-goalscorers
   الرقم هون رقم النادي. إذا الاسم نفسه عند ترانسفيرماركت، رقم ترانسفيرماركت هو المعتمد، ورقم النادي بالملاحظة.
   إذا لاعب عند ترانسفيرماركت كسر الرقم بعدين، هو اللي بيغلب.
   رقم النادي: أكثر مشاركة ; الهداف التاريخي */
(function(){
const R={281:'Alan Oakes,676;Sergio Agüero,260',11:"David O'Leary,722;Thierry Henry,228",631:'Ron Harris,795;Frank Lampard,211',31:'Ian Callaghan,857;Ian Rush,346',985:'Ryan Giggs,963;Wayne Rooney,253',
148:'Steve Perryman,854;Harry Kane,280',762:'Jimmy Lawrence,505;Alan Shearer,206',1237:'Ernie Wilson,566;Tommy Cook,123',1148:'Ken Coote,559;Jim Towers,163',405:'Charlie Aitken,660;Billy Walker,244',
989:'Steve Fletcher,726;Ron Eyre,229',873:'Jim Cannon,660;Peter Simpson,165',703:'Bob McKinlay,685;Grenville Morris,217',289:'Jimmy Montgomery,627;Bobby Gurney,228',399:'Jack Charlton,773;Peter Lorimer,238',
29:'Neville Southall,750;Dixie Dean,383',931:'Johnny Haynes,658;Gordon Davies,178',677:'Mick Mills,741;Ray Crawford,228',990:'Steve Ogrizovic,601;Clarrie Bourton,182',3008:'Andy Davidson,579;Chris Chilton,222'};
const nz=x=>String(x||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/^sir\s+/,'').replace(/[^a-z]+/g,' ').trim();
/* r = نادي من «أرقام الأندية»، f = apps أو goals ← {n الاسم، v رقم النادي، same نفس أول واحد عند ترانسفيرماركت} */
window.__TMCRX=(r,f)=>{const e=R[String(r&&r.id||'')];if(!e||(r&&r.nt))return null;const [n,v]=e.split(';')[f==='goals'?1:0].split(','),t=((r&&r[f])||[])[0];const same=!!t&&nz(t.name)===nz(n);if(!same&&t&&+t[f]>+v)return null;return{n,v:+v,same}};
})();
