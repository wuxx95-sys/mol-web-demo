/* Claude q3：A 版視覺改造——首屏錯落人物照＋數據欄、各區英文大字底紋 */
(()=>{
  if(!document.querySelector('.edition-a'))return;
  const $=(s,r=document)=>r.querySelector(s);
  const hero=$('.edition-a .hero'),wrap=hero&&$('.wrap',hero);
  if(wrap&&!$('.heroGrid',wrap)){
    const grid=document.createElement('div');grid.className='heroGrid';
    const main=document.createElement('div');main.className='heroMain';
    main.append($('.car',wrap),$('.car-ctl',wrap));
    const side=document.createElement('aside');side.className='heroSide';side.setAttribute('aria-label','重點勞動指標');
    const kv=(sel)=>{const f=document.querySelector(sel);if(!f)return null;return{k:f.querySelector('.k')?.textContent.trim(),v:f.querySelector('b')?.innerHTML,d:(f.querySelector('.d')?.textContent||'').split('，')[0]}};
    const k1=kv('.edition-a .statA .main figcaption'),k2=kv('.edition-a .statA .side .sm > div');
    side.innerHTML=`<div class="stack" aria-hidden="true"><figure class="s1"><img src="img_new/h_tech.jpg" alt=""></figure><figure class="s2"><img src="img_new/h_office.jpg" alt=""></figure><figure class="s3"><img src="img_new/h_care.jpg" alt=""></figure></div>`+
      '<div class="kpis">'+[k1,k2].filter(Boolean).map((k,i)=>`<a class="kpi kpi${i+1}" href="#stat"><span class="k">${k.k}</span><b>${k.v}</b><span class="d">${k.d}</span></a>`).join('')+'</div>';
    grid.append(main,side);wrap.prepend(grid);
    const wm=document.createElement('span');wm.className='wm7';wm.setAttribute('aria-hidden','true');wm.textContent='MINISTRY OF LABOR';hero.prepend(wm);
  }
  /* q6：各區英文大字底紋拿掉（太淡又搶位），只留首屏 */
})();
