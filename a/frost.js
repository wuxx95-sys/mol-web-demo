/* 形象短片上下：同片霧化映射。預先做好的柔焦小影片跟著主片播放，不在瀏覽器即時運算，不閃爍 */
(()=>{const v=document.querySelector('#f-zh video');if(!v)return;const fs=v.parentNode,b=document.createElement('video');
b.className='frost';b.src='video/promo_frost.mp4?v=4';b.muted=true;b.loop=true;b.playsInline=true;b.preload='auto';b.setAttribute('aria-hidden','true');b.tabIndex=-1;fs.prepend(b);
const sync=()=>{if(Math.abs(b.currentTime-v.currentTime)>.12)b.currentTime=v.currentTime};
v.addEventListener('play',()=>{sync();b.play().catch(()=>{})});v.addEventListener('pause',()=>b.pause());v.addEventListener('seeked',sync);
setInterval(()=>{if(!v.paused)sync()},1000);if(!v.paused)b.play().catch(()=>{})})();
