# Adding an event

Every event on the site is **one Markdown file in its own folder**. Open a pull request, a maintainer merges it, and the site rebuilds itself. No coding required.

## The 3-minute way (no tools needed)

1. Click **“+ Add event”** on the website (or [use this link](../../new/main?filename=events/YYYY-MM-DD-your-event-name/event.md)). GitHub opens a new file pre-filled with the template.
2. Change the file path at the top so it reads `events/2027-02-14-your-event-name/event.md`. The folder name becomes the event's web address.
3. Fill in the details, scroll down, choose **Propose new file**, then **Create pull request**.
4. A check runs automatically and will tell you (in plain English) if anything is missing.

## Adding a banner image

Upload an image (JPG, PNG, WebP, or SVG; 1600×800 recommended; under 2 MB) into the **same folder** as `event.md`, and set `banner: your-image.jpg`. No banner? A colourful one is generated for you.

## Working locally

```bash
npm run new -- my-event-name   # creates events/<date>-my-event-name/event.md
npm run validate               # checks every event
npm run dev                    # live preview at http://localhost:4173
```

Requires Node 20 or newer. There are no dependencies to install.

## Field reference

| Field | Required | Notes |
|---|---|---|
| `title` | yes | Up to 120 characters |
| `summary` | yes | One or two sentences, shown on cards |
| `category` | yes | Must match a category in `site.config.json` |
| `mode` | yes | `in-person`, `virtual` or `hybrid` |
| `start` | yes | `YYYY-MM-DD HH:mm` (24-hour) in the event's timezone |
| `end` | no | Same format. Defaults to 2 hours after start |
| `timezone` | no | IANA name, e.g. `Asia/Kolkata`. Defaults to `site.config.json` |
| `location` | in-person / hybrid | Venue name |
| `address`, `map_url` | no | Street address and map link |
| `meeting_link` | virtual / hybrid | Joining link |
| `registration_url` | no | Shows the **Register** button |
| `registration_deadline` | no | `YYYY-MM-DD HH:mm` |
| `cost`, `capacity` | no | Defaults to “Free” |
| `audience` | yes | List of who it is for |
| `tags` | no | `[ml, beginners]` |
| `speakers` | no | List of `Name \| Role` |
| `agenda` | no | List of `Time \| Title` |
| `organizer` | no | Defaults to the site name |
| `posted_by` | yes | **Your GitHub username**, shown with your avatar |
| `contact` | no | Free text |
| `banner` | no | Image file in the same folder |
| `featured` | no | Maintainers only: `true` highlights the event |

Everything below the second `---` is the event description, written in simple Markdown (headings, lists, **bold**, links). Raw HTML is never rendered, for everyone's safety.

> If a value contains ` #` (space then hash), wrap it in quotes, otherwise it is treated as a comment.

## Editing or cancelling an event

Every event page has a **“Suggest an edit on GitHub”** link. To cancel, change the title to start with `[Cancelled]` and mention it in the description, or delete the folder in your PR.

## For maintainers

- Review the PR. The green **Validate events** check means the file is well-formed; it does not judge content.
- Merging into `main` deploys automatically (Settings → Pages → Source: **GitHub Actions**).
- The site also rebuilds nightly so event statuses stay current.
