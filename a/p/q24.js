/* Claude q24：A 首屏宣導標題改「縮圖＋標題」頁籤，接在大圖下緣成同一張卡，選中的頁籤跑金色進度條 */
(()=>{const m=document.querySelector('.edition-a .heroMain');if(!m)return;m.classList.add('tabs24');
  const imgs=[...m.querySelectorAll('.car .track>a img')],dots=[...m.querySelectorAll('.hbar .dot')],src=m.querySelector('.hbar .prog i');
  dots.forEach((d,k)=>{if(d.querySelector('.th24'))return;const t=d.textContent.trim(),im=imgs[k];
    d.textContent='';d.setAttribute('aria-label','第'+(k+1)+'則：'+t);
    const th=document.createElement('span');th.className='th24';th.setAttribute('aria-hidden','true');
    if(im){const i=document.createElement('img');i.src=im.getAttribute('src');i.alt='';i.loading='lazy';th.append(i)}
    const s=document.createElement('span');s.className='tt24';s.textContent=t;
    const b=document.createElement('span');b.className='pg24';b.setAttribute('aria-hidden','true');b.append(document.createElement('i'));
    d.append(th,s,b)});
  if(!src)return;let w='';const tick=()=>{if(src.style.width!==w){w=src.style.width;const on=m.querySelector('.hbar .dot[aria-current="true"] .pg24 i');m.querySelectorAll('.hbar .pg24 i').forEach(x=>{x.style.width=x===on?w:'0%'})}requestAnimationFrame(tick)};requestAnimationFrame(tick)})();
