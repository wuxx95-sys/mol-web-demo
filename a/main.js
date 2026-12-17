(()=>{const d=document,calm=matchMedia('(prefers-reduced-motion:reduce)').matches,$=(s,r=d)=>[...r.querySelectorAll(s)],C=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),M=()=>innerWidth<=760;
// 影片：進入畫面才播放，離開就停；點影片可暫停
const vo=new IntersectionObserver(a=>a.forEach(({target:v,isIntersecting:i})=>{i&&!v._stop?v.play().catch(()=>{}):v.pause()}),{threshold:.15});
if(M())$('video[data-m]').forEach(v=>{v.src=v.dataset.m;v.poster=v.dataset.m.replace('.mp4','.jpg');delete v.dataset.cues});
$('.fs video').forEach(v=>{const p=v.nextElementSibling;let Q=[];try{Q=JSON.parse(v.dataset.cues||'[]')}catch(e){}if(!Q.length){p.remove();return}let k=-1;const set=()=>{let i=0;Q.forEach(([t],j)=>{if(v.currentTime>=t)i=j});if(i!==k){k=i;p.textContent=Q[i][1];p.classList.remove('go');void p.offsetWidth;p.classList.add('go')}};set();v.addEventListener('timeupdate',set)});
$('.vid video,.fs video').forEach(v=>{v._stop=calm;const b=d.createElement('button');b.className='pz'+(calm?' off':'');b.type='button';const L=()=>b.setAttribute('aria-label',v._stop?'播放影片':'暫停影片');L();b.onclick=()=>{v._stop=!v._stop;b.classList.toggle('off',v._stop);L();v._stop?v.pause():v.play()};v.onclick=b.onclick;(v.closest('.pm')||v.parentNode).append(b);vo.observe(v)});
// 勞動統計：把 13 個月資料畫成趨勢線（不論有無動態都要畫）
const DV=[3.36,3.33,3.30,3.29,3.32,3.34,3.30,3.27,3.34,3.39,3.41,3.36,3.35],chart=d.querySelector('.chart'),ln=chart.querySelector('.ln'),ar=chart.querySelector('.area');let pts=[];
const draw=()=>{const mob=M(),x0=mob?40:110,x1=mob?1060:900,y0=60,y1=340,lo=3.25,hi=3.43;pts=DV.map((v,i)=>[x0+(x1-x0)*i/12,y1-(v-lo)/(hi-lo)*(y1-y0)]);
 let p=`M${pts[0]}`;for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],m=(b[0]-a[0])/2;p+=` C${a[0]+m},${a[1]} ${b[0]-m},${b[1]} ${b[0]},${b[1]}`}ln.setAttribute('d',p);ar.setAttribute('d',p+` L${x1},400 L${x0},400Z`);
 const W=chart.clientWidth,H=chart.clientHeight,px=([x,y])=>[x/1200*W,y/400*H],h=px(pts[10]),l=px(pts[7]),n=px(pts[12]);chart.style.setProperty('--hx',h[0]+'px');chart.style.setProperty('--hy',h[1]+'px');chart.style.setProperty('--lx',l[0]+'px');chart.style.setProperty('--ly',l[1]+'px');
 let dot=chart.querySelector('.dotn');if(!dot){dot=d.createElement('i');dot.className='dotn';chart.append(dot)}dot.style.left=n[0]+'px';dot.style.top=n[1]+'px'};draw();addEventListener('resize',draw);
// 自動輪換：新聞頁籤、常見問答分類、業務專區、政策輪播標題
const cyc=(sel,ms,f)=>{const E=$(sel);if(!E.length)return;let i=0;const s=()=>{E.forEach((e,j)=>e.classList.toggle('on',j===i));f&&f(i)};s();if(!calm)setInterval(()=>{i=(i+1)%E.length;s()},ms);return E};
cyc('.ntabs span',2200);const QS=$('.qs p');cyc('.cats span',2400,i=>{QS.forEach((p,j)=>p.classList.toggle('op',j===(i%QS.length===0?1:i%QS.length)))});
const AC=$('.acc figure');let ai=0,hold=0;const acc=i=>{ai=i;AC.forEach((f,j)=>f.classList.toggle('on',j===i))};acc(0);AC.forEach((f,j)=>f.addEventListener('pointerenter',()=>{hold=Date.now();acc(j)}));if(!calm)setInterval(()=>{if(Date.now()-hold>5000)acc((ai+1)%AC.length)},2300);
const T4=$('.tabs4 span'),deck=d.querySelector('.deck');
if(calm){T4[0].classList.add('on');chart.style.setProperty('--g2',1);return}d.documentElement.classList.add('js');
// 進場
const els=$('.say p:last-child,.demo>p,.rt>*,.dusk .lead,.policy .sub,.news .sub,.rec .sub,.biz .sub,.ask .sub,.org .sub,.inner .lead,.nexta p,.spk div,.kp');els.forEach(e=>e.classList.add('rv'));
const o=new IntersectionObserver(a=>a.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');o.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px'});els.forEach(e=>o.observe(e));
$('.chip,.tile,.idx li').forEach((e,i)=>{e.classList.add('rv','pop');e.style.setProperty('--dl',(i%6)*.1+'s');o.observe(e)});
$('.mosaic .sw').forEach((e,i)=>{e.style.setProperty('--dl',i*.13+'s');o.observe(e)});
// 標題逐字翻起；同一行（如「最堅實的」）包在一起不拆行
const lo=new IntersectionObserver(a=>a.forEach(e=>{if(e.isIntersecting){e.target.classList.add('lit');lo.unobserve(e.target)}}),{threshold:.2,rootMargin:'0px 0px -8% 0px'});
$('.ht,.hd,.say h2,.dusk h2,.eng h2,.end h2,.nexta h2').forEach(h=>{let n=0;const T=d.createTreeWalker(h,4),L=[];while(T.nextNode())L.push(T.currentNode);const full=h.textContent;L.forEach(t=>{const s=t.data.trim();if(!s)return;const w=d.createElement('span');w.className='w';w.setAttribute('aria-hidden','true');for(const ch of s){const c=d.createElement('span');c.className='c';c.style.setProperty('--c',n++);c.textContent=ch;w.append(c)}t.replaceWith(w)});h.setAttribute('aria-label',full);lo.observe(h)});
$('.crowd').forEach(e=>lo.observe(e));
// 開場：從筆電的暖光往外照亮整個場景
const hero=d.querySelector('.hero');
const dive=()=>{if(M())return;hero.style.setProperty('--z',C(y/(innerHeight*1.15)).toFixed(4))};
// 手機與平板：同一個框從電腦變平板再變手機
const RW=d.querySelector('.rwd'),FR=RW&&RW.querySelector('.fr'),FL=FR?[...FR.children]:[],STP=RW?$('.stp span',RW):[];
const morph=()=>{if(!FR)return;const H=innerHeight,r=RW.getBoundingClientRect(),p=C(-r.top/(r.height-H)),m=M(),W=m?[[.86,1900/1240],[.6,1000/1439],[.4,780/1688]]:[[.5,1900/1240],[.25,1000/1439],[.15,780/1688]],t=C((p-.12)/.76)*2,i=Math.min(1,Math.floor(t)),k=t-i,e=k*k*(3-2*k),w=(W[i][0]+(W[i+1][0]-W[i][0])*e)*innerWidth,ar=W[i][1]+(W[i+1][1]-W[i][1])*e;
 FR.style.width=w+'px';FR.style.height=Math.min(w/ar,H*(m?.56:.76))+'px';FL.forEach((n,j)=>n.style.opacity=C(1-Math.abs(t-j)*1.6).toFixed(3));STP.forEach((x,j)=>x.classList.toggle('on',Math.round(t)===j));};
