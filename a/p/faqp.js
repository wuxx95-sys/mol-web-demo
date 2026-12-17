/* Claude q22：常見問答內頁（主分類、次分類、業務單位以按鈕呈現；取代現行下拉查詢） */
(function () {
  var D = window.FAQ, root = document.getElementById('faqp');
  if (!D || !root) return;
  var B = document.body.classList.contains('edition-b');
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var IC = {
    all: '<path d="M4 6h16M4 12h16M4 18h10"/>',
    c1: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    c2: '<path d="M7 11l3-3 4 4 3-3"/><path d="M3 14l4-3M21 14l-4-3"/><path d="M8 14l2 2M11 15l2 2M14 15l1 1"/>',
    c3: '<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
    c4: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>'
  };
  var svg = function (k) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + IC[k] + '</svg>'; };
  var subCat = {}, total = 0;
  D.cats.forEach(function (c) { c.n = 0; c.subs.forEach(function (s) { subCat[s[0]] = c; c.n += s[1]; }); total += c.n; });
  var UNITS = ['勞動部','勞動福祉退休司','勞動條件及就業平等司','勞動關係司','綜合規劃司','勞動保險司','勞動法務司','秘書處','人事處','政風處','會計處','統計處','資訊處','勞工保險局','勞動力發展署','勞動及職業安全衛生研究所','勞動基金運用局','職業安全衛生署','桃竹苗分署','高屏澎東分署','中彰投分署','北基宜花金馬分署','雲嘉南分署','技能檢定中心','新聞聯絡室','本部','部長室'];
  var st = { c: 'all', s: '', q: '', sort: 'pub', u: '' };

  var catBtns = '<button type="button" class="fpc" data-c="all" aria-pressed="true"><span class="fpi">' + svg('all') + '</span><span class="fpt"><b>全部主題</b><em>共 ' + total + ' 則</em></span></button>' +
    D.cats.map(function (c, i) {
      return '<button type="button" class="fpc k' + (i + 1) + '" data-c="' + c.id + '" aria-pressed="false"><span class="fpi">' + svg(c.id) + '</span><span class="fpt"><b>' + esc(c.t) + '</b><em><span class="fpu1">' + esc(c.u) + '<i aria-hidden="true">｜</i></span><span class="fpn">' + c.n + ' 則</span></em></span></button>';
    }).join('');

  root.innerHTML =
    '<div class="fpgrid">' +
      '<aside class="fpside" aria-label="常見問答分類">' +
        '<h2 class="fph2">依主題</h2><div class="fpcats" role="group" aria-label="主分類">' + catBtns + '</div>' +
        '<div class="fpsubw" hidden><h2 class="fph2">次分類<span class="fpunit"></span></h2><div class="fpsubs" role="group" aria-label="次分類"></div></div>' +
      '</aside>' +
      '<div class="fpmain">' +
        '<div class="fptop"><div class="fpsearch"><label for="fpq" class="sr">搜尋常見問答</label><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg><input id="fpq" type="search" placeholder="輸入關鍵字，例如：特休、資遣費、產假"></div>' +
        '<div class="fpunitsel"><label for="fpu">業務單位</label><select id="fpu"><option value="">全部單位</option>' + UNITS.map(function (u) { return '<option>' + esc(u) + '</option>'; }).join('') + '</select></div></div>' +
        '<div class="fpbar"><p class="fpcount" aria-live="polite"></p><div class="fpsort" role="group" aria-label="排序"><button type="button" data-sort="pub" aria-pressed="true">最新發布</button><button type="button" data-sort="upd" aria-pressed="false">最近更新</button></div></div>' +
        '<div class="fplist"></div>' +
        '<p class="note fpnote">示意</p>' +
      '</div>' +
    '</div>' +
    '';

  var list = root.querySelector('.fplist'), cnt = root.querySelector('.fpcount'), subw = root.querySelector('.fpsubw'), subs = root.querySelector('.fpsubs');

  function renderSubs() {
    var c = D.cats.filter(function (x) { return x.id === st.c; })[0];
    subw.hidden = !c;
    var side = root.querySelector('.fpside'), act = root.querySelector('.fpc[aria-pressed=true]');
    if (!B && c && window.matchMedia('(min-width:1101px)').matches) act.after(subw); else side.appendChild(subw);
    if (!c) return;
    var ki = D.cats.indexOf(c) + 1;
    root.querySelector('.fpunit').textContent = '　業務單位：' + c.u;
    subs.className = 'fpsubs k' + ki;
    subs.innerHTML = '<button type="button" data-s="" aria-pressed="' + (st.s === '') + '">全部<span>' + c.n + '</span></button>' + c.subs.map(function (s) {
      return '<button type="button" data-s="' + esc(s[0]) + '" aria-pressed="' + (st.s === s[0]) + '">' + esc(s[0]) + '<span>' + s[1] + '</span></button>';
    }).join('');
  }
  function renderList() {
    var q = st.q.trim();
    var rows = D.items.filter(function (it) {
      var c = subCat[it[1]];
      if (st.c !== 'all' && c.id !== st.c) return false;
      if (st.s && it[1] !== st.s) return false;
      if (st.u && st.u !== '勞動部' && st.u !== '本部' && c.u !== st.u) return false;
      if (q && (it[0] + it[4] + it[1]).indexOf(q) < 0) return false;
      return true;
    }).sort(function (a, b) { var i = st.sort === 'pub' ? 2 : 3; return a[i] < b[i] ? 1 : -1; });
    var lab = st.s || (st.c === 'all' ? '全部主題' : D.cats.filter(function (x) { return x.id === st.c; })[0].t);
    var cur = D.cats.filter(function (x) { return x.id === st.c; })[0], tot = st.s ? cur.subs.filter(function (x) { return x[0] === st.s; })[0][1] : (cur ? cur.n : total);
    cnt.innerHTML = '<b>' + esc(lab) + '</b>' + (st.u ? '　' + esc(st.u) : '') + (q || st.u ? (q ? '　關鍵字「' + esc(q) + '」' : '') + '，找到 ' + rows.length + ' 則' : '　共 ' + tot + ' 則');
    list.innerHTML = rows.length ? rows.map(function (it) {
      var c = subCat[it[1]], ki = D.cats.indexOf(c) + 1;
      return '<details class="fpi1 k' + ki + '"><summary><span class="fpq" aria-hidden="true">Q</span><span class="fpqw"><span class="fpqt">' + esc(it[0]) + '</span>' +
        '<span class="fpmeta"><span class="fptag">' + esc(it[1]) + '</span><span class="fpu">' + esc(c.u) + '</span><span>發布 <time datetime="' + it[2] + '">' + it[2] + '</time></span><span>更新 <time datetime="' + it[3] + '">' + it[3] + '</time></span></span></span></summary>' +
        '<div class="fpans"><p>' + esc(it[4]) + '</p><a class="fpfull" href="#">看完整解答<span aria-hidden="true">→</span></a></div></details>';
    }).join('') : '<div class="fpempty"><b>找不到符合的問答</b><span>換個關鍵字，或撥打勞工諮詢申訴專線 1955。</span></div>';
  }
  root.addEventListener('click', function (e) {
    var b = e.target.closest('.fpc');
    if (b) { b.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' }); st.c = b.dataset.c; st.s = ''; root.querySelectorAll('.fpc').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); renderSubs(); renderList(); return; }
    b = e.target.closest('.fpsubs button');
    if (b) { st.s = b.dataset.s; subs.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); renderList(); return; }
    b = e.target.closest('.fpsort button');
    if (b) { st.sort = b.dataset.sort; root.querySelectorAll('.fpsort button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); renderList(); }
  });
  root.querySelector('#fpu').addEventListener('change', function (e) { st.u = e.target.value; renderList(); });
  root.querySelector('#fpq').addEventListener('input', function (e) { st.q = e.target.value; renderList(); });
  renderSubs(); renderList();
})();
