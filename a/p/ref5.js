/* 第五輪：Behance 參考手法（A2 線性圖示、B1 句型搜尋即時答案） */
(() => {
  const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
  const NS='http://www.w3.org/2000/svg';

  /* A：熱門推薦每一項一個不同的線性圖示（裝飾，aria-hidden） */
  const icons=[
    'M4 10h16v10H4zM8 10V7a4 4 0 0 1 8 0v3M12 14v3',
    'M5 20V9l7-5 7 5v11M9 20v-6h6v6M3 20h18',
    'M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6zM9 12l2 2 4-4',
    'M5 4h11l3 3v13H5zM9 9h6M9 13h6M9 17h4',
    'M12 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8zM5 20c1-4 4-6 7-6s6 2 7 6',
    'M3 12h4l3-7 4 14 3-7h4',
    'M4 5h16v11H4zM8 20h8M12 16v4M10 8.5l4 2.5-4 2.5z',
    'M12 3c4 3 6 6 6 9a6 6 0 0 1-12 0c0-3 2-6 6-9zM12 21v-6'
  ];
  $$('.edition-a .band-blue .idx > li > a').forEach((a,i)=>{
    const svg=document.createElementNS(NS,'svg');
    svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('class','ico5');svg.setAttribute('aria-hidden','true');
    svg.setAttribute('fill','none');svg.setAttribute('stroke','currentColor');svg.setAttribute('stroke-width','1.6');
    svg.setAttribute('stroke-linecap','round');svg.setAttribute('stroke-linejoin','round');
    const p=document.createElementNS(NS,'path');p.setAttribute('d',icons[i%icons.length]);svg.append(p);a.prepend(svg);
  });

  /* A：首屏下方的勞動統計跑馬燈（參考 A3），數字與升降一律由頁面上既有的統計資料計算 */
  const heroA=$('.edition-a .hero');
  if(heroA){
    const series=(lbl)=>{const el=$$('.edition-a [data-chart]').find(e=>(e.getAttribute('aria-label')||'').startsWith(lbl));return el?JSON.parse(el.dataset.v):null};
    const defs=[
      {n:'失業率',s:series('失業率'),u:'%',d:2,unit:'個百分點',p:'115年10月'},
      {n:'勞參率',s:series('勞參率'),u:'%',d:2,unit:'個百分點',p:'115年10月'},
      {n:'減少工時實施人數',s:series('勞雇雙方協商減少工時'),u:'人',d:0,unit:'人',p:'115年11月底'},
      {n:'受僱員工薪資',s:series('受僱員工平均薪資'),u:'元',d:0,unit:'元',p:'115年9月'}
    ].filter(x=>x.s&&x.s.length>1);
    const fmt=(v,d)=>v.toLocaleString('zh-TW',{minimumFractionDigits:d,maximumFractionDigits:d});
    const bar=document.createElement('section');bar.className='tickA';bar.setAttribute('aria-label','勞動統計快訊');
    const mk=()=>{const ul=document.createElement('ul');defs.forEach(x=>{const cur=x.s[x.s.length-1],prev=x.s[x.s.length-2],diff=+(cur-prev).toFixed(x.d),up=diff>0,flat=diff===0;
      const li=document.createElement('li');
      li.innerHTML='<span class="k"></span><b class="v"></b><span class="dl"></span><span class="pd"></span>';
      li.querySelector('.k').textContent=x.n;li.querySelector('.v').textContent=fmt(cur,x.d)+x.u;
      const dl=li.querySelector('.dl');dl.className='dl '+(flat?'eq':up?'up':'dn');
      dl.textContent=(flat?'持平':(up?'▲ 較上月增 ':'▼ 較上月減 ')+fmt(Math.abs(diff),x.d)+' '+x.unit);
      li.querySelector('.pd').textContent=x.p;ul.append(li)});return ul};
    const track=document.createElement('div');track.className='tk';
    const u1=mk(),u2=mk();u2.setAttribute('aria-hidden','true');track.append(u1,u2);
    const pause=document.createElement('button');pause.type='button';pause.className='tkp';pause.textContent='暫停';pause.setAttribute('aria-pressed','false');
    pause.addEventListener('click',()=>{const on=bar.classList.toggle('paused');pause.setAttribute('aria-pressed',on?'true':'false');pause.textContent=on?'播放':'暫停'});
    const src=document.createElement('span');src.className='tks';src.textContent='資料來源：勞動部勞動統計專網　示意';
    const inner=document.createElement('div');inner.className='wrap tkw';const vp=document.createElement('div');vp.className='tkv';vp.append(track);
    inner.append(vp,pause);bar.append(inner);inner.after(src);
    heroA.after(bar);
  }

  /* B：「勞動部，我想＿＿」句型搜尋，輸入時即時給答案卡（只用頁面上既有的項目） */
  const q=$('.edition-b #q'), box=$('.edition-b #qres'), live=$('.edition-b #qlive');
  if(!q||!box)return;
  const items=[];
  $$('.edition-b .jpan').forEach(p=>{
    const tab=document.getElementById(p.getAttribute('aria-labelledby'));const st=(tab&&tab.textContent.trim())||'';
    $$('li a',p).forEach(a=>items.push({t:a.textContent.replace('→','').trim(),c:st,tab}));
  });
  $$('.edition-b .quick a').forEach(a=>items.push({t:a.textContent.replace(/\s+/g,' ').trim(),c:'本週熱門',href:a.getAttribute('href')||'#'}));
  $$('.edition-b .recB .pills a').forEach(a=>items.push({t:a.textContent.trim(),c:'熱門推薦'}));
  $$('.edition-b .hot a').forEach(a=>items.push({t:a.textContent.trim(),c:'熱門關鍵字'}));
  $$('.edition-b #biz h3').forEach(h=>items.push({t:h.textContent.trim(),c:'業務專區'}));
  const seen=new Set(), list=items.filter(x=>x.t&&!seen.has(x.t)&&seen.add(x.t));
  let shown=[], active=-1;
  const score=(t,k)=>{if(t.includes(k))return 100-t.indexOf(k);let n=0;for(const ch of k)if(t.includes(ch))n++;return n>=Math.max(2,Math.ceil(k.length*.6))?n:0};
  const close=()=>{box.hidden=true;q.setAttribute('aria-expanded','false');q.removeAttribute('aria-activedescendant');active=-1};
  const reduce=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pick=i=>{const x=shown[i];if(!x)return;q.value=x.t;close();
    if(x.tab){x.tab.click();const life=$('#life');if(life)life.scrollIntoView({behavior:reduce()?'auto':'smooth',block:'start'})}
    else if(x.href){location.hash=x.href}};
  const setActive=i=>{active=i;$$('[role=option]',box).forEach((o,j)=>o.setAttribute('aria-selected',j===i?'true':'false'));
    const o=document.getElementById('qopt'+i);if(o){q.setAttribute('aria-activedescendant',o.id);o.scrollIntoView({block:'nearest'})}};
  const render=()=>{
    const k=q.value.trim();
    if(!k){close();return}
    shown=list.map(x=>({...x,s:Math.max(score(x.t,k),score(x.c,k)*.5)})).filter(x=>x.s>0).sort((a,b)=>b.s-a.s).slice(0,6);
    box.textContent='';
    if(!shown.length){const n=document.createElement('div');n.className='none';n.textContent='找不到相符項目，請按查詢';box.append(n);live.textContent='找不到相符項目'}
    shown.forEach((x,i)=>{const o=document.createElement('div');o.id='qopt'+i;o.setAttribute('role','option');o.setAttribute('aria-selected','false');
      const a=document.createElement(i===0?'small':'span'),b=document.createElement(i===0?'b':'small');
      if(i===0){o.className='top';a.textContent='最符合的結果・'+x.c;b.textContent=x.t}
      else{o.className='opt';a.textContent=x.t;b.textContent=x.c}
      o.append(a,b);o.addEventListener('mousedown',e=>{e.preventDefault();pick(i)});box.append(o)});
    if(shown.length)live.textContent='找到 '+shown.length+' 個建議，可用上下鍵選擇';
    box.hidden=false;q.setAttribute('aria-expanded','true');active=-1;
  };
  q.addEventListener('input',render);
  q.addEventListener('focus',()=>{if(q.value.trim())render()});
  q.addEventListener('blur',()=>setTimeout(close,120));
  q.addEventListener('keydown',e=>{
    if(box.hidden)return;
    if(e.key==='ArrowDown'){e.preventDefault();setActive(Math.min(shown.length-1,active+1))}
    else if(e.key==='ArrowUp'){e.preventDefault();setActive(Math.max(0,active-1))}
    else if(e.key==='Enter'&&active>=0){e.preventDefault();pick(active)}
    else if(e.key==='Escape'){close()}
  });
  /* 截圖展示用：網址加 ?demo=關鍵字 會預先填入並展開 */
  const demo=new URLSearchParams(location.search).get('demo');
  if(demo){q.value=demo;render()}
})();
