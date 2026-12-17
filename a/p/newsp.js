/* Claude q96 新聞公告內頁（news_a.html／news_b.html）：類別按鈕、關鍵字、發布單位、日期區間、排序、分頁 */
(function(){
  var root=document.getElementById('newsp'); if(!root||!window.NEWS) return;
  var B=document.body.classList.contains('edition-b');
  var TYPES=[['news','新聞稿'],['clar','即時新聞澄清'],['board','公布欄']];
  var CATS=['勞動條件','勞資關係','福祉退休','勞動保險','勞動力運用與發展','勞動檢查與安全衛生','勞動基金','勞動統計'];
  var UNITS=['勞動部','勞動福祉退休司','勞動條件及就業平等司','勞動關係司','綜合規劃司','勞動保險司','勞動法務司','秘書處','人事處','政風處','會計處','統計處','資訊處','勞工保險局','勞動力發展署','勞動及職業安全衛生研究所','勞動基金運用局','職業安全衛生署','技能檢定中心','新聞聯絡室'];
  var q=new URLSearchParams(location.search);
  var st={type:q.get('type')||'news',cat:q.get('cat')||'',kw:'',unit:'',ds:'',de:'',sort:'d',size:10,page:1};
  if(!TYPES.some(function(t){return t[0]==st.type})) st.type='news';
  if(CATS.indexOf(st.cat)<0) st.cat='';
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function ci(c){return CATS.indexOf(c)}
  function list(){
    var kw=st.kw.trim();
    var L=NEWS.filter(function(x){
      if(x.t!=st.type) return false;
      if(st.cat&&x.c.indexOf(st.cat)<0) return false;
      if(st.unit&&x.u!=st.unit) return false;
      if(st.ds&&x.d<st.ds) return false;
      if(st.de&&x.d>st.de) return false;
      if(kw&&x.ti.indexOf(kw)<0) return false;
      return true});
    var k=st.sort=='u'?'up':'d';
    L.sort(function(a,b){return a[k]<b[k]?1:a[k]>b[k]?-1:0});
    if(st.type=='news'&&st.sort=='d'&&!filtered()){for(var j=0;j<L.length;j++){if(L[j].img=='img_new/n_infog.jpg'){if(j>1)L.splice(1,0,L.splice(j,1)[0]);break}}}
    return L}
  function count(t,c){return NEWS.filter(function(x){return x.t==t&&(!c||x.c.indexOf(c)>=0)}).length}
  var IC={news:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h10M7 12h10M7 16h6"/></svg>',
    clar:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/></svg>',
    board:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 10v4h3l6 4V6L7 10z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>'};
  function pic(x,big){
    if(x.img) return '<div class="np-pic"><img src="'+x.img+'" alt="" loading="lazy"></div>';
    var c=x.c[0]||'', k=x.t=='clar'?'cl':'k'+(c?ci(c)+1:0);
    return '<div class="np-pic np-dimg"><img src="img_def/'+(B?'b':'a')+'_'+k+'.webp" alt="" loading="lazy"></div>'}
  function tags(x){
    if(x.t=='clar') return '<span class="np-tag cl">即時新聞澄清</span>';
    return x.c.map(function(c){return '<span class="np-tag" data-k="'+(ci(c)+1)+'">'+esc(c)+'</span>'}).join('')}
  function meta(x){
    return '<p class="np-meta"><span>發布單位：'+esc(x.u)+'</span><span>發布日期：<time datetime="'+x.d+'">'+x.d+'</time></span>'+(x.up!=x.d?'<span>更新日期：<time datetime="'+x.up+'">'+x.up+'</time></span>':'')+'</p>'}
  function item(x,feat){
    if(x.t=='board') return '<li class="np-row bd"><time class="np-date" datetime="'+x.d+'"><b>'+x.d.slice(8)+'</b><span>'+x.d.slice(0,7)+'</span></time><div class="np-tx"><h3><a href="#">'+esc(x.ti)+'</a></h3>'+meta(x)+'</div></li>';
    return '<li class="np-row'+(feat?' np-feat':'')+'"><a class="np-card" href="#">'+pic(x,feat)+'<div class="np-tx"><div class="np-tags">'+tags(x)+'</div><h3>'+esc(x.ti)+'</h3>'+meta(x)+'</div></a></li>'}
  function filtered(){return st.cat||st.kw.trim()||st.unit||st.ds||st.de}
  function render(){
    var L=list(), pages=Math.max(1,Math.ceil(L.length/st.size)); if(st.page>pages) st.page=pages;
    var P=L.slice((st.page-1)*st.size,st.page*st.size);
    var h='<div class="np-tabs" role="group" aria-label="新聞公告類型">'+TYPES.map(function(t){return '<button type="button" aria-pressed="'+(st.type==t[0])+'" data-t="'+t[0]+'">'+IC[t[0]]+t[1]+'</button>'}).join('')+'<a class="np-rss" href="#">RSS 訂閱</a></div>';
    if(st.type=='news') h+='<div class="np-cats" role="group" aria-label="依類別篩選">'+['']. concat(CATS).map(function(c){return '<button type="button" aria-pressed="'+(st.cat==c)+'" data-c="'+esc(c)+'"'+(c?' data-k="'+(ci(c)+1)+'"':'')+'>'+(c||'全部')+'</button>'}).join('')+'</div>';
    h+='<form class="np-tool" role="search" onsubmit="return false"><label class="np-kw"><span class="sr">關鍵字</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><input type="search" id="npkw" placeholder="輸入關鍵字" value="'+esc(st.kw)+'"></label>'+
      '<label class="np-f"><span class="sr">發布單位</span><select id="npu"><option value="">全部單位</option>'+UNITS.map(function(u){return '<option'+(st.unit==u?' selected':'')+'>'+u+'</option>'}).join('')+'</select></label>'+
      '<div class="np-dr" role="group" aria-label="發布日期區間"><span aria-hidden="true">發布日期</span><label><span class="sr">發布日期起</span><input type="date" id="npds" value="'+st.ds+'"></label><i aria-hidden="true">～</i><label><span class="sr">發布日期迄</span><input type="date" id="npde" value="'+st.de+'"></label></div>'+
      '<label class="np-f"><span class="sr">排序</span><select id="nps"><option value="d"'+(st.sort=='d'?' selected':'')+'>最新發布</option><option value="u"'+(st.sort=='u'?' selected':'')+'>最近更新</option></select></label></form>';
    h+='<div class="np-sum" aria-live="polite"><span>共 <b>'+L.length+'</b> 筆'+(L.length?'，第 '+st.page+' / '+pages+' 頁':'')+'</span>'+(filtered()?'<button type="button" class="np-clear">清除篩選</button>':'')+'<label class="np-size">每頁<select id="npz">'+[10,20,30,40].map(function(n){return '<option'+(st.size==n?' selected':'')+'>'+n+'</option>'}).join('')+'</select>筆</label></div>';
    if(!L.length) h+='<div class="np-empty"><b>找不到符合條件的資料</b><p>請換個關鍵字，或放寬類別、單位與日期條件。</p><button type="button" class="np-clear">清除篩選</button></div>';
    else h+='<ul class="np-list is-'+st.type+'">'+P.map(function(x,i){return item(x,i==0&&st.page==1&&st.type!='board'&&!filtered())}).join('')+'</ul>';
    if(pages>1){h+='<nav class="np-pg" aria-label="分頁"><button type="button" data-p="'+(st.page-1)+'"'+(st.page==1?' disabled':'')+' aria-label="上一頁">‹</button>';for(var i=1;i<=pages;i++)h+='<button type="button" data-p="'+i+'"'+(i==st.page?' aria-current="page"':'')+'>'+i+'</button>';h+='<button type="button" data-p="'+(st.page+1)+'"'+(st.page==pages?' disabled':'')+' aria-label="下一頁">›</button></nav>'}
    root.innerHTML=h;
  }
  root.addEventListener('click',function(e){
    var b=e.target.closest('button'); if(!b) return;
    if(b.dataset.t){st.type=b.dataset.t;st.cat='';st.page=1;render();root.querySelector('.np-tabs [aria-pressed=true]').focus()}
    else if(b.dataset.c!=null){st.cat=b.dataset.c;st.page=1;render();var f=root.querySelector('.np-cats [aria-pressed=true]');f&&f.focus()}
    else if(b.dataset.p){st.page=+b.dataset.p;render();root.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
    else if(b.classList.contains('np-clear')){st.cat='';st.kw='';st.unit='';st.ds='';st.de='';st.page=1;render()}
  });
  var tmr;
  root.addEventListener('input',function(e){
    if(e.target.id!='npkw') return; clearTimeout(tmr);
    tmr=setTimeout(function(){st.kw=e.target.value;st.page=1;var pos=e.target.selectionStart;render();var k=document.getElementById('npkw');k.focus();try{k.setSelectionRange(pos,pos)}catch(_){}} ,250)});
  root.addEventListener('change',function(e){
    var id=e.target.id;
    if(id=='npu')st.unit=e.target.value; else if(id=='npds')st.ds=e.target.value; else if(id=='npde')st.de=e.target.value; else if(id=='nps')st.sort=e.target.value; else if(id=='npz')st.size=+e.target.value; else return;
    st.page=1;render();var el=document.getElementById(id);el&&el.focus()});
  render();
})();
