/* Claude q112：A/B 主選單全部改 mega menu（項目取自現行 mol.gov.tw 網站導覽 2026-12-12；便民服務沿用改版後人生階段分組）
   滑過或鍵盤聚焦展開；點「新聞公告」直接進新聞公告頁 */
(function(){
  var BASE = window.IA_BASE || '';
  var body = document.body, isB = body.classList.contains('edition-b'), isC = body.classList.contains('edition-c');
  var HOME = BASE + (isB ? (/purple/.test(body.dataset.faq||'') ? 'b_purple.html' : 'b.html') : (isC ? 'c.html' : 'a.html'));
  var NEWS = BASE + (isB ? 'news_b.html' : 'news_a.html');
  var FAQ = BASE + (isB ? (body.dataset.faq || 'faq_b.html') : 'faq_a.html');
  var EXT = ' <span class="ext" aria-hidden="true">↗</span><span class="sr">（另開新視窗）</span>';
  function ic(p){return '<i aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg></i>'}
  var I = {
    person:'<circle cx="12" cy="8" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/>',
    org:'<rect x="9" y="3" width="6" height="5" rx="1"/><rect x="3" y="16" width="6" height="5" rx="1"/><rect x="15" y="16" width="6" height="5" rx="1"/><path d="M12 8v4M6 16v-4h12v4"/>',
    clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3 2"/>',
    pin:'<path d="M12 21s-6-5.6-6-11a6 6 0 0 1 12 0c0 5.4-6 11-6 11z"/><circle cx="12" cy="10" r="2.3"/>',
    phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z"/>',
    news:'<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
    shield:'<path d="M12 3l7 3v5c0 4.4-3 8-7 9.5C8 19 5 15.4 5 11V6z"/><path d="M9 12l2 2 4-4"/>',
    mega:'<path d="M4 10v4h3l6 4V6L7 10z"/><path d="M16 9a4 4 0 0 1 0 6"/>',
    brief:'<path d="M4 8h16v11H4z"/><path d="M9 8V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/><path d="M4 13h16"/>',
    archive:'<rect x="3" y="4" width="18" height="4" rx="1"/><path d="M5 8v11h14V8M10 12h4"/>',
    globe:'<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.6 2.5 14.4 0 17M12 3.5c-2.5 2.6-2.5 14.4 0 17"/>',
    heart:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
    list:'<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/>',
    doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
    link:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'
  };
  function a(t,h,x){return '<a href="'+(h||'#')+'"'+(x?' target="_blank" rel="noopener"':'')+'>'+t+(x?EXT:'')+'</a>'}
  /* 卡片型：[圖示, 標題, 連結, 外連, 子項] */
  function cards(list){return '<ul class="mg-cards">'+list.map(function(c){
    return '<li><a class="mg-card" href="'+(c[2]||'#')+'"'+(c[3]?' target="_blank" rel="noopener"':'')+'>'+ic(I[c[0]])+'<span>'+c[1]+(c[3]?EXT:'')+'</span></a>'+
      (c[4]?'<ul class="mg-sub">'+c[4].map(function(s){return '<li>'+a(s[0],s[1])+'</li>'}).join('')+'</ul>':'')+'</li>'}).join('')+'</ul>'}
  /* 分組欄：[標題, 連結, [子項...], 總數] */
  function groups(list,n){return '<div class="mg-groups" style="--mgc:'+n+'">'+list.map(function(g){
    var more = g[3] && g[3] > g[2].length;
    return '<div class="mg-g"><h3>'+a(g[0],g[1])+'</h3>'+(g[2].length?'<ul>'+g[2].map(function(s){return '<li>'+(typeof s==='string'?a(s):a(s[0],s[1]))+'</li>'}).join('')+'</ul>':'')+
      (more?'<a class="mg-more" href="'+(g[1]||'#')+'">更多 '+g[3]+' 項<span aria-hidden="true"> ›</span></a>':'')+'</div>'}).join('')+'</div>'}
  function intro(t,d,h,lbl){return '<div class="mg-intro"><b>'+t+'</b>'+(d?'<p>'+d+'</p>':'')+(h?'<a class="mg-go" href="'+h+'">'+(lbl||'前往'+t)+'<span aria-hidden="true"> ›</span></a>':'')+'</div>'}

  var CATS=['勞動條件','勞資關係','福祉退休','勞動保險','勞動力運用與發展','勞動檢查與安全衛生','勞動基金','勞動統計'];
  var P = {
    '本部簡介': intro('本部簡介','') + cards([
      ['person','正副首長介紹'],['org','職掌及組織','',0,[['本部各司處職掌介紹'],['組織圖']]],['clock','勞動大事紀'],['pin','勞動部辦公位置地圖點位','',1],['phone','聯絡資訊']]),
    '新聞公告': intro('新聞公告','',NEWS,'前往新聞公告') + '<div class="mg-news">' + cards([
      ['news','新聞稿',NEWS],['shield','即時新聞澄清',NEWS+'?type=clar'],['mega','公布欄',NEWS+'?type=board'],['brief','就業資訊'],['archive','歷史新聞']]) +
      '<div class="mg-row"><div class="mg-cats"><b>依類別看新聞稿</b>'+CATS.map(function(c){return '<a href="'+NEWS+'?cat='+encodeURIComponent(c)+'">'+c+'</a>'}).join('')+'</div>'+
      '<div class="mg-latest"><b>最新新聞稿</b><ul></ul></div></div></div>',
    '業務專區': intro('業務專區','',HOME+'#biz','前往業務專區') + groups([
      ['勞動政策、國際事務','',['施政計畫與績效','國際勞動事務']],
      ['勞動關係','',['工會組織','團體協約','勞資爭議'],12],
      ['勞動條件、就業平等','',['工資','工時(休息、休假、請假)','性別平等工作法相關權益'],12],
      ['勞動保險','',['勞工保險普通事故保險','就業保險','勞工職業災害保險'],5],
      ['勞動福祉、退休','',['勞退新制','勞退舊制','資遣費'],10],
      ['職業安全衛生及勞動檢查','',[]],
      ['就業服務、職業訓練、外國人才事務','',['重要業務','因應國際情勢辦理企業交流座談會']],
      ['其他重要專區','',['外送員勞動權益保障專區','罹癌勞工職場友善資訊專區','強迫勞動防制專區'],5]],4),
    '政府資訊公開': intro('政府資訊公開','') + '<ul class="mg-flat">'+['預算、決算書及會計月報','研究報告與出版品','捐補助專區','性別平等專區','廉政專區','人權專區','書面之公共工程及採購契約','人民申請提供政府資訊案件統計','公共設施維護管理資訊','本部及所屬機關行動服務發展現況','開放資料','辦理政策宣導相關廣告執行情形','主管勞動業務財團法人','內部控制聲明書','法規命令草案年度立法計畫專區','本部辦理所屬機關員額評鑑專區','遊說法專區','個人資料管理','國家賠償','勞動部檔案資訊應用申請區','因公派員出國計畫考察費用執行情形','安全防護專區','勞動部人民申請案件處理時限表','勞動部因應國際情勢我國出口供應鏈支持方案'].map(function(t){return '<li>'+a(t)+'</li>'}).join('')+'</ul>',
    '勞動統計專網': intro('勞動統計專網','',HOME+'#stat','看首頁勞動統計') + groups([
      ['統計查詢','',['主題別(含易查員)','跨主題','職類別薪資'],7],
      ['統計專刊','',['勞動統計月報','勞動統計年報','國際勞動統計'],4],
      ['統計調查','',['職位空缺概況調查','勞工生活及就業狀況調查','人力需求調查'],12],
      ['薪資統計','',['職類別','大專生','初任人員'],9],
      ['族群統計','',['中高齡及高齡(45歲以上)','青年(15-29歲)','身心障礙者'],6],
      ['性別統計專區','',['性別統計查詢','性別統計專刊','性別統計指標'],6],
      ['最新消息','',['各項最新消息']],
      ['統計名詞與分類','',['勞動統計名詞','職業標準分類'],3],
      ['網路填報','',['職類別薪資調查','公務統計報表']],
      ['關於勞動統計','',['業務簡介','預告統計資料發布'],4]],5),
    '相關連結': intro('相關連結','') + cards([
      ['globe','國外勞工業務網站'],['heart','消費者保護'],['list','勞工體格及健康檢查認可醫療機構名單'],['doc','公文附件下載'],['link','外部連結']])
  };
  /* 便民服務：改版後依人生階段分組（直接露出任務頁） */
  var svc = [
    ['brief','找工作・轉職',[['我失業了怎麼辦',BASE+'unemploy.html'],['青年就業協助'],['我想參加職業訓練'],['有工作了，勞就災保怎麼辦']]],
    ['shield','安心工作',[['上班到休假的權益'],['部分工時／工讀生'],['生病或受傷的保障']]],
    ['heart','成家育兒',[['從懷孕到養育子女'],['育嬰留職停薪'],['托育與哺集乳']]],
    ['phone','遇到問題',[['被資遣（解僱）'],['發生職災'],['職場霸凌'],['職場性騷擾'],['勞資爭議'],['行政救濟與申訴']]],
    ['clock','退休規劃',[['我要退休了'],['勞退新制、舊制'],['退休後再就業']]],
    ['org','雇主專區',[['就業安定費'],['外籍家庭看護／幫傭'],['外國專業人士'],['移工聘僱後管理']]]];
  P['便民服務'] = '<div class="mg-full"><div class="cols">' + svc.map(function(c){return '<div><h3>'+ic(I[c[0]])+c[1]+'</h3><ul>'+c[2].map(function(t){return '<li>'+a(t[0],t[1])+'</li>'}).join('')+'</ul></div>'}).join('') +
    '</div><div class="tools"><b>常用工具</b><a href="#">線上申辦</a><a href="#">試算服務</a><a href="#">查詢服務</a><a href="'+FAQ+'">常見問答</a><a href="#">1955 諮詢專線</a></div></div>';
  var HREF = {'新聞公告':NEWS};

  var hd = document.querySelector('header.site'); if(!hd) return;
  var items = [].slice.call(document.querySelectorAll('header.site nav.main > ul > li'));
  var panels = [], timer;
  function closeAll(except){panels.forEach(function(p){if(p!==except){p.m.classList.remove('on');p.a.setAttribute('aria-expanded','false')}});body.classList.toggle('mega-on',!!except)}
  items.forEach(function(li,i){
    var lnk = li.querySelector('a'); if(!lnk) return; var name = lnk.textContent.trim(); if(!P[name]) return;
    if(HREF[name]) lnk.setAttribute('href',HREF[name]);
    if(HREF[name] && /news_[ab]\.html/.test(location.pathname)) lnk.setAttribute('aria-current','page');
    var m = document.createElement('div'); m.className='mega'+(name==='便民服務'?' mega-svc':''); m.id='mega-'+i;
    m.innerHTML = '<div class="wrap">'+P[name]+'</div>';
    li.appendChild(m);
    lnk.setAttribute('aria-expanded','false'); lnk.setAttribute('aria-controls',m.id);
    var p={m:m,a:lnk}; panels.push(p);
    function open(){clearTimeout(timer);closeAll(p);m.classList.add('on');lnk.setAttribute('aria-expanded','true');fillLatest(m)}
    function close(){clearTimeout(timer);timer=setTimeout(function(){closeAll(null)},200)}
    li.addEventListener('mouseenter',open); li.addEventListener('mouseleave',close);
    li.addEventListener('focusin',open);
    li.addEventListener('focusout',function(e){if(!li.contains(e.relatedTarget)) close()});
    lnk.addEventListener('click',function(e){ if(!HREF[name]){ e.preventDefault(); m.classList.contains('on')?closeAll(null):open(); } });
  });
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){var o=panels.filter(function(p){return p.m.classList.contains('on')})[0];closeAll(null);o&&o.a.focus()}});
  document.addEventListener('click',function(e){if(!hd.contains(e.target)) closeAll(null)});

  function fillLatest(m){
    var ul=m.querySelector('.mg-latest ul'); if(!ul||ul.dataset.ok) return;
    function go(){ if(!window.NEWS) return; ul.dataset.ok=1;
      ul.innerHTML = window.NEWS.filter(function(x){return x.t==='news'}).sort(function(p,q){return p.d<q.d?1:-1}).slice(0,3).map(function(x){
        return '<li><a href="'+NEWS+'"><time>'+x.d.replace(/-/g,'/')+'</time><span>'+x.ti+'</span></a></li>'}).join(''); }
    if(window.NEWS) go(); else if(!document.getElementById('mg-nd')){var s=document.createElement('script');s.id='mg-nd';s.src=BASE+'newsdata.js';s.onload=go;document.head.appendChild(s)}
  }
})();
