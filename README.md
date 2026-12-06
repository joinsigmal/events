# SiGMaL Events

The home of everything SiGMaL organises. Browse **upcoming, recent and past** events, explore them on a **calendar**, and open a dedicated page for each one with the banner, dates, venue, audience, registration link and notes.

**Anyone can add an event by opening a pull request.** Merge it, and it is live.

## Features

- Home page with hero, live countdown to the next event, animated stats and a ticker
- **Upcoming / Recent / Past** tabs, search (`/` to focus), category and format filters, tag chips, grid or list view
- Interactive **month calendar** with day panel, keyboard navigation and multi-day support
- A page per event: banner, posted by (GitHub avatar), date, time in the event timezone **and the visitor's own timezone**, location and map, audience, cost, speakers, agenda, notes, registration with deadline, live countdown
- **Add to Google Calendar / Apple / Outlook** per event, plus a subscribable feed at `/events.ics`
- Share buttons, *Suggest an edit* link, related events, social preview tags
- Light and dark mode, fully responsive, accessible, and works without any framework
- Pull-request check that validates events and explains mistakes in plain English
- Auto-deploys to GitHub Pages on merge, and rebuilds nightly so statuses stay accurate

## Quick start

```bash
npm run dev                  # preview at http://localhost:4173
npm run new -- my-event      # scaffold a new event
npm run validate             # check all events
npm run build                # output static site to dist/
```

Requires Node 20+. **No `npm install` needed**: there are zero dependencies.

## Project layout

```
events/
  _template/event.md          copy this to start
  2026-12-13-intro-to-ml/
    event.md                  one event = one folder
    banner.jpg                optional
src/
  css/style.css               the whole theme (edit the variables at the top)
  js/main.js                  tabs, search, calendar, countdowns
scripts/                      build, validate, new-event, dev server
site.config.json              site name, repo, timezone, categories
.github/workflows/            PR validation + GitHub Pages deploy
```

## First-time setup (5 minutes)

1. Edit **`site.config.json`**: set `repo` to `your-username/your-repo`, set `defaultTimezone`, add social links.
2. Delete the `[Sample]` events inside `events/` once you have added your own.
3. Push to GitHub, then go to **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Optional: in **Settings → Branches**, protect `main` and require the **Validate events** check so only valid events can be merged.

Your site will be live at `https://<username>.github.io/<repo>/`.

## Customising the look

Everything visual lives in `src/css/style.css`. Colours, fonts and radii are CSS variables in the first 50 lines. Change `--brand` and `--accent` to rebrand the whole site. Add or rename event categories in `site.config.json`.

## How events become pages

`scripts/build.mjs` reads every `events/*/event.md`, validates it, and generates static HTML for the home page and each event page, along with `events.json` and calendar files. Event descriptions are rendered by a small Markdown renderer that escapes all HTML, so a pull request can never inject scripts into the site.

See [CONTRIBUTING.md](CONTRIBUTING.md) for the full contributor guide and field reference.
