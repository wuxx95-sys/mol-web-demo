/* Claude q18：主題網站／外部連結頁籤；B 版常見問答改「分類膠囊＋對話式答案預覽」 */
(function () {
  // 主題網站／外部連結頁籤（A、B 共用）
  document.querySelectorAll('.sttabs,.lst').forEach(function (tl) {
    var tabs = tl.querySelectorAll('[role=tab]');
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { sel(i); });
      t.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          var n = (i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length;
          sel(n); tabs[n].focus(); e.preventDefault();
        }
      });
    });
    function sel(i) {
      tabs.forEach(function (t, k) {
        t.setAttribute('aria-selected', k === i ? 'true' : 'false');
        t.tabIndex = k === i ? 0 : -1;
        var p = document.getElementById(t.getAttribute('aria-controls'));
        if (p) p.hidden = k !== i;
      });
    }
    sel(0);
  });

  // 主題網站／外部連結：細輪播帶（每 3 秒移一格，滑過或聚焦暫停，可左右、可暫停）
  (function () {
    var st = document.getElementById('sites18'); if (!st) return;
    var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    var paused = calm, hold = false, pb = st.querySelector('.lpause');
    function track() { var p = st.querySelector('.stp:not([hidden]) .lktrack'); return p; }
    function step(d) {
      var t = track(); if (!t) return;
      var c = t.querySelector('.lk'); var w = c ? c.getBoundingClientRect().width + 12 : 240;
      var max = t.scrollWidth - t.clientWidth;
      if (d > 0 && t.scrollLeft >= max - 4) t.scrollTo({ left: 0, behavior: 'smooth' });
      else if (d < 0 && t.scrollLeft <= 4) t.scrollTo({ left: max, behavior: 'smooth' });
      else t.scrollBy({ left: d * w, behavior: 'smooth' });
    }
    st.querySelector('.lnext').addEventListener('click', function () { step(1); });
    st.querySelector('.lprev').addEventListener('click', function () { step(-1); });
    function setP(v) { paused = v; pb.setAttribute('aria-label', v ? '繼續輪播' : '暫停輪播'); pb.innerHTML = v ? '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>' : '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="7" y="5" width="3.5" height="14" rx="1"/><rect x="13.5" y="5" width="3.5" height="14" rx="1"/></svg>'; }
    pb.addEventListener('click', function () { setP(!paused); });
    setP(paused);
    st.addEventListener('mouseenter', function () { hold = true; }); st.addEventListener('mouseleave', function () { hold = false; });
    st.addEventListener('focusin', function () { hold = true; }); st.addEventListener('focusout', function () { hold = false; });
    setInterval(function () { if (!paused && !hold && !document.hidden) step(1); }, 3000);
  })();

  // 社群連結：浮動（A 右側直立圖示列、B 左下「追蹤我們」泡泡選單）
  (function () {
    var IC = {
      fb: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H8v3h2.5V21z"/></svg>',
      ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".8" fill="currentColor"/></svg>',
      th: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M16.5 11.2c-.4-2.6-2.1-3.8-4.4-3.8-2.6 0-4.2 1.9-4.2 4.7 0 3 1.8 5 4.6 5 2.2 0 3.7-1.2 3.7-3 0-1.6-1.3-2.5-3.2-2.5-1.6 0-2.6.8-2.6 1.9 0 1 .9 1.7 2 1.7 2 0 3.3-1.9 3.3-4.6"/><path d="M19.5 12c0 4.8-3 8-7.4 8C7.3 20 4.5 16.6 4.5 12S7.3 4 12.1 4c3.2 0 5.5 1.6 6.6 4.3"/></svg>',
      yt: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="5.5" width="19" height="13" rx="4" fill="currentColor"/><path d="M10 9.2v5.6l4.8-2.8z" fill="#fff"/></svg>',
      ep: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M3 6.5c3-1.5 6-1.5 9 .5 3-2 6-2 9-.5V19c-3-1.5-6-1.5-9 .5-3-2-6-2-9-.5z"/><path d="M12 7v12.5"/></svg>'
    };
    var SNS = [['fb', 'Facebook', ['勞動部官方粉絲專頁', '勞工保險局', '賈伯斯(jobs)～台灣就業通TaiwanJobs', '賈好嘉(JobGoodjob)～勞動力發展署雲嘉南分署', '賈中哥(JobGogo)～勞動力發展署中彰投分署', '賈北伯(Job Bebe)～勞動力發展署北基宜花金馬分署', '賈蔺妮(JobNanny)～勞動力發展署高屏澎東分署', '賈桃樂(JobTaole)～勞動力發展署桃竹苗分署']],
      ['ig', 'Instagram', ['勞動部', '勞動力發展署', '勞動力發展署北基宜花金馬分署', '勞動力發展署桃竹苗分署', '勞動力發展署中彰投分署', '勞動力發展署雲嘉南分署', '勞動力發展署高屏澎東分署', '勞動部勞動力發展署技能檢定中心']], ['th', 'Threads', ['勞動部']], ['yt', 'YouTube', ['勞動部影音專區', '勞工保險局Youtube', '勞動力發展署影音專區', '職業安全衛生署Youtube', '勞動基金運用局Youtube', '勞動及職業安全衛生研究所Youtube']], ['ep', '電子報', ['勞動及職業安全衛生研究所', '職業安全衛生署', '勞動力發展署', '勞動基金運用局', '勞工保險局']]];
    var B = document.body.classList.contains('edition-b');
    var w = document.createElement('div'); w.className = 'sns18f ' + (B ? 'snsB' : 'snsA');
    w.setAttribute('role', 'region'); w.setAttribute('aria-label', '社群連結');
    var list = SNS.map(function (x, i) {
      return '<div class="si"><button type="button" class="sb sn-' + x[0] + '" aria-expanded="false" aria-controls="snp' + i + '" title="' + x[1] + '">' + IC[x[0]] + '<span class="' + (B ? 'sl' : 'sr') + '">' + x[1] + '</span>' + (B ? '<em class="sc51" aria-hidden="true">›</em>' : '') + '</button>' +
        '<div class="sp" id="snp' + i + '" hidden><b>' + x[1] + '</b><ul>' + x[2].map(function (t) { return '<li><a href="#">' + t + '<span aria-hidden="true">↗</span></a></li>'; }).join('') + '</ul></div></div>';
    }).join('');
    w.innerHTML = B ? '<button type="button" class="sfab" aria-expanded="false" aria-controls="sfm"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="7" cy="12" r="2.6"/><circle cx="17" cy="6" r="2.6"/><circle cx="17" cy="18" r="2.6"/><path d="M9.3 10.8l5.4-3.2M9.3 13.2l5.4 3.2"/></svg><span>追蹤我們</span></button><div class="sfm" id="sfm" hidden>' + list + '</div>'
      : '<span class="sh" aria-hidden="true">FOLLOW</span>' + list;
    document.body.appendChild(w);
    function closeAll(except) { w.querySelectorAll('.sb').forEach(function (b) { if (b !== except) { b.setAttribute('aria-expanded', 'false'); document.getElementById(b.getAttribute('aria-controls')).hidden = true; } }); }
    w.addEventListener('click', function (e) {
      var f = e.target.closest('.sfab');
      if (f) { var m = w.querySelector('.sfm'), o = f.getAttribute('aria-expanded') === 'true'; f.setAttribute('aria-expanded', !o); m.hidden = o; if (o) closeAll(); return; }
      var b = e.target.closest('.sb'); if (!b) return;
      var open = b.getAttribute('aria-expanded') === 'true'; closeAll(b);
      b.setAttribute('aria-expanded', !open); document.getElementById(b.getAttribute('aria-controls')).hidden = open;
    });
    if (B && matchMedia('(hover: hover)').matches) w.querySelectorAll('.si').forEach(function (si) {
      var b = si.querySelector('.sb');
      si.addEventListener('mouseenter', function () { closeAll(b); b.setAttribute('aria-expanded', 'true'); si.querySelector('.sp').hidden = false; });
    });
    if (!B) w.querySelectorAll('.si').forEach(function (si) {
      var b = si.querySelector('.sb');
      si.addEventListener('mouseenter', function () { closeAll(b); b.setAttribute('aria-expanded', 'true'); si.querySelector('.sp').hidden = false; });
      si.addEventListener('mouseleave', function () { b.setAttribute('aria-expanded', 'false'); si.querySelector('.sp').hidden = true; });
    });
    document.addEventListener('click', function (e) { if (!w.contains(e.target)) { closeAll(); var f = w.querySelector('.sfab'); if (f) { f.setAttribute('aria-expanded', 'false'); w.querySelector('.sfm').hidden = true; } } });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeAll(); var f = w.querySelector('.sfab'); if (f && f.getAttribute('aria-expanded') === 'true') { f.click(); f.focus(); } } });
  })();

  // B 版常見問答
  if (!document.body.classList.contains('edition-b')) return;
  var sec = document.getElementById('faq'); if (!sec) return;
  var box = sec.querySelector('.fq'); if (!box) return;
  var items = [].map.call(sec.querySelectorAll('#faqlist details'), function (d) {
    return { c: d.dataset.c, q: d.querySelector('summary').textContent.trim(), a: d.querySelector('p').textContent.trim() };
  });
  var cats = [].map.call(sec.querySelectorAll('.faqcats button'), function (b) {
    return { c: b.dataset.c, t: b.textContent.trim() };
  });
  var TAGS = [['勞動基準法', '適用範圍'], ['勞動基準法第24條', '延長工時'], ['勞動基準法第22條', '工資給付'], ['勞動基準法第38條', '特別休假'], ['勞動基準法第36～38條', '例假與休假'], ['勞動基準法第70條', '工作規則']];
  items.forEach(function (it, i) { it.tags = TAGS[i] || []; it.i = i; });
  var ICON = {
    '全部': '<path d="M4 6h16M4 12h16M4 18h10"/>',
    '勞動基準法適用': '<path d="M6 3h9l3 3v15H6z"/><path d="M9 10h6M9 14h6M9 18h4"/>',
    '工資': '<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/>',
    '工時': '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    '工作規則': '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/>'
  };
  var esc = function (s) { return s.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var cnt = function (c) { return c === '全部' ? items.length : items.filter(function (x) { return x.c === c; }).length; };

  var KC = {}; cats.forEach(function (k, i) { if (i) KC[k.c] = 'k' + ((i - 1) % 5 + 1); });
  var CT = {}; cats.forEach(function (k) { CT[k.c] = k.t; });
  var html = '<div class="fq18">' +
    '<div class="fqwin">' +
      '<div class="fqbar"><span class="av" aria-hidden="true">勞</span><div><b>勞動部常見問答</b><span>點選下方問題，看看勞動部怎麼回答</span></div></div>' +
      '<div class="fqlog" aria-live="polite"></div>' +
      '<div class="fqsug"><span class="fqsl">勞動部，我想問…</span><div class="fqchips">' + items.map(function (x) {
        return '<button type="button" class="' + (KC[x.c] || 'k1') + '" data-i="' + x.i + '" aria-pressed="false"><em>' + esc(CT[x.c] || x.c) + '</em>' + esc(x.q) + '</button>';
      }).join('') + '</div></div>' +
    '</div>' +
    '<div class="fqhelp"><div class="fqh-t"><b>找不到答案？</b><span>歡迎來電或寫信，我們協助您。</span></div>' +
      '<div class="fqh-a"><a class="fqh-tel" href="#"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg><span>勞工諮詢申訴專線<b>1955</b></span></a>' +
      '<a class="fqh-mail" href="#"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>民意信箱</a>' +
      '<a class="fqh-more" href="' + (document.body.dataset.faq || 'faq_b.html') + '">更多常見問答<span aria-hidden="true">→</span></a></div></div>' +
  '</div>';
  box.outerHTML = html;
  var hdMore = sec.querySelector('.sechd > .btn'); if (hdMore) hdMore.remove();
  var root = sec.querySelector('.fq18'), log = root.querySelector('.fqlog'), chips = root.querySelector('.fqchips');
  var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var busy = false;
  function add(h, cls) { var d = document.createElement('div'); d.className = cls; d.innerHTML = h; log.appendChild(d); log.scrollTop = log.scrollHeight; return d; }
  function ans(x) {
    return '<span class="av" aria-hidden="true">勞</span><div class="bb"><p>' + esc(x.a) + '</p>' +
      '<div class="tags">' + x.tags.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</div>' +
      '<a class="full" href="#">看完整解答<span aria-hidden="true">→</span></a></div>';
  }
  function ask(i, instant) {
    if (busy) return; var x = items[i]; if (!x) return;
    var b = chips.querySelector('[data-i="' + i + '"]'); if (b) b.setAttribute('aria-pressed', 'true');
    add('<p>' + esc(x.q) + '</p>', 'bq ' + (KC[x.c] || 'k1'));
    if (instant || calm) { add(ans(x), 'ba'); return; }
    busy = true;
    var t = add('<span class="av" aria-hidden="true">勞</span><div class="bb typing" aria-label="回覆中"><i></i><i></i><i></i></div>', 'ba');
    setTimeout(function () { t.innerHTML = ans(x); log.scrollTop = log.scrollHeight; busy = false; }, 900);
  }
  chips.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) ask(+b.dataset.i); });
  ask(0, true);
})();

