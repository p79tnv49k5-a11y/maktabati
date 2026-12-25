/* 🔤 أسماء صفحة المسيرات المحفوظة (25/12): الصفحة انحفظت بتحويل حرفي قديم («عظم»، «مصنع الجعة»). بنقرا الاسم الإنجليزي من نسخة .vE لنفس الكرت،
   وبنكتب الاسم المعتمد بالقاموس بنسخة .vA وقت العرض. النسخة المحفوظة نفسها ما بتتغيّر، والاسم اللي مش بالقاموس بيضل زي ما هو. */
function carClub(n){const f=window.__CLUBAR;if(!f||!n)return '';const v=f(n);if(v)return v.replace(/^(.+) يوث$/,'شباب $1');const m=/^(.+?)\s+(?:Youth|Yth\.?)$/.exec(n),b=m&&f(m[1]);return b?'شباب '+b:''}
function carNames(d){try{const A=d.querySelector('.vA'),E=d.querySelector('.vE');if(!A||!E||d.__carNm)return 0;d.__carNm=1;const ar=t=>/[\u0600-\u06ff]/.test(t||'')&&!/[A-Za-z]{3}/.test(t);let n=0;
  const own=e=>[...e.childNodes].find(x=>x.nodeType===3&&x.nodeValue.trim()),put=(e,v)=>{const t=e&&own(e);if(t&&ar(v)&&t.nodeValue.trim()!==v){t.nodeValue=t.nodeValue.match(/^\s*/)[0]+v+t.nodeValue.match(/\s*$/)[0];n++}};
  let UA={};try{UA=JSON.parse(localStorage.getItem('tmArUser')||'{}')||{}}catch(e){}/* الاسم اللي كتبه المستخدم بإيده بيغلب */
  const P={},C={},pl=t=>t in P?P[t]:(P[t]=UA[t]?'':(window.__TMARFX&&window.__TMARFX(t))||''),cl=t=>t in C?C[t]:(C[t]=carClub(t));
  const X=[...A.querySelectorAll('.snapcard')],Y=[...E.querySelectorAll('.snapcard')];if(X.length===Y.length)X.forEach((c,i)=>{const e=Y[i],h=c.querySelector('details.snapans h2'),g=e.querySelector('details.snapans h2');if(h&&g&&own(g))put(h,pl(own(g).nodeValue.trim()));
    const s=c.querySelectorAll('.snapframe .step .name'),z=e.querySelectorAll('.snapframe .step .name');if(s.length===z.length)s.forEach((q,j)=>put(q,cl(z[j].textContent.trim())))});
  /* صفحات «👥 اللاعبين»: نفس اللاعب بالنسختين، برقمه */
  if(!X.length){const L=v=>[...v.querySelectorAll('a[href*="/spieler/"],a[href*="/trainer/"]')],a=L(A),b=L(E),id=x=>(String(x.getAttribute('href')).match(/(\d+)\D*$/)||[])[1];if(a.length===b.length)a.forEach((x,i)=>{if(id(x)===id(b[i]))put(x,pl(b[i].textContent.trim()))})}
  const U=[...A.querySelectorAll('details.snapgrp>summary')],V=[...E.querySelectorAll('details.snapgrp>summary')];if(U.length===V.length)U.forEach((u,i)=>{const m=V[i].textContent.trim().match(/^(.*?)\s*(\(\d+\))?$/),v=cl(m[1]);if(!ar(v))return;const t=own(u),k=t&&t.nodeValue.match(/\(\d+\)/);if(t)put(u,v+(k?' '+k[0]:''))});return n}catch(e){return -1}}