// 視差與捲動進度
const policy=d.querySelector('.policy'),trend=d.querySelector('.trend'),num=d.querySelector('[data-n]'),E=$('[data-e]'),K=$('[data-k]'),FU=$('.full');
const P=$('[data-p],[data-x],.tilt').map(e=>({e,h:e.closest('.mosaic,.type,.stage,section'),p:+e.dataset.p||0,x:+e.dataset.x||0,t:e.classList.contains('tilt')}));
let y=scrollY,mx=0,my=0,tx=0,ty=0,ti=-1;addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1}},{passive:true});
function f(){const H=innerHeight,m=M()?.3:C(innerWidth/1440,.5,1);y+=(scrollY-y)*.14;if(Math.abs(scrollY-y)<.3)y=scrollY;const lag=scrollY-y;mx+=(tx-mx)*.06;my+=(ty-my)*.06;
 if(scrollY<H*3.2)dive();
 morph();
 for(const s of K){const r=s.getBoundingClientRect(),t=r.top+lag;if(r.bottom>-200&&r.top<H+200)s.style.setProperty('--k',C((H-t)/(H+r.height)).toFixed(4))}
 for(const s of E){const r=(s.parentNode.classList.contains('cw')?s.parentNode:s).getBoundingClientRect();if(r.bottom>-200&&r.top<H+200){const v=C((H-r.top-lag)/(H*.82));s.style.setProperty('--e',(s.classList.contains('end')?v:1-Math.pow(1-v,2)).toFixed(4))}}
 for(const s of FU){const r=s.getBoundingClientRect();if(r.bottom>-50&&r.top<H+50){const v=C(1-(r.top+lag)/(H*.8));s.style.setProperty('--f',(1-Math.pow(1-v,2)).toFixed(4))}}
 // 政策卡：捲動時一張張翻過，標題同步
 const pr=policy.getBoundingClientRect();if(pr.bottom>0&&pr.top<H){const v=M()?C((H*.7-pr.top-lag)/(pr.height*.9)):C((-pr.top-lag)/(pr.height-H));const sv=Math.min(v*3.6,3);deck.style.setProperty('--s',sv.toFixed(3));const i=Math.min(3,Math.round(sv));if(i!==ti){ti=i;T4.forEach((e,j)=>e.classList.toggle('on',j===i))}}
 // 統計：趨勢線畫出、數字跑到 3.35
 const tr=trend.getBoundingClientRect();if(tr.bottom>0&&tr.top<H){const g=C((H*.8-tr.top-lag)/(tr.height*.62));trend.style.setProperty('--g2',g.toFixed(3));num.textContent=(3.35*Math.min(1,g*1.05)).toFixed(2)}
 for(const q of P){const r=q.h.getBoundingClientRect();if(r.bottom<-400||r.top>H+400)continue;const c=r.top+lag+r.height/2-H/2;if(q.p)q.e.style.setProperty('--py',(c*q.p*m).toFixed(1)+'px');if(q.x)q.e.style.setProperty('--px',(-c*q.x*m).toFixed(1)+'px');if(q.t){const b=q.e.parentElement.getBoundingClientRect(),B=q.e.parentElement.style;B.setProperty('--mx',mx.toFixed(3));B.setProperty('--my',my.toFixed(3));B.setProperty('--t',C(1.15-Math.max(0,b.top+lag+b.height/2-H/2)/(H*.75)).toFixed(3))}}
 requestAnimationFrame(f)}
f()})();
