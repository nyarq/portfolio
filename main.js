const grid = document.getElementById("grid");
const filters = document.getElementById("filters");
const empty = document.getElementById("empty");
const modal = document.getElementById("modal");
const modalBody = document.getElementById("modal-body");

// guard.js 가 페이지 변경을 감시해요. 사이트가 직접 화면을 바꿀 때는 allow 로 감싸요.
const allow = window.Guard ? window.Guard.allow : fn => fn();

allow(() => { document.getElementById("year").textContent = new Date().getFullYear(); });

// ---------- 언어 (한국어 / English) ----------
const LANGS = ["ko", "en"];

function initialLang() {
  try {
    const saved = localStorage.getItem("lang");
    if (LANGS.includes(saved)) return saved;
  } catch { /* 저장소를 못 쓰는 환경이면 브라우저 언어로 정해요 */ }
  return (navigator.language || "").toLowerCase().startsWith("ko") ? "ko" : "en";
}

let lang = initialLang();

// main.js 가 만드는 문장
const ui = key => I18N.ui[lang]?.[key] ?? I18N.ui.ko[key];

// 프로젝트 내용: 영어 화면이면 en 에 적힌 값을, 없으면 한국어를 써요
const tr = (p, field) => (lang === "en" && p.en?.[field] != null ? p.en[field] : p[field]);

// index.html 에 적힌 한국어 원문을 기억해 두고, 언어에 맞게 바꿔 끼워요
const koHTML = new Map();
const koAria = new Map();

