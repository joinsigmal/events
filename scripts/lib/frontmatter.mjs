// Tiny, dependency-free front-matter parser.
// Supports:  key: value   |   key: [a, b]   |   key:\n  - item\n  - item
// Everything is kept as a string (except true/false) so dates and times are never reinterpreted.

// Removes trailing " # comment" text. Values wrapped in quotes may contain # freely.
function stripComment(v) {
  const t = v.trim();
  const q = t[0];
  if (q === '"' || q === "'") {
    const end = t.indexOf(q, 1);
    if (end !== -1) return t.slice(0, end + 1);
    return t;
  }
  return t.replace(/\s+#.*$/, '');
}

function unquote(v) {
  const t = v.trim();
  if ((t.startsWith('"') && t.endsWith('"')) || (t.startsWith("'") && t.endsWith("'"))) {
    return t.slice(1, -1);
  }
  return t;
}

function scalar(v) {
  const t = unquote(v);
  if (v.trim() === 'true') return true;
  if (v.trim() === 'false') return false;
  return t;
}

function splitInline(s) {
  const out = [];
  let cur = '';
  let quote = null;
  for (const ch of s) {
    if (quote) {
      if (ch === quote) quote = null;
      cur += ch;
    } else if (ch === '"' || ch === "'") {
      quote = ch;
      cur += ch;
    } else if (ch === ',') {
      out.push(cur);
      cur = '';
    } else cur += ch;
  }
  if (cur.trim()) out.push(cur);
  return out.map((x) => x.trim()).filter(Boolean);
}

export function parseFrontMatter(src) {
  const text = src.replace(/^﻿/, '').replace(/\r\n/g, '\n');
  const m = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) throw new Error('File must start with a front-matter block fenced by --- lines.');

  const data = {};
  const lines = m[1].split('\n');
  let key = null;

  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i];
    if (!raw.trim() || raw.trim().startsWith('#')) continue;

    const li = raw.match(/^\s+-\s+(.*)$/);
    if (li) {
      if (!key || !Array.isArray(data[key])) {
        throw new Error(`Line ${i + 2}: list item without a field name above it.`);
      }
      data[key].push(scalar(stripComment(li[1])));
      continue;
    }

    const kv = raw.match(/^([A-Za-z_][\w-]*):\s*(.*)$/);
    if (!kv) throw new Error(`Line ${i + 2}: cannot read "${raw.trim()}". Expected "field: value".`);

    key = kv[1];
    const v = stripComment(kv[2]);
    if (v === '') data[key] = [];
    else if (v.startsWith('[') && v.endsWith(']')) data[key] = splitInline(v.slice(1, -1)).map(scalar);
    else data[key] = scalar(v);
  }

  return { data, body: m[2].trim() };
}
