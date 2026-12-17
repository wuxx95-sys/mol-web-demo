/* Claude q5：B 版頁首透明疊在滿版首屏上，捲過首屏後恢復白底 */
(()=>{
  const body=document.body,hero=document.querySelector('.edition-b .hero.full7');if(!hero)return;
  const util=document.querySelector('.util'),hd=document.querySelector('header.site');
  const measure=()=>{const h=(util&&util.offsetParent?util.offsetHeight:0)+(hd?hd.offsetHeight:0);document.documentElement.style.setProperty('--hd7',h+'px')};
  const check=()=>{const b=hero.getBoundingClientRect().bottom;const hb=hd?hd.getBoundingClientRect().bottom:0;body.classList.toggle('over7',b>hb+10)};
  measure();check();
  addEventListener('resize',()=>{measure();check()});
  addEventListener('scroll',check,{passive:true});
})();
