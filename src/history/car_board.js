/* 🗂 لوحة كل اللاعبين ومسيراتهم (زر إضافي بصفحة «مسيرات اللاعبين» المحفوظة، غير الأسئلة) */
function carBoard(d){try{if(!d||d.__tmBoard||!d.querySelector('.snapcard'))return;d.__tmBoard=1;
  const tx=e=>String(e&&e.textContent||'').replace(/\s+/g,' ').trim();
  const st=d.createElement('style');st.textContent=`
#tmBoardBtn{flex:none;font-size:15px!important;padding:7px 12px!important;border-radius:10px;border:1px solid #b07d00;background:#fff3c4;color:#6b4800;font-weight:900;cursor:pointer;font-family:inherit}
#tmBoard{position:fixed;inset:0;z-index:2147483000;background:#eef2f5;overflow:auto;-webkit-overflow-scrolling:touch;direction:rtl;font-family:-apple-system,system-ui,"Segoe UI",Tahoma,sans-serif;color:#16221c}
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
#tmBoard .cs i{font-style:normal;color:#8a979f;font-size:11px}
#tmBoard .ar{color:#9aa7ae;font-size:12px}
#tmBoard .bl{margin:10px 2px 5px;font-size:16px;font-weight:900;color:#2b5d7a;border-bottom:1px solid #d4e0e8;padding-bottom:3px}
#tmBoard .tl.co{background:#eef5fb;border:2px solid #9cc0dc}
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
      cur.L.push({c,nm,en:en&&en!==nm?en:'',kind:m&&m[1]==='trainer'?'coach':'player',id:m?m[2]:'',ph:photo(c,m?m[2]:''),gold:c.getAttribute('data-star')==='1',pos:(d.__plyPos&&m&&d.__plyPos[m[2]])||'',steps})});
    return {out,nG:G.length}};
  const open=()=>{let B=d.getElementById('tmBoard');if(B){B.remove()}const {out}=data();const W=d.defaultView;
    B=d.createElement('div');B.id='tmBoard';const n=out.reduce((s,g)=>s+g.L.length,0);const ng=out.reduce((s,g)=>s+g.L.filter(x=>x.gold).length,0);
    const ttl=tx(d.querySelector('h1'))||'مسيرات اللاعبين';
    B.innerHTML='<div class="bt"><h2></h2><button type="button" class="x">✕ رجوع للأسئلة</button><input type="search" placeholder="👤 دوّر على لاعب أو نادي من المسيرة…"><select></select><label><input type="checkbox" class="og"> ⭐ المميزين بس</label></div><div class="bi"></div>';
    B.querySelector('h2').textContent='🗂 '+ttl.replace(/^⚽\s*/,'')+' — '+n+' لاعب'+(ng?' · ⭐ '+ng+' مميز':'');
    const sel=B.querySelector('select');sel.innerHTML='<option value="">كل الأندية ('+out.length+')</option>'+out.map((g,i)=>'<option value="'+i+'"></option>').join('');[...sel.options].slice(1).forEach((o,i)=>{o.textContent=out[i].n+' ('+out[i].L.length+')'});if(out.length<2)sel.style.display='none';
    const bi=B.querySelector('.bi'),inp=B.querySelector('input[type=search]'),og=B.querySelector('.og');
    const nz=t=>String(t||'').toLowerCase().normalize('NFD').replace(/[̀-ًͯ-ٰٟـ]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/\s+/g,' ').trim();
    const tile=(p,k)=>{const t=d.createElement('div');t.className='tl'+(p.gold?' gold':'');const th=d.createElement('div');th.className='th';
      const kk=d.createElement('span');kk.className='k';kk.textContent=k;th.append(kk);
      let ph;if(p.ph){ph=d.createElement('img');ph.className='ph';ph.src=p.ph;ph.alt='';ph.loading='lazy';ph.referrerPolicy='no-referrer';ph.onerror=()=>{const s=d.createElement('span');s.className='ph';s.textContent='👤';ph.replaceWith(s)}}else{ph=d.createElement('span');ph.className='ph';ph.textContent=p.kind==='coach'?'👔':'👤'}th.append(ph);
      const nn=d.createElement('span');nn.className='n';const b=d.createElement('b');b.textContent=(p.gold?'⭐ ':'')+(p.nm||'؟');nn.append(b);if(p.en){const s=d.createElement('small');s.textContent=p.en;nn.append(s)}th.append(nn);t.append(th);
      const cr=d.createElement('div');cr.className='cr';p.steps.forEach((s,i)=>{if(i){const a=d.createElement('span');a.className='ar';a.textContent='←';cr.append(a)}const cs=d.createElement('span');cs.className='cs';const lg=s.querySelector('.clublogo');if(lg){const L=lg.cloneNode(true);L.removeAttribute('style');cs.append(L)}const nm=d.createElement('span');nm.textContent=tx(s.querySelector('.name'))||tx(s);cs.append(nm);const y=s.querySelector('.years,.yr,.season');if(y&&tx(y)){const ii=d.createElement('i');ii.textContent=' '+tx(y);cs.append(ii)}cr.append(cs)});t.append(cr);
      t.onclick=()=>{try{const C=(W.parent&&W.parent.__TMCAR)||W.top.__TMCAR||W.__TMCAR;if(C&&p.id){C.show({kind:p.kind,id:p.id,name:p.en||p.nm,ph:p.ph});return}}catch(e){}const a=p.c.querySelector('details.snapans');if(a)a.open=true};return t};
    const coTile=o=>{const t=d.createElement('div');t.className='tl co';const th=d.createElement('div');th.className='th';let ph;if(o.ph){ph=d.createElement('img');ph.className='ph';ph.src=o.ph;ph.alt='';ph.referrerPolicy='no-referrer';ph.onerror=()=>{const s=d.createElement('span');s.className='ph';s.textContent='👔';ph.replaceWith(s)}}else{ph=d.createElement('span');ph.className='ph';ph.textContent='👔'}th.append(ph);const nn=d.createElement('span');nn.className='n';const sm=d.createElement('small');sm.textContent='👔 المدرب';const b=d.createElement('b');b.textContent=o.nameA||o.name;nn.append(sm,b);if(o.nameA&&o.name&&o.nameA!==o.name){const e=d.createElement('small');e.textContent=o.name;nn.append(e)}th.append(nn);t.append(th);
      const st=o.car&&(o.car.A||o.car.E);if(st&&st.length){const cr=d.createElement('div');cr.className='cr';st.forEach((x,i)=>{if(i){const a=d.createElement('span');a.className='ar';a.textContent='←';cr.append(a)}const cs=d.createElement('span');cs.className='cs';if(x.lg){const im=d.createElement('img');im.src=x.lg;im.alt='';cs.append(im)}const nm=d.createElement('span');nm.textContent=x.n;cs.append(nm);cr.append(cs)});t.append(cr)}
      t.onclick=()=>{try{const C=(W.parent&&W.parent.__TMCAR)||W.top.__TMCAR;if(C&&o.id)C.show({kind:'coach',id:o.id,name:o.name,ph:o.ph})}catch(e){}};return t};
    const sx=p=>p.sx||(p.sx=nz(p.nm+' '+p.en+' '+p.steps.map(s=>s.textContent).join(' ')));let IO=null;
    const fill=(box,G,L,q,only)=>{const f=d.createDocumentFragment();
      if(G.co&&!only&&(!q||nz(G.co.name+' '+(G.co.nameA||'')+' '+G.n).includes(q))){const gr=d.createElement('div');gr.className='bg';gr.append(coTile(G.co));f.append(gr)}
      const LNS=[['gk','🧤 الحراس'],['df','🛡 الدفاع'],['mf','⚙️ الوسط'],['fw','⚡ الهجوم'],['','👤 مراكز مش معروفة']];const any=L.some(([p])=>p.pos);
      (any?LNS:[['','']]).forEach(([ln,lt])=>{const X=any?L.filter(([p])=>(p.pos||'')===ln):L;if(!X.length)return;if(lt){const lh=d.createElement('div');lh.className='bl';lh.textContent=lt+' · '+X.length;f.append(lh)}const gr=d.createElement('div');gr.className='bg';X.forEach(([p,k])=>gr.append(tile(p,k)));f.append(gr)});
      box.style.minHeight='';box.append(f)};
    const draw=()=>{const q=nz(inp.value),g=sel.value,only=og.checked;if(IO){IO.disconnect();IO=null}bi.textContent='';let shown=0;const W2=bi.clientWidth||W.innerWidth||360,cols=Math.max(1,Math.floor(W2/279));
      try{IO=new W.IntersectionObserver(es=>{es.forEach(e=>{if(!e.isIntersecting)return;const x=e.target;IO.unobserve(x);if(x.__fill){const fn=x.__fill;x.__fill=null;fn()}})},{root:B,rootMargin:'900px 0px'})}catch(e){IO=null}
      out.forEach((G,gi)=>{if(g!==''&&+g!==gi)return;const qG=q&&nz(G.n).includes(q);const L=G.L.map((p,i)=>[p,i+1]).filter(([p])=>(!only||p.gold)&&(!q||qG||sx(p).includes(q)));if(!L.length)return;shown+=L.length;
        const h=d.createElement('div');h.className='bc';h.textContent=G.n+' ';const sm=d.createElement('small');sm.textContent=L.length+' لاعب';h.append(sm);bi.append(h);
        const box=d.createElement('div');box.style.minHeight=(Math.ceil(L.length/cols)*150+(G.co?150:0))+'px';bi.append(box);
        if(IO){box.__fill=()=>fill(box,G,L,q,only);IO.observe(box)}else fill(box,G,L,q,only)});
      if(!shown){const m=d.createElement('div');m.className='mut';m.textContent='ما في حدا بهالبحث.';bi.append(m)}};
    let tm;inp.oninput=()=>{clearTimeout(tm);tm=setTimeout(draw,200)};sel.onchange=og.onchange=draw;B.querySelector('.x').onclick=()=>B.remove();
    d.body.append(B);draw();B.scrollTop=0};
  const add=k=>{const nav=d.querySelector('.snnav');if(!nav){if(k<30)setTimeout(()=>add(k+1),250);return}if(d.getElementById('tmBoardBtn'))return;const b=d.createElement('button');b.type='button';b.id='tmBoardBtn';b.textContent='🗂 كل اللاعبين ومسيراتهم';b.onclick=open;const r=nav.querySelector('.snrow')||nav;r.insertBefore(b,r.firstChild)};add(0);
  d.__tmBoardOpen=open}catch(e){}}
try{window.__TMCARBOARD=carBoard}catch(e){}
