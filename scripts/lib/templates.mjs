import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from './config.mjs';
import { esc } from './markdown.mjs';
import { formatInTz } from './time.mjs';
import { googleCalendarUrl } from './ics.mjs';

const tzLabel = (config, tz) => config.timezoneLabels?.[tz] || tz.replace('_', ' ');

/* ------------------------------------------------------------------ */
/* Shared layout                                                       */
/* ------------------------------------------------------------------ */

export function layout({ config, title, description, root, page, body, image, canonical }) {
  const siteUrl = (config.siteUrl || '').replace(/\/$/, '');
  const absImage = image && siteUrl ? `${siteUrl}/${image.replace(/^\//, '')}` : '';
  const addUrl = addEventUrl(config);
  const social = config.social || {};
  const socialLinks = [
    social.website && ['Website', social.website],
    social.linkedin && ['LinkedIn', social.linkedin],
    social.youtube && ['YouTube', social.instagram],
    social.x && ['X', social.x],
    config.contactEmail && ['Email', `mailto:${config.contactEmail}`],
  ].filter(Boolean);

  return `<!doctype html>
<html lang="en" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="theme-color" content="#0b3d2e">
<meta property="og:site_name" content="${esc(config.siteTitle)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:type" content="website">
${canonical && siteUrl ? `<link rel="canonical" href="${esc(siteUrl + canonical)}">\n<meta property="og:url" content="${esc(siteUrl + canonical)}">` : ''}
${absImage ? `<meta property="og:image" content="${esc(absImage)}">\n<meta name="twitter:card" content="summary_large_image">` : '<meta name="twitter:card" content="summary">'}
<link rel="icon" href="${root}assets/favicon.ico" type="image/x-icon">
<link rel="alternate" type="text/calendar" title="${esc(config.name)} events" href="${root}events.ics">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,700;1,9..144,500;1,9..144,700&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${root}assets/style.css">
<script>
  try {
    var t = localStorage.getItem('theme');
    if (!t && window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches) t = 'dark';
    if (t) document.documentElement.setAttribute('data-theme', t);
  } catch (e) {}
</script>
</head>
<body data-page="${page}">
<a class="skip" href="#main">Skip to content</a>

<header class="nav" id="nav">
  <div class="wrap nav-inner">
    <a class="brand" href="${root}" aria-label="${esc(config.name)} home">
      <!--<span class="brand-mark" aria-hidden="true">${logoSvg()}</span>-->
      <span class="brand-text"><strong>${esc(config.name)}</strong><small>Events</small></span>
    </a>
    <nav class="nav-links" id="nav-links" aria-label="Main">
      <a href="${root}#events">Events</a>
      <a href="${root}#calendar">Calendar</a>
      <a href="${root}#contribute">Add an event</a>
      <a href="${root}events.ics" title="Subscribe in Google, Apple or Outlook calendar">Subscribe</a>
    </nav>
    <div class="nav-actions">
      <button class="icon-btn" id="theme-toggle" type="button" aria-label="Toggle dark mode" title="Toggle theme">
        <svg class="i-moon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>
        <svg class="i-sun" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
      </button>
      <a class="btn btn-gold btn-sm nav-cta" href="${esc(addUrl)}" target="_blank" rel="noopener">+ Add event</a>
      <button class="icon-btn menu-btn" id="menu-btn" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="nav-links">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
      </button>
    </div>
  </div>
</header>

<main id="main">
${body}
</main>

<footer class="footer">
  <div class="wrap footer-inner">
    <div>
      <a class="brand brand-foot" href="${root}">
        <span class="brand-mark" aria-hidden="true"><img src="${root}assets/sigmal_icon-bgremoved.png"></img></span>
        <span class="brand-text"><strong>${esc(config.name)}</strong><small>Events</small></span>
      </a>
      <p class="foot-note">${esc(config.tagline)}</p>
    </div>
    <div class="foot-links">
      <a href="/">Home</a>
      <a href="${root}#events">Events</a>
      <a href="${root}#calendar">Calendar</a>
      <a href="https://github.com/${esc(config.repo)}" target="_blank" rel="noopener">GitHub</a>
      ${socialLinks.map(([n, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${n}</a>`).join('')}
    </div>
  </div>
  <div class="wrap foot-bottom">
    <span>© <span id="year">${new Date().getFullYear()}</span> ${esc(config.name)}.</span>
    <a href="#top" class="to-top">Back to top ↑</a>
  </div>
