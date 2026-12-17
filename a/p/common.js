{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
if(location.hash==='#mobile')document.documentElement.classList.add('mobile');

/* 字級 */
const fsApply=v=>{const h=document.documentElement;h.classList.remove('fs-s','fs-l');if(v)h.classList.add(v);$$('.fs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.fs===v?'true':'false'))};
$$('.fs button').forEach(b=>b.addEventListener('click',()=>{fsApply(b.dataset.fs);store.set('mol-fs',b.dataset.fs)}));
fsApply(store.get('mol-fs')||'');

/* 頁首捲動陰影、手機選單 */
const hd=$('header.site');
const onScroll=()=>hd&&hd.classList.toggle('shadow',scrollY>10);addEventListener('scroll',onScroll,{passive:true});
const bg=$('.burger'),nv=$('nav.main');
if(bg)bg.addEventListener('click',()=>{const o=nv.classList.toggle('open');bg.setAttribute('aria-expanded',o)});

/* 手機預覽 */
const mp=$('.mprev');
$$('[data-mobile]').forEach(b=>b.addEventListener('click',()=>{$('iframe',mp).src=location.pathname.split('/').pop()+'#mobile';mp.classList.add('on');$('.x',mp).focus()}));
if(mp)$('.x',mp).addEventListener('click',()=>{mp.classList.remove('on');$('iframe',mp).src='about:blank'});

/* 輪播：原生捲動、6.5 秒、可暫停、進度條 */
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
$$('.car').forEach(c=>{
  const tr=$('.track',c),items=[...tr.children],bar=$('.prog i',c),pb=$('.pause',c),dots=$$('.dot',c);
  let i=0,el=0,paused=reduce||c.dataset.auto==='off',raf;
  const per=()=>Math.max(1,Math.round(tr.clientWidth/items[0].getBoundingClientRect().width));
  const go=n=>{const max=items.length-per();i=n>max?0:n<0?max:n;tr.scrollTo({left:items[i].offsetLeft-items[0].offsetLeft,behavior:reduce?"auto":"smooth"});el=0;dots.forEach((d,k)=>d.setAttribute('aria-current',k===i?'true':'false'))};
  $$('.prev',c).forEach(b=>b.addEventListener('click',()=>go(i-1)));
  $$('.next',c).forEach(b=>b.addEventListener('click',()=>go(i+1)));
  dots.forEach((d,k)=>d.addEventListener('click',()=>go(k)));
  tr.addEventListener('keydown',e=>{if(e.key==='ArrowRight')go(i+1);if(e.key==='ArrowLeft')go(i-1)});
  tr.addEventListener('scroll',()=>{const w=items[0].getBoundingClientRect().width;const n=Math.round(tr.scrollLeft/w);if(n!==i){i=n;dots.forEach((d,k)=>d.setAttribute('aria-current',k===i?'true':'false'))}},{passive:true});
  const setP=p=>{paused=p;if(pb){pb.setAttribute('aria-pressed',p);pb.querySelector('span').textContent=p?'繼續播放':'停止播放';pb.querySelector('svg').innerHTML=p?'<path d="M8 5l11 7-11 7z" fill="currentColor"/>':'<path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/>'}};
  dots.forEach((d,k)=>d.setAttribute('aria-current',k===0?'true':'false'));
  if(pb){pb.addEventListener('click',()=>setP(!paused));setP(paused)}
  c.addEventListener('focusin',()=>c.dataset.hold=1);c.addEventListener('focusout',()=>delete c.dataset.hold);
  let last=performance.now();
  const loop=now=>{const dt=now-last;last=now;if(!paused&&!c.dataset.hold&&!document.hidden){el+=dt;if(bar)bar.style.width=Math.min(100,el/65)+'%';if(el>=6500)go(i+1)}raf=requestAnimationFrame(loop)};
  raf=requestAnimationFrame(loop);
});

/* 頁籤 */
$$('[role=tablist]').forEach(tl=>{
  const tabs=$$('[role=tab]',tl);
  const sel=t=>{tabs.forEach(x=>{const on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;const p=document.getElementById(x.getAttribute('aria-controls'));if(p)p.hidden=!on})};
  tabs.forEach((t,k)=>{t.addEventListener('click',()=>sel(t));t.addEventListener('keydown',e=>{const d=(e.key==='ArrowRight'||e.key==='ArrowDown')?1:(e.key==='ArrowLeft'||e.key==='ArrowUp')?-1:0;if(d)e.preventDefault();if(d){const n=tabs[(k+d+tabs.length)%tabs.length];n.focus();sel(n)}})});
});

/* 常見問答分類按鈕 */
$$('.faqcats').forEach(fc=>{
  const list=document.getElementById(fc.dataset.for),bs=$$('button',fc);
  bs.forEach(b=>b.addEventListener('click',()=>{bs.forEach(x=>x.setAttribute('aria-pressed',x===b));const c=b.dataset.c;let n=0;$$('details',list).forEach(d=>{const show=c==='全部'||d.dataset.c===c;d.hidden=!show;if(show)n++});const st=$('.faqcount',list.parentElement);if(st)st.textContent=b.textContent.trim()+'：共 '+n+' 則'}));
});

/* Cookie 同意管理（模擬） */
const ck=$('.ck'),dl=$('.dlg'),toast=$('.toast');
if(ck){
  const show=m=>{toast.textContent=m;toast.classList.add('on');setTimeout(()=>toast.classList.remove('on'),2400)};
  const boxes=$$('[data-ck]',dl);
  const save=(v,how)=>{store.set('mol-ck',JSON.stringify({v,t:Date.now()}));ck.classList.remove('on');dl.classList.remove('on');show(how)};
  const pick=()=>{const v={};boxes.forEach(b=>v[b.dataset.ck]=b.checked?1:0);return v};
  const open=()=>{const s=JSON.parse(store.get('mol-ck')||'{}').v||{};boxes.forEach(b=>b.checked=!!s[b.dataset.ck]);dl.classList.add('on');boxes[0].focus()};
  $('#ck-all').addEventListener('click',()=>{const v={};boxes.forEach(b=>v[b.dataset.ck]=1);save(v,'已接受全部 Cookie')});
  $('#ck-min').addEventListener('click',()=>save({},'已拒絕非必要 Cookie，僅使用必要性 Cookie'));
  $('#ck-set').addEventListener('click',open);
  $$('.ck-open').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();open()}));
  $('#ck-save').addEventListener('click',()=>{const v=pick();const n=Object.values(v).filter(Boolean).length;save(v,n?'已儲存偏好：啟用 '+n+' 類非必要 Cookie':'已儲存偏好：僅使用必要性 Cookie')});
  $('#ck-revoke').addEventListener('click',()=>{boxes.forEach(b=>b.checked=false);save({},'已撤回全部非必要 Cookie 同意')});
  $('#ck-cancel').addEventListener('click',()=>{dl.classList.remove('on');if(!store.get('mol-ck'))ck.classList.add('on')});
  dl.addEventListener('keydown',e=>{if(e.key==='Escape')$('#ck-cancel').click()});
  $$('.ck-reset').forEach(b=>b.addEventListener('click',()=>{try{localStorage.removeItem('mol-ck')}catch(e){}ck.classList.add('on');scrollTo({top:document.body.scrollHeight})}));
  if(!store.get('mol-ck')&&!new URLSearchParams(location.search).has('shot'))setTimeout(()=>ck.classList.add('on'),900);
}

