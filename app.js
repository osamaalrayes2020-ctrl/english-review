/* Comprehensive English Review — engine v2
   Data-driven chapters + premium effects + quiz types: choice, wrongpart (wp), order */
(function () {
'use strict';

var CHAPTERS = [
  window.ER_CH1, window.ER_CH2, window.ER_CH3, window.ER_CH4, window.ER_CH5,
  window.ER_CH6, window.ER_CH7, window.ER_CH8, window.ER_CH9, window.ER_CH10,
  window.ER_CH11, window.ER_CH12, window.ER_CH13, window.ER_CH14, window.ER_CH15,
  window.ER_CH16, window.ER_CH17, window.ER_CH18, window.ER_CH19, window.ER_CH20, window.ER_CH21
].filter(Boolean);

/* ---------------- state ---------------- */
var store = {
  get: function (k, d) {
    try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; }
  },
  set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};
var progress = store.get('er.progress', {});
var view = { name: 'home' };

/* ---------------- helpers ---------------- */
function el(tag, cls, html) {
  var e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html != null) e.innerHTML = html;
  return e;
}
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
/* **gold highlight** markup */
function md(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, '<mark>$1</mark>'); }
function speak(text) {
  try {
    if (!('speechSynthesis' in window)) return;
    speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US'; u.rate = 0.92;
    speechSynthesis.speak(u);
  } catch (e) {}
}
function starsFor(pct) { return pct >= 90 ? 3 : pct >= 70 ? 2 : pct >= 50 ? 1 : 0; }
function starsStr(n) { return '★★★'.slice(0, n) + '☆☆☆'.slice(0, 3 - n); }

