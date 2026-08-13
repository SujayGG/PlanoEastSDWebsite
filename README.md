# Plano East Speech & Debate — Panthers

Plain HTML/CSS/JS. No build step, no framework, no dependencies to install.

## Structure

```
index.html         Home
events.html         Debate & speech event explainers
tournaments.html    Season schedule + tournaments we host (real Tabroom data)
results.html        Team highlights + links to full Tabroom results
resources.html       Links & prep tips for competitors
about.html           Program mission + coaches
join.html            How to join, contact
css/style.css         All styling
js/main.js            Mobile nav + renders data/tournaments.js
data/tournaments.js   Real, non-personal tournament data pulled from Tabroom
scripts/update_tournament_data.py   Refreshes data/tournaments.js
```

## Editing content

Search each HTML file for `[bracketed placeholders]` and the gold dashed
"Coach note" boxes — those mark real content (coach names, meeting time,
contact email, schedule, results) that needs to be filled in. Everything
else is ready to publish as-is.

## Refreshing Tabroom data

`data/tournaments.js` only ever holds **public, non-personal** fields
(tournament name/dates/location/events) — never student rosters or ballots,
which Tabroom's backup endpoint also includes but which aren't appropriate
to republish. To refresh or add a tournament:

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