/* 第二輪視覺資產：只加裝飾圖示與圖片，不改任何可見文案 */
const icon=(path,cls='')=>`<span class="${cls}" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${path}</svg></span>`;
if($('.bizA')){
  const paths=[
    '<path d="M12 3v17M5 7h14M7 7l-4 7h8L7 7zm10 0-4 7h8l-4-7zM7 21h10"/>',
    '<path d="M4 13l4-4 4 3 4-3 4 4M3 14l5 5 4-3 4 3 5-5"/>',
    '<circle cx="12" cy="12" r="8"/><path d="M12 7v5l3 2"/>',
    '<path d="M12 3c5 2 8 5 8 9H4c0-4 3-7 8-9zM6 12v7m12-7v7M4 19h16"/>',
    '<path d="M5 9h14v10H5zM8 9c0-4 8-4 8 0M9 14h6"/>',
    '<path d="M4 13c0-6 3-9 8-9s8 3 8 9M3 13h18v4H3zM8 17v3m8-3v3"/>',
    '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V4h8v3M3 12h18M10 12v2h4v-2"/>',
    '<path d="M12 3l1.8 5.2H19l-4.2 3.2 1.6 5.3-4.4-3-4.4 3 1.6-5.3L5 8.2h5.2z"/>'
  ];
  $$('.bizA .bpan>[role=tabpanel]').forEach((p,i)=>p.insertAdjacentHTML('beforeend',icon(paths[i],'biz-ill')));
  $$('.news .card time').forEach(t=>{const v=t.textContent.trim(),m=v.match(/^(\d{4}-\d{2}-)(\d{2})$/);if(m)t.innerHTML=`<span class="ym">${m[1]}</span><span class="day">${m[2]}</span>`});
  const orgPaths=[
    '<path d="M4 20h16M7 20V9l5-5 5 5v11M9 12h6M9 15h6"/>',
    '<path d="M12 3c5 2 8 5 8 9H4c0-4 3-7 8-9zM3 12h18v4H3zM8 16v4m8-4v4"/>',
    '<path d="M5 5h14v14H5zM8 9h8M8 13h5M8 16h7"/>',
    '<circle cx="12" cy="12" r="8"/><path d="M12 7v10M9 9h5a2 2 0 010 4h-4a2 2 0 000 4h5"/>',
    '<path d="M4 18h16M6 18V8h12v10M9 8V5h6v3M9 12h6"/>'
  ];
  $$('.orgs a .ic').forEach((n,i)=>n.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${orgPaths[i]}</svg>`);
  const faqPaths=['<path d="M5 6h14M5 12h14M5 18h14"/>','<path d="M6 4h12v16H6zM9 8h6M9 12h4"/>','<path d="M4 8h16v10H4zM8 8V5h8v3"/>','<circle cx="12" cy="12" r="8"/><path d="M12 7v5l3 2"/>','<path d="M5 4h14v16H5zM8 8h8M8 12h8M8 16h5"/>'];
  $$('.faqcats button').forEach((b,i)=>b.insertAdjacentHTML('afterbegin',icon(faqPaths[i%faqPaths.length],'faq-cat-icon')));
}
if($('#life')){
  const journey={jp0:'journey_job.webp',jp3:'journey_help.webp',jp4:'journey_retire.webp'};
  Object.entries(journey).forEach(([id,src])=>{const p=$(`#${id} .jpic`);if(p&&!p.classList.contains('b2')){p.classList.remove('ill');p.innerHTML=`<img src="${src}" alt="" loading="lazy">`}});
  const paths=['<circle cx="10" cy="10" r="6"/><path d="M15 15l5 5"/>','<rect x="4" y="7" width="16" height="13" rx="2"/><path d="M8 7V4h8v3"/>','<path d="M12 21s-7-4-7-10a4 4 0 017-3 4 4 0 017 3c0 6-7 10-7 10z"/>','<path d="M12 3l9 17H3zM12 10v4m0 3v.1"/>','<path d="M4 20V10l8-6 8 6v10M9 20v-6h6v6"/>','<path d="M4 18h16M6 18V8h12v10M9 8V5h6v3"/>','<path d="M12 3v18M4 9h16M6 9l-3 6h6L6 9zm12 0-3 6h6l-3-6z"/>','<path d="M5 5h14v14H5zM8 9h8M8 13h6"/>'];
  $$('.bizrow a').forEach((a,i)=>a.insertAdjacentHTML('afterbegin',icon(paths[i%paths.length],'biz-icon')));
}
}
/* 統計圖表（資料取自勞動統計專網） */
{
const NS='http://www.w3.org/2000/svg';
const M=['114/10','11','12','115/1','2','3','4','5','6','7','8','9','10'];
const fmt=(v,d)=>v.toLocaleString('zh-TW',{minimumFractionDigits:d,maximumFractionDigits:d});
const draw=el=>{
  const t=el.dataset.chart,v=JSON.parse(el.dataset.v),d=+(el.dataset.d||0),lab=el.dataset.l?JSON.parse(el.dataset.l):M;
  const W=el.clientWidth,H=el.clientHeight;if(!W||!H)return;
  const c=getComputedStyle(el),col=c.getPropertyValue('--c').trim()||'#2b4c9b',col2=c.getPropertyValue('--c2').trim()||col,ink=c.getPropertyValue('--ink').trim()||'#1c1f3a';
  let s='';
  if(t==='line'||t==='spark'){
    const sp=t==='spark',pl=sp?4:46,pr=sp?6:70,pt=sp?6:22,pb=sp?6:34;
    const lo=Math.min(...v),hi=Math.max(...v),pad=(hi-lo)*.25||1,a=lo-pad,b=hi+pad;
    const X=i=>pl+i*(W-pl-pr)/(v.length-1),Y=y=>pt+(b-y)/(b-a)*(H-pt-pb);
    const pts=v.map((y,i)=>X(i).toFixed(1)+','+Y(y).toFixed(1)).join(' ');
    const gid='g'+Math.random().toString(36).slice(2,7);
    s+=`<defs><linearGradient id="${gid}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${col}" stop-opacity=".22"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></linearGradient></defs>`;
    if(!sp){const n=4;for(let k=0;k<=n;k++){const y=a+(b-a)*k/n,yy=Y(y);s+=`<line x1="${pl}" x2="${W-pr}" y1="${yy}" y2="${yy}" stroke="#e3e6ef"/><text x="${pl-8}" y="${yy+5}" text-anchor="end" font-size="15" fill="#6b7086">${fmt(y,2)}</text>`}
      const step=W<560?4:2;v.forEach((_,i)=>{if(i%step===0||i===v.length-1)s+=`<text x="${X(i)}" y="${H-8}" text-anchor="middle" font-size="15" fill="#6b7086">${lab[i]}</text>`})}
    s+=`<polygon points="${X(0)},${H-pb} ${pts} ${X(v.length-1)},${H-pb}" fill="url(#${gid})"/><polyline points="${pts}" fill="none" stroke="${col}" stroke-width="${sp?2.5:3.5}" stroke-linejoin="round" stroke-linecap="round"/>`;
    const lx=X(v.length-1),ly=Y(v[v.length-1]);
    s+=`<circle cx="${lx}" cy="${ly}" r="${sp?4:7}" fill="#fff" stroke="${col2}" stroke-width="3"/>`;
    if(!sp)s+=`<rect x="${lx+12}" y="${ly-16}" width="58" height="32" rx="6" fill="${col2}"/><text x="${lx+41}" y="${ly+6}" text-anchor="middle" font-size="16" font-weight="700" fill="${ink}">${fmt(v[v.length-1],d)}</text>`;
  }else if(t==='bars'){
    const pl=6,pr=6,pt=30,pb=30,lo=+(el.dataset.base||0),mx=Math.max(...v),hi=mx+(mx-lo)*.12,n=v.length,bw=(W-pl-pr)/n;
    const bg='b'+Math.random().toString(36).slice(2,7),lg='l'+Math.random().toString(36).slice(2,7);
    s+=`<defs><linearGradient id="${bg}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${(c.getPropertyValue('--b1').trim()||'#b4532a')}"/><stop offset="1" stop-color="${(c.getPropertyValue('--b2').trim()||'#f2c46d')}"/></linearGradient><linearGradient id="${lg}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${(c.getPropertyValue('--b3').trim()||'#e08a5c')}"/><stop offset="1" stop-color="${(c.getPropertyValue('--b4').trim()||'#f0bd55')}"/></linearGradient></defs>`;
    v.forEach((y,i)=>{const h=(H-pt-pb)*(y-lo)/(hi-lo),x=pl+i*bw+bw*.18,w=bw*.64,last=i===n-1;
      s+=`<rect x="${x}" y="${pt}" width="${w}" height="${H-pt-pb}" rx="${w/2}" fill="${col}" opacity=".10"/><rect x="${x}" y="${H-pb-h}" width="${w}" height="${h}" rx="${w/2}" fill="url(#${last?lg:bg})"/>`;
      if(last){const bx=Math.max(31,Math.min(x+w/2,W-31));s+=`<rect x="${bx-30}" y="${H-pb-h-30}" width="60" height="24" rx="12" fill="#fff" stroke="${col2}"/><text x="${bx}" y="${H-pb-h-13}" text-anchor="middle" font-size="15" font-weight="700" fill="${ink}">${fmt(y,d)}</text>`}
      if(i===0||last||(W>520&&i%3===0))s+=`<text x="${x+w/2}" y="${H-8}" text-anchor="middle" font-size="15" fill="#6b7086">${lab[i]}</text>`});
  }else if(t==='donut'){
    const r=Math.min(W,H)/2-14,cx=W/2,cy=H/2,C=2*Math.PI*r,p=v[0]/100;
    const dg='d'+Math.random().toString(36).slice(2,7);s+=`<defs><linearGradient id="${dg}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${(c.getPropertyValue('--d1').trim()||'#b4532a')}"/><stop offset="1" stop-color="${(c.getPropertyValue('--d2').trim()||'#f08a6c')}"/></linearGradient></defs><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${col}" stroke-opacity=".12" stroke-width="22"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="url(#${dg})" stroke-width="22" stroke-linecap="round" stroke-dasharray="${C*p} ${C}" transform="rotate(-90 ${cx} ${cy})"/>`;
  }
  el.innerHTML=`<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${el.getAttribute('aria-label')||''}" style="font-family:'PingFang TC','Noto Sans TC',sans-serif">${s}</svg>`;
};
const els=[...document.querySelectorAll('[data-chart]')];
const chartRO=new ResizeObserver(es=>es.forEach(e=>draw(e.target)));
els.forEach(e=>chartRO.observe(e));
}