/* 🗂 لوحة كل اللاعبين ومسيراتهم (زر إضافي بصفحة «مسيرات اللاعبين» المحفوظة، غير الأسئلة) */
function carBoard(d){try{if(!d||d.__tmBoard||!d.querySelector('.snapcard'))return;d.__tmBoard=1;const CAR=(en,ar)=>{try{return carClub(en)||ar}catch(e){return ar}};const YTH=/تحت ?\d|U\s?\d\d|أوليفا|Youth|Jugend|Juvenil|Primavera|Academy|أكاديمية|شباب|ناشئين|\bII\b| ب$| B$/i;
  const tx=e=>String(e&&e.textContent||'').replace(/\s+/g,' ').trim();
  const stem=t=>String(t||'').split(/[\s.()-]+/).filter(w=>w.length>2&&!/^(تحت|شباب|الشباب|نادي|الرديف|أكاديمية|جامعة|ثانوية|ناشئين|يوث|يونايتد|سيتي|ستاد|\d+)$/.test(w)),sameClub=(a,b)=>{const B=stem(b);return stem(a).some(w=>B.includes(w))};let FLC=null;
  /* علم النادي من مسيرات باقي اللاعبين بنفس الصفحة */
  const flagOf=t=>{if(!FLC){FLC={};d.querySelectorAll('.vA .snapframe .step').forEach(s=>{const n=tx(s.querySelector('.name')),f=s.querySelector('.country .flag,.country img,.country .qimg');if(n&&f&&!FLC[n])FLC[n]=f})}return FLC[t]||null};
  const st=d.createElement('style');st.textContent=`
#tmBoardBtn{flex:none;font-size:15px!important;padding:7px 12px!important;border-radius:10px;border:1px solid #b07d00;background:#fff3c4;color:#6b4800;font-weight:900;cursor:pointer;font-family:inherit}
#tmBoard{position:fixed;inset:0;z-index:2147483000;background:#eef2f5;overflow:auto;-webkit-overflow-scrolling:touch;direction:rtl;font-family:-apple-system,system-ui,"Segoe UI",Tahoma,sans-serif;color:#16221c}
html.tmBoardOn body>*:not(#tmBoard){display:none!important}
#tmBoard .bt{position:sticky;top:0;z-index:3;background:#1f5f3f;color:#fff;padding:10px 12px calc(10px);display:flex;flex-wrap:wrap;gap:8px;align-items:center}
#tmBoard .bt h2{margin:0;font-size:19px;flex:1 1 200px}
#tmBoard .bt input{flex:1 1 220px;font:inherit;font-size:16px;padding:8px 12px;border-radius:10px;border:0}
#tmBoard .bt button,#tmBoard .bt label{font:inherit;font-size:14.5px;border:1px solid rgba(255,255,255,.5);background:rgba(255,255,255,.14);color:#fff;border-radius:10px;padding:7px 11px;cursor:pointer}
#tmBoard .bt select{font:inherit;font-size:15px;border-radius:10px;padding:7px 8px;border:0;max-width:100%}
#tmBoard .bi{padding:10px 10px 40px}
#tmBoard .bc{margin:14px 0 6px;display:flex;align-items:center;gap:8px;font-size:20px;font-weight:900;color:#1f5f3f;border-bottom:2px solid #c9dccf;padding-bottom:4px}
#tmBoard .bc small{font-size:14px;color:#5b6b62;font-weight:700}
#tmBoard .bg{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:9px}
#tmBoard .tl{background:#fff;border:1px solid #d9e3dc;border-radius:14px;padding:9px 10px;cursor:pointer;box-shadow:0 1px 3px rgba(0,0,0,.05)}
#tmBoard .tl.gold{background:linear-gradient(135deg,#fff6d1,#ffe9a3);border:2px solid #d4a514;box-shadow:0 2px 8px rgba(212,165,20,.3)}
#tmBoard .th{display:flex;align-items:center;gap:9px;margin-bottom:6px}
#tmBoard .th .ph{width:46px;height:56px;border-radius:9px;object-fit:cover;background:#eef3f0;flex:none;display:flex;align-items:center;justify-content:center;font-size:22px}
#tmBoard .th b{font-size:17px;line-height:1.3;display:block}
#tmBoard .th small{font-size:13px;color:#5b6b62;display:block}
#tmBoard .th .n{flex:1;min-width:0}
#tmBoard .th .k{background:#1f5f3f;color:#fff;border-radius:999px;font-size:12px;min-width:24px;height:24px;line-height:24px;text-align:center;padding:0 5px;flex:none}
#tmBoard .tl.gold .th .k{background:#b07d00}
#tmBoard .cr{display:flex;flex-wrap:wrap;gap:4px 3px;align-items:center;font-size:14px;line-height:1.45}
#tmBoard .cs{display:inline-flex;align-items:center;gap:3px;background:#f3f6f4;border-radius:8px;padding:2px 6px}
#tmBoard .tl.gold .cs{background:rgba(255,255,255,.7)}
#tmBoard .cs .clublogo,#tmBoard .cs img{width:18px!important;height:18px!important;min-width:18px;object-fit:contain;background-size:contain!important;background-repeat:no-repeat!important;background-position:center!important;display:inline-block;margin:0!important;border:0!important}
#tmBoard .cs .fg{width:18px!important;height:12px!important;min-width:18px;object-fit:cover;background-size:cover!important;background-position:center!important;border-radius:2px;display:inline-block;margin:0 2px!important;box-shadow:0 0 0 1px rgba(0,0,0,.12);vertical-align:middle}
#tmBoard .cs i{font-style:normal;color:#8a979f;font-size:11px}
#tmBoard .ar{color:#9aa7ae;font-size:12px}
#tmBoard .bl{margin:10px 2px 5px;font-size:16px;font-weight:900;color:#2b5d7a;border-bottom:1px solid #d4e0e8;padding-bottom:3px}
#tmBoard .tl.co{background:#eef5fb;border:2px solid #9cc0dc}
#tmBoard .th .nf{width:22px!important;height:15px!important;object-fit:cover;border-radius:2px;vertical-align:-2px;margin-inline-start:7px;box-shadow:0 0 0 1px rgba(0,0,0,.15);display:inline-block}
#tmBoard .mut{color:#5b6b62;padding:20px;text-align:center}
`;(d.head||d.body).append(st);
  const AR=()=>{const a=d.getElementById('snlgA');const v=d.querySelector(a&&!a.checked?'.vE':'.vA');return v||d.body};
  const photo=(c,id)=>{const im=c.querySelector('details.snapans .snpi img,details.snapans img:not(.clublogo):not(.flag)');if(im&&im.getAttribute('src'))return im.getAttribute('src');const PI=d.__plyInfo;if(PI&&PI[id]&&PI[id].ph)return PI[id].ph;const PP=d.__plyPh;if(PP&&PP[id])return PP[id];return ''};
  const data=()=>{const root=AR();const G=[...root.querySelectorAll('details.snapgrp')];const grpOf=c=>{const g=c.closest('details.snapgrp');const s=g&&g.querySelector('summary');return s?tx(s).replace(/\s*\(\d+\)\s*$/,''):''};
    const GE=[...(d.querySelector('.vE')||root).querySelectorAll('details.snapgrp')];const PC=d.__plyCoach,CK=d.__clubKey;const coachOf=g=>{try{if(!PC||!PC.byClub||!CK)return null;const gi=G.indexOf(g);const ns=[g,GE[gi]].filter(Boolean).map(x=>tx(x.querySelector('summary')).replace(/\s*\(\d+\)\s*$/,''));for(const n of ns){const o=PC.byClub[CK(n)];if(o)return Object.assign({},o,{car:PC.car&&PC.car[o.id]})}}catch(e){}return null};
    const out=[];let cur=null;[...root.querySelectorAll('.snapcard')].forEach(c=>{const gn=grpOf(c)||'كل اللاعبين';if(!cur||cur.n!==gn){const g=c.closest('details.snapgrp');cur={n:gn,L:[],co:g?coachOf(g):null};out.push(cur)}
      const ans=c.querySelector('details.snapans');const a=ans&&ans.querySelector('a[href*="/spieler/"],a[href*="/trainer/"]');const m=a&&String(a.getAttribute('href')).match(/\/(spieler|trainer)\/(\d+)/);
      const h=ans&&ans.querySelector('h2');const nm=h?tx(h):tx(a)||String(c.getAttribute('data-name')||'').slice(0,40);
      const steps=[...c.querySelectorAll('.snapframe .step')].filter(s=>!s.closest('details.snapans'));
      const en=a?String(a.getAttribute('title')||tx(a)):'';
      cur.L.push({c,nm,en:en&&en!==nm&&!/^افتح /.test(en)?en:'',kind:m&&m[1]==='trainer'?'coach':'player',id:m?m[2]:'',ph:photo(c,m?m[2]:''),gold:c.getAttribute('data-star')==='1',pos:(d.__plyPos&&m&&d.__plyPos[m[2]])||'',steps})});
    return {out,nG:G.length}};
  const open=()=>{let B=d.getElementById('tmBoard');if(B){B.remove()}const {out}=data();const W=d.defaultView;
    B=d.createElement('div');B.id='tmBoard';const n=out.reduce((s,g)=>s+g.L.length,0);const ng=out.reduce((s,g)=>s+g.L.filter(x=>x.gold).length,0);
    const ttl=tx(d.querySelector('h1'))||'مسيرات اللاعبين';
    B.innerHTML='<div class="bt"><h2></h2><button type="button" class="rd">🎧 اسمع</button><button type="button" class="x">✕ رجوع للأسئلة</button><input type="search" placeholder="👤 دوّر على لاعب أو نادي من المسيرة…"><select></select><label><input type="checkbox" class="og"> ⭐ المميزين بس</label></div><div class="bi"></div>';
    const LG=(window.__TMONEPDF&&window.__TMONEPDF.LGN)||{};B.querySelector('h2').textContent='🗂 '+ttl.replace(/^⚽\s*/,'').replace(/— ([A-Z]{1,3}\d)(?=$|\s)/,(m,k)=>'— '+(LG[k]||k))+' — '+n+' لاعب'+(ng?' · ⭐ '+ng+' مميز':'');
    const sel=B.querySelector('select');sel.innerHTML='<option value="">كل الأندية ('+out.length+')</option>'+out.map((g,i)=>'<option value="'+i+'"></option>').join('');[...sel.options].slice(1).forEach((o,i)=>{o.textContent=out[i].n+' ('+out[i].L.length+')'});if(out.length<2)sel.style.display='none';
    const bi=B.querySelector('.bi'),inp=B.querySelector('input[type=search]'),og=B.querySelector('.og');
    const nz=t=>String(t||'').toLowerCase().normalize('NFD').replace(/[̀-ًͯ-ٰٟـ]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/\s+/g,' ').trim();
    const tile=(p,k)=>{const t=d.createElement('div');t.className='tl'+(p.gold?' gold':'');const th=d.createElement('div');th.className='th';
      const kk=d.createElement('span');kk.className='k';kk.textContent=k;th.append(kk);
      let ph;if(p.ph){ph=d.createElement('img');ph.className='ph';ph.dataset.fb=p.kind==='coach'?'👔':'👤';ph.src=p.ph;ph.alt='';ph.loading='lazy';ph.referrerPolicy='no-referrer';ph.onerror=()=>{const s=d.createElement('span');s.className='ph';s.textContent='👤';ph.replaceWith(s)}}else{ph=d.createElement('span');ph.className='ph';ph.textContent=p.kind==='coach'?'👔':'👤'}th.append(ph);
      const nn=d.createElement('span');nn.className='n';const b=d.createElement('b');b.textContent=(p.gold?'⭐ ':'')+(p.nm||'؟');nn.append(b);try{const PI=d.__plyInfo,x=PI&&p.id&&PI[p.id];if(x&&x.fl){const f=d.createElement('img');f.className='nf';f.src=x.fl;f.alt='';f.title=x.nat||'';b.append(f)}}catch(e){}if(p.en){const s=d.createElement('small');s.textContent=p.en;nn.append(s)}th.append(nn);t.append(th);
      const cr=d.createElement('div');cr.className='cr';p.steps.forEach((s,i)=>{if(i){const a=d.createElement('span');a.className='ar';a.textContent='←';cr.append(a)}const cs=d.createElement('span');cs.className='cs';const lg=s.querySelector('.clublogo');if(lg){const L=lg.cloneNode(true);L.removeAttribute('style');cs.append(L)}const nm=d.createElement('span');nm.textContent=tx(s.querySelector('.name'))||tx(s);cs.append(nm);let fl=s.querySelector('.country .flag,.country img,.country .qimg');if(!fl&&YTH.test(tx(s))){for(let j=i+1;j<p.steps.length&&!fl;j++)if(sameClub(tx(s.querySelector('.name')),tx(p.steps[j].querySelector('.name'))))fl=p.steps[j].querySelector('.country .flag,.country img,.country .qimg')}if(fl){const F=fl.cloneNode(true);F.removeAttribute('style');F.classList.add('fg');F.title=tx(s.querySelector('.country'));cs.append(F)}const y=s.querySelector('.years,.yr,.season');if(y&&tx(y)){const ii=d.createElement('i');ii.textContent=' '+tx(y);cs.append(ii)}cr.append(cs)});t.append(cr);
      t.onclick=()=>{try{const C=(W.parent&&W.parent.__TMCAR)||W.top.__TMCAR||W.__TMCAR;if(C&&p.id){C.show({kind:p.kind,id:p.id,name:p.en||p.nm,ph:p.ph});return}}catch(e){}const a=p.c.querySelector('details.snapans');if(a)a.open=true};return t};
    const coTile=o=>{const t=d.createElement('div');t.className='tl co';const th=d.createElement('div');th.className='th';let ph;if(o.ph){ph=d.createElement('img');ph.className='ph';ph.dataset.fb='👔';ph.src=o.ph;ph.alt='';ph.referrerPolicy='no-referrer';ph.onerror=()=>{const s=d.createElement('span');s.className='ph';s.textContent='👔';ph.replaceWith(s)}}else{ph=d.createElement('span');ph.className='ph';ph.textContent='👔'}th.append(ph);const nn=d.createElement('span');nn.className='n';const sm=d.createElement('small');sm.textContent='👔 المدرب';const b=d.createElement('b');const FN=o.name&&window.__TMARFX&&window.__TMARFX(o.name);b.textContent=FN||o.nameA||o.name;nn.append(sm,b);if(o.fl){const f=d.createElement('img');f.className='nf';f.src=o.fl;f.alt='';f.title=o.nat||'';b.append(f)}if(o.nameA&&o.name&&o.nameA!==o.name){const e=d.createElement('small');e.textContent=o.name;nn.append(e)}th.append(nn);t.append(th);
      const st=o.car&&(o.car.A||o.car.E);if(st&&st.length){const cr=d.createElement('div');cr.className='cr';st.forEach((x,i)=>{if(i){const a=d.createElement('span');a.className='ar';a.textContent='←';cr.append(a)}const cs=d.createElement('span');cs.className='cs';if(x.lg){const im=d.createElement('img');im.src=x.lg;im.alt='';cs.append(im)}const xn=CAR(x.en,x.n);const nm=d.createElement('span');nm.textContent=xn;cs.append(nm);const xf=x.fl||(YTH.test(x.n)?((st.slice(i+1).find(z=>z.fl&&sameClub(x.n,z.n))||{}).fl||''):'');if(xf){const f=d.createElement('img');f.src=xf;f.alt='';f.className='fg';cs.append(f)}else{const F0=flagOf(xn)||flagOf(xn.replace(/^شباب | تحت \d+$| الرديف$/g,''));if(F0){const f=F0.cloneNode(true);f.removeAttribute('style');f.classList.add('fg');cs.append(f)}}cr.append(cs)});t.append(cr)}
      t.onclick=()=>{try{const C=(W.parent&&W.parent.__TMCAR)||W.top.__TMCAR;if(C&&o.id)C.show({kind:'coach',id:o.id,name:o.name,ph:o.ph})}catch(e){}};return t};
    const sx=p=>p.sx||(p.sx=nz(p.nm+' '+p.en+' '+p.steps.map(s=>s.textContent).join(' ')));let IO=null;
    const fill=(box,G,L,q,only)=>{const f=d.createDocumentFragment();
      if(G.co&&!only&&(!q||nz(G.co.name+' '+(G.co.nameA||'')+' '+G.n).includes(q))){const gr=d.createElement('div');gr.className='bg';gr.append(coTile(G.co));f.append(gr)}
      const LNS=[['gk','🧤 الحراس'],['df','🛡 الدفاع'],['mf','⚙️ الوسط'],['fw','⚡ الهجوم'],['','👤 مراكز مش معروفة']];const any=L.some(([p])=>p.pos);
      (any?LNS:[['','']]).forEach(([ln,lt])=>{const X=any?L.filter(([p])=>(p.pos||'')===ln):L;if(!X.length)return;if(lt){const lh=d.createElement('div');lh.className='bl';lh.textContent=lt+' · '+X.length;f.append(lh)}const gr=d.createElement('div');gr.className='bg';X.forEach(([p,k])=>gr.append(tile(p,k)));f.append(gr)});
      box.style.minHeight='';box.append(f)};
    /* الأندية واللاعبين اللي طالعين حسب النادي المختار والبحث والمميزين */
    const pick=(q,g,only)=>{const R=[];out.forEach((G,gi)=>{if(g!==''&&+g!==gi)return;const qG=q&&nz(G.n).includes(q);const L=G.L.map((p,i)=>[p,i+1]).filter(([p])=>(!only||p.gold)&&(!q||qG||sx(p).includes(q)));if(L.length)R.push([G,L])});return R};
    const clubHead=(G,L)=>{const h=d.createElement('div');h.className='bc';h.textContent=G.n+' ';const sm=d.createElement('small');sm.textContent=L.length+' لاعب';h.append(sm);return h};
    const draw=()=>{const q=nz(inp.value),g=sel.value,only=og.checked;if(IO){IO.disconnect();IO=null}bi.textContent='';let shown=0;const W2=bi.clientWidth||W.innerWidth||360,cols=Math.max(1,Math.floor(W2/279));
      try{IO=new W.IntersectionObserver(es=>{es.forEach(e=>{if(!e.isIntersecting)return;const x=e.target;IO.unobserve(x);if(x.__fill){const fn=x.__fill;x.__fill=null;fn()}})},{root:B,rootMargin:'900px 0px'})}catch(e){IO=null}
      pick(q,g,only).forEach(([G,L])=>{shown+=L.length;
        const h=clubHead(G,L);bi.append(h);
        const box=d.createElement('div');box.style.minHeight=(Math.ceil(L.length/cols)*150+(G.co?150:0))+'px';bi.append(box);
        box.__G=G;box.__h=h;box.__fillNow=()=>{if(box.__done)return;box.__done=1;box.__fill=null;fill(box,G,L,q,only)};if(IO){box.__fill=box.__fillNow;IO.observe(box)}else box.__fillNow()});
      if(!shown){const m=d.createElement('div');m.className='mut';m.textContent='ما في حدا بهالبحث.';bi.append(m)}};
    let tm;inp.oninput=()=>{clearTimeout(tm);tm=setTimeout(draw,200)};sel.onchange=og.onchange=draw;B.querySelector('.x').onclick=()=>{try{RDr()&&RDr().stop()}catch(e){}B.remove();B.__back()};
    /* 🎧 بيقرا كل نادي: اسمه ومدربه، وبعدين كل لاعب وأنديته (بدون إنجازات)، وبيكمّل للنادي اللي بعده */
    const RDr=()=>{try{return W.parent.__TMREAD||W.top.__TMREAD||W.__TMREAD}catch(e){return W.__TMREAD}};
    const boxes=()=>[...bi.children].filter(x=>x.__G);
    const readClub=i=>{const R=RDr(),X=boxes();const bx=X[i];if(!R||!bx)return;if(bx.__fillNow)bx.__fillNow();const P=[{t:'نادي '+bx.__G.n,el:bx.__h}];
      bx.querySelectorAll('.bl,.tl').forEach(t=>{if(t.classList.contains('bl')){P.push({t:tx(t).replace(/^[^\p{L}]+/u,'').replace(/\s*·\s*\d+\s*$/,''),el:t});return}const nm=tx(t.querySelector('.th b')).replace(/^⭐\s*/,'');const cl=[...t.querySelectorAll('.cr .cs')].map(c=>tx(c.querySelector('span:not(.clublogo)'))||tx(c)).filter(Boolean);
        P.push({t:(t.classList.contains('co')?'المدرب '+nm:nm)+(cl.length?': '+cl.join('، ')+'.':'.'),el:t})});
      R.play(P,{nextL:'النادي الجاي',prevL:'النادي اللي قبل',title:'🗂 '+bx.__G.n,next:X[i+1]?()=>readClub(i+1):null,prev:i>0?()=>readClub(i-1):null})};
    B.querySelector('.rd').onclick=()=>{const X=boxes();let i=X.findIndex(b=>b.getBoundingClientRect().bottom>80);readClub(i<0?0:i)};
    /* 📄 نسخة الـPDF (shot.js): اللوحة كلها معبّاية (الشاشة بتعبّي وهو بينزل بس)، وبدون الأزرار، وعلى نفس الاختيار اللي قدامه */
    B.__pdf=()=>{const q=nz(inp.value),g=sel.value,only=og.checked,P=pick(q,g,only),n=P.reduce((a,x)=>a+x[1].length,0);
      const club=([G,L])=>{const b=d.createElement('div');b.append(clubHead(G,L));const x=d.createElement('div');fill(x,G,L,q,only);b.append(x);return b};
      const shell=slot=>{const C=d.createElement('div');const z0=d.createElement('style');z0.textContent='body{padding:0!important;margin:0!important;border:0!important;max-width:none!important}';C.append(z0);C.id='tmBoard';const im=(e,k,v)=>e.style.setProperty(k,v,'important');im(C,'position','static');im(C,'overflow','visible');im(C,'z-index','auto');const t=d.createElement('div');t.className='bt';im(t,'position','static');const h=d.createElement('h2');h.textContent=B.querySelector('h2').textContent;t.append(h);
        const f=[g!==''?out[+g].n:'',q?'بحث: '+inp.value.trim():'',only?'⭐ المميزين بس':''].filter(Boolean).join(' · ');if(f){const s=d.createElement('b');s.textContent=f+' ('+n+')';t.append(s)}
        const i=d.createElement('div');i.className='bi';C.append(t,i);if(slot){const z=d.createElement('div');z.id='pz-slot';i.append(z)}else P.forEach(x=>i.append(club(x)));return C};
      return{n,name:tx(d.querySelector('h1')),pick:g!==''?out[+g].n:only?'المميزين':q?inp.value.trim():'',all:()=>shell(0),slot:()=>shell(1),groups:P.map(x=>({t:x[0].n,get:()=>club(x)}))}};
    /* صفحة الأسئلة اللي ورا بتنخفى واللوحة مفتوحة (آلاف الكروت والصور بالذاكرة)، وبترجع لنفس الكرت */
    const at=(()=>{try{for(let y=90;y<W.innerHeight;y+=60){const e=d.elementFromPoint(W.innerWidth/2,y),c=e&&e.closest('.snapcard,details.snapgrp>summary');if(c)return[c,c.getBoundingClientRect().top]}}catch(e){}return null})(),y0=W.scrollY;
    B.__back=()=>{d.documentElement.classList.remove('tmBoardOn');W.scrollTo(0,y0);if(at){for(let i=0;i<3;i++)W.scrollBy(0,at[0].getBoundingClientRect().top-at[1])}};
    d.body.append(B);d.documentElement.classList.add('tmBoardOn');draw();B.scrollTop=0};
  const add=k=>{const nav=d.querySelector('.snnav');if(!nav){if(k<30)setTimeout(()=>add(k+1),250);return}if(d.getElementById('tmBoardBtn'))return;const b=d.createElement('button');b.type='button';b.id='tmBoardBtn';b.textContent='🗂 كل اللاعبين ومسيراتهم';b.onclick=open;const r=nav.querySelector('.snrow')||nav;r.insertBefore(b,r.firstChild)};add(0);
  d.__tmBoardOpen=open}catch(e){}}
