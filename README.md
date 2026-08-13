# Plano East Speech & Debate — Panthers

Plain HTML/CSS/JS. No build step, no framework, no dependencies to install.

## Structure

```
index.html         Home
events.html         Debate & speech event explainers
tournaments.html    Season schedule + tournaments we host (real Tabroom data)
results.html        Team results, rendered from data/results.js
resources.html       Links & prep tips for competitors
about.html           Program mission, coaches (data/roster.js) + season timeline
join.html            How to join, contact
css/style.css         All styling
js/main.js            Nav, scroll reveal, renders the data/*.js files below
data/tournaments.js   Real, non-personal tournament metadata pulled from Tabroom
data/results.js       Team results — edit this to add a real result, no HTML needed
data/roster.js        Coaching staff — edit this to add a real coach, no HTML needed
scripts/update_tournament_data.py   Refreshes data/tournaments.js
```

## Editing content

Search each HTML file for `[bracketed placeholders]` and the gold dashed
"Coach note" boxes — those mark real content (meeting time, contact email,
schedule) that needs to be filled in directly. Results and coaches don't
need HTML edits at all — add entries to `data/results.js` / `data/roster.js`
and they render automatically; leave either empty and the page shows a
clean "coming soon" state instead of fake placeholders.

## Tabroom data — what's real, and why it's limited

`data/tournaments.js` holds real, public, non-personal tournament metadata
(name/dates/location/events) pulled from Tabroom's tournament backup
endpoint. That's as far as automated pulls go, on purpose:

- The backup endpoint also contains full student rosters and judge ballots
  for **every school** at a tournament, not just ours — not appropriate to
  bulk-republish, so the fetch script only ever extracts the metadata fields.
- Tabroom's own "public" per-tournament results pages are login-walled for
  automated requests (their error message cites blocking "AI spiders").
  That's their call to make, so individual student results/placements have
  to be added by hand in `data/results.js` — same as any team stat page.

To refresh or add a tournament's metadata:

```bash
python scripts/update_tournament_data.py 32902
```

Find a tournament's ID in its Tabroom URL, e.g.
`tabroom.com/index/tourn/index.mhtml?tourn_id=32902` → `32902`. Paste the
printed array into `data/tournaments.js`.

## Preview locally

Just open `index.html` in a browser — everything works from the filesystem,
no server required.

## Deploy for free, no domain purchase

**GitHub Pages** (recommended):

1. Create a new GitHub repo and push this folder to it.
2. Repo Settings → Pages → Source: deploy from branch `main`, folder `/ (root)`.
3. Site is live at `https://<username>.github.io/<repo-name>/`.

Netlify, Vercel, or Cloudflare Pages also work — drag-and-drop this folder
onto their dashboard and you get a free `*.netlify.app` / `*.vercel.app` /
`*.pages.dev` URL with no domain purchase needed.
