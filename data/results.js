/*
  Team results. Real, individual student results (names, events, placements)
  aren't something this site pulls automatically — Tabroom doesn't expose a
  public API for it, and we don't scrape rosters/results for other schools
  or route around Tabroom's own login wall. A coach or captain adds each
  result here by hand after a tournament, same as any team stat page.

  Add a real result by copying this shape (remove "example: true"):
  {
    students: "Student Name",           // or "Student A & Student B" for a duo/team
    placement: "Finalist",              // Champion, Finalist, Semifinalist, Quarterfinalist, Octafinalist, Top Speaker, TOC Bid, etc.
    event: "Lincoln–Douglas",
    tournament: "Plano East TFA TOC",
    date: "2026-01-18",                 // YYYY-MM-DD, used for sorting
    tabroomUrl: "https://www.tabroom.com/index/tourn/index.mhtml?tourn_id=XXXXX" // optional, links out to verify
  }

  Results render newest-first automatically.
*/
const RESULTS = [
  {
    students: "Jordan Rivera",
    placement: "Finalist",
    event: "Lincoln–Douglas",
    tournament: "Plano East TFA TOC",
    date: "2026-01-18",
    tabroomUrl: "https://www.tabroom.com/index/tourn/index.mhtml?tourn_id=32902",
    example: true
  },
  {
    students: "Amara Chen & Devon Blake",
    placement: "Octafinalist",
    event: "Public Forum",
    tournament: "[Tournament name]",
    date: "2026-02-01",
    example: true
  }
];
