/* 별서리 브리핑 — app.js
   data.json 을 읽어 화면을 채웁니다. 실패하면 마지막으로 받아 둔 데이터,
   그것도 없으면 default-data.js 의 기본 브리핑으로 그립니다. */
(function () {
  'use strict';

  var STORE_DATA = 'byeolseori.briefing.v1';
  var STORE_THEME = 'byeolseori.theme';

  var el = {
    html: document.documentElement,
    greeting: document.getElementById('greeting'),
    message: document.getElementById('message'),
    updated: document.getElementById('updated'),
    today: document.getElementById('today'),
    focus: document.getElementById('focus'),
    feed: document.getElementById('feed'),
    footNote: document.getElementById('foot-note'),
    themeBtn: document.getElementById('theme-toggle'),
    refreshBtn: document.getElementById('refresh'),
    installCard: document.getElementById('install-card'),
    installBtn: document.getElementById('install-btn'),
    installHint: document.getElementById('install-hint')
  };

  /* ── 테마 ─────────────────────────────── */

  var mql = window.matchMedia('(prefers-color-scheme: dark)');

  function storedTheme() {
    try { return localStorage.getItem(STORE_THEME); } catch (e) { return null; }
  }

  function resolvedTheme() {
    var t = storedTheme();
    if (t === 'light' || t === 'dark') return t;
    return mql.matches ? 'dark' : 'light';
  }

  function applyTheme() {
    var t = storedTheme();
    el.html.setAttribute('data-theme', t || 'auto');
    el.html.setAttribute('data-resolved', resolvedTheme());
    el.themeBtn.setAttribute('aria-label', resolvedTheme() === 'dark' ? '라이트 모드로 바꾸기' : '다크 모드로 바꾸기');
  }

  el.themeBtn.addEventListener('click', function () {
    var next = resolvedTheme() === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem(STORE_THEME, next); } catch (e) {}
    applyTheme();
  });

  if (mql.addEventListener) {
    mql.addEventListener('change', function () { if (!storedTheme()) applyTheme(); });
  } else if (mql.addListener) {
    mql.addListener(function () { if (!storedTheme()) applyTheme(); });
  }

  applyTheme();

  /* ── 날짜/시각 ────────────────────────── */

  function parseDate(value) {
    if (!value) return null;
    var d = new Date(value);
    return isNaN(d.getTime()) ? null : d;
  }

  function two(n) { return n < 10 ? '0' + n : String(n); }

  function sameDay(a, b) {
    return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  }

  function clockLabel(d) {
    return two(d.getHours()) + ':' + two(d.getMinutes());
  }

  function updatedLabel(d, source) {
    if (!d) return '마지막 업데이트 시각 없음';
    var now = new Date();
    var day;
    if (sameDay(d, now)) day = '오늘';
    else if (sameDay(d, new Date(now.getTime() - 86400000))) day = '어제';
    else day = (d.getMonth() + 1) + '/' + d.getDate();
    var label = '마지막 업데이트 ' + day + ' ' + clockLabel(d);
    if (source === 'cache') label += ' · 저장본';
    if (source === 'default') label += ' · 기본본';
    return label;
  }

  function dateLabel(data) {
    if (data.headline) return data.headline;
    var d = parseDate(data.date);
    if (!d) return data.date_label || '오늘';
    var days = ['일', '월', '화', '수', '목', '금', '토'];
    return d.getFullYear() + '년 ' + (d.getMonth() + 1) + '월 ' + d.getDate() + '일 ' + days[d.getDay()] + '요일';
  }

  /* ── 렌더링 ───────────────────────────── */

  function node(tag, className, text) {
    var n = document.createElement(tag);
    if (className) n.className = className;
    if (text !== undefined && text !== null) n.textContent = text;
    return n;
  }

  function badge(spec) {
    var b = node('span', 'badge', spec.text || '');
    if (spec.tone) b.setAttribute('data-tone', spec.tone);
    return b;
  }

  function placeRow(item) {
    var li = node('li', 'row row--place');

    var top = node('div', 'place__top');
    top.appendChild(node('span', 'place__name', item.name || ''));
    if (item.condition) top.appendChild(node('span', 'place__condition', item.condition));
    if (item.temp) top.appendChild(node('span', 'place__temp', item.temp));
    li.appendChild(top);

    if (item.badges && item.badges.length) {
      var wrap = node('div', 'place__badges');
      item.badges.forEach(function (b) { wrap.appendChild(badge(b)); });
      li.appendChild(wrap);
    }

    if (item.bullets && item.bullets.length) li.appendChild(bulletList(item.bullets));
    return li;
  }

  function bulletList(lines) {
    var ul = node('ul', 'bullets');
    lines.forEach(function (line) { ul.appendChild(node('li', null, line)); });
    return ul;
  }

  function todoRow(item) {
    var li = node('li', 'row row--todo');
    if (item.badge && item.badge.tone) li.setAttribute('data-tone', item.badge.tone);

    li.appendChild(node('div', 'todo__when', item.when || ''));

    var main = node('div', 'status__main');
    main.appendChild(node('div', 'todo__title', item.title || ''));
    if (item.detail) main.appendChild(node('div', 'todo__detail', item.detail));
    if (item.bullets && item.bullets.length) main.appendChild(bulletList(item.bullets));
    li.appendChild(main);

    var tail = node('div', 'todo__badge');
    tail.appendChild(badge(item.badge || { text: '예정', tone: 'wait' }));
    li.appendChild(tail);
    return li;
  }

  function statusRow(item) {
    var li = node('li', 'row row--status');
    var main = node('div', 'status__main');
    main.appendChild(node('div', 'status__title', item.title || ''));
    if (item.detail) main.appendChild(node('div', 'status__detail', item.detail));
    if (item.bullets && item.bullets.length) main.appendChild(bulletList(item.bullets));
    li.appendChild(main);

    if (item.badge) {
      var tail = node('div', 'status__badge');
      tail.appendChild(badge(item.badge));
      li.appendChild(tail);
    }
    return li;
  }

  function sectionCard(section) {
    var card = node('section', 'card fade-in');

    var head = node('div', 'card__head');
    head.appendChild(node('span', 'card__icon', section.icon || '•'));
    head.appendChild(node('h2', 'card__title', section.title || ''));
    card.appendChild(head);

    if (section.summary) card.appendChild(node('p', 'card__summary', section.summary));

    var list = node('ul', 'list');
    (section.items || []).forEach(function (item) {
      if (!item) return;
      if (item.type === 'place') list.appendChild(placeRow(item));
      else if (item.type === 'todo') list.appendChild(todoRow(item));
      else list.appendChild(statusRow(item));
    });
    card.appendChild(list);
    return card;
  }

  function renderFocus(items) {
    el.focus.textContent = '';
    if (!items || !items.length) {
      el.focus.hidden = true;
      return;
    }
    items.slice(0, 3).forEach(function (f) {
      var cell = node('div', 'focus__cell');
      if (f.tone) cell.setAttribute('data-tone', f.tone);
      cell.appendChild(node('span', 'focus__value', f.value || ''));
      cell.appendChild(node('span', 'focus__label', f.label || ''));
      el.focus.appendChild(cell);
    });
    el.focus.hidden = false;
  }

  function render(data, source) {
    data = data || {};

    if (data.greeting) el.greeting.textContent = data.greeting;
    if (data.message) el.message.textContent = data.message;
    el.today.textContent = dateLabel(data);
    el.updated.textContent = updatedLabel(parseDate(data.generated_at), source);
    if (data.footer_note) el.footNote.textContent = data.footer_note;

    renderFocus(data.focus);

    el.feed.textContent = '';
    el.feed.setAttribute('aria-busy', 'false');

    var sections = Array.isArray(data.sections) ? data.sections : [];
    if (!sections.length) {
      var note = node('section', 'card card--note', '아직 브리핑이 비어 있어요. 다음 아침에 다시 채워 둘게요.');
      el.feed.appendChild(note);
      return;
    }
    sections.forEach(function (s) { el.feed.appendChild(sectionCard(s)); });
  }

  /* ── 데이터 ───────────────────────────── */

  function readStored() {
    try {
      var raw = localStorage.getItem(STORE_DATA);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function storeData(data) {
    try { localStorage.setItem(STORE_DATA, JSON.stringify(data)); } catch (e) {}
  }

  function load(silent) {
    var url = 'data.json?v=' + Date.now();
    return fetch(url, { cache: 'no-store' })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(function (data) {
        if (!data || !data.sections) throw new Error('bad shape');
        storeData(data);
        render(data, 'network');
        return 'network';
      })
      .catch(function (err) {
        var cached = readStored();
        if (cached && cached.sections) {
          render(cached, 'cache');
          return 'cache';
        }
        if (window.__DEFAULT_BRIEFING__) {
          render(window.__DEFAULT_BRIEFING__, 'default');
          return 'default';
        }
        render({ sections: [], generated_at: null }, 'none');
        if (!silent) console.warn('briefing load failed', err);
        return 'none';
      });
  }

  /* 새로 고침 */
  el.refreshBtn.addEventListener('click', function () {
    if (el.refreshBtn.classList.contains('is-spinning')) return;
    el.refreshBtn.classList.add('is-spinning');
    el.feed.setAttribute('aria-busy', 'true');
    load(false).then(function (source) {
      el.refreshBtn.classList.remove('is-spinning');
      if (source === 'network') {
        var prev = el.updated.textContent;
        el.updated.textContent = '방금 새로 고쳤어요 · ' + clockLabel(new Date());
        window.setTimeout(function () { el.updated.textContent = prev; }, 2600);
      }
    });
  });

  /* 화면으로 돌아오거나 연결이 돌아오면 조용히 갱신 */
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible') load(true);
  });
  window.addEventListener('online', function () { load(true); });

  /* ── 홈 화면에 추가 ───────────────────── */

  var deferredPrompt = null;

  function isStandalone() {
    return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  }

  function showInstall() {
    if (isStandalone()) return;
    el.installCard.hidden = false;
    if (deferredPrompt) {
      el.installBtn.hidden = false;
      el.installHint.textContent = '한 번 누르면 앱처럼 설치돼요.';
    }
  }

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferredPrompt = e;
    showInstall();
  });

  el.installBtn.addEventListener('click', function () {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    deferredPrompt.userChoice.then(function () {
      deferredPrompt = null;
      el.installBtn.hidden = true;
      el.installHint.textContent = '설치 창을 닫았어요. 크롬 ⋮ → 홈 화면에 추가로 언제든 가능해요.';
    });
  });

  window.addEventListener('appinstalled', function () {
    el.installCard.hidden = true;
  });

  showInstall();
  window.setTimeout(showInstall, 1200);

  /* ── 서비스 워커 ──────────────────────── */

  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () {});
    });
  }

  load(false);
})();
