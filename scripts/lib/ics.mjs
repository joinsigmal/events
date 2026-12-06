// iCalendar (.ics) generation, so people can add events to Google/Apple/Outlook calendars
// or subscribe to the whole feed.

const stamp = (iso) => new Date(iso).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');

const escText = (s) =>
  String(s ?? '').replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');

function fold(line) {
  const out = [];
  let rest = line;
  while (rest.length > 74) {
    out.push(rest.slice(0, 74));
    rest = ' ' + rest.slice(74);
  }
  out.push(rest);
  return out.join('\r\n');
}

export function eventToVEvent(e, config, baseUrl) {
  const url = baseUrl ? `${baseUrl.replace(/\/$/, '')}/events/${e.slug}/` : '';
  const where = [e.location, e.address].filter(Boolean).join(', ') || e.meetingLink || '';
  const desc = [e.summary, e.registrationUrl && `Register: ${e.registrationUrl}`, e.meetingLink && `Join: ${e.meetingLink}`, url && `Details: ${url}`]
    .filter(Boolean)
    .join('\n');
  const lines = [
    'BEGIN:VEVENT',
    `UID:${e.slug}@${(config.repo || 'events').replace('/', '.')}`,
    `DTSTAMP:${stamp(new Date().toISOString())}`,
    `DTSTART:${stamp(e.start)}`,
    `DTEND:${stamp(e.end)}`,
    `SUMMARY:${escText(e.title)}`,
    `DESCRIPTION:${escText(desc)}`,
    where && `LOCATION:${escText(where)}`,
    url && `URL:${url}`,
    `CATEGORIES:${escText(e.category)}`,
    'END:VEVENT',
  ].filter(Boolean);
  return lines.map(fold).join('\r\n');
}

export function buildIcs(events, config, baseUrl, calName) {
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    `PRODID:-//${config.name}//Events//EN`,
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    `X-WR-CALNAME:${escText(calName || `${config.name} Events`)}`,
    ...events.map((e) => eventToVEvent(e, config, baseUrl)),
    'END:VCALENDAR',
    '',
  ].join('\r\n');
}

export function googleCalendarUrl(e, baseUrl) {
  const url = baseUrl ? `${baseUrl.replace(/\/$/, '')}/events/${e.slug}/` : '';
  const where = [e.location, e.address].filter(Boolean).join(', ') || e.meetingLink || '';
  const details = [e.summary, e.registrationUrl && `Register: ${e.registrationUrl}`, url && `Details: ${url}`].filter(Boolean).join('\n');
  const p = new URLSearchParams({
    action: 'TEMPLATE',
    text: e.title,
    dates: `${stamp(e.start)}/${stamp(e.end)}`,
    details,
    location: where,
  });
  return `https://calendar.google.com/calendar/render?${p.toString()}`;
}
