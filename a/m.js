/* 手機版動態：進場淡入上移、開場圖隨捲動緩慢放大。尊重系統「減少動態效果」設定 */
(()=>{if(innerWidth>760||false)return;const d=document;
const st=d.createElement('style');st.textContent='.mr{opacity:0;scale:.95;transition:opacity .9s ease,scale 1s cubic-bezier(.2,.7,.2,1),translate 1s cubic-bezier(.2,.7,.2,1)}.mr.mt{translate:0 40px}.mr.in{opacity:1;scale:1}.mr.mt.in{translate:0 0}.hero .bgl,.hero .bgl img{will-change:transform;transform-origin:50% 60%}';d.head.append(st);
const S='.vid,.fan img,.deck,.chart,.belt .row article,.acc figure,.ring,.feat,.mosaic .ill,.mosaic .sw,.win2,.plane>div,.fr,.nv,.crowd img,.go .qr,.go .gt,.bubs p,.tabs4,.ntabs,.cats,.type>div,.huge span,.tile,.chip,.say,.org .tick';
const E=[...d.querySelectorAll(S)].filter(e=>!e.closest('.rv')&&!e.classList.contains('rv'));
const o=new IntersectionObserver(a=>a.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');o.unobserve(x.target)}}),{rootMargin:'0px 0px -8% 0px'});
E.forEach((e,i)=>{e.classList.add('mr');if(!e.hasAttribute('data-p')&&!e.hasAttribute('data-x'))e.classList.add('mt');e.style.transitionDelay=(i%3)*.08+'s';o.observe(e)});
const h=d.querySelector('.dive')?null:(d.querySelector('.hero .bgl img')||d.querySelector('.hero .bgl')),H=innerHeight;let t=0;
const f=()=>{t=0;const y=Math.min(scrollY/H,1);if(h)h.style.transform=`scale(${(1.12-y*.12).toFixed(4)}) translateY(${(y*6).toFixed(2)}%)`};
addEventListener('scroll',()=>{if(!t){t=1;requestAnimationFrame(f)}},{passive:true});f()})();
/* iPhone 省電模式會擋自動播放：使用者第一次觸碰或捲動時，把畫面中的影片補播 */
(()=>{const kick=()=>{document.querySelectorAll('video').forEach(v=>{if(v.paused&&!v._stop&&!v.closest('dialog')){const r=v.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight){v.muted=true;v.play().catch(()=>{})}}})};
['touchstart','touchend','click'].forEach(t=>addEventListener(t,kick,{passive:true}));let s=0;addEventListener('scroll',()=>{if(!s){s=1;setTimeout(()=>{s=0;kick()},400)}},{passive:true})})();