function applyStaticText() {
  document.querySelectorAll("[data-i18n]").forEach(el => {
    if (!koHTML.has(el)) koHTML.set(el, el.innerHTML);
    const en = I18N.en[el.dataset.i18n];
    el.innerHTML = lang === "en" && en != null ? en : koHTML.get(el);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach(el => {
    if (!koAria.has(el)) koAria.set(el, el.getAttribute("aria-label"));
    const en = I18N.en[el.dataset.i18nAria];
    el.setAttribute("aria-label", lang === "en" && en != null ? en : koAria.get(el));
  });
  document.documentElement.lang = lang;
  document.querySelectorAll("#lang button").forEach(b =>
    b.setAttribute("aria-pressed", b.dataset.lang === lang));
}

function setLang(next) {
  if (!LANGS.includes(next) || next === lang) return;
  lang = next;
  try { localStorage.setItem("lang", lang); } catch { /* 기억 못 해도 전환은 돼요 */ }
  renderAll();
  if (modal.open && currentId) openProject(currentId);
}

document.getElementById("lang").addEventListener("click", e => {
  const btn = e.target.closest("button[data-lang]");
  if (btn) setLang(btn.dataset.lang);
});

// ---------- 공통 조각 ----------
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

function cardBody(p) {
  return `
        <div class="card__body">
          <span class="card__meta">${esc(tr(p, "category"))} · ${esc(p.year)}</span>
          <h3 class="card__title">${esc(tr(p, "title"))}</h3>
          <p class="card__summary">${esc(tr(p, "summary"))}</p>
          ${tags(p.stack)}
        </div>`;
}

const projects = [...(window.PROJECTS || [])];
const yearSelect = document.getElementById("year-filter");
const sortSelect = document.getElementById("sort");
const state = { stack: "", year: "", sort: "new" };
let currentId = null;

// Projects from the same year keep the order of their <script> tags in index.html.
function visibleProjects() {
  const dir = state.sort === "old" ? 1 : -1;
  return projects
    .filter(p => !state.stack || (p.stack || []).includes(state.stack))
    .filter(p => !state.year || String(p.year) === state.year)
    .sort((a, b) => dir * ((a.year || 0) - (b.year || 0)));
}

// ---------- 대표작 ----------
// featured 에 적힌 숫자 순서대로 최대 3개 (true 는 숫자 뒤에 와요)
const FEATURED_MAX = 3;
const rank = p => (typeof p.featured === "number" ? p.featured : 99);
const featuredProjects = projects
  .filter(p => p.featured)
  .sort((a, b) => rank(a) - rank(b))
  .slice(0, FEATURED_MAX);

function drawFeatured() {
  document.getElementById("featured-wrap").hidden = featuredProjects.length === 0;
  document.getElementById("all-title").hidden = featuredProjects.length === 0;
  document.getElementById("featured").innerHTML = featuredProjects.map((p, i) => `
      <button class="feature" data-id="${esc(p.id)}">
        <span class="feature__rank">${String(i + 1).padStart(2, "0")}</span>
        ${thumb(p)}
        ${cardBody(p)}
      </button>`).join("");
}

// ---------- 전체 프로젝트 ----------
function drawCards() {
  const shown = visibleProjects();
  grid.innerHTML = shown.map(p => `
    <button class="card reveal" data-id="${esc(p.id)}">
      ${thumb(p)}
      ${cardBody(p)}
    </button>`).join("");
  empty.hidden = shown.length > 0;
  document.getElementById("empty-text").textContent = projects.length ? ui("emptyNone") : ui("emptySoon");
  grid.querySelectorAll(".reveal").forEach(el => observer.observe(el));
}

function renderCards() {
  allow(drawCards);
}

function drawFilters() {
  const all = [...new Set(projects.flatMap(p => p.stack || []))];
  document.getElementById("toolbar").hidden = projects.length === 0;
  filters.innerHTML = [["", ui("all")], ...all.map(s => [s, s])].map(([value, label]) =>
    `<button class="chip" data-filter="${esc(value)}" aria-pressed="${value === state.stack}">${esc(label)}</button>`
  ).join("");

  const years = [...new Set(projects.map(p => p.year).filter(Boolean))].sort((a, b) => b - a);
  yearSelect.innerHTML = `<option value="">${esc(ui("allYears"))}</option>` +
    years.map(y => `<option value="${esc(y)}">${esc(y)}</option>`).join("");
  yearSelect.value = state.year;
}

function renderAll() {
  allow(() => {
    applyStaticText();
    drawFeatured();
    drawFilters();
    drawCards();
  });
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

// ---------- 상세 창 ----------
// sections: [{ title, blocks }] — 블록은 문자열(문단), { sub }(소제목), { list: [] }, { code }, { img, caption }
function block(b) {
  if (typeof b === "string") return `<p>${esc(b)}</p>`;
  if (b.sub) return `<h4>${esc(b.sub)}</h4>`;
  if (b.list) return `<ul class="features">${b.list.map(f => `<li>${esc(f)}</li>`).join("")}</ul>`;
  if (b.code) return `<pre class="code"><code>${esc(b.code)}</code></pre>`;
  if (b.img) return `<figure class="shot"><img src="${esc(b.img)}" alt="${esc(b.caption || "")}" loading="lazy">${
    b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ""}</figure>`;
  return "";
}

function sectionsHTML(list) {
  return (list || []).map(s => `<h3>${esc(s.title)}</h3>${(s.blocks || []).map(block).join("")}`).join("");
}

function openProject(id) {
  const p = projects.find(x => x.id === id);
  if (!p) return;
  currentId = p.id;
  const featureList = tr(p, "features");
  const features = featureList?.length
    ? `<h3>${esc(ui("features"))}</h3><ul class="features">${featureList.map(f => `<li>${esc(f)}</li>`).join("")}</ul>` : "";
  const links = p.links?.length
    ? `<div class="modal__links">${p.links.map(l =>
        `<a class="btn btn--primary" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join("")}</div>` : "";
  allow(() => {
    modalBody.innerHTML = `
    ${thumb(p)}
    <div class="modal__content">
      <span class="card__meta">${esc(tr(p, "category"))} · ${esc(p.year)}</span>
      <h2 id="modal-title">${esc(tr(p, "title"))}</h2>
      ${(tr(p, "details") || [tr(p, "summary")]).map(d => `<p>${esc(d)}</p>`).join("")}
      ${features}
      ${sectionsHTML(tr(p, "sections"))}
      <h3>${esc(ui("stack"))}</h3>
      ${tags(p.stack)}
      ${links}
    </div>`;
  });
  if (!modal.open) {
    modal.showModal();
    modal.scrollTop = 0;
  }
  history.replaceState(null, "", `#${p.id}`);
}

function closeModal() {
  modal.close();
}

modal.addEventListener("close", () => {
  currentId = null;
  history.replaceState(null, "", location.pathname + location.search);
});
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

// ---------- 스크롤 등장 효과 ----------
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

renderAll();

// Open a project straight from a shared link like .../#kkami
if (location.hash) openProject(decodeURIComponent(location.hash.slice(1)));