</footer>

<script src="${root}assets/main.js" defer></script>
</body>
</html>`;
}

function logoSvg() {
  return `<svg viewBox="0 0 32 32" width="32" height="32"><rect width="32" height="32" rx="9" fill="currentColor" opacity=".0"/><path d="M8 21.5c2 2.2 5 3 8 3 4 0 7-1.6 7-4.6 0-6.4-14-2.7-14-9.5 0-2.7 2.6-4.4 6-4.4 2.6 0 4.8.8 6.5 2.3" fill="none" stroke="#e2a82e" stroke-width="3" stroke-linecap="round"/><circle cx="25" cy="8" r="2.4" fill="#e2a82e"/></svg>`;
}

export function faviconSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="9" fill="#0b3d2e"/><path d="M8 21.5c2 2.2 5 3 8 3 4 0 7-1.6 7-4.6 0-6.4-14-2.7-14-9.5 0-2.7 2.6-4.4 6-4.4 2.6 0 4.8.8 6.5 2.3" fill="none" stroke="#e2a82e" stroke-width="3" stroke-linecap="round"/><circle cx="25" cy="8" r="2.4" fill="#e2a82e"/></svg>`;
}

/* ------------------------------------------------------------------ */
/* "Add an event" link: opens GitHub's new-file page with the template */
/* ------------------------------------------------------------------ */

export function addEventUrl(config, template = '') {
  const filename = 'events/YYYY-MM-DD-your-event-name/event.md';
  const q = new URLSearchParams({ filename });
  if (template) q.set('value', template);
  return `https://github.com/${config.repo}/new/${config.branch}?${q.toString()}`;
}

export function editEventUrl(config, e) {
  return `https://github.com/${config.repo}/edit/${config.branch}/events/${e.slug}/event.md`;
}

/* ------------------------------------------------------------------ */
/* Home page                                                           */
/* ------------------------------------------------------------------ */