/* 🎧 قائمة اللاعبين: النادي ومدربه، بعدين الحراس والدفاع والوسط والهجوم بالأسماء بس */
function plyRead(d){try{if(!d||d.__tmPlyRead)return;d.__tmPlyRead=1;const W=d.defaultView;const tx=e=>String(e&&e.textContent||'').replace(/\s+/g,' ').trim();
  const RDr=()=>{try{return W.parent.__TMREAD||W.top.__TMREAD||W.__TMREAD}catch(e){return W.__TMREAD}};
  const act=()=>{const a=d.getElementById('snlgA');return d.querySelector(a&&!a.checked?'.vE':'.vA')||d.body};
  const LG=t=>{t=String(t||'');if(/حارس|حراس|goal ?keeper|keeper|torwart/i.test(t))return 'gk';if(/وسط|ارتكاز|صانع|midfield|playmaker|mittelfeld/i.test(t))return 'mf';if(/دفاع|ظهير|مدافع|قلب|back|defen|sweeper|libero|abwehr|verteidig/i.test(t))return 'df';if(/جناح|مهاجم|هجوم|حربة|wing|forward|striker|attack|sturm/i.test(t))return 'fw';return ''};
  const LN={gk:'الحراس',df:'الدفاع',mf:'الوسط',fw:'الهجوم','':'لاعبين ثانيين'};
  const secs=()=>[...act().querySelectorAll('section')].filter(s=>s.style.display!=='none'&&s.querySelector('tbody tr'));
  const readSec=i=>{const R=RDr(),S=secs(),s=S[i];if(!R||!s)return;const h=s.querySelector('h3,h2');const ttl=tx(h).replace(/\s*\(\d+[^)]*\)\s*$/,'');const P=[{t:ttl,el:h||s}];
    const co=s.querySelector('.sncoach')||(s.previousElementSibling&&s.previousElementSibling.classList&&s.previousElementSibling.classList.contains('sncoach')?s.previousElementSibling:null);const cn=co&&co.querySelector('.cn');if(cn)P.push({t:'المدرب: '+tx(cn),el:co});
    const G={gk:[],df:[],mf:[],fw:[],'':[]};let cur='',curEl=null;s.querySelectorAll('tbody tr').forEach(tr=>{if(tr.classList.contains('tm9-sub')){cur=LG(tx(tr));curEl=tr;return}if(tr.style.display==='none')return;const a=tr.querySelector('.tm9-person a')||tr.querySelector('a[href*="/spieler/"],a[href*="/trainer/"]');const nm=tx(a);if(!nm)return;G[cur].push({nm,tr,sub:curEl})});
    ['gk','df','mf','fw',''].forEach(k=>{const L=G[k];if(!L.length)return;P.push({t:LN[k],el:L[0].sub||L[0].tr});L.forEach((x,j)=>P.push({t:x.nm+(j===L.length-1?'.':'،'),el:x.tr}))});
    R.play(P,{nextL:'النادي الجاي',prevL:'النادي اللي قبل',title:'👥 '+ttl,next:S[i+1]?()=>readSec(i+1):null,prev:i>0?()=>readSec(i-1):null})};
  const add=k=>{const q=d.getElementById('snSec');if(!q){if(k<30)setTimeout(()=>add(k+1),250);return}if(d.getElementById('tmPlyRd'))return;const b=d.createElement('button');b.type='button';b.id='tmPlyRd';b.textContent='🎧 اسمع اللاعبين';b.style.cssText='border:1px solid #2e9d5b;background:#e8f6ee;color:#1f6b46;border-radius:999px;padding:6px 12px;font-weight:800;font-family:inherit;font-size:14px;cursor:pointer';
    b.onclick=()=>{const S=secs();let i=S.findIndex(x=>x.getBoundingClientRect().bottom>120);readSec(i<0?0:i)};q.parentNode.appendChild(b)};add(0)}catch(e){}}
try{window.__TMCARNAMES=carNames;window.__TMCARBOARD=carBoard;window.__TMPLYREAD=plyRead}catch(e){}
