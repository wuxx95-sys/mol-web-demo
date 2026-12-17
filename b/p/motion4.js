(() => {
  const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mobile=()=>matchMedia('(max-width:760px)').matches;
  const params=new URLSearchParams(location.search);
  if(params.has('shot'))document.documentElement.classList.add('shot-static');
  document.documentElement.classList.add('js-motion');

  const onceObserver=new IntersectionObserver(entries=>entries.forEach(e=>{
    if(e.isIntersecting){e.target.classList.add('is-visible');onceObserver.unobserve(e.target)}
  }),{threshold:.2,rootMargin:'0px 0px -8%'});
  $$('.edition-a .colhd,.edition-a .sechd').forEach(el=>{el.classList.add('reveal-once');onceObserver.observe(el)});

  const countNumber=(el,duration=900)=>{
    if(reduced||el.dataset.counted)return;
    const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
    let node; while(node=walker.nextNode()){if(/\d/.test(node.nodeValue)){const match=node.nodeValue.match(/-?[\d,.]+/);if(!match)break;
      const raw=match[0],target=Number(raw.replace(/,/g,'')),dec=(raw.split('.')[1]||'').length,prefix=node.nodeValue.slice(0,match.index),suffix=node.nodeValue.slice(match.index+raw.length),start=performance.now();
      el.dataset.counted='1'; const tick=now=>{const p=Math.min(1,(now-start)/duration),v=target*(1-Math.pow(1-p,3));node.nodeValue=prefix+v.toLocaleString('zh-TW',{minimumFractionDigits:dec,maximumFractionDigits:dec})+suffix;if(p<1)requestAnimationFrame(tick)};requestAnimationFrame(tick);break;
    }}
  };
  const numberObserver=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){countNumber(e.target);numberObserver.unobserve(e.target)}}),{threshold:.55});
  $$('.edition-a .statA b,.edition-a .statA dd,.edition-b .glass b').forEach(el=>numberObserver.observe(el));

  /* A 首屏：畫面外暫停 Ken Burns，並讓金色進度對應當前索引 */
  const heroA=$('.edition-a .hero');
  if(heroA){
    new IntersectionObserver(([e])=>heroA.classList.toggle('hero-inview',e.isIntersecting),{threshold:.08}).observe(heroA);
    const hbar=$('.hbar',heroA), dots=$$('.chips .dot',heroA);
    const syncHero=()=>{const n=Math.max(0,dots.findIndex(d=>d.getAttribute('aria-current')==='true'));hbar.style.setProperty('--slide',n);requestAnimationFrame(syncHero)};
    requestAnimationFrame(syncHero);
  }

  /* A 新聞年表：使用區塊捲動進度驅動原本的 scroll track */
  const newsA=$('.edition-a .news');
  let activeNewsPanel=()=>newsA&&$('[role=tabpanel]:not([hidden])',newsA);
  const updateNews=()=>{
    return; /* Claude q4：新聞不再綁捲動，改一般輪播 */
    const rect=newsA.getBoundingClientRect(),range=newsA.offsetHeight-innerHeight;
    const p=Math.max(0,Math.min(1,-rect.top/Math.max(1,range))),panel=activeNewsPanel();
    if(!panel)return; panel.style.setProperty('--timeline-progress',p);
    const strip=$('.track,.board',panel); if(strip){strip.style.setProperty('--timeline-progress',p);strip.scrollLeft=p*Math.max(0,strip.scrollWidth-strip.clientWidth)}
  };
  if(newsA){
    /* Claude q4：不加 timeline-ready，避免整頁卡在新聞區 */
    $$('[role=tab]',newsA).forEach(tab=>tab.addEventListener('click',()=>requestAnimationFrame(()=>{const p=activeNewsPanel(),strip=p&&$('.track,.board',p);if(strip)strip.scrollLeft=0;newsA.style.setProperty('--timeline-progress',0)})));
  }

  /* A 業務頁籤依方向進場 */
  const bizTabs=$$('.edition-a .bizA [role=tab]'); let bizIndex=bizTabs.findIndex(t=>t.getAttribute('aria-selected')==='true');
  bizTabs.forEach((tab,i)=>tab.addEventListener('click',()=>requestAnimationFrame(()=>{const panel=document.getElementById(tab.getAttribute('aria-controls'));if(!panel)return;panel.classList.remove('panel-enter-left','panel-enter-right');void panel.offsetWidth;panel.classList.add(i<bizIndex?'panel-enter-left':'panel-enter-right');bizIndex=i})));

  /* B 人生旅程：建立可描邊路徑與移動節點 */
  const life=$('.edition-b #life'); let journeyPath,journeyProgress,traveller,journeyLength=0,currentStation=-1;
  /* Claude q7：路徑 SVG 不等比縮放，旅人圓點用反向縮放保持正圓 */
  const placeT=pt=>{const sv=traveller.ownerSVGElement,r=sv.getBoundingClientRect(),k=r.width&&r.height?(r.height/120)/(r.width/1000):1;traveller.setAttribute('cx',0);traveller.setAttribute('cy',0);traveller.setAttribute('transform',`translate(${pt.x} ${pt.y}) scale(${k} 1)`)};
  const setStation=n=>{
    if(!life||n===currentStation)return; currentStation=n;
    const tabs=$$('.stn',life);
    tabs.forEach((t,i)=>{const on=i===n;t.setAttribute('aria-selected',on?'true':'false');t.tabIndex=on?0:-1;const panel=document.getElementById(t.getAttribute('aria-controls'));if(panel){panel.hidden=!on;if(on){panel.classList.remove('journey-enter');$$('li',panel).forEach((li,k)=>li.style.setProperty('--item-index',k));void panel.offsetWidth;panel.classList.add('journey-enter')}}});
  };
  const updateJourney=()=>{
    return; /* Claude q3：不再綁捲動，改點選站點 */
    const rect=life.getBoundingClientRect(),range=life.offsetHeight-innerHeight,p=Math.max(0,Math.min(1,-rect.top/Math.max(1,range)));
    if(journeyProgress){journeyProgress.style.strokeDashoffset=journeyLength*(1-p);const pt=journeyPath.getPointAtLength(journeyLength*p);placeT(pt)}
    setStation(Math.min(4,Math.round(p*4)));
  };
  if(life){
    life.classList.add('journey-sticky','journey-free');
    journeyPath=$('.jpath path',life);
    if(journeyPath){
      journeyLength=journeyPath.getTotalLength(); const svg=$('.jpath',life);
      journeyProgress=document.createElementNS('http://www.w3.org/2000/svg','path');
      journeyProgress.setAttribute('d',journeyPath.getAttribute('d')); journeyProgress.setAttribute('class','journey-progress'); journeyProgress.style.strokeDasharray=journeyLength;journeyProgress.style.strokeDashoffset=journeyLength;
      traveller=document.createElementNS('http://www.w3.org/2000/svg','circle');traveller.setAttribute('r','9');traveller.setAttribute('class','journey-traveller');
      svg.append(journeyProgress,traveller);
    }
    const tabs=$$('.stn',life);
    /* Claude q3：路線描到被點選的站點，旅人小圓點沿路線移動 */
    let jp=0,jraf=0;
    const drawTo=(target,instant)=>{
      if(!journeyProgress)return; cancelAnimationFrame(jraf);
      const from=jp,t0=performance.now(),dur=(instant||reduced)?0:Math.min(1400,500+Math.abs(target-from)*900);
      const step=now=>{const k=dur?Math.min(1,(now-t0)/dur):1,e=1-Math.pow(1-k,3);jp=from+(target-from)*e;
        journeyProgress.style.strokeDashoffset=journeyLength*(1-jp);const pt=journeyPath.getPointAtLength(journeyLength*jp);placeT(pt);
        if(k<1)jraf=requestAnimationFrame(step)};
      jraf=requestAnimationFrame(step);
    };
    /* Claude q116：路線改為穿過各站圖示中心（原本固定曲線與站點錯位） */
    let nodeF=[0,.25,.5,.75,1];
    const rebuild=()=>{
      if(!journeyProgress)return; const svg=$('.jpath',life),r=svg.getBoundingClientRect(); if(!r.width||!r.height)return;
      const P=tabs.map(t=>{const b=$('.dotc',t).getBoundingClientRect();return [(b.left+b.width/2-r.left)/r.width*1000,(b.top+b.height/2-r.top)/r.height*120]});
      const pts=[[Math.min(0,P[0][0]-60),P[0][1]],...P,[Math.max(1000,P[4][0]+60),P[4][1]]];
      let d=`M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
      for(let i=0;i<pts.length-1;i++){const p0=pts[i-1]||pts[i],p1=pts[i],p2=pts[i+1],p3=pts[i+2]||p2;const c1=[p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6],c2=[p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6];d+=` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`}
      journeyPath.setAttribute('d',d);journeyProgress.setAttribute('d',d);journeyLength=journeyPath.getTotalLength();journeyProgress.style.strokeDasharray=journeyLength;
      /* 各站在路線上的長度比例：用寬度方向逐段累加找最接近 x 的點 */
      const N=400,acc=[];for(let k=0;k<=N;k++)acc.push(journeyPath.getPointAtLength(journeyLength*k/N));
      nodeF=P.map(([x])=>{let bi=0,bd=1e9;acc.forEach((p,k)=>{const dd=Math.abs(p.x-x);if(dd<bd){bd=dd;bi=k}});return bi/N});
      drawTo(rebuild.seen?nodeF[Math.max(0,currentStation)]:0,true);
    };
    const go=i=>{currentStation=-1;setStation(i);drawTo(nodeF[i])};
    addEventListener('load',rebuild);addEventListener('resize',()=>{clearTimeout(rebuild.t);rebuild.t=setTimeout(rebuild,150)});requestAnimationFrame(()=>requestAnimationFrame(rebuild));
    tabs.forEach((tab,i)=>{tab.addEventListener('click',()=>go(i));tab.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();const n=(i+(e.key==='ArrowRight'?1:4))%5;tabs[n].focus();go(n)}})});
    const start=Math.max(0,tabs.findIndex(t=>t.getAttribute('aria-selected')==='true'));
    setStation(start);
    if(journeyProgress){drawTo(0,true);new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){rebuild();rebuild.seen=1;drawTo(nodeF[currentStation]);o.disconnect()}},{threshold:.35}).observe(life)}
  }

  /* B 首屏視差：rAF 節流，只處理畫面內元素 */
  const heroB=$('.edition-b .hero'); let heroBVisible=false;
  if(heroB)new IntersectionObserver(([e])=>heroBVisible=e.isIntersecting,{rootMargin:'80px'}).observe(heroB);
  const updateParallax=()=>{if(!heroB||!heroBVisible||mobile()||reduced)return;const r=heroB.getBoundingClientRect(),p=Math.max(-1,Math.min(1,-r.top/Math.max(1,r.height)));$$('.pics .ph',heroB).forEach((el,i)=>el.style.transform=`translateY(${p*[-40,26,-22][i]}px)`)};

  /* 卡片列拖曳；保留原本箭頭、觸控捲動與鍵盤左右鍵 */
  $$('.edition-b .promo .track,.edition-b .news .track,.edition-b .bizrow').forEach(strip=>{
    strip.classList.add('drag-strip'); if(!strip.hasAttribute('tabindex'))strip.tabIndex=0;
    let down=false,startX=0,startScroll=0,moved=false;
    strip.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')return;down=true;moved=false;startX=e.clientX;startScroll=strip.scrollLeft;strip.setPointerCapture(e.pointerId);strip.classList.add('is-dragging')});
    strip.addEventListener('pointermove',e=>{if(!down)return;const dx=e.clientX-startX;if(Math.abs(dx)>5)moved=true;strip.scrollLeft=startScroll-dx});
    const end=()=>{down=false;strip.classList.remove('is-dragging')};strip.addEventListener('pointerup',end);strip.addEventListener('pointercancel',end);
    strip.addEventListener('click',e=>{if(moved){e.preventDefault();e.stopPropagation();moved=false}},true);
    strip.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();strip.scrollBy({left:Math.max(240,strip.clientWidth*.7),behavior:reduced?'auto':'smooth'})}if(e.key==='ArrowLeft'){e.preventDefault();strip.scrollBy({left:-Math.max(240,strip.clientWidth*.7),behavior:reduced?'auto':'smooth'})}});
  });

  /* 圖表漸進增強：不觸碰 data-v/data-l，只標記 common.js 產生的 SVG */
  const chartObserver=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('chart-visible');chartObserver.unobserve(e.target)}}),{threshold:.35});
  const enhanceChart=el=>{
    const svg=$('svg',el);if(!svg)return;
    if(el.dataset.chart==='line'){
      const line=$('polyline',svg);if(line){const len=line.getTotalLength();el.style.setProperty('--line-length',len);line.style.strokeDasharray=len;line.style.strokeDashoffset=reduced?0:len}
      if(!el.dataset.tipReady){
        el.dataset.tipReady='1';el.tabIndex=0;el.setAttribute('aria-label',(el.getAttribute('aria-label')||'')+'。可用左右鍵查看各月數值');
        const tip=document.createElement('span');tip.className='chart-tip';el.append(tip);const vals=JSON.parse(el.dataset.v),labs=el.dataset.l?JSON.parse(el.dataset.l):['114/10','11','12','115/1','2','3','4','5','6','7','8','9','10'];let index=vals.length-1;
        const show=i=>{index=(i+vals.length)%vals.length;tip.textContent=`${labs[index]}　${vals[index]}`;tip.style.left=`${7+index/(vals.length-1)*82}%`;tip.style.top='42%';tip.classList.add('on')};
        el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();show(Math.round(Math.max(0,Math.min(1,(e.clientX-r.left)/r.width))*(vals.length-1)))});el.addEventListener('pointerleave',()=>tip.classList.remove('on'));el.addEventListener('focus',()=>show(index));el.addEventListener('blur',()=>tip.classList.remove('on'));el.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();show(index+1)}if(e.key==='ArrowLeft'){e.preventDefault();show(index-1)}});
      }
    }
    if(el.dataset.chart==='bars'){
      const rects=$$('svg>rect',el);rects.forEach((r,i)=>{if(i%2===1){r.dataset.valueBar='';r.style.setProperty('--bar-delay',`${Math.floor(i/2)*40}ms`)}});
    }
    if(el.dataset.chart==='donut'){
      const ring=$('circle:last-child',svg);if(ring){const target=Number((ring.getAttribute('stroke-dasharray')||'0').split(' ')[0]);el.style.setProperty('--donut-length',target);ring.style.strokeDashoffset=reduced?0:target}
    }
    if(!el.dataset.observed){el.dataset.observed='1';chartObserver.observe(el)}
  };
  $$('[data-chart]').forEach(el=>{new MutationObserver(()=>enhanceChart(el)).observe(el,{childList:true});requestAnimationFrame(()=>enhanceChart(el))});

  let ticking=false;addEventListener('scroll',()=>{if(ticking)return;ticking=true;requestAnimationFrame(()=>{updateNews();updateJourney();updateParallax();ticking=false})},{passive:true});
  addEventListener('resize',()=>requestAnimationFrame(()=>{updateNews();updateJourney();updateParallax()}));
  requestAnimationFrame(()=>{updateNews();updateJourney();updateParallax()});
  /* 僅供交付截圖重現指定捲動進度，不影響一般瀏覽。 */
  const capture=params.get('capture');
  if(capture)setTimeout(()=>{
    const [kind,pos]=capture.split('-'),section=kind==='a'?newsA:life,step=pos==='start'?0:pos==='mid'?.5:1;
    if(section){const top=scrollY+section.getBoundingClientRect().top,range=Math.max(0,section.offsetHeight-innerHeight);scrollTo(0,top+range*step);requestAnimationFrame(()=>{updateNews();updateJourney()})}
  },350);
})();
