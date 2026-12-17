/* A 版業務專區細節版：僅提供指定主題預覽與穩定截圖定位。 */
(()=>{
  const biz=document.querySelector('body[data-bz118] #biz');
  if(!biz)return;
  const params=new URLSearchParams(location.search);
  const panel=Number(params.get('panel'));
  if(Number.isInteger(panel)&&panel>=0&&panel<8){
    const tab=biz.querySelectorAll('[role="tab"]')[panel];
    if(tab)tab.click();
  }
  if(params.get('shot')==='biz'){
    document.documentElement.classList.add('bz118-shot');
    const place=()=>biz.scrollIntoView({block:'start',behavior:'auto'});
    addEventListener('load',()=>{place();requestAnimationFrame(place);setTimeout(place,280)},{once:true});
  }
})();