/* Claude q22：新聞稿「依類別看」小選單（點開才出現九類，選了前往新聞稿列表） */
(function () {
  var t1 = document.getElementById('t1'); if (!t1) return;
  var tl = t1.closest('[role=tablist]'); if (!tl) return;
  var CATS = ['全部', '勞動條件', '勞資關係', '福祉退休', '勞動保險', '勞動力運用與發展', '勞動檢查與安全衛生', '勞動基金', '勞動統計'];
  var w = document.createElement('div'); w.className = 'ncat18';
  w.innerHTML = '<button type="button" class="ncb" aria-expanded="false" aria-controls="ncm">依類別看<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>' +
    '<div class="ncm" id="ncm" hidden><span class="ncl">新聞稿類別</span>' + CATS.map(function (c) { return '<a href="' + (document.body.classList.contains('edition-b') ? 'news_b.html' : 'news_a.html') + (c === '全部' ? '' : '?cat=' + encodeURIComponent(c)) + '">' + c + '</a>'; }).join('') + '</div>';
  tl.after(w);
  var b = w.querySelector('.ncb'), m = w.querySelector('.ncm');
  function set(o) { b.setAttribute('aria-expanded', o); m.hidden = !o; }
  b.addEventListener('click', function () { set(m.hidden); });
  document.addEventListener('click', function (e) { if (!w.contains(e.target)) set(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !m.hidden) { set(false); b.focus(); } });
  function sync() { w.hidden = t1.getAttribute('aria-selected') !== 'true'; if (w.hidden) set(false); }
  tl.addEventListener('click', function () { setTimeout(sync, 0); }); tl.addEventListener('keyup', sync); sync();
})();
