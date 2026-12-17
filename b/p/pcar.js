/* C 版滿版政策輪播與 B 版政策宣導（Claude q51）：6 秒切換、可暫停、滑過與聚焦時停、左右鍵、觸控滑動、畫面外暫停、reduced-motion 不自動播 */
document.querySelectorAll('.heroC,.promoB').forEach(h=>{
const sl=[...h.querySelectorAll('.cSl')],tabs=[...h.querySelectorAll('.cTabs [role=tab]')],amb=[...h.querySelectorAll('.cAmb i')],n=sl.length,pb=h.querySelector('.cPause');
const rm=matchMedia('(prefers-reduced-motion: reduce)').matches,DUR=6000;let i=0,t=null,user=rm,hover=false,vis=true;
h.style.setProperty('--dur',DUR/1000+'s');
const show=k=>{i=(k+n)%n;sl.forEach((s,j)=>{s.classList.toggle('on',j===i);s.classList.toggle('pv',j===(i-1+n)%n&&n>2);s.classList.toggle('nx',j===(i+1)%n);s.tabIndex=j===i?0:-1;s.setAttribute('aria-hidden',j===i?'false':'true')});
 amb.forEach((a,j)=>a.classList.toggle('on',j===i));tabs.forEach((b,j)=>{b.setAttribute('aria-selected',j===i?'true':'false');b.tabIndex=j===i?0:-1;const r=b.querySelector('i');r.style.animation='none';r.offsetWidth;r.style.animation=''});arm()};
const run=()=>!user&&!hover&&vis&&!document.hidden;
const arm=()=>{clearTimeout(t);h.classList.toggle('paused',!run());if(run())t=setTimeout(()=>show(i+1),DUR)};
const setUser=v=>{user=v;pb.setAttribute('aria-pressed',v?'true':'false');pb.setAttribute('aria-label',v?'繼續輪播':'暫停輪播');pb.innerHTML=v?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg>';show(i)};
pb.addEventListener('click',()=>setUser(!user));
h.querySelector('.cPrev').addEventListener('click',()=>show(i-1));h.querySelector('.cNext').addEventListener('click',()=>show(i+1));
tabs.forEach((b,j)=>{b.addEventListener('click',()=>show(j));b.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();show(i+(e.key==='ArrowRight'?1:-1));tabs[i].focus()}})});
sl.forEach((s,j)=>s.addEventListener('click',e=>{if(j!==i){e.preventDefault();show(j)}}));
const tr=h.querySelector('.cTrack');tr.addEventListener('keydown',e=>{if(e.key==='ArrowRight')show(i+1);if(e.key==='ArrowLeft')show(i-1)});
let x0=null;tr.addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true});tr.addEventListener('touchend',e=>{if(x0==null)return;const d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>40)show(i+(d<0?1:-1));x0=null});
['mouseenter','focusin'].forEach(ev=>h.querySelector('.cStage').addEventListener(ev,()=>{hover=true;arm()}));['mouseleave','focusout'].forEach(ev=>h.querySelector('.cStage').addEventListener(ev,()=>{hover=false;arm()}));
new IntersectionObserver(es=>{vis=es[0].isIntersecting;arm()}).observe(h);document.addEventListener('visibilitychange',arm);
if(rm)setUser(true);else show(0);});
