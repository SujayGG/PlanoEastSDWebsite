"""
Refresh data/tournaments.js from Tabroom's public tournament backup endpoint.

Only non-personal, public metadata is extracted (name, dates, location,
events offered). Tabroom's dump also includes full student rosters and
judge ballots for every school at the tournament -- that data is never
read past the top-level fields below, and must never be published.

Usage:
    python scripts/update_tournament_data.py 32902 [more_tourn_ids...]

Prints a JS array -- paste it into data/tournaments.js in place of the
existing TOURNAMENTS array.
"""
import json
import sys
import urllib.request

EVENT_NAMES = {
    "CX": "Policy (CX)", "LD": "Lincoln–Douglas", "PF": "Public Forum",
    "WS": "World Schools", "CD": "Congress", "A-DUO": "Duo Interp",
    "A-HI": "Humorous Interp", "B-DI": "Dramatic Interp", "B-IMP": "Impromptu",
    "B-INF": "Informative", "A-IX": "Extemp (Intl)", "B-USX": "Extemp (US)",
    "A-USX": "Extemp (US)", "A-OO": "Original Oratory", "A-POE": "Poetry",
    "B-POI": "Prose", "B-PRO": "Program Oral Interp",
}
DEBATE_ABBRS = {"CX", "LD", "PF", "WS"}


def fetch(tourn_id):
    url = f"https://www.tabroom.com/api/download_data.mhtml?tourn_id={tourn_id}"
    with urllib.request.urlopen(url, timeout=60) as r:
        return json.load(r)


def summarize(d):
    debate, speech = [], []
    for cat in d.get("categories", []):
        for ev in cat.get("events", []):
            abbr = ev.get("abbr", "")
            label = EVENT_NAMES.get(abbr, abbr)
            (debate if abbr in DEBATE_ABBRS else speech).append(label)
    return {
        "id": d["id"],
        "name": d["name"],
        "host": "Plano East Senior High School",
        "city": d.get("city", ""),
        "state": d.get("state", ""),
        "start": d["start"][:10],
        "end": d["end"][:10],
        "debateEvents": sorted(set(debate)),
        "speechEvents": sorted(set(speech)),
        "tabroomUrl": f"https://www.tabroom.com/index/tourn/index.mhtml?tourn_id={d['id']}",
    }


if __name__ == "__main__":
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    results = [summarize(fetch(tid)) for tid in sys.argv[1:]]
    print(json.dumps(results, indent=2))
