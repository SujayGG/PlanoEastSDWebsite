/*
  Real tournament data pulled from Tabroom.com's public tournament record.
  Source: https://www.tabroom.com/index/tourn/index.mhtml?tourn_id=32902
  Refresh by running scripts/update_tournament_data.py (see README) and
  pasting the printed array back in here — only non-personal, public
  tournament metadata is pulled (name/dates/location/events offered),
  never student rosters or ballots.
*/
const TOURNAMENTS = [
  {
    id: 32902,
    name: "Plano East TFA TOC",
    season: "2024–25",
    host: "Plano East Senior High School",
    city: "Plano",
    state: "TX",
    start: "2025-01-18",
    end: "2025-01-19",
    debateEvents: ["Policy (CX)", "Lincoln–Douglas", "Public Forum", "World Schools"],
    speechEvents: [
      "Congress", "Duo Interp", "Humorous Interp", "Impromptu", "Informative",
      "Extemp (US & Intl)", "Original Oratory", "Poetry", "Program Oral Interp", "Prose"
    ],
    note: "Offers Tournament of Champions speech bids — one of the largest tournaments Plano East hosts each season.",
    tabroomUrl: "https://www.tabroom.com/index/tourn/index.mhtml?tourn_id=32902"
  }
];
