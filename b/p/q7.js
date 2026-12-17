/* Claude q8：A 首屏宣導改「疊放淡入」＋自帶控制（原控制列被移出 .car 後沒綁到），不再左右捲動，根本不會露出下一張的邊 */
(()=>{const car=document.querySelector('.edition-a .hero .car');if(!car)return;const t=car.querySelector('.track');if(!t)return;
  const s=[...t.children],ctl=document.querySelector('.edition-a .hero .car-ctl'),q=x=>ctl?[...ctl.querySelectorAll(x)]:[];
  const chips=q('.dot'),pb=q('.pause')[0],bar=q('.prog i')[0],reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  t.classList.add('fade7');car.dataset.hold=1;t.scrollLeft=0;
  t.addEventListener('scroll',()=>{if(t.scrollLeft)t.scrollLeft=0},{passive:true});
  let i=0,el=0,paused=reduce,hold=false,last=performance.now();
  const go=n=>{i=(n+s.length)%s.length;el=0;s.forEach((x,j)=>{const on=j===i;x.classList.toggle('on7',on);x.setAttribute('aria-hidden',on?'false':'true');x.tabIndex=on?0:-1});chips.forEach((d,k)=>d.setAttribute('aria-current',k===i?'true':'false'));if(bar)bar.style.width='0%'};
  const setP=p=>{paused=p;if(!pb)return;pb.setAttribute('aria-pressed',p);const sp=pb.querySelector('span');if(sp)sp.textContent=p?'繼續播放':'停止播放';const sv=pb.querySelector('svg');if(sv)sv.innerHTML=p?'<path d="M8 5l11 7-11 7z" fill="currentColor"/>':'<path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/>'};
  q('.prev').forEach(b=>b.addEventListener('click',()=>go(i-1)));q('.next').forEach(b=>b.addEventListener('click',()=>go(i+1)));
  chips.forEach((d,k)=>d.addEventListener('click',()=>go(k)));if(pb)pb.addEventListener('click',()=>setP(!paused));
  [car,ctl].forEach(e=>{if(!e)return;e.addEventListener('mouseenter',()=>hold=true);e.addEventListener('mouseleave',()=>hold=false);e.addEventListener('focusin',()=>hold=true);e.addEventListener('focusout',()=>hold=false)});
  t.addEventListener('keydown',e=>{if(e.key==='ArrowRight')go(i+1);if(e.key==='ArrowLeft')go(i-1)});
  go(0);setP(paused);
  const loop=now=>{const dt=now-last;last=now;if(!paused&&!hold&&!document.hidden){el+=dt;if(bar)bar.style.width=Math.min(100,el/65)+'%';if(el>=6500)go(i+1)}requestAnimationFrame(loop)};requestAnimationFrame(loop)})();
/* B 政策宣導（一次兩張）：停下後對齊整張 */
(()=>{document.querySelectorAll('.edition-b .promo .track').forEach(t=>{
  const fix=()=>{const a=t.children;if(a.length<2)return;const step=a[1].offsetLeft-a[0].offsetLeft;if(!step)return;const n=Math.round(t.scrollLeft/step);const L=Math.min(n*step,t.scrollWidth-t.clientWidth);if(Math.abs(t.scrollLeft-L)>0.5)t.scrollTo({left:L,behavior:'auto'})};
  let tm;t.addEventListener('scroll',()=>{clearTimeout(tm);tm=setTimeout(fix,180)},{passive:true});
  if('onscrollend' in t)t.addEventListener('scrollend',fix);addEventListener('resize',fix)})})();
(()=>{const b=document.querySelector('.edition-b');if(!b)return;const f=()=>b.classList.toggle('scr7',scrollY>8);f();addEventListener('scroll',f,{passive:true})})();
/* q13 業務專區磚：標題文字包一層，放進下方白底標題列 */
(()=>{document.querySelectorAll('.edition-b .bizrow>a').forEach(a=>{if(a.querySelector('.bt13'))return;const t=[...a.childNodes].filter(n=>n.nodeType===3&&n.textContent.trim());if(!t.length)return;const s=document.createElement('span');s.className='bt13';s.textContent=t.map(n=>n.textContent.trim()).join('');t.forEach(n=>n.remove());a.appendChild(s)})})();
