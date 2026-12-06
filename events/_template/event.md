---
# ─── Copy this file into a NEW folder: events/YYYY-MM-DD-your-event-name/event.md ───
# Folder name = web address of the event. Use lowercase letters, numbers and hyphens only.
# Fields marked (required) must be filled in. Delete any optional line you do not need.

title: Your Event Title Here                       # (required)
summary: One or two sentences that make people want to come.   # (required) shown on cards
category: Workshop                                 # (required) Workshop | Talk | Reading Group | Hackathon | Meetup | Conference | Competition | Other
mode: in-person                                    # (required) in-person | virtual | hybrid

start: 2026-12-31 14:00                            # (required) 24-hour time, YYYY-MM-DD HH:mm
end: 2026-12-31 16:30                              # end time, same format
timezone: Asia/Kolkata                             # IANA name, e.g. Asia/Kolkata, Africa/Lagos, UTC. Default comes from site.config.json

location: Seminar Hall A, Main Campus              # required for in-person / hybrid
address: 12 Example Road, City                     # optional street address
map_url: https://maps.google.com/?q=Your+Venue     # optional
meeting_link: https://meet.google.com/xxx-xxxx-xxx # virtual / hybrid

registration_url: https://forms.gle/your-form      # optional, shows the Register button
registration_deadline: 2026-12-30 18:00            # optional
cost: Free                                         # Free, or e.g. ₹200
capacity: 60                                       # optional, number of seats

audience:                                          # (required) who is this for?
  - Undergraduate students
  - Beginners welcome

tags: [machine-learning, beginners]                # optional, helps search

speakers:                                          # optional, "Name | Role"
  - Jane Doe | Research Engineer, Example Lab
agenda:                                            # optional, "Time | Title"
  - 14:00 | Welcome and introductions
  - 14:15 | Main session
  - 16:00 | Q&A and networking

organizer: SiGMaL                                  # who is hosting
posted_by: your-github-username                    # (required) your GitHub username, shown on the page
contact: Questions? Email events@example.com       # optional
banner: banner.jpg                                 # optional. Put the image in this same folder (1600x800, under 2 MB)
featured: false                                    # maintainers may set true to highlight
---

## What to expect

Write the full description here using simple Markdown. You can use **bold**, *italic*, lists and [links](https://example.com).

- What will people learn or do?
- What should they bring?
- Anything they should prepare beforehand?

## Notes

Parking, dress code, accessibility info, recording policy, etc.