export function homePage({ config, events, template }) {
  const addUrl = addEventUrl(config, template);
  const body = `
<section class="hero" id="top">
  <div class="hero-bg" aria-hidden="true"></div>
  <div class="wrap hero-grid">
    <div class="hero-copy">
      <p class="eyebrow"><span class="dot"></span> ${esc(config.name)} · Community events</p>
      <h1>Every ${esc(config.name)} event,<br><em>all in one place.</em></h1>
      <p class="lead">${esc(config.description)}</p>
      <div class="hero-cta">
        <a class="btn btn-gold" href="#events">Explore events</a>
        <a class="btn btn-ghost" href="#contribute">Add your event</a>
      </div>
      <dl class="stats" aria-label="Event statistics">
        <div><dt>Upcoming</dt><dd data-count="upcoming">0</dd></div>
        <div><dt>This month</dt><dd data-count="month">0</dd></div>
        <div><dt>All time</dt><dd data-count="total">0</dd></div>
      </dl>
    </div>
    <aside class="next-card" id="next-card" aria-live="polite">
      <p class="next-label"><span class="pulse"></span> Next up</p>
      <div id="next-body"><p class="muted-on-dark">Loading…</p></div>
    </aside>
  </div>
  <div class="scroll-hint" aria-hidden="true"><span></span> Scroll</div>
</section>

<div class="ticker" aria-hidden="true"><div class="ticker-track" id="ticker"></div></div>

<section class="section" id="events">
  <div class="wrap">
    <header class="section-head">
      <p class="kicker">Browse</p>
      <h2>Find your next <em>event</em></h2>
      <p class="section-sub">Upcoming sessions, recent happenings and the full archive. Everything is searchable and shareable.</p>
    </header>

    <div class="toolbar">
      <div class="tabs" role="tablist" aria-label="Event time">
        <button class="tab is-active" role="tab" data-tab="upcoming" aria-selected="true">Upcoming <span class="count" data-tabcount="upcoming">0</span></button>
        <button class="tab" role="tab" data-tab="recent" aria-selected="false">Recent <span class="count" data-tabcount="recent">0</span></button>
        <button class="tab" role="tab" data-tab="past" aria-selected="false">Past <span class="count" data-tabcount="past">0</span></button>
      </div>
      <div class="filters">
        <label class="search">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>
          <input id="q" type="search" placeholder="Search events…  ( / )" autocomplete="off" aria-label="Search events">
        </label>
        <select id="f-category" aria-label="Filter by category"><option value="">All categories</option></select>
        <select id="f-mode" aria-label="Filter by format">
          <option value="">Any format</option>
          <option value="in-person">In person</option>
          <option value="virtual">Virtual</option>
          <option value="hybrid">Hybrid</option>
        </select>
        <div class="view-toggle" role="group" aria-label="Layout">
          <button type="button" data-view="grid" class="is-active" aria-label="Grid view" title="Grid">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>
          </button>
          <button type="button" data-view="list" aria-label="List view" title="List">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
          </button>
        </div>
      </div>
    </div>

    <div id="chips" class="chips" aria-label="Popular tags"></div>
    <div id="event-list" class="cards" aria-live="polite"></div>
    <div id="empty" class="empty" hidden>
      <div class="empty-emoji">🗓️</div>
      <h3>Nothing here yet</h3>
      <p id="empty-msg">No events match. Try clearing your filters.</p>
      <a class="btn btn-brand btn-sm" href="${esc(addUrl)}" target="_blank" rel="noopener">Be the first to add one</a>
    </div>
  </div>
</section>

<section class="section section-alt" id="calendar">
  <div class="wrap">
    <header class="section-head">
      <p class="kicker">Plan ahead</p>
      <h2>The <em>calendar</em> view</h2>
      <p class="section-sub">Click any date to see what is on. Subscribe once and new events appear in your own calendar automatically.</p>
    </header>

    <div class="cal-layout">
      <div class="cal" id="cal">
        <div class="cal-head">
          <button class="icon-btn" id="cal-prev" type="button" aria-label="Previous month">‹</button>
          <h3 id="cal-title" aria-live="polite"></h3>
          <button class="icon-btn" id="cal-next" type="button" aria-label="Next month">›</button>
          <button class="btn btn-ghost-dark btn-sm" id="cal-today" type="button">Today</button>
        </div>
        <div class="cal-dow" id="cal-dow" aria-hidden="true"></div>
        <div class="cal-grid" id="cal-grid" role="grid" aria-labelledby="cal-title"></div>
        <div class="cal-legend" id="cal-legend"></div>
      </div>
      <aside class="day-panel" id="day-panel" aria-live="polite">
        <p class="kicker" id="day-kicker"></p>
        <h3 id="day-title"></h3>
        <div id="day-events"></div>
        <a class="btn btn-brand btn-sm btn-block" href="events.ics">📅 Subscribe to calendar feed</a>
        <p class="tiny">Works with Google Calendar, Apple Calendar and Outlook. Copy this link: <button class="linklike" id="copy-feed" type="button">copy feed URL</button></p>
      </aside>
    </div>
  </div>
</section>

<section class="section" id="contribute">
  <div class="wrap">
    <header class="section-head">
      <p class="kicker">Contribute</p>
      <h2>Organising something? <em>Add it in minutes.</em></h2>
      <p class="section-sub">Events here are plain files in a GitHub repository. Open a pull request, and once it is merged your event goes live automatically.</p>
    </header>
    <ol class="steps">
      <li class="step">
        <span class="step-n">01</span>
        <h3>Start from the template</h3>
        <p>Click the button below. GitHub opens a pre-filled <code>event.md</code>. Fill in the details and edit the folder name to match your event.</p>
      </li>
      <li class="step">
        <span class="step-n">02</span>
        <h3>Open a pull request</h3>
        <p>Choose “Propose new file”, then “Create pull request”. An automatic check validates your event and tells you if anything is missing.</p>
      </li>
      <li class="step">
        <span class="step-n">03</span>
        <h3>Merge &amp; it is live</h3>
        <p>A maintainer reviews and merges. The site rebuilds itself and your event appears on the calendar, with its own page.</p>
      </li>
    </ol>
    <div class="cta-row">
      <a class="btn btn-brand" href="${esc(addUrl)}" target="_blank" rel="noopener">+ Add an event on GitHub</a>
      <a class="btn btn-outline" href="https://github.com/${esc(config.repo)}/blob/${esc(config.branch)}/CONTRIBUTING.md" target="_blank" rel="noopener">Read the guide</a>
    </div>
  </div>
</section>

<script id="events-data" type="application/json">${jsonForHtml({
    config: {
      name: config.name,
      recentDays: config.recentDays,
      weekStart: config.weekStart,
      tzLabels: config.timezoneLabels,
      categories: config.categories,
      addUrl,
    },
    events,
  })}</script>`;

  return layout({
    config,
    title: `${config.siteTitle} · ${config.tagline}`,
    description: config.description,
    root: './',
    page: 'home',
    body,
    canonical: '/',
  });
}