/* ---------------- block renderers ---------------- */
var R = {
  p: function (b) { return el('div', 'p', md(b.ar)); },
  note: function (b) { return el('div', 'noteb', md(b.ar)); },

  card: function (b) {
    var c = el('div', 'cardb fadein glow');
    c.appendChild(el('span', 'tag', esc(b.tag)));
    c.appendChild(el('div', 'ar', md(b.ar)));
    if (b.ex && b.ex.length) {
      var row = el('div', 'exrow');
      b.ex.forEach(function (x) {
        var ch = el('button', 'chip', esc(x));
        ch.onclick = function () { speak(x); };
        row.appendChild(ch);
      });
      c.appendChild(row);
    }
    return c;
  },

  group: function (b) {
    var g = el('div', 'groupb fadein glow');
    if (b.title) g.appendChild(el('div', 'gt', md(b.title)));
    b.items.forEach(function (it) {
      var row = el('div', 'gitem');
      var e = el('span', 'e', esc(it.en));
      e.onclick = function () { speak(it.en); };
      row.appendChild(el('span', 'a', md(it.ar || '')));
      row.appendChild(e);
      g.appendChild(row);
    });
    return g;
  },

  pairs: function (b) {
    var w = el('div', 'fadein');
    if (b.title) w.appendChild(el('div', 'p', md(b.title)));
    var p = el('div', 'pairs');
    b.rows.forEach(function (it) {
      var d = el('div', 'pair glow');
      var e = el('div', 'e', esc(it.en));
      e.style.cursor = 'pointer';
      e.onclick = function () { speak(it.en); };
      d.appendChild(e);
      d.appendChild(el('div', 'a', md(it.ar)));
      p.appendChild(d);
    });
    w.appendChild(p);
    return w;
  },

  write: function (b) {
    var box = el('div', 'writebox');
    box.appendChild(el('div', 'sec-h', '✍️ ' + esc(b.title || 'تدرّب على الكتابة')));
    (b.items || []).forEach(function (it, idx) {
      var card = el('div', 'writeitem');
      card.appendChild(el('div', 'w-ar', esc((idx + 1) + '. ' + it.ar)));
      var ta = el('textarea', 'w-in');
      ta.placeholder = 'اكتب الترجمة الإنجليزية هنا...';
      ta.dir = 'ltr';
      card.appendChild(ta);
      var row = el('div', 'w-row');
      var chk = el('button', 'stepb gold w-b', 'تحقّق');
      var hint = el('button', 'stepb w-b', 'تلميح');
      var res = el('div', 'w-res');
      function norm(x) { return String(x).toLowerCase().replace(/[.,!?;:'"()-]/g, ' ').replace(/\s+/g, ' ').trim(); }
      chk.onclick = function () {
        var mine = norm(ta.value), ref = norm(it.en);
        if (!mine) { res.className = 'w-res bad'; res.textContent = 'اكتب إجابتك أولاً 😉'; return; }
        if (mine === ref) {
          res.className = 'w-res ok'; res.textContent = 'ممتاز! ترجمتك مطابقة تماماً 🎉';
        } else {
          var mw = mine.split(' '), rw = ref.split(' ');
          var hit = rw.filter(function (w2) { return mw.indexOf(w2) !== -1; }).length;
          var pct = Math.round((hit / rw.length) * 100);
          res.className = 'w-res mid';
          res.textContent = (pct >= 75 ? 'قريب جداً (' + pct + '٪)! قارن مع الإجابة النموذجية: ' : 'إجابتك مختلفة. الإجابة النموذجية: ') + it.en;
        }
      };
      hint.onclick = function () {
        var words = it.en.split(' ');
        res.className = 'w-res mid';
        res.textContent = 'يبدأ بـ: ' + words.slice(0, Math.max(2, Math.round(words.length / 3))).join(' ') + ' ...' + (it.hint ? ' — ' + it.hint : '');
      };
      row.appendChild(chk); row.appendChild(hint);
      card.appendChild(row);
      card.appendChild(res);
      box.appendChild(card);
    });
    return box;
  },
  compare: function (b) {
    var c = el('div', 'cmpb fadein glow');
    c.appendChild(el('div', 'ct', md(b.title)));
    b.rows.forEach(function (r) {
      var row = el('div', 'row');
      var e = el('div', 'e', esc(r.en));
      e.onclick = function () { speak(r.en); };
      row.appendChild(e);
      row.appendChild(el('div', 'a', md(r.ar)));
      c.appendChild(row);
    });
    return c;
  },

  table: function (b) {
    var w = el('div', 'tbw fadein');
    if (b.title) w.appendChild(el('div', 'gt', md(b.title)));
    if (b.note) w.appendChild(el('div', 'tn', md(b.note)));
    var t = el('table', 'tb');
    var tr = el('tr');
    b.cols.forEach(function (h) { tr.appendChild(el('th', '', esc(h))); });
    t.appendChild(tr);
    b.rows.forEach(function (r) {
      var tr2 = el('tr');
      r.forEach(function (cell) { tr2.appendChild(el('td', '', md(cell))); });
      t.appendChild(tr2);
    });
    w.appendChild(t);
    return w;
  },

  map: function (b) {
    var m = el('div', 'mapb fadein');
    m.appendChild(el('div', 'mt', esc(b.title)));
    b.groups.forEach(function (g) {
      var d = el('div', 'mapg');
      d.appendChild(el('span', 'lbl', esc(g.label)));
      if (g.q) d.appendChild(el('div', 'q', md(g.q)));
      var vals = el('div', 'vals');
      g.items.forEach(function (it) {
        var r = el('button', 'rv', esc(it));
        r.onclick = function () {
          r.classList.toggle('open');
          if (r.classList.contains('open')) speak(it);
        };
        vals.appendChild(r);
      });
      d.appendChild(vals);
      m.appendChild(d);
    });
    m.appendChild(el('div', 'hint', 'اضغط على الكلمة لتتذكّرها — اختبر نفسك قبل ما تكشفها'));
    return m;
  },

  reading: function (b) {
    var c = el('div', 'cmpb fadein glow');
    c.appendChild(el('div', 'ct', esc(b.title)));
    b.paras.forEach(function (p) {
      var d = el('div', 'row');
      var e = el('div', 'e read-par', esc(p));
      e.onclick = function () { speak(p); };
      d.appendChild(e);
      c.appendChild(d);
    });
    c.appendChild(el('div', 'hint', 'اضغط على أي فقرة لسماعها 🔊'));
    return c;
  },

  circles: function () {
    var w = el('div', 'circles fadein');
    var wrap = el('div', 'circ-wrap');
    wrap.appendChild(el('div', 'radiate r1'));
    wrap.appendChild(el('div', 'radiate r2'));
    wrap.appendChild(el('div', 'radiate r3'));
    var DATA = {
      in:  { lbl: 'IN',  d: 'الدائرة الكبيرة — داخل مساحة أو منطقة', items: ['Room', 'House', 'City', 'Country', 'Forest', 'Desert', 'Water'] },
      on:  { lbl: 'ON',  d: 'الدائرة المتوسطة — على سطح أو خط أو منصة', items: ['Table', 'Wall', 'Floor', 'Road', 'Beach', 'Island', 'Bus', 'Internet'] },
      at:  { lbl: 'AT',  d: 'الدائرة الصغيرة — المكان كنقطة أو موقع أو وجهة', items: ['Home', 'School', 'Work', 'Airport', 'Bus stop', 'Entrance'] }
    };
    var NS = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 230 230');
    svg.setAttribute('class', 'circ-svg');
    var defs = [
      { k: 'in',  r: 100, fill: '#f3ecd9', stroke: '#b8933d', sw: 2,   ty: 38,  tf: '#1c2340' },
      { k: 'on',  r: 66,  fill: '#e9dfbe', stroke: '#b8933d', sw: 2,   ty: 82,  tf: '#1c2340' },
      { k: 'at',  r: 34,  fill: '#1c2340', stroke: '#c9a227', sw: 2.5, ty: 119, tf: '#c9a227' }
    ];
    var info = el('div', 'circ-info glow');
    function show(k) {
      var d = DATA[k];
      info.innerHTML = '';
      info.appendChild(el('span', 'lbl', d.lbl));
      info.appendChild(el('div', 'd', d.d));
      var vals = el('div', 'vals');
      d.items.forEach(function (it) {
        var c = el('button', 'chip', it);
        c.onclick = function () { speak(it); };
        vals.appendChild(c);
      });
      info.appendChild(vals);
      Array.prototype.forEach.call(svg.querySelectorAll('circle'), function (c) {
        c.setAttribute('opacity', c.getAttribute('data-k') === k ? '1' : '0.45');
      });
    }
    defs.forEach(function (c) {
      var g = document.createElementNS(NS, 'g');
      g.style.cursor = 'pointer';
      var cir = document.createElementNS(NS, 'circle');
      cir.setAttribute('cx', 115); cir.setAttribute('cy', 115); cir.setAttribute('r', c.r);
      cir.setAttribute('fill', c.fill); cir.setAttribute('stroke', c.stroke);
      cir.setAttribute('stroke-width', c.sw); cir.setAttribute('data-k', c.k);
      var t = document.createElementNS(NS, 'text');
      t.setAttribute('x', 115); t.setAttribute('y', c.ty);
      t.setAttribute('text-anchor', 'middle');
      t.setAttribute('fill', c.tf);
      t.setAttribute('font-family', 'Georgia,serif');
      t.setAttribute('font-weight', '700');
      t.setAttribute('font-size', c.r > 60 ? '17' : '16');
      t.setAttribute('pointer-events', 'none');
      t.textContent = c.k.toUpperCase();
      g.appendChild(cir); g.appendChild(t);
      g.addEventListener('click', function () { show(c.k); });
      svg.appendChild(g);
    });
    wrap.appendChild(svg);
    w.appendChild(wrap);
    show('in');
    w.appendChild(info);
    return w;
  }
};

/* ---------------- home ---------------- */
function chapterCard(ch) {
  var c = el('button', 'chapter-card glow');
  c.appendChild(el('span', 'num en', 'PART ' + ch.num));
  c.appendChild(el('div', 't', esc(ch.title)));
  c.appendChild(el('div', 'a', esc(ch.ar)));
  c.appendChild(el('div', 's', esc(ch.sub)));
  var p = progress[ch.id];
  var pr = el('div', 'prog');
  if (p && p.done) {
    pr.appendChild(el('span', 'stars-disp', starsStr(starsFor(p.best))));
    pr.appendChild(el('span', 'pct', 'أفضل نتيجة: ' + p.best + '٪'));
  } else {
    pr.appendChild(el('span', 'pct', 'لم يُختبر بعد — ابدأ الآن'));
  }
  c.appendChild(pr);
  c.onclick = function () { view = { name: 'chapter', ch: ch.id, tab: 'learn', step: 0 }; render(); window.scrollTo(0, 0); };
  return c;
}
/* ---------------- install prompt ---------------- */
var deferredInstall = null;
function inStandaloneMode() {
  return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
}
function isIosDevice() { return /iphone|ipad|ipod/i.test(navigator.userAgent); }
window.addEventListener('beforeinstallprompt', function (e) {
  e.preventDefault();
  deferredInstall = e;
  showInstallBanner('android');
});
window.addEventListener('appinstalled', function () {
  store.set('er.installed', true);
  var b = document.getElementById('installb'); if (b) b.remove();
});
window.ER_SHOW_INSTALL = null;
function showInstallBanner(kind) {
  if (store.get('er.installed', false) || inStandaloneMode()) return;
  var dis = store.get('er.install.dismissed', 0);
  if (dis && Date.now() - dis < 3 * 24 * 3600 * 1000) return;
  if (document.getElementById('installb')) return;
  var b = el('div', 'installb');
  b.id = 'installb';
  var x = el('button', 'i-x', '✕');
  x.onclick = function () { store.set('er.install.dismissed', Date.now()); b.remove(); };
  b.appendChild(x);
  b.appendChild(el('div', 'i-t', '📲 ثبّت التطبيق على شاشتك الرئيسية'));
  b.appendChild(el('div', 'i-s', kind === 'ios'
    ? 'عندك آيفون؟ اضغط زر المشاركة (المربع مع السهم لفوق) وبعدين "Add to Home Screen" — بيصير عندك كأنه تطبيق عادي'
    : 'بيفتح بدون إنترنت وبدون شريط المتصفح — كأنه تطبيق عادي على تلفونك'));
  if (kind !== 'ios') {
    var btn = el('button', 'i-btn', 'تثبيت الآن');
    btn.onclick = function () {
      if (!deferredInstall) { b.remove(); return; }
      deferredInstall.prompt();
      deferredInstall.userChoice.then(function () { deferredInstall = null; b.remove(); });
    };
    b.appendChild(btn);
  } else {
    var ok = el('button', 'i-btn', 'تمام، فهمت');
    ok.onclick = function () { store.set('er.install.dismissed', Date.now()); b.remove(); };
    b.appendChild(ok);
  }
  document.body.appendChild(b);
}
window.ER_SHOW_INSTALL = showInstallBanner;

function renderHome() {
  var app = document.getElementById('app');
  app.innerHTML = '';
  var h = el('header', 'top');
  h.appendChild(el('div', 'stars', '✦ ✦ ✦'));
  h.appendChild(el('div', 'owner', 'Osama Alrayyes'));
  h.appendChild(el('div', 'rule'));
  h.appendChild(el('h1', '', 'المراجعة الشاملة للغة الإنجليزية'));
  h.appendChild(el('div', 'sub en', 'COMPREHENSIVE ENGLISH REVIEW'));
  h.appendChild(el('div', 'stars', '✦ ✦ ✦'));
  app.appendChild(h);

  var w = el('div', 'wrap fadein');
  var HOME_GROUPS = [
    ['حروف الجر — قاعدة الدوائر', ['ch1', 'ch2']],
    ['القواعد الذهبية', ['ch3', 'ch4', 'ch5', 'ch6', 'ch7', 'ch9', 'ch15', 'ch20', 'ch21']],
    ['المفردات والمحادثة', ['ch8', 'ch14', 'ch16', 'ch18', 'ch19']],
    ['المهارات: ترجمة · قراءة · وقت', ['ch10', 'ch13', 'ch12']],
    ['التدريب والامتحان', ['ch11', 'ch17']]
  ];
  var shown = {};
  HOME_GROUPS.forEach(function (g) {
    var chs = g[1].map(chapterById).filter(Boolean);
    if (!chs.length) return;
    w.appendChild(el('div', 'cathead', esc(g[0])));
    chs.forEach(function (ch) {
      shown[ch.id] = true;
      w.appendChild(chapterCard(ch));
    });
  });
  CHAPTERS.forEach(function (ch) { if (!shown[ch.id]) w.appendChild(chapterCard(ch)); });

  var mk = store.get('er.mistakes', []);
  if (mk.length) {
    var mb = el('button', 'chapter-card glow');
    mb.appendChild(el('span', 'num', '✎'));
    mb.appendChild(el('div', 'a', 'مراجعة أخطائي'));
    mb.appendChild(el('div', 's', mk.length + ' سؤال غلطت فيهم قبل — رجّعهم وثبّتهم'));
    mb.onclick = function () { view = { name: 'mistakes' }; render(); window.scrollTo(0, 0); };
    w.appendChild(mb);
  }

  w.appendChild(el('div', 'home-note', 'اضغط على أي كلمة إنجليزية لسماع نطقها 🔊 — التطبيق يعمل بدون إنترنت بعد أول فتحة'));
  w.appendChild(el('div', 'home-note ver', 'الإصدار v5'));
  app.appendChild(w);
  if (isIosDevice()) setTimeout(function () { showInstallBanner('ios'); }, 1200);
  else if (deferredInstall) setTimeout(function () { showInstallBanner('android'); }, 1200);
}

/* ---------------- chapter ---------------- */
function chapterById(id) { return CHAPTERS.filter(function (c) { return c.id === id; })[0]; }

function renderChapter() {
  var ch = chapterById(view.ch);
  var app = document.getElementById('app');
  app.innerHTML = '';

  var h = el('div', 'chead');
  var back = el('button', 'back', '→ رجوع');
  back.onclick = function () { view = { name: 'home' }; render(); };
  h.appendChild(back);
  h.appendChild(el('div', 't en', esc(ch.title)));
  h.appendChild(el('div', 'a', esc(ch.ar)));
  var tabs = el('div', 'tabs');
  [['learn', 'تعلّم'], ['maps', 'الخرائط'], ['quiz', 'اختبر نفسك']].forEach(function (tb) {
    var b = el('button', 'tab' + (view.tab === tb[0] ? ' on' : ''), tb[1]);
    b.onclick = function () { view.tab = tb[0]; quizState = (view.tab === 'quiz') ? quizState : null; renderChapter(); window.scrollTo(0, 0); };
    tabs.appendChild(b);
  });
  h.appendChild(tabs);
  app.appendChild(h);

  var w = el('div', 'wrap fadein');
  if (view.tab === 'learn') renderLearn(w, ch);
  else if (view.tab === 'maps') renderMaps(w, ch);
  else renderQuiz(w, ch);
  app.appendChild(w);
}


// ---- Karaoke narration player (per-step) ----
var K_CURRENT = null; // the one karaoke player currently playing

function buildKaraoke(sec, s, chId) {
  var text = (window.ER_VOICE || {})[s.id];
  if (!text) return null;
  var ready = window.ER_AUDIO_READY || [];
  if (ready.indexOf(s.id) === -1) return null;
  // file naming: audio/chX_sY.mp3 from section id cXsY
  var mp3 = 'audio/' + s.id.replace(/^c(\d+)/, 'ch$1_') + '.mp3';

  var wrap = el('div', 'karaoke');
  var btn = el('button', 'k-play', '▶ اسمع شرح الخطوة');
  var box = el('div', 'k-script');
  box.style.display = 'none';
  var au = el('audio');
  au.preload = 'none';
  au.src = mp3;

  var words = text.split(/\s+/).filter(function (w) { return w.length; });
  var spans = words.map(function (w) {
    var sp = el('span', 'kw', esc(w));
    box.appendChild(sp);
    box.appendChild(document.createTextNode(' '));
    return sp;
  });
  // cumulative char weights
  var cum = [], total = 0;
  words.forEach(function (w) { total += w.length + 1; cum.push(total); });
  function wordAt(frac) {
    var target = frac * total;
    for (var i = 0; i < cum.length; i++) { if (target <= cum[i]) return i; }
    return cum.length - 1;
  }
  var cur = -1;
  function paint() {
    if (!au.duration) return;
    var wi = wordAt(Math.min(au.currentTime / au.duration, 0.999));
    if (wi !== cur) {
      if (cur >= 0 && spans[cur]) spans[cur].classList.remove('on');
      if (spans[wi]) spans[wi].classList.add('on');
      cur = wi;
    }
  }
  var raf = null;
  function loop() { paint(); raf = requestAnimationFrame(loop); }
  au.addEventListener('play', function () {
    box.style.display = 'block';
    btn.classList.add('playing');
    btn.textContent = '⏸ أوقف الشرح';
    if (K_CURRENT && K_CURRENT !== au) K_CURRENT.pause();
    K_CURRENT = au;
    if (raf) cancelAnimationFrame(raf);
    loop();
  });
  au.addEventListener('pause', function () {
    btn.classList.remove('playing');
    btn.textContent = '▶ كمّل الشرح';
    if (raf) { cancelAnimationFrame(raf); raf = null; }
  });
  au.addEventListener('ended', function () {
    btn.classList.remove('playing');
    btn.textContent = '↺ اسمع الشرح من جديد';
    spans.forEach(function (sp) { sp.classList.remove('on'); });
    cur = -1;
  });
  au.addEventListener('error', function () { wrap.style.display = 'none'; });
  // tap a word to seek proportionally
  spans.forEach(function (sp, i) {
    sp.addEventListener('click', function () {
      if (!au.duration) return;
      var start = i === 0 ? 0 : cum[i - 1];
      au.currentTime = (start / total) * au.duration;
    });
  });
  btn.onclick = function () {
    if (au.paused) { au.play(); } else { au.pause(); }
  };
  wrap.appendChild(btn);
  wrap.appendChild(au);
  wrap.appendChild(box);
  sec.appendChild(wrap);
}
// ---- end karaoke ----

function renderSectionCard(w, ch, si) {
  var s = ch.sections[si];
  var sec = el('div', 'sec');
  sec.id = s.id;
  sec.appendChild(el('div', 'sec-h', esc(s.title)));
  buildKaraoke(sec, s, ch.id);
  s.blocks.forEach(function (b) { if (R[b.t]) sec.appendChild(R[b.t](b)); });
  if (s.quiz && s.quiz.length) {
    var qb = el('button', 'submitb gold', 'اختبر نفسك: ' + s.title + ' (' + s.quiz.length + ' سؤال)');
    qb.onclick = function () { startQuiz(ch, [si]); };
    sec.appendChild(qb);
  }
  w.appendChild(sec);
}

function renderLearn(w, ch) {
  w.appendChild(el('div', 'noteb', md(ch.intro)));

  var ac = el('div', 'audiocard');
  var au = el('audio');
  au.controls = true;
  au.preload = 'none';
  au.src = 'audio/' + ch.id + '.mp3';
  var pb = el('button', 'playbtn', '▶  اضغط هنا واسمع شرح الدرس');
  pb.onclick = function () { au.style.display = 'block'; pb.style.display = 'none'; au.play(); };
  au.addEventListener('error', function () { ac.style.display = 'none'; });
  ac.appendChild(pb);
  ac.appendChild(au);
  w.appendChild(ac);

  var n = ch.sections.length;

  if (view.all) {
    ch.sections.forEach(function (s, si) {
      renderSectionCard(w, ch, si);
      w.appendChild(el('div', 'stars-sep', '✦ ✦ ✦'));
    });
    var b2 = el('button', 'stepb', 'ارجع لنمط الخطوات');
    b2.onclick = function () { view.all = false; renderChapter(); window.scrollTo(0, 0); };
    w.appendChild(b2);
  } else {
    var si = view.step || 0;
    if (si >= n) si = n - 1;
    if (si < 0) si = 0;

    var pg = el('div', 'prog');
    var pgb = el('div', 'progbar');
    var pgf = el('div', 'progfill');
    pgf.style.width = Math.round(((si + 1) / n) * 100) + '%';
    pgb.appendChild(pgf);
    pg.appendChild(pgb);
    pg.appendChild(el('div', 'progtxt', 'الخطوة ' + (si + 1) + ' من ' + n));
    w.appendChild(pg);

    if (n > 1) {
      var dt = el('details', 'stepidx');
      dt.appendChild(el('summary', '', 'فهرس خطوات الدرس — اضغط للقفز لأي خطوة'));
      ch.sections.forEach(function (s, k) {
        var a = el('a', k === si ? 'cur' : '', esc((k + 1) + '. ' + s.title));
        a.href = '#';
        a.onclick = function (e) { e.preventDefault(); view.step = k; store.set('er.step.' + ch.id, k); renderChapter(); window.scrollTo(0, 0); };
        dt.appendChild(a);
      });
      w.appendChild(dt);
    }

    renderSectionCard(w, ch, si);

    var nv = el('div', 'stepnav');
    var prev = el('button', 'stepb', 'السابق');
    prev.disabled = si === 0;
    prev.onclick = function () { view.step = si - 1; store.set('er.step.' + ch.id, si - 1); renderChapter(); window.scrollTo(0, 0); };
    nv.appendChild(prev);
    if (si < n - 1) {
      var nxt = el('button', 'stepb gold', 'التالي');
      nxt.onclick = function () { view.step = si + 1; store.set('er.step.' + ch.id, si + 1); renderChapter(); window.scrollTo(0, 0); };
      nv.appendChild(nxt);
    } else {
      var fin = el('button', 'stepb gold', ch.quiz && ch.quiz.length ? 'خلّصت الدرس — اختبر نفسك' : 'خلّصت الدرس ✓');
      fin.onclick = function () {
        store.set('er.step.' + ch.id, 0);
        if (ch.quiz && ch.quiz.length) { view.tab = 'quiz'; quizState = null; }
        renderChapter(); window.scrollTo(0, 0);
      };
      nv.appendChild(fin);
    }
    w.appendChild(nv);

    if (n > 1) {
      var allb = el('button', 'stepb plain', 'شوف الدرس كامل صفحة وحدة');
      allb.onclick = function () { view.all = true; renderChapter(); window.scrollTo(0, 0); };
      w.appendChild(allb);
    }
  }

  if (ch.quiz && ch.quiz.length) {
    var done = el('button', 'submitb', 'اختبار الفصل الكامل (' + ch.quiz.length + ' سؤال)');
    done.onclick = function () { startQuiz(ch, null); };
    w.appendChild(done);
  }
}

function renderMaps(w, ch) {
  w.appendChild(el('div', 'noteb', 'خرائط التذكّر: اضغط الكلمة المخفيّة وحاول تتذكّرها قبل ما تكشفها. كرّر حتى تكشفها صح من أول مرة.'));
  ch.sections.forEach(function (s) {
    s.blocks.forEach(function (b) {
      if (b.t === 'map') w.appendChild(R.map(b));
    });
  });
  ch.sections.forEach(function (s) {
    s.blocks.forEach(function (b) {
      if (b.t === 'compare') w.appendChild(R.compare(b));
    });
  });
}

/* ---------------- quiz ---------------- */
var quizState = null;

function startQuiz(ch, secIdxs, customQs) {
  var qs;
  if (customQs) qs = customQs;
  else if (secIdxs) {
    qs = [];
    secIdxs.forEach(function (i) { qs = qs.concat(ch.sections[i].quiz || []); });
  } else {
    qs = ch.quiz.slice();
  }
  quizState = { chId: ch.id, qs: qs, ans: {}, order: {}, done: false, secIdxs: secIdxs };
  if (view.name !== 'chapter' || view.ch !== ch.id) view = { name: 'chapter', ch: ch.id, tab: 'quiz' };
  else view.tab = 'quiz';
  render();
  window.scrollTo(0, 0);
}

function isCorrect(q, i) {
  if (q.type === 'order') {
    var picked = (quizState.order[i] || []).join(' ');
    return picked.toLowerCase() === q.a.toLowerCase();
  }
  return quizState.ans[i] === q.a;
}

function renderQuiz(w, ch) {
  if (!quizState || quizState.chId !== ch.id) {
    w.appendChild(el('div', 'noteb', 'النتيجة والإجابات بتظهر بعد ما تسلّم كل الأسئلة — مش سؤال سؤال.'));
    ch.sections.forEach(function (s, i) {
      if (!s.quiz || !s.quiz.length) return;
      var b = el('button', 'chapter-card glow');
      b.appendChild(el('div', 'a', esc(s.title)));
      b.appendChild(el('div', 's', s.quiz.length + ' سؤال'));
      b.onclick = function () { startQuiz(ch, [i]); };
      w.appendChild(b);
    });
    if (ch.quiz && ch.quiz.length) {
      var all = el('button', 'submitb', 'ابدأ الاختبار الكامل (' + ch.quiz.length + ' سؤال)');
      all.onclick = function () { startQuiz(ch, null); };
      w.appendChild(all);
    }
    return;
  }

  var qs = quizState.qs;
  var done = quizState.done;
  var pool = ch.pool || null;
  var correct = 0;

  if (done) {
    qs.forEach(function (q, i) { if (isCorrect(q, i)) correct++; });
    var pct = Math.round(100 * correct / qs.length);
    var rb = el('div', 'resultb fadein' + (pct >= 90 ? ' epic' : ''));
    if (pct >= 90) rb.appendChild(el('div', 'party', '🎉'));
    rb.appendChild(el('div', 'big', pct + '٪'));
    rb.appendChild(el('div', 'st', starsStr(starsFor(pct))));
    rb.appendChild(el('div', 'msg',
      pct >= 90 ? 'ممتاز! مستوى متقن ★' :
      pct >= 70 ? 'جيد جدًا — راجع أخطاءك وبتتقنها' :
      pct >= 50 ? 'نصف الطريق — ارجع للخرائط وكرّر' :
                  'لا تقلق — ارجع للشرح خطوة خطوة وحاول مرة ثانية'));
    w.appendChild(rb);
    if (!quizState.secIdxs && !quizState.mistakesMode) {
      var p = progress[ch.id] || { best: 0, done: false };
      p.done = true;
      p.best = Math.max(p.best, pct);
      progress[ch.id] = p;
      store.set('er.progress', progress);
    }
    var mk = store.get('er.mistakes', []);
    qs.forEach(function (q, i) {
      var key = ch.id + ':' + (q._gid != null ? q._gid : i);
      var existing = mk.filter(function (m) { return m.key === key; })[0];
      if (!isCorrect(q, i)) {
        if (!existing) mk.push({ key: key, ch: ch.id, q: q });
      } else if (existing) {
        mk = mk.filter(function (m) { return m.key !== key; });
      }
    });
    store.set('er.mistakes', mk);
    var again = el('button', 'submitb', 'أعد الاختبار');
    again.onclick = function () { startQuiz(ch, quizState.secIdxs, quizState.mistakesMode ? qs : null); };
    w.appendChild(again);
  }

  var lastSec = null;
  qs.forEach(function (q, i) {
    if (q.sec && q.sec !== lastSec) {
      lastSec = q.sec;
      w.appendChild(el('div', 'seclabel', esc(q.sec)));
    }
    w.appendChild(renderQuestion(ch, q, i, done, pool));
  });

  if (!done) {
    var answered = countAnswered(qs);
    var sb = el('button', 'submitb', 'سلّم الإجابات (' + answered + '/' + qs.length + ')');
    sb.onclick = function () {
      quizState.done = true;
      render();
      window.scrollTo(0, 0);
    };
    w.appendChild(sb);
  }
}

function countAnswered(qs) {
  var n = 0;
  qs.forEach(function (q, i) {
    if (q.type === 'order') { if ((quizState.order[i] || []).length === q.words.length) n++; }
    else if (quizState.ans[i] != null) n++;
  });
  return n;
}

function renderQuestion(ch, q, i, done, pool) {
  var right = done && isCorrect(q, i);
  var card = el('div', 'qcard' + (done ? ' revitem' + (right ? ' cel' : '') : ''));
  card.appendChild(el('span', 'qn', String(i + 1)));

  if (q.type === 'wp') {
    // find-the-wrong-part: sentence shown with A/B/C/D segments highlighted
    card.appendChild(el('div', 'qt', 'حدّد الجزء الغلط:'));
    var sent = el('div', 'qs wps');
    q.parts.forEach(function (p, pi) {
      if (pi > 0) sent.appendChild(document.createTextNode(' '));
      var seg = el('span', 'wpseg', esc(p));
      var letter = 'ABCD'[pi];
      seg.setAttribute('data-l', letter);
      if (done) {
        if (letter === q.a) seg.classList.add('ok');
        else if (quizState.ans[i] === letter) seg.classList.add('bad');
      }
      sent.appendChild(seg);
    });
    card.appendChild(sent);
    renderLetterOpts(card, q, i, done);
  } else if (q.type === 'order') {
    card.appendChild(el('div', 'qt', esc(q.qt || 'رتّب الكلمات:')));
    renderOrder(card, q, i, done);
  } else {
    var sent2 = esc(q.s).replace('___', '<span class="gap">______</span>');
    card.appendChild(el('div', 'qs', sent2));
    var opts = el('div', 'opts');
    (q.pool || pool || []).forEach(function (op) {
      var label = op === 'Ø' ? 'بدون حرف' : op;
      var b = el('button', 'opt', esc(label));
      if (!done) {
        if (quizState.ans[i] === op) b.classList.add('sel');
        b.onclick = function () { quizState.ans[i] = op; render(); };
      } else {
        b.disabled = true;
        if (op === q.a) b.classList.add('ok');
        else if (quizState.ans[i] === op) b.classList.add('bad');
      }
      opts.appendChild(b);
    });
    card.appendChild(opts);
  }

  if (done) {
    var ua = el('div', 'ua');
    if (right) {
      ua.appendChild(el('span', 'okc', '🎉 إجابتك صحيحة!'));
    } else {
      var mine;
      if (q.type === 'order') {
        var pk = (quizState.order[i] || []).join(' ');
        mine = pk ? '«' + pk + '»' : 'بدون إجابة';
        ua.appendChild(el('span', 'badc', '✗ ترتيبك: ' + mine));
        ua.appendChild(el('div', '', 'الصحيح: '));
        var cs = el('span', 'okc en', esc(q.a));
        cs.style.cursor = 'pointer';
        cs.onclick = function () { speak(q.a); };
        ua.lastChild.appendChild(cs);
      } else {
        mine = quizState.ans[i];
        var mineTxt = mine ? (mine === 'Ø' ? 'بدون حرف' : mine) : 'بدون إجابة';
        var aTxt = q.a === 'Ø' ? 'بدون حرف' : q.a;
        ua.appendChild(el('span', 'badc', '✗ إجابتك: ' + esc(mineTxt) + ' — الصحيح: ' + esc(aTxt)));
      }
    }
    card.appendChild(ua);
    card.appendChild(el('div', 'why', '💡 ' + md(q.why)));
  }
  return card;
}

function renderLetterOpts(card, q, i, done) {
  var opts = el('div', 'opts');
  ['A', 'B', 'C', 'D'].forEach(function (L) {
    var b = el('button', 'opt letter', L);
    if (!done) {
      if (quizState.ans[i] === L) b.classList.add('sel');
      b.onclick = function () { quizState.ans[i] = L; render(); };
    } else {
      b.disabled = true;
      if (L === q.a) b.classList.add('ok');
      else if (quizState.ans[i] === L) b.classList.add('bad');
    }
    opts.appendChild(b);
  });
  card.appendChild(opts);
}

function renderOrder(card, q, i, done) {
  var picked = quizState.order[i] || [];
  var area = el('div', 'ord-area');
  if (!picked.length) area.appendChild(el('span', 'ord-ph', 'اضغط الكلمات بالترتيب هنا'));
  picked.forEach(function (wd, pi) {
    var b = el('button', 'chip ord-pick', esc(wd));
    if (!done) b.onclick = function () {
      picked.splice(pi, 1);
      quizState.order[i] = picked;
      render();
    };
    area.appendChild(b);
  });
  card.appendChild(area);
  var bank = el('div', 'opts ord-bank');
  q.words.forEach(function (wd) {
    var usedCount = picked.filter(function (x) { return x === wd; }).length;
    var totalCount = q.words.filter(function (x) { return x === wd; }).length;
    // disable when all copies used
    var copies = 0;
    var b = el('button', 'opt', esc(wd));
    picked.forEach(function () {});
    if (usedCount >= totalCount) b.disabled = true;
    if (!done && !b.disabled) b.onclick = function () {
      picked.push(wd);
      quizState.order[i] = picked;
      render();
    };
    if (done) b.disabled = true;
    bank.appendChild(b);
  });
  card.appendChild(bank);
}

/* ---------------- mistakes review ---------------- */
function renderMistakes() {
  var app = document.getElementById('app');
  app.innerHTML = '';
  var h = el('div', 'chead');
  var back = el('button', 'back', '→ رجوع');
  back.onclick = function () { view = { name: 'home' }; render(); };
  h.appendChild(back);
  h.appendChild(el('div', 't', 'مراجعة أخطائي'));
  h.appendChild(el('div', 'a', 'الأسئلة اللي غلطت فيها — صحّحها وبتثبت'));
  app.appendChild(h);
  var w = el('div', 'wrap fadein');
  var mk = store.get('er.mistakes', []);
  if (!mk.length) {
    w.appendChild(el('div', 'noteb', 'ما في أخطاء مسجّلة — كل شيء تمام ★'));
    app.appendChild(w);
    return;
  }
  var b = el('button', 'submitb', 'ابدأ اختبار الأخطاء (' + mk.length + ' سؤال)');
  b.onclick = function () {
    var qs = mk.map(function (m) { var q = Object.assign({}, m.q); q._gid = m.key; return q; });
    var ch = chapterById(mk[0].ch);
    quizState = { chId: ch.id, qs: qs, ans: {}, order: {}, done: false, secIdxs: null, mistakesMode: true };
    app.innerHTML = '';
    var hh = el('div', 'chead');
    var bb = el('button', 'back', '→ رجوع');
    bb.onclick = function () { quizState = null; view = { name: 'home' }; render(); };
    hh.appendChild(bb);
    hh.appendChild(el('div', 't', 'اختبار الأخطاء'));
    app.appendChild(hh);
    var ww = el('div', 'wrap fadein');
    renderQuiz(ww, ch);
    app.appendChild(ww);
  };
  w.appendChild(b);
  app.appendChild(w);
}

/* ---------------- kill switch ---------------- */
var KILL_CHECK_MS = 2 * 60 * 1000;
function checkSwitch() {
  fetch('switch.json', { cache: 'no-store' })
    .then(function (r) { return r.json(); })
    .then(function (s) {
      var killed = s && s.on === false;
      document.getElementById('killed').style.display = killed ? 'flex' : 'none';
      if (killed) document.getElementById('killed-msg').textContent = s.message || '';
    })
    .catch(function () {});
}

/* ---------------- router ---------------- */
function render() {
  if (view.name === 'home') renderHome();
  else if (view.name === 'chapter') renderChapter();
  else if (view.name === 'mistakes') renderMistakes();
}

/* ---------------- boot ---------------- */
if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) {
  navigator.serviceWorker.register('sw.js').catch(function () {});
}
checkSwitch();
setInterval(checkSwitch, KILL_CHECK_MS);
document.addEventListener('visibilitychange', function () { if (!document.hidden) checkSwitch(); });
render();

})();
