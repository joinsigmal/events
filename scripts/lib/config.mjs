import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');

export function loadConfig() {
  const raw = JSON.parse(fs.readFileSync(path.join(ROOT, 'site.config.json'), 'utf8'));
  // Allow the deploy workflow to inject the real site URL without editing the file.
  if (process.env.SITE_URL) raw.siteUrl = process.env.SITE_URL;
  if (process.env.GITHUB_REPOSITORY && raw.repo.startsWith('YOUR-')) raw.repo = process.env.GITHUB_REPOSITORY;
  return raw;
}

/** Print issues; use GitHub annotations when running in Actions. Returns number of errors. */
export function reportIssues(issues) {
  const inCI = process.env.GITHUB_ACTIONS === 'true';
  let errors = 0;
  for (const i of issues) {
    if (i.level === 'error') errors++;
    if (inCI) {
      console.log(`::${i.level} file=${i.file}::${i.message}`);
    } else {
      const tag = i.level === 'error' ? '\x1b[31m✖ error\x1b[0m  ' : '\x1b[33m⚠ warning\x1b[0m';
      console.log(`${tag} ${i.file}\n          ${i.message}`);
    }
  }
  return errors;
}
