/*
  Tournament entry history — real data, exported from a competitor's own
  Tabroom.com account ("My Results" > Download CSV) and pasted in by hand.
  This is NOT auto-scraped: see README for why. Tabroom's CSV export
  includes tournament/date/division but not final placement, so this is a
  log of tournaments entered, not a highlight reel — pair it with real
  placements in data/results.js when you have them.

  Add more by exporting your own Tabroom CSV (My Results > Download CSV)
  and appending rows here in the same shape:
  {
    tournament: "Tournament name",
    date: "2026-02-23",              // YYYY-MM-DD
    event: "Public Forum",
    competitors: "Sujay Gonchigar & Aayush Patel"   // as identifiable from the export
  }
*/
const HISTORY = [
  { tournament: "North Texas Longhorns WSD Tournament", date: "2026-02-23", event: "World Schools Debate", competitors: "Sujay Gonchigar" },
  { tournament: "The Ed Long Invitational at The Hockaday School", date: "2025-11-07", event: "Varsity Public Forum", competitors: "Sujay Gonchigar" },
  { tournament: "Melissa's Kenneth Wooten Online TFA/TOC", date: "2025-10-31", event: "Varsity Public Forum", competitors: "Sujay Gonchigar & Aayush Patel" },
  { tournament: "Plano West Werewolf Halloween Classic", date: "2025-10-24", event: "Varsity Public Forum", competitors: "Sujay Gonchigar" },
  { tournament: "Chapel Hill-Lindale Virtual Swing (Chapel Hill)", date: "2025-09-25", event: "Public Forum", competitors: "Sujay Gonchigar & Aayush Patel" },
  { tournament: "Chapel Hill-Lindale Virtual Swing (Lindale)", date: "2025-09-25", event: "Public Forum", competitors: "Sujay Gonchigar & Aayush Patel" },
  { tournament: "Grapevine Classic", date: "2025-09-12", event: "Varsity Public Forum", competitors: "Sujay Gonchigar" },
  { tournament: "Plano Sr. Wildcat Fall Fair Tournament", date: "2025-09-05", event: "Public Forum", competitors: "Sujay Gonchigar" },
  { tournament: "North Texas Longhorns District Tournament", date: "2025-02-21", event: "Public Forum", competitors: "Sujay Gonchigar" },
  { tournament: "Jasper Howl Classic", date: "2025-02-07", event: "Public Forum", competitors: "Sujay Gonchigar" },
  { tournament: "Flower Mound “Meet Me At the Mound” TFA/NIETOC Swing", date: "2025-01-31", event: "Varsity Public Forum", competitors: "Sujay Gonchigar & Shubham Baliarsingh" },
  { tournament: "Chapel Hill-Lindale Virtual TFA/TOC Winter Classic (Lindale)", date: "2024-12-19", event: "Public Forum", competitors: "Sujay Gonchigar & Shubham Baliarsingh" },
  { tournament: "Chapel Hill-Lindale Virtual TFA/TOC Winter Classic (Chapel Hill)", date: "2024-12-19", event: "Public Forum", competitors: "Sujay Gonchigar & Shubham Baliarsingh" },
  { tournament: "Grandview TFA Invitational", date: "2024-11-23", event: "Public Forum", competitors: "Sujay Gonchigar & Shubham Baliarsingh" },
  { tournament: "Grandview TFA Invitational", date: "2024-11-23", event: "Varsity International Extemp", competitors: "Sujay Gonchigar" },
  { tournament: "Rock Hill High School TFA Tournament", date: "2024-11-16", event: "Varsity Public Forum", competitors: "Sujay Gonchigar & Shubham Baliarsingh" },
  { tournament: "The Ed Long Invitational at The Hockaday School", date: "2024-11-08", event: "Varsity Public Forum", competitors: "Sujay Gonchigar" },
  { tournament: "Guy P. Yates Tournament at West Texas A&M University", date: "2024-10-18", event: "Impromptu", competitors: "Sujay Gonchigar" },
  { tournament: "Guy P. Yates Tournament at West Texas A&M University", date: "2024-10-18", event: "Public Forum", competitors: "Sujay Gonchigar & Shubham Baliarsingh" },
  { tournament: "Guy P. Yates Tournament at West Texas A&M University", date: "2024-10-18", event: "Foreign Extemp", competitors: "Sujay Gonchigar" },
  { tournament: "2024 Eastside Extempapalooza", date: "2024-10-07", event: "Extemp (Domestic)", competitors: "Sujay Gonchigar" },
  { tournament: "Coppell Classic Swing", date: "2024-10-04", event: "Public Forum", competitors: "Sujay Gonchigar" },
  { tournament: "The Wildcat Fall Fair — Plano/Clark Swing", date: "2024-09-27", event: "Public Forum", competitors: "Sujay Gonchigar" }
];
