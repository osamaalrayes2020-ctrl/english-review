/* Comprehensive English Review — engine
   Data-driven: chapters register on window.ER_CH*. New chapters = one content file + one <script> tag. */
(function () {
'use strict';

var CHAPTERS = [window.ER_CH1, window.ER_CH2].filter(Boolean);

/* ---------------- state ---------------- */
var store = {
  get: function (k, d) {
    try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; }
  },
  set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};
var progress = store.get('er.progress', {});   // {chId:{best:0-100,done:bool}}
var mistakes = store.get('er.mistakes', []);    // [{ch,idx}]

var view = { name: 'home' }; // {name:'home'} | {name:'chapter',ch,tab} | {name:'mistakes'}

/* ---------------- helpers ---------------- */
function el(tag, cls, html) {
  var e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html != null) e.innerHTML = html;
  return e;
}
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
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
  p: function (b) { return el('div', 'p', esc(b.ar)); },
  note: function (b) { return el('div', 'noteb', esc(b.ar)); },

  card: function (b) {
    var c = el('div', 'cardb fadein');
    c.appendChild(el('span', 'tag', esc(b.tag)));
    c.appendChild(el('div', 'ar', esc(b.ar)));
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
    var g = el('div', 'groupb fadein');
    if (b.title) g.appendChild(el('div', 'gt', esc(b.title)));
    b.items.forEach(function (it) {
      var row = el('div', 'gitem');
      var e = el('span', 'e', esc(it.en));
      e.onclick = function () { speak(it.en); };
      row.appendChild(el('span', 'a', esc(it.ar || '')));
      row.appendChild(e);
      g.appendChild(row);
    });
    return g;
  },

  pairs: function (b) {
    var w = el('div', 'fadein');
    if (b.title) w.appendChild(el('div', 'p', esc(b.title)));
    var p = el('div', 'pairs');
    b.rows.forEach(function (it) {
      var d = el('div', 'pair');
      var e = el('div', 'e', esc(it.en));
      e.style.cursor = 'pointer';
      e.onclick = function () { speak(it.en); };
      d.appendChild(e);
      d.appendChild(el('div', 'a', esc(it.ar)));
      p.appendChild(d);
    });
    w.appendChild(p);
    return w;
  },

  compare: function (b) {
    var c = el('div', 'cmpb fadein');
    c.appendChild(el('div', 'ct', esc(b.title)));
    b.rows.forEach(function (r) {
      var row = el('div', 'row');
      var e = el('div', 'e', esc(r.en));
      e.onclick = function () { speak(r.en); };
      row.appendChild(e);
      row.appendChild(el('div', 'a', esc(r.ar)));
      c.appendChild(row);
    });
    return c;
  },

  table: function (b) {
    var w = el('div', 'tbw fadein');
    if (b.title) w.appendChild(el('div', 'gt', esc(b.title)));
    if (b.note) w.appendChild(el('div', 'tn', esc(b.note)));
    var t = el('table', 'tb');
    var tr = el('tr');
    b.cols.forEach(function (h) { tr.appendChild(el('th', '', esc(h))); });
    t.appendChild(tr);
    b.rows.forEach(function (r) {
      var tr2 = el('tr');
      r.forEach(function (cell) { tr2.appendChild(el('td', '', esc(cell))); });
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
      if (g.q) d.appendChild(el('div', 'q', esc(g.q)));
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

  circles: function () {
    var w = el('div', 'circles fadein');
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
    var info = el('div', 'circ-info');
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
    w.appendChild(svg);
    show('in');
    w.appendChild(info);
    return w;
  }
};

/* ---------------- home ---------------- */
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
  CHAPTERS.forEach(function (ch) {
    var c = el('button', 'chapter-card');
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
    c.onclick = function () { view = { name: 'chapter', ch: ch.id, tab: 'learn' }; render(); window.scrollTo(0, 0); };
    w.appendChild(c);
  });

  // mistakes entry
  var mk = store.get('er.mistakes', []);
  if (mk.length) {
    var mb = el('button', 'chapter-card');
    mb.appendChild(el('span', 'num', '✎'));
    mb.appendChild(el('div', 'a', 'مراجعة أخطائي'));
    mb.appendChild(el('div', 's', mk.length + ' سؤال غلطت فيهم قبل — رجّعهم وثبّتهم'));
    mb.onclick = function () { view = { name: 'mistakes' }; render(); window.scrollTo(0, 0); };
    w.appendChild(mb);
  }

  w.appendChild(el('div', 'home-note', 'اضغط على أي كلمة إنجليزية لسماع نطقها 🔊 — التطبيق يعمل بدون إنترنت بعد أول فتحة'));
  app.appendChild(w);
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
    b.onclick = function () { view.tab = tb[0]; renderChapter(); window.scrollTo(0, 0); };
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

function renderLearn(w, ch) {
  w.appendChild(el('div', 'noteb', esc(ch.intro)));
  // section quick-nav
  var nav = el('div', 'sec-nav');
  ch.sections.forEach(function (s, i) {
    var a = el('a', '', esc((i + 1) + '. ' + s.title));
    a.href = '#' + s.id;
    nav.appendChild(a);
  });
  w.appendChild(nav);

  ch.sections.forEach(function (s, si) {
    var sec = el('div', 'sec');
    sec.id = s.id;
    sec.appendChild(el('div', 'sec-h', esc(s.title)));
    s.blocks.forEach(function (b) { if (R[b.t]) sec.appendChild(R[b.t](b)); });
    // small per-section quiz teaser
    if (s.quiz && s.quiz.length) {
      var qb = el('button', 'submitb', 'اختبر نفسك: ' + s.title + ' (' + s.quiz.length + ' سؤال)');
      qb.style.background = 'var(--gold2)';
      qb.style.color = 'var(--navy)';
      qb.onclick = function () { startQuiz(ch, [si]); };
      sec.appendChild(qb);
    }
    w.appendChild(sec);
    w.appendChild(el('div', 'stars-sep', '✦ ✦ ✦'));
  });

  var done = el('button', 'submitb', 'خلّصت الشرح — خليني أختبر كل الفصل');
  done.onclick = function () { startQuiz(ch, null); };
  w.appendChild(done);
}

function renderMaps(w, ch) {
  w.appendChild(el('div', 'noteb', 'خرائط التذكّر: اضغط الكلمة المخفيّة وحاول تتذكّرها قبل ما تكشفها. كرّر حتى تكشفها صح من أول مرة.'));
  ch.sections.forEach(function (s) {
    s.blocks.forEach(function (b) {
      if (b.t === 'map') w.appendChild(R.map(b));
    });
  });
  // also render compare tables as recall material
  ch.sections.forEach(function (s) {
    s.blocks.forEach(function (b) {
      if (b.t === 'compare') w.appendChild(R.compare(b));
    });
  });
}

/* ---------------- quiz ---------------- */
var quizState = null;

function startQuiz(ch, secIdxs) {
  var qs = [];
  if (secIdxs) {
    secIdxs.forEach(function (i) { qs = qs.concat(ch.sections[i].quiz || []); });
  } else {
    qs = ch.quiz.slice();
  }
  quizState = { chId: ch.id, qs: qs, ans: {}, done: false, secIdxs: secIdxs };
  view = { name: 'chapter', ch: ch.id, tab: 'quiz' };
  render();
  window.scrollTo(0, 0);
}

function renderQuiz(w, ch) {
  if (!quizState || quizState.chId !== ch.id) {
    // landing: choose full chapter quiz
    w.appendChild(el('div', 'noteb', 'الاختبار الكامل: كل أسئلة الفصل. النتيجة والإجابات تظهر بعد ما تسلّم كل الأسئلة — مش سؤال سؤال.'));
    ch.sections.forEach(function (s, i) {
      if (!s.quiz || !s.quiz.length) return;
      var b = el('button', 'chapter-card');
      b.appendChild(el('div', 'a', esc(s.title)));
      b.appendChild(el('div', 's', s.quiz.length + ' سؤال'));
      b.onclick = function () { startQuiz(ch, [i]); };
      w.appendChild(b);
    });
    var all = el('button', 'submitb', 'ابدأ الاختبار الكامل (' + ch.quiz.length + ' سؤال)');
    all.onclick = function () { startQuiz(ch, null); };
    w.appendChild(all);
    return;
  }

  var qs = quizState.qs;
  var done = quizState.done;
  var pool = ch.pool || null;
  var correct = 0;

  if (done) {
    qs.forEach(function (q, i) { if (quizState.ans[i] === q.a) correct++; });
    var pct = Math.round(100 * correct / qs.length);
    var rb = el('div', 'resultb fadein');
    rb.appendChild(el('div', 'big', pct + '٪'));
    rb.appendChild(el('div', 'st', starsStr(starsFor(pct))));
    rb.appendChild(el('div', 'msg',
      pct >= 90 ? 'ممتاز! مستوى متقن ★' :
      pct >= 70 ? 'جيد جدًا — راجع أخطاءك وبتتقنها' :
      pct >= 50 ? 'نصف الطريق — ارجع للخرائط وكرّر' :
                  'لا تقلق — ارجع للشرح خطوة خطوة وحاول مرة ثانية'));
    w.appendChild(rb);
    // persist progress (full quiz only counts for chapter stars)
    if (!quizState.secIdxs) {
      var p = progress[ch.id] || { best: 0, done: false };
      p.done = true;
      p.best = Math.max(p.best, pct);
      progress[ch.id] = p;
      store.set('er.progress', progress);
    }
    // persist mistakes
    var mk = store.get('er.mistakes', []);
    qs.forEach(function (q, i) {
      var key = ch.id + ':' + (q._gid != null ? q._gid : i);
      var existing = mk.filter(function (m) { return m.key === key; })[0];
      if (quizState.ans[i] !== q.a) {
        if (!existing) mk.push({ key: key, ch: ch.id, q: q });
      } else if (existing) {
        mk = mk.filter(function (m) { return m.key !== key; });
      }
    });
    store.set('er.mistakes', mk);
    var again = el('button', 'submitb', 'أعد الاختبار');
    again.onclick = function () { startQuiz(ch, quizState.secIdxs); };
    w.appendChild(again);
  }

  var lastSec = null;
  qs.forEach(function (q, i) {
    if (q.sec && q.sec !== lastSec) {
      lastSec = q.sec;
      w.appendChild(el('div', 'seclabel', esc(q.sec)));
    }
    var card = el('div', 'qcard' + (done ? ' revitem' : ''));
    card.appendChild(el('span', 'qn', String(i + 1)));
    var sent = esc(q.s).replace('___', '<span class="gap">______</span>');
    card.appendChild(el('div', 'qs', sent));
    var opts = el('div', 'opts');
    var olist = q.pool || pool || [];
    olist.forEach(function (op) {
      var label = op === 'Ø' ? 'بدون حرف' : op;
      var b = el('button', 'opt', esc(label));
      if (!done) {
        if (quizState.ans[i] === op) b.classList.add('sel');
        b.onclick = function () {
          quizState.ans[i] = op;
          render();
        };
      } else {
        b.disabled = true;
        if (op === q.a) b.classList.add('ok');
        else if (quizState.ans[i] === op) b.classList.add('bad');
      }
      opts.appendChild(b);
    });
    card.appendChild(opts);
    if (done) {
      var ua = el('div', 'ua');
      var mine = quizState.ans[i];
      if (mine === q.a) {
        ua.appendChild(el('span', 'okc', '✓ إجابتك صحيحة'));
      } else {
        ua.appendChild(el('span', 'badc', '✗ إجابتك: ' + (mine ? (mine === 'Ø' ? 'بدون حرف' : mine) : 'بدون إجابة') + ' — الصحيح: ' + (q.a === 'Ø' ? 'بدون حرف' : q.a)));
      }
      card.appendChild(ua);
      card.appendChild(el('div', 'why', '💡 ' + esc(q.why)));
    }
    w.appendChild(card);
  });

  if (!done) {
    var answered = Object.keys(quizState.ans).length;
    var sb = el('button', 'submitb', 'سلّم الإجابات (' + answered + '/' + qs.length + ')');
    sb.onclick = function () {
      quizState.done = true;
      render();
      window.scrollTo(0, 0);
    };
    w.appendChild(sb);
  }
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
    var qs = mk.map(function (m, i) { var q = Object.assign({}, m.q); q._gid = m.key.split(':')[1]; return q; });
    quizState = { chId: mk[0].ch, qs: qs, ans: {}, done: false, secIdxs: null, mistakesMode: true };
    view = { name: 'chapter', ch: mk[0].ch, tab: 'quiz' };
    // render mixed mistakes as one quiz
    app.innerHTML = '';
    var hh = el('div', 'chead');
    var bb = el('button', 'back', '→ رجوع');
    bb.onclick = function () { view = { name: 'home' }; render(); };
    hh.appendChild(bb);
    hh.appendChild(el('div', 't', 'اختبار الأخطاء'));
    app.appendChild(hh);
    var ww = el('div', 'wrap fadein');
    renderQuiz(ww, chapterById(mk[0].ch));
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
    .catch(function () { /* offline or unreachable: keep app usable */ });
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
