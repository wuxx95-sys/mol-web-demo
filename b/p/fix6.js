/* 第六輪：人生旅程釘住框只放五站與內容卡，熱門推薦與示意說明移到框外 */
(() => {
  const life=document.querySelector('.edition-b #life');
  if(!life)return;
  const wrap=life.querySelector(':scope > .wrap');
  const rec=wrap&&wrap.querySelector('.recB'), note=wrap&&wrap.querySelector('p.note');
  if(!rec&&!note)return;
  const band=document.createElement('div');band.className='band after-journey-band';
  const box=document.createElement('div');box.className='wrap after-journey';
  if(rec)box.append(rec);if(note)box.append(note);
  band.append(box);life.after(band);
})();