function jsonForHtml(obj) {
  return JSON.stringify(obj)
    .replace(/</g, '\\u003c')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

/* ------------------------------------------------------------------ */
/* Event page                                                          */
/* ------------------------------------------------------------------ */

function dateRange(e) {
  const d = (ms, o) => formatInTz(ms, e.tz, o);
  const s = Date.parse(e.start);
  const en = Date.parse(e.end);
  if (e.startDate === e.endDate) {
    return d(s, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  }
  return `${d(s, { weekday: 'short', day: 'numeric', month: 'short' })} – ${d(en, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}`;
}

function timeRange(e, config) {
  return `${e.startTime} – ${e.endTime} ${tzLabel(config, e.tz)}`;
}

const modeLabel = { 'in-person': 'In person', virtual: 'Virtual', hybrid: 'Hybrid' };

export function eventPage({ config, event: e, related, allEvents }) {
  const baseUrl = (config.siteUrl || '').replace(/\/$/, '');
  const gcal = googleCalendarUrl(e, baseUrl);
  const hasReg = !!e.registrationUrl;

  const bannerHtml = e.banner
    ? `<img class="ev-banner-img" src="${esc(e.banner)}" alt="Banner for ${esc(e.title)}" width="1600" height="800">`
    : `<div class="banner-art" style="--h:${e.hue}"><span>${e.emoji}</span></div>`;

  const where = e.mode === 'virtual'
    ? '<strong>Online</strong>'
    : `<strong>${esc(e.location)}</strong>${e.address ? `<br><span class="muted">${esc(e.address)}</span>` : ''}${e.mapUrl ? `<br><a href="${esc(e.mapUrl)}" target="_blank" rel="noopener">Open in maps ↗</a>` : ''}`;

  const meta = [
    ['📅', 'Date', `<strong>${esc(dateRange(e))}</strong>`],
    ['⏰', 'Time', `<strong>${esc(timeRange(e, config))}</strong><br><span class="muted" id="local-time" data-start="${e.start}" data-end="${e.end}" data-tz="${esc(e.tz)}"></span>`],
    ['📍', e.mode === 'virtual' ? 'Where' : 'Location', where],
    ['🎯', 'Intended audience', e.audience.map((a) => `<span class="pill">${esc(a)}</span>`).join(' ')],
    ['🎟️', 'Cost', `<strong>${esc(e.cost)}</strong>${e.capacity ? `<br><span class="muted">${esc(e.capacity)} seats</span>` : ''}`],
    ['🧭', 'Format', `<strong>${modeLabel[e.mode]}</strong>${e.meetingLink && e.mode !== 'in-person' ? `<br><span class="muted">Link shared after registration or open below</span>` : ''}`],
  ];

  const speakersHtml = e.speakers.length
    ? `<section class="ev-block"><h2>Speakers &amp; hosts</h2><ul class="speakers">${e.speakers
        .map((s) => `<li><span class="avatar" aria-hidden="true">${esc(s.name.split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase())}</span><div><strong>${esc(s.name)}</strong>${s.role ? `<br><span class="muted">${esc(s.role)}</span>` : ''}</div></li>`)
        .join('')}</ul></section>`
    : '';

  const agendaHtml = e.agenda.length
    ? `<section class="ev-block"><h2>Agenda</h2><ol class="agenda">${e.agenda
        .map((a) => `<li><time>${esc(a.time)}</time><span>${esc(a.title)}</span></li>`)
        .join('')}</ol></section>`
    : '';

  const relatedHtml = related.length
    ? `<section class="section section-alt"><div class="wrap"><header class="section-head"><p class="kicker">Keep exploring</p><h2>More <em>events</em></h2></header><div class="cards" id="related">${related
        .map((r) => relatedCard(r, config))
        .join('')}</div></div></section>`
    : '';

  const body = `
<section class="ev-hero">
  <div class="ev-hero-bg" style="--h:${e.hue}" aria-hidden="true"></div>
  <div class="wrap ev-hero-inner">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="../../">Events</a><span>/</span><a href="../../#events">${esc(e.category)}</a></nav>
    <div class="ev-head-grid">
      <div>
        <div class="ev-badges">
          <span class="status" id="status" data-start="${e.start}" data-end="${e.end}" data-recent="${config.recentDays}"></span>
          <span class="badge">${e.emoji} ${esc(e.category)}</span>
          <span class="badge">${modeLabel[e.mode]}</span>
          ${e.featured ? '<span class="badge badge-gold">★ Featured</span>' : ''}
        </div>
        <h1>${esc(e.title)}</h1>
        <p class="ev-sub">${esc(e.summary)}</p>
        <p class="byline">
          <img src="https://github.com/${esc(e.postedBy)}.png?size=64" width="32" height="32" alt="" loading="lazy" referrerpolicy="no-referrer">
          <span>Posted by <a href="https://github.com/${esc(e.postedBy)}" target="_blank" rel="noopener"><strong>@${esc(e.postedBy)}</strong></a> · Organised by <strong>${esc(e.organizer)}</strong></span>
        </p>
      </div>
      <div class="ev-banner">${bannerHtml}</div>
    </div>
  </div>
</section>

<section class="section ev-main">
  <div class="wrap ev-layout">
    <article class="ev-content">
      <div class="meta-grid">
        ${meta.map(([i, l, v]) => `<div class="meta"><span class="meta-ico" aria-hidden="true">${i}</span><div><p class="meta-label">${l}</p><p class="meta-val">${v}</p></div></div>`).join('')}
      </div>

      <section class="ev-block">
        <h2>About this event</h2>
        <div class="prose">${e.notesHtml || `<p>${esc(e.summary)}</p>`}</div>
      </section>

      ${agendaHtml}
      ${speakersHtml}

      ${e.tags.length ? `<section class="ev-block"><h2>Topics</h2><p>${e.tags.map((t) => `<a class="tag" href="../../#tag=${encodeURIComponent(t)}">#${esc(t)}</a>`).join(' ')}</p></section>` : ''}

      ${e.contact ? `<section class="ev-block"><h2>Questions?</h2><p>${esc(e.contact)}</p></section>` : ''}
    </article>

    <aside class="ev-side">
      <div class="side-card" id="countdown-card" data-start="${e.start}" data-end="${e.end}">
        <p class="kicker" id="cd-label">Starts in</p>
        <div class="countdown" id="countdown" aria-live="off">
          <div><b data-u="d">0</b><small>days</small></div>
          <div><b data-u="h">0</b><small>hrs</small></div>
          <div><b data-u="m">0</b><small>min</small></div>
          <div><b data-u="s">0</b><small>sec</small></div>
        </div>
        ${hasReg
          ? `<a class="btn btn-gold btn-block" id="register" href="${esc(e.registrationUrl)}" target="_blank" rel="noopener">Register now →</a>`
          : '<p class="tiny">No registration needed. Just show up!</p>'}
        ${e.registrationDeadline ? `<p class="tiny" id="deadline" data-deadline="${e.registrationDeadline}" data-tz="${esc(e.tz)}"></p>` : ''}
        ${e.meetingLink ? `<a class="btn btn-outline btn-block" href="${esc(e.meetingLink)}" target="_blank" rel="noopener">Join online ↗</a>` : ''}
      </div>

      <div class="side-card">
        <p class="kicker">Add to calendar</p>
        <a class="btn btn-ghost-dark btn-block" href="${esc(gcal)}" target="_blank" rel="noopener">Google Calendar</a>
        <a class="btn btn-ghost-dark btn-block" href="event.ics" download>Apple / Outlook (.ics)</a>
      </div>

      <div class="side-card">
        <p class="kicker">Share</p>
        <div class="share">
          <button type="button" class="btn btn-ghost-dark btn-sm" id="share-btn" data-title="${esc(e.title)}">Share</button>
          <button type="button" class="btn btn-ghost-dark btn-sm" id="copy-link">Copy link</button>
          <a class="btn btn-ghost-dark btn-sm" id="wa" target="_blank" rel="noopener" href="#">WhatsApp</a>
          <a class="btn btn-ghost-dark btn-sm" id="li" target="_blank" rel="noopener" href="#">LinkedIn</a>
        </div>
      </div>

      <p class="tiny edit-note">Spotted a mistake? <a href="${esc(editEventUrl(config, e))}" target="_blank" rel="noopener">Suggest an edit on GitHub</a></p>
    </aside>
  </div>
</section>
${relatedHtml}
<div class="sticky-cta" id="sticky-cta">
  <div><strong>${esc(e.title)}</strong><small>${esc(dateRange(e))}</small></div>
  ${hasReg ? `<a class="btn btn-gold btn-sm" href="${esc(e.registrationUrl)}" target="_blank" rel="noopener">Register</a>` : `<a class="btn btn-gold btn-sm" href="event.ics" download>Add to calendar</a>`}
</div>`;

  return layout({
    config,
    title: `${e.title} · ${config.siteTitle}`,
    description: e.summary,
    root: '../../',
    page: 'event',
    body,
    image: e.banner ? `events/${e.slug}/${e.banner}` : '',
    canonical: `/events/${e.slug}/`,
  });
}

function relatedCard(r, config) {
  const date = formatInTz(Date.parse(r.start), r.tz, { day: 'numeric', month: 'short', year: 'numeric' });
  return `<a class="card" href="../${esc(r.slug)}/">
    <div class="card-banner">${r.banner ? `<img src="../${esc(r.slug)}/${esc(r.banner)}" alt="" loading="lazy">` : `<div class="banner-art" style="--h:${r.hue}"><span>${r.emoji}</span></div>`}</div>
    <div class="card-body"><p class="card-meta">${esc(date)} · ${esc(r.category)}</p><h3>${esc(r.title)}</h3><p>${esc(r.summary)}</p></div>
  </a>`;
}

/* ------------------------------------------------------------------ */

export function notFoundPage({ config, root = '/' }) {
  return layout({
    config,
    title: `Page not found · ${config.siteTitle}`,
    description: 'This page does not exist.',
    root,
    page: '404',
    body: `<section class="section"><div class="wrap empty" style="display:block"><div class="empty-emoji">🧭</div><h1 style="font-family:var(--serif)">Lost? So were we.</h1><p>That page does not exist (or the event moved).</p><a class="btn btn-brand" href="${root}">Back to all events</a></div></section>`,
  });
}
