/* Claude q38：B 業務專區排版選項（o1 彩色索引卡、o2 圓環選單、o3 色條清單） */
(function(){
var D=[
 ["勞動政策、國際事務",["施政計畫與績效","國際勞動事務","勞動政策"],"globe"],
 ["勞動關係",["工會組織","團體協約","勞動契約","被資遣(解僱)，我的權益要注意什麼?"],"rel"],
 ["勞動條件、就業平等",["建構友善生養職場","勞動基準法適用","工資","工時(休息、休假、請假)"],"scale"],
 ["勞動保險",["115年就業保險修正新規定","勞工保險普通事故保險","就業保險","勞工職業災害保險"],"shield"],
 ["勞動福祉、退休",["勞退新制","勞退舊制","資遣費","職工福利"],"sun"],
 ["職業安全衛生及勞動檢查",["職業安全","職業衛生","職災保護","勞動檢查"],"hat"],
 ["就業服務、職業訓練、外國人才事務",["重要業務","因應國際情勢辦理企業交流座談會"],"bag"],
 ["其他重要專區",["外送員勞動權益保障專區","強迫勞動防制專區","罹癌勞工職場友善資訊專區","身心障礙者職場合理調整專區"],"star"]];
var C=["#e0664f","#2f86c9","#e09a12","#1f9a8a","var(--k5,#8b5bb5)","#e0664f","#2f86c9","#e09a12"];
var P={globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.8 3 2.8 15 0 18M12 3c-2.8 3-2.8 15 0 18"/>',
rel:'<circle cx="8" cy="8" r="3"/><circle cx="16" cy="8" r="3"/><path d="M2.5 20c.6-3.4 2.8-5 5.5-5s4.9 1.6 5.5 5M10.5 20c.6-3.4 2.8-5 5.5-5s4.9 1.6 5.5 5"/>',
scale:'<path d="M12 3v18M7 21h10M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z"/>',
shield:'<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
sun:'<path d="M3 18h18M6 18a6 6 0 0 1 12 0M12 5v3M4.9 9.9l2.1 2.1M19.1 9.9L17 12"/>',
hat:'<path d="M3 17h18v2H3zM5 17a7 7 0 0 1 14 0M10 10V6h4v4"/>',
bag:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18"/>',
star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>'};
function ic(k){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+P[k]+'</svg>';}
var o=document.body.getAttribute('data-biz38'); if(!o) return;
var row=document.querySelector('#biz .bizrow'); if(!row) return;
var box=document.createElement('div'); box.className='biz38 '+o+(o==='o5'||o==='o6'?' o4':'')+' '+(document.body.getAttribute('data-bk38')||'bkA');
var h='';
if(o==='o1'){
 D.forEach(function(d,i){h+='<div class="c" style="--c:'+C[i]+'"><a class="hd" href="#"><i>'+ic(d[2])+'</i><b>'+d[0]+'</b></a><ul>'+d[1].slice(0,3).map(function(t){return '<li><a href="#">'+t+'</a></li>';}).join('')+'</ul><a class="more" href="#">前往專區 <span aria-hidden="true">→</span></a></div>';});
}else if(o==='o2'){
 var n=D.length,R=150,cx=200,cy=200,dots='';
 D.forEach(function(d,i){var a=(-90+i*360/n)*Math.PI/180;var x=cx+R*Math.cos(a),y=cy+R*Math.sin(a);
  dots+='<button type="button" class="nd'+(i===0?' on':'')+'" data-i="'+i+'" style="left:'+(x/4)+'%;top:'+(y/4)+'%;--c:'+C[i]+'" aria-pressed="'+(i===0)+'"><i>'+ic(d[2])+'</i><span>'+d[0]+'</span></button>';});
 h='<div class="ring"><svg viewBox="0 0 400 400" aria-hidden="true"><circle cx="200" cy="200" r="150"/><circle cx="200" cy="200" r="100"/><circle cx="200" cy="200" r="52"/></svg><div class="mid">業務<br>專區</div>'+dots+'</div><div class="pan"></div>';
}else if(o==='o4'||o==='o5'||o==='o6'){
 var PH=['bs_policy','bs_relation','bs_equal','bs_insure','bs_welfare','bs_safety_w','bs_employ','bs_other2'];
 D.forEach(function(d,i){h+='<div class="fc" style="--c:'+C[i]+'"><div class="in"><div class="f" aria-hidden="true"><span class="ph" style="background-image:url(img_new/'+PH[i]+'.jpg)"></span><b>'+d[0]+'</b></div><div class="bk"><i class="bi">'+ic(d[2])+'</i><button type="button" class="tg" aria-expanded="false">'+d[0]+'</button><ul>'+d[1].slice(0,4).map(function(t){return '<li><a href="#"><span>'+t+'</span></a></li>';}).join('')+'</ul><a class="go" href="#">前往專區 <span aria-hidden="true">→</span></a></div></div></div>';});
}else{
 D.forEach(function(d,i){h+='<div class="r" style="--c:'+C[i]+'"><a class="hd" href="#"><i>'+ic(d[2])+'</i><b>'+d[0]+'</b><span class="go" aria-hidden="true">→</span></a><div class="tags">'+d[1].slice(0,4).map(function(t){return '<a href="#">'+t+'</a>';}).join('')+'</div></div>';});
}
box.innerHTML=h;
if(o==='o6'){var w=document.createElement('div');w.className='biz38w';w.innerHTML='<div class="nav38"><button type="button" class="ps" aria-label="暫停自動輪播" aria-pressed="false"><span aria-hidden="true">❚❚</span></button><button type="button" class="pv" aria-label="上一組業務專區">←</button><button type="button" class="nx" aria-label="下一組業務專區">→</button></div>';w.appendChild(box);row.replaceWith(w);var nav=w.querySelector('.nav38');
 var hd=w.closest('section')&&w.closest('section').querySelector('.sechd');if(hd){var r=document.createElement('div');r.className='r38';var mb=hd.querySelector('.btn');if(mb)r.appendChild(mb);r.appendChild(nav);hd.appendChild(r);}
 var pv=nav.querySelector('.pv'),nx=nav.querySelector('.nx');function st(){pv.disabled=box.scrollLeft<4;nx.disabled=box.scrollLeft+box.clientWidth>=box.scrollWidth-4;}
 function step(d){var c=box.querySelector('.fc');box.scrollBy({left:d*(c.offsetWidth+16)*2,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}
 pv.addEventListener('click',function(){step(-1)});nx.addEventListener('click',function(){step(1)});box.addEventListener('scroll',st,{passive:true});st();
 var ps=nav.querySelector('.ps'),rm=matchMedia('(prefers-reduced-motion: reduce)').matches,user=rm,hold=false,vis=false,tm;
 function upd(){ps.setAttribute('aria-pressed',user);ps.setAttribute('aria-label',user?'播放自動輪播':'暫停自動輪播');ps.firstChild.textContent=user?'▶︎':'❚❚';}
 function tick(){if(user||hold||!vis||document.hidden||box.querySelector('.fc.on'))return;var c=box.querySelector('.fc');if(box.scrollLeft+box.clientWidth>=box.scrollWidth-4)box.scrollTo({left:0,behavior:'smooth'});else box.scrollBy({left:c.offsetWidth+16,behavior:'smooth'});}
 tm=setInterval(tick,5000);
 ps.addEventListener('click',function(){user=!user;upd();});
 ['mouseenter','focusin','touchstart','pointerdown'].forEach(function(e){w.addEventListener(e,function(){hold=true;},{passive:true});});
 w.addEventListener('mouseleave',function(){hold=false;});w.addEventListener('focusout',function(e){if(!w.contains(e.relatedTarget))hold=false;});
 if('IntersectionObserver' in window)new IntersectionObserver(function(es){vis=es[0].isIntersecting;}).observe(w);else vis=true;
 upd();
}else row.replaceWith(box);
if(o==='o4'||o==='o5'||o==='o6'){box.querySelectorAll('.fc').forEach(function(c){c.addEventListener('click',function(e){if(e.target.closest('a'))return;var on=!c.classList.contains('on');box.querySelectorAll('.fc.on').forEach(function(x){x.classList.remove('on');x.querySelector('.tg').setAttribute('aria-expanded','false');});c.classList.toggle('on',on);c.querySelector('.tg').setAttribute('aria-expanded',on);});});}
if(o==='o2'){
 var pan=box.querySelector('.pan');
 function show(i){var d=D[i];pan.style.setProperty('--c',C[i]);pan.innerHTML='<i>'+ic(d[2])+'</i><h3>'+d[0]+'</h3><ul>'+d[1].map(function(t){return '<li><a href="#">'+t+'</a></li>';}).join('')+'</ul><a class="btn38" href="#">前往'+d[0]+' →</a>';
  box.querySelectorAll('.nd').forEach(function(b){var on=+b.dataset.i===i;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);});}
 box.querySelectorAll('.nd').forEach(function(b){b.addEventListener('click',function(){show(+b.dataset.i);});});
 show(0);
}
})();
