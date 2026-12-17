/* Claude q3：新聞卡依標題換成切題且不重複的配圖（取代放大的 logo 與重複的育兒 banner） */
(()=>{
  const map=[['育兒友善職場','n_infog'],['金展獎','n_award'],['企業人力資源提升','n_training'],['技能檢定','n_skill'],['金安獎','n_safety'],['5.4萬','n_migrant1'],['產假','n_migrant2'],['勞退','n_pension']];
  document.querySelectorAll('section.news img, section[aria-labelledby="h-news"] img').forEach(img=>{
    const card=img.closest('article,li,a,button');if(!card)return;
    const src=img.getAttribute('src')||'';
    if(!/logo\.webp|n_parent\.webp/.test(src))return;
    const t=card.textContent;const hit=map.find(([k])=>t.includes(k));if(!hit)return;
    img.src='img_new/'+hit[1]+'.jpg';img.alt='';
    const pic=img.closest('.def');if(pic){pic.classList.remove('def','c2','c3');pic.classList.add('photo7')}
    else if(img.parentElement!==card)img.parentElement.classList.add('photo7');
    if(hit[1]==='n_infog'){const box=img.parentElement;if(box===card){img.style.objectFit='contain';img.style.background='#f6f1e6';img.alt='育兒友善職場新制懶人包（示意）';return}box.classList.add('infog51');box.style.setProperty('--ig','url(img_new/n_infog.jpg)');img.alt='育兒友善職場新制懶人包（示意）'}
  });
  document.querySelectorAll('section.news .note, section[aria-labelledby="h-news"] .note').forEach(n=>{if(n.textContent.includes('預設圖'))n.textContent='新聞配圖（示意）'});
})();
