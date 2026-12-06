// Validates every event without writing any output.
// Used by `npm test` and by the pull-request check.
import { ROOT, loadConfig, reportIssues } from './lib/config.mjs';
import { loadEvents } from './lib/events.mjs';

const config = loadConfig();
const { events, issues } = loadEvents(ROOT, config);
const errors = reportIssues(issues);

if (errors) {
  console.error(`\n✖ ${errors} error(s). Please fix them and push again.`);
  process.exit(1);
}
console.log(`\n✔ ${events.length} event(s) valid.`);
