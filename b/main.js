(()=>{const d=document,calm=false,$=(s,r=d)=>[...r.querySelectorAll(s)],C=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
// 影片：進入畫面才播放，離開就停；每支都有暫停鍵
const vo=new IntersectionObserver(a=>a.forEach(({target:v,isIntersecting:i})=>{i&&!v._stop?v.play().catch(()=>{}):v.pause()}),{threshold:.15});
if(innerWidth<=760)$('video[data-m]').forEach(v=>{v.src=v.dataset.m;v.poster=v.dataset.m.replace('.mp4','.jpg');delete v.dataset.cues});
$('.fs video').forEach(v=>{const p=v.nextElementSibling;if(!v.dataset.cues){p.remove();return}const Q=JSON.parse(v.dataset.cues);let k=-1;const set=()=>{let i=0;Q.forEach(([t],j)=>{if(v.currentTime>=t)i=j});if(i!==k){k=i;p.textContent=Q[i][1];p.classList.remove('go');void p.offsetWidth;p.classList.add('go')}};set();v.addEventListener('timeupdate',set)});
$('.vid video,.fs video').forEach(v=>{v._stop=calm;const b=d.createElement('button');b.className='pz'+(calm?' off':'');b.type='button';const L=()=>b.setAttribute('aria-label',v._stop?'播放影片':'暫停影片');L();b.onclick=()=>{v._stop=!v._stop;b.classList.toggle('off',v._stop);L();v._stop?v.pause():v.play()};v.onclick=b.onclick;(v.closest('.pm')||v.parentNode).append(b);vo.observe(v)});
// 問題之輪
const W=$('.wheel span').slice(0,9),n=W.length;let spin=0;const wheel=()=>{const R=innerWidth<=760?innerWidth*.46:Math.min(innerWidth*.215,innerHeight*.36);W.forEach((e,i)=>{let a=((i/n*360+spin)%360+540)%360-180;const r=a*Math.PI/180,v=Math.cos(r);e.style.transform=`translateY(${(Math.sin(r)*R).toFixed(1)}px) scale(${(.62+.38*v).toFixed(3)}) rotateX(${(-a*.62).toFixed(1)}deg)`;const near=Math.abs(a)<16;e.style.opacity=v<0?0:(near?.12:C(v*1.15-.1)*.62).toFixed(2);e.style.filter=`blur(${(near?5:(1-v)*9+.6).toFixed(1)}px)`})};wheel();
if(calm)return;d.documentElement.classList.add('js');
// 打字示範
const ty=d.querySelector('.typed'),res=d.querySelector('.res'),Q=[['育嬰','成家育兒','育嬰留職停薪津貼'],['失業','遇到困難','失業給付申請']];const z=t=>new Promise(r=>setTimeout(r,t));
(async()=>{for(let i=0;;i=(i+1)%Q.length){const [w,c,s]=Q[i];res.classList.add('off');await z(420);ty.textContent='';for(const h of w){await z(340);ty.textContent+=h}await z(260);res.querySelector('small span').textContent=c;res.querySelector('strong').textContent=s;res.classList.remove('off');await z(3200)}})();
// 進場
const els=$('.say p:last-child,.sw,.ask .sub,.demo>p,.talk .sub,.rt>*,.street .lead,.road>.hd,.city .hd,.talk .hd,.inner .lead,.nexta p');els.forEach(e=>e.classList.add('rv'));
const pops=$('.bub,.chip,.tile');
$('.sw').forEach((e,i)=>e.style.setProperty('--dl',i*.1+'s'));
const o=new IntersectionObserver(a=>a.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');o.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px'});els.forEach(e=>o.observe(e));
pops.forEach((e,i)=>{e.classList.add('rv','pop');e.style.setProperty('--dl',(i%4)*.12+'s');o.observe(e)});
// 標題逐字翻起；「最堅實」等同一行的字包在一起不拆行
const lo=new IntersectionObserver(a=>a.forEach(e=>{if(e.isIntersecting){e.target.classList.add('lit');lo.unobserve(e.target)}}),{threshold:.2,rootMargin:'0px 0px -8% 0px'});
$('.ht,.hd,.say h2,.street h2,.eng h2,.end h2,.nexta h2,.st b').forEach(h=>{let n=0;const T=d.createTreeWalker(h,4),L=[];while(T.nextNode())L.push(T.currentNode);const full=h.textContent;L.forEach(t=>{const s=t.data.trim();if(!s)return;const w=d.createElement('span');w.className='w';w.setAttribute('aria-hidden','true');for(const ch of s){const c=d.createElement('span');c.className='c';c.style.setProperty('--c',n++);c.textContent=ch;w.append(c)}t.replaceWith(w)});h.setAttribute('aria-label',full);if(h.tagName==='B')h.setAttribute('role','text');lo.observe(h)});
$('.st,.crowd').forEach(e=>lo.observe(e));$('.mosaic .sw').forEach((e,i)=>e.style.setProperty('--dl',i*.13+'s'));
// 開場：鏡頭推進筆電螢幕。照片與螢幕畫面套同一個透視矩陣，螢幕邊框會跟著轉正
const IW=2880,IH=1920,SW=1900,SH=1240,Q0=[[1280.3,461.8],[2275.5,427],[2153.9,1194.8],[1170.7,1126.1]],cam=d.querySelector('.cam'),scr=d.querySelector('.scr');scr.style.width=SW+'px';scr.style.height=SH+'px';
const sq=([a,b,c,e])=>{const X=a[0]-b[0]+c[0]-e[0],Y=a[1]-b[1]+c[1]-e[1],x1=b[0]-c[0],x2=e[0]-c[0],y1=b[1]-c[1],y2=e[1]-c[1],D=x1*y2-x2*y1,g=(X*y2-x2*Y)/D,h=(x1*Y-X*y1)/D;return[b[0]-a[0]+g*b[0],e[0]-a[0]+h*e[0],a[0],b[1]-a[1]+g*b[1],e[1]-a[1]+h*e[1],a[1],g,h,1]};
const mul=(A,B)=>A.map((_,i)=>{const r=i/3|0,c=i%3;return A[r*3]*B[c]+A[r*3+1]*B[c+3]+A[r*3+2]*B[c+6]}),inv=([a,b,c,e,f,g,h,i,j])=>[f*j-g*i,c*i-b*j,b*g-c*f,g*h-e*j,a*j-c*h,c*e-a*g,e*i-f*h,b*h-a*i,a*f-b*e];
const css=M=>{const[a,b,c,e,f,g,h,i,j]=M.map(v=>v/M[8]);return`matrix3d(${[a,e,0,h,b,f,0,i,0,0,1,0,c,g,0,j].map(v=>+v.toFixed(9)).join()})`};
if(innerWidth<=760){const so=d.querySelector('.hero picture source');so&&so.remove()}
let dz=-1;const dive=()=>{const mob=innerWidth<=760;const w=hero.clientWidth,h=hero.clientHeight,V=innerHeight,z=C(y/(V*(mob?.9:1.05))),k=mob?w/IW*1.75:Math.max(w/IW,h/IH),ox=mob?w*.5-1723*k:(w-IW*k)*.6,oy=mob?h-IH*k*.96:(h-IH*k)*.4;if(mob&&dz!==w*1e4+h){dz=w*1e4+h;const g=d.querySelector('.hero .bgl');g.style.cssText=`position:absolute;inset:auto;left:${ox}px;top:${oy}px;width:${IW*k}px;height:${IH*k}px;margin:0`}
 const A=Q0.map(([a,b])=>[a*k+ox,b*k+oy]),s=mob?w/SW*1.04:Math.max(w/SW,h/SH),bx=(w-SW*s)/2,by=mob?(h-SH*s)*.46:0,B=[[bx,by],[bx+SW*s,by],[bx+SW*s,by+SH*s],[bx,by+SH*s]],e=z*z*(3-2*z),zm=1.035,dx=-mx*10*(1-e),dy=-my*7*(1-e),cx=w*.6,cy=h*.5;
 const N=A.map(([a,b],i)=>{const X0=(a-cx)*zm+cx+dx,Y0=(b-cy)*zm+cy+dy;return[X0+(B[i][0]-X0)*e,Y0+(B[i][1]-Y0)*e]}),G=sq(N);
 cam.style.transform=css(mul(G,inv(sq(A))));scr.style.transform=css(mul(G,[1/SW,0,0,0,1/SH,0,0,0,1]));scr.style.opacity=C(z*9);
 const o=C(1-z*3.4);hero.style.setProperty('--o',o.toFixed(3));top_.style.opacity=o;for(const q of [ver,top_])q.classList.toggle('gone',o<.02)};
const top_=d.querySelector('.top'),ver=d.querySelector('.ver');
// 路上的光點
const rp=d.querySelector('.r1'),NS='http://www.w3.org/2000/svg',dots=['halo','dot'].map((c,i)=>{const e=d.createElementNS(NS,'circle');e.setAttribute('class',c);e.setAttribute('r',i?1.1:3);rp.parentNode.append(e);return e}),RL=rp.getTotalLength();
// 物件從標題後面散開
const objs=d.querySelector('.objs'),E=$('[data-e]'),burst=()=>$('figure',objs).forEach((e,i)=>{e.style.setProperty('--bx',objs.clientWidth/2-e.offsetLeft-e.offsetWidth/2+'px');e.style.setProperty('--by',objs.clientHeight/2-e.offsetTop-e.offsetHeight/2+'px');e.style.setProperty('--sp',i%2?70:-70);e.style.setProperty('--dp',[-26,18,-14,34,-20,24,-30,16][i%8])});burst();addEventListener('resize',burst);addEventListener('load',burst);
// 視差：以「區塊」位置計算，滑順跟隨
const hero=d.querySelector('.hero'),road=d.querySelector('.road'),city=d.querySelector('.city'),ask=d.querySelector('.ask'),num=d.querySelector('[data-n]');
const P=$('[data-p],[data-x],.tilt').map(e=>({e,h:e.closest('.st,.mosaic,.type,section'),p:+e.dataset.p||0,x:+e.dataset.x||0,r:+e.dataset.r||0,t:e.classList.contains('tilt')})),K=$('[data-k]'),FU=$('.full'),FC=false?[]:$('.fc2');
let y=scrollY,mx=0,my=0,tx=0,ty2=0,last=-1;addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){tx=e.clientX/innerWidth*2-1;ty2=e.clientY/innerHeight*2-1}},{passive:true});
function f(){const H=innerHeight,m=innerWidth<=760?.6:C(innerWidth/1440,.5,1);y+=(scrollY-y)*.14;if(Math.abs(scrollY-y)<.3)y=scrollY;const lag=scrollY-y;mx+=(tx-mx)*.06;my+=(ty2-my)*.06;
 if(scrollY<H*3.2){dive();hero.style.setProperty('--mx',mx.toFixed(3));hero.style.setProperty('--my',my.toFixed(3))}
 for(const s of K){const r=s.getBoundingClientRect(),t=r.top+lag;if(r.bottom>-200&&r.top<H+200)s.style.setProperty('--k',C((H-t)/(H+r.height)).toFixed(4))}
 for(const s of E){const r=(s.parentNode.classList.contains('cw')?s.parentNode:s).getBoundingClientRect();if(r.bottom>-200&&r.top<H+200){const v=C((H-r.top-lag)/(H*.82));s.style.setProperty('--e',(s.className==='end'?v:1-Math.pow(1-v,2)).toFixed(4));if(s===objs){s.style.setProperty('--mx',mx.toFixed(3));s.style.setProperty('--my',my.toFixed(3))}}}
 for(const f of FC){const r=f.getBoundingClientRect();if(r.top<H*1.2&&r.bottom>-50)f.style.setProperty('--k',C((H*.86-r.top)/(H*.3)).toFixed(3))}
 for(const s of FU){const r=s.getBoundingClientRect();if(r.bottom>-50&&r.top<H+50){const v=C(1-(r.top+lag)/(H*.8));s.style.setProperty('--f',(1-Math.pow(1-v,2)).toFixed(4))}}
 for(const q of P){const r=q.h.getBoundingClientRect();if(r.bottom<-400||r.top>H+400)continue;const c=r.top+lag+r.height/2-H/2;if(q.p)q.e.style.setProperty('--py',(c*q.p*m).toFixed(1)+'px');if(q.x)q.e.style.setProperty('--px',(-c*q.x*m).toFixed(1)+'px');if(q.r)q.e.style.setProperty('--rt',C(c/H*q.r,-16,16).toFixed(2)+'deg');if(q.t){const b=q.e.parentElement.getBoundingClientRect();const B=q.e.parentElement.style;B.setProperty('--mx',mx.toFixed(3));B.setProperty('--my',my.toFixed(3));B.setProperty('--t',C(1.15-Math.max(0,b.top+lag+b.height/2-H/2)/(H*.75)).toFixed(3))}}
 const a=road.getBoundingClientRect();if(a.bottom>0&&a.top<H){const v=C((H*.62-a.top-lag)/a.height);road.style.setProperty('--d',v.toFixed(4));const p=rp.getPointAtLength(RL*v);dots.forEach(e=>{e.setAttribute('cx',p.x);e.setAttribute('cy',p.y)})}
 const c=city.getBoundingClientRect();if(c.bottom>0&&c.top<H){const g=C((H*.75-c.top-lag)/(c.height*.55));city.style.setProperty('--g2',g.toFixed(3));num.textContent=(59.63*g).toFixed(2)}
 const w=ask.getBoundingClientRect();if(w.bottom>0&&w.top<H){spin-=.1;spin-=(scrollY-(last<0?scrollY:last))*.035;wheel()}last=scrollY;requestAnimationFrame(f)}
f()})();
