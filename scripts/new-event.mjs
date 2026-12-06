// Usage: npm run new -- my-event-name
// Creates events/YYYY-MM-DD-my-event-name/event.md from the template.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from './lib/config.mjs';

const name = (process.argv[2] || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
if (!name) {
  console.error('Give your event a short name, e.g.  npm run new -- intro-to-ml-workshop');
  process.exit(1);
}

const d = new Date(Date.now() + 14 * 864e5);
const pad = (n) => String(n).padStart(2, '0');
const date = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const slug = `${date}-${name}`;
const dir = path.join(ROOT, 'events', slug);

if (fs.existsSync(dir)) {
  console.error(`events/${slug} already exists.`);
  process.exit(1);
}

fs.mkdirSync(dir, { recursive: true });
const tpl = fs.readFileSync(path.join(ROOT, 'events', '_template', 'event.md'), 'utf8')
  .replace(/2026-12-31 (\d\d:\d\d)/g, `${date} $1`);
fs.writeFileSync(path.join(dir, 'event.md'), tpl);

console.log(`✔ Created events/${slug}/event.md`);
console.log('  Edit it, drop an optional banner.jpg next to it, then run:  npm run validate');
