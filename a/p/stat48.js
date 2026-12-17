/* Claude q48 測試：A 勞動統計三方案（body data-st48） */
(()=>{const mode=document.body.dataset.st48;if(!mode)return;
const fmt=(v,d)=>v.toLocaleString('zh-TW',{minimumFractionDigits:d,maximumFractionDigits:d});
const M=['114/10','11','12','115/1','2','3','4','5','6','7','8','9','10'];
const smooth=p=>{let d=`M${p[0][0]},${p[0][1]}`;for(let i=0;i<p.length-1;i++){const a=p[i-1]||p[i],b=p[i],c=p[i+1],e=p[i+2]||c;d+=` C${b[0]+(c[0]-a[0])/6},${b[1]+(c[1]-a[1])/6} ${c[0]-(e[0]-b[0])/6},${c[1]-(e[1]-b[1])/6} ${c[0]},${c[1]}`}return d};
const uid=()=>'s'+Math.random().toString(36).slice(2,7);
const draw=el=>{const v=JSON.parse(el.dataset.v),d=+(el.dataset.d||0),lab=el.dataset.l?JSON.parse(el.dataset.l):M,W=el.clientWidth,H=el.clientHeight;if(!W||!H)return;
 const main=el.dataset.k==='main',n=v.length;let s='';
 const lo=Math.min(...v),hi=Math.max(...v),r=(hi-lo)||1;
 if(!main){ /* 迷你圖：平滑面積，滿版 */
  const pt=8,pb=mode==='2'?0:8,X=i=>i*W/(n-1),Y=y=>pt+(hi-y)/r*(H-pt-pb-(mode==='2'?14:0));
  const p=v.map((y,i)=>[X(i),Y(y)]),g=uid(),col=mode==='1'?'#1f3a7e':'#1f3a7e';
  s+=`<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6a817" stop-opacity=".35"/><stop offset="1" stop-color="#e6a817" stop-opacity="0"/></linearGradient></defs><path d="${smooth(p)} L${W},${H} L0,${H}Z" fill="url(#${g})"/><path d="${smooth(p)}" fill="none" stroke="${col}" stroke-width="2.5" stroke-linecap="round"/>`;
  if(mode!=='2')s+=`<circle cx="${p[n-1][0]-5}" cy="${p[n-1][1]}" r="5" fill="#e6a817" stroke="#fff" stroke-width="2"/>`;
 }else if(mode==='1'){ /* 深藏青卡＋平滑金線 */
  const pl=20,pr=86,pt=44,pb=70,X=i=>pl+i*(W-pl-pr)/(n-1),Y=y=>pt+(hi-y)/r*(H-pt-pb);
  const p=v.map((y,i)=>[X(i),Y(y)]),g=uid(),f=uid();
  s+=`<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd877" stop-opacity=".38"/><stop offset="1" stop-color="#ffd877" stop-opacity="0"/></linearGradient><filter id="${f}" x="-10%" y="-30%" width="120%" height="160%"><feGaussianBlur stdDeviation="6"/></filter></defs>`;
  s+=`<path d="${smooth(p)} L${X(n-1)},${H-pb+14} L${X(0)},${H-pb+14}Z" fill="url(#${g})"/><path d="${smooth(p)}" fill="none" stroke="#ffd877" stroke-width="8" opacity=".45" filter="url(#${f})"/><path d="${smooth(p)}" fill="none" stroke="#ffd877" stroke-width="3.5" stroke-linecap="round"/>`;
  p.forEach((q,i)=>{s+=`<circle cx="${q[0]}" cy="${q[1]}" r="${i===n-1?8:3.5}" fill="${i===n-1?'#ffd877':'#fff'}" ${i===n-1?'stroke="#141d36" stroke-width="3"':'opacity=".7"'}/>`;const st=W<600?4:2;if(i%st===0||i===n-1)s+=`<text x="${i===0?Math.max(4,q[0]-14):q[0]}" y="${H-8}" text-anchor="${i===0?'start':'middle'}" font-size="15" fill="rgba(255,255,255,.62)">${lab[i]}</text>`});
  const lx=p[n-1][0],ly=p[n-1][1];s+=`<rect x="${lx+14}" y="${ly-17}" width="64" height="34" rx="17" fill="#ffd877"/><text x="${lx+46}" y="${ly+6}" text-anchor="middle" font-size="16" font-weight="700" fill="#141d36">${fmt(v[n-1],d)}</text>`;
  const mi=v.indexOf(hi),ni=v.indexOf(lo);[[mi,'最高',-16],[ni,'最低',30]].forEach(([i,t,o])=>{if(i!==n-1)s+=`<text x="${p[i][0]}" y="${p[i][1]+o}" text-anchor="middle" font-size="15" fill="#fff">${t} ${fmt(v[i],d)}</text>`});
 }else if(mode==='3'){ /* 每月點＋數值，細竿 */
  const pl=24,pr=24,pt=44,pb=40,X=i=>pl+i*(W-pl-pr)/(n-1),Y=y=>pt+(hi-y)/r*(H-pt-pb-30);
  const p=v.map((y,i)=>[X(i),Y(y)]);
  s+=`<path d="${smooth(p)}" fill="none" stroke="#c9d3ea" stroke-width="2" stroke-dasharray="2 6" stroke-linecap="round"/>`;
  p.forEach((q,i)=>{const last=i===n-1;s+=`<line x1="${q[0]}" x2="${q[0]}" y1="${q[1]}" y2="${H-pb}" stroke="${last?'#e6a817':'#dfe5f2'}" stroke-width="${last?4:3}" stroke-linecap="round"/><circle cx="${q[0]}" cy="${q[1]}" r="${last?11:8}" fill="${last?'#e6a817':'#1f3a7e'}" stroke="#fff" stroke-width="3"/><text x="${q[0]}" y="${q[1]-18}" text-anchor="middle" font-size="15" font-weight="${last?800:600}" fill="${last?'#8a5a00':'#1f3a7e'}">${fmt(v[i],d)}</text><text x="${q[0]}" y="${H-10}" text-anchor="middle" font-size="15" fill="#6b7086">${lab[i]}</text>`});
 }else{ /* mode 2 主卡：滿版平滑面積 */
  const pt=20,X=i=>i*W/(n-1),Y=y=>pt+(hi-y)/r*(H-pt-40);
  const p=v.map((y,i)=>[X(i),Y(y)]),g=uid();
  s+=`<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd877" stop-opacity=".5"/><stop offset="1" stop-color="#ffd877" stop-opacity="0"/></linearGradient></defs><path d="${smooth(p)} L${W},${H} L0,${H}Z" fill="url(#${g})"/><path d="${smooth(p)}" fill="none" stroke="#ffd877" stroke-width="3.5"/>`;
  [0,6,12].forEach(i=>s+=`<text x="${i===0?14:i===n-1?W-14:p[i][0]}" y="${H-12}" text-anchor="${i===0?'start':i===n-1?'end':'middle'}" font-size="15" fill="rgba(255,255,255,.75)">${lab[i]}</text>`);
 }
 el.innerHTML=`<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${el.getAttribute('aria-label')||''}" style="font-family:'PingFang TC','Noto Sans TC',sans-serif;display:block">${s}</svg>`;el.querySelectorAll('svg *').forEach(n=>['fill','stroke','opacity','stroke-dashoffset'].forEach(k=>{const a=n.getAttribute(k);if(a!==null)n.style.setProperty(k,a,'important')}))};
const ro=new ResizeObserver(es=>es.forEach(e=>draw(e.target)));
const run=()=>document.querySelectorAll('#stat .statA [data-chart]').forEach(old=>{const el=document.createElement('div');[...old.attributes].forEach(a=>{if(!/^(data-chart|data-observed|data-tip-ready|style|tabindex)$/.test(a.name))el.setAttribute(a.name,a.value)});el.className=old.className;el.dataset.k=old.classList.contains('fig')?'main':'sp';el.setAttribute('role','img');old.replaceWith(el);ro.observe(el);
 if(mode==='2'){const v=JSON.parse(el.dataset.v),dd=v[v.length-1]-v[v.length-2],card=el.closest('.sm,.main'),dg=+(el.dataset.d||0),pill=document.createElement('span');pill.className='dl48 '+(dd>0?'up':dd<0?'dn':'eq');pill.textContent=(dd>0?'▲ ':dd<0?'▼ ':'')+fmt(Math.abs(dd),dg)+' 較上期';const host=card.querySelector('figcaption')||card.querySelector('div');host.append(pill)}});
requestAnimationFrame(()=>requestAnimationFrame(run));
})();
