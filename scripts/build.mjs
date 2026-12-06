// Build: events/*/event.md  ->  dist/ (static site)
//   dist/index.html            home (calendar, tabs, search)
//   dist/events/<slug>/        one page per event (+ banner, event.ics)
//   dist/events.json           machine-readable list
//   dist/events.ics            subscribable calendar feed
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, loadConfig, reportIssues } from './lib/config.mjs';
import { loadEvents, toCard } from './lib/events.mjs';
import { homePage, eventPage, notFoundPage, faviconSvg } from './lib/templates.mjs';
import { buildIcs } from './lib/ics.mjs';

const config = loadConfig();
const DIST = path.join(ROOT, 'dist');

const { events, issues } = loadEvents(ROOT, config);
const errors = reportIssues(issues);
if (errors) {
  console.error(`\nBuild stopped: ${errors} error(s) found. Fix the events above and try again.`);
  process.exit(1);
}

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });

// static assets
fs.cpSync(path.join(ROOT, 'src', 'css'), path.join(DIST, 'assets'), { recursive: true });
fs.cpSync(path.join(ROOT, 'src', 'js'), path.join(DIST, 'assets'), { recursive: true });
// any images/fonts you drop in src/assets/ are published at <site>/assets/
if (fs.existsSync(path.join(ROOT, 'src', 'assets'))) {
  fs.cpSync(path.join(ROOT, 'src', 'assets'), path.join(DIST, 'assets'), { recursive: true });
}
fs.writeFileSync(path.join(DIST, 'assets', 'favicon.svg'), faviconSvg());
fs.writeFileSync(path.join(DIST, '.nojekyll'), '');

// event pages
const byStart = [...events];
for (const e of events) {
  const out = path.join(DIST, 'events', e.slug);
  fs.mkdirSync(out, { recursive: true });

  // related: same category first, then nearest in time
  const related = byStart
    .filter((x) => x.slug !== e.slug)
    .sort((a, b) => {
      const sc = (x) => (x.category === e.category ? 0 : 1);
      return sc(a) - sc(b) || Math.abs(Date.parse(a.start) - Date.parse(e.start)) - Math.abs(Date.parse(b.start) - Date.parse(e.start));
    })
    .slice(0, 3);

  fs.writeFileSync(path.join(out, 'index.html'), eventPage({ config, event: e, related, allEvents: events }));
  fs.writeFileSync(path.join(out, 'event.ics'), buildIcs([e], config, config.siteUrl, e.title));
  if (e.banner) fs.copyFileSync(path.join(ROOT, 'events', e.slug, e.banner), path.join(out, e.banner));
}

// home
const template = fs.existsSync(path.join(ROOT, 'events', '_template', 'event.md'))
  ? fs.readFileSync(path.join(ROOT, 'events', '_template', 'event.md'), 'utf8')
  : '';
fs.writeFileSync(path.join(DIST, 'index.html'), homePage({ config, events: events.map(toCard), template }));

// feeds
fs.writeFileSync(path.join(DIST, 'events.json'), JSON.stringify(events.map(toCard), null, 2));
fs.writeFileSync(path.join(DIST, 'events.ics'), buildIcs(events, config, config.siteUrl));

// 404 (GitHub Pages serves this for unknown URLs)
let notFoundRoot = '/';
try {
  if (config.siteUrl) notFoundRoot = new URL(config.siteUrl).pathname.replace(/\/?$/, '/');
} catch { /* ignore */ }
fs.writeFileSync(path.join(DIST, '404.html'), notFoundPage({ config, root: notFoundRoot }));

if (config.repo.startsWith('YOUR-')) {
  console.log('\n⚠ site.config.json still has the placeholder "repo". Set it to "owner/repo" so "Add event" links work.');
}
console.log(`\n✔ Built ${events.length} event(s) → dist/`);
