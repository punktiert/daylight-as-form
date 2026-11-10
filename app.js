/* Daylight as Form — slide table + projector */
(function () {
  "use strict";
  const DATA = window.CATALOGUE || [];
  const SECTIONS = window.SECTIONS || [];

  DATA.forEach((c, i) => { c.no = String(i + 1).padStart(3, "0"); });

  const state = { family: null, culture: null };
  const table = document.getElementById("table");
  const countOut = document.getElementById("count");
  const clearBtn = document.getElementById("clear");

  const FAM_GLYPH = {
    subtractive: '<svg class="glyph" viewBox="0 0 20 20" aria-hidden="true"><path d="M2 2 h16 v10 l-6 6 H2 Z" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>',
    additive: '<svg class="glyph" viewBox="0 0 20 20" aria-hidden="true"><rect x="2" y="2" width="7" height="7" fill="none" stroke="currentColor" stroke-width="2.4"/><rect x="11" y="11" width="7" height="7" fill="none" stroke="currentColor" stroke-width="2.4"/><rect x="11" y="2" width="7" height="7" fill="none" stroke="currentColor" stroke-width="2.4" opacity=".45"/><rect x="2" y="11" width="7" height="7" fill="none" stroke="currentColor" stroke-width="2.4" opacity=".45"/></svg>',
  };

  /* ---------- build the table ---------- */
  function buildTable() {
    const frag = document.createDocumentFragment();
    SECTIONS.forEach((sec2) => {
      const part = sec2.part;
      const cases = DATA.filter((c) => c.part === part);
      if (!cases.length) return;
      const section = document.createElement("section");
      section.className = "drawer";
      section.dataset.part = part;
      section.innerHTML =
        '<header class="drawer-tab"><span class="roman">' + sec2.num +
        '</span><h2>' + esc(sec2.title) +
        '</h2><span class="drawer-count"></span></header>';
      const grid = document.createElement("div");
      grid.className = "slides";
      cases.forEach((c, i) => {
        const b = document.createElement("button");
        b.className = "slide";
        b.dataset.slug = c.slug;
        b.dataset.family = c.family;
        b.dataset.culture = c.culture;
        b.style.setProperty("--d", Math.min(i * 0.03, 0.6) + "s");
        b.setAttribute("aria-label", "Project slide: " + c.title);
        b.innerHTML =
          '<span class="slide-window">' +
          (c.img ? '<img src="' + c.img + '" alt="' + esc(c.title) + ' — plate" loading="lazy">' : "") +
          "</span>" +
          '<span class="slide-label">' +
          '<span class="slide-no">' + c.no + "</span>" +
          '<span class="slide-title">' + esc(c.title) + "</span>" +
          '<span class="slide-stickers">' + (FAM_GLYPH[c.family] || "") +
          '<span class="dot dot-' + esc(c.culture) + '" title="' + esc(c.culture) + '"></span></span>' +
          '<span class="slide-src">' + esc([c.source, c.period].filter(Boolean).join(" · ")) + "</span>" +
          "</span>";
        b.addEventListener("click", () => project(c.slug));
        grid.appendChild(b);
      });
      section.appendChild(grid);
      frag.appendChild(section);
    });
    const empty = document.createElement("p");
    empty.className = "empty-note";
    empty.id = "empty-note";
    empty.hidden = true;
    empty.textContent = "No slides carry both stickers — clear one filter.";
    frag.appendChild(empty);
    table.appendChild(frag);
  }

  /* ---------- filtering ---------- */
  function visible(c) {
    return (!state.family || c.family === state.family) &&
           (!state.culture || c.culture === state.culture);
  }
  function applyFilters() {
    let shown = 0;
    document.querySelectorAll(".slide").forEach((el) => {
      const ok = (!state.family || el.dataset.family === state.family) &&
                 (!state.culture || el.dataset.culture === state.culture);
      el.hidden = !ok;
      if (ok) shown++;
    });
    document.querySelectorAll(".drawer").forEach((sec) => {
      const n = sec.querySelectorAll(".slide:not([hidden])").length;
      sec.hidden = n === 0;
      sec.querySelector(".drawer-count").textContent = n + (n === 1 ? " slide" : " slides");
    });
    document.getElementById("empty-note").hidden = shown !== 0;
    countOut.textContent = shown + (shown === 1 ? " slide" : " slides") +
      (state.family || state.culture ? " on the table" : "");
    clearBtn.hidden = !(state.family || state.culture);
  }
  function bindFilterBar() {
    document.querySelectorAll(".fam").forEach((b) =>
      b.addEventListener("click", () => {
        state.family = state.family === b.dataset.family ? null : b.dataset.family;
        document.querySelectorAll(".fam").forEach((x) =>
          x.setAttribute("aria-pressed", String(x.dataset.family === state.family)));
        applyFilters();
      }));
    document.querySelectorAll(".cul").forEach((b) =>
      b.addEventListener("click", () => {
        state.culture = state.culture === b.dataset.culture ? null : b.dataset.culture;
        document.querySelectorAll(".cul").forEach((x) =>
          x.setAttribute("aria-pressed", String(x.dataset.culture === state.culture)));
        applyFilters();
      }));
    clearBtn.addEventListener("click", () => {
      state.family = state.culture = null;
      document.querySelectorAll(".fam,.cul").forEach((x) => x.setAttribute("aria-pressed", "false"));
      applyFilters();
    });
  }

  /* ---------- the projector ---------- */
  const proj = document.getElementById("projector");
  let projList = [], projIdx = -1, lastFocus = null;

  function project(slug) {
    projList = DATA.filter(visible);
    projIdx = projList.findIndex((c) => c.slug === slug);
    if (projIdx < 0) return;
    lastFocus = document.activeElement;
    render();
    proj.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("proj-close").focus();
  }
  function render() {
    const c = projList[projIdx];
    const img = document.getElementById("proj-img");
    img.src = c.img || "";
    img.alt = c.title + " — catalogue plate";
    document.getElementById("proj-no").textContent =
      "slide " + c.no + " / " + String(DATA.length).padStart(3, "0") +
      "  ·  " + sectionTitle(c.part);
    document.getElementById("proj-title").textContent = c.title;
    document.getElementById("proj-meta").textContent =
      [c.source, c.location, c.period].filter(Boolean).join("  ·  ");
    document.getElementById("proj-tags").innerHTML =
      '<span class="tag tag--op">' + esc(c.operation || "") + "</span>" +
      '<span class="tag">' + (FAM_GLYPH[c.family] || "") + esc(c.family) + "</span>" +
      '<span class="tag"><span class="dot dot-' + esc(c.culture) + '"></span>' + esc(c.culture) + "</span>";
    document.getElementById("proj-what").textContent = c.what || "";
    document.getElementById("proj-numbers").innerHTML =
      (c.numbers || []).map((n) => "<li>" + esc(n) + "</li>").join("");
    document.getElementById("proj-studio").textContent = c.studio || "";
    document.getElementById("proj-study").innerHTML = buildStudy(c);
    proj.scrollTop = 0;
    /* preload neighbours */
    [projIdx + 1, projIdx - 1].forEach((i) => {
      const n = projList[(i + projList.length) % projList.length];
      if (n && n.img) { const p = new Image(); p.src = n.img; }
    });
  }
  function step(d) {
    projIdx = (projIdx + d + projList.length) % projList.length;
    render();
  }
  function close() {
    proj.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }
  document.getElementById("proj-close").addEventListener("click", close);
  document.getElementById("proj-prev").addEventListener("click", () => step(-1));
  document.getElementById("proj-next").addEventListener("click", () => step(1));
  proj.addEventListener("click", (e) => { if (e.target === proj) close(); });
  document.addEventListener("keydown", (e) => {
    if (proj.hidden) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowRight") step(1);
    else if (e.key === "ArrowLeft") step(-1);
  });

  /* ---------- the study: two registers of the same light ---------- */
  function buildStudy(c) {
    if (!c.portrait && !c.instrument) return "";
    let h = '<h3 class="study-head">The study' +
      '<span class="study-sub"> — the same light in two registers</span></h3>' +
      '<div class="study-grid">';
    if (c.portrait) {
      h += '<figure class="study-fig study-fig--portrait">' +
        '<div class="study-frame"><img src="' + c.portrait + '" alt="' + esc(c.title) +
        ' — portrait: synthetic section photograph" loading="lazy"></div>' +
        '<figcaption><span class="study-kicker">Portrait</span>' +
        '<p>' + esc(c.portrait_caption || "") + '</p></figcaption></figure>';
    }
    if (c.instrument) {
      const m = c.instrument_meta;
      const legend = m && m.hours ? '<span class="instr-legend">' +
        m.hours.map((k) =>
          '<span class="instr-key"><i style="background:' + esc(k.color) + '"></i>' +
          esc(k.label) + " · " + k.deg + "°" +
          (k.m2 != null ? " · " + k.m2 + " m²" : "") + "</span>").join("") +
        "</span>" : "";
      h += '<figure class="study-fig study-fig--instrument">' +
        '<div class="study-frame"><img src="' + c.instrument + '" alt="' + esc(c.title) +
        ' — instrument: computed sun patches in section" loading="lazy"></div>' +
        '<figcaption><span class="study-kicker">Instrument</span>' +
        legend +
        (m && m.note ? '<details class="instr-note"><summary>Method and assumptions</summary><p>' + esc(m.note) + '</p></details>' : "") +
        '<p>' + esc(c.instrument_caption || "") + '</p></figcaption></figure>';
    }
    return h + "</div>";
  }

  function sectionTitle(part) {
    const s = SECTIONS.find((x) => x.part === part);
    return s ? s.num + " · " + s.title : part;
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, (m) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  }

  document.getElementById("total-count").textContent = DATA.length;
  buildTable();
  bindFilterBar();
  applyFilters();
})();
