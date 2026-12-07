import fs from 'node:fs';
import path from 'node:path';
import { parseFrontMatter } from './frontmatter.mjs';
import { renderMarkdown } from './markdown.mjs';
import { isValidTimezone, zonedToUtcMs, localParts, DATETIME_RE } from './time.mjs';

const SLUG_RE = /^[a-z0-9][a-z0-9-]*$/;
const GH_USER_RE = /^[A-Za-z0-9](?:[A-Za-z0-9-]{0,38})$/;
const MODES = ['in-person', 'virtual', 'hybrid'];
const IMG_EXT = ['.jpg', '.jpeg', '.png', '.webp', '.gif', '.svg', '.avif'];

const asList = (v) => (Array.isArray(v) ? v : v ? [v] : []).map((x) => String(x).trim()).filter(Boolean);
const isHttp = (u) => /^https?:\/\/[^\s]+$/i.test(u);

function hueFor(str) {
  let h = 0;
  for (const c of str) h = (h * 31 + c.charCodeAt(0)) % 360;
  return h;
}

/**
 * Reads every folder in /events (except ones starting with "_" or ".")
 * Returns { events, issues } where issues = [{ file, level: 'error'|'warning', message }]
 */
export function loadEvents(root, config) {
  const dir = path.join(root, 'events');
  const issues = [];
  const events = [];
  const categories = config.categories.map((c) => c.name);

  const add = (file, level, message) => issues.push({ file, level, message });

  if (!fs.existsSync(dir)) return { events, issues };

  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name.startsWith('_') || entry.name.startsWith('.')) continue;

    const slug = entry.name;
    const folder = path.join(dir, slug);
    const file = path.join('events', slug, 'event.md');
    const abs = path.join(folder, 'event.md');
    const err = (m) => add(file, 'error', m);
    const warn = (m) => add(file, 'warning', m);

    if (!SLUG_RE.test(slug)) {
      err(`Folder name "${slug}" must be lowercase letters, numbers and hyphens only (e.g. 2026-12-13-intro-to-ml).`);
      continue;
    }
    if (!fs.existsSync(abs)) {
      err('Missing event.md in this folder.');
      continue;
    }

    let data, body;
    try {
      ({ data, body } = parseFrontMatter(fs.readFileSync(abs, 'utf8')));
    } catch (e) {
      err(e.message);
      continue;
    }

    const before = issues.filter((i) => i.level === 'error').length;

    // ---- required text fields
    for (const f of ['title', 'summary', 'start', 'mode', 'category', 'posted_by']) {
      if (!data[f] || (Array.isArray(data[f]) && !data[f].length)) err(`"${f}" is required.`);
    }
    if (data.title && String(data.title).length > 120) err('"title" should be 120 characters or fewer.');
    if (data.summary && String(data.summary).length > 220) warn('"summary" is long. Keep it under ~220 characters so cards stay tidy.');

    // ---- mode / category
    const mode = String(data.mode || '').toLowerCase();
    if (data.mode && !MODES.includes(mode)) err(`"mode" must be one of: ${MODES.join(', ')}.`);
    if (data.category && !categories.includes(data.category)) {
      err(`"category" must be one of: ${categories.join(', ')}. (Add new ones in site.config.json.)`);
    }

    // ---- location rules
    if ((mode === 'in-person' || mode === 'hybrid') && !data.location) err('"location" is required for in-person and hybrid events.');
    if ((mode === 'virtual' || mode === 'hybrid') && !data.meeting_link && !data.registration_url) {
      warn('Virtual/hybrid events usually need a "meeting_link" or "registration_url".');
    }

    // ---- timezone + dates
    const tz = String(data.timezone || config.defaultTimezone);
    if (!isValidTimezone(tz)) err(`"timezone" "${tz}" is not a valid IANA timezone (e.g. Asia/Kolkata, Africa/Lagos, UTC).`);

    let startMs = NaN;
    let endMs = NaN;
    if (data.start) {
      if (!DATETIME_RE.test(String(data.start))) err('"start" must look like 2026-12-13 14:00 (24-hour time).');
      else startMs = zonedToUtcMs(data.start, tz);
      if (data.start && DATETIME_RE.test(String(data.start)) && Number.isNaN(startMs)) err('"start" is not a real date/time.');
    }
    if (data.end) {
      if (!DATETIME_RE.test(String(data.end))) err('"end" must look like 2026-12-13 16:30 (24-hour time).');
      else endMs = zonedToUtcMs(data.end, tz);
    } else if (!Number.isNaN(startMs)) {
      endMs = startMs + 2 * 3600 * 1000;
      warn('No "end" given. Assuming the event lasts 2 hours.');
    }
    if (!Number.isNaN(startMs) && !Number.isNaN(endMs) && endMs <= startMs) err('"end" must be after "start".');

    // ---- URLs
    for (const f of ['registration_url', 'meeting_link', 'map_url', 'website']) {
      if (data[f] && !isHttp(String(data[f]))) err(`"${f}" must be a full link starting with http:// or https://.`);
    }
    let deadlineMs = null;
    if (data.registration_deadline) {
      deadlineMs = zonedToUtcMs(data.registration_deadline, tz);
      if (Number.isNaN(deadlineMs)) err('"registration_deadline" must look like 2026-12-12 18:00.');
    }

    // ---- people
    const postedBy = String(data.posted_by || '').replace(/^@/, '');
    if (postedBy && !GH_USER_RE.test(postedBy)) err('"posted_by" must be a GitHub username (no spaces).');

    const audience = asList(data.audience);
    if (!audience.length) err('"audience" needs at least one entry (e.g. "Undergraduate students").');

    const speakers = asList(data.speakers).map((s) => {
      const [name, ...rest] = s.split('|');
      return { name: name.trim(), role: rest.join('|').trim() };
    }).filter((s) => s.name);

    const agenda = asList(data.agenda).map((s) => {
      const [time, ...rest] = s.split('|');
      return { time: time.trim(), title: rest.join('|').trim() };
    }).filter((a) => a.time && a.title);

    // ---- banner
    let banner = null;
    if (data.banner) {
      const b = String(data.banner);
      const ext = path.extname(b).toLowerCase();
      if (b.includes('/') || b.includes('\\') || b.startsWith('.')) err('"banner" must be a file name inside the event folder (no paths).');
      else if (!IMG_EXT.includes(ext)) err(`"banner" must be an image (${IMG_EXT.join(', ')}).`);
      else if (!fs.existsSync(path.join(folder, b))) err(`"banner" file "${b}" was not found in the event folder.`);
      else {
        const size = fs.statSync(path.join(folder, b)).size;
        if (size > 10 * 1024 * 1024) err(`Banner is ${(size / 1048576).toFixed(1)} MB. Please keep it under 10 MB.`);
        banner = b;
      }
    } else {
      warn('No "banner" set. A generated banner will be used. Recommended: 1600x800 image.');
    }

    if (!body.trim()) warn('The notes section (below the --- block) is empty.');

    // stop on errors
    if (issues.filter((i) => i.level === 'error').length > before) continue;

    const s = localParts(startMs, tz);
    const e = localParts(endMs, tz);
    const cat = config.categories.find((c) => c.name === data.category);

    events.push({
      slug,
      file,
      title: String(data.title).trim(),
      summary: String(data.summary).trim(),
      category: data.category,
      emoji: cat?.emoji || '✨',
      hue: hueFor(slug),
      mode,
      tags: asList(data.tags),
      audience,
      organizer: String(data.organizer || config.name),
      postedBy,
      start: new Date(startMs).toISOString(),
      end: new Date(endMs).toISOString(),
      tz,
      startDate: s.date,
      startTime: s.time,
      endDate: e.date,
      endTime: e.time,
      location: data.location ? String(data.location) : '',
      address: data.address ? String(data.address) : '',
      mapUrl: data.map_url || '',
      meetingLink: data.meeting_link || '',
      registrationUrl: data.registration_url || '',
      registrationDeadline: deadlineMs ? new Date(deadlineMs).toISOString() : '',
      cost: data.cost ? String(data.cost) : 'Free',
      capacity: data.capacity ? String(data.capacity) : '',
      contact: data.contact ? String(data.contact) : '',
      website: data.website || '',
      featured: data.featured === true,
      banner,
      speakers,
      agenda,
      notes: body,
      notesHtml: renderMarkdown(body),
    });
  }

  events.sort((a, b) => Date.parse(a.start) - Date.parse(b.start));
  return { events, issues };
}

/** Trimmed object for the homepage (no heavy notes HTML) */
export function toCard(e) {
  const { notes, notesHtml, agenda, speakers, ...rest } = e;
  return { ...rest, speakerCount: speakers.length };
}
