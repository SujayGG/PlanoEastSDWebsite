document.addEventListener("DOMContentLoaded", () => {
  // Mobile nav toggle
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", () => links.classList.toggle("open"));
  }

  // Real Tabroom-sourced tournament data (see data/tournaments.js)
  const tournMount = document.querySelector("[data-tournaments]");
  if (tournMount && typeof TOURNAMENTS !== "undefined") {
    tournMount.innerHTML = TOURNAMENTS.map(renderTournamentCard).join("");
  }

  // Team results (see data/results.js)
  const resultsMount = document.querySelector("[data-results]");
  if (resultsMount && typeof RESULTS !== "undefined") {
    resultsMount.innerHTML = RESULTS.length
      ? [...RESULTS].sort((a, b) => b.date.localeCompare(a.date)).map(renderResultCard).join("")
      : emptyState("No results published yet", "Check back after our next tournament — or if you're a coach/captain, add results in data/results.js.");
  }

  // Coaching staff (see data/roster.js)
  const rosterMount = document.querySelector("[data-roster]");
  if (rosterMount && typeof COACHES !== "undefined") {
    rosterMount.innerHTML = COACHES.length
      ? COACHES.map(renderCoachCard).join("")
      : emptyState("Coaching staff coming soon", "Add coaches in data/roster.js to have them show up here.");
  }

  // Tournament entry history, from competitors' own Tabroom CSV exports (see data/history.js)
  const historyMount = document.querySelector("[data-history]");
  if (historyMount && typeof HISTORY !== "undefined") {
    historyMount.innerHTML = HISTORY.length ? renderHistoryTable(HISTORY) :
      emptyState("No tournament history yet", "Export your results from Tabroom (My Results → Download CSV) and add them to data/history.js.");
  }

  // Scroll reveal
  const revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.15 });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in"));
  }
});

function fmtDate(iso) {
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function emptyState(title, body) {
  return `
    <div class="empty-state">
      <div class="icon-circle">${ICONS.flag}</div>
      <h3>${esc(title)}</h3>
      <p>${esc(body)}</p>
    </div>
  `;
}

function renderTournamentCard(t) {
  return `
    <div class="tourn-card">
      <div class="top-row">
        <h3 style="margin:0">${esc(t.name)}</h3>
        <span class="dates">${fmtDate(t.start)} – ${fmtDate(t.end)}</span>
      </div>
      <div class="place">${esc(t.host)} &middot; ${esc(t.city)}, ${esc(t.state)} &middot; ${esc(t.season)} season</div>
      <p style="margin:0 0 0.5rem">${esc(t.note)}</p>
      <div class="event-lists">
        <div>
          <h4>Debate Events</h4>
          <div class="chip-row">${t.debateEvents.map(e => `<span class="chip">${esc(e)}</span>`).join("")}</div>
        </div>
        <div>
          <h4>Speech Events</h4>
          <div class="chip-row">${t.speechEvents.map(e => `<span class="chip">${esc(e)}</span>`).join("")}</div>
        </div>
      </div>
      <a href="${esc(t.tabroomUrl)}" target="_blank" rel="noopener">View full pairings &amp; results on Tabroom &rarr;</a>
    </div>
  `;
}

function renderResultCard(r) {
  const link = r.tabroomUrl ? `<a href="${esc(r.tabroomUrl)}" target="_blank" rel="noopener" style="font-size:0.85rem">Verify on Tabroom &rarr;</a>` : "";
  return `
    <div class="card result-card${r.example ? " example" : ""}">
      ${r.example ? '<span class="example-flag">Example</span>' : ""}
      <span class="placement">${esc(r.placement)}</span>
      <h3>${esc(r.students)}</h3>
      <p class="meta">${esc(r.event)} &middot; ${esc(r.tournament)} &middot; ${fmtDate(r.date)}</p>
      ${link}
    </div>
  `;
}

function renderHistoryTable(rows) {
  const sorted = [...rows].sort((a, b) => b.date.localeCompare(a.date));
  return `
    <div class="table-wrap">
      <table>
        <thead><tr><th>Date</th><th>Tournament</th><th>Event</th><th>Competitors</th></tr></thead>
        <tbody>
          ${sorted.map(r => `
            <tr>
              <td class="muted">${fmtDate(r.date)}</td>
              <td>${esc(r.tournament)}</td>
              <td class="muted">${esc(r.event)}</td>
              <td>${esc(r.competitors)}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function renderCoachCard(c) {
  const initials = c.name.split(/\s+/).map(w => w[0]).slice(0, 2).join("").toUpperCase();
  return `
    <div class="card roster-card">
      <div class="avatar">${esc(initials)}</div>
      <h3>${esc(c.name)}</h3>
      <div class="role">${esc(c.role)}</div>
      <p>${esc(c.bio || "")}</p>
    </div>
  `;
}

const ICONS = {
  flag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 21V4h13l-2.5 4L17 12H4"/></svg>'
};
