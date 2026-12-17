// 英文首頁 A／B 第二版互動（Claude q59）
(()=>{
document.querySelectorAll('.fz button').forEach(b=>b.addEventListener('click',()=>{document.documentElement.style.fontSize=b.dataset.fz+'px';document.body.style.fontSize=b.dataset.fz+'px';document.querySelectorAll('.fz button').forEach(x=>x.setAttribute('aria-pressed',x===b))}));
const m=document.querySelector('.mast');const sh=()=>m&&m.classList.toggle('sh',scrollY>(document.body.classList.contains('eb')?60:10));addEventListener('scroll',sh,{passive:true});sh();
document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>{const t=document.querySelector(b.dataset.go);if(t){t.scrollIntoView({block:'center'});t.focus({preventScroll:true})}}));
// 頁籤
const tablists=[...document.querySelectorAll('[role=tablist]')];
const select=t=>{const l=t.closest('[role=tablist]');[...l.querySelectorAll('[role=tab]')].forEach(x=>{const on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;const p=document.getElementById(x.getAttribute('aria-controls'));if(p)p.hidden=!on})};
tablists.forEach(l=>{const tabs=[...l.querySelectorAll('[role=tab]')];const v=l.getAttribute('aria-orientation')==='vertical';
 tabs.forEach((t,i)=>{t.addEventListener('click',()=>select(t));t.addEventListener('keydown',e=>{let j=null;if(e.key===(v?'ArrowDown':'ArrowRight'))j=(i+1)%tabs.length;if(e.key===(v?'ArrowUp':'ArrowLeft'))j=(i-1+tabs.length)%tabs.length;if(j!==null){e.preventDefault();select(tabs[j]);tabs[j].focus()}})})});
// B：身分大卡 → 切到對應頁籤

// B：熱門問題依主題篩選
const ch=[...document.querySelectorAll('.fchips button')];
ch.forEach(b=>b.addEventListener('click',()=>{ch.forEach(x=>x.setAttribute('aria-pressed',x===b));const f=b.dataset.f;document.querySelectorAll('.qc').forEach(q=>q.hidden=!(f==='*'||q.dataset.c===f))}));
// 提案膠囊往下捲收起
const pb=document.querySelector('.pbar');let y=scrollY;addEventListener('scroll',()=>{const n=scrollY,end=n+innerHeight>=document.documentElement.scrollHeight-40;pb&&pb.classList.toggle('hide',n>y&&n>200&&!end);y=n},{passive:true});
})();
/* q67 FAQ 方案1：篩選後選第一題 */
document.querySelectorAll('.fq1 .fchips button').forEach(b=>b.addEventListener('click',()=>{const f=b.dataset.f;const qs=[...document.querySelectorAll('.fq1 .q1')];qs.forEach(q=>q.hidden=!(f==='*'||q.dataset.c===f));const first=qs.find(q=>!q.hidden);if(first)first.click()}));
document.querySelectorAll('.fq1 .q1').forEach(q=>q.addEventListener('click',e=>{if(e.isTrusted&&matchMedia('(max-width:900px)').matches){const p=document.querySelector('.fq1 .qa');const r=matchMedia('(prefers-reduced-motion: reduce)').matches;window.scrollTo({top:p.getBoundingClientRect().top+scrollY-90,behavior:r?'auto':'smooth'})}}));
