const grid = document.getElementById("grid");
const filters = document.getElementById("filters");
const empty = document.getElementById("empty");
const modal = document.getElementById("modal");
const modalBody = document.getElementById("modal-body");

// guard.js 가 페이지 변경을 감시해요. 사이트가 직접 화면을 바꿀 때는 allow 로 감싸요.
const allow = window.Guard ? window.Guard.allow : fn => fn();

allow(() => { document.getElementById("year").textContent = new Date().getFullYear(); });

function esc(text) {
  return String(text ?? "").replace(/[&<>"']/g, c => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
  ));
}

function thumb(p) {
  const img = p.image ? `<img src="${esc(p.image)}" alt="" loading="lazy">` : "";
  return `<div class="thumb" aria-hidden="true">${esc(p.icon || "✦")}${img}</div>`;
}

function tags(stack) {
  return `<ul class="tags">${(stack || []).map(s => `<li>${esc(s)}</li>`).join("")}</ul>`;
}

const projects = [...PROJECTS];
const yearSelect = document.getElementById("year-filter");
const sortSelect = document.getElementById("sort");
const state = { stack: "", year: "", sort: "new" };

// Projects from the same year keep the order they have in projects.js.
function visibleProjects() {
  const dir = state.sort === "old" ? 1 : -1;
  return projects
    .filter(p => !state.stack || (p.stack || []).includes(state.stack))
    .filter(p => !state.year || String(p.year) === state.year)
    .sort((a, b) => dir * ((a.year || 0) - (b.year || 0)));
}

// 대표작: featured 에 적힌 숫자 순서대로 최대 3개 (true 는 숫자 뒤에 와요)
const FEATURED_MAX = 3;
const rank = p => (typeof p.featured === "number" ? p.featured : 99);
const featuredProjects = projects
  .filter(p => p.featured)
  .sort((a, b) => rank(a) - rank(b))
  .slice(0, FEATURED_MAX);

function renderFeatured() {
  allow(() => {
    document.getElementById("featured-wrap").hidden = featuredProjects.length === 0;
    document.getElementById("all-title").hidden = featuredProjects.length === 0;
    document.getElementById("featured").innerHTML = featuredProjects.map((p, i) => `
      <button class="feature" data-id="${esc(p.id)}">
        <span class="feature__rank">${String(i + 1).padStart(2, "0")}</span>
        ${thumb(p)}
        <div class="card__body">
          <span class="card__meta">${esc(p.category)} · ${esc(p.year)}</span>
          <h3 class="card__title">${esc(p.title)}</h3>
          <p class="card__summary">${esc(p.summary)}</p>
          ${tags(p.stack)}
        </div>
      </button>`).join("");
  });
}

function renderCards() {
  allow(drawCards);
}

function drawCards() {
  const shown = visibleProjects();
  grid.innerHTML = shown.map(p => `
    <button class="card reveal" data-id="${esc(p.id)}">
      ${thumb(p)}
      <div class="card__body">
        <span class="card__meta">${esc(p.category)} · ${esc(p.year)}</span>
        <h3 class="card__title">${esc(p.title)}</h3>
        <p class="card__summary">${esc(p.summary)}</p>
        ${tags(p.stack)}
      </div>
    </button>`).join("");
  empty.hidden = shown.length > 0;
  document.getElementById("empty-text").textContent = projects.length
    ? "조건에 맞는 프로젝트가 아직 없어요."
    : "프로젝트를 준비하고 있어요. 곧 올라올 예정이에요!";
  grid.querySelectorAll(".reveal").forEach(el => observer.observe(el));
}

function renderFilters() {
  allow(drawFilters);
}

function drawFilters() {
  const all = [...new Set(projects.flatMap(p => p.stack || []))];
  document.getElementById("toolbar").hidden = projects.length === 0;
  filters.innerHTML = ["전체", ...all].map((s, i) =>
    `<button class="chip" data-filter="${i ? esc(s) : ""}" aria-pressed="${i === 0}">${esc(s)}</button>`
  ).join("");

  const years = [...new Set(projects.map(p => p.year).filter(Boolean))].sort((a, b) => b - a);
  yearSelect.innerHTML = `<option value="">전체 년도</option>` +
    years.map(y => `<option value="${esc(y)}">${esc(y)}</option>`).join("");
}

filters.addEventListener("click", e => {
  const chip = e.target.closest(".chip");
  if (!chip) return;
  filters.querySelectorAll(".chip").forEach(c => c.setAttribute("aria-pressed", c === chip));
  state.stack = chip.dataset.filter;
  renderCards();
});
yearSelect.addEventListener("change", () => { state.year = yearSelect.value; renderCards(); });
sortSelect.addEventListener("change", () => { state.sort = sortSelect.value; renderCards(); });

function openProject(id) {
  const p = projects.find(x => x.id === id);
  if (!p) return;
  const features = p.features?.length
    ? `<h3>주요 기능</h3><ul class="features">${p.features.map(f => `<li>${esc(f)}</li>`).join("")}</ul>` : "";
  const links = p.links?.length
    ? `<div class="modal__links">${p.links.map(l =>
        `<a class="btn btn--primary" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join("")}</div>` : "";
  allow(() => {
    modalBody.innerHTML = `
    ${thumb(p)}
    <div class="modal__content">
      <span class="card__meta">${esc(p.category)} · ${esc(p.year)}</span>
      <h2 id="modal-title">${esc(p.title)}</h2>
      ${(p.details || [p.summary]).map(d => `<p>${esc(d)}</p>`).join("")}
      ${features}
      <h3>사용 기술</h3>
      ${tags(p.stack)}
      ${links}
    </div>`;
  });
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
  history.replaceState(null, "", `#${p.id}`);
}

function closeModal() {
  modal.close();
}

modal.addEventListener("close", () => history.replaceState(null, "", location.pathname + location.search));
grid.addEventListener("click", e => {
  const card = e.target.closest(".card");
  if (card) openProject(card.dataset.id);
});
document.getElementById("featured").addEventListener("click", e => {
  const card = e.target.closest(".feature");
  if (card) openProject(card.dataset.id);
});
document.getElementById("modal-close").addEventListener("click", closeModal);
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".section__title, .about").forEach(el => {
  el.classList.add("reveal");
  observer.observe(el);
});

renderFeatured();
renderFilters();
renderCards();

// Open a project straight from a shared link like .../#evoker
if (location.hash) openProject(decodeURIComponent(location.hash.slice(1)));
