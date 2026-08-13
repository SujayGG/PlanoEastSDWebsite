// Mobile nav toggle
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", () => links.classList.toggle("open"));
  }

  // Render any real Tabroom-sourced tournament data (see data/tournaments.js)
  const mount = document.querySelector("[data-tournaments]");
  if (mount && typeof TOURNAMENTS !== "undefined") {
    mount.innerHTML = TOURNAMENTS.map(renderTournamentCard).join("");
  }
});

function fmtDate(iso) {
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

function renderTournamentCard(t) {
  return `
    <div class="tourn-card">
      <div class="top-row">
        <h3 style="margin:0">${t.name}</h3>
        <span class="dates">${fmtDate(t.start)} – ${fmtDate(t.end)}</span>
      </div>
      <div class="place">${t.host} &middot; ${t.city}, ${t.state} &middot; ${t.season} season</div>
      <p style="margin:0 0 0.5rem">${t.note}</p>
      <div class="event-lists">
        <div>
          <h4>Debate Events</h4>
          <div class="chip-row">${t.debateEvents.map(e => `<span class="chip">${e}</span>`).join("")}</div>
        </div>
        <div>
          <h4>Speech Events</h4>
          <div class="chip-row">${t.speechEvents.map(e => `<span class="chip">${e}</span>`).join("")}</div>
        </div>
      </div>
      <a href="${t.tabroomUrl}" target="_blank" rel="noopener">View full pairings &amp; results on Tabroom &rarr;</a>
    </div>
  `;
}
