(() => {
  "use strict";

  const META = window.COURSE_META || {};
  const STORAGE_KEY = META.storageKey || "mda-final-progress-v1";
  const UNIT_LABEL = META.unitLabel || "Unidad";
  const UNIT_PLURAL = META.unitPlural || "unidades";
  const UNIT_SHORT = META.unitShort || "U";
  const ALL_LABEL = META.allLabel || `Todas las ${UNIT_PLURAL}`;
  const STATUS = ["learning", "done", "skip"];
  const units = (window.COURSE_UNITS || []).slice().sort((a, b) => a.number - b.number);

  // Flat topic index, in tree order, used for prev/next navigation and counters.
  const topics = [];
  for (const unit of units) {
    for (const section of unit.sections) {
      for (const topic of section.topics) topics.push({ topic, section, unit });
    }
  }
  const byId = new Map(topics.map((entry, index) => [entry.topic.id, { ...entry, index }]));

  let progress = loadProgress();
  let activeUnit = "all";
  let currentId = null;
  const quizState = new Map(); // topicId -> Map(questionIndex -> chosenIndex)

  const $ = (sel, root = document) => root.querySelector(sel);
  const el = (tag, attrs = {}, html) => {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === "class") node.className = v;
      else if (k === "dataset") Object.assign(node.dataset, v);
      else node.setAttribute(k, v);
    }
    if (html !== undefined) node.innerHTML = html;
    return node;
  };
  const escapeHtml = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  function loadProgress() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      return raw && typeof raw === "object" ? raw : {};
    } catch {
      return {};
    }
  }
  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      /* storage unavailable: progress lives only in memory */
    }
  }

  function renderMath(root) {
    if (typeof window.renderMathInElement !== "function") return;
    window.renderMathInElement(root, {
      delimiters: [
        { left: "\\[", right: "\\]", display: true },
        { left: "\\(", right: "\\)", display: false },
      ],
      throwOnError: false,
    });
  }
  function texToHtml(tex) {
    if (window.katex) return window.katex.renderToString(tex, { displayMode: true, throwOnError: false });
    return `<code>${escapeHtml(tex)}</code>`;
  }

  // ---------- Overview ----------
  function renderOverview() {
    const filter = $("#unit-filter");
    const quick = $("#quick-grid");
    filter.innerHTML = "";
    quick.innerHTML = "";

    const allBtn = el("button", { type: "button", class: "unit-btn", dataset: { unit: "all" } },
      `<span><span class="unit-btn-name">${ALL_LABEL}</span><span class="unit-btn-sub">Mapa completo (${units.length} ${UNIT_PLURAL} · ${topics.length} temas)</span></span><span class="count-pill" data-count="all"></span>`);
    filter.append(allBtn);

    for (const unit of units) {
      const count = unit.sections.reduce((n, s) => n + s.topics.length, 0);
      filter.append(
        el("button", { type: "button", class: "unit-btn", dataset: { unit: unit.id } },
          `<span><span class="unit-btn-name">${UNIT_LABEL} ${unit.number} · ${escapeHtml(unit.title)}</span><span class="unit-btn-sub">${unit.sections.length} bloques · ${count} temas</span></span><span class="count-pill" data-count="${unit.id}"></span>`)
      );
      quick.append(el("a", { class: "quick-link", href: `#${unit.id}`, title: unit.title }, `${UNIT_SHORT}${unit.number}<small>${escapeHtml(shortTitle(unit.title))}</small>`));
    }

    filter.addEventListener("click", (e) => {
      const btn = e.target.closest(".unit-btn");
      if (!btn) return;
      activeUnit = btn.dataset.unit;
      applyFilters();
    });
    quick.addEventListener("click", (e) => {
      const link = e.target.closest(".quick-link");
      if (!link) return;
      if (activeUnit !== "all" && activeUnit !== link.getAttribute("href").slice(1)) {
        activeUnit = "all";
        applyFilters();
      }
    });
  }
  function shortTitle(title) {
    return title.split(/[ ,]/)[0];
  }

  // ---------- Tree ----------
  function renderTree() {
    const tree = $("#tree");
    tree.innerHTML = "";
    for (const unit of units) {
      const unitEl = el("section", { class: "unit", id: unit.id, dataset: { unit: unit.id } });
      unitEl.append(
        el("header", { class: "unit-head" },
          `<span class="unit-tag">${UNIT_LABEL} ${unit.number}</span>
           <h2 class="unit-title">${escapeHtml(unit.title)}</h2>
           <div class="unit-meta"><span>📄 ${escapeHtml(unit.source)}</span><span data-unit-count="${unit.id}"></span></div>
           <div class="unit-progress"><div data-unit-bar="${unit.id}"></div></div>`)
      );
      for (const section of unit.sections) {
        const card = el("div", { class: "section-card", dataset: { section: section.id } });
        card.append(el("h3", { class: "section-title" }, `<span>${escapeHtml(section.number)}.</span>${section.title}`));
        const grid = el("div", { class: "topic-grid" });
        for (const topic of section.topics) {
          const btn = el("button", { type: "button", class: "topic-btn", dataset: { topic: topic.id } },
            `<span class="topic-code">${escapeHtml(topic.code)}</span><span class="topic-name">${topic.title}</span><span class="topic-chev">›</span>`);
          grid.append(btn);
        }
        card.append(grid);
        unitEl.append(card);
      }
      tree.append(unitEl);
    }
    tree.addEventListener("click", (e) => {
      const btn = e.target.closest(".topic-btn");
      if (btn) openTopic(btn.dataset.topic);
    });
    renderMath(tree);
  }

  function applyFilters() {
    const query = normalize($("#search-input").value.trim());
    let visible = 0;
    for (const unitEl of document.querySelectorAll(".unit")) {
      const unitMatch = activeUnit === "all" || unitEl.dataset.unit === activeUnit;
      let unitVisible = 0;
      for (const card of unitEl.querySelectorAll(".section-card")) {
        let cardVisible = 0;
        for (const btn of card.querySelectorAll(".topic-btn")) {
          const { topic, section } = byId.get(btn.dataset.topic);
          const hit = !query || normalize(`${topic.code} ${topic.title} ${section.title} ${topic.summary}`).includes(query);
          btn.classList.toggle("is-hidden", !hit);
          if (hit) cardVisible++;
        }
        card.hidden = cardVisible === 0;
        unitVisible += cardVisible;
      }
      const show = unitMatch && unitVisible > 0;
      unitEl.classList.toggle("is-hidden", !show);
      if (show) visible += unitVisible;
    }
    $("#empty-search").hidden = visible > 0;
    for (const btn of document.querySelectorAll(".unit-btn")) btn.classList.toggle("is-active", btn.dataset.unit === activeUnit);
  }
  function normalize(s) {
    return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\\[a-z]+/g, " ");
  }

  // ---------- Progress ----------
  function setStatus(id, status) {
    if (progress[id] === status) delete progress[id];
    else progress[id] = status;
    saveProgress();
    refreshStatus();
  }
  function refreshStatus() {
    const counts = { learning: 0, done: 0, skip: 0 };
    for (const btn of document.querySelectorAll(".topic-btn")) {
      const status = progress[btn.dataset.topic];
      if (STATUS.includes(status)) btn.dataset.status = status;
      else delete btn.dataset.status;
    }
    for (const id of Object.keys(progress)) if (byId.has(id) && counts[progress[id]] !== undefined) counts[progress[id]]++;

    const total = topics.length;
    const pct = total ? Math.round((counts.done / total) * 100) : 0;
    $("#progress-done").textContent = `${counts.done} / ${total} listos (${pct}%)`;
    $("#progress-learning").textContent = counts.learning;
    $("#progress-skip").textContent = counts.skip;
    $("#progress-fill").style.width = `${pct}%`;

    const doneIn = (unitId) => topics.filter((t) => (unitId === "all" || t.unit.id === unitId) && progress[t.topic.id] === "done").length;
    const totalIn = (unitId) => topics.filter((t) => unitId === "all" || t.unit.id === unitId).length;
    for (const pill of document.querySelectorAll("[data-count]")) pill.textContent = `${doneIn(pill.dataset.count)}/${totalIn(pill.dataset.count)}`;
    for (const span of document.querySelectorAll("[data-unit-count]")) {
      const id = span.dataset.unitCount;
      span.textContent = `${doneIn(id)} / ${totalIn(id)} listos`;
    }
    for (const bar of document.querySelectorAll("[data-unit-bar]")) {
      const id = bar.dataset.unitBar;
      bar.style.width = `${(doneIn(id) / totalIn(id)) * 100}%`;
    }
    if (currentId) {
      for (const btn of document.querySelectorAll(".status-seg button"))
        btn.classList.toggle("is-active", progress[currentId] === btn.dataset.status);
    }
  }

  // ---------- Drawer ----------
  function openTopic(id, { pushHash = true } = {}) {
    const entry = byId.get(id);
    if (!entry) return;
    currentId = id;
    const { topic, section, unit, index } = entry;

    $("#quiz-tab").textContent = `Autoevaluación (${topic.quiz.length})`;
    switchTab("material");

    const prev = topics[index - 1];
    const next = topics[index + 1];
    const prevBtn = $("#prev-btn");
    const nextBtn = $("#next-btn");
    prevBtn.disabled = !prev;
    nextBtn.disabled = !next;
    prevBtn.innerHTML = prev ? `← ${prev.topic.title}` : "←";
    nextBtn.innerHTML = next ? `${next.topic.title} →` : "→";
    prevBtn.dataset.target = prev ? prev.topic.id : "";
    nextBtn.dataset.target = next ? next.topic.id : "";
    renderMath(prevBtn.parentElement);

    const drawer = $("#drawer");
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    $("#drawer-backdrop").classList.add("is-open");
    document.body.style.overflow = "hidden";
    $("#drawer-body").scrollTop = 0;
    refreshStatus();
    if (pushHash) history.replaceState(null, "", `#tema=${id}`);
  }
  function closeDrawer() {
    currentId = null;
    const drawer = $("#drawer");
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    $("#drawer-backdrop").classList.remove("is-open");
    document.body.style.overflow = "";
    if (location.hash.startsWith("#tema=")) history.replaceState(null, "", location.pathname + location.search);
  }
  function switchTab(tab) {
    for (const btn of document.querySelectorAll(".drawer-tab")) {
      const active = btn.dataset.tab === tab;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    }
    const entry = byId.get(currentId);
    if (!entry) return;
    const body = $("#drawer-body");
    body.innerHTML = tab === "quiz" ? quizHtml(entry.topic) : materialHtml(entry.topic, entry.section, entry.unit);
    body.scrollTop = 0;
    renderMath(body);
  }

  function materialHtml(topic, section, unit) {
    const parts = [];
    parts.push(`<span class="meta-pill">${UNIT_LABEL} ${unit.number} · ${escapeHtml(unit.title)} · ${escapeHtml(section.number)}. ${section.title}</span>`);
    parts.push(`<h2 class="drawer-title" id="drawer-title"><span class="code">${escapeHtml(topic.code)}</span>${topic.title}</h2>`);
    parts.push(`<p class="drawer-summary">${topic.summary}</p>`);

    parts.push(`<section class="d-section"><h3 class="d-section-title">📌 Conceptos clave</h3><ul class="keypoints">${topic.keyPoints
      .map((kp) => `<li><strong>${kp.term}:</strong> ${kp.text}</li>`)
      .join("")}</ul></section>`);

    if (topic.formulas && topic.formulas.length) {
      parts.push(`<section class="d-section"><h3 class="d-section-title">🧮 Fórmulas</h3><div class="formula-list">${topic.formulas
        .map((f) => `<div class="formula"><div class="formula-label">${f.label}</div>${texToHtml(f.tex)}</div>`)
        .join("")}</div></section>`);
    }

    if (topic.table) {
      const t = topic.table;
      parts.push(`<section class="d-section"><h3 class="d-section-title">📊 ${t.title}</h3><div class="table-wrap"><table class="cmp-table"><thead><tr>${t.headers
        .map((h) => `<th>${h}</th>`)
        .join("")}</tr></thead><tbody>${t.rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div></section>`);
    }

    if (topic.example) {
      const ex = topic.example;
      parts.push(`<section class="d-section"><h3 class="d-section-title">🧪 ${ex.title}</h3><div class="example">${
        ex.statement ? `<p class="example-statement">${ex.statement}</p>` : ""
      }<ol>${ex.steps.map((s) => `<li>${s}</li>`).join("")}</ol>${ex.result ? `<div class="example-result">${ex.result}</div>` : ""}</div></section>`);
    }

    if (topic.examTip) {
      parts.push(`<section class="d-section"><h3 class="d-section-title">🎯 Clave de final</h3><div class="exam-tip">${topic.examTip}</div></section>`);
    }

    parts.push(`<section class="d-section"><h3 class="d-section-title">📚 Fuentes del cuaderno NotebookLM</h3><div class="sources-list">${topic.sources
      .map((s) => `<span class="source-chip">${escapeHtml(s)}</span>`)
      .join("")}</div></section>`);
    return parts.join("");
  }

  // Deterministic Fisher–Yates shuffle seeded by a string (FNV-1a + xorshift).
  function optionOrder(seed, n) {
    let h = 2166136261;
    for (let i = 0; i < seed.length; i++) {
      h ^= seed.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    const idx = Array.from({ length: n }, (_, i) => i);
    for (let i = n - 1; i > 0; i--) {
      h ^= h << 13; h ^= h >>> 17; h ^= h << 5;
      const j = (h >>> 0) % (i + 1);
      [idx[i], idx[j]] = [idx[j], idx[i]];
    }
    return idx;
  }

  function quizHtml(topic) {
    const answers = quizState.get(topic.id) || new Map();
    const answered = answers.size;
    const correct = [...answers.entries()].filter(([qi, chosen]) => topic.quiz[qi].answer === chosen).length;
    const letters = "ABCDEF";
    const cards = topic.quiz
      .map((q, qi) => {
        const chosen = answers.get(qi);
        const done = chosen !== undefined;
        // Display order is a stable shuffle so the correct option is not always in the same slot.
        const order = optionOrder(`${topic.id}:${qi}`, q.options.length);
        const opts = order
          .map((oi, pos) => {
            let cls = "q-opt";
            if (done && oi === q.answer) cls += " is-correct";
            else if (done && oi === chosen) cls += " is-wrong";
            return `<button type="button" class="${cls}" data-q="${qi}" data-o="${oi}" ${done ? "disabled" : ""}><span class="q-letter">${letters[pos]}</span><span>${q.options[oi]}</span></button>`;
          })
          .join("");
        const correctLetter = letters[order.indexOf(q.answer)];
        const explain = done
          ? `<div class="q-explain">${chosen === q.answer ? '<strong class="ok">✓ Correcto.</strong>' : `<strong class="bad">✕ Incorrecto.</strong> La respuesta es <strong>${correctLetter}</strong>.`} ${q.explain}</div>`
          : "";
        return `<div class="q-card"><p class="q-text"><span class="q-num">${qi + 1}.</span>${q.q}</p><div class="q-options">${opts}</div>${explain}</div>`;
      })
      .join("");
    return `<div class="quiz-score"><span>Respondidas <strong>${answered}/${topic.quiz.length}</strong> · Correctas <strong>${correct}</strong></span><button type="button" class="quiz-reset" data-quiz-reset>Reintentar</button></div>${cards}`;
  }

  function bindDrawer() {
    $("#drawer-close").addEventListener("click", closeDrawer);
    $("#drawer-backdrop").addEventListener("click", closeDrawer);
    for (const btn of document.querySelectorAll(".drawer-tab")) btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    for (const btn of document.querySelectorAll(".status-seg button"))
      btn.addEventListener("click", () => currentId && setStatus(currentId, btn.dataset.status));
    for (const btn of [$("#prev-btn"), $("#next-btn")])
      btn.addEventListener("click", () => btn.dataset.target && openTopic(btn.dataset.target));

    $("#drawer-body").addEventListener("click", (e) => {
      if (!currentId) return;
      const topic = byId.get(currentId).topic;
      if (e.target.closest("[data-quiz-reset]")) {
        quizState.delete(currentId);
        switchTab("quiz");
        return;
      }
      const opt = e.target.closest(".q-opt");
      if (!opt || opt.disabled) return;
      const answers = quizState.get(currentId) || new Map();
      answers.set(Number(opt.dataset.q), Number(opt.dataset.o));
      quizState.set(currentId, answers);
      const scroll = $("#drawer-body").scrollTop;
      $("#drawer-body").innerHTML = quizHtml(topic);
      renderMath($("#drawer-body"));
      $("#drawer-body").scrollTop = scroll;
    });

    document.addEventListener("keydown", (e) => {
      if (!currentId) return;
      if (e.key === "Escape") closeDrawer();
      if (e.target.matches("input, textarea")) return;
      if (e.key === "ArrowRight" && $("#next-btn").dataset.target) openTopic($("#next-btn").dataset.target);
      if (e.key === "ArrowLeft" && $("#prev-btn").dataset.target) openTopic($("#prev-btn").dataset.target);
    });
  }

  function openFromHash() {
    const match = location.hash.match(/^#tema=(.+)$/);
    if (match && byId.has(decodeURIComponent(match[1]))) openTopic(decodeURIComponent(match[1]), { pushHash: false });
  }

  function init() {
    renderOverview();
    renderTree();
    bindDrawer();
    $("#search-input").addEventListener("input", applyFilters);
    $("#reset-btn").addEventListener("click", () => {
      if (!confirm("¿Reiniciar todo el progreso de estudio?")) return;
      progress = {};
      saveProgress();
      refreshStatus();
    });
    window.addEventListener("hashchange", openFromHash);
    applyFilters();
    refreshStatus();
    openFromHash();
  }

  init();
})();
