/* Claude q56：B 常見問答對話框，題目變多時怎麼找（body data-fq56="1|2|3"），資料取自 faqdata.js（現行常見問答） */
(function () {
  var mode = document.body.dataset.fq56; if (!mode || !window.FAQ) return;
  var root = document.querySelector('#faq .fq18'); if (!root) return;
  var win = root.querySelector('.fqwin'), log = win.querySelector('.fqlog'), sug = win.querySelector('.fqsug');
  var SHORT = ['勞動條件、就業平等', '勞動關係', '勞動保險', '勞動福祉、退休'];
  var ICON = ['<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18M7 15h4"/>', '<circle cx="8" cy="9" r="3"/><circle cx="16" cy="9" r="3"/><path d="M3 19c.6-3 2.6-5 5-5s4.4 2 5 5M11 19c.6-3 2.6-5 5-5s4.4 2 5 5"/>', '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>', '<path d="M4 20V10l8-6 8 6v10z"/><path d="M10 20v-6h4v6"/>'];
  var subCat = {}, total = [];
  FAQ.cats.forEach(function (c, k) { total[k] = 0; c.subs.forEach(function (s) { subCat[s[0]] = k; total[k] += s[1]; }); });
  var all = total.reduce(function (a, b) { return a + b; }, 0);
  var items = FAQ.items.map(function (r, i) { return { i: i, q: r[0], s: r[1], k: subCat[r[1]] || 0, a: r[4] }; });
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var more = document.body.dataset.faq || 'faq_b.html';
  var svg = function (k) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">' + ICON[k] + '</svg>'; };
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  log.innerHTML = '';
  function add(h, cls) { var d = document.createElement('div'); d.className = cls; d.innerHTML = h; log.appendChild(d); log.scrollTop = log.scrollHeight; return d; }
  function me(t, k) { add('<p>' + esc(t) + '</p>', 'bq k' + (k + 1)); }
  function bot(h, instant) {
    if (instant || calm) { add('<span class="av" aria-hidden="true">勞</span><div class="bb">' + h + '</div>', 'ba'); return; }
    var t = add('<span class="av" aria-hidden="true">勞</span><div class="bb typing" aria-label="回覆中"><i></i><i></i><i></i></div>', 'ba');
    setTimeout(function () { t.innerHTML = '<span class="av" aria-hidden="true">勞</span><div class="bb">' + h + '</div>'; log.scrollTop = log.scrollHeight; }, 700);
  }
  function answer(x) { return '<p>' + esc(x.a) + '</p><div class="tags"><span>' + esc(SHORT[x.k]) + '</span><span>' + esc(x.s) + '</span></div><a class="full" href="#">看完整解答<span aria-hidden="true">→</span></a>'; }
  function qbtn(x) { return '<button type="button" class="q56 k' + (x.k + 1) + '" data-i="' + x.i + '"><em>' + esc(x.s) + '</em>' + esc(x.q) + '</button>'; }
  function ask(i) { var x = items[i]; me(x.q, x.k); bot(answer(x)); }
  function find(w) { w = w.trim(); return w ? items.filter(function (x) { return (x.q + x.s + x.a).indexOf(w) > -1; }) : []; }
  function catList(k) { return items.filter(function (x) { return x.k === k; }); }
  function input(ph) {
    return '<form class="fin56" role="search"><label class="sr" for="fq56i">輸入關鍵字找問題</label><input id="fq56i" type="search" placeholder="' + ph + '" autocomplete="off"><button type="submit" aria-label="送出"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 12l16-8-6 16-2-6z"/></svg></button></form>';
  }
  function botFind(w) {
    var r = find(w);
    me(w, 1);
    if (!r.length) { bot('<p>目前找不到「' + esc(w) + '」相關的問題，可以換個說法，或撥打勞工諮詢申訴專線 <b>1955</b>。</p>'); return; }
    bot('<p>和「' + esc(w) + '」有關的問題有 ' + r.length + ' 則：</p><div class="qr56">' + r.slice(0, 5).map(qbtn).join('') + '</div>' + (r.length > 5 ? '<a class="full" href="' + more + '">看全部 ' + r.length + ' 則<span aria-hidden="true">→</span></a>' : ''));
  }
  win.addEventListener('click', function (e) { var b = e.target.closest('.q56'); if (b) { e.preventDefault(); ask(+b.dataset.i); } });

  if (mode === '1') {
    /* 方案 1：右欄＝關鍵字＋主題膠囊＋題目清單，清單下方標出這個主題共幾則 */
    sug.innerHTML = input('輸入關鍵字，例如：特休、加班費') +
      '<div class="cat56" role="tablist" aria-label="常見問答主題"><button role="tab" aria-selected="true" data-k="-1">全部<small>' + all + '</small></button>' +
      SHORT.map(function (t, k) { return '<button role="tab" aria-selected="false" data-k="' + k + '" class="k' + (k + 1) + '"><b></b>' + t + '<small>' + total[k] + '</small></button>'; }).join('') + '</div>' +
      '<div class="lst56 fqchips"></div><a class="all56" href="' + more + '"></a>';
    var lst = sug.querySelector('.lst56'), al = sug.querySelector('.all56'), inp = sug.querySelector('input');
    var show = function (k, w) {
      var r = w ? find(w) : (k < 0 ? items : catList(k));
      lst.innerHTML = r.length ? r.map(qbtn).join('') : '<p class="none56">找不到相關問題，請換個關鍵字</p>';
      al.innerHTML = (w ? '共找到 ' + r.length + ' 則' : (k < 0 ? '全部 ' + all + ' 則常見問答' : SHORT[k] + '共 ' + total[k] + ' 則')) + '<span>看全部 →</span>';
      sug.querySelectorAll('.cat56 button').forEach(function (b) { b.setAttribute('aria-selected', !w && +b.dataset.k === k ? 'true' : 'false'); });
    };
    sug.querySelector('.cat56').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { inp.value = ''; show(+b.dataset.k); } });
    sug.querySelector('form').addEventListener('submit', function (e) { e.preventDefault(); if (inp.value.trim()) show(-1, inp.value); });
    inp.addEventListener('input', function () { if (inp.value.trim()) show(-1, inp.value); else show(-1); });
    show(-1); me(items[0].q, items[0].k); bot(answer(items[0]), true);
    /* Claude q97：主題膠囊收成一列可左右捲動，讓下方題目清單有更多空間 */
    var c56 = sug.querySelector('.cat56'), cw = document.createElement('div'); cw.className = 'cw56';
    c56.parentNode.insertBefore(cw, c56); cw.appendChild(c56);
    cw.insertAdjacentHTML('beforeend', '<button type="button" class="cn56 p" aria-label="前一組主題" tabindex="-1">‹</button><button type="button" class="cn56 n" aria-label="更多主題" tabindex="-1">›</button>');
    var upd = function () { var m = c56.scrollWidth - c56.clientWidth; cw.classList.toggle('s0', c56.scrollLeft < 4); cw.classList.toggle('s1', c56.scrollLeft > m - 4); };
    var rm = matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth';
    c56.addEventListener('scroll', upd); addEventListener('resize', upd);
    cw.addEventListener('click', function (e) { var b = e.target.closest('.cn56'); if (b) c56.scrollBy({ left: (b.classList.contains('n') ? 1 : -1) * 180, behavior: rm }); });
    c56.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) b.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: rm }); });
    upd();
  }

  if (mode === '2') {
    /* 方案 2：對話引導，勞動部先問想問哪一類，選了再列出題目；底部可打關鍵字；右欄是四個主題 */
    sug.innerHTML = '<span class="fqsl">依主題找問題</span><div class="tp56">' + SHORT.map(function (t, k) {
      return '<button type="button" class="k' + (k + 1) + '" data-k="' + k + '"><span class="ti">' + svg(k) + '</span><span class="tt"><b>' + t + '</b><small>' + FAQ.cats[k].subs.slice(0, 3).map(function (s) { return s[0]; }).join('、') + '</small></span><em>' + total[k] + ' 則</em></button>';
    }).join('') + '</div>';
    log.insertAdjacentHTML('afterend', input('打關鍵字問問看，例如：資遣費'));
    var f = win.querySelector('.fin56'), i2 = f.querySelector('input');
    var pick = function (k) {
      me(SHORT[k], k);
      bot('<p>「' + SHORT[k] + '」大家常問這些：</p><div class="qr56">' + catList(k).slice(0, 5).map(qbtn).join('') + '</div><a class="full" href="' + more + '">看這個主題全部 ' + total[k] + ' 則<span aria-hidden="true">→</span></a>');
    };
    sug.addEventListener('click', function (e) { var b = e.target.closest('[data-k]'); if (b) pick(+b.dataset.k); });
    win.addEventListener('click', function (e) { var b = e.target.closest('.qk56'); if (b) pick(+b.dataset.k); });
    f.addEventListener('submit', function (e) { e.preventDefault(); if (i2.value.trim()) { botFind(i2.value); i2.value = ''; } });
    bot('<p>您好，想問哪一類的問題呢？也可以直接在下方輸入關鍵字。</p><div class="qk">' + SHORT.map(function (t, k) { return '<button type="button" class="qk56 k' + (k + 1) + '" data-k="' + k + '">' + t + '</button>'; }).join('') + '</div>', true);
  }

  if (mode === '3') {
    /* 方案 3：像通訊軟體的聊天室清單：左邊四個主題聊天室，右邊是該主題的對話，底部快速回覆列出題目 */
    win.classList.add('w56');
    var bar = win.querySelector('.fqbar');
    sug.innerHTML = input('搜尋問題') + '<div class="room56">' + SHORT.map(function (t, k) {
      var f0 = catList(k)[0];
      return '<button type="button" class="k' + (k + 1) + '" data-k="' + k + '" aria-pressed="' + (k ? 'false' : 'true') + '"><span class="ti">' + svg(k) + '</span><span class="tt"><b>' + t + '</b><small>' + esc(f0 ? f0.q : '') + '</small></span><em>' + total[k] + '</em></button>';
    }).join('') + '</div>';
    log.insertAdjacentHTML('afterend', '<div class="qrow56"><div class="qrs"></div><a href="' + more + '" class="qall"></a></div>');
    var qrs = win.querySelector('.qrs'), qall = win.querySelector('.qall'), i3 = sug.querySelector('input');
    var room = function (k) {
      sug.querySelectorAll('.room56 button').forEach(function (b) { b.setAttribute('aria-pressed', +b.dataset.k === k ? 'true' : 'false'); });
      bar.querySelector('b').textContent = SHORT[k]; bar.querySelector('div span').textContent = '共 ' + total[k] + ' 則問答，點下方問題開始';
      bar.querySelector('.av').innerHTML = svg(k); bar.className = 'fqbar k' + (k + 1);
      log.innerHTML = ''; var r = catList(k); qrs.innerHTML = r.map(qbtn).join('');
      qall.innerHTML = '看全部 ' + total[k] + ' 則 →';
      if (r[0]) { me(r[0].q, k); bot(answer(r[0]), true); }
    };
    sug.querySelector('.room56').addEventListener('click', function (e) { var b = e.target.closest('[data-k]'); if (b) room(+b.dataset.k); });
    sug.querySelector('form').addEventListener('submit', function (e) { e.preventDefault(); if (i3.value.trim()) { botFind(i3.value); i3.value = ''; } });
    room(0);
  }
})();
