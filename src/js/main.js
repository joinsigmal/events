/* SiGMaL Events · client script (no dependencies)
   Handles: theme, mobile menu, home page (tabs, search, filters, calendar, ticker, stats),
   and event page (countdown, local time, share, sticky CTA). */
(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  var safeStore = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } },
  };
  var MODE_LABEL = { 'in-person': 'In person', virtual: 'Virtual', hybrid: 'Hybrid' };
  var reduceMotion = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------ shared */
  function initShell() {
    var root = document.documentElement;
    var toggle = $('#theme-toggle');
    if (toggle) toggle.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      safeStore.set('theme', next);
    });

    var menuBtn = $('#menu-btn');
    var links = $('#nav-links');
    if (menuBtn && links) {
      var setOpen = function (open) {
        links.classList.toggle('is-open', open);
        menuBtn.setAttribute('aria-expanded', String(open));
      };
      menuBtn.addEventListener('click', function () { setOpen(!links.classList.contains('is-open')); });
      links.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
    }

    var nav = $('#nav');
    if (nav) {
      var onScroll = function () { nav.classList.toggle('is-stuck', window.scrollY > 8); };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    }
  }

  function fmt(iso, tz, opts) {
    return new Intl.DateTimeFormat('en-GB', Object.assign({ timeZone: tz }, opts)).format(new Date(iso));
  }

  function statusOf(e, recentDays, now) {
    var s = Date.parse(e.start), en = Date.parse(e.end);
    now = now || Date.now();
    if (now < s) return 'upcoming';
    if (now <= en) return 'live';
    if (now - en <= recentDays * 864e5) return 'recent';
    return 'past';
  }

  var STATUS_TEXT = { upcoming: 'Upcoming', live: 'Happening now', recent: 'Recent', past: 'Past' };

  function countdownParts(ms) {
    var t = Math.max(0, Math.floor(ms / 1000));
    return { d: Math.floor(t / 86400), h: Math.floor((t % 86400) / 3600), m: Math.floor((t % 3600) / 60), s: t % 60 };
  }

  function bindCountdown(box, startIso, endIso, labelEl, onDone) {
    var units = {};
    $$('[data-u]', box).forEach(function (el) { units[el.getAttribute('data-u')] = el; });
    function tick() {
      var now = Date.now(), s = Date.parse(startIso), en = Date.parse(endIso);
      var target = now < s ? s : now <= en ? en : 0;
      if (labelEl) labelEl.textContent = now < s ? 'Starts in' : now <= en ? 'Ends in' : 'This event has ended';
      var p = countdownParts(target ? target - now : 0);
      Object.keys(units).forEach(function (k) { units[k].textContent = k === 'd' ? p[k] : String(p[k]).padStart(2, '0'); });
      if (onDone) onDone(now < s ? 'upcoming' : now <= en ? 'live' : 'ended');
    }
    tick();
    return setInterval(tick, 1000);
  }

  /* ------------------------------------------------------------------ home */
  function initHome() {
    var dataEl = $('#events-data');
    if (!dataEl) return;
    var payload = JSON.parse(dataEl.textContent);
    var cfg = payload.config;
    var all = payload.events;
    var recentDays = cfg.recentDays || 30;
    var tzLabel = function (tz) { return (cfg.tzLabels && cfg.tzLabels[tz]) || tz.replace('_', ' '); };

    var state = { tab: 'upcoming', q: '', category: '', mode: '', tag: '', view: safeStore.get('view') || 'grid' };

    // hydrate state from URL hash (#tab=past&q=ml&tag=python)
    function readHash() {
      var h = location.hash.replace(/^#/, '');
      if (h.indexOf('=') === -1) return;
      var p = new URLSearchParams(h);
      if (p.get('tab') && ['upcoming', 'recent', 'past'].indexOf(p.get('tab')) > -1) state.tab = p.get('tab');
      if (p.has('q')) state.q = p.get('q');
      if (p.has('tag')) state.tag = p.get('tag');
      if (p.has('category')) state.category = p.get('category');
      if (p.has('mode')) state.mode = p.get('mode');
    }
    function writeHash() {
      var p = new URLSearchParams();
      if (state.tab !== 'upcoming') p.set('tab', state.tab);
      if (state.q) p.set('q', state.q);
      if (state.tag) p.set('tag', state.tag);
      if (state.category) p.set('category', state.category);
      if (state.mode) p.set('mode', state.mode);
      var str = p.toString();
      history.replaceState(null, '', str ? '#' + str : location.pathname + location.search + '#events');
    }

    var now = Date.now();
    all.forEach(function (e) { e._status = statusOf(e, recentDays, now); });

    function bucket(e) { return e._status === 'live' || e._status === 'upcoming' ? 'upcoming' : e._status; }
    var buckets = { upcoming: [], recent: [], past: [] };
    all.forEach(function (e) { buckets[bucket(e)].push(e); });
    buckets.upcoming.sort(function (a, b) { return Date.parse(a.start) - Date.parse(b.start); });
    buckets.recent.sort(function (a, b) { return Date.parse(b.start) - Date.parse(a.start); });
    buckets.past.sort(function (a, b) { return Date.parse(b.start) - Date.parse(a.start); });

    /* ---- stats */
    var thisMonth = (function () {
      var n = new Date();
      return all.filter(function (e) {
        var d = new Date(e.start);
        return d.getFullYear() === n.getFullYear() && d.getMonth() === n.getMonth();
      }).length;
    })();
    var counts = { upcoming: buckets.upcoming.length, month: thisMonth, total: all.length };
    $$('[data-count]').forEach(function (el) {
      var target = counts[el.getAttribute('data-count')] || 0;
      if (reduceMotion || target === 0) { el.textContent = target; return; }
      var t0 = performance.now();
      (function step(t) {
        var k = Math.min(1, (t - t0) / 900);
        el.textContent = Math.round(target * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(step);
      })(t0);
    });
    $$('[data-tabcount]').forEach(function (el) { el.textContent = buckets[el.getAttribute('data-tabcount')].length; });

    /* ---- hero "next up" card */
    var next = buckets.upcoming[0];
    var nextBody = $('#next-body');
    if (next && nextBody) {
      nextBody.innerHTML =
        '<h3><a href="events/' + esc(next.slug) + '/">' + esc(next.title) + '</a></h3>' +
        '<div class="next-meta"><span>📅 ' + esc(fmt(next.start, next.tz, { weekday: 'long', day: 'numeric', month: 'long' })) + '</span>' +
        '<span>⏰ ' + esc(next.startTime + ' ' + tzLabel(next.tz)) + '</span>' +
        '<span>📍 ' + esc(next.mode === 'virtual' ? 'Online' : next.location) + '</span></div>' +
        '<div class="countdown" id="hero-cd"><div><b data-u="d">0</b><small>days</small></div><div><b data-u="h">0</b><small>hrs</small></div><div><b data-u="m">0</b><small>min</small></div><div><b data-u="s">0</b><small>sec</small></div></div>' +
        '<a class="btn btn-gold btn-sm btn-block" href="events/' + esc(next.slug) + '/">View event →</a>';
      bindCountdown($('#hero-cd'), next.start, next.end, null, null);
    } else if (nextBody) {
      nextBody.innerHTML = '<h3>No events scheduled yet</h3><p class="muted-on-dark">Be the first to add one. It only takes a few minutes.</p><a class="btn btn-gold btn-sm" href="' + esc(cfg.addUrl) + '" target="_blank" rel="noopener">Add an event</a>';
      var lab = $('.next-label'); if (lab) lab.lastChild.textContent = ' Coming soon';
    }

    /* ---- ticker */
    var tick = $('#ticker');
    if (tick) {
      var items = (buckets.upcoming.length ? buckets.upcoming : all).slice(0, 8).map(function (e) {
        return '<span>' + esc(e.emoji + ' ' + e.title.replace(/^\[Sample\]\s*/, '')) + '</span>';
      });
      if (!items.length) items = ['<span>✨ Add your event today</span>'];
      while (items.length < 6) items = items.concat(items);
      tick.innerHTML = items.join('') + items.join('');
    }

    /* ---- filters setup */
    var catSel = $('#f-category');
    var cats = {};
    all.forEach(function (e) { cats[e.category] = true; });
    Object.keys(cats).sort().forEach(function (c) { catSel.insertAdjacentHTML('beforeend', '<option>' + esc(c) + '</option>'); });

    var tagCount = {};
    all.forEach(function (e) { e.tags.forEach(function (t) { tagCount[t] = (tagCount[t] || 0) + 1; }); });
    var topTags = Object.keys(tagCount).sort(function (a, b) { return tagCount[b] - tagCount[a] || a.localeCompare(b); }).slice(0, 10);

    function renderChips() {
      var box = $('#chips');
      box.innerHTML = topTags.map(function (t) {
        return '<button type="button" class="chip' + (state.tag === t ? ' is-active' : '') + '" data-tag="' + esc(t) + '">#' + esc(t) + '</button>';
      }).join('');
    }

    /* ---- card */
    function card(e, i) {
      var badge = '<div class="date-badge"><b>' + esc(fmt(e.start, e.tz, { day: 'numeric' })) + '</b><small>' + esc(fmt(e.start, e.tz, { month: 'short' })) + '</small></div>';
      var banner = e.banner
        ? '<img src="events/' + esc(e.slug) + '/' + esc(e.banner) + '" alt="" loading="lazy">'
        : '<div class="banner-art" style="--h:' + e.hue + '"><span>' + e.emoji + '</span></div>';
      var where = e.mode === 'virtual' ? 'Online' : e.location;
      return '<a class="card" style="animation-delay:' + Math.min(i, 12) * 45 + 'ms" href="events/' + esc(e.slug) + '/">' +
        '<div class="card-banner">' + badge + '<span class="status is-' + e._status + '">' + STATUS_TEXT[e._status] + '</span>' + banner + '</div>' +
        '<div class="card-body">' +
        '<p class="card-meta">' + (e.featured ? '★ ' : '') + esc(e.category) + ' · ' + esc(MODE_LABEL[e.mode]) + '</p>' +
        '<h3>' + esc(e.title) + '</h3><p>' + esc(e.summary) + '</p>' +
        '<div class="card-foot"><span>⏰ ' + esc(e.startTime + ' ' + tzLabel(e.tz)) + '</span><span>📍 ' + esc(where) + '</span><span>🎟️ ' + esc(e.cost) + '</span></div>' +
        '</div></a>';
    }

    function matches(e) {
      if (state.category && e.category !== state.category) return false;
      if (state.mode && e.mode !== state.mode) return false;
      if (state.tag && e.tags.indexOf(state.tag) === -1) return false;
      if (state.q) {
        var hay = [e.title, e.summary, e.category, e.location, e.organizer, e.postedBy, e.tags.join(' '), e.audience.join(' ')].join(' ').toLowerCase();
        return state.q.toLowerCase().split(/\s+/).every(function (w) { return hay.indexOf(w) > -1; });
      }
      return true;
    }

    function render() {
      var list = buckets[state.tab].filter(matches);
      var host = $('#event-list');
      host.classList.toggle('is-list', state.view === 'list');
      host.innerHTML = list.map(card).join('');
      var empty = $('#empty');
      empty.hidden = list.length > 0;
      if (!list.length) {
        var filtered = state.q || state.category || state.mode || state.tag;
        $('#empty-msg').textContent = filtered
          ? 'No ' + state.tab + ' events match your filters. Try clearing them.'
          : state.tab === 'upcoming' ? 'No upcoming events right now. Check back soon, or add one yourself.' : 'Nothing in this list yet.';
      }
      $$('.tab').forEach(function (t) {
        var on = t.getAttribute('data-tab') === state.tab;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', String(on));
      });
      $$('.view-toggle button').forEach(function (b) { b.classList.toggle('is-active', b.getAttribute('data-view') === state.view); });
      renderChips();
      writeHash();
    }

    /* ---- events */
    readHash();
    $('#q').value = state.q;
    catSel.value = state.category;
    $('#f-mode').value = state.mode;

    $$('.tab').forEach(function (t) { t.addEventListener('click', function () { state.tab = t.getAttribute('data-tab'); render(); }); });
    var qTimer;
    $('#q').addEventListener('input', function (ev) { clearTimeout(qTimer); qTimer = setTimeout(function () { state.q = ev.target.value.trim(); render(); }, 120); });
    catSel.addEventListener('change', function () { state.category = catSel.value; render(); });
    $('#f-mode').addEventListener('change', function (ev) { state.mode = ev.target.value; render(); });
    $$('.view-toggle button').forEach(function (b) { b.addEventListener('click', function () { state.view = b.getAttribute('data-view'); safeStore.set('view', state.view); render(); }); });
    $('#chips').addEventListener('click', function (ev) {
      var c = ev.target.closest('.chip'); if (!c) return;
      var t = c.getAttribute('data-tag');
      state.tag = state.tag === t ? '' : t;
      render();
    });
    document.addEventListener('keydown', function (ev) {
      if (ev.key === '/' && !/input|textarea|select/i.test(document.activeElement.tagName)) { ev.preventDefault(); $('#q').focus(); }
    });
    window.addEventListener('hashchange', function () {
      readHash(); $('#q').value = state.q; catSel.value = state.category; $('#f-mode').value = state.mode; render();
    });

    render();
    initCalendar(all, cfg, tzLabel);
  }

  /* ------------------------------------------------------------------ calendar */
  function initCalendar(events, cfg, tzLabel) {
    var grid = $('#cal-grid');
    if (!grid) return;

    var weekStart = cfg.weekStart === 0 ? 0 : 1;
    var DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    var order = weekStart === 1 ? [1, 2, 3, 4, 5, 6, 0] : [0, 1, 2, 3, 4, 5, 6];
    $('#cal-dow').innerHTML = order.map(function (d) { return '<span>' + DOW[d] + '</span>'; }).join('');

    var pad = function (n) { return String(n).padStart(2, '0'); };
    var key = function (y, m, d) { return y + '-' + pad(m + 1) + '-' + pad(d); };

    // map yyyy-mm-dd -> events (multi-day events appear on each day)
    var byDay = {};
    events.forEach(function (e) {
      var a = new Date(e.startDate + 'T00:00:00Z'), b = new Date(e.endDate + 'T00:00:00Z');
      for (var d = new Date(a); d <= b; d = new Date(d.getTime() + 864e5)) {
        var k = d.toISOString().slice(0, 10);
        (byDay[k] = byDay[k] || []).push(e);
      }
    });
    Object.keys(byDay).forEach(function (k) { byDay[k].sort(function (a, b) { return Date.parse(a.start) - Date.parse(b.start); }); });

    var today = new Date();
    var todayKey = key(today.getFullYear(), today.getMonth(), today.getDate());
    var first = events.slice().sort(function (a, b) { return Date.parse(a.start) - Date.parse(b.start); })
      .filter(function (e) { return Date.parse(e.end) >= Date.now(); })[0];
    var view = { y: today.getFullYear(), m: today.getMonth(), sel: todayKey };
    if (!byDay[todayKey] && first) { /* keep on current month, but select first upcoming day if in same month */
      var fd = first.startDate.split('-');
      if (+fd[0] === view.y && +fd[1] - 1 === view.m) view.sel = first.startDate;
    }

    function draw() {
      var y = view.y, m = view.m;
      $('#cal-title').textContent = new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric' }).format(new Date(y, m, 1));
      var firstDow = new Date(y, m, 1).getDay();
      var lead = (firstDow - weekStart + 7) % 7;
      var start = new Date(y, m, 1 - lead);
      var weeks = Math.ceil((lead + new Date(y, m + 1, 0).getDate()) / 7);
      var html = '';
      for (var i = 0; i < weeks * 7; i++) {
        var d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
        var k = key(d.getFullYear(), d.getMonth(), d.getDate());
        var evs = byDay[k] || [];
        var cls = 'cell' + (d.getMonth() !== m ? ' is-out' : '') + (k === todayKey ? ' is-today' : '') + (k === view.sel ? ' is-selected' : '');
        var chips = evs.slice(0, 2).map(function (e) { return '<span class="ev" style="--h:' + e.hue + '">' + esc(e.title.replace(/^\[Sample\]\s*/, '')) + '</span>'; }).join('');
        var dots = evs.slice(0, 4).map(function (e) { return '<i style="--h:' + e.hue + '"></i>'; }).join('');
        var label = d.toDateString() + (evs.length ? ', ' + evs.length + ' event' + (evs.length > 1 ? 's' : '') : '');
        html += '<button type="button" class="' + cls + '" role="gridcell" data-date="' + k + '" aria-label="' + esc(label) + '" aria-selected="' + (k === view.sel) + '">' +
          '<span class="num">' + d.getDate() + '</span>' + chips + (evs.length > 2 ? '<span class="more">+' + (evs.length - 2) + ' more</span>' : '') + '<span class="dots">' + dots + '</span></button>';
      }
      grid.innerHTML = html;
      drawDay();
      drawLegend();
    }

    function drawLegend() {
      var seen = {};
      var items = [];
      events.forEach(function (e) { if (!seen[e.category]) { seen[e.category] = 1; items.push(e); } });
      $('#cal-legend').innerHTML = items.map(function (e) {
        return '<span><i style="background:hsl(' + e.hue + ' 65% 50%)"></i>' + esc(e.emoji + ' ' + e.category) + '</span>';
      }).join('') + (items.length ? '<span>● Today is highlighted</span>' : '');
    }

    function drawDay() {
      var parts = view.sel.split('-');
      var d = new Date(+parts[0], +parts[1] - 1, +parts[2]);
      $('#day-kicker').textContent = view.sel === todayKey ? 'Today' : new Intl.DateTimeFormat('en-GB', { weekday: 'long' }).format(d);
      $('#day-title').textContent = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }).format(d);
      var evs = byDay[view.sel] || [];
      $('#day-events').innerHTML = evs.length
        ? evs.map(function (e) {
          return '<a class="day-item" href="events/' + esc(e.slug) + '/" style="--h:' + e.hue + '"><span class="di-emoji">' + e.emoji + '</span><span><strong>' + esc(e.title) + '</strong><small>' +
            esc(e.startTime + ' – ' + e.endTime + ' ' + tzLabel(e.tz)) + ' · ' + esc(e.mode === 'virtual' ? 'Online' : e.location) + '</small></span></a>';
        }).join('')
        : '<p class="day-empty">Nothing scheduled this day.</p>';
    }

    grid.addEventListener('click', function (ev) {
      var c = ev.target.closest('.cell'); if (!c) return;
      view.sel = c.getAttribute('data-date');
      var p = view.sel.split('-');
      if (+p[1] - 1 !== view.m) { view.y = +p[0]; view.m = +p[1] - 1; }
      draw();
    });
    $('#cal-prev').addEventListener('click', function () { view.m--; if (view.m < 0) { view.m = 11; view.y--; } draw(); });
    $('#cal-next').addEventListener('click', function () { view.m++; if (view.m > 11) { view.m = 0; view.y++; } draw(); });
    $('#cal-today').addEventListener('click', function () { view.y = today.getFullYear(); view.m = today.getMonth(); view.sel = todayKey; draw(); });

    // arrow-key navigation inside the grid
    grid.addEventListener('keydown', function (ev) {
      var delta = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[ev.key];
      if (!delta) return;
      ev.preventDefault();
      var p = view.sel.split('-');
      var d = new Date(+p[0], +p[1] - 1, +p[2] + delta);
      view.sel = key(d.getFullYear(), d.getMonth(), d.getDate());
      view.y = d.getFullYear(); view.m = d.getMonth();
      draw();
      var el = $('[data-date="' + view.sel + '"]', grid); if (el) el.focus();
    });

    var copy = $('#copy-feed');
    if (copy) copy.addEventListener('click', function () {
      var url = new URL('events.ics', location.href).href;
      copyText(url, copy, 'copied!');
    });

    draw();
  }

  function copyText(text, btn, doneLabel) {
    var done = function () {
      if (!btn) return;
      var old = btn.textContent;
      btn.textContent = doneLabel || 'Copied!';
      setTimeout(function () { btn.textContent = old; }, 1600);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, fallback);
    else fallback();
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (e) { /* ignore */ }
      document.body.removeChild(ta);
    }
  }

  /* ------------------------------------------------------------------ event page */
  function initEvent() {
    var box = $('#countdown-card');
    if (!box) return;
    var start = box.getAttribute('data-start'), end = box.getAttribute('data-end');

    // status pill
    var st = $('#status');
    var recentDays = +st.getAttribute('data-recent') || 30;
    var s = statusOf({ start: start, end: end }, recentDays);
    st.className = 'status is-' + s;
    st.textContent = STATUS_TEXT[s];

    var reg = $('#register');
    var cdEl = $('#countdown');
    var label = $('#cd-label');
    bindCountdown(cdEl, start, end, label, function (phase) {
      if (phase === 'ended') {
        cdEl.style.display = 'none';
        if (reg) { reg.style.display = 'none'; }
        var dl = $('#deadline'); if (dl) dl.style.display = 'none';
      }
    });

    // viewer-local time
    var lt = $('#local-time');
    if (lt) {
      var tz = lt.getAttribute('data-tz');
      var local = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (local && local !== tz) {
        var f = function (iso, o) { return new Intl.DateTimeFormat('en-GB', Object.assign({}, o)).format(new Date(iso)); };
        var a = f(start, { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
        var b = f(end, { hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZoneName: 'short' });
        lt.textContent = 'Your time: ' + a + ' – ' + b;
      }
    }

    // registration deadline
    var dl2 = $('#deadline');
    if (dl2) {
      var ms = Date.parse(dl2.getAttribute('data-deadline')), tz2 = dl2.getAttribute('data-tz');
      var text = new Intl.DateTimeFormat('en-GB', { timeZone: tz2, day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(new Date(ms));
      dl2.textContent = Date.now() > ms ? 'Registration closed on ' + text : 'Register by ' + text;
      if (Date.now() > ms && reg) { reg.style.opacity = '.6'; reg.textContent = 'Registration may be closed'; }
    }

    // share
    var url = location.href.split('#')[0];
    var title = ($('#share-btn') || {}).getAttribute ? $('#share-btn').getAttribute('data-title') : document.title;
    var wa = $('#wa'), li = $('#li');
    if (wa) wa.href = 'https://wa.me/?text=' + encodeURIComponent(title + ' ' + url);
    if (li) li.href = 'https://www.linkedin.com/sharing/share-offsite/?url=' + encodeURIComponent(url);
    var shareBtn = $('#share-btn');
    if (shareBtn) {
      if (navigator.share) shareBtn.addEventListener('click', function () { navigator.share({ title: title, url: url }).catch(function () {}); });
      else shareBtn.style.display = 'none';
    }
    var cl = $('#copy-link');
    if (cl) cl.addEventListener('click', function () { copyText(url, cl, 'Link copied!'); });

    // mobile sticky CTA appears after scrolling past the hero
    var sticky = $('#sticky-cta');
    if (sticky) {
      var hero = $('.ev-hero');
      var check = function () { sticky.classList.toggle('is-visible', hero && window.scrollY > hero.offsetHeight - 80); };
      window.addEventListener('scroll', check, { passive: true });
      check();
    }
  }

  /* ------------------------------------------------------------------ boot */
  initShell();
  if (document.body.getAttribute('data-page') === 'home') initHome();
  if (document.body.getAttribute('data-page') === 'event') initEvent();
})();
